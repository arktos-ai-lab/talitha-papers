> Machine translation (sw) of "TranslatePsy-AfriSLM: High-Quality Data Scaling For Low-Resource Machine Translation" by Milan Gritta, Patrik Lambert, Jihye Back, Amril Nazir, https://aclanthology.org/2026.emnlp-main.1686/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TranslatePsy-AfriSLM: Upanuzi wa Data ya Ubora wa Juu kwa Tafsiri ya Mashine ya Rasilimali Chache

Milan Gritta, Patrik Lambert, Jihye Back, Amril Nazir

**Taasisi**  
Milan Gritta∗ and Patrik Lambert∗ and Jihye Back∗ and Amril Nazir  
Tether AI Research  


## Muhtasari

Maendeleo ya haraka katika Akili Unde kwa kiasi kikubwa yamezipita lugha za Afrika, na hivyo kusababisha mgawanyiko wa kidijitali unaozuia usimilishaji akiliunde barani humo. LLM za programu huria za hivi karibuni hazifanyi vizuri kimfumo katika tafsiri ya mashine ya lugha za Afrika, huku ukosefu wa data sambamba ya programu huria ya kiwango kikubwa na ubora wa juu ukizuia uundaji wa modeli ndogo za lugha (SLM) zenye ushindani. Tunawasilisha TranslatePsy-AfriSLM, mkusanyiko wa rasilimali za tafsiri ya mashine ya programu huria kwa lugha 19 za Afrika Kusini mwa Jangwa la Sahara, ikijumuisha data sambamba iliyoratibiwa, data sintetiki iliyobobea kwa Afrika, na familia ya SLM zilizorekebishwa kwa undani. Utafiti wetu wa kitaalamu unaonyesha kuwa uchujaji wa umoja wa makadirio ya ubora huondoa hadi 96% ya vipashio msingi vya mafunzo bila kuharibu ubora, na kwamba data sintetiki iliyochujwa inatawala mpaka bora wa ubora na ufanisi wa Pareto. Zikiwa zimerekebishwa kwa undani kwenye mchanganyiko wa data uliopatikana, TranslatePsy-AfriSLM zinafanya vizuri zaidi kuliko mifumo mikubwa zaidi, ikiwemo TranslateGemma-27B na Qwen3.5-122B-A10B, zikiwa na vigezo vichache kama 0.8B.

## 1 Utangulizi

Uwekezaji mdogo wa AI katika bara la Afrika (Nwagbala et al., 2025; Diallo et al., 2025; Isangula, 2025) umesababisha kizuizi kikubwa cha matumizi kwa zaidi ya watu bilioni moja, na kuwazuia kutumia kikamilifu manufaa ya tija na ushirikiano ambayo AI inaweza kutoa (Maluleke, 2025). Mfano bora wa hili ni ukosefu wa SLM zenye utendaji kwa Tafsiri ya Mashine (MT), huduma muhimu kwa kuwezesha mawasiliano ya mipakani, biashara, na elimu (Ssemugabi, 2025; Moukatib and Seddik, 2026). Hata hivyo, LLM nyingi za mstari wa mbele za programu huria kama vile Apertus (Hernández-Cano et al., 2025), Qwen3 (Yang et al., 2025), TranslateGemma (Finkelstein et al., 2026), Hunyuan-MT (Zheng et al., 2025) au Qwen3.5 (Team, 2026) hufanya vibaya kimfumo kwenye MT ya lugha za Afrika, angalia Kielelezo 1, huku zikigharimu gharama kubwa za uendeshaji kutokana na idadi kubwa ya vigezo.

p01-01.png

Kielelezo 1: TranslatePsy-AfriSLMs zinazidi LLM za mstari wa mbele kama vile TranslateGemma-27B. Kielelezo kinaonyesha alama za SSA-COMET kwenye kigezo cha BOUQuET.

Aidha, kurekebisha kwa ufanisi SLM zilizopo ili kusaidia kazi hii bado ni changamoto kutokana na uhaba wa data za ubora wa juu, za programu huria kwa viwango vya kutosha, kama uchunguzi wetu unavyoonyesha katika Usuli (§2). Hazina kubwa za mtandao hazina muundo na zina kelele, ishara ya mafunzo ni chache na bajeti ya vipashio msingi imeongezeka kwa kiasi kikubwa. Seti za data zilizoratibiwa zilizopo na tafsiri zenye ubora wa kibinadamu ni ndogo mno, zikitoa maboresho ya wastani tu. Kwa hiyo, ili kusaidia urekebishaji bora wa modeli kwa MT yenye rasilimali chache, tunawasilisha TranslatePsy-AfriSLM, rasilimali ya MT ya lugha za Afrika ya programu huria inayojumuisha data sambamba za ubora wa juu kwa lugha 19 za Afrika Kusini mwa Jangwa la Sahara na familia ya SLM zenye uwezo mkubwa (Jedwali 3 na Kielelezo 1). Mbinu yetu inathibitishwa kimfumo kwenye vigezo muhimu, ikiwa na maarifa na uchambuzi wa kina ambao unaweza kuongoza utafiti wa siku zijazo. Modeli za TranslatePsy-AfriSLM zinazidi ujuzi wa tafsiri wa lugha za Afrika wa LLM za mstari wa mbele kama vile TranslateGemma-27B na Qwen3.5-27B (na 122B-A10B) kwa vigezo 0.8B pekee. Modeli yetu ndogo zaidi hata inazidi utendaji wa modeli maalum za NLLB za kisimbaji-kisimbuzi huku ikihifadhi uwezo wa mazungumzo (Kielelezo 15).

p02-01.png

Kielelezo 2: Mfumo wa data wa TranslatePsy-AfriSLM. Vyanzo sambamba na vya lugha moja vinaunganishwa kupitia uchakataji wa awali, uchujaji wa QE, na kusawazishwa kwenye Mchanganyiko wa Kibinadamu. Hatimaye, mchanganyiko bora wa Programu Huria na Sanisi huchaguliwa.

## 2 Usuli

## 2.1 Nyenzo za Mafunzo ya MT za Lugha za Kiafrika

Seti za data za MT za Kiafrika zilizopo zinaonyesha usawa unaoendelea kati ya ukubwa, ufunikaji, na ubora wa tafsiri. Tunazigawanya kwa upana katika makundi 3: hazina kubwa lakini zisizo na muundo, korasi zilizoratibiwa za ukubwa wa kati, na seti ndogo za data zenye ubora wa kibinadamu.

Kubwa lakini Hazina Muundo. Hazina za data kama vile OPUS (Tiedemann, 2012), MALA (Ji et al., 2024), WMT22 (Adelani et al., 2022b) na Fine Translations (Penedo et al., 2026) zina kiasi kikubwa cha data sambamba. Hata hivyo, zinatofautiana sana kwa kiasi, ufunikaji wa lugha, na mwelekeo wa tafsiri, huku pia zikikabiliwa na viwango vya juu vya urudufishaji, uchafuzi wa seti ya majaribio, na maandishi yenye kelele. NLLB (Team et al., 2022) ilitumia takriban jozi za sentensi bilioni 18 katika lugha 200, lakini haikutoa korasi thabiti, ya ubora wa juu inayofaa kwa urekebishaji unaozingatia ufanisi wa tokeni wa modeli za MT za lugha za Afrika.

Ukubwa wa Kati na Iliyoratibiwa. AfriNLLB kwa sasa ndiyo seti ya data pekee inayopatikana kwa urahisi, ya ukubwa wa kati, na iliyoratibiwa kwa ajili ya MT (Moslem et al., 2026). Hata hivyo, inashughulikia lugha 9 tu za Afrika, na takriban 50% ya jozi zake ~milioni 3 zinajumuisha Kiarabu au lugha za Ulaya. AfriqueLLM (Yu et al., 2026) hurekebisha LLM za kiwango cha juu kwa lugha za Afrika kupitia mafunzo ya awali yanayoendelea. Ingawa upeo wake wa matumizi ya jumla unaboresha kwa kiasi kikubwa MT, data zoezi lake halikutolewa kwa umma (pengo ambalo tunalenga kuziba). Tunaripoti ulinganisho na modeli za AfriqueLLM katika Kielelezo 1 na SLM zilizofunzwa kwa data ya AfriNLLB katika Sehemu ya 5.4.

Ndogo lakini Ubora wa Kibinadamu. Seti kadhaa za data zinapatikana katika kikundi hiki kidogo, k.m. MMT-Africa (Emezue and Dossou, 2021), AfriDOC-MT (Alabi et al., 2025), SMOL (Caswell et al., 2025), LAFAND-MT (Adelani et al., 2022a), WMT24pp (Deutsch et al., 2025), MENYO-MT (Adelani et al., 2021). Hata hivyo, zinapatikana kwa wingi mdogo na zina ufunikaji wa lugha usio sawa. Tunaonyesha kuwa licha ya tafsiri zao za ubora wa juu, michanganyiko kama hiyo inaleta maboresho ya wastani tu (§5.3), madogo kuliko AfriNLLB na madogo kwa kiasi kikubwa kuliko michanganyiko yetu bora ya TranslatePsy-AfriSLM. Hili linachochea zaidi ukusanyaji wetu wa data kwa kiwango kikubwa, unaozingatia ubora.

## 2.2 Ukadiriaji wa Ubora kwa Uchujaji wa Data

Afri-COMET (Wang et al., 2024) na hivi karibuni zaidi, SSA-COMET (Li et al., 2025) zilianzishwa kama mbadala zinazozingatia Afrika, zisizohitaji marejeleo kwa COMET (Rei et al., 2020), COMET-KIWI (Rei et al., 2022b) na MetricX (Juraska et al., 2023). Kazi za awali zimezitumia kuchuja maandishi sambamba katika lugha za Afrika (Yu et al., 2026; Uemura et al., 2026; Moslem et al., 2026). Hata hivyo, maswali mawili yanabaki bila kujibiwa: (1) umuhimu linganishi wa kila kipimo kama kichujio cha data zoezi, tofauti na kipimo cha tathmini, kilichothibitishwa kwenye MT ya lugha za Afrika kwa kiwango kikubwa; na (2) kama mchanganyiko wa vipimo binafsi ungefanya kazi kwa uthabiti zaidi, na kama ndivyo, jinsi ya kuchanganya kwa ufanisi vipimo vingi vya QE (§3).

## 3 TranslatePsy-AfriSLM

Tunashughulikia utofauti wa data ya MT ya lugha za Kiafrika kwa kutumia mfumo wa utunzaji wa hatua nyingi (Kielelezo 2) unaotumika kwa jozi za sentensi za programu huria na sintetiki (§3.1). Baada ya uchakataji wa kawaida wa kimuundo, tunapima jozi ghafi kwa kutumia Ukadiriaji wa Ubora Uliounganishwa (§3.2), alama-z imara inayojumlisha vipimo vingi vya QE. Kisha tunachunguza mbinu za uteuzi wa wingi wa data kwa mafunzo ya baadae (§3.3).

## 3.1 Vyanzo vya Data

Data Sambamba. Tunapata data kutoka kwa hazina nne kubwa za programu huria: WMT22 (Adelani et al., 2022b), MALA (Ji et al., 2024), OPUS (Tiedemann, 2012) na Fine Translations (Penedo et al., 2026). Tofauti na data sintetiki, ambapo tunaweza kudhibiti kiasi na mwelekeo wa uzalishaji, korasi za programu huria zina mgawanyo thabiti na mara nyingi usio na usawa sana katika lugha na mielekeo ya tafsiri. Kwa sababu hiyo, vigezo hivi vinaweza kutofautiana kwa kiasi kikubwa kati ya vyanzo. Kwa hiyo, tunapunguza kila jozi ya lugha hadi kiwango cha juu cha jozi milioni 5 za sentensi ili kupunguza athari za 'mshindi-kuchukua-yote'. Mchakato huu unatupa takriban jozi milioni 427 za sentensi ghafi, tazama Jedwali la 5 kwa uchanganuzi wa kila lugha.

Data ya Lugha Moja. Tulitumia korasi ya MADLAD-400 (Kudugunta et al., 2023) kupata data sintetiki, tazama "Uzalishaji wa Data Sintetiki" hapa chini. Kwa kila moja ya lugha 19 za Afrika zilizozingatiwa katika kazi hii, tulichakata data zote zilizopo. Kwa Kiingereza, kutokana na wingi mkubwa wa data zilizopo, tulichukua sampuli nasibu ya hati milioni 3.6. Tunaripoti takwimu za kina, za kila lugha katika Jedwali la 6.

Uchakataji wa awali. Hii inajumuisha usafishaji wa kawaida, ukaguzi wa lugha, uondoaji wa nakala rudufu, na uondoaji wa uchafuzi wa seti ya majaribio. Maelezo yametolewa katika Kiambatisho A.1.

