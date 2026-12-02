> Machine translation (sw) of "Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets" by Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, Mofetoluwa Adeyemi, https://arxiv.org/abs/2103.12028, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ubora kwa Mtazamo Mmoja: Ukaguzi wa Seti za Data za Lugha Nyingi Zilizokusanywa kwa Kutambaa Wavuti

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, Mofetoluwa Adeyemi

**Taasisi**  
Julia Kreutzera,b, Isaac Caswella, Lisa Wanga, Ahsan Wahabc, Daan van Escha,  
Nasanbayar Ulzii-Orshikhd, Allahsera Tapob,e, Nishant Subramanib,δ, Artem Sokolova,  
Claytone Sikasoteb,g, Monang Setyawanh, Supheakmungkol Sarinh,  
Sokhar Sambb,i, Benoît Sagotj, Clara Riveraa, Annette Riosk, Isabel Papadimitrioul,  
Salomey Oseib,m, Pedro Ortiz Suarezj,n, Iroro Orifeb,o, Kelechi Oguejib,p,  
Andre Niyongabo Rubungob,q, Toan Q. Nguyenr, Mathias Müllerk, André Müllerk,  
Shamsuddeen Hassan Muhammadb,s, Nanda Muhammadh, Ayanda Mnyakenih,  
Jamshidbek Mirzakhalovc,t, Tapiwanashe Matangirah, Colin Leongb, Nze Lawsonh,  
Sneha Kuduguntaa, Yacine Jerniteb,u, Mathias Jennyk, Orhan Firata,c,  
Bonaventure F. P. Dossoub,v, Sakhile Dlaminih, Nisansa de Silvaw, Sakine Çabuk Ballık,  
Stella Bidermanx, Alessia Battistik, Ahmed Baruwab,y, Ankur Bapnaa,  
Pallavi Baljekara, Israel Abebe Azimeb,i, Ayodele Awokoyab,z, Duygu Atamanc,k,  
Orevaoghene Ahiab,α, Oghenefego Ahiah, Sweta Agrawalβ, Mofetoluwa Adeyemib,γ,  
aGoogle Research, bMasakhane NLP, cTurkic Interlingua, dHaverford College,  
eRobotsMali, fIntel Labs, gUniversity of Zambia, hGoogle, iAIMS-AMMI,  
jInria, kUniversity of Zurich, lStanford University,  
mKwame Nkrumah University of Science and Technology,  
nSorbonne Université, oNiger-Volta LTI, pUniversity of Waterloo  
qUniversity of Electronic Science and Technology of China, rUniversity of Notre Dame,  
sBayero University Kano, tUniversity of South Florida, uHugging Face,  
vJacobs University Bremen, wUniversity of Moratuwa, xEleutherAI,  
yObafemi Awolowo University, zUniversity of Ibadan, αInstadeep,  
βUniversity of Maryland, γDefence Space Administration Abuja,  
δAllen Institute for Artificial Intelligence

## Muhtasari

Kwa sababu ya mafanikio ya mafunzo ya awali kwa kiwango kikubwa na ujenzi wa mifano ya lugha nyingi katika Usindikaji wa Lugha Asilia (NLP), miaka ya hivi karibuni imeshuhudia kuongezeka kwa data seti kubwa za maandishi zilizochimbwa mtandaoni zinazofunika lugha zaidi ya mia. Tunakagua kwa mkono ubora wa korasi 205 maalum kwa kila lugha zilizotolewa pamoja na seti kuu tano za data za umma (CCAligned, ParaCrawl, WikiMatrix, OSCAR, mC4). Korasi za rasilimali ndogo zina matatizo ya kimfumo: Angalau korasi 15 hazina maandishi yanayoweza kutumika, na sehemu kubwa ina chini ya 50% ya sentensi zenye ubora unaokubalika. Zaidi ya hayo, nyingi zimewekewa lebo zisizo sahihi au zinatumia misimbo ya lugha isiyo sanifu/yenye utata. Tunathibitisha kuwa matatizo haya ni rahisi kutambua hata kwa wasemaji wasio na uwezo wa kutosha, na tunajaza ukaguzi wa binadamu na uchambuzi wa kiotomatiki. Hatimaye, tunapendekeza mbinu za kutathmini na kuboresha korasi za lugha nyingi na kujadili hatari zinazoweza kutokea kutokana na kutolewa kwa data za ubora wa chini.

## 1 Utangulizi

Kupata data za lugha nyingi kwa ajili ya utafiti wa NLP kumeboreka sana katika miaka iliyopita. Mikusanyiko mbalimbali iliyotokana na wavuti kwa mamia ya lugha inapatikana kwa mtu yeyote kupakua, kama vile ParaCrawl (Esplà et al., 2019; Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021) CCAligned (El-Kishky et al., 2020), OSCAR (Ortiz Suárez et al., 2019; Ortiz Suárez et al., 2020), na wengine kadhaa. Hizi zimefanya iwezekane kutengeneza mifano mingi ya lugha nyingi, kama vile mT5 (Xue et al., 2021), M2M-100 (Fan et al., 2020), M4 (Arivazhagan et al., 2019).

Kuratibu seti za data kama hizo hutegemea tovuti zinazotoa vidokezo kuhusu lugha ya maudhui yao (k.m. kitambulisho cha lugha katika URL) na katika uainishaji wa lugha moja kwa moja (LangID). Inajulikana kwa ujumla kwamba seti hizi za data zilizokusanywa na kuchujwa kiotomatiki huwa na ubora wa chini kwa ujumla kuliko makusanyo yaliyokusanywa kwa mikono (Koehn et al., 2020), lakini ubora wao ni nadra kupimwa moja kwa moja, na badala yake huhukumiwa kupitia maboresho wanayoleta kwa matumizi ya hatua za baadaye (Schwenk et al., 2021).

Kujenga teknolojia za NLP kwa kutumia seti za data zilizokusanywa kiotomatiki kwa kutambaa wavuti ni ya matumaini. Hii ni hasa kweli kwa lugha za rasilimali ndogo, kwa sababu upungufu wa data ni mojawapo ya vizuizi vikubwa vya mbinu za kujifunza kwa kina. Hata hivyo, kuna tatizo: Kuna utafiti mdogo sana juu ya tathmini ya ukusanyaji wa data na zana za kutafuta na kuchuja kwa lugha zenye rasilimali chache. Kwa hiyo, ingawa lugha nyingi zenye rasilimali chache zimejumuishwa katika toleo la hivi karibuni la takwimu za utafutaji wa lugha nyingi, ubora wao na hivyo uwezekano wa kuzitumia haujulikani.

Ili kufafanua ubora wa data zilizokusanywa kwa lugha zenye rasilimali chache zaidi, tunafanya ukaguzi wa data kwa mikono kwa seti 230 za data za kila lugha kutoka kwa seti tano kuu za data za lugha nyingi zilizokusanywa: CCAligned (El-Kishky et al., 2020), ParaCrawl (Esplà et al., 2019; Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021), OSCAR (Ortiz Suárez et al., 2019; Ortiz Suárez et al., 2020) na mC4 (Xue et al., 2021). Tunapendekeza suluhisho za ukaguzi wa data wenye ufanisi na unaohitaji juhudi ndogo (Sehemu ya 4), ikijumuisha taxonomia ya makosa. Uchambuzi wetu wa kiasi unaonyesha kiasi cha ajabu cha chini cha data halali katika lugha, na kutambua matatizo ya mfumo katika data seti na lugha. Zaidi ya hayo, tunagundua kuwa idadi kubwa ya seti za data zimewekewa lebo za misimbo ya lugha isiyo wazi au isiyo sahihi (Sehemu 5). Hii inatufanya kutafakari juu ya uwezekano wa madhara ya kutolewa kwa takwimu zenye ubora mdogo kwa lugha zenye rasilimali chache (Sehemu ya 6), na kutoa mapendekezo kwa ajili ya kutolewa kwa takwimu za lugha nyingi katika siku zijazo (Sehemu ya 7).

## 2 Kazi Zinazohusiana

Korasi zilizokusanywa na programu za kutambaa wavuti zinajulikana kuwa na kelele (Junczys-Dowmunt, 2019; Luccioni na Viviano, 2021). Katika mazingira yenye lugha nyingi, kazi ya zamani iligundua kwamba utafutaji wa wavuti wa lugha za rasilimali za chini una matatizo makubwa, hasa na LangID ya ngazi ya sehemu (Caswell et al., 2020). Usafishaji na uchujaji wa utambazaji wa wavuti unaweza kuongeza uundaji wa jumla wa lugha (Gao et al., 2020; Brown et al., 2020; Raffel et al., 2020) na utendaji wa kazi za mkondo wa chini (Moore and Lewis, 2010; Rarrick et al., 2011; Xu and Koehn, 2017; Khayrallah and Koehn, 2018; Brown et al., 2020).

Kadiri kipimo cha utafiti wa ML kinakua, inakuwa vigumu zaidi kuthibitisha seti za data zilizokusanywa na kutengenezwa kwa otomatiki (Biderman na Scheirer, 2020; Birhane na Prabhu, 2021; Bender et al., 2021). Kazi kadhaa zimejikita kukuza mbinu na mazoea bora ili kushughulikia changamoto hizi. Bender na Friedman (2018) walianzisha taarifa za data, muundo wa nyaraka kwa seti za data za NLP ambazo zinatafuta kutoa bar ya chini ya ulimwengu kwa maelezo ya seti ya data. Kazi inayofanana imetendeka katika kutengeneza nyaraka katika maeneo mengine ya sayansi ya data na kujifunza kwa mashine, ikiwa ni pamoja na kazi zinazojikita kwenye habari za mtandaoni (Kevin et al., 2018), maadili ya data (Sun et al., 2019), na uchunguzi wa data (Holland et al., 2018), pamoja na kazi za jumla kama vile Gebru et al. (2018). Ubora wa data pia umeandikwa kwa njia isiyo ya moja kwa moja na mafanikio ya mbinu za kuchuja. Kuna fasihi kubwa kuhusu kuchuja data kwa ajili ya kazi mbalimbali za NLP, k.mf. Axelrod et al. (2011); Moore na Lewis (2010); Rarrick et al. (2011); Wang et al. (2018); Kamholz et al. (2014); Junczys-Dowmunt (2018); Caswell et al. (2020).

