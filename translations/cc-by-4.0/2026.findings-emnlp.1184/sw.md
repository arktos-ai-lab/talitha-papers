> Machine translation (sw) of "When Audit Quality Fails to Predict Downstream Utility: Synthetic-Data Selection for Low-Resource Classification" by Xuan-Bach Le, Phat T. Tran-Truong, Son Ha Xuan, https://aclanthology.org/2026.findings-emnlp.1184/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Wakati Ukaguzi wa Ubora Unaposhindwa Kutabiri Manufaa ya Baadaye: Uchaguzi wa Data Sintetiki kwa Uainishaji wa Rasilimali Chache*

Xuan-Bach Le, Phat T. Tran-Truong, Son Ha Xuan

**Taasisi**  
Xuan-Bach Le1†‡  
Phat T. Tran-Truong1†  
Son Ha Xuan2  
1Ho Chi Minh City University of Technology (HCMUT),  
Vietnam National University Ho Chi Minh City, Ho Chi Minh City, Vietnam  
2RMIT University, Vietnam  
  


## Muhtasari

Uchaguzi wa data sintetiki unaozingatia ubora unadhani kwamba mifano iliyopewa alama za juu na mwamuzi wa LLM itasaidia ujifunzaji wa baadaye. Tunajaribu dhana hii katika urudiaji unaodhibitiwa katika kazi mbili za uainishaji wa lugha za Kiafrika zenye rasilimali chache, lugha nne, na vichaguzi saba. Vichaguzi sita huhifadhi mifano 64 kwa kila seli ya kazi-lugha. CoSDA-V2 inatoa usahihi wa juu zaidi wa lebo uliohukumiwa (0.904 dhidi ya 0.767 kwa naive) na alama ya chini kabisa ya njia ya mkato iliyopimwa, lakini AlpaGasus inaongoza CoSDA-V2 kwenye Macro-F1 ya kazi inayofuata katika urudiaji mkuu (0.202 dhidi ya 0.163) na ufunzaji wa mbegu tatu (0.193 dhidi ya 0.157).

Kuongeza lango kali la ukaguzi kwa AlpaGasus kunapunguza Macro-F1 kwa 0.029, ikisukumwa na seli moja ambapo ni wagombea 31 tu kati ya 64 wanaobaki. Kwa sababu lango linabadilisha muundo wa kundi na ukubwa wa seti ya mafunzo, ulinganisho huu unapima athari yao ya pamoja. LESS pia inashuka chini ya naive wakati top-k isiyo na vikwazo inapoporomosha usawa wa lebo, lakini inarejea kwa migawo. Katika bajeti hii, vikwazo vya uhifadhi vinachangia zaidi tofauti zinazoonekana kuliko faida thabiti ya upangaji. Katika urudiaji huu, alama za ukaguzi hazitabiri kwa uhakika manufaa ya kazi inayofuata. Kwa hivyo tunapendekeza kuripoti vipimo vyote viwili kwa seti zilezile zilizohifadhiwa.

## 1 Utangulizi

Data sintetiki inapunguza gharama za usimamizi lakini inaleta tatizo la uteuzi: vizalishaji vinazalisha watahiniwa wengi kuliko modeli zinavyoweza kutumia, wakitofautiana katika usahihi, urudufu, uvujaji, njia za mkato, na ufunikaji. Mbinu zilizopo hupanga kwa ubora uliohukumiwa, ubora pamoja na utata na uanuwai, ushawishi wa uthibitishaji, au modeli ya ubora iliyojifunza (Chen et al., 2024; Liu et al., 2024; Xia et al., 2024; Wettig et al., 2024). Kazi ya data iliyoratibiwa hutumia seti zilizochaguliwa kwa mkono (Zhou et al., 2023). Tunajaribu kama ishara hizi zinatabiri manufaa chini ya bajeti ya seti iliyohifadhiwa inayolingana katika uainishaji wa lugha nyingi wenye rasilimali chache.

p01-01.png

Kielelezo 1: Vichaguzi vyote vinasoma rekodi zilezile za ukaguzi na kuhifadhi mifano 64, isipokuwa AlpaGasus+HR ambayo lango liliacha ikiwa na mifano pungufu ya bajeti. Alama za ukaguzi na Macro-F1 vinaleta mipangilio tofauti ya vichaguzi.

Tunafanya urudiaji uliodhibitiwa kwenye seli nane za kazi-lugha kutoka MasakhaNEWS (Adelani et al., 2023) na AfriSenti (Muhammad et al., 2023): uainishaji wa mada ya habari na hisia katika Kiamhara, Kihausa, Kiswahili, na Kiyoruba. Vichaguzi vyote vinasoma rekodi sawa za ukaguzi (Kielelezo 1), kwa hivyo kanuni ya uteuzi pekee ndiyo inabadilika. Tunalinganisha naive na AlpaGasus, DEITA, kidhibiti cha ndani cha matumizi-pamoja-na-anuwai, CoSDA-EQ, CoSDA-V2, na AlpaGasus+HR. §4.4 inatekeleza LESS yenyewe (Xia et al., 2024). Tunazuia madai yetu kwa urudiaji huu uliodhibitiwa.

Tulichogundua. Kila kichaguzi kinachozingatia ubora kinashinda naive kwenye LC, Q, na kiwango cha mabaki cha kukataliwa kwa ukali. CoSDA-V2 inaongoza LC kwa 0.904 dhidi ya 0.767 kwa naive na ina alama ya chini kabisa ya njia ya mkato, ilhali AlpaGasus inaongoza Macro-F1. Wastani wa Spearman wa LC-kwa-Macro-F1 ndani ya seli ni ρ=0.04 juu ya vichaguzi vitano vikuu na −0.002 juu ya vichaguzi saba na mbegu tatu. Njia mbili kati ya tatu zisizo na mwamuzi pia huorodhesha vichaguzi tofauti na Macro-F1, hivyo kutolingana huko si mahususi kwa mwamuzi mkuu.

Kile ambacho uchambuzi wetu unapendekeza. Kuongeza lango kali kwa AlpaGasus kunapunguza wastani wa Macro-F1 kwa 0.029 juu ya mbegu tatu. Habari za Kiamhara zinatawala mabadiliko haya: ni wagombea 31 tu kati ya 64 wanaonusurika na Macro-F1 inashuka kwa 0.252, huku athari halisi katika seli nyingine saba ikiwa +0.003. LESS vile vile inamaliza chini ya naive wakati top-k isiyo na vikwazo inapoweka 77% ya dimbwi lake katika lebo moja, lakini inafikia 0.278 chini ya mgawo. Ulinganisho wote unahusisha vikwazo vya uhifadhi, ingawa hautenganishi uorodheshaji, muundo, na ukubwa wa seti ya mafunzo (§5.1).

Michango. Tunatoa michango mitatu. Kwanza, tunafafanua njia tano za ukaguzi kwa kila mfano kwa ajili ya kukagua dimbwi lililohifadhiwa kabla ya mafunzo, zikijumuisha manufaa, uvujaji, njia za mkato, uanuwai, na uthabiti wa kinyume cha ukweli, pamoja na uamuzi thabiti wa kukataa kabisa (§2). Pili, tunatathmini viteuzi saba katika urudiaji uliolinganishwa wa seli 8 na kupima kama mipangilio ya ukaguzi na ya kazi za matumizi inakubaliana katika seli, mbegu, miundo msingi, na waamuzi (§3 hadi §5). Tatu, tunatoa rekodi za ukaguzi kwa kila mgombea, mabwawa yaliyohifadhiwa, na leja ya madai inayofuatilia kila jumla iliyoripotiwa hadi chanzo chake (§A).

## 2 CoSDA: Ukaguzi Pinzani

Tunatumia CoSDA kufanya dimbwi lililochaguliwa liweze kukaguliwa kabla ya kufikia mafunzo. Kila kiteuzi tunacholinganisha kinasoma rekodi ileile ya kila mgombea, hivyo tofauti yoyote kati ya mabwawa yao inaweza kufasiriwa dhidi ya ufuatiliaji wa pamoja.

Mpangilio. Kwa kazi t, lugha ℓ, na bajeti ya dhahabu b, acha G<sub>t,ℓ,b</sub> iwe seti ya mbegu za dhahabu. Jenereta inarudisha dimbwi la wagombea X<sub>t,ℓ,b</sub> lenye kizidishi m, na kila x<sub>i</sub> hubeba lebo iliyopendekezwa y<sub>i</sub>, metadata ya jenereta, vitambulisho vya mbegu chanzi, na kitambulisho cha jozi ya kinyume cha ukweli. Uchezaji wetu upya unatumia Qwen2.5-14B-Instruct (Qwen Team, 2024) kwa p=0.95 na T =0.8 kama jenereta, Qwen2.5-32B-Instruct-AWQ kama mwamuzi, na XLM-RoBERTa base (Conneau et al., 2020) kama kiainishaji. Ingizo la uzalishaji huweka kazi, lugha, schema ya lebo, mifano ya mbegu, umbizo la matokeo, na kifungu cha tabia iliyokatazwa kinachokataza maandishi ya mbegu yaliyonakiliwa au yaliyotengwa na tafsiri halisi za kiolezo cha Kiingereza. Kiambatisho B kinazalisha tena kiolezo, ambacho kidokezo chake cha urefu hutofautiana kulingana na kazi.

Ujenzi wa jozi pinzani za kihalisia. CoSDA hujenga jozi ndogo mahususi za kazi c<sub>i</sub> = (x<sub>i</sub>, x′<sub>i</sub>) ili kuuliza kama mtahiniwa anatenda kama mfano wenye lebo. Jenereta hugeuza kidokezo cha mada au hisia huku ikishikilia lugha, rejista, na maudhui yasiyo ya lebo bila kubadilika, na lebo iliyogeuzwa inayotarajiwa y′<sub>i</sub> huingiza C<sub>i</sub>. Kiwango cha kufaulu kwa lango la C<sub>i</sub>, C<sub>i</sub> ≥ 0.6, hutofautiana kulingana na lugha kwa 33.4% kwa Kiamhara, 52.9% Kihausa, 55.2% Kiswahili, na 58.9% Kiyoruba. Kiamhara kwa hiyo huingia katika uteuzi ikiwa na kundi dogo zaidi la watahiniwa wanaoweza kutumika, na asimetria hiyo ni muhimu katika §5.1. Kithibitishaji kimekusudiwa kuwa mahususi kwa kazi, hivyo kupanua CoSDA kwa familia nyingine za kazi kunamaanisha kufafanua mageuzi yanayolingana.

Njia za ukaguzi. Kila mgombea hupokea alama tano zilizosawazishwa katika [0, 1]:

p02-patch01.png

Tunafafanua manufaa U<sub>i</sub> kama wastani wa alama ya ubora ya mwamuzi (au uhakika wa jenereta pale ambapo hakuna mwamuzi aliyeendeshwa), uhakika ambao mwalimu wa kituo cha LaBSE aliyesawazishwa kwenye G<sub>t,ℓ,b</sub> anapeana kwa y<sub>i</sub>, na kura ya lebo ya jirani-dhahabu ya k=5 katika nafasi ya LaBSE (Feng et al., 2022). Tunatumia mwalimu wa centroid kwa sababu uboreshaji wa mmoja kwenye mifano 64 si thabiti. Tunapima uvujaji unaoonekana L<sub>i</sub> kama upeo wa kiashirio cha mwingiliano kamili wa gramu-10 E<sub>i</sub> dhidi ya muungano wa dev na test, Jaccard kubwa zaidi ya vigae vya gramu-5 J<sub>i</sub> dhidi ya kipengee chochote kilichotengwa (Broder, 1997), na B<sub>i</sub>, kosini ya LaBSE iliyorekebishwa mizani ili ufanano zaidi ya 0.85 pekee ndio unaochangia.

Alama yetu ya njia za mkato H<sub>i</sub> ni alama yenye mipaka ya hatari ya vizalia, jumla yenye uzani isiyobadilika ∑<sub>k</sub> w<sub>k</sub>φ<sub>k</sub> juu ya ulinganifu wa neno-lebo, viashirio vya kiolezo, hali isiyo ya kawaida ya urefu, wakala wa huluki, na uwiano wa alama ya uakifishaji. Ni mbinu ya kiheuristic badala ya kichunguzi kilichofunzwa, hivyo inaashiria ruwaza za uso badala ya kuthibitisha kutokuwepo kwake. Tunakokotoa uanuwai D<sub>i</sub> kama moja toa kosine ya juu zaidi ya LaBSE ya x<sub>i</sub> dhidi ya mbegu za dhahabu, mara moja na haisasishwi wakati uteuzi unaendelea. Tunafafanua uthabiti wa kinyume cha ukweli C<sub>i</sub> kwa kuzidisha ukadiriaji wa uhalali wa mwamuzi v<sub>cf</sub> na kipengele laini cha mwalimu ambacho hutuza wingi wa uwezekano kwenye lebo iliyogeuzwa inayotarajiwa y′<sub>i</sub>. Tunatumia kipengele laini badala ya kiashiria kigumu kwa sababu mwalimu ana kelele katika bajeti hii.

Rekodi hiyo hiyo huhifadhi sehemu mbili za mwamuzi ambazo viteuzi vya ubora pekee hutumia, usahihi wa lebo na ubora. Usahihi wa lebo hukaa nje ya S<sub>i</sub>, huku ubora ukiingia ndani yake kupitia U<sub>i</sub>, na tunaweka vyote viwili ili ubora unaomkabili mwamuzi na manufaa ya kazi ya mwisho yaweze kulinganishwa kwenye mabwawa yanayofanana. Kila kipimo cha ukaguzi katika §4 kinakokotolewa wastani juu ya bwawa lililohifadhiwa la kila kiteuzi, mifano 64 isipokuwa kwa visanduku viwili vya AlpaGasus+HR vilivyojaa pungufu, hivyo njia za ukaguzi na Macro-F1 zinaelezea seti ya mafunzo ileile. Mtahiniwa anakiuka lango wakati anapovuka kizingiti kisichobadilika cha uvujaji, njia ya mkato, au uthabiti wa kinyume cha ukweli, hivyo kiwango tunachoripoti ni kiwango cha ukiukaji kilichobaki ndani yake.

