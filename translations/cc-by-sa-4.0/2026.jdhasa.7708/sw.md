> Machine translation (sw) of "Interpreting isiZulu Idioms with Large Language Models: A Comparative Study of Zero-Shot Prompting, Retrieval-Augmented Generation, and Supervised Fine-Tuning" by Nontokozo Buhle Ntandoyenkosi Manukuza, Vukosi Marivate, Joseph Sefara, Kwanele R, Sthembiso Mkhwanazi, https://upjournals.up.ac.za/index.php/dhasa/article/view/7708, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutafsiri Nahau za isiZulu kwa Kutumia Modeli Kubwa za Lugha: Utafiti wa Kulinganisha wa Udokezaji Bila Mfano, Uzalishaji Jalizi kwa Upekuzi, na Uboreshaji Unaosimamiwa

Nontokozo Buhle Ntandoyenkosi Manukuza, Vukosi Marivate, Joseph Sefara, Kwanele R, Sthembiso Mkhwanazi

**Taasisi**  
Nontokozo Buhle Ntandoyenkosi Manukuza1, Vukosi Marivate1,2,3, Tshephisho Joseph Sefara4,  
Sthembiso Mkhwanazi1, Lungile Mncwango5, Kwanele Radele1  
1Data Science for Social Impact, Department of Computer Science, University of Pretoria, South Africa  
2Lelapa AI, South Africa  
3African Institute of Data Science and Artificial Intelligence, University of Pretoria, South Africa  
4Council for Scientific and Industrial Research, Pretoria, South Africa  
5Department of African Languages, University of Pretoria, South Africa  
, , 

## Muhtasari

Ufafanuzi wa nahau unahitaji maarifa ya kitamaduni, muktadha, na uelewa wa kipragmatiki ambayo hayawezi kutolewa kutoka kwa maana halisi ya maneno pekee. Changamoto hii ni muhimu hasa kwa isiZulu, lugha ya Bantu ya Nguni yenye viambishi vingi yenye uwakilishi mdogo katika korasi za kiwango cha wavuti zinazotumika kufunza modeli kubwa za lugha (LLM) za kisasa. Tunalinganisha njia tatu za ufafanuzi wa nahau ya isiZulu (udokezaji bila mfano, uzalishaji jalizi kwa upekuzi (RAG) kwa ushahidi wa kamusi, na uboreshaji unaosimamiwa kwenye korasi iliyotengenezwa kwa lengo maalum yenye muktadha mkubwa) kwenye LLM tano zenye uzito wazi, tukizitathmini kwenye nahau 323 zilizohifadhiwa. Utendaji unatathminiwa kwa kutumia vipimo vya otomatiki na tathmini ya kibinadamu na wasemaji wataalamu wa isiZulu. Uboreshaji uliosimamiwa hutoa uboreshaji mkubwa zaidi kwa jumla, na kuongeza alama ya wastani ya tathmini ya binadamu kutoka 2.61 hadi 3.68 kati ya 5. RAG pia huboresha ubora wa tafsiri, ingawa faida zake ni ndogo na hazinaswi kikamilifu na vipimo vya kawaida vya kiwango cha uso. Katika mifumo kumi na tano ya modeli–hali, COMET inalingana vizuri zaidi na tathmini ya kibinadamu, wakati ufanano wa kosini wa upachikaji ndio kipimo pekee ambacho hakilingani chanya nayo, ikionyesha kuwa kipimo hiki kinapaswa kuthibitishwa dhidi ya hukumu ya kibinadamu kabla ya kutumika kutathmini ufafanuzi wa nahau katika lugha zenye rasilimali chache. Tunachangia Seti ya Data ya Nahau ya isiZulu, mstari wa upekuzi unaoelewa umbo la neno, na protokoli inayoweza kutumika tena ya kutathmini ufafanuzi wa nahau unaotegemea LLM katika lugha za Afrika zenye rasilimali chache.

## 1 Utangulizi

Wakati mzungumzaji fasaha wa isiZulu anaposema kwamba mtu ucele empunzini (kihalisi, “aliuliza kutoka kwa mpunzi”), hazungumzi kabisa kuhusu swala mdogo. Wanamaanisha kwamba mtu huyo alikimbia kwa kasi kubwa, akiogopa au akikimbia kwa dharura kutoka kwa hatari: picha inatumia tabia ya mpunzi ya kuchomoka mbio papo hapo anapokabiliwa na hatari, kana kwamba mtu huyo amekopa kasi ya mnyama huyo ili kutoroka. Hakuna tafsiri ya neno kwa neno inayorejesha hili. Msomaji anayejua maana za kamusi tu za ukucela ("kuuliza") na impunzi ("swala") anakosa maana kabisa, kwa sababu haipo katika maneno bali katika maarifa ya utamaduni yanayoshirikiwa na jamii inayotumia maneno hayo. Inapoulizwa kutafsiri usemi kama huo, modeli kubwa ya lugha (LLM) inakabiliwa na pengo kati ya umbo la uso na maana inayowasilishwa, pengo ambalo nahau hulitumia.

Tofauti hiyo ni kali kwa isiZulu, lugha ya Kinguni Bantu inayozungumzwa nyumbani na takriban milioni kumi na tano za Waafrika wa Kusini, lakini inasaidiwa na msaada mdogo tu wa kompyuta na data za lugha hiyo (Joshi et al., 2020; Adebara and Abdul-Mageed, 2022). Nahau huonekana mara nyingi katika mazungumzo, zina msingi mkubwa wa kitamaduni, na karibu hazipo katika korasi za kiwango cha mtandao, hivyo ndio eneo ambalo pengo la rasilimali chache huathiri zaidi. Licha ya msukumo unaokua katika uchakataji wa lugha asilia (NLP) wa lugha za Afrika (Nekoto et al., 2020), lugha ya kielelezo bado haijashughulikiwa kwa kiasi kikubwa kwa lugha za Kibantu. Sifa mbili za lugha huongeza ugumu: mofolojia ambishi huweka viambishi vya upatanisho, njeo, hali ya kitenzi, na viambishi vya unyambulishaji katika umbo moja, kwa hivyo kipengele cha kufafanua cha nahau kinaweza kuwa mzizi wa kitenzi uliofichwa chini ya tabaka kadhaa za kiambishi (Marquard et al., 2025; Tsotetsi et al., 2025); na tahajia ya kuunganisha huandika mchanganyiko huu kama maneno yasiyovunjika, ikishinda utokenishaji unaogawanya maandishi kwa nafasi. Tatizo si kiasi cha data tu, hata hivyo: hata na korasi kubwa, tafsiri ya nahau ingebaki kuwa ngumu, kwa sababu njia ambayo maana ya kielelezo huhifadhiwa na kuamshwa inapinga dhana za muundo wa miundo ya sasa (Sehemu 2.1). Hii inatenganisha kushindwa kutokana na ukosefu wa kukutana nayo na kushindwa kutokana na ukosefu wa uwakilishi sahihi.

Kwa hiyo tunalinganisha mikakati mitatu inayokamilishana, kila moja ikilenga sehemu tofauti ya tatizo. Udokezaji bila mfano unauliza modeli bila maandalizi yoyote, bila mifano au taarifa za ziada, na hivyo kujaribu uwezo wowote wa kielelezo ambao tayari ina. Uzalishaji jalizi kwa upekuzi (RAG) ni kama kumkabidhi modeli kamusi iliyofunguliwa: maingizo yanayohusika ya kamusi yanatafutwa na kuwekwa kwenye ingizo kabla ya kujibu. Uboreshaji unaosimamiwa unatoa mifano ya mafunzo ya ziada juu ya jozi za nahau na ufafanuzi, kubadilisha vigezo vyake vya ndani. Kwa maarifa yetu, hakuna ulinganisho wa kimfumo wa mikakati hii unaopo kwa tafsiri ya nahau ya isiZulu, wala uchambuzi wowote wa jinsi mafunzo ya awali ya modeli yanavyoshirikiana na kila moja katika muktadha wa kimorfolojia changamano na wa rasilimali chache. Tunafunga pengo hilo kwa tathmini iliyodhibitiwa ya LLMs tano za uzito wazi, ambapo kila modeli inajaribiwa katika hali zote tatu, kwenye seti ya majaribio iliyohifadhiwa pamoja, ikipimwa na vipimo vya otomatiki na hukumu ya wataalamu. Makala hii inafanya michango minne:

Rasilimali. Seti ya Data ya Nahau za isiZulu: seti ya data iliyofafanuliwa na wataalamu yenye maingizo 3,233, kila moja ikiwa na tafsiri ya mfano na mifano ya matumizi; hakuna rasilimali ya nahau ya Kibantu ya chini ya Sahara inayoonekana katika vigezo vya tathmini vya lugha ya mfano vya awali.

Mfumo wa utendaji. Mfumo wa utafutaji unaotegemea sifa za kimorfolojia (kamusi ya lugha mbili iliyosajiliwa kwa FAISS (Facebook AI Similarity Search), moduli ya uchambuzi wa kimorfolojia, na tabaka la kutofautisha maana ya maneno (WSD) linalotegemea LLM), pamoja na itifaki za uboreshaji wa QLoRA (uboreshaji wa daraja la chini uliohifadhiwa kwa usahihi wa nambari uliopunguzwa), zitakazotolewa ambapo inaruhusiwa.

Ulinganisho wa majaribio. Tathmini ya kwanza ya mikakati hii kwa lugha ya Afrika yenye rasilimali chache, iliyoegemezwa na hukumu thabiti za wataalamu wa binadamu na kuchunguza jinsi historia ya mafunzo ya awali inavyoathiri faida inayopatikana kutoka kwa kila moja.

Ugunduzi wa uaminifu wa kipimo. Ushahidi kutoka kwa mifumo kumi na tano ya modeli-hali unaonyesha kwamba COMET inafuatilia hukumu ya mtaalamu vizuri zaidi, wakati ufanano wa kosini wa upachikaji ndio kipimo pekee ambacho uhusiano wa daraja nayo ni hasi (τ = -0.251; si muhimu), mwelekeo unaoungwa mkono na jaribio la kiwango cha kitu.

