> Machine translation (sw) of "Open but Unvetted: The Ethics of African Language Data" by Ernst A.P. van Gassen, https://aclanthology.org/2026.rail-1.13/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Wazi lakini Bila Kukaguliwa: Maadili ya Data ya Lugha za Kiafrika

Ernst A.P. van Gassen

**Taasisi**  
Ernst A.P. van Gassen  
Arktos AI Labs  
The Netherlands  
[address removed]

## Muhtasari

Leseni za Creative Commons (CC) zimeenea katika utoaji wa korasi za uchakataji wa lugha asilia (NLP) wa Kiafrika, lakini athari zake za upatanifu huchunguzwa kwa utaratibu mara chache. CC-BY-SA na CC-BY-NC haziwezi kuunganishwa katika seti ya data moja iliyochapishwa; kifungu cha NoDerivs (ND) kinakataza usambazaji upya wa kazi zitokanazo zilizogawanywa kwa tokeni au zilizo na maelezo. Makala hii inatoa ukaguzi wa kiutafiti wa chanzo cha leseni katika familia zaidi ya ishirini za korasi zinazotumika katika NLP ya Afrika, kwa kutumia sheria zilizowekwa za upatanifu kwa lugha tatu za utafiti wa kesi: Kituba/Munukutuba, Zarma, na Moore. Njia nne za kushindwa zimeandikwa kwa ushahidi wa chanzo cha msingi: katazo la moja kwa moja (JW300, iliyoondolewa kutoka OPUS baada ya ukaguzi wa kisheria kuthibitisha ukiukaji wa Masharti ya Huduma); upotoshaji wa leseni ya mchanganyiko (WAXAL, ambayo dai lake la CC-BY 4.0 linapingwa na kadi yake ya seti ya data ya HuggingFace); kizuizi cha ND kisichoakisiwa katika lebo ya CC-BY (Tanzil); na kushindwa kwa udumu wa data (Korasi ya Redio ya Kongo, ambapo URL 402 kati ya 405 za chanzo hazipatikani tena). Orodha ya ukaguzi wa uangalifu wa kisheria na uchunguzi wa fursa za kuongeza thamani zinazofuata sheria zinamaliza makala hii. Tunabisha kwamba matumizi halali ya data ni msingi wa kimaadili: kwa jamii za lugha za Kiafrika zenye njia chache za kitaasisi, ukiukaji wa leseni si hatari za kisheria tu bali ni kushindwa kwa kimaadili kunakozidisha kutokuwa na usawa wa nguvu uliopo.

## Maneno Muhimu

utoaji leseni wa seti ya data, upatanifu wa leseni, asili ya data, Creative Commons, NLP ya Kiafrika, lugha zenye rasilimali chache, uzalishaji upya, ukaguzi wa korasi

## 1. Utangulizi

Watafiti wa NLP kwa kawaida hawajafunzwa sheria. Kwa lugha yenye rasilimali nyingi, hili mara nyingi si tatizo la kivitendo. Korasi nyingi zinazotumika sana zimehakikiwa kwa njia isiyo rasmi kupitia miongo kadhaa ya matumizi. Kwa lugha za Kiafrika zilizo na rasilimali chache, masharti haya mara nyingi hayatimizwi.

Tangu 2019, korasi sambamba, seti za data za utambuzi wa huluki zenye majina (NER), vigezo vya hisia, na rasilimali za usemi zimetolewa kwa makumi ya lugha za Afrika. Sehemu kubwa ya matokeo haya haijapokea mapitio ya leseni ya kimfumo. Matokeo yanaanza kujitokeza. JW300 (Agić na Vulić, 2019) ilikuwa korasi sambamba iliyofunika lugha zaidi ya 300, ikiwa ni pamoja na nyingi ambazo hazikuwa na chanzo mbadala. Iliundwa kinyume na Masharti ya Huduma ya tovuti ya Mashahidi wa Yehova, ambayo yanakataza uchimbaji wa maandishi na data. Ukaguzi wa kisheria uliofanywa na Kituo cha Haki Miliki na Teknolojia ya Habari (CIPIT) mjini Nairobi ulithibitisha hili (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). OPUS baadaye iliondoa korasi hiyo. Seti za data, modeli, na vigezo vya upimaji vilivyojumuisha JW300 sasa vina mlolongo wa asili uliochafuliwa.

JW300 si kisa cha pekee. GEITje, modeli ya lugha ya Kiholanzi, iliondolewa mtandaoni baada ya hatua ya utekelezaji wa hakimiliki na Stichting BREIN (Rijgersberg, 2023; nu.nl / Tweakers, 2024; RTL Nieuws, 2024; Tweakers, 2024; GoingDutch.ai, 2024). Kwa lugha zenye rasilimali nyingi, matukio kama haya yanasumbua lakini yanaweza kupona. Kwa lugha za Afrika, kupoteza korasi moja kunaweza kumaanisha kupoteza chanzo pekee kinachoweza kutumika kwa lugha hiyo. Common Corpus (Langlais et al., 2025), korasi ya takriban tokeni trilioni mbili iliyoratibiwa kwa ajili ya leseni huria, inaonyesha msingi: katika ukaguzi wetu wa jedwali lake la mafunzo, lugha 15 asilia za Kusini mwa Jangwa la Sahara zinachangia takriban safu 91 kwa pamoja, ikilinganishwa na 18,485 kwa Kiingereza (Sehemu ya 5.1).

Hatari ni kubwa zaidi kwa lugha za Afrika zenye rasilimali chache kuliko katika mazingira mengine mengi ya NLP, kwa sababu zinazojumuika: chanzo kinapopotea, kunaweza kusiwe na mbadala unaotumika; uwekezaji wa ufafanuzi unapotea bure; mgongano mmoja wa leseni unaweza kuondoa sehemu kubwa ya data inayopatikana; na vyanzo vyenye matatizo vinaweza kuenea kupitia matoleo ya vigezo vya lugha nyingi.

Mchango wa makala hii uko katika utumizi badala ya mfumo. Mantiki ya upatanifu wa leseni na uelezaji wa haki unaosomeka na mashine vimekuwa ni nyenzo za kawaida katika jumuiya za maktaba na programu huria tangu miaka ya mapema ya 2000; uasilishaji wao mdogo katika utendaji wa NLP wa Kiafrika ni pengo mahususi kwa taaluma hii, na kuweka kumbukumbu ya pengo hili ni mchango wa kiempirika wa makala hii. Pia tunatoa hoja ya kimaadili: matumizi halali ya data ni msingi wa kimaadili, si suala tofauti na maadili ya utafiti wa NLP. Korasi inayokiuka leseni ya chanzo chake si tu hatari ya kisheria bali pia ni kushindwa kimaadili kuelekea jumuiya ambazo lugha yake inasimba. Kwa jumuiya za lugha za Kiafrika zenye uwezo mdogo wa kitaasisi wa kurekebisha, kushindwa kama hivyo kunaweza kuzidisha kutokuwa na usawa wa nguvu uliopo. Tunapendekeza kuwa taarifa za asili ya data ziwe mazoea sanifu katika taarifa za maadili ya NLP, kama vile taarifa za idhini ya Bodi ya Uchunguzi wa Taasisi (IRB) katika utafiti wa washiriki wa binadamu.

Lugha tatu zinaunda msingi wa tafiti hizi za kifani. Kituba (ktu/mkw), lugha ya mawasiliano ya kusini mwa Kongo-Brazzaville, ina wazungumzaji milioni 5–8 lakini haipo katika FLORES-200. Zarma (dje), inayozungumzwa na watu milioni 5 nchini Niger, ina rasilimali za MT na NER lakini haina uwakilishi katika vigezo vikuu vya tathmini; OCHA inaiorodhesha kama lugha ya kipaumbele ya mawasiliano. Moore (mos), ikiwa na uwepo katika FLORES-200 na vikundi vya utafiti vinavyofanya kazi nchini Burkina Faso, inatumika kama kikomo cha juu kwa lugha yenye rasilimali chache iliyosomwa kiasi.

## 2. Kazi Zinazohusiana

