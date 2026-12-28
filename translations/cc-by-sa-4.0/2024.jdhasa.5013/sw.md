> Machine translation (sw) of "Algorithm for Assisting Grammarians when Extracting Phonological Conditioning Rules for Nguni languages" by Zola Mahlaza, Langa Khumalo, https://upjournals.up.ac.za/index.php/dhasa/article/view/5013, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Algorithmu ya kusaidia wataalamu wa sarufi wakati wa kutoa sheria za usharti wa kifonolojia kwa lugha za Nguni

Zola Mahlaza, Langa Khumalo

**Taasisi**  
Mahlaza, Zola  
Department of Computer Science, University of  
Cape Town  
  
Khumalo, Langa  
SADiLaR, North-West University  


## Muhtasari

Mifano ya uzalishaji wa maandishi, teknolojia ya msingi inayounga mkono boti za gumzo kama ChatGPT [1], ambayo imeundwa kusaidia lugha za Afrika zenye miundo migumu ya kimorfolojia, inahitaji utengenezaji wa mifano ya michakato ya chini ya neno kama vile usharti wa kifonolojia. Kwa kuwa tunategemea kanuni za usharti wa kifonolojia zilizobainishwa wazi na wanasayansi wa sarufi ili kubaini kiwango ambacho mifumo hiyo inaweza kufanya kazi kwa lugha hizo, kuna haja ya kusaidia wanasayansi wa sarufi kupitia suluhisho za kompyuta ili kuongeza wigo wa kanuni zinazojulikana. Sasa hivi, hakuna algoriti zinazopo za kutolea kanuni za mchakato huo na hivyo kuruhusu uundaji wa mifumo bora ya uzalishaji wa maandishi. Tunawasilisha algoriti mpya ya kutolea kanuni za usharti wa kifonolojia kwa lugha za Nguni. Kanuni zote zilizotolewa na algoriti ni halali wakati neno la ingizo na mofimu zinazohusiana zimehukumiwa kuwa halali. Algoriti hiyo ina uwezo wa kuboresha tija ya wanasayansi wa sarufi na kuruhusu uundaji wa teknolojia za kisasa za uzalishaji wa maandishi zinazounga mkono na kueneza lugha zenye rasilimali chache.

## Maneno Muhimu

teknolojia za lugha, lugha zenye rasilimali chache, uchimbaji wa data, usharti wa kifonolojia, uzalishaji wa lugha asilia

## 1 Utangulizi

Utumiaji wa ulimwengu halisi wa teknolojia za Uzalishaji wa Lugha Asili (NLG) unakuwa wa kawaida. Utafiti uliopo umethibitisha uwezo wa teknolojia hizi katika matumizi mengi kama vile afya (k.m., Yang et al. (2022)) na elimu (k.m., Kasneci et al. (2023)). Kama teknolojia kama hizo zitakuwa na manufaa kwa watu binafsi barani Afrika basi zinahitaji pia kuunga mkono aina mbalimbali za lugha zenye rasilimali chache. Katika hali ya Afrika Kusini, kwa kuwa asilimia 43 ya idadi ya watu inazungumza isiZulu, isiXhosa, SiSwati, au isiNdebele kama L1 (angalia Lehohla (2011)), basi ni busara kueneza ufunikaji wa mifumo ya NLG hadi lugha hizo.

Mojawapo ya matukio ya lugha yanayohitaji kukamatwa wakati wa uzalishaji wa maandishi sahihi kwa lugha zilizotajwa hapo juu ni mchakato wa usharti wa kifonolojia. Ili kuonyesha mchakato huo: umbo la kidiminutivu la intaba 'mlima' linatengenezwa kwa kuongeza kiambishi tamati -ana na katika mchakato huo, kanuni ya kifonolojia [2] inayobadilisha -b- kuwa -tsh- inatumika; hivyo, intaba + -ana inakuwa intatshana 'mlima mdogo' badala ya intabana. Kwa kuwa lugha hizo hazina rasilimali za kutosha na ni changamano kisarufi, miundo ya kawaida ya mtandao wa uzalishaji wa maandishi inaweza kuwa na shida ya kukamata matukio ya lugha wakati wa kutengeneza maneno binafsi. Hili linadokezwa na utendaji wa mifano ya neva iliyoundwa kubatilisha usharti wa kifonolojia - ugawaji kanoniki katika lugha za Nguni (Moeng et al. (2021)). Miundo bora ya ugawaji kanoniki ya Moeng et al. (2021) ina alama za F1 karibu na 0.7 [3]. Hata hivyo, uchanganuzi wa msimbo [4] unaonyesha kwamba utendaji halisi unaweza kuwa chini sana kwa sababu upimaji wa utendaji hauzingatii mpangilio na ukamilifu wa mofimu. Kwa mfano, unapopewa neno ezinjeni 'kwenye mbwa' na ugawaji kanoniki halali ez-i-nja-ini, utekelezaji huo ungefikiria ugawaji uliotabiriwa nja-i kuwa halali kwa kuwa mofimu zake zote mbili zimepatikana katika ugawaji halali (sehemu zilizopigiwa mstari).