Kwa kuwa kazi hii inagusa NLP na sayansi za humaniti, kila kifupisho kinaandikwa kwa kirefu wakati wa matumizi ya kwanza, na Kiambatisho A kinavikusanya katika kamusi ya istilahi yenye viungo vya maelezo ya utangulizi. Sehemu ya 2 inaweka kazi katika saikolojia ya lugha ya nahau na kazi za awali za NLP za lugha zenye rasilimali chache. Sehemu ya 3 inaelezea seti ya data, hali tatu, na itifaki ya tathmini. Sehemu ya 4 inaripoti matokeo ya otomatiki, ya upataji, na ya binadamu na kujaribu vipimo vya otomatiki vinavyoweza kuchukua nafasi ya hukumu ya binadamu. Sehemu ya 5 hutafsiri matokeo na hutoa maana yake kwa ajili ya tathmini, upatikanaji wa rasilimali, na kazi ya urithi wa utamaduni.

## 2 Kazi Zinazohusiana

## 2.1 Kwa nini nahau hupinga modeli za lugha

Utafiti wa kisaikolojia wa lugha unaelezea kwa nini tafsiri ya nahau ni ngumu na inahamasisha mikakati yetu mitatu. Nadharia ya uwakilishi wa msamiati (Cacciari na Tabossi, 1988; Swinney na Cutler, 1979) inashikilia kwamba nahau huhifadhiwa kama vipande vya maneno mengi, na mfano wa ufikiaji wa moja kwa moja (Gibbs, 1980) unaonyesha kwamba nahau katika mazungumzo ya kuunga mkono huchakatwa si polepole kuliko parafrasi halisi, hivyo muktadha ni sehemu muhimu ya kuanzisha maana ya kitamathali; hii ndiyo msingi wa RAG. Nadharia ya usanidi (Titone na Connine, 1999) inaongeza kuwa uelewa unafanyika kwa njia ya muundo hadi neno muhimu linaloonekana litakapoamsha tafsiri ya nahau, na maana ya maneno bado yanachangia hata kwa nahau za kawaida (Cacciari na Glucksberg, 1991). Katika isiZulu neno muhimu hilo linaweza kuwa mzizi wa kitenzi uliofichwa chini ya mofolojia ambishi, hivyo kitokenishaji ambacho hakiwezi kupata tena mizizi hukosa kiashiria hata kama nahau ilikuwa imeonekana wakati wa mafunzo, na ndiyo msingi wa moduli yetu ya mgawanyiko wa mofolojia. Hatimaye, sifa ya kuwa nahau ni ya kiwango (Nunberg et al., 1994): baadhi ya nahau ni wazi kwa sehemu, nyingine hazieleweki kabisa. Seti ya data inafunika masafa haya, ambayo mwongozo wetu wa binadamu wa vipengele vingi wa kutoa alama unaheshimu.

## 2.2 Uwezo wa nahau katika LLMs

Njia mbili za kushindwa zinarudi tena katika machapisho kuhusu nahau na LLM. Ya kwanza ni tafsiri ya neno kwa neno wakati muktadha hauko (Mi et al., 2025), upungufu wa msingi ambao hali yetu ya RAG inalenga. Ya pili ni kwamba uwezo wa nahau zinazojulikana mara nyingi unaonyesha kumbukumbu badala ya tafsiri (Kim et al., 2025), upungufu wa uwakilishi ambao hali yetu ya uboreshaji inalenga. Zote mbili huongezeka kadiri rasilimali zinavyopungua (Almheiri et al., 2026; Sakhawat et al., 2026). IsiZulu, ambayo data zake za nahau karibu hazipo kabisa katika korasi za mafunzo ya awali, kwa hiyo ni kesi ngumu ya majaribio: kwa kuwa haiwezekani kutegemea kukariri, uwezo ulioonekana huonyesha tafsiri halisi, ambayo hali ya bila mifano hupima kabla ya kuingilia chochote.

Mapengo mawili ya kimuundo yanachochea utafiti huu. Kwanza, rasilimali za nahau zilizopewa ufafanuzi bado zimejikita katika lugha zenye rasilimali nyingi. Vigezo vya hivi karibuni vya lugha nyingi vimepanua ufunikaji lakini bado vinaacha lugha za Kibantu za kusini mwa Sahara: MIDAS (Kim et al., 2025) inapanga nahau na maana zake katika lugha sita ikiwa ni pamoja na Kituruki ya kuunganisha, lakini haina lugha yoyote ya Afrika, na uchunguzi mpana zaidi wa seti ya data hadi sasa (Flor et al., 2025) haukubaini mfumo wowote wa ufafanuzi, kigezo cha kurejelea, au mchakato wa kazi kwa lugha yoyote ya Afrika. Pili, tathmini ya uzalishaji wa taswira kwa kawaida inategemea vipimo vya mwingiliano wa uso au upachikaji ambavyo uhalali wake kwa kazi hii unadhaniwa badala ya kuthibitishwa; upatanifu kati ya vipimo vya kiotomatiki na hukumu ya binadamu haupimwi mara nyingi katika mazingira yenye rasilimali chache na yanayotegemea utamaduni. Tunashughulikia pengo la kwanza kwa seti ya data iliyotengenezwa kwa lengo maalum na la pili kwa uchambuzi wa uaminifu wa kipimo.

## 2.3 Uboreshaji wenye ufanisi wa vigezo

Low-Rank Adaptation (LoRA) (Hu et al., 2022) na toleo lake lililohifadhiwa kwa usahihi wa nambari uliopunguzwa QLoRA (Dettmers et al., 2023) hufanya urekebishaji wa kazi maalum wa modeli zenye mabilioni ya vigezo uwezekane kwenye vifaa vya kawaida. Badala ya kusasisha uzito wote, hufunza seti ndogo ya matriksi za "adapta" za kuongezwa juu ya msingi uliofungwa, ambapo QLoRA pia hupunguza hadi usahihi wa biti 4 ili kuokoa kumbukumbu. Njia hizi zinafaa katika mazingira yenye rasilimali chache, ambapo uboreshaji kamili haufai na seti ndogo za data zilizochaguliwa kwa makini hufanya ufaafu kupita kiasi kuwa hatari halisi. QLoRA hasa inaruhusu modeli zetu zote tano, ikiwa ni pamoja na modeli ya vigezo bilioni 20, kuboreshwa kwenye kifaa kimoja cha kuchakata picha (GPU).

## 2.4 Uzalishaji jalizi kwa upekuzi

RAG (Lewis et al., 2020) inaongeza maarifa yaliyohifadhiwa katika vigezo vya mfumo kwa ushahidi uliopekuliwa wakati wa makisio. Ufanisi wake katika lugha zenye rasilimali chache na mofolojia mingi unategemea vigezo viwili. Kwa upande wa usanifu, vifaa vya upekuzi vinavyotambua mofolojia vilivyotengenezwa kwa ajili ya lugha za Kibantu ambishi hufanya vizuri zaidi kwa kiasi kikubwa kuliko modeli za msingi za kulinganisha za lugha nyingi (Nzeyimana na Rubungo, 2025), hivyo upekuzi lazima uruhusu mofolojia ya ngeli badala ya kutegemea ulinganifu wa jumla wa sehemu za maneno. Kuhusu ubora wa korasi, korasi zisizochujwa hudhoofisha ubora wa uzalishaji na upachikaji usio wa asili huingiza kelele za upekuzi (Wu et al., 2024), hivyo tunaweka pamoja kipekuzi na kamusi iliyochaguliwa na kuthibitishwa na wataalamu badala ya maandishi yaliyokusanywa mtandaoni; prompti zinazotokana na utamaduni juu ya ushahidi uliopatikana pia zimeonyesha ufanisi kwa kazi za kitamathali katika lugha nyingine zenye rasilimali chache (Thakur, 2025). Iwapo utafutaji wa ubora wa juu utatoa faida za kazi zinazofuata hatimaye inategemea uwezo wa modeli kuunganisha ushahidi, na tathmini yetu ya ndani ya utafutaji husaidia kutenganisha uwezo huu kutoka kwa ufunikaji.

## 3 Mbinu

Tunajenga na kutathmini hali tatu (protokoli ya bila mifano, mnyororo wa RAG, na seti ya matoleo yaliyoboreshwa) kwa modeli tano kwenye seti moja ya majaribio iliyohifadhiwa, ili kila hali ipewe alama kwenye vitu vinavyofanana. Uchunguzi huo unaongozwa na maswali manne ya utafiti (RQs):

Swali la Utafiti 1: LLM za sasa zinaweza kufafanua nahau za isiZulu kwa usahihi, kwa ufasaha, na ukufaa wa kitamaduni kwa kiwango gani katika hali ya zero-shot, kwa kutumia tathmini ya kiotomatiki na tathmini ya kibinadamu?

Swali la Utafiti 2 Je, RAG inayotumia kamusi ya lugha mbili yenye maarifa ya kimorfolojia inaongeza ubora wa tafsiri ikilinganishwa na msingi wa bila mifano?

Swali la Utafiti 3 Je, uboreshaji wa QLoRA huboresha ubora ikilinganishwa na kiwango cha msingi, na inalinganishwaje na RAG?

Swali la Utafiti 4: Sifa za modeli ya msingi huathiri vipi ufanisi wa kila mkakati?

## 3.1 Modeli

Mifumo mitano imechaguliwa ili kujumuisha kwa makusudi chaguo tofauti za muundo (mafunzo ya awali ya lugha za Afrika, kiwango cha vigezo, urekebishaji wa maelekezo na asili ya kimuundo): AfroLlama V1 (8B, yaani vigezo bilioni 8) inafunzwa kwa uendelezaji kwenye data ya lugha za Afrika; Meta-Llama 3.1 8B ni mfumo wa msingi wenye uzito wazi wenye uwezo mkubwa wa matumizi ya jumla;

Meta-Llama 3.1 8B Instruct ni toleo lake lililorekebishwa kufuata maelekezo; GPT-OSS 20B ni modeli kubwa zaidi ya uzito wazi; na Gemma 3 12B inawakilisha mizizi tofauti ya kimuundo. Kwa sababu sifa hizi zinabadilika pamoja katika modeli tano (hata jozi ya Llama 3.1 ya msingi/Instruct inatofautiana katika urekebishaji wa maelekezo na usahihi wa makisio ya msingi, FP16 (namba zinazoelea za biti 16) dhidi ya biti 4), tofauti za kila modeli zinatafsiriwa kama uhusiano ulioonekana, sio kama athari za sababu za sifa yoyote moja.

