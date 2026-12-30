> Machine translation (sw) of "Translation or Recitation? Calibrating Evaluation Scores for Machine Translation of Extremely Low-Resource Languages" by Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi, https://aclanthology.org/2026.acl-short.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tafsiri au Ukariri? Kurekebisha Alama za Tathmini kwa Tafsiri ya Mashine ya Lugha zenye Rasilimali Chache Sana

Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi

**Taasisi**  
Danlu Chen1, Ka Sing He1, Jiahe Tian2, Chenghao Xiao3, Zhaofeng Wu4,  
Taylor Berg-Kirkpatrick1, Freda Shi5,6  
UC San Diego1, New York University2, Durham University3,  
MIT4, University of Waterloo5, Vector Institute6  


## Muhtasari

Mandhari ya tafsiri ya mashine (MT) yenye rasilimali chache sana ina sifa ya kutofautiana kwa kutatanisha katika utendaji ulioripotiwa, mara nyingi hufanya matokeo katika jozi tofauti za lugha kuwa magumu kuweka katika muktadha. Kwa watafiti wanaozingatia vikundi maalum vya lugha—kama vile lugha za kale—ni karibu haiwezekani kubaini kama mafanikio yaliyoripotiwa katika miktadha mingine (k.m., lugha asilia za Kiafrika au Kiamerika) yanatokana na mbinu bora zaidi au ni mabaki tu ya ukusanyaji wa vigezo. Ili kutatua tatizo hili, tunatangaza Vipimo vya Ugumu vya FRED, ambavyo vinajumuisha Uwiano wa Uzazi (F), Wakala wa Urejeshaji (R), Mfiduo wa Mafunzo ya Awali (E), na Utofauti wa Korasi (D) na hutumika kama vipimo vya ndani vya seti ya data ili kuweka alama zilizoripotiwa katika muktadha. Vipimo hivi vinaonyesha kuwa sehemu kubwa ya kutofautiana kwa matokeo inaelezewa na mwingiliano wa mafunzo na majaribio na mfiduo wa mafunzo ya awali badala ya uwezo wa modeli. Zaidi ya hayo, tunabainisha kuwa baadhi ya lugha — hasa lugha asilia zilizotoweka na zisizo za Kilatini — zinakabiliwa na ufunikaji duni wa uwekaji vipashio msingi (uzazi mkubwa wa kipashio msingi), ikionyesha kizuizi cha kimsingi cha kuhamisha modeli kutoka lugha zenye rasilimali nyingi ambazo hazina msamiati wa pamoja. Kwa kutoa fahirisi hizi pamoja na alama za utendaji, tunawezesha tathmini ya uwazi zaidi ya uhamishaji kati ya lugha na kutoa msingi wa kuaminika zaidi kwa jamii ya XLR MT.

## 1 Utangulizi

Modeli za mafunzo ya awali za lugha nyingi zimeendeleza kwa kiasi kikubwa tafsiri ya mashine kwa lugha zenye rasilimali chache kupitia kuhamisha mafunzo kati ya lugha (NLLB Team et al., 2024). Hata hivyo, utendaji katika mazingira yenye rasilimali chache sana unaonyesha kiwango kikubwa cha tofauti. Tafiti za hivi karibuni (Haddow et al., 2022) zinaonyesha kwamba ingawa baadhi ya lugha za Kiafrika na za kale zinaweza kufikia alama za BLEU zinazozidi 40, lugha fulani za kiasili za Amerika au Asia Kusini hujitahidi kufikia BLEU 5 chini ya mazingira sawa, yaani, kutafsiri kwa lugha yenye rasilimali nyingi kwa kiasi sawa cha data zoezi.

p01-01.png

Kielelezo 1: Usambazaji wa utendaji wa lugha zenye rasilimali chache sana (XLR) katika tafsiri ya mashine, zikionyeshwa kama vighairi vilivyotawanyika. Mstari wa kijani unawakilisha utendaji wa wastani wa mBART unaporekebishwa kwa data zoezi za ukubwa tofauti kutoka lugha tano zenye rasilimali nyingi (tazama Jedwali 5 na §2.1 kwa maelezo), huku eneo lenye kivuli likionyesha ±1 mkengeuko wa kawaida.

Tofauti hii inaleta kikwazo kikubwa kwa jumuiya ya MT (Silva et al., 2024). Bila njia sanifu ya kutoa muktadha kwa matokeo haya, ni vigumu kutafsiri ikiwa alama ya juu ya BLEU inaonyesha modeli bora au kipimo cha chini cha utata kwa njia isiyo ya kawaida. Suala hili linapita zaidi ya uchaguzi wa vipimo: ingawa BLEU haifai vya kutosha kwa lugha zenye mofolojia tajiri, tunabaini mwelekeo sawa na ChrF. Uchunguzi huu unazua swali la msingi: Je, utofauti katika utendaji wa MT unatokana na sifa asili za kiisimu, au ni matokeo ya jinsi seti za data za kipimo zilivyokusanywa?

Ili kujibu swali hili, tunazingatia kategoria maalum: Lugha zenye Rasilimali Chache Sana (XLR). Tunabainisha lugha za XLR kama zile zinazopatikana katika "sehemu isiyoonekana" ya modeli za sasa za lugha nyingi—zikikosa data ya lugha moja inayohitajika kwa mafunzo ya awali yenye ufanisi na mwingiliano wa msamiati (sehemu ndogo ya neno) unaohitajika kwa kuhamisha mafunzo kwa ufanisi (Haddow et al., 2022). Ili kuweka msingi wa utendaji, tunawekea kikomo seti za data za lugha yenye rasilimali nyingi kwa ukubwa wa rasilimali chache sana (kutoka sentensi 10³ hadi 10⁶). Kama inavyoonyeshwa katika Kielelezo 1, tunapanga utendaji wa mBART (Tang et al., 2020) kwenye lugha tano zenye rasilimali nyingi zenye tofauti za kitipolojia kama eneo la marejeleo.