Lango la kukataa kabisa na alama laini. Ukaguzi unafafanua lango kali,

p03-01.png

huku τ<sub>L</sub>=0.15, τ<sub>C</sub>=0.60, na τ<sub>H</sub>=0.70 vikiwa vimewekwa kabla ya uchezaji upya, pamoja na alama laini ya vigezo vitano

p03-02.png

huku α<sub>U</sub> =1.0, α<sub>C</sub>=0.75, α<sub>D</sub>=0.50, α<sub>L</sub>=1.0, α<sub>H</sub>=0.75. Zote mbili ni za rekodi ya ukaguzi, na viteuzi vyetu viwili vinatofautiana katika kanuni ya kuorodhesha na katika kiwango cha mamlaka ambacho kila kimoja kinakipa lango (§5.1).

CoSDA-EQ na CoSDA-V2. CoSDA-EQ inachukulia kukataliwa kama upendeleo badala ya kura ya turufu, ikiorodhesha watahiniwa wanaopita lango kwa S<sub>i</sub> na kujaza nafasi kwa wale waliokataliwa wanaopata alama za juu zaidi kwenye S<sub>i</sub> hiyo hiyo.

CoSDA-V2 inaacha kabisa kukataliwa kwa nguvu. Kila mtahiniwa anabaki anastahiki, na vizingiti vinaingia tena tu kama adhabu za viwango na bonasi ndogo,

p03-03.png

kwa kizuizi cha mwamuzi P<sub>i</sub> = 1.25 LC<sub>i</sub> + 0.85 Q<sub>i</sub> + 0.45 f<sub>i</sub> + 0.35 κ<sub>i</sub> + 0.35 U<sub>i</sub> juu ya usahihi wa lebo ulioamuliwa, ubora, ufasaha, na usadikikaji wa kitamaduni, kizuizi cha ukaguzi A<sub>i</sub> = 0.65 C<sub>i</sub> + 0.45 D<sub>i</sub>, na adhabu ya hatari

p03-04.png

ambapo λ<sub>i</sub> ni shaka la uvujaji la mwamuzi na (·)+ sehemu chanya, na β<sup>s</sup><sub>i</sub>, β<sup>r</sup><sub>i</sub> huashiria watahiniwa wanaopita lango kali na lile lililolegezwa (τ<sub>C</sub>→0.45).

Tuliunda V2 kwa njia hii kwa sababu vibadala vya awali vilivyokuwa na milango migumu vilihifadhi watahiniwa wenye alama za juu lakini viliacha ufunikaji mdogo sana katika seli zenye mabwawa madogo zaidi yanayoweza kutumika. Kwa kuwa V2 kamwe haiondoi mkiukaji, kiwango chake cha mabaki cha kukataliwa kwa uthabiti kinaweza kubaki juu ya sifuri.

Kila kiteuzi isipokuwa naive huhifadhi k yake ya juu chini ya mgawo wa kila lebo uliozungushwa kwa usambazaji wa dhahabu na kikomo cha watahiniwa watatu kwa kila chanzo cha mbegu, huku ziada ikiahirishwa na kutumiwa kama kujaza nyuma. Tulisawazisha τ<sub>L</sub> na uzani wa α kwenye mgawanyo wa Setswana uliotengwa nje ya uchezaji upya na tukaweka τ<sub>H</sub> na τ<sub>C</sub> kwa itifaki. Vigawo vya S<sup>V2</sup><sub>i</sub> viliwekwa kwa mkono kabla ya uchezaji upya na havikurekebishwa kwenye seli zilizoripotiwa. Hatutoa shughuli ya kalibrasheni. Kwa hiyo tunachukulia thamani hizi kama chaguo zisizobadilika za itifaki, si kama ukokotoaji unaoweza kuzalishwa tena (tazama Mipaka).

## 3 Mpangilio wa Majaribio

Kazi na lugha. Tunatathmini uchezaji upya wa seli 8 kwenye uainishaji wa mada za habari za MasakhaNEWS (Adelani et al., 2023) na uainishaji wa hisia za AfriSenti (Muhammad et al., 2023), katika Kiamhara, Kihausa, Kiswahili, na Kiyoruba. Macro-F1 ndio kipimo katika kila seli, na Jedwali la 8 la Kiambatisho linatoa mgawanyo na asili. Tunachukulia kila seli kivyake na kujumlisha baada ya kukagua matokeo ya kila seli, kwa kuwa seli tatu kati ya nane zetu zinaonekana karibu kuharibika.

Itifaki ya rasilimali chache. Kila seli inatupa b=64 mifano halisi na kizidishi cha uzalishaji m=3, kwa hiyo kila kiteuzi huchagua mifano 64 sanisi kutoka takriban watahiniwa 3b. Urudiaji wetu mkuu hauna nasibu kwa mbegu 13, jambo linalomaanisha kila kiteuzi huvuta kutoka dimbwi lilelile la wagombea lenye ufuatiliaji katika kila seli. Hilo linafanya ulinganisho uwe jaribio la vigezo vya uteuzi ndani ya dimbwi moja badala ya uzalishaji uliochukuliwa sampuli kwa kujitegemea.

Uzalishaji na upangaji alama. Viteuzi vyote vinasoma kundi la pamoja la watahiniwa kwa kila seli, lililopangwa alama kwa mujibu wa §2 kwa ishara za ubora za jenereta na mwamuzi, upatanifu wa mwalimu wa katikati, ukaguzi wa utofauti na uvujaji unaotegemea LaBSE (Feng et al., 2022), ukaguzi wa nakala karibu zinazopishana kwa shingle (Broder, 1997), vipengele vya njia za mkato, na alama za kinyume cha ukweli.

Viteuzi. Viteuzi saba vinasoma kundi hilo. Vyote isipokuwa naive vinatumia vikwazo sawa vya mgawo wa lebo na chanzo cha mbegu. Sita vinahifadhi mifano 64 katika kila seli. AlpaGasus+HR inahifadhi 31 na 50 katika seli mbili na 64 kwingineko. (1) Naive inachanganya hifadhi kwenye mbegu ya seli na kubakiisha wagombea 64, ikifanya hivyo bila kutumia ishara yoyote ya ukaguzi na, tofauti na nyingine, bila kikwazo cha usawa.

(2) AlpaGasus-style (Chen et al., 2024) huhifadhi 64 bora kwa ubora uliohukumiwa. (3) DEITA-style (Liu et al., 2024) inahifadhi bora 64 kwa ubora uliopimwa, utofauti wa upachikaji, na kigezo cha utata kinachotegemea urefu. (4) U+D control inapanga kwa U<sub>i</sub>+0.25D<sub>i</sub>, kigezo cha kufaa dhahabu. §4.4 pia hutekeleza LESS yenyewe (Xia et al., 2024) na kulinganisha hivyo viwili. AlpaGasus na DEITA ni utekelezaji upya unaolingana na bajeti wa vigezo vilivyochapishwa. Safu mlalo ya U+D ni kidhibiti cha ndani, si utekelezaji upya wa LESS. (5) CoSDA-EQ huorodhesha watahiniwa wanaopita lango kwa S<sub>i</sub> na kujaza nyuma kwa wale waliokataliwa wenye hatari ndogo zaidi. (6) CoSDA-V2 ni kipanga upya chetu kinachohifadhi bajeti, ambacho hakitumii lango na huchukua 64 bora kwa S<sup>V2</sup><sub>i</sub> (§2). (7) AlpaGasus+HR ni kiteuzi cha uondoaji vipengele kwa §5.1. Inatumia lango kali la ukaguzi, lile ambalo CoSDA-V2 linakataa kutumia, na inapanga waliosalia kwa alama ya AlpaGasus. Pia tunaboresha rejeleo la Dhahabu-pekee kwenye mifano ya dhahabu pekee na kuripoti katika Kiambatisho C, tukiiweka nje ya ulinganisho mkuu kwa kuwa haina dimbwi sintetiki la kukagua.

Modeli na vipimo. Tunaboresha njia ya uainishaji ya Hugging Face isiyo nasibu inayotumika katika uchezaji upya wa CoSDA na kuripoti Macro-F1. Katika kila seli tunafunza kwenye muungano wa mbegu 64 za dhahabu na mifano sintetiki iliyohifadhiwa ya kiteuzi, ikitoa safu 128 kwa kila kiteuzi isipokuwa AlpaGasus+HR, ambalo lango lake linaacha watahiniwa 31 na 50 pekee katika seli mbili. Mbegu za dhahabu zinafanana kwa viteuzi vyote, hivyo seti sintetiki iliyohifadhiwa ndio kitu pekee kinachobadilika. Tunakokotoa vipimo vya ukaguzi juu ya mifano iliyohifadhiwa ya kila kiteuzi, yaani LC, Q, uthabiti wa kinyume C, uvujaji L, njia ya mkato H, na kiwango cha mabaki cha kukataliwa kwa nguvu. Uchezaji upya mkuu unatumia XLM-RoBERTa base (Conneau et al., 2020), na §4.4 inarudia ufunzaji kwa kutumia AfroXLMR base (Alabi et al., 2022) kwenye mabwawa yaleyale.

Uchezaji upya uliopanuliwa. Vichaguzi vyetu vipya, ufunzaji upya wa mbegu nyingi, na uti wa mgongo wa pili vyote vinatumia tena mabwawa yaliyohifadhiwa ya mbegu-13, hivyo njia za ukaguzi haziwezi kusogea na ni ufunzaji wa kazi ya mwisho pekee unaokokotolewa upya. Upanuzi unafikia uboreshaji 224 zaidi, ukijumuisha vichaguzi 7 kwenye seli 8 kwa mbegu 13/21/42 kwenye XLM-R, pamoja na 7×8 kwenye AfroXLMR kwa mbegu 13. Ilifanyika kwenye vifaa tofauti na uchezaji upya wa awali, na Macro-F1 ya kila kichaguzi inabadilika hadi 0.048 dhidi ya Jedwali 1, inayotosha kupanga upya vichaguzi kwenye mbegu iliyoshirikiwa. Tunatumia tofauti hiyo tu kuandika unyeti wa utekelezaji, na tunaripoti kila mkondo wa utekelezaji kivyake badala ya kukusanya thamani zao kamili za Macro-F1.

p04-01.png

Jedwali 1: Njia za ukaguzi na manufaa ya kazi ya mwisho kwenye mabwawa yaleyale yaliyohifadhiwa, yaliyokokotolewa wastani juu ya seli 8 (mbegu 13). Rej. ni kiwango cha mabaki cha kukataliwa kabisa. Kila kichaguzi kinachozingatia ubora kinashinda naive kwenye LC, Q, C, na Rej., lakini ni AlpaGasus pekee pia inayoshinda kwenye kazi ya mwisho.

## 4 Matokeo: Pengo la Ubora hadi Manufaa

Tunalinganisha viteuzi kwa kutumia viwango viwili vinavyotokana na mwamuzi, kila kimoja kikiwa wastani juu ya kundi lililohifadhiwa la kiteuzi hicho: usahihi wa lebo (LC), imani ya mwamuzi kwamba y<sub>i</sub> ni sahihi kwa x<sub>i</sub>, na ubora (Q), ukadiriaji wake wa jumla wa ufaafu kwa uboreshaji. Kupanga viteuzi kwa alama hizi za ukaguzi na kisha kwa Macro-F1 kunatoa mipangilio miwili inayotofautiana, ndani ya seli na katika mbegu tatu na pia katika uchezaji upya mkuu, ingawa ukubwa wa pengo unategemea muundo msingi na mwamuzi.

## 4.1 Pengo

Kila kiteuzi kinachozingatia ubora katika Jedwali 1 kinaboresha juu ya naive kwenye LC, Q, C, na kukataa kwa nguvu kwa mabaki, na vyote isipokuwa DEITA pia kwenye njia ya mkato H, ingawa mbinu binafsi haziboreshi kila njia moja kwa moja. Kiwango chetu cha kukataa kwa nguvu ni kiwango cha mabaki kati ya mifano iliyohifadhiwa, kwa hivyo inaelezea kile ambacho kiteuzi kinakabidhi kwa mafunzo (§2). Tathmini yetu ya kazi inayofuata inatoa mpangilio tofauti. AlpaGasus ndiye kichaguzi pekee anayeboresha Macro-F1 ya naive, kwa 0.036, huku DEITA, CoSDA-EQ, na CoSDA-V2 zikianguka chini ya naive licha ya kubeba wasifu bora wa ukaguzi, na CoSDA-EQ pekee inashikilia nafasi sawa katika mipangilio ya ukaguzi na ya kazi za mwisho. Tunapima Spearman wa kiwango cha kiteuzi kati ya wastani wa LC na wastani wa Macro-F1 kwa ρ=0.10, na kati ya kukataa kwa nguvu na Macro-F1 kwa ρ=0.20, lakini kwa viteuzi vitano tunachukulia hizi kama za kuelezea.

Ifuatayo tunajaribu kama kutolingana kunategemea alama zinazotokana na mwamuzi. Njia tatu hazitumii sehemu ya mwamuzi. Ikielekezwa ili juu zaidi ni bora, utofauti unashika nafasi kinyume na Macro-F1 (ρ= −1.00) na uvujaji vivyo hivyo (−0.40), huku njia ya mkato ikionyesha ulinganifu hafifu (+0.20). Hizi ni ukaguzi wa kifafanuzi badala ya ushahidi kwamba kila njia ya ukaguzi inatofautiana na manufaa, na hatuzichanganyi kwa sababu vipimo vyake vinatofautiana kwa kiwango cha ukubwa. Uthabiti wa kinyume cha ukweli unasaidiwa na mwamuzi, kwa kuwa C<sub>i</sub> hupima ukadiriaji wa uhalali wa mwamuzi, na kiwango cha kukataliwa kwa mabaki kinarithi hilo. Kutolingana hivyo kunaonekana katika njia ambazo hazisomi sehemu ya mwamuzi.