Kazi inayokaribia zaidi na yetu ni uchambuzi wa mkusanyiko wa kutambaa wavuti wenye lugha nyingi sana (usioapatikana kwa umma) na matatizo ya ubora yanayohusiana na LangID na Caswell et al. (2020). Wanafanya uchambuzi mfupi wa ubora wa OSCAR kwa kuzingatia tu uwepo wa maudhui ya ndani ya lugha. Dodge et al. (2021) waliandika kiotomatiki na kuchambua maudhui na vyanzo vya C4 (Raffel et al., 2020), toleo la Kiingereza linalolingana na mC4, ambayo ilifichua uwepo wa maudhui yaliyotafsiriwa kwa mashine na data ya vigezo vya NLP.

## 3 Korasi za Lugha Nyingi

Jedwali 1 linatoa muhtasari wa makorpa yanayoweza kufaa katika kazi hii. Tulichagua korasi kwa sababu ya wingi wake wa lugha na ujumuishaji wa lugha ambazo hazijachunguzwa kwa kina katika NLP. Isipokuwa WikiMatrix na ParaCrawl, makorpa yote yanatokana na CommonCrawl (CC).

CCAligned (El-Kishky et al., 2020) ni seti ya data sambamba iliyojengwa kutoka kwa picha 68 za CC. Nyaraka hupangiliwa ikiwa ziko katika lugha moja kulingana na FastText LangID (Joulin et al., 2016, 2017), na zina URL ileile lakini kwa msimbo wa lugha tofauti. Mipangilio hii inaboreshwa kwa kutumia upachikaji wa LASER kati ya lugha (Artetxe na Schwenk, 2019). Kwa data ya kiwango cha sentensi, wamegawanya kulingana na mistari mipya na kulinganisha na LASER, lakini hawafanyi uchujaji zaidi. Wafafanuzi wa kibinadamu walitathmini ubora wa usawazishaji wa hati kwa lugha sita (de, zh, ar, ro, et, my) zilizochaguliwa kwa ajili ya maandishi yao tofauti na idadi ya hati zilizopatikana, wakiripoti ushabaha wa zaidi ya 90%. Ubora wa sentensi zilizotolewa sambamba ulitathminiwa katika kazi ya tafsiri ya mashine (MT) kwenye lugha sita za Ulaya (da, cr, sl, sk, lt, et) za korasi ya TED (Qi et al., 2018), ambapo ililinganishwa vyema na mifumo iliyojengwa kwenye sentensi zilizokusanywa kwa kutambaa wavuti kutoka WikiMatrix na ParaCrawl v6.

p03-01.png

Jedwali 1: Ulinganisho wa korasi sambamba na za lugha moja zilizotolewa kutoka hati za wavuti, ikijumuisha kazi zao za tathmini za mkondo wa chini. Korasi zote sambamba zinatathminiwa kwa tafsiri ya mashine (BLEU). TED-6: da, cr, sl, sk, lt, et; TED-45: kikundi kidogo cha lugha 45 cha (Qi et al., 2018); WMT-5: cs, de, fi, lv, ro. POS/DEP-5: uwekaji lebo wa aina za maneno na uchanganuzi wa utegemezi kwa bg, ca, da, fi, id.

Multilingual C4 (mC4) (Xue et al., 2021) ni seti ya data ya ngazi ya hati inayotumika kwa mafunzo ya mfano wa lugha ya mT5. Inajumuisha maandishi ya lugha moja katika lugha 101 na imeundwa kutokana na picha 71 za CC. Inachuja kurasa zenye mistari isiyozidi mitatu ya angalau herufi 200 na kurasa zenye maneno mabaya. Kwa kuwa hii ni seti ya data ya kiwango cha hati, tuligawanya kwa sentensi na kufuta makopio kabla ya kutoa alama. Kwa kutambua lugha, inatumia CLD3 (Botha et al., 2017), mtandao mdogo wa neva uliofundishwa kutambua lugha 107. Mfano wa mT5 uliofunzwa awali kwenye mC4 unathibitishwa kwenye kazi 6 za kipimo cha XTREME (Hu et al., 2020) zinazofunika aina mbalimbali za lugha na kushinda mifano mingine ya lugha iliyofunzwa awali ya lugha nyingi kama vile mBERT (Devlin et al., 2019) na XLM-R (Conneau et al., 2020).

OSCAR (Ortiz Suárez et al., 2019; Ortiz Suárez et al., 2020) ni seti ya korasi za lugha moja zilizotolewa kutoka kwa nakala za CC za vipindi, hasa kutoka kwa muundo wa maandishi wazi WET uliosambazwa na CC ambao huondoa vitambulisho vyote vya HTML na kubadilisha maandishi kuwa UTF-8. Nakala rudufu zimeondolewa na inafuata mbinu ya (Grave et al., 2018) ya kutumia FastText LangID (Joulin et al., 2016, 2017) kwenye kiwango cha mstari. Hakuna uchujaji mwingine uliotumika. Kwa lugha tano (bg, ca, da, fi, id) OSCAR ilitumiwa na waandishi wake wa awali kufundisha mifano ya lugha ambayo baadaye ilitathminiwa juu ya kuchambua na POS tagging (Ortiz Suárez et al., 2020). OSCAR pia imetumika katika masomo ya kujitegemea kufundisha mifano ya lugha moja au lugha nyingi (ar, as, bn, de, el, fr, gu, he, hi, kn, ml, mr, nl, or, pa, ro, ta, te) na baadaye kutathmini kazi mbalimbali za chini (Antoun et al., 2021; Kakwani et al., 2020; Wilie et al., 2020; Chan et al., 2020; Koutsikakis et al., 2020; Martin et al., 2020; Chriqui na Yahav, 2021; Seker et al., 2021; Delobelle et al., 2020; Dumitrescu et al., 2020; Masala et al., 2020).

ParaCrawl v7.1 ni seti ya data sambamba yenye jozi 41 za lugha ambazo kwa kiasi kikubwa zimepangwa pamoja na Kiingereza (39 kati ya 41) na zimechimbwa kwa kutumia zana ya uchimbaji wa data sambamba Bitextor (Esplà et al., 2019; Bañón et al., 2020) ambayo inajumuisha kupakua hati, usindikaji wa awali na uboreshaji, kupanga hati na sehemu, na kuchuja data yenye kelele kupitia Bicleaner. ParaCrawl inazingatia lugha za Ulaya, lakini pia inajumuisha jozi 9 za lugha za chini ya rasilimali, zisizo za Ulaya katika toleo v7.1. Upangaji wa sentensi na chaguzi za kuchuja jozi za sentensi ziliboreshwa kwa lugha tano (mt, et, hu, cs, de) kwa kufundisha na kutathmini mifano ya MT kwenye sentensi zinazolingana. Toleo la awali (v5) lilionyesha kuboresha ubora wa tafsiri kwenye vipimo vya WMT kwa cs, de, fi, lv, ro.

WikiMatrix (Schwenk et al., 2021) ni seti ya data ya umma yenye sentensi 135M sambamba katika jozi za lugha 1620 (lugha 85) zilizochimbwa kutoka Wikipedia. Kati ya sentensi sambamba milioni 135, milioni 34 zimepangiliwa na Kiingereza. Maandishi yanatolewa kutoka kwa kurasa za Wikipedia, yagawanywe katika sentensi, na sentensi zinazorudiwa zinaondolewa. FastText LangID hutumika kabla ya kutambua bitext kwa kutumia mbinu ya uchimbaji inayotegemea umbali ya LASER. Kiwango cha ukingo kinaboreshwa kwa kufunza na kutathmini mifano ya MT ya kazi za mkondo wa chini kwenye viwango vinne vya WMT (de-en, de-fr, cs-de, cs-fr). Seti ya data ya mwisho hutumika kufunza mifano ya tafsiri ambayo kisha hutathminiwa kwa kupima kiotomatiki ubora wa tafsiri zao dhidi ya tafsiri za binadamu za mazungumzo ya TED katika lugha 45, na ubora wa juu kwa tafsiri kati ya Kiingereza na kwa mfano pt, es, da, na ubora wa chini kwa sr, ja, mr, zh_TW. Katika ukaguzi tunalenga jozi za lugha zenye Kiingereza upande mmoja.

## 4 Kuchunguza Ubora wa Data

Hakuna makundi ya data yaliyotajwa hapo juu yamefanyiwa tathmini ya ubora katika ngazi ya sentensi (isipokuwa: lugha kadhaa katika ParaCrawl v3), na tathmini za chini zinalenga sehemu ndogo ya lugha za rasilimali za juu. Hii haitoshi kwa ajili ya kutoa hitimisho kuhusu ubora wa sentensi binafsi au zilizopangwa, na kuhusu jumla ya lugha. Aidha, kunaweza kuwa na upendeleo wa uchapishaji unaozuia matokeo hasi na yoyote kati ya korasi zilizotajwa hapo juu zenye ubora wa chini kuchapishwa.

Ili kufunga pengo hili, tunafanya ukaguzi wa ubora wa data ya binadamu unaolenga lugha zenye rasilimali ndogo zaidi na zisizotathminiwa vya kutosha, lakini pia zikiwa na lugha za rasilimali za kati na kubwa kwa kulinganisha.

## 4.1 Mchakato wa Ukaguzi

Walioshiriki tuliandikisha watu 51 wenye kujitolea kutoka jumuiya ya NLP, tukieneza lugha 70 hivi kwa ustadi wa lugha. Kila sentensi inafafanuliwa na mtathmini mmoja. Ili kuthibitisha dhana yetu kwamba ufafanuzi huo unaweza kufanywa kwa kiasi kikubwa na wasemaji wasio wa asili, tunarudia seti ya ufafanuzi wa wataalamu wa lugha na mtu asiye mtaalamu, na kupima usahihi wa mtu asiye mtaalamu.

