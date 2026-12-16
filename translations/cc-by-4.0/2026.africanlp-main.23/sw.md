> Machine translation (sw) of "Evaluating Yoruba Text-to-Speech Systems for Accessible Computer-Based Testing in Visually Impaired Learners" by Kausar Yetunde Moshood, Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, Williams Oluwademilade, https://aclanthology.org/2026.africanlp-main.23/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutathmini Mifumo ya Ubadilishaji wa Maandishi kuwa Usemi ya Kiyoruba kwa Ajili ya Majaribio Yanayotegemea Kompyuta Yanayoweza Kupatikana kwa Wanafunzi Wenye Ulemavu wa Maono

Kausar Yetunde Moshood, Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, Williams Oluwademilade

**Taasisi**  
Kausar Moshood1,2, Victor Olufemi1,3, Oreoluwa Babatunde1,  
Emmanuel Bolarinwa1, and Williams Oluwademilade1  
1LyngualLabs  
2Oregon State University  
3Carnegie Mellon University  


## Muhtasari

Teknolojia ya usemi-kutoka-maandishi (TTS) inatoa uwezo wa kuboresha ufikivu wa mitihani kwa wanafunzi wenye ulemavu wa maono, lakini mifumo iliyopo mara nyingi hufanya kazi vibaya katika lugha ambazo hazijawakilishwa vya kutosha kama Kiyoruba. Utafiti huu unapima mifano ya sasa ya TTS ya Yoruba katika kutoa maudhui ya mitihani kwa wanafunzi watano wenye ulemavu wa kuona kupitia kiolesura cha mtandao. Kabla ya majaribio, mifumo minne ya TTS ya Kiyoruba ililinganishwa; mifumo ya Facebook mms-tts-yor na YarnGPT pekee ndiyo ilitengeneza usemi wa Kiyoruba unaoeleweka. Wanafunzi walipata maswali ya mtihani yaliyotolewa kwa sauti ya binadamu, Braille, na TTS. Wote walipendelea Braille kwa uwazi na uhuru, baadhi walithamini masimulizi ya binadamu, wakati TTS ilikuwa na upendeleo mdogo kutokana na matokeo ya roboti na kutokuwa wazi. Matokeo haya yanaonyesha pengo kubwa kati ya uwezo wa TTS na mahitaji ya watumiaji katika lugha zenye rasilimali chache. Makala hii inaangazia uharaka wa kuendeleza suluhisho za TTS zinazozingatia toni na zinazomlenga mtumiaji ili kuhakikisha upatikanaji wa usawa wa elimu ya kidijitali kwa watu wenye ulemavu wa kuona wanaozungumza lugha ambazo hazijawakilishwa ipasavyo.

## 1 Utangulizi

Upimaji unaotegemea kompyuta (CBT) umekuwa muundo unaokubalika sana katika tathmini za kisasa za elimu, kwa sababu ya faida kama vile uwezo wa kupanuka, utendaji kiotomatiki, na kupunguzwa kwa gharama za kiutendaji. Kwa mfano, mitihani mingi leo kutoka tathmini za shule hadi vyeti vya kitaalamu hutumia utoaji wa kompyuta (Patel et al., 2021). Njia hii huharakisha usimamizi kwa idadi kubwa ya wagombea huku ikipunguza gharama za uchapishaji na usambazaji (Chukwuma-Nosike na Chukwuma, 2023). Hata hivyo, mabadiliko haya ya kidigitali pia yanaleta changamoto kubwa za upatikanaji kwa wanafunzi wenye ulemavu wa kuona. Utafiti umeonyesha kwamba wanafunzi vipofu au wenye uoni hafifu mara nyingi wanakabiliwa na vikwazo na violesura vya kawaida vya CBT, vinavyopunguza uwezo wao wa kujitegemea kupata maudhui ya mtihani (Patel et al., 2021). Matatizo haya yanadhihirika hasa katika miktadha ya lugha zisizowakilishwa ipasavyo, ambapo zana saidizi huenda zisitumie mfumo wa uandishi au usemi wa lugha ya kienyeji (Tubosun, 2023).