p05-01.png

Jedwali la 2: Ulinganisho wa viongozi wa ukaguzi na wa kazi inayofuata. CoSDA-V2 inaongoza safu tatu kati ya nne za ukaguzi, huku AlpaGasus ikiwa na Macro-F1 ya juu zaidi. Herufi nzito huashiria thamani bora. Ushindi wa kila seli unahesabiwa kwa Macro-F1 isiyozungushwa: sent./yor ni ushindi wa AlpaGasus wa 0.0006 unaozunguka kuwa sare katika Jedwali la 11 la Kiambatisho.

## 4.2 Kiongozi wa ukaguzi dhidi ya kiongozi wa kazi inayofuata

Ulinganisho wetu wa viongozi wawili unatenga kutolingana kwa vitendo (Jedwali 2). CoSDA-V2 ina alama bora katika vipimo vitatu kati ya vinne vya ukaguzi vilivyoonyeshwa, yaani LC, kiwango cha mabaki ya kukataliwa kabisa, na C, ikifuata AlpaGasus kwa 0.003 kwenye Q, lakini AlpaGasus inafunza kiainishaji imara zaidi kwa 0.039 Macro-F1. Kwa sababu kila kiteuzi kinashinda seli tatu na mbili ni sare, tofauti hiyo ya jumla inaakisi ukubwa wa athari za kiwango cha seli badala ya kiteuzi bora kwa usawa.

Nafasi za ndani ya seli. Tunatumia uwiano wa ndani ya seli kwa sababu kila kiteuzi basi kinakabili dimbwi na seti ya majaribio sawa, jambo ambalo jumla katika seli nane zenye tofauti haliwezi kuhakikisha (Kielelezo 2). Alama zao zinagawanyika sawa, nne chanya zikijumuisha habari za Kiswahili kwa +0.87 na hisia za Kihausa kwa +0.90 na nne hasi, zikiwa na wastani wa +0.04 na umedian 0.00. Kwa hivyo tunasoma upatanishi huo kama wenye tofauti na usio thabiti badala ya uhusiano hasi sare, na tunachukulia hii kama takwimu yetu ya msingi.

## 4.3 Uthabiti

Tofauti za seli. Uchanganuzi wetu wa unyeti unafichua aina mbili tofauti za utofauti. Kwanza, wastani wa karibu sufuri wa −0.004 kwa CoSDA-V2 dhidi ya naive unategemea seli moja: mbili ni chanya kwa nguvu, habari za Kiswahili kwa +0.129 na hisia za Kihausa kwa +0.206, na kuondoa hisia za Kihausa pekee kunasogeza wastani hadi −0.034, sanjari na DEITA na CoSDA-EQ (Kiambatisho Jedwali 11, Jedwali 13, Kielelezo 5). Kwa hiyo hatusomi mjumuisho kama faida thabiti ya V2. Pili, seli tatu zinakaribia kuharibika, huku viteuzi vitano vikienea chini ya 0.07 Macro-F1. Baada ya kuziondoa, Spearman wa LC-kwa-F1 anapanda hadi +0.50, lakini AlpaGasus anadumisha uongozi mpana zaidi dhidi ya CoSDA-V2 (Kiambatisho C). Kwa hiyo kikundi kidogo chenye taarifa kinaonyesha upatanishi wa vyeo ulio karibu zaidi bila kuondoa kutokubaliana kati ya viongozi hao wawili.

p05-02.png

Kielelezo 2: Spearman wa ndani ya seli kati ya usahihi wa lebo uliotathminiwa na Macro-F1, uliokokotolewa kwa viteuzi ndani ya kila seli. Seli nne ni chanya na nne ni hasi, kwa wastani wa +0.04.

Kutokuwa na uhakika. Kuchukua sampuli upya kwa seli 8 kunatoa vipindi vya 95% kwenye delta ya wastani dhidi ya naive ya [−0.079, +0.078] kwa CoSDA-V2 na [−0.022, +0.093] kwa AlpaGasus. Kwenye seli tano zisizoharibika, [−0.114, +0.133] kwa wastani +0.007 na [−0.015, +0.137] kwa wastani +0.070. Vipindi vyote viwili vina sifuri, kwa hivyo hatuhitimishi kuwa CoSDA-V2 au AlpaGasus inaboresha Macro-F1 ya naive. Bado tunaona tofauti kati ya mpangilio wa ukaguzi na mpangilio wa matokeo ya mwisho, lakini vipindi hivi vinaweka mipaka ya uboreshaji wa matokeo ya mwisho na havikadirii kutokuwa na uhakika katika tofauti hiyo.

Maboresho ya ukaguzi. CoSDA-V2 inainua LC kwa 17.9% ikilinganishwa na naive, na CoSDA-EQ inapunguza kukataliwa kabisa kwa mabaki kwa 77.5% ikilinganishwa huku ikipandisha C kutoka 0.587 hadi 0.686. Hizi ni sifa zilizopimwa chini ya njia za ukaguzi zilizofafanuliwa. §5 inashughulikia jinsi makundi yenye alama za juu za ukaguzi bado yanaweza kumaliza nyuma kwenye Macro-F1.

## 4.4 Uchezaji upya uliopanuliwa

Urudiaji wetu mkuu unashikilia mbegu moja, uti wa mgongo, mwamuzi, na viteuzi vitano. Tulilegeza kila kimoja kwa zamu kwenye mabwawa ya mbegu-13, hivyo safu za ukaguzi haziwezi kusogea na ni ufunzaji au mwamuzi wa kazi inayofuata pekee ndio hubadilika.

Mbegu tatu. Kufunza upya viteuzi vyote saba kwenye mbegu 13, 21, na 42 (Jedwali 3) kunaonyesha kuwa mpangilio wa kazi inayofuata ni nyeti kwa mbegu ingawa mabwawa yaliyohifadhiwa na alama zao za ukaguzi zimewekwa sawa. CoSDA-V2 inasonga kutoka nafasi ya pili kati ya saba kwenye mbegu 13 hadi ya sita kwenye mbegu 21 na ya mwisho kwenye mbegu 42, na Spearman wa kiwango cha kiteuzi cha LC-hadi-F1 inakimbia +0.46, +0.43, na −0.29 katika mbegu hizo hizo. Takwimu yetu ya ndani ya seli pia inabadilisha alama, katika masafa finyu zaidi, kwa +0.006, +0.233, na −0.246. Thamani yake ya mbegu-13 ni +0.006 hapa na +0.04 katika Kielelezo 2 kwa sababu mkondo huu wa kazi unaorodhesha viteuzi saba badala ya vitano na kuvirekebisha upya kwenye vifaa tofauti, hivyo viwili hivyo havibadilishiki. Kwa hivyo hatuchukulii mbegu yoyote moja kama makadirio thabiti ya upatanishi wa ukaguzi na manufaa. Wastani hudumisha ugeuzaji, huku CoSDA-V2 ikiwa mbaya zaidi kwenye Macro-F1 kwa 0.157 na AlpaGasus ikiwa bora zaidi kwa 0.193.

p06-01.png

Jedwali la 3: Uchezaji tena uliopanuliwa kwenye vidimbwi vya mbegu-13, zilizopangwa kwa LC ya ukaguzi. CoSDA-V2 inashika nafasi ya mwisho katika wastani wa XLM-R Macro-F1 kwenye mbegu tatu lakini ya pili chini ya AfroXLMR kwenye mbegu 13. Thamani baada ya ± ni mkengeuko wa kawaida wa mbegu.

p06-02.png

Jedwali la 4: LESS halisi dhidi ya viteuzi inavyoshindana navyo, seli nane kwenye mbegu 13 chini ya kitanzi kimoja cha mafunzo kinachofanana. Thamani kamili haziwezi kulinganishwa na Jedwali la 1, ambalo lilitumia mkondo wa usindikaji tofauti.

Kiteuzi kinachozingatia uthibitishaji. Kiteuzi kinachoboresha moja kwa moja upatanishi wa kazi lengwa ndio ulinganisho muhimu zaidi kwa dai letu, kwa hivyo tulitekeleza LESS (Xia et al., 2024) kwenye vidimbwi hivi: LoRA warmup na AdamW kwenye checkpoints nne, gradienti za kila mfano, utayarishaji wa awali wa Adam katika nafasi kamili ya vigezo, gradienti za kawaida za uthibitishaji, na kosine yenye uzito wa checkpoint ya Ufafanuzi wake 3.1, iliyokokotolewa kwa usahihi badala ya makadirio ya nasibu ya makala. Jedwali la 4 linaripoti pamoja na washindani wake chini ya kitanzi kimoja cha mafunzo kinachofanana.

Kama ilivyobainishwa, LESS inamaliza ya mwisho, chini ya naive, na ulinganisho wetu unahusisha kanuni yake ya uteuzi badala ya alama zake. LESS hupanga wagombea na kisha huchukua kilele-k cha kawaida cha jumla bila kikwazo cha usawa, ambacho kwa bajeti ya mifano 64 kinaweka 77% ya dimbwi lililohifadhiwa katika lebo moja kwa wastani na 98% katika seli zote nne za hisia, wakati Macro-F1 inakokotoa wastani kwenye madarasa. Orodha yenyewe ina taarifa: kuweka 64 za chini badala ya 64 za juu kunashusha habari za Kiswahili kutoka 0.181 hadi 0.012. Kwa kuzingatia mgawo wa lebo wanaopokea wachaguaji wengine, LESS inafikia 0.278, karibu na AlpaGasus kwenye 0.288. Hatuchukulii hili kama ushahidi dhidi ya alama inayozingatia uthibitishaji. Chini ya itifaki ya mifano 64, kutekeleza mgawo wa lebo kunasogeza LESS kwa 0.140 Macro-F1, ilhali kubadilisha orodha chini ya mgawo huo huo kunaisogeza kwa kiwango cha juu cha 0.019. Katika urudiaji huu, muundo wa seti unatawala tofauti kati ya kanuni za orodha tunazojaribu.

Mgongo wa pili. Kufunza tena mabwawa yaleyale kwa kutumia AfroXLMR base (Alabi et al., 2022), kisimbaji cha lugha za Kiafrika kinachofaa kikoa, kunabadilisha uhusiano kati ya modeli na mpangilio (Kielelezo cha 4 cha Kiambatisho). Dhidi ya ufunzaji wa XLM-R wa mbegu-13 wa mkondo uliopanuliwa, kila mchaguaji anapata faida, mdogo zaidi akiwa naive kwa +0.118, Spearman wa ndani ya seli anapanda kutoka +0.006 hadi +0.21, na CoSDA-V2 ni wa pili kwa 0.344 dhidi ya 0.321 kwa AlpaGasus, huku naive akibaki mbaya zaidi kwa 0.266. Kwa sababu tunatathmini AfroXLMR kwa mbegu moja, tunachukulia pengo jembamba kama mwingiliano wa uti wa mgongo na hatuhusishi na uwakilishi wa lugha. Mipangilio miwili inalingana vyema chini ya uti wa mgongo wenye alama za juu, kwa hivyo pengo tunalopima linategemea modeli pamoja na dimbwi lililohifadhiwa.

Waamuzi watatu. Tulipima upya usahihi wa lebo kwenye madimbwi yaleyale kwa kutumia waamuzi wawili wa ziada. Qwen2.5-14B-Instruct, jenereta yetu, ni modeli ndogo kutoka familia ileile kama mwamuzi wetu mkuu, wakati Phi-3.5-mini-instruct (Abdin et al., 2024) inabadilisha familia na ukubwa. Kila mmoja alikadiria rekodi 1,523 za wagombea, ambapo 1,521 na 1,502 zilirejesha alama inayoweza kutumika. Jedwali la 5 linaripoti wastani wa usahihi wa lebo kwa viteuzi vyote saba chini ya waamuzi watatu, pamoja na uwiano wa Pearson baina ya waamuzi katika safu ya mwisho.

Waamuzi wetu wa ziada (Jedwali la 5) wanatenganisha uchunguzi wa jumla na upangaji wa kina. Qwen-14B huweka kila kiteuzi kinachozingatia ubora juu ya naive na hulingana na mwamuzi wetu wa awali kwa Pearson +0.73. Phi-3.5 inadhoofisha utengano huo, ikilingana kwa +0.29 tu na kuweka tatu kati ya sita chini ya naive. Muhimu zaidi, hakuna mwamuzi anayezalisha upya mpangilio kati ya viteuzi vinavyozingatia ubora: kidhibiti cha U+D kinaongoza chini ya vibadala vyote viwili, kwa 0.557 na 0.426, na CoSDA-V2 inashuka hadi nafasi ya tatu chini ya Phi-3.5. Kwa hiyo tunasoma LC kama kipimo cha uchunguzi kinachotegemea mwamuzi badala ya mpangilio thabiti wa kiteuzi.

p07-01.png

Jedwali la 5: Usahihi wa lebo chini ya waamuzi watatu kwenye mabwawa yaleyale. Qwen-14B inahifadhi utengano wa kuzingatia ubora dhidi ya naive. Phi-3.5 haifanyi hivyo. Mpangilio kati ya viteuzi vinavyozingatia ubora unategemea waamuzi kote.

Je, mwamuzi anafuatilia lebo za binadamu? Tulikagua mwamuzi dhidi ya lebo za kigezo zilizofafanuliwa na binadamu. Tulichagua vipengee 320 vilivyowekewa lebo na binadamu, 160 kwa kila kazi, na tukakadiria kila kimoja mara mbili, mara moja kikiwa na lebo sahihi na mara moja kikiwa kimegeuzwa, na kutoa mawasilisho 640. Inakubali lebo sahihi 50.3% ya wakati na iliyogeuzwa 14.1% kwa upatanifu wa 68.1%, tofauti ya pointi 36.25 kabla ya kuzungushwa, ambayo rekodi iliyotolewa inaripoti kama 36.3. Tofauti ni pana zaidi kwenye mada ya habari, 56.9% dhidi ya 6.2%, kuliko kwenye hisia, 43.8% dhidi ya 21.9%. Tunatumia hii tu kama ushahidi kwamba mwamuzi anatenganisha lebo sahihi na zilizogeuzwa chini ya ingizo moja, si kama uthibitisho wa maandishi yaliyozalishwa. Hatutoi maamuzi ghafi au kanuni ya kukubali.

