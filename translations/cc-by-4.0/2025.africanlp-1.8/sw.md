> Machine translation (sw) of "Building a Functional Machine Translation Corpus for Kpelle" by Kweku Andoh Yamoah, Jackson Weako, Emmanuel Dorley, https://aclanthology.org/2025.africanlp-1.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kujenga Kiwanda cha Kutafsiri kwa Mashine kwa Ajili ya Kpelle

Kweku Andoh Yamoah, Jackson Weako, Emmanuel Dorley

**Taasisi**  
Kweku Andoh Yamoah1  
Jackson Weako2  
Emmanuel J. Dorley1  
1University of Florida  
2Liberia Language Institute  
, , 

## Muhtasari

Katika makala hii, tunatangaza seti ya data ya Kieingereza-Kpelle ya kwanza inayopatikana kwa umma kwa ajili ya tafsiri ya mashine, ikiwa na zaidi ya jozi za sentensi 2,000 zilizochaguliwa kutoka kwa mawasiliano ya kila siku, maandishi ya kidini, na nyenzo za elimu. Kwa kuboresha mfano wa No Language Left Behind (NLLB) wa Meta kwenye matoleo mawili ya seti ya data, tulifanikiwa kupata alama za BLEU hadi 30 katika mwelekeo wa Kpelle hadi Kiingereza, na kuonyesha faida za ujalizaji data. Matokeo yetu yanaendana na vigezo vya NLLB-200 kwa lugha nyingine za Afrika, ikionyesha uwezo wa Kpelle katika ushindani licha ya kuwa na rasilimali chache. Zaidi ya tafsiri ya mashine, seti hii ya data huwezesha kazi pana zaidi za NLP, zikiwemo utambuzi wa usemi na uigaji wa lugha. Tunamalizisha kwa ramani ya njia ya upanuzi wa seti ya data katika siku zijazo, tukisisitiza usawa wa herufi, uthibitisho unaosimamiwa na jamii, na ushirikiano wa kati ya masomo ili kuendeleza maendeleo ya teknolojia ya lugha inayojumuisha kwa Kpelle na lugha nyingine za Mande zenye rasilimali ndogo.

## 1 Utangulizi

Kuna mipango kadhaa inayolenga kukabiliana na changamoto za lugha zenye rasilimali chache, hasa barani Afrika. Miradi ya ushirikiano kama Masakhane (Nekoto et al., 2020; Orife et al., 2020) imeunda na kutoa hadharani seti kadhaa za data za tafsiri ya mashine na mifano ya msingi kwa lugha za Afrika (Nekoto et al., 2020; Orife et al., 2020; Nakatumba-Nabende et al., 2024). Mfuko wa Lacuna pia umechukua jukumu muhimu katika kuongeza kasi ya uundaji wa seti za data za maandishi na sauti zinazopatikana kwa wazi kwa lugha mbalimbali za Afrika (Nakatumba-Nabende et al., 2024; Asamoah Owusu et al., 2022; Vydrin et al., 2022; Asmelash Teka Hadgu et al., 2022; Wanjawa et al., 2024; Adelani et al., 2022). Aidha, kuna mradi wa Meta wa "Hakuna Lugha Inayoachwa Nyuma" (NLLB) unaolenga kuendeleza mifumo ya tafsiri ya mashine yenye ubora wa juu kwa lugha zaidi ya 200, ikiwa ni pamoja na lugha nyingi zenye rasilimali chache barani Afrika (Team et al., 2022). Licha ya juhudi hizi, lugha kama vile Kpelle hazijachunguzwa, na kuacha lugha hiyo ikiwa imetengwa katika utafiti wa uchakataji wa lugha asilia (NLP).

Kpelle ni lugha inayozungumzwa hasa nchini Liberia na Guinea, ambayo ina wasemaji zaidi ya milioni moja katika nchi hizi mbili (Vydrin, 2018). Inaainishwa kama lugha makro kwa sababu ya lahaja tofauti—Kpelle ya Liberia na Kpelle ya Guinea—ambazo, ingawa zina uhusiano wa karibu, ni vitengo vya kilugha tofauti (Vydrin, 2018). Kpelle ni ya kikundi kidogo cha Kusini-Magharibi cha familia pana ya lugha za Mande, na ni sehemu ya familia kubwa ya lugha inayojumuisha takriban lugha 70 zinazozungumzwa na angalau wazungumzaji asilia milioni 25 na wazungumzaji wengine milioni 30 wa lugha ya pili kote Afrika Magharibi (Konoshenko, 2008; Vydrin, 2018). Huko Liberia hasa, Kpelle huwakilisha lugha kubwa zaidi ya wenyeji, inayozungumzwa na takriban asilimia 20 ya idadi ya watu (Vydrin, 2018).

Ingawa Kpelle ina idadi kubwa ya wasemaji, bado inakosekana kwa kiasi kikubwa katika majukwaa ya kidijitali, ikiwemo zana za AI. Kpelle ni lugha yenye rasilimali chache, ambayo inamaanisha kuwa lugha hiyo haipo na rasilimali za kutosha za kidijitali kuunga mkono maendeleo ya programu za NLP. Kwa hivyo, kwa upanuzi, Kpelle inakabiliwa na changamoto zilezile zinazowakabili lugha zenye rasilimali chache pekee. Changamoto hizi ni pamoja na uhaba wa takwimu (Kusampudi et al., 2021; Maillard et al., 2023; Nakatumba-Nabende et al., 2024; Nguyen et al., 2022), ubora wa takwimu (takwimu zinazohusu maeneo maalum kama vile maandiko ya kidini) (Nakatumba-Nabende et al., 2024; Maillard et al., 2023; Kusampudi et al., 2021; Team et al., 2022), lugha nyingi, na tofauti za lahaja (ugumu wa kuamua mipaka ndani ya lahaja) (Konoshenko, 2024).

Ili kushughulikia pengo hili kubwa, tunawasilisha seti ya data ya kwanza kabisa ya Kpelle. Seti ya data hii imeundwa kwa ajili ya tafsiri ya mashine na kujifunza lugha ya Kpelle na Kiingereza na kinyume chake. Kazi yetu inalenga kuweka msingi wa utafiti wa kina wa Kpelle na lugha nyingine za Liberia zenye rasilimali chache, ikiruhusu maendeleo ya programu na suluhisho za NLP zinazoweza kuboresha jinsi wasemaji wa lugha huo wanavyoingiliana na teknolojia za kila siku. Makala hii inaanza na utangulizi unaoangazia misingi na motisha za kazi yetu. Sehemu zinazoendelea zinaonyesha kazi zinazohusiana na tafsiri ya mashine kwa lugha za Afrika. Kisha tunaonyesha historia ya lugha ya Kpelle, tukichunguza sifa zake za kipekee za kisarufi. Baada ya hapo, tunajadili mchakato wa uundaji wa seti ya data na upimaji viwango vya korasi kwa kutumia mfano wa NLLB na matokeo yaliyopatikana. Michango yetu ni kama ifuatavyo: Tumeunda korasi ya lugha mbili ya Kiingereza-Kpelle yenye jozi 3234 za tafsiri. Mbinu ya kimfumo ya ukusanyaji wa data, usafishaji, na upatanishaji inatoa mfumo unaoweza kurudiwa kwa watafiti wengine wanaofanya kazi na lugha zenye rasilimali chache. (c) Tumeipima seti ya data kwenye NLLB tukipata BLEU ya ≈ 30 kwa tafsiri ya kpe_Latn → eng_Latn na BLEU ya ≈ 24 kwa tafsiri ya eng_Latn → kpe_Latn.