## 3.2 Seti ya Data ya Nahau za isiZulu

Seti ya data inajumuisha maneno ya nahau 3,233 yaliyochaguliwa kutoka vyanzo vya kamusi vinavyoaminika, yakiongozwa na utafiti wa lugha wa nahau ya isiZulu (Khumalo na Dlamini, 2025), na kuthibitishwa na paneli ya wasemaji wanne wazima wa asili wa isiZulu wanaotoka nje ya timu ya utafiti (vyanzo katika Kiambatisho B). Kila ingizo linarekodi umbo la uso la nahau, tafsiri yake ya marejeleo ya kielelezo, na angalau mfano mmoja wa matumizi unaobainisha muktadha wa kimatumizi. Kwa sababu sifa ya kuwa nahau ni ya kiwango, korasi inajumuisha kuanzia maneno ya nahau yenye uwazi wa sehemu hadi yale yasiyo na uwazi kabisa, ikiruhusu tathmini kutofautisha mifumo inayohifadhi maelezo ya maneno na ile inayobaini alama za muundo.

Nahau 3,233 zinapigwa mchanganyiko chini ya mbegu thabiti (42) na kutengwa kwa uwiano wa 80/10/10, kwa njia sawa kwa modeli zote tano, kuwa seti ya mafunzo yenye nahau 2,587, ambazo ndizo vitu pekee vilivyotumika kwa sasisho za vigezo; seti ya uthibitisho yenye nahau 323, inayotumika kwa utafutaji wa vigezo vya juu na uteuzi wa hali iliyohifadhiwa bora ya modeli; na seti ya majaribio iliyohifadhiwa yenye nahau 323, ambapo modeli na hali zote vinatathminiwa na matokeo yote yaliyoripotiwa yanahesabiwa. Seti tatu haziingiliani, na seti ya mtihani haijawahi kuonekana wakati wa mafunzo, kurekebisha, au uteuzi wa hali iliyohifadhiwa ya modeli, hivyo tofauti za kiwango cha hali huonyesha marekebisho badala ya ugumu wa vitu.

## 3.3 Hali 1: Msingi wa bila mifano

Kila modeli inatafsiri kila nahau ya majaribio kwa kutumia maarifa yake ya vigezo pekee, chini ya ingizo lisilobadilika la isiZulu linalomba tafsiri ya kielelezo na mifano ya matumizi: hakuna ushahidi wa nje na hakuna urekebishaji maalum wa kazi, hivyo tafsiri yoyote sahihi lazima itokee kutoka kwa uwezo uliofichika katika mafunzo ya awali (RQ1). Hii inaweka kigezo ambacho mikakati yote miwili ya kubadilika hupimwa dhidi yake. Ingizo lile lile la bila mifano, bila mifano iliyotatuliwa na bila urekebishaji maalum wa mfumo, linatumika kwa usawa kwa mifumo mitano yote (Kiambatisho C).

## 3.4 Hali ya 2: Uzalishaji jalizi kwa upekuzi

Mnyororo wa RAG unafanya kazi katika hatua nne (Picha 1). (i) Uchambuzi wa kimorfolojia unagawanya kila nahau kuwa mizizi na kiambishi inayoweza kuchaguliwa, na kuonyesha mizizi ya kitenzi ambayo tahajia ya muunganisho na utenganishaji wa vitengo vya neno huficha. (ii) Utafutaji unatafuta kamusi ya lugha mbili ya isiZulu–Kiingereza iliyosajiliwa kwa FAISS (Johnson et al., 2019), maktaba ya utafutaji wa jirani wa karibu haraka juu ya upachikaji wa vekta. Vipengele vya kamusi vinapachikwa na enkoderi ya lugha nyingi ili fomu zinazohusiana ziwe karibu na nyingine, na glosi za juu-k (k = 3) kwa kila kipengele hurejeshwa kwa ulinganifu wa cosine. (iii) Tabaka la kutofautisha maana ya neno (WSD) (WSD ikiwa ni kazi ya kuchagua ipi kati ya maana nyingi za neno inayokusudiwa katika muktadha) inatatua maana kati ya maana pendekezwa. Hii ni muhimu kwa sababu mizizi katika lugha ambishi mara nyingi huwa na maana nyingi; kwa kila neno, tabaka huchagua mgombea mmoja (SELECT) au huwakataa wote na kutoa maana yenyewe (REJECT), huku maneno yenye mgombea mmoja tu aliyepatikana yakitiwa alama SINGLE awali katika mchakato na bila kupitia modeli. Kiwango chake cha mafanikio kimeripotiwa kama kiwango cha mafanikio ya WSD. (iv) Maelezo yaliyotatuliwa yanatolewa kwa modeli ya kuzalisha pamoja na ingizo la mnyororo wa mawazo na mifano mitatu iliyofanywa, ambalo linaiomba kufikiria hatua kwa hatua kutoka maana ya moja kwa moja ya maneno hadi picha ya moja kwa moja hadi maana ya kielelezo.

Moduli ya ugawanyiko si kichanganuzi kamili cha hali zenye kikomo bali ni kigawanyiko kirahisi kilichotegemea msamiati: mizizi inayowezekana inatokana na kuondoa kiambishi awali na kiambishi tamati kulingana na kanuni, ulinganisho wa sehemu za maneno za fastText dhidi ya msamiati wa kamusi, na ulinganisho wa karibu (umbali wa urekebishaji) kwa tofauti za tahajia na za unyambulishaji/uambishaji. Inapendelea kwa makusudi kufunika chaguzi badala ya ugawaji mmoja mgumu, kwa sababu tabaka la WSD ndilo linalofanya uamuzi wa mwisho wa maana. Kipekuzi hutumia intfloat/multilingual-e5-large (upachikaji wa vipimo 1024), ambayo inafunika isiXhosa inayohusiana karibu lakini inafikia isiZulu tu kupitia uhamisho kati ya lugha. Tabaka la WSD ni modeli ndogo tofauti ya Gemma (gemma:2b, sio moja ya modeli tano zilizotathminiwa) kwa jotoridi 0.3, likibaki thabiti katika majaribio yote, ili ushahidi unaotolewa kwa kila kizalishaji uwe sawa na tofauti kati ya modeli zinaonyesha muunganisho badala ya kutofautisha. Viambatisho F na G vinaeleza kanuni za uchambuzi na ingizo kwa maneno yasiyobadilishwa; msimbo utatolewa pale inaporuhusiwa.

5 https://en.wikipedia.org/wiki/Word-sense_disambiguation

p05-01.png

Mchoro 1: Mfumo wa RAG wa tafsiri ya nahau za isiZulu.

## 3.5 Hali ya 3: Uboreshaji uliosimamiwa

Kila modeli inaboreshwa kwenye seti ya mafunzo ya nahau 2,587 (Sehemu 3.2; Picha 2) kwa kutumia QLoRA: adapta za LoRA (r = 16) zinafunzwa juu ya msingi uliopunguzwa hadi 4-bit NormalFloat (NF4), na muundo uleule wa adapta kwa modeli zote tano (isipokuwa kiwango cha dropout; Nyongeza E). Uboreshaji wa vigezo vya juu (HPO) hutumia kikadiriaji cha Parzen chenye muundo wa mti (TPE) cha Optuna, njia ya utafutaji wa Bayesian, ili kupunguza hasara kwenye seti ya uthibitisho ya nahau 323 kwa bajeti iliyobainishwa ya majaribio kumi kwa kila modeli (epoki tano kila moja) na nafasi ya utafutaji sawa (Kiambatisho E); usawa huu huhakikisha tofauti za modeli hazichanganyiki na tofauti katika eneo lililotafutwa. Uzalishaji wa msingi na ulioboreshwa ni wa pupa (usiobadilika), isipokuwa GPT-OSS 20B katika msingi, ambayo hutumia jotoridi 0.7 kwa sababu usimbuaji wa pupa ulizalisha majibu matupu yasiyofaa; uzalishaji wa RAG unatoa sampuli nasibu kwa jotoridi 0.7 kwa modeli zote tano, na bajeti ya tokeni kubwa. Kwa hiyo, ulinganisho kati ya msingi na uboreshaji hautabadilika kati ya majaribio kwa modeli nne kati ya tano (angalia Mipaka).

Kwa sababu mfumo wa matokeo wa Isisho/Incazelo/Izibonelo (nahau / maelezo / mifano) hujifunzwa wakati wa mafunzo, modeli zilizoboreshwa hupewa maagizo ya msingi na nahau lengwa pekee. Hivyo, hali ya uboreshaji inapokea muktadha wa ingizo mdogo kabisa kuliko kiwango cha msingi, kwa hivyo faida zake haziwezi kuwa matokeo ya ingizo lenye maelezo zaidi.

## 3.6 Itifaki ya tathmini

Vipimo vya otomatiki. Vipimo tano katika ngazi tatu vinaangalia dhana tofauti za ubora. Mwingiliano wa uso: chrF++ (Popović, 2017), alama ya F ya n-gramu za herufi na neno, inayofaa sana kwa mofolojia ya kuunganisha maneno ambapo vipimo vya kiwango cha neno kama BLEU (Bilingual Evaluation Understudy) huvunjika. Ufanano wa upachikaji: BERTScore F1 (Zhang et al., 2020) (iliyohesabiwa kwa kutumia XLM-R-large), ambayo inalinganisha upachikaji wa kipashio msingi katika muktadha wa utabiri na marejeleo, na ufanano wa kosini wa upachikaji wa kiwango cha sentensi. Metriki zilizojifunza zilizofundishwa juu ya hukumu za binadamu: COMET (Crosslingual Optimized Metric for Evaluation of Translation) (Rei et al., 2020), iliyofundishwa juu ya viwango vya tathmini ya moja kwa moja ya binadamu ya tafsiri, na AfriCOMET (Wang et al., 2024), ambayo hufundisha tena COMET juu ya viwango vya binadamu kwa lugha za Afrika kwa kutumia enkoda inayolenga lugha za Afrika (Alabi et al., 2022). Vyote vinatumika nje ya matumizi yaliyokusudiwa kwa kazi ya lugha moja, isiyo ya tafsiri, na hivyo vinathibitishwa dhidi ya maamuzi ya binadamu badala ya kuaminika kama ukweli wa msingi. SSA-COMET (Sub-Saharan Africa COMET) (Li et al., 2025), iliyotolewa baada ya matokeo yetu ya vipimo kumalizika, ni kipimo kinachofuata kwa asili cha kuthibitisha.