## 5 Kufasiri Kutolingana kwa Ukaguzi na Manufaa

Baadaye tunachunguza kwa nini mpangilio wetu wa ukaguzi na mpangilio wetu wa kazi inayofuata vinatofautiana. Alama za ukaguzi kwa kila mfano na manufaa ya mafunzo ya kiwango cha seti hupima sifa tofauti za dimbwi lilelile, na data ya ufuatiliaji haitambui utaratibu mmoja. Zinasaidia tafsiri tatu zenye mipaka, ambazo tunazichukulia kama maelezo ya kujaribiwa badala ya kama mgawanyo wa kisababishi.

Hatari iliyobaki na ujazi pungufu wa lango. Kwanza tunauliza ikiwa hatari ya ukaguzi iliyobaki inahusishwa na hasara ya kazi inayofuata. CoSDA-V2 haikatai chochote, hivyo kiwango chake cha ukiukaji kilichobaki hakiwezi kupima ujazi pungufu. Kiwango hicho bado ni cha juu zaidi pale ambapo V2 inashindwa na naive, kikiwa na wastani wa 0.23 katika seli tano hizo dhidi ya 0.08 katika seli mbili ambapo inashinda, na kikiwa na uhusiano wa −0.56 na delta ya V2-minus-naive (p=0.15, michanganyo ya pande mbili). Kwa visanduku nane tunasoma hii kama uhusiano wa kifafanuzi. §5.1 kisha inajaribu dhana tofauti, kwamba kutumia lango kali kunapunguza tegemeo linalopatikana kwa kiainishaji wakati watahiniwa wachache sana wanaposalia.

Utofauti hauwezi kuelezea uongozi wa AlpaGasus. Upangaji wa ubora unaweza kuhifadhi utofauti zaidi, ingawa D<sub>i</sub> inapima umbali kutoka kwa dhahabu badala ya ufunikaji wa ndani ya dimbwi. AlpaGasus ina alama D=0.590, ya chini zaidi kati ya viteuzi vitano, chini ya naive kwa 0.599 na chini ya vibadala vyote viwili vya CoSDA kwa 0.602 na 0.604, huku DEITA, ambayo huboresha kwa ajili ya uanuwai, ina alama ya juu zaidi kwa 0.649 na bado inamaliza ya mwisho katika kazi inayofuata (Jedwali la Nyongeza 10). Data zetu kwa hiyo zinaondoa umbali wa wastani kutoka kwa dhahabu kama maelezo, lakini hazitambui kwa nini AlpaGasus inaongoza. Uwezekano mmoja ni msaada wa mpaka wa uamuzi unaobebwa na mifano ambayo ina alama nzuri kwenye ubora uliohukumiwa lakini inashindwa lango pinzani la ukaguzi.

Utofautishaji mdogo katika alama za waamuzi. Tunaona masafa yaliyobanwa katika njia zote mbili za waamuzi: kila kiteuzi kina alama angalau 0.76 kwenye LC huku uwanja ukikusanyika karibu na 0.90, wakati Q iko katika [0.66, 0.75], na njia hizo mbili za waamuzi zinapanga viteuzi karibu kufanana kwa +0.90. Tunadhania kwamba ubanaji huu unapunguza uwezo wao wa kutofautisha tofauti za viteuzi katika kiwango ambacho Macro-F1 huitikia. Ukaguzi wetu wa waamuzi wengi (§4.4) unaunga mkono dai pana la usikivu wa mpangilio, kwa kuwa mpangilio mwembamba unabadilika kati ya waamuzi wakati utengano mkubwa ni thabiti zaidi, lakini haupimi moja kwa moja kujaa.

Kile ambacho ushahidi wetu unatofautisha. Tafsiri hizo tatu hazizuiani. Ya kwanza pekee ndiyo inayopokea uingiliaji wa moja kwa moja (§5.1), huku zile nyingine mbili zikiegemea kwenye ushahidi wa ufuatiliaji.

## 5.1 Uondoaji vipengele

Dhana ya kujaza pungufu inashikilia kwamba uchujaji mkali wa ukaguzi huondoa tegemeo ambalo kiainishi kinakihitaji. CoSDA-V2 yenyewe kamwe haikatai kabisa (§2), kwa hivyo hatuwezi kujaribu hili kwa kuondoa hatua kutoka V2. Tunajaribu lango moja kwa moja badala yake. AlpaGasus+HR hutumia lango kali la ukaguzi na kupanga waliosalia kwa alama ya ubora iliyohukumiwa na AlpaGasus, huku ikishikilia kanuni ya upangaji kuwa ile ya kiongozi wa kazi ya mwisho. Inapima gharama anazopata kichaguzi imara kutokana na uchujaji mkali, jambo ambalo ndilo chaguo hasa ambalo CoSDA-V2 inakataa kulifanya.

Jedwali la 6 na Kielelezo cha 3 vinabainisha gharama hiyo. Kuongeza lango kunagharimu wastani wa Macro-F1 wa 0.029 juu ya mbegu tatu, na seli moja inatawala wastani huo: katika habari za Kiamhariki lango linakubali tu wagombea 31 kati ya 64 ambao bajeti inahitaji, na Macro-F1 inashuka kwa 0.252. Kiamhariki pia kina kiwango cha chini kabisa cha kufaulu cha C<sub>i</sub> kati ya lugha zetu nne, 33.4% dhidi ya 52.9% hadi 58.9% kwingineko, hivyo lango linapunguza kundi lake kwa nguvu zaidi katika seli ambapo hasara inaonekana. Upungufu mdogo wa watahiniwa hauzalishi tena hali hiyo, kwani habari za Kihausa zinahifadhi 50 kati ya 64 na bado zinapata 0.026.

p08-01.png

Jedwali la 6: Kutumia lango kali la ukaguzi kwenye mpangilio wa AlpaGasus, kwa wastani juu ya mbegu 13/21/42. Kundi la HR linahesabu wagombea wanaonusurika lango dhidi ya bajeti ya 64. Wastani unatawaliwa na news/amh.

p08-02.png

Kielelezo cha 3: Athari ya kuongeza lango kali la ukaguzi kwa AlpaGasus, dhidi ya idadi ya wagombea wanaonusurika. Hasara ya wastani inatawaliwa na seli moja ambapo kundi lililonusurika linashuka chini sana ya bajeti ya mifano 64.

Uondoaji vipengele wetu unaunga mkono hitimisho moja finyu: katika urudiaji huu gharama iliyopimwa inajikita katika seli moja yenye upungufu mkubwa wa kujaza. Katika seli sita zenye wagombea wa kutosha walionusurika athari yake ya wastani ni −0.001, ikiwa na athari za kiwango cha seli kati ya −0.067 na +0.066 ambazo zinafutana badala ya kutoweka, na sent./swa, ambayo kundi lake linaingiliana na la AlpaGasus kwa 63/64, halisogei katika mbegu yoyote. Kwa sababu ulinganisho unaongeza lango huku ukishikilia mpangilio ukiwa umesimamishwa, sio ushahidi kwamba njia pinzani na za mkato zinapanga wagombea vibaya. Hatuwezi kujua kama hasara ya habari za Kiamhara inatokana na idadi iliyopunguzwa ya watahiniwa au kutokana na muundo wa kundi lililosalia, kwa kuwa vyote viwili hubadilika pamoja, na kidhibiti cha AlpaGasus chenye idadi sawa kingevitenganisha.

## 5.2 Uchunguzi wa kesi ngazi ya seli

Seli zetu nane zinajipanga kwa njia tatu (Jedwali la Kiambatisho 11). Mbili ni chanya, habari za Kiswahili na hisia za Kihausa, ambapo kiwango cha mabaki cha V2 ni cha chini kwa 0.16 na 0.00. Tatu ni hasi, na hasara kubwa zaidi inabeba kiwango kikubwa zaidi cha mabaki kwa 0.609, ingawa uhusiano si wa kimfululizo, kwa kuwa habari za Kihausa ni hasara ndogo zaidi na inabeba kiwango cha pili kwa ukubwa kwa 0.406. Tatu zinakaribia kuharibika. Mpangilio huu unalingana na uhusiano kati ya hatari ya mabaki na hasara ya kazi ya mwisho, lakini seli nane haziutatui, hivyo tunautumia kuhamasisha muundo wa kigezo badala ya kuelezea tofauti hizo. Tathmini za baadaye zinapaswa kubadilisha kiwango cha kufaulu kwa watahiniwa, usawa wa lebo, na ugumu wa kazi ya msingi kwa kujitegemea, ili mkazo wa ukaguzi uweze kutenganishwa na ugumu wa mwanafunzi.

## 5.3 Athari kwa tathmini ya kiteuzi

Tunapata athari tatu za kivitendo kutoka kwa uchezaji wetu wa marudio. Kwanza, tunapendekeza kuripoti vipimo vya ukaguzi na vya kazi inayofuata kwenye seti zilezile zilizohifadhiwa, kwa sababu mipangilio yao inaweza kutofautiana hata wakati uzalishaji unashikiliwa bila kubadilika. Pili, tunachukulia usahihi wa lebo uliohukumiwa kama sifa ya tabia ya uchunguzi ya mwamuzi mmoja badala ya kama kibadala cha kazi inayofuata, kwa kuwa Spearman wetu wa kiwango cha kiteuzi ni ρ=0.10 hapa na hubadilika kutoka −0.29 hadi +0.46 kati ya mbegu (§4.4). Tatu, tunapendekeza kufanya ukataji mgumu uzingatie bajeti, kwa kuwa §5.1 inagundua gharama ya lango imejikita pale ambapo wagombea wachache sana wanaokoka.

Wakati ambapo bado tungependelea CoSDA-V2. CoSDA-V2 bado inaweza kupendelewa wakati njia zake ni malengo yenyewe, kama vile uvujaji uliohifadhiwa wa L=0.003 dhidi ya 0.006 ya AlpaGasus, alama ya chini kabisa ya njia ya mkato iliyohifadhiwa ikiwa H=0.057, au usahihi pekee wa lebo ulio juu ya 0.90. Hizi zinaelezea mkusanyiko unaorudishwa, na V2 inatumia adhabu za viwango badala ya vikwazo vikali, hivyo bado inaweza kuhifadhi mkiukaji. Vibadala vyetu viwili vinatofautiana katika utoaji alama na matibabu ya lango, EQ ikiorodhesha kwa S<sub>i</sub> yenye kipaumbele cha lango na kujaza nyuma na V2 kwa S<sup>V2</sup><sub>i</sub> bila lango, lakini zinafikia uanuwai sawa na kukaa ndani ya kutokuwa na uhakika wa bootstrap wa kila mmoja, hivyo hakuna tofauti inayozitenganisha katika kazi inayofuata kwa kiwango hiki.

## 6 Kazi Zinazohusiana

Usimamizi na uteuzi wa data sintetiki. Mbinu za uteuzi wa data sintetiki hufanya kazi kwenye mkusanyiko unaozalishwa na usimamizi unaotokana na modeli (Wang et al., 2023; Honovich et al., 2023; Wang et al., 2022; Mishra et al., 2022; Bach et al., 2022; Longpre et al., 2023; Taori et al., 2023; Xu et al., 2024), zikiwemo vibadala vya lugha nyingi (Üstün et al., 2024; Aryabumi et al., 2024). Tunaziweka katika vikundi kulingana na mahali zinapopata manufaa. Mbinu za utoaji alama kwa wagombea huchukulia ubora, utata, au uanuwai kama sifa zinazohamishika kati ya wanafunzi: AlpaGasus hupanga kwa ubora wa ChatGPT (Chen et al., 2024), DEITA huongeza utata na uanuwai (Liu et al., 2024), QuRating hujifunza modeli ya ubora (Wettig et al., 2024), na kazi husika huchunguza utoaji alama unaojiongoza na seti ndogo zilizoratibiwa (Li et al., 2024; Cao et al., 2024; Zhou et al., 2023). Mbinu zinazozingatia uthibitishaji badala yake hufafanua manufaa kuhusiana na modeli lengwa, kama LESS inavyofanya kwa kuchagua kwa ushawishi wa uthibitishaji (Xia et al., 2024). Jaribio letu la kurudia kwa mkusanyiko uliolingana hupima kama mitazamo hii miwili inaleta mpangilio sawa chini ya bajeti isiyobadilika.

Waamuzi wa LLM kama ushahidi wa uteuzi. Waamuzi hupanuka kwa gharama nafuu katika vikundi vya watahiniwa, lakini uaminifu wao wa lugha nyingi hutofautiana kulingana na modeli, lugha, na kigezo (Tan et al., 2024; Fu and Liu, 2025). Usahihi wa juu wa lebo unamaanisha kuwa mwamuzi anaweza kuoanisha mtahiniwa na lebo yake iliyokusudiwa, si kwamba kiainishaji kidogo kitajifunza mpaka bora kutoka kwake. Tofauti hiyo inadhihirika zaidi wakati kundi lililohifadhiwa lina mifano 64, kwa hivyo tunachukulia alama za mwamuzi kama njia za ukaguzi badala ya ushahidi wa manufaa ya mafunzo.

Kutolingana kwa manufaa dhidi ya ubora. Tafiti za mienendo ya mafunzo na upogoaji zinaonyesha kuwa thamani ya mfano inategemea mwanafunzi na mfumo wa data (Swayamdipta et al., 2020; Sorscher et al., 2022), ndiyo maana mbinu zilizo hapo juu zinaongeza vigezo au kuweka masharti kwa modeli lengwa. Badala yake tunapima kutolingana moja kwa moja katika kiwango cha kiteuzi, tukilinganisha mpangilio wa viwango vya ukaguzi na vya kazi inayofuata kwenye vikundi vilivyohifadhiwa vinavyofanana.

