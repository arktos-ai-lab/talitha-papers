> Machine translation (sw) of "AfriMMT-EA: Multi-domain Machine Translation for Low-Resource East African Languages" by Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini, https://aclanthology.org/2026.findings-eacl.179/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriMMT-EA: Tafsiri ya mashine ya nyanja nyingi kwa lugha za Afrika Mashariki zenye rasilimali chache

Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini

**Taasisi**  
Naome A. Etori1∗†, Kelechi Ezema2, Nathaniel R. Robinson3, Davis David4,  
Alfred Malengo Kondoro5, Elisha Ondieki Makori6, Michael S. Mollel7∗, Maria L. Gini1†  
1University of Minnesota – Twin Cities, USA; 2University of Colorado Boulder, USA;  
3Johns Hopkins University, USA; 4Black Swan, Tanzania; 5Hanyang University, South Korea;  
6University of Nairobi, Kenya; 7Sartify Company Limited, Tanzania  


## Muhtasari

Licha ya utendaji wa kushangaza na ufunikaji wa lugha uliopanuka katika mifumo ya hivi karibuni ya tafsiri ya mashine ya lugha nyingi (MMT), lugha nyingi za Afrika, na hasa za Afrika Mashariki, bado hazijawakilishwa kwa kiasi kikubwa katika viwango vya uchakataji wa lugha asilia (NLP), korasi, na mifumo ya hali ya sasa (SOTA). Kwa zaidi ya lugha 2,000 zinazozungumzwa barani Afrika, rasilimali za MT za sasa zinalenga sehemu ndogo tu, na kuacha lugha nyingi zisipokee huduma ya kutosha. Ili kutatua pengo hili, tunatangaza AfriMMT-EA, seti ya data ya kwanza ya tafsiri ya mashine ya lugha nyingi yenye ukubwa mkubwa inayofunika lugha 53 za Afrika Mashariki katika maeneo mbalimbali. Tunapanua ufunikaji wa rasilimali chache kwa kutoa data sambamba bora kwa lugha nyingi ambazo hazikuwa na uwepo wa kidijitali hapo awali, ikiwa ni pamoja na jozi 23 mpya za lugha za Kenya na Tanzania. Tunaboresha Gemma-3-270M na Gemma-3-1B, ili kuunda modeli zetu zilizorekebishwa kikanda Safari-270M na Safari-1B tukiona ubora wa tafsiri unaongezeka kwa uthabiti juu ya modeli za msingi zenye nguvu zinazopatikana tayari, na modeli ya 1B ikiwa na utendaji bora kwa uthabiti kuliko toleo la 270M katika lugha nyingi. Tunatoa seti ya data, modeli zilizofunzwa, na zana ili kupunguza vizuizi kwa watafiti na jamii, kusaidia utafiti wa MT jumuishi zaidi, imara, na wenye msingi wa kitamaduni. Vifaa vyote vinapatikana kwa umma katika¹

## 1 Utangulizi

Jitihada za kuondoa vizuizi vya lugha ulimwenguni pote zimeweka nafasi ya utafsiri wa mashine (MT) kwenye mstari wa mbele katika utafiti wa NLP. Maendeleo ya hivi karibuni katika tafsiri ya mashine ya lugha nyingi yameendeshwa na modeli kubwa za lugha kama vile GPT-4 (Hurst et al., 2024; Achiam et al., 2023; OpenAI, 2023), o1 (Jaech et al., 2024) LLaMA (Touvron et al., 2023; Dubey et al., 2024), Mistral (Chaplot, 2023), Qwen3 (Yang et al., 2025), Gemma (Team et al., 2025), BLOOM (Le Scao et al., 2023), na kuongezeka kwa korasi za lugha nyingi kwa lugha zenye rasilimali chache (LRLs) (Adelani et al., 2022b; Etori et al., 2025). Modeli hizi zinaonyesha uwezo mkubwa kati ya lugha na sasa zinatumika kwa upana katika kazi za tafsiri (Guo et al., 2024; Li et al., 2024). Hata hivyo, faida kutoka kwa maendeleo haya bado hazigawanywi kwa usawa (Emezue and Dossou, 2022a; Orife et al., 2020a; Adebara et al., 2023). Licha ya kuongezeka kwa hamu ya tafsiri ya mashine kwa lugha za Afrika, mifumo mingi iliyopo bado inaweka kipaumbele lugha zenye rasilimali nyingi (Costa-Jussà et al., 2022), na kutoa msaada mdogo kwa lugha za Afrika Mashariki (Akera et al., 2022a; Martinus and Abbott, 2019). Angalia Jedwali 1.

p01-01.png

Mchoro 1: Safari: MT ya lugha nyingi kwa lugha 53 za Afrika Mashariki iliyofanywa fine-tuning kwenye AfriMMT-EA²

Katika muongo uliopita, utafiti wa MT wa Afrika umefanya maendeleo kupitia mifumo mipya (Elmadany et al., 2024a; Costa-Jussà et al., 2022; Üstün et al., 2024; Conneau, 2019; Adelani et al., 2021; Tonja et al., 2024a; Buzaaba et al., 2025), viwango vya kurejelea (Adelani et al., 2022b; Goyal et al., 2022; Reid et al., 2021a), na mfumo wa tathmini kama AfriCOMET (Wang et al., 2024). Hadi sasa, Afrika Mashariki inaendelea kuwa na ufunikaji mdogo wa lugha, na vipimo linganishi vilivyopo vya pan-Afrika vinaimarisha pengo hili kwa kutegemea sehemu ndogo ya lugha zinazotumika kwa kawaida, na kuacha nyingine nyingi, kama vile lahaja za Tanzania, zimesahauliwa kabisa.

Utafiti wa hivi karibuni umechunguza mbinu ya modeli yenye mwelekeo wa kikanda kama njia mbadala ya kufunika lugha nyingi duniani kote. SEA-LION (Ng et al., 2025), SeaLLM (Nguyen et al., 2023), na Sailor (Dou et al., 2024) zinaonyesha ufanisi wa modeli hizi kwa lugha za Asia ya Kusini-Mashariki (SEA) kwa kuendeleza modeli wazi za lugha nyingi LLaMA (Touvron et al., 2023) na Qwen (Bai et al., 2023). Katika Afrika, InkubaLM (Tonja et al., 2024a) na Sunflower (Akera et al., 2025) hupanua hii, na kuonyesha uwezekano wa uundaji wa mifano ya kikanda.

p02-01.png

Jedwali 1: Ulinganisho wa kufunika kwa Afrika Mashariki katika seti za data na mifumo ya MT iliyopo.

Ili kushughulikia pengo hili, tunatumia mbinu ya uundaji wa modeli wa kikanda kwa lugha za Afrika Mashariki, tunatangaza AfriMMT-EA, kipimo linganishi cha MT cha lugha nyingi, cha kikoa nyingi chenye kiwango kikubwa kinachofunika lugha 53 katika Kenya, Uganda, Tanzania, Rwanda, na Ethiopia. Tunaboresha Gemma-3-(270M na 1B) (Team, 2025a) kwenye jozi zote 714,490 za tafsiri kupitia maelekeo 66 ya upande mmoja (tokeni 43M+). Mifano yetu inafikia utendaji wa SOTA ikilinganishwa na mfano wa msingi. Tunatathmini mifano yetu dhidi ya Open LLM Leaderboard³ Tunafupisha mchango wa makala yetu kama ifuatavyo:

Tunatanguliza AfriMMT-EA, seti ya data ya MT ya kikoa nyingi yenye ukubwa mkubwa na inayolenga eneo maalum kwa mara ya kwanza kwa Afrika Mashariki. Inafunika lugha za ndani 53 zilizochaguliwa kutoka vyanzo mbalimbali na kutafsiriwa kwa sehemu na wasemaji asilia. Uchambuzi wa kina wa michango yetu kwa suala la idadi ya tokeni, jozi za tafsiri, na ufunikaji wa kikoa, kwenye jedwali 9

Tunaupanua ufunikaji wa lugha katika utafiti wa MT kwa kuingiza lugha 11 za Kenya na 12 za Tanzania katika mazingira ya kawaida ya MT, ikiwa ni pamoja na lugha moja hatarini, lugha moja iliyopotea, na lugha moja ambayo haikuwa na msaada wa NLP ya kidijitali hapo awali

Tumeboresha Gemma-3-270M na Gemma-3-1B, tukatoa mifano yetu, iliyopewa jina la Safari-270M na Safari-1B, kwenye AfriMMT-EA na kutoa tathmini kamili katika lugha zote 53, ambapo mifano yetu ya safari iliyobadilishwa kikanda imekuwa ikifanya vizuri kuliko mifano yao ya msingi ya Gemma na modeli linganishi imara ya wazi ya lugha nyingi.

## 2 Kazi Zinazohusiana

## 2.1 MT ya Lugha Nyingi kwa Ajili ya Lugha za Afrika