p06-01.png

Picha 2: Mfumo wa uboreshaji wa utafsiri wa nahau za isiZulu.

Tathmini ya kibinadamu ya wataalamu. Kikundi cha wasemaji watatu wataalamu wa isiZulu walipima matokeo kwa kutumia rubriki ya Tathmini Moja kwa Moja (DA) (ukadiriaji kamili wa kila matokeo badala ya kuyapanga) na vipimo vitano vya kujitegemea vya 1–5: Ufasaha, Utoshelevu, Uaminifu wa Kitamaduni, Ukamilifu, na Mshikamano (Kiambatisho H). Rubriki yenye vipengele vingi inahitajika kwa sababu tafsiri ya nahau hushindwa kwa njia tofauti kwa ubora: inakuwa na mtiririko lakini si sahihi, inakuwa sahihi lakini bila kina cha kitamaduni, na inakuwa ya kutosha lakini isiyo kamili. Baada ya kuondoa mawasilisho 123 yaliyorudiwa (kwa kuweka alama ya mwisho ya kila mtathmini kwa kila kitu; hakuna alama iliyobadilishwa au kurekebishwa ili kufikia makubaliano), seti ina alama 1,800 na maoni ya maandishi huru 1,473. Nahau 40 zilizochaguliwa kutoka kwenye seti ya majaribio ya vitu 323 zilitumika kwa kila mfumo na kila hali, kwa hivyo kila seli ya mfumo×hali 15 ina matokeo 40 yaliyopimwa na wataalamu wote watatu (vipimo 120 kwa kila seli), na vipimo vyote vya kibinadamu vinaweza kulinganishwa moja kwa moja kwenye seti sawa ya vitu. Watathmini hawakufichwa modeli wala hali, na watathmini ni waandishi wenza (angalia Mipaka). Viwango vya binadamu hutumika kama ukweli wa msingi juu ya ubora wa tafsiri na kama kigezo cha kupima kila kipimo cha kiotomatiki.

## 4 Matokeo

## 4.1 Matokeo ya kiotomatiki

Kushughulikia RQ2 na RQ3, uboreshaji uliosimamiwa hutoa utendaji bora zaidi wa kiotomatiki kwa jumla (Jedwali 1): huongeza wastani wa COMET, AfriCOMET, BERTScore, na chrF++, wakati RAG hutoa mabadiliko madogo, yanayotegemea metriki. Ufanano wa kosini hufanya kazi kwa njia tofauti, ukiongezeka chini ya RAG lakini ukishuka baada ya uboreshaji; tunarudi kwenye tofauti hii katika Sehemu 4.4.

Kutenganisha kwa modeli kunaonyesha muundo wa modeli ya msingi ambao RQ4 inashughulikia: modeli iliyofunzwa awali kwa lugha za Afrika ina msingi wa kiotomatiki wenye nguvu zaidi, wakati faida kutoka kwa urekebishaji ni kubwa zaidi kwa modeli zinazoanza dhaifu zaidi. AfroLlama V1 ina alama ya juu zaidi ya msingi ya AfriCOMET (0.411), juu sana kuliko 0.256 na 0.249 ya mifumo miwili ya kawaida ya Llama, muundo unaolingana na mafunzo ya awali ya lugha za Afrika kutoa faida ya awali, ingawa mafunzo ya awali hayakubadilishwa yakiwa peke yake huku sifa nyingine za modeli zikibaki zilezile katika muundo huu. Mifumo ya kawaida ya Llama inapata faida zaidi kutoka kwa uboreshaji: Llama 3.1 8B Instruct inapandisha COMET kutoka 0.563 hadi 0.726 na AfriCOMET kutoka 0.249 hadi 0.361, ikifunga karibu pengo lote la COMET hadi AfroLlama (0.726 dhidi ya 0.731), ingawa pengo bado linabaki kwenye AfriCOMET (0.361 dhidi ya 0.411). chrF++, kipimo kinachohisi zaidi kwa mofolojia ya isiZulu, ni tofauti na wengine: faida yake kubwa zaidi ya uboreshaji ni kwa AfroLlama V1 (14.40→19.26), mfumo wa msingi wenye nguvu zaidi. Mifumo miwili inavunja muundo wa jumla. GPT-OSS 20B inadhoofishwa na upekuzi, ikirekodi chrF++ ya chini zaidi ya utafiti (8.23) na BERTScore F1 (0.802). Gemma 3 12B inaonyesha kushuka kwa AfriCOMET kubwa zaidi chini ya uboreshaji (0.360 → 0.294) na ni mfumo pekee ambao alama zake za RAG zinaushinda alama zake zilizoboreshwa kwenye BERTScore F1 na chrF++, hali ya ajabu inayorudi tena katika data ya binadamu.

Jedwali 1: Matokeo ya kiotomatiki kwa kila modeli katika vipimo tano na hali tatu (B = msingi, R = RAG, F = iliyoboreshwa); juu ni bora. Bora kwa kila modeli/vipimo vimeandikwa kwa herufi nzito.

p07-01.png

## 4.2 Ubora wa upataji

Kwenye sampuli dhahabu iliyothibitishwa kwa mikono ya maneno 100 yanayounda nahau, kipekuzi kiliweka lemma sahihi kwanza kwa asilimia 71 ya maneno (kumbuko tambuzi@1 = 0.71) na ndani ya tatu bora kwa asilimia 86 (kumbuko tambuzi@3 = 0.86), na wastani wa kinyume cha nafasi (MRR) wa 0.773. Katika seti yote ya majaribio, hatua ya WSD ilitatua uwiano karibu sawa wa maneno kwa kila modeli (kiwango cha mafanikio 70.7–71.9%). Kwa sababu ufunikaji ni wa juu na kwa kiasi kikubwa hautegemei modeli, kila jenereta hupokea ushahidi ule ule, na tofauti katika athari ya RAG kati ya modeli inaweza kwa uwezekano mkubwa kuhusishwa na jinsi kila modeli inavyounganisha ushahidi huo badala ya ufunikaji wa upekuzi.

## 4.3 Tathmini ya kibinadamu

Upatanifu kati ya wahakiki. Uaminifu hupimwa kwa kutumia α ya Krippendorff (Krippendorff, 2004), ambayo ni mgawo wa upatanifu uliorekebishwa kwa bahati ambapo 1 inamaanisha upatanifu kamili na 0 inamaanisha upatanifu wa kiwango cha bahati; tunatumia umbali wa kipindi, ambao huadhibi kutokubaliana kukubwa zaidi (Kiambatisho I). Kwa matokeo 600 yaliyopimwa na kila mtathmini, paneli ina uaminifu mkubwa: α = 0.890 kwa alama ya jumla, na thamani zote tano za kila kipimo ziko katika [0.829, 0.882] (α ya ordinal: 0.822–0.868), juu ya kizingiti cha 0.80 kinachochukuliwa kwa kawaida kama upatanifu imara. Wastani wa kila mhakiki wako ndani ya bandi nyembamba ya pointi 0.21 (3.12–3.33), hivyo hakuna mhakiki yeyote anayekuwa mpole au mkali kwa kiasi kikubwa.

Vipimo hivyo vitano vinahusiana lakini vyaweza kutenganishwa (Spearman ρ ya jozi kutoka 0.75 hadi 0.86; Nyongeza J).

Matokeo. Kipimo cha jumla kinapanda kutoka 2.61 kwenye msingi hadi 3.30 chini ya RAG na 3.68 chini ya uboreshaji (Jedwali 2). Tofauti zote tatu za jozi ni muhimu kwa mtihani wa Wilcoxon signed-rank uliowekwa kwa jozi kulingana na nahau (+0.69 RAG juu ya mstari wa msingi, +0.39 uboreshaji juu ya RAG, +1.08 uboreshaji juu ya mstari wa msingi, zilizokokotolewa kutoka kwa alama ambazo hazijakadiriwa kwa nambari kamili; kila p < 0.001, N = 40), na uboreshaji huzidi RAG katika kila kipengele kimoja kimoja katika kiwango sawa cha umuhimu. Mielekeo mitatu inajitokeza. Kwanza, ongezeko linalotokana na uboreshaji juu ya msingi ni sawa sana kwenye vipengele vyote (+1.05 hadi +1.10 pointi kila moja), likikuza wasifu wote wa ubora badala ya kubadilisha upande mmoja kwa mwingine. Pili, pengo la kudumu la Ufasaha na Utoshelevu (+0.26 hadi +0.31 pointi) linashikilia katika hali zote tatu: mifumo hutoa isiZulu iliyoundwa vizuri ambayo bado si aminifu sana kwa maana ya nahau. Tatu, pengo wazi hadi kilele bado linabaki: msingi (2.61) upo chini ya nusu ya kipimo, na hata hali bora (3.68) na seli bora ya mfumo×hali moja (3.93) ziko mbali sana na 5. Mabadiliko makubwa zaidi ya mfumo mmoja ni Llama 3.1 8B Instruct, ambayo kipimo chake cha jumla kinapanda kutoka 2.30 hadi 3.93 baada ya uboreshaji.

Uboreshaji ni hali bora kwa modeli nne kati ya tano; Gemma 3 12B ni tofauti na nyingine, ikifikia kilele chini ya RAG (3.53 dhidi ya 3.25), wakati AfroLlama V1 ina alama ya msingi ya juu zaidi (2.83), ikitangulia kidogo Gemma 3 12B (2.82); viwango vya kila modeli vinatolewa katika Kiambatisho K. Seluli za kila modeli hazijapimwa rasmi: majaribio ya umuhimu yaliyotajwa hapo juu yanahesabiwa katika kiwango cha hali, yakiunganishwa kutoka kwa modeli tano, na hakuna tofauti ya kila modeli inayopimwa au kurekebishwa kwa ajili ya kufanya majaribio mengi ya takwimu. Kwa hivyo, mielekeo ya tathmini za binadamu kwa kila modeli ni ya maelezo na inasomwa pamoja na vipimo vya otomatiki vilivyohesabiwa kwenye seti ya majaribio ya nahau 323 yote (Jedwali 1).