Tunagundua kuwa utendaji wa lugha nyingi za XLR hufanya kama vighairi muhimu: baadhi hufanya vizuri zaidi ikilinganishwa na ukubwa wao, huku nyingine zikipata alama za chini sana kuliko msingi. Tunadhania kuwa uhusiano wa data ya mafunzo na majaribio, si tu ukubwa wa mafunzo au usanifu, ndio unaosababisha tofauti hizi. Ili kuthibitisha dhana, tunapendekeza Vipimo vya Ugumu—Uwiano wa Uzazi (F), Wakala wa Urejeshaji (R), Mfiduo wa Mafunzo ya Awali (E), na Utofauti wa Korasi (D)—ili kuweka muktadha vigezo vya MT na kutambua wakati alama za juu zinahusiana na utofauti mdogo au uchafuzi.

Michango yetu ni kama ifuatavyo:

Tunatoa uchambuzi wa kimfumo wa vipengele vya ubora wa data vinavyosababisha utofauti wa matokeo katika MT ya XLR, tukiendeleza uelewa wa wakati na kwa nini kuhamisha mafunzo kutoka lugha yenye rasilimali nyingi kunashindwa.

Tunaanzisha viwango vya marejeleo vya rasilimali nyingi kwa kuzuia data kwa ukubwa wa XLR (sentensi 10³-10⁶), tukitoa marejeleo ya utendaji yaliyodhibitiwa.

Tunatanguliza Vipimo vya Ugumu vya FRED vinavyopima ugumu wa kazi bila kutegemea utendaji wa modeli, kuboresha uwazi wa mafanikio yaliyoripotiwa.

Tunabaini kuwa vighairi vinavyofanya vibaya sana vinakabiliwa na mwingiliano duni wa msamiati na modeli zilizofunzwa awali, ikionyesha mipaka ya kimuundo ya kuhamisha mafunzo kwa lugha ambazo hazijadijitaliwa.

## 2 Mbinu

Lugha za XLR zinaonyesha tofauti kubwa ya utendaji (BLEU 5–40+) bila muktadha unaoeleweka, na kufanya isiwezekane kutofautisha uwezo halisi wa tafsiri na vizalia vya vigezo vya upimaji. Tunashughulikia hili kupitia mbinu mbili zinazosaidiana: (1) kuanzisha viwango vya marejeleo vilivyodhibitiwa, na (2) kutanguliza vipimo vya ugumu vinavyopima sifa za seti ya data.

p02-01.png

Jedwali la 1: Muhtasari wa vipimo vinne vya msingi (F, R, E, D) hupima ugumu wa ndani wa kazi.

## 2.1 Kuanzisha Viwango vya Msingi vya Marejeleo vya Rasilimali Nyingi

Changamoto kuu katika kutathmini utendaji wa XLR ni ukosefu wa viwango vya marejeleo vilivyodhibitiwa. Ili kushughulikia hili, tunaanzisha viwango vya marejeleo kwa kuzuia kimakusudi mifumo ya MT yenye rasilimali nyingi kwa ukubwa wa rasilimali chache mno (data zoezi kuanzia sentensi 10³ hadi 10⁶), tukitoa "kiwango bora cha dhahabu" kwa tabia inayotarajiwa chini ya hali zenye ukomo wa data.

Tunachagua lugha tano zenye utofauti wa kitipolojia—Kifini (fi), Kichina (zh), Kiarabu (ar), Kijapani (ja), na Kihindi (hi)—zenye maelezo yaliyoonyeshwa katika Jedwali la 5 la Kiambatisho na tunaboresha mBART kwa hizo. Lugha hizi zinawakilisha familia tofauti za lugha na mifumo ya uandishi (tahajia za Kialfabeti, Kilogografia, Kiabjadi, Kimoraiki, na Kiabugida), kuhakikisha kwamba viwango vya marejeleo vinazingatia changamoto tofauti za kimofolojia na za tahajia bila kutegemea upatikanaji wa data.

## 2.2 Ufafanuzi wa Kipimo cha Ugumu cha FRED

Utendaji wa mifumo ya MT unaathiriwa sana na usambazaji wa data msingi na sifa za vigezo vya upimaji. Ili kupita zaidi ya alama ghafi za utendaji, tunapendekeza Vipimo vinne vya Ugumu vinavyokadiria uchangamano wa seti ya data (Jedwali la 1).

Tunaeleza vipimo vyote hapa chini, na tunarejelea kiambatisho E kwa utekelezaji wa kina. Kwa muundo, vipimo hivi ni vyenye ufanisi wa kikokotozi na visivyo na kigezo, huku mzigo wa kikokotozi ukiripotiwa katika Kiambatisho G.

Uzazi wa Kipashio Msingi (F), unaofafanuliwa kama uwiano wa vipashio msingi kwa herufi (N<sub>token</sub>/N<sub>char</sub>), ambao unanasa ufanisi wa ugawaji vipashio msingi. Tunakokotoa alama-F kwenye pande zote mbili za chanzo na lengwa na kuripoti ile kubwa zaidi. Kumbuka kuwa hiki si kipimo cha uzazi kinachoonekana kwa kawaida katika fasihi, lakini tunapata kuwa ni kiashirio kizuri cha ubora wa ugawaji vipashio msingi. Kwa mfano, kwa lugha zilizotoweka, hakuna nukta msimbo ya Unicode inayopishana na data ya kisasa ya mafunzo ya awali.

Wakala wa Urejeshaji (R). Alama ya R inaiga utendaji wa mfumo kamili unaotegemea urejeshaji, ikiweka kiwango cha juu cha kile kinachoweza kufikiwa kupitia ukumbukaji pekee. Kwa kila sentensi ya jaribio, tunatambua jirani yake wa karibu katika seti ya mafunzo na kupima ufanano wa lengwa:

p03-01.png

ambapo j* = arg max<sub>j:(xⱼ,yⱼ)∈Dtr</sub> f(x<sub>i</sub>, x<sub>j</sub>), na f inaashiria kipimo msingi kama vile BLEU. Alama za juu za R zinaonyesha kuwa urejeshaji rahisi wa jirani wa karibu bila uelewa kati ya lugha unaweza kufikia matokeo ya ushindani, ikiashiria ugumu wa chini wa asili wa kazi. Tunachukua alama ya R badala ya kufunza mfumo kamili wa SMT unaotegemea vishazi (PBSMT) kwa sababu ni bora zaidi kwa ufanisi wa kikokotozi na inahitaji vigezo vya juu vichache zaidi, huku ikibaki kwa muundo sawa na utendaji wa SMT, kama tunavyoonyesha katika Sehemu ya 3.5.

