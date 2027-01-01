> Machine translation (sw) of "AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages" by Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, Sonia Adhiambo, https://aclanthology.org/2023.findings-emnlp.997/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriQA: Kujibu Maswali ya Utafutaji wa Wazi kati ya Lugha kwa Lugha za Afrika

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, Sonia Adhiambo

**Taasisi**  
Odunayo Ogundepo1,∗, ∗, Tajuddeen R. Gwadabe∗, ∗, Clara E. Rivera2, Jonathan H. Clark2,  
Sebastian Ruder2, David Ifeoluwa Adelani3,∗, Bonaventure F. P. Dossou4,5,6,∗,  
Abdou Aziz DIOP7,∗, Claytone Sikasote10,∗, Gilles Hacheme9,∗, Happy Buzaaba15,∗,  
Ignatius Ezeani14,∗, Rooweither Mabuya16, Salomey Osei∗, Chris Emezue13,∗,  
Albert Njoroge Kahira17,∗, Shamsuddeen Hassan Muhammad18,31,∗, Akintunde Oladipo1,∗,  
Abraham Toluwase Owodunni∗, Atnafu Lambebo Tonja12,6,∗, Iyanuoluwa Shode11,∗,  
Akari Asai8, Tunde Oluwaseyi Ajayi19,∗,Clemencia Siro20,∗, Steven Arthur21,∗,  
Mofetoluwa Adeyemi1,∗, Orevaoghene Ahia8,∗, Anuoluwapo Aremu∗, Oyinkansola Awosan∗,  
Chiamaka Chukwuneke∗, Bernard Opoku22,∗, Awokoya Ayodele23,∗, Verrah Otiende24,∗,  
Christine Mwase25,∗, Boyd Sinkala10,∗, Andre Niyongabo Rubungo26,∗, Daniel A. Ajisafe27,∗,  
Emeka Felix Onwuegbuzia23,∗, Habib Mbow28,∗, Emile Niyomutabazi29,∗, Eunice Mukonde10,∗,  
Falalu Ibrahim Lawan30,∗, Ibrahim Said Ahmad31,∗, Jesujoba O. Alabi32,∗,  
Martin Namukombo33,∗, Mbonu Chinedu35,∗, Mofya Phiri10,∗, Neo Putini25,∗,  
Ndumiso Mngoma31,∗, Priscilla A. Amuok∗, Ruqayya Nasir Iro32,∗, Sonia Adhiambo34,∗  
∗Masakhane NLP, 1University of Waterloo, Canada, 2Google Research,3University College London,  
4Mila Quebec AI Institute,5McGill University, 6Lelapa AI, 7GalsenAI,  
8University of Washington, 9Ai4Innov,10 University of Zambia, 11Montclair State University,  
12Instituto Politécnico Nacional, Mexico, 13Technical University of Munich, 14Lancaster University,  
15RIKEN Center for AIP, 16South African Centre for Digital Language Resources, 17Jülich Supercomputing Centre,  
18University of Porto,19Insight Centre for Data Analytics, 20University of Amsterdam, 21Accra Institute of Technology,  
22Kwame Nkrumah University of Science and Technology,23University of Ibadan, 24Tom Mboya University  
25Fudan University,26University of Electronic Science and Technology of China, 27The University of British Columbia,  
28African Master in Machine Intelligence,29College de Rebero, 30Kaduna State University, 31Bayero University Kano  
32Saarland University, Germany,33University of Edinburgh,34 Kenyatta University,35Nnamdi Azikiwe University

## Muhtasari

Lugha za Afrika zina maudhui machache sana ya ndani ya lugha yanayopatikana kidijitali, na hivyo kufanya iwe vigumu kwa mifumo ya kujibu maswali kukidhi mahitaji ya taarifa ya watumiaji. Mifumo ya kujibu maswali ya utafutaji wa wazi kati ya lugha (XOR QA)—ile inayopata maudhui ya majibu kutoka lugha nyingine huku ikihudumia watu katika lugha yao ya asili—inatoa njia ya kuziba pengo hili. Kwa lengo hili, tunaunda AFRIQA, seti ya kwanza ya data ya QA kati ya lugha yenye mkazo katika lugha za Afrika. AFRIQA inajumuisha mifano 12,000+ ya XOR QA katika lugha 10 za Afrika. Ingawa seti za data za awali zimejikita hasa katika lugha ambapo QA kati ya lugha huongeza ufunikaji kutoka lugha lengwa, AFRIQA inajikita katika lugha ambapo maudhui ya majibu kati ya lugha ndiyo chanzo pekee cha ufunikaji wa juu cha maudhui ya majibu. Kwa sababu hii, tunadai kuwa lugha za Afrika ni miongoni mwa matukio muhimu zaidi na ya kweli ya matumizi ya XOR QA. Majaribio yetu yanaonyesha utendaji duni wa mbinu za tafsiri otomatiki na utafutaji wa lugha nyingi. Kwa ujumla, AFRIQA inathibitisha kuwa changamoto kwa modeli za QA za hali ya juu. Tunatumai kuwa seti ya data itawezesha ukuzaji wa teknolojia ya QA iliyo na usawa zaidi.

## 1 Utangulizi

Mifumo ya Kujibu Maswali (QA) hutoa ufikiaji wa habari (Kwiatkowski et al., 2019) na kuongeza ufikiaji katika nyanja mbalimbali, kutoka kwa huduma za afya na dharura za kiafya kama vile COVID-19 (Möller et al., 2020; Morales et al., 2021) hadi maswali ya kisheria (Martinez-Gil, 2021) na maswali ya kifedha (Chen et al., 2021). Matumizi mengi haya ni muhimu hasa katika maeneo ambako habari na huduma zinaweza kuwa na ufikiaji mdogo na ambako teknolojia ya lugha inaweza hivyo kusaidia kupunguza mzigo kwenye mfumo uliopo. Wakati huo huo, watu wengi wanapendelea kupata habari katika lugha zao za kienyeji—au hawazungumzi lugha inayoungwa mkono na teknolojia za sasa za lugha (Amano et al., 2016). Ili kuwanufaisha wasemaji zaidi ya bilioni tatu wa lugha zisizowakilishwa vya kutosha duniani kote, ni muhimu hivyo kuwezesha ukuzaji wa teknolojia ya QA katika lugha za kienyeji.

p02-01.png

Jedwali la 1: Ulinganisho wa Seti ya Data na Seti Nyingine za Data za Kujibu Maswali. Jedwali hili linatoa ulinganisho wa seti ya data ya sasa iliyotumika katika utafiti na seti nyingine za data zinazohusiana. Safu wima ya kwanza, ya pili, na ya tatu, "QA", "CLIR", na "Open Retrieval", zinaonyesha kama seti ya data ni ya kujibu maswali, kati ya lugha au utafutaji wazi, mtawalia. Safu wima ya nne, "# Languages", inaonyesha jumla ya idadi ya lugha katika seti ya data. Safu wima ya mwisho inaorodhesha lugha za Afrika zilizopo katika seti ya data.

Seti za data za QA za kawaida hulenga zaidi Kiingereza (Joshi et al., 2017; Mihaylov et al., 2018; Kwiatkowski et al., 2019; Sap et al., 2020). Ingawa baadhi ya seti za data za ufahamu wa kusoma zinapatikana katika lugha nyingine zenye rasilimali nyingi (Ruder na Sil, 2021), ni seti chache tu za data za QA (Clark et al., 2020; Asai et al., 2021; Longpre et al., 2021) zinazoshughulikia seti ya lugha zenye utofauti wa kitipolojia—na seti chache sana za data zinajumuisha lugha za Afrika (tazama Jedwali 1).