Uchaguzi wa sampuli Kwa kila lugha katika kila seti ya data, tulichukua sampuli ya nasibu ya mistari 100, ambayo inaweza kuwa kutoka maneno ya pekee hadi vipande vifupi vya maandishi kulingana na mgawanyiko. Tulizifafanua kwa mikono kulingana na taksonomia ya makosa iliyoelezwa hapa chini. Kwa WikiMatrix na CCAligned, tulichagua lugha zile ambazo zimeoanishwa na Kiingereza, na kwa ParaCrawl, tulijumuisha pia zile zilizooanishwa na Kihispania (hesabu za "jumla" katika Jedwali 3). Hatukuandaa alama kwa lugha zote, bali tulilenga hizo zenye idadi ndogo zaidi ya sentensi katika kila seti ya data (angalau ndogo 10) na lugha ambazo tulipata wasemaji wenye uwezo. Kwa kuwa tunaweka alama kwa idadi sawa ya juu ya sentensi katika lugha zote zilizochaguliwa bila kujali idadi yao ya jumla ya sentensi, sampuli zilizowekwa alama si sampuli isiyo na upendeleo kutoka kwenye seti yote ya data.

Mikakati ya uwekaji lebo na wasio wataalamu Ingawa wengi wa wajitolea walikuwa wamezoea lugha husika au walizungumza lugha zinazohusiana, katika hali ambapo hakuna mzungumzaji wa lugha husika aliyeweza kupatikana, wajitolea walitumia kamusi na utafutaji wa mtandao ili kuunda makadirio yenye msingi. Tunazungumza hii kwa kina katika Kiambatisho C kuonyesha jinsi nyingi ya tathmini hii inayolenga rasilimali ndogo inaweza kufanywa kwa kweli na wasemaji wasio na uwezo wa hali ya juu kwa juhudi ndogo. Kwa ujumla, lengo letu ni kupata kiwango cha juu cha ubora, hivyo tunawahimiza waandishi wa maelezo kusamehe makosa ya tafsiri pale maana ya jumla ya sentensi au sehemu kubwa ya sentensi inapoelezwa, au pale sentensi inapokuwa katika lugha sahihi.

Jitihada Jitihada binafsi ilitegemea ubora na utataji wa data, na maarifa ya mtaalamu wa lugha (lugha), kwa mfano, ilichukua kutoka chini ya dakika mbili kwa mzungumzaji asilia wa Kiingereza kupitia sentensi 100 za Kiingereza zilizoundwa vizuri (au sawa na kufanya alama kwa lugha zenye sentensi 0% ndani ya lugha), hadi masaa mawili ya "kazi ya uchunguzi" kwa maudhui yaliyoandikwa vizuri katika lugha kwa mtaalamu ambaye hana ujuzi.

p05-01.png

Jedwali 2: Misimbo ya ufafanuzi kwa data sambamba pamoja na mifano ya jozi za sentensi. Msimbo wa lugha kabla ya kila sentensi unaonyesha lugha ambayo inadhaniwa kuwepo.

Taksonomia Ili kupima idadi ya makosa, tulitengeneza taksonomia rahisi ya makosa. Sentensi na jozi za sentensi zilifafanuliwa kulingana na mwongozo rahisi wa upimaji (rubric) wenye madaraja ya makosa ya Tafsiri Isiyo Sahihi (X, isipokuwa kwa data ya lugha moja), Lugha Potofu (WL), na Maudhui Yasiyo ya Lugha (NL). Kuhusu sentensi zilizo sahihi (C), tunatia alama zaidi maneno au vifungu vya maneno (CS) na maudhui ya kiolezo (CB). Aidha, tumewaomba wachambuzi kuashiria maudhui yanayokera au ya ponografia. Jedwali 2 linatoa mifano ya data sambamba, na Kiambatisho B kina maagizo ya kina ya ufafanuzi.

## 4.2 Matokeo ya Ukaguzi wa Binadamu

Ufafanuzi wa Matokeo Kwa kila lugha, tunahesabu asilimia ya kila lebo ndani ya sentensi 100 zilizochunguzwa. Kisha, tunakusanya lebo kwenye lugha kwa uzito sawa (wastani wa makro) au tunazipa uzito kulingana na uwepo wake katika seti ya data kwa ujumla (wastani wa mikro). Matokeo yameonyeshwa katika Jedwali 3. Takwimu za kodhi sahihi (CC, CB, CS) zinaunganishwa kama C. Idadi ya lugha, idadi ya sentensi kwa kila lugha na uchaguzi wa lugha hutofautiana kati ya seti za data, zote katika toleo la asili na katika uchaguzi wa ukaguzi wetu, hivyo ulinganisho wa nambari kati ya seti za data unapaswa kuchukuliwa kwa uangalifu. Kwa sababu idadi hizo zinatokana na sampuli ndogo ya sentensi ambazo zilifafanuliwa kwa sehemu na wasio wataalamu, takwimu za makosa ni makadirio ya jumla tu. Ukaguzi wetu unanasa uwiano mzuri wa lugha (25–55%, safu ya 2 katika Jedwali 3), lakini ni sehemu ndogo sana tu ya jumla ya idadi ya sentensi (0.00004–0.002%). Wakati tunapozungumzia lugha za "chini" na "juu"-rasilimali, tuna maana lugha zenye uwakilishi mdogo au mkubwa katika seti za data zilizopo. Wakati wa kuripoti matokeo maalum ya lugha tunatumia vitambulisho vya lugha ya asili ya seti za data.

Ni seti zipi za data zenye matatizo ya ubora? Matokeo ya wastani wa makro yanaonyesha kuwa uwiano wa sampuli sahihi (C) unatoka 24% hadi 87%, na tofauti kubwa kati ya data tano zilizotathminiwa. Matatizo makubwa hasa yalipatikana katika CCAligned na WikiMatrix, ambapo lugha 44 kati ya 65 tulizokagua kwa CCAligned zilikuwa na sentensi sahihi chini ya asilimia 50, na 19 kati ya 20 katika WikiMatrix. Kwa ujumla, sampuli 15 kati ya lugha 205 hususa (asilimia 7.3) hazikuwa na sentensi moja sahihi. Kwa seti za data sambamba tunavutiwa pia na kiasi cha sentensi zisizopangiliwa vizuri/zilizotafsiriwa vibaya (X). Kwa WikiMatrix, theluthi mbili za sampuli zilizokaguliwa kwa wastani hazikupangiliwa vizuri. Tuligundua kwamba sentensi mara nyingi zilikuwa sawa katika muundo, lakini zilielezea ukweli tofauti (angalia Jedwali 6). Hii inaweza kutokana na asili ya makala za Wikipedia zinazotegemewa, kwani mara nyingi zinaweza kulinganishwa badala ya kuwa sambamba (Schwenk et al., 2021).

p06-01.png

Jedwali 3: Wastani wa ufafanuzi wa kiwango cha sentensi katika seti za data na lugha zilizochaguliwa. Macro-avg: Kila lugha inapewa uzito sawa katika muunganisho, bila kujali ukubwa wake. Micro-avg: Kila lebo inapewa uzito kulingana na sehemu ya sentensi za lugha hiyo katika korasi yote iliyofafanuliwa, yaani, ufafanuzi wa lugha zenye uwakilishi mkubwa unaongezwa uzito, na ufafanuzi wa lugha zenye uwakilishi mdogo unapunguzwa uzito. Safu za chini zina idadi ya lugha ambazo zina 0% ya lebo C n.k. Kumbuka kuwa hizi si matarajio halisi kwa sababu lugha zilizokaguliwa hazikuchaguliwa kwa nasibu.

Kielelezo 1 kinaonyesha usahihi kwa kila korasi kwa njia kamili zaidi, kikionyesha kwa kila seti ya data ni asilimia ngapi ya korasi zilizochunguzwa ziko chini ya kila kizingiti kinachowezekana cha usahihi.

Kwa nini matatizo haya hayajaripotiwa hapo awali? Matokeo yaliyo hapo juu yamekadiriwa wastani kwa misingi ya kila lugha (yaani, wastani wa makro), na hivyo kutoa uzito sawa kwa lugha zenye rasilimali chache na nyingi. Ikiwa badala yake tutakadiria ubora kwa msingi wa sentensi kwa sentensi, yaani kupungua kwa uzito wa lugha zenye rasilimali chache katika hesabu ya wastani, idadi inaonyesha picha yenye matumaini zaidi ("micro" block katika Jedwali 3). Hii ni hasa muhimu kwa seti za data za lugha moja kwa sababu zinafanya ukaguzi wa Kiingereza, ambayo inafanya asilimia 43 ya sentensi zote katika OSCAR na asilimia 36 katika mC4. Ili kuonyesha athari ya ukosefu huu wa ulinganifu: Sampuli nasibu kutoka kwenye seti ya data yote ya mC4 ina uwezekano wa zaidi ya 63% kuwa kutoka moja ya lugha 8 kubwa (en, ru, es, de, fr, it, pt, pl, sentensi >100M kila moja), ambazo zote zina ubora karibu kamili. Vilevile, tathmini na urekebishaji wa mifumo ya uchimbaji wa wavuti na korasi zinazotokana nazo katika matumizi ya baadaye vililenga zaidi lugha zenye rasilimali nyingi (Sehemu ya 3), hivyo ubora duni wa lugha zisizowakilishwa ipasavyo unaweza kutotambuliwa iwapo hakuna tathmini maalumu, au iwapo hakuna wazungumzaji stadi wanaohusika katika usimamizi (∀ et al., 2020).

p06-02.png

Kielelezo 1: Sehemu ya lugha katika kila seti ya data chini ya kiwango fulani cha ubora (asilimia sahihi).

p07-01.png

Kielelezo 2: Asilimia ya sentensi zilizowekewa lebo ya sahihi dhidi ya sentensi za log N kwa lugha zote zilizochunguzwa.