Mfiduo wa Mafunzo ya Awali (E), ambao unakadiria mwingiliano kati ya data ya tathmini na korasi ya mafunzo ya awali ya modeli. Acha G<sub>te</sub> iwe seti ya n-gramu za kipekee katika sentensi lengwa za seti ya majaribio, na count(g, D<sub>pt</sub>) iwe marudio ya 4-gramu g ndani ya korasi ya mafunzo ya awali D<sub>pt</sub>, ikikokotolewa kwa kutumia infini-gram (Liu et al., 2025):

p03-02.png

Alama ya juu ya E inaonyesha kuwa data ya majaribio ina vishazi vinavyoonekana mara kwa mara wakati wa mafunzo ya awali, ikipendekeza kuwa modeli inaweza kutegemea kukariri badala ya uhamishaji kati ya lugha.

Utofauti wa Korasi (D). Kipimo hiki kinatathmini utofauti ya msamiati kwa kupima ufanano kati ya vielelezo vya mafunzo na majaribio, sawa na self-BLEU (Zhu et al., 2018). Tunakokotoa wastani wa ufanano wa jozi kati ya vielelezo vyote vya mafunzo na majaribio:

p03-03.png

Alama ya juu ya D inaonyesha msamiati unaofanana na mifumo ya vishazi kati ya seti za mafunzo na majaribio (tofauti ndogo ya msamiati), jambo ambalo ni jambo la kawaida katika korasi zenye vikwazo vya kikoa.

p03-04.png

Jedwali la 2: Muhtasari wa vipimo vya ugumu vya FRED ili kupima ubora wa data wa lugha tofauti (kutafsiri kuelekea upande wa lugha yenye rasilimali nyingi). Safu ya Alama zilizoripotiwa za kundi la lugha yenye rasilimali nyingi zinaonyeshwa hapa kwa marejeleo na zimefundishwa na sisi na jozi za lugha zenye rasilimali chache kutoka makundi mbalimbali ya lugha zimenukuliwa kutoka makala husika (marejeleo yameorodheshwa kwenye jedwali). E-Score inakokotolewa upande wa lengwa. ∗ Kwa Kundi la Amerika, pia tuliripoti alama ya chrF++ kwenye mabano chini ya alama ya BLEU. Kwa data kamili, rejea Kiambatisho (Jedwali la 6).

## 3 Majaribio na Uchambuzi

## 3.1 Ukusanyaji na Uchambuzi wa Seti ya Data

Tulichunguza warsha na makala za lugha zenye rasilimali chache katika mikutano ya *ACL kwa kipindi cha miaka mitatu iliyopita. Kama inavyoonyeshwa kwenye Jedwali la 4 la Kiambatisho, lugha za XLR ziko katika makundi matatu: (1) lugha zisizowakilishwa vya kutosha zenye wazungumzaji wengi lakini uwepo mdogo kidijitali (k.m., Kiafrika na Kiindi); (2) lugha zilizo hatarini kutoweka zenye jamii ndogo za wazungumzaji (k.m., Kiformosa na asili za Amerika); na (3) lugha za kale (zilizotoweka) zenye korasi zisizobadilika (k.m., Kimisri cha Kale na Kiakadi).

Kwa ulinganifu wa haki, tunaripoti namba bila data zoezi za ziada, hasa kwa kutumia modeli zilizofunzwa awali. Jedwali la 2 linaonyesha vipimo vya kutafsiri kuelekea upande wa lugha yenye rasilimali nyingi; mwelekeo wa kinyume uko kwenye Jedwali la 6 la Kiambatisho.

## 3.2 Kufasiri Vipimo Dhidi ya Misingi ya Ulinganisho

Kundi la lugha yenye rasilimali nyingi ni mazingira sintetiki ambapo tunapunguza mafunzo kwa sentensi 10k sambamba ili kukadiria kiwango cha chini cha data. Msingi huu wa ulinganisho hauwezi kuzalisha tena utofauti kamili wa hali halisi za lugha zenye rasilimali chache—k.m., mazoea ya tahajia na unukuzi, mabadiliko ya kikoa, na mifumoikolojia ya data ya jamii ndogo—lakini unatenga jinsi jozi za lugha ambazo kwa kawaida zingekuwa na rasilimali nyingi zinavyofanya kazi wakati kikwazo pekee ni data zoezi finyu zilizosimamiwa.

Misingi ya rasilimali nyingi huweka mipaka inayotarajiwa. Inaonyesha wastani wa D-BLEU wa 1.37 na R-BLEU wa 3.24, ikionyesha utofauti wa juu wa sentensi na mwingiliano mdogo kati ya data ya mafunzo na majaribio. Wastani wa alama ya E wa 96.9 unaonyesha mfiduo wa wastani wa mafunzo ya awali. Thamani hizi hutoa pointi za marejeleo: lugha za XLR zinazokengeuka kwa kiasi kikubwa kutoka masafa haya huenda zina masuala ya ubora wa data badala ya ugumu wa asili wa kiisimu.

Sio lugha zote za XLR zinaweza kufikia utofauti wa msingi wa ulinganisho. Kwa lugha za kale kama vile Kiakadi (akk) na Kimisri cha Kale (egy), alama za R za 32.10 na 23.43 zinazidi kwa mbali masafa ya msingi (3.24). Hili si kosa bali ni kikwazo halisi: kwa korasi zisizobadilika, zenye mipaka, kufikia ufanano wa chini wa mafunzo na jaribio hakuwezekani. Mpangilio wa rasilimali chache hauwezi kurekebishwa kihalisi kwa lugha zilizotoweka, kwa kuwa hakuna maandishi mapya ya asili yanayoweza kutolewa na korasi haziwezi kukua zaidi ya yale yaliyothibitishwa. Hata hivyo, alama hizi za juu za R zinaelezea alama zao za juu zisizotarajiwa za BLEU (44.41 na 34.45)–kazi hiyo ni rahisi zaidi kihalisi kutokana na fursa za kukariri.