Ikiwa sheria hizo zingeandikwa kwa kina katika mazingira ya rasilimali chache, tungeweza kufanya hifadhidata ya sheria hiyo ifikike na mifano yetu ya uzalishaji wa maandishi, na zingehitaji tu kutatua kazi rahisi ya kuamua kama sheria kila moja itatumika wakati wa kuunganisha vipengele vya nusu-neno (badala ya pia kuzitambua). Zaidi ya hayo, wataalamu wa sarufi wangeweza kuelewa kikamilifu mchakato na jinsi ulivyobadilika kwa muda. Hata hivyo, sheria hizi kwa sasa hazijaandikwa kwa kina kwa sababu mchakato wa kutambua na kusoma sheria za usharti wa kifonolojia huchukua muda mrefu kwa sababu hufanywa kwa mikono na wataalamu wa sarufi. Pia hakuna mifano au algoriti za kutolea sheria hizi kutoka kwenye seti za data zilizopo za maneno na mofimu kanoniki ambazo zimeundwa na wanasayansi wa kompyuta na wataalamu wa sarufi. Hii inatoa kizuizi kwa wanagramatiki ambao wanachunguza matukio kama lengo lenyewe na wahandisi ambao wanajaribu kuunda mifano ya NLG.

Katika makala hii, tunatoa algoriti ya kutolea sheria za usharti wa kifonolojia kwa lugha za Nguni wakati tunapopewa maneno na mofimu za kanoniki. Tulitumia algoriti hiyo kutolea sheria 298 (isiZulu), 312 (isiXhosa), 308 (siSwati), na 279 (isiNdebele) tofauti. Tulihakiki algoriti kwa kuchagua nasibu sheria 50 kwa kila lugha na LK, mtaalamu wa sarufi, alithibitisha uhalali wa neno la ingizo na mofimu kanoniki, aliamua kama zinalingana, na kama sheria iliyotolewa ni halali. Uthibitisho ulionyesha kuwa 100% ya sheria ni halali wakati neno la ingizo na mofimu ni halali na zinalingana kwa kila lugha. Wataalamu wa sarufi wanaweza kutumia algoriti hiyo kutolea moja kwa moja sheria za usharti wa kifonolojia. Wahandisi wanaweza kutumia sheria zilizotolewa kama pembejeo kwa mifano yao ya neva ili kuamua kiwango ambacho maarifa ya wazi huboresha mifano hiyo.

Sehemu nyingine ya makala imepangwa kwa namna ambayo Sehemu 2 inajadili kazi zilizopo, Sehemu 3 inazingatia jinsi ya kusawazisha maneno na mofimu za kanoniki, Sehemu 4 inazingatia utoaji wa sheria za kifonolojia zinazotegemea masharti, Sehemu 5 inawasilisha tathmini ya algoriti, Sehemu 6 inawasilisha matokeo, Sehemu 7 inajadili, na Sehemu 8 inahitimisha.

## 2 Kazi Zinazohusiana

Kuna vifurushi kadhaa vya programu za kompyuta vinavyoweza kutumiwa kujifunza lugha za Kiafrika. Kwa mfano, WordSmith [5] inaweza kutumika kuchunguza konkodansi na umbo la maneno. Hata hivyo, hakuna zana za kompyuta, mifano, au algoriti za kutolea kanuni za usharti wa kifonolojia. Kwa hiyo, tunapanua uchambuzi wetu wa kazi za awali ili pia kuzingatia kazi inayoweka kanuni hizo kwenye mfumo, sio tu kuzitolea.

Kuna juhudi tatu tu zinazolenga kushika moja kwa moja sheria za usharti wa kifonolojia kwa lugha za Kiniger-Kongo B. Wao wote ama hutoa sheria kutoka kwa fasihi ya sarufi, ambayo mara nyingi imepitwa na wakati, au huzipata kutoka kwa mtaalamu wa sarufi. Sheria hizi kisha zinashikwa kwa kutumia lugha ya programu. Kwa mfano, Keet & Khumalo (2016) hutumia Python kushika sheria za isiZulu, injini ya sarufi ya NguniTextGeneration [6] hutumia Java kushika sheria za isiZulu na isiXhosa, na Byamugisha (2019) pia hutumia Java kushika sheria za Runyankore. Upungufu mkubwa wa mbinu iliyochukuliwa na waandishi hawa ni kwamba sheria zao zimechochewa na kesi za matumizi (k.mf., uelezaji wa ontolojia kwa maneno au uzalishaji wa utabiri wa hali ya hewa), zimetokana na maandiko ya sarufi ya zamani, hazijakamilika, na hazishughulikii sheria zisizo na nyaraka.