Katika kazi hii, tunaweka msingi wa utafiti wa mifumo ya QA kwa mojawapo ya maeneo yenye utofauti mkubwa wa lugha kwa kuunda AFRIQA, seti ya kwanza ya data ya QA kwa lugha 10 za Afrika. AFRIQA inalenga QA ya urejeshaji wazi ambapo maswali ya kutafuta taarifa yanaoanishwa na nyaraka zilizorejeshwa ambamo waandishi wa maelezo hutambua jibu ikiwa linapatikana (Kwiatkowski et al., 2019). Kwa kuwa lugha nyingi za Afrika hazina maudhui ya ndani ya lugha ya ubora wa juu mtandaoni, AFRIQA inatumia mpangilio wa kati ya lugha (Asai et al., 2021) ambapo vifungu husika hurejeshwa katika lugha yenye rasilimali nyingi inayozungumzwa katika eneo husika na majibu hutafsiriwa katika lugha chanzo. Ili kuhakikisha manufaa ya seti hii ya data, tunachagua kwa uangalifu lugha chanzo husika (ama Kiingereza au Kifaransa) kulingana na kuenea kwake katika eneo linalolingana na lugha ya swali. AFRIQA inajumuisha mifano 12,000+ katika lugha 10 zinazozungumzwa katika sehemu mbalimbali za Afrika. Maswali mengi ya seti hii ya data yanahusu huluki na mada ambazo zinahusishwa kwa karibu na Afrika. Hii ni faida ikilinganishwa na kutafsiri tu seti za data zilizopo katika lugha hizi. Kwa kujenga seti ya data kutoka msingi ambayo imeundwa mahsusi kwa lugha za Afrika na tamaduni zao husika, tunaweza kuhakikisha umuhimu bora wa kimuktadha na manufaa ya seti hii ya data.

Tunafanya majaribio ya msingi kwa kila sehemu ya mfumo wa QA wa utafutaji-wazi kwa kutumia mifumo tofauti ya tafsiri, modeli za utafutaji, na modeli za kisomaji za lugha nyingi. Tunaonyesha kuwa utafutaji kati ya lugha bado una upungufu mkubwa ikilinganishwa na tafsiri otomatiki na utafutaji; pia tunaonyesha kuwa mbinu mseto ya utafutaji finyu na mnene inaboresha zaidi ya kila mbinu ikiwa pekee. Tunaangazia vipengele vya kuvutia vya data na kujadili changamoto za ufafanuzi ambazo zinaweza kuarifu juhudi za ufafanuzi za baadaye kwa QA. Kwa ujumla, AFRIQA inathibitika kuwa changamoto kwa modeli za QA za hali ya juu. Tunatumai kuwa AFRIQA inahimiza na kuwezesha uundaji na tathmini ya teknolojia ya QA ya lugha nyingi na yenye usawa zaidi. Seti ya data itatolewa chini ya leseni ya Creative Commons Attribution 4.0 International (CC BY 4.0).

Kwa muhtasari, tunatoa michango ifuatayo:

Tunatanguliza seti ya data ya kwanza ya kujibu maswali kati ya lugha yenye maswali 12,000+ katika lugha 10 za Afrika zilizoenea kijiografia. Seti hii ya data inashughulikia moja kwa moja upungufu wa lugha za Afrika katika seti za data zilizopo.

Tunafanya uchambuzi wa sifa za kiisimu za lugha hizo 10, ambao ni muhimu kuzingatia wakati wa kuunda maswali katika lugha hizi.

Hatimaye, tunafanya tathmini ya kina ya seti ya data kwa kila sehemu ya mkondo wa QA wa urejeshaji-wazi kwa kutumia mifumo mbalimbali ya tafsiri, modeli za urejeshaji, na modeli za kisomaji za lugha nyingi.

p03-01.png

Jedwali la 2: Jedwali linaloonyesha maswali yaliyochaguliwa, vifungu husika, na majibu katika lugha tofauti kutoka kwenye seti ya data. Pia linajumuisha matoleo yaliyotafsiriwa na binadamu ya maswali na majibu yote mawili. Kwa kazi ya msingi ya XOR QA, mifumo inatarajiwa kupata kifungu husika miongoni mwa vifungu vyote vya Wikipedia, si tu kifungu bora kilichoonyeshwa hapo juu.

## 2 AFRIQA

AFRIQA ni seti ya data ya QA kati ya lugha ambayo iliundwa ili kukuza uwakilishaji na ufunikaji wa lugha za Afrika zenye rasilimali chache katika utafiti wa NLP. Tunaonyesha mifano ya data katika Jedwali la 2. Katika §2.1, tunatoa muhtasari wa lugha hizo 10 tukijadili sifa zao za kiisimu, huku §2.2 na §2.3 zikielezea utaratibu wa ukusanyaji wa data na hatua za udhibiti wa ubora zilizowekwa ili kuhakikisha ubora wa seti ya data.

## 2.1 Majadiliano ya Lugha

Lugha za Afrika zina tipolojia za kipekee, miundo ya kisarufi, na fonolojia, nyingi zikiwa za toni na zenye utajiri wa kimofolojia (Adelani et al., 2022b). Tunatoa muhtasari wa ngazi ya juu wa sifa za kiisimu za lugha kumi katika AFRIQA ambazo ni muhimu kuzingatia wakati wa kuunda maswali kwa mifumo ya QA.

Bemba, lugha ya Kibantu yenye utajiri wa kimofolojia, hutumia viambishi kubadilisha maumbo ya kisarufi. Maneno ya kawaida ya kuuliza katika Bemba yanajumuisha "cinshi" (nini), "naani" (nani), "liisa" (lini), "mulandunshi" (kwa nini), "ciisa" (kipi), "kwi/kwiisa" (wapi), na "shaani" (vipi).

Fon ni lugha yenye kutenganisha kwa mujibu wa tipolojia ya mofolojia. Maneno ya kawaida ya kuuliza ya wh katika Fon ni Etɛ́ (nini), Mɛ (nani), Hwetɛ́nu (lini), Aniwú (kwa nini), ɖe tɛ (kipi) na Fitɛ (wapi).

Hausa ndiyo lugha pekee ya Kiafro-Asiatiki katika AFRIQA. Kwa kawaida hutumia maneno elekezi kwa mabadiliko ya maumbo ya kisarufi ndani ya sentensi, kama vile ukanushi, njeo, na wingi. Kwa mfano, "hula" (kofia) – "huluna" (kofia), "mace" (msichana) – "mataye" (wasichana). Maneno ya swali ya wh yanayotumika kwa kawaida ni "me/ya" (nini), "wa" (nani), "yaushe" (lini), "dan me/akan me" (kwa nini), "wanne" (ipi), "ina/ a ina" (wapi), na "yaya/qaqa" (vipi).

Igbo ni lugha yenye mofolojia tajiri na mabadiliko mengi katika maumbo ya kisarufi (ukanushi, maswali) yanaweza kupachikwa katika neno moja au kwa kubadilisha toni. Maneno ya swali mara nyingi hutanguliwa na "kedu" au "gini" kama vile "kedu/gini" (nini), "onye/kedu onye" (nani), "kedu mgbe" (lini), "gini mere/gini kpatara" (kwa nini), "kedu nke" (ipi), "ebee" (wapi), na "kedu ka" au "kedu etu" (vipi).

Kinyarwanda ni lugha yenye mofolojia tajiri yenye vipengele kadhaa vya kisarufi kama vile ukanushi, njeo, na wingi ambavyo vinaonyeshwa kama mabadiliko ya mofimu katika neno. Maneno ya swali yanayotumika kwa kawaida ni "iki" (nini), "nde/inde" (nani), 'ryari'" (lini), "ikihe/uwuhe" (ipi), "hehe" (wapi), na "gute" (vipi).