Utafiti wa MT kihistoria umeweka kipaumbele lugha zenye rasilimali nyingi (Reid et al., 2021a; Robinson et al., 2024; Workshop et al., 2022), na kuziacha lugha za Afrika zikiwakilishwa vibaya kutokana na data chache za mafunzo na tathmini (Adelani et al., 2022a; Etori and Gini, 2024; Ojo et al., 2023), huku nyingi zikiwa bado hazina mifumo ya kuaminika ya MT (Akera et al., 2022a). Ingawa kuna juhudi za kufunika eneo kubwa zaidi (Nekoto et al., 2020; Bayes et al., 2024), pengo kubwa la rasilimali linaendelea kuwepo. Zana zinazopo kama vile Google Translate, Masakhane MT (Orife et al., 2020b) na korasi za lugha nyingi za zamani (Agic na Vulic, 2019) zinatoa msaada wa sehemu tu, huku Kiswahili ikiendelea kuwa lugha ya Afrika Mashariki iliyobobea zaidi kwa ajili ya MT (De Pauw et al., 2009). LLM za lugha nyingi za hivi karibuni (Achiam et al., 2023; Team et al., 2023; Cui et al., 2025) bado hazihudumii lugha nyingi za Afrika Mashariki (k.m., Bena, Hehe, Suba). Upungufu huu umechochea vigezo na mifano iliyolenga Afrika kama vile IrokoBench (Adelani et al., 2024), AfroBench (Ojo et al., 2023), AfriMTE na AfriCOMET (Wang et al., 2023), InkubaLM (Tonja et al., 2024a), SALT (Akera et al., 2022b), Sunflower (Akera et al., 2025), Lugha-Llama (Buzaaba et al., 2025), Toucan (Elmadany et al., 2024a; Reid et al., 2021b), AfroLingu-MT (Elmadany et al., 2024b), AfroXLM-R (Alabi et al., 2022), na AfroXLMR-Social. Mielekeo ya kikanda, ikiwa ni pamoja na Sunflower (Akera et al., 2025), SEA-LION (Ng et al., 2025), na SeaLLM (Nguyen et al., 2023), inasisitiza zaidi uundaji wa mifano ya kikanda. Kazi yetu inaendeleza mwelekeo huu kwa kulenga wazi lugha za Afrika Mashariki kama vile lahaja za Tanzania, ambazo hazimo katika tafiti za awali za MT.

p03-01.png

Mchoro 2: Usambazaji wa vipashio msingi katika AfriMMT-EA. Nguzo za bluu zinaonyesha jumla ya idadi ya vipashio msingi kwa kila lugha kwenye kiwango cha logariti, kwa kutumia vitambulisho vya ISO. Mstari wa rangi ya machungwa unaonyesha mgao limbikizi wa vipashio msingi katika lugha zote.

p03-02.png

Mchoro 3: Makundi ya nyanja katika seti yetu ya data na usambazaji wake.

## 3 Mbinu na Seti ya Data

Mchakato wetu wa uteuzi wa data unasisitiza ubora wa data (Oladipo et al., 2023) kupitia uchunguzi makini na uteuzi wa vyanzo vilivyopo.

## 3.1 Vigezo vya kuchagua lugha

Tulichagua lugha kutoka nchi tano za Afrika Mashariki, kama ilivyoelezwa katika §1, tukiongozwa na motisha nne. Kwanza, timu yetu inajumuisha wazungumzaji asilia watano kutoka eneo hilo, hasa watatu kutoka Tanzania na wawili kutoka Kenya, ambao ujuzi wao wa lugha uliongoza uteuzi huo. Pili, kama ilivyotajwa katika §2, ukusanyaji wa data, ufafanuzi na usawazishaji wa LRL hutumia rasilimali nyingi, na kufunza mifano inayotegemea data ni gharama kubwa. Kwa hiyo tuliweka kipaumbele lugha zenye seti za data zilizopo, huku wakusanyaji wakitumia uamuzi wao bora katika kutafuta vifaa. Tatu, LLMs na vipimo linganishi vya sasa vinajumuisha lugha chache tu za Afrika kama vile Kiswahili, Hausa, Yoruba, na Amharic (Akera et al., 2025). AfriMMT-EA badala yake inafuata mkakati wa eneo-la-kwanza, lugha-msingi ambao unalenga lugha za Afrika Mashariki kama lengo kuu la utafiti. Nne, nchi hizo tano zinashiriki lugha ya Kiingereza, Kiswahili, na lugha nyingi za asili, ambazo zinaendana na mpangilio wetu wa tafsiri ya upande mmoja. Kwa sababu kipimo chetu linganishi kinajumuisha data chache ya Kiingereza→ndani lakini jozi nyingi za Kiswahili→ndani, Kiswahili hufanya kama nguzo imara ya uhamisho kati ya lugha

## 3.2 Sifa za lugha

Lugha nyingi katika AfriMMT-EA hutumia mfumo wa maandishi wa Kilatini, ukianzia na herufi za kawaida za Kilatini kama vile Kikuyu, Suba, Luganda hadi herufi za Kilatini zilizopanuliwa na kubadilishwa zenye irabu ndefu, konsonanti zilizotanguliwa na nazali, alama za diacritiki, na alama za glottal kama vile Tharaka, Marakwet, Borana, Samburu, Maasai. Tigrinya inaandikwa kwa herufi za Ethiopic Ge'ez na seti yetu ya data inahifadhi hali hiyo.

## 3.3 Vyanzo vya data na muundo

Vyanzo vya Data ya Kikanda: Tulichagua kutoka kwa vyanzo vingi, awali tuligawanya data yetu katika makundi matano makuu: (i) korasi za kidijitali zilizopo, (ii) nyenzo za kimwili au zilizochapishwa zilizobadilishwa kuwa kidijitali, (iii) rasilimali maalum za lugha kama vile kamusi, hadithi za kitamaduni (kamusi, orodha za maneno, na hadithi za kitamaduni); (iv) hati za jamii na zilizotengenezwa ndani ya eneo, kama vile tafsiri za maandishi yaliyopo na mzungumzaji asilia; na (v) seti za data zilizochaguliwa moja kwa moja, zilizokusanywa na kufafanuliwa kupitia jukwaa letu la kuchagua data lililoonyeshwa katika Mchoro 6.

## 3.4 Muundo wa Nyanja na Usambazaji

Korasi yetu inafunika nyanja nyingi, kama ilivyofupishwa katika Mchoro 3, Jedwali 2 na Jedwali 7. Kenya inachangia katika uwanja mpana zaidi, ikiwa ni pamoja na siasa, dini, hadithi fupi, hadithi za utamaduni, kilimo, fasihi ya Afrika, rasilimali za maneno, elimu, na huduma za afya. Sehemu kubwa inatoka kwenye korasi za dini, zikiwa zimechukuliwa hasa kutoka Bible Translation & Literacy (BTL) na Bible.com. Data zinakamilishwa na vitabu vilivyobadilishwa kuwa dijiti, PDF, na nyaraka za kitamaduni zilizochakatwa kupitia Gemini-GUI, na kwa machapisho yaliyopatikana kwa umma na korasi za utafiti (Mbogho et al., 2025; Wanjawa et al., 2022a; Adelani et al., 2022b; Team et al., 2022; Tiedemann, 2012). Tanzania. Kama ilivyonyeshwa katika Jedwali 2, data za Tanzania zinawakilisha 14.4% ya korasi na zimechukuliwa hasa kutoka dini, msamiati, na vyanzo vilivyochangishwa na watu. Sehemu iliyotokana na umati wa kompyuta ilikusanywa kupitia kiolesura cha tafsiri kinachotumia mtandao na kilichodhibitiwa, ambapo wazungumzaji asilia walituma na kuthibitisha tafsiri kama inavyoonyeshwa katika Mchoro 6.

## 3.5 Ukusanyaji wa Data

Tuligawanya mbinu yetu ya ukusanyaji wa data katika hatua kuu tatu: kutafuta na kukusanya, uchimbaji na usawazishaji. Kisha tulifuata mchakato uliopangwa wa ukusanyaji wa data. (i) Kwanza tulipata rasilimali za lugha zilizopo kwa kutafuta katika hifadhidata za utafiti na injini za utafutaji. Hasa, tulitafuta jina la lugha katika ACL Anthology na kutumia mchanganyiko wa maneno muhimu kama vile "[language name] machine translation", "[language name] NLP", "[language name] Translation", na "[language name] African MT" kwenye Google Scholar. Tulipanua utafutaji wa korasi sambamba kwa kutumia hifadhidata ya Lanfrica na injini ya utafutaji wa Google kwa ujumla. Kwa kuzingatia idadi kubwa ya matokeo ya maswali, tulilenga kwenye kumbukumbu zilizohusika zaidi. (ii) Pili, tulitafuta kwenye mtandao vitabu, PDF zinazotoa tafsiri au rasilimali za lugha za ziada, ikiwa ni pamoja na Internet Archive. (iii) Tatu, tuliwasiliana na watafiti na wanachama wa jamii kutoka jamii za lugha ili kutambua vyanzo vya data kama vile BTL⁷ Ingawa kiwango cha majibu kilikuwa cha chini, mawasiliano haya yalituwezesha kupata baadhi ya seti za data ambazo zingekuwa hazipatikani vinginevyo. (iv) Nne, tulishirikisha wazungumzaji asili kwa kutuma wito wa kuchangia kazi za tafsiri kwenye mitandao ya kijamii kama vile Facebook na LinkedIn. Hii ilitoa baadhi ya data ya ziada, ingawa washiriki wengi hawakuweza kukamilisha tafsiri kamili. (v) Tano, tulianzisha jukwaa la mtandao, Argilla, ambalo linawawezesha wasemaji asilia wa Afrika Mashariki kuchangia kwa hiari data za MT kwa ajili ya lugha zao¹⁷. Kama inavyoonyeshwa katika Mchoro 6 na Mchoro 8. URL kamili kwa ajili ya rasilimali zote za nje zilizotajwa katika sehemu hii zimeorodheshwa katika Nyongeza J.

