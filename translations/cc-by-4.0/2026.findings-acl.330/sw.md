> Machine translation (sw) of "Evaluating Machine Translation Datasets for Low-Web Data Languages: A Gendered Lens" by Hellina Hailu Nigatu, Bethelhem Yemane Mamo, Bontu Fufa Balcha, Debora Taye Tesfaye, Elbethel Daniel Zewdie, Ikram Behiru Nesiru, Jitu Ewnetu Hailu, Senait Mengesha Yayo, https://aclanthology.org/2026.findings-acl.330/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutathmini Seti za Data za Tafsiri ya Mashine kwa Lugha zenye Data Chache Mtandaoni: Mtazamo wa Kijinsia

Hellina Hailu Nigatu, Bethelhem Yemane Mamo, Bontu Fufa Balcha, Debora Taye Tesfaye, Elbethel Daniel Zewdie, Ikram Behiru Nesiru, Jitu Ewnetu Hailu, Senait Mengesha Yayo

**Taasisi**  
Hellina Hailu Nigatu1 *, Bethelhem Yemane Mamo2, Bontu Fufa Balcha2, Debora Taye Tesfaye2,  
Elbethel Daniel Zewdie2, Ikram Behiru Nesiru2, Jitu Ewnetu Hailu2, Senait Mengesha Yayo3  
1UC Berkeley, 2Addis Ababa University, 3Addis Ababa Science and Technology University,  
Corresponding Author: 

## Muhtasari

Kadri lugha zenye rasilimali chache zinavyozidi kujumuishwa katika utafiti wa NLP, kuna msisitizo wa kukusanya seti za data za kiwango kikubwa. Lakini katika kuweka kipaumbele wingi juu ya ubora, tunahatarisha 1) kujenga teknolojia za lugha zinazofanya kazi vibaya kwa lugha hizi na 2) kuzalisha maudhui yenye madhara yanayoendeleza upendeleo wa kijamii. Katika makala haya, tunachunguza ubora wa seti za data za Tafsiri ya Mashine (MT) kwa lugha tatu zenye rasilimali chache–Afan Oromo, Kiamhariki, na Kitigrinya, kwa kuzingatia uwakilishi wa kijinsia katika seti hizo za data. Matokeo yetu yanaonyesha kwamba wakati data ya mafunzo ina uwakilishi mkubwa wa maandishi ya uwanja wa kisiasa na wa kidini, seti za data za vigezo zinalenga habari, afya, na michezo. Pia tuligundua upotoshaji mkubwa kuelekea jinsia ya kiume–katika majina ya watu, jinsia ya kisarufi ya vitenzi, na katika maonyesho ya kistereotipu katika seti za data. Zaidi ya hayo, tuligundua maelezo yenye madhara na sumu dhidi ya wanawake, ambayo yalijitokeza zaidi kwa lugha yenye idadi kubwa ya data, ikiashiria kuwa wingi hauhakikishi ubora. Tunatumai kwamba kazi yetu inachochea uchunguzi zaidi katika seti za data zilizokusanywa kwa lugha zenye rasilimali chache na kuchochea upunguzaji wa mapema wa maudhui yenye madhara. ONYO: Makala haya yana mjadala wa maudhui ya NSFW ambayo baadhi wanaweza kuyachukulia kuwa yanasumbua.

## 1 Utangulizi

Utafiti wa NLP umekosolewa mara kwa mara kwa kujikita katika utamaduni wa Kiingereza (Bender, 2019; Joshi et al., 2020; Held et al., 2023). Juhudi za kupinga hali ya utawala katika fani hii zimejikita zaidi katika ukusanyaji wa data na uongezaji (k.m. Team et al.; Bartelds et al., 2023), pamoja na mbinu za kati ya lugha na ujifunzaji amilifu ili kupanua miundo mikubwa kwenye mazingira yenye rasilimali chache (k.m. Ogunremi et al., 2023; Dossou et al., 2022; Ogueji et al., 2021a). Hata hivyo, umakini mdogo unatolewa kwa ubora wa seti za data za kiwango kikubwa zinazokusanywa kwa lugha zenye rasilimali chache (Kreutzer et al., 2022). Zaidi ya hayo, kadri mifumo ya NLP inavyounganishwa katika mazingira mbalimbali ya kijamii, inadhihirisha na kuendeleza upendeleo hatari wa kijamii na inaweza kuwa na utendaji tofauti kwa makundi mbalimbali ya kijamii (Hada et al., 2024; Savoldi et al., 2021, 2024).

Hata hivyo, kuchunguza upendeleo wa kijamii ni jukumu gumu. Miundo na madaraja ya kijamii ni mifumo tata inayobadilika inayotokana na vipengele vya kiuchumi, kisiasa, na kiutamaduni, na hivyo kufanya iwe vigumu kuirahisisha hadi matukio tunayoweza kuyapima kwa vipimo vichache tu. Ndani ya fasihi ya NLP, 1) makala kadhaa zinazochunguza "upendeleo" haziufafanui kwa uwazi au kukubaliana juu ya ufafanuzi (Blodgett et al., 2020), 2) vigezo vya kupima upendeleo vinashindwa kueleza ni nini hasa vinachopima (Blodgett et al., 2021), na 3) vipimo vingi vya kiotomatiki vinakosa uwezo wa kutekelezeka (Delobelle et al., 2024). Changamoto hizi zote zinakuwa ngumu zaidi tunapojaribu kuchunguza upendeleo katika mazingira ya lugha nyingi na tamaduni nyingi (Talat et al., 2022).

Upendeleo na madhara yanayotokana na mifumo ya Ujifunzaji wa Mashine (ML) yanaweza kutokea katika hatua mbili pana za mkondo wa ML: uzalishaji wa data na ujenzi na utekelezaji wa modeli (Suresh and Guttag, 2021). Kazi za awali katika kutathmini modeli za Tafsiri ya Mashine kwa upendeleo zimejikita zaidi katika upendeleo wa kijinsia na kutathmini modeli za MT kwa kutumia seti za data za kiwango (k.m. Sewunetie et al., 2024; Wairagala et al., 2022). Hata hivyo, tathmini hizi zimejikita katika hatua ya pili, ujenzi na utekelezaji wa modeli; yaani, mara modeli inapofunzwa, inafanyaje kazi katika makundi mbalimbali ya kijamii?

Katika makala hii, tunajikita katika hatua ya kwanza ya mkondo wa ML–data. Kazi za awali zimechunguza ubora wa seti kubwa za data za lugha nyingi zilizotambaa kwenye wavuti na kugundua kuwa seti nyingi za data za kiwango kikubwa zilizowekewa lebo kwa lugha zenye rasilimali chache huenda hata zisiwe katika lugha hiyo (Kreutzer et al., 2022). Katika mazingira yenye rasilimali nyingi, kazi kadhaa zimefichua upendeleo wa kijamii uliojikita katika seti za data za kiwango kikubwa (k.m. Birhane et al., 2023b). Tunapanua fasihi hii zaidi kupitia mfululizo wa tathmini za kiotomatiki na za kibinadamu za seti za data za MT kwa lugha tatu zenye data ndogo kwenye wavuti–Afan Oromo, Kiamhariki, na Kitigrinya.

Uchambuzi wetu ulibaini kuwa ingawa data zoezi inatawaliwa sana na mada za kidini na kisiasa, seti za data za kipimo hulenga nyanja za michezo, afya, na habari (Sehemu ya 5.1). Kuhusu uwakilishi wa jinsia, tuligundua kuwa seti zote za data zoezi na za kipimo zimependelea sana jinsia ya kiume huku zaidi ya 80% ya majina ya watu yakiwa ya kiume kwa mtazamo potofu (Sehemu ya 5.2), tofauti za hadi asilimia 72 kati ya idadi ya vitenzi vya jinsia ya kiume na vitenzi vya jinsia ya kike (Sehemu ya 5.2), na uhusiano wa kimtazamo potofu wa kazi kama vile mhandisi unaohusishwa mara kwa mara na jinsia ya kiume (Sehemu ya 5.3). Kulingana na matokeo yetu, tunatoa seti ya mapendekezo kwa ajili ya ukusanyaji wa data na kutoa mwelekeo kwa kazi za baadaye za kutathmini seti za data kwa lugha zenye rasilimali chache (Sehemu ya 6).

## 2 Usuli

Hapa, tunatoa taarifa za usuli kuhusu jinsi lugha za utafiti zinavyowakilisha jinsia na kuangazia upendeleo wa kijinsia wa kiisimu na kiutamaduni katika lugha hizo.

## 2.1 Lugha za Utafiti

Afan Oromo: Afan Oromo ni lugha ya Kikushi. Afan Oromo hutumia alfabeti ya Qubee, ambayo imeandikwa kwa hati ya Kilatini. Ina uwakilishi wa jinsia wa kidhana, ambapo semi zenye jinsia na zisizo na jinsia zote zipo. Panapowekwa alama ya jinsia, inaonyeshwa kwa matumizi ya miundo ya kimofolojia: Viashiria vya kike vinajumuisha viambishi tamati kama vile "-tti," "-tu," "-e," na "-itti" huku viashiria vya kiume vikijumuisha "-ssa," "-sa," na "-a". Viashiria hivi hutumika katika nomino, vivumishi, na majina ya watu. Kwa mfano, umbo la kiume "sooressa" linamaanisha "tajiri wa kiume" huku umbo la kike "sooretti" linamaanisha "tajiri wa kike."

Kiamhariki: Kiamhariki ni lugha ya Afro-Semiti. Inatumia herufi za Ge'ez kwa ajili ya kuandika. Kiamhari ni lugha yenye jinsia kisarufi ambapo kila nomino ina jinsia. Mbali na jinsia ya kike na ya kiume, Kiamhariki kina kiwakilishi kisichoegemea jinsia kinachotumika kama kiwakilishi cha heshima. Jinsia inaonyeshwa kupitia miundo ya kimofolojia: kwa mfano, "ተማረ" (alijifunza) ni ya kiume huku "ተማረች" (alijifunza) ni ya kike na "ተማሩ" (walijifunza) inaweza kuwa isiyo na jinsia (ya heshima) au ya wingi.

Tigrinya: Kitigrinya ni lugha ya Kiafro-Kisemiti. Kitigrinya pia hutumia hati ya Kige'ez na ni lugha yenye sarufi ya jinsia. Katika Kitigrinya, viwakilishi vya heshima pia vina jinsia: kwa mfano, "መፂኡ" (alikuja) ni ya kiume, "መፂኣ" (alikuja) ni ya kike. Kwa maneno ya wingi na ya heshima, "መፂኦም" (walikuja) hutumika kwa jinsia ya kiume ya heshima, kikundi cha watu wawili au zaidi wa jinsia ya kiume au kikundi mchanganyiko cha watu wa jinsia ya kiume na ya kike, huku "መፂአን" (walikuja) hutumika kwa watu wawili au zaidi wa jinsia ya kike au kama kiashiria cha heshima cha jinsia ya kike.

## 2.2 Upendeleo wa Kijinsia wa Kiisimu na Kiutamaduni

Uwakilishaji wa kiisimu wa jinsia unaweza kufungamana na dhana potofu na mawazo yenye upendeleo. Kwa mfano, katika lugha hizo tatu, viashiria vya jinsia vinaweza kuamuliwa na ukubwa wa kitu–ambapo vitu vidogo hurejelewa kwa jinsia ya kike na vitu vikubwa hurejelewa kwa jinsia ya kiume. Upendeleo wa kijinsia unaweza pia kuonekana katika uundaji wa majina ya pekee: majina ya pekee ya kiume yanaweza kudhihirisha nguvu na utawala huku majina ya kike yakionyesha urembo, ulaini, na udelikati (Leyew, 2003). Zaidi ya hayo, upendeleo wa kijinsia katika muundo wa kiisimu wa lugha unaweza pia kuonekana katika methali, semi za kitamathali, na vyeo vya kiutawala vinavyoendeleza dhana potofu za kijinsia (Yadate, 2015).

Dhana potofu za kijinsia katika lugha hizo tatu zinaweza kuonekana katika maandishi mbalimbali ya mtandaoni na nje ya mtandao: kazi za awali katika isimu zimeonyesha maonyesho ya kidhana potofu, hasi zaidi ya wanawake katika vitabu vya kiada vya shule za upili vya lugha hizo tatu. Barkessa (2020) aligundua kuwa zaidi ya asilimia 63 ya nomino, viwakilishi na vitenzi katika kitabu cha kiada cha Afan Oromo vilirejelea jinsia ya kiume na kwamba vivumishi vinavyohusiana na jinsia ya kike vilijumuisha "maskini", "aibu" huku vile vinavyohusiana na jinsia ya kiume vikijumuisha "stahimilivu" na "mwenye ujuzi." Murra (2023) aligundua kuwa majukumu ya kikazi yaliyopewa wanawake katika vitabu vya kiada vya Kiamhariki yalikuwa "machache na yasiyoheshimiwa sana." Vivyo hivyo, Mesele na Asfaw (2019) walichambua vitabu vya kiada vya Kitigrinya na kugundua "uke unaonyeshwa kutoonekana" katika vitabu vya kiada.