Kiswahili ni lugha yenye mofolojia tajiri ambayo kwa kawaida ina mofimu kadhaa ili kujumuisha mabadiliko ya maumbo ya kisarufi kama vile ukanushi, njeo na wingi. Neno la swali linaweza kuwekwa mwanzoni au mwishoni mwa sentensi ya swali, kwa mfano, "amekuja nani?" (nani amekuja?) na "nani amekuja?" (nani amekuja?). Maneno mengine ya swali yanayotumiwa mara nyingi ni "nini" (nini), "nani" (nani), "lini" (lini), "kwanini" (kwanini), "wapi", (wapi), na "vipi" (vipi).

Twi ni lahaja ya lugha ya Akan na AFRIQA inajumuisha lahaja ya Asante. Maneno machache ya kawaida ya swali yanayotumiwa katika Twi ni "ɛdeɛn"(nini), "hwan" (nani), "daben" (lini), "adɛn" (kwanini), "deɛhen" (lipi), "ɛhenfa" (wapi), "sɛn" (vipi).

Wolof ni lugha ya kiambatanishi, na tofauti na lugha nyingine za Kibantu, hutumia maneno tegemezi badala ya viambishi vilivyoambatanishwa na vidahizo kwa marekebisho ya kisarufi. Maneno ya kawaida ya swali katika Wolof yanajumuisha "ian" (nini), "kan" (nani), "kañ" (lini), "lu tax", "ban" (lipi), "fan" (wapi), na "naka" (vipi).

Yorùbá ina mofolojia ya uundaji wa maneno inayohusisha uambishaji, urudiaji, na utungaji. Yorùbá hutumia maneno ya maswali ya ndiyo au hapana kama vile "nje", "se", "abi", "sebi" (kwa maneno ya swali ya Kiingereza "do" au "is", "are", "was" au "were") na viashiria vya maswali ya maudhui kama vile "tani" (nani), "kini" (nini), "nibo" (wapi), "elo/meloo" (wangapi), "bawo"(vipi), "kilode" (kwanini), na "igba/nigba" (lini). Ukanushi unaweza kuonyeshwa kwa "kò".

Kizulu ni lugha yenye muundo mwingi wa kimofolojia ambapo vipengele kadhaa vya kisarufi kama vile njeo, ukanushi, na wingi wa maneno huonyeshwa kupitia viambishi awali au viambishi tamati. Maneno ya swali yanayotumika sana katika Kizulu ni "yini" (nini), "ubani" (nani), "nini" (lini), "kungani" (kwa nini), "yiliphi" (kipi), "kuphi" (wapi), "kanjani" (vipi), na "yenza" (fanya).

## 2.2 Utaratibu wa Ukusanyaji wa Data

Kwa kila moja ya lugha 10 katika AFRIQA, timu ya wazungumzaji asilia 2–6 ilihusika na ukusanyaji wa data na ufafanuzi. Kila timu iliongozwa na mratibu. Mfuatano wa ufafanuzi ulijumuisha hatua 4 tofauti: 1) ukusanyaji wa maswali katika lugha ya Kiafrika; 2) tafsiri ya maswali katika lugha ya mpito; 3) uwekaji lebo za majibu katika lugha ya mpito kwa kuzingatia seti ya aya teule; na 4) tafsiri ya majibu kurudi katika lugha chanzo. Michango yote ya data ililipwa fidia kifedha.

## 2.2.1 Utoaji wa Maswali

Mbinu ya TyDi QA (Clark et al., 2020) ilifuatwa ili kutoa maswali yanayofaa kienyeji. Wanachama wa timu walipewa maingizo yaliyojumuisha herufi 250 za kwanza za makala maarufu zaidi za Wikipedia katika lugha zao, na kuulizwa kuandika maswali ya kiukweli au ya kitaratibu ambayo majibu yake hayakuwemo katika maingizo hayo. Wafafanuzi walihimizwa kufuata udadisi wao wa asili. Mchakato huu wa ufafanuzi unaepuka mwingiliano wa kupindukia na usio wa asili kati ya kifungu cha swali na jibu, ambao unaweza kutokea mara nyingi katika juhudi za ukusanyaji wa data kwa kazi za QA zisizolenga utafutaji wa taarifa kama vile ufahamu wa kusoma. Kwa lugha kama Fon na Bemba zisizo na Wikipedia maalum, maingizo husika kutoka Wikipedia ya Kifaransa na Kiingereza yalitumika kuchochea uzalishaji wa maswali ya lugha asilia. Kwa Kiswahili, maswali ya TyDi QA yasiyojibiwa yalikaguliwa kwa usahihi. Kushindwa kwa timu ya awali ya TyDi QA kupata aya inayofaa ya Kiswahili kujibu maswali haya kulilazimisha kujumuishwa kwake. Lahajedwali rahisi ziliwezesha mchakato huu wa uulizaji wa maswali.

Kabla ya kuhamia hatua ya pili, waratibu wa timu walipitia maswali yaliyoulizwa ili kuhakiki usahihi wa kisarufi na ufaafu kwa madhumuni ya QA ya kutafuta taarifa.

## 2.2.2 Tafsiri ya Maswali

Maswali yaliyoulizwa yalitafsiriwa kutoka lugha za Afrika asilia hadi lugha za mpito kwa kufuata Asai et al. (2021). Kiingereza kilitumika kama lugha ya mpito katika lugha zote isipokuwa Kiwolofu na Kifon, ambazo Kifaransa kilitumika. Inapowezekana, maswali yaliyoulizwa na mwanatimu mmoja yaligawiwa kwa mwanatimu tofauti kwa ajili ya tafsiri ili kuhakikisha zaidi kwamba ni maswali ya kikweli au ya kitaratibu pekee yaliyo sahihi kisarufi ndiyo yanayoingia kwenye seti ya data ya mwisho. Hii hutumika kama safu ya ziada ya uthibitishaji kwa maswali yaliyoulizwa.

## 2.2.3 Upatikanaji wa Majibu

Kwa kutumia maswali yaliyotafsiriwa kama hoja, Google Programmable Search Engine ilitumika kurejesha aya za Wikipedia ambazo ni wagombea wa kuwa na jibu katika lugha ya egemeo inayolingana. Kiolesura cha Mechanical Turk kilitumika—ufafanuzi wote ulifanywa na wanachama wa timu. ilitumika kuonyesha aya za wagombea kwa wanachama wa timu ambao kisha waliulizwa kutambua 1) aya iliyo na jibu na 2) kipande halisi kidogo cha jibu. Kwa upande wa maswali ya ndiyo au hapana, wanachama wa timu walipaswa kuchagua "Ndiyo" au "Hapana" badala ya kipande kidogo. Katika hali ambapo aya za wagombea hazikuwa na jibu la swali linalolingana, wanachama wa timu walielekezwa kuchagua chaguo la "Hakuna aya ya dhahabu".

Kama ilivyokuwa kwa ukusanyaji wa maswali, wanachama wa timu walipitia awamu ya mafunzo, ambayo ilijumuisha mkutano wa kikundi ambapo miongozo ilishirikiwa na wafafanuzi walionyeshwa jinsi ya kutumia zana ya kuweka lebo. Raundi mbili za mafunzo ya kuweka lebo ndani ya zana zilifanyika.

## 2.2.4 Tafsiri ya Majibu