## 2 Kazi Zinazohusiana

## 2.1 Tathmini ya Juhudi za Kukusanya Takwimu za Lugha zenye Rasilimali Ndogo

Maendeleo ya zana thabiti za NLP kwa lugha zenye rasilimali chache yanazuiwa na upungufu wa data, na kusababisha changamoto kubwa kwa kazi kama vile tafsiri ya mashine. Kukabiliana na changamoto hii kumesababisha mipango mbalimbali ya kupanua wigo wa lugha na kuboresha ubora wa tafsiri. Miradi inayoongozwa na jamii kama vile Masakhane imecheza jukumu muhimu katika kujenga seti za data na mifano ya lugha za Afrika kupitia mbinu ya ushirikiano inayohusisha watafiti na wasemaji wa asili (Nakatumba-Nabende et al., 2024; Akinfaderin, 2020). Mfuko wa Lacuna umeendelea kuunga mkono juhudi hizi kwa kuchangia uundaji wa rasilimali za maandishi na hotuba za chanzo wazi kwa lugha za Afrika (Akinfaderin, 2020; Nakatumba-Nabende et al., 2024; Asamoah Owusu et al., 2022; Vydrin et al., 2022; Asmelash Teka Hadgu et al., 2022; Wanjawa et al., 2024; Adelani et al., 2022). Mradi wa Meta wa "Hakuna Lugha Itakayoachwa Nyuma" (NLLB) umefanya maendeleo makubwa katika kujenga mifumo ya tafsiri ya mashine kwa lugha zaidi ya 200, ikiwa ni pamoja na nyingi ambazo hazina rasilimali za kutosha (Team et al., 2022). Timu ya NLLB (Team et al., 2022) ilitumia uchimbaji wa data kubadilisha seti kubwa za data za lugha moja kuwa data mpya ya mafunzo kwa lugha zenye rasilimali chache na kutumia mbinu mpya za uundaji wa mifano, kama vile Sparsely Gated Mixture of Experts, ili kuboresha ubora wa tafsiri (Team et al., 2022). Hata hivyo, NLLB (Team et al., 2022), kama mipango mingine mingi, inalenga zaidi lugha zenye viwango vilivyothibitishwa vya maandishi, na kuacha lugha zenye mapokeo ya maandishi yasiyokidhi au yasiyopo kabisa zikibaki zisishughulikiwe kwa kiasi kikubwa.

Mbali na miradi mikubwa, kuunda korasi maalum kumethibitika kuwa muhimu katika kushughulikia utofauti wa data na mahitaji ya kuzoea kikoa kwa lugha na maeneo mahususi (Agyei et al., 2024; Maillard et al., 2023). Korasi ya Twi-2-ENG kutoka (Agyei et al., 2024) ni mfano wa hivi karibuni, ikitoa rasilimali kamili kwa lugha ya Kitwi, ikijumuisha aina mbalimbali za maandishi zinazohusiana na jamii zinazozungumza Kitwi nchini Ghana. Korasi hii inalenga kusaidia matumizi ya NLP kama vile tafsiri ya mashine na utafiti wa isimu kwa kutoa jukwaa linaloweza kutafutwa kwa tafsiri sahihi na uelewa wa kina wa isimu ya Twi (Agyei et al., 2024; George et al., 2024; Williams et al., 2018). Mfano mwingine ni mpango wa LORELEI, ulioanzishwa na DARPA, ambao unalenga utafiti na maendeleo ya teknolojia za lugha ambazo zinalenga kupunguza utegemezi wa matini zilizoandikwa na kutafsiriwa kwa mikono (Nguyen et al., 2022; Agyei et al., 2024; Goyal et al., 2021). Mpango huu umewezesha ukusanyaji wa sampuli za lugha na data kwa lugha kadhaa za Afrika, ikiwa ni pamoja na Hausa, Zulu, Yoruba, Twi, Somali, Kiswahili, na Wolof, kuchangia ukuaji wa rasilimali za lugha kwa lugha hizi (Agyei et al., 2024; Goyal et al., 2021; Team et al., 2022).

## 2.2 Kazi ya Awali juu ya Familia ya Lugha za Mande

Utafiti uliopo wa NLP kuhusu lugha za Mande unalenga hasa lugha mojamoja, kukiwa na tafiti chache za lugha mbalimbali au seti za data kamili zinazowakilisha familia pana (Vydrin, 2018). Baadhi ya tafiti zimechunguza matukio maalum ya lugha, kama vile asili ya mpangilio wa maneno S-O-V-X (Vydrin, 2018), matukio ya mwendo katika Bambara (Vydrin, 2018), na mageuzi ya mifumo ya toni (Konoshenko, 2008; Vydrin, 2018). Juhudi katika uhifadhi wa lugha na uundaji wa korasi kwa lugha za Kimande pia zimefanywa (George et al., 2024; Nakatumba-Nabende et al., 2024; Akinfaderin, 2020; Team et al., 2022). Kwa mfano, mchoro wa sarufi ya lugha ya Beng, lugha ya Mande Kusini, umetengenezwa (Paperno, 2014). Kwa kuongezea, utafiti kuhusu lugha ya Kakabe, lugha ya Magharibi ya Mande, umezingatia prosodi katika sarufi (Vydrina, 2017). Hata hivyo, jitihada hizi kwa kawaida hukazia lugha moja-moja au matukio hususa ya kilugha, na hivyo haziandai raslimali kamili au seti za data zinazohitajika kwa matumizi ya NLP kati ya lugha katika familia nzima ya lugha ya Mande.

## 2.3 pengo lililojazwa na seti ya data ya Kpelle

Seti ya Data ya Kpelle inalenga kuziba pengo muhimu katika utafiti wa sasa kwa kutoa seti ya kwanza ya data ya lugha mbili inayopatikana hadharani kwa lugha ya Kpelle. Licha ya kuwa mojawapo ya lugha zinazozungumzwa sana nchini Liberia na Guinea, Kpelle bado haijawakilishwa vyema katika utafiti wa NLP, kwa kukosa seti yoyote ya data inayopatikana kwa umma. Ukosefu huu unatokana na sababu kadhaa, ikiwa ni pamoja na hali ya Kpelle kama lugha yenye rasilimali chache yenye uwepo mdogo wa kidijitali, utata unaoibuka kutokana na tofauti za lahaja zake katika Guinea na Liberia (Konoshenko, 2008; Vydrin, 2018), na ukosefu wa tahajia sanifu (Konoshenko, 2024). Seti ya data kutoka kwenye kazi hii itatoa rasilimali inayohitajika sana kwa ajili ya kukuza na kutathmini zana za NLP kwa Kpelle, ikiruhusu maendeleo katika kazi kama tafsiri ya mashine, uigaji wa lugha, na utambuzi wa sauti. Kwa kufanya seti hii ya data ipatikane kwa umma, mradi huu unachangia katika lengo la pana la kuendeleza utofauti wa lugha na ujumuishaji kwa Lugha za Afrika.