## 3.3 Uchambuzi wa Uhusiano wa Vipimo

p04-01.png

Jedwali la 3: R² Binafsi kwa Modeli ya Regresheni Mseto (BLEU/ChrF/chrF++).

Tulifanya uchambuzi wa uwiano wa regresheni kati ya vipimo vilivyopendekezwa, ukubwa wa mafunzo, na utendaji wa modeli (maelezo yanaweza kupatikana katika Kiambatisho A). Alama ya R inajitokeza kama kitabiri kikuu (R² = 0.582), ikielezea zaidi ya asilimia 58 ya tofauti za utendaji. Hii inathibitisha dhana yetu kwamba uhusiano wa mafunzo-jaribio ni muhimu zaidi kuliko ukubwa wa mafunzo katika MT ya XLR. Zaidi ya hayo, tuligundua E-Score ina uhusiano mdogo sana ikilinganishwa na mambo mengine, jambo linalodokeza kuwa katika MT ya XLR, uchafuzi wa data ya mafunzo ya awali si suala muhimu zaidi.

## 3.4 Matokeo Maalum kwa Makundi ya Lugha

Utendaji wa juu unaelezewa na alama za juu za R. Lugha za kale kama vile Kiakadi na Kimisri cha Kale zinafikia alama za BLEU zinazozidi 40—kwa kiasi kikubwa juu ya msingi wa rasilimali nyingi (Kielelezo 1). Vipimo vyetu vinafunua sababu: alama zao za R (32.10 na 23.43) ni mara 6-10 juu kuliko msingi (3.24), ikionyesha kwamba hata urejeshaji kamili ungeweza kufikia utendaji imara. Lugha hizi zinawakilisha kazi rahisi zaidi za tafsiri za XLR kutokana na utofauti mdogo wa korasi.

Uzazi wa kipashio hufunua mipaka ya muundo. Lugha za Kiformosa na za kale zinaonyesha uzazi unaokaribia 1.0, ikimaanisha karibu kila herufi inakuwa kipashio msingi tofauti, ikionyesha kushindwa kwa ugawaji vipashio msingi: modeli iliyofunzwa awali haina vipashio vidogo vya maneno kwa uwakilishi bora. Ikilinganishwa na lugha za Amerika zenye utokenishaji bora (uzazi 0.40), lugha hizi zinaonyesha uboreshaji mdogo juu ya misingi ya alama ya R. Modeli za neva za Kiformosa zina wastani wa BLEU 8.14, chini sana ya alama ya R ya 13.81, ikidokeza kwamba modeli hizi haziwezi kujifunza kutoka kwa data iliyowakilishwa vibaya.

Modeli za neva zinapaswa kushinda misingi ya urejeshaji. Alama ya R inawakilisha kikomo cha chini rahisi, yaani, kile ambacho ulinganishaji wa jirani wa karibu hufanikisha bila ujifunzaji wowote. Hata hivyo mifumo mingi ya MT ya XLR inashindwa kuizidi. Kwa mfano, alama ya R ya Kizulu inafikia BLEU 32.85, ikizidi modeli bora ya neva (21.2). Vivyo hivyo, baadhi ya lugha za Amerika, kama vile Kiwayuunaiki (guc), hufikia kilele cha ChrF++ 12.58, chini sana ya alama yao ya R (23.89). Hii inapendekeza ufaafu wa kiwango cha chini wa kimfumo au urekebishaji duni wa vigezo vya juu (Sennrich na Zhang, 2019), kwani modeli za neva zenye ufanisi na maana zinapaswa kuzidi urejeshaji rahisi.

Mapengo ya mafunzo ya awali yanaelezea utendaji duni wa Amerika. Licha ya alama za D na alama za R kulinganishwa na misingi ya lugha zenye rasilimali nyingi, lugha za Amerika zinafikia ChrF ya chini. Alama zao za E (0.24-0.65) ni mara 100 chini ya lugha zenye rasilimali nyingi (86-114). Bila ufunikaji wa mafunzo ya awali, lugha hizi hutegemea uhamishaji kati ya lugha kutoka data sambamba chache, ikithibitisha uchunguzi wa awali kuhusu umuhimu wa data ya lugha moja (Mager et al., 2023).

## 3.5 Uwiano wa alama ya R na SMT

Tunachora pia ramani za uwiano kati ya PBSMT (Koehn et al., 2003; Voita et al., 2019) na alama ya R (Kielelezo 3). Alama ya R ni njia bora zaidi ya kupata ishara zilizosawazishwa na PBSMT: haina vigezo na haihitaji mafunzo au urekebishaji wa mfumo wa SMT, lakini inafuatilia PBSMT kwa karibu katika vitendo. Kielelezo 3 kinaonyesha PBSMT dhidi ya R-BLEU katika lugha zote: hizi mbili zinafuatana kwa karibu, na Pearson r = 0.592, na kuondoa vighairi vinne kutoka korasi za Kiafrika na Kale kunapandisha mgawo hadi 0.917. Kwa pamoja, mifumo hii inaonyesha upatanifu imara kati ya PBSMT na R-BLEU.

p05-01.png

Kielelezo 2: Alama za PBSMT dhidi ya R-BLEU kwa vikundi vya lugha.

## 4 Hitimisho

Tulichunguza utofauti katika utendaji wa tafsiri ya mashine ya XLR, tukithibitisha kwamba mengi yanatokana na sifa za seti ya data badala ya sifa za kiisimu au uwezo wa modeli. Uchambuzi wetu unaonyesha mifumo iliyo wazi: vighairi vinavyofanya vizuri kupita kiasi vinanufaika kutokana na ufanano wa juu wa mafunzo-mtihani au mfiduo wa mafunzo ya awali, huku vighairi vinavyofanya vibaya kupita kiasi vikikabiliwa na ugawaji vipashio duni na uwakilishi mdogo wa mafunzo ya awali. Matokeo haya yanaangazia vikwazo vya kimsingi: modeli za lugha nyingi zilizofunzwa awali haziwezi kuhamisha kwa ufanisi hadi lugha zilizo nje ya nafasi yao ya uwakilishi.