Uzalishaji wa Data Sintetiki Ili kuzalisha data sintetiki, tulitafsiri data ya lugha moja kwa kutumia kisimbaji-dekoda cha NLLB-3.3B, kilichochaguliwa kama modeli ya mwalimu kulingana na vigezo linganishi vyetu katika Jedwali 24. Tazama Kiambatisho A.1 kwa mipangilio ya uzalishaji.

## 3.2 Ukadiriaji wa Ubora Uliounganishwa

Tunakusudia kuchuja data za programu huria na sintetiki kwa vipimo vya AfriCOMET, SSA-COMET na MetricX QE. Kama tunavyoonyesha baadaye (§5.1), hakuna kikadiriaji kimoja cha ubora kinachofanya vizuri zaidi mara kwa mara katika vipimo vyote vya tathmini. Hii inachochea kuunganisha vikadiriaji vyote vitatu kuwa alama moja kwa uchujaji thabiti zaidi. Hata hivyo, ujumlishaji wa kawaida unaonekana kutotekelezeka, kwani alama zina mielekeo tofauti (juu zaidi dhidi ya chini zaidi-ni-bora) na masafa yake yanatofautiana katika modeli za QE, mielekeo ya lugha na korasi za mafunzo. Ili kushughulikia hili, tunaunganisha makadirio ya ubora kutoka AfriCOMET, SSA-COMET na MetricX kwa kuyapanga katika alama-z thabiti iliyoshirikiwa (Mlinganyo 2), iliyosawazishwa kwenye seti ya data ifuatayo.

Mchanganyiko wa Kibinadamu. Tulikusanya takriban jozi 352 k za ubora wa juu, zilizotafsiriwa na binadamu kutoka seti mbili za data (tazama Kiambatisho A.2 kwa maelezo) kwa madhumuni mawili tofauti: a) kutoa rejeleo la ubora wa kibinadamu kwa vigezo vya alama-z thabiti, na b) kuonyesha kuwa data ya ubora wa juu lakini ya kiwango kidogo iliyotafsiriwa na binadamu pekee haitoshi kwa urekebishaji bora wa baada ya mafunzo.

Wastani wa alama-z imara. Kwa kila mwelekeo wa tafsiri d na kwa kila kipimo m, tunakokotoa takwimu za urekebishaji za Mchanganyiko wa Binadamu: thamani ya kati x̃<sub>d,m</sub> na Mkengeuko Kamili wa Thamani ya Kati (MAD):

p03-01.png

Kila alama ya mgombea QE x<sub>i,d,m</sub> hurekebishwa dhidi ya takwimu hizi:

p03-02.png

ambapo s<sub>m</sub> ∈ {+1, −1} hugeuza vipimo ambapo chini-ni-bora kama vile MetricX, ili viwango vya juu kila wakati vionyeshe ubora wa juu. Kwa kusawazisha kila alama dhidi ya takwimu zilezile za Mchanganyiko wa Binadamu (Mlinganyo 2), urekebishaji huu unaweka vyanzo vya data tofauti, mielekeo ya tafsiri, na vipimo vya QE kwenye kipimo cha ubora cha pamoja kinachohusiana na data iliyotafsiriwa na binadamu. Sasa zinaweza kujumlishwa kwa kukokotoa wastani wa alama zilizorekebishwa kwa kila kipimo katika Mlinganyo 3. Tunachukua wastani huu wa alama-z imara kama kipimo cha pamoja cha QE, kinachoitwa kwa urahisi kama z̄:

Alama hii ya pamoja inatoa msingi thabiti zaidi wa kuchuja data sambamba tofauti.

p03-03.png

Uchujaji wa Mwelekeo. Alama za ukadiriaji ubora hazina ulinganifu kuhusiana na mpangilio wa hoja zao; kwa hiyo, kwa jozi yoyote ya mafunzo (X, Y) alama z̄(X, Y) kwa kawaida hutofautiana na z̄(Y, X). Uchaguzi wa mwelekeo wa alama kwa hiyo huamua ni jozi zipi za sentensi zitakazopita kwenye kichujio. Tunachunguza mikakati ifuatayo ya kuchuja:

Imepangiliwa: z̄(X, Y), funza X → Y

Imegeuzwa: z̄(Y, X), funza X → Y

Wastani: ½(z̄(X, Y) + z̄(Y, X)), funza X → Y

Mkakati uliopangiliwa hupima kila jozi katika mwelekeo wa mafunzo, ilhali mkakati uliogeuzwa huipima katika mwelekeo kinyume. Mkakati wa wastani hukokotoa wastani wa alama-z kutoka pande zote mbili, ukitoa uwezekano wa mbadala uliosawazishwa ambao pia tunachunguza.

## 3.3 Uchaguzi wa Kiasi cha Data

Mara mkakati wa QE unapoamuliwa, tunahitaji kuchunguza mbinu za kuchagua kiasi cha data zoezi: 1) Kizingiti huchuja jozi za sentensi zilizo chini ya alama fulani ya z̄, 2) TopN hupanua kichujio cha kizingiti kwa kuwekea kikomo jozi yoyote ya lugha hadi idadi ya juu ya mifano ya juu-N ili kupunguza tofauti kubwa kati ya lugha, 3) Upanuzi wa pande mbili ni hatua huru ya ujalizaji data ambayo hugeuza kila jozi ya sentensi (X, Y) → (Y, X) ili kusawazisha mielekeo ya tafsiri wakati wa mafunzo.

## 3.4 Michanganyiko ya Data Saidizi

Mbali na michanganyiko ya programu huria na sintetiki, tunajumuisha michanganyiko miwili saidizi ili kudumisha uwezo unaohusiana na tafsiri ya mashine pana.

Instruct Mix ni seti yetu ya data ya kufuata maagizo ya lugha nyingi yenye takriban 50% ya maudhui ya lugha za Kiafrika, ikijumlisha mifano milioni 4.6. Tunajumuisha ili kuhifadhi uwezo wa jumla wa mazungumzo na kupanua tafsiri kwa mipangilio ya zamu nyingi. Muundo wa seti ya data umetolewa katika §A.3.

Asia-Europe Mix inashughulikia lugha 38 (∼mifano milioni 24). Tunajumuisha ili kuhifadhi ubora wa tafsiri kwenye lugha zenye rasilimali za kati na nyingi na kuchunguza ikiwa data kama hiyo inapunguza usahaulifu wa ghafla (maelezo ya seti ya data katika §A.4).

## 4 Mpangilio wa Majaribio

## 4.1 Uboreshaji Unaosimamiwa (SFT)

Tunaboresha baada ya mafunzo modeli za Qwen3.5 (Team, 2026) kwa kutumia Uboreshaji Unaosimamiwa (SFT), kwani zinapita vizuri zaidi kuliko SLM nyingine za matumizi ya jumla katika vipimo vyetu vya awali. Kila modeli hupitia uboreshaji (wa vigezo kamili) kwa epoki moja kwenye mchanganyiko wa mwisho wa mafunzo uliochaguliwa kutoka kwa uchambuzi wetu wa data katika §5.2, huku hasara ikikokotolewa kwenye vipashio msingi vya msaidizi pekee. Maelezo yametolewa katika Kiambatisho B.3.

## 4.2 Tathmini

Vikundi vya lugha. Tunatathmini MT kwenye lugha 19 zilizojumuishwa katika mchanganyiko wa data wa TranslatePsy-AfriSLM, zinazoitwa Africa-IID, na seti ya ziada ya lugha 8 ambazo hazijaonekana, zinazoitwa Africa-OOD, ili kutathmini ujumuishaji kwa lugha zilizo nje ya kikoa.

Vigezo linganishi. Tunatathmini kwenye vigezo linganishi vitatu vya tafsiri: Flores-200 (Team et al., 2022), BOUQuET (Team et al., 2026), na Smol (Caswell et al., 2025). Flores-200 ndicho kigezo linganishi kinachotumika zaidi (mgawanyo wa devtest, sentensi 1,012), kuwezesha ulinganisho na kazi za awali. BOUQuET ndicho kigezo linganishi cha hivi karibuni zaidi, kilichoratibiwa na wanaisimu, chenye njia nyingi (mgawanyo wa majaribio, sentensi 854) chenye ufunikaji mpana wa kitipolojia. Smol (mgawanyo wa smolsent, sentensi 863) hutoa data iliyotafsiriwa kitaalamu katika lugha 89, inayotumika kwa ajili ya tathmini pekee. Kila kigezo kinashughulikia lugha zote 19 za Africa-IID.

Metriki. Tunatathmini ubora wa tafsiri kwa kutumia vipimo vitano vinavyosaidiana. Tunaripoti vipimo vitatu vilivyofunzwa: COMET-22 (Rei et al., 2022a), kipimo cha neva kilichofunzwa kwa tathmini za moja kwa moja za binadamu, kifupisho chake C22; SSA-COMET (Li et al., 2025), kibadala cha COMET chenye msingi wa AfroXLM-R kilichoundwa kwa ajili ya kutathmini lugha za Afrika, kifupisho chake SSA; na MetricX (Juraska et al., 2024), kipimo cha urejeshaji chenye msingi wa mT5 kilichoboreshwa kwenye ukadiriaji wa DA na MQM, kifupisho chake MX. Zaidi ya hayo, tunaripoti vipimo viwili vinavyotegemea rejeleo ambavyo havitumiki kwa uchujaji unaotegemea QE: chrF++ (Popović, 2017), alama F ya n-gramu inayotegemea herufi na neno, na spBLEU (Goyal et al., 2021), BLEU inayokokotolewa kwenye maandishi yaliyogawanywa kwa SentencePiece kwa kutumia kigawanyaji cha Flores-200. COMET-22 na SSA-COMET zinaripotiwa kwa kipimo cha 0–1 (juu zaidi ni bora), chrF++ na spBLEU kwa kipimo cha 0–100 (juu zaidi ni bora), na MetricX kwa kipimo cha 0–25 (chini zaidi ni bora). Kwa kuwa baadhi ya vipimo vilivyofunzwa vinavyotumika kwa tathmini vinaingiliana na wakadiriaji wa QE wanaotumika kwa uteuzi wa data, chrF++ na spBLEU hutoa ishara za ziada zisizotegemea mchakato wa uchujaji. Hili linatuwezesha kutathmini kama maboresho yanayoonekana yanashikilia zaidi ya vipimo vinavyohusika katika uchujaji unaotegemea QE.

p05-01.png

Kielelezo 3: Ulinganisho wa ubora wa data katika vyanzo vya data. Kila safu inaonyesha asilimia za P10, P50, na P90 kwa AfriCOMET, SSA-COMET na MetricX, ambazo kisha hurekebishwa kuwa alama ya wastani thabiti ya z (safu ya chini).

Vilinganishi Tunalinganisha SLM zetu dhidi ya (1) LLM za madhumuni ya jumla: Qwen3 (Yang et al., 2025) na Qwen3.5 (Team, 2026), familia mbili imara za LLM za lugha nyingi za madhumuni ya jumla, na Apertus (Hernández-Cano et al., 2025), modeli ya lugha nyingi sana inayojumuisha lugha 1,800+. Miongoni mwa hizi, Qwen3.5 inafikia utendaji imara zaidi, ikichochea matumizi yake kama msingi wetu na kuwezesha upimaji wa moja kwa moja wa faida kutoka kwa mbinu yetu. (2) Modeli maalum za tafsiri: NLLB (Team et al., 2022), modeli ya kisimbaji–kisimbuzi iliyofunzwa kwa data sambamba ya kiwango kikubwa; AfriNLLB (Moslem et al., 2026), lahaja ya NLLB inayozingatia Afrika; TranslateGemma (Finkelstein et al., 2026) na Hunyuan-MT (Zheng et al., 2025), LLM za kisimbuzi-pekee zilizofunzwa baadaye kwa tafsiri. (3) Modeli maalum kwa lugha za Afrika: AfriqueLLM (Yu et al., 2026), ambayo inarekebisha Gemma-3, Qwen3, na LLaMA-3.1 kupitia mafunzo ya awali yanayoendelea kwa takriban vipashio msingi bilioni 26.

## 5 Matokeo na Uchambuzi

## 5.1 Ukadiriaji Ubora: Ipi ni Bora?

Kwanza tunachunguza ni mkakati gani wa ukadiriaji ubora unaofaa zaidi kwa uchujaji wa data. Majaribio yote katika sehemu hii yanatumia data sintetiki kutoka Kiingereza kwenda lugha za Afrika, korasi pekee kubwa ya kutosha kusaidia ulinganisho unaodhibitiwa katika jozi zote 19 za lugha, ikiwa na zaidi ya mifano milioni 135.