Ili kupata majibu katika lugha za Afrika, tulitafsiri majibu katika lugha za egemeo hadi lugha za Afrika zinazolingana. Tuligawa kazi ya kutafsiri majibu yaliyowekwa lebo na wanachama wa timu kwa wanachama tofauti wa timu ili kuhakikisha usahihi. Watafsiri walielekezwa kupunguza urefu wa majibu yaliyotafsiriwa. Katika hali ambapo majibu yaliyochaguliwa hayakuwa sahihi au wafafanuzi walishindwa kuchagua urefu wa chini kabisa, tuliondoa swali, tukasahihisha jibu, au tukafafanua upya swali kwa kutumia zana ya ufafanuzi.

## 2.3 Udhibiti wa Ubora

Tulitekeleza hatua kali za udhibiti wa ubora katika mchakato mzima wa utengenezaji wa seti ya data ili kuthibitisha uadilifu wake, ubora wake, na ufaafu wake. Mkakati wetu ulihusisha kuajiri wazungumzaji asilia wa lugha kama wafafanuzi na waratibu wa timu. Kila mfafanuzi alipitia mafunzo ya awali katika ukusanyaji wa maswali kupitia maingizo ya Kiingereza, kukiwa na maoni ya kibinafsi yaliyolenga uzalishaji wa maswali ya kweli na kuepuka majibu yaliyomo kwenye ingizo. Wafafanuzi walitakiwa kufikia angalau usahihi wa 90% ili kuendelea na ukusanyaji wa lugha ya asili, huku raundi za ziada za mafunzo ya mtu mmoja-mmoja zikitolewa inapohitajika.

Kila timu ya lugha ilijumuisha angalau wanachama watatu, huku timu za Fon na Kinyarwanda zikiwa tofauti, zikiwa na wanachama wawili kila moja. Muundo huu ulibuniwa kuhakikisha wanachama tofauti wa timu wanashughulikia ukusanyaji wa maswali na tafsiri, hivyo kuimarisha udhibiti wa ubora. Maswali yasiyo ya kweli au yasiyofaa yalitiliwa alama wakati wa awamu za tafsiri na uwekaji lebo za majibu, na kusababisha kusahihishwa au kuondolewa kwake. Waratibu wa timu walikagua kwa makini jozi zote za maswali na majibu pamoja na tafsiri zake, huku wasimamizi wakuu wakikagua uthabiti wa tafsiri. Udhibiti wa baada ya ufafanuzi ulisaidia kurekebisha masuala ya kawaida kama vile urefu wa kipande cha jibu na uteuzi usio sahihi wa jibu.

## 2.4 Seti ya Data ya Mwisho

Takwimu za seti ya data zinawasilishwa katika Jedwali 3, ambalo linajumuisha taarifa kuhusu lugha, lugha zao za mpito zinazolingana, na jumla ya idadi ya maswali yaliyokusanywa kwa kila lugha. Seti ya data ya mwisho inajumuisha jumla ya maswali 12,239 katika lugha 10 tofauti, ikiwa na jozi 8,892 za swali-jibu zinazolingana. Tuliona kiwango cha juu cha ufunikaji wa majibu, ambapo ni asilimia 27 tu ya jumla ya maswali ambayo hayawezi kujibiwa kwa kutumia Wikipedia. Hii inaweza kuhusishwa na ukosefu wa taarifa muhimu kwenye Wikipedia, hasa kwa huluki zinazohusiana na Afrika zenye taarifa chache. Licha ya uchache huu, tuliweza kupata majibu kwa zaidi ya asilimia 60 ya maswali katika lugha nyingi katika mkusanyiko wetu.

## 3 Kazi na Baseline

Kama sehemu ya tathmini ya AFRIQA, tunafuata mbinu iliyopendekezwa katika Asai et al. (2021) na kutathmini utendaji wake kwenye kazi tatu tofauti: XOR-Retrieve, XOR-PivotLanguageSpan, na XOR-Full. Kila kazi inaleta changamoto za kipekee kwa urejeshaji wa taarifa kati ya lugha na QA kutokana na hali ya rasilimali chache ya lugha nyingi za Afrika.

## 4 Majaribio

## 4.1 Mifumo ya Tafsiri

Mbinu ya kawaida kwa QA kati ya lugha ni kutafsiri maswali kutoka lugha chanzo hadi lugha lengwa, ambayo hutumika kupata jibu katika kifungu kilichotolewa. Kwa majaribio yetu, tunachunguza matumizi ya mifumo tofauti ya tafsiri kama baseline za AFRIQA. Tunazingatia tafsiri ya binadamu, Google Translate, na modeli za tafsiri za programu huria kama vile NLLB (NLLB Team et al., 2022) na modeli za M2M-100 zilizoboreshwa (Adelani et al., 2022a) katika mipangilio ya zero-shot.

p06-01.png

Jedwali 3: Taarifa za seti ya data: Jedwali hili lina taarifa muhimu kuhusu Seti ya Data ya AFRIQA

Google Translate. Tunatumia Google Translate kwa sababu inatoa tafsiri tayari kutumika kwa lugha 7 kati ya 10 katika seti yetu ya data. Ijapokuwa Google Translate inatoa msingi imara wa tafsiri kwa lugha nyingi, hatuwezi kuhakikisha uzalishwaji tena wa tafsiri hizi siku za usoni kwa kuwa ni API ya bidhaa na inasasishwa kila mara. Kwa majaribio yetu, tunatumia mfumo wa tafsiri kama ilivyokuwa Februari 2023.

NLLB. NLLB ni mfumo wa tafsiri wa programu huria uliofunzwa kwa lugha 100+ na hutoa tafsiri kwa lugha zote katika AFRIQA. Wakati wa kutolewa, NLLB hutoa tafsiri ya hali ya juu katika lugha nyingi na inashughulikia lugha zote katika seti yetu ya data. Kwa majaribio yetu, tunatumia modeli za NLLB za ukubwa wa 1.3B.

## 4.2 Urejeshaji wa Vifungu (XOR-Retrieve)

Tunawasilisha mifumo miwili ya urejeshaji ya baseline: baseline za tafsiri–rejesha na kati ya lugha. Katika baseline ya translate–retrieve, kwanza tunatafsiri maswali kwa kutumia mifumo ya tafsiri iliyoelezwa katika §4.1. Maswali yaliyotafsiriwa yanatumika kurejesha vifungu muhimu kwa kutumia mifumo tofauti ya urejeshaji iliyoonyeshwa hapa chini. Vinginevyo, baseline ya kati ya lugha hupata vifungu moja kwa moja katika lugha ya egemeo bila hitaji la tafsiri kwa kutumia kirejeshi mnene cha lugha nyingi.

BM25. BM25 (Robertson na Zaragoza, 2009) ni modeli ya kurejesha ya kawaida inayotegemea marudio ya neno ambayo inalinganisha maswali na vifungu muhimu kwa kutumia marudio ya kujitokeza kwa maneno katika maswali na vifungu vyote. Tunatumia utekelezaji wa BM25 uliotolewa na Pyserini (Lin et al., 2021) kwa vigezo vya juu chaguo-msingi k1 = 0.9, b = 0.4 kwa lugha zote.

mDPR. Tunatathmini utendaji wa mDPR, muundo wa lugha nyingi wa modeli ya Dense Passage Retriever (DPR) (Karpukhin et al., 2020) kwa kutumia BERT ya lugha nyingi (mBERT). Tuliboresha mDPR kwenye seti ya data ya cheo cha vifungu ya MS MARCO (Bajaj et al., 2018) kwa majaribio yetu. Urejeshaji unafanywa kwa kutumia utekelezaji wa Faiss Flat Index uliotolewa na Pyserini.