Tunahimiza sana utafiti wa baadaye wa XLR MT kuripoti Vipimo vya Ugumu vya FRED vilivyopendekezwa pamoja na vipimo vya kawaida (BLEU, ChrF, n.k.), kuwezesha ulinganishi wa kuaminika kati ya tafiti na kusaidia kutofautisha maendeleo halisi ya kimbinu na vizalia vya vigezo.

## Mapungufu

Ingawa alama za BLEU au ChrF (na vibadala vyake) hutoa kipimo cha tathmini cha kawaida, ulinganifu wake katika lugha tofauti bado ni changamoto. Vipimo vya ugumu vya kiotomatiki vya FRED tunavyopendekeza ni hatua kuelekea tathmini bora ya lugha zenye rasilimali chache mno, lakini kuna nafasi ya kuboresha, hasa katika upimaji wa mwingiliano wa msamiati au uzazi wa vipashio msingi.

Ufanisi wa mBART kwenye lugha tano zenye rasilimali nyingi, ingawa unatoa taarifa, ungeweza kuboreshwa kwa makadirio ya kina zaidi. Kazi ya baadaye inaweza kufaidika kutokana na uchanganuzi wa kina zaidi ili kutofautisha vizuri zaidi vighairi katika lugha za XLR katika tafsiri ya mashine.

Tunatamani tungekuwa na muda zaidi wa kuchunguza uwiano kati ya data ya lugha moja na utendaji wa modeli, ambao pia tungeweza kutumia alama ya E sawa kwenye data ya lugha moja.

## Taarifa ya Maadili

Kazi hii inaangazia changamoto zinazokabili lugha zenye rasilimali chache mno, ambazo tunazifafanua kama zile zenye mifano ya mafunzo chini ya 1M na bila rasilimali za ziada zisizo na lebo. Kwa kusisitiza fasili hii, tunalenga kudhihirisha hitaji la mbinu bora zaidi za kuhamisha mafunzo kati ya lugha zinazoweza kufanya kazi katika mazingira yenye uhaba wa data.

Tumefanya juhudi kuhakikisha kwamba data tuliyoichunguza katika makala hii inawakilisha lugha kutoka maeneo mbalimbali duniani, hivyo kukuza ujumuishaji na ukamilifu katika uchanganuzi wetu.

## Shukrani

## Maelezo

1 https://github.com/taineleau/FRED-loresMT/

2 Kwa lugha zisizo za Kilatini, idadi ya herufi huhesabiwa kwa len(str.split()) katika Python.

3 Ukubwa wowote wa n-gramu unaweza kutumika, 4 ni kutokana na kanuni ya kidole gumba.

4 https://github.com/facebookresearch/fairseq/blob/nllb/examples/nllb/data/download_parallel_corpora.py

## Marejeo

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation.

Danlu Chen, Freda Shi, Aditi Agarwal, Jacobo Myerston, and Taylor Berg-Krikpatrick. 2024. Logogramnlp: Comparing visual and textual representations of ancient logographic writing systems for nlp. ACL.

Mattia De Cao, Nicola De Cao, Angelo Colonna, and Alessandro Lenci. 2024. Deep learning meets egyptology: a hieroglyphic transformer for translating Ancient Egyptian. In Proceedings of the 1st Workshop on Machine Learning for Ancient Languages (ML4AL 2024), pages 71–86, Hybrid in Bangkok, Thailand and online. Association for Computational Linguistics.

Ona De Gibert, Robert Pugh, Ali Marashian, Raul Vazquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno, Angel Lino, Rolando Coto-Solano, Aldo Alvarez, Marvin AgüeroTorales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, Shruti Rijhwani, Katharina Von Der Wense, and Manuel Mager. 2025. Findings of the AmericasNLP 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the Americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 134–152, Albuquerque, New Mexico. Association for Computational Linguistics.

Abteen Ebrahimi, Ona de Gibert, Raul Vazquez, Rolando Coto-Solano, Pavel Denisov, Robert Pugh, Manuel Mager, Arturo Oncevay, Luis Chiruzzo, Katharina von der Wense, and Shruti Rijhwani. 2024. Findings of the AmericasNLP 2024 shared task on machine translation into indigenous languages. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 236–246, Mexico City, Mexico. Association for Computational Linguistics.

Gideon George, Olubayo Adekanmbi, and Anthony Soronnadi. 2024. Tangalenlp: Building po tangle to english parallel corpora and machine translation of the tangle (tangale) language. In 5th Workshop on African Natural Language Processing.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673–732.

Tom Kocmi, Eleftherios Avramidis, Rachel Bawden, Ondřej Bojar, Anton Dvorkovich, Christian Federmann, Mark Fishel, Markus Freitag, Thamme Gowda, Roman Grundkiewicz, Barry Haddow, Philipp Koehn, Benjamin Marie, Christof Monz, Makoto Morishita, Kenton Murray, Makoto Nagata, Toshiaki Nakazawa, Martin Popel, Maja Popović, and Mariya Shmatova. 2023. Findings of the 2023 conference on machine translation (WMT23): LLMs are here but not quite there yet. In Proceedings of the Eighth Conference on Machine Translation, pages 1–42, Singapore. Association for Computational Linguistics.

Philipp Koehn, Franz Josef Och, and Daniel Marcu. 2003. Statistical phrase-based translation. In Proceedings of the 2003 human language technology conference of the north american chapter of the association for computational linguistics, pages 127–133.

Guillaume Lample, Myle Ott, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. 2018. Phrase-based neural unsupervised machine translation.

Jiacheng Liu, Sewon Min, Luke Zettlemoyer, Yejin Choi, and Hannaneh Hajishirzi. 2025. Infini-gram: Scaling unbounded n-gram language models to a trillion tokens.

Manuel Mager, Rajat Bhatnagar, Graham Neubig, Ngoc Thang Vu, and Katharina Kann. 2023. Neural machine translation for the indigenous languages of the Americas: An introduction. In Proceedings of the Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP), pages 109–133, Toronto, Canada. Association for Computational Linguistics.