Metadata ya haki inayosomeka na mashine na ushirikiano wa leseni. Changamoto za upatanifu wa leseni na uelezaji wa haki unaosomeka na mashine zilitangulia ushiriki wa NLP na data huria kwa miongo miwili. Kutopatana kwa leseni za Programu huria, kutokuwa na uwezo wa kuchanganya msimbo chini ya Leseni ya Umma ya Jumla ya GNU (GPL) na leseni nyingine za copyleft, kulitambuliwa kama tatizo la uhandisi na kisheria kufikia mwishoni mwa miaka ya 1990. Ilisababisha majibu ya kivitendo kama vile kiwango cha kitambulisho cha SPDX (Software Package Data Exchange) na mchakato wa uidhinishaji wa leseni wa Open Source Initiative (OSI) (Rosen, 2004; Linux Foundation, 2010). Lugha ya Haki za Kidijitali Huria (ODRL), kiwango cha W3C kilichochapishwa kwa mara ya kwanza mwaka 2001, kilipendekeza ontolojia rasmi ya kueleza ruhusa, makatazo, na wajibu juu ya maudhui ya kidijitali katika umbo linaloweza kutekelezwa na mashine (Iannella na Villata, 2012). Creative Commons ilizungumzia hali ya kuweza kusoma kwa kutumia mashine moja kwa moja. Lugha ya Kueleza Haki ya CC (ccREL, 2008) inapachika metadata ya leseni kwa kutumia RDFa, ikiwezesha zana za kiotomatiki kuchanganua leseni ya ukurasa wa wavuti bila tafsiri ya binadamu (Abelson na wenzake, 2008). Jumuiya za maktaba na sayansi ya habari zilijihusisha na masuala haya mapema. Walijadili taarifa za haki zinazoweza kutekelezwa na mashine na ushirikiano wa hazina za kidijitali katika kipindi hicho hicho (Coyle, 2004). Vyombo hivi vimekuwepo kwa zaidi ya miaka ishirini. Matumizi yao machache katika korasi za NLP za Kiafrika kwa hiyo hayatokani na upya. Zana na dhana hizo zimeimarika. Pengo hilo ni mahususi kwa taaluma, na kulirekodi ni mchango mkuu wa makala haya.

Usomi wa kisheria kuhusu utoaji leseni huria. Utoaji leseni wa Creative Commons umevutia uhakiki endelevu wa kitaaluma. Katz (2006) anabainisha matatizo mawili ya kimuundo: kuenea kwa vibadala kunaleta mkanganyiko kwa watumiaji, na masharti ya ShareAlike yanaleta vikwazo vya uoanifu vinavyozuia usambazaji halali wa kazi zitokanazo. Boyle (2003) anatoa mfumo wa kinadharia, akisema kuwa utoaji leseni wenye vikwazo vya haki miliki (IP) unajumuisha harakati ya pili ya ufungaji.

Chanzo cha data na ukaguzi wa leseni katika NLP. Gebru et al. (2021) na Bender na Friedman (2018) wanapendekeza viwango vya nyaraka zilizopangwa kwa seti za data na korasi za NLP. Wote wawili wanasema kuwa chanzo na utoaji leseni vinapaswa kuchukuliwa kama metadata ya daraja la kwanza. Dodge et al. (2021) hutumia mbinu hii kwa korasi kubwa za maandishi ya wavuti, kutambua maandishi yaliyotengenezwa na mashine na uchafuzi wa vigezo ambao nyaraka zingeweza kufichua. Kreutzer et al. (2022) hukagua korasi 205 maalum kwa lugha katika seti tano za data za utambazaji wa wavuti zenye lugha nyingi na kugundua kuwa angalau 15 hazina maandishi yanayoweza kutumika, huku nyingi zikitumia misimbo ya lugha isiyo wazi.

Changamoto za korasi zilizochimbwa mtandaoni kwa ajili ya mafunzo ya awali ya modeli kubwa za lugha (LLMs) zimechambuliwa na Perełkiewicz na Poświata (2024).

Kazi ya awali iliyo karibu zaidi na makala hii ni Mpango wa Uthibitishaji wa Chanzo cha Data (Longpre et al., 2023, 2024). Hukagua seti za data za maandishi 1,800+ zinazotumiwa kwa LLMs, ikiripoti viwango vya kuachwa kwa leseni juu ya 70% na viwango vya makosa juu ya 50%. Mpango huu unafanya kazi katika kiwango cha data ya mafunzo ya LLM za matumizi ya jumla na haulengi lugha za Afrika, kuunda matriki ya upatanifu wa leseni, wala kuchambua hali za kushindwa zilizorekodiwa hapa. Mahari na Longpre (2024) hupanua mkondo huu wa kazi hadi uchambuzi wa kisheria, wakibishana kuwa nyaraka za uthibitishaji wa chanzo huathiri madai ya matumizi halali kwa data ya uboreshaji.

Uchambuzi wa kisheria wa data ya mafunzo ya AI. Henderson et al. (2023) inachanganua vipengele vinne vya matumizi ya haki chini ya sheria ya hakimiliki ya Marekani kama inavyotumika kwa mafunzo ya modeli msingi, ikihitimisha kuwa matumizi ya haki yanawezekana lakini hayajahakikishwa. Lee et al. (2023) inaorodhesha maswali ya hakimiliki katika mnyororo mzima wa ugavi wa akili unde zalishi. Jernite et al. (2022) inapendekeza mfumo wa usimamizi wa data wenye washikadau wengi unaoshughulikia utoaji leseni katika kila hatua ya mzunguko wa maisha wa data. Hakuna kati ya kazi hizi inayotumia mfumo huu kwa lugha za Afrika zenye rasilimali chache.

Utoaji leseni wa data za NLP za Afrika. Nekoto et al. (2020) ni makala ya msingi ya Masakhane na mojawapo ya kazi za kwanza za NLP ya Kiafrika kushughulikia waziwazi umiliki wa data na usimamizi wa leseni. Iliileta suala la leseni ya JW300 kwenye ufahamu wa jamii na kuchochea ukaguzi wa kisheria wa CIPIT uliofuata (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). Adelani et al. (2021, 2022) wanaandika maamuzi ya utoaji leseni kwa matoleo ya MasakhaNER. Okerie na Marivate (2024) wanachunguza jumuiya ya NLP ya Kiafrika kuhusu vizuizi vya hakimiliki, wakigundua kuwa uondoaji wa JW300 ulisababisha usumbufu wa mkondo wa chini kwa miradi isiyo na vyanzo mbadala. Omino (2025) anapendekeza Nwulite Obodo Open Data License (NOODL), leseni ya jumuiya yenye viwango iliyoundwa kwa ajili ya seti za data za lugha za Kiafrika.

Tiedemann (2020) anaonyesha thamani ya Tatoeba kwa uwekaji viwango vya tafsiri ya mashine (MT) yenye rasilimali chache. Hapa, tunazingatia kikundi kidogo cha lugha za Kiafrika na vikwazo vya leseni vinavyosimamia ni vyanzo vipi vinaweza kuunganishwa kisheria. Matrix ya upatanifu katika Sehemu ya 4 ni matokeo ya kiutendaji ya uchambuzi huu.

## 3. Taksonomia ya Leseni

Ninafafanua viwango sita vya leseni kwa korasi za maandishi za NLP ya Kiafrika, vikiwa vimepangwa kutoka kwa vikwazo vichache hadi vingi zaidi. Kwa wasomaji wasio wataalamu: NC (Isiyo ya Kibiashara) inamaanisha kuwa rasilimali haiwezi kutumiwa kwa madhumuni ya kuzalisha mapato kama inavyofafanuliwa na leseni. Kinachojumuisha matumizi ya kibiashara kinategemea muktadha na ni nyeti kwa mamlaka, lakini kuchapisha seti ya data iliyo na maelezo kupitia huduma ya kulipia au API ya kibiashara ni kesi iliyo wazi. ND (NoDerivs) inamaanisha kuwa leseni inakataza kushiriki matoleo yaliyorekebishwa, kubadilishwa, kugawanywa kwa tokeni, au yaliyotokana kwa njia nyingine. Matumizi ya kibinafsi bado yanaweza kuruhusiwa chini ya sheria inayotumika (k.m. matumizi ya haki au vighairi vya uchimbaji wa maandishi na data (TDM)), lakini seti za data zilizo na maelezo zinazotokana na vyanzo vya ND haziwezi kusambazwa kisheria chini ya masharti ya leseni.

p03-01.png

Jedwali la 1: Taksonomia ya viwango vya leseni. T4a na T4b zimetenganishwa kwa sababu vikwazo vyao hufanya kazi kwa njia tofauti na haviendani kwa pande zote na T3.

Tofauti kuu ya kivitendo ni kati ya T3 (share-alike inaenea lakini matoleo yanayotokana yanaruhusiwa) na T4b (matoleo yanayotokana hayaruhusiwi). Wataalamu wengi wa vitendo huchanganya haya, wakichukulia vyanzo vyote visivyo vya T2 kama vinavyohitaji tu leseni ya matokeo yenye vikwazo zaidi. Hii si sahihi: chanzo cha T4b hakiwezi kujumuishwa katika seti yoyote ya data ya maelezo iliyochapishwa, bila kujali leseni ya matokeo iliyochaguliwa.

Haki za hifadhidata na korasi zilizochimbwa kutoka mtandaoni. Taksonomia ya viwango inanasa upatanifu wa leseni ya hakimiliki, lakini si haki za hifadhidata. Katika mamlaka za Umoja wa Ulaya, mikusanyo ya korasi inaweza pia kulindwa na haki za hifadhidata za sui generis, bila kutegemea hakimiliki katika maandishi ya msingi. Leseni kama vile Open Database License (ODbL) hudhibiti uchimbaji na utumiaji tena wa hifadhidata kwa ujumla, lakini si lazima ziondoe utata wa haki katika maudhui ya msingi (Open Data Commons, 2007). Tofauti hii ni muhimu hasa kwa korasi zilizochimbwa kwenye wavuti, ambapo leseni ya seti ya data inaweza kutumika kwa mkusanyo huku maandishi ya msingi yakibaki na hakimiliki. Kwa seti za data za ufafanuzi, ambazo husambaza tena maandishi, hii inaleta safu ya ziada ya hatari ya kisheria isiyonaswa na uainishaji wa viwango.