Mseto wa Chache–Mnene. Pia tunachunguza baseline za mseto wa chache-mnene, mchanganyiko wa virejeshi vya chache (BM25) na vya mseto (mDPR). Tunatumia mchanganyiko wa mstari wa mifumo yote miwili kuzalisha orodha iliyopangwa upya ya vifungu kwa kila swali.

## 4.3 Utabiri wa Kipande cha Jibu

Ili kupima uwezo wa uteuzi wa jibu wa modeli kwenye AFRIQA, tunachanganya mbinu tofauti za tafsiri, za kutoa, na za kuzalisha za QA.

QA ya Kuzalisha kwenye Vifungu vya Dhahabu. Ili kutathmini utendaji wa QA ya kuzalisha, tunatumia mT5-base (Xue et al., 2021) iliyofanyiwa fine-tuning kwenye SQuAD 2.0 (Rajpurkar et al., 2016) na kuitathmini kwa kutumia maswali yote yaliyotafsiriwa na ya asili. Modeli ilipewa maswali na vifungu vya dhahabu ambavyo vilifafanuliwa kwa kutumia ingizo la kiolezo na inazalisha majibu ya maswali.

QA ya kutoa kwenye vifungu vilivyorejeshwa Kwa baseline za XOR-PivotLanguageSpan, tulitumia modeli ya QA ya kutoa inayotoa kipande cha jibu kutoka kwa vifungu vilivyopatikana vilivyozalishwa na baseline mbalimbali za upatikanaji zilizoainishwa katika §4.2. Modeli inafunzwa kutoa vipande vya jibu kutoka kwa kila kifungu, pamoja na uwezekano unaoonyesha uwezekano wa usahihi wa kila jibu. Kipande cha jibu chenye uwezekano mkubwa zaidi huchaguliwa kama jibu sahihi. Tulifunza modeli ya msomaji ya DPR ya lugha nyingi, ambayo ilianzishwa kutoka mBERT na kurekebishwa kwa undani kwenye Natural Questions (Kwiatkowski et al., 2019).

p07-01.png

Jedwali la 4: Kumbuko Tambuzi @10: Jedwali hili linaonyesha matokeo ya kumbuko tambuzi kwa aina mbalimbali za tafsiri kwenye seti ya majaribio ya AFRIQA. Jedwali linaonyesha asilimia ya vifungu vilivyorejeshwa ambavyo vina jibu kwa vifungu 10 bora vilivyorejeshwa. Safu wima ya mwisho inawakilisha urejeshaji wa lugha mtambuka, ambapo tunaruka hatua ya tafsiri na kutumia hoja asili. Tunaweka herufi nzito modeli inayofanya vizuri zaidi kwa kila lugha ndani ya hali ya oracle ya tafsiri ya binadamu na ndani ya hali ya tafsiri ya kiotomatiki ya ulimwengu halisi.

p07-02.png

Jedwali la 5: Utabiri wa Jibu wa Vifungu vya Dhahabu vya Uzalishaji: Ulinganisho wa alama za F1 na usahihi wa Ulinganifu Kamili kwa utabiri wa kipande cha jibu wa kizalishaji kwenye seti ya majaribio kwa kutumia mT5-base (Xue et al., 2020) kama uti wa mgongo.

## 5 Matokeo na Uchambuzi

## 5.1 Matokeo ya XOR-Retrieve

Tunaonyesha matokeo ya urejeshaji kwa kumbuko tambuzi @10 kwenye Jedwali la 4. Jedwali linajumuisha matokeo ya kirejeshaji kwa kutumia mifumo tofauti ya tafsiri na urejeshaji. Tunaripoti pia utendaji kwa hoja za awali na zilizotafsiriwa na binadamu. Jedwali linaonyesha kuwa urejeshaji mseto kwa kutumia tafsiri ya binadamu hutoa matokeo bora kwa lugha zote, ukiwa na wastani wa kumbuko tambuzi@10 wa 73.9. Kwa kutengwa, urejeshaji wa mDPR unazidi BM25 kwa aina zote za tafsiri. Jedwali hili pia linatuwezesha kulinganisha ufanisi wa mifumo tofauti ya tafsiri katika kupata vifungu husika kwa QA kati ya lugha katika lugha za Afrika. Hii inaonyeshwa katika Kielelezo 1, kinachoonyesha viwango vya kumbuko tambuzi vya kirejeshi kwa aina tofauti za tafsiri katika vikato mbalimbali kwa kutumia mDPR.

p07-03.png

Jedwali la 6: Utabiri wa Majibu wa Vifungu vya Dhahabu vya Kutoa: Ulinganisho wa alama za F1 na Usahihi wa Ulinganifu Kamili kwa utabiri wa kipande cha jibu la kutoa kwenye seti ya majaribio kwa kutumia AfroXLMR-base (Alabi et al., 2022) kama uti wa mgongo.

p08-01.png

Jedwali la 7: Alama za F1 kuhusu uzalishaji wa jibu la lugha ya egemeo kwa kutumia modeli msomaji ya lugha nyingi ya kutoa yenye mbinu tofauti za tafsiri ya hoja na urejeshaji.

p08-02.png

Jedwali la 8: Matokeo ya F1 ya XOR-Full yakichanganya mifumo tofauti ya tafsiri na virejeshi.

Tunaona kwamba tafsiri ya binadamu inatoa usahihi bora kuliko aina nyingine zote za tafsiri, ikionyesha kwamba mifumo ya kisasa zaidi ya tafsiri ya mashine bado ina safari ndefu katika kutafsiri lugha za Afrika kwa usahihi. Google Translate inaonyesha matokeo bora kwa lugha ambako inapatikana, wakati modeli ya NLLB inatoa ufunikaji bora. Modeli ya urejeshaji kati ya lugha inayorejesha vifungu kwa kutumia maswali katika lugha yake asili ndiyo isiyofaa zaidi kati ya aina zote za modeli. Hii inaonyesha kwamba uwakilishi kati ya lugha unaojifunzwa na mbinu za sasa za urejeshaji bado hauna ubora wa kutosha kuwezesha urejeshaji sahihi katika lugha tofauti.

## 5.2 Matokeo ya XOR-PivotLanguageSpan

Utabiri wa Jibu la Kifungu cha Dhahabu. Kwanza tunatathmini mpangilio wa QA wa kizalishaji kwa kutumia vifungu vya dhahabu. Tunawasilisha matokeo ya F1 na Ulinganifu Kamili kwa kutumia mbinu tofauti kutafsiri hoja katika Jedwali la 5. Tafsiri ya kibinadamu ya maswali mara kwa mara inafanya vizuri zaidi kuliko kutumia maswali yaliyotafsiriwa kwa mashine, ambayo nayo inafanya vizuri zaidi kuliko kutumia maswali katika lugha yao asilia.

Utabiri wa Majibu ya Vifungu Vilivyopatikana. Sasa tunatathmini utendaji kwa kutumia vifungu vilivyorejeshwa kutoka §5.1. Tunawasilisha matokeo ya F1 na Ulinganifu Kamili yenye mchanganyiko tofauti wa tafsiri–kirejeshi katika Jedwali 7. Tunatoa vipande vya jibu kutoka kwa vifungu 10 bora vilivyorejeshwa kwa kila swali kwa kutumia modeli ya kisomaji ya lugha nyingi ya kutoa (tazama §4.3). Modeli inapeana uwezekano kwa kila kipande cha jibu, nasi tunachagua jibu lenye uwezekano mkubwa zaidi kama jibu la mwisho.

p08-03.png

Mchoro 1: Grafu ya kumbuko tambuzi@k ya kirejeshi kwa mifumo tofauti ya tafsiri. Alama zilizoonyeshwa katika grafu hii zinatoka kwa urejeshaji wa mDPR.