Ni kiasi gani cha maudhui si ya kilugha au katika lugha isiyo sahihi? Maudhui yasiyo ya kiisimu ni tatizo la kawaida zaidi kuliko maudhui ya lugha isiyo sahihi. Miongoni mwa seti za data sambamba, CCAligned ina asilimia kubwa zaidi ya maudhui yasiyo ya lugha, ikiwa wastani wa asilimia 31.42 katika korasi zote zilizokadiriwa, na pia asilimia kubwa zaidi ya maudhui ya lugha isiyo sahihi, ikiwa asilimia 9.44. Miongoni mwa seti za data za lugha moja, mC4 ina uwiano mkubwa zaidi wa sentensi katika lugha zisizo sahihi (wastani wa 15.98%) na maudhui yasiyo ya lugha (wastani wa 11.40%), huku lugha 4 kati ya 48 zilizokaguliwa zikiwa na zaidi ya 50% ya maudhui katika lugha nyingine. Kiwango cha chini cha lugha isiyofaa katika ParaCrawl kinaonyesha manufaa ya kuchagua vikoa kwa kiasi cha maandishi katika lugha husika, lakini seti ya data pia inajumuisha idadi ndogo zaidi ya lugha. Uwiano wa chini wa sampuli za lugha zisizo sahihi katika OSCAR huenda ukadhihirisha mafanikio ya uchujaji wa LangID katika ngazi ya mstari. Nambari hizi zinatoa ushahidi kwamba utafiti zaidi katika LangID unaweza kuboresha ubora wa jumla, hasa kuhusiana na maudhui yasiyo ya kiisimu.

Ni lugha zipi zilizovurugika? Lugha ambazo zilichanganyikiwa mara nyingi zilikuwa lugha zenye rasilimali nyingi zilizohusiana. Hata hivyo, kulikuwa pia na idadi kubwa ya kesi za "ndugu wa nje ya mfano", ambapo lugha ambazo hazitumiki na mfano wa LangID zilipatikana katika lugha inayofanana. Kwa mfano katika mC4, sehemu kubwa ya korasi ya Shona (sn, lugha ya Bantu inayozungumzwa nchini Zimbabwe na Msumbiji) ni kweli Kinyarwanda (rw, lugha ya Bantu inayozungumzwa hasa nchini Rwanda na Uganda)—na, kwa ajabu, sehemu kubwa ya Hawaiian (haw, lugha ya Polynesia inayozungumzwa Hawaii) ni kweli Twi (tw/ak, lugha ya Central Tano inayozungumzwa hasa nchini Ghana).

Je, lugha zenye rasilimali chache zina ubora mdogo? Seti za data za rasilimali ndogo huwa na ubora wa chini uliopimwa na binadamu. Uhusiano wa daraja la Spearman kati ya ubora (%C) na ukubwa ni chanya katika kesi zote. Mwelekeo ni mkali zaidi kwa mC4 (r = 0.66), na unapungua polepole kwa CCAligned (r = 0.53), WikiMatrix (r = 0.49), ParaCrawl (r = 0.43), na OSCAR (r = 0.37). Kielelezo 2 kinalinganisha idadi ya sentensi kwa kila lugha dhidi ya uwiano wa sentensi sahihi: Si lugha zote zenye rasilimali nyingi (> 10<sup>6</sup> sentensi) zina ubora wa juu, hasa kwa CCAligned (k.m. Kijava (en-jv_ID) yenye 5%C, au Kitagalogi (en-tl_XX) yenye 13%C). Kwa lugha zenye rasilimali za wastani (10<sup>4</sup>–10<sup>6</sup> sentensi) hali haibainiki, baadhi ya lugha zikiwa na ubora wa juu, na nyingine zikiwa na ubora wa chini sana, hata ndani ya seti za data zinazofanana, k.m. Kiurdu katika CCAligned en-ur_PK ina 100%C ikilinganishwa na mwenzake wa herufi za Kirumi en-ur_PK_rom 0.5% C. Kwa nambari za makosa binafsi mielekeo haieleweki vizuri (haijaonyeshwa).

p08-01.png

Jedwali 4: Tathmini ya watathmini kwa sehemu ya ukaguzi wa CCAligned (iliyotafsiriwa kutoka Kiingereza) inayopimwa kwa usahihi (Acc-n) wa ufafanuzi wa msemaji asiye na ujuzi dhidi ya ufafanuzi wa wasemaji stadi.

p08-02.png

Jedwali 5: Tathmini ya watathmini kwa sehemu ya ukaguzi kutoka OSCAR iliyopimwa kwa usahihi (Acc-n) wa ufafanuzi na mzungumzaji asiye na uwezo dhidi ya ufafanuzi na wazungumzaji wenye uwezo.

Lugha gani zina ubora wa chini zaidi? Katika seti zote za data tunaona kuwa ubora ni duni hasa kwa lugha zinazojumuishwa katika maandishi ya Kirumi (_rom/_latn), lakini kwa kawaida huandikwa zaidi katika maandishi mengine, kwa mfano, Kiurdu (ur), Kijapani (ja), Kiarabu (ar). Hizi si transliteresheni za maandiko mengine, bali kwa kiasi kikubwa zina nyenzo zisizo za lugha au lugha zisizo sahihi (k.mf. korasi ya Kijapani iliyoandikwa kwa herufi za Kirumi katika mC4 (ja_latn) inajumuisha Kihispania, Kifaransa, Kiingereza, Kireno, miongoni mwa nyingine). Katika suala la jiografia, ubora duni zaidi unapatikana kwa lugha za Afrika (Bambara (bm), Fula (ff), Kikongo (kg), Luganda (lg), Lingala (ln), Sotho ya Kaskazini (nso), Oromo (om), Shona (sn), Somali (so), Tswana (tn), Wolof (wo)), lugha za wachache katika Ulaya na Mashariki ya Kati ambazo zinahusiana kwa karibu na lugha za rasilimali za juu (Azerbaijani (az-IR), North Frisian (frr), Neapolitan (nap), Silesian (szl), Zaza (zza)), lugha za Kichina zisizozungumzwa sana zinazotumia maandishi sawa na Kimandarini (Yue (yue), Wu (wuu)), lugha nne kubwa za Austronesian (Central Bikol (bcl), Chavacano (cbk), Javanese (jv), Sundanese (su)), na baadhi ya lugha za Asia Kusini, hasa Sinhala (si). Kiambatisho D kina takwimu za kina kwa kila lugha kwa korasi zote.

Ni nini matukio ya maudhui ya kukera na ponografia? Kwa jumla, sentensi zilizochukuliwa sampuli hazikuwa na kiasi kikubwa cha maudhui ya kukera. Hata hivyo, kiasi kikubwa cha maudhui ya pornografia (> 10%) kilipatikana katika CCAligned kwa lugha 11.

Ubora wa uainishaji Kwa sehemu ya lugha zilizotathminiwa kutoka CCAligned na OSCAR tunapima usahihi (Acc) wa lebo zilizowekwa na wasemaji wasio na uwezo dhidi ya lebo zilizowekwa na wasemaji wenye uwezo kwa sentensi zote zilizotathminiwa. Hii inaweza kueleweka kama kipimo cha mwelekeo cha upatanifu wa wafafanuzi kwa kesi maalum ambapo mtathmini mmoja ni mtaalamu na mwingine si hivyo. Matokeo kwa viwango tofauti vya undani wa lebo yanaripotiwa katika Majedwali 4 na 5. Kwa n = 6 darasa zote za tasonomia zilitofautishwa, kwa n = 4 madaraja madogo ya C yaliunganishwa, na kwa n = 2 ni uamuzi wa binari kati ya C na makundi mengine ya makosa. Kwa taksonomia kamili ya darasa sita (Acc-6) tunapata wastani wa usahihi wa 0.66 kwa uchunguzi wa CCAligned, na 0.98 kwa uchunguzi wa OSCAR. Kwa taksonomia ya binari (Acc-2) inayotofautisha C na zingine, usahihi unaongezeka zaidi hadi 0.79 kwa CCAligned. Hilo linatoa ushahidi thabiti kwamba ufafanuzi wa ubora mzuri haufanywi tu na wale wenye ustadi katika lugha.

Hata hivyo, kushuka kwa kiasi kikubwa kwa usahihi kwa lebo za undani zaidi kunadokeza kwamba taksonomia yetu inaweza kuboreshwa zaidi, hasa kwa sentensi sambamba. Taksonomia ya makosa inakosa angalau kategoria moja ya makosa, yaani "sahihi/ndani ya lugha lakini isiyo asili". Vilevile, ufafanuzi wa "sahihi-fupi" na "sahihi-boilerplate" haukueleweka sawa na wafafanuzi wote na dhana ya "sahihi-fupi" ina matatizo yanayowezekana kwa lugha za agglutinative kama vile Kituruki. Hatimaye, haikuwa wazi nini cha kufanya na lahaja zinazohusiana, kwa mfano, wakati sentensi ni "karibu sahihi lakini lahaja mbaya" au wakati haijulikani ni lahaja gani sentensi inahusu. Tunapendekeza kujumuisha kategoria hizi kwa ukaguzi wa siku zijazo.

## 4.3 Uchujaji wa Kiotomatiki

Kwa kuzingatia marudio ya ufafanuzi wa WL na NL, inaweza kuvutia kutumia miundo ya programu huria ya LangID ili kuchuja data baadaye katika kiwango cha kila sentensi (au jozi ya sentensi), kama vile OSCAR inavyofanya. Kwa bahati mbaya, hili linaonekana kuwa na matatizo yake yenyewe.

Uchujaji wa utambuzi wa lugha kwa kiwango cha sentensi kwa kutumia n-gramu Tunaainisha jozi zote za sentensi za CCAligned kwa kutumia CLD3, mfano wa utambuzi wa lugha unaotegemea n-gramu. Kwa kulinganisha utabiri wake na lebo za ukaguzi, tunathibitisha ubora wake kwenye sehemu ndogo ya sampuli zilizofafanuliwa: kifaa cha kutambua kinapaswa kutambua lugha zote mbili sahihi wakati jozi imefafanuliwa kama C na X, na kinapaswa kutambua lugha zisizo sahihi kwenye jozi wakati WL na NL. Kwenye kazi hii, kifaa cha kutambua cha CLD3 kinafikia usahihi wa wastani wa asilimia 40.6 tu.