Hakuna Mkadiriaji Mmoja Ambaye Ni Bora. Tunalinganisha SSA-COMET, AfriCOMET, na MetricX kama wakadiriaji binafsi wa ubora kwa ajili ya kuchuja data. Kwa kila mkadiriaji, tunapata alama za dimbwi zima la mafunzo, kuchagua mifano milioni 2 bora kwa kila lugha, na kuitumia kuboresha Qwen3.5-2B. Jedwali la 1 linaonyesha faida za utendaji linganishi juu ya msingi uliochaguliwa kwa nasibu, zikiwa wastani katika seti za majaribio za BOUQuET, Flores-200, na Smol. Kwanza, data iliyochujwa hutoa alama bora za tafsiri kuliko data iliyochaguliwa kwa nasibu katika karibu visa vyote. Kwa mfano, hata data iliyochaguliwa kwa kutumia MetricX hupata alama ya juu ya SSA-COMET kuliko msingi. Hata hivyo, athari ya jumla ya uchujaji ni ya wastani, ikidokeza kwamba ubora wa awali wa dimbwi la mafunzo sintetiki ulikuwa tayari imara. Pili, kila mkadiriaji hufanya vizuri zaidi anapotathminiwa kwa kipimo chake husika. Kwa mfano, mkadiriaji wa SSA-COMET hupata alama ya juu ya SSA-COMET mara kwa mara, na hali hiyohiyo inashikilia kwa MetricX. Vivyo hivyo, mkadiriaji wa AfriCOMET hufanya vizuri zaidi kuliko MetricX QE inapotathminiwa kupitia vibadala vya COMET. Kwa hiyo, hakuna mkadiriaji mmoja anayetawala katika vipimo vyote vya tathmini. Hata hivyo, alama ya z̄ inatoa mbadala uliosawazishwa, ikipata angalau alama ya pili bora katika kila kipimo. Kwa hiyo, tunaikubali kama kipimo chetu cha QE kwa sehemu iliyobaki ya makala.

p05-02.png

Jedwali 1: Ubora wa tafsiri na vipimo vya QE binafsi dhidi ya vipimo vya QE vilivyounganishwa. Thamani zinawakilisha uboreshaji linganishi wa data zilizochujwa na QE juu ya msingi uliochaguliwa kinasibu (data zoezi) kwa tafsiri ya lugha za Kiingereza–Kiafrika, kwa wastani wa seti zote za majaribio.

QE Iliyopangiliwa Ni Bora Zaidi. Tunatathmini ikiwa uchujaji wa QE unapaswa kutumika: 1) katika mwelekeo wa mafunzo (uliolingana), 2) katika mwelekeo kinyume wa mafunzo (uliogeuzwa) au 3) mielekeo yote miwili (wastani). Suala hili linajitokeza katika mitiririko ya tafsiri-nyuma, ambapo jozi sintetiki zinaweza kuzalishwa na kuchujwa katika mwelekeo mmoja, kisha kugeuzwa ili kuunda mifano ya mafunzo katika mwelekeo kinyume. Katika hali kama hizo, mwelekeo wa alama za QE unakuwa umegeuzwa ukilinganishwa na mwelekeo wa mwisho wa mafunzo. Ili kujaribu hili, tunalinganisha modeli zinazofanana kwa vinginevyo zilizochujwa kwa kutumia mikakati iliyolingana, iliyogeuzwa, na ya wastani iliyofafanuliwa katika §3.2. Matokeo katika Jedwali 2, yaliyowekwa wastani katika mielekeo ya tafsiri na seti za majaribio, yanaonyesha kuwa uchujaji uliogeuzwa unaharibu kwa kiasi kikubwa utendaji, hasa kwenye MetricX (−12.0%) na SSA-COMET (−3.1%), wakati mkakati wa wastani uko karibu zaidi lakini bado kwa ujumla uko chini ya rejeleo lililolingana. Hii inaashiria kuwa uchujaji wa QE unapaswa kulingana na mwelekeo wa mwisho wa mafunzo, hata wakati data sintetiki inazalishwa kupitia tafsiri-nyuma. Kwa hivyo tunatumia uchujaji wa QE uliolingana kwa sehemu iliyobaki ya makala.

p06-01.png

Jedwali 2: Mafunzo dhidi ya mielekeo ya alama za QE. Asilimia zinaonyesha tofauti za wastani kwa rejeleo lililolingana.

## 5.2 Jinsi ya Kuchagua Data?

Kwa kuwa tathmini ya ubora iliyounganishwa imeanzishwa, tunachunguza jinsi utendaji wa mafunzo unavyobadilika kulingana na ubora na wingi wa data. Tunapitia vizingiti vya alama za z na kuvichanganya na mikakati mitatu iliyoletwa katika §3.3 kwenye vyanzo vya data vya programu huria, sintetiki na vilivyochanganywa. Kwa kila mchanganyiko, tunaboresha Qwen3.5-2B chini ya mapishi yaleyale. Maoni yetu makuu:

1. Uchujaji wa ubora ni mzuri sana. Kielelezo 4 (chini kulia) kinaonyesha modeli ya "Programu Huria (Isiyochujwa)" iliyofunzwa tu kwa jozi mbichi za sentensi, zenye jumla ya vipashio msingi 44.93B. Ubora wake wa chini unaweza kuonekana wazi katika Kielelezo 3. Kinyume chake, usanidi uliochujwa (chini kushoto) unafikia alama linganifu ya SSA-COMET (0.530 dhidi ya 0.528) kwa vipashio msingi 1.76B pekee—punguzo la 96%. Hii inaonyesha kwamba data ghafi ya programu huria ina ishara dhaifu ya mafunzo ambayo inaweza kukolezwa kupitia uratibu mahususi, na kwamba kuongeza vipashio msingi vinavyoweza kutumika kuna umuhimu zaidi kuliko kuongeza tu bajeti za vipashio msingi. Uchanganuzi wa usanidi wetu bora wa programu huria umefafanuliwa kwa kina katika Jedwali la 5.

2. Data sintetiki hutoa ubora bora na kiasi kikubwa zaidi. Kwa sababu inazalishwa kwa kiwango kikubwa zaidi, kwa kutumia modeli ya mwalimu yenye ubora wa juu kiasi, jozi zake za sentensi ambazo hazijachujwa tayari zinanufaika na alama za ubora wa juu kuliko jozi ghafi za programu huria (Kielelezo 3). Hilo latuwezesha kutumia vizingiti vikali zaidi vya alama za z̄ huku tukiwa bado tunahifadhi data zoezi za kutosha. Katika usanidi wa kushindana, michanganyiko ya programu huria kwa kawaida huhitaji vizingiti vya kuruhusu kiasi karibu na z̄ ∈ [−0.5, 0.5], ilhali michanganyiko sintetiki inabaki kuwa na uwezo chini ya vizingiti vikali zaidi, kutoka z̄ ≥ 0.68 hadi z̄ ≥ 1.2. Kwa sababu hiyo, michanganyiko sintetiki inatawala michanganyiko ya programu huria katika karibu bajeti zote za vipashio msingi vya mafunzo.

3. Kuchanganya mchanganyiko wa programu huria na sintetiki kunaweza kusaidia katika viwango vidogo. Mchanganyiko wa pamoja unaweza kufanya vizuri zaidi kuliko mchanganyiko wa sintetiki pekee katika bajeti ndogo za vipashio msingi, lakini faida hii kwa ujumla hutoweka kadri bajeti inavyoongezwa. Kwa mfano, mchanganyiko bora mkubwa wa pamoja hutumia vipashio msingi zaidi na kizingiti cha chini kuliko mchanganyiko wa mwisho wa sintetiki (vipashio msingi 46.49B, z̄ ≥ 0.41 dhidi ya vipashio msingi 32.37B, z̄ ≥ 0.68), lakini hufanya vibaya kidogo. Hii inapendekeza kwamba mara tu data ya kutosha ya sintetiki ya ubora wa juu inapatikana, kuongeza data ya programu huria ya ubora wa chini kunaweza kupunguza ishara ya mafunzo.

4. Uwekaji kikomo wa TopN unahusishwa na ufanisi bora wa vipashio msingi. Kujumuisha topN na usanidi wa kizingiti pekee kama njia ya kupunguza ushawishi wa jozi za lugha zenye rasilimali nyingi huelekea kufanya vibaya kwa thamani kamili ingawa huelekea kutoa utendaji wa juu linganishi (kwa kila kipashio msingi). Hata hivyo, athari ni dhaifu, kwa hiyo, bajeti za kikokotozi zenye vikwazo kwa ujumla zinapaswa kuzingatia chaguo la uwekaji kikomo wa topN.

5. Upanuzi wa pande mbili kama mkakati thabiti. Katika mchanganyiko wa programu huria, sintetiki, na uliochanganywa, usanidi wenye upanuzi wa pande mbili daima huboresha ikilinganishwa na usanidi sawia bila upanuzi. Hii inapendekeza kwamba kupanua mifano iliyochaguliwa kwa pande zote mbili za tafsiri kunaboresha ufunikaji na kufanya data iwe na uwiano zaidi. Kwa sababu uchujaji bado unalingana na mwelekeo wa mwisho wa mafunzo, upanuzi wa pande mbili huhifadhi uaminifu wa QE bila uharibifu unaosababishwa na uchujaji uliogeuzwa.

Kulingana na uchunguzi huu, tunachagua usanidi wenye utendaji bora zaidi (kizingiti + upanuzi wa pande mbili) kama mchanganyiko wetu wa mwisho wa sintetiki wa TranslatePsy-AfriSLM wenye vipashio msingi bilioni 32.37, na kufikia alama ya 0.632 SSA-COMET.

## 5.3 Ni Seti Gani ya Data Tunapaswa Kutumia?

Katika sehemu hii, tunatathmini seti kadhaa za data kwa kutengwa ili kuchunguza mchango wao kwa MT.

p07-01.png

Kielelezo 4: Mpaka wa Pareto wa utendaji (SSA-COMET) dhidi ya vipashio msingi vya mafunzo kwenye BOUQuET. Kila umbo ni usanidi wa modeli iliyofanyiwa marekebisho maalum. Rangi zinaonyesha chanzo cha data, maumbo yanaonyesha mkakati wa uchujaji, na kujazwa kwa umbo kunaonyesha kizingiti (kadiri umbo linavyojazwa, ndivyo kizingiti kinavyoongezeka). Michoro ya kina kwa kila kipimo na kila seti ya data imeonyeshwa kwenye Kielelezo 14. Bajeti kamili za mafunzo na maelezo ya kizingiti yameripotiwa kwenye Jedwali 17.

p07-02.png

Kielelezo 5: Uondoaji vipengele wa SFT wa chanzo kimoja kwenye BOUQuET (Qwen3.5-2B). Kila modeli imefanyiwa marekebisho maalum kwa kutumia kipengele kimoja cha data na kutathminiwa kwa SSA-COMET. Asilimia zinaonyesha faida linganishi juu ya msingi.

AfriNLLB ilikuwa seti ya data kubwa zaidi ya programu huria, iliyoratibiwa kufikia sasa, hivyo tuliweka kama msingi wetu wa kulinganisha wenye ushindani zaidi katika Kielelezo 5. Ingawa ina manufaa zaidi kuliko mchanganyiko wa binadamu, mchango wake una athari ya wastani tu kwa MT ya lugha za Afrika.

Mchanganyiko wa Binadamu ni data yetu ya ubora wa juu zaidi, kwani inatoka kwenye miradi yenye msisitizo mkubwa kwenye tafsiri za ubora wa kibinadamu. Kielelezo 3 kinaonyesha kuwa Mchanganyiko wa Binadamu unapata alama za juu za QE kuliko AfriNLLB, jambo linalosaidia kuelezea ukweli kwamba unafikia utendaji unaolingana licha ya kuwa mdogo zaidi (vipashio msingi milioni 60.2 dhidi ya milioni 535). Hii inapendekeza kuwa data ya ubora wa kibinadamu ina thamani kubwa kwa kila kipashio msingi, lakini kiwango chake kidogo kinaifanya isitoshe kwa uboreshaji bora wa SLM peke yake.

Instruct-Mix Sababu kuu ya kujumuisha seti hii ya data katika mchanganyiko wa mwisho wa TranslatePsy-AfriSLM ni kuhifadhi ujuzi wa mazungumzo wa SLM zetu, tazama Kielelezo 15 kwa onyesho fupi. Hata hivyo, tunaona kwamba inanufaisha tafsiri ya mashine bila kutarajiwa pia, hata zaidi kuliko korasi maalum ya AfriNLLB (Kielelezo 5). Hii inatokana karibu kabisa na mifano milioni 2.3 (karibu 50% ya jumla) ya kazi mbalimbali katika lugha za Afrika. Athari hii inafanana na matokeo ya mafunzo ya awali yanayoendelea ya AfriqueLLM (Yu et al., 2026), ambayo pia yaliona uboreshaji katika MT kupitia SFT ya kufuata maagizo.