Matokeo yetu yanaonyesha kwamba urejeshaji mseto kwa kutumia maswali yaliyotafsiriwa na binadamu unafikia utendaji bora zaidi katika lugha zote kwa wastani. Kutumia maswali yaliyotafsiriwa na binadamu kwa ujumla huzidi utumiaji wa tafsiri za Google Translate na NLLB, bila kujali mfumo wa kurejesha unaotumika. Kwa upande wa mbinu za kurejesha, mDPR kwa ujumla hufanya vizuri zaidi kuliko BM25, ikiwa na ongezeko la wastani la pointi 3 za F1 katika aina tofauti za tafsiri. Matokeo haya yanaangazia umuhimu wa kuchagua kwa uangalifu michanganyiko ya tafsiri–kirejesha ili kufikia matokeo bora ya utabiri wa kipande cha jibu katika QA kati ya lugha.

## 5.3 Matokeo ya XOR-Full

Kila mkondo wa kazi una vipengele vya tafsiri ya swali, urejeshaji wa kifungu, utoaji wa jibu, na tafsiri ya jibu. Kutoka kwenye Jedwali la 8, tunaona kwamba tafsiri ya mashine ya Google ikichanganywa na mDPR ndiyo yenye ufanisi zaidi. Hii inafuatwa na mkondo wa kazi unaochanganya tafsiri ya NLLB na mDPR.

## 6 Kazi Zinazohusiana

NLP ya Afrika. Sambamba na juhudi za kujumuisha lugha zenye rasilimali chache zaidi katika utafiti wa NLP (Costa-jussà et al., 2022; Ruder, 2020), mahitaji ya NLP yanayolenga lugha za Afrika, ambazo zinawakilisha zaidi ya 30% ya lugha zinazozungumzwa duniani (Ogueji et al., 2021) yanaongezeka. Hii imesababisha uundaji wa seti za data za lugha nyingi zinazopatikana kwa umma zinazolenga lugha za Afrika kwa aina mbalimbali za kazi za NLP kama vile uchambuzi wa hisia (Muhammad et al., 2023; Shode et al., 2022), utambuzi wa lugha (Adebara et al., 2022), uzalishaji wa data-kwa-maandishi (Gehrmann et al., 2022), uainishaji wa mada (Adelani et al., 2023; Hedderich et al., 2020), tafsiri ya mashine (Adelani et al., 2022a; Nekoto et al., 2020), na NER (Eiselen, 2016; Adelani et al., 2021, 2022b).

Seti za data za kazi za QA na Urejeshaji wa Taarifa pia zimeundwa. Hata hivyo, ni chache sana na zinahudumia lugha moja moja (Abedissa et al., 2023; Wanjawa et al., 2023) au kikundi kidogo cha lugha zinazozungumzwa katika nchi moja moja (Daniel et al., 2019; Zhang et al., 2022). Kwa kuzingatia idadi kubwa ya lugha zenye utofauti wa kiisimu na uhaba wa taarifa katika eneo hili, seti za data za lugha nyingi na kati ya lugha zinahimizwa ili kuchochea juhudi za utafiti. Kwa ufahamu wetu wote, hakuna seti za data za QA za lugha za Afrika za urejeshaji wazi kati ya lugha zinazopatikana kwa umma.

Ulinganisho na Rasilimali Nyingine. Seti za data za QA za lugha nyingi zimeweka msingi kwa modeli za lugha kujifunza kwa wakati mmoja katika lugha nyingi, huku ufahamu wa kusoma (Lewis et al., 2020) na seti nyingine za data za QA (Longpre et al., 2021; Clark et al., 2020) zikitumia kwa wingi vyanzo vya data vinavyopatikana kwa umma kama vile Wikipedia, SQUAD, na seti ya data ya Natural Questions. Ili kushughulikia uhaba wa taarifa wa vyanzo vya data vinavyotumiwa kwa kawaida kwa lugha zenye rasilimali chache, seti za data kati ya lugha (Liu et al., 2019; Asai et al., 2021) ziliibuka ambazo zinatafsiri kati ya lugha zenye rasilimali chache na lugha zenye rasilimali nyingi, hivyo kutoa ufikiaji wa dimbwi kubwa la utafutaji wa taarifa ambalo linapunguza sehemu ya maswali yasiyoweza kujibiwa. Licha ya juhudi hizi, hata hivyo, ujumuishaji wa lugha za Afrika unasalia kuwa nadra sana, kama inavyoonyeshwa katika Jedwali la 1, ambalo linalinganisha seti yetu ya data na seti nyingine za data za QA zinazohusiana kwa karibu. TyDi QA inaangazia Kiswahili kama lugha pekee ya Kiafrika kati ya lugha 11 inazoshughulikia.

## 7 Hitimisho

Katika kazi hii, tunachukua hatua kuelekea kuziba pengo la taarifa kati ya wazungumzaji asilia wa lugha nyingi za Afrika na kiasi kikubwa cha taarifa za kidijitali zinazopatikana kwenye wavuti kwa kuunda AFRIQA, seti ya kwanza ya data ya QA kati ya lugha ya utafutaji wa wazi inayolenga lugha za Afrika yenye maswali 12,000+. Tunatarajia kwamba AFRIQA itasaidia kuboresha upatikanaji wa taarifa muhimu kwa wazungumzaji wa lugha za Afrika. Kwa kutumia nguvu ya QA kati ya lugha, tunatumaini kuziba pengo la taarifa na kukuza utofauti wa lugha na ujumuishaji katika upatikanaji wa taarifa za kidijitali.

## Mapungufu

Utafiti wetu unalenga kutumia Wikipedia ya Kiingereza na Kifaransa kama msingi wa maarifa kwa ajili ya kuunda mifumo inayoweza kujibu maswali katika lugha 10 za Afrika. Ingawa Wikipedia ni chanzo kamili cha maarifa, haiakisi kwa usahihi jamii na tamaduni zote (Callahan and Herring, 2011). Kuna uelewa mdogo wa miktadha ya Kiafrika huku kukiwa na makala chache kiasi za Wikipedia zinazohusu maudhui yanayohusiana na Afrika. Hili linaweza kuweka kikomo uwezo wa mfumo wa QA kupata kwa usahihi majibu ya maswali yanayohusiana na mila, desturi, au huluki za Kiafrika. Pia, kwa kulenga Kiingereza na Kifaransa na lugha za mpito, tunaweza kuanzisha baadhi ya makosa au utata wa tafsiri ambao unaweza kuathiri utendaji wa mfumo wa QA.

Kushughulikia vikwazo hivi kunahitaji juhudi za pamoja za kuunda misingi ya maarifa iliyojanibishwa zaidi au kuboresha vyanzo vilivyopo kama vile Wikipedia kwa kusasisha au kuunda makala zinazoakisi utofauti na utajiri wa jamii za Kiafrika.

## Maelezo

∗ Mchango sawa.

1 Data inapatikana katika: https://github.com/masakhane-io/afriqa na https://huggingface.co/datasets/masakhane/afriqa

2 Maswali haya yanalenga kutafuta taarifa kwa kuwa yameandikwa bila kuona jibu, kama ilivyo kwa watumiaji halisi wa mifumo ya QA. Tunalinganisha hili na kazi ya ufahamu wa kusoma ambapo mwandishi wa swali huona kifungu cha jibu kabla ya kuandika swali; aina hii ya maswali huwa na mwingiliano wa juu wa msamiati na swali na huzua maswali ambayo huenda yasiwe na maslahi mapana.

3 https://www.wikipedia.org/

4 Uelewa wa kusoma unatofautiana na QA ya kutafuta taarifa kwa sababu waandishi wa maswali huona jibu kabla ya kuandika swali na hivyo hupima uelewa wa maandishi ya jibu badala ya uwezo wa jumla wa kutoa jibu sahihi.