## 3 Muhtasari wa Kpelle

Kama ilivyotajwa awali, Kpelle inatoka tawi la Mande ya Kusini-Magharibi la familia kubwa zaidi ya lugha za Mande. Picha ya 1 inaonyesha jinsi Kpelle inavyofaana na muktadha huu mpana wa lugha, ikionyesha uhusiano wake na lugha nyingine zinazosemwa kote nchini Liberia.

Kpelle anajivunia mapokeo mengi ya mdomo, kwa kusimulia hadithi, methali, na nyimbo ambazo zinatimiza fungu muhimu katika kuhifadhi historia na utamaduni wa watu (Thach, 1981). Mapokeo ya mdomo yamekuwa muhimu sana katika kudumisha lugha hiyo katika vizazi vyote, hasa kwa kuwa maandishi yana mipaka (Thach, 1981). Pia, Kpelle inakabiliwa na changamoto katika uwakilishi na utafiti mpana wa lugha kutokana na hali yake ya chini ya rasilimali.

Zaidi ya hayo, athari za nje zimeathiri lugha ya Kpelle. Katika karne ya 19 na 20, mawasiliano na wakoloni wa Ulaya na makundi ya kikabila jirani yalileta maneno mapya katika lugha (Thach, 1981). Hata hivyo, Kpelle imehifadhi muundo wake wa msingi wa lugha na inaendelea kustawi kama njia ya mawasiliano na utambulisho wa kitamaduni kwa wasemaji wake (Thach, 1981).

## 3.1 Sifa za lugha

Katika makala hii, tunalenga Kpelle ya Liberia ambayo inaonyesha sifa za lugha tofauti zinazoiweka mbali ndani ya familia ya Lugha za Mande.

## 3.1.1 Fonetiki

Kpelle hutumia mfumo wa sauti wenye konsonanti na vokali nyingi (Thach, 1981; Vydrin, 2018; Konoshenko, 2024; Thach et al, 1981). Hasa, inajumuisha konsonanti za kuzuia za labiovelar kama vile /ɡb/ na /kp/, ambazo hutamkwa kwa wakati mmoja katika maeneo ya matamshi ya velar na bilabial na zinawakilisha sauti moja ya konsonanti (Thach, 1981; Thach et al., 1981; Vydrin, 2018). Sauti hizi ni nadra kwa kiwango fulani katika lugha za dunia na zinachangia katika sifa za kipekee za kifonolojia za Kpelle. Mfumo wa irabu katika Kpelle una irabu saba za mdomo na irabu nazali zinazolingana nazo, na hivyo kufanyiza orodha tata ya irabu (Vydrin, 2018). Tofauti za lahaja huathiri matamshi, hasa na sauti ya /s/ (Thach, 1981). Katika baadhi ya maeneo, /s/ inaweza kufanana na /s/ ya Kiingereza; katika mengine, inaweza kusikika kama /ʃ/ (kama katika "ship") au /h/ (Thach, 1981). Aina hizi za mabadiliko zinaweza kuleta matatizo kwa wanafunzi wa lugha.

## 3.1.2 Syntax

Kpelle inafuata muundo wa sentensi wa Kiima-Kitenzi-Shamirisho (SVO), ambao unalingana na mifumo ya kisintaksia ya lugha nyingi duniani, ikiwa ni pamoja na Kiingereza (Thach, 1981; Vydrin, 2018; Konoshenko, 2008). Muundo huu wa sintaksia hurahisisha tafsiri ya Kpelle hadi Kiingereza kwa kiasi fulani. Kpelle pia hutofautisha kati ya nomino tegemezi na huru, inafanana na wazo la umiliki usioweza kutengwa na unaoweza kutengwa ionekanayo katika lugha nyinginezo (Thach, 1981; Vydrin, 2018). Kwa mfano, sehemu za mwili na maneno ya ukoo hutendewa kwa njia tofauti ya kisarufi yakilinganishwa na nomino nyinginezo, ikiathiri ujenzi wa umiliki (Thach, 1981; Vydrin, 2018).

Vibainishi katika Kpelle kwa kawaida hufuata nomino wanazofafanua (Thach, 1981), na lugha hiyo hutumia vihusishi vya baada badala ya vihusishi vya mbele (Vydrin, 2018). Mfuatano wa vitenzi pia ni sifa katika Kpelle (Heine na Reh, 1984), ambapo vitenzi vingi hutumiwa kwa mfuatano ili kuwasilisha vitendo au matukio tata bila viunganishi.

p04-01.png

Picha 1: Muhtasari wa familia ya lugha za Liberia chini ya tawi la Niger-Congo.

## 3.1.3 Sarufi

Sarufi ya Kpelle ina mfumo mgumu wa viwakilishi vinavyoakisi tofauti za mtu, idadi, na wakati mwingine jinsia (Thach, 1981; Vydrin, 2018). Mfumo wa vitenzi huashiria njeo, kipengele cha kitenzi, na hali kupitia viambishi na chembe (Thach, 1981; Thach et al., 1981). Kwa mfano, kuna alama maalum za nyakati za zamani, sasa, na baadaye na kwa matendo yaliyokamilika na yanayoendelea (Thach et al., 1981).

Ngeli katika Kpelle hazionekani sana kuliko katika baadhi ya lugha nyingine za Kiafrika lakini zipo na zinaweza kuathiri upatanifu ndani ya sentensi (Vydrin, 2018). Kpelle hutumia visehemu vyenye mkazo kama vile "bé" ili kuonyesha mkazo au kukaza fikira ndani ya sentensi (Thach, 1981). Kwa kuwa toni na mkazo hutumika hasa kufikisha maana ya maneno na sarufi (Thach, 1981; Thach et al., 1981; Vydrin, 2018) - chembe hizi zina jukumu muhimu katika kuongeza nuance na msisitizo bila kubadilisha muundo wa toni.

## 3.1.4 Toni

Kpelle ya Liberia ni lugha ya toni, ikimaanisha kuwa kiwango cha sauti ambacho silabi inasemwa kinaweza kubadilisha maana ya neno kabisa (Thach, 1981; Thach et al., 1981; Vydrin, 2018; Konoshenko, 2024, 2008). Kpelle ina viwango vitatu vya toni: juu, kati, na chini (Thach, 1981; Vydrin, 2018; Konoshenko, 2008). Toni zinaweza kuwa za usawa (zikibaki vilevile katika silabi nzima) au za mstari (zikibadilisha mstari wa sauti ndani ya silabi) (Thach, 1981; Thach et al., 1981; Konoshenko, 2008). Mfumo huu wa toni ni muhimu kutofautisha maneno ambayo vinginevyo ni sawa kwa sauti (Konoshenko, 2008). Kwa mfano, (Konoshenko, 2008) inaeleza kuwa "maneno rahisi katika lugha ya Kpelle hufanya makundi kadhaa kulingana na mifumo ya toni ambayo hupewa maneno hayo kwa asili," na makundi hayo yanaweza kutengenezwa katika makundi yanayojulikana kama darasa la toni (Konoshenko, 2008). Pia, silabi moja inayotamkwa kwa toni ya juu inaweza kumaanisha kitu kimoja (lá, maana yake mdomo); kwa toni ya kati, silabi hiyo hiyo huwasilisha (la, maana yake hicho), huku silabi hiyo hiyo ikiwa na toni ya chini ikimaanisha kitu tofauti kabisa (là, maana yake ikiwa) (Thach, 1981).