Uchimbaji wa Data: Baada ya kukusanya data, tuligawanya rasilimali katika aina saba: (i) seti za data sambamba zilizochapishwa awali, (ii) vyanzo vya wavuti vilivyo na sentensi sambamba zilizopangwa mapema, (iii) vyanzo vya wavuti vilivyo na makala kamili pamoja na tafsiri, (iv) PDF zenye sentensi sambamba zilizopangwa, (v) data iliyotafsiriwa na mwanadamu iliyotengenezwa kupitia jukwaa la Argilla au washiriki wazungumzaji asilia, (vi) tafsiri sambamba za Biblia, na (vii) vyanzo vingine vya PDF. Seti za data sambamba zilizochapishwa hapo awali ziliunganishwa mwanzoni mwa mchakato wa uchimbaji, ikiwa ni pamoja na rasilimali za lugha moja kama vile KenTrans (Wanzare et al., 2022), Kencorpus (Wanjawa et al., 2022b), Lumasaba (Nabende et al., 2023), (Mbogho et al., 2025) na (Wanjawa et al., 2022a). Tulibinafsisha taratibu za uchimbaji kwa PDFs, tovuti, na vyanzo vingine, tukitumia Gemini 2.5 Flash (Comanici et al., 2025)¹⁰, pamoja na mtiririko wa kazi unaoendeshwa na prompt ukifuatiwa na uhakiki wa ubora unaohusisha mwanadamu uzioni (Tazama Mchoro 4.). Timu ya uchimbaji na ufafanuzi ilijumuisha wazungumzaji asilia wawili wa Kenya, wazungumzaji asilia watatu wa Tanzania, na mshirika mmoja wa Nigeria aliye na ujuzi wa lugha za Uganda. Ingawa hii haikufunika lugha zote zilizojumuishwa, maarifa ya wafafanuzi kuhusu lugha za kikanda zinazohusiana yalihakikisha usahihi, yakiungwa mkono na udhibiti wa ubora wa makini.

Usawazishaji wa Data: Mchakato wa usawazishaji ulikuwa muhimu sana katika kubadilisha data ya lugha mbili isiyo na mpangilio kuwa data sambamba iliyopangwa kwa muundo inayofaa kwa kazi yetu ya baadaye ya MT. Kwa vyanzo vya wavuti na nyaraka vyenye maandishi yasiyogawanywa na tafsiri zake, tulitumia ugawaji na usawazishaji uliosaidiwa na LLM pamoja na uthibitisho wa binadamu. Kwanza, tulinakili maandishi kutoka kwa lugha lengwa moja kwa moja kutoka kwa jozi ya maandishi ya chanzo asilia kwenye kiolesura cha mtumiaji cha Gemini 2.5 Flash (Comanici et al., 2025), tukiuambia utambue na kulinganisha mipaka ya sentensi zinazolingana kati ya lugha za chanzo na lugha lengwa. Mfumo uligawanya maandishi kulingana na alama ya uakifishaji, mipaka ya kifungu, na ishara za tafsiri kama vile kurudia au viashiria vya diskosi. Kisha tulifika hatua yetu ya uthibitisho wa binadamu. Wafafanuzi walichunguza kwa mkono sehemu zilizosawazishwa ili kurekebisha kutofautiana, sentensi zilizopotea, au usawazishaji usio kamili. Baada ya uthibitisho, jozi zote za sentensi zilizosawazishwa ziliandaliwa na kusafishwa kwa kutumia Excel au Google Sheets na kuhifadhiwa katika muundo wa thamani zilizotenganishwa kwa koma (CSV).

## 3.6 Mfumo wa usindikaji wa awali wa data

Mnyororo wetu wa Usindikaji wa Awali uliundwa ili kutengeneza seti ya data ya tafsiri ya lugha nyingi yenye ubora wa hali ya juu. Mnyororo huo unafuata mfuatano wa kimantiki wa hatua: (i) uingizaji wa data kutoka vyanzo tofauti vya CSV kwa kutambua usimbaji kwa otomatiki, (ii) usafi wa jumla wa maandishi kuondoa kasoro za usimbaji, kurekebisha nafasi nyeupe na alama za uakifishaji, na kuchuja kumbukumbu tupu au zisizo halali, (iii) kuondoa nakala za jozi kamili za tafsiri, (iv) utokenishaji na kuongeza metadata, (v) usindikaji wa pamoja kwa usindikaji wa ufanisi wa lugha nyingi, (vi) mgawanyiko usiobadilika wa mafunzo na majaribio kwa kila jozi ya lugha, (vii) uhakika wa ubora na uthibitisho wa takwimu, na (viii) uhamishaji na uchapishaji wa seti ya data, ikiwa ni pamoja na README kamili yenye takwimu na ufunikaji wa lugha kwa uwezekano wa kurudia.

Mpangilio na Uingizaji wa Data: Seti ya data asilia ilipangwa kwa mpangilio wa hierarki kwa nchi na lugha, na kila jozi ya lugha ikihifadhiwa katika faili tofauti za CSV. Tulitumia utambuzi wa otomatiki wa usimbaji ili kushughulikia faili zenye usimbaji tofauti wa herufi UTF-8, UTF-8-BOM, Latin-1, CP1252, ISO-8859-1, kuhakikisha utoaji sahihi wa maandishi bila kujali muundo wa awali wa faili. Msaada huu wa usimbaji mwingi ulikuwa muhimu kulingana na vyanzo mbalimbali na asili ya kihistoria ya maandishi fulani. Faili zenye maudhui yaliyopotea au yasiyokamilika ziliandikwa kwenye logi kwa ajili ya ukaguzi.

Usafishaji wa Matini: Ili kushughulikia matatizo ya kawaida ya ubora wa data katika korasi zetu, kila sentensi ilichakatwa katika mchakato wa usafishaji wa hatua nyingi. Mchakato wa usafishaji ulianza na kuondoa kwa mfumo vitu visivyofaa vya encoding/alama za UTF-8 zisizo sahihi (k.m. √, ¬, ó)), alama za mpangilio wa baiti, nafasi nyeupe zisizovunjika, na vitu visivyofaa vya herufi zenye upana sifuri kutoka kwa mabadiliko ya muundo wa faili na mchakato wa kidijitali. Semi za kawaida za regex zilitumika kutambua na kuondoa muundo kama vile herufi maalum zenye alama za sauti, vitu visivyofaa vya ukanushi, na mfululizo wa Unicode ulioharibika. Baadaye, tulisawazisha nafasi nyeupe na alama ya uakifishaji, kuondoa alama za lafudhi zilizosimama pekee, kubadilisha hadi ASCII, na kuondoa jozi za tafsiri zilizo fupi kuliko herufi 3 au zinazojumuisha alama za uakifishaji pekee. Tulihesabu vipashio msingi kwa kutumia tokenizer ya Gemma-3 kufuatilia idadi ya vipashio msingi vya chanzo na tafsiri kwa kila jozi, kuruhusu uchambuzi wa uwiano wa urefu wa tafsiri na kutoa taarifa kwa maamuzi ya mafunzo ya modeli.

p05-01.png

Jedwali 2: Usambazaji wa Kijiografia wa jozi za tafsiri kwa nchi. Kenya na Uganda zinaongoza seti ya data, zikiwa na zaidi ya 80% ya data yote.

Kuondoa Makopio na Ugawaji wa Seti ya Data: Ili kuzuia uvujaji wa data na kuhakikisha kujumlisha kwa modeli, tulitekeleza kuondoa makopio kwa makini. Tuliondoa jozi za tafsiri zenye maandishi yanayofanana ya lugha chanzo na tafsiri, na kurekodi kumbukumbu za makopio kwa ukaguzi. Mchakato wa kuondoa makopio ulitumika kwa jumla katika lugha zote ili kuondoa uchafuzi mtambuka kati ya jozi za lugha. Kwa ugawaji wa seti ya data, tulitumia njia ya matabaka ambayo inahifadhi usambazaji wa jozi za lugha katika seti zote mbili za mafunzo na majaribio. Kila jozi ya lugha ilichanganywa kwa kujitegemea kwa kutumia mbegu nasibu isiyobadilika (42) ili kurahisisha kurudia, kisha ikagawanywa kwa kutumia uwiano wa 80/20. Njia inayofanana ambayo inazidisha kufunika data ilitumika kwa lugha zenye jozi chache. Ugawaji huu wa matabaka unahakikisha kila jozi ya lugha inawakilishwa kwa kiasi kinachotosha katika migawanyiko yote miwili huku ikidumisha uhalali wa tathmini. Muundo wa mwisho wa seti ya data una lugha chanzo, lugha lengwa, nchi ya asili, idadi ya vipashio msingi, muhuri wa muda wa usindikaji, na toleo la kichakataji kwa ajili ya ufuatiliaji. Uthibitisho wa takwimu ulithibitisha kuwa hakuna makopio yaliyobaki baada ya usindikaji na ulithibitisha uwiano wa mgawanyiko wa 80/20 katika jozi zote za lugha.

## 4 Mpangilio wa Majaribio

Tunatumia mifano ya lugha iliyofunzwa na kurekebishwa kwa maagizo kama pointi yetu ya kuanzia, tukidhani kuwa uwezo wao wa kimsingi wa kufuata maagizo utasaidia kuhamisha mafunzo kwa ufanisi kwa kazi za tafsiri ya mashine. Mkakati wetu wa uteuzi wa modeli unaupa kipaumbele ufanisi wa makisio unaofaa kwa usambazaji pembezoni na uwezo wa lugha nyingi uliojengeka katika kigawanyaji vipande. Kwa hiyo, tulilenga mifano nyepesi, hasa ikilenga masafa ya chini ya vigezo 1B huku ikiwa na mifano midogo chache kwa kulinganisha. Mifano ya wagombea ni pamoja na Gemma (270M na 1B) (Team, 2025a), Llama 3.2 (1B) (Grattafiori et al., 2024), Qwen 2.5 (0.5B) (Team, 2024; Yang et al., 2024), Phi-4-mini (3.8B) (Xu et al., 2025), na SmolLM2-Instruct (1.7B) (Allal et al., 2025). Kwa kuwa mbinu yetu inategemea kabisa Uboreshaji Unaosimamiwa (SFT) badala ya mafunzo ya awali, tulipima ufanisi wa utokenishaji wa mifano kwa kutumia vipimo viwili: Fertility (wastani wa vipashio msingi kwa neno) na Asilimia ya Maneno Yaliyoendelea (kiwango cha kugawanyika) (Penedo et al., 2025). Kama ilivyonyeshwa kwenye Jedwali 4, vipimo hivi viliongoza uteuzi wetu wa mwisho. Kwa sababu ya vikwazo vya kikompyuta vilivyozuia mafunzo/tathmini kamili ya wagombea wote, tuliendelea na familia ya Gemma kwani ilitoa usawa bora wa ufanisi wa kitokenishaji na ukubwa wa modeli.