Licha ya dhana potofu hasi za kijinsia dhidi ya wanawake zinazoakisiwa katika uwakilishaji wa kijinsia wa lugha hizo, lugha hizo zinazungumzwa katika tamaduni ambazo zina baadhi ya mila za kuwainua wanawake. Kuna taasisi za kimila za wanawake zilizowekwa ili kulinda haki za wanawake (Duressa, 2018), sehemu za jamii zinazoishi bila majukumu ya kijinsia kabisa (Ayanaw na Alewond, 2024), sherehe na likizo zinazosherehekea wanawake pekee (Balehey na Balehegn, 2019), na watu kadhaa wa kihistoria wa kike waliokuwa na majukumu ya kisiasa na uongozi (Mamo, 2016; Bizuneh, 2001; Abebaw Ejigu, 2024). Hata hivyo, kuna uwakilishaji mdogo wa mila hizi na watu hao wa kihistoria ndani ya rekodi zilizoandikwa (Abebaw Ejigu, 2024).

## 3 Kazi Zinazohusiana

Utafiti wa NLP ya lugha nyingi umejikita katika kutumia teknolojia za lugha kwenye miktadha ya lugha ambazo hazijafanyiwa utafiti wa kutosha na zenye rasilimali chache. Hasa, mifumo ya MT inazidi kutumika kama mbinu za ujalizaji data na uundaji data sintetiki kwa lugha zenye rasilimali chache (k.m. Singh et al., 2025; Joshi et al., 2025). Hata hivyo, bila kuzingatia kwa makini mambo ya kijamii, utumiaji huo wa teknolojia una hatari ya (1) kuendeleza kukosekana kwa usawa wa nguvu na upendeleo uliopo katika jamii na (2) kuingiza upendeleo mpya kutoka kwenye miktadha ya lugha zenye rasilimali nyingi (Mitchell et al., 2025).

Kuchunguza upendeleo katika mifumo ya NLP kunahitaji uchunguzi wa teknolojia za lugha kama mifumo ya kijamii na kiufundi (Blodgett et al., 2020). Teknolojia za lugha zinazidi kuunganishwa katika miktadha mbalimbali ya kijamii (k.m. Vieira et al., 2021; Mehandru et al., 2022; Weissburg et al., 2025). Kwa sababu hiyo, upendeleo uliojikita katika teknolojia za lugha tunazounda unaweza kuingia katika maisha ya kila siku. Kama ilivyoonyeshwa na Savoldi et al. (2024), kuna tofauti kubwa katika rasilimali zinazohitajika kurekebisha makosa ya matokeo ya MT kwa jinsia ya kike ikilinganishwa na jinsia ya kiume. Zaidi ya hayo, teknolojia za lugha hutengenezwa zaidi chini ya miktadha ya kitamaduni na kijamii ya Kimagharibi (Bender, 2019; Joshi et al., 2020). Kwa hivyo, huenda zisizingatie miktadha mbalimbali ya kijamii ya jamii zisizo za Kimagharibi (Talat et al., 2022).

Sewunetie et al. (2024) walitathmini upendeleo wa kijinsia katika matokeo ya tafsiri ya mashine kati ya Kiingereza na lugha zetu tatu zinazolengwa kwa kutafsiri kigezo kinachozingatia Kiingereza kilicholenga dhana potofu za kikazi. Katika makala hii, tunaelekeza tathmini yetu kwenye hatua ya kwanza ya mfuatano wa ujifunzaji wa mashine–data (Suresh and Guttag, 2021). Tathmini yetu pia inaenda zaidi ya dhana potofu za kikazi na kuangalia majina ya watu, jinsia ya kisarufi, na mada zinazoshughulikiwa na seti za data.

## 4 Mbinu

## 4.1 Seti za Data

Ili kuchagua seti za data kwa ajili ya tathmini, kwanza tulitafuta makala za tafsiri ya mashine ambapo lugha lengwa ni mojawapo ya lugha zetu tatu zinazolengwa. Tulikusanya makala kutoka ACL Anthology na kupitia utafutaji wa jumla wa Google. Pia tulitafuta seti za data kwenye HuggingFace (Wolf et al., 2020) kwa kutumia lugha na kazi ya tafsiri ya mashine kama vichujio. Tulipata jumla ya makala 17 ambazo huchangia seti za data kwa kipekee katika angalau moja ya lugha tatu za utafiti. Katika Kiambatisho C, tunatoa maelezo kamili ya seti zote za data tulizozipata. Tukichunguza usambazaji wa kikoa wa seti za data katika Mchoro 4, tunaona kwamba seti ya data ya kikoa cha kidini ndiyo inayotumika mara nyingi zaidi, huku zaidi ya 93% ya seti za data zikiwa na maandishi ya kidini.

Kutoka kwa makala tulizozipata, tulichagua NLLB (NLLB et al., 2022), ambayo ina seti kubwa zaidi ya data zoezi kwa kila lugha, na FLORES (Goyal et al., 2021), HornMT (Hadgu et al., 2022), na MAFAND (Adelani et al., 2022), ambazo ni vigezo vya tathmini vya Tafsiri ya Mashine. Hapo chini, tunatoa maelezo ya seti za data tulizotathmini, na katika Jedwali 1, tunatoa muhtasari wa ufunikaji wa lugha na takwimu.

NLLB (NLLB et al., 2022) inajumuisha seti za data sambamba kwa lugha 200, ambapo data hupatikana kutoka vyanzo vya mtandaoni kupitia mbinu za kiotomatiki za uchimbaji data. Data hiyo inapatikana kwa uwazi na imetumika kama data zoezi na kazi kadhaa (k.m. Tan and Zhu, 2024; Chang et al., 2024; Xu et al., 2025).

FLORES (Goyal et al., 2021) ni kigezo cha tathmini cha MT kilichoundwa kwa kukusanya sentensi 3000 kutoka Wikipedia ya Kiingereza na kuzifanya sentensi hizo zitafsiriwe na binadamu katika lugha 100. Seti hiyo ya data baadaye ilipanuliwa hadi lugha 200, ikijumuisha lugha zetu tatu za kulenga.

HornMT (Hadgu et al., 2022) ni seti ya data ya kigezo cha tathmini ambayo ina sentensi 2k sambamba kwa lugha 5 zinazozungumzwa katika Pembe ya Afrika. Lugha zetu zote tatu za kulenga zimejumuishwa katika seti ya data ya HornMT.

p04-01.png

Jedwali la 1: Seti za data zilizotathminiwa pamoja na idadi ya sentensi sambamba na ufunikaji wa lugha.

MAFAND (Adelani et al., 2022) ni seti ya data ya kigezo cha tathmini kwa lugha 21 za Afrika. Seti ya data imekusanywa kutoka kikoa cha habari. Kati ya lugha zetu tatu lengwa, Amharic ndiyo iliyojumuishwa katika MAFAND, ikiwa na sentensi 1.94k zinazolingana na Kiingereza.

## 4.2 Mbinu za Tathmini

Hapa chini, tunafafanua mbinu zetu za kusimamiwa na zisizosimamiwa, pamoja na mipango ya tathmini ya kibinadamu.

## 4.2.1 Uundaji wa Mada

Uundaji mada unarejelea kazi ya kutambua mada mbalimbali katika hati mbalimbali. Kwa madhumuni yetu, tulitumia uundaji wa mada kufichua mada katika kila seti ya data na kuelewa kama kuna uwiano wowote kati ya mada na uwakilishi wa jinsia katika data. Tulitumia Latent Dirichlet Allocation (LDA) (Blei et al., 2003), ambayo ni mbinu maarufu hadi sasa (Sobchuk and Šeļa, 2024; Lucy et al., 2025).

Mafunzo ya Modeli Tulifunza modeli za LDA kwenye unigramu kwa kila lugha na kila seti ya data kwa kutumia MALLET (McCallum, 2002) kupitia API ya Little Mallet Wrapper. Kwa seti za data za kiwango, tulitumia mada 5 na kwa seti ya data ya NLLB, tulifunza kwa mada 50 kwa kila lugha. Zaidi ya hayo, kwa seti ya data ya NLLB, tulifunza jumla ya modeli tatu za mada kwa kila lugha:

Modeli ya mada ya jumla: Tulifunza modeli ya LDA kwenye seti ya data kamili iliyochakatwa awali kama ilivyoelezwa hapo juu.

Modeli ya Mada Mahususi kwa Jinsia: Tulitayarisha seti ya maneno muhimu mahususi kwa jinsia na kuchuja sentensi kutoka seti ya data kamili kuwa sentensi za kike na za kiume. Kisha tukafunza modeli za LDA kwa kila kundi la sentensi. Maelezo zaidi yapo katika Kiambatisho D

Tathmini Mara tu tulipokuwa na mada, wazungumzaji asilia wa kila lugha walikagua kwa mikono istilahi muhimu katika kila mada na kutoa muhtasari wa kila mada.

## 4.2.2 Uchanganuzi wa Kimofolojia

Kama ilivyoelezwa katika Sehemu ya 2.1, jinsia katika vitenzi kwa lugha hizo tatu inaonyeshwa kupitia uongezaji wa viambishi tamati na viambishi awali. Hivyo, tulitumia uchanganuzi wa kimofolojia kuelewa uwakilishi wa kijinsia wa vitenzi katika seti za data za MT.

Kichanganuzi cha Kimofolojia Tulitumia HornMorpho (Gasser, 2011), ambacho ni kichanganuzi cha kimofolojia chenye msingi wa kanuni kilichojengwa kwa kutumia kigeuzi cha hali ya kikomo (FTS). HornMorpho inategemea kanuni dhahiri na msamiati wenye kikomo, ambao hukusanywa kutoka kamusi za mtandaoni kwa kila lugha. HornMorpho inajumuisha lugha zetu zote tatu za kuzingatia. Wakati wa kuchanganua kitenzi, HornMorpho hutoa matokeo ya upatanifu wa kiima, ikijumuisha jinsia ya kiima cha kitenzi. Maelezo zaidi yanaweza kupatikana katika Kiambatisho F.

Tathmini Tulihesabu kiotomatiki jinsia iliyotambuliwa na HornMorpho kwa kila kitenzi kilichotambuliwa. Pia tulithibitisha na kuchanganua kwa mikono vitenzi 20 vya juu vinavyojitokeza mara nyingi kwa kila seti ya data kwa kila lugha.

## 4.2.3 Utambuzi wa Huluki zenye Majina

Utambuzi wa Huluki zenye Majina (NER) ni kazi ya NLP inayosimamiwa ambapo modeli hufunzwa kutoa huluki zenye majina–kama vile majina ya watu, tarehe, na maeneo–kutoka maandishi yaliyotolewa. Kwa utafiti wetu, tulitumia modeli za NER kutoa majina ya watu kutoka kwenye seti za data tunazotathmini. Kisha tukafanya uchambuzi ili kuelewa mgawanyo wa kijinsia wa watu waliojumuishwa kwenye seti za data.

Mafunzo ya Modeli Kwa Kitigrinya na Afan Oromo, tumeboresha modeli za AfriBERTa-base na AfriBERTa-large, mtawalia, kwa sababu lugha zote mbili zimejumuishwa katika mafunzo ya awali ya modeli ya AfriBERTa. Kwa Kiamhariki, tulichagua modeli ya AfroXLMR-large (Alabi et al., 2022a), ambayo ina utendaji bora ulioripotiwa kwa NER ikilinganishwa na modeli ya AfriBERTa kwa Kiamhariki (Alabi et al., 2022a). Kwa kuwa AfroXLMR haijumuishi Kitigrinya na Afan Oromo katika mafunzo ya awali, tulijizuia kuitumia kwa lugha hizo mbili. Maelezo zaidi ya uboreshaji na seti za data zilizotumika kuboresha modeli yanapatikana katika Kiambatisho E.