5 Kifaransa hutumiwa sana katika maeneo ambako Fon na Wolof huzungumzwa, kwa hiyo huenda kukawa na uwezekano mkubwa zaidi wa kupata majibu katika Kifaransa kuliko katika lugha nyingine za mpito.

6 https://developers.google.com/custom-search/

7 Ona kwamba ingawa Google Translate inasaidia lugha 133, haijumuishi Bemba, Fon, wala Wolof.

8 Kuhusu matokeo ya utafutaji wa kumbuko tambuzi@k, tunadhani kuwa kuna kifungu kimoja tu cha dhahabu ingawa kuna uwezekano wa kifungu kingine kilichotafutwa kuwa na jibu.

9 https://huggingface.co/bert-base-multilingual-uncased

10 https://github.com/facebookresearch/DPR

## Marejeo

Tilahun Abedissa, Ricardo Usbeck, and Yaregal Assabie. 2023. Amqa: Amharic question answering dataset. arXiv preprint arXiv:2303.03290.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. Afrolid: A neural language identification tool for african languages. arXiv preprint arXiv:2210.11744.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Tatsuya Amano, Juan P González-Varo, and William J Sutherland. 2016. Languages are still a major barrier to global science. PLoS biology, 14(12):e2000933.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2020. On the cross-lingual transferability of monolingual representations. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4623–4637, Online. Association for Computational Linguistics.

Akari Asai, Jungo Kasai, Jonathan Clark, Kenton Lee, Eunsol Choi, and Hannaneh Hajishirzi. 2021. XOR QA: Cross-lingual open-retrieval question answering. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 547–564, Online. Association for Computational Linguistics.

Payal Bajaj, Daniel Campos, Nick Craswell, Li Deng, Jianfeng Gao, Xiaodong Liu, Rangan Majumder, Andrew McNamara, Bhaskar Mitra, Tri Nguyen, Mir Rosenberg, Xia Song, Alina Stoica, Saurabh Tiwary, and Tong Wang. 2018. MS MARCO: A Human Generated MAchine Reading COmprehension Dataset. arXiv:1611.09268v3.

Ewa S. Callahan and Susan C. Herring. 2011. Cultural bias in wikipedia content on famous persons. J. Am. Soc. Inf. Sci. Technol., 62(10):1899–1915.

Zhiyu Chen, Wenhu Chen, Charese Smiley, Sameena Shah, Iana Borova, Dylan Langdon, Reema Moussa, Matt Beane, Ting-Hao Huang, Bryan Routledge, and William Yang Wang. 2021. FinQA: A dataset of numerical reasoning over financial data. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 3697–3711, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jonathan H. Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. TyDi QA: A benchmark for information-seeking question answering in typologically diverse languages. Transactions of the Association for Computational Linguistics, 8:454–470.

Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Jeanne E Daniel, Willie Brink, Ryan Eloff, and Charles Copley. 2019. Towards automating healthcare question answering in a noisy multilingual low-resource setting. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 948–953.

Martin d'Hoffschmidt, Wacim Belblidia, Quentin Heinrich, Tom Brendlé, and Maxime Vidal. 2020. FQuAD: French question answering dataset. In Findings of the Association for Computational Linguistics:

EMNLP 2020, pages 1193–1208, Online. Association for Computational Linguistics.

Roald Eiselen. 2016. Government domain named entity recognition for south african languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348.

Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan A Botha, Michael Chavinda, Ankur Parikh, and Clara Rivera. 2022. Tata: A multilingual table-to-text dataset for african languages. arXiv preprint arXiv:2211.00142.

Michael A Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. arXiv preprint arXiv:2010.03179.

Mandar Joshi, Eunsol Choi, Daniel Weld, and Luke Zettlemoyer. 2017. TriviaQA: A large scale distantly supervised challenge dataset for reading comprehension. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1601–1611, Vancouver, Canada. Association for Computational Linguistics.

Vladimir Karpukhin, Barlas Oguz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, and Wen-tau Yih. 2020. Dense passage retrieval for open-domain question answering. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6769–6781, Online. Association for Computational Linguistics.

Tom Kwiatkowski, Jennimaria Palomaki, Olivia Redfield, Michael Collins, Ankur Parikh, Chris Alberti, Danielle Epstein, Illia Polosukhin, Jacob Devlin, Kenton Lee, et al. 2019. Natural questions: a benchmark for question answering research. Transactions of the Association for Computational Linguistics, 7:453–466.

Patrick Lewis, Barlas Oguz, Ruty Rinott, Sebastian Riedel, and Holger Schwenk. 2020. MLQA: Evaluating cross-lingual extractive question answering. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7315–7330, Online. Association for Computational Linguistics.

Jimmy Lin, Xueguang Ma, Sheng-Chieh Lin, JhengHong Yang, Ronak Pradeep, and Rodrigo Nogueira. 2021. Pyserini: A Python toolkit for reproducible information retrieval research with sparse and dense representations. In Proceedings of the 44th Annual International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR 2021), pages 2356–2362.

Jiahua Liu, Yankai Lin, Zhiyuan Liu, and Maosong Sun. 2019. XQA: A cross-lingual open-domain question answering dataset. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2358–2368, Florence, Italy. Association for Computational Linguistics.

Shayne Longpre, Yi Lu, and Joachim Daiber. 2021. MKQA: A linguistically diverse benchmark for multilingual open domain question answering. Transactions of the Association for Computational Linguistics, 9:1389–1406.

Jorge Martinez-Gil. 2021. A survey on legal question answering systems. arXiv preprint arXiv:2110.07333.

Todor Mihaylov, Peter Clark, Tushar Khot, and Ashish Sabharwal. 2018. Can a suit of armor conduct electricity? a new dataset for open book question answering. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2381–2391, Brussels, Belgium. Association for Computational Linguistics.

Timo Möller, Anthony Reina, Raghavan Jayakumar, and Malte Pietsch. 2020. COVID-QA: A question answering dataset for COVID-19. In Proceedings of the 1st Workshop on NLP for COVID-19 at ACL 2020, Online. Association for Computational Linguistics.

Hugo MP Morales, Murilo Guedes, Jennifer S Silva, and Adriano Massuda. 2021. Covid-19 in brazil—preliminary analysis of response supported by artificial intelligence in municipalities. Frontiers in Digital Health, 3:648585.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. arXiv preprint arXiv:2302.08956.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. SQuAD: 100,000+ Questions for Machine Comprehension of Text. arXiv e-prints, page arXiv:1606.05250.

Stephen Robertson and Hugo Zaragoza. 2009. The probabilistic relevance framework: Bm25 and beyond. Foundations and Trends in Information Retrieval, 3(4):333–389.

Sebastian Ruder. 2020. Why you should do nlp beyond english. Sebastian Ruder https://ruder. io/nlp-beyond-english.

Sebastian Ruder and Avirup Sil. 2021. Multi-domain multilingual question answering. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: Tutorial Abstracts, pages 17–21.

Maarten Sap, Vered Shwartz, Antoine Bosselut, Yejin Choi, and Dan Roth. 2020. Commonsense reasoning for natural language processing. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: Tutorial Abstracts, pages 27–33, Online. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, and Anna Feldman. 2022. yosm: A new yoruba sentiment corpus for movie reviews.

Manveer Singh Tamber, Ronak Pradeep, and Jimmy Lin. 2023. Pre-processing matters! improved wikipedia corpora for open-domain question answering. In 45th European Conference on Information Retrieval, ECIR 2023, page Forthcoming.