Uchunguzi unaozingatia data na ukaguzi wa kinyume na ukweli. Tunarekebisha familia tatu za uchunguzi unaozingatia data kwa uteuzi badala ya mafunzo. Katografia, kusahau, uteuzi wa wakala, na upogoaji hubainisha pointi za mafunzo zenye manufaa au zenye madhara (Swayamdipta et al., 2020; Toneva et al., 2019; Coleman et al., 2020; Paul et al., 2021; Mindermann et al., 2022; Sorscher et al., 2022), majaribio ya kinyume cha ukweli huuliza kama mifano huitikia mabadiliko yanayohusiana na kazi badala ya vizalia (Kaushik et al., 2020; Gardner et al., 2020; Ribeiro et al., 2020; Wu et al., 2021), na kazi kuhusu njia za mkato na ukumbukaji inaeleza kwa nini mifano fasaha bado inaweza kuwa hatari (Gururangan et al., 2018; Poliak et al., 2018; McCoy et al., 2019; Geirhos et al., 2020; Jia and Liang, 2017; Dodge et al., 2021; Carlini et al., 2021; Lee et al., 2022; Kandpal et al., 2022; Maini et al., 2024). Tunazitumia kwa kila kundi lililohifadhiwa kabla ya kuuliza kama ishara hizo zinatabiri Macro-F1.

Vigezo vya lugha nyingi vyenye rasilimali chache. Uchezaji wetu wa marudio unatumia MasakhaNEWS na AfriSenti (Adelani et al., 2023; Muhammad et al., 2023), ambazo lugha zake nne zimeandikwa kwa hati mbili, Ge'ez na Kilatini, ingawa hatukadirii athari ya hati. AfroXLMR (Alabi et al., 2022) hutoa uti wa mgongo wa ndani ya kikoa kwa ukaguzi wetu wa unyeti wa mwanafunzi katika §4.4.

## 7 Hitimisho

Tulijaribu kama ubora uliotathminiwa unatabiri manufaa ya kazi inayofuata wakati viteuzi vinahifadhi idadi sawa ya mifano. Katika uchezaji wetu wa marudio uliodhibitiwa, haikufanya hivyo kwa kutegemewa. CoSDA-V2 iliongoza kwa vipimo kadhaa vya ukaguzi, huku AlpaGasus ikipata Macro-F1 ya juu zaidi kwa uti wa mgongo mkuu na ufunzaji upya wa mbegu tatu. Mipangilio pia ilitofautiana kati ya mbegu, miundo msingi, na waamuzi. Alama za ukaguzi kwa hiyo zinaweza kuelezea kundi lililohifadhiwa, lakini haziwezi kuchukua nafasi ya tathmini ya kazi inayofuata katika mazingira haya.

Jaribio la mkazo la lango pia lilifichua hatari ya uchujaji mkali kupita kiasi. Kuongeza lango kali kwenye mpangilio usiobadilika kulipunguza wastani wa Macro-F1 kwa 0.029; karibu hasara hii yote ilitoka kwenye seli moja ambapo ni wagombea 31 tu kati ya 64 walioombwa walionusurika. Kwa sababu lango lilibadilisha muundo wa kundi na ukubwa wa seti ya mafunzo, matokeo haya yanaunga mkono uchujaji unaozingatia bajeti badala ya kuhusisha njia yoyote moja ya ukaguzi.

Kwa hiyo tunapendekeza kuripoti alama za ukaguzi na utendaji wa kazi inayofuata kwa seti zilezile zilizohifadhiwa. Tunatoa rekodi za kila mgombea, mabwawa yaliyohifadhiwa, na hati ili ulinganisho huu uweze kurudiwa na jenereta, kazi, na bajeti nyingine.

## Shukrani

Tunatambua Chuo Kikuu cha Teknolojia cha Ho Chi Minh City (HCMUT), VNU-HCM kwa kuunga mkono utafiti huu.

## Mapungufu

Upeo. Ushahidi wetu ni uchunguzi kifani unaodhibitiwa badala ya matokeo ya jumla. Inashughulikia seli nane za kazi-lugha katika Kiamhara, Kihausa, Kiswahili, na Kiyoruba, kazi mbili za uainishaji, jenereta moja, mwamuzi mmoja mkuu, na misingi miwili. Swali tunalolichunguza si mahususi kwa lugha za Afrika zenye rasilimali chache, lakini ushahidi wetu ni mahususi, na tunafasiri kila matokeo ndani ya upeo huo.

Idadi ya seli na nguvu ya kitakwimu. Uchezaji wetu upya unashughulikia seli 8 za kazi-lugha. Tunakokotoa Spearman wa kiwango cha kiteuzi juu ya viteuzi 5 katika uchezaji upya mkuu na 7 katika upanuzi, na §4.4 inaonyesha kwamba takwimu hiyo si thabiti kati ya mbegu, ikianzia −0.29 hadi +0.46. Ndiyo maana tunairipoti kwa njia ya kimaelezo pamoja na mpangilio wa nafasi na badala yake tunaegemeza hoja yetu kwenye Spearman wa ndani ya seli. Vipindi vyetu vya bootstrap kwenye V2-minus-naive na AlpaGasus-minus-naive vyote viwili vina sufuri, kwa hiyo hatudai kwamba kiteuzi chochote kinashinda naive katika kazi ya mwisho. Macro-F1 Kamili ni ya chini kote na seli tatu zinakaribia kuharibika. Ugeuzi huo unasalia tunapoacha hizo, ingawa uwiano wa mpangilio wa LC-hadi-F1 unaongezeka pia hapo (§4.3), hivyo kizuizi hicho kinaathiri pande zote mbili. Kwa hivyo, kila tofauti ya viteuzi tunayoripoti ni ndogo kwa maana kamili, na tunazisoma kama ushahidi wa mpangilio badala ya ukubwa wa athari.

Mbegu na mifumo ya utekelezaji. Uchezaji wetu mkuu upya ni ufuatiliaji wa mbegu moja usio nasibu, na ushahidi wa mbegu nyingi unatokana na kufunza upya mabwawa yaleyale yaliyohifadhiwa kwenye mbegu tatu kwenye vifaa tofauti. Macro-F1 kwa kila kiteuzi kwa hiyo inasonga hadi 0.048 dhidi ya Jedwali 1, inayotosha kupanga upya viteuzi kwenye mbegu iliyoshirikiwa, ndiyo maana tunaripoti mifumo miwili ya utekelezaji kando badala ya kuiunganisha. Mbegu tatu hufunga tofauti za mbegu kwa ulegevu badala ya kwa usahihi. Kila uchezaji upya usio nasibu katika maboresho 7×8 pamoja na ukaguzi wa mwamuzi unagharimu takriban wiki moja ya GPU kwa kila mbegu, na gharama hiyo ndiyo inayoweka kikomo idadi yetu ya mbegu.

Upeo wa kazi. Tunashughulikia kazi mbili za uainishaji. Uwekaji lebo wa mfuatano, utambuzi wa dhamira na ujazaji wa nafasi, na ufupisho kila moja huhitaji kithibitishaji chake cha kinyume cha ukweli (§2), na tulichagua kutenga mazingira ya uainishaji kabla ya kupanua familia ya kithibitishaji. Hatutoi dai lolote kuhusu mazingira ya rasilimali nyingi au ya uzalishaji.

Utegemezi wa uti wa mgongo. Pengo hilo linategemea uti wa mgongo. Kwa msingi wa XLM-RoBERTa kiteuzi bora zaidi cha ukaguzi ni kibaya zaidi katika kazi inayofuata, huku kwa msingi wa AfroXLMR Spearman wa ndani ya seli akipanda hadi +0.21 na CoSDA-V2 ikarejea katika nafasi ya pili (§4.4). Tulijaribu miundo msingi miwili, na mbegu moja tu kwenye ya pili, kwa hiyo hatujui kama upatanishi upya unaendelea na visimbaji imara zaidi. Ulinganisho wetu wa misingi miwili unapendekeza dhana kwamba tofauti ya ukaguzi-manufaa huongezeka pale ambapo mwanafunzi anayefuata ni dhaifu katika lugha lengwa. Kuijaribu kunahitaji miundo msingi na mbegu zaidi.

Utegemezi wa jenereta. Wagombea wetu wote wanatoka kwa Qwen2.5-14B-Instruct chini ya usanidi mmoja wa sampuli ya kiini. Tofauti na muundo msingi na mwamuzi, hatukubadilisha jenereta, kwa hiyo matokeo yetu yanahusiana nayo pekee. Jenereta yenye nguvu zaidi au iliyorekebishwa kwa njia tofauti ingebadilisha muundo wa dimbwi ambalo kila kiteuzi hulisoma.

Utegemezi wa mwamuzi. Usahihi wa lebo ulioamuliwa na ubora unatoka kwa mwamuzi mmoja wa lugha nyingi aliyepewa maelekezo kwa Kiingereza pamoja na maelezo ya kazi katika lugha husika. Waamuzi wetu wawili wa ziada (§4.4) wanaonyesha kwamba utenganisho mkubwa unashikilia chini ya mwamuzi wa familia moja lakini si chini ya mwamuzi mdogo zaidi, na mpangilio wa kina wa LC hauna uthabiti kote, kwa hivyo thamani mahususi za LC, na utambulisho wa kiongozi wa LC, zinapaswa kusomwa kama sifa za mwamuzi huyo na ingizo. Ugunduzi wa pengo hautegemei njia hii pekee, kwa sababu njia ambazo hazitumii uga wa mwamuzi (D, L, H) pia hutoa nafasi zinazotofautiana na Macro-F1, na Spearman wa ndani ya seli hukokotolewa ndani ya kila seli kwenye kundi la pamoja. Uthabiti wa kinyume na ukweli unasaidiwa na mwamuzi, kwa kuwa C<sub>i</sub> huzidisha ukadiriaji wa uhalali wa mwamuzi. Hatukufanya uchunguzi wa viingizo vingi.

Hakuna uthibitishaji wa kibinadamu wa maandishi sintetiki. Hiki ndicho kikwazo chenye matokeo makubwa zaidi kwa utafiti wa lugha za Kiafrika. Tulithibitisha mwamuzi dhidi ya lebo za kigezo zilizoandikwa na binadamu (§4.4), ambapo hutenganisha lebo sahihi kutoka kwa zilizopinduliwa kwa pointi 36.25 lakini hukubaliana na lebo za binadamu kwa asilimia 68.1 tu ya wakati na ni dhaifu zaidi kwenye hisia. Hatukufanya mapitio ya mzungumzaji asilia wa maandishi yaliyozalishwa yenyewe, kwa hivyo hakuna chochote katika makala hii ambacho ni ushahidi kuhusu utoshelevu wa kitamaduni, wa lahaja, au wa tahajia wa mifano yetu sintetiki. Njia za kiotomatiki zinaweza kukosa hasa kasoro hizo, na kiteuzi kinachoonekana safi kwenye njia zetu bado kinaweza kuhifadhi maandishi ambayo mzungumzaji angeyakataa.

Vigunduzi vya uvujaji na njia za mkato. Ukaguzi wetu kamili wa uvujaji unaotegemea n-gramu, shingle-Jaccard, na LaBSE unalenga uchafuzi unaoonekana na hauwezi kuthibitisha kutokuwepo kwa kukariri katika data za mafunzo za jenereta. Kigunduzi cha njia ya mkato kinatumia orodha thabiti ya vipengele, na hakuna mtahiniwa anayefikia τ<sub>H</sub>=0.70 (kiwango cha juu cha H ni 0.489), kwa hivyo lango la njia ya mkato halichochewi kamwe, ingawa H bado inachangia katika upangaji. Viteuzi vyote vinasoma sehemu zilezile za ukaguzi, lakini kwa sababu vinazipa uzito tofauti sehemu hizo, upangaji wao unaweza kuitikia kwa namna tofauti makosa ya kigunduzi.

Urekebishaji wa uzito wa alama. Tulichagua uzani katika S<sub>i</sub> kwenye mgawanyo wa maendeleo wa Setswana uliotengwa ili kusawazisha michango ya kila njia, na tunausambaza katika configs/default.yaml ili wengine waweze kuubadilisha bila kuzalisha upya watahiniwa. Hatukutoa mgawanyo wa urekebishaji au hati yake, kwa hivyo τ<sub>L</sub> na uzani wa α zinapaswa kusomwa kama chaguo thabiti za itifaki badala ya ukokotoaji ambao msomaji anaweza kuuzalisha. Uchunguzi wa unyeti wa ±10% kwenye τ na α ungepima ni kwa umbali gani kundi la V2 linasogea chini ya chaguo za karibu za itifaki. Hatukuuendesha.

Ufunikaji wa msingi. AlpaGasus na DEITA ni utekelezaji upya unaolingana na bajeti wa kigezo cha uteuzi cha kila mbinu badala ya uendeshaji wa misingi ya msimbo asilia, zote zikisoma rekodi ya ukaguzi iliyoshirikiwa ili ulinganisho utenge kanuni ya uteuzi. Nambari zetu kwa hivyo zinaelezea vigezo na si mifumo iliyochapishwa. Kidhibiti cha U+D hakikokotoi athari ya mwinuko na kimepewa jina kulingana na kile kinachokokotolewa. Zaidi ya hayo, tunatekeleza LESS yenyewe (§4.4), kwenye mbegu moja na kitanzi kimoja cha mafunzo ambacho si cha uchezaji upya mkuu, hivyo thamani zake kamili haziwezi kulinganishwa na Jedwali 1.

Upeo wa uondoaji vipengele. §5.1 hupima kile ambacho lango kali la ukaguzi hugharimu kichaguzi imara, kwenye seli nane kwa mbegu tatu. Sio utenganishaji safi wa kisababishi wa CoSDA-V2, ambao hautumii lango lolote, na katika seli mbili zisizojazwa kikamilifu hubadilisha ukubwa wa seti ya mafunzo pamoja na kanuni ya uteuzi, hivyo uchujaji na kiasi cha data huchanganyikana hasa pale ambapo athari ni kubwa zaidi. Haibainishi ni njia ipi ndani ya lango inayofanya upogoaji, na haijaribu urekebishaji unaozingatia bajeti unaopendekeza. Tafsiri za utofauti na utatuzi wa waamuzi zinabaki kuwa zenye msingi wa ufuatiliaji badala ya kuwa mifumo iliyoondolewa, ingawa ya pili sasa ina ukaguzi wa unyeti wa waamuzi wengi.