Toshiaki Nakazawa, Kazutaka Kinugawa, Hideya Mino, Isao Goto, Raj Dabre, Shohei Higashiyama, Shantipriya Parida, Makoto Morishita, Ondřej Bojar, Akiko Eriguchi, Yusuke Oda, Chenhui Chu, and Sadao Kurohashi. 2023. Overview of the 10th workshop on Asian translation. In Proceedings of the 10th Workshop on Asian Translation, pages 1–28, Macau SAR, China. Asia-Pacific Association for Machine Translation.

NLLB Team et al. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841.

Atul Kr. Ojha, Chao-hong Liu, Ekaterina Vylomova, Flammie Pirinen, Jade Abbott, Jonathan Washington, Nathaniel Oco, Valentin Malykh, Varvara Logacheva, and Xiaobing Zhao, editors. 2023. Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023). Association for Computational Linguistics, Dubrovnik, Croatia.

Santanu Pal, Partha Pakray, Sahinur Rahman Laskar, Lenin Laitonjam, Vanlalmuansangi Khenglawt, Sunita Warjri, Pankaj Kundan Dadure, and Sandeep Kumar Dash. 2023. Findings of the WMT 2023 shared task on low-resource Indic language translation. In Proceedings of the Eighth Conference on Machine Translation, pages 682–694, Singapore. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting bleu scores.

Jonne Sälevä and Constantine Lignos. 2024. Language model priors and data augmentation strategies for low-resource machine translation: A case study using Finnish to Northern Sámi. In Findings of the Association for Computational Linguistics ACL 2024, pages 12949–12956, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019. Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221.

Ana Silva, Nikit Srivastava, Tatiana Moteu Ngoli, Michael Röder, Diego Moussallem, and Axel-Cyrille Ngonga Ngomo. 2024. Benchmarking low-resource machine translation systems. In Proceedings of the Seventh Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2024), pages 175–185, Bangkok, Thailand. Association for Computational Linguistics.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Elena Voita, Rico Senrich, Fedor Ratnikov, and Standa Kuřík. 2019. Moseskit: Train moses phrase-based machine translation without the pain of configuring it. https://github.com/yandexdataschool/moseskit.

Mahshar Yahan and Dr. Mohammad Islam. 2025. Leveraging large language models for Spanish-indigenous language machine translation at AmericasNLP 2025. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 126–133, Albuquerque, New Mexico. Association for Computational Linguistics.

Francis Zheng, Edison Marrese-Taylor, and Yutaka Matsuo. 2024. Improving low-resource machine translation for formosan languages using bilingual lexical resources. In Findings of the Association for Computational Linguistics ACL 2024, pages 11248–11259, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Zebiao Zhou, Hui Li, Xiangxun Zhu, and Kangzhen Liu. 2025. TranssionMT's submission to the Indic MT shared task in WMT 2025. In Proceedings of the Tenth Conference on Machine Translation, pages 1271–1275, Suzhou, China. Association for Computational Linguistics.

Yaoming Zhu, Sidi Lu, Lei Zheng, Jiaxian Guo, Weinan Zhang, Jun Wang, and Yong Yu. 2018. Texygen: A benchmarking platform for text generation models. The 41st International ACM SIGIR Conference on Research & Development in Information Retrieval.

## Kiambatisho

## Uchambuzi wa Uhusiano wa Regresheni

Tulifanya uchanganuzi wa uhusiano wa regresheni kwenye X na Y kwa jozi za lugha zilizoorodheshwa katika Jedwali la 2.

X: N<sub>train</sub>, N<sub>token</sub>, alama-F, alama-R, alama-E, alama-D

Y: utendaji wa modeli za neva katika BLEU (isipokuwa kwa lugha za asili za Amerika, tunatumia ChrF++ badala ya BLEU, alama za RED zinazolingana pia zinatumia ChrF++)

## B Majedwali

## B.1 Utafiti wa Tafsiri ya Mashine ya rasilimali chache

Jedwali la 4 linaonyesha utafiti wetu wa majukwaa na machapisho kuhusu lugha za XLR kutoka miaka mitatu iliyopita.

## B.2 Takwimu za MT za rasilimali nyingi

Jedwali la 5 linaonyesha misingi ya marejeleo ya rasilimali nyingi (xx→en). Alama za BLEU / ChrF zilizo na data zoezi zilizowekewa kikomo (idadi ya sentensi za mafunzo). Lugha huchaguliwa kutoka familia za lugha na mifumo ya uandishi mbalimbali ili kuwakilisha changamoto mbalimbali za kimofolojia na za tahajia.

## C Muhtasari Kamili wa Vipimo vya Kiotomatiki

Jedwali la 6 linaonyesha muhtasari wa vipimo vya kiotomatiki vya kupima ubora wa data ya lugha mbalimbali kutoka mielekeo yote miwili ya rasilimali chache kwenda rasilimali nyingi na rasilimali nyingi kwenda rasilimali chache.

## D Majedwali kwa undani kwa vigezo tofauti vya MT

## D.1 Maelezo ya Vipimo

Kwa matokeo ya Jedwali la 7, 8, 9, 10, 11 na 12, tunaripoti N<sub>train</sub> kwa kuhesabu moja kwa moja idadi ya jozi za mistari ya mafunzo katika seti za data. Alama za D, R zinakokotolewa kwa kutafsiri kuelekea upande wa rasilimali nyingi. Alama za E hukokotolewa kwa kuhesabu upande wa rasilimali za juu wa jozi za lugha.

## E Maelezo ya Utekelezaji wa Vipimo

## E.1 Maelezo ya utekelezaji kuhusu Mfiduo wa Mafunzo ya Awali (E)

Katika utekelezaji wetu, tunatumia injini ya infini-gram (Liu et al., 2025) kuorodhesha seti ya data ya mafunzo ya awali kwa ajili ya upataji wa haraka wa hesabu za 4-gram. Maelezo ya utekelezaji ni kama ifuatavyo:

1. Upataji wa seti ya data: Tulipata kikundi kidogo cha maandishi ya lugha mbili ya umma ambayo ni sehemu ya seti ya data ya mafunzo ya awali ya NLLB kutoka kwenye hazina rasmi ya GitHub ya NLLB.

2. Uorodheshaji: Tulitumia injini ya infini-gram kuorodhesha maandishi yote ya lugha mbili yaliyopatikana, kwa kutumia kigawanyaji cha mBART-50 (Tang et al., 2020) kwa utenganishaji wa gramu.