Toni pia ina jukumu la kisarufi katika Kpelle, ikiathiri nyakati na vipengele vya vitenzi (Konoshenko, 2008). Mifumo ya toni inaonyesha kama hatua imekamilika, inaendelea, au ni ya kawaida. Utegemezi huu wa toni huongeza tabaka la utata kwa kujifunza kwa Kpelle na usindikaji wa kompyuta kwa sababu uwakilishi sahihi wa toni ni muhimu, hasa kwa kazi hii. Jedwali 1 linaonyesha toni zinazoonekana katika Kpelle pamoja na mifano.

Jedwali 1: Viwango vya Toni katika Kpelle vilivyobadilishwa kutoka (Thach, 1981; Weako, 2024)

p04-02.png

## 3.1.5 Mfumo wa Kuandika

Kihistoria, Kpelle imekuwa hasa lugha ya mdomo, lakini watu wamejitahidi kubuni mifumo ya kuandika inayoendeleza kujua kusoma na kuandika na uandikaji wa nyaraka. Mfano ni silabasi ya Kpelle iliyoundwa na Mkuu Gbili katika miaka ya 1930, ambayo ni maandishi ya asili yaliyoundwa kuwakilisha sauti za Kpelle (African 671, 2019). Hata hivyo, watu wachache hutumia maandishi haya leo (African 671, 2019).

Kwa kawaida zaidi, Kpelle huandikwa kwa kutumia tahajia inayotegemea herufi za Kilatini (Vydrin, 2018). Mfumo huu umeathiriwa na wasomi mbalimbali na wataalamu wa lugha, kama vile William E. Welmers, ambaye alifanya kazi ya kuendeleza mwandiko wa vitendo kwa lugha za Afrika katikati ya karne ya 20 (Konoshenko, 2008). Uandishi unaotumia alfabeti ya Kilatini mara nyingi una alama za diacritic kuonyesha tofauti za toni (Konoshenko, 2024; Thach, 1981); zaidi ya hayo, ukosefu wa viwango husababisha kutofautiana katika vifaa vilivyoandikwa (Konoshenko, 2024; Thach, 1981).

Kamusi ya Kpelle ya (Leidenfrost na McKay, 2005) inajumuisha alama za toni na hutoa rasilimali muhimu kwa wanafunzi wa lugha na watafiti (Thach, 1981; Konoshenko, 2008). Vifaa kutoka Kituo cha Kujua Kusoma na Kuandika cha Kpelle huko Totota pia hutumia maandishi ya Kilatini ili kuendeleza matumizi ya kusoma na kuandika miongoni mwa wasemaji wenyeji wa Kpelle (Thach, 1981). Kutokuwepo kwa tahajia inayokubalika kwa ujumla bado ni changamoto, ikizingatiwa tofauti kati ya Kpelle ya Liberia na Kpelle ya Gine (Thach, 1981; Konoshenko, 2008).

## 4 Dataset Creation

Uundaji wa seti ya data ya Kiingereza-Kpelle ulihusisha mipango na utekelezaji ili kuhakikisha umuhimu wa data, usahihi, na uhalali wa kitamaduni. Lengo letu kuu lilikuwa kukusanya korasi inayowezesha mawasiliano bora kwa watu ambao huenda hawawezi kuzungumza Kpelle, hasa katika mwingiliano wa kila siku wa kijamii na huduma muhimu. Sehemu hii inaelezea vyanzo na mbinu za ukusanyaji data, hatua za usindikaji wa awali, na mchakato wa usawazishaji wa tafsiri uliotumika katika kujenga seti ya data.

## 4.1 Ukusanyaji wa Data

## 4.1.1 Vyanzo

Vyanzo vilivyotumika katika kujenga seti ya data vilifunika mchanganyiko wa hali za vitendo na za utamaduni:

Maneno ya Usafiri na Utalii. Tulitambua mafungu ya maneno na maswali ya kawaida yaliyoulizwa mara nyingi na watalii na wasafiri wanapozuru eneo jipya. Kwa kawaida, kwa sababu ya mwelekeo wao wa kutofahamu mahali hapo, tulikazia maneno yaliyotia ndani salamu, maswali kuhusu mahali, gharama, hali ya hewa, na mahusiano mengine muhimu. Maneno haya yalitokana na tovuti zifuatazo za kuheshimika za kusafiri na kufundishia lugha: Business Insider's Travel Language Phrases(Abadi, 2018), EF Education First's Essential Phrases(B, 2018), Online Teachers UK's English for Tourism and Travel (Writer, 2017), Go Overseas' Language Phrases Before Travelling (Perez, 2022), Accessible Travel Phrasebook by Premiki (Limited, 2018), na Wikivoyage's Afrikaans Phrasebook (Wikivoyage, 2005).

Maandishi ya kidini. Maandiko ya dini, kama vile Biblia, mara nyingi yana utajiri wa vifaa vilivyotafsiriwa ambavyo vinaweza kuwa vya thamani kwa seti za data za lugha. Tuliongezea madondoo machache kutoka kwa maandishi ya kidini yanayopatikana peupe ambayo yametafsiriwa katika Kpelle.

Vifaa vya elimu. Sehemu kubwa za seti ya data zilitokana na kitabu A Learner Directed Approach to Kpelle cha Sharon V. Thach (Thach, 1981), English-Kpelle Dictionary, with a Grammar Sketch and English-Kpelle Finder List (Leidenfrost na McKay, 2005), We Have Come To Learn Kpelle (Ricks, 2009). Rasilimali hizi zilikuwa na maudhui ya lugha mbili, ikiwa ni pamoja na jozi za sentensi za Kiingereza-Kpelle zinazolingana, vipande vya maandishi vya Kiingereza pekee, na vipande vya maandishi vya Kpelle pekee.

## 4.1.2 Mbinu

Uchukuaji wa data. Tulikusanya orodha ya mafungu muhimu ya maneno na sentensi zinazohusiana na mawasiliano ya kila siku kutoka kwenye tovuti za usafiri na utalii. Maneno haya yalichaguliwa kutokana na wingi wa matumizi yake na umuhimu wake katika kurahisisha mawasiliano ya utangulizi.

Tafsiri. Kwa vipande vya maandishi vya Kiingereza au Kikpelle ambavyo havikuwa na tafsiri inayolingana, tulishirikisha msemaji asilia wa Kikpelle aliye na uzoefu wa lugha kutoa tafsiri sahihi.

Ugawaji wa Aya. Katika matukio ambapo nyenzo chanzo ilitoa aya badala ya sentensi binafsi, tuligawanya maandishi katika jozi ya sentensi. Njia hii iliongeza kiwango cha utofautishaji wa seti ya data, ikifanya iwe inafaa kwa kazi za tafsiri ya mashine.

Uhakiki wa Wataalamu. Sentensi zote zilizotafsiriwa ziliangaliwa na wataalamu wa lugha ya Kpelle ili kuhakikisha usahihi wa tafsiri, usahihi wa toni na sarufi, na ufaafu wa muktadha.

## 4.2 Usindikaji wa Awali wa Data