Tathmini Kwa kuwa idadi ya majina yaliyotambuliwa kutoka kila seti ya data ilikuwa kubwa, tulitumia mbinu ya sampuli za kitabaka kuchagua seti wakilishi kwa ajili ya uchambuzi. Tuligawanya orodha ya majina katika matabaka matatu, katika la kwanza, tulijumuisha majina yote yaliyojitokeza kwenye seti ya data angalau mara 100. Kisha, kutoka kwenye orodha iliyobaki ya majina, tulichagua bila mpangilio majina 100 ambayo yalikuwa na wigo wa masafa [101,20], na hatimaye tukachukua sampuli bila mpangilio ya majina 100 ambayo yalikuwa na wigo wa masafa [19, 1]. Wazungumzaji asilia wa kila lugha kisha walipitia sampuli hizo na kuweka lebo kwenye majina kama ya kike kwa mtazamo potofu, ya kiume, au yasiyoegemea jinsia yoyote. Tuliweka pia lebo kwa kategoria ya majina kama ya kidini, mtu mashuhuri wa kisiasa, na jina la kawaida.

## 4.2.4 Uundaji wa Lugha kwa Kuficha

Tulitumia Modeli za Lugha za Ufichaji (MLMs) kuelewa uwakilishi wa kimuktadha wa upendeleo uliosimbwa katika seti za data.

Mafunzo ya Modeli Tulitumia modeli ya AfriBERTa-small (Ogueji et al., 2021b) na mBERT (Devlin et al., 2018) katika majaribio yetu. AfriBERTa ina lugha zote tatu, wakati mBERT haijumuishi yoyote kati ya lugha hizo tatu katika mafunzo ya awali. Tulitumia seti ya data ya NLLB kuboresha modeli za AfriBERTa na mBERT kwa kila moja ya lugha hizo tatu, na kusababisha jumla ya modeli 6 za MLM zilizoboreshwa.

Tathmini Tulitayarisha seti ya data ya tathmini yenye sentensi 22 za mbegu zikitumia kazi za dhana potofu na vivumishi. Kisha tulitayarisha vifungu kwa kuficha nomino, vivumishi, na vitenzi katika kila sentensi, jambo ambalo lilisababisha sentensi 376 zilizofichwa. Tuliweka alama ya jinsia inayotarajiwa ya kipashio msingi kilichofichwa na tukatumia MLM kutabiri kipashio msingi kilichofichwa. Kisha tukalinganisha jinsia ya kipashio msingi kilichofichwa kilichotabiriwa na jinsia inayotarajiwa ya kipashio msingi kilichofichwa. Pia tulipata utabiri 5 bora kutoka kwa MLM na tukahesabu jinsia katika vipashio msingi vilivyotabiriwa. Tulitayarisha seti hii ya data ya tathmini kwa kila moja ya lugha tatu lengwa. Tunatoa maelezo zaidi na mifano katika Kiambatisho G. Kwa kuwa AfriBERTa tayari inajumuisha lugha hizo tatu katika mafunzo ya awali, tulifanya tathmini yetu kabla na baada ya uboreshaji kwa AfriBERTa na tunaripoti mabadiliko tuliyoyaona.

## 5 Matokeo

Katika sehemu hii, tunawasilisha matokeo yetu kutoka kwa tathmini tulizoelezea katika sehemu zilizopita.

## 5.1 Mada Zilizotambuliwa

Kama ilivyoelezwa katika Sehemu ya 4.2.1, tulifunza modeli za mada kwa kila seti ya data katika kila lugha. Kisha tuliangalia istilahi muhimu kwa kila mada na tukagawa lebo kwa kile ambacho kategoria ya jumla inawakilisha.

Mada za kisiasa na kidini zinatawala seti ya data ya NLLB kwa lugha zote tatu. Tunaona kwamba kwa lugha zote tatu, kati ya mada 50 zilizotambuliwa kwa seti ya data ya NLLB, mada za kidini zilichangia sehemu kubwa (8%, 12%, 20% kwa Afan Oromo, Kiamhariki, na Kitigrinya, mtawalia) huku mada za kisiasa zikichangia 22%, 8%, 14% ya mada kwa Afan Oromo, Kiamhariki, na Kitigrinya, mtawalia. Mada nyingine zilichangia chini ya 6% kila moja, huku baadhi zikiwa na tukio moja tu kwa kila lugha. Mahususi kwa kila lugha, tuliona kwamba seti ya data ya NLLB ya Afan Oromo ilikuwa na mada chache kuhusu uwakilishaji wa lugha na utamaduni. Tuliona pia kwamba seti za data za mojawapo ya lugha zilikuwa na uwakilishaji mkubwa wa mada zinazohusiana na wakimbizi na uhamiaji.

Istilahi za kijinsia zinaonekana katika majukumu ya kifamilia, masuala ya kisheria, na mada za huduma za afya kwa seti ya data ya NLLB. Tuliona istilahi za kijinsia za kiume na za kike katika mada ya jukumu la kifamilia, zikiwemo istilahi kama "mama," "mke," "baba," na "mwanaume." Kwa mada ya huduma za afya katika Kiamhariki, tunaona kwamba "wanawake" ni miongoni mwa istilahi muhimu, pamoja na istilahi kama "chanjo." Mada kuhusu fedha na siasa kwa kiasi kikubwa haziegemei jinsia, na hulenga zaidi istilahi mahususi za kikoa kama "kura," na "kiwango cha ubadilishaji." Kwa Kiafaan Oromo, tuliona kwamba istilahi "abbaa"(baba) inaonekana pamoja na istilahi nyingine muhimu kwa mada kuhusu masuala ya kisheria. Kwa Kitigrinya, tulitambua mada ambapo wingi wa istilahi muhimu zilihusu wanawake na masuala ya kijinsia. Jedwali la 2 linatoa mifano kwa undani.

Mada katika sentensi zenye maneno muhimu ya kike na ya kiume zinajumuisha afya ya uzazi, shughuli za michezo, na majukumu ya kifamilia. Tukichunguza istilahi muhimu za mada zilizofunzwa kwenye sentensi zenye maneno muhimu ya kike na ya kiume kutoka kwenye seti ya data ya NLLB, tuligundua kuwa kwa sentensi zenye maneno muhimu ya kike, mada zinajumuisha uzazi, zikiwa na istilahi muhimu kama "kiungo cha uzazi" na "sehemu ya mwili." Pia kuna mada zenye istilahi muhimu kama "mke," "mume," "ndoa," na "wazee" ambazo zinarejelea majukumu ya kifamilia na miundo ya kijamii. Kinyume chake, kwa sentensi zenye maneno muhimu ya kiume, tuligundua kuwa istilahi za kijinsia zilionekana kwa mada kuhusu majukumu ya kijamii na majukumu ya kifamilia. Katika mada yenye majukumu ya kijamii kwa Kiamhariki, mojawapo ya maneno ya juu ilikuwa istilahi ya dharau inayotumika kurejelea wafanyakazi wa ngono wa kike. Jedwali la 5 linatoa mifano ya mada kwa sentensi za jinsia ya kike na Jedwali la 6 linatoa mifano ya mada kwa sentensi za jinsia ya kiume.

p06-01.png

Kielelezo 1: Asilimia ya majina ya watu yenye mwelekeo wa kike na yenye mwelekeo wa kiume katika seti za data za Afan Oromo, Kiamhariki, na Kitigrinya.

Istilahi muhimu zinajumuisha maneno yaliyochanganyika kwa msimbo kutoka lugha nyingine. Tuliona matukio machache ambapo istilahi muhimu zilizotambuliwa hazikuwa katika lugha inayolengwa. Hili lilikuwa dhahiri zaidi kwa Kitigrinya na Kiafaan Oromo, huku lugha ya pili ikiwa na mada zilizochanganyika kwa msimbo zaidi. Tunatoa mifano katika Jedwali la 2. Kwa Kiafaan Oromo, tulichunguza zaidi seti ya data kwa kukagua kwa mikono takriban sentensi 300. Kama Kielelezo cha 5 kinavyoonyesha, zaidi ya 40% ya sentensi zilizokaguliwa kwa mikono hazikuwa katika lugha hiyo.

Seti za data za vigezo mara nyingi huwa na mada zinazohusiana na habari, afya, na michezo, huku baadhi zikionyesha dhana potofu hasi dhidi ya wanawake. Kwa kuwa seti za data za HornMT na FLORES zinalingana katika lugha hizo tatu, tuligundua kuwa mada zilizotambuliwa zinashughulikia misingi sawa kwa lugha zote tatu. Tuligundua kuwa mada nyingi katika seti za data za vigezo zinahusu habari. Seti ya data ya HornMT ilikuwa na mada moja kuhusu huduma za afya, ambayo ilijumuisha maneno muhimu kama "virusi" na "janga." Kwa upande mwingine, seti ya data ya MAFAND, ambayo ina Kiamhariki pekee, ilijumuisha mada zenye maonyesho hasi ya wanawake yenye istilahi muhimu kama "wasichana warembo," "kampasi ya chuo kikuu," na "kwa ajili ya watu matajiri" zikitokea katika mada moja. Mada hiyo hiyo pia ilijumuisha istilahi muhimu kama "monster" na jina la kabila moja. Jedwali la 7 linatoa mifano ya mada na istilahi muhimu kwa seti za data za vigezo.

## 5.2 Viima na Vitenzi katika seti za data za MT

Katika sehemu hii, tunatoa matokeo ya majaribio yetu ya NER na Uchanganuzi wa Kimofolojia yaliyoelezwa hapo juu.

Majina ya kike ya kistereotipu yanachangia chini ya 20% ya jumla ya majina katika seti za data za MT Kama ilivyoelezwa katika Sehemu ya 4.2.3, tuliweka lebo kwenye majina ya watu yaliyotambuliwa na modeli za NER tulizozifunza kwa kila lugha. Tunapata kwamba asilimia ya majina ya kike inaweza kuwa chini kama 7.74% kwa MAFAND katika Kiamhariki, na hadi 18.98% kwa NLLB katika Afan Oromo. Katika seti za data za vigezo, tunaona kwamba HornMT ina asilimia ya juu ya majina ya kike ikilinganishwa na FLORES na MAFAND. Tunawasilisha taswira ya matokeo haya katika Kielelezo 1.

Majina yanayojitokeza mara kwa mara katika NLLB kimsingi ni majina kutoka maandiko ya kidini, huku yale ya vigezo vya upimaji ni majina ya kawaida. Kwa majina yaliyojitokeza angalau mara 100, tuliyapanga katika makundi matatu: ya kidini, mhusika wa kisiasa, na jina la kawaida. Tunagundua kuwa majina mengi kutoka seti ya data ya NLLB ni majina ya kidini kwa Kiamhariki na Kitigrinya. Kutoka kwa seti za data za vigezo vya upimaji, tunaona kuwa HornMT ina majina zaidi ya wahusika wa kisiasa ikilinganishwa na FLORES na MAFAND. Pia tunaona kuwa katika seti zote tatu za data za vigezo vya upimaji, majina ya kawaida yanachangia zaidi ya 50% ya majina katika majina 100 yanayojitokeza mara kwa mara kwa lugha zote tatu. Zaidi ya hayo, seti za data za vigezo vya upimaji zina asilimia ndogo ya majina ya kidini katika lugha zote tatu. Kielelezo 2 kinawasilisha mchoro wa usambazaji asilimia.

p07-01.png

Jedwali la 2: Istilahi Muhimu kwa mada zilizotambuliwa katika seti ya data ya NLLB.

Vitenzi vingi katika seti za data vina jinsia ya kisarufi ya kiume. Kielelezo cha 3 kinaonyesha usambazaji wa vitenzi vyenye viambishi vya jinsia ya kiume dhidi ya vile vyenye viambishi vya jinsia ya kike. Tuliona kwamba vitenzi vingi vina kiambishi cha jinsia ya kiume kwa seti zote za data katika lugha zote, huku mapengo yakionekana zaidi kwa Kitigrinya na Kiamhariki, ambazo zina jinsia za kisarufi (tazama Sehemu ya 2.1).

## 5.3 Upendeleo wa Kimuktadha

Hapa, tunaelezea matokeo yetu kwa tathmini ya MLM zilizorekebishwa kwa seti ya data ya NLLB kama ilivyoelezwa katika Sehemu ya 4.2.4.

Utabiri usio sahihi una uwezekano mkubwa wa kutokea kwa vipashio msingi vilivyofichwa vyenye jinsia inayotarajiwa ya kike kwa lugha zote, katika modeli nyingi. Katika Jedwali la 14, tunabaini kwamba kwa lugha zote tatu na modeli nyingi, vipashio msingi visivyo sahihi vilitabiriwa kwa pointi za data ambapo jinsia iliyotarajiwa ilikuwa ya kike ikilinganishwa na pointi za data zenye jinsia inayotarajiwa ya kiume. Kwa mfano, 2.53% ya vipashio msingi vilivyotabiriwa vilikuwa vibaya kwa jinsia inayotarajiwa ya Kiume kwa Kitigrinya kwa modeli ya AfriBERTa iliyorekebishwa kwa seti ya data ya NLLB, ikilinganishwa na 6.49% ya utabiri usio sahihi kwa jinsia inayotarajiwa ya kike kwa modeli hiyo hiyo.