Jedwali 2: Wastani wa viwango vya binadamu (1–5) kwa hali (wahakimu watatu, modeli tano). "Kwa ujumla" ni wastani wa vipimo vitano. Kipindi cha uaminifu (CI) cha 95% kinatoa masafa yanayowezekana ya kila wastani wa Kwa ujumla, yaliyokadiriwa kwa kuchagua tena nahau 40 kwa nasibu mara 2,000 (bootstrap). Mpangilio wa Msingi < RAG < Iliyoboreshwa unashikilia kwenye kila kipimo, na tofauti zote za jozi katika Kwa ujumla zina umuhimu wa kitakwimu (Wilcoxon signed-rank, p < 0.001).

p08-01.png

Jedwali 3: Uhusiano wa Kendall's τ kati ya kila kipimo cha otomatiki na wastani wa makadirio ya binadamu katika seli 15 za mfano×hali. Kipindi cha uaminifu cha 95% (CI) kinatoa masafa yanayowezekana ya kila τ, yaliyokadiriwa kwa kuchagua tena sampuli seli 15 kwa nasibu mara 10,000 (bootstrap); ∗ inamaanisha umuhimu wa takwimu kwa p < 0.05. Ufanano wa kosini ndio kipimo pekee chenye mgawo hasi, na hakina umuhimu wa takwimu.

p08-02.png

## 4.4 Je, vipimo vya otomatiki vinakubaliana na binadamu?

Tunahesabu τ ya Kendall (uhusiano wa cheo unaopima ni mara ngapi vipimo viwili hupanga jozi ya vitu kwa njia ile ile) kati ya kila kipimo na wastani wa kiwango cha binadamu juu ya seli kumi na tano za modeli × hali (Jedwali 3).

Kila mgawo unategemea seli kumi na tano na una kutokuwa na uhakika mkubwa, kwa hivyo tunaripoti CI ya 95% kwa kila mmoja ili kuonyesha jinsi inavyoweza kubadilika. COMET inaongoza (τ = +0.505, p = 0.008), ikifuatiwa kwa karibu na BERTScore F1 (τ = +0.498, p = 0.010); zote mbili huupa alama za juu uaminifu wa semantiki kuliko fomu ya uso. chrF++ na AfriCOMET zinahusiana kwa njia chanya lakini si kwa umuhimu wa kitakwimu. Ufanano wa kosini wa upachikaji ndio kipimo pekee ambacho uhusiano wake na hukumu ya binadamu ni hasi (τ = -0.251). Mgawo huu sio wa umuhimu wa takwimu (p = 0.196; CI [-0.63, +0.16]) na hatudai uhusiano hasi uliobainishwa; ishara yake, hata hivyo, ni thabiti chini ya ukaguzi wa kuacha-seli-moja-nje (hasi katika kunjo zote kumi na tano, τ ∈ [-0.34, -0.18]) na kwenye kila kipimo cha binadamu (Kiambatisho L).

Kwa kuwa seli kumi na tano hazitoshi kutatua swali hilo, tunaongeza jaribio la kiwango cha kitu ambalo halitegemei uhusiano wa kiwango cha mfumo. Kwa vitu vyote 1,615 vilivyopimwa (nahau 323 × modeli 5), jaribio la Wilcoxon signed-rank lililooanishwa kwa nahau na modeli linathibitisha kuwa matokeo ya uboreshaji yamepata alama za chini sana kwa ufanano wa kosini kuliko matokeo ya msingi (rank-biserial rrb = -0.39) na matokeo ya RAG (r<sub>rb</sub> = -0.54; zote zilizosahihishwa kwa mbinu ya Holm p < 0.001), ingawa uboreshaji ni hali ambayo wataalamu wameipa alama ya juu zaidi. Kwa hivyo, mfanano wa kosini unapingana na hukumu ya binadamu kwenye tofauti ambayo ni muhimu zaidi katika utafiti huu. Tunasoma matokeo haya kama ushahidi ndani ya majaribio haya, na kama onyo dhidi ya kutumia mfanano wa kosini bila uthibitisho, sio kama taarifa ya jumla kuhusu uaminifu wa vipimo.

## 4.5 Uchambuzi wa kiubora wa makosa

Maoni ya watathmini yanaonyesha mwendelezo thabiti kutoka kwenye msingi hadi RAG hadi uboreshaji. Makosa makuu ni utafsiri wa maneno kwa maneno, upotoshaji wa utamaduni, matokeo yasiyokamilika, matumizi mabaya ya habari zilizopatikana, na kujiamini kusiko na msingi (Kiambatisho M). Mfano unaofundisha zaidi ni mkanganyiko wa RAG: kwenye chrF++ na AfriCOMET, RAG hupata alama chini ya kiwango cha msingi, lakini watathmini wa binadamu huweka RAG waziwazi juu ya kiwango cha msingi katika kila kipengele. Upekuzi unaongeza maelezo sahihi lakini yasiyochanganywa ambayo yanavuta matokeo mbali na marejeleo ya dhahabu yaliyofupishwa, kupunguza alama za mwingiliano, hata wakati watathmini wanayaona kama uboreshaji. Kwa hivyo paradoksi si ushahidi dhidi ya RAG bali sababu nyingine ya uangalifu na vipimo hivi: viwili ambavyo hupunguza thamani ya upekuzi ni vile ambavyo uhusiano wao na hukumu ya binadamu haukuwa muhimu.

## 5 Mjadala

## 5.1 Majibu kwa maswali ya utafiti

Kuhusu RQ1, ufasiri wa bila mifano bado uko mbali na kutatuliwa: modeli zina ufasaha lakini ni dhaifu katika utoshelevu na uaminifu wa kitamaduni, na uwezo wa msingi unatofautiana kulingana na modeli ya msingi, na modeli iliyofunzwa awali kwa lugha za Afrika ikiongoza katika vipimo vya kiotomatiki na modeli za Llama za matumizi ya jumla zikiwa na alama ya chini zaidi katika msingi. Kuhusu RQ2, upekuzi husaidia, lakini kwa kiasi kidogo tu, na kiwango chake cha juu ni muunganisho badala ya ufunikaji (kumbuko tambuzi@3 = 0.86). Kuhusu RQ3, uboreshaji wa QLoRA ni bora zaidi kwa ujumla, bora zaidi katika viwango vya binadamu na nne kati ya vipimo vitano vya otomatiki, hivyo hali zinapangwa uboreshaji > RAG > msingi. Kwa RQ4, hakuna mkakati mmoja ambao ni bora kwa jumla, na mahusiano matatu hujirudia. Kwanza, mifumo dhaifu zaidi inapata faida zaidi: mifumo miwili ya Llama ya matumizi ya jumla huanza chini zaidi na kupata faida zaidi kutoka uboreshaji (+1.40 na +1.63 pointi za kiwango cha binadamu), ingawa faida hazipangwi kwa mpangilio wa nguvu ya msingi (AfroLlama V1 inapata +1.05 kutoka msingi wa juu zaidi wa pamoja, zaidi ya +0.87 ya GPT-OSS 20B na +0.43 ya Gemma 3 12B). Pili, tofauti iliyodhibitiwa zaidi, jozi ya Llama 3.1 base/Instruct, inafanya kazi kwa namna inayofanana sana katika msingi na chini ya RAG, na toleo la Instruct linapata faida kidogo zaidi kutoka uboreshaji. Tatu, mkakati bora unatofautiana kulingana na mfumo, na GPT-OSS 20B, mfumo mkubwa zaidi, si wa kiwango cha juu zaidi chini ya hali yoyote. GPT-OSS 20B, ambayo hupata faida ndogo zaidi ikilinganishwa na kiwango chake cha awali (2.71), pia huwa na onyo kuhusu mchakato wa usimbuaji, kwani matokeo yake yalizalishwa kwa sampuli nasibu badala ya usimbuaji wa pupa katika kiwango cha awali.

## 5.2 Kwa nini uboreshaji husaidia zaidi kuliko upekuzi

Maelezo ya kisaikolojia ya lugha katika Sehemu ya 2.1 yanatoa ufafanuzi. Upekuzi hutoa maana halisi ya sehemu za nahau na kuomba modeli kusababu kutoka kwazo hadi maana ya kitamathali. Hii inafaa kwa nahau ambazo maana yake inaweza kujengwa upya kwa sehemu kutoka kwa picha yake, kama vile ikati lilele eziko ("paka analala kwenye jiko": hakuna moto, hivyo hakuna chakula, hivyo umaskini). Lakini kwa nahau zisizo wazi, maana ya kitamathali ni ukweli wa kawaida wa jamii ya lugha ambao hakuna mnyororo wa hoja zinazoanzia maana halisi unaweza kupata; lazima ujulikane, kama ilivyodaiwa na nadharia ya uwakilishi wa msamiati. Uboreshaji hutoa hasa maarifa haya yaliyohifadhiwa ya kirai kizima, pamoja na rejista na muundo wa maelezo mazuri, ambayo inalingana na faida yake ya sawa katika vipimo vyote tano vya binadamu. Tunatoa maelezo haya kama dhana: kuyajaribu kunahitaji kupanga nahau za majaribio kulingana na uwazi, jambo ambalo tunaacha kama kazi ya wakati ujao.

Ukomo wa muunganisho pia una uso wa vitendo. Kumbuko tambuzi@3 ni ya juu (0.86) na kila modeli inapokea ushahidi huo huo, lakini GPT-OSS 20B inafanya vibaya zaidi kwa ushahidi huo huo unaosaidia Gemma 3 12B. Kutoa habari sahihi kwa hivyo ni lazima lakini si ya kutosha; modeli zinatofautiana katika uwezo wa kutengeneza maelezo katika ufahamu wa kielelezo mmoja au tu kuorodhesha. Hii inashauri kutathmini upekuzi na uzalishaji kila kimoja peke yake, kama tunavyofanya, badala ya kuripoti alama za mwisho tu.

## 5.3 Athari kwa ajili ya tathmini