Teknolojia za msaada kama vile wasomaji wa skrini na maonyesho ya Braille yamewezesha upatikanaji wa elimu ya kidijiti kwa watumiaji wengi vipofu. Wasomaji wa skrini, kwa mfano, hubadilisha maandishi ya kwenye skrini kuwa sauti au Braille na ni kiolesura kikuu kwa watumiaji wasioona wa kompyuta (American Foundation for the Blind, 2025). Hata hivyo ufanisi wa zana hizi hutofautiana sana kulingana na lugha na miundombinu inayohusika. Lugha nyingi za Afrika, ikiwa ni pamoja na Yoruba, Igbo, na Hausa, kihistoria zimetengwa katika teknolojia, na kusababisha msaada mdogo katika wasomaji wa skrini na wasaidizi wa sauti (Tubosun, 2023). Kwa hakika, hadi hivi karibuni, hakuna msaidizi mahiri mkuu aliyeweza kufanya kazi katika lugha yoyote ya asili ya Afrika, na kuwalazimisha watumiaji kutegemea Kiingereza kwa mrejesho wa sauti (Tubosun, 2023). Pengo hili linamaanisha kwamba wanafunzi wenye ulemavu wa kuona katika mazingira hayo ya lugha wako katika hatari kubwa zaidi ya kutengwa wakati mitihani inapohamia kwenye miundo ya kidijitali.

Mifumo ya maandishi-kwa-usemi (TTS) hutoa njia yenye matumaini ya kufanya upimaji wa kikompyuta (CBT) kuwa rahisi zaidi kwa wanafunzi vipofu na wenye uwezo mdogo wa kuona. Mifumo hii hubadilisha maudhui yaliyoandikwa kuwa matokeo ya kusema kwa wakati halisi, ikiruhusu wanafunzi wenye ulemavu wa macho kuingiliana kwa kujitegemea na maswali na majibu yanayotegemea kompyuta (Dhaliwal na Sharma, 2024). Teknolojia ya TTS imepongezwa kwa "kubadilisha dunia kwa kuwawezesha watu wenye ulemavu kupata habari na kufikia uhuru" (Dhaliwal na Sharma, 2024). Katika mazingira ya mtihani, sauti ya kuaminika ya TTS inaweza kumruhusu mtahiniwa kipofu kusikiliza maswali na kuchagua majibu bila haja ya msomaji wa binadamu au msimamizi, na bila ucheleweshaji wa tafsiri ya Braille. Hata hivyo, mifano mingi ya hali ya juu ya TTS leo imeundwa na kuboreshwa kwa lugha zenye rasilimali nyingi kama vile Kiingereza na Kichina, na kuacha pengo kubwa la utendaji wakati zinatumiwa kwa lugha zenye rasilimali chache zenye toni na miundo changamano kama vile Yoruba (Ogunremi et al., 2024).

Yoruba ni lugha kuu ya Nigeria inayozungumzwa na watu zaidi ya milioni 40 katika Afrika Magharibi (Eberhard et al., 2019). Pia ni moja ya lugha chache za asili za Afrika zinazotolewa kama somo katika mitihani ya kitaifa kama ile inayosimamiwa na Baraza la Mitihani la Afrika Magharibi (WAEC) kwa mfano, kuna karatasi maalum ya lugha ya Yoruba katika mitihani ya sekondari ya juu ya WAEC (waec). Licha ya msingi wake mkubwa wa wasemaji na hadhi yake rasmi katika elimu, hakuna mengi yanayojulikana kuhusu jinsi mifumo ya TTS ya Yoruba inavyoweza kufanya kazi katika mazingira ya CBT kwa wanafunzi wenye ulemavu wa kuona. Hadi sasa, hakuna karibu utafiti wowote uliochapishwa kuhusu kutumia TTS ya Yoruba kutoa mitihani, jambo linaloonyesha pengo la wazi la maarifa ambalo utafiti huu unalenga kujaza.

Katika utafiti huu, tunachunguza uwezekano na ufanisi wa kutumia mifumo ya TTS ya Kiyoruba inayoendeshwa na AI kwa ajili ya kusimamia maswali ya mtihani ya mtindo wa CBT kwa wanafunzi wa shule za sekondari wenye ulemavu wa kuona. Kwa kushirikisha wanafunzi watano vipofu katika mpango wa majaribio, tunapima uzoefu wao kwa kutumia mifano miwili ya TTS ya Yoruba inayopatikana kwa umma, tukilinganisha matokeo na Braille ya jadi na mbinu za masimulizi ya binadamu. Utafiti huu unatoa ufahamu wa kiufundi na ushahidi unaolenga binadamu ili kutoa taarifa kuhusu maendeleo ya teknolojia za elimu zenye ujumuishaji na ufahamu wa lugha. Hatimaye, lengo letu ni kuonyesha kama teknolojia ya sasa ya TTS ina uwezo wa kutoa maudhui ya mitihani ya Yoruba kwa urahisi, na ni maboresho gani yanayohitajika ili kuhakikisha upatikanaji wa usawa wa tathmini za kidijitali kwa wanafunzi wenye ulemavu wa kuona.

## 1.1 Maswali ya Utafiti