Tunapopanua zaidi utafutaji wa maandiko yanayohusiana, tunaona kwamba kuna kichanganuzi na kizalishaji cha vitenzi (Pretorius et al. (2017)), vichanganuzi vya kimofolojia (Pretorius & Bosch (2009), Pretorius et al. (2009)), vigawanyaji vya kimofolojia (k.m., Mzamo et al. (2019), Moeng et al. (2021)), mifano ya lugha (k.m., Myoya et al. (2023)), na sarufi ya Grammatical Framework (GF) [7] ambayo pia huhifadhi sheria za usharti wa kimofolojia, ingawa hilo si lengo lao kuu. Hasa, vichanganuzi vya kimofolojia na vigawanyaji kanoniki huchukua neno kama pembejeo na kuzalisha mofimu za kanoniki, kwa hiyo vinahitaji kukamata sheria za usharti wa kifonolojia, hata kama ni kwa njia isiyo ya moja kwa moja, ili kuweza kuzibatilisha. Kwa mfano, mifano ya Moeng et al. (2021) inaweza kuzalisha mofimu za kanoniki nga-i-zin-konzo tu ikiwa inapewa ngezinkonzo 'na huduma' ikiwa inafafanua kurudi nyuma kwa sheria ya usharti wa kifonolojia a + i → e. Vifaa hivi pia haviwezi kufunua sheria mpya na mipaka zaidi kwa kazi za aina hii ni kama ifuatavyo:

Vichambuzi vya umbo la maneno vinategemea mashine za hali kikomo zinazotegemea kanuni chache na zilizowekwa kwa mkono;

Vigawanyaji vya umbofasi na mifano ya lugha haviigi usharti wa kifonolojia moja kwa moja, bali kama sehemu ya kazi kubwa zaidi, hivyo hazina moduli inayotambulika ambayo inaweza kutumika kwa ajili ya usharti wa kifonolojia pekee; na

Kanuni za GF za Pretorius et al. (2017) zinasimba usharti wa kifonolojia moja kwa moja, lakini zimepunguzwa kwa vitenzi vya Setswana pekee. Sarufi ya rasilimali ya isiZulu inajumuisha kanuni za usharti wa kifonolojia, kama sehemu ya sarufi ya umbo na muundo kwa ujumla, lakini ni vigumu kutenganisha kwa sababu hazijitegemei.

Kwa jumla, bado kuna haja ya kuunda algoriti ambayo inaweza kutoa kanuni za usharti wa kifonolojia kutoka kwa seti za data za ugawaji kanoniki zilizopo.

## 3 Kusawazisha maneno na mofimu

Hebu Σ iashirie alfabeti ya lugha, Σ<sub>s</sub> iashirie alfabeti inayojumuisha herufi maalum ya kutenganisha mofimu (yaani, -), na Σ<sub>sm</sub> iashirie upanuzi wa Σ<sub>s</sub> unaojumuisha alama ya kuashiria pengo katika mpangilio (yaani, ?).

Kwa kufikiria alfabeti, twaweza kufafanua neno kama ifuatavyo:

Ufafanuzi 1 (Neno) Neno ni vekta ya safu a<sub>ij</sub> ∈ Σ 1×n yenye urefu n.

Kwa mfano, neno la isiZulu ezisetshenziswa 'zinazotumika' limewakilishwa kwa kutumia neno [e z i s e t s h e n z i s w a] lenye urefu wa 15. Neno linaweza kugawanywa katika sehemu ili kuunda mfuatano wa mofimu kanoni.

Ufafanuzi 2 (mfuatano wa mofimu) Tunaelezea mfuatano wa mofimu wa kanoniki wa neno -→w lenye urefu wa n kama vekta safu aij ∈ Σ 1×m s ya urefu m ambapo m ≥ n.

Kwa mfano, mpangilio wa mofimu wa kanoniki wa neno la Kizulu ezisetshenziswa 'ambazo hutumika' ni vekta [e z i - s e - b e n z - i s - w - a] yenye urefu wa 18. Mfuatano huu haujaundwa kiholela. Badala yake, unajengwa kwa kutenganisha mofimu za lugha za neno kwa kutumia alama maalum -.

Neno na mpangilio wa mofimu zinaweza kupangwa, kulingana na vipengele vyao vinavyolingana, ili kutambua tofauti ya herufi. Uwepo wa tofauti unadokeza kwamba herufi ziliingizwa na kanuni ya usharti wa kifonolojia.

## Ufafanuzi 3 (Usawazishaji wa neno/mofimu)

Kwa mfano, mpangilio unaowezekana wa neno la isiZulu [e z i s e t s h e n z i s w a] na mfuatano wa kanoniki wa mofimu [e z i - s e - b e n z - i s - w - a] ni matriksi ifuatayo: [ e z i ? s e ? t s h ? e n z ? i s ? w ? a e z i - s e - ? ? ? b e n z - i s - w - a ] Mpangilio ulio hapo juu ni mojawapo ya chaguzi nyingi zinazowezekana. Tunazalisha zote kwa kutengeneza mti wa usawazishaji kupitia Algorithm 1.

Upangaji wa neno -→w lenye urefu wa n na mlolongo wake wa mofimu kanoniki −→s wenye urefu wa m ni matriksi a<sub>ij</sub> ∈ Σ 2×l sm ambapo l ≥ max{m, n}.