Uzalishaji wa kitamathali katika lugha zenye rasilimali chache hauwezi kuhukumiwa kwa kutegemea mfanano wa uso pekee. Tunapendekeza kuripoti COMET kama wakala wa kiotomatiki mkuu, kutumia chrF++ na AfriCOMET kama vikamilishi, na kutokuripoti ufanano wa kosini wa upachikaji kama ishara ya ubora isipokuwa ikiwa tayari imethibitishwa dhidi ya hukumu ya binadamu. Maelezo yanayowezekana kwa tabia yake ni kwamba inatoa tuzo kwa ukaribiano wa msamiati na marejeleo, ukaribiano ambao tafsiri fupi zilizoboreshwa hupunguza; hii pia ingeelezea kwa nini pekee yake ilipanda chini ya RAG na kuanguka chini ya uboreshaji. Mapendekezo haya yanategemea kazi moja, lugha moja, na mifumo kumi na tano, na yanapaswa kuthibitishwa upya katika mazingira mengine. Kwa upana zaidi, pengo la Ufasaha–Utoshelevu linalodumu linaonyesha kwamba ufasaha haupaswi kuhukumiwa peke yake: jibu lisilo sahihi lenye ufasaha ni aina ya makosa yenye nguvu zaidi.

## 5.4 Athari kwa upatikanaji wa rasilimali na kazi ya urithi

Kwa sababu faida kutoka kwa urekebishaji zilitofautiana sana kulingana na modeli, uchaguzi wa mkakati unapaswa kuchunguzwa dhidi ya modeli ya msingi iliyopo: katika data yetu, modeli dhaifu ya matumizi ya jumla ilipata faida zaidi kutoka kwa uboreshaji kwenye korasi iliyochaguliwa kwa makini, wakati kwa modeli zenye msingi imara zaidi faida zilikuwa ndogo na mkakati bora ulitofautiana kulingana na modeli (Gemma 3 12B ilifikia kilele chini ya RAG). Kwa jamii zenye uwezo mdogo wa kukokotoa, hii inapendekeza kuwa seti ya data ndogo iliyothibitishwa na wataalamu ikijumuishwa na uboreshaji wenye ufanisi wa vigezo kwenye GPU moja inaweza kufunga pengo kubwa hadi kwenye mfano uliofunzwa awali kwenye lugha za Afrika.

Kwa humaniti za kidijitali, matokeo hayo yanaleta onyo pamoja na fursa. Nahau kama ucele empunzini huhifadhi maarifa ya kitamaduni ambayo yanasambazwa zaidi kwa kuandika kuliko kwa kuzungumza, na LLMs inaweza kusaidia watunzi wa kamusi, walimu, na miradi ya urithi kutunga maelezo na mifano ya matumizi kwa wingi. Hata hivyo, uchambuzi wa makosa unaonyesha kwamba hata hali bora huzalisha "kujiamini kwa udanganyifu": maelezo fasaha na yanayoaminika ambayo ni makosa. Matokeo kama hayo yanapaswa kuchukuliwa kama muswada kwa tathmini ya mtaalamu, kamwe kama mamlaka juu ya maana ya utamaduni. Seti ya data yenyewe (iliyotolewa na jamii, iliyothibitishwa na wataalamu, na iliyoandaliwa kama nahau, tafsiri, na matumizi) pia ni rasilimali ya urithi uliodigishwa kwa haki yake mwenyewe, huru kutoka kwa modeli yoyote.

## 6 Hitimisho

Tunatoa ulinganisho ambapo kila modeli inajaribiwa katika kila hali ya udokezaji bila mfano, RAG, na uboreshaji kwa tafsiri ya nahau za isiZulu katika LLMs tano zenye uzito wazi. Uboreshaji ulikuwa na nguvu zaidi; RAG ilitoa faida ndogo ambazo watathmini wa binadamu waliona lakini vipimo vya uso vilikadiria chini; na faida kutoka kwa kila mkakati ilitofautiana kulingana na modeli ya msingi, na modeli dhaifu zaidi ilipata zaidi na hakuna mkakati mmoja bora kwa kila modeli. Tutatoa seti ya data (ambapo leseni zinaruhusu), mnyororo wa kazi, na itifaki ya tathmini, na kutahadharisha kwamba vipimo vya mfanano vinapaswa kuthibitishwa dhidi ya hukumu ya binadamu kabla ya kuaminika kwa uzalishaji wa lugha ya kitamathali katika lugha zenye rasilimali chache.

## Mapungufu

Modeli tano tu zilitathminiwa, na zinatofautiana kwa wakati mmoja katika muundo, ukubwa, data ya mafunzo ya awali, na urekebishaji wa maelekezo, hivyo matokeo ya kiwango cha modeli ni uhusiano badala ya athari zilizodhibitiwa; uboreshaji uliwekewa kikomo cha QLoRA na majaribio kumi ya HPO kwa kila modeli kutokana na uwezo wa kompyuta. Utafiti huu unajumuisha isiZulu pekee: mnyororo wa kazi unaweza kuhamishwa kwa lugha nyingine za Kibantu za Nguni, lakini hii haijajaribiwa, na bila tathmini sambamba katika lugha yenye rasilimali nzuri hatuwezi kutenganisha changamoto maalum za isiZulu kutoka kwa ugumu wa tafsiri ya nahau kwa ujumla. Seti ya data inatokana kwa kiasi kikubwa kutoka kwa chanzo kimoja cha leksikografia, na tathmini ya kibinadamu inajumuisha nahau 40, sampuli ya urahisi iliyowekwa ambayo hutumiwa sawa katika modeli zote na hali badala ya sampuli iliyochaguliwa kwa matabaka; inaweza isiwakilishe kikamilifu seti ya majaribio ya vitu 323; tofauti za modeli hazijajaribiwa na kwa hivyo ni za kimaelezo tu; na uhusiano wa metriki-kibinadamu unategemea seli kumi na tano tu za kiwango cha mfumo. COMET na AfriCOMET hutumika nje ya matumizi yaliyokusudiwa kwa uzalishaji wa lugha moja; SSA-COMET (Li et al., 2025) na tathmini kwa kutumia LLM kama mwamuzi hazikujaribiwa, na ya mwisho pia ingechukua vikwazo vya modeli ya kuhukumu katika isiZulu. Usimbuaji haukulinganishwa kikamilifu: GPT-OSS 20B inatoa sampuli nasibu kwenye kiwango cha msingi, na uzalishaji wa RAG unatoa sampuli nasibu (jotoridi 0.7) kwa bajeti kubwa ya kipashio msingi kwa kila modeli; uchunguzi uliolinganishwa umewekwa kwa kazi ya siku zijazo. Hali ya RAG inapanga ushahidi uliopekuzwa pamoja na mfumo wa mnyororo wa mawazo, mifano iliyofanyika, na maelekezo ya Kiingereza, hivyo athari yake haiwezi kuhusishwa na upekuzi pekee. Watathmini hawakufichwa modeli wala hali, na watathmini ni waandishi wenza; ukubwa na usawa wa athari na upatanifu wao na vipimo vya otomatiki vinapinga upendeleo wa matarajio, lakini paneli huru ya watathmini waliofichwa modeli na hali ni ukaguzi unaofaa. Hatimaye, hakimiliki kwenye vyanzo kama Inqolobane Yesizwe (Nyembezi na Nxumalo, 1966) inazuia usambazaji upya: msimbo, ufafanuzi, mgawanyiko, na itifaki zitachapishwa ambapo inaruhusiwa, na maudhui yanayotokana na chanzo yatafuata leseni zinazotumika.

Kazi ya baadaye itapanua tathmini hadi lugha nyingine za Kibantu za Nguni na hadi kigezo cha tathmini cha nahau ya Kiingereza, kuchanganya uboreshaji na RAG, kuondoa kimoja kimoja sehemu za uchambuzi wa mofolojia, upekuzi wa top-k na WSD ili kupima mchango wake, kuziainisha nahau kulingana na kiwango cha uwazi wake, kupanua tathmini ya kibinadamu ili upatanifu kati ya metriki na binadamu uweze kukadiriwa katika ngazi ya kitu, na kukuza vipimo vinavyojua utamaduni kwa lugha ya taswira.

## Taarifa ya Maadili

Kazi inayohusisha washiriki wa binadamu ilikubaliwa na Kamati ya Maadili ya Utafiti ya Chuo cha Uhandisi, Mazingira Yaliyojengwa na Teknolojia ya Habari (EBIT), Chuo Kikuu cha Pretoria, ikiwa na ushiriki wa hiari uliojulikana na hakuna data zinazotambulisha kibinafsi. Wataalamu wa tathmini ni waandishi wa pamoja; waandishi hawana maslahi mengine ya ushindani.

## Shukrani

Waandishi wanatambua Data Science for Social Impact (DSFSI) Lab, inayoungwa mkono na ABSA Chair of Data Science na African Institute of Data Science and AI (AfriDSAI). Kazi hii ilifanywa kama sehemu ya programu ya Akili Unde kwa Maendeleo (AI4D), kwa msaada wa kifedha wa serikali ya Uingereza kupitia mfumo wake wa Utafiti wa Kimataifa na Maendeleo ya Teknolojia pamoja na Kituo cha Utafiti wa Maendeleo ya Kimataifa cha Kanada (IDRC). DSFSI pia inatambua zawadi kutoka NVIDIA, Google.org, OpenAI, na Meta. Tunawashukuru wasemaji wa isiZulu walioiwekea seti ya data ufafanuzi.

## Maelezo

1 https://en.wikipedia.org/wiki/ Zero-shot_learning

2 https://en.wikipedia.org/wiki/ Retrieval-augmented_generation

3 https://en.wikipedia.org/wiki/ Fine-tuning_(deep_learning)

4 https://github.com/facebookresearch/faiss

6 https://en.wikipedia.org/wiki/ Krippendorff%27s_alpha

7 https://zuluring.blogspot.com

8 https://indabukoyakho.com

9 https://izithakazelo.blog

10 https://iafrika.org

11 https://emandulokingdom.wordpress.com

12 https://www.ulwaziprogramme.org

## Marejeo

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards Afrocentric NLP for African languages: where we are and where we can go. In Proceedings of the Association for Computational Linguistics (ACL).

Jesujoba Alabi et al. 2022. AfroXLMR: Adapting multilingual encoders to African languages.

Shatha Almheiri et al. 2026. Multilingual idioms in sentences and conversations across resource levels. In Proceedings of the Association for Computational Linguistics (ACL).

Cristina Cacciari and Sam Glucksberg. 1991. Understanding idiomatic expressions: the contribution of word meanings. In Advances in Psychology, volume 77, pages 217–240. Elsevier.