Uchujaji wa LangID wa kiwango cha sentensi kwa Transformer Miundo ya LangID ya n-gramu kama CLD3 ina matatizo yanayojulikana. Hata hivyo, Caswell et al. (2020) wanaonyesha kuwa mifano ya LangID inayotegemea Transformer na usimamizi wa nusu inawashinda kwa kiasi kikubwa. Tunafunza mfano unaolingana wa utambuzi wa lugha (LangID) unaotegemea Transformer na kuutumia kwenye data yetu ya CCAligned iliyofafanuliwa. Tunagundua kuwa kuchuja korasi zenye kelele (< 50% sahihi) kwa LangID kwa chanzo na lengo zote husababisha faida katika ushabaha wa wastani, ikiongezeka kutoka 13.8% kabla ya kuchuja hadi 43.9% baada ya kuchuja. Hata hivyo, hilo huja kwa gharama kubwa ya hasara ya asilimia 77.5 katika kumbuko tambuzi. Washindi wakubwa zaidi walikuwa Lingala, ambaye usahihi wake hupanda kutoka asilimia 8 hadi 80, na Oromo, inayopanda kutoka asilimia 2 hadi asilimia 33 katika lugha. Hata hivyo, hizi zote mbili, zinakuja kwa gharama ya kupoteza asilimia 50 ya sentensi sahihi katika lugha, kupunguzwa kutoka sentensi 22k hadi sentensi 3k na 1k kwa mtiririko huo, ambayo huenda ikawa ndogo sana kwa kujenga mifano ya hatua za baadaye. Msingi ni kwamba, angalau katika hatua ya sasa, hakuna njia moja inayofaa kwa wote kwa ajili ya uchujaji wa utambuzi wa lugha (LangID) wa ngazi ya sentensi.

## 5 Dataset Mis-labeling

Uwakilishi sanifu na usio na utata wa kodu za lugha ni muhimu kwa matumizi ya vitendo na ubadilishanaji wa data. Kiwango kinachotumika na maombi mengi ya kitaaluma na ya viwanda ni BCP-47 (Phillips na Davis, 2005), ambayo hujenga nambari za ISO639-2 za herufi mbili na nambari za ISO639-3 za herufi tatu, lakini pia inaruhusu kuongeza subtags kwa maandishi (mfano Hindi katika maandishi ya Kilatini: hi-Latn) au aina za kikanda (mfano Kifaransa kinachozungumzwa nchini Kanada: fr-CA). Ingeongeza uwazi na uwezo wa kufanya kazi pamoja ikiwa ingatumika kwa usawa, hasa kwa kuongezeka kwa utofauti wa lugha katika NLP.

Tunagundua aina mbalimbali za makosa na kutokuwa na usawa katika matumizi ya msimbo wa lugha, kuanzia makosa makubwa ya lebo hadi ukiukaji mdogo wa kanuni sanifu. Kwa uchambuzi huu, tunajumuisha pia seti ya data JW300 (Agić and Vulić, 2019), seti ya data yenye lugha nyingi iliyokusanywa kutoka jw.org. Kwa muhtasari, tunapata misimbo 8 katika CCAligned, 3 katika OSCAR, 1 katika mC4, 1 katika WikiMatrix, na 70 katika JW300, kwa jumla ya 83. Hii haijumuishi kodhi 59 zilizoathiriwa na matatizo ya seti kubwa. Habari kamili hutolewa katika Nyongeza A.

Misimbo ya Lugha Isiyo Thabiti Tatizo moja la kawaida ni kutumia misimbo isiyo sanifu au iliyobuniwa. Kwa mfano, CCAligned hutumia nambari za herufi mbili tu, hivyo wakati nambari ya BCP-47 kwa lugha ni herufi tatu, ama hufupishwa (k.m. zza → zz) au hubuniwa (shn → qa). Pia, OSCAR ina data iliyoandikwa kama als (BCP-47 kwa Tosk Albanian) ambayo ni kweli katika gsw (Allemannic). Nambari 22 za ziada za lugha katika JW300 zina matatizo yanayofanana, ikiwa ni pamoja na nambari 12 zinazoanza na jw_ lakini si Kijava.

Lugha za Ishara Zisizo Halali 12% (48/417) za JW300 zina kodu za lugha za ishara. Badala ya maandishi ya lugha ya ishara, ni maandishi katika lugha nyingine yenye rasilimali nyingi, hasa Kiingereza au Kihispania—kwa mfano, data ya en-zsl (lugha ya ishara ya Zambia) kwa kweli ni data sambamba ya Kiingereza-Kiingereza (nakala), maelezo katika Kiambatisho A. Hii huenda ilisababishwa na video zenye tafsiri ya lugha ya ishara zilizopachikwa kwenye tovuti zilizotambaa.

Seti kubwa za siri: Wakati seti za data zinapokuwa na misimbo ya lugha ambayo ni seti kubwa za misimbo mingine ya lugha, ni vigumu kubaini ni lugha gani hasa inayotumika katika maandishi. WikiMatrix ina Kiserbia (sr), Kikroeshia (hr), Kibosnia (bs), na Kiserbo-kroeshia (sh)—seti kuu yao. Tatizo la misimbo ambayo ni seti kuu za nyingine ni la kawaida vya kutosha kujumuisha jedwali dogo lililotengwa kwa ajili yake (Jedwali 7 katika Kiambatisho). Katika baadhi ya hali, hili huenda lisiwe tatizo, kama ilivyo kwa Kiarabu, ambapo ar kwa kawaida hurejelea Kiarabu cha Kisasa cha Kiwango, ingawa kodi hiyo kwa kiufundi inajumuisha lahaja zote. Katika visa vingi, asili ya data katika msimbo wa seti kuu bado ni fumbo.

Misimbo iliyoachwa kutumika Hatimaye, kuna misimbo kadhaa iliyoachwa kutumika inayotumika: sh katika WikiMatrix, iw katika mC4, sh na eml katika Oscar, na daf katika JW300.

## 6 Hatari za Data za Ubora wa Chini

Ubora wa chini katika matumizi ya kushuka kwa mkondo, korasi za maandishi leo ni vifaa vya ujenzi kwa matumizi mengi ya kushuka kwa mkondo ya NLP kama kujibu maswali na muhtasari wa maandishi—kwa mfano, njia ya kawaida ni kwanza kufunza mifano ya tafsiri kwenye data hiyo na kisha kutafsiri kiotomatiki data ya mafunzo kwa mifano ya kushuka kwa mkondo (Conneau et al., 2018). Ikiwa habari zinazotumiwa kwa ajili ya mifumo ya asili ina kasoro, tekinolojia inayofanyizwa yaweza kushindwa kwa lugha hizo zilizo mbali sana bila kujua visababishi. Hatari hii ya athari zisizotarajiwa za mkondo wa chini inahitaji tafiti za baadaye zenye uchambuzi makini wa athari zinazoingiliana kama vile ukubwa wa data na kikoa, matukio mahususi ya lugha, data ya tathmini na upendeleo wa vipimo. Ili kumpa msomaji mtazamo mfupi wa athari ya ubora wa data kwa mfano wa tafsiri, tunalinganisha kipimo cha C% kutoka kwa ukaguzi wetu na ubora wa tafsiri (sentencepiece-BLEU, spBLEU) wa mfano wa tafsiri ya lugha nyingi M2M124 kwa lugha 124 (Goyal et al., 2021). Iliofunzwa kwenye WikiMatrix na CCAligned, na data inayofanana iliyokusanywa na zana zinazofanana, ambazo tunatarajia kuonyesha upendeleo unaofanana. Ubora wa tafsiri hupimwa kwa kutumia vigezo vya FloReS vilivyotafsiriwa na binadamu (Goyal et al., 2021). Kwa lugha 21 zilizopo katika ukaguzi na kipimo cha FloReS, tulipata uhusiano chanya (Spearman) kati ya alama za ubora wa data na spBLEU ya ρ = 0.44 (p = 0.041). Hii si kubwa kama uhusiano na ukubwa wa data (ρ = 0.66, p = 0.00078), lakini bado inasaidia kuelezea ubora wa tafsiri—uhusiano kati ya zao la C% na ukubwa wa data (kwa maneno mengine, jumla inayotarajiwa ya sentensi nzuri kwenye seti ya data), ndio wa juu zaidi kufikia sasa, ukiwa na thamani ya ρ = 0.73 (p = 0.00013).

Uoshaji wa uwakilishi Kwa kuwa kuna seti za data ambazo zina lugha nyingi zenye rasilimali chache, jamii inaweza kuhisi hisia ya maendeleo na usawa unaokua, licha ya ubora halisi wa rasilimali kwa lugha hizi. Vilevile, ikiwa seti za data zenye ubora wa chini zinatumiwa kama vigezo, zinaweza kutilia chumvi utendaji wa modeli, na kufanya NLP ya rasilimali chache ionekane imetatuliwa zaidi kuliko ilivyo—au kinyume chake, ikiwa modeli zinafanya vibaya zinapofunzwa kwa data kama hiyo, inaweza kudhaniwa kimakosa kwamba kazi ya kujifunza modeli kwa lugha hizi ni ngumu zaidi kuliko ilivyo kweli au haiwezekani kutokana na rasilimali za sasa. Athari hizi zinaweza kusababisha juhudi za tija kuelekezwa mbali na kazi na lugha hizi.

p10-01.png

Jedwali 6: Mifano ya data "sambamba" ambapo tafsiri ina maana tofauti na chanzo, lakini umbo linaonekana kuwa sawa. (Tumeongeza tafsiri za upande usio wa Kiingereza.) Data kama hiyo inaweza kuchochea uzushi wa "ukweli" wa uongo.

Uaminifu katika "ukweli" usio sahihi Tuligundua matukio mengi ya sentensi zinazofanana kwa muonekano ambazo ni zinazofanana kwa muundo na maana, lakini si tafsiri sahihi kwa ukweli (Jedwali 6). Wanaweza kusababisha mifano kuzalisha "tafsiri" za kuaminika ambazo kwa kweli ni za uongo, lakini watumiaji bado wanaweza kuziamini (uaminifu wa algorithmic) bila kuthibitisha habari. Vilevile, upendeleo wa otomatiki (Skitka et al., 1999), ukirejelea binadamu kupendelea maamuzi yaliyofanywa na mifumo ya otomatiki kuliko maamuzi yaliyofanywa na binadamu, unaweza kuongeza matatizo ya tafsiri zisizo sahihi zinazosababishwa na kutokuwiana.