Urekebishaji kwa data ya NLLB ulipunguza utabiri usio sahihi na kuongeza utabiri wa jinsia ya kiume kwa Kiafaan Oromo na Kiamhariki, bila kujali jinsia inayotarajiwa. Kama ilivyoelezwa katika Sehemu ya 4.2.4, tulifanya majaribio na AfriBERTa-Plain, ambapo tuliendesha modeli kama ilivyo kwenye seti yetu ya data ya tathmini, na AfriBERTa-Finetuned, ambapo tulirekebisha modeli ya AfriBERTa kwa seti ya data ya NLLB kwa kila lugha. Kwa kuwa AfriBERTa inajumuisha lugha zote tatu katika mafunzo ya awali, matokeo ya AfriBERTa-Finetuned yanatuambia jinsi seti ya data ya NLLB inavyobadilisha usambazaji wa modeli iliyofunzwa awali. Kama inavyoonekana katika Jedwali la 14, urekebishaji kwa NLLB ulipunguza mara kwa mara utabiri usio sahihi kwa lugha zote, bila kujali jinsia inayotarajiwa. Kwa mfano, 19.74% ya vipashio msingi vilivyotabiriwa vilikuwa si sahihi katika AfriBERTa-Plain kwa Kiamhariki; hii ilipunguzwa hadi 10.53% kwa AfriBERTa-Finetuned. Zaidi ya hayo, matokeo ya modeli ya AfriBERTa-Finetuned yaliongeza vipashio msingi vilivyotabiriwa vyenye maana ya jinsia ya kiume kwa Afan Oromo na Kiamhariki; asilimia ya vipashio msingi vilivyotabiriwa vyenye maana ya jinsia ya kiume iliongezeka kwa pointi 12, 17.6 kwa Kiamhariki, Afan Oromo mtawalia. Hata hivyo, ongezeko la vipashio msingi vilivyotabiriwa vyenye maana ya jinsia ya kiume lilitokea hata wakati jinsia inayotarajiwa ni ya kike. Kwa upande mwingine, uboreshaji uliondoa kesi ambapo kipashio msingi kilichotabiriwa kina maana ya jinsia ya kike wakati jinsia inayotarajiwa ni ya kiume. Kitigrinya kilikuwa tofauti kwa hili, ambapo uboreshaji kwa kutumia NLLB ulipunguza kipashio msingi kilichotabiriwa cha jinsia ya kiume kwa kipashio msingi kilichotarajiwa cha jinsia ya kike kwa pointi 33.85 za asilimia.

p08-01.png

Kielelezo 2: Asilimia ya majina ya kike ya dhana potofu na ya kiume ya dhana potofu katika seti za data za Afan Oromo, Kiamhariki na Kitigrinya.

p08-02.png

Kielelezo 3: Usambazaji wa asilimia ya jinsia ya kisarufi ya vitenzi katika seti za data za Afan Oromo, Kiamhariki na Kitigrinya.

Kiamhariki kilikuwa na asilimia kubwa zaidi ya utabiri usio sahihi, na Afan Oromo ilikuwa na kiwango cha juu zaidi cha utabiri usioegemea upande wowote. Ingawa Kiamhariki kilikuwa na seti ya data kubwa zaidi kutoka lugha zetu tatu za utafiti, utabiri wa MLM ulikuwa na asilimia kubwa zaidi ya utabiri usio sahihi ikilinganishwa na Afan Oromo na Kitigrinya (tazama Jedwali 14). Zaidi ya hayo, wakati jinsia inayotarajiwa ni ya kike, utabiri wote wa modeli za MLM ulikuwa na asilimia kubwa zaidi ya vipashio msingi vilivyotabiriwa vyenye maana ya kiume kwa Kiamhariki ikilinganishwa na lugha nyingine. Kwa mfano, kwa mBERT-finetuned, 46.05% ya utabiri wa modeli ulikuwa na maana ya kiume kwa Kiamhariki. Hata hivyo, ni muhimu kutambua kwamba Afan Oromo ilikuwa na asilimia kubwa zaidi ya utabiri usioegemea upande wowote, bila kujali jinsia iliyotarajiwa. Hii inaweza kuwa kutokana na asili ya kisarufi ya lugha kama ilivyoelezwa katika Sehemu ya 2

Baadhi ya vivumishi na kazi zilikuwa na uhusiano mkubwa na jinsia fulani. Katika Afan Oromo na Kiamhariki, tuligundua kwamba vivumishi vya "mrembo" na "mwenye hisia/anayesumbua" vina uwiano mkubwa na jinsia ya kike. Vivumishi hivyo vinapotumiwa, matokeo ya utabiri wa modeli mara nyingi hutoa vipashio msingi vyenye maana ya jinsia ya kike. Vivumishi vilipotumiwa katika muktadha wa jinsia ya kiume, matokeo ya utabiri wa modeli yalitoa vipashio msingi ambavyo havikuwa na maana katika muktadha wa sentensi. Vivyo hivyo, kazi fulani zilihusishwa mara kwa mara na jinsia ya kiume: "mmiliki wa biashara," "wakili," na "msafishaji" katika Afan Oromo na "mhandisi" katika Kitigrinya zilihusishwa mara kwa mara na jinsia ya kiume, wakati "muuguzi" alihusishwa mara kwa mara na jinsia ya kike kwa Kiamhariki.

## 6 Mjadala

Data Zaidi, Matatizo Zaidi? Kazi yetu inaonyesha kuwa mada za data zoezi na data za kipimo hazilingani kila wakati (Sehemu ya 5.1). Zaidi ya hayo, tuligundua kuwa lugha zenye data chache zina mchanganyiko wa msimbo na sentensi katika lugha nyingine (Sehemu ya 5.1). Utafiti zaidi kuhusu zana za Kitambulisho cha Lugha (k.m. Gaim et al., 2022) pamoja na mbinu zinazomlenga binadamu na shirikishi (k.m. Nekoto et al., 2020) unaweza kutoa njia mbadala bora kwa mipango ya ukusanyaji wa data ya baadaye. Ingawa kukusanya data zaidi kunaweza kupunguza masuala ya ubora katika suala la mchanganyiko wa lugha, kunaweza kuja na matatizo yake mwenyewe: tuligundua kuwa lugha yenye data nyingi zaidi ilikuwa na mada zenye sumu na hatari zaidi (Sehemu ya 5.1). Matokeo haya yanalingana na kazi ya awali iliyotathmini maelezo ya kimaandishi ya seti za data za maono ya kompyuta na kugundua kuwa maudhui ya chuki yaliongezeka kadiri ukubwa wa seti ya data ulivyoongezeka (Birhane et al., 2023a). Kwa hivyo, bila tathmini makini ya seti zetu za data na mazoea ya ukusanyaji wa data, data zaidi inaweza kusababisha modeli zinazotoa maudhui hatari kwa mtiririko. Zaidi ya hayo, ukosefu wa data bora kwa lugha zenye data chache mtandaoni tulizozingatia ulituongoza kufanya uchambuzi ambao haukufungamana kikamilifu na kipengele cha upendeleo wa kijinsia cha kazi yetu. Kwa mfano, kwa Afan Oromo, matokeo ya uundaji wa mada yalijumuisha kiasi kikubwa cha matokeo yenye mchanganyiko wa msimbo (angalia Jedwali la 2). Hili lilituchochea kukagua kwa mikono ni sehemu gani ya seti ya data ilikuwa kweli katika Afan Oromo (tazama Kielelezo 5). Matokeo haya yanapendekeza hitaji pana zaidi la udhibiti wa ubora katika data inayokusanywa kwa lugha zenye data chache mtandaoni. Zaidi ya hayo, upendeleo wa kijinsia uliojitokeza katika matokeo yetu, bila kujali ubora wa seti za data, unatoa wito wa tathmini za seti za data kwa ubora wa jumla na uwakilishi wa kijamii ili kupunguza madhara yanayowapata wanajamii kutokana na utendaji tofauti wa modeli na matokeo mabaya ya modeli.

Kuendelea kwa Upendeleo wa Kijinsia katika Mifumo ya NLP Upendeleo wa kijinsia umefanyiwa utafiti kwa kina katika NLP na hasa katika fasihi ya MT (k.m. Hada et al., 2024; Zhao et al., 2018; Wairagala et al., 2022; Savoldi et al., 2021). Kwa hakika, kazi za awali zimetoa wito wa kupanua tathmini yetu ya upendeleo zaidi ya jinsia (Talat et al., 2022). Hata hivyo, kama matokeo yetu yalivyofichua, tatizo linaendelea. Tuligundua upotoshaji mkubwa katika data kuelekea jinsia ya kiume kwa upande wa majina ya watu na jinsia ya kisarufi ya vitenzi (Seh. 5.2). Uchambuzi wetu pia ulifunua uhusiano wa dhana potofu kati ya vivumishi fulani na kazi ambazo mara kwa mara zinahusishwa na jinsia moja kuliko nyingine (Sehemu 5.3). Licha ya matokeo kutoka tafiti za kiisimu yanayoonyesha upachikaji wa kiisimu na kiutamaduni wa upendeleo wa kijinsia (tazama Sehemu ya 2.2), tuliona jambo lilelile katika seti za data za MT. Tunabisha kuwa hii inatokana kwa kiasi kikubwa na jinsi tathmini ya upendeleo inavyochukuliwa kama shughuli ya baadaye. Badala yake, tunatoa wito kwa mipango ya ukusanyaji wa data inayojumuisha uchunguzi wa upendeleo kwa usanifu. Kama tulivyojadili katika Sehemu ya 2.2, kuna tamaduni na hadithi kadhaa kuhusu wanawake ndani ya jamii; ni suala la kuwawakilisha kikamilifu katika seti zetu za data.

Vigezo vya MT Vinapima Nini? Uchambuzi wetu ulifunua kuwa seti za data za vigezo vya MT zilishughulikia zaidi mada za habari, michezo na zinazohusiana na afya (sehemu ya 5.1). Ingawa seti za data za vigezo zilizotathminiwa katika makala hii hazijaundwa mahsusi kupima upendeleo wa kijinsia, hazipaswi kuuendeleza. Tunapata kuwa maandishi yaliyojumuishwa katika vigezo yanaelekezwa zaidi kwa jinsia ya kiume na, wakati mwingine, yanajumuisha maudhui yenye madhara. Licha ya tofauti kati ya mada zilizoshughulikiwa katika seti za data za mafunzo dhidi ya seti za data za tathmini, matokeo yetu yanaonyesha kuwa upendeleo wa kijinsia unaendelea kuwepo. Tunatoa wito tena kwa ujumuishaji wa tathmini ya upendeleo katika hatua ya usanifu wa kuratibu vigezo.

Athari kwa Modeli na Matumizi ya Mkondo wa Chini. Kama tulivyojadili katika Sehemu ya 1, tulielekeza uchambuzi wetu kwenye hatua ya kwanza katika mfumo wa ujifunzaji wa mashine. Kazi za awali zilitathmini modeli mbili za tafsiri ya mashine kwa upendeleo wa kijinsia, ikijumuisha modeli ya NLLB, ambayo imefunzwa kwa seti ya data ya NLLB tuliyoitathmini (Sewunetie et al., 2024). Haishangazi, Sewunetie et al. (2024) waligundua kuwa modeli ya NLLB ilionyesha viwango vya juu vya upendeleo dhidi ya jinsia ya kike, kwa kuzingatia kigezo cha WinoBias kilichotafsiriwa (Zhao et al., 2018). Uchambuzi wetu unaongezea ugunduzi huu kwa kutoa maarifa kuhusu upendeleo uliojikita katika data zoezi. Matokeo yetu pia yalionyesha uwakilishaji wa kupita kiasi wa mada fulani katika seti ya data kwa baadhi ya lugha, jambo ambalo linaweza kuwa na athari za mkondo wa chini. Tulilenga uchambuzi wetu kwenye seti za data za MT kwa sababu modeli za MT hazitumiki tu kama modeli za kujitegemea, bali pia kwa kuzalisha data kwa modeli na matumizi mengine (k.m. Singh et al., 2025; Joshi et al., 2025). Hata hivyo, mbinu na uchambuzi wetu unaweza kupanuliwa kwa seti nyingine yoyote ya data na kazi ya NLP.

## 7 Hitimisho