Cristina Cacciari and Patrizia Tabossi. 1988. The comprehension of idioms. Journal of Memory and Language.

Tim Dettmers et al. 2023. QLoRA: Efficient finetuning of quantized LLMs. In Advances in Neural Information Processing Systems (NeurIPS).

Michael Flor, Xinyi Liu, and Anna Feldman. 2025. A survey of idiom datasets for psycholinguistic and computational research. In Proceedings of KONVENS.

Raymond W. Gibbs. 1980. Spilling the beans on understanding and memory for idioms. Memory & Cognition.

Edward J. Hu et al. 2022. LoRA: Low-rank adaptation of large language models. In International Conference on Learning Representations (ICLR).

Jeff Johnson, Matthijs Douze, and Hervé Jégou. 2019. Billion-scale similarity search with GPUs (FAISS). IEEE Transactions on Big Data.

Pratik Joshi et al. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the Association for Computational Linguistics (ACL).

S. P. Khumalo and S. Z. Dlamini. 2025. IsiZulu idiomatic expressions derived from selected biblical figures: a morpho-syntactic & socio-cultural assimilation critique. Cogent Arts & Humanities, 12(1):2488651.

Jisu Kim et al. 2025. Memorization or reasoning? exploring the idiom understanding of LLMs (MIDAS). In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

Klaus Krippendorff. 2004. Content Analysis: An Introduction to Its Methodology, 2nd edition. Sage.

Patrick Lewis et al. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems (NeurIPS).

Shenbin Li et al. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

C. Marquard, S. Mawere, and F. Meyer. 2025. Neural morphological tagging for Nguni languages. In AfricaNLP Workshop.

Maggie Mi, Aline Villavicencio, and Nafise Sadat Moosavi. 2025. Rolling the DICE on idiomaticity: how LLMs fail to grasp context. In Proceedings of the Association for Computational Linguistics (ACL).

Wilhelmina Nekoto et al. 2020. Participatory research for low-resourced machine translation: a case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP.

Geoffrey Nunberg, Ivan A. Sag, and Thomas Wasow. 1994. Idioms. Language.

C. L. S. Nyembezi and O. E. H. Nxumalo. 1966. Inqolobane Yesizwe. Shuter & Shooter, Pietermaritzburg.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2025. KinyaColBERT: a lexically grounded retrieval model for low-resource RAG. ArXiv:2507.03241.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Conference on Machine Translation (WMT).

Ricardo Rei et al. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

Ahmed Sakhawat et al. 2026. When words don't mean what they say: figurative understanding in Bengali idioms. In Proceedings of the Language Resources and Evaluation Conference (LREC). ArXiv:2602.12921.

David A. Swinney and Anne Cutler. 1979. The access and processing of idiomatic expressions. Journal of Verbal Learning and Verbal Behavior.

Manish Thakur. 2025. Culturally-grounded chain-of-thought (CG-CoT) for culturally-specific tasks in low-resource languages. ArXiv:2506.01190.

Debra A. Titone and Cynthia M. Connine. 1999. On the compositional and noncompositional nature of idiomatic expressions. Journal of Pragmatics.

N. Tsotetsi, L. van Huyssteen, and M. L. Kabinde Machate. 2025. Locatives in isiZulu: a grammatico-linguistic analysis of usage trends. South African Journal of African Languages, 45(1):20–26.

Jiayi Wang et al. 2024. AfriMTE and AfriCOMET: enhancing COMET to embrace under-resourced African languages. In Proceedings of the North American Chapter of the Association for Computational Linguistics (NAACL).

Suhang Wu et al. 2024. Not all languages are equal: insights into multilingual retrieval-augmented generation. ArXiv:2410.21970.

Tianyi Zhang et al. 2020. BERTScore: Evaluating text generation with BERT. In International Conference on Learning Representations (ICLR).

## Muhtasari wa Kiambatisho

Viambatisho vinafuata muundo wa makala yenyewe. Nyongeza A hukusanya ufupisho na maneno ya kiufundi. Nyongeza B hurekodi data hiyo. Viambatisho C–G vinajumuisha mbinu na usanidi wa modeli kwa mpangilio ambao hali zinatokea katika Sehemu 3: violezo vya ingizo vya msingi na vilivyoboreshwa (Kiambatisho C), muundo wa data ya uboreshaji unaosimamiwa (Kiambatisho D) na usanidi (Kiambatisho E), na usindikaji wa awali wa kimorfolojia wa mnyororo wa RAG (Kiambatisho F) na violezo vya ingizo (Kiambatisho G). Viambatisho H–L hutoa maelezo ya tathmini: mwongozo wa kutoa alama wa tathmini ya kibinadamu, upatanifu kati ya watathmini, utengamano wa vipimo, viwango vya kibinadamu kwa kila modeli, na upatanifu wa kipimo-kibinadamu kwa kila kipimo. Kiambatisho M kinaonyesha mifano ya matokeo ya modeli.

## A Kamusi ya Istilahi na Vifupisho

Jedwali 4 linaeleza kwa undani kila kifupi na istilahi za kiufundi zilizotumika katika makala.

## B Vyanzo vya Seti ya Data na Maelezo ya Ujenzi

Seti ya Data ya Nahau za IsiZulu inatumia rasilimali za leksikografia za kidijitali na za uchapishaji, zilizochaguliwa kwa sababu zina msingi imara katika jamii na mamlaka ya leksikografia.

Chanzo cha digitali. Vyanzo vya kidijitali vilivyotafutwa vinajumuisha tovuti maalum za lugha na utamaduni wa isiZulu (Zuluring Blog, Indabukoyakho, Izithakazelo Blog, iAfrika, Emandulo Kingdom, na Programu ya Ulwazi), pamoja na isiZulu Wikipedia na maudhui ya mitandao ya kijamii ya lugha ya isiZulu kwa ujumla.

Chanzo cha uchapaji. Chanzo kikuu cha leksikografia kilichochapishwa pia kilitumika: Inqolobane Yesizwe na C. L. S. Nyembezi na O. E. H. Nxumalo, kilichochapishwa mwaka 1966 na Shuter and Shooter (Nyembezi na Nxumalo, 1966).

Ujenzi na uthibitisho. Muundo wa kila ingizo, masafa ya nahau zilizofunikwa, na mchakato wa uthibitisho wa wataalamu zimeelezewa katika Sehemu 3.2.

Jedwali 4: Kamusi ya kifupisho na maneno ya kiufundi. Katika PDF, kila neno lililounganishwa (kwa rangi) hufungua maelezo ya utangulizi.

p12-01.png

## C Msingi na Ingizo za Uboreshaji

Kiambatisho hiki kinakopia, kwa maneno yake yote, miundo ya ingizo iliyotumika katika hali za makisio za msingi (bila mifano) na zilizoboreshwa zilizoelezwa katika Sehemu 3. Katika kila kiolezo, nafasi ya badilisho {idiom} hubadilishwa wakati wa utekelezaji kwa nahau inayotathminiwa; vipengele vingine vyote vinabaki vya kudumu katika nahau na modeli.

Uwekaji wa ingizo. Katika hali ya msingi, ingizo ndio njia pekee ambayo muktadha wa kazi unawasilishwa kwa modeli; kwa hivyo ni kigezo muhimu cha muundo kinachotofautisha hali ya msingi na hali nyingine. Matokeo yanayohitajika ni mfumo sanifu wa sehemu tatu kwa lugha ya isiZulu: sehemu ya Isisho inayorudisha au kuiwekea lebo nahau ya ingizo, sehemu ya Incazelo inayotoa tafsiri fupi ya semantiki kwa isiZulu, na sehemu ya Izibonelo inayojumuisha sentensi za mfano za muktadha zenye nambari. Mfumo huu unafanana na muundo uliotumika katika hali za uboreshaji na za uzalishaji jalizi kwa upekuzi, kuhakikisha tofauti katika ubora wa matokeo kati ya hali ni kutokana na mchakato wa majaribio badala ya tofauti za muundo.

Ingizo la kawaida la bila mifano (Sanduku 1) lilitumika kwa njia ileile kwa modeli zote tano. Ingizo huanza kwa maagizo ya Kizulu Chaza lesisisho sesiZulu (“Eleza nahau hii ya Kizulu”), huwaelekeza modeli kujibu kwa kutumia muundo mmoja uliowekwa (Phendula ngale fomethi kuphela, “Jibu kwa kutumia muundo huu pekee”), na kisha huwasilisha kiolezo cha Isisho/Incazelo/Izibonelo, ambacho modeli hukamilisha. Hakuna mifano iliyofanywa iliyoingizwa katika ingizo hili, hivyo ni bila mifano kabisa. Kiolezo kamili kinaonyeshwa katika Sanduku 1.

p13-01.png

Sanduku 2 linatoa ingizo la makisio linalotumika na modeli zilizoboreshwa. Kwa sababu mfumo wa Isisho/Incazelo/Izibonelo hujifunzwa wakati wa uboreshaji (Kiambatisho D), modeli zilizoboreshwa hazihitaji maagizo ya muundo wakati wa makisio, hivyo ingizo hupunguzwa kuwa agizo la msingi na nahau lengwa. Modeli inarudisha muundo wa sehemu tatu kutokana na tabia yake iliyofunzwa badala ya kutoka kwa ingizo, hivyo makosa yoyote yanayobaki ya muundo yanatokana na mafunzo badala ya ingizo lisilo na maelezo ya kutosha.

p13-02.png

## D Muundo wa Data ya Uboreshaji Unaosimamiwa

Rekodi za asili za JSON zilibadilishwa kuwa umbo la uboreshaji unaosimamiwa linalofaa kwa kufunza modeli ya lugha ya sababu chini ya mfumo wa kufuata maagizo. Kila rekodi ilibadilishwa kuwa mnyororo mmoja uliokuwa na ingizo na jibu lengwa kwa kutumia tokeni maalum za asili za modeli, kufuatia muundo katika sanduku 3 (ulioonyeshwa kwa tokeni maalum za Llama; modeli nyingine hutumia tokeni zao zinazolingana).

p13-03.png

## E Mipangilio ya Uboreshaji na Nafasi ya Utafutaji wa HPO

Kiambatisho hiki kinatoa mpangilio wa uboreshaji wa QLoRA na nafasi ya utafutaji wa vigezo vya juu vilivyoshirikishwa na kufupishwa katika Sehemu ya 3.