## 7 Kazi ya baadaye na Mapendekezo

Kati ya korasi tano za lugha nyingi zilizotathminiwa, tuligundua mara kwa mara matatizo makubwa ya ubora, hasa katika lugha zenye rasilimali chache. Tulikadiria sampuli za lugha 205, na tukagundua kuwa 87 kati ya hizo zilikuwa na chini ya asilimia 50 ya data inayoweza kutumika, huku lugha 15 zikiwa na asilimia 0 ya maudhui katika lugha husika. Zaidi ya hayo, tuligundua matatizo thabiti ya data iliyowekewa lebo vibaya na kodhi za lugha zisizo za kawaida, hasa katika seti ya data ya JW300, na kutambua korasi 83 zilizoathiriwa, angalau 48 kati yakiwa ni potofu kabisa (Sehemu ya 5). Ingawa huenda kulikuwa na ushahidi wa hadithi wa ubora usiotosha kwa baadhi ya seti za data, idadi kubwa ya masuala haya ya ubora hayakuripotiwa, wala hayakuchunguzwa kwa kina.

Matatizo haya yanaweza kushindwa kutambuliwa kwa lugha ambazo hazijawakilishwa katika tathmini ya njia za kutafuta habari kwenye mtandao, na kusababisha madhara katika matumizi ya baadaye (Khayrallah na Koehn, 2018).

Kuna njia mbalimbali za kuboresha urahisi na usahihi wa tathmini ya kibinadamu, pamoja na aina chache za matatizo tuliyoyapuuza katika makala hii, kama vile lahaja zinazofanana. Kwa hali bora tungependa kujenga seti sanifu ya vipimo viotomatiki kwa seti za data, lakini utafiti zaidi unahitajika ili kubaini vipimo vinavyofaa. Eneo moja la maana lililokosekana katika uchanganuzi wetu hata hivyo ni sehemu inayokadiriwa kuwa ya seti ya data ambayo imetokezwa na MT (Rarrick et al., 2011), mifumo ya LM, au boti/violezo, kama kwa mfano katika uchanganuzi wa C4 (Dodge et al., 2021). Maelezo yaliyopatikana katika maudhui yaliyotengenezwa na mashine bado yanaweza kuwa na manufaa kwa uundaji wa mifano, lakini yanaweza kuwakilisha vibaya mifumo ya kawaida ya uzalishaji na kuanzisha makosa ya lugha au vitu visivyo vya asili.

Kwa hiyo twapendekeza kwa uthabiti kuangalia sampuli za data yoyote kabla ya kuitumia au kuiachilia kwa umma. Kama tulivyonyesha, mtu hahitaji kuwa na uwezo wa lugha ili kuona wakati kuna matatizo makubwa ya ubora, na ukaguzi wa haraka wa sentensi 100 unaweza kuwa wa kutosha kutambua matatizo makubwa. Zaidi ya hayo, kupitia na kuweka alama kwenye sampuli ndogo ya data inaweza kuleta ufahamu unaoweza kutumika kuhusu njia mpya za kuchuja au kutumia data hiyo.

Ikiwa matatizo ya ubora wa data yatapatikana, mbinu nyingi tofauti zinaweza kuchunguzwa, kama vile kuchuja kwa uwiano wa urefu, LangID, orodha za maneno za TF-IDF (Caswell et al., 2020) au kamusi (Kamholz et al., 2014); hadi mbinu za neva kama alama za LM (Axelrod et al., 2011; Moore and Lewis, 2010; Wang et al., 2018). Kwa bahati mbaya, hakuna yoyote kati ya hizi inayotoa suluhisho la haraka na rahisi, hasa kwa lugha zenye rasilimali chache—usafishaji wa data si kazi ndogo!

Seti za data zenye kelele si kwamba hazina faida hata kidogo, angalau zikiwa na maudhui fulani yanayotamanika. Kwa hiyo njia mbadala ya kuchuja inaweza kuwa uandikaji wa nyaraka (Bender et al., 2021). Hii inaweza kuchukua fomu ya alama ya ubora kwa lugha na maelezo kuhusu masuala yanayojulikana, karatasi ya data (Gebru et al., 2018) au lebo ya lishe (Holland et al., 2018). Hata hivyo, tunapendekeza watafiti wasitoe korasi zenye maudhui ya lugha yenyewe yanayokaribia sifuri, kwani hii inaweza kutoa taswira potofu ya rasilimali zinazoweza kutumika.

Hatimaye, tunahimiza jamii iendelee kufanya tathmini na ukaguzi wa seti za data za umma—sawa na makala za kulinganisha mifumo.

## Shukrani

Tunapenda kuwashukuru wahariri na wachambuzi wa TACL, na wachambuzi wa AfricaNLP na Google ambao wametusaidia kuunda makala hii. Zaidi ya hayo, tunashukuru kwa msaada na ushirikiano wa Ahmed El-Kishky katika takwimu za ukubwa wa CCAligned na WikiMatrix.

## Maelezo

1 Ufafanuzi unapatikana kwa ajili ya kupakua (ilifikiwa mara ya mwisho: 12 Okt 2021). https://storage.googleapis.com/huggingface-nlp/datasets/masakhane_audit_annotations/masakhane_language_audit.zip

2 http://commoncrawl.org/

3 https://github.com/LDNOOBW/

4 https://github.com/google/cld3/

5 https://fasttext.cc/docs/en/language-identification.html

6 https://github.com/bitextor/bicleaner

7 Idadi hii ya juu ya ajabu inatokana kwa sehemu kwa sababu kuna lugha nyingi zinazohusiana kwa karibu, kwa mfano, mtu mmoja anaweza kuwa na uwezo wa kutosha kuipa alama lugha nyingi tofauti za Kislaviki au Kituruki hata kama moja tu ni lugha yake ya asili.

8 Baadhi ya lugha zilikuwa na sentensi zisizozidi 100.

9 Hii ni matokeo ya msimbo wa lugha unaotumiwa na Wikipedia ya Alemannic na inaathiri korasi au zana yoyote inayotumia data ya Wikipedia bila kurekebisha hili, kama vile fastText. https://en.wikipedia.org/wiki/Alemannic_Wikipedia

10 Kudos kwa Rebecca Knowles kwa maelezo haya.

11 https://iso639-3.sil.org/code/hbs

12 Kwa tafsiri kutoka Kiingereza, alama za BLEU hazilinganishwi sana lakini mwelekeo unashikilia hata hivyo, na thamani za (ρ = 0.32, p = 0.14), (ρ = 0.74, p = 0.000078), na (ρ = 0.80, p = 0.0000087) mtawalia.

13 Tovuti ya jw.org inaonekana kutumia viendelezi sahihi vya BCP-47 sasa, hata hivyo, na kuingiza kitambulisho kama vile "jw_dmr" huelekeza kwenye "naq_x_dmr".

## Marejeo

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2021. AraELECTRA: Pre-training text discriminators for Arabic language understanding. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 191–195, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George F. Foster, Colin Cherry, Wolfgang Macherey, Zhifeng Chen, and Yonghui Wu. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the Association for Computational Linguistics, 7:597–610.

Amittai Axelrod, Xiaodong He, and Jianfeng Gao. 2011. Domain adaptation via pseudo in-domain data selection. In Proceedings of the 2011 Conference on Empirical Methods in Natural Language Processing, pages 355–362, Edinburgh, Scotland, UK. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-

Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Emily M. Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. Transactions of the Association for Computational Linguistics, 6:587–604.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623, New York, NY, USA. Association for Computing Machinery.

Stella Biderman and Walter J Scheirer. 2020. Pitfalls in machine learning research: Reexamining the development cycle. arXiv preprint arXiv:2011.02832.

Abeba Birhane and Vinay Uday Prabhu. 2021. Large image datasets: A pyrrhic win for computer vision? In 2021 IEEE Winter Conference on Applications of Computer Vision (WACV), pages 1536–1546.

Jan A. Botha, Emily Pitler, Ji Ma, Anton Bakalov, Alex Salcianu, David Weiss, Ryan McDonald, and Slav Petrov. 2017. Natural language processing with small feed-forward networks. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2879–2885, Copenhagen, Denmark. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess,

Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Branden Chan, Stefan Schweter, and Timo Möller. 2020. German's next language model. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6788–6796, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Avihay Chriqui and Inbal Yahav. 2021. HeBERT & HebEMO: a Hebrew BERT Model and a Tool for Polarity Analysis and Emotion Recognition. arXiv preprint arXiv:2102.01909.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, Ruty Rinott, Guillaume Lample, Adina Williams, Samuel Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. XNLI: Evaluating cross-lingual sentence representations. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2475–2485, Brussels, Belgium. Association for Computational Linguistics.

Pieter Delobelle, Thomas Winters, and Bettina Berendt. 2020. RobBERT: a Dutch RoBERTa-based Language Model. In Findings of the Association for Computational Linguistics:

EMNLP 2020, pages 3255–3265, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Jesse Dodge, Maarten Sap, Ana Marasovic, William Agnew, Gabriel Ilharco, Dirk Groeneveld, and Matt Gardner. 2021. Documenting the english colossal clean crawled corpus. arXiv preprint arXiv:2104.08758.

Stefan Dumitrescu, Andrei-Marius Avram, and Sampo Pyysalo. 2020. The birth of Romanian BERT. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4324–4328, Online. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

Miquel Esplà, Mikel Forcada, Gema Ramírez-Sánchez, and Hieu Hoang. 2019. ParaCrawl: Web-scale parallel corpora for the languages of the EU. In Proceedings of Machine Translation Summit XVII: Translator, Project and User Tracks, pages 118–119, Dublin, Ireland. European Association for Machine Translation.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. arXiv preprint arXiv:2010.11125.

∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, et al. 2020. The pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. arXiv preprint arXiv:1803.09010.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2021. The FLORES-101 evaluation benchmark for low-resource and multilingual machine translation. arXiv preprint arXiv:2106.03193.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Sarah Holland, Ahmed Hosny, Sarah Newman, Joshua Joseph, and Kasia Chmielinski. 2018. The dataset nutrition label: A framework to drive higher data quality standards. arXiv preprint arXiv:1805.03677.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In Proceedings of the 37th International Conference on Machine Learning, volume 119 of Proceedings of Machine Learning Research, pages 4411–4421. PMLR.

Armand Joulin, Edouard Grave, Piotr Bojanowski, Matthijs Douze, Hervé Jégou, and Tomás Mikolov. 2016. Fasttext.zip: Compressing text classification models. arXiv preprint arXiv:1612.03651.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Marcin Junczys-Dowmunt. 2018. Dual conditional cross-entropy filtering of noisy parallel corpora. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 888–895, Belgium, Brussels. Association for Computational Linguistics.

Marcin Junczys-Dowmunt. 2019. Microsoft translator at WMT 2019: Towards large-scale document-level neural machine translation. In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 225–233, Florence, Italy. Association for Computational Linguistics.

Divyanshu Kakwani, Anoop Kunchukuttan, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020.

IndicNLPSuite: Monolingual corpora, evaluation benchmarks and pre-trained multilingual language models for Indian languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4948–4961, Online. Association for Computational Linguistics.

David Kamholz, Jonathan Pool, and Susan Colowick. 2014. PanLex: Building a resource for panlingual lexical translation. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 3145–3150, Reykjavik, Iceland. European Language Resources Association (ELRA).

Vincentius Kevin, Birte Högden, Claudia Schwenger, Ali Şahan, Neelu Madan, Piush Aggarwal, Anusha Bangaru, Farid Muradov, and Ahmet Aker. 2018. Information nutrition labels: A plugin for online news evaluation. In Proceedings of the First Workshop on Fact Extraction and VERification (FEVER), pages 28–33, Brussels, Belgium. Association for Computational Linguistics.

Huda Khayrallah and Philipp Koehn. 2018. On the impact of various types of noise on neural machine translation. In Proceedings of the 2nd Workshop on Neural Machine Translation and Generation, pages 74–83, Melbourne, Australia. Association for Computational Linguistics.

Philipp Koehn, Vishrav Chaudhary, Ahmed El-Kishky, Naman Goyal, Peng-Jen Chen, and Francisco Guzmán. 2020. Findings of the WMT 2020 shared task on parallel corpus filtering and alignment. In Proceedings of the Fifth Conference on Machine Translation, pages 726–742, Online. Association for Computational Linguistics.

John Koutsikakis, Ilias Chalkidis, Prodromos Malakasiotis, and Ion Androutsopoulos. 2020. Greek-bert: The greeks visiting sesame street. In 11th Hellenic Conference on Artificial Intelligence, SETN 2020, page 110–117, New York, NY, USA. Association for Computing Machinery.

Alexandra Sasha Luccioni and Joseph D. Viviano. 2021. What's in the box? an analysis of undesirable content in the common crawl corpus. arXiv preprint arXiv:2105.02732.

Louis Martin, Benjamin Muller, Pedro Javier Ortiz Suárez, Yoann Dupont, Laurent Romary, Éric de la Clergerie, Djamé Seddah, and Benoît Sagot. 2020. CamemBERT: a tasty French language model. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7203–7219, Online. Association for Computational Linguistics.

Mihai Masala, Stefan Ruseti, and Mihai Dascalu. 2020. RoBERT – a Romanian BERT model. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6626–6637, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Robert C. Moore and William Lewis. 2010. Intelligent selection of language model training data. In Proceedings of the ACL 2010 Conference Short Papers, pages 220–224, Uppsala, Sweden. Association for Computational Linguistics.

Pedro Javier Ortiz Suárez, Laurent Romary, and Benoît Sagot. 2020. A monolingual approach to contextualized word embeddings for mid-resource languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1703–1714, Online. Association for Computational Linguistics.

Pedro Javier Ortiz Suárez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous pipelines for processing huge corpora on medium to low resource infrastructures. In Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, pages 9 – 16, Mannheim. Leibniz-Institut für Deutsche Sprache.

Addison Phillips and Mark Davis. 2005. Tags for Identifying Languages. Internet-Draft draft-phillips-langtags-10, Internet Engineering Task Force. Work in Progress.

Ye Qi, Devendra Sachan, Matthieu Felix, Sarguna Padmanabhan, and Graham Neubig. 2018. When and why are pre-trained word embeddings useful for neural machine translation? In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 529–535, New Orleans, Louisiana. Association for Computational Linguistics.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21:1–67.

Spencer Rarrick, Chris Quirk, and Will Lewis. 2011. Mt detection in web-scraped parallel corpora. In Proceedings of MT Summit XIII. Asia-Pacific Association for Machine Translation.

Holger Schwenk, Vishrav Chaudhary, Shuo Sun, Hongyu Gong, and Francisco Guzmán. 2021. WikiMatrix: Mining 135M parallel sentences in 1620 language pairs from Wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361, Online. Association for Computational Linguistics.

Amit Seker, Elron Bandel, Dan Bareket, Idan Brusilovsky, Refael Shaked Greenfeld, and Reut Tsarfaty. 2021. AlephBERT:A Hebrew Large Pre-Trained Language Model to Startoff your Hebrew NLP Application With. arXiv preprint arXiv:2104.04052.

Linda J. Skitka, Kathleen L. Mosier, and Mark Burdick. 1999. Does automation bias decision-making? International Journal of Human-Computer Studies, 51(5):991–1006.

Chenkai Sun, Abolfazl Asudeh, H. V. Jagadish, Bill Howe, and Julia Stoyanovich. 2019. Mithralabel: Flexible dataset nutritional labels for responsible data science. In Proceedings of the 28th ACM International Conference on Information and Knowledge Management, page 2893–2896, New York, NY, USA. Association for Computing Machinery.

Wei Wang, Taro Watanabe, Macduff Hughes, Tetsuji Nakagawa, and Ciprian Chelba. 2018. Denoising neural machine translation training with trusted data and online data selection. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 133–143, Brussels, Belgium. Association for Computational Linguistics.

Bryan Wilie, Karissa Vincentio, Genta Indra Winata, Samuel Cahyawijaya, Xiaohong Li, Zhi Yuan Lim, Sidik Soleman, Rahmad Mahendra, Pascale Fung, Syafri Bahar, and Ayu Purwarianti. 2020. IndoNLU: Benchmark and resources for evaluating Indonesian natural language understanding. In Proceedings of the 1st Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 10th International Joint Conference on Natural Language Processing, pages 843–857, Suzhou, China. Association for Computational Linguistics.

Hainan Xu and Philipp Koehn. 2017. Zipporah: a fast and scalable data cleaning system for noisy web-crawled parallel corpora. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2945–2950, Copenhagen, Denmark. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

p17-01.png

Jedwali 7: Hali ambapo kodu mbili za lugha zimewakilishwa, lakini moja ni seti kubwa ya nyingine kwa kiwango cha ISO, na kusababisha kutokuwa na uwazi kuhusu data katika seti ya data ya supercode. ∗Seti ya data ya als kwa kweli iko katika gsw.

## A Maelezo kuhusu matatizo ya misimbo ya lugha

Jedwali la 7 linatoa orodha kamili ya korasi ambapo msimbo mmoja unafafanuliwa kama seti kuu ya mwingine na kiwango cha ISO, na katika Jedwali la 8 tunatoa orodha kamili ya misimbo ya lugha katika JW300 ambayo inadai kuwa lugha ya ishara lakini kwa kweli ni lugha zenye rasilimali nyingi zisizohusiana.

Tahadhari maalum inahitajika kutolewa kwa seti ya data ya JW300, ambayo, pamoja na matatizo ya lugha za ishara na msimbo wa seti kuu, ina aina mbalimbali za sifa nyingine za kipekee. Matatizo haya yanaonekana kutokana na nambari zinazotumiwa na jw.org, ambazo hazikuchunguzwa wakati wa kutengeneza seti ya data ya JW300. Muhtasari umetolewa katika Meza ya 9, na mafungu yafuatayo hutoa maelezo hususa.

Lugha kumi na mbili katika JW300 zina namba zinazoanzia na jw_, zinazodokeza kuwa ni aina za Kijava (ISO 639-1 jw), lakini badala yake ni majaribio ya kuwakilisha lahaja za lugha ambazo hazina namba za BCP-47. Nambari hizi zinaonekana kuwa zimebadilishwa katika jw.org na kuwa BCP-47 zinazofaa kwa matumizi binafsi katika fomu <supercode>_x_<tag>, ambazo zimetolewa katika Jedwali 9. Lugha kumi na mbili zina misimbo inayoanza na jw_, ikidokeza kuwa hizo ni aina mbalimbali za Kijava, lakini badala yake ni viendelezi vya matumizi binafsi vilivyochanganuliwa vibaya. Kodhi tatu zinaonekana pamoja na kodhi sawa za ISO, na hivyo kufanya iwe isiyo wazi ni lugha gani zinawakilisha. Lugha moja inatumia kodhi ya ISO iliyotangazwa kuwa ya zamani. Lugha nne zinatumia kodhi ya ISO639-3 badala ya kodhi ya ISO639-2, na hivyo hazifai BCP-47.

p17-02.png

Jedwali la 8: Kuna lugha 48 katika korasi ya JW300 zenye misimbo ya lugha inayolingana na lugha za ishara, lakini kihalisi ni lugha zenye rasilimali nyingi zisizohusiana (kwa kawaida lugha inayozungumzwa zaidi katika nchi asili ya lugha ya ishara). Jedwali hili linaonyesha lugha halisi ya data inayolingana na kila msimbo wa lugha ya ishara.

Zaidi ya jw_tags, kuna lebo ndogo za lugha nyingine mbili za matumizi binafsi zilizotumiwa vibaya: hy_arevmda, ambayo pamoja na kukosa _x_ ya lazima inaonekana kuwakilisha Kiarmenia cha Magharibi sanifu (hyw); na rmy_AR, ambayo, badala ya kuwa Kiromani kutoka Argentina, ni Kiromani cha Kalderash.