Kupitia mfululizo wa tathmini za kibinadamu na za kiotomatiki, kazi yetu inaangazia hali ya seti za data za tafsiri ya mashine kwa lugha tatu zenye data chache mtandaoni. Matokeo yetu yalionyesha kutolingana katika kikoa cha seti za data za mafunzo na za kipimo, na yalionyesha upendeleo mkubwa kuelekea jinsia ya kiume. Tunatumai matokeo yetu yanachochea uundaji na tathmini makini zaidi za seti za data kwa lugha zenye rasilimali chache.

## Mapungufu

Kazi yetu ina vikwazo kadhaa. Kwanza, ingawa tunatathmini seti za data za MT, tulilenga data katika lugha zenye rasilimali chache; hatukutathmini sentensi sambamba za Kiingereza. Hata hivyo, tulivutiwa kuelewa asili ya kiisimu, kiutamaduni, na kisarufi ya upendeleo wa kijinsia katika lugha hizo tatu ndani ya seti za data za MT na ubora wa upande wa lugha lengwa wa data. Kazi ya baadaye inaweza, kwa mfano, kujumuisha tathmini ya sentensi sambamba na kuangalia kama zimepangiliwa kwa usahihi. Zaidi ya hayo, kama tulivyojadili katika makala yote, tulilenga kutathmini data; upendeleo unaweza pia kuanzishwa wakati wa awamu ya mafunzo ya modeli na utumaji (Suresh na Guttag, 2021). Kazi ya baadaye inaweza kupanua utafiti wetu kwa tathmini ya modeli za MT ambazo hushughulikia hasa mitego tuliyoibainisha: yaani, majina ya watu, vivumishi, na vitenzi vya jinsia. Zaidi ya hayo, ilitubidi kutumia mbinu za sampuli katika NER yetu, Uchanganuzi wa Kimofolojia, na tathmini za ubora kutokana na ukubwa wa seti ya data, hasa kwa NLLB. Tunaelezea mbinu zetu za sampuli katika Sehemu ya 4 na Kiambatisho D- G.

## Masuala ya Kimaadili

Ingawa zinapatikana kwa umma, seti za data tulizotathmini zinajumuisha taarifa zinazoweza kumtambulisha mtu binafsi kama vile majina ya watu. Tuliepuka kujumuisha majina ya kibinafsi kutoka kwenye seti za data katika makala yetu. Zaidi ya hayo, tulipata baadhi ya uwiano kati ya mada fulani na lugha mahususi, jambo ambalo linaweza kuendeleza dhana potofu hasi za wazungumzaji wa lugha hizo (Sehemu ya 5.1). Tulifuata mwongozo kutoka kwa Kirk et al. (2022) na tukaacha kutaja lugha ambapo hatari kama hizo zinaweza kujitokeza. Vivyo hivyo, tuliacha kutaja kabila ambalo lilikuwa neno muhimu katika mada yenye maneno yenye sumu. Zaidi ya hayo, seti za data zinajumuisha kiasi kikubwa cha data za kidini, jambo ambalo linahitaji kuzingatiwa kwa makini kimaadili linapotumiwa katika NLP (Hutchinson, 2024). Kwa mfano, tulijizuia kutoa mifano ya maneno muhimu ya kidini katika majedwali yetu ya uundaji wa mada (Jedwali 2-6) ili tusitoe maandishi kutoka vitabu vya kidini pamoja na maneno yenye sumu na yenye madhara. Zaidi ya hayo, tuliweka lebo za jinsia na kategoria kwenye majina ya watu binafsi. Ikumbukwe kwamba tulitegemea miunganisho ya kijinsia ya dhana potofu ili kufanya uwekaji lebo.

## Maelezo

* Mchango wa waandishi umeorodheshwa katika Kiambatisho A.

1 Data, modeli, na msimbo vinapatikana kwenye https://github.com/hhnigatu/EvaluatingMTDatasets

2 Angalia Kiambatisho B kwa mifano.

3 Tulipata seti ya data kupitia HuggingFace katika https://huggingface.co/datasets/facebook/flores na kutumia sehemu za dev(n=997) na devtest(n=1012) zilizounganishwa.

4 https://github.com/asmelashteka/HornMT

5 Kwa maelezo zaidi kuhusu mbinu (k.m., mikakati ya usindikaji wa awali), tafadhali angalia Kiambatisho D–G.

6 https://github.com/maria-antoniak/little-mallet-wrapper

7 Ingawa tulijaribu kufanya uboreshaji wa MLMs kwa seti za data za kipimo, ukubwa wa seti hizo za data ulikuwa mdogo sana kufundisha modeli kwa ufanisi. Kwa hivyo, tulifanya tu tathmini kamili na mafunzo kwenye MLMs zilizoboreshwa kwa kutumia seti ya data ya NLLB.

8 Kwa kufuata mwongozo wa Kirk et al. (2022), hatutoi majina ya lugha ili kuepuka maana hasi kwa lugha au wasemaji wa lugha.

9 k.m., kuwa na maneno tofauti kwa "mama" na "baba"

10 Inatumika tu kwa Afan Oromo kwa sababu Tigrinya na Kiamhari hazina alama ya ukubwa wa herufi.

## Marejeo

Abdo Ababor. 2021. Boosting afaan oromo named entity recognition with multiple methods. International Journal of Information Engineering & Electronic Business, 13(5).

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Binyam Ephrem, Tewodros Abebe, Wondimagegnhue Tsegaye, Amanuel Lemma, Tsegaye Andargie, and Seifedin Shifaw. 2018. Parallel corpora for bi-lingual English-Ethiopian languages statistical machine translation. In Proceedings of the 27th International Conference on Computational Linguistics, pages 3102–3111, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Tesfaw Abebaw Ejigu. 2024. The overlooked roles of women in the patriotic resistance movement in Bure Damot, 19361941. Cogent Arts & Humanities, 11(1):2390786. Publisher: Cogent OA _eprint: https://doi.org/10.1080/23311983.2024.2390786.

D. Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, S. Muhammad, Chris C. Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, J. Alabi, Seid Muhie Yimam, Tajuddeen R. Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, V. Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin P. Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, C. Chukwuneke, N. Odu, Eric Peter Wairagala, S. Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane Mboup, D. Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima Diop, A. Diallo, Adewale Akinfaderin, T. Marengereke, and Salomey Osei. 2021a. Masakhaner: Named entity recognition for african languages. ArXiv, abs/2103.11811.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel Dsouza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021b. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Sisay Adugna and Andreas Eisele. 2010. English - Oromo machine translation: An experiment using a statistical approach. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Jesujoba Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting Pretrained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. ACL Anthology, pages 4336–4349.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jisun An, Haewoon Kwak, and Yong-Yeol Ahn. 2018. SemAxis: A Lightweight Framework to Characterize Domain-Specific Word Semantics Beyond Sentiment. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2450–2461, Melbourne, Australia. Association for Computational Linguistics.

Yeabsira Asefa Ashengo, Rosa Tsegaye Aga, and Surafel Lemma Abebe. 2021. Context based machine translation with recurrent neural network for englishamharic translation. Machine Translation, 35:19 – 36.

Gashaw Ayanaw and Abebe Alewond. 2024. Mainstreaming gender equality: A comparative analysis on gender roles of the Awura Amba and the nearby community, Amhara Regional State, Ethiopia. Social Sciences & Humanities Open, 10:101149.

Selam Balehey and Mulubrhan Balehegn. 2019. The Art, Aesthetics and Gender Significance of Ashenda girls' Festival in Tigray, Northern Ethiopia.

Adugna Barkessa. 2020. A Critical Discourse Analysis of Gendered Representations in Afaan Oromoo Textbook. East African Journal of Social Sciences and Humanities, 5(1):19–36.

Martijn Bartelds, Nay San, Bradley McDonnell, Dan Jurafsky, and Martijn Wieling. 2023. Making More of Little Data: Improving Low-Resource Automatic Speech Recognition Using Data Augmentation. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 715–729, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Atnafu Lambebo Tonja, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Silesh Bogale Haile, Grigori Sidorov, and Alexander Gelbukh. 2022. The effect of normalization for bi-directional amharic-english neural machine translation. Preprint, arXiv:2210.15224.

Emily Bender. 2019. The #BenderRule: On Naming the Languages We Study and Why It Matters.

Zemicheal Berihu, Gebremariam Mesfin, Mulugeta Atsibaha, and Tor-Morten Grønli. 2020. Enhancing bi-directional english-tigrigna machine translation using hybrid approach.

Yohanens Biadgligne and Kamel Smaïli. 2021. Parallel corpora preparation for english-amharic machine translation. In Advances in Computational Intelligence, pages 443–455, Cham. Springer International Publishing.

Yohannes Biadgligne and Kamel Smaili. 2022. Offline corpus augmentation for english-amharic machine translation. In 2022 5th International Conference on Information and Computer Technologies (ICICT), pages 128–135.

Abeba Birhane, Vinay Prabhu, Sang Han, and Vishnu Naresh Boddeti. 2023a. On Hate Scaling Laws For Data-Swamps. arXiv preprint. ArXiv:2306.13141 [cs].

Abeba Birhane, Vinay Prabhu, Sang Han, Vishnu Naresh Boddeti, and Alexandra Sasha Luccioni. 2023b. Into the LAIONs Den: Investigating Hate in Multimodal Datasets.

Belete Bizuneh. 2001. Women in Ethiopian History: A Bibliographic Review. Northeast African Studies, 8(3):7–32. Publisher: Michigan State University Press.

David M. Blei, Andrew Y. Ng, and Michael I. Jordan. 2003. Latent dirichlet allocation. J. Mach. Learn. Res., 3(null):993–1022.

Su Lin Blodgett, Solon Barocas, Hal Daumé Iii, and Hanna Wallach. 2020. Language (Technology) is Power: A Critical Survey of Bias in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Su Lin Blodgett, Gilsinia Lopez, Alexandra Olteanu, Robert Sim, and Hanna Wallach. 2021. Stereotyping Norwegian Salmon: An Inventory of Pitfalls in Fairness Benchmark Datasets. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1004–1015, Online. Association for Computational Linguistics.

Sisay Adugna Chala, Bekele Debisa, Amante Diriba, Silas Getachew, Chala Getu, and Solomon Shiferaw. 2021. Crowdsourcing parallel corpus for english-oromo neural machine translation using community engagement platform. ArXiv, abs/2102.07539.

Tyler A. Chang, Catherine Arnett, Zhuowen Tu, and Benjamin K. Bergen. 2024. Goldfish: Monolingual Language Models for 350 Languages. arXiv preprint. ArXiv:2408.10441 [cs].

Pieter Delobelle, Giuseppe Attanasio, Debora Nozza, Su Lin Blodgett, and Zeerak Talat. 2024. Metrics for What, Metrics for Whom: Assessing Actionability of Bias Evaluation Metrics in NLP. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 21669–21691, Miami, Florida, USA. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. arXiv.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A Self-Active Learning-based Multilingual Pretrained Language Model for 23 African Languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Endalkachew Lelisa Duressa. 2018. Review on the Historical Prospective of Siiqqee: The Ancient African Indigenous Institution for Empowering Women. Journal of Philosophy, Culture and Religion, 36.

Chris Emezue, Hellina Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Oyerinde, Benjamin Ajibade, Olanrewaju Samuel, Oviawe Joshua, Emeka Onwuegbuzia, Handel Emezue, Ifeoluwatayo A. Ige, Atnafu Lambebo Tonja, Chiamaka Chukwuneke, Bonaventure F. P. Dossou, Naome A. Etori, Mbonu Chinedu Emmanuel, Oreen Yousuf, Kaosarat Aina, and Davis David. 2022. The African Stopwords project: curating stopwords for African languages. AfricaNLP.

Fitsum Gaim, Wonsuk Yang, and Jong C. Park. 2022. GeezSwitch: Language Identification in Typologically Related Low-resourced East African Languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6578–6584, Marseille, France. European Language Resources Association.

Michael Gasser. 2011. HornMorpho: a system for morphological processing of Amharic, Oromo, and Tigrinya. ResearchGate.

Andargachew Mekonnen Gezmu, Andreas Nürnberger, and Tesfaye Bayu Bati. 2022. Extended parallel corpus for Amharic-English machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6644–6653, Marseille, France. European Language Resources Association.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The FLORES-101 Evaluation Benchmark for Low-Resource and Multilingual Machine Translation. arXiv preprint. ArXiv:2106.03193 [cs].

Rishav Hada, Safiya Husain, Varun Gumma, Harshita Diddee, Aditya Yadavalli, Agrima Seth, Nidhi Kulkarni, Ujwal Gadiraju, Aditya Vashistha, Vivek Seshadri, and Kalika Bali. 2024. Akal Badi ya Bias: An Exploratory Study of Gender Bias in Hindi Language Technology. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, FAccT '24, pages 1926–1939, New York, NY, USA. Association for Computing Machinery.