## 4.2.1 Kusafisha

Data ghafi iliyokusanywa ilikuwa na makosa kama vile makosa ya uchapaji, lugha isiyo rasmi, na maudhui yasiyofaa. Tulifanya mchakato wa kina wa kusafisha ili kuondoa kasoro hizi. Hii ilijumuisha uhakiki wa herufi, kurekebisha makosa ya sarufi, na kuondoa maandishi yaliyorudiwa. Uangalifu wa pekee ulitolewa ili kutatua kutoelewana kwa tafsiri, hasa mahali ambapo tafsiri mbalimbali zilikuwa kwa ajili ya fungu moja tu la maneno la Kiingereza. Tafsiri sahihi zaidi na inayofaa kwa muktadha ilichaguliwa kulingana na ushauri wa wataalamu.

## 4.2.2 Usanifishaji

Kwa kuwa lugha ya Kpelle haina mfumo wa kuandika unaokubaliwa kwa ujumla, tulichukua tahajia inayotegemea herufi za Kilatini ambayo hutumika kwa kawaida katika nyenzo za elimu na programu za kusoma na kuandika. Alama za diacritic zilisanifishwa ili kuwakilisha tofauti za toni kwa usahihi. Data zote za maandishi ziliandikwa kwa kutumia UTF-8 Unicode ili kuhakikisha utangamano kati ya majukwaa na zana tofauti. Hii ilikuwa muhimu kwa ajili ya kuhifadhi herufi maalum na alama za toni za kipekee kwa Kpelle. Ili kudumisha upatano, maandishi yote yaligeuzwa kuwa muundo wa kawaida wa herufi kubwa na ndogo, isipokuwa mahali ambapo matumizi ya herufi kubwa yalikuwa ya lazima kwa nomino maalum na mwanzo wa sentensi.

## 4.2.3 Ugawaji

Maandishi hayo yaligawanywa katika sentensi moja - moja kwa kutumia alama za vituo na kanuni za lugha mahususi kwa Kpelle. Mchakato huu ulithibitishwa kwa mikono kutokana na uwezekano wa kutafsiri vibaya na vichanganuzi vya otomatiki visivyotengenezwa kwa ajili ya Kpelle. Ndani ya sentensi, maneno yaligawanywa kulingana na nafasi tupu na muundo wa kimorfolojia. Hii iliwezesha kazi za baadaye za usindikaji kama vile usawa na uchambuzi wa takwimu. Kpelle mara nyingi hutumia maneno yaliyofupishwa na maneno mchanganyiko. Hizi zilitambuliwa kwa makini na kushughulikiwa kulingana na miongozo ya lugha ili kuhakikisha utokenishaji sahihi.

## 5 Takwimu na Uchambuzi wa Seti ya Data

## 5.1 Muhtasari wa Kiasi

Seti ya data ina rekodi 3234 zinazolingana na jozi za tafsiri za Kpelle-Kiingereza. Kwa kawaida, kila kiingilio kina sentensi moja ya Kpelle iliyounganishwa na sawa yake ya Kiingereza; hata hivyo, baadhi ya viingilio vina sentensi chini ya kitengo kimoja cha tafsiri (k.mf., sentensi za mchanganyiko au tata zilizohifadhiwa bila kuharibika ili kuhifadhi mazingira). Jumla, seti ya data ina maneno 30,021 (14,790 kwa Kikpelle na 15,231 kwa Kiingereza) na sentensi 4,369 (2,202 kwa Kikpelle na 2,167 kwa Kiingereza). Sentensi ndefu zaidi zina maneno 70 ya Kikpelle na maneno 49 ya Kiingereza, na fupi zaidi ikiwa ni neno moja katika lugha yoyote. Isitoshe, kuna maneno 4,702 ya kipekee Kpelle na maneno 3,579 ya pekee ya Kiingereza, yakitokeza msamiati wa jumla wa maneno 8,281. Takwimu hizi zinaifanya kuwa rasilimali ya lugha mbili ya Kiingereza-Kpelle kubwa zaidi inayopatikana kwa umma hadi sasa.

## 5.2 Urefu wa Sentensi

Baada ya uchambuzi wetu wa usambazaji, tuligundua kuwa sentensi nyingi za Kiingereza zilikuwa kati ya maneno 3 hadi 15, na wastani wa urefu wa takriban maneno 8 kwa kila sentensi. Sentensi za Kpelle hutofautiana zaidi kutokana na uwepo (au ukosefu) wa maneno fulani ya kazi na uwezekano wa kuweka dhana nyingi katika msemo mmoja. Hata hivyo, wastani wa urefu wa sentensi ya Kpelle ni takriban maneno 7, huku sentensi nyingi zikiwa kati ya 3 na 12.

p06-01.png

Picha 2: Usambazaji wa urefu wa sentensi kwa Kiingereza (juu) na Kikpelle (chini), ikionyesha tofauti asilia za korasi. (b) Usambazaji wa urefu wa sentensi za Kikpelle

Masafa ya pana ya urefu wa sentensi yanalingana na ujumuishaji wa seti ya data ya sentensi rahisi na za ngumu zaidi. Sentensi fupi, zenye neno moja mara nyingi hulingana na vihisishi, salamu, au maagizo mafupi, wakati sentensi ndefu hutokana na nyenzo za kidini au za elimu ambazo zina vifungu vilivyomo na maelezo ya maandishi.

## 5.3 Masafa ya Maneno

Kwa mujibu wa msamiati, maneno kumi maarufu zaidi ya Kiingereza yalikuwa man (116), good (93), town (93), want (83), go (75), going (65), one (61), house (59), baby (54), went (53). Vile vile, maneno kumi ya kwanza ya Kpelle yaliyotumika mara nyingi zaidi yalikuwa su (177), pâi (143), la (123), kaa (123), kɛ̀ (112), mɛ (108)ni, pɔ̂ri (104), li (101), kɛ (99), kɛ̂i (82).

Ijapokuwa tunaondoa maneno ya kusimamisha ya kawaida, maneno ya mara kwa mara ya Kiingereza yanaonyesha uwepo mkubwa wa vibainishi, viwakilishi, na vitenzi vinavyotumika kwa kawaida, ikilingana na matumizi ya kila siku ya mazungumzo. Kwa upande wa lugha ya Kpelle, matumizi mara kwa mara ya maneno ya kazi kama vile a, da, na e yanaangazia mahitaji sawa ya sintaksia. Uchunguzi huu ulisababisha Hapax Legomena ya Kiingereza (maneno yanayoonekana mara moja) ya 1732 na Hapax Legomena ya Kpelle ya 2714.

Idadi kubwa ya hapax legomena inaashiria msamiati tajiri na mchanganyiko, lakini pia inaonyesha kuwa maneno mengi yanaonekana katika seti ya data kwa marudio chache sana. Uchache huu unaweza kuleta changamoto kwa baadhi ya miundo ya NLP, kwani maneno yenye marudio machache mara nyingi husababisha upachikaji dhaifu na viwango vya juu vya vipashio msingi vya nje ya msamiati (OOV).

## 5.4 Ufunikaji wa Vikoa