TranslatePsy-AfriSLM Data yetu inajitokeza kama mchangiaji mwenye nguvu kwa MT ya lugha za Kiafrika. Inachanganya ukubwa na ubora kwa ufanisi zaidi kuliko vyanzo vya awali, inahifadhi data ya kutosha chini ya uchujaji mkali (Kielelezo 4) na inapata alama za juu za QE kuliko zote mbili AfriNLLB na Mchanganyiko wa Binadamu (Kielelezo 3). Hii inafanya iwe na ufanisi hasa kwa urekebishaji wa MT ya lugha za Kiafrika. Takwimu za kina za mchanganyiko huu zimetolewa katika Jedwali 6 katika Kiambatisho.

## 5.4 Je, SLMs Zinaweza Kushinda LLMs za Mstari wa Mbele?

Katika sehemu hii, tunachanganya TranslatePsy-AfriSLM na Instruct-Mix na Asia-Europe Mix ili kuboresha utumiaji wa ulimwengu halisi na kulinganisha utendaji wetu na matokeo kutoka kwa mbinu zinazohusiana.

p08-01.png

Jedwali 3: TranslatePsy-AfriSLM ikilinganishwa na LLM na modeli za tafsiri maalumu kwenye Flores-200, BOUQuET, Smol (SSA-COMET). Matokeo kamili katika majedwali 24 na 25.

Africa-IID Jedwali 3 linafupisha utendaji wa SSA-COMET katika vigezo vitatu; matokeo kamili katika vipimo vyote vinne yameripotiwa katika Majedwali 24 na 25 (Kiambatisho D). (1) LLM za madhumuni ya jumla hazifanyi vizuri, hata katika kiwango cha juu zaidi. Qwen3.5-122B-A10B inapitiwa na modeli yetu ya 0.8B kwenye Flores-200, BOUQuET, na Smol, ikidokeza kwamba kiwango cha modeli pekee hakitoshi kwa MT ya lugha za Kiafrika. (2) Modeli za tafsiri mahususi pia ziko nyuma ya SLM zetu. TranslatePsy-AfriSLM-0.8B inazishinda AfriNLLB-600M na TranslateGemma-27B katika vigezo vyote. Cha kukumbukwa, modeli yetu ya 0.8B pia inaizidi NLLB-3.3B kwenye BOUQuET na Smol na inalingana nayo kwenye Flores-200, licha ya kutumia takriban robo ya vigezo vyake. Hii inaonyesha kwamba data yetu iliyoratibiwa ya baada ya mafunzo inaweza kuzalisha SLM za tafsiri zenye nguvu na ufanisi. (3) LLM zinazozingatia Afrika zinapunguza pengo lakini haziwezi kufikia kiwango cha SLM zetu. AfriqueGemma-12B na AfriqueQwen-14B zinasalia chini ya TranslatePsy-AfriSLM-0.8B kwenye vigezo vilivyoripotiwa, huku zikihitaji rasilimali kubwa zaidi za kukokotoa kwa mafunzo na makisio.

Umuhimu wa takwimu. Majaribio ya bootstrap yaliyooanishwa yanathibitisha kuwa mipangilio mikuu ya ubora katika Jedwali 3 ni ya kuaminika kitakwimu (Kiambatisho E.2). Matokeo yanaonyesha kuwa TranslatePsy-AfriSLM-0.8B inazidi kwa kiasi kikubwa vilinganishi vikubwa zaidi vya LLM kwenye mipangilio mingi, huku TranslatePsy-AfriSLM-2B ikizidi mara kwa mara modeli maalum za NLLB. Pia tunaona mafanikio muhimu kitakwimu kutoka TranslatePsy-AfriSLM-0.8B hadi 2B na 4B.

p08-02.png

Kielelezo 6: Utendaji wa Africa-OOD (SSA-COMET). Qwen3.5-2B dhidi ya TranslatePsy-AfriSLM-2B. Alama zinakokotolewa wastani kwa mielekeo yote ya tafsiri na seti zote za data.

Mduara wa kipimo Kwa kuwa data yetu ya uboreshaji ilichujwa kwa kutumia wakadiriaji wa ubora ambao hupishana na vipimo vyetu vya tathmini, tunakiri uwezekano wa upendeleo wa tathmini ya mduara. Ili kuhakikisha kuwa hii haipotoshi mpangilio wa ubora wa modeli kwa njia isiyo ya asili, tunathibitisha kuwa vipimo vya msamiati vilivyotengwa (chrF++ na spBLEU) vinahusiana kwa nguvu na vipimo vyetu vya msingi vya tathmini (Jedwali 4). Katika mpangilio wa ubora wa mifumo, vipimo vya neva na vya kiwango cha uso vinasonga kwa upatanishi mkali (p zote ≪ 0.001). Kwa sababu mpangilio huu wa ubora unashikilia chini ya vipimo vilivyo nje ya familia ya uchujaji, mafanikio yetu ya utendaji hayana uwezekano mkubwa kuwa ni matokeo ya uboreshaji mahususi wa kipimo.

p08-03.png

Jedwali la 4: Matriki ya uwiano (ρ) wa Spearman.

LLM-kama-jaji Tunawasilisha ushahidi zaidi dhidi ya upotoshaji wowote wa mpangilio wa ubora kwa njia ya kutathmini TranslatePsy-AfriSLM-2B dhidi ya NLLB-3.3B na TranslateGemma-27B kwa kutumia LLM-kama-jaji. Tulitumia modeli mbili za kiwango cha juu, GPT-5.5 na Claude Opus 4.8, kutoa tathmini huru, ya semantiki ya utendaji wa modeli. Kwa kila jozi ya lugha, tulichagua kwa nasibu sentensi 100 kutoka seti ya majaribio ya BOUQuET ambazo modeli tatu zilizotathminiwa zilikuwa na matokeo tofauti. Tuliwauliza LLM wa jaji kufanya tathmini za jozi, jumla ya tathmini 300 kwa kila jozi ya lugha na kila jaji. Kielelezo cha 7 kinapanga idadi ya mara ambazo kila injini iliorodheshwa #1, #2 au #3, kwa jozi zote za lugha za kuelekea Kiingereza na kutoka Kiingereza (sentensi 1900 katika kila mwelekeo). Kielelezo cha 7 kinaonyesha kuwa mpangilio wa ubora unalingana na mpangilio wa ubora wa kipimo cha tathmini ya kiotomatiki (Majedwali 24 na 25). Maelezo kamili (ikiwa ni pamoja na kwa kila lugha) yanaonyeshwa katika §E.4.

p09-01.png

Kielelezo 7: Matokeo ya LLM-kama-jaji. Inaonyesha idadi ya mara ambazo kila modeli iliorodheshwa #1 (kivuli cheusi), #2 (chepesi) au #3 (pengo hadi mstari wa vitone) kwa jozi za lugha za kwenda Kiingereza na kutoka Kiingereza.

Africa-OOD Tunatumia kikundi hiki cha lugha nane kutathmini ikiwa mafunzo kwenye lugha zetu 19 lengwa yanahamisha MT kwa lugha zisizoonekana. Chini ya SSA-COMET, TranslatePsy-AfriSLM-2B inaboresha juu ya Qwen3.5-2B kwenye lugha zote nane zilizoshikiliwa nje, na mafanikio makubwa hasa kwa lugha zenye rasilimali chache kama vile Sepedi, Bambara, na Akan, kama inavyoonyeshwa kwenye Kielelezo 6. Uchambuzi zaidi wa kila lugha unaonyesha mwelekeo sawa kote kwenye COMET-22, MetricX, na chrF++ (Kielelezo 12; Kiambatisho D.1). Matokeo haya yanapendekeza uhamishaji wa maana kati ya lugha zaidi ya data zoezi lakini si sawa kama mafanikio ya IID.

Usahaulifu wa Ghafla Tunajumuisha Mchanganyiko wa Asia-Ulaya (§3.4) ili kupunguza usahaulifu wa ghafla kwenye lugha zisizo za Kiafrika. Kielelezo 8 kinaonyesha kuwa SFT bila data hii husababisha uharibifu mkubwa kwenye lugha za Asia na Ulaya, hasa chini ya MetricX (−86.0%). Kuongeza Mchanganyiko wetu wa Asia-Ulaya kunapunguza hii hadi −10.3% na pia kunapunguza uharibifu unaopimwa na COMET-22, SSA-COMET, na chrF++. Matokeo haya yanaonyesha kuwa data sambamba isiyo ya Kiafrika husaidia kuhifadhi uwezo mpana wa tafsiri ya lugha nyingi bila kudhoofisha utendaji wa Africa-IID; kwa hakika, tunaona uboreshaji mdogo kwenye jozi za Africa-IID (Kiambatisho C).

p09-02.png

Kielelezo 8: Usahaulifu wa ghafla kwenye lugha 38 za Asia na Ulaya. Vipau vinaonyesha mabadiliko ya asilimia kutoka msingi baada ya SFT, pamoja na/bila mchanganyiko.

## 6 Hitimisho

Tumeanzisha TranslatePsy-AfriSLM, uchunguzi wa kina wa uratibu wa data zoezi unaolenga kuboresha tafsiri ya mashine kwa lugha 19 za Kusini mwa Jangwa la Sahara. Matokeo yetu yanaongoza kwenye hitimisho kuu mbili: 1) Kuchanganya vipimo vingi vya QE na usawazishaji thabiti wa alama ya z̄, na kupima mifano katika mwelekeo sawa na mafunzo, hutoa uchujaji thabiti zaidi kuliko kutegemea kipimo chochote kimoja. Hii inaturuhusu kupunguza idadi ya vipashio msingi vya mafunzo kwa hadi 96% huku tukidumisha utendaji unaolingana, 2) Katika masafa ya vipashio msingi 1B–50B, data sintetiki iliyochujwa inatawala mpaka bora wa ubora na ufanisi wa Pareto, huku data ya programu huria ikionekana kujaa mapema kutokana na vikwazo vya ubora. Kwa kuzingatia uhaba wa sasa wa data sambamba ya programu huria ya ubora wa juu kwa MT ya lugha za Kiafrika, uzalishaji sintetiki uliochujwa unaonekana kuwa njia ya kivitendo zaidi ya kusonga mbele. Kwa kuongozwa na matokeo haya, tuliboresha modeli za SLM za TranslatePsy-AfriSLM kwenye data yetu ya ubora wa juu zaidi, zikizidi utendaji wa modeli kubwa zaidi, ikiwemo TranslateGemma-27B na Qwen3.5-122B-A10B, kwa vigezo vichache kama 0.8B. Tunatoa data yetu kama programu huria ili kusaidia kazi za baadaye za kufanya MT ya lugha za Kiafrika kuwa uwezo wa kawaida katika modeli za lugha nyingi.

## Mapungufu

Haja ya Tathmini ya Kibinadamu. Ugunduzi mmoja mashuhuri unaostahili uchunguzi wa baadaye ni changamoto ya kubainisha ubora kamili wa tafsiri kwa lugha za Afrika. Kwa kutumia wakadiriaji wa ubora wasiotegemea rejeleo kutoka kazi za awali, inaonekana kwamba data yetu ya TranslatePsy-AfriSLM inalinganishwa na jozi zilizotafsiriwa na binadamu kwa ubora lakini inakuja kwa wingi ambao ni mara nyingi zaidi. Bado, utendaji, kama unavyoonyeshwa na vipimo vya tathmini vinavyotegemea rejeleo (vilivyotolewa na familia za modeli sawa na QE) unapendekeza kwamba bado hatujafikia ubora wa tafsiri wa lugha za Ulaya na Asia. Kwa hiyo, kufanya juhudi za kuongeza data kwa wingi kwa kutumia zana zilizopo kunaweza kukumbana na vikwazo vya utendaji kamili visivyojulikana. Sababu za nyuma ya hili zinaweza tu kutatuliwa kwa kuchambua kila hatua katika mfuatano [ukusanyaji wa data na mafunzo ya modeli za QE, uwiano na uamuzi wa kibinadamu, ukusanyaji wa data na mafunzo ya modeli za tathmini, uwiano wao na ukweli halisi], kwa kutumia wafafanuzi wataalamu wa kibinadamu kutambua makosa yoyote yenye uwezo wa kujumlika katika hatua nyingi wakati wa uratibu wa data kwa kiwango kikubwa. Lengo mahususi la tathmini ya kibinadamu ni kuchunguza tofauti kati ya lugha zilizofunikwa na zisizofunikwa ndani ya wakadiriaji wa sasa wa QE. Ingawa sisi huchuja data zoezi katika jozi zote za lugha zilizotathminiwa katika kazi hii, wakadiriaji hawa walizoezwa tu katika kisehemu kidogo cha lugha hizo. Utafiti kuhusu athari za kuchuja lugha ambazo hazipo katika mafunzo ya QE ungekuwa mwelekeo wenye utambuzi kwa kazi ya baadaye.