Tunaonyesha mchakato wa ujenzi wa mti wa algorithm kwa kutumia neno [u b u n t u] na ugawaji kanoniki [u b u - n t u], ulioonyeshwa katika Kielelezo 1. Kwa jozi ya ingizo, algoriti huunda mti wa jozi (binary tree) kwa kutumia upitiaji wa mpangilio wa ndani. Alama za pembejeo hushughulikiwa moja baada ya nyingine, kutoka kushoto kwenda kulia (mistari 2-3), na ikiwa alama zinazoongoza za pembejeo ni sawa (mstari 4), inajenga nodi ambayo mzazi wake ni nodi ya sasa (mstari 5) na alama kutoka kwa neno na mpangilio wa mofimu huongezwa kwenye sehemu ya juu na ya chini ya matrix ya usawazishaji ya nodi hiyo (mistari 5).

p04-01.png

Picha 1: Mti wa usawazishaji wa sehemu ambapo kila nodi inashika mifuatano ya herufi ambayo imesawazishwa kila hatua. Nodi za majani zinashika usawazishaji wote wa chaguzi zinazowezekana. Nukta tatu hutumika kuonyesha miti midogo na nodi zilizofupishwa.

Algorithm<sub>1</sub> Algorithmu ya kujenga mti wa usawazishaji kwa mlolongo wa herufi

p04-02.png

Mchakato unaendelea na usawazishaji wa herufi zilizobaki (mistari 6). Wakati herufi hazilingani (mistari 7-20), tunajenga njia mbili mbadala za usawazishaji ambapo katika njia moja tunaunganisha herufi ya neno na pengo (yaani, ?) (mstari 8) na katika nyingine tunaunganisha herufi ya mpangilio wa mofimu na pengo (yaani, ?) (mstari 9). Kwa mfano, baada ya kuunganisha herufi tatu za kwanza (zilizoonyeshwa kwa bluu) katika kesi ya neno [u b u n t u] na mpangilio wa mofimu [u b u - n t u], nodi ya tatu katika Kielelezo 1 (kushoto kwenda kulia), herufi inayoongoza katika herufi zilizobaki [8] za neno na mpangilio wa mofimu hazipatani (yaani, ni -n- na - mtawalia). Kisha tunatengeneza njia mbili za miti midogo. Katika tawi la chini moja, tunasawazisha -n- kutoka kwenye neno na pengo (yaani, ?). Kwa tawi la pili la chini, tunasawazisha herufi ya kugawanya mofimu - na pengo (yaani, ?). Utaratibu huo huendelea mpaka herufi zote ziungane. Pia tunatumia heuristiki rahisi: hatupanuzi njia ikiwa kuna njia mbadala ya moja kwa moja yenye herufi zaidi zinazolingana zilizowekwa sawa - zilizohesabiwa kupitia getScore (mistari 10, 11, 12, na 14). Nodi za majani za mti uliojengwa zitakuwa na matriksi za usawazishaji — mifano miwili imeonyeshwa kupitia nodi za upande wa kulia zaidi katika Picha 1.

Tukishatoa matriksi za usawazishaji, kisha tunagawanya kila matriksi kwa kutumia mipaka ya mofimu kwa sababu mabadiliko ya kifonolojia hutokea ndani na karibu na mipaka hiyo.

Ufafanuzi 4 (Masafa ya mofimu yaliyolingana) Masafa ya mofimu kwa ulinganisho fulani A, ni seti iliyopangwa, inayoitwa B, ya matriksi zinazopatikana kwa kugawanya matriksi ya ulinganisho katika maeneo ambapo kuna vigawanyiko vya mofimu. Seti hiyo inakidhi masharti yafuatayo:

p05-01.png

Baadhi ya masafa ya mofimu yana mapengo katika safu moja au zote mbili (yaani, kuna alama ?) huku mengine hayana. Wakati kuna mapengo katika kipande, hii inaashiria kuwa kuna uwezekano mkubwa kwamba kulikuwa na mabadiliko ya herufi kutokana na usharti wa kifonolojia na vipande hivyo vinaweza kutumika kutoa kanuni za usharti wa kifonolojia.

Mchakato wa kutoa vipande ni rahisi kwani mtu anahitaji tu kutambua nafasi ambazo alama na - zimepangwa na kisha kugawanya matriksi. Kwa mfano, seti ya vipande vya mofimu vilivyopangwa kwa matriksi ya mpangilio wa mfano iliyoorodheshwa chini ya Ufafanuzi 3 ina vipande vifuatavyo, kwa mpangilio ambavyo vimeorodheshwa (kushoto-kulia, juu-hadi-chini): m = [ e z i e z i ], m<sub>2</sub> = [ s e s e ], m3 = [ t s h ? e n z ? ? ? b e n z ], m<sub>4</sub> = [ i s i s ], m<sub>5</sub> = [ w w ], m<sub>6</sub> = [ a a ]

Sasa tunaelekeza makini kwenye ufafanuzi wa kanuni hizo na jinsi ya kuzitolea kutoka kwenye vipande.

## 4 Kupata sheria za hali za kifonolojia