Utafiti huu ulifanya majaribio juu ya matumizi ya mifumo ya TTS kusaidia wanafunzi wenye ulemavu wa macho wakati wa mitihani inayotegemea kompyuta (CBTs). Lengo lilikuwa ni kuelewa jinsi mifumo ya TTS ya Kiyoruba ya sasa inavyofaa inapotumika katika hali halisi za mtihani. Maswali yafuatayo ya utafiti yaliongoza utafiti huo:

Uwazi wa matokeo ya TTS: Je, mifumo ya TTS iliyopo kwa lugha ya Yoruba inaweza kusoma maswali ya mtihani kwa uwazi na usahihi kwa wanafunzi vipofu (k.m., kwa ufahamu na usahihi wa kutosha)?

Ufahamu Ukilinganisha na Braille/Sauti ya Binadamu: Je, wanafunzi wenye ulemavu wa kuona wanafahamu maswali yanayotolewa kwa TTS ya Kiyoruba sawa na wanavyofanya kwa Braille au usomaji wa binadamu katika mazingira ya mtihani?

Uzoefu na Mapendeleo ya Wanafunzi: Je, wanafunzi wanahisi vipi kuhusu kutumia TTS katika mazingira ya CBT, hasa kuhusu faraja, umakini, na hisia ya kujitegemea?

## 2 Usuli na Kazi Zinazohusiana

## 2.1 Mifumo ya TTS na Ufikiaji

Mifumo ya TTS ina jukumu kuu katika upatikanaji, hasa kwa watumiaji vipofu na wenye ulemavu wa kuona. Mifumo hii hutumika kwa upana katika visomaji ya skrini, wasaidizi wa kidijitali, na zana za elimu ili kutoa ufikiaji wa kusikika wa wakati halisi wa maudhui yaliyoandikwa (American Foundation for the Blind, 2025; Rella, 2023). Katika mazingira ya elimu, TTS inawawezesha wanafunzi wenye ulemavu wa kuona kujihusisha kwa uhuru na maudhui ya kompyuta, ikiwa ni pamoja na tathmini, bila kutegemea msaada wa binadamu (Dhaliwal na Sharma, 2024).

Mtiririko wa kawaida wa TTS unajumuisha usawazishaji wa maandishi, uchambuzi wa lugha, uundaji wa kielelezo cha akustika, na uzalishaji wa umbo la wimbi (Rella, 2023). Maendeleo katika kujifunza kwa kina yamesababisha uundaji wa mifano ya neva ya mwisho hadi mwisho kama Tacotron 2, FastSpeech, na VITS, ambayo imeonyesha ubora wa usemi unaokaribia wa binadamu katika lugha zenye rasilimali nyingi kama vile Kiingereza na Mandarin (Shen et al., 2018; Ren et al., 2019; Kim et al., 2021). Mifano hii imeboresha kwa kiasi kikubwa ubora wa sauti katika visoma skrini na zana za ufikiaji, ikitoa uzoefu wa kusoma ulio laini na wa asili zaidi.

Hata hivyo, kutumia TTS katika hali zenye hatari kubwa kama vile mitihani inahitaji zaidi ya ufasaha. Mfumo unapaswa kuzalisha usemi unaoeleweka vizuri, sahihi, na unaotamkwa vizuri, hasa katika lugha za toni ambapo toni inaweza kubadili maana ya neno (Ogunremi et al., 2024). Kwa lugha kama Yoruba, ambazo zinahitaji utambuzi wa toni na uigaji maalum wa lugha, hii bado ni changamoto kubwa.

## 2.2 Changamoto za TTS kwa lugha zisizowakilishwa ipasavyo

Kuendeleza mifumo ya TTS kwa lugha zisizowakilishwa ipasavyo kama vile Yoruba inaleta changamoto kubwa kutokana na rasilimali chache za lugha. Yoruba ni lugha ya toni ambapo alama za toni (k.m., á, à, a) huathiri maana. Mifumo ya TTS inaposhindwa kuiga toni kwa usahihi, inahatarisha kuzalisha usemi usio wa asili au wenye kupotosha (Ogunremi et al., 2024; Tubosun, 2023). Ukosefu wa seti kubwa za data zenye ubora wa juu za Yoruba, hasa maandishi yaliyo na alama ya diacritic, hufanya mafunzo ya mfano na kujifunza toni kuwa vigumu zaidi.