## Taarifa ya Maadili

Utoaji leseni wa data Vyanzo vyote vya msingi ni programu huria na vinapatikana kwa umma chini ya leseni legevu za kutaja chanzo — ODC-By v1.0 (Fine Translations, MADLAD-400) na CC BY 4.0 (MaLA Corpus), pamoja na mikusanyiko inayoruhusu utafiti kutoka OPUS na WMT22. Mchanganyiko wa sintetiki wa TranslatePsy-AfriSLM utatolewa chini ya leseni ya CC-BY-NC 4.0, kwa ajili ya utafiti salama, halali, na unaoweza kurudiwa wa NLP wa rasilimali chache.

Uwakilishi wa lahaja Ufuatiliaji kamili wa lahaja haupatikani kwa korasi zetu zilizoratibiwa kwenye wavuti; modeli zinaweza kuakisi kupita kiasi miundo sanifu ya maandishi na kuwakilisha kidogo lahaja za kieneo au mapokeo simulizi. Tunashauri ukaguzi wa modeli zilizofunzwa kwa ajili ya unyeti wa kienyeji kabla ya kupelekwa.

Maudhui sintetiki Katika mchanganyiko wetu wa "programu huria", korasi ya Fine Translations ni sintetiki kabisa. Kwa sababu hazina kubwa za mtandao zinahusisha urejelezaji wa data, uchanganyaji, urudufishaji, na baadhi ya masahihisho na ufafanuzi unaotegemea LLM, sehemu isiyojulikana ya kikundi kidogo cha "programu huria" inapaswa kuchukuliwa kuwa angalau sintetiki kwa kiasi fulani. Mchanganyiko wa programu huria hautatolewa kwa sababu ya masuala ya leseni/chanzo.

## Maelezo

∗ Mchango sawa.

1 https://huggingface.co/collections/qvac/translatepsy-afrislm

2 https://huggingface.co/datasets/AfriNLP/AfriNLLB-train

3 https://huggingface.co/Masakhane/africomet-qe-stl-1.1

4 https://huggingface.co/McGill-NLP/ssa-comet-mtl - kulingana na Li et al. (2025), modeli hii inapata matokeo bora kuliko ssa-comet-qe.

5 https://huggingface.co/google/metricx-24-hybrid-xl-v2p6withoutreference.

6 Kumbuka: Vipimo hivi vinatumika kwa ukadiriaji wa ubora na tathmini inayotegemea rejeleo. Tunatumia majina hayo kwa kubadilishana kutegemea muktadha wa ndani.

7 Tumeacha modeli kubwa zilizobobea Kiafrika kama AfriqueLLM kama modeli za msingi kwa sababu TranslatePsy-AfriSLM inalenga SLM zenye utendaji wa juu zinazoweza kupelekwa kwenye vifaa vya gharama nafuu. AfriqueLLMs huanza na vigezo zaidi ya bilioni 4, hivyo gharama ya makisio inaweza kuwa kikwazo kwa watumiaji wetu wanaolengwa.

8 Africa-IID: Kiafrikana (afr), Kiamhara (amh), Kihausa (hau), Kiigbo (ibo), Kinyarwanda (kin), Lingala (lin), Kiganda (lug), Kimalagasi (plt/mlg), Kinyanja (nya), Kioromo (orm), Pijini ya Nigeria (pcm), Kishona (sna), Kisomali (som), Kisotho cha Kusini (sot), Kiswahili (swh/swa), Kitswana (tsn), Kiwolofu (wol), Kixhosa (xho), Kiyoruba (yor), Kizulu (zul); tazama https://en.wikipedia.org/wiki/ISO_639-3.

9 Africa-OOD: Pijini ya Nigeria (pcm), Kiarabu cha Sudani (apd), Kiakan (aka), Kitamazight (ber), Kituba (ktu), Kibambara (bam), Kisepedi (nso) na Kimoore (mos).

10 https://huggingface.co/Unbabel/wmt22-comet-da

11 https://huggingface.co/McGill-NLP/ssa-comet-mtl

12 https://huggingface.co/google/metricx-24-hybrid-xl-v2p6

13 SacreBLEU ikiwa na mpangilio wa herufi 6, mpangilio wa neno 2, beta 2, tathmini inayozingatia herufi kubwa na ndogo, nafasi nyeupe haijajumuishwa, na ulainishaji wa epsilon umezimwa

14 SacreBLEU ikitumia kigawanyaji cha Flores-200 na modeli yake ya SentencePiece

15 Katika kiambatisho, Jedwali la 21 linaonyesha alama za vipimo, na Jedwali la 22 majaribio ya umuhimu ya bootstrap yaliyooanishwa.

16 Rejea Kiambatisho A.5 kwa utayarishaji wa seti ya data.

17 Mchanganyiko bora wa sintetiki, ulioangaziwa katika Kielelezo cha 4 (juu kulia).

18 https://huggingface.co/collections/qvac/translatepsy-afrislm

19 Ugawanyaji wa hati na sentensi ulifanywa tu kwenye maandishi chanzi ya lugha moja yatakayotafsiriwa kwa ajili ya uzalishaji wa data sambamba sintetiki, kwa sababu mwalimu si sahihi/haundwi kwa ajili ya maandishi ya pembejeo yenye urefu wa aya.

20 https://huggingface.co/facebook/nllb-200-3.3B

21 https://github.com/OpenNMT/CTranslate2

22 Ukiondoa seti yetu ya tathmini (smolsent).

23 https://huggingface.co/datasets/google/smol

24 https://huggingface.co/datasets/Helsinki-NLP/opus-100

25 https://huggingface.co/Unbabel/wmt22-cometkiwi-da

26 Kiasia: sin, hin, ben, urd, fas, kaz, tur, zho, jpn, kor, vie, tha, ind, msa, fil.

27 Kizungu: fra, spa, ita, por, ron, ell, lit, lav, rus, ukr, pol, slk, hrv, ces, srp, bul, deu, swe, isl, dan, nld, hun, fin, est.

## Marejeo

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of the 18th Biennial Machine Translation Summit (Volume 1: Research Track), pages 61–75, Virtual. Association for Machine Translation in the Americas.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pretrained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022b. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 773–800, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, et al. 2025. Irokobench: A new benchmark for african languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757.

Jesujoba Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, et al. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27758–27794.

Elie Bakouch, Loubna Ben Allal, Anton Lozhkov, Nouamane Tazi, Lewis Tunstall, Carlos Miguel Patiño, Edward Beeching, Aymeric Roucher, Aksel Joonas Reedi, Quentin Gallouédec, Kashif Rasul, Nathan Habib, Clémentine Fourrier, Hynek Kydlicek, Guilherme Penedo, Hugo Larcher, Mathieu Morlon, Vaibhav Srivastav, Joshua Lochner, Xuan-Son Nguyen, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2025. SmolLM3: smol, multilingual, long-context reasoner. https://huggingface.co/blog/smollm3.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Koulako Moussa Doumbouya, Djibrila Diane, Solo Farabado Cissé, Edoardo Ferrante, Alessandro Guasoni, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, Muhammad Ravi Shulthan Habibi, Sina Ahmadi, Mingfei Lau, and Jonathan Eng. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages.

Daniel Deutsch, Eleftheria Briakou, Isaac Caswell, Mara Finkelstein, Rebecca Galor, Juraj Juraska, Geza Kovacs, Alison Lui, Ricardo Rei, Jason Riesa, Shruti Rijhwani, Parker Riley, Elizabeth Salesky, Firas Trabelsi, Stephanie Winkler, Biao Zhang, and Markus Freitag. 2025. WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects.

Peter Devine, Mardhiyah Sanni, Farid Adilazuarda, Julieta Gil Loizaga, and Barry Haddow. 2026. Kakugo: Distillation of low-resource languages into small language models.

Kadijatou Diallo, Jonathan Smith, Chinasa T Okolo, Dorcas Nyamwaya, Jonas Kgomo, and Richard Ngamita. 2025. Case studies of AI policy development in Africa. Data & Policy, 7:e15.

Ning Ding, Yulin Chen, Bokai Xu, Yujia Qin, Zhi Zheng, Shengding Hu, Zhiyuan Liu, Maosong Sun, and Bowen Zhou. 2023. Enhancing chat language models by scaling high-quality instructional conversations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 3029–3051, Singapore. Association for Computational Linguistics.

Chris Chinenye Emezue and Bonaventure F. P. Dossou. 2021. MMTAfrica: Multilingual machine translation for African languages. In Proceedings of the Sixth Conference on Machine Translation, pages 398–411, Online. Association for Computational Linguistics.

Mara Finkelstein, Isaac Caswell, Tobias Domhan, Jan-Thorsten Peter, Juraj Juraska, Parker Riley, Daniel Deutsch, Cole Dilanni, Colin Cherry, Eleftheria Briakou, et al. 2026. TranslateGemma technical report. arXiv preprint arXiv:2601.09012.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703, Online. Association for Computational Linguistics.

Alejandro Hernández-Cano, Alexander Hägele, Allen Hao Huang, Angelika Romanou, Antoni-Joan Solergibert, Barna Pasztor, Bettina Messmer, Dhia Garbaya, Eduard Frank Ďurech, Ido Hakimi, Juan García Giraldo, Mete Ismayilzada, Negar Foroutan, Skander Moalla, Tiancheng Chen, Vinko Sabolčec, Yixuan Xu, Michael Aerni, Badr AlKhamissi, Ines Altemir Marinas, Mohammad Hossein Amani, Matin Ansaripour, Ilia Badanin, Harold Benoit, Emanuela Boros, Nicholas Browning, Fabian Bösch, Maximilian Böther, Niklas Canova, Camille Challier, Clement Charmillot, Jonathan Coles, Jan Deriu, Arnout Devos, Lukas Drescher, Daniil Dzenhaliou, Maud Ehrmann, Dongyang Fan, Simin Fan, Silin Gao, Miguel Gila, María Grandury, Diba Hashemi, Alexander Hoyle, Jiaming Jiang, Mark Klein, Andrei Kucharavy, Anastasiia Kucherenko, Frederike Lübeck, Roman Machacek, Theofilos Manitaras, Andreas Marfurt, Kyle Matoba, Simon Matrenok, Henrique Mendoncça, Fawzi Roberto Mohamed, Syrielle Montariol, Luca Mouchel, Sven Najem-Meyer, Jingwei Ni, Gennaro Oliva, Matteo Pagliardini, Elia Palme, Andrei Panferov, Léo Paoletti, Marco Passerini, Ivan Pavlov, Auguste Poiroux, Kaustubh Ponkshe, Nathan Ranchin, Javi Rando, Mathieu Sauser, Jakhongir Saydaliev, Muhammad Ali Sayfiddinov, Marian Schneider, Stefano Schuppli, Marco Scialanga, Andrei Semenov, Kumar Shridhar, Raghav Singhal, Anna Sotnikova, Alexander Sternfeld, Ayush Kumar Tarun, Paul Teiletche, Jannis Vamvas, Xiaozhe Yao, Hao Zhao Alexander Ilic, Ana Klimovic, Andreas Krause, Caglar Gulcehre, David Rosenthal, Elliott Ash, Florian Tramèr, Joost VandeVondele, Livio Veraldi, Martin Rajman, Thomas Schulthess, Torsten Hoefler, Antoine Bosselut, Martin Jaggi, and Imanol Schlag. 2025. Apertus: Democratizing Open and Compliant LLMs for Global Language Environments. https://arxiv.org/abs/2509.14233.

Kahabi Ganka Isangula. 2025. Navigating barriers: Challenges and strategies for adopting artificial intelligence in qualitative research in low-income African contexts. Tanzania Journal of Health Research, 25(3):2048–2059.

Shaoxiong Ji, Zihao Li, Indraneil Paul, Jaakko Paavola, Peiqin Lin, Pinzhen Chen, Dayyán O'Brien, Hengyu Luo, Hinrich Schütze, Jörg Tiedemann, and Barry Haddow. 2024. EMMA-500: Enhancing massively multilingual adaptation of large language models. arXiv preprint 2409.17892.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431. Association for Computational Linguistics.

Juraj Juraska, Daniel Deutsch, Mara Finkelstein, and Markus Freitag. 2024. MetricX-24: The Google submission to the WMT 2024 metrics shared task.

In Proceedings of the Ninth Conference on Machine Translation, pages 492–504, Miami, Florida, USA. Association for Computational Linguistics.

Juraj Juraska, Mara Finkelstein, Daniel Deutsch, Aditya Siddhant, Mehdi Mirzazadeh, and Markus Freitag. 2023. MetricX-23: The Google Submission to the WMT 2023 Metrics Shared Task. In Proceedings of the Eighth Conference on Machine Translation, pages 756–767, Singapore. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Abdul Feroz Maluleke. 2025. AI adoption in African higher education: A systematic review of benefits and ethical implications. Interdisciplinary Journal of Education Research, 7(2):a05–a05.