Tunatumia eneo la mofimu lililolinganishwa kufafanua rasmi kanuni ya hali ya kifonolojia. Kwa matriksi ya ulinganisho, zingatia seti iliyopangwa ya maeneo yote ya mofimu yaliyolinganishwa {S<sub>i</sub>, . . . , S<sub>k</sub>} ambapo kila S = a<sub>ij</sub> ∈ Σ n×m sm inakidhi masharti mawili yafuatayo:

p05-02.png

Kwa maneno mengine, tunachuja vipande ili tubaki tu na vile vyenye angalau alama moja ya ? alama na herufi moja kwenye safu ya kwanza au ya pili kwenye matriksi. Kwa mfano, katika kesi ya vipande kutoka mfano wetu tunaoutumia, tunaona kwamba m<sub>3</sub> = [ t s h ? e n z ? ? ? b e n z ] ni kipande pekee chenye angalau alama moja ya ?. alama na angalau herufi moja. Tunaweza kisha kuunganisha vipande hivyo, huku tukihifadhi mpangilio ambao vinaonekana kwenye matriksi ya usawazishaji, ili kupata matriksi mpya M = [m m<sub>2</sub>. . . m<sub>k</sub>] na kutumia matriksi hiyo kufafanua kanuni ya usharti wa kifonolojia.

p05-03.png

Picha 2: Uonyeshaji wa faharasa za mlalo (horiz.) za matriksi M ya mfano unaotumika katika makala yote

Kabla ya kufafanua sheria hizi, kwanza tunaleta njia rahisi ya kuashiria matriksi M. Acha I = {µ(0) ≡ 0, µ(1), ..., µ(n)} iashirie seti yenye nafasi ya kwanza ya mlalo ya matriksi (yaani, µ(0), thamani yake imewekwa kuwa 0 kwa ufafanuzi) na nafasi zingine za mlalo za matriksi ambapo thamani za juu na chini ni herufi zote (yaani, tµ(i), bµ(i) ∈ Σ kwa i ∈ [1 : n]). Tunatumia alama µ wakati wa kuashiria nafasi hizi kwa sababu zinahusiana na matriksi M na sio matriksi ya usawazishaji ya Ufafanuzi 3. Kwa mfano, kwa kuwa M = m<sub>3</sub> katika mfano wetu unaotumika mara kwa mara, tunaweza kuhitimisha — kama ilivyoonyeshwa katika Kielelezo 2 — kwamba I = {0, 4, 5, 6}.

Ufafanuzi 5 (Kanuni ya usharti wa kifonolojia) Kwa viashiria vinavyofuatana i na j kutoka I, matriksi ndogo i tα(i)<sub>... t</sub>α(j)−1 b ... b ya M ni kanuni ya usharti wa kifonolojia α(i) α(j)−1 ikiwa masharti yametimizwa:

2. Angalau herufi mbili katika safu ya chini ya matriksi ni herufi kutoka alfabeti Σ

Vinginevyo, [ tα(i) ... tα(j)−1<sub>,t</sub>α(j) bα(i) ... bα(j)−1,bα(j) ] ni usharti wa kifonolojia ikiwa inakidhi masharti mawili hayo.

Tunaonyesha sheria ya usharti wa kifonolojia kwa kutumia neno la mfano wetu tunaoutumia katika makala [e z i s e t s h e n z i s w a] na mlolongo unaohusishwa wa mofimu [e z i - s e - b e n z - i s - w - a]. Kama ilivyotangazwa katika kifungu kilichotangulia, I = {0, 4, 5, 6} kwa jozi na wakati wa kuzingatia vipengele viwili vya kwanza vya I (yaani, i = 0 na j = 4), basi [ tα(i) ... tα(j)−1 bα(i) ... bα(j)−1 ] = [ t0 ... t3 b0 ... b<sub>3</sub> ] = [ t s h ? ? ? ? b ]. Matriksi hii inakidhi kanuni ya kwanza ya Ufafanuzi 5 lakini si kanuni ya pili. Kwa upande mwingine, [ tα(i) ... tα(j)−1<sub>t</sub>α(j) bα(i) ... bα(j)−1 bα(j) ] = [ t0 ... t3 t4 b0 ... b<sub>3</sub> t4 ] = [ t s h ? e ? ? ? b e ] na matriksi ndogo inatimiza masharti yote mawili; kwa hiyo ni kanuni ya usharti wa kifonolojia. Matriksi ndogo hii inashika kesi maalum ya mchakato unaoitwa ukaakaishaji ambao unasababisha mabadiliko ya /b/ kuwa /tsh/ (yaani, b + e → tshe katika kesi hii). Kwa kutumia ufafanuzi ulio hapo juu, tulibuni Algorithm 2 kwa ajili ya kutoa kanuni za usharti wa kifonolojia.