Tulifanya uainishaji unaotegemea maneno muhimu katika makundi ya kawaida ili kuelewa upana wa mada za seti ya data. Jedwali la 2 linaonyesha kuwa Mazungumzo ya Kila Siku (664) na Nyumbani (214) ndivyo vinavyoongoza, huku vikundi visivyowakilishwa vyema vikiwa ni Dini (27), Afya (21), na Elimu (14). Inafaa kuzingatia kuwa takriban 30% ya seti ya data bado haijaainishwa, ikionyesha nahau na maudhui ambayo hayapangiki kwa urahisi kwenye kategoria zilizobainishwa awali. Hata hivyo, ufunikaji mpana wa seti ya data, kutokana na idadi ya maingizo, unahakikisha seti ya data inaweza kutumikia aina mbalimbali za hali za matumizi.

## 5.5 Uchunguzi na Magumu

Ingawa tunatumia herufi za Kilatini zilizobainishwa, asili inayobadilika na inayoendelea ya tahajia ya Kpelle inaendelea kuleta tofauti za uandishi na alama za sauti katika seti ya data yote. Kutofautiana huku kunaangazia changamoto pana zaidi za kuandika lugha yenye mila chache za maandishi na kunasisitiza umuhimu wa uboreshaji endelevu katika kanuni za tahajia. Aidha, uwakilishi mdogo wa maeneo kama vile Dini, Afya na Elimu unaonyesha njia za baadaye za ukusanyaji wa takwimu ili kufikia usambazaji ulio sawa zaidi. Usambazaji wa mada pia unaonyesha kwamba maeneo muhimu, kama vile Dini, Afya, na Elimu, bado hayawakilishwi ipasavyo, ikisisitiza maeneo yenye uwezekano kwa ajili ya ukusanyaji wa data wa baadaye na upanuzi wa korasi ili kufikia usambazaji ulio sawa zaidi.

p07-01.png

Jedwali 2: Usambazaji wa Sentensi kwa Kulingana na Eneo

## 6 Majaribio na Benchmarking

Sehemu hii inaonyesha majaribio yetu ya tafsiri ya mashine na vigezo kwa kutumia mfano wa NLLB na (Team et al., 2022). Tunaelezea mifano yetu ya msingi, tunaelezea mchakato wa kuboresha, tunaripoti matokeo kwa kutumia vigezo vya kawaida vya tathmini, na tunatoa uchambuzi wa kulinganisha matokeo yetu na matokeo yaliyoripotiwa hapo awali ya NLLB-200 katika lugha nyingine za Afrika. Picha 3 inafafanua mchakato huu kwa picha.

## 6.1 Mifano ya Msingi na Mpangilio wa Majaribio

Kutokana na ufanisi wake mkubwa katika lugha za Afrika zenye rasilimali chache, tulitumia mfano wa NLLB wa Meta kama msingi. Majaribio yetu yanazingatia toleo mbili za seti ya data ya Kpelle: Toleo 1 (V1) lina sentensi 1,667 za Kpelle na 1,638 za Kiingereza (maneno 3,852 na 2,952 yasiyorudiwa). Toleo 2 (V2) linapata faida kutokana na juhudi za ujalizaji data, zikitoa sentensi 2,202 za Kpelle na 2,167 za Kiingereza (maneno 4,702 na 3,579 yasiyorudiwa). Tulilenga kutathmini jinsi kupanua korasi (kutoka jozi 1,518 hadi 2,005 za tafsiri) kunavyoathiri ubora wa tafsiri katika Kiingereza → Kpelle (eng_Latn → kpe_Latn) na Kpelle → Kiingereza (kpe_Latn → eng_Latn). Tuligawanya kila seti ya data katika seti mbili, ya mafunzo na ya majaribio, kulingana na uwiano wa 9:1 na kuweka kando seti ya majaribio. Kisha, seti hizi ziliboreshwa kwa hatua za 10k, 30k, na 60k juu ya NLLB kwa kutumia Adafactor kama optimizer na ukubwa wa kundi la 8, uliozuiliwa na mahitaji ya kumbukumbu ya Quadro RTX 6000 GPU, wakati wa mafunzo ulikuwa kati ya dakika 30 hadi masaa 6, kulingana na idadi ya hatua na toleo la dataset. Tulifunza kitokenishaji mahususi cha Kpelle (mfano wa SentencePiece (Kudo na Richardson, 2018)) kwenye data kutoka Penedo et al. (2024) ili kushughulikia vipashio msingi vya nje ya msamiati na kisha tukaimarisha kitokenishaji sanifu cha NLLB kwa vipashio msingi vyovyote vilivyokosekana, tukihakikisha upatanifu na msamiati wa vipashio vidogo wa mfano. Hatimaye, tumetumia sacreBLEU (Post, 2018) kupima BLEU, ushabaha wa 1-4-gram, adhabu ya ufupi (BP), urefu wa dhahania na marejeleo, na chrF2++ kutathmini mfano ulioboreshwa.

p08-01.png

Kielelezo 3: Uboreshaji wa NLLB-200 kwa Kpelle: (a) Urekebishaji wa mfano kwa tafsiri ya pande mbili, na (b) mfano wa tafsiri. (a) Uboreshaji wa NLLB-200 kwa Kpelle. (b) Mfano wa tafsiri kwa kutumia mfano ulioboreshwa.

## 6.2 Matokeo

p08-02.png

p08-03.png

Jedwali 3: Utendaji wa NLLB unapofanyiwa marekebisho kwenye matoleo mawili ya seti ya data ya Kiingereza-Kpelle (V1 na V2) katika hatua za 10k, 30k, na 60k. Vipimo (BLEU, chrF2++, ushabaha wa gramu 1-4, na BP) vinaripotiwa kwa ajili ya eng_Latn→kpe_Latn na kpe_Latn→eng_Latn. Alama zilizoandikwa kwa herufi nzito zinaonyesha utendaji bora.

Jedwali 3 linafupisha matokeo ya NLLB iliyofanywa uboreshaji wa kina kwenye toleo V1 na V2 za seti ya data ya Kpelle katika hatua 10k, 30k, na 60k za mafunzo.

Tunaona kwamba kuhama kutoka V1 (maingizo 1,518) hadi V2 (maingizo 2,005) kuliboresha alama za BLEU katika baadhi ya hali, hasa kwa tafsiri ya kpe_Latn → eng_Latn katika idadi kubwa ya hatua (k.m., 30k, 60k). Matokeo haya yanalingana na matarajio ya jumla kwamba data ya ziada ndani ya uwanja inaweza kuongeza utendaji wa mfano katika mazingira yenye rasilimali chache. Zaidi ya hayo, pia tunaona kuwa kuongeza hatua za uboreshaji kutoka 10k hadi 30k na 60k kwa ujumla ilileta faida za ziada kwa matoleo yote mawili. Hata hivyo, uboreshaji ulionekana zaidi wakati wa kutafsiri kutoka Kpelle hadi Kiingereza. Kinyume chake, tafsiri ya eng_Latn → kpe_Latn ilionyesha faida ndogo, ikionyesha kuwa uboreshaji zaidi unaweza kuwa lazima ili kufikia matokeo yanayolingana katika ubora wa tafsiri kwa Kpelle.

## 6.3 Uchambuzi na Ulinganisho na Viwango vya NLLB-200