Yasmin Moslem, Aman Kassahun Wassie, and Amanuel Gizachew Abebe. 2026. AfriNLLB: Efficient translation models for African languages. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 281–292, Rabat, Morocco. Association for Computational Linguistics.

Mayssaa Moukatib and Ahmed Ben Seddik. 2026. The the role of AI in translator training: Assessing AI's influence on translation education and professional training. International Journal of Linguistics and Translation Studies, 7(1):136–151.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ayele, Saif M Mohammad, and Meriem Beloucif. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

NVIDIA. 2024. Nemo curator: Gpu-accelerated data curation for training ai models.

Stella Chinelo Nwagbala, Francisca Nkiruka Ezeanokwasa, Raphael Nwachukwu, Ngozi Justina Uzodike, and Ogechukwu Pauline Nwosu. 2025. AI adoption and sustainability of SMES in Africa: Opportunities and challenges. International Journal of Science and Research Archive, 14(1):467–475.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz DIOP, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen H. Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Aremu Anuoluwapo, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amuok, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Team Olmo, Allyson Ettinger, Amanda Bertsch, Bailey Kuehl, David Graham, David Heineman, Dirk Groeneveld, Faeze Brahman, Finbarr Timbers, Hamish Ivison, Jacob Morrison, Jake Poznanski, Kyle Lo, Luca Soldaini, Matt Jordan, Mayee Chen, Michael Noukhovitch, Nathan Lambert, Pete Walsh, Pradeep Dasigi, Robert Berry, Saumya Malik, Saurabh Shah, Scott Geng, Shane Arora, Shashank Gupta, Taira Anderson, Teng Xiao, Tyler Murray, Tyler Romero, Victoria Graf, Akari Asai, Akshita Bhagia, Alexander Wettig, Alisa Liu, Aman Rangapur, Chloe Anastasiades, Costa Huang, Dustin Schwenk, Harsh Trivedi, Ian Magnusson, Jaron Lochner, Jiacheng Liu, Lester James V. Miranda, Maarten Sap, Malia Morgan, Michael Schmitz, Michal Guerquin, Michael Wilson, Regan Huff, Ronan Le Bras, Rui Xin, Rulin Shao, Sam Skjonsberg, Shannon Zejiang Shen, Shuyue Stella Li, Tucker Wilde, Valentina Pyatkin, Will Merrill, Yapei Chang, Yuling Gu, Zhiyuan Zeng, Ashish Sabharwal, Luke Zettlemoyer, Pang Wei Koh, Ali Farhadi, Noah A. Smith, and Hannaneh Hajishirzi. 2025. Olmo 3.

Mich-Seth Owusu. 2025. Afri code datasets collection.

A collection of datasets featuring coding conversations translated into 55 African languages.

Guilherme Penedo, Hynek Kydlíček, Amir Hossein Kargaran, and Leandro von Werra. 2026. Finetranslations. https://huggingface.co/datasets/HuggingFaceFW/finetranslations.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Ricardo Rei, José G. C. de Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André F. T. Martins. 2022a. COMET-22: Unbabel-IST 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Ricardo Rei, Marcos Treviso, Nuno M. Guerreiro, Chrysoula Zerva, Ana C Farinha, Christine Maroti, José G. C. de Souza, Taisiya Glushkova, Duarte Alves, Luisa Coheur, Alon Lavie, and André F. T. Martins. 2022b. CometKiwi: IST-unbabel 2022 submission for the quality estimation shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 634–645, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Nipun Sadvilkar and Mark Neumann. 2020. PySBD: Pragmatic sentence boundary disambiguation. In Proceedings of Second Workshop for NLP Open Source Software (NLP-OSS), pages 110–114, Online. Association for Computational Linguistics.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. 2024. Aya dataset: An open-access collection for multilingual instruction tuning.

Samuel Ssemugabi. 2025. The role of AI in modern language translation and its societal applications: A systematic literature review. In Southern African Conference for Artificial Intelligence Research, pages 390–404, Cham. Springer.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv: 2207.04672.

Qwen Team. 2026. Qwen3.5: Accelerating productivity with native multimodal agents.

The Omnilingual MT Team, Belen Alastruey, Niyati Bafna, Andrea Caciolai, Kevin Heffernan, Artyom Kozhevnikov, Christophe Ropers, Eduardo Sánchez, Charles-Eric Saint-James, Ioannis Tsiamas, Chierh Cheng, Joe Chuang, Paul-Ambroise Duquenne, Mark Duppenthaler, Nate Ekberg, Cynthia Gao, Pere Lluís Huguet Cabot, João Maria Janeiro, Jean Maillard, Gabriel Mejia Gonzalez, Holger Schwenk, Edan Toledo, Arina Turkatenko, Albert Ventayol-Boada, Rashel Moritz, Alexandre Mourachko, Surya Parimi, Mary Williamson, Shireen Yates, David Dale, and Marta R. Costa-jussà. 2026. Omnilingual MT: Machine translation for 1,600 languages.

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214–2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2026. AfriMTEB and AfriE5: Benchmarking and adapting text embedding models for African languages. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3697–3717, Rabat, Morocco. Association for Computational Linguistics.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Hao Yu, Tianyi Xu, Michael A Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pre-training for African languages. arXiv preprint arXiv:2601.06395.

Biao Zhang, Philip Williams, Ivan Titov, and Rico Sennrich. 2020. Improving massively multilingual neural machine translation and zero-shot translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1628–1639, Online. Association for Computational Linguistics.

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-MT technical report. arXiv preprint arXiv:2509.05209.

## A Kiambatisho

## A.1 Michanganyiko Sintetiki na ya Programu Huria

Korasi zinazounda mchanganyiko huu zimeelezwa katika §3.1. Hapa, tunatoa maelezo zaidi ya hatua za uchakataji na takwimu za data. Hatua za uchakataji awali (hadi uondoaji uchafuzi) zilitekelezwa kwa NeMo Curator (NVIDIA, 2024). Katika Jedwali 5 na 6, "Clean" inamaanisha kabla ya uondoaji nakala rudufu, "Preproc" baada ya uondoaji uchafuzi, "Filtered" baada ya uchujaji wa QE, na "Bidir." baada ya upanuzi wa pande mbili.

## Hatua za usindikaji:

1. Kugawanya hati: imegawanya hati katika aya (kugawanya kwenye mistari mipya).

2. Usafishaji: iliondoa vibaki vya Unicode, mistari mipya ya ziada, alama, na URL.

3. Utambulisho wa lugha: kupitia AfroLID (Adebara et al., 2022) kwa lugha za Afrika na FastText (Joulin et al., 2017) kwa lugha ya Kiingereza.

4. Ugawaji wa Sentensi: ulifanywa kwa kutumia pySBD (Sadvilkar na Neumann, 2020).

5. Kuchuja: kuondolewa maudhui yasiyo ya herufi au tarakimu na maandishi ya kurudiarudia.

6. Uondoaji nakala rudufu: kwa ulinganishaji halisi na wa makadirio.

7. Usafishaji wa Seti ya Tathmini: sentensi zinazofanana na seti zetu za majaribio zimeondolewa (§A.6).

8. Uzalishaji wa Data Sanisi Data ya lugha moja (§3.1) ilitafsiriwa kwa modeli ya NLLB-3.3B, ikasimbuliwa kwa dekoda ya c-translate2 kwa ukwantishaji wa "int8_float16" na ukubwa wa boriti 3. Tulitupilia mbali modeli ya 54B MoE kwa sababu usanifu wa MoE hautumikiwi na visimbuaji vya haraka.

9. Ukadiriaji Ubora (QE): Kwa data ya programu huria, ingizo kwa hatua ya QE ni matini sambamba iliyochakatwa awali. Kwa data sintetiki, ni matini chanzi ya lugha moja iliyochakatwa awali pamoja na tafsiri yake. Kwa kila jozi, alama za MetricX, AfriCOMET, SSA-COMET na z-score zilihesabiwa katika mwelekeo wa chanzo-lengo na lengo-chanzo. Uchujaji uliopangiliwa ulitekelezwa (§3.2), na jozi zenye alama-z chini ya kizingiti zilitupiliwa mbali.

p15-01.png

Jedwali 5: Mchanganyiko wa Programu Huria (idadi za mistari katika maelfu).

## A.2 Mchanganyiko wa Binadamu

Tulikusanya sentensi sambamba 352,582 zilizotafsiriwa na binadamu, zenye ubora wa juu zinazolenga lugha za Afrika kutoka AfriDOC-MT (Alabi et al., 2025) na SMOL (Caswell et al., 2025). Jedwali la 9 linafupisha takwimu za jumla. Kikundi kidogo cha SmolDoc cha SMOL kiligeuzwa kuwa jozi za kiwango cha sentensi.

## Hatua za Uchakataji:

1. Upanuzi wa pande mbili: Pande zote mbili (eng→xx na xx→eng) zilitumika kwa mafunzo.

2. Uondoaji nakala rudufu kamili wa jumla: Jozi zinazofanana ziliondolewa.

3. Usafishaji wa seti ya tathmini: Sentensi zilizofanana na data yetu ya tathmini ziliondolewa.

4. Uondoaji nakala rudufu takriban wa jumla: MinHash ilitumika kuondoa mifano inayofanana.

p15-02.png

Jedwali la 9: Muhtasari wa uchujaji wa tafsiri za binadamu.

## A.3 Mchanganyiko wa Maelekezo

Mchanganyiko wa Afri-Instruct Seti hii ya data ni mchanganyiko tofauti wa data ya maelekezo ya wazi iliyokusanywa kutoka seti 11 za data za HuggingFace zinazopatikana kwa umma (Singh et al., 2024; Taori et al., 2023; Devine et al., 2026; Owusu, 2025; Muhammad et al., 2023; Adelani et al., 2023; Ogundepo et al., 2023; Adelani et al., 2025; Ojo et al., 2025; Hasan et al., 2021; Ding et al., 2023). Jedwali la 10 linatoa muhtasari wa kila chanzo cha data. Mchanganyiko wa mwisho una mifano 2,306,800 iliyoundwa kudumisha/kupanua uwezo muhimu wa kufuata maelekezo kwa MT ya lugha za Kiafrika, k.m. maelekezo ya wazi na data ya mazungumzo, ambayo inachangia mifano 1,553,944 (67.36%), ikifuatiwa na data ya usaidizi wa msimbo yenye mifano 521,389 (22.60%). Sehemu ndogo zaidi zinatoka kwa uainishaji na kazi nyingine za utabiri zilizopangwa zenye mifano 123,448 (5.35%), ufupishaji na uzalishaji wa vichwa vya habari zenye mifano 74,581 (3.23%), na kujibu maswali pamoja na QA kati ya lugha zenye mifano 33,438 (1.45%).

p16-01.png

Jedwali la 6: Mchanganyiko-Sintetiki: yaani data zoezi ya TranslatePsy-AfriSLM kwa lugha (idadi ya mistari katika maelfu).

p16-02.png

Jedwali la 7: Ubora wa tafsiri kwa vipimo vya QE kimoja kimoja dhidi ya vilivyounganishwa kwenye seti ya majaribio ya Flores-200.

p16-03.png

Jedwali la 8: Ubora wa tafsiri kwa vipimo vya QE kimoja kimoja dhidi ya vilivyounganishwa kwenye seti ya majaribio ya Smol.

## Hatua za Uchakataji:

1. Usanifishaji wa umbizo: Kila seti ya data ilibadilishwa kuwa umbizo la mazungumzo ya zamu nyingi lenye majukumu ya mfumo, mtumiaji, na msaidizi. Maingizo ya mfumo yanayofaa yaliongezwa (k.m., "You are a sentiment classifier" kwa AfriSenti, "You are a summarization assistant" kwa XLSum), n.k.

2. Uchujaji wa ubora: Sampuli zenye ujumbe mtupu wa mtumiaji au msaidizi ziliondolewa.

3. Upanuzi wa kazi: AfriQA ilipanuliwa kuwa aina tatu za kazi: jozi za tafsiri ya mashine, QA ya lugha moja, na QA kati ya lugha, na hivyo kuongeza mara tatu idadi yake ya sampuli halisi.

4. Sampuli: Kwa seti za data za Afri-Code, upeo wa sampuli 30,000 kwa kila lugha zilichukuliwa kwa nasibu ili kupunguza marudio.

p16-04.png

Jedwali la 10: Vyanzo vya data kwa mchanganyiko wa data ya Afri-Instruct.