p06-01.png

Jedwali 3: Misimbo ya Lugha za ISO, Majina, Familia za Lugha, Mikoa (ambapo lugha zinazungumzwa Afrika), Makadirio ya Wasemaji, Uhai, na Msaada wa Lugha ya Kidijitali, kulingana na Ethnologue (https://www.ethnologue.com).

p07-01.png

Mchoro 4: Mchakato wa Ukusanyaji wa Data. Mfumo wetu unaunganisha utafutaji wa rasilimali, uchimbaji wa maandishi, na usawazishaji wa pande mbili (umati wa kompyuta + msaada wa Gemini) ili kuzalisha data zilizothibitishwa za lugha nyingi za Afrika Mashariki.

p07-02.png

Jedwali 4: Ulinganisho wa vipimo vya ufanisi wa tokenizer (Fertility na PCW) katika mifano ya msingi inayowezekana, vilivyokusanywa katika lugha zote lengwa.

## 4.1 Muhtasari wa kazi

Tunafafanua AfriMMT–EA kama kazi iliyosimamiwa ya MT, ambapo mfano hujifunza kutoka kwa jozi za sentensi zinazolingana (x, y) zilizochukuliwa kutoka kwa mwelekeo wa tafsiri ya Kiswahili→kienyeji na Kiingereza→kienyeji. Kila mfano wa mafunzo unabadilishwa kuwa mazungumzo ya zamu tatu yaliyopangwa kufuatia mfano wa mazungumzo wa Gemma-3: (1) maelekezo ya mfumo yanayoelezea kazi ya tafsiri, (2) ujumbe wa mtumiaji unaotaja mwelekeo wa tafsiri na maandishi ya chanzo, na (3) jibu la msaidizi lenye tafsiri ya lengo, angalia mkakati wa prompt katika Nyongeza I. Kwa sababu kila mfano unajumuisha sehemu za wazi za source_language na translated_language, modeli haihitaji kubashiri lugha lengwa. Wakati wa uboreshaji, tunatumia mafunzo ya jibu pekee, tukitumia hasara tu kwa zamu ya msaidizi na kufunika vipashio msingi vyote vya mfumo na mtumiaji. Wakati wa makisio, modeli hupokea ingizo la zamu mbili (mfumo + mtumiaji) lileile na lazima itengeneze tafsiri lengwa bila upatikanaji wa marejeleo.

## 4.2 Modeli za msingi na za tathmini

Tunatumia Gemma-3-(270M na 1B) (Team, 2025a) kama mifano ya msingi, iliyochaguliwa kwa uwezo wake wenye nguvu wa msamiati wa lugha nyingi na muundo wake mwepesi, ambao unaruhusu uboreshaji kamili na uwekaji katika mazingira yenye rasilimali chache. Ili kuelezea utendaji wa mifano yetu iliyoboreshwa, tunapima dhidi ya LLMs wazi, ikiwa ni pamoja na Meta-Llama-3.3 1B (Dubey and et al., 2024), familia ya Qwen3 (0.6B na 1.7B) (Team, 2025b). Mifano yote ni decoder-pekee ambayo imeonyesha utendaji wenye nguvu wa lugha nyingi.

## 4.3 Vipimo vya Tathmini

Tathmini hutumia sehemu ya majaribio kutoka kwenye seti ya data ileile, iliyochujwa ili kulingana na mwelekeo wa lugha uliofunzwa. Tunahesabu vipimo vitatu vinavyokamilishana: BLEU (Papineni et al., 2001), chrF++ (Popović, 2017), na TER (Snover et al., 2006), kufuata mazoea ya kawaida ya MT. Metriki zote zimehesabiwa kwa kutumia maktaba ya sacrebleu (Post et al., 2025) yenye utokenishaji wa kimataifa. Matokeo yanakusanywa katika ngazi ya kila jozi ya lugha moja moja, na kupimwa kwa idadi ya mifano ya mtihani ili kuhesabu wastani wa jumla. Tunarekodi mchanganuo wa ushabaha, adhabu ya ufupi, na wastani wa urefu wa mfumo dhidi ya urefu wa marejeleo.

## 4.4 Mkakati wa ingizo

Kama ilivyoelezwa katika §4.1. Tunatumia kiolezo thabiti cha ChatML kinachojumuisha: (i) maagizo ya mfumo yanayofafanua kazi, (ii) ujumbe wa mtumiaji ulio na chanzo, na lugha lengwa, sentensi ya ingizo, (iii) tafsiri ya msaidizi. (Angalia §I).

## 4.5 Uboreshaji wa vigezo vya juu

Mfano uliwekwa kwa urefu wa juu wa mfuatano wa tokeni 2,048 ili kushughulikia tafsiri ndefu zaidi. Uboreshaji wa vigezo vya juu ulifanywa kwa kutumia mifumo ya Weights & Biases ili kutambua mipangilio bora ya mafunzo. Mchakato wa mafunzo ulitumia kiboreshaji cha AdamW cha biti 8 kwa ufanisi wa kumbukumbu, na ukubwa wa kundi na hatua za kukusanya gredienti zilizotofautiana katika majaribio. Tulitumia ratiba ya kiwango cha kujifunza cha mstari kwa hatua 5 za kupasha joto. Kiwango cha kujifunza, uozaji wa uzito, idadi ya epoki za mafunzo, na ukubwa wa kundi unaofanya kazi (zao la ukubwa wa kundi kwa kila kifaa na hatua za kukusanya gredienti) zilichukuliwa kama vigezo vya juu vinavyohitaji kuimarishwa. Majaribio yote yalitumia uhifadhi wa vituo vya ukaguzi vya gredienti kupitia mfumo wa Unsloth (Han et al., 2023) ili kupunguza matumizi ya kumbukumbu wakati wa mafunzo. Tafsiri zilizalishwa kwa kutumia usimbuaji wa pupa (jotoridi=0.0) na urefu wa juu wa vipashio msingi 128. Tulitumia makisio ya kundi kwa ukubwa wa kundi wa 256 ili kuongeza kasi ya tathmini, kuchakata seti yote ya majaribio kwa ufanisi.

## 4.6 Uboreshaji unaosimamiwa

Tunafanya uboreshaji unaosimamiwa (SFT) kwenye modeli mbili za msingi, Gemma-3-270M na Gemma-3-1B (Team, 2025a) zilizoelezwa katika §4.2, ili kuzitengeneza maalum kwa lugha ya AfriMMT-EA katika mwelekeo wa lugha 66. Kila mfumo unafundishwa kwa kutumia korasi sambamba iliyopangwa kwa muundo wa mazungumzo pamoja na usawazishaji wa sentensi.

## 4.7 Mazingira ya Makisio

Wakati wa tathmini, mfano hubadilishwa hadi hali ya tathmini na kuulizwa kwa kutumia muundo wa ingizo wa mtindo wa mazungumzo sawa na uliokuwepo wakati wa mafunzo. Kwa kila mfano wa majaribio, tunatengeneza ingizo linalobainisha mwelekeo wa tafsiri pamoja na maandishi ya chanzo. Tafsiri zinazalishwa kwa kutumia usimbuaji wa pupa (jotoridi = 0.0) kwa kiwango cha juu cha tokeni 128 mpya. Ili kuboresha uwezo wa kupitisha, tunafanya makisio ya kikundi: vingizo vinakusanywa katika vikundi vidogo vya ukubwa 16, vinabadilishwa kuwa vipashio msingi, na kusimbuliwa kwenye kifaa. Kwa kila matokeo, vipashio msingi vilivyozalishwa vinavyofuata eneo la ingizo vinatolewa na kubadilishwa tena kuwa maandishi ili kupata tafsiri iliyodhaniwa.

## 4.8 Uandishi wa Logi na Uwezo wa Kuzalisha Upya Matokeo

Alama zote zinahifadhiwa kwenye diski na kurekodiwa kwenye Weights & Biases. Utabiri uliojumlishwa na vipimo kwa kila jozi ya lugha huhifadhiwa kama W&B artefacts kwa ajili ya uwezekano wa kurudia.

## 5 Matokeo na Mjadala

## 5.1 Athari za Uboreshaji wa Kikanda

Mchoro 5 unatoa muhtasari wa utendaji wa chrF++ na BLEU katika maelekezo 66 ya tafsiri ya Kiingereza→kienyeji na Kiswahili→kienyeji, ikilinganisha modeli za msingi za Gemma na aina zao za Safari zilizoboreshwa kikanda na modeli linganishi nyingine za programu huria. Uboreshaji wa eneo unazalisha uboreshaji mkubwa zaidi ya mifumo ya msingi ya Gemma katika karibu jozi zote za lugha. Safari-270M na Safari-1B zinafaulu kwa kiasi kikubwa kuliko modeli zao za msingi, na Safari-1B ikipata utendaji bora na uboreshaji thabiti kwa ujumla. Hasa, kwa tafsiri ya Kiswahili→lugha ya ndani, Safari-1B inapata alama za chrF++ juu ya 35 kwa idadi kubwa ya jozi za lugha, na zaidi ya 50 chrF++ kwa mwelekeo kadhaa wenye ufanisi mkubwa kama vile Kiswahili→Luganda, Kiswahili→Giriama, Kiswahili→Kiingereza, na Kiswahili→Kakwa. Kinyume chake, mifano ya msingi ya Gemma hupata alama za chrF++ chini ya 20 kwa zaidi ya asilimia 80 ya maelekezo ya Kiswahili→kienyeji, na sehemu kubwa iliyobaki katika kiwango cha tarakimu moja.

## 5.2 Ukosefu wa Ulinganifu wa Mwelekeo wa Lugha

Mchoro 5 unaonyesha kutofautiana kwa mwelekeo wazi na thabiti kati ya tafsiri ya Kiingereza→lugha ya ndani na Kiswahili→lugha ya ndani, ambapo tafsiri ya Kiswahili→lugha ya ndani inafanya vizuri zaidi kuliko tafsiri ya Kiingereza→lugha ya ndani katika lugha zote. Mwelekeo huu unapaswa kufasiriwa kwa kuzingatia usambazaji wa data zoezi: modeli zinapata data sambamba nyingi zaidi za Kiswahili→mitaa kuliko Kiingereza→mitaa, na hivyo kuelekeza ujifunzaji kuelekea Kiswahili kama daraja chanzo lenye ufanisi zaidi. Hata chini ya kikwazo hiki, ukubwa wa kutofautiana huo ni mkubwa. Kwa mfano, Kiswahili→Kiingereza hupata 55.26 chrF++ / 33.14 BLEU (Safari-1B), huku Kiingereza→Kiswahili kikiwa dhaifu zaidi kwa 15.28 / 0.50, ikionyesha kwamba mfano huu ni bora zaidi katika kuzalisha Kiingereza kutokana na Kiswahili kuliko kinyume chake. Luhya inaonyesha utendaji karibu na sifuri katika mwelekeo wa Kiingereza (En→Luy: 2.43 chrF++, 0.03 BLEU) lakini inafanya vizuri zaidi kutoka Kiswahili (Sw→Luy: 37.40 / 14.66). Tofauti zinazofanana za mwelekeo zinaonekana kwa Giriama (25.84 / 3.44 dhidi ya 53.95 / 28.25) na Luo (32.84 / 10.03 dhidi ya 42.04 / 18.94). Kati ya mwelekeo wa En→local, lugha zenye ufunikaji bora zaidi wa mafunzo (k.m., En→Lug, En→Kik) zinafikia alama kubwa zaidi kwa kulinganisha.

p09-01.png

Mchoro 5: Alama za mifano ya chrF++ na BLEU kwa Kiingereza→lugha ya ndani na Kiswahili→lugha ya ndani katika mwelekeo wa lugha 66.

## 5.3 Ulinganisho wa ukubwa wa mfano

Katika mwelekeo 66 wa tafsiri katika Mchoro 10 na Mchoro 11, modeli ya Safari-1B ina utendaji bora zaidi, ikifuatiwa na Gemma-3-270M-FT, zote mbili zikizidi modeli linganishi za Qwen kwa tofauti kubwa katika BLEU na chrF++. Hasa, Safari-1B inafikia wastani wa chrF++ wa 33.65 ikilinganishwa na 26.17 kwa Safari-270M, na mpangilio huo huo unashikilia kwa BLEU (wastani 12.06 dhidi ya 6.44). Llama-3-1B daima inashinda zote mbili Qwen3-0.6B na Qwen3-1.7B, na mapengo makubwa zaidi yakionekana kwenye "high-resource". Kwa mfano, katika En↔Sw, Llama-3-1B hutoa viwango vya juu sana vya BLEU na chrF++ kuliko modeli yoyote ya Qwen, na muundo huo huo unashikilia kwa mielekeo mingine yenye sampuli nyingi za majaribio kama vile Kikuyu↔Kiingereza na Kiswahili→Giriama. Qwen3-1.7B inaboresha kwa ufanisi zaidi kuliko Qwen3-0.6B, lakini faida hizi zinabaki kuwa ndogo na hazizibi pengo kubwa la ubora linalopo kati yake na Llama-3-1B.

## 6 Hitimisho

Licha ya idadi kubwa ya wakazi wa Afrika na utajiri wa utofauti wa lugha, mifano ya lugha nyingi inaendelea kutoa ufunikaji mdogo na msaada usio sawa kwa lugha nyingi za Afrika. Katika kazi hii, tulitanguliza AfriMMT-EA, seti ya data ya tafsiri ya mashine ya kikoa nyingi yenye kiwango kikubwa inayofunika lugha 53 za Afrika Mashariki katika mwelekeo 66 wa tafsiri. Kwa kutumia AfriMMT-EA, tumeboresha mifano ya GEMMA 3-270M na 3-1B ili kuzalisha mifano iliyolenga Afrika Mashariki, ambayo tumeitoa kama Safari-270M na Safari-1B, na kuanzisha msingi imara wa MT kwa lugha za Afrika Mashariki. Matokeo yetu yanaonyesha kuwa kuratibu na kuboresha data za eneo maalum huboresha kwa kiasi kikubwa ubora wa tafsiri kuliko mifano ya msingi ya lugha nyingi, hasa kwa mwelekeo wa Kiswahili→lugha za mitaa na lahaja za kawaida za eneo. Mifano yetu ya Safari na seti za data zimepatikana kwa umma ili kusaidia Utafiti wa Tafsiri ya Mashine kwa Lugha Zenye Rasilimali Chache. Tunasisitiza haja ya kupanua data za LRL kwa ajili ya seti za data zilizolenga mikoa, zote mbili kama vipimo linganishi vya tathmini na kama rasilimali za fine-tuning kwa ajili ya mifumo ya MT inayojumuisha utamaduni.

## Mipaka na Kazi ya Baadaye

1. Utafiti wetu unahusisha lugha 53 kutoka nchi tano za Afrika Mashariki (Kenya, Uganda, Tanzania, Ethiopia, na Rwanda). Upanuzi hadi nchi nyingine ulizuiwa na upatikanaji wa data na rasilimali za uratibu wa data, kuweka AfriMMT-EA kama hatua ya msingi kwa upanuzi wa MT wa kikanda katika siku zijazo.

2. Mafunzo ya modeli yalikuwa na vikwazo vya rasilimali za kikompyuta na kifedha. Kwa matokeo hayo, tulifanya uboreshaji kwa modeli mbili tu za Gemma-3 na kutathmini mifumo ya programu huria, ikimaanisha pengo la utendaji lililoshuhudiwa linaweza kushindwa kufafanua eneo lote la MT ya lugha nyingi. Ulinganisho wa modeli pana na uondoaji vipengele bado ni mwelekeo muhimu wa siku zijazo.

3. Ingawa tunategemea seti za data zilizotolewa hadharani chini ya leseni za CC BY na kutambua vyanzo kwa usahihi, AfriMMT-EA inajumuisha data nyingi zaidi za Kiswahili→lugha ya ndani kuliko Kiingereza→lugha ya ndani, jambo linalosababisha kutokuwa na usawa katika utendaji wa mwelekeo. Kazi ya siku zijazo itapanua ufunikaji wa Kiingereza→lugha ya ndani ili kupunguza kutokuwa na usawa huu.

4. Tunatambua kwamba BLEU na chrF zinaweza kuwa haziaminiki kwa lugha zenye utajiri wa mofolojia, lugha za LR za Afrika Mashariki, na hivyo zinaweza kuwakilisha vibaya ubora wa kweli wa tafsiri. Kazi ya baadaye inapaswa kujumuisha tathmini za binadamu na vipimo vya semantiki ili kutoa tathmini sahihi zaidi.

## Mazingatio ya kimaadili

Lugha za Afrika Mashariki zimekuwa zikiachwa mbali kwa muda mrefu katika utafiti wa lugha na teknolojia za kidijitali. Kazi yetu inalenga kuendeleza uwakilishi wa haki katika NLP ya lugha nyingi huku tukikubali historia changamano za kijamii na kitamaduni zinazounda matumizi ya lugha katika eneo hilo. Tunakubali kuwa baadhi ya jamii zinaweza kuwa na maoni tofauti kuhusu thamani ya MT na uundaji wa modeli za lugha. Ingawa baadhi wanaweza kukaribisha zana hizi kwa ajili ya elimu, ufikiaji wa kidijitali, na uhifadhi wa lugha, wengine wanaweza kuwa na wasiwasi kuhusu matumizi mabaya ya data, biashara ya utamaduni, au kupungua kwa utambulisho wa lugha. Tunaamini kwamba faida za kijamii zinazidi hatari hizi, hasa katika kuunga mkono maendeleo ya LRL.

Seti yetu ya data inajumuisha maandishi ya kitamaduni, kidini, na kihistoria ambayo yanaweza kuakisi mitazamo ya zamani au nyeti. Hatupendekezi maoni hayo bali tunayahifadhi ili yadumishe uhalisia wa lugha. Takwimu zote zilikuwa ama zinapatikana kwa umma au zimeshirikishwa kwa ridhaa. Ingawa mkusanyiko wetu unawakilisha lugha nyingi, huenda haukujumuisha tofauti zote za lahaja au jamii, na huenda ukaleta upendeleo.

Tunapendekeza kuendelea na tathmini katika lahaja na maeneo mbalimbali na tunasisitiza kuwa rasilimali hizi hazipaswi kutumika kwa madhumuni hasi. Hatimaye, zana za AI kama ChatGPT, Gemini zilitumika kusaidia nyaraka; matokeo yote yalitazamwa ili kuhakikisha usahihi, heshima ya kitamaduni, na kufuata Kanuni za Maadili za ACL.

## Shukrani

Tungependa kuwashukuru Kampuni ya Sartify Limited na PAWA-AI kwa kutoa msaada wa kiutendaji kwa ajili ya ukusanyaji wa data na upatikanaji wa rasilimali za kihesabu. Tunawashukuru pia wajitoleaji wote, wachangiaji wa data, wafafanuzi, na wachapishaji kwa msaada wao na kwa kutoa ruhusa ya kupata vifaa vilivyotumika katika utafiti huu.

## Maelezo

1 Hifadhi ya mradi: https://github.com/NEtori21/Multilingual-Machine-Translation-for-East-Africa

3 https://github.com/hiyouga/LlamaFactory.

4 Taarifa za uainishaji wa lugha na uhai wake zilipatikana kutoka https://www.ethnologue.com/.

5 https://translate.google.com

6 https://www.masakhane.io/

7 Viungo vya chanzo: btlkenya.org, bible.com, hf.co/datasets/allandclive/UgandaLex2

8 Viungo vya chanzo: https://aclanthology.org, https://scholar.google.com, https://lanfrica.com/

9 https://archive.org/

10 https://wandb.ai/site/

11 https://github.com/AAUThematic4LT

## Marejeo

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively Multilingual Language Models for Africa. ArXiv:2212.10785 [cs].

David I Adelani, Dana Ruiter, Jesujoba O Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in yor\ub\'a-english neural machine translation. arXiv preprint arXiv:2103.08647.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. ArXiv:2205.02022 [cs].

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, et al. 2024. Irokobench: A new benchmark for african languages in the age of large language models. arXiv preprint arXiv:2406.03368.

Zeljko Agic and Ivan Vulic. 2019. Jw300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics. Available at: https://scholar.google.com/scholar?cluster=8239399398272024687&hl=en&as_sdt=0,24.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Maxamed Axmed, et al. 2023. Mega: Multilingual evaluation of generative ai. arXiv preprint arXiv:2303.12528.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022a. Machine Translation For African Languages: Community Creation Of Datasets And Models In Uganda.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022b. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, et al. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2025. Smollm2: When smol goes big – data-centric training of a small language model.

Jinze Bai, Shuai Bai, Yunfei Chu, Zeyu Cui, Kai Dang, Xiaodong Deng, Yang Fan, Wenbin Ge, Yu Han, Fei Huang, et al. 2023. Qwen technical report. arXiv preprint arXiv:2309.16609.

Edward Bayes, Israel Abebe Azime, Jesujoba O Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A Etori, Shamsuddeen Hassan Muhammad, et al. 2024. Uhura: A benchmark for evaluating scientific question answering and truthfulness in low-resource african languages. arXiv preprint arXiv:2412.00948.

Peter F Brown, John Cocke, Stephen A Della Pietra, Vincent J Della Pietra, Frederick Jelinek, John D Lafferty, Robert L Mercer, and Paul S Roossin. 1990. A statistical approach to machine translation. Computational Linguistics, 16(2):79–85.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Devendra Singh Chaplot. 2023. Albert q. jiang, alexandre sablayrolles, arthur mensch, chris bamford, devendra singh chaplot, diego de las casas, florian bressand, gianna lengyel, guillaume lample, lucile saulnier, lélio renard lavaud, marie-anne lachaux, pierre stock, teven le scao, thibaut lavril, thomas wang, timothée lacroix, william el sayed. arXiv preprint arXiv:2310.06825, 3.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

A Conneau. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Menglong Cui, Pengzhi Gao, Wei Liu, Jian Luan, and Bin Wang. 2025. Multilingual machine translation with open large language models at practical scale: An empirical study. arXiv preprint arXiv:2502.02481.

Guy De Pauw, Peter Waiganjo Wagacha, and Gilles-Maurice de Schryver. 2009. The sawa corpus: a parallel corpus english-swahili. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 9–16.

Longxu Dou, Qian Liu, Guangtao Zeng, Jia Guo, Jiahui Zhou, Wei Lu, and Min Lin. 2024. Sailor: Open language models for south-east asia. arXiv preprint arXiv:2404.03608.

Abhimanyu Dubey and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.12345.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Kevin Duh, Paul McNamee, Matt Post, and Brian Thompson. 2020. Benchmarking neural and statistical machine translation on low-resource african languages. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2667–2675.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. Ccaligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024a. Toucan: Many-to-many translation for 150 african language pairs. arXiv preprint arXiv:2407.04796.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024b. Toucan: Many-to-Many Translation for 150 African Language Pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2022a. MMTAfrica: Multilingual Machine Translation for African Languages. ArXiv:2204.04306 [cs].

Chris C Emezue and Bonaventure FP Dossou. 2022b. Mmtafrica: Multilingual machine translation for african languages. arXiv preprint arXiv:2204.04306.

Naome Etori and Maria Gini. 2024. Rideke: Leveraging low-resource twitter user-generated content for sentiment and emotion detection on code-switched rhs dataset. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 234–249.

Naome A Etori, Kevin Lu, Randu Karisa, and Arturs Kanepajs. 2025. Lag-mmlu: Benchmarking frontier llm understanding in latvian and giriama. arXiv preprint arXiv:2503.11911.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-english machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Jiaxin Guo, Hao Yang, Zongyao Li, Daimeng Wei, Hengchao Shang, and Xiaoyu Chen. 2024. A novel paradigm boosting translation capabilities of large language models. arXiv preprint arXiv:2403.11430.

Mandy Guo, Qinlan Shen, Yinfei Yang, Heming Ge, Daniel Cer, Gustavo Hernandez Abrego, Keith Stevens, Noah Constant, Yun-Hsuan Sung, Brian Strope, et al. 2018. Effective parallel corpus mining using bilingual sentence embeddings. arXiv preprint arXiv:1807.11906.

Daniel Han, Michael Han, and Unsloth team. 2023. Unsloth.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In International conference on machine learning, pages 4411–4421. PMLR.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, et al. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, et al. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Huda Khayrallah and Philipp Koehn. 2018. On the impact of various types of noise on neural machine translation. arXiv preprint arXiv:1805.12282.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagnè, Alexandra Sasha Luccioni, François Yvon, and Matthias Gallé. 2023. Bloom: A 176b-parameter open-access multilingual language model. Preprint. Available at https://inria.hal.science/hal-03850124/.

Jiahuan Li, Hao Zhou, Shujian Huang, Shanbo Cheng, and Jiajun Chen. 2024. Eliciting the translation ability of large language models via multilingual finetuning with translation instructions. Transactions of the Association for Computational Linguistics, 12:576-592.

Edwin A. Locke and Gary P. Latham. 2002. Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9):705–717.