Algorithmu inatarajia neno na mfuatano wa mofimu kanoniki (mstari 1) na inapata usawazishaji kupitia getAlignments (mstari 3) — njia iliyofafanuliwa katika Algorithmu 3. Algorithmu inapata nodi zote za majani, kutoka kwenye mti wa usawazishaji ulioundwa kupitia Algorithmu 1, ambazo zina herufi zilizosawazishwa zinazolingana zaidi. Kwa kutumia Picha 1 kuonyesha, ikiwa nodi mbili za majani zilizochorwa (nodi za kulia kabisa) zingekuwa pekee kwenye mti basi nodi ya juu ingechaguliwa kwa sababu ina herufi 6 zinazolingana wakati nodi ya chini ina 4. Algorithmu 2 kisha inapata masafa kwa kila usawazishaji kwa kutumia mchakato ulioelezewa chini ya Ufafanuzi 4 na inachuja masafa kuchagua yale yenye angalau alama moja ya ? alama na angalau herufi moja — hii inaelezewa kama getSpans katika algorithmu (mstari 5). Vipande vinaunganishwa kuunda matriksi M (mstari 6-9). Mara tu matriksi M imeundwa, algorithmu kisha inapitia mwanzo wa faharasa na faharasa za matriksi ambapo kuna herufi (mistari 10-15) na inatoa sheria za kifonolojia kwa kuchunguza kama kila matriksi ndogo inakidhi masharti ya Ufafanuzi 5 (mistari 12-13, 14-15).

## Inahitajika: w, m

Algorithm 2 Algorithm ya kutoa sheria za hali ya kifonolojia kutoka kwenye neno na uainishaji wake wa kimorfolojia

p06-01.png

Utekelezaji wa algorithm na taarifa za nyongeza zinapatikana kutoka kwa https://zenodo.org/records/10060974.

## 5 Tathmini

Tulipakua na kuchanganya data za ugawaji wa mofimu za kanuni za SADiLaRII [9] kwa lugha za Nguni na data za ugawaji wa mofimu zilizowekewa lebo kutoka kwenye korasi ya Ukwabelana (Spiegler et al. (2010)). Tulichakata data hiyo kwa njia kadhaa. Kwa mfano, tuliondoa kumbukumbu ambapo neno ni alama ya uakifishaji pekee (k.m., nukta), neno la kigeni (k.m., neno la Kiingereza "Inductive"), na kumbukumbu ambapo idadi ya herufi kila moja ni sawa kati ya neno na ugawaji wake wa kanoniki (k.m., ababeke na a-ba-bek-e) [10]. Pia tulitengeneza matoleo mengi ya sehemu za mofimu zinazotumia mabano ya duara kuashiria sehemu za hiari. Kwa mfano, neno iimpendulo 'majibu' lina ugawaji wa kanoniki i-(z)im-pendulo katika seti ya data. Kwa jozi hii, tuliondoa matumizi ya mabano ya duara kwa kuzalisha jozi mbili zifuatazo: (iimpendulo, i-zim-pendulo) na (iimpendulo, i-im-pendulo). Takwimu zilizotayarishwa kabla zilipelekwa kwenye algorithm ili kutoa sheria 298 (isiZulu), 312 (isiXhosa), 308 (siSwati), na 279 (isiNdebele) za kipekee za fonolojia. Tulichagua na tukafunganya sheria 50 za usharti wa kifonolojia, pamoja na ugawaji wao wa neno na mofimu, kwa kila lugha. Baada ya kibali cha kamati ya maadili, data hiyo ilichanganuliwa na mtaalamu wa sarufi na aliulizwa maswali yafuatayo kwa kila mchanganyiko:

Algorithm 3 Algorithm ya kupata usawazishaji wote unaowezekana kwa neno na mfuatano wa mofimu kanoniki

p07-01.png

1. Je, neno ni halali?

2. Je, ugawaji wa umbo ni halali?

3. Je, ugawaji wa kimorfolojia unalingana na neno?

4. Je, kanuni ya usharti wa kifonolojia ni halali?

Kisha tulihesabu asilimia ya maneno, mofimu, na kanuni ambazo zimehukumiwa kuwa (si) halali. Katika hali ambapo kuna sheria zisizo halali, tulibaini kama hii ni kwa sababu ya usahihi wa neno/ugawaji au kwa sababu nyingine.

## 6 Matokeo

Matokeo ya tathmini ya wataalamu yanatolewa katika Picha 3-6. Miti ya uamuzi inalingana na maswali ambayo mtaalamu wa sarufi anapaswa kujibu. Kwa seli ya kwanza/mzizi, tuna maneno 50 ambayo mtaalamu wa sarufi ametaja Ndiyo/Hapana/Hakuna uhakika kwa swali Je, neno hili ni halali?. Uwakilishi wa picha unafuata mchakato uleule wa usahihi wa ugawaji wa kimorfolojia, iwapo ugawaji wa maneno na mofimu unalingana, na usahihi wa kanuni. Tunafuatilia njia ya juu kabisa ya Picha 4 kuonyesha jinsi ya kutafsiri uwakilishi wa picha, njia inaonyesha kuwa mwanasayansi wa sarufi alitathmini maneno 50 na kutambua kuwa 2 kati yao si halali. Kwa maneno hayo 2, ugawaji wao wote wa kimorfolojia si halali na maneno hayalingani na ugawaji. Mwisho, kila kanuni inayohusiana na kila sehemu na jozi ya neno imehukumiwa kuwa batili.