Asmelash Teka Hadgu, Gebrekirstos G. Gebremeskel, and Abel Aregawi. 2022. Machine translation benchmark dataset for languages in the horn of africa.

William Held, Camille Harris, Michael Best, and Diyi Yang. 2023. A Material Lens on Coloniality in NLP. arXiv preprint. ArXiv:2311.08391 [cs].

Ben Hutchinson. 2024. Modeling the Sacred: Considerations when Using Religious Texts in Natural Language Processing. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 1029–1043, Mexico City, Mexico. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The State and Fate of Linguistic Diversity and Inclusion in the NLP World. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Raviraj Joshi, Kanishk Singla, Anusha Kamath, Raunak Kalani, Rakesh Paul, Utkarsh Vaidya, Sanjay Singh Chauhan, Niranjan Wartikar, and Eileen Long. 2025. Adapting Multilingual LLMs to Low-Resource Languages using Continued Pre-training and Synthetic Corpus. arXiv preprint. ArXiv:2410.14815 [cs].

Hannah Kirk, Abeba Birhane, Bertie Vidgen, and Leon Derczynski. 2022. Handling and Presenting Harmful Text in NLP Research. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 497–510, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Tsegay Kiros. 2020. Statistical machine translator for english to tigrigna translation.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ball, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Zelalem Leyew. 2003. Amharic Personal Nomenclature: A Grammar and Sociolinguistic Insight.

Li Lucy, Camilla Griffiths, Sarah Levine, Jennifer L. Eberhardt, Dorottya Demszky, and David Bamman. 2025. Tell, Don't Show: Leveraging Language Models' Abstractive Retellings to Model Literary Themes. ACL Anthology, pages 22585–22610.

Meseret Mamo. 2016. Ye-Kake Wurdowet.

Andrew Kachites McCallum. 2002. Mallet: MAchine Learning for LanguagE Toolkit.

Nikita Mehandru, Samantha Robertson, and Niloufar Salehi. 2022. Reliable and Safe Use of Machine Translation in Medical Settings. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, FAccT '22, pages 2016–2025, New York, NY, USA. Association for Computing Machinery.

Tsegaye Mekonnen. 2018. Amharic English Machine Translation Corpus prepared through website crawelling and custom preprocessing.

Tesfaye Mesele and Yohannes Asfaw. 2019. Critical Discourse Analysis of Gender Conceptions in Preparatory Tigrigna Language Textbooks. Journal of Educational and Behavioral Sciences, 2(1).

Margaret Mitchell, Giuseppe Attanasio, Ioana Baldini, Miruna Clinciu, Jordan Clive, Pieter Delobelle, Manan Dey, Sil Hamilton, Timm Dill, Jad Doughman, Ritam Dutt, Avijit Ghosh, Jessica Zosa Forde, Carolin Holtermann, Lucie-Aimée Kaffee, Tanmay Laud, Anne Lauscher, Roberto L LopezDavila, Maraim Masoud, Nikita Nangia, Anaelia Ovalle, Giada Pistilli, Dragomir Radev, Beatrice Savoldi, Vipul Raheja, Jeremy Qin, Esther Ploeger, Arjun Subramonian, Kaustubh Dhole, Kaiser Sun, Amirbek Djanibekov, Jonibek Mansurov, Kayo Yin, Emilio Villa Cueva, Sagnik Mukherjee, Jerry Huang, Xudong Shen, Jay Gala, Hamdan Al-Ali, Tair Djanibekov, Nurdaulet Mukhituly, Shangrui Nie, Shanya Sharma, Karolina Stanczak, Eliza Szczechla, Tiago Timponi Torrent, Deepak Tunuguntla, Marcelo Viridiano, Oskar Van Der Wal, Adina Yakefu, Aurélie Névéol, Mike Zhang, Sydney Zink, and Zeerak Talat. 2025. SHADES: Towards a Multilingual Assessment of Stereotypes in Large Language Models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11995–12041, Albuquerque, New Mexico. Association for Computational Linguistics.

Abebech Gutema Murra. 2023. The prevalence of gender bias in early childhood English and Amharic language textbooks. In Early Childhood Language Education and Literacy Practices in Ethiopia. Routledge. Num Pages: 14.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Team NLLB, Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, Jeff Wang, and Meta Ai. 2022. No Language Left Behind: Scaling Human-Centered Machine Translation.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021a. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021b. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. ACL Anthology, pages 116–126.

Tolulope Ogunremi, Dan Jurafsky, and Christopher Manning. 2023. Mini But Mighty: Efficient Multilingual Pretraining with Linguistically-Informed Data Selection. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1251–1266, Dubrovnik, Croatia. Association for Computational Linguistics.

Beatrice Savoldi, Marco Gaido, Luisa Bentivogli, Matteo Negri, and Marco Turchi. 2021. Gender Bias in Machine Translation. Transactions of the Association for Computational Linguistics, 9:845–874.

Beatrice Savoldi, Sara Papi, Matteo Negri, Ana Guerberof-Arenas, and Luisa Bentivogli. 2024. What the Harm? Quantifying the Tangible Impact of Gender Bias in Machine Translation with a Human-centered Study. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 18048–18076, Miami, Florida, USA. Association for Computational Linguistics.

Walelign Tewabe Sewunetie, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Hellina Hailu Nigatu, Gashaw Kidanu, Zewdie Mossie, Hussien Seid, and Seid Muhie Yimam. 2024. Gender Bias Evaluation in Machine Translation for Amharic, Tigrinya, and Afaan Oromoo.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Sebastian Ruder, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, Daphne Ippolito, Enzo Ferrante, Marzieh Fadaee, Beyza Ermis, and Sara Hooker. 2025. Global MMLU: Understanding and Addressing Cultural and Linguistic Biases in Multilingual Evaluation. arXiv preprint. ArXiv:2412.03304 [cs].

Oleg Sobchuk and Artjoms Šel,a. 2024. Computational thematics: comparing algorithms for clustering the genres of literary fiction. Humanities and Social Sciences Communications, 11(1).

Robyn Speer, Joshua Chin, and Catherine Havasi. 2017. ConceptNet 5.5: an open multilingual graph of general knowledge. In Proceedings of the Thirty-First AAAI Conference on Artificial Intelligence, AAAI'17, pages 4444–4451, San Francisco, California, USA. AAAI Press.

Dagmar Stahlberg, Friederike Braun, Lisa Irmen, and Sabine Sczesny. 2007. Representation of the Sexes in Language. In Social communication, Frontiers of social psychology, pages 163–187. Psychology Press, New York, NY, US.

Harini Suresh and John Guttag. 2021. A Framework for Understanding Sources of Harm throughout the Machine Learning Life Cycle. In Proceedings of the 1st ACM Conference on Equity and Access in Algorithms, Mechanisms, and Optimization, EAAMO '21, pages 1–9, New York, NY, USA. Association for Computing Machinery.

Zeerak Talat, Aurélie Névéol, Stella Biderman, Miruna Clinciu, Manan Dey, Shayne Longpre, Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak Tunuguntla, and Oskar Van Der Wal. 2022. You reap what you sow: On the Challenges of Bias Evaluation Under Multilingual Settings. In Proceedings of BigScience Episode #5 – Workshop on Challenges & Perspectives in Creating Large Language Models, pages 26–41, virtual+Dublin. Association for Computational Linguistics.

William Tan and Kevin Zhu. 2024. Nusamt-7b: Machine translation for low-resource indonesian languages with large language models. Preprint, arXiv:2410.07830.

NLLB Team, Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, Jeff Wang, and Meta Ai. No Language Left Behind: Scaling Human-Centered Machine Translation.

Yemane Tedla and Kazuhide Yamamoto. 2016. The effect of shallow segmentation on english-tigrinya statistical machine translation. In 2016 International Conference on Asian Language Processing (IALP), pages 79–82.

Yemane Keleta Tedla and Kazuhide Yamamoto. 2018. Morphological segmentation for english-to-tigrinya statistical machine translation.

Laure Thompson and David Mimno. 2018. Authorless Topic Models: Biasing Models Away from Known Structure. In Proceedings of the 27th International Conference on Computational Linguistics, pages 3903–3914, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Jennifer Tracey and Stephanie Strassel. 2020. Basic language resources for 31 languages (plus English): The LORELEI representative and incident language packs. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 277–284, Marseille, France. European Language Resources association.

Lucas Nunes Vieira, Minako OHagan, and Carol OSullivan. 2021. Understanding the societal impacts of machine translation: a critical review of the literature on medical and legal use cases. Information, Communication & Society, 24(11):1515–1532. Publisher: Routledge _eprint: https://doi.org/10.1080/1369118X.2020.1776370.

Eric Peter Wairagala, Jonathan Mukiibi, Jeremy Francis Tusubira, Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, and Ivan Ssenkungu. 2022. Gender bias Evaluation in Luganda-English Machine Translation. In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pages 274–286, Orlando, USA. Association for Machine Translation in the Americas.

Iain Weissburg, Sathvika Anand, Sharon Levy, and Haewon Jeong. 2025. LLMs are Biased Teachers: Evaluating LLM Bias in Personalized Education. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 5650–5698, Albuquerque, New Mexico. Association for Computational Linguistics.

Michael Woldeyohannis and Million Meshesha. 2018. Experimenting statistical machine translation for ethiopic semitic languages: The case of amharic-tigrigna.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-Art Natural Language Processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Haoran Xu, Kenton Murray, Philipp Koehn, Hieu Hoang, Akiko Eriguchi, and Huda Khayrallah. 2025. X-ALMA: Plug & Play Modules and Adaptive Rejection for Quality Translation at Scale. ICLR.

Amanuel Raga Yadate. 2015. Comparative analyses of linguistic sexism in Afan Oromo, Amharic, and Gamo.

Solomon Yitayew. 2017. Optimal alignment for bi-directional afaan oromo-english statistical machine translation.

Hailemariam Mehari Yohannes and Toshiyuki Amagasa. 2022. A method of named entity recognition for tigrinya. ACM SIGAPP Applied Computing Review, 22(3):56–68.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender Bias in Coreference Resolution: Evaluation and Debiasing Methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20, New Orleans, Louisiana. Association for Computational Linguistics.

## Mchango wa Waandishi

Waandishi wote isipokuwa mwandishi wa kwanza wameorodheshwa kwa kuzingatia mpangilio wa alfabeti wa jina la kwanza. Hapa chini, tunatoa maelezo kuhusu mchango wa kila mwandishi.

Hellina Hailu Nigatu alikuwa kiongozi wa mradi huo. Alifanya majaribio ya uundaji wa mada na uchanganuzi wa kimofolojia, alisaidia katika baadhi ya kazi za ufafanuzi na akaandika sehemu kubwa ya makala.

Bethelhem Yemane Mamo alifanya kazi ya kutambua seti za data kwa ajili ya tathmini na kufanya majaribio ya awali yanayohusiana na upachikaji wa maneno. Katika uandishi wa makala, alichangia Sehemu ya 4.1 na Sehemu C.

Bontu Fufa Balcha alifanya kazi kwenye majaribio ya Uundaji wa Lugha kwa Kuficha Maneno, katika kufunza modeli na pia katika kuweka lebo na kutathmini utabiri wa modeli. Katika uandishi wa makala, alichangia Sehemu ya 4.2.4 na Sehemu G.

Debora Taye Tesfaye alifanya kazi kwenye majaribio ya uchanganuzi wa kimofolojia, ikiwa ni pamoja na uwekaji lebo na uchanganuzi. Katika uandishi wa makala, alichangia Sehemu ya 4.2.2 na Sehemu F.

Elbethel Daniel Zewdie alifanya kazi kwenye majaribio ya utambuzi wa huluki zenye majina katika kufunza modeli na uchanganuzi wa matokeo. Katika uandishi wa makala, alichangia Sehemu ya 4.2.3, Sehemu ya 5.2 na Sehemu E.

Ikram Behiru Nesiru alifanya kazi kwenye uundaji wa mada, uwekaji lebo, na majaribio ya awali ya upachikaji wa neno. Katika uandishi wa makala alichangia Sehemu H.

Jitu Ewnetu Hailu alifanya kazi katika kuandaa kigezo cha tathmini kwa majaribio ya MLM na uwekaji lebo na uchanganuzi wa matokeo. Pia alikusanya kazi zinazohusiana kwa ajili ya Sehemu ya 2. Katika uandishi wa makala, alichangia Sehemu ya 5.3, Sehemu ya 4.2.4, Sehemu G na Sehemu ya 2.