Laura Martinus and Jade Z. Abbott. 2019. A Focus on Neural Machine Translation for African Languages. ArXiv:1906.05685 [cs].

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, and Vivian Oloo. 2025. Building low-resource african language corpora: A case study of kidawida, kalenjin and dholuo. arXiv preprint arXiv:2501.11003.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Crosslingual generalization through multitask finetuning. arXiv preprint arXiv:2211.01786.

Peter Nabende, Naomi Muzaki, Claire Babirye, Jonathan Mukiibi, Jeremy Tusubira, Joyce Nakatumba-Nabende, and Andrew Katumba. 2023. Lumasaba Monolingual Corpus.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Jane Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkabir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Espoir Murhabazi, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Emezue, Bonaventure Dossou, Blessing Sibanda, Blessing Itoro Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages. ArXiv:2010.02353 [cs].

Raymond Ng, Thanh Ngan Nguyen, Yuli Huang, Ngee Chia Tai, Wai Yi Leong, Wei Qi Leong, Xianbin Yong, Jian Gang Ngui, Yosephine Susanto, Nicholas Cheng, et al. 2025. Sea-lion: Southeast asian languages in one network. arXiv preprint arXiv:2504.05747.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, et al. 2023. Seallms–large language models for southeast asia. arXiv preprint arXiv:2312.00738.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. Afrobench: How good are large language models on african languages. In 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1963–1978.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168.