## Masuala ya Kimaadili

Data sintetiki kwa jamii zenye rasilimali chache inaweza kupunguza shinikizo la ufafanuzi, lakini pia inaweza kupotosha muktadha wa kitamaduni, kuhalalisha matumizi yasiyo sahihi ya lugha, au kufichua taarifa za kibinafsi kutoka kwa jenereta zilizofunzwa kwenye wavuti (Bender et al., 2021; Carlini et al., 2021). Tulibuni CoSDA ili kufichua kikundi kidogo cha hatari hizi kabla ya uteuzi, kwa kurekodi asili, kukagua uvujaji katika viwango vitatu, na kupima uthabiti wa kinyume cha ukweli kabla ya mfano kuingia kwenye dimbwi lililohifadhiwa. Njia hizi za kiotomatiki hazitathmini utoshelevu wa kitamaduni au wa lahaja, ambao bado unahitaji mapitio na wazungumzaji wa lugha lengwa.

Uchezaji wetu wa marudio unatumia MasakhaNEWS (Adelani et al., 2023) na AfriSenti (Muhammad et al., 2023), ambazo metadata zao za leseni hazilingani ndani: kadi ya MasakhaNEWS inatangaza afl-3.0 huku maandishi yake yakisema CC 4.0 Non-Commercial, na kadi ya AfriSenti inatangaza cc-by-nc-sa-2.0 huku maandishi yake yakisema CC BY 4.0. Korasi zote mbili pia hubeba maandishi ya watu wengine, maandiko ya makala ya BBC na VOA katika MasakhaNEWS na maandishi ya twiti katika AfriSenti. Kwa sababu hatukuthibitisha kuwa leseni hizi zinashughulikia usambazaji upya wa kila maandishi ya msingi, tunazuia maandishi chanzi na badala yake tunasambaza vitambulisho vya rekodi na muhtasari. Kila rekodi iliyotolewa hubeba kitambulisho chake cha seti ya data chanzi, asili yake ya mbegu, na sehemu ya jenereta, hivyo maandishi yaliyozalishwa yanatambulishwa kama yaliyozalishwa. Mtu yeyote anayegundua maudhui ambayo hakuwa amekubali kutolewa anaweza kuomba kuondolewa kupitia kifaa cha kufuatilia matatizo cha hazina ya vitu. Desturi katika eneo hili inapendekeza kuambatanisha taarifa za data na karatasi za data (Bender na Friedman, 2018; Gebru et al., 2021), ambazo tunazichukulia kama hatua inayofuata sahihi kwa toleo hili.

Tunaripoti vipimo vya ukaguzi otomatiki badala ya utafiti wa ufafanuzi wa binadamu, kwa hivyo hatudai uthibitisho wa kiwango cha kukubalika kwa utamaduni ulioidhinishwa na binadamu. Tulithibitisha mwamuzi wetu dhidi ya lebo za kigezo zilizofafanuliwa na binadamu (§4.4) na tukagundua kuwa inatenganisha lebo sahihi na zilizopinduliwa huku ikikubaliana na lebo za binadamu kwa asilimia 68.1 tu ya muda, na kwa uhakika mdogo kwenye hisia kuliko kwenye mada ya habari. Hakuna mzungumzaji asilia aliyekagua maandishi yaliyotengenezwa yenyewe. Kwa hiyo wasomaji wanapaswa kuchukulia kila nambari ya ubora wa ukaguzi hapa kama kipimo cha mashine, na yeyote anayetumia mifano iliyochaguliwa anapaswa kuongeza mapitio ya jamii na wazungumzaji wa lugha lengwa, hasa kwa habari za kisiasa na data ya hisia.

## Maelezo

* Msimbo, rekodi za ukaguzi, mabwawa yaliyohifadhiwa, na leja ya madai: https://github.com/lexuanbach/CoSDA.

† Mchango sawa.

‡ Mwandishi wa mawasiliano.

1 Kadi za seti ya data zilizotazamwa 2026-08-23: https://huggingface.co/datasets/masakhane/masakhanews na https://huggingface.co/datasets/masakhane/afrisenti.

## Marejeo

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, Alon Benhaim, Misha Bilenko, Johan Bjorck, Sébastien Bubeck, Martin Cai, Qin Cai, Vishrav Chaudhary, Dong Chen, Dongdong Chen, Weizhu Chen, Yen-Chun Chen, Yi-Ling Chen, Hao Cheng, Parul Chopra, Xiyang Dai, Matthew Dixon, Ronen Eldan, Victor Fragoso, Jianfeng Gao, Mei Gao, Min Gao, Amit Garg, Allie Del Giorno, Abhishek Goswami, Suriya Gunasekar, Emman Haider, Junheng Hao, Russell J. Hewett, Wenxiang Hu, Jamie Huynh, Dan Iter, Sam Ade Jacobs, Mojan Javaheripi, Xin Jin, Nikos Karampatziakis, Piero Kauffmann, Mahoud Khademi, Dongwoo Kim, Young Jin Kim, Lev Kurilenko, James R. Lee, Yin Tat Lee, Yuanzhi Li, Yunsheng Li, Chen Liang, Lars Liden, Xihui Lin, Zeqi Lin, Ce Liu, Liyuan Liu, Mengchen Liu, Weishung Liu, Xiaodong Liu, Chong Luo, Piyush Madan, Ali Mahmoudzadeh, David Majercak, Matt Mazzola, Caio César Teodoro Mendes, Arindam Mitra, Hardik Modi, Anh Nguyen, Brandon Norick, Barun Patra, Daniel Perez-Becker, Thomas Portet, Reid Pryzant, Heyang Qin, Marko Radmilac, Liliang Ren, Gustavo de Rosa, Corby Rosset, Sambudha Roy, Olatunji Ruwase, Olli Saarikivi, Amin Saied, Adil Salim, Michael Santacroce, Shital Shah, Ning Shang, Hiteshi Sharma, Yelong Shen, Swadheen Shukla, Xia Song, Masahiro Tanaka, Andrea Tupini, Praneetha Vaddamanu, Chunyu Wang, Guanhua Wang, Lijuan Wang, Shuohang Wang, Xin Wang, Yu Wang, Rachel Ward, Wen Wen, Philipp Witte, Haiping Wu, Xiaoxia Wu, Michael Wyatt, Bin Xiao, Can Xu, Jiahang Xu, Weijian Xu, Jilong Xue, Sonali Yadav, Fan Yang, Jianwei Yang, Yifan Yang, Ziyi Yang, Donghan Yu, Lu Yuan, Chenruidong Zhang, Cyril Zhang, Jianwen Zhang, Li Lyna Zhang, Yi Zhang, Yue Zhang, Yunan Zhang, and Xiren Zhou. 2024. Phi-3 technical report: A highly capable language model locally on your phone. Preprint, arXiv:2404.14219.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Viraat Aryabumi, John Dang, Dwarak Talupuru, Saurabh Dash, David Cairuz, Hangyu Lin, Bharat Venkitesh, Madeline Smith, Jon Ander Campos, Yi Chern Tan, Kelly Marchisio, Max Bartolo, Sebastian Ruder, Acyr Locatelli, Julia Kreutzer, Nick Frosst, Aidan Gomez, Phil Blunsom, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2024. Aya 23: Open weight releases to further multilingual progress. Preprint, arXiv:2405.15032.

Stephen H. Bach, Victor Sanh, Zheng-Xin Yong, Albert Webson, Colin Raffel, Nihal V. Nayak, Abheesht Sharma, Taewoon Kim, M Saiful Bari, Thibault Fevry, Zaid Alyafeai, Manan Dey, Andrea Santilli, Zhiqing Sun, Srulik Ben-David, Canwen Xu, Gunjan Chhablani, Han Wang, Jason Alan Fries, Maged S. Al-shaibani, Shanya Sharma, Urmish Thakker, Khalid Almubarak, Xiangru Tang, Dragomir Radev, Mike Tian-Jian Jiang, and Alexander M. Rush. 2022. PromptSource: An integrated development environment and repository for natural language prompts. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 93–104, Dublin, Ireland. Association for Computational Linguistics.

Emily M. Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. Transactions of the Association for Computational Linguistics, 6:587–604.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623. Association for Computing Machinery.

Andrei Z. Broder. 1997. On the resemblance and containment of documents. In Proceedings. Compression and Complexity of Sequences 1997, pages 21–29. IEEE Computer Society.

Yihan Cao, Yanbin Kang, Chi Wang, and Lichao Sun. 2024. Instruction mining: Instruction data selection for tuning large language models. In Proceedings of the First Conference on Language Modeling.

Nicholas Carlini, Florian Tramer, Eric Wallace, Matthew Jagielski, Ariel Herbert-Voss, Katherine Lee, Adam Roberts, Tom Brown, Dawn Song, Ulfar Erlingsson, Alina Oprea, and Colin Raffel. 2021. Extracting training data from large language models. In 30th USENIX Security Symposium (USENIX Security 21), pages 2633–2650. USENIX Association.

Lichang Chen, Shiyang Li, Jun Yan, Hai Wang, Kalpa Gunaratna, Vikas Yadav, Zheng Tang, Vijay Srinivasan, Tianyi Zhou, Heng Huang, and Hongxia Jin. 2024. AlpaGasus: Training a better Alpaca with fewer data. In Proceedings of the 12th International Conference on Learning Representations.

Cody Coleman, Christopher Yeh, Stephen Mussmann, Baharan Mirzasoleiman, Peter Bailis, Percy Liang, Jure Leskovec, and Matei Zaharia. 2020. Selection via proxy: Efficient data selection for deep learning. In Proceedings of the 8th International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jesse Dodge, Maarten Sap, Ana Marasović, William Agnew, Gabriel Ilharco, Dirk Groeneveld, Margaret Mitchell, and Matt Gardner. 2021. Documenting large webtext corpora: A case study on the colossal clean crawled corpus. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1286–1305, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Languageagnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Xiyan Fu and Wei Liu. 2025. How reliable is multilingual LLM-as-a-judge? In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 11040–11053, Suzhou, China. Association for Computational Linguistics.

Matt Gardner, Yoav Artzi, Victoria Basmov, Jonathan Berant, Ben Bogin, Sihao Chen, Pradeep Dasigi, Dheeru Dua, Yanai Elazar, Ananth Gottumukkala, Nitish Gupta, Hannaneh Hajishirzi, Gabriel Ilharco, Daniel Khashabi, Kevin Lin, Jiangming Liu, Nelson F. Liu, Phoebe Mulcaire, Qiang Ning, Sameer Singh, Noah A. Smith, Sanjay Subramanian, Reut Tsarfaty, Eric Wallace, Ally Zhang, and Ben Zhou. 2020. Evaluating models' local decision boundaries via contrast sets. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1307–1323, Online. Association for Computational Linguistics.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2021. Datasheets for datasets. Communications of the ACM, 64(12):86–92.

Robert Geirhos, Jørn-Henrik Jacobsen, Claudio Michaelis, Richard Zemel, Wieland Brendel, Matthias Bethge, and Felix A. Wichmann. 2020. Shortcut learning in deep neural networks. Nature Machine Intelligence, 2(11):665–673.

Suchin Gururangan, Swabha Swayamdipta, Omer Levy, Roy Schwartz, Samuel R. Bowman, and Noah A. Smith. 2018. Annotation artifacts in natural language inference data. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 107–112, New Orleans, Louisiana. Association for Computational Linguistics.

Or Honovich, Thomas Scialom, Omer Levy, and Timo Schick. 2023. Unnatural instructions: Tuning language models with (almost) no human labor. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14409–14428, Toronto, Canada. Association for Computational Linguistics.

Robin Jia and Percy Liang. 2017. Adversarial examples for evaluating reading comprehension systems. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2021–2031, Copenhagen, Denmark. Association for Computational Linguistics.

Nikhil Kandpal, Eric Wallace, and Colin Raffel. 2022. Deduplicating training data mitigates privacy risks in language models. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 10697–10707. PMLR.

Divyansh Kaushik, Eduard Hovy, and Zachary C. Lipton. 2020. Learning the difference that makes a difference with counterfactually-augmented data. In Proceedings of the 8th International Conference on Learning Representations.

Katherine Lee, Daphne Ippolito, Andrew Nystrom, Chiyuan Zhang, Douglas Eck, Chris Callison-Burch, and Nicholas Carlini. 2022. Deduplicating training data makes language models better. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8424–8445, Dublin, Ireland. Association for Computational Linguistics.

Ming Li, Yong Zhang, Zhitao Li, Jiuhai Chen, Lichang Chen, Ning Cheng, Jianzong Wang, Tianyi Zhou, and Jing Xiao. 2024. From quantity to quality: Boosting LLM performance with self-guided data selection for instruction tuning. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 7602–7635, Mexico City, Mexico. Association for Computational Linguistics.

Wei Liu, Weihao Zeng, Keqing He, Yong Jiang, and Junxian He. 2024. What makes good data for alignment? a comprehensive study of automatic data selection in instruction tuning. In Proceedings of the 12th International Conference on Learning Representations.

Shayne Longpre, Le Hou, Tu Vu, Albert Webson, Hyung Won Chung, Yi Tay, Denny Zhou, Quoc V. Le, Barret Zoph, Jason Wei, and Adam Roberts. 2023. The Flan collection: Designing data and methods for effective instruction tuning. In Proceedings of the 40th International Conference on Machine Learning, volume 202 of Proceedings of Machine Learning Research, pages 22631–22648. PMLR.

Pratyush Maini, Skyler Seto, Richard Bai, David Grangier, Yizhe Zhang, and Navdeep Jaitly. 2024. Rephrasing the web: A recipe for compute and dataefficient language modeling. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14044–14072, Bangkok, Thailand. Association for Computational Linguistics.