Ingawa juhudi za lugha nyingi kama mradi wa Massively Multilingual Speech (MMS) wa Meta na Common Voice ya Mozilla zimeingiza Kiyoruba katika hifadhi zao za data (Pratap et al., 2023; Ardila et al., 2020), miundo iliyojengwa juu ya seti hizi za data bado inakabiliwa na changamoto za ufasaha wa toni na matamshi. Mifumo ya awali ya TTS ya Kiyoruba iliyotegemea Festival au injini zinazotegemea kanuni ilifikia usahihi wa kisintaksia lakini ilikosa prosodia ya kujieleza na haikujaribiwa mara nyingi katika miktadha ya matumizi kama utoaji wa mitihani (Gutkin et al., 2020). Zaidi ya hayo, korasi nyingi zilizopo zimejikita katika uwanja mmoja finyu, kama vile masomo ya kidini, na hazionyeshi matumizi mbalimbali kama vile tathmini sanifu.

Matokeo yake, vifaa vya sasa vya TTS vya Yoruba mara nyingi vinaeleweka katika ngazi ya sentensi lakini haviwezi kuaminika katika mazingira ambayo yanahitaji usahihi wa toni, kama vile mitihani ya chaguzi nyingi ambapo tofauti ndogo za toni zinaweza kubadilisha maana ya jibu.

## 2.3 Usemi dhidi ya Braille katika Upimaji wa Kielimu

Braille inaendelea kuwa njia ya kuaminika kwa wanafunzi vipofu wakati wa vipimo vya kawaida. Inatoa mwingiliano wa kimwili na kimya na maudhui ya mtihani, kusaidia uhuru, mkusanyiko, na usahihi (Willings, 2017). Hata hivyo, viwango vya uwezo wa kusoma na kuandika kwa Braille bado ni chini duniani kutokana na upatikanaji mdogo wa mafunzo na nyenzo. Katika Nigeria na mazingira yanayofanana, wanafunzi wengi wenye ulemavu wa maono hawana miundombinu au mafunzo yanayohitajika kuwa watumiaji wa Braille wenye ufasaha (National Federation of the Blind, 2009).

Zaidi ya hayo, suluhisho za Braille za kidijitali kama vile vionyesho vya Braille vinavyoweza kusafishwa ni vya gharama kubwa na ni vichache katika mazingira yenye rasilimali chache (Perkins School for the Blind, 2024). Ingawa maandishi ya vipofu yanasaidia, yanahitaji matayarisho ya mapema na kukosa kubadilikana kwa ajili ya mifumo ya CBT ya wakati halisi. Hii inapunguza ufanisi wake kwa mifumo ya elimu iliyoundwa kimsingi kwa matumizi ya kidijiti na majukwaa ya kitaifa ya tathmini ya kielektroniki.

Mifumo ya TTS hutoa njia mbadala ambayo inaweza kupanuka katika vifaa mbalimbali bila vifaa maalum. Ikiwa imeundwa vizuri, inaweza kutoa maswali katika lugha za mitaa kwenye kompyuta za kawaida au simu za mkononi. Hata hivyo, TTS kwa ajili ya mitihani lazima iwe sahihi, ya haraka, na iliyorekebishwa kwa lugha. Katika lugha za toni kama vile Yoruba, matamshi yasiyo sahihi au prosodia tambarare yanaweza kuhatarisha uelewa na usawa. Licha ya uwezo wa TTS, tafiti chache zimelinganisha moja kwa moja utendaji wake na Braille katika mazingira ya mitihani, hasa katika lugha za Kiafrika. Utafiti huu unashughulikia pengo hilo kwa kutumia vipimo vya ulimwengu halisi kwa wanafunzi wanaozungumza lugha ya Yoruba.

## 3 Mbinu

## 3.1 Muundo wa Utafiti

Utafiti huu ulitumia mbinu ya awamu tatu kulinganisha ufanisi wa sauti ya binadamu, Braille, na TTS katika kutoa maudhui ya mtihani kwa wanafunzi wenye ulemavu wa kuona. Kila mshiriki alipewa seti ileile ya maswali ya WAEC ya Kiyoruba kwa kutumia njia zote tatu za uwasilishaji. Majibu na uzoefu wa wanafunzi katika mitindo hii mitatu ulikuwa msingi wa matokeo.

## 3.2 Washiriki

Wanafunzi wote watano (wavulana watatu na wasichana wawili) walioshiriki katika jaribio hili walikuwa na ulemavu wa kuona, waliongea lugha ya Yoruba, na walikuwa na umri kati ya miaka 15 na 18. Walichaguliwa kutoka kwenye taasisi ya elimu inayowasaidia wanafunzi wenye mahitaji maalum na kila mmoja wao alikuwa na uzoefu wa awali wa kutumia Braille lakini uzoefu mdogo au hakuna uzoefu wa mifumo ya TTS.

## 3.3 Uchaguzi wa Maswali