3. Kuhesabu: Kwa korasi lengwa la majaribio, tulitenganisha sentensi zote katika lugha lengwa katika korasi la majaribio kwa kutumia kigawanyaji sawa cha mBART-50, tukazigawanya katika 4-gramu zote zinazowezekana, na kutumia injini ya infini-gram iliyoorodheshwa ili kupata hesabu ya kila 4-gramu katika seti ya data ya mafunzo ya awali.

4. Ripoti: Chukua thamani ya wastani kwa 4-gramu zote zinazowezekana na uripoti kama matokeo.

## E.2 Sera ya utokenishaji katika mafunzo ya PBSMT na hesabu ya BLEU

Ili kukabiliana na tofauti za kimaumbile za lugha mbalimbali, tunafafanua sera zifuatazo katika hesabu yetu ya alama za BLEU:

Alama zote za BLEU ni wastani wa alama za sentensi za BLEU zilizokokotolewa kwa kutumia utekelezaji wa sentence_bleu kutoka SacreBLEU (Post, 2018). Ili kuhakikisha tathmini thabiti, tunatumia mpangilio chaguomsingi wa ndani wa mbinu ya sentence_bleu yenye ulainishaji wa kipeo isipokuwa kubadilisha kigawanyaji kwa ajili ya kukokotoa BLEU kunategemea asili ya lugha tofauti.

Kwa lugha nyingi zinazotenganishwa kwa nafasi, tunatumia kigawanyaji chaguomsingi cha ndani cha 13a kilichorekebishwa na sacreBLEU, ambacho pia ni kigawanyaji sanifu cha WMT na kinafaa kwa lugha zinazotenganishwa kwa nafasi.

Kwa lugha za Kichina katika kundi la lugha zenye rasilimali nyingi na kundi la Kimandarini cha Formosan, tunatumia kigawanyaji cha ndani cha zh kilichorekebishwa na sacreBLEU, ambacho hufanya utenganishaji wa herufi kwa herufi kwenye vibambo vya Kichina lakini huhifadhi miundo ya maneno kwenye lugha nyingine zinazotenganishwa kwa nafasi.

p09-01.png

Jedwali la 4: Uchunguzi wa kumbi na machapisho kuhusu lugha za XLR katika miaka mitatu iliyopita.

p09-02.png

Jedwali la 5: Misingi ya marejeleo yenye rasilimali nyingi (xx→en). Alama za BLEU / ChrF zenye data za mafunzo zilizowekewa kikomo (idadi ya sentensi za mafunzo). Lugha huchaguliwa kutoka familia mbalimbali za lugha na mifumo ya uandishi ili kuwakilisha changamoto mbalimbali za kimofolojia na za tahajia.

Kwa Kijapani katika lugha zenye rasilimali nyingi, tunatumia kigawanyaji tokeni kilichojengewa ndani cha ja-mecab kilichorekebishwa na sacreBLEU.

Kwa lugha ya kale ya Kiakadi, tunatumia kigawanyaji tokeni cha char kilichojengewa ndani kilichorekebishwa na sacreBLEU ambacho hufanya utenganishaji wa herufi kwa herufi.

Pia tulifafanua sera ya ugawaji wa tokeni katika mafunzo ya mifumo ya tafsiri inayotegemea vishazi:

Tulitumia mradi wa programu huria unaoendeshwa na Docker uitwao Moseskit (Voita et al., 2019) kwa ajili ya kuendesha Moses PBSMT (Lample et al., 2018). Tunaweka mipangilio inayoweza kurekebishwa kuwa chaguo-msingi ili kuhakikisha tathmini thabiti, ikijumuisha kutumia modeli ya lugha ya 5-gram na kigawanyaji tokeni chaguo-msingi kinachofanya utenganishaji wa nafasi. Ili kudumisha uthabiti wa tathmini, tunatumia kigawanyaji tokeni cha 13a katika SacreBLEU kukokotoa wastani wa BLEU ya sentensi kati ya utabiri wa PBSMT na ukweli wa msingi wa seti ya data ya majaribio.

Kwa lugha zisizotenganishwa kwa nafasi kama Kichina, tunatumia kigawanyaji cha MBart (Tang et al., 2020) kutenganisha maneno kwa mafunzo ya PBSMT. Tumefanya majaribio kupima utendaji wa PBSMT kuhusu iwapo tunatumia MBart katika upande wa lugha isiyotenganishwa kwa nafasi pekee, au lugha zote za chanzo na lengwa katika korasi ya lugha ya Formosan, jedwali la 13 linaonyesha kuwa PBSMT kwa ujumla hufanya vizuri zaidi ikiwa itatumika MBart katika upande mmoja tu. Tunatumia kigawanyaji cha zh kwa Kichina, kigawanyaji cha ja-mecab kwa Kijapani, na kigawanyaji cha char kwa Kiakkadian katika tathmini ya sentensi BLEU kwa uthabiti.

Hoja chaguomsingi ya kndiscount ya kutumia Kneser-Ney Discounting kwenye PBSMT inaweza kushindikana wakati ama urefu wa seti ya data au utofauti wa msamiati (idadi ya herufi au maneno ya kipekee) ukiwa mdogo sana. Katika hali hii, tunabadilisha kutumia mbadala wa wbdiscount kutumia Witten-Bell Discounting, na kupunguza ukubwa wa seti ya kurekebisha hadi 50 ikiwa seti ya data ya mafunzo ni ndogo kama sampuli mia chache tu.

## F Uhusiano kati ya PBSMT na R-Score

Pia tunachora ramani ya uhusiano kati ya PBSMT na R-score, iliyoonyeshwa katika Kielelezo 3 na Kielelezo 4.

## G Gharama za Kikompyuta

Alama za D na R: Metriki hizi hutekelezwa kwa muda wa utekelezaji unaolinganishwa kwa kuwa zote hupitia kila jozi inayowezekana ya mafunzo na majaribio. Kwa seti ya data yenye takriban sampuli 1000 za majaribio na sampuli 15000 za mafunzo, ambapo kila sampuli ina wastani wa vipashio msingi 25, mchakato huchukua takriban dakika 2 kwa nyuzi 32, ambayo ni saa 0.9 za CPU kwenye vichakataji viwili vya AMD EPYC 7282 16-Core.