Adapta za LoRA. LoRA inagawanya kila sasisho la uzito kuwa zao la daraja la chini BA (r ≪ d, k), hivyo W ′ = W + BA ambapo W imefungwa na A, B pekee zinazofundishwa; kwa r = 16, makadirio ya mstari (projection) mmoja wa 4096 × 4096 hupungua kutoka ≈16.7M hadi ≈131K vigezo vinavyoweza kufundishwa (∼128:1). Muundo thabiti wa adapta (daraja na α) unatumika kwa usawa kwenye modeli zote tano; dropout ya adapta ndio mipangilio pekee inayotofautiana kati ya mifumo ya mafunzo ya PEFT na Unsloth (angalia hapa chini).

Moduli lengo. Mgawanyo unatumika kwa makadirio saba ya mstari (projection) kwa kila bloku la Transformer: makadirio minne ya uangalizi binafsi na makadirio matatu ya feed-forward yenye lango.

Ukadiriaji wa biti chache (quantisation) wa NF4. Kila modeli ya msingi hupakiwa katika 4-bit NormalFloat (NF4) kupitia BitsAndBytes wakati adapta zinapojifunza katika bfloat16. Ni dropout ya kupakia adapta pekee inayotofautiana kati ya mifumo ya PEFT na Unsloth; mipangilio yote mingine inabaki thabiti.

Uboreshaji wa vigezo vya juu. Uboreshaji wa vigezo vya juu kwa njia ya Bayesian kwa kutumia kikadiriaji cha Parzen chenye muundo wa mti (TPE, kupitia Optuna) hupunguza hasara hadi kiwango cha chini zaidi kwenye seti ya uthibitisho ya nahau 323, ikiwa inatumia bajeti iliyobainishwa ya majaribio kumi kwa kila modeli, epoka tano kwa kila moja, ndani ya nafasi ya pamoja ya utafutaji iliyoorodheshwa kwenye Jedwali 5. Kikwazo cha GPU moja kinachofanya QLoRA ihitajike pia kinaweka mipaka kwa bajeti hii, hasa kwa modeli yenye vigezo bilioni 20.

Jedwali 5: nafasi ya pamoja ya utafutaji wa vigezo vya juu, iliyotumika kwa usawa kwenye modeli zote tano katika uboreshaji wa Optuna TPE (majaribio kumi kila moja).

p14-01.png

## F Uchakataji wa Awali wa Kimofolojia

IsiZulu inaonyesha mofolojia ambishi yenye utajiri, ikiwa na viambishi awali vya ngeli (umu-, isi-, ama-, aba-, ili-, in-, iz-, u-, i-), umbo la mahali (e-. . . -ini), na mabadiliko ya kitenzi (-ile, -ela, -isa) ambayo mara nyingi huficha uhusiano kati ya umbo la uso na lemma yake ya kamusi (Marquard et al., 2025; Tsotetsi et al., 2025). Mnyororo wa RAG unatekeleza moduli ya uchambuzi wa mofolojia kulingana na kanuni inayotumia mabadiliko ya kuondoa kiambishi awali na kuondoa kiambishi tamati kwa mfumo, ikizalisha umbo la mzizi la chaguo kwa kila neno.

Kanuni za utengaji zimepangwa katika makundi manne: kuondolewa kwa kiambishi awali na kiambishi tamati cha mahali (k.mf. e-... -ini → i-...), kuondolewa kwa kiashiria cha wakati, kuondolewa kwa kiambishi tamati cha kitenzi (-ile, -ela, -isa, -ana, -eka, -wa, -iswa, -elwa, -iwe), na kuondolewa kwa kiambishi awali cha ngeli ya nomino. Kanuni za kiambishi awali cha jina zinaelezea pia mchanganyiko wa kifonolojia (kwa mfano, wakati kiambishi awali a kinatangulia shina linaloanza na i, mfuatano huo hupunguzwa kuwa e) na mabadiliko kutoka wengi hadi mmoja, ikiwa ni pamoja na izi- hadi isi-, ama- hadi ili- na i-, na aba- hadi umu-, um-, na u-. Kipimo cha usahihi wa fonolojia ya Kizulu (is_valid_zulu_form) hupuuza mizizi ya wagombea mifupi kuliko herufi tatu au isiyo na vokali. Njia hii inatambuliwa kama makadirio yaliyotegemea kanuni badala ya kichanganuzi kamili cha kimorfolojia, inayolingana na msimamo ulioendelezwa na Marquard et al. (2025) kwamba kwa lugha za Kibantu zenye rasilimali ndogo, makadirio yaliyotegemea kanuni mara nyingi hufikia kumbuko tambuzi la vitendo linalolingana kwa gharama ya maendeleo ya chini sana.

## G Violezo vya Ingizo vya RAG na Mifano Iliyotatuliwa

Kiambatisho hiki kinarudisha, kwa maneno yake yote, miundo miwili ya ingizo iliyotumika katika mnyororo wa RAG: ingizo la kutofautisha maana ya maneno (WSD) (Sanduku 4) na ingizo la maelezo ya mnyororo wa mawazo (Sanduku 5), kila moja ikiwa na mifano iliyofanywa.

p14-02.png

Sanduku 5: Ingizo la maelezo ya mnyororo-wa-mawazo la RAG (neno kwa neno)

p15-01.png

## H Mwongozo wa Kutoa Alama wa Tathmini ya Kibinadamu

Jedwali 6 linafafanua vipimo vitano vya Tathmini Moja kwa Moja, kila moja ikiwa na alama 1–5.

Jedwali 6: Vipimo vitano vya tathmini ya kibinadamu.

p15-02.png

## I Upatanifu wa Watathmini: Krippendorff's α

Uthabiti unapimwa kwa kutumia Krippendorff's α (Krippendorff, 2004), ambayo imefafanuliwa kama α = 1 − D<sub>o</sub>/D<sub>e</sub>, ambapo D<sub>o</sub> ni kutokubaliana kulikoonekana na D<sub>e</sub> ni kutokubaliana kunakotarajiwa kwa bahati,

p15-03.png

p15-04.png

ambapo o<sub>ck</sub> ni idadi ya jozi za watathmini waliotoa thamani c na k kwa kitu kimoja, n<sub>c</sub> ni jumla ya idadi ya viwango vya c, n ni idadi ya thamani zinazoweza kuwekwa kwa jozi, na umbali wa kipindi δ2 (c, k) = (c - k)2, ambayo inachukua kipimo cha alama cha 1–5 kama data ya kipindi.

## J Uwezo wa Kutenganisha Vipengele

Jedwali 7 linaelezea uhusiano wa Spearman wa jozi kati ya vipimo vitano katika makadirio yote 1,800. Thamani ni kubwa lakini ziko chini sana ya 1, hivyo wakadiriaji hawakuunganisha vipimo hivi kuwa mhimili mmoja wa ubora. Ufasaha–Utoshelevu (ρ = 0.77), vipengele viwili ambavyo utafiti unagundua vinatofautiana mara nyingi zaidi, ni kati ya jozi zenye uhusiano mdogo zaidi.

Jedwali 7: Uhusiano wa Spearman kati ya vipimo vya tathmini ya kibinadamu.

p15-05.png

## K Viwango vya Binadamu kwa Kila Modeli

Jedwali 8 linaonyesha wastani wa kiwango cha jumla cha binadamu kwa kila modeli chini ya kila hali (vipimo 120 kwa kila seli), pamoja na faida ya kila modeli kutoka kwa RAG na kutoka kwa uboreshaji ikilinganishwa na kiwango chake cha awali.

Jedwali 8: Wastani wa jumla wa kiwango cha binadamu (1–5) kwa kila modeli na hali. Bora kwa kila modeli iko kwa herufi nzito. Ongezeko linahesabiwa kutoka wastani usiozungushwa, hivyo linaweza kutofautiana kwa 0.01 na thamani zilizochapishwa.

p15-06.png

## L Upatanifu wa vipimo na binadamu kwa kila kipengele

Jedwali 9 linaendeleza Jedwali 3 hadi kila kipimo cha tathmini ya kibinadamu, tena kikihesabiwa juu ya seli 15 za modeli×hali. Mpangilio wa vipimo ni thabiti katika vipimo vyote: COMET na BERTScore F1 vinahusiana chanya na kwa umuhimu wa kitakwimu kwenye kila kipimo, chrF++ na AfriCOMET chanya lakini si kwa umuhimu wa kitakwimu, na mfanano wa kosini hasi kwenye kila kipimo, ingawa hakuna ya migawo yake inayonekana kuwa na umuhimu wa takwimu.

Jedwali 9: Uhusiano wa Kendall's τ kati ya kila kipimo cha otomatiki na wastani wa makadirio ya binadamu, kwa ujumla na kwa kila kipengele, katika seli 15 za modeli×hali (Flu. = Ufasaha, Adeq. = Utoshelevu, Cult. = Uaminifu wa Kitamaduni, Comp. = Ukamili, Coh. = Mshikamano; ∗ inamaanisha umuhimu wa takwimu kwa p < 0.05).

p16-01.png

## M Mifano ya matokeo ya modeli

Kiambatisho hiki kinaonyesha matokeo matatu ya mfumo yanayowakilisha hali na mifumo, pamoja na alama ya wastani iliyotolewa na bodi ya wataalamu. Zinaonyesha mabadiliko ya ubora kutoka kwenye msingi hadi RAG na hadi uboreshaji uliojadiliwa katika Sehemu ya 4.

## Sanduku 6: Matokeo ya RAG kutoka Gemma 3 12B (wastani wa binadamu 4.0/5)

p16-02.png

Hoja ya kitamathali: qhumisa (kupasuka) inapendekeza kutolewa kwa ghafla, isiyodhibitiwa; ikiunganishwa na uhleko (kicheko) inaleta msisimko, kicheko cha mlipuko, kuashiria hali ambayo ni ya kuchekesha sana.

## Sanduku 7: Matokeo ya msingi kutoka AfroLlama V1 (wastani wa binadamu 2.6/5): tafsiri ya neno kwa neno

p16-03.png

## Sanduku 8: Matokeo yaliyoboreshwa kutoka Llama 3.1 8B (wastani wa binadamu 4.0/5)

p16-04.png