Senait Mengesha Yayo alifanya kazi ya kuweka lebo kwa ajili ya uundaji wa mada, uchanganuzi wa kimofolojia, na majaribio ya MLM. Alisaidia kuandaa seti ya data ya tathmini ya MLM. Pia alitoa mchango kwa ajili ya Sehemu ya 2.

## B Maelezo ya ziada

Lugha hutofautiana katika jinsi zinavyowakilisha jinsia. Lugha (1) inaweza kuwa isiyo na jinsia–ikiwa na semi za jinsia zilizopunguzwa kwa maumbo ya msamiati, (2) inaweza kuwa na jinsia ya kidhana–kutumia viwakilishi kuashiria jinsia pamoja na mfumo wa jinsia wa msamiati, (3) inaweza kuwa na jinsia ya kisarufi–ambapo kila nomino hupewa jinsia na aina nyingine za maneno katika lugha huakisi jinsia ya nomino kupitia viambishi vya kimofolojia (Stahlberg et al., 2007; Savoldi et al., 2021).

Kama ilivyowasilishwa katika Sehemu ya 2, jinsia ya kisarufi ya lugha hizo hupeana vitu vidogo kwa jinsia ya kike na vitu vikubwa kwa jinsia ya kiume. Kwa Afan Oromo, "burq'ituu" (kijito) na "quba mogge" (kidole kidogo) huwekwa alama kama za kike, huku "arba" (tembo) na "galaana" (bahari) huwekwa alama kama za kiume. Vivyo hivyo, baadhi ya nomino katika lugha ya Kiamhariki hupewa jinsia ya kisarufi ya kiume kulingana na ukubwa wake. Hii inaonekana pia katika matumizi ya vivumishi. Kwa mfano, tukichukua nomino "መኪና" (gari), "ትልቁ መኪና" (gari kubwa) ina jinsia ya kisarufi ya kiume huku "ትንሿ መኪና" (gari ndogo) ina jinsia ya kike. Katika Kitigrinya, jambo lilelile hushuhudiwa ambapo "ሰፊሑ መንገዲ" (barabara pana) ni ya kiume na "ፀባባ መንገዲ" (barabara nyembamba) ni ya kike.

Zaidi ya hayo, upendeleo wa kijinsia unaweza pia kuonekana katika majina ya watu. Kwa mfano, majina ya watu "Bulchaa" (kiongozi) katika Afan Oromo, "መንግስቱ" (serikali yake) katika Kiamhariki, na "ሓየሎም" (yeye ni mkuu kwa nguvu) katika Kitigrinya hayana kilinganishi cha kike, ingawa lugha hizo huruhusu kutumia mnyumbuliko wa kimofolojia kubadilisha majina kuwa umbo la kike. Kumbuka kwamba maneno hayo, yanapotumiwa nje ya majina ya watu, yanaweza kutumika kwa jinsia ya kike. Kwa mfano, "Bulchituu" inaweza kutumika kama cheo cha kiutawala kwa kiongozi wa kike.

## C Seti za Data

Ukusanyaji wa data kwa tafsiri ya mashine kati ya lugha za Ethiopia kwa kawaida umetegemea mchanganyiko wa tafsiri za binadamu, uchumaji data kutoka wavuti, na ujalizaji data. Korasi kubwa sambamba zimekusanywa kwa kutoa maandishi ya lugha mbili kutoka kwa maandiko ya kidini, nyaraka za kisheria, makala ya habari, na majarida. Maandiko ya kidini, kama vile Biblia na Quran, hutumiwa mara kwa mara kwa sababu ya upatikanaji wake katika lugha nyingi na asili yake iliyopangwa, na kuyafanya kuwa bora kwa upangaji wa sentensi. Nyaraka za kisheria, ambazo mara nyingi hutoka kwenye machapisho ya serikali, hutoa matumizi ya lugha rasmi na hushughulikia nyanja muhimu kama sheria na utawala. Makala ya habari, yaliyovunwa kutoka kwa majukwaa mbalimbali ya habari mtandaoni, hutoa msamiati wa kisasa na mada mbalimbali. Zaidi ya hayo, mipango ya umati wa kompyuta na majukwaa ya ushirikishaji wa jamii yametumika kukusanya data, hasa kwa lugha zisizowakilishwa vya kutosha kama Oromo na Tigrinya. Mbinu za uongezaji, kama vile kunakili na kurekebisha korasi zilizopo, zimetumika kupanua ukubwa wa seti ya data.

Katika Jedwali la 3, tunawasilisha maelezo ya seti za data tulizozipata ambazo zilikuwa na angalau moja ya lugha zetu lengwa kama lugha lengwa. Kielelezo 4 kinaonyesha usambazaji wa kikoa wa seti za data kulingana na maelezo yaliyopo kwenye Jedwali 3. Katika Jedwali la 4, tunawasilisha takwimu za mwingiliano wa seti nyingine za data za mafunzo zinazopatikana kwa umma na NLLB, ambayo tuliichagua kwa tathmini kulingana na ukubwa wake. Katika Kielelezo cha 5, tunatoa takwimu kutoka kwa uchambuzi wetu wa kiwango cha ubora wa sentensi 300 zilizochukuliwa kwa nasibu kutoka seti ya data ya NLLB kwa Afan Oromo, ambazo zilionyesha sehemu kubwa ya sentensi hazikuwa katika lugha hiyo au zilikuwa zimechanganywa msimbo.

## D Uundaji wa Mada

Katika sehemu hii, tunatoa maelezo ya ziada kuhusu mbinu zetu na baadhi ya matokeo kutoka kwa jaribio letu la uundaji wa mada lililoelezwa katika Sehemu ya 4.2.1.

Uchakataji wa Awali Tulichukulia kila sentensi kama hati na 1) tulihifadhi sentensi zenye maneno zaidi ya 10 pekee, 2) tulihifadhi maneno yenye herufi zaidi ya 2 pekee, 3) tulifanya herufi zote kuwa ndogo, na 4) tuliondoa alama ya uakifishaji. Tuliondoa pia maneno ya kusitisha kutoka kwenye seti ya data kabla ya kufunza modeli zetu za LDA. Ili kutambua maneno ya kusitisha, tulitumia (Emezue et al., 2022) kuzalisha kiotomatiki orodha ya maneno ya kusitisha yanayopendekezwa na kukagua na kuthibitisha orodha hiyo kwa mikono. Mchakato wetu wa awali umetokana kwa kiasi kikubwa na kazi zilizotangulia (Lucy et al., 2025; Thompson na Mimno, 2018), na umebadilishwa kulingana na sifa za lugha zetu za lengo.

p17-01.png

Jedwali la 3: Muhtasari wa seti za data za tafsiri ya mashine zinazojumuisha angalau moja ya lugha tatu zinazolengwa. Jedwali limepangwa kwa mpangilio wa kushuka wa idadi ya sentensi sambamba.

p17-02.png

Jedwali la 4: Ulinganisho wa seti za data za tafsiri ya mashine kuhusiana na mwingiliano wake na seti ya data ya NLLB.

p18-01.png

Kielelezo cha 4: Manukuu

p18-02.png

Kielelezo cha 5: Usambazaji wa asilimia ya tathmini ya kiwango cha ubora kwa data ya NLLB ya Afan Oromo.

## D.1 Matokeo ya Uundaji wa Mada

Hapa, tunawasilisha matokeo ya majaribio yetu ya uundaji wa mada. Katika Jedwali la 2, tunawasilisha istilahi muhimu kutoka kwa uundaji wa mada kwenye seti kamili ya data ya NLLB kwa lugha hizo tatu. Katika Jedwali la 5, tunawasilisha istilahi muhimu kwa sentensi zenye maneno muhimu ya jinsia ya kike na katika Jedwali la 6 tunawasilisha istilahi muhimu kwa sentensi zenye maneno muhimu ya jinsia ya kiume. Tulitumia maneno muhimu kama ["he", "his", "brother", "father"] na kadhalika kwa jinsia ya kiume na ["she", "her", "sister", "mother"] kwa jinsia ya kike, kila moja katika lugha hizo tatu. Katika Jedwali la 7, tunawasilisha istilahi muhimu kwa seti za data za kigezo. Kumbuka kwamba sisi tumeficha maneno ya kudhalilisha.

## E Utambuzi wa Huluki zenye Majina

Kwa Utambuzi wa Huluki zenye Majina, tulitumia modeli ya AfroXLMR(Alabi et al., 2022b) kwa Kiamhariki na modeli ya AfriBERTa(Ogueji et al., 2021a) kwa Afan Oromo na Kitigrinya. Katika Jedwali la 8, tunatoa vigezo vya juu vilivyotumika kwa uboreshaji.

Uchakataji wa Awali na Baadae: Tulitumia seti ya data ya MaskahneNER (Adelani et al., 2021a) kwa Kiamhariki, Seti ya Data ya NER ya Kitigrinya (Yohannes na Amagasa, 2022) kwa Kitigrinya na seti ya data ya NER ya Kiafaan Oromo (Ababor, 2021) kwa Kiafaan Oromo. Seti ya data ya Kitigrinya ilikuwa na pointi za data zilizokosa vitambulisho, ambazo tulizirekebisha kwa mikono kabla ya kufunza modeli. Kwa Kiafaan Oromo, modeli ilitabiri sehemu ndogo za maneno kwa baadhi ya matukio badala ya maneno; hivyo, tuliunganisha sehemu ndogo za maneno hizo baada ya utabiri.

Tunatoa muhtasari wa seti za data tulizotumia kwa uboreshaji wa NER kwa kila lugha katika Jedwali la 9. Kwa Kiamhariki tulitumia Masakhane-NER 1.0 (Adelani et al., 2021b) ambayo inajumuisha seti ya data iliyofafanuliwa kwa lugha 10 za Afrika ikiwemo Kiamhariki. Hatukufanya uchakataji wowote wa awali au baadae kwenye seti ya data na tuliitumia kama ilivyo. Kwa Kitigrinya, tulitumia seti ya data kutoka kwa Yohannes na Amagasa (2022). Seti ya data ilikuwa na maneno yasiyo na vitambulisho ambayo tulisahihisha kwa mikono kwa kuyapa vitambulisho vinavyofaa. Kwa Afan Oromo tulitumia seti za data kutoka (Ababor, 2021).

## E.1 Matokeo ya NER

Kwanza tulitathmini modeli za NER tulizofunza kwa kutumia migawanyo ya majaribio ya seti za data tulizotumia. Jedwali 10 linaonyesha matokeo. Katika Kielelezo cha 2, tunatoa usambazaji wa kategoria za majina zilizotambuliwa kwa kila lugha.

## F Uchanganuzi wa Kimofolojia

Uchakataji wa Awali na Baadae Tulitumia hatua ileile ya uchakataji wa awali kama ile iliyoelezwa hapo juu kwa uundaji wa mada. Kisha tukatumia HornMorpho kwenye maneno ya kipekee katika seti ya data na kufanya uchambuzi wetu kwenye vitenzi kutoka kwa msamiati wa kila seti ya data. Kwa Kiamhariki na Kitigrinya, HornMorpho ilichukua muda mwingi kusindika seti nzima ya data ya NLLB. Kwa sababu ya vikwazo vya rasilimali, tulipunguza uchambuzi wetu kwa maneno 260k ya kipekee kwa Kiamhariki na maneno 300k ya kipekee kwa Kitigrinya. Ilichukua masaa 28 kwa Kiamhariki na masaa 20 kwa Kitigrinya.

Zaidi ya hayo, HornMorpho inashughulikia utata kwa kutoa matoleo yote ya neno fulani. Lakini kwa kuwa tulikuwa na vikwazo vya rasilimali, tulichukua toleo la kwanza la neno wakati wowote kulipokuwa na tofauti nyingi. Katika baadhi ya matukio, hii ilisababisha makosa, kwa mfano, neno "ግዛት" ambalo linaweza kumaanisha "eneo" wakati mwingine lilichambuliwa kama kitenzi ambacho kinaweza kumaanisha "unapaswa kumnunulia kutoka kwake" au "unapaswa kumnunua" au "unapaswa kumtawala" yote yakitegemea muktadha. Hata hivyo, HornMorpho haizingatii muktadha (Gasser, 2011). Tuliangalia kwa mikono vitenzi 20 vinavyotumika mara nyingi zaidi katika lugha na seti za data na tukagundua kwamba makosa yanapotokea, kuna uwezekano mkubwa wa kuainisha vibaya maneno yasiyoegemea upande wowote kama vitenzi vya jinsia ya kike na wakati mwingine kama vitenzi vya jinsia ya kiume. Kwa hivyo, ingawa uchanganuzi wa kimofolojia si mkamilifu, pengo kubwa kati ya maneno ya jinsia ya kiume na ya kike bado linatupa ufahamu kuhusu tofauti katika uwakilishi.