p10-01.png

Kielelezo 3: Uwiano kati ya PBSMT-BLEU na R-BLEU wa Lugha tofauti. Uhusiano wazi wa sawia kati ya PBSMT-BLEU na R-BLEU unaweza kuonekana kwa mgawo wa uwiano wa Pearson wa 0.592. Ikiwa vighairi 4 kutoka korasi ya Kiafrika na ya Kale vitaondolewa, alama ya uwiano wa Pearson hupanda hadi 0.917. Hii inaonyesha uwiano wa juu kati ya PBSMT-BLEU na R-BLEU.

PBSMT: Katika jaribio letu, mchakato wa mafunzo wa Moses PBSMT ulisanidiwa kuendeshwa kwenye nyuzi 24 za CPU kwenye Kichakataji cha AMD Ryzen Threadripper 3960X 24-Core. Korasi ya mafunzo yenye takriban sentensi 5000 sambamba zenye jumla ya vipashio msingi karibu 100k huendeshwa kwa takriban saa 2.

E-score: Kwa kutumia injini ya infinigram (Liu et al., 2025), mchakato wa kuorodhesha kwenye seti ya data ya mafunzo ya awali ya maandishi sambamba ya takriban 30GB hugharimu takriban saa 3. Mchakato wa kuorodhesha umesanidiwa kutumia nyuzi 16 za CPU za vichakataji viwili vya AMD EPYC 7282 16-Core, kumbukumbu ya 32GB, na kikomo cha faili-wazi cha 524288, pamoja na kigawanyaji vipashio maalum cha MBart chenye aina ya data ya vipashio vya nambari kamili isiyo na alama ya 32-bit. Folda ya mwisho ya faharisi inachukua takriban 60GB ya nafasi ya hifadhi. Kukokotoa alama ya E kwa seti ya data ya majaribio yenye mistari 3000 yenye takriban gramu 4 za kipekee 15000 kuligharimu takriban sekunde 30.

p10-02.png

Kielelezo 4: Uwiano kati ya R-BLEU na R-ChrF wa korasi tofauti. Uhusiano wazi wa uwiano kati ya R-BLEU na R-ChrF unaweza kuonekana ukiwa na mgawo wa uwiano wa Pearson wa 0.641. Kuondoa data yote kutoka Formosan kunatoa mgawo wa uwiano wa Pearson wa 0.939, Formosan yenyewe inatoa mgawo wa 0.969. Hii inaonyesha uwiano wa juu kati ya R-BLEU na R-chrF.

p11-01.png

Jedwali 6: Muhtasari wa vipimo otomatiki vya kupima ubora wa data wa lugha tofauti katika mielekeo ya chini-kwenda-juu na juu-kwenda-chini. Lugha yenye rasilimali nyingi (ja, hi, fi, zh, ar) zinaonyeshwa hapa kwa rejeleo. N<sub>token</sub>, N<sub>char</sub> na N<sub>token</sub>/N<sub>char</sub> zinakokotolewa kwenye seti ya data ya majaribio ya upande wa chanzo, TTR inakokotolewa kwenye seti ya data ya mafunzo ya upande wa lengwa, na alama ya E inakokotolewa kwenye seti ya data ya majaribio ya upande wa lengwa. Kwa lugha za Amerika, alama za ChrF++ zinaripotiwa badala ya ChrF katika safu ya Model.

p12-01.png

Jedwali 7: Vipimo vya Ufanisi wa Tafsiri kwa jozi za lugha zenye rasilimali nyingi – chrF kama kipimo cha kufanana.

p12-02.png

Jedwali 8: Vipimo vya Utendaji vya Tafsiri – chrF na chrF++ kwa jozi za lugha za Kale.

p12-03.png

Jedwali 9: Vipimo vya Utendaji vya Tafsiri kwa jozi za lugha za Formosan-Kichina (Mandarin). Alama za mfiduo zinakokotolewa kwa kuhesabu upande wa rasilimali nyingi wa jozi za lugha. Alama za BLEU na chrF zinachukuliwa kutoka Zheng et al. (2024).

p13-01.png

Jedwali 10: Vipimo vya Utendaji vya Tafsiri kwa Lugha za Asili za Amerika - Jozi za Lugha za Kihispania kutoka kazi shirikishi za 2025. Tunatumia seti ya dev kama seti ya majaribio kwa tathmini ya korasi hii kwa kuwa seti ya majaribio ya seti ya data mwaka huu haijatolewa kwa umma. Alama za mfiduo zinakokotolewa kwa kuhesabu upande wa rasilimali nyingi wa jozi za lugha. Alama za BLEU na chrF++ zinachukuliwa kutoka utendaji wa seti ya dev wa timu ya Syntax Squad katika shindano la 2025 (Yahan and Islam, 2025).

p13-02.png

Jedwali 11: Vipimo vya Utendaji vya Tafsiri kwa jozi za lugha za Kiafrika. Alama za mfiduo zinakokotolewa kwa kuhesabu upande wa rasilimali nyingi wa jozi za lugha. Alama za BLEU na chrF zinachukuliwa kutoka alama bora zaidi za BLEU kutoka mBART/mT5/T5 za jedwali 4 la makala (Adelani et al., 2022b).

p14-01.png

Jedwali la 12: Vipimo vya Utendaji vya Tafsiri kwa jozi za lugha za Kiindi. Alama za mfichuo huhesabiwa kwa kuhesabu upande wa rasilimali nyingi wa jozi za lugha. Alama za BLEU na chrF zinachukuliwa kutoka kwa utendaji bora zaidi katika kazi shirikishi ya WMT 2023 (Pal et al., 2023).

p14-02.png

Jedwali la 13: Alama za PBSMT kwa jozi za lugha za Kiformosa: tafsiri kuelekea upande wa rasilimali nyingi (zh). Safu wima mbili zinaonyesha tofauti ya utendaji ya kutumia MBart kama kitokenishaji upande wa Kichina pekee na kutumia MBart pande zote mbili.