Ripoti za Team et al. (2022) zinaonyesha ufanisi wa NLLB-200 katika lugha nyingi za Afrika (kwa mfano, Hausa, Igbo, Kiswahili, Yoruba). Kama ilivyoonyeshwa katika Jedwali 4, M2M-100, MMTAfrica, na NLLB-200 hutoa matokeo tofauti ya BLEU na chrF2++ kwa lugha hizi. Kwa kuzingatia tofauti katika muundo wa lugha, ukubwa wa seti za data, na ufunikaji wa vikoa, ulinganisho wa kati ya lugha unapaswa kufanywa kwa uangalifu. Hata hivyo, alama tunazoziona kwa Kpelle (BLEU katika masafa ya 20-30 kulingana na mwelekeo na hatua za mafunzo) kwa ujumla zinaendana na masafa ya NLLB-200 kwa lugha nyingine za Afrika.

p08-04.png

Jedwali 4: Utendaji wa BLEU/chrF2++ katika lugha za Afrika zilizochaguliwa (eng_Latn ↔ xx) kwa MMTAfrica, M2M-100*, na NLLB-200 kutoka (Team et al., 2022).

Ufanisi wetu bora wa BLEU wa 30.28 kwa kpe_Latn → eng_Latn katika hatua 60k unazidi utendaji wa mipaka ya chini ya NLLB-200 (BLEU 22.4 kwenye Wolof), matokeo ya katikati (BLEU 24.5 kwenye Luo, BLEU 26.6 kwenye Youruba, BLEU 27.4 kwenye Luganada), ingawa bado iko chini ya utendaji wa juu wa modeli hiyo (BLEU 48.1 kwenye Kiswahili). Tafsiri ya eng_Latn → kpe_Latn inabaki kidogo nyuma, ikifikia karibu 24.46 BLEU na V1 katika hatua za 30k. Matokeo haya ni sawa na ya juu kuliko matokeo ya NLLB-200 (≈ 25.8 BLEU katika baadhi ya lugha) lakini chini ya viwango vyake vya juu zaidi (37.9 BLEU katika Kiswahili). Tafsiri za Kpelle zina uwezo wa kufikia viwango vya juu zaidi vya utendaji vya NLLB-200 kwa ujalizaji data zaidi na uboreshaji zaidi. Hata hivyo, tofauti mahususi za lugha, kama vile mabadiliko ya tahajia ya Kpelle, usanifishaji mdogo, na ukubwa mdogo wa korasi, kwa sasa vinazuia utendaji wa modeli.

## 7 Hitimisho

Makala hii ilianzisha seti ya kwanza ya data ya Kiingereza-Kpelle inayopatikana kwa umma kwa ajili ya tafsiri ya mashine. Korasi yetu ina zaidi ya jozi 2,000 za tafsiri kutoka nyanja mbalimbali, kama vile mazungumzo ya kila siku, shughuli za nyumbani, na maandishi ya kidini. Tumeonyesha utumiaji wa seti ya data kwa kuboresha modeli ya NLLB ya Meta kwenye matoleo mawili ya korasi. Majaribio yetu yameonyesha kuwa ujalizaji data unanufaisha sana utendaji wa tafsiri, hasa katika mwelekeo wa Kpelle hadi Kiingereza katika hatua nyingi zaidi za uboreshaji. Matokeo haya yanaonyesha umuhimu wa upanuzi wa data maalumu katika kuboresha ubora wa tafsiri kwa lugha zenye rasilimali chache. Zaidi ya hayo, uchambuzi wa kulinganisha dhidi ya matokeo ya NLLB-200 yaliyoripotiwa unaangazia uwezekano wa mifumo ya NLP ya Kpelle kufikia viwango vya utendaji ya ushindani, kutokana na usimamizi endelevu wa data na uboreshaji wa kurudiarudia.

## 8 Mapungufu

1. Upanuzi wa Seti ya Data na Ufunikaji wa Vikoa: Ingawa tumefanya maendeleo katika kujenga seti ya data inayowakilisha ya Kiingereza-Kpelle, pengo fulani bado linabaki. Jitihada za siku zijazo zinaweza kuzingatia kukusanya nyenzo maalum kwa vikoa kutoka kwa makundi yasiyowakilishwa vya kutosha kama vile asili, mazingira, na nyanja maalum za kiufundi ili kuongeza zaidi ufunikaji wa vikoa wa seti ya data. Kuongeza data nyingi tofauti za lahaja pia ni muhimu ili kushika utajiri wa lugha ya Kpelle kwa njia ya kina zaidi.

2. Matumizi Mapana ya NLP: Mbali na tafsiri ya mashine, seti ya data inaweza kuwa msingi wa kazi nyingine za NLP, ikiwa ni pamoja na utambuzi wa usemi, uigaji wa lugha, na uchambuzi wa hisia. Sisi nia ya kuchunguza hizi

njia, zikijenga msingi uliowekwa hapa ili kutengeneza zana thabiti na zinazoelezea muktadha za lugha ya Kpelle.

3. Tathmini Finyu ya Kuvuka Mifano: Tathmini yetu ya sasa inategemea tu uboreshaji wa mfano wa NLLB wa Meta. Ingawa NLLB inatoa msingi imara kwa tafsiri ya rasilimali ndogo, hii inazuia uelewa wetu wa jinsi seti ya data inavyofanya kazi katika miundo mbalimbali. Kama kazi ya siku zijazo, tunapanga kupima toleo lililoongezwa la seti ya data kwenye mifumo ya ziada, ikiwa ni pamoja na M2M-100 na BLOOMZ, ili kutathmini vyema uhamishikaji na ujumlishaji. Pia tunakusudia kujumuisha metriki za tathmini za ziada, kama vile TER na METEOR, ili kutoa uchambuzi wa kina zaidi wa utendaji wa mfano.

4. Ukosefu wa Uchambuzi wa Makosa wa Kiubora: Lengo la sasa la kazi hii lilikuwa ni kuwasilisha seti ya kwanza ya data ya Kiingereza-Kpelle na kuelewa uwezo wa Kpelle kwa kupima dhidi ya msingi imara kama mfano wa NLLB wa Meta. Kwa sababu hii, tulishindwa kufanya uchambuzi wa makosa wa kiubora kwenye tafsiri zilizozalishwa kwa ajili ya seti ya majaribio iliyowekwa kando. Katika kazi ya siku zijazo, tunapanga kuanzisha mizunguko ya tathmini ya kibinadamu ambapo wasemaji asilia wa Kpelle watatathmini ubora wa tafsiri na kutambua makosa ya kimfumo. Maoni haya yataongoza uboreshaji wa mfano uliokusudiwa na kuunga mkono uelewa mzuri zaidi wa changamoto za lugha za seti ya data.

## 8.1 Wito wa Kitendo

Tunawakaribisha watafiti, wanaisimu, na wapenda teknolojia ya lugha kushirikiana katika kupanua na kuboresha seti hii ya data. Kwa kuchangia rasilimali za ziada za maandishi ya Kpelle, kuthibitisha tafsiri, au kuendeleza mbinu mpya za NLP, jamii ya utafiti inaweza kusaidia kuunganisha pengo la kidijitali linalokabiliwa na lugha za rasilimali za chini. Tunatumaini kazi iliyotajwa hapa itawasha shauku upya kwa Kpelle na lugha nyingine za Mande ambazo hazijawakilishwa vya kutosha, na hatimaye kusukuma ubunifu na ujumuishaji katika NLP ya milugha.