Maswali kumi ya chaguzi nyingi yalichaguliwa kutoka kwenye karatasi ya mtihani wa Yoruba wa WAEC wa 2024. Maswali yalikuwa sanifu na yalishughulikia mada za kawaida kama vile ufahamu, msamiati unaohimili toni, na misemo yenye asili ya kitamaduni. Kila swali lilikuwa na chaguzi nne za jibu (A-D) na lilihifadhiwa katika faili ya CSV iliyopangwa kwa matumizi wakati wa awamu ya TTS.

## 3.4 Awamu ya Kwanza: Uwasilishaji wa Sauti ya Binadamu

Katika awamu ya kwanza, kila swali lilisomwa kwa sauti kwa wanafunzi na msemaji mzuri wa lugha ya Yoruba katika chumba tulivu. Mzungumzaji alidumisha kasi na toni thabiti ili kupunguza tofauti huku wanafunzi wakisikiliza kwa makini na kuchagua majibu yao kwa sauti. Awamu hii ilitumika kama kipimo kinachojulikana, kwani masimulizi ya binadamu mara nyingi hutumika katika mazingira ya upimaji yaliyosaidiwa.

## 3.5 Awamu ya Pili: Uwasilishaji wa Braille

Awamu ya pili ilihusisha kuwasilisha maswali 10 yale yale kwa kila mwanafunzi katika muundo wa Braille. Kila mwanafunzi alipewa wakati wa kutosha wa kusoma maswali na chaguzi kwa kujitegemea na kisha kujibu kwa maneno. Awamu hii ilionyesha mazoea bora ya sasa katika usimamizi wa mitihani ya pamoja na ilitoa kigezo cha kulinganisha moja kwa moja kwa tathmini ya utumiaji wa TTS.

## 3.6 Hatua ya Tatu: Utoaji wa Kiolesura cha Mtandao cha TTS

Awamu ya tatu ilihusisha kuwasilisha maswali hayo hayo ya Kiyoruba ya WAEC kwa washiriki kwa kutumia kiolesura cha wavuti kilichojengwa kwa namna maalum. Njia hii ilipima ikiwa mifumo ya kisasa ya TTS ya Yoruba ingeweza kutumika kama njia inayoweza kutumika ya kuwasilisha mitihani ya kompyuta (CBTs) iliyobuniwa kwa wanafunzi wenye ulemavu wa maono.

## 3.6.1 Tathmini ya Mfano

Mifano minne ya TTS ya Yoruba ilitathminiwa ili kubaini uwezekano wao wa kutoa maudhui ya mtihani kwa wanafunzi wenye ulemavu wa kuona. Mifano iliyojaribiwa ilikuwa: MMS-TTS-Yor ya Facebook, YarnGPT, Tacotron 2 (Google)(Shen et al., 2018), YorubaTTS (Túbsún na Olúòkun, 2017). Kila modeli ilitathminiwa kwa kutumia Mean Opinion Score (MOS), kipimo sanifu cha kibinafsi kinachotumika katika upimaji wa ubora wa usemi (ITU-T, 1996). Kila mfano ulipimwa na wasemaji wanne wa asili wa lugha ya Kiyoruba kwa kutumia kiwango cha Likert cha pointi tano, ambapo 1 = Mbaya (si wa asili kabisa), 2 = Duni (si wa asili), 3 = Wastani (kiasi si wa asili), 4 = Nzuri (wa asili kwa kiasi kikubwa), 5 = Bora (wa asili kabisa).

MOS ya kila mfumo ilihesabiwa kwa kutumia fomula:

p04-01.png

ambapo r<sub>i</sub> inawakilisha alama iliyotolewa na mtathmini wa i, na N ni idadi ya jumla ya watathmini. Njia hii, iliyosanifishwa na Muungano wa Kimataifa wa Mawasiliano, huhakikisha kipimo cha ubora thabiti na kinachoweza kufasirika katika mifumo ya usemi (ITUT, 1996).

Mifano yenye alama ya MOS ya 3.0 au zaidi ilikubaliwa kama inayokubalika kwa ajili ya kujumuishwa katika hatua ya majaribio ya mtihani wa moja kwa moja. Uchaguzi wa mwisho ulifanywa kwa kuzingatia matokeo ya kiasi ya MOS na maoni ya kimaelezo ya wasikilizaji juu ya matamshi, ufasaha, na ushughulikiaji wa toni.

## 3.6.2 Uchaguzi wa Mfano

Kati ya mifano minne ya TTS iliyotathminiwa, miwili ilichaguliwa kwa majaribio zaidi kulingana na ufahamu wao, usahihi wa toni, na urahisi wa ujumuishaji kwa maudhui ya mitihani ya Yoruba.