Mchanganyiko wa General-Instruct: Mifano ya ziada ya mafunzo ya kufuata maelekezo (inayozingatia zaidi Kiingereza) inatoka kwenye seti mbili za data za umma za HuggingFace: smoltalk2, data ya baada ya mafunzo ya SmolLM3 (Bakouch et al., 2025) na Dolci-Instruct, data ya uboreshaji inayosimamiwa ya OLMO-3 (Olmo et al., 2025). Jedwali la 11 linatoa muhtasari wa kila chanzo cha data. Uondoaji rudufu kamili uliondoa mifano 85,982. Kutokana na kutojumuishwa kwa data ya hoja katika mafunzo ya TranslatePsy-AfriSLM, haihifadhi uwezo wa 'kufikiri' wa modeli yake msingi.

## Hatua za Uchakataji:

1. Usanifishaji wa muundo: Seti za data zilibadilishwa kuwa muundo wa mazungumzo uliounganishwa. Ingizo la mfumo ("You are a helpful assistant.") liliongezwa kwenye mazungumzo kutoka Dolci-Instruct.

2. Uondoshaji wa nakala zinazofanana kabisa: Mifano inayofanana kabisa iliondolewa.

p17-01.png

Jedwali la 11: Vyanzo vya data kwa mchanganyiko wa General Instruct.

## A.4 Mchanganyiko wa Asia na Ulaya

Ili kupunguza usahaulifu wa ghafla, tulijumuisha uteuzi mpana wa lugha 38 zenye rasilimali za kati hadi juu kutoka OPUS-100 (Zhang et al., 2020; Tiedemann, 2012). Seti ya data ya mwisho inajumuisha sentensi sambamba 24,114,303. Tunatumia tu jozi za en → xx kwani mwelekeo wa xx → en ni thabiti kwa uboreshaji wa lugha za Kiafrika kwa kiwango kikubwa. Kujumuisha data hii kuna athari ndogo kwa ubora wa tafsiri ya lugha za Kiafrika, huku ikicheza jukumu muhimu katika kuhifadhi utendaji wa lugha za Asia na Ulaya (Kiambatisho C). Jedwali la 12 linatoa muhtasari wa jumla huku Jedwali la 13 likitoa muhtasari wa takwimu za kila lugha.

## Hatua za Uchakataji:

1. Uchujaji wa ubora: Sampuli zilichujwa ili kubaki zile zenye wastani wa alama ya COMET ya pande mbili (Rei et al., 2022b) ≥ 0.6.

2. Uondoaji nakala rudufu wa makadirio: MinHash ilitumika kwa kutumia vibali 128 na ulinganifu wa Jaccard wa 0.8 kwenye herufi 4-gramu.

3. Usafishaji wa seti ya tathmini: Sentensi zinazofanana na seti zetu za tathmini ziliondolewa.

4. Uondoaji nakala rudufu wa jumla wa kukadiria: uondoaji nakala rudufu wa BPE-unigram MinHash (vibali 256, kizingiti cha Jaccard 0.8) ulitumika kwa jumla ili kuondoa mifano inayofanana.

## A.5 AfriNLLB

Tunatumia tu usafishaji wa data ya majaribio na upunguzaji nakala rudufu kwa makadirio kidogo, angalia Jedwali la 14.

p17-02.png

Jedwali la 12: Muhtasari wa uchujaji kwa mchanganyiko wa Ulaya/Asia.

p17-03.png

Jedwali la 13: Takwimu za lugha kwa data ya Asia-Ulaya.

## Hatua za Uchakataji:

1. Uondoaji nakala rudufu wa makadirio: MinHash ilitumika kwa kutumia vibali 128 na ulinganifu wa Jaccard wa 0.8 kwenye herufi 4-gramu.

2. Usafishaji wa seti ya tathmini: Sentensi zinazofanana na seti zetu za tathmini ziliondolewa.

p17-04.png

Jedwali la 14: Hatua za uchakataji wa awali za AfriNLLB.

## A.6 Usafishaji wa Data

Kama sehemu muhimu ya hatua zetu za uchakataji wa awali, tunasafisha data zoezi dhidi ya sentensi zote za tathmini, lugha na migawanyo ya seti ya data, inayojumlisha zaidi ya sentensi 850K. Tulitumia upunguzaji nakala rudufu wa BPE-unigram (Qwen3.5) MinHash (LSH) wenye kizingiti cha ufanano wa Jaccard cha 0.9 ili kuchuja data zoezi kwa kiwango cha sentensi binafsi badala ya kiwango cha jozi kwa utambuzi wa kina zaidi iwezekanavyo.

## B Mpangilio wa Ziada wa Majaribio

## B.1 Ingizo la Tafsiri

Mifano ya mafunzo na tathmini iliundwa kama inavyoonyeshwa kwenye Kielelezo 9 ambapo SOURCE_LANG na TARGET_LANG huashiria majina ya lugha chanzi na lugha lengwa huku SOURCE_TEXT na TARGET_TEXT zikiwakilisha matini za ingizo/matokeo katika kila lugha, mtawalia. Hatimaye, kiolezo cha mazungumzo mahususi kwa modeli kilitumika.

p18-patch01.png

Kielelezo 9: Kiolezo cha ingizo la mafunzo na tathmini.

p18-01.png

Jedwali 15: Usanidi wa udokezaji na usimbuaji kwa kila familia ya msingi.

## B.2 Uingizaji na Usimbuaji wa Msingi

Tunatumia usanidi wa uingizaji na usimbuaji unaofaa kwa modeli badala ya mpangilio mmoja kwa mifumo yote (Jedwali 15). LLM za jumla zilizorekebishwa kwa maelekezo, zikiwemo zetu, hutumia violezo vyao asili vya mazungumzo huku fikra zikiwa zimezimwa na ingizo la tafsiri kwenye Kielelezo 9, huku modeli maalumu za tafsiri zikifuata miundo yao husika ya uingizaji na usimbuaji. Maingizo hayakujumuisha mifano michache, isipokuwa kwa modeli za AfriqueLLM, ambazo ni modeli msingi na zinapendekeza kwa uwazi kutumia mifano 5 katika maelekezo yake. Katika hali hii, mifano ilichaguliwa kwa nasibu kutoka kwa mgawanyo wa dev wa Flores-200 (ule uliotumika kwa tathmini ni devtest). Tunatathmini unyeti wa matokeo makuu kwa chaguo mbadala za uingizaji na usimbuaji katika Kiambatisho E.1.

## B.3 Vigezo vya Juu vya Mafunzo

Uboreshaji. Uboreshaji kamili hutumia kiwango cha juu cha ujifunzaji cha 1.25 × 10<sup>−5</sup>; AdamW iliyounganishwa, ratiba ya mstari yenye upashaji joto wa awali wa 1%, upunguzaji wa mwinuko kwa 1.0, na uhifadhi wa mwinuko, kwa ukubwa wa kundi la kimataifa la 256.

Uumbizaji wa data. Sampuli zote za mafunzo kwanza hubadilishwa kuwa muundo wa ingizo la tafsiri ulioonyeshwa kwenye Mchoro 9, na kisha hufungwa kwa kiolezo cha mazungumzo mahususi kwa modeli. Mfuatano unaozidi vipashio msingi 2,048 huchujwa, na sampuli zilizobaki hupakizwa kwa kutumia best-fit decreasing.

Miundombinu. Majaribio yote yanatumia PyTorch, HuggingFace Transformers, TRL, na DeepSpeed ZeRO-2 katika bfloat16 kwenye GPU 32 za NVIDIA H100.

## C Uchambuzi wa Usahaulifu wa Ghafla

Tunachambua zaidi iwapo Mchanganyiko wa Asia-Ulaya unapunguza usahaulifu wa ghafla kwa lugha zisizo za Kiafrika bila kuathiri utendaji wa MT wa lugha za Kiafrika. Mchanganyiko huo una data sambamba ya pande mbili kati ya Kiingereza na lugha zisizo za Kiafrika, ukijumuisha vikundi vya lugha za Asia na Ulaya.

Kielelezo cha 10 kinaonyesha kuwa uboreshaji bila Mchanganyiko wa Asia-Ulaya unaharibu kwa kiasi kikubwa utendaji kwenye jozi za lugha za Asia na Ulaya, ikionyesha usahaulifu wa ghafla nje ya usambazaji wa mafunzo ya lugha za Kiafrika. Kuongeza mchanganyiko huo kunapunguza mara kwa mara uharibifu huu katika vipimo vyote na vikundi vyote viwili vya lugha. Kwa mfano, kushuka kwa MetricX-24 kunapunguzwa kutoka −95.1% hadi −16.8% kwa lugha za Asia na kutoka −81.0% hadi −6.7% kwa lugha za Ulaya. Uhifadhi huu hauji kwa gharama ya utendaji wa Africa-IID: modeli zilizo na na zisizo na Mchanganyiko wa Asia-Ulaya zinafikia mafanikio karibu yanayofanana kwenye jozi za lugha za Kiafrika katika vipimo vyote. Kwa hivyo tunahifadhi Mchanganyiko wa Asia-Ulaya katika kichocheo cha mwisho cha TranslatePsy-AfriSLM, si ili kuboresha MT ya lugha za Kiafrika moja kwa moja, bali ili kuhifadhi tafsiri pana ya lugha nyingi huku tukidumisha mafanikio kwenye kundi la Africa-IID.

## D Matokeo ya ziada

## D.1 Uchambuzi wa Utendaji kwa Kila Lugha

Africa-IID Kielelezo 11 kinaonyesha matokeo kwa kila lugha kwenye kigezo cha Africa-IID BOUQuET, kikikokotoa wastani wa alama katika mielekeo yote ya eng-xx na xx-eng. TranslatePsy-AfriSLM-2B inaboresha kwa uthabiti juu ya msingi wa Qwen3.5-2B katika lugha zote 19 za ndani ya usambazaji na vipimo vyote vinne vya tathmini. Mafanikio makubwa zaidi yanaonekana kwa lugha zenye msingi wa chini kama vile Oromo, Malagasy, Lingala, Tswana, na Zulu, huku Afrikaans ikionyesha mafanikio madogo kutokana na msingi wake imara zaidi.

p19-01.png

Kielelezo 10: Athari za Mchanganyiko wa Asia na Ulaya kwenye usahaulifu wa ghafla na utendaji wa Africa-IID. Pau zinaonyesha mabadiliko ya asilimia kutoka msingi wa Qwen3.5-2B baada ya SFT. Mchanganyiko wa Asia na Ulaya unapunguza kwa kiasi kikubwa uharibifu kwenye jozi za lugha za Asia na Ulaya huku ukihifadhi mafanikio yanayokaribia kufanana kwenye jozi za Africa-IID.

p19-02.png

Jedwali 16: Ufunikaji wa lugha za AFRICA-OOD kwa seti ya tathmini. Idadi ya mielekeo inahesabu mielekeo yote ya eng-to-xx na xx-to-eng.

Africa-OOD Kielelezo 12 kinaripoti matokeo kwa lugha za Africa-OOD zilizoachwa nje ya uboreshaji. Kwa sababu Flores-200, BOUQuET, na Smol hushughulikia vikundi vidogo tofauti vya lugha za OOD, alama hukokotolewa wastani kwa pande zote mbili na seti za tathmini zilizopo, kama ilivyofupishwa katika Jedwali la 16. Ingawa lugha za OOD hazijashirikishwa kwenye uboreshaji, TranslatePsy-AfriSLM-2B bado inaboresha utendaji kwa jumla, ikidokeza uhamishaji wa maana zaidi ya lugha zilizoonekana wakati wa mafunzo ya baadae. Mafanikio makubwa zaidi yanaonekana kwa Sepedi, Bambara, Akan, na Mooré, huku maboresho yakiwa madogo na yenye tofauti zaidi kuliko katika mpangilio wa IID, pamoja na kurudi nyuma kwa baadhi ya vipimo mahususi kwa Pijini ya Nigeria, Kiarabu cha Sudani, na Tamazight.

## D.2 Tafsiri ya Kiafrika-kwa-Kiafrika bila Mfano

Data zoezi letu linajumuisha jozi sintetiki za Kiingereza↔lugha ya Kiafrika (en↔xx) pekee; kwa hivyo, mielekeo ya tafsiri ya moja kwa moja kutoka lugha ya Kiafrika hadi lugha ya Kiafrika (xx→yy) haionwi kamwe wakati wa mafunzo. Tunatathmini kama maboresho yaliyopatikana kutoka kwa mkondo wetu wa mafunzo yanahamishwa hadi kwenye mielekeo hii isiyoonekana, mpangilio muhimu wa tafsiri ambao haujahudumiwa vya kutosha.

Tunatathmini kwenye BOUQuET kwa mielekeo yote 20 iliyopangwa (5×4) miongoni mwa lugha tano za Kiafrika zenye rasilimali nyingi: Kiswahili (swh), Kihausa (hau), Kiyoruba (yor), Kizulu (zul), na Kiamhara (amh). Jedwali la 18 linaripoti matokeo yaliyokokotolewa wastani katika mielekeo 20, huku Jedwali la 19 likitoa alama za SSA-COMET kwa kila mwelekeo kwa TranslatePsy-AfriSLM-4B.