OpenAI. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020a. Masakhane – Machine Translation For Africa. ArXiv:2003.11529 [cs].

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020b. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2001. BLEU: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting on Association for Computational Linguistics - ACL '02, page 311, Philadelphia, Pennsylvania. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post, Martin Popel, and Ozan Caglayan. 2025. Sacrebleu. Version 2.5.1.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021a. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021b. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. ArXiv:2109.04715 [cs].

Nathaniel R Robinson, Raj Dabre, Ammon Shurtz, Rasul Dent, Onenamiyi Onesi, Claire Bizon Monroc, Loïc Grobol, Hasan Muhammad, Ashi Garg, Naome A Etori, et al. 2024. Krey\ol-mt: Building mt for latin american, caribbean and colonial african creole languages. arXiv preprint arXiv:2405.05376.

Sebastian Ruder, Noah Constant, Jan Botha, Aditya Siddhant, Orhan Firat, Jinlan Fu, Pengfei Liu, Junjie Hu, Dan Garrette, Graham Neubig, et al. 2021. Xtreme-r: Towards more challenging and nuanced multilingual evaluation. arXiv preprint arXiv:2104.07412.

Felipe Sánchez-Martínez, Víctor M Sánchez-Cartagena, Juan Antonio Pérez-Ortiz, Mikel L Forcada, Miquel Espla-Gomis, Andrew Secker, Susie Coleman, and Julie Wall. 2020. An english-swahili parallel corpus and its use for neural machine translation in the news domain. In Proceedings of the 22nd Annual Conference of the European Association for Machine Translation, pages 299–308.

Edoardo Signoroni and Pavel Rychlỳ. 2023. Evaluating sentence alignment methods in a low-resource setting: An english-yorùbá study case. In Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 123–129.

Steve Sloto, Brian Thompson, Huda Khayrallah, Tobias Domhan, Thamme Gowda, and Philipp Koehn. 2023. Findings of the wmt 2023 shared task on parallel data curation. In Proceedings of the Eighth Conference on Machine Translation, pages 95–102.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning. arXiv preprint arXiv:2008.00401.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Gemma Team. 2025a. Gemma 3.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, et al. 2025. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

NLLB Team, Marta R. Costa-jussà, James Cross andOnur Çelebiand Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang anf Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Qwen Team. 2024. Qwen2.5: A party of foundation models.

Qwen Team. 2025b. Qwen3 technical report.

Jörg Tiedemann. 2012. OPUS – an open source parallel corpus. In Proceedings of LREC 2012, pages 2214–2218.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, et al. 2024a. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Atnafu Lambebo Tonja, Olga Kolesnikova, Alexander Gelbukh, and Jugal Kalita. 2024b. Ethiomt: Parallel corpus for low-resource ethiopian languages. arXiv preprint arXiv:2403.19365.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, et al. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022a. Kencorpus: Kenyan languages corpus.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022b. Kencorpus: Kenyan Languages Corpus.