Facebook MMS-TTS-Yor ni mfano wa neural TTS uliotolewa na Meta AI kama sehemu ya mradi wa Massively Multilingual Speech. Ilifunzwa kwa rekodi za hadhara za Biblia ya Kiyorùbá na kutoa usemi wa kiasili kwa kiasi, unaoeleweka unaofaa kwa maudhui ya mtihani (Pratap et al., 2023).

YarnGPT ni mfumo wa TTS wa Yorùbá, nyepesi na wa programu huria, uliowekwa kwenye Hugging Face (Azeez, 2025). Ingawa si ya asili kama MMS-TTS-Yor, ilibaki ikiwa na uelewa na ilikuwa rahisi kuunganishwa kwenye kiolesura cha majaribio.

## 3.6.3 Muundo wa Mfumo na Usambazaji wa Wavuti

Ili kufanya mifano iwe inatumika katika mazingira ya majaribio yaliyodhibitiwa, tulijenga kiolesura cha wavuti kwa kutumia Streamlit, mfumo uliobuniwa kwa ajili ya kutengeneza programu za data zinazoshirikiana, ambao unategemea lugha ya Python.

Kiolesura cha Mbele: Kila swali liliwasilishwa moja baada ya jingine pamoja na vidhibiti vya kucheza sauti. Nambari za utaratibu za Yoruba (mfano, Keta, Kewàá) zilitumika kuongoza maendeleo ya swali.

Usindikaji wa TTS: Kwa kila swali, maandishi yalisafirishwa kwenye mfumo wa Facebook mms-tts-yor kupitia darasa la AutoTokenizer na AutoModelForTextToWaveform za Hugging Face. Mawimbi yaliyotokana yalihifadhiwa kwa kutumia maktaba ya soundfile na kuchezwa moja kwa moja kwenye kivinjari.