## 9 Shukrani

Tunatambua mchango wa Bw. Aaron D. Y. Pope, Chuo Kikuu cha Cuttington, na Bw. Better Jallah, Chuo Kikuu cha Liberia, ambao walituhudumia sisi wataalamu wetu wa tafsiri ya Kpelle, kwa kutupatia jozi za tafsiri za Kpelle kwa sentensi na maneno ya Kiingereza yaliyokusanywa.

## Maelezo

1 Dataset inapatikana katika https://huggingface.co/datasets/IARG-UF/English-Kpelle-Corpus

2 Hesabu hii inarejelea hasa Toleo 2 la seti yetu ya data, ambayo inapanua jozi za sentensi 1,518 za awali hadi 2,005 na kuongeza kuingizwa kwa maneno kutoka 1,181 hadi 1,229.

## Marejeo

Mark Abadi. 2018. I've been to 25 countries and i can tell you there are only 11 phrases you need to get by anywhere.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. arXiv preprint. ArXiv:2205.02022.

University of Wisconsin-Madison Students in African 671. 2019. Kpellehistory and brief intro. Lesson on syllabary and alphabet. Publisher: Pressbooks.

Emmanuel Agyei, Xiaoling Zhang, Stephen Bannerman, Ama Bonuah Quaye, Sophyani Banaamwini Yussi, and Victor Kwaku Agbesi. 2024. Low resource twienglish parallel corpus for machine translation in multiple domains (twi-2-eng). Deleted Journal, 27.

Adewale Akinfaderin. 2020. HausaMT v1.0: Towards English-Hausa neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 144-147, Seattle, USA. Association for Computational Linguistics.

D. Asamoah Owusu, A. Korsah, B. Quartey, S. Nwolley Jnr., D. Sampah, D. Adjepon-Yamoah, and L. Omane Boateng. 2022. Github - ashesi-org/financial-inclusion-speech-dataset: A speech dataset to support financial inclusion created by ashesi university and nokwary technologies with funding from lacuna fund. https://github.com/Ashesi-Org/Financial-Inclusion-Speech-Dataset. [online] GitHub.

Asmelash Teka Hadgu, Gebrekirstos G. Gebremeskel, and Abel Aregawi. 2022. Machine Translation Benchmark Dataset for Languages in the Horn of Africa. Original-date: 2021-12-05T14:04:38Z.

Sara B. 2018. 13 important phrases to know in your second language.

Gideon George, Olubayo Adekanmbi, and Anthony Soronnadi. 2024. TangaleNLP: Building po tangle to english parallel corpora and machine translation of the tangle (tangale) language. In 5th Workshop on African Natural Language Processing.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzman, and Angela Fan. 2021. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Preprint, arXiv:2106.03193.

B. Heine and M. Reh. 1984. Grammaticalization and Reanalysis in African Languages. H. Buske.

Maria Konoshenko. 2024. Quotatives in guinean and liberian kpelle: A study of parallel bible corpora and non-biblical texts. Acta Linguistica Petropolitana, 19(3):558-583.

Maria Yu Konoshenko. 2008. Tonal systems in three dialects of the kpelle language. Mandenkan.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. CoRR, abs/1808.06226.

Siva Subrahamanyam Varma Kusampudi, Anudeep Chaluvadi, and Radhika Mamidi. 2021. Corpus creation and language identification in low-resource code-mixed Telugu-English text. In Proceedings of the International Conference on Recent Advances in Natural Language Processing (RANLP 2021), pages 744-752, Held Online. INCOMA Ltd.

Theodore E. Leidenfrost and John S. McKay. 2005. Kpelle-English Dictionary, with a Grammar Sketch and English-Kpelle Finder List. Language-LiteracyLiterature and Bible Translation Center- Lutheran Church in Liberia, Totota.

Lonely Planet Global Limited. 2018. 35 languages covered accessible travel phrasebook.

Jean Maillard, Cynthia Gao, Elahe Kalbassi, Kaushik Ram Sadagopan, Vedanuj Goswami, Philipp Koehn, Angela Fan, and Francisco Guzman. 2023. Small data, big impact: Leveraging minimal data for effective machine translation. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2740-2756, Toronto, Canada. Association for Computational Linguistics.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and Andrew Katumba. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: Experiences and lessons. Applied AI Letters, 5(2):e92.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics.

Vinh Van Nguyen, Ha Nguyen, Huong Thanh Le, Thai Phuong Nguyen, Tan Van Bui, Luan Nghia Pham, Anh Tuan Phan, Cong Hoang-Minh Nguyen, Viet Hong Tran, and Anh Huu Tran. 2022. KC4MT: A high-quality corpus for multilingual machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5494-5502, Marseille, France. European Language Resources Association.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane - machine translation for africa. Preprint, arXiv:2003.11529.

Denis Paperno. 2014. Sample texts in beng. Mandenkan, pages 106-111.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Martin Jaggi, Leandro von Werra, and Thomas Wolf. 2024. Fineweb2: A sparkling update with 1000s of languages.

Olivia Christine Perez. 2022. Helpful language phrases to learn before you travel | go overseas.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191, Belgium, Brussels. Association for Computational Linguistics.

Paul Kanmu Ricks. 2009. Kwaa Pa Kpelee-Woo Maa Kori(We Have Come to Learn Kpelle), first edition. Cuttington University.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Sharon V Thach. 1981. A Learner Directed Approach to Kpelle. A Handbook on Communication and Culture with Dialogs, Texts, Cultural Notes, Exercises, Drills and Instructions [microform] / Sharon V. Thach and Others. Distributed by ERIC Clearinghouse. Also contributed by Michigan State Univ., East Lansing. African Studies Center. Accessed: 20 February 2025 via National Library of Australia.

S.V. Thach, D.J. Dwyer, and Michigan State University. African Studies Center. 1981. Kpelle, a Reference Handbook of Phonetics, Grammar, Lexicon and Learning Procedures. [Prepared] for the United States Peace Corps at the African Studies Center of Michigan State University.

Valentin Vydrin. 2018. Mande languages.

Valentin Vydrin, Jean-Jacques Meric, Kirill Maslinsky, Andrij Rovenchak, Allashera Auguste Tapo, Sebastien Diarra, Christopher Homan, Marco Zampieri, and Michael Leventhal. 2022. Machine learning dataset development for manding languages. urlhttps://github.com/robotsmali-ai/datasets.

Alexandra Vydrina. 2017. A corpus-based description of Kakabe, a Western Mande language: prosody in grammar. Theses, Institut National des Langues et Civilisations Orientales.

Barack Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2024. Kencorpus: Kenyan Languages Corpus.

Jackson Weako. 2024. Libtralo kpelle keyboard help. Keyman.com.

Contributors Wikivoyage. 2005. West germanic language, spoken in south africa and namibia.

Adina Williams, Nikita Nangia, and Samuel Bowman. 2018. A broad-coverage challenge corpus for sentence understanding through inference. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 1112-1122, New Orleans, Louisiana. Association for Computational Linguistics.

Liam G.-Staff Writer. 2017. English for tourism: Essential uk travel phrases with examples.