Kati ya sheria 50 zilizotathminiwa, 48% (isiZulu), 54% (siSwati), 92% (isiXhosa), na 40% (isiNdebele) ya sheria zilitathminiwa kuwa sahihi. Hata hivyo, 100% ya sheria ni sahihi ikiwa neno na mofimu ni sahihi na zinalingana – kwa lugha zote.

p08-01.png

Picha 3: Matokeo ya IsiZulu. Seli za kijani na nyekundu zinaashiria kanuni sahihi na zisizo sahihi (Y=Ndiyo, N=Hapana, Morph Seg = Ugawaji wa kimorfolojia)

p08-02.png

Picha 4: Matokeo ya siSwati. Seli za kijani na nyekundu zinaonyesha sheria halali na zisizo halali (Y=Ndiyo, N=Hapana, Morph Seg = ugawaji wa kimofolojia)

## 7 Mjadala

Matokeo yanaonyesha kwamba algorithm hutoa sheria halali za usharti wa kifonolojia kulingana na uhalali wa pembejeo. Katika isiZulu, inashindwa tu wakati ingizo si sahihi. Kwa mfano, wakati ingizo ni jozi ya neno na mofimu (soku-1, sa/u/ku/1). Neno soku-1 limehukumiwa kuwa si halali kwa sababu ni kifupisho cha sokuqala 'wa kwanza'. Katika siSwati, inashindwa wakati ugawaji wa mofimu si halali. Kwa mfano, ugawaji wa neno nebesilisa 'wa wanyama wa kiume' ni na/be/si/lisa kulingana na seti ya data hata ingawa ugawaji sahihi ni ne/be/isi/lisa. Aidha, ugawaji wa mofimu wa tenkinga 'masuala' ni ta/in/inkinga katika seti ya data badala ya ugawaji sahihi ta/itiN/nkinga[11] hivyo kanuni imehukumiwa kuwa si halali. Katika isiXhosa, sheria hizo ni batili tu wakati ugawaji wa mofimu si halali. Kwa mfano, ugawaji wa kimorfolojia wa neno kokuba katika seti ya data umetolewa kama kwa/ukuba badala ya ugawaji sahihi ko/ku/ba. Katika isiNdebele, pia hushindwa tu wakati mgawanyiko wa mofolojia ni batili. Kwa mfano, kwa neno komsebenzi 'kazi', seti ya data ina ugawaji kwa/u/mu/sebenzi badala ya ka/umu/sebenz/i. Kwa ujumla, hii inaonyesha kwamba kuna haja ya kusafisha seti za data za ugawaji wa mofimu zinazopo ili kutoa sheria halali za usharti wa kifonolojia.

p08-03.png

Picha 5: Matokeo ya IsiXhosa. Seli za kijani na nyekundu zinaashiria kanuni sahihi na zisizo sahihi (Y=Ndiyo, N=Hapana, Morph Seg = Ugawaji wa kimorfolojia)

p08-04.png

Picha 6: Matokeo ya IsiNdebele. Seli za kijani na nyekundu zinaonyesha sheria halali na zisizo halali (Y=Ndiyo, N=Hapana, Morph Seg = ugawaji wa kimorfolojia)

## 8 Hitimisho

Tumeunda algoriti ya kwanza ya kutoa sheria za usharti wa kifonolojia kutoka kwa data. Tathmini ya sheria za kipekee zilizotolewa na algoriti inaonyesha kuwa sheria zote zilizotolewa ni sahihi wakati ingizo ni halali. Hatutabiri athari zozote hasi za kijamii zinazotokana na algoriti.

Kazi za siku zijazo zinajumuisha matumizi ya upangaji programu unaobadilika ili kuongeza kasi ya utoaji wa sheria, kuchunguza ufanisi wa mifano ya neva inayofanya kazi katika kiwango cha chini ya neno na yenye ufikiaji wa sheria za usharti wa kifonolojia zilizotolewa ili kuzalisha maandishi, na kuunda moduli ya mpangilio wa neno/ugawaji ambayo inaweza kutumika kuchuja ingizo isiyo halali.

## Maelezo

[1] https://openai.com/blog/chatgpt. Imepatikana: 26 Julai 2023

[2] Mchakato wa kubadilisha -b- kuwa -tsh- katika muktadha huu unaitwa ukaakaishaji.

[3] Masafa ya alama ni 0-1 ambapo alama ya juu zaidi inayowezekana ni 1.

[4] https://github.com/DarkPr0digy/MORPH_SEGMENT. Imepatikana: 24 Julai 2023

[5] https://lexically.net/wordsmith/.Access ya upatikanaji: 26 Julai 2023

[6] https://github.com/AdeebNqo/NguniTextGeneration. Access date: 26 July 2023

[7] https://github.com/GrammaticalFramework/gf-rgl/tree/master/src/zulu