Licha ya kutokuwa na jozi za mafunzo za moja kwa moja za lugha za Kiafrika hadi Kiafrika, TranslatePsy-AfriSLM-4B inafikia utendaji bora wa jumla katika metriki zote nne, ikivipita vilinganishi imara zaidi katika LLM za madhumuni ya jumla, modeli maalum za tafsiri, na modeli zilizobobea katika lugha za Kiafrika. Matokeo haya yanapendekeza kwamba mafanikio kutoka kwa mkondo wetu wa mafunzo yanahamishwa zaidi ya mielekeo ya en↔xx iliyoonekana wakati wa mafunzo hadi mielekeo isiyoonekana ya tafsiri ya lugha za Kiafrika hadi Kiafrika.

## E Tathmini ya Ziada na Uthabiti

## E.1 Unyeti wa Ingizo na Usimbuaji

Ili kutathmini kama ulinganisho wetu wa vilinganishi ni nyeti kwa chaguo za udokezaji au usimbuaji, tunatathmini vibadala vitatu kila moja kwa Qwen3.5-27B na TranslateGemma-27B kwenye jozi 10 za lugha za SSA za Flores-200 (Jedwali 20). Kwa Qwen3.5-27B, tunalinganisha ingizo chaguo-msingi na vibadala vya kiwango cha chini na vilivyoundwa. Kwa TranslateGemma-27B, tunalinganisha usanidi rasmi wa greedy na sampuli na ingizo la jumla la kukamilisha-wazi bila kiolezo cha mazungumzo. Katika vibadala hivi, tofauti za juu zaidi ni 0.2 COMET-22, 0.7 SSA-COMET, 0.19 MetricX, na 1.4 chrF++. Muhimu zaidi, mpangilio wa jedwali kuu haubadiliki, na TranslateGemma-27B inasalia kuwa miongoni mwa vilinganishi imara zaidi katika mipangilio yote iliyojaribiwa. Matokeo haya yanaonyesha kwamba vilinganishi vyetu vya msingi ni imara kwa tofauti za udokezaji na usimbuaji zinazozingatiwa hapa.

p20-01.png

Jedwali la 17: Thamani za kizingiti na hesabu za vipashio msingi vya mafunzo kwa kila chanzo cha data, usanidi, na kiwango cha uchujaji (kwa seti za data zilizochorwa kwenye Mchoro wa 4). Kwa kuwa kizingiti kinaweza kutofautiana kulingana na mchanganyiko wa data na mwelekeo wa lugha, na topN hubadilisha kizingiti tendaji, thamani iliyoonyeshwa ni wastani uliopimwa kwa idadi ya jozi za mifano katika kila kizingiti halisi. Usanidi uliokolezwa wino unaonyesha mchanganyiko wa data wa TranslatePsy-AfriSLM uliotumika kwa mafunzo ya mwisho.

p20-02.png

Jedwali la 18: Matokeo ya tafsiri ya lugha za Kiafrika kwenda Kiafrika kwenye BOUQuET, yaliyokokotolewa wastani katika mielekeo yote 20 kati ya lugha kuu tano zenye rasilimali nyingi zaidi (swh, hau, yor, zul, amh). Hakuna hata moja ya mielekeo hii ya xx→yy inayoonekana kwenye mafunzo (zero-shot). Bora zaidi kwa kila safu wima iko katika herufi nzito.

## E.2 Umuhimu wa Takwimu (Bootstrap)

Tunatathmini umuhimu wa kitakwimu kwa kutumia uwekaji sampuli upya wa bootstrap uliooanishwa juu ya jozi za sentensi. Kwa kila jozi ya modeli, seti ya data, na kipimo, tunaoanisha mielekeo ya kawaida ya tafsiri, tunaoanisha alama za kiwango cha sentensi, na kuchukua sampuli za bootstrap B = 10,000 kwa kurejesha. Tunaripoti ∆ kama tofauti ya wastani ya alama na kukokotoa p kama sehemu ya sampuli za bootstrap ambazo haziungi mkono mwelekeo uliozingatiwa wa uboreshaji. Kwa MetricX, alama za chini ni bora; kwa vipimo vingine vyote, alama za juu ni bora.

p20-03.png

Jedwali 19: SSA-COMET ya kila mwelekeo (↑) kwa TranslatePsy-AfriSLM-4B kwenye tafsiri ya lugha ya Kiafrika hadi Kiafrika ya BOUQuET. Safu ni chanzo, safu wima ni lugha lengwa; modeli haijafunzwa kamwe kwenye jozi yoyote ya xx→yy.

p20-04.png

Jedwali 20: Unyeti kwa vibadala vya ingizo/usimbuaji kwenye jozi 10 za Flores-200 SSA. Mpangilio wa jedwali kuu haujabadilika katika mipangilio yote.

Jedwali 23 linaonyesha kuwa mpangilio mkuu wa ubora ni thabiti sana katika vigezo linganishi na vipimo. TranslatePsy-AfriSLM-0.8B inaizidi kwa kiasi kikubwa Qwen3.5-122B ya madhumuni ya jumla iliyo kubwa zaidi kwenye SSA-COMET, MetricX, na chrF++, na inabaki na ushindani kwenye COMET-22. Pia inaizidi mara kwa mara TranslateGemma-27B na AfriqueGemma-12B katika mipangilio yote iliyoripotiwa. Dhidi ya NLLB, TranslatePsy-AfriSLM-0.8B ina ushindani lakini ina matokeo mchanganyiko, ilhali TranslatePsy-AfriSLM-2B inaizidi kwa kiasi kikubwa NLLB-1.3B na NLLB-3.3B katika kila mchanganyiko wa kigezo–kipimo. Ndani ya familia ya TranslatePsy-AfriSLM, kuongeza kutoka 0.8B hadi 2B na kutoka 2B hadi 4B kunatoa mafanikio ya kimonotoniki na yenye umuhimu wa kitakwimu. Kwa ujumla, matokeo ya bootstrap yanathibitisha kuwa maboresho yaliyozingatiwa ni thabiti chini ya uwekaji sampuli upya wa jozi katika kiwango cha sentensi badala ya kusukumwa na kelele za tathmini.

p21-01.png

Jedwali 21: Ubora wa tafsiri kwa kutumia QE binafsi dhidi ya QE iliyounganishwa kwa tafsiri ya Kiingereza–lugha za Kiafrika.

p21-02.png

Jedwali 22: Majaribio ya umuhimu wa jozi kwa uondoaji vipengele wa metriki ya QE (B = 10,000). ∆ ni z̄ kutoa kichujio binafsi. Bluu/nyekundu inaashiria utendaji bora/mbaya zaidi wa z̄ (chini ni bora kwa MetricX); herufi nzito inaashiria p ≥ 0.05.

## E.3 Uthabiti wa Uteuzi wa Metriki ya QE

Tunatumia utaratibu uleule wa bootstrap wa jozi kwa uondoaji vipengele wa kichujio cha QE katika §5.1 na Jedwali 21, tukilinganisha kichujio cha z̄ kilichounganishwa dhidi ya kila mkadiriaji binafsi (SSA-COMET, AfriCOMET, na MetricX) kwenye BOUQuET, Flores-200, na Smol (Jedwali 22). Kati ya ulinganisho 36, 34 (94.4%) hufikia p < 0.05 (BOUQuET 12/12, Flores-200 na Smol 11/12). Hata hivyo, tofauti kamili za alama hubaki ndogo: |∆| ≤ 0.006 kwenye COMET-22, ≤ 0.013 kwenye SSA-COMET, ≤ 0.37 kwenye MetricX, na ≤ 0.5 kwenye chrF++. Kwa B = 10,000 na maelfu ya jozi za sentensi, hata tofauti ndogo zinaweza kutambulika kitakwimu; kwa hivyo majaribio yanaonyesha hasa uthabiti wa tofauti zilizozingatiwa katika sampuli upya.

Matokeo makuu ni uthabiti badala ya utawala sawa. Vichujio vya metriki moja kwa ujumla hufanya vizuri zaidi kwenye tathmini yao inayolingana lakini vinaweza kupoteza nafasi kwa vingine. Kinyume chake, z̄ inabaki kuwa na ushindani thabiti katika metriki, seti za majaribio, na mielekeo ya tafsiri bila upungufu mkubwa kwenye metriki yoyote moja. Kwa hivyo tunachagua z̄ kama chaguo thabiti chini ya tathmini tofauti badala ya kama kikadiriaji bora zaidi kwa usawa.

## E.4 Tathmini ya LLM-kama-Jaji

Mpangilio wa ubora wa kiwango cha sentensi kati ya TranslatePsy-AfriSLM-2B, NLLB-3.3B, na TranslateGemma-27B uliamuliwa kwa kutumia mfumo wa pointi kulingana na upatanifu wa watathmini. Kwa kila ulinganisho wa jozi, modeli ilipokea pointi 2 kwa ushindi wa kauli moja (majaji wote walipendelea modeli), pointi 1 kwa uamuzi uliogawanyika (majaji hawakukubaliana), na pointi 0 kwa kushindwa. Kwa hivyo, kila modeli inaweza kupata hadi pointi 4 kwa kila sentensi, ikiruhusu uwezekano wa sare. Kielelezo 13 kinawasilisha uchanganuzi wa ngazi ya lugha wa mpangilio huu wa ubora wa LLM-kama-jaji.

p22-01.png

Jedwali 23: Majaribio ya umuhimu ya bootstrap yaliyooanishwa (B = 10,000). ∆ = tofauti ya alama (zetu − msingi). Ulinganisho wa msingi hutumia modeli za 0.8B. ∆ ya bluu = zetu bora; nyekundu = zetu mbaya zaidi (MetricX: chini ni bora, ∆ hasi ni bluu).

p23-01.png

Kielelezo 11: Matokeo ya AFRICA-IID BOUQuET. Alama za kila lugha kwa lugha 19 lengwa za Afrika kwenye BOUQuET, zikilinganisha Qwen3.5-2B na TranslatePsy-AfriSLM-2B kwa vipimo vinne vya tathmini. Alama zinakokotolewa wastani kwa pande zote mbili za tafsiri inapopatikana. ∆ = alama za TranslatePsy-AfriSLM-2B − alama za modeli ya msingi.

p24-01.png

Kielelezo 12: Matokeo ya AFRICA-OOD kwa vipimo vyote vya tathmini. Alama za kila lugha kwa lugha za Afrika zilizotengwa, zikilinganisha Qwen3.5-2B na TranslatePsy-AfriSLM-2B. Alama zinakokotolewa wastani kwa pande zote mbili za tafsiri na kwa seti za tathmini zilizopo miongoni mwa Flores-200, BOUQuET, na Smol; ufunikaji wa lugha hutofautiana kwa seti ya tathmini kama inavyoonyeshwa kwenye Jedwali 16. ∆ = alama za TranslatePsy-AfriSLM-2B − alama za modeli ya msingi.

p25-01.png

Kielelezo 13: Matokeo ya tathmini ya LLM-kama-jaji. Mpangilio wa ubora unaotegemea LLM-kama-jaji kwa jozi za Kiingereza-hadi-lugha ya Afrika na lugha ya Afrika-hadi-Kiingereza, mtawalia, ukionyesha idadi ya mara ambazo kila modeli iliorodheshwa #1 (kivuli cheusi), #2 (chepesi), au #3 (pengo hadi mstari wa nukta).

p26-01.png

Kielelezo 14: Uendeshaji wa kuongeza ukubwa kadri ubora wa QE na bajeti za mafunzo zinavyoongezeka, zikitathminiwa kwenye Flores-200, BOUQuET, na Smol (safu wima). Kila safu mlalo inaripoti kipimo tofauti, kila nukta inalingana na modeli iliyofunzwa kwa chanzo fulani cha data na usanidi wa uchujaji. Rangi zinatofautisha data iliyochujwa, sintetiki, na iliyochujwa+sintetiki, huku maumbo ya alama yakionyesha usanidi wa uchujaji. Vizingiti vya uchujaji vinawakilishwa na ujazo unaoongezeka, yaani kadri umbo linavyojazika, ndivyo kizingiti kinavyokuwa juu.

p27-01.png

Jedwali 24: Matokeo ya SSA-COMET na MetricX kwenye Flores-200, BOUQuET, na Smol.

p28-01.png

Jedwali 25: Matokeo ya COMET-22, chrF++, na spBLEU kwenye Flores-200, BOUQuET na Smol.

p28-02.png

Kielelezo 15: Tafsiri ya zamu nyingi na kati ya lugha na utambuzi wa lugha kwa kutumia TranslatePsy-AfriSLM-4B.