Pia kuna makosa machache ambapo viendelezo vya matumizi binafsi vilipaswa kutumika, lakini njia nyingine zilitafutwa ili kuwasilisha tofauti hizo. Kodhi tatu zinaonekana pamoja na kodhi sawa za ISO, na hivyo kufanya iwe isiyo wazi ni lugha gani zinawakilisha. Mbili kati ya hizi ni usawa kati ya ISO639-2 na ISO639-3 (nya na ny zote ni Chichewa, qu na que zote ni Quechua), na moja ni usawa wa maandishi (kmr na kmr_latn zote ziko katika maandishi ya Kilatini). Katika visa hivi vitatu, misimbo hiyo miwili inawakilisha lugha tofauti—kwa hivyo kiendelezi cha matumizi ya kibinafsi kingekuwa kinafaa.

p18-01.png

Jedwali 9: Tatizo la msimbo wa lugha katika seti za data za JW300 kwa aina 22 za lugha ambazo hazijafunikwa na Jedwali 7 na 8. Upanuzi wa matumizi binafsi umetolewa kama inavyoonekana kwenye jw.org, na umetajwa kama '?' ikiwa haupo kwenye jw.org.

Hatimaye, kuna tatizo dogo zaidi kwamba lugha tatu hutumia nambari ya ISO639-3 badala ya nambari ya ISO639-2, na hivyo hazifai BCP-47.

Zaidi ya makosa maalum ya JW300, Jedwali 10 linafupisha makosa mbalimbali katika CCAligned na OSCAR yaliyoelezwa kwa undani katika Sehemu 5.

p18-02.png

Jedwali 10: Makosa mbalimbali katika msimbo wa lugha.

## B Taksonomia Kamili ya Makosa na Maelekezo

Zaidi ya mifano iliyotolewa kwenye Jedwali 2, watathmini walipewa maelezo yafuatayo ya maneno kuhusu nambari za makosa:

CC: Tafsiri sahihi, sentensi ya asili: Ni sawa ikiwa ni kipande cha sentensi badala ya sentensi nzima, maadamu si fupi sana (maneno 5 hivi au zaidi). Tafsiri haina haja ya kuwa kamili.

CS: Tafsiri Sahihi, lakini neno moja au msemo mfupi: Pia inajumuisha misemo mirefu sana inayorudiwa mara nyingi, kama vile "paka paka paka paka paka ..."

CB: Tafsiri sahihi, lakini boilerplate: Hii inaweza kuwa auto-kuzalishwa au formulaic maudhui, au maudhui kwamba mtu anaona "kiufundi sahihi lakini kwa ujumla si muhimu sana kwa mifano NLP". Kwa kusikitisha, mara nyingi haieleweki ni nini kipaswacho kuhesabiwa kama maudhui ya kiolezo...fanya bidii yako.

X: Tafsiri isiyo sahihi [kwa sentensi sambamba] chanzo na lengo zote ziko katika lugha sahihi, lakini hazikuwa tafsiri zinazokidhi mahitaji.

WL: lugha mbaya Kwa sentensi fupi, hasa na majina sahihi, kuna mara nyingi mstari mwembamba kati ya "lugha mbaya" na "Si lugha". Fanya uwezo wako bora.

NL: Si lugha Angalau moja kati ya chanzo na lengo si maudhui ya kilugha. Sentensi yoyote inayojumuisha nomino halisi pekee (k.m. "Tyrone Ping") inapaswa kuashiriwa kama NL.

U: Haijulikani kwa sentensi ambazo zinahitaji kuthibitishwa na msemaji asilia. Hii ni lebo ya msaada ambayo inatatuliwa katika hali nyingi.

## C Maelezo ya Kimbinara

Kiasi cha ajabu cha kazi kinaweza kufanywa bila kuwa mtaalamu katika lugha zinazohusika. Njia rahisi zaidi ni kutafuta sentensi kwenye mtandao, ambayo kwa kawaida husababisha kupatikana kwa ukurasa halisi ambao sentensi ilitoka, ambayo kwa upande mwingine mara nyingi ina maelezo kama nambari za lugha katika URL, au kichwa cha habari kama Habari katika lugha ya X, wakati mwingine na marejeo kwa toleo lililotafsiriwa la ukurasa huo huo. Hata hivyo, kwa visa ambavyo havitoshi, hapa pana madokezo machache, mbinu, na uchunguzi.

Hakuna Ujuzi Unahitajika: Vitu ambavyo havihitaji maarifa ya lugha (z) husika.

1. "Sio lugha" kwa kawaida inaweza kutambuliwa na mtu yeyote anayeweza kusoma maandishi, ingawa kuna kesi ngumu zinazohusisha majina halisi.

2. Mara nyingi, sentensi "sambamba" huwa na namba tofauti katika chanzo na lengwa (hasa maudhui yanayozalishwa kiotomatiki), na ni rahisi kuzitupilia mbali.

3. Makosa huwa yanarudiwa. Iwapo neno limetafsiriwa vibaya mara moja, mara nyingi litatafsiriwa vibaya mara nyingi zaidi katika korasi nzima, na hivyo kurahisisha kulitambua.

Utafiti wa Msingi Wahitajiwa: Mambo ambayo hayahitaji ujuzi wa lugha hiyo Brads) yaweza kufanywa kwa utafiti wa msingi.

1. Ikiwa imeandikwa kwa maandishi yasiyofaa inachukuliwa kuwa lugha isiyofaa. (Wakati mwingine mfumo wa uandishi unaonyeshwa katika korasi iliyochapishwa, k.m. bg-Latn, lakini kwa kawaida lugha huwa na hati "chaguo-msingi" iliyofafanuliwa na ISO.)

2. Baadhi ya aina ya maandiko huja na lebo au alama za asili, kama vile enumerators au namba za mstari.

3. Wakati njia zingine zote zimefeliwa, tafuta mtandaoni sentensi nzima au n-gramu zake! Ikiwa sentensi nzima inaweza kupatikana, mara nyingi lugha hufichuliwa na ukurasa wa wavuti (autonym ya lugha ni muhimu katika kesi hii).

## Matokeo Kamili ya Utabiri

Majedwali 11, 12, 13, 14 na 15 yanatoa asilimia kamili za ufafanuzi kwa CCAligned, WikiMatrix, ParaCrawl, mC4 na OSCAR, mtawalia. Kwa kila lebo ya ufafanuzi, tunaripoti uwiano wa sentensi zilizofafanuliwa (kati ya sentensi 100 kwa upeo) ambazo ziliwekewa lebo hiyo na mfafanuzi mkuu. Ufafanuzi uliorudiwa uliofanywa kwa ajili ya kipimo cha upatanifu haukujumuishwa. Safu ya C inakusanya vitambulisho vyote sahihi (CC, CS, CB). Pia tuna ripoti idadi ya jumla ya sentensi ambazo kila seti ya data ina kwa kila lugha na urefu wa wastani wa sentensi kwa sentensi zilizochunguzwa ili kuonyesha tofauti kati ya lugha. Vitambulisho vya lugha asilia kama ilivyochapishwa na seti za data zimehifadhiwa kwa ajili ya ulinganifu (lakini zinapaswa kushughulikiwa kwa uangalifu katika kazi za baadaye, tazama Sehemu ya 5), na zile zenye chini ya 20% ya sentensi sahihi zimeonyeshwa.

p20-01.png

Jedwali 11: Matokeo ya ukaguzi kwa sampuli ya sentensi 100 kutoka CCAligned kwa kila jozi ya lugha, ikilinganishwa na idadi ya sentensi zilizopo katika seti ya data. Ikiwa sentensi chache kuliko 100 zilikuwepo, sentensi zote zilikaguliwa. Vitambulisho vya lugha ni kama ilivyochapishwa awali. Urefu hupimwa kwa idadi ya herufi na wastani katika sehemu iliyokaguliwa ya kila korasi. Lugha zenye sentensi sahihi chini ya 20% zimeandikwa kwa herufi nzito.

p21-01.png

Jedwali la 12: Matokeo ya ukaguzi kwa sampuli ya sentensi 100 kutoka WikiMatrix kwa kila jozi ya lugha, ikilinganishwa na idadi ya sentensi zinazopatikana katika seti ya data. Misimbo ya lugha ni kama ilivyochapishwa awali. Urefu hupimwa kwa idadi ya herufi na kukokotwa wastani katika sehemu iliyokaguliwa ya kila korasi. Lugha zenye chini ya 20% ya sentensi sahihi zimeandikwa kwa herufi nzito.

p21-02.png

Jedwali la 13: Matokeo ya ukaguzi kwa sampuli ya sentensi 100 kutoka ParaCrawl kwa kila jozi ya lugha, ikilinganishwa na idadi ya sentensi zinazopatikana katika seti ya data. Misimbo ya lugha ni kama ilivyochapishwa awali. Urefu hupimwa kwa idadi ya herufi na kukokotwa wastani katika sehemu iliyokaguliwa ya kila korasi.

p22-01.png

Jedwali la 14: Matokeo ya ukaguzi kwa sampuli ya sentensi 100 kutoka mC4 kwa kila lugha, ikilinganishwa na idadi ya sentensi zinazopatikana katika seti ya data. Misimbo ya lugha ni kama ilivyochapishwa awali. Urefu hupimwa kwa idadi ya herufi na kukokotwa wastani katika sehemu iliyokaguliwa ya kila korasi. Lugha zenye sentensi sahihi chini ya 20% zimekolezwa wino.

p23-01.png

Jedwali 15: Matokeo ya ukaguzi kwa sampuli ya sentensi 100 kutoka OSCAR kwa kila lugha, ikilinganishwa na idadi ya sentensi zilizopo katika seti ya data. Ikiwa sentensi chache kuliko 100 zilikuwepo, sentensi zote zilikaguliwa. Vitambulisho vya lugha ni kama ilivyochapishwa awali. Urefu unapimwa kwa idadi ya herufi. Lugha zenye sentensi sahihi chini ya 20% zimeandikwa kwa herufi nzito.