Barack W. Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen Mconyango, Lawrence Muchemi, and Edward Ombui. 2023. Kenswquad – a question answering dataset for swahili low resource language. ACM Trans. Asian Low-Resour. Lang. Inf. Process. Just Accepted.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2022. Making a miracl: Multilingual information retrieval across a continuum of languages.

## A Kutayarisha Vifungu vya Wikipedia

Wikipedia ni chaguo maarufu kama msingi wa maarifa kwa majaribio ya kujibu maswali (QA) ya urejeshaji-wazi, ambapo makala kwa kawaida hugawanywa katika vifungu vya urefu usiobadilika ambavyo vinaorodheshwa na kutumika kwa urejeshaji na ufahamu wa kusoma, kama inavyoonekana katika kazi za awali kama vile (Karpukhin et al., 2020; Asai et al., 2021). Hata hivyo, Tamber et al. (2023) walisisitiza kwamba kugawanya makala katika vifungu vilivyogawanyika na visivyounganishwa kunaweza kuathiri vibaya utendaji wa kazi inayofuata ya ufahamu wa kusoma. Badala yake, walipendekeza mbinu ya ugawaji wa dirisha linaloteleza ili kuunda vifungu kutoka kwa makala za Wikipedia. Kwa kufuata mbinu hii, tulitumia mkabala uleule kuunda vifungu kwa ajili ya majaribio yetu ya kujibu maswali kati ya lugha.

Ili kuunda vifungu vyetu, tulipakua nakala kamili za Wikipedia za tarehe 01 Mei 2022, kwa Wikipedia ya Kiingereza na tarehe 20 Aprili 2022, kwa Wikipedia ya Kifaransa. Kisha tukatumia mkabala wa dirisha linaloteleza ili kuzalisha vifungu vya urefu usiobadilika wa vipashio msingi 100 kila kimoja kutoka kwenye nakala kamili hizi. Vifungu hivi vinatumika kama msingi wetu wa maarifa kwa ajili ya urejeshaji na uchimbaji wa sehemu ya jibu. Kwa kutumia mkabala wa ugawaji wa dirisha linaloteleza kuunda vifungu vya Wikipedia, tunalenga kuboresha utendaji wa kazi inayofuata ya ufahamu wa kusoma. Vifungu vya urefu usiobadilika huwezesha uwekaji faharasa na urejeshaji bora wa taarifa muhimu kwa swali fulani huku vikipunguza athari za taarifa zilizotengana na kugawanyika ambazo zinaweza kutokea wakati wa kugawanya makala kiholela.

## B Maelezo ya Mafunzo na Tathmini

## B.1 Msomaji wa mDPR:

Tunafunza modeli ya msomaji ya DPR ya lugha nyingi kwa kutumia bert-base-multilingual-uncased iliyofunzwa awali kama uti wa mgongo wa modeli. Modeli ilifunzwa kutabiri kipande sahihi cha jibu kwa swali kutokana na seti ya vifungu vinavyohusika. Tulifunza modeli yetu kwa kutumia matokeo ya kirejeshi cha DPR kwenye seti ya mafunzo na seti ya maendeleo ya Natural questions na kutathmini kwenye seti ya majaribio ya AFRIQA kwa namna ya zero-shot. Modeli ilifunzwa kwenye GPU 4 za Nvidia A6000 zenye ukubwa wa kundi wa 16 na hatua 2 za mkusanyiko wa gradient. Tulitumia kiwango cha awali cha kujifunza cha 5e-5 na hatua 500 za kupasha joto. Orodha kamili ya vigezo vya juu vya mafunzo inaweza kupatikana katika Jedwali 9.

p13-01.png

Jedwali 9: Mipangilio ya Mafunzo ya Msomaji wa DPR

## B.2 AfroXLM-R Reader

Ili kutoa vipande vya majibu kutoka kwenye vifungu vya dhahabu, tunafunza modeli za usomaji wa kutoa kwenye seti ya mafunzo ya Squad 2.0 (Rajpurkar et al., 2016) na fQuad (d'Hoffschmidt et al., 2020) kwa kutumia AfroXLM-R kama uti wa mgongo. Tulitathmini modeli kwenye maswali ya jaribio na vifungu vya dhahabu vilivyofafanuliwa. Modeli zilifunzwa kwa epoka 5 kwa kutumia kiwango cha ujifunzaji kisichobadilika cha 3e-5 na ukubwa wa kundi wa 16 kwenye GPU moja ya A100 Nvidia.

## B.3 mT5 Reader

Tuliboresha Transformer ya maandishi-kwa-maandishi ya lugha nyingi iliyofunzwa awali (mT5) (Xue et al., 2020) kwenye seti ya data ya Squad 2.0 (Rajpurkar et al., 2016) ili kuzalisha majibu kutoka kwenye vifungu vya dhahabu. Tulifunza modeli kwa epoka 5 kwa kiwango cha ujifunzaji cha 3e-5 na ukubwa wa kundi wa 32 kwenye GPU moja ya A100 Nvidia.

## C Alama za BLEU za Tafsiri ya Mashine

Jedwali la 10 linaonyesha alama za BLEU za mifumo tofauti ya tafsiri kwenye seti ya majaribio ya AFRIQA, ikitathminiwa dhidi ya maswali yaliyotafsiriwa na binadamu. Google Translate hufanya vizuri zaidi kwenye lugha inazounga mkono huku NLLB 1.3B ikifikia utendaji duni kidogo kwa ufunikaji mpana wa lugha.

## D majaribio ya ziada

## D.1 Usahihi wa Urejeshaji wa 20/100 Bora

Tunawasilisha matokeo ya usahihi wa kirejeshaji 20 bora katika Jedwali 11.

Hii inaangazia zaidi athari inayofuata ya ubora wa tafsiri kwenye ufanisi wa kirejeshaji huku tafsiri za binadamu zikionyesha usahihi bora kuliko mifumo mingine ya tafsiri ya mashine.

p14-01.png

Jedwali 10: Alama za BLEU za Tafsiri: Alama ya BLEU ya baadhi ya mifumo ya tafsiri kwenye seti ya majaribio kwa ajili ya kazi ya tafsiri ya jibu. Kumbuka kuwa Google Translate bado haipatikani katika lugha zote, kutokana na hali yao ya kuwa na rasilimali chache sana.

## D.2 Matokeo ya XOR-Full

Jedwali 12 linawasilisha Usahihi wa Kulinganisha Kamili na alama za BLEU za kazi ya XOR-Full. Jedwali lina matokeo ya kazi za mkondo wa chini ya mikondo tofauti ya kutafsiri–kurejesha ili kutoa kipande cha jibu na kukitafsiri tena katika lugha ileile kama swali.

## E Muhtasari wa Sifa za Kiisimu za Lugha

Katika Jedwali la 13, tunatoa uchanganuzi uliopangwa wa tipolojia, miundo ya kisarufi, na fonolojia ya lugha 10 katika AFRIQA.

p15-01.png

Jedwali 11: Kumbuko tambuzi @20/100: Jedwali hili linawasilisha matokeo ya kumbuko tambuzi @20/100 kwa aina tofauti za tafsiri kwenye seti ya majaribio ya AFRIQA. Hii inaonyesha asilimia ya vifungu 20/100 vya juu vilivyorejeshwa ambavyo vina jibu. Urejeshaji wa lugha mtambuka unaruka hatua ya tafsiri

p15-02.png

Jedwali 12: Matokeo ya XOR-Full

p16-01.png

Jedwali 13: Sifa za Kiisimu za Lugha: Jedwali hili linatoa uchanganuzi wa tipolojia, miundo ya kisarufi, na fonolojia ya lugha 10 katika AFRIQA