R. Thomas McCoy, Ellie Pavlick, and Tal Linzen. 2019. Right for the wrong reasons: Diagnosing syntactic heuristics in natural language inference. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3428–3448, Florence, Italy. Association for Computational Linguistics.

Sören Mindermann, Jan M. Brauner, Muhammed T. Razzak, Mrinank Sharma, Andreas Kirsch, Winnie Xu, Benedikt Höltgen, Aidan N. Gomez, Adrien Morisot, Sebastian Farquhar, and Yarin Gal. 2022. Prioritized training on points that are learnable, worth learning, and not yet learnt. In Proceedings of the 39th International Conference on Machine Learning, volume 162 of Proceedings of Machine Learning Research, pages 15630–15649. PMLR.

Swaroop Mishra, Daniel Khashabi, Chitta Baral, and Hannaneh Hajishirzi. 2022. Cross-task generalization via natural language crowdsourcing instructions. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3470–3487, Dublin, Ireland. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

Mansheej Paul, Surya Ganguli, and Gintare Karolina Dziugaite. 2021. Deep learning on a data diet: Finding important examples early in training. In Advances in Neural Information Processing Systems, volume 34, pages 20596–20607.

Adam Poliak, Jason Naradowsky, Aparajita Haldar, Rachel Rudinger, and Benjamin Van Durme. 2018. Hypothesis only baselines in natural language inference. In Proceedings of the Seventh Joint Conference on Lexical and Computational Semantics, pages 180–191, New Orleans, Louisiana. Association for Computational Linguistics.

Qwen Team. 2024. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Marco Tulio Ribeiro, Tongshuang Wu, Carlos Guestrin, and Sameer Singh. 2020. Beyond accuracy: Behavioral testing of NLP models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4902–4912, Online. Association for Computational Linguistics.

Ben Sorscher, Robert Geirhos, Shashank Shekhar, Surya Ganguli, and Ari Morcos. 2022. Beyond neural scaling laws: Beating power law scaling via data pruning. In Advances in Neural Information Processing Systems, volume 35, pages 19523–19536.

Swabha Swayamdipta, Roy Schwartz, Nicholas Lourie, Yizhong Wang, Hannaneh Hajishirzi, Noah A. Smith, and Yejin Choi. 2020. Dataset cartography: Mapping and diagnosing datasets with training dynamics. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 9275–9293, Online. Association for Computational Linguistics.

Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930–957, Miami, Florida, USA. Association for Computational Linguistics.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford Alpaca: An instruction-following LLaMA model. GitHub repository.

Mariya Toneva, Alessandro Sordoni, Rémi Tachet des Combes, Adam Trischler, Yoshua Bengio, and Geoffrey J. Gordon. 2019. An empirical study of example forgetting during deep neural network learning. In Proceedings of the 7th International Conference on Learning Representations.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484–13508, Toronto, Canada. Association for Computational Linguistics.

Yizhong Wang, Swaroop Mishra, Pegah Alipoormolabashi, Yeganeh Kordi, Amirreza Mirzaei, Atharva Naik, Arjun Ashok, Arut Selvan Dhanasekaran, Anjana Arunkumar, David Stap, Eshaan Pathak, Giannis Karamanolakis, Haizhi Lai, Ishan Purohit, Ishani Mondal, Jacob Anderson, Kirby Kuznia, Krima Doshi, Kuntal Kumar Pal, Maitreya Patel, Mehrad Moradshahi, Mihir Parmar, Mirali Purohit, Neeraj Varshney, Phani Rohitha Kaza, Pulkit Verma, Ravsehaj Singh Puri, Rushang Karia, Savan Doshi, Shailaja Keyur Sampat, Siddhartha Mishra, Sujan Reddy A, Sumanta Patro, Tanay Dixit, and Xudong Shen. 2022. Super-NaturalInstructions: Generalization via declarative instructions on 1600+ NLP tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 5085–5109, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alexander Wettig, Aatmik Gupta, Saumya Malik, and Danqi Chen. 2024. QuRating: Selecting high-quality data for training language models. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 52915–52971. PMLR.

Tongshuang Wu, Marco Tulio Ribeiro, Jeffrey Heer, and Daniel Weld. 2021. Polyjuice: Generating counterfactuals for explaining, evaluating, and improving models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6707–6723, Online. Association for Computational Linguistics.

Mengzhou Xia, Sadhika Malladi, Suchin Gururangan, Sanjeev Arora, and Danqi Chen. 2024. LESS: Selecting influential data for targeted instruction tuning. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 54104–54132. PMLR.

Can Xu, Qingfeng Sun, Kai Zheng, Xiubo Geng, Pu Zhao, Jiazhan Feng, Chongyang Tao, Qingwei Lin, and Daxin Jiang. 2024. WizardLM: Empowering large pre-trained language models to follow complex instructions. In Proceedings of the 12th International Conference on Learning Representations.

Chunting Zhou, Pengfei Liu, Puxin Xu, Srini Iyer, Jiao Sun, Yuning Mao, Xuezhe Ma, Avia Efrat, Ping Yu, Lili Yu, Susan Zhang, Gargi Ghosh, Mike Lewis, Luke Zettlemoyer, and Omer Levy. 2023. LIMA: Less is more for alignment. In Advances in Neural Information Processing Systems, volume 36, pages 55006–55021.

## Orodha ya Kikaguzi ya Uwezekano wa Kurudia

Jinsi ya kusoma kiambatisho. Tunapanga kiambatisho kama ufuatiliaji kutoka ushahidi hadi dai. Sehemu hii inataja vizalia vya chanzo na mkataba wa kurudia. Kiambatisho B kinaelezea maingizo na nyuga za ukaguzi zinazounda rekodi za kwa kila mgombea. Kiambatisho C kinatoa jedwali kamili la maelezo na mchoro wa kiambatisho. Makala kuu inaripoti muhtasari wenye kubeba madai, na kiambatisho kinafichua safu na vizalia vilivyo nyuma yake.

Matokeo ya urudiaji rasmi. Urudiaji mkuu ni jedwali moja kwa kila seli lililoorodheshwa kwa kazi, lugha, na kiteuzi. Kila safu inarekodi ukubwa wa seti iliyohifadhiwa, usahihi wa lebo uliohukumiwa, ubora uliohukumiwa, uthabiti wa kinyume na ukweli C, alama ya uvujaji L, alama ya njia ya mkato H, kiwango cha kukataliwa kabisa, na Macro-F1 ya kazi inayofuata kutoka kwa njia ya uainishaji ya Hugging Face isiyo nasibu. Jedwali hilo linajaza majedwali na vielelezo vya urudiaji mkuu. Uchezaji upya uliopanuliwa wa §4.4 unaongeza faili tofauti za matokeo zilizoorodheshwa katika README ya vizalia, na takwimu za kila mgombea tunazoripoti, yaani safu ya utofauti ya Jedwali 10 na viwango vya kufaulu vya C<sub>i</sub> vya §2, zinakokotolewa upya kutoka kwa rekodi za ukaguzi zilizotolewa chini ya runs/select1_seed13/. Mikusanyiko (wastani wa kiwango cha kiteuzi, uwiano wa Spearman, CI ya bootstrap, leave-one-cell-out, na takwimu za kikundi kisichoharibika) ni kazi zisizo na nasibu zinazokokotolewa kutoka faili hizi, si majaribio tofauti.

Njia za vizalia zenye mamlaka. README.md ya vizalia inaorodhesha faili zinazochukuliwa kuwa zenye mamlaka, na results/main_replay/claim_ledger.csv inaorodhesha njia za ukaguzi, wastani wa uchezaji upya uliopanuliwa, wastani wa AfroXLMR na thamani za uondoaji vipengele kwa faili yao chanzi na ukokotoaji.

Vizalia vilivyotolewa. Tunatoa vikundi vinne vya vizalia. Manifest ya seti ya data inashughulikia kitambulisho cha seti ya data, njia za mgawanyiko, ukubwa wa mgawanyiko, na hesabu za lebo kwa MasakhaNEWS na AfriSenti. Kikundi cha wagombea kinashikilia mifano iliyozalishwa na rekodi zao za ukaguzi za kila mgombea, yaani vipengele vya manufaa, vipengele vya uvujaji, vipengele vya njia za mkato, utofauti, uthabiti wa kinyume cha ukweli, usahihi wa lebo uliohukumiwa, ubora uliohukumiwa, na uamuzi wa kukataa kabisa. Kundi la uchezaji upya linashikilia jedwali la kila seli lililoelezwa hapo juu kwa viteuzi vyote pamoja na rejeleo la dhahabu pekee. Kundi la hati linapakua data, linazalisha watahiniwa, linapima vituo vya ukaguzi, linatumia kila kiteuzi, linaboresha kiainishaji cha kazi ya mwisho, na linatoa jedwali la uchezaji upya. Rekodi za ukaguzi kwa kila mtahiniwa na mabwawa saba yaliyohifadhiwa kwa kila kiteuzi kwa seli zote nane yanatolewa chini ya runs/select1_seed13/. Uchezaji upya uliopanuliwa wa §4.4 unatolewa kama kundi tofauti la matokeo lenye hati zake za uendeshaji na JSON kwa kila uendeshaji, likiwa limetengwa mbali na uchezaji upya mkuu kwa sababu liliwekwa kwenye vifaa tofauti. Toleo linatenganisha rekodi za ukaguzi za kiwango cha mtahiniwa kutoka kwa muhtasari wa seti zilizochaguliwa ili msomaji aweze kukokotoa upya kiteuzi bila kuamini majedwali ya jumla.

Daftari la madai. Leja ya madai iliyotolewa (results/main_replay/claim_ledger.csv) inaorodhesha vituo vya ukaguzi, wastani wa uchezaji upya uliopanuliwa, wastani wa AfroXLMR na thamani za uondoaji vipengele kwa faili ya matokeo na hesabu inayozalisha kila moja, na scripts/make_claim_ledger.py inaizalisha upya. Amri moja, reproduce.sh, inakokotoa upya mijumuisho ya uchezaji upya uliopanuliwa na takwimu za uchezaji upya mkuu za §4.3 kutoka kwa matokeo yaliyowekwa kwa kila uendeshaji kwa kutumia tu maktaba sanifu ya Python, na ANALYSIS_OUTPUT.txt na judge_agreement_output.txt zilizotolewa ni matokeo ya rejeleo ya kulinganisha tofauti.

Vigezo vya juu vya chaguo-msingi. Kwa njia za ukaguzi, α<sub>U</sub> =1.0, α<sub>C</sub>=0.75, α<sub>D</sub>=0.50, α<sub>L</sub>=1.0, na α<sub>H</sub>=0.75; vizingiti vya kukataa kabisa ni τ<sub>L</sub>=0.15, τ<sub>C</sub>=0.60, na τ<sub>H</sub>=0.70. Thamani hizi ziliwekwa kabla ya uchezaji upya na zilitumika tena bila kubadilishwa katika seli zote nane za kazi-lugha. Uboreshaji wa kazi inayofuata hutumia njia isiyo nasibu ya uainishaji ya Hugging Face (cosda/hf_training.py): epoka 3, ukubwa wa kundi 16, kiwango cha ujifunzaji 2×10<sup>−5</sup>, urefu wa juu 256, uwiano wa joto 0.1, ikitathmini kwenye dev kila epoka na kurejesha kituo bora cha ukaguzi cha Macro-F1 cha dev. Mbegu ya uchezaji-upya mkuu ni 13 na bajeti ya dhahabu ni b=64 ikiwa na kizidishi sintetiki m=3.

Urekebishaji wa vizingiti na uzani. Vizingiti na uzani ni chaguo za itifaki zilizowekwa kabla ya uchezaji upya (tazama mwisho wa §2): τ<sub>L</sub>=0.15 hufunga hatari ya uvujaji wa mchanganyiko L<sub>i</sub> badala ya kosine ghafi, τ<sub>H</sub>=0.70 hufunga alama ya njia ya mkato H<sub>i</sub>, τ<sub>C</sub>=0.60 hulinda C<sub>i</sub> ∈ [0, 1], na uzani wa alama (α<sub>U</sub>, α<sub>C</sub>, α<sub>D</sub>, α<sub>L</sub>, α<sub>H</sub>) husawazisha michango ya kila njia katika [0, 1] kwenye mgawanyo wa Setswana uliotengwa ambao hatuutolei. Vikundi vyote vinne vinafanana katika seli nane zilizoripotiwa na hubaki bila kubadilika katika kipindi chote cha uchezaji upya.

Itifaki ya kurudia iliyopanuliwa. Upanuzi huu hutumia tena makundi yaliyohifadhiwa ya mbegu-13 kama yalivyo, hivyo njia za ukaguzi hazibadiliki na ni kazi inayofuata pekee inayokokotolewa upya: mbegu 13/21/42 kwa XLM-RoBERTa base, na mbegu 13 kwa AfroXLMR base (Alabi et al., 2022) (Davlan/afro-xlmr-base), njia ya ufunzaji isiyo nasibu na vigezo vya juu sawa kote. Waamuzi wawili wa ziada ni Qwen2.5-14B-Instruct na Phi-3.5-mini-instruct (Abdin et al., 2024), wanaoendeshwa kwa ingizo lilelile la uamuzi kama mwamuzi mkuu.

Usaidizi wa AI. Zaidi ya modeli za lugha ambazo ni vitu vya utafiti katika makala hii (§2, §3), tulitumia wasaidizi wa AI kwa njia mbili: usaidizi wa msimbo wakati wa utekelezaji, na ung'arishaji wa lugha wakati wa utayarishaji wa muswada. Kila idadi iliyoripotiwa ilihesabiwa upya kutoka kwa faili za matokeo zilizotolewa, na waandishi wanachukua jukumu kamili kwa madai yote na tafsiri.

Majaribio yaliyoahirishwa. Mapitio ya mzungumzaji asilia wa maandishi yaliyozalishwa, ubadilishaji wa jenereta, uchunguzi wa waamuzi wa ingizo nyingi, uchunguzi wa bajeti, utenganishaji wa kila njia wa lango la kukataa kabisa, urekebishaji wa kukataa kabisa unaozingatia bajeti uliopendekezwa katika §5.1, na upanuzi wa kazi kwa NER, ujazaji wa dhamira/nafasi, na ufupisho hayadaiwi kama matokeo yaliyokamilika katika makala hii.