Lilian D.A Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, Barack Wanjawa, and Lawrence Muchemi. 2022. KenTrans: A Parallel Corpora for Swahili and local Kenyan Languages.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Haoran Xu, Baolin Peng, Hany Awadalla, Dongdong Chen, Yen-Chun Chen, Mei Gao, Young Jin Kim, Yunsheng Li, Liliang Ren, Yelong Shen, et al. 2025. Phi-4-mini-reasoning: Exploring the limits of small reasoning language models in math. arXiv preprint arXiv:2504.21233.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Keqin Chen, Kexin Yang, Mei Li, Mingfeng Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yu Wan, Yunfei Chu, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, and Zhihao Fan. 2024. Qwen2 technical report. arXiv preprint arXiv:2407.10671.

## A Mapitio ya Maandiko

## B Viwango vya Tathmini, Uundaji wa Seti ya Data, na Rasilimali za MT

Viwango vya tathmini ya lugha nyingi kama vile MEGA (Ahuja et al., 2023), XTREME (Hu et al., 2020), FLORES-101 (Goyal et al., 2022), FLORES-200 (Team et al., 2022), XTREME-R (Ruder et al., 2021), na COMET (Rei et al., 2020) vinajumuisha seti ndogo tu ya lugha za Afrika, na hivyo kuzuia faida yake katika kutathmini ubora wa MT katika mazingira yenye rasilimali chache. Hata hivyo, mfumo wa MT ni mzuri tu kama data zoezi zake (Sloto et al., 2023): korasi sambamba za ubora wa juu bado ni kiwango cha dhahabu, zikiwa na ishara ya lugha mbili iliyolinganishwa inayohitajika kwa kujifunza tafsiri thabiti (Signoroni and Rychlỳ, 2023; Sánchez-Martínez et al., 2020; Duh et al., 2020; Locke and Latham, 2002; Brown et al., 1990). Hata hivyo, kupata matini sambamba safi ni moja ya changamoto thabiti zaidi za MT, hasa kwa LRL (Guo et al., 2018), ambapo kelele kutokana na kutolingana, sehemu zisizotafsiriwa, au tafsiri zisizo sahihi zinaweza kupunguza uwezo kwa kiasi kikubwa (Khayrallah and Koehn, 2018). Data sambamba kwa kawaida hutengenezwa kupitia ulinganisho wa hati, ulinganisho wa sentensi, au uchimbaji kutoka kwa korasi zinazolingana (Sloto et al., 2023), na tunatumia njia hizi zote ili kutoa matini sambamba safi (Signoroni and Rychlỳ, 2023). Miradi kadhaa imeendeleza MT ya Afrika—ikiwemo Masakhane (Orife et al., 2020b), MAFAND-MT (Adelani et al., 2022b), AfroBench (Ojo et al., 2025), Cheetah (Adebara et al., 2024), MMTAfrica (Emezue and Dossou, 2022b), na EthioMT (Tonja et al., 2024b). AfriMMT-EA inapanua mstari huu wa kazi kwa kuanzisha korasi sambamba za kikoa nyingi kwa kiwango kikubwa kwa lugha 53 za Afrika Mashariki.

## C Muundo wa Nyanja

## C.1 Uganda