Mfumo huu umewekwa kwenye Streamlit Community Cloud (https://yoruba-cbt-tts.streamlit.app/), na msimbo chanzo unapatikana kwenye https://github.com/Moshood-Kausar/Yoruba_CBT_TTS.

## 4 Matokeo na Uchunguzi

Sehemu hii inataja maoni kutoka kwa wanafunzi watano wenye ulemavu wa macho waliohudhuria jaribio hilo. Kila mwanafunzi alijihusisha na seti moja ya maswali ya Yoruba WAEC kupitia njia tatu za utoaji: sauti ya binadamu, Braille, na maandishi-kwa-usemi (TTS) kupitia kiolesura cha mtandao. Baada ya vikao, waliulizwa kutambua ni mbinu gani walipendelea na kwa nini.

## 4.1 Mapendeleo ya Njia za Uwasilishaji

Wanafunzi wote watano walichagua Braille kama chaguo lao la kwanza. Iliwapa hisi ya kujidhibiti, utulivu, na kujitegemea wakati wa mtihani huo.

Wanafunzi watatu waliona njia ya sauti ya kibinadamu kuwa yenye kusaidia na yenye kueleweka lakini pia wakataja kwamba kutegemea mtu mwingine hakukuwa jambo bora kabisa. Wale wawili waliobaki walipendelea kufanya kazi peke yao.

Jedwali 1: Matokeo ya wastani ya maoni (MOS) ya mifano minne iliyojaribiwa ya TTS ya Kiyoruba.

p05-01.png

Jedwali 2: Mapendeleo yaliyoonyeshwa na wanafunzi watano baada ya kutumia njia zote tatu za usambazaji.

p05-02.png

Mwanafunzi mmoja tu alipenda wazo la kutumia TTS, hasa kwa njia yake ya kisasa, lakini alitoa wasiwasi juu ya ubora duni wa sauti, matamshi mabaya, na usahihi wa toni.

## 5 Mjadala

Kizazi cha sasa cha miundo ya maandishi-kwa-usemi (TTS) kinaonyesha uwezo wenye matumaini katika lugha zenye rasilimali nyingi, lakini bado hakitoshi kwa kiasi kikubwa kwa lugha zisizowakilishwa vya kutosha kama Kiyoruba, hasa katika miktadha ya kielimu kama vile Upimaji kwa Kompyuta (CBT) kwa wanafunzi wenye ulemavu wa kuona. Ingawa matumizi ya TTS yanatoa mbadala wa kiwango kikubwa na kidijitali kwa njia za jadi, utafiti huu unaonyesha mapungufu makubwa katika uwezo wake wa kusaidia uelewa, uhuru, na faraja ya mtumiaji katika mazingira halisi ya mitihani.

## 5.1 Mapungufu katika TTS kwa Upatikanaji

Matokeo yanaonyesha kwamba mifumo ya TTS iliyopo, hasa mms-tts-yor na YarnGPT, bado inapambana na kuzalisha usemi wazi na wa asili. Washiriki wote watano walipendelea Braille kuliko TTS, wakitaja uhuru bora, usumbufu mdogo, na uelewa mkubwa. Masuala makuu yaliyohusu TTS yalitia ndani usomaji tambarare wa kirobo, matamshi yasiyo sahihi, na ushughulikiaji wa toni usio thabiti.

Muundo wa toni wa Yoruba unafanya iwe ngumu zaidi kuliko lugha nyingi zenye rasilimali nyingi, neno moja linaweza kuwa na maana tofauti kulingana na toni pekee. Kwa bahati mbaya, mifano ya TTS iliyopimwa haikufundishwa kwa muktadha wa kutosha wa toni au data ya Yoruba ya ubora wa juu, jambo ambalo lilizifanya zisiwe za kutegemewa katika hali ya CBT ambapo uwazi ni muhimu. Pengo hili linaakisi wasiwasi wa jumla kuhusu uachwa nyuma wa kidijitali wa lugha za Afrika katika mifumo ya AI. Licha ya kuongezeka kwa mifano ya lugha nyingi, ukosefu wa usawa wa data ya mafunzo bado ni kizuizi kikubwa kwa utendaji wa ujumuishaji.

## 5.2 Teknolojia dhidi ya Uzoefu wa Mtumiaji

Kutoka kwa mtazamo wa utumiaji, kiolesura cha wavuti cha TTS kilikuwa kinafanya kazi, kinapatikana, na kirahisi kusafiri. Hata hivyo, muundo mzuri pekee haukuweza kufidia ubora dhaifu wa sauti. Ingawa mwanafunzi mmoja alithamini wazo la kutumia teknolojia kwa upimaji wa kujitegemea, wengine waligundua kuwa usemi uliotengenezwa ulikuwa mgumu kufuata. Matokeo haya yanaimarisha wazo kwamba ufikivu si tu kuhusu kuongeza matokeo ya usemi, lazima iwe sahihi, yenye utambuzi wa kitamaduni, na inafaa kwa lugha. Wanafunzi wenye ulemavu wa kuona wanahitaji zana zinazowasaidia kujisikia kuwa na udhibiti na kujiamini, hasa katika mazingira ya mtihani. Sasa hivi, mifumo ya TTS iliyopimwa haifiki kiwango cha kutoa uzoefu huo.

## 6 Hitimisho

Utafiti huu ulichunguza ufanisi wa mifano ya sasa ya maandishi-kwa-usemi (TTS) kwa kutoa maudhui ya mitihani ya kompyuta katika lugha isiyowakilishwa vizuri, Kiyoruba, kwa wanafunzi wenye ulemavu wa kuona. Kwa kutumia maswali halisi ya WAEC ya Yoruba na maoni kutoka kwa wanafunzi vipofu watano, tulilinganisha uzoefu wa kusikiliza usemi uliotengenezwa na TTS na usimulizi wa binadamu na Braille.

Ugunduzi wetu unaonyesha kwamba:

Braille ilikuwa njia iliyopendwa zaidi, ikitoa uwazi, urahisi wa urambazaji, na hisia kali ya uhuru katika mtihani.

Sauti ya binadamu ilikuwa na manufaa kwa kiasi fulani, lakini ilileta utegemezi.

Miundo ya TTS, ingawa inaahidi, bado haikuweza kutumika kwa CBT kutokana na ushughulikiaji duni wa toni na utoaji unaosikika kama roboti.

Vikwazo vya utendaji wa hata mifano bora zaidi inayopatikana (kama 'mms-tts-yor' ya Facebook) vinaonyesha pengo wazi la ufikivu katika teknolojia ya usemi kwa lugha zenye rasilimali chache. Ingawa zana kama Braille zinabaki kuwa za kutegemewa, hazipanuki katika mazingira yanayotanguliza kidijitali, na kufanya TTS kuwa eneo muhimu kwa maendeleo ya siku zijazo.

## 6.1 Kazi za Baadaye

Bado kuna pengo kubwa kati ya yale ambayo mifumo ya sasa ya TTS inaweza kufanya na yale ambayo wanafunzi wenye ulemavu wa maono wanahitaji kweli, hasa katika lugha ambazo haziwakilishwi kwa kiasi katika maendeleo ya AI. Kuendelea mbele, hatua muhimu moja ni uundaji wa seti za data za usemi za Kiyoruba za ubora wa hali ya juu, za programu huria ambazo zinaakisi ritimu asilia, toni, na tofauti za lugha. Hii ingefanya iwezekane kufunza mifumo ambayo si tu inazalisha usemi unaoweza kueleweka bali pia inashika utajiri wa lugha ambao ni muhimu katika mazingira halisi ya mitihani.

Pia itakuwa muhimu kubuni na kutathmini mifumo hii kwa mchango wa moja kwa moja kutoka kwa watumiaji. Mifumo mingi ya TTS leo inajengwa na kujaribiwa kwa kutumia vipimo vya otomatiki, lakini utafiti huu unaonyesha kuwa uzoefu halisi wa wanafunzi unajulisha hadithi tofauti sana. Kufanya kazi kwa karibu na walimu, vituo vya upatikanaji, na wasemaji wa lugha ya Yoruba kunaweza kusaidia kuhakikisha kwamba zana za baadaye zinaweza kutumika kweli katika madarasa na mazingira ya kupima. Kadiri mifumo hii inavyoboreshwa, hivyo pia itahitajika kufikiria jinsi inavyoingia katika sera za elimu na mfumo wa upimaji sanifu. Kwa msaada sahihi, teknolojia ya TTS inaweza kuwa chombo cha kuaminika na cha kujumuisha si tu kwa lugha ya Yoruba, bali kwa lugha nyingi ambazo zimeachwa nyuma katika ulimwengu wa kidijitali.

## Marejeo

American Foundation for the Blind. 2025. Screen readers. Accessed: 2025-02-22.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218-4222, Marseille, France. European Language Resources Association.

Saheed Azeez. 2025. YarnGPT: Nigerian-accented English text-to-speech model.

Chika Chukwuma-Nosike and Peace Chukwuma. 2023. Computer-based test (CBT) evaluation innovation: Prospects in curriculum implementation in Nigeria. Journal of Agriculture and Food Sciences, 21(2). Special Issue: Man, Environmental Safety and Sustainability the Role of Research, Chapter 24, pp. 331-343.

Manpreet Kaur Dhaliwal and Rohini Sharma. 2024. Improving accessibility and independence for blind/visually impaired persons based on speech synthesis technology. International Journal of Computer Applications, 186(28):12-20.

David Eberhard, Gary Simons, and Chuck Fennig. 2019. Ethnologue: Languages of the World, 22nd edition. SIL International.

Alexander Gutkin, Isin Demirsahin, Oddur Kjartansson, Clara E. Rivera, and Kólá Túbọsún. 2020. Developing an open-source corpus of Yoruba speech. In Proc. of Interspeech 2020, pages 404-408, Shanghai, China.

ITU-T. 1996. Method for subjective determination of transmission quality. Technical Report Recommendation P.800, International Telecommunication Union - Telecommunication Standardization Sector. Retrieved from https://www.itu.int/rec/T-REC-P.800-199608-I/en.

Jaehyeon Kim, Jungil Kong, and Juhee Son. 2021. Conditional variational autoencoder with adversarial learning for end-to-end text-to-speech. Preprint, arXiv:2106.06103.

National Federation of the Blind. 2009. The Braille Literacy Crisis in America: Facing the Truth, Reversing the Trend, Empowering the Blind. NFB Jernigan Institute, Baltimore, MD.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. 'Ir'oy'inSpeech: A multi-purpose Yorùbá speech corpus. Preprint, arXiv:2307.16071.

Pawan Kumar Patel, Amey Karkare, and Gaurav Raheja. 2021. Inclusive accommodations for persons with visual impairments in computer-based tests. Studies in Health Technology and Informatics, 282:219-237.

Perkins School for the Blind. 2024. An overview of Braille devices. https://www.perkins.org/resource/overview-braille-devices/.

Vineel Pratap, Adithya Tjandra, Bowen Shi, Jing Huang, Qiantong Xu, Aravindh Krishnaswamy Babu, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Sirisha Rella. 2023. Exploring unique applications of text-to-speech technology.

Yi Ren, Yangjun Ruan, Xu Tan, Tao Qin, Sheng Zhao, Zhou Zhao, and Tie-Yan Liu. 2019. FastSpeech: Fast, robust and controllable text to speech. Preprint, arXiv:1905.09263.

Jonathan Shen, Ruoming Pang, Ron J. Weiss, Mike Schuster, Navdeep Jaitly, Zongheng Yang, Zhifeng Chen, Yu Zhang, Yuxuan Wang, R. J. Skerry-Ryan, Rif A. Saurous, Yannis Agiomyrgiannakis, and Yonghui Wu. 2018. Natural TTS synthesis by conditioning WaveNet on MEL spectrogram predictions. In 2018 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 4779-4783.

Kola Tubosun. 2023. Making machines speak Yorùbá.

Klá Túbsún and Adéday Olúòkun. 2017. Yorùbá text-to-speech system. https://www.ttsyoruba.com. Accessed: 2025-02-22. waec. The west african examinations council. Accessed: 2025-02-22.

Carmen Willings. 2017. Educational assessments for students who are blind or visually impaired.