[8] Herufi ambazo tayari zimechakatwa ni za bluu na zile ambazo hazijachakatwa ni nyeusi na herufi nzito.

[9] https://repo.sadilar.org/handle/20.500.12185/546. Tarehe ya upatikanaji: 26 Julai 2023

[10] Hii inafanywa ili kuondoa maneno ambayo ni ya uwezekano mdogo sana kuwa hayana usharti wa kifonolojia

[11] Hapa, N inawakilisha sauti ya pua ambayo inaweza kuchukua umbo la -n- au -m-.

## Maelezo

1 Kwa kila nafasi yake ya mlalo, thamani za juu na chini haziwezi kuwa sawa na ? kwa pamoja.

## Marejeo

Byamugisha, J. (2019), Ontology verbalization in agglutinating Bantu languages: a study of Runyankore and its generalizability, PhD thesis, Department of Computer Science, University of Cape Town, South Africa.

Kasneci, E., Sessler, K., Küchemann, S., Bannert, M., Dementieva, D., Fischer, F., Gasser, U., Groh, G., Günnemann, S., Hüllermeier, E., Krusche, S., Kutyniok, G., Michaeli, T., Nerdel, C., Pfeffer, J., Poquet, O., Sailer, M., Schmidt, A., Seidel, T., Stadler, M., Weller, J., Kuhn, J. & Kasneci, G. (2023), 'Chatgpt for good? on opportunities and challenges of large language models for education', Learning and Individual Differences 103, 102274.

Keet, C. M. & Khumalo, L. (2016), On the verbalization patterns of part-whole relations in isiZulu, in A.

Isard, V. Rieser & D. Gkatzia, eds, 'INLG 2016 - Proceedings of the Ninth International Natural Language Generation Conference, September 5-8, 2016, Edinburgh, UK', The Association for Computer Linguistics, pp. 174–183.

Lehohla, P. (2011), Census 2011: Census in brief, Technical Report 03-01-41, Statistics South Africa. Accessed: 22-June-2022.

Moeng, T., Reay, S., Daniels, A. & Buys, J. (2021), Canonical and surface morphological segmentation for Nguni languages, in E.

Jembere, A. J. Gerber, S. Viriri & A. W. Pillay, eds, 'Artificial Intelligence Research - Second Southern African Conference, SACAIR 2021, Durban, South Africa, December 6-10, 2021, Proceedings', Vol. 1551 of Communications in Computer and Information Science, Springer, pp. 125–139.

Myoya, R. L., Banda, F., Marivate, V. & Modupe, A. (2023), Fine-tuning multilingual pretrained African language models, in '4th Workshop on African Natural Language Processing'.

Mzamo, L., Helberg, A. & Bosch, S. (2019), Towards an unsupervised morphological segmenter for isiXhosa, in '2019 Southern African Universities Power Engineering Conference/Robotics and Mechatronics/Pattern Recognition Association of South Africa (SAUPEC/RobMech/PRASA)', IEEE, pp. 166–170.

Pretorius, L. & Bosch, S. E. (2009), Finite state morphology of the Nguni language cluster: Modelling and implementation issues, in A.

Yli-Jyrä, A. Kornai, J. Sakarovitch & B. W. Watson, eds, 'Finite-State Methods and Natural Language Processing, 8th International Workshop, FSMNLP 2009, Pretoria, South Africa, July 21-24, 2009, Revised Selected Papers', Vol. 6062 of Lecture Notes in Computer Science, Springer, pp. 123–130.

Pretorius, L., Marais, L. & Berg, A. (2017), 'A GF miniature resource grammar for Tswana: modelling the proper verb', Lang. Resour. Evaluation 51(1), 159–189.

Pretorius, L., Viljoen, B., Pretorius, R. & Berg, A. (2009), A finite state approach to Setswana verb morphology, in A.

Yli-Jyrä, A. Kornai, J. Sakarovitch & B. W. Watson, eds, 'Finite-State Methods and Natural Language Processing, 8th International Workshop, FSMNLP 2009, Pretoria, South Africa, July 21-24, 2009, Revised Selected Papers', Vol. 6062 of Lecture Notes in Computer Science, Springer, pp. 131–138.

Spiegler, S., van der Spuy, A. & Flach, P. A. (2010), Ukwabelana - an open-source morphological Zulu corpus, in C. Huang & D. Jurafsky, eds, 'COLING 2010, 23rd International Conference on Computational Linguistics, Proceedings of the Conference, 23-27 August 2010, Beijing, China', Tsinghua University Press, pp. 1020–1028.

Yang, X., Chen, A., PourNejatian, N., Shin, H. C., Smith, K. E., Parisien, C., Compas, C., Martin, C., Costa, A. B., Flores, M. G.,

Zhang, Y., Magoc, T., Harle, C. A., Lipori, G., Mitchell, D. A., Hogan, W. R., Shenkman, E. A., Bian, J. & Wu, Y. (2022), 'A large language model for electronic health records', npj Digital Medicine 5(1), 194. URL: https://doi.org/10.1038/s41746-022-00742-2