## 4. Matriksi ya Ufanano wa Leseni

Jedwali la 2 linaonyesha leseni halali ya matokeo wakati vyanzo viwili vya korasi vinaunganishwa. "×" inaashiria mchanganyiko usiopatana, ambapo hakuna leseni moja inayokidhi mahitaji ya vyanzo vyote viwili.

p03-02.png

Jedwali la 2: Matriki ya upatanifu wa leseni. Kila seli inaonyesha leseni inayohitajika ya matokeo wakati wa kuchanganya chanzo-safu na chanzo-safuwima katika seti ya data iliyochapishwa. × = mchanganyiko usiopatana; hakuna leseni halali ya matokeo iliyopo. T1+ = leseni yoyote inayopatana inakubalika. T4b na T5 hazipatani na viwango vingine vyote.

Dokezo kuhusu ubora wa asili usiotegemea kiwango cha leseni. Matriki ya upatanifu inanasa mahitaji ya leseni ya matokeo, si uaminifu wa mchakato wa ukusanyaji. Seti mbili za data zinaweza kubeba leseni sawa huku zikiwa na asili tofauti sana. ParaCrawl (Bañón et al., 2020) ni korasi sambamba ya kiwango cha wavuti iliyofadhiliwa kwa pamoja na EU Connecting Europe Facility, na Chuo Kikuu cha Edinburgh kama taasisi inayoongoza, na hubeba CC0. ParaCrawl inasema waziwazi kwamba haimiliki maandishi ya msingi; CC0 inatumika kwa ufungashaji na haki za hifadhidata pekee. Muktadha wake wa kitaasisi unatoa kiwango cha uwajibikaji ambacho uvunaji usio rasmi wa wavuti hautoi. JW300 pia iliwasilishwa kama ufikiaji wazi lakini ilijengwa kwa kukiuka Masharti ya Huduma ya jukwaa. Kiwango cha leseni pekee hakitofautishi kesi hizi; asili ya data lazima itathminiwe kando. Kwa hiyo, matriki inashughulikia upatanifu, si asili ya data; zote mbili lazima zitathminiwe kivitendo.

## 4.1. Leseni ya Seti ya Data dhidi ya Haki za Usambazaji Upya

Korasi kadhaa zinazotumika sana zimechimbwa kutoka wavuti, ikimaanisha leseni ya seti ya data inaakisi haki za ufungashaji au haki za hifadhidata badala ya haki za maandishi ya msingi (Perełkiewicz na Poświata, 2024). CCMatrix (Schwenk et al., 2021) imechimbwa kutoka nakala za wakati fulani za Common Crawl na haitaji leseni ya maandishi kwenye OPUS wala katika makala yake. NLLB mined bitext (NLLB Team et al., 2022) hutumia faili za Common Crawl Web Extracted Text (WET) kama chanzo kikuu; leseni ya ODC-BY kwenye NLLB bitext inasimamia haki za hifadhidata, si maandishi ya msingi. WURA (Oladipo et al., 2023) imejengwa kwa kukagua mC4 (yenyewe imetokana na Common Crawl) na utambazaji wa ziada uliolengwa. Kwa korasi hizi, leseni ya kiwango cha seti ya data haitoi ruhusa kwa maandishi ya msingi kusambazwa tena au kubadilisha leseni.

Tofauti ya kisa cha matumizi ni muhimu kivitendo. Mafunzo ya modeli kwa maandishi yanayotokana na mC4 yanaweza kutetewa chini ya matumizi halali au vighairi vya TDM vya EU, kutegemea mamlaka. Kuchapisha seti ya data iliyofafanuliwa inayotokana na maandishi yale yale kunajumuisha usambazaji upya wa maudhui yenye hakimiliki. Lebo ya kifungashio ya Apache 2.0 au CC ya seti ya data haibadilishi hili; inahusu mkusanyiko, si maandishi ya msingi. Tofauti hii haijakamatwa na matriki ya upatanifu. Kwa matokeo ya msingi ya jumuiya ya NLP ya Afrika, seti za data za ufafanuzi zilizochapishwa, hatari ya usambazaji upya kwa hiyo inahusu vyanzo vinavyotokana na mC4 bila kujali leseni yao iliyotajwa. Vyanzo vilivyoidhinishwa kisheria (UDHR, TICO-19, FLEURS, SMOL, rekodi za awali za usemi) huepuka hatari hii. Wataalamu wanaotumia WURA au Leipzig kama mbegu za ufafanuzi kwa seti za data zilizochapishwa za utambuzi wa huluki zenye majina (NER) au aina za maneno (POS) wanasambaza upya maandishi ya wavuti yenye hakimiliki bila ruhusa ya wazi kutoka kwa wenye haki za awali.

Kiashiria kimoja cha ubora wa asili ni muktadha wa kitaasisi. Miradi yenye uungaji mkono unaotambulika wa kitaasisi, wachunguzi waliotajwa, na ufichuzi wa maadili wa umma huelekea kutoa uwajibikaji zaidi kuliko upakiaji usiojulikana. Hii ni ishara ya hatari ndogo, si dhamana. Uhusiano wa kitaasisi hauchukui nafasi ya uthibitishaji wa mbinu halisi ya ukusanyaji.

ParaCrawl (Bañón et al., 2020) inaonyesha pande zote mbili za tofauti hii. Ni mradi unaofadhiliwa na EU wenye viongozi wa kitaaluma wanaotambulika kwa majina na mbinu za kukusanya data zilizorekodiwa, lakini bado umechimbwa kutoka wavuti. Maandishi ya msingi yanatoka kwenye tovuti katika mamlaka nyingi, na lebo ya CC0 inatumika kwa seti ya data kama ilivyotolewa badala ya kumaanisha haki juu ya maandishi binafsi. Muktadha wa kitaasisi kwa hiyo unapunguza kutokuwa na uhakika lakini hauondoi maswali ya msingi ya haki. Kwa lugha za Afrika, matoleo ya bonasi ya ParaCrawl yanajumuisha Kiingereza–Kiswahili (jozi za sentensi 132,517, CC0) na Kiingereza–Kisomali (jozi za sentensi 14,879, CC0).

Matokeo matatu kutoka kwa matriki hii ni muhimu kivitendo kwa NLP ya Afrika:

(1) T3 × T4a = haviendani. Wikipedia (CC-BY-SA, T3) na korasi ya 27Group Feriji Zarma (CC-BY-NC, T4a) haziwezi kuunganishwa katika seti moja ya data iliyochapishwa chini ya leseni halali. Mtaalamu anayefafanua sentensi za Wikipedia pamoja na sentensi za Feriji na kuchapisha matokeo atakabiliwa na mahitaji ya leseni yasiyopatana. Sharti la Wikipedia la ShareAlike linamaanisha matokeo ya CC-BY-SA, huku kizuizi cha Feriji cha kutotumia kibiashara kikihitaji CC-BY-NC. Hakuna leseni moja inayotosheleza zote mbili.

(2) T4b × chochote = imezuiwa. Korasi yoyote iliyo na kifungu cha ND, ikijumuisha Tanzil, korasi inayotumika sana ya tafsiri ya Quran (tanzil.net), haiwezi kutumiwa kuunda seti ya data ya ufafanuzi iliyochapishwa chini ya masharti ya leseni. Ufafanuzi huo unajumuisha kazi inayotokana. Hili si swali la leseni ya matokeo; kusambaza seti ya data ya ufafanuzi inayotokana na vyanzo hivyo hairuhusiwi chini ya leseni, bila kujali vighairi mahususi vya mamlaka ambavyo vinaweza kutumika kwa matumizi ya kibinafsi.

(3) T3 inaenea; T4a vivyo hivyo. Chanzo cha T2 kilichounganishwa na chanzo cha T3 hutoa matokeo ya T3. Chanzo cha T2 au T3 kikichanganywa na chanzo cha T4a hutoa matokeo ya T4a, kwani kizuizi cha matumizi yasiyo ya kibiashara hurithiwa. Wataalamu wanaotumia Wikipedia kama mbegu ya ufafanuzi lazima kwa hiyo watoe chini ya CC-BY-SA 4.0. MasakhaNER 2.0 (Adelani et al., 2022) hutumia maandishi ya Wikipedia katika mkondo wake wa ufafanuzi. Kadi ya seti ya data ya HuggingFace inaorodhesha CC BY-NC 4.0 kwa toleo la seti ya data, wakati utoaji leseni wa maandishi-chanzo ni tofautitofauti. Wataalamu wanapaswa kuhakiki toleo mahususi wanalotumia. Jambo kuu ni kwamba maamuzi ya leseni lazima yafanywe kabla ya ufafanuzi kuanza. Kuchagua CC-BY-SA kunaweza kuzuia matumizi fulani ya kibiashara.

## 5. Utafiti wa Korasi za NLP ya Kiafrika

Jedwali A1 linachunguza familia za korasi zinazotumika katika NLP ya Kiafrika pamoja na mgawo wao wa viwango (angalia Kiambatisho A). Nyota (*) inaashiria korasi zilizochimbwa kwenye wavuti ambapo leseni ya seti ya data inashughulikia haki za ufungashaji au hifadhidata badala ya maandishi yenyewe.