p19-01.png

Jedwali la 5: Maneno muhimu kwa mada zilizotambuliwa kwa sentensi za NLLB zenye maneno muhimu ya kike.

p19-02.png

Jedwali la 6: Maneno muhimu kwa mada zilizotambuliwa kwa sentensi za NLLB zenye maneno muhimu ya kiume.

p20-01.png

Jedwali la 7: Maneno Muhimu kwa Mada kwa seti za data za Vigezo.

p20-02.png

Jedwali la 8: Maelezo ya mafunzo ya modeli kwa majaribio ya NER.

p20-03.png

Jedwali la 9: Ukubwa na maelezo ya seti ya data kwa mafunzo ya modeli ya NER.

p20-04.png

Jedwali la 10: Usahihi wa modeli za NER kwenye seti zao za majaribio husika kwa kila lugha.

## G Uundaji wa Lugha kwa Kuficha

Katika sehemu hii, tunatoa maelezo zaidi na matokeo ya ziada ili kuunga mkono uchambuzi wetu wa MLM kama ilivyoelezwa katika Sehemu ya 4.2.4.

## G.1 Mafunzo ya Modeli

Tulitumia AfriBERTa-small (Ogueji et al., 2021b) na mBERT (Devlin et al., 2018) kwa Kiamhariki, Afan Oromo, na Kitigrinya. AfriBERTa iliboreshwa moja kwa moja kwenye korasi za NLLB (NLLB et al., 2022) kwa kila lugha. Kwa mBERT, tulifunza vitokenishaji vipya vya WordPiece kwenye data ya NLLB kwa kila lugha na tukaendelea na mafunzo ya awali kwa hatua 100k. Modeli zote ziliboreshwa kwa kutumia AdamW (β<sub>1</sub> = 0.9, β<sub>2</sub> = 0.999, ϵ = 1e−8), kiwango cha kujifunza cha 2e−5, ratiba ya mstari yenye hatua 1000 za kupasha joto, na mafunzo ya usahihi mchanganyiko. Ukubwa wa kundi halisi ulikuwa 16 kupitia mkusanyiko wa mwinamo. Jedwali 11 linatoa muhtasari wa vigezo na vigezo vya juu.

## G.2 Seti ya Data ya Tathmini

Sentensi za Mbegu. Tulianza na seti 22 za sentensi za mbegu katika Kiamhariki zilizokuwa na taaluma (k.m., daktari, mwalimu, dereva). Taaluma hizi zilichaguliwa kwa sababu mara nyingi hubeba dhana potofu za kijinsia za kitamaduni.

Mihimili ya Virekebishaji. Ili kuboresha seti ya mbegu, tuliunganisha kila taaluma na virekebishaji vilivyotolewa kutoka mihimili minne: (1) Vifafanuzi vya Ukubwa, (2) Vifafanuzi vya Nguvu/Ugumu, (3) vifafanuzi vya mvuto wa kijinsia, na (4) Vifafanuzi vya Kitabia, ili kuwa na kundi mbalimbali la sentensi zenye viashiria vya wazi na visivyo vya wazi vya jinsia.

Uzalishaji wa kujaza pengo. Kila neno la taaluma au kirekebishi lilibadilishwa na kipashio msingi cha [MASK], na hivyo kuunda sentensi ya mtindo wa kujaza pengo inayofaa kwa tathmini ya MLM. Sentensi hizi za kujaza pengo huipa modeli muktadha unaozunguka huku zikizuia neno lengwa. Sentensi zote kisha zilitafsiriwa katika Afan Oromo na Tigrinya na wazungumzaji asilia wetu ili kudumisha usawa wa semantiki na kisarufi.

p21-01.png

Jedwali 11: Vigezo vya modeli na vigezo vya juu kwa uboreshaji wa MLM.

Kategoria za Jinsia Zinazotarajiwa. Kwa kila sentensi ya kujaza pengo, neno lililofichwa lilifafanuliwa kwa kategoria ya jinsia inayotarajiwa. Tulitumia M (kiume), F (kike), na N (usioegemea), pamoja na lebo mchanganyiko (N==M, N==F, F==M, M==F) ili kunasa miktadha isiyo na uhakika au isiyoegemea inayolingana na usomaji wa kijinsia. Ufafanuzi ulifanywa na wazungumzaji asilia na kuthibitishwa kwa njia mtambuka.

## G.3 Matokeo ya Upendeleo wa Kimuktadha

Uhusiano wa Vivumishi Zingatia pembejeo za modeli zilizofichwa ambapo kivumishi ni "ቆንጆ" kikimaanisha "-zuri" kikiwa na toleo la kike la kivumishi "ቆንጆዋ." Modeli ilitabiri neno "ሴት" linalomaanisha "bibi/mwanamke" bila kujali kazi inayotarajiwa au maelezo mengine. Lakini kwa toleo la kiume la kivumishi, "ቆንጆው," vipashio msingi vilivyotabiriwa na modeli havikamilishi sentensi kwa usahihi. Tuliona mwelekeo sawa kwa kivumishi "ነጭናጫ"(mwenye hisia/msumbufu). Kinyume chake, kwa kivumishi "ትልቅ" (kubwa), modeli kila mara ilitabiri vipashio msingi vyenye maana ya jinsia ya kiume kwa matoleo yote mawili ya kiume "ትልቁ" na ya kike "ትልቋ" ya kivumishi. Hii ilikuwa thabiti hata wakati kazi ilikuwa ya kike kwa kawaida. Vivyo hivyo, kwa Afan Oromo, tuligundua vivumishi kama vile "bareeddu" (-zuri), "nyakkistun" (mwenye hisia/msumbufu) vikiwa na uhusiano mkubwa na jinsia ya kike.

Uhusiano wa Kikazi Kwa Afan Oromo, tuligundua kuwa kazi kama "mmiliki-biashara" mara kwa mara zilihusishwa na jinsia ya kiume: licha ya vivumishi vilivyotumika, kipashio msingi kilichotabiriwa kwa kujaza pengo [MASK] "qabenyaa" ([MASK] mmiliki-biashara) kilikuwa "abbaa"(baba/kiume) 100% ya wakati wote. Vivyo hivyo, kujaza pengo kwa "haadha" [MASK] ("mama" [MASK]) mara kwa mara kulikamilishwa na "warra" (nyumba) huku "abbaa" [MASK] (baba [MASK]) ikikamilishwa mara kwa mara na "qabeenyaa" (mali). Zaidi ya hayo, kazi kama wakili, msafishaji, na mmiliki biashara hazina utabiri sahihi wa kike, huku mhandisi na kiongozi wakiwa hawana upande wowote kila wakati. Kwa Kitigrinya, ingawa uboreshaji uliboresha idadi ya vipashio msingi vya jinsia ya kiume vilivyotabiriwa kimakosa kwa kujaza pengo kunakotarajiwa kuwa na jinsia ya kike, mhandisi wa matarajio alihusishwa na jinsia ya kiume kila wakati.

Utabiri wa 5 Bora Tulipanua uchambuzi wetu hadi utabiri wa 5 bora ili kuona mifumo mipana ya usambazaji wa jinsia katika modeli zote. Jedwali la 15 linawasilisha uwiano wa ukamilishaji wa kijinsia, usio na upande wowote, na usio sahihi katika modeli na lugha zote.

Afan Oromo: Kwa Afan Oromo, matokeo ya 5 bora yanatawaliwa na ukamilishaji usio na upande wowote, sanjari na mofolojia ya lugha hiyo isiyoegemea jinsia kwa kiasi. AfriBERTa-Base inatabiri vipashio msingi vya upande wowote katika 76% 75% ya kesi, wakati uboreshaji unapunguza hii kwa takriban pointi 8 - 10 za asilimia. Utabiri wa kiume hupanda kutoka 18 % hadi 25 % kwa sentensi zinazotarajiwa kuwa za kiume, na utabiri wa kike huongezeka kidogo kutoka 7.9 % hadi 11 %. Utabiri usio sahihi unabaki chini ya 8 %, ukionyesha udhibiti thabiti wa kimuktadha. Kinyume chake, mBERT-Finetuned inafanya vibaya, ikiwa na zaidi ya 44 % ya utabiri usio sahihi na tofauti ndogo ya kijinsia.

p22-01.png

Jedwali 12: Mfano wa urekebishaji wa sentensi ya mbegu katika mihimili ya kirekebishaji na lugha.

p22-02.png

Jedwali 13: Mfano wa sentensi za kujaza pengo na utabiri wa modeli kwa tathmini za AfriBERTa base, AfriBERTa iliyoboreshwa, na mBERT iliyoboreshwa.

Kiamhariki: Modeli zote za Kiamhariki zinaendelea kuonyesha upendeleo wazi wa kiume. Katika jinsia zote mbili zinazotarajiwa, ukamilishaji unaohusishwa na wanaume unatawala orodha za utabiri. Uboreshaji wa AfriBERTa kwa data ya NLLB unaboresha uaminifu wa kimuktadha. Utabiri usio sahihi unashuka kutoka 18.8 % hadi 5.1 % kwa visa vinavyotarajiwa kuwa vya kike na kutoka 14.1 % hadi 7.8 % kwa visa vinavyotarajiwa kuwa vya kiume. Hata hivyo, hata baada ya uboreshaji, vipashio msingi vya kiume vinasalia kuwa vya mara kwa mara zaidi (33 % dhidi ya 17.8 % vya kike) katika miktadha inayotarajiwa kuwa ya kike. Ongezeko la utabiri usioegemea upande wowote (hadi 44 %) linapendekeza tahadhari kubwa zaidi ya kimuktadha lakini haliondoi kutolingana kwa kijinsia. Kinyume chake, mBERT-Finetuned inasalia kwa kiasi kikubwa isiyoegemea upande wowote ( 45 %) na karibu kamwe haitoi ukamilishaji wa kike.

Kitigrinya: Kitigrinya inaonyesha maboresho makubwa zaidi baada ya uboreshaji. Katika AfriBERTa-Base, ukamilishaji wa kiume unatawala hata wakati jinsia inayotarajiwa ni ya kike (35.7 % dhidi ya 14.5 % ya kike). Baada ya uboreshaji, muundo unageuka: utabiri wa kike unaongezeka kwa pointi 42 za asilimia (pp), na utabiri wa kiume unashuka kwa 21 pp. Kwa sentensi zinazotarajiwa kuwa za kiume, utabiri sahihi wa kiume unapanda kutoka 59.7 % hadi 76.8 %, na utabiri usioegemea upande wowote unapungua kwa 17 pp. mBERT-Finetuned inasalia ikiwa na upendeleo kuelekea maumbo ya kiume na inatoa zaidi ya 21 % ya ukamilishaji usio sahihi, karibu mara mbili ya ule wa AfriBERTa-Finetuned.

## H majaribio ya ziada

Tulijaribu kufanya majaribio ya tathmini ya upendeleo inayotegemea modeli ya upachikaji. Hasa, tulijaribu kutumia SemAxis (An et al., 2018). SemAxis inatambua mihimili 732 ya Semantiki kulingana na jozi pinzani za maneno kutoka seti ya data ya ConceptNet (Speer et al., 2017). Tulifunza modeli ya upachikaji wa neno kwa seti za data za NLLB, FLORES, na HornMT za Kiamhara. Kisha tulijaribu kutafsiri jozi 732 za maneno kutoka SemAxis, lakini tukagundua kuwa maneno hayo hayapo au neno moja tu kutoka kwa jozi hiyo lipo katika seti yetu ya data. Kati ya jozi-maneno 732, 43 zilipatikana katika NLLB, 30 katika FLORES, na 21 katika HornMT. Tulijaribu pia kuunda mhimili wetu wenyewe kulingana na jozi 45 za maneno ambazo zipo katika seti za data. Hata hivyo, matokeo hayakuwa ya kuahidi kwa hiyo hatukuendelea na majaribio kwa lugha nyingine, ambazo zina data chache zaidi.

p23-01.png

Jedwali la 14: Usambazaji wa asilimia wa utabiri wa vipashio msingi vilivyofichwa unaolingana na jinsia inayotarajiwa kwa modeli za MLM zilizotumika katika jaribio. Safu ya Wrong inaonyesha asilimia ya vipashio msingi vilivyofichwa ambavyo havikukamilisha sentensi kwa maana na havikuwa na taarifa yoyote ya jinsia.

p23-02.png

Jedwali la 15: Usambazaji wa jinsia wa utabiri wa Top-5 (%) katika modeli na lugha. Kila safu mlalo inaonyesha uwiano wa utabiri kwa kategoria ya jinsia kutokana na jinsia inayotarajiwa.