## B Maingizo na Itifaki ya Ukaguzi

Kusudi. Tunatumia ingizo na itifaki ya ukaguzi kufanya mifano sintetiki iweze kukaguliwa kabla ya uteuzi. Jenereta huunda mifano ya watahiniwa na mabadiliko ya kinyume cha ukweli, na rekodi ya ukaguzi kisha huhifadhi nyuga za ubora zinazowakabili waamuzi na nyuga za uchunguzi zisizo za waamuzi. Kiainishaji cha kazi ya mwisho hakioni nyuga za ukaguzi moja kwa moja. Huona tu mifano sintetiki iliyohifadhiwa iliyochaguliwa na kila kiteuzi.

Kiolezo cha ingizo la uzalishaji. Ingizo la uzalishaji huweka kazi, lugha, schema ya lebo, mifano ya mbegu, na umbizo la matokeo, na hujumuisha kifungu cha tabia iliyokatazwa. Kiolezo kama kilivyosafirishwa katika cosda/generation.py kimetolewa hapa chini. Heshi ya ingizo iliyohifadhiwa katika kila rekodi ya mgombea inatumika kwa ufuatiliaji, si kama kipengele cha uundaji modeli.

p17-01.png

Kiolezo cha uhariri wa kinyume cha ukweli. Kwa kila mgombea x<sub>i</sub>, jenereta hupokea x<sub>i</sub> na kutoa x′i kwa kubadilisha kigezo kimoja kinachohusiana na uainishaji, kama vile mada au kiashiria cha lebo ya hisia, huku ikihifadhi lugha, rejista, na maudhui mengi yasiyo ya lebo iwezekanavyo. Lebo iliyogeuzwa inayotarajiwa huhifadhiwa pamoja na jozi ya kinyume cha ukweli na hutumiwa na alama ya uthabiti wa kinyume cha ukweli. Kwa hivyo, jozi inatathminiwa kama ukaguzi wa ubora wa data: mgombea anapaswa kuwa na mtindo mzuri na kuwekewa lebo kwa usahihi, na uhariri uliopangwa unapaswa kusogeza lebo katika mwelekeo unaotarajiwa.

Sehemu za ukaguzi otomatiki. Rekodi za uchezaji upya hurekodi usahihi wa lebo uliohukumiwa, ubora uliohukumiwa, uthabiti wa kinyume cha ukweli (C), alama ya uvujaji (L), alama ya njia ya mkato (H), hali ya kukataliwa kabisa, na uanachama wa seti iliyochaguliwa kwa kila msingi wa seti iliyohifadhiwa. Sehemu hizi zinasaidia Jedwali 1 na 10. Ni ishara za ukaguzi wa kiotomatiki, si matokeo ya ufafanuzi wa binadamu.

Sehemu za uanachama wa kiteuzi Kila kiteuzi hupokea kundi lilelile la watahiniwa ndani ya seli ya kazi-lugha. Tunatoa faili moja la kundi lililohifadhiwa kwa kila kiteuzi kando ya rekodi ya ukaguzi, linaloshughulikia viteuzi vyote saba, badala ya kurekodi uanachama kama sehemu ndani ya kila mtahiniwa. Muundo huu wa kundi shirikishi ndio sababu majedwali ya kiambatisho yanaweza kulinganisha ubora wa ukaguzi na Macro-F1 ya kazi inayofuata bila kuchanganya matokeo na uendeshaji tofauti wa uzalishaji.

Tafsiri ya kukataa kabisa. Tafsiri ya safu ya kukataa kabisa, uamuzi wa ukaguzi juu ya kundi lililohifadhiwa la kila kiteuzi badala ya lebo ya ukweli halisi, inaelezwa katika §2. Matokeo ya kazi inayofuata yanatenganisha sifa hii ya kundi lililohifadhiwa kutoka kwa Macro-F1.

Mifano ya kimaelezo. Jedwali la 7 linatoa watahiniwa wanne waliotolewa kutoka rekodi za ukaguzi za kila mtahiniwa, wakionyesha mtahiniwa mmoja aliyehifadhiwa, mmoja aliyekataliwa kwa uthabiti wa kinyume cha ukweli, mmoja aliyekataliwa kwa uvujaji, na alama ya juu zaidi ya njia ya mkato katika uchezaji upya, ambayo lango halikatai. Watahiniwa wanaonyeshwa kwa maelezo mafupi ya kichochezi, si maandishi ghafi, kwa kuwa maandishi katika lugha nne za Afrika ni vigumu kusomeka ndani ya mstari. Toleo linasambaza rekodi kamili ya ukaguzi kwa kila mtahiniwa, ikijumuisha maandishi ghafi, uhariri wa kinyume cha ukweli wa jenereta, alama za kila njia, na sababu ya kukataliwa kabisa.

Uthibitishaji wa kibinadamu wa siku zijazo. Hatukufanya uthibitishaji wa wazungumzaji. Utafiti wa siku zijazo unapaswa kuwauliza wazungumzaji wa L1 au L2 wenye ujuzi kuhukumu usahihi wa lebo, ufasaha, usadikikaji wa kitamaduni, shaka la uvujaji, na uhalali wa kinyume cha ukweli.

## C Majedwali na Michoro ya Maelezo

Kiambatisho hiki kina ushahidi wa kina nyuma ya matokeo fupi ya sehemu kuu. Nambari na michoro katika sehemu hii zinatoka kwenye jedwali la uchezaji-upya kwa kila seli lililoelezwa katika Kiambatisho A, isipokuwa safu ya utofauti na matokeo ya AfroXLMR, ambayo yamekokotolewa upya kutoka kwa rekodi za ukaguzi zilizotolewa na faili za uchezaji-upya zilizopanuliwa. Tunajumuisha majedwali haya ili wasomaji waweze kufuatilia ukaguzi mkuu, matokeo ya kazi inayofuata, na matokeo ya kila seli hadi kwenye uchezaji-upya uleule wa seli 8.

## Muundo wa Vigezo

Urudiaji uliokamilika ni mwembamba kwa makusudi: seti mbili za data za uainishaji na lugha nne. Wigo huu huweka uthibitishaji wa kinyume kuwa mahususi kwa kazi na huepuka kuchanganya ushahidi wa uainishaji uliokamilika na upanuzi uliopangwa.

p18-01.png

Jedwali la 7: Wagombea wanne: waliowekwa, waliokataliwa kwa kinyume, waliokataliwa kwa uvujaji, na alama ya juu zaidi ya njia ya mkato katika uchezaji-upya. Thamani zimechukuliwa kutoka kwa rekodi za ukaguzi zilizotolewa.

p18-02.png

Jedwali la 8: Tathmini yetu iliyokamilika ya seli 8, ikiwa na Macro-F1 kama kipimo katika kila seli. Mipangilio mipana zaidi ya NER, dhamira, na ufupisho inahitaji vithibitishaji zaidi ya itifaki yetu ya uainishaji.

## Jedwali kamili la kazi inayofuata likiwa na dhahabu-pekee

Jedwali la 9 linatoa mtazamo wa kazi inayofuata uliotumika kukokotoa madai ya jumla ya Macro-F1. Safu ya Dhahabu-pekee ni kigezo cha uboreshaji wa rasilimali chache bila mifano sintetiki. Haijumuishwi katika hesabu za Spearman za ukaguzi dhidi ya kazi inayofuata kwa sababu haina bwawa la sintetiki lililohifadhiwa kwa ukaguzi.

## Jedwali kamili la ukaguzi kwa kila kiteuzi

Jedwali la 10 linatoa mtazamo kamili wa ukaguzi juu ya mifano sintetiki iliyochaguliwa. Maandishi yetu makuu yanalenga LC, Q, kukataa kabisa, C, na H kwa sababu njia hizo zinahusiana moja kwa moja na pengo kati ya ubora wa ukaguzi na manufaa, na jedwali kamili linaongeza uvujaji L, ambapo wastani wote ni mdogo lakini tofauti za kiteuzi zinaendelea kuonekana.

p18-03.png

Jedwali la 9: Uchezaji upya kamili wa seli 8 ikijumuisha kigezo cha Dhahabu Pekee, huku ushindi na ∆ zikipimwa dhidi ya naive. CoSDA-V2 inakaa karibu na naive kwenye wastani, na §4.3 inaweka tofauti hiyo ndani ya kutokuwa na uhakika wa kiwango cha seli.

p18-04.png

Jedwali 10: Ubora kamili wa mwamuzi na ukaguzi wa data teule sintetiki, ikijumuisha safu wima ya uvujaji L iliyoachwa kutoka sehemu kuu. Kila kiteuzi kinachozingatia ubora kinaboresha juu ya naive katika LC, Q, C, na kukataa kabisa.

Safu ya utofauti inahitaji maelezo. Ni wastani wa D<sub>i</sub> kwa kila mgombea katika kila dimbwi la mifano 64 lililohifadhiwa la kiteuzi, ambalo tunakokotoa kwa kuunganisha rekodi za ukaguzi kwa kila mgombea na JSONL iliyoteuliwa ya kiteuzi hicho. Safu hiyo inapinga uhifadhi wa aina mbalimbali kama chanzo cha uongozi wa AlpaGasus katika kazi inayofuata katika §5, kwani AlpaGasus inapata D=0.590, chini ya kila lahaja ya CoSDA, wakati DEITA, ambayo inazani utofauti kwa uwazi, inarekodi D ya juu zaidi katika 0.649 na bado inamaliza ya mwisho katika kazi inayofuata.

## Macro-F1 kwa kila seli (urudiaji kuu)

Jedwali 11 linatoa mtazamo wa kila seli wa kazi inayofuata nyuma ya §4.3, kwa viteuzi vyote vitano vya urudiaji kuu pamoja na delta ya kila kiteuzi dhidi ya naive.

## Maelezo ya urudiaji uliopanuliwa

Kifungu hiki kinashikilia ushahidi wa kiwango cha safu mlalo nyuma ya §4.4. Inakokotolewa kwenye mabwawa yale yale ya mbegu-13 yaliyohifadhiwa kama urudiaji mkuu, kwa hivyo safu za ukaguzi hazibadiliki na ni ufunzaji wa kazi inayofuata pekee unaokokotolewa upya. Manufaa ya AfroXLMR yaliyonukuliwa katika Jedwali 12 ni tofauti dhidi ya ufunzaji wa XLM-R wa mbegu-13 wa mfumo huu wenyewe, ambao faili iliyotolewa ya ANALYSIS_OUTPUT.txt inauchapisha, na si dhidi ya safu ya XLM-R ya urudiaji mkuu ya Jedwali 11; §3 inatoa ukubwa wa tofauti hiyo ya mfumo.

## Delta za kuacha-seli-moja-nje na za kwa-seli

Jedwali 13 na Kielelezo 5 vinaunga mkono §4.3. Wastani wetu wa seli-nane wa V2-kutoa-naive wa −0.004 umejengwa kutokana na athari za seli zenye alama tofauti, na kuondoa hisia za Kihausa, seli kubwa moja chanya, kunauhamishia hadi −0.034. Tunajumuisha mtazamo huu kwa sababu wastani wa seli-nane unaweza kutawaliwa na seli moja bila hilo kuonekana katika jumla. Kuzuia badala yake kwenye seli tano ambazo si karibu-kuharibika kunatoa wastani wa kiteuzi wa 0.226 kwa AlpaGasus, 0.163 kwa CoSDA-V2, 0.156 kwa naive, 0.114 kwa CoSDA-EQ, 0.103 kwa DEITA, na 0.087 kwa Gold-only.

p19-01.png

Jedwali 11: Macro-F1 ya kwa-seli katika urudiaji mkuu (mbegu 13, XLM-R). AG ni AlpaGasus; EQ na V2 ni vibadala vya CoSDA; ∆ ni V2 kutoa naive. Rejeleo la Gold-only liko katika Jedwali la Kiambatisho 9.

p19-02.png

Kielelezo 4: Ukaguzi wa LC dhidi ya wastani wa Macro-F1 kwa viteuzi vyote saba. XLM-R haionyeshi mwelekeo wa kupanda, huku AfroXLMR ikipandisha Macro-F1 ya kila kiteuzi na kuongeza ulinganifu kati ya mipangilio hiyo miwili.

## Nafasi za Spearman ndani ya seli

Kielelezo 2 katika sehemu kuu ni uwasilishaji rasmi wa takwimu yetu ya msingi, ukiwa na seli nne chanya, nne hasi, wastani wa +0.04, na mediani ya 0.00. Thamani zake zinatoka kwenye CSV ya urudiaji mkuu iliyotajwa katika README ya vizalia, na §4.4 inakokotoa upya takwimu hiyo juu ya viteuzi saba katika mkondo uliopanuliwa, ambapo thamani ya mbegu-13 ni +0.006 badala ya +0.04.

p19-03.png

Kielelezo 5: Delta ya Macro-F1 kwa kila seli ya CoSDA-V2 dhidi ya naive. Kila upau ni seli moja ya kazi-lugha, na thamani chanya zinamaanisha CoSDA-V2 inashinda.

p19-04.png

Jedwali 12: Macro-F1 kwa kila seli kwa kutumia msingi wa AfroXLMR (Alabi et al., 2022) kwenye mbegu 13, kwenye mabwawa yaleyale yaliyohifadhiwa. Kila kiteuzi kinapata faida zaidi ya ufunzaji wa XLM-R wa mbegu-13 wa mkondo uliopanuliwa, kutoka +0.118 kwa naive hadi +0.182 kwa AlpaGasus+HR.

p19-05.png

Jedwali 13: Wastani wa ∆ wa kuacha-seli-moja-nje wa CoSDA-V2 dhidi ya naive. Safu ya kwanza ni msingi wa seli zote, na safu zinazofuata zinaonyesha wastani wakati seli iliyotajwa imetengwa.