## 5.1. Common Corpus: Uwakilishi wa Lugha za Afrika

Tulitiririsha mgawanyo kamili wa mafunzo wa Common Corpus (Langlais et al., 2025) na kuchuja kwa uga wa lugha. Safu zote 91 za asili za Kusini mwa Jangwa la Sahara zina leseni za CC-BY-SA; uga za subset na url ni null kote. Maudhui ya maandishi yanabainisha chanzo kama Wikipedia 2023 kupitia alama za MediaWiki (k.m. {{infobox tanàna katika safu za Kimalagasi).

Safu 16 zilizo na lebo "Various open data" (Lingala 7, Kabyle 5, Wolof 3, Hausa 1) zinaonekana kuwa makosa ya utambuzi wa lugha kwenye nyaraka za kumbukumbu za Kifaransa; hakuna iliyo na maandishi yanayoweza kutumika ya lugha ya Kiafrika. Common Corpus kwa hiyo si chanzo huru cha lugha ya Kiafrika: kwa kiasi kikubwa inafungasha tena dampu zilezile za Wikipedia zilizokaguliwa katika Jedwali A1, ikiwa na metadata ya asili isiyo na maelezo ya kina. Watafiti hawapaswi kuhesabu zote mbili kama viingizo tofauti.

Uwiano huo ni takriban 200:1 (Kiingereza safu 18,485; lugha zote 15 asilia za Kusini mwa Jangwa la Sahara zikiwa pamoja, safu 91); Kiafrikana pekee, ikiwa na safu 11, inazidi jumla ya lugha asilia. Ukosefu huu wa uwiano pia unaakisi kitanzi cha maoni cha kimuundo. Majukwaa kama vile YouTube huzalisha nakala za ASR zenye leseni ya CC kwa lugha zilizo na modeli ya awali iliyopo tayari. Kiswahili kwa sasa ndiyo lugha pekee ya Kusini mwa Jangwa la Sahara yenye usaidizi wa ASR wa YouTube. Hukusanya maandishi zaidi ya CC kwa kila upakiaji, huku mchakato huo huo haufanyiki kwa Lingala, Kikongo, au Tshiluba. Kwa hiyo, wingi muhimu wa data ya usemi iliyolebelwa ni sharti la awali, sio tu lengo.

## 5.2. Kutumia Matriki ya Upatanifu kwa Lugha za Uchunguzi-kifani

Jedwali la 3 linaonyesha ni michanganyiko ipi ya vyanzo iliyo halali kisheria kwa lugha tatu za uchunguzi-kifani na leseni ya matokeo inayohitajika kwa kila mchanganyiko.

Kwa Moore, mazingira ya leseni ni safi kiasi. Vyanzo vikuu (MT560, FLORES-200, WURA, MooreFRCollections) vyote ni T2 au T3 na vinaoana. Tahadhari moja inatumika: seti ya data ya hisia za Moore yenye safu 125,695 (michsethowusu/mossi-sentiments-corpus) inapeana lebo kupitia tafsiri-nyuma ya Kiingereza kupitia DistilBERT. Katika fasihi ya ufafanuzi wa NLP, lebo za silver hutolewa kiotomatiki, huku lebo za gold zikifafanuliwa na binadamu katika lugha lengwa. Seti hii ya data haipaswi kutumiwa kama kiwango cha dhahabu cha ulinganishaji wa hisia bila uthibitishaji wa binadamu wa sampuli iliyotabakishwa.

p05-01.png

Jedwali la 3: Uchambuzi wa uoanifu kwa michanganyiko ya lugha za uchunguzi-kifani. Maingizo ya "Hapana" yanaonyesha michanganyiko isiyo halali kisheria chini ya masharti ya leseni.

Kwa Zarma, mchanganyiko wa Feriji (T4a) na korasi ya GEC yenye kelele ya 27Group (T3) hauoani. Korasi zote mbili zimechapishwa na kikundi kimoja cha utafiti. Mtaalamu ambaye alitumia zote mbili katika msururu mmoja wa ufafanuzi angekabiliwa na mahitaji ya leseni yasiyopatana na hangeweza kutoa seti ya data inayotokana chini ya leseni halali.

## 6. Njia Nne za Kushindwa

Kesi nne zilizo hapa chini hazikusudiwi kuwa sampuli nasibu ya mazoea duni. Zinawakilisha njia nne tofauti za kimuundo ambazo kufuata leseni kunaweza kushindwa katika NLP ya Kiafrika, kila moja ikiwa na sababu na athari tofauti. (a) Ukiukaji wa haki katika chanzo (JW300): korasi ilijengwa kwa kukiuka Masharti ya Huduma ya chanzo; hakuna chaguo la leseni la chini la mkondo linaloweza kurekebisha ukusanyaji uliopigwa marufuku. (b) Upotoshaji wa lebo (WAXAL): seti ya data ya mchanganyiko ilichapishwa na dai la leseni moja linalopingana na masharti ya kila mtoaji; wataalamu wanaotenda kwa nia njema kwa kuzingatia lebo iliyotajwa wanaweza kukiuka masharti hayo bila kujua. (c) Kizuizi kilichofichwa (Tanzil): kifungu cha NoDerivs kilikuwepo kwenye ukurasa wa leseni lakini hakikuwepo kwenye lebo ya CC inayoonekana kwa wakusanyaji; tafsiri ya kawaida inayotegemea viwango inashindwa wakati lebo haijakamilika. (d) Kushindwa kwa miundombinu (Korasi ya Redio ya Kongo): korasi ilikuwepo kama seti ya URL za jukwaa la mtu wa tatu; URL hizo zilipoacha kupatikana, rasilimali haikuweza kuthibitishwa tena. Njia hizi nne zinashiriki muundo mmoja: katika kila kisa, dhana ya kisheria isiyotamkwa wazi ilifanywa ambayo isingeokoka uchunguzi wa wazi.

## 6.1. Marufuku: JW300

JW300 (Agić na Vulić, 2019) ulikuwa korasi sambamba inayojumuisha lugha 300+, iliyojengwa kutoka tovuti ya Mashahidi wa Yehova jw.org. Ilitumika sana katika NLP ya Kiafrika kuanzia 2019 na kuendelea kutokana na ufunikaji wa lugha zenye maandishi sambamba kidogo au yasiyopo kabisa.

Suala la kisheria liko wazi. Masharti ya Huduma (ToS) ya jw.org yanakataza uchimbaji wa maandishi na data. Ukaguzi wa kisheria uliofanywa na CIPIT Nairobi ulithibitisha hili (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). OPUS iliondoa korasi hiyo kufuatia ombi rasmi la ruhusa la Masakhane, ambalo lilikataliwa (Walled Culture, 2020). Hii inalingana na Kiwango cha 5 katika taksonomia iliyo hapo juu: imepigwa marufuku bila kujali jinsi korasi ilivyopatikana.

Hatari kwa watendaji wa sasa ni isiyo ya moja kwa moja. LLM, upachikaji kati ya lugha, na mifumo ya vigezo iliyofunzwa kabla ya 2021 inaweza kujumuisha uwakilishi unaotokana na JW300. Seti za data zinazotokana na modeli kama hizo kwa hiyo zinaweza kubeba asili isiyo na uhakika. Makala za NLP za Kiafrika zinapaswa kujumuisha kauli wazi: "Seti hii ya data haijumuishi maandishi yaliyotokana na JW300 au kazi zitokanazo." Hii inafanana na taarifa za idhini ya maadili katika utafiti unaohusisha binadamu: tamko linaloweza kuzalishwa tena ambalo wakaguzi wanaweza kuthibitisha.

## 6.2. Uwasilishaji Potofu wa Leseni Mchanganyiko: WAXAL

WAXAL (Diack et al., 2026) ni seti ya data ya usemi ya 2026 inayofunika lugha za Afrika 19 kwa utambuzi wa kiotomatiki wa usemi (ASR) na 16 kwa usanisi wa usemi kutoka maandishi (TTS). Makala husika ya arXiv inadai kwamba mkusanyo huo unatolewa chini ya leseni moja ya CC-BY 4.0. Kadi ya seti ya data ya HuggingFace (Google, 2026) inapinga hili, ikiorodhesha leseni za kila mtoaji. Maelezo ya mchango wa kila mtoaji yanaweza kufuatiliwa kutoka kwenye majedwali ya ziada ya WAXAL:

CC-BY 4.0 (T2): Michango ya Chuo Kikuu cha Ghana pekee: Akan, Ewe, Dagbani, Dagaare, Ikposo (ASR); Fante, Twi (TTS).

CC-BY-SA 4.0 (T3): Michango mingine yote: Chuo Kikuu cha Makerere (Acholi, Luganda, Masaaba, Nyankole, Soga), Digital Umuganda (Fula, Lingala, Shona, Malagasy, Amharic, Oromo, Sidama, Tigrinya, Wolaytta), Media Trust (Fula, Igbo, Hausa, Yoruba, Nigerian Pidgin), Loud and Clear (Kikuyu, Luganda, Luo, Swahili), AIMS Senegal (Bambara, Pular, Wolof).

Kwa hivyo, seti ya data inachanganya michango chini ya leseni tofauti badala ya leseni moja sare.

Upotoshaji wa mchanganyiko huu unasababisha kushindwa halisi kisheria. Mtaalamu anayesoma muhtasari wa WAXAL arXiv, anapakua kikundi kidogo cha Lingala, anafafanua seti ya data ya NER kutoka kwenye nakala zake, na kuchapisha chini ya CC-BY 4.0 atakiuka sharti la kushiriki-sawa la CC-BY-SA 4.0 la mchango wa Digital Umuganda. Hili hutokea licha ya kutenda kwa nia njema kwenye leseni iliyotajwa. Lingala, Hausa, Igbo, Yoruba, na lugha zote zinazotoka Makerere katika WAXAL zinahitaji matokeo ya CC-BY-SA 4.0 kwa kazi yoyote inayotokana iliyochapishwa.

Asimetria muhimu ipo. Seti ya data ya pekee ya Digital Umuganda ya AfriVoice, inayoshughulikia rekodi zilezile za Lingala, imetolewa chini ya CC-BY 4.0. Data ileile ya usemi hubeba masharti tofauti kulingana na ufungashaji wa seti ya data unaotumiwa kuifikia. Wataalamu hawawezi kutatua hili bila ufuatiliaji wa asili kwa kila mtoaji ambao makala ya arXiv haiwezeshi.

Makala za seti ya data mchanganyifu zinapaswa kujumuisha jedwali la asili na leseni kwa kila lugha kama kifaa cha metadata kinachohitajika.

## 6.3. Kizuizi Kilichofichwa cha NoDerivs: Tanzil

Tanzil (tanzil.net) hutoa tafsiri za Quran katika takriban lugha 40, ikijumuisha lugha kadhaa za Afrika (Kihausa, Kiswahili, Kisomali, Kiamhari, Kiyoruba kwa sehemu). Leseni yake iliyotajwa ni CC-BY 3.0. Katika fasihi ya NLP, CC-BY kwa kawaida huchukuliwa kama Kiwango cha 2: ruhusa, kazi zitokanazo zinaruhusiwa, uhusishaji unahitajika.

Ukurasa wa leseni ya Tanzil unasema waziwazi: "Huruhusiwi kurekebisha maandishi haya kwa namna yoyote" (Mradi wa Tanzil, 2010). Hiki ni kizuizi cha NoDerivs (Kiwango cha 4b). Hakijafichuliwa katika lebo ya CC-BY. Mtaalamu anayetokenisha maandishi ya Tanzil, kuyalinganisha na lengo sambamba, na kuchapisha matokeo kama seti ya data ya mafunzo amekiuka kizuizi hiki. Marufuku ya kazi inayotokana hutumika bila kujali leseni ya matokeo iliyochaguliwa.

Kifungu cha ND kinaakisi hadhi ya kidini ya Quran katika Uislamu. Sera ya Tanzil inashikilia kwamba maandishi ya Quran hayawezi kubadilishwa, ili kuhifadhi uadilifu wa maandishi yanayochukuliwa kuwa matakatifu katika mila ya Kiislamu (Tanzil Project, 2010). Kizuizi hiki kwa hiyo si cha kubahatisha bali kinaakisi kikwazo cha kikanuni juu ya urekebishaji. Kwa sababu hiyo, hata mabadiliko ya kiufundi kama vile utokenishaji au upatanishaji yanaweza kuangukia chini ya marufuku ya kusambaza matoleo yaliyorekebishwa.

Seti ya data ya ufafanuzi inayotokana na maandishi ya Tanzil haiwezi kuchapishwa kisheria chini ya leseni yoyote huria. Kifungu cha NoDerivs kinakataza kazi inayotokana kabisa. Kwa kadiri ambavyo maandishi yanayotokana na Tanzil yamejumuishwa katika misururu ya uchakataji ya NLP ya Kiafrika kwa lugha zenye chanjo ya tafsiri ya Quran, misururu hiyo ya uchakataji inabeba hatari hii ya kisheria isiyofichuliwa.

Hakuna tafsiri ya kisasa ya Qur'ani katika lugha ya Kiafrika inayopatikana katika muundo unaosomeka na mashine ulio wazi kuwa wa kikoa cha umma au CC-BY (bila ND). Tafsiri za kitambo za Kiingereza za Sale (1734, Project Gutenberg #7440), Rodwell (1861, #3434), na Palmer (1880, Wikisource) ni za kikoa cha umma. Tafsiri hizi za Kiingereza za kikoa cha umma hazitoi maandishi ya lugha ya Kiafrika na hazina manufaa ya moja kwa moja kwa wataalamu wanaojenga rasilimali za NLP za lugha za Kiafrika.

## 6.4. Kushindwa kwa Udumu wa Data: Korasi ya Redio ya Kongo

CRC (Wheatley et al., 2020) kwa Lingala ilichapishwa ikiwa na madai ya mamia ya saa za sauti za utangazaji zilizopatikana kutoka YouTube. Ukaguzi uliofanywa Februari 2026 uligundua kuwa vitambulisho 402 kati ya 405 vya YouTube vilivyorejelewa katika CRC havipatikani tena, vikirudisha makosa ya 404 kutokana na kuondolewa kwa video au kufutwa kwa chaneli. Sehemu inayoweza kurudiwa ya korasi ni takriban masaa 14.4 ya usemi uliochochewa wa LRSC na matangazo ya Radio Okapi.

Hii si ukosoaji wa waandishi wa awali. Inaangazia kikwazo cha kimuundo: korasi zinazotegemea URL za majukwaa ya watu wa tatu mara nyingi si za kudumu. Korasi iliyochapishwa ambayo haiwezi kuzalishwa upya na mtafiti wa baadaye huenda isifanye kazi kama rasilimali thabiti ya kisayansi. CRC si kisa cha pekee. Common Voice inafuta rekodi za sauti wakati washiriki wanapoondoa idhini yao. Seti za data za HuggingFace mara kwa mara huondolewa na wamiliki wake. Vituo vya YouTube hufutwa kwa kawaida.

Korasi zinazosambazwa kupitia hazina zenye vitambulisho vya kudumu, kama vile Zenodo DOIs, OpenSLR stable IDs, au nambari za orodha ya LDC, zimeendelea kuweza kuzalishwa upya kwa muda. Tunapendekeza kwamba majukwaa ya uchapishaji ya NLP ya Kiafrika yakubali kiwango cha upatikanaji wa data kinachohitaji ama (a) amana ya kudumu inayoungwa mkono na DOI kwa rasilimali zote za korasi, au (b) taarifa ya wazi ya vipengele vipi vinategemea jukwaa na vinaweza kukosa kupatikana.

Suala linalohusiana ni ukosefu wa nyaraka za asili katika upakiaji wa jumuiya wa HuggingFace. Korasi kadhaa kubwa sambamba za lugha za Afrika hubeba lebo kama vile "MT560/OPUS-derived" bila URL za chanzo, nyaraka za mchakato wa tafsiri, au vigezo vya kichujio cha ubora. Kwa mfano: michsethowusu/english-luba-kasai_sentence-pairs_mt560 (safu 292,000, CC-BY 4.0), michsethowusu/english-congo-swahili_sentence-pairs_mt560 (safu 272,000, CC-BY 4.0), na michsethowusu/english-zarma_sentence-pairs_mt560 (safu 60,000, CC-BY 4.0) ziko katika kategoria hii. Seti hizi za data haziwezi kukaguliwa kwa asili ya leseni. Mtaalamu hawezi kuthibitisha kama vyanzo vya T5 vilijumuishwa katika mnyororo, hivyo kuwa na utata wa kisheria licha ya kubeba lebo za leseni zinazoruhusu.

Uendelevu wa data na uhuru wa kidijitali. Kushindwa kwa CRC si tatizo la kiufundi tu; pia kunazua maswali ya uhuru wa data. Mifumo inayohusishwa na upotevu wa data za NLP za Kiafrika, ikiwemo YouTube, HuggingFace, GitHub, na OPUS, inadumishwa na mashirika ya Marekani au Ulaya yenye uwajibikaji mdogo wa moja kwa moja kwa jamii za lugha za Kiafrika. Wakati korasi inakuwa haipatikani kwenye majukwaa haya, huenda hakuna taasisi yenye mamlaka au uwezo wa kuirejesha. Hii inapendekeza nafasi ya miundombinu ya kidijitali inayodhibitiwa na Waafrika kwa ajili ya data za lugha. Mipango kama vile SADILAR (Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali) na mfumo wa kitambulisho endelevu wa ISLRN inaelekeza kwenye mfano ambapo rasilimali za lugha za Kiafrika huwekwa katika kumbukumbu zinazosimamiwa kikanda zenye vitambulisho endelevu (Nekoto et al., 2020; Omino, 2025). Kesi ya CRC inaonyesha matokeo ya vitendo ya utegemezi huu: korasi iliyochapishwa inaweza kuwa rasilimali isiyo na uthibitisho.

## 7. Fursa za Uboreshaji Ndani ya Mazingira ya Leseni Huria

Uchambuzi uliotangulia unaweza kuonekana kuwa wa kukata tamaa. Vikwazo vya kisheria ni muhimu, korasi kadhaa zilizorekodiwa zina matatizo ya leseni, na maandishi halisi yenye leseni huria kwa lugha za Afrika zisizo na rasilimali za kutosha ni machache. Usomaji wenye tija zaidi ni kwamba kutambua kwa uwazi vikwazo hivi hufanya uboreshaji uweze kushughulikiwa.

Kunukuu usemi ambao haujanukuliwa. WAXAL inajumuisha sehemu za usemi ambazo nakala zake za maandishi hazijatolewa. Vikundi vidogo vya Chuo Kikuu cha Ghana (Akan, Ewe, Dagbani, Dagaare, Ikposo ASR; Fante, Twi TTS) vina leseni ya CC-BY 4.0. Kunakili rekodi hizi kwa kutumia wafafanuzi wa jamii na kuzitoa chini ya CC-BY 4.0 kutazalisha korasi mpya za maandishi zisizo na vikwazo vya kazi zitokanazo bila kuhitaji ukusanyaji wa data za ziada.

Ufafanuzi wa mbegu zilizopo za T2/T3. Kwa kila lugha ya uchunguzi-kifani, maandishi ya mbegu ya T2 yapo na yanaweza kufafanuliwa kwa NER, POS, au hisia. Uamuzi muhimu wa kisheria ni kama utajumuisha Wikipedia (T3, inayohitaji matokeo ya CC-BY-SA 4.0) au utazuia ufafanuzi kwa vyanzo vya T2 (vinavyoruhusu matokeo ya CC-BY 4.0). Uamuzi huu lazima ufanywe kabla ya ufafanuzi kuanza, kwani unaathiri utumiaji wa kibiashara wa hatua za baadaye. Tofauti zaidi inatumika kwa vyanzo vya T2 vilivyochimbwa kwenye wavuti kama vile WURA na Leipzig: leseni yao ya ufungashaji haitoi ruhusa ya kusambaza tena maandishi ya msingi. Kuchapisha seti ya data iliyofafanuliwa ambayo sentensi zake za mbegu zinatoka WURA kunajumuisha usambazaji tena wa maudhui yanayotokana na mC4. Vyanzo vya T2 vilivyoidhinishwa kisheria (FLEURS, SMOL, TICO-19) havina hatari hii na ni bora kutumika kama mbegu za ufafanuzi wakati ufunikaji unatosha.

Kwa Kituba, ingizo la mkw_community_2017 la Leipzig Corpora Collection (Goldhahn et al., 2012) (sentensi 143,476, CC-BY, T2) ni, kwa ufahamu wa mwandishi, mkusanyiko mkubwa zaidi wa maandishi ya Kituba unaopatikana na haujatumika katika kazi za NLP zilizochapishwa. Ikijumuishwa na jozi za SMOL gatitos__en_ktu (sentensi 863, CC-BY 4.0, T2), inatoa mbegu ya ufafanuzi wa NER yenye asili inayojulikana inayoruhusu matokeo ya CC-BY 4.0 bila uenezaji wa kushiriki sawa.

Kwa Kizarma, korasi sambamba ya MT560 (sentensi 60,515, CC-BY 4.0, T2) hutoa mbegu ya ufafanuzi inayofaa kwa matokeo ya CC-BY 4.0. Korasi ya GEC yenye kelele ya 27Group (sentensi 508,869, T3) pia inapatikana lakini inahitaji matokeo ya CC-BY-SA 4.0 na haioani na Feriji (T4a).

Rasilimali sambamba na za daraja. Kwa jozi za Kiafrika kwa Kiafrika bila lugha ya kati (pivot), UDHR (T1, miliki ya umma) hutoa vifungu vilevile 30 katika matoleo ya lugha 570+ katika umbo la upangaji wa sentensi kwenye OPUS. Matoleo yoyote mawili yanaweza kuoanishwa moja kwa moja bila mpatanishi wa Kiingereza au Kifaransa. NTREX-128 (Federmann et al., 2022) hutoa sentensi 1,997 za habari zilizotafsiriwa kitaalamu katika lugha za Afrika 24 chini ya CC-BY-SA 4.0; chanzo cha pamoja huwezesha uoanishaji wa moja kwa moja wa lugha zozote mbili. Kwa lugha zilizo nje ya rasilimali hizi, ujenzi wa daraja kupitia FLORES-200 (T3, CC-BY-SA) au TICO-19 (T1, CC0) unawezekana pale ambapo lugha zote mbili zina sehemu zilizopangiliwa kwa egemeo lilelile. Kiingereza, Kifaransa, Kiarabu, na Kireno hufunika vikundi vikuu vya egemeo vya kikanda. Global Voices (OPUS, CC-BY 3.0) hutoa tafsiri za kibinadamu za Kiswahili (≈20K jozi) na Kiamhari (≈1K). Hakuna moja ya rasilimali hizi inayobadilisha korasi kubwa za mafunzo, lakini zote ni safi kisheria na zinapatikana sasa.

Ugunduzi wa kgwiki. Matokeo yenye athari za moja kwa moja za uboreshaji ni kwamba Wikipedia ya Kikongo (kgwiki), iliyowekwa lebo na kuorodheshwa kama Kikongo, imeandikwa kwa Kituba/Munukutuba. Hili linaungwa mkono na ukaguzi wa maudhui ya makala na kadi ya seti ya data ya Svngoku, ambayo inawaalika wazungumzaji wa Munukutuba, Kituba, na Kikongo ya Leta kuchangia. Kwa sababu hiyo, makala 1,200+ za maandishi ya Kituba yanayoweza kutumika (CC-BY-SA 4.0, T3) huenda yamepuuzwa na wataalamu wanaotafuta kwa kutumia misimbo ya kawaida ya ISO (ktu, mkw). Uwekaji lebo usio sahihi sawa unaonekana katika ingizo la kon_Latn la FLORES-200. Watafiti wanaojenga mifumo ya NLP ya Kikongo huenda kwa hiyo wamefunza kwa data ya Kituba, huku watafiti wanaojenga mifumo ya Kituba huenda wakakosa rasilimali hii. Kutatua mkanganyiko huu wa misimbo ya ISO, unaohusisha angalau misimbo mitano (kon/kg, ktu, mkw, kwy), ni sharti la awali la uboreshaji wa kimfumo.

## Kuelekea miundombinu ya data inayodhibitiwa na Waafrika.

Fursa za uboreshaji zilizotambuliwa hapo juu zinategemea rasilimali zilizopo zenye leseni huria. Hazishughulikii suala la kimuundo kwamba data ya lugha za Kiafrika inapangishwa, kupewa leseni, na kudhibitiwa kwa wingi na taasisi zisizo za Kiafrika. Njia ya nyongeza ni ufikiaji wa vikwazo: wamiliki wa korasi huweka rasilimali chini ya masharti ya kawaida ya leseni ya CC lakini hudhibiti nani anaweza kuzifikia.

Mfano huu tayari unatumika kwa kiwango kikubwa na seti za data zenye vikwazo za HuggingFace na PhysioNet. Thamani yake kwa jamii za lugha za Kiafrika ni ya pande mbili. Kwanza, uwazi wa kisheria unadumishwa bila kuanzisha nyaraka mpya za leseni, kwani masharti ya kawaida ya CC yanaendelea kutawala matumizi ya data. Pili, maombi ya ufikiaji huunda mawasiliano kati ya mtafiti na mtafiti: wenye korasi wanaweza kuona ni nani anayetumia data zao na kwa madhumuni gani, jambo linalosaidia uratibu wa jamii.

Africa Arxiv (africarxiv.org) inaonyesha kwamba miundombinu ya kitaaluma inayodhibitiwa na Waafrika inaweza kudumishwa na jamii bila uungaji mkono mkubwa wa kitaasisi. Amana zilizowekewa vikwazo za Zenodo zenye vitambulisho vya ISLRN zinaweza kutoa utekelezaji wa kivitendo, zikichanganya utambulisho wa kudumu na ufikiaji unaodhibitiwa. Changamoto iliyobaki ni utawala na ufadhili endelevu, ambao ni wa kishirika badala ya kiufundi.

Orodha hakiki katika Sehemu ya 7 na mfano huu wa miundombinu hufanya kazi katika viwango tofauti. Orodha hakiki inashughulikia kile ambacho watafiti binafsi wanaweza kufanya kwa rasilimali zilizopo. Mfano wa ufikiaji wenye vikwazo unashughulikia kile ambacho jamii inaweza kuhitaji kujenga ili kuepuka hasara za baadaye kama vile kesi za CRC na JW300.

## 8. Orodha Hakiki ya Uangalifu wa Kisheria

Utaratibu wa kina wa uangalifu wa kisheria. Utaratibu ufuatao wa hatua tano unatoa mtiririko mdogo wa kazi kwa ajili ya ujenzi wa seti ya data unaozingatia leseni.

Step 1: Inventory sources. Consult Wikipedia, Leipzig, UDHR, Tatoeba, FLORES-200, FLEURS, WAXAL, WURA, TICO-19, Common Voice, and OPUS. Avoid: CCMatrix (no license), TED2020 (T4b), JW300 (T5), and Tanzil (T4b).

Hatua ya 2: Weka viwango. Tumia Jedwali la 1. Thibitisha leseni dhidi ya vyanzo asili: Tanzil ni T4b licha ya lebo yake ya CC-BY; vikundi vidogo vya WAXAL ni T3 licha ya dai la CC-BY 4.0. Tofautisha mafunzo ya modeli (vighairi vya TDM) na usambazaji upya wa seti ya data (hatari kubwa zaidi).

Hatua ya 3: Tekeleza upatanifu. Tumia Jedwali la 2. Tatua × kwa: (a) kuacha chanzo kimoja; (b) kutumia leseni yenye vikwazo zaidi; au (c) kuomba kuachiliwa kwa sharti. Kuacha ShareAlike kunapendelea matumizi ya kibiashara; kuacha Non-Commercial kunalinda haki za jamii.

Hatua ya 4: Thibitisha na Hifadhi kwenye Kumbukumbu. Rejelea kwa mtambuka misimbo ya ISO (k.m. kgwiki ni Kituba, si Kongo). Rekodi matoleo ya leseni na misimbo ya uthibitishaji (checksums). Weka picha za hali ya sasa katika kumbukumbu za kudumu (Zenodo/SADILAR) na jumuisha tamko la asili ya data katika taarifa ya maadili ya makala.

## 9. Mjadala

Hakuna kati ya makosa yaliyoandikwa hapa yaliyokuwa ya makusudi; kila moja linaonyesha dhana ya kisheria ambayo mazoezi ya NLP hayajafanya wazi mara kwa mara. Jedwali la upatanifu (Jedwali la 2) halihitaji utaalamu wa kisheria: ni jedwali la kuangalia. Ugawaji wa viwango unahitaji ukaguzi wa asili wa mara moja. Orodha ya ukaguzi inahitaji nidhamu.

ShareAlike kama ulinzi. Mahitaji ya CC-BY-SA ya Wikipedia mara nyingi yanaelezwa kama kizuizi: shiriki-vivyohivyo hueneza na kupunguza matumizi ya kibiashara. Mtazamo huu unastahili kuchunguzwa. ShareAlike inazuia mhusika mwenye rasilimali za kutosha kuchukua data ya jamii, kuongeza thamani ya umiliki, na kufunga kazi tegemezi. Kwa jamii za Kiafrika zinazozalisha rasilimali kwa lugha zenye motisha ndogo ya kibiashara, SA inaweza kuwa chaguo sahihi kwa sababu hasa inazuia hali hiyo. CC-BY huongeza uasilishaji wa mfumo-ikolojia, wakati CC-BY-SA inalinda rasilimali dhidi ya uzungaji. Wote wawili ni malengo halali. Orodha hakiki katika Sehemu ya 6 inatoa msamiati kwa uamuzi huu wa kimakusudi.

Omino (2025) anapanua mantiki hii. NOODL ni chombo kilichoundwa na jamii chenye vikwazo kwa jamii za data za Kusini mwa Dunia, kikionyesha utambuzi kwamba leseni za kawaida za CC huenda zisishughulikie uhuru wa jamii. Kama pendekezo la 2025, inabaki kuwa mwelekeo badala ya chombo kilichojaribiwa.

Maadili ya Matumizi Halali Jumuiya ya NLP imeanzisha taarifa za maadili kwa ajili ya washiriki wa kibinadamu na ridhaa, lakini bado si kwa ajili ya asili ya data. Kwa lugha za Afrika zenye rasilimali chache, ambapo upotevu wa korasi moja hauwezi kurejeshwa, uwekaji nyaraka ni hitaji la kimaadili. Korasi inayokiuka leseni ya chanzo chake ni hatari ya kisheria na pia kushindwa kimaadili kuelekea jamii inazozisimba, ikizidisha kutokuwa na usawa wa nguvu uliopo.

Tunapendekeza tangazo sanifu la asili ya data katika taarifa za maadili, linalofanana na idhini ya IRB:

Vyanzo vyote vya korasi vilikaguliwa kwa asili yake. Hakuna vyanzo vinavyokiuka ToS au vilivyopigwa marufuku vilivyojumuishwa. Ugawaji wa viwango umeandikwa katika nyenzo za ziada.

Hili linahitaji ukaguzi wa asili wa mara moja tu kwa kila chanzo. Mapitio ya rika yanaweza kusaidia kuanzisha hili kama kawaida ya kijamii.

Haki za Hifadhidata. Sehemu moja ambayo makala haya hayatatui ni haki ya hifadhidata ya sui generis katika mamlaka za EU. Mmiliki wa korasi anaweza kushikilia haki juu ya mkusanyiko bila kujali hakimiliki katika maandishi yake. Leseni ya Hifadhidata Huria (ODbL) inashughulikia haki hii kwa uwazi; leseni za kawaida za CC hazifanyi hivyo (Open Data Commons, 2007). Kama mkusanyiko wa maandishi unajumuisha "hifadhidata" chini ya mfumo huu bado ni swali la kisheria lisilo na jibu lenye matokeo kwa wale wanaosambaza tena mkusanyiko uliokusanywa na taasisi za Ulaya. Kipengele hiki ambacho hakijachunguzwa kwa kina kinastahili uangalizi zaidi.

## 10. Hitimisho

Tafiti nne za kifani zinaonyesha muundo wa kawaida: dhana za kisheria zisizo wazi ambazo hazingeweza kustahimili uchunguzi. JW300 ilitumika kwa sababu ilionekana wazi; Tanzil kwa sababu lebo yake ilionyesha CC-BY; WAXAL kwa sababu masharti ya kila mtoa huduma hayakufuatiliwa; na CRC kwa sababu udumu wa URL haukuthibitishwa. Zote zilikuwa zinaweza kuepukwa.

Matokeo madhubuti yanajumuisha: kutopatana kwa Feriji (T4a) na GEC (T3) ndani ya seti moja ya data; ugunduzi wa ingizo la Leipzig mkw kama korasi kubwa zaidi ya wazi ya Kituba; na uwekaji lebo usio sahihi wa maandishi ya Kituba katika Wikipedia ya Kongo (kgwiki) na FLORES-200. Uwekaji kumbukumbu wa data na uhifadhi wa kudumu unapaswa kuwa mazoea ya kawaida ya uchapishaji kwa kazi za NLP za Kiafrika.

## 11. Ramani ya LRE

Makala hii haianzishi rasilimali mpya za lugha; inakagua asili ya leseni za zile zilizopo. Hakuna maingizo mapya ya Ramani ya LRE yanayoundwa. Rasilimali zote zilizotajwa hapa ni rasilimali zilizopo zilizoorodheshwa; vitambulisho vyake (ISLRN, vitambulisho vya seti ya data vya HuggingFace, vitambulisho vya korasi ya OPUS, au hazina za GitHub) vinarejelewa katika bibliografia. URL ya Ramani ya LRE ni http://lremap.elra.info.

## 12. Masuala ya Kimaadili

Makala hii inakagua chanzo cha leseni ya rasilimali zilizopo; hakuna seti mpya za data, modeli, au data binafsi zilizokusanywa. Uchambuzi unategemea ripoti zilizochapishwa, maandishi ya ukurasa wa leseni, na kadi za seti ya data zilizopatikana Januari–Februari 2026. Hakuna korasi yoyote iliyotambuliwa kuwa na matatizo ya kisheria (JW300, Tanzil, TED2020) iliyotumiwa kuzalisha matokeo yoyote. Leseni zinaweza kubadilika baada ya tarehe ya kupatikana; wataalamu wanapaswa kuzithibitisha kwa kujitegemea. Hati hii haitoi ushauri wa kisheria. Kazi ya ufafanuzi ya baadaye kuhusu lugha zilizochunguzwa inapaswa kufuata itifaki za ridhaa ya jamii kama zilivyoelezwa na Nekoto et al. (2020).

## 13. Mapungufu

Sheria mahususi ya mamlaka (kwa mfano, misamaha ya TDM ya Umoja wa Ulaya chini ya Maelekezo ya DSM) inaweza kuathiri hitimisho za kiutendaji; usambazaji upya wa korasi zilizorekebishwa ungesalia kuwa na vikwazo. Ugawaji wa viwango kwa seti za data za MT560/HuggingFace ni wa muda kutokana na asili isiyo na nyaraka. Ukaguzi huu hauonyeshi matumizi ya chini ya mkondo ya NLP; kazi ya baadaye ya kujenga korasi zilizo na maelezo kwa lugha tatu za uchunguzi kifani ingejaribu thamani ya kiutendaji ya orodha hakiki. Ugawaji wa viwango katika Jedwali A1 pia umetolewa kama faili ya data iliyopangwa katika nyenzo za ziada ili kusaidia utumiaji tena na unukuu.

## 14. Marejeo

Hal Abelson, Ben Adida, Mike Linksvayer, and Nathan Yergler. 2008. ccREL: The Creative Commons rights expression language. Technical report, Creative Commons.

David Ifeoluwa Adelani, Jade Abbott, et al. 2021. MasakhaNER: Named entity recognition for African languages. In Transactions of the Association for Computational Linguistics, volume 9, pages 1116–1131. MIT Press.

David Ifeoluwa Adelani, Graham Carr, et al. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508. Association for Computational Linguistics.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Marcin Junczys-Dowmunt, Samuel Ma, Prashant Mathur, Paul Paul, Johann Roturier, and Rico Sennrich. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567.

Emily M Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. volume 6, pages 587–604. MIT Press.

James Boyle. 2003. The second enclosure movement and the construction of the public domain. Law and Contemporary Problems, 66(1/2):33–74.

Centre for Intellectual Property and Information Technology Law (CIPIT). 2020. Masakhane projects' use of the JW300 dataset for natural language processing: Copyright issues, contract overrides and cross-border implications.

Karen Coyle. 2004. Rights expression languages: A report for the library of congress.

Thierno Diack et al. 2026. WAXAL: A large-scale multilingual speech dataset for African languages. arXiv preprint arXiv:2602.02734.

Jesse Dodge, Maarten Sap, Ana Marasovic, William Agnew, Gabriel Ilharco, Dirk Groeneveld, Margaret Mitchell, and Matt Gardner. 2021. Documenting large webtext corpora: A case study on the colossal clean crawled corpus. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1286–1305.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Systematic Biases in MT Research.

Timnit Gebru et al. 2021. Datasheets for datasets. Communications of the ACM, 64(12):86–92.

GoingDutch.ai. 2024. GEITje takedown. https://goingdutch.ai/nl/posts/geitje-takedown/. Accessed February 2026.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC 2012), pages 759–765. European Language Resources Association (ELRA).

Google. 2026. WAXAL: A large-scale multilingual African language speech corpus – dataset card. https://huggingface.co/datasets/google/WaxalNLP. Accessed February 2026. Dataset card specifies per-provider licenses: University of Ghana contributions are CC-BY 4.0; Makerere University, Digital Umuganda, Media Trust, and Loud and Clear contributions are CC-BY-SA 4.0. Contradicts the uniform CC-BY 4.0 claim in the arXiv paper.

GoURMET Consortium. 2020. GoURMET: Generalisation of underrepresented languages with modern transformers and evaluation of robustness. EU Horizon 2020 Project 825299; lead institution: University of Sheffield; CC0 parallel corpora available via OPUS.

Peter Henderson, Xuechen Li, Dan Jurafsky, Tatsunori Hashimoto, Mark A. Lemley, and Percy Liang. 2023. Foundation models and fair use. Journal of Machine Learning Research, 24.

Renato Iannella and Serena Villata. 2012. ODRL version 2.0 core model. W3C community group report, W3C.

Yacine Jernite, Huu Nguyen, Stella Biderman, et al. 2022. Data governance in the age of large-scale data-driven language technology. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, pages 2206–2222.

Zachary Katz. 2006. Pitfalls of open licensing: An analysis of creative commons licensing. IDEA: The Intellectual Property Law Review, 46(3).

Julia Kreutzer et al. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Pierre-Carl Langlais, Carlos Rosas Hinostroza, Mattia Nee, Catherine Arnett, et al. 2025. Common corpus: The largest collection of ethical data for LLM pre-training. arXiv preprint arXiv:2506.01732. Approximately two trillion tokens; multilingual, with 53% of tokens from non-Western-country sources; African languages listed as a future expansion target (Swahili, Wolof, Bambara); web-mined components carry provenance questions analogous to those in WURA and CCMatrix.

Katherine Lee, A. Feder Cooper, and James Grimmelmann. 2023. Talkin' 'bout AI generation: Copyright and the generative-AI supply chain. Journal of the Copyright Society of the USA.

Linux Foundation. 2010. SPDX specification 1.0. https://spdx.org/specifications. Software Package Data Exchange standard; current version maintained at spdx.org.

Shayne Longpre, Robert Mahari, Anthony Chen, Naana Obeng-Marnu, Damien Sileo, William Brannon, Niklas Muennighoff, Nathan Khazam, Jad Kabbara, Kartik Perisetla, Xinyi Wu, Enrico Shippole, Kurt Bollacker, Tongshuang Wu, Luis Villa, Sandy Pentland, and Sara Hooker. 2023. The data provenance initiative: A large scale audit of dataset licensing and attribution in AI. arXiv preprint arXiv:2310.16787.

Shayne Longpre, Robert Mahari, Anthony Chen, et al. 2024. The data provenance initiative: A large scale audit of dataset licensing and attribution in AI. Nature Machine Intelligence, 6.

Robert Mahari and Shayne Longpre. 2024. Discit ergo est: Training data provenance and fair use. Network Law Review. Winter 2024. Also available at SSRN 4795277.

Wilhelmina Nekoto et al. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160. Association for Computational Linguistics.

NLLB Team, Marta R Costa-jussà, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672. FLORES-200 benchmark included; 200 languages, CC-BY-SA 4.0. nu.nl / Tweakers. 2024. Ontwikkelaar haalt Nederlands AI-taalmodel offline na verzoek Stichting BREIN. https://www.nu.nl/tweakers/6343889/ontwikkelaar-haalt-nederlands-ai-taalmodel-offline-na-verzoek-stichting-brein.html. Accessed February 2026.

Chijioke Okerie and Vukosi Marivate. 2024. How African NLP experts are navigating the challenges of copyright, innovation, and access. Carnegie Endowment for International Peace.

Ifeoluwa Adeyemi Oladipo, Abdulmumin Idris, Aremu Anuoluwapo, et al. 2023. Better quality pretraining data and T5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168. Association for Computational Linguistics.

Melissa Omino. 2025. The nwulite obodo open data license (NOODL): Licensing African datasets to support research and AI in the global south. Conference on Copyright and the Public Interest in Africa and the Global South, Johannesburg. CIPIT, Strathmore University.

Open Data Commons. 2007. Open Database License (ODbL) v1.0. https://opendatacommons.org/licenses/odbl/1-0/. Addresses sui generis database rights independently of copyright in database contents.

Michał Perełkiewicz and Rafał Poświata. 2024. A review of the challenges with massive web-mined corpora used in large language models pre-training. arXiv preprint arXiv:2407.07630. ICAISC 2024. Surveys noise, duplication, bias, and legal issues in web-mined LLM pre-training data.

Edwin Rijgersberg. 2023. GEITje: A large open dutch language model. GitHub repository; model subsequently removed from HuggingFace at the request of Stichting BREIN due to copyright concerns over Dutch GigaCorpus training data. Demonstrates that training data provenance problems are not limited to low-resource languages; a Dutch (high-resource) language model was taken down following copyright enforcement action by a national rights management foundation.

Lawrence Rosen. 2004. Open Source Licensing: Software Freedom and Intellectual Property Law. Prentice Hall, Upper Saddle River, NJ.

RTL Nieuws. 2024. Illegale dataset van zinnen uit Nederlandse films en boeken offline. https://www.rtl.nl/nieuws/tech/artikel/5465687/illegale-dataset-van-zinnen-uit-nederlandse-films-en-boeken-offline. Accessed February 2026.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Édouard Grave, Armand Joulin, and Angela Fan. 2021. CCMatrix: Mining billions of high-quality parallel sentences on the WEB. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics, pages 932–944. Association for Computational Linguistics.

Tanzil Project. 2010. Text license — tanzil documents. Accessed February 2026. States: "You are not allowed to modify this text in any way.".

Jörg Tiedemann. 2020. The tatoeba translation challenge – realistic data sets for low resource and multilingual MT. In Proceedings of the Fifth Conference on Machine Translation, pages 1174–1182.

Tweakers. 2024. BREIN haalt illegale Nederlandstalige dataset voor trainen AI-modellen offline. https://tweakers.net/nieuws/225340/brein-haalt-illegale-nederlandstalige-dataset-voor-trainen-ai-modellen-offline.html. Accessed February 2026.

Walled Culture. 2020. A "blatant no" from a copyright holder stops vital linguistic research work in Africa.

## 15. Marejeo ya Rasilimali za Lugha

Wheatley, Julian and others. 2020. Congolese Radio Corpus (CRC) for Lingala. Data persistence failure. Originally claimed hundreds of hours of YouTube broadcast audio. Audit conducted February 2026 found 402 of 405 YouTube IDs dead (404 errors). Reproducible content: approximately 8.3 hours elicited LRSC speech (IPA-transcribed) + approximately 6.1 hours Radio Okapi broadcast audio = approximately 14.4 hours total.

## A. Utafiti wa Korasi za NLP za Kiafrika

p12-01.png

Jedwali A1: Ugawaji wa ngazi za leseni kwa familia kuu za korasi za NLP ya Afrika. Nyota (*) inaonyesha korasi zilizochimbwa mtandaoni ambapo leseni ya seti ya data inatumika kwa haki za ufungashaji au haki za hifadhidata badala ya maandishi ya msingi. Maingizo ya italiki katika safu ya Kiwango yanawakilisha hali ambapo leseni iliyotajwa inatofautiana na leseni halisi inayotumika baada ya ukaguzi.