Uganda. Lugha za Uganda zinafanya sehemu ya pili kubwa zaidi ya korasi (35.5%; Jedwali 2). Data nyingi zinatoka kwenye UgandaLex2⁷, seti ya data sambamba inayotokana na Biblia kwa lugha 24, ikiongezewa na michango midogo kutoka mtandaoni na jamii. Tunaendelea kupanua ufunikaji wa nyanja kwa kutumia rasilimali za Luganda, kama vile Luganda010224, Luganda_Sci-Math-Bio_Translations, Crowd-Validated-Paths, na luganda_test_select—ambazo zinashughulikia elimu, sayansi, na jamii (Nyongeza J

## C.2 Ethiopia na Rwanda

Mikoa ya Ethiopia na Rwanda inachangia 0.5% na 0.9% ya korasi mtawalia, kama ilivyonyeshwa kwenye Jedwali 2, ikichukuliwa hasa kutoka kwa nyenzo zilizochapishwa na kupatikana kwa umma, ikiwa imeundwa na sekta mchanganyiko na ya kidini. Jedwali 7 linaeleza usambazaji wa jozi za tafsiri, idadi ya tokeni, na uwakilishi wa lugha, wakati Jedwali 3 linatoa vitambulisho vya ISO, familia za lugha, na mikoa inayozungumzwa kwa kila lugha.

## D Lugha na Mwelekeo wa Tafsiri

AfriMMT-EA inashughulikia lugha 53 kutoka nchi tano za Afrika Mashariki: 24 nchini Kenya, 15 nchini Uganda, 11 nchini Tanzania, 1 nchini Rwanda, na 2 nchini Ethiopia. Lugha hizi huhesabiwa katika familia za lugha za Kiniger-Kongo, Nilo-Sahara na Afro-Asiatiki. Kipimo linganishi kina lugha 11 za Tanzania na 12 za Kenya ambazo hazikuwa na ufunikaji wa MT hapo awali. Kiswahili na Kiingereza hutumika kama lugha za mpito (Jedwali 2). Tunatoa mwelekeo 66 wa tafsiri: 19 Kiingereza→ndani na 47 Kiswahili→ndani. Kati ya hizi, lugha 13 zinajumuisha Kiingereza→X na Kiswahili→X (mwelekeo 26). Mwelekeo 6 wa Kiingereza pekee na 34 wa Kiswahili pekee uliobaki unaonyesha data inayopatikana (Jedwali 11).

## E Muundo wa data

Jedwali 6 linaonyesha mfumo wa CSV uliotumika kwa seti ya data iliyolinganishwa. Mkusanyiko huo unajumuisha jumla ya jozi 714,490 za tafsiri, kila moja ikihifadhiwa kama safu iliyopangwa ambayo inataja lugha chanzo na lugha lengwa, maandishi ya asili, uwakilishi wake wa vipashio msingi, sehemu iliyotafsiriwa, na kipashio msingi cha tafsiri kinacholingana. Mpango huu pia unajumuisha habari za nchi ili kusaidia utambulisho wa kijiografia na uchambuzi unaozingatia lahaja. Sehemu za metadata kama vile alama ya wakati wa usindikaji na toleo la mchakato hutoa ufuatiliaji kamili wa uundaji wa data na kuruhusu uwezekano wa kurudia matokeo katika hatua za usindikaji wa awali na ulinganisho.

Vipimo vya ubora vilivyohesabiwa katika seti kamili ya data vinaonyesha kwamba wastani wa urefu wa maandishi ya chanzo ni herufi 86.1, na wastani wa urefu wa tafsiri ni herufi 90.5, ikionyesha uwiano wa jumla na uthabiti wa sehemu zilizounganishwa. Muundo huu uliowekwa viwango hurahisisha uchanganuzi wa kuaminika, uchambuzi wa lugha nyingi, na muunganisho usio na vikwazo na mifumo ya mafunzo na tathmini za baadaye.

## F Kiolesura cha Tafsiri cha Argilla Kinachotegemea Mtandao

p17-01.png

Mchoro 6: Kiolesura cha tafsiri kinachotegemea wavuti cha Argilla. Mchangiaji kila mmoja anapewa jina la mtumiaji na neno siri vinavyotofautiana kwa lugha maalum ambayo anataka kuchangia, na kuruhusu ufikiaji uliodhibitiwa wa kutuma data ya tafsiri.

## G Maelekezo kwa wafanyakazi wa kujitolea

## H Kiolesura cha Uchimbaji wa Data ya Gemini

p17-02.png

Mchoro 9: Kiolesura cha Uchimbaji wa Data ya Gemini. Kiolesura cha ndani kinachotumika kugawanya moja kwa moja data ya maandishi au maandishi ya sura ya Biblia katika vitengo vinavyolingana na aya au vitengo sambamba, kuthibitisha mpangilio na uthabiti, na kuhamisha nje data iliyopangwa kwa ajili ya ufafanuzi wa hatua zinazofuata na mifumo ya MT.

## I Ingizo kwa Kila Mfano

p18-01.png

Mchoro 7: Kiolesura cha ufafanuzi kwa data sambamba za Kihehe kinachoonyesha sentensi ya chanzo ya Kiswahili na mchakato wa ingizo wa tafsiri ya lengo. Hii ndiyo inayomuonekana mtafsiri baada ya kuingia kwenye kiolesura cha mtandao cha Argilla kilichoonyeshwa katika Mchoro 6.

Orodha 1: Kiolezo cha ingizo cha ChatML kilichotumika kwa mafunzo na tathmini.

p18-02.png

## J Rasilimali za Nje na URL za Seti za Data

## K Muundo wa Data

Muundo wa Data: Seti zetu za data zilizolinganishwa zilihifadhiwa katika muundo wa CSV kwa kutumia shema iliyonyeshwa kwenye Jedwali 6 hapa chini. Rekodi kila moja inawakilisha jozi moja ya tafsiri pamoja na metadata inayoelezea chanzo chake, hatua ya usindikaji, na asili yake.

p19-01.png

Mchoro 8: Posti ya kushirikisha jamii inayotangaza mpango wa AfriMMT-EA. Kampeni hiyo iliwaalika wafanyakazi wa kujitolea, watafiti, na taasisi kote Afrika Mashariki kuchangia data za tafsiri kwa lugha zenye rasilimali chache, kukuza ushiriki wa pamoja na uundaji wa seti ya data ya ngazi ya jamii.

## L Usambazaji wa Lugha

Kama ilivyonyeshwa kwenye Jedwali 7, seti zetu za data zinajumuisha jozi za tafsiri katika lugha 53 za Afrika Mashariki kutoka nchi tano: Uganda, Kenya, Tanzania, Rwanda, na Ethiopia. Jedwali 7 linaonyesha usambazaji wa jozi za tafsiri, idadi ya vipashio msingi, na uwakilishi wa lugha katika seti ya data. Usambazaji wa lugha katika seti ya data si sawa. Lugha ya Luganda (Uganda) inatawala, ikichukua asilimia 22.7 ya korasi yenye jozi 162,446 za tafsiri na zaidi ya milioni 8 za vipashio msingi. Kikuyu (Kenya) ni lugha ya pili kwa kuwakilishwa zaidi kwa asilimia 14.0, ikifuatiwa na Taita (Kenya) kwa asilimia 8.2 na Kiingereza (Kenya) kwa asilimia 7.6. Kwa pamoja, lugha hizi nne zinawakilisha zaidi ya nusu ya seti ya data.

Lugha nyingi (37 kati ya 52) zinawakilisha chini ya 1% ya seti ya data kila moja, ikionyesha usambazaji wa mkia mrefu unaotokana na makusanyo ya lugha yenye rasilimali chache. Kenya inachangia lugha nyingi zaidi katika seti ya data (lugha 21), ikifuatiwa na Uganda (lugha 17) na Tanzania (lugha 11). Rwanda na Ethiopia zinachangia lugha moja na mbili. Idadi ya tokeni inatofautiana sana kati ya lugha mbalimbali, ikiwa na tokeni za chanzo kati ya 408 (Tigrinya) na 3,079,301 (Luganda), na tokeni za utafsiri kati ya 90 (Tigrinya) na 5,061,186 (Luganda). Tofauti hii inaakisi ukubwa tofauti wa seti ya data na sifa za kimorfolojia za kila lugha.

p20-01.png

Jedwali 5: Rasilimali za nje na URL za seti za data zilizorejelewa katika kazi hii.

p20-02.png

Jedwali 6: Muundo wa seti ya data iliyolinganishwa na kuhifadhiwa katika muundo wa CSV.

## M Matokeo ya majaribio

## N Uchambuzi wa Uzalishaji na Usambazaji wa Urefu wa Mfuatano

Ili kuonyesha tofauti za muundo katika lugha zetu, tunakadiria takwimu mbili za kawaida za ngazi ya korasi zinazotumiwa katika tafsiri ya mashine: wastani wa urefu na Fertility. Kwa kila lugha ℓ, ukizingatia jozi Nℓ za tafsiri zenye jumla ya vipashio msingi vya chanzo Sℓ na jumla ya vipashio msingi vya lengo Tℓ, tunafafanua:

p20-patch01.png

Urefu wa wastani wa mlolongo hupima urefu wa kawaida wa sentensi au sehemu inayohusiana na kila lugha, wakati Fertility inachukua kiwango cha upanuzi wa urefu wa tafsiri. Thamani kubwa za Fertility (> 1) zinaashiria kuwa tafsiri za lengo huwa na urefu mkubwa kuliko vyanzo vyake vinavyolingana, mara nyingi zikithibitisha mofolojia ya mnyumbuliko au ya uambishaji yenye nguvu zaidi. Thamani ndogo za uzaaji (< 1) hudokeza miundo tenganishi zaidi au maumbo mafupi zaidi ya uso.

Katika korasi nzima, tunaona tofauti kubwa katika vipimo vyote viwili. Lugha nyingi za Kibantu (k.mf., Luganda, Kikuyu, Suba, Zanaki) zinaonyesha thamani za fertility katika masafa ya 1.2–1.6 na mifuatano lengwa mirefu ya wastani, kulingana na mofolojia yao migumu ya upatanifu na mifumo ya ngeli. Lugha za Niloti kama vile Luo, Pokot na jozi za Kiingereza zinaonyesha fertility karibu na 1.0 au chini, ikithibitisha mofolojia tenganishi zaidi. Lugha za Kibantu za Tanzania kama vile Gogo, Makonde, na Zanaki zinaonyesha baadhi ya mifuatano mirefu zaidi katika seti ya data (kipashio msingi 40–60 wastani), wakati lugha kama vile Taita, Samburu, na Chonyi zinaonyesha urefu wa wastani mfupi sana (< kipashio msingi 15). Matokeo yanaonyesha utofauti mkubwa wa aina za lugha za Afrika Mashariki na kusisitiza umuhimu wa kubadilisha mifano ya MT ili kushughulikia tofauti kubwa katika utajiri wa mofolojia, urefu wa mpangilio, na tofauti ya urefu wa tafsiri kama ilivyoonyeshwa katika Jedwali 12.

Jedwali 7: Takwimu za Lugha kwa Nchi

p21-01.png

p22-01.png

Mchoro 10: Alama za chrF++ na BLEU kwa Kiingereza→kienyeji na Kiswahili→kienyeji katika jozi 66 za lugha kwa mifano

## O Uchambuzi wa modeli huria

## P Maelekezo kwa Watafsiri kutumia jukwaa la Argilla

p23-01.png

Mchoro 11: Alama za chrF++ na BLEU kwa Kiingereza→lugha ya ndani na Kiswahili→lugha ya ndani katika jozi 66 za lugha kwa mifumo.

p24-patch01.png

Jedwali 8: Mchango wa tokeni maalum na jozi za tafsiri kwa lugha 53 za Afrika Mashariki zilizochukuliwa

p25-01.png

Jedwali 9: Michango mahususi ya vipashio msingi na jozi za tafsiri kwa lugha 53 za Afrika Mashariki zilizozingatiwa. Safu ya Vipashio Msingi Vipya inaangazia, kwa herufi nzito, seti zetu za data zilizokusanywa na kutengenezwa upya zilizochangiwa na makala hii, wakati Safu ya Vipashio Msingi Vya Zamani inaakisi rasilimali zilizokuwa zikipatikana awali.

p26-01.png

Jedwali 10: alama za chrF++, BLEU, na TER kwa mifano iliyofanywa fine-tuning katika jozi 66 za lugha za Afrika Mashariki katika ukubwa tofauti wa mifano. Juu ni bora kwa BLEU/chrF++; chini ni bora kwa TER.

p27-01.png

Jedwali 11: Alama za bila mifano za chrF++, BLEU, na TER kwa mifano ya msingi ya Gemma-3-270M na Gemma-3-1B (kabla ya uboreshaji wowote) katika mwelekeo wa lugha 66 za Afrika Mashariki. Kwa kila mwelekeo na kipimo, alama bora imeandikwa kwa herufi nzito (ya juu ni bora kwa BLEU na chrF++; ya chini ni bora kwa TER).

p28-01.png

Jedwali 12: Takwimu za Fertility katika ngazi ya tokeni kwa lugha 53 za Afrika Mashariki, zilizogawanywa katika ngazi za juu (>1.5), za wastani (1.0–<1.5), na za chini (<1.0). Tunahesabu Fertility kama uwiano katika ngazi ya tokeni unaopima ni kiasi gani tafsiri ya lugha lengwa inapanua au kukandamiza maudhui ya sentensi ya chanzo.

p29-01.png

Jedwali 13: Takwimu za urefu wa mpangilio na Fertility kwa lugha zote.

p30-01.png

Jedwali 14: Alama za BLEU na ChrF++ za mwelekeo mbili kwa Llama-3-1B, Qwen-3-0.6B, na Qwen-3-1.7B kwenye jozi za lugha za AfriMMT–EA. X→Y na Y→X zinaashiria mwelekeo wa chanzo na mwelekeo wa kinyume wa tafsiri kwa kila jozi ya lugha.

p31-01.png

Jedwali 15: BLEU na ChrF++ kwa Llama-3-1B kwenye jozi za lugha za AfriMMT-EA zenye mwelekeo mbili. L<sub>1</sub> → L<sub>2</sub> na L<sub>2</sub> → L<sub>1</sub> zina idadi sawa ya sampuli ndani ya kila jozi.

p32-01.png

Jedwali 16: BLEU na ChrF++ kwa Qwen-3-0.6B kwenye jozi za lugha za AfriMMT-EA zenye mwelekeo mbili.

p33-01.png

Jedwali 17: BLEU na ChrF++ kwa Qwen-3-1.7B kwenye jozi za lugha za AfriMMT-EA zenye mwelekeo mbili.

## Mwongozo wa Ufafanuzi wa Tafsiri

## Ufafanuzi wa Kazi

Wafanyakazi wa kujitolea hutafsiri maandishi kati ya Kiswahili (chanzo) na Kihehe (lengo).

## Maelekezo

1. Soma kwa makini maandishi ya Kiswahili.

2. Toa tafsiri sahihi na kamili kwa Kihehe.

3. Bonyeza nje ya sanduku la tafsiri au bonyeza Tab ili uhifadhi ingizo lako.

4. Tathmini ubora wa tafsiri kwa kutumia kiwango kilichotolewa.

## Vidokezo Muhimu

Tafsiri yako inasawazishwa moja kwa moja na uwanja wa Tafsiri ya Mwisho.

Kiashiria cha usawazishaji kinaonyesha ikiwa sehemu zote mbili zinalingana.

Ukihariri Tafsiri ya Mwisho moja kwa moja, bonyeza Sync ili kusasisha tafsiri yako.

## Mwongozo wa Ubora

Hifadhi maana ya maandishi ya chanzo.

Tumia Kihehe asili, chenye ufasaha.

Dumisha sauti na mtindo inapofaa.

Weka istilahi zinazofanana katika tafsiri.

Mchoro 12: Mifano ya Mwongozo wa Ufafanuzi wa Tafsiri ya Mjitolea kwa Kiswahili–Kihehe. Mwongozo huu unapatikana ndani ya kiolesura cha mtandaoni cha Argilla kinachonyeshwa katika Mchoro 7
