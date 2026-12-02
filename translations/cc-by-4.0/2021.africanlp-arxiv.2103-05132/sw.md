> Machine translation (sw) of "AfriVEC: Word Embedding Models for African Languages. Case Study of Fon and Nobiin" by Bonaventure F. P. Dossou, Mohammed Sabry, https://arxiv.org/abs/2103.05132, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriVEC: Miundo ya Upachikaji wa Maneno kwa Lugha za Afrika. Uchunguzi Kifani wa Fon na Nobiin

Bonaventure F. P. Dossou, Mohammed Sabry

**Taasisi**  
Bonaventure F. P. Dossou  
Jacobs University Bremen  
Mohammed Sabry  
University of Khartoum  
  


## Muhtasari

Kutoka Word2Vec hadi GloVe, mifano ya upachikaji wa maneno vimekuwa na nafasi muhimu katika matokeo bora kabisa ya sasa yaliyopatikana katika uchakataji wa lugha asilia. Iliyobuniwa kutoa uwakilishi wa vekta wenye maana na wa kipekee wa maneno na vitu, mifano hiyo imethibitisha kutoa mifanano kwa ufanisi na kuweka uhusiano unaoakisi maana ya semantiki na muktadha kati ya maneno na vitu. Lugha za Kiafrika, zinazowakilisha zaidi ya asilimia 31 ya lugha zisemwazo ulimwenguni pote, hivi karibuni zimefanyiwa utafiti mwingi. Hata hivyo, kwa kadiri ya ufahamu wetu, kwa sasa kuna mifano michache sana hadi hakuna kabisa ya upachikaji wa maneno kwa maneno na vitu vya lugha hizo, na hakuna hata moja kwa lugha zinazochunguzwa katika makala hii. Baada ya kuelezea utendaji wa upachikaji wa GloVe, Word2Vec, na Poincaré, tunajenga mifano ya upachikaji wa maneno ya Word2Vec na Poincaré kwa Fon na Nobiin, ambayo inaonyesha matokeo yenye matumaini. Tutachunguza uwezekano wa kutumia ujifunzaji hamishi kati ya mifano hii kama kiashiria cha Lugha za Afrika kushiriki pamoja katika kupunguza uhaba wa rasilimali zao, na kujaribu kutoa tafsiri za lugha na kijamii za matokeo yetu. Mchango wetu mkuu ni kuamsha shauku zaidi katika kuunda miundo ya upachikaji wa maneno inayofaa kwa lugha za Afrika, iliyo tayari kwa matumizi, na inayoweza kuboresha kwa kiasi kikubwa utendaji wa kazi za uchakataji wa lugha asilia zinazofuata kwenye lugha hizo. Hifadhi rasmi na utekelezaji ni katika: https://github.com/bonaventuredossou/afrivec

## 1 Utangulizi

Miundo ya Upachikaji wa Maneno ni muhimu sana katika kazi za kufuata za Uchakataji wa Lugha Asilia na imepata matumizi ya kisasa kwa kutumia mifumo ya kujifunza kama vile kujifunza kwa sifuri (Xian et al., 2017), ikishughulikia matatizo ya uwakilishi wa lebo katika kazi za uainishaji wa picha na maandishi (Norouzi et al., 2014; Sappadla et al., 2016). Hilo hufanya iwe muhimu sana kufikiria kwa ajili ya utafiti wa kisayansi kuhusu Lugha za Afrika, kwa sababu ya uhaba wa rasilimali za data. Kote katika makala hii, mchango wetu mkuu ni kutoa miongozo ya usanifishaji na tathmini kwa utafiti wowote katika uwanja huu, kupitia mbinu na majaribio yetu.

Fon, na Nobiin ni lugha mbili za asili za Afrika (ALs) zilizochaguliwa kwa utafiti huu. Lugha ya Fon ni lugha ya asili ya Jamhuri ya Benin, inayozungumzwa kwa wastani na watu zaidi ya milioni 2.2 nchini Benin, Nigeria, na Togo. Nobiin ni lugha asili ya Kaskazini mwa Sudan na Kusini mwa Misri, inayozungumzwa kwa wastani na watu milioni moja. Lugha zote mbili zinatia ndani tamaduni mbalimbali kwa kuwa wasemaji wanatoka Afrika Magharibi na Kaskazini.

Alfabeti ya Fon inategemea alfabeti ya Kilatini, ikiwa na nyongeza ya herufi ɔ, ɗ, ɛ, na digrafu gb, hw, kp, ny, na xw. Kuna fonimu 10 za vokali katika Fon: 6 husemekana kuwa zimefungwa [i, u, ĩ, ũ], na 4 husemekana kuwa zimefunguliwa [ɛ, ɔ, a, ã]. Kuna konsonanti 22 (m, b, n, ɗ, p, t, d, c, j, k, g, kp, gb, f, v, s, z, x, h, xw, hw, w).

Alfabeti ya Nobiin inategemea hasa alfabeti ya Kigiriki pamoja na baadhi ya herufi za Kimeroti, lakini katika rasilimali nyingi na matumizi ya kisasa ya lugha hiyo, hutumia mfumo ufuatao wa herufi 28: kuna vokali 10: 5 ni wazi: (a, e, i, o, u) na 5 zimefungwa: (â, ê, î, ô, û). Kuna konsonanti 18: (b, d, f, g, h, j, k, m, n, r, s, t, w, y, sh, ch, gn, ġ).

Uundaji wa kielelezo wa Upachikaji wa Maneno (WE) ni mkabala unaotoa uwakilishi mnene wa vekta wa maneno na kunasa kitu kuhusu maana yake. Lengo la mbinu za upachikaji ni kupanga vitu vya alama (maneno, huluki, dhana n.k.) kwa njia ambayo mfanano wao katika nafasi ya upachikaji unaakisi mifanano yao ya semantiki au utendaji. Mifano za WEs ni uboreshaji wa uigaji wa mfuko wa maneno (BOW) wa kawaida unaoegemea takwimu kama idadi ya maneno na masafa ili kuunda vekta kubwa zisizojaa, zinazoelezea hati lakini sio maana ya maneno.

WEs hufanya kazi kwa kutumia algoriti kufunza seti ya vekta za urefu usiobadilika, zenye thamani endelevu na mnene kulingana na korasi kubwa ya maandishi. Kila neno linawakilishwa na nukta katika nafasi ya upachikaji na nukta hizi hujifunza na kuhama kulingana na maneno yanayozunguka neno lengwa. Matumizi yao makubwa katika uwakilishi wa maandishi ni mojawapo ya mbinu muhimu ambazo zimesababisha mafanikio makubwa katika nyanja nyingi za uchakataji wa lugha asilia kama vile tafsiri ya mashine, na utambuzi wa entiti zilizotajwa, kutaja baadhi tu. WEs maarufu zaidi ni GloVe (Pennington et al., 2014), Word2Vec (Mikolov et al., 2013), na Poincaré Embeddings (Nickel na Kiela, 2017).

Zaidi ya hayo, tungependa pia kuangazia upachikaji wa BERT (Devlin et al., 2018) kutoka Transformers, ambao unapatikana kila mahali sasa katika uchakataji wa lugha asilia, na umeboresha utendaji wa mifumo. Hata hivyo, usanifu unaotegemea transfoma unahitaji nguvu kubwa ya kompyuta na data, na kwa hiyo huenda usifae kwa seti ndogo za data (ambayo ndiyo hali katika makala ya sasa) au kwa watafiti ambao hawana ufikiaji wa GPU, wakati word2vec na Poincare na GloVe havihitaji gharama kubwa za kikompyuta.

## 2 Upachikaji wa Maneno: Kazi Zinazohusiana

## 2.1 GloVe

GloVe, au Global Vectors for Word Representation, ni mbinu ya kunasa maana ya upachikaji wa neno moja kuelekea korasi (seti ya nyaraka - nyaraka ni sentensi). Mtindo wa GloVe hufunza kwenye hesabu za kutokea pamoja kimataifa za maneno na hufanya matumizi ya kutosha ya takwimu kwa kupunguza kosa la miraba midogo kabisa. Hii hutoa nafasi ya vekta ya maneno yenye muundo wa ndani unaofaa, ambayo huhifadhi kwa kutosha mfanano wa maneno kwa umbali wa vekta. Uwezekano kwamba neno katika faharasa aliyopewa t′ hutokea katika muktadha wa neno t hufafanuliwa kama:

p02-01.png

ambapo A ni matrix ya mwingiliano wa maneno. Kila ingizo la A ni idadi ya mara ambazo neno t′ hutokea katika muktadha wa neno t. Kazi F, inayochora habari kuhusu uwiano wa matukio kati ya vekta mbili, imefafanuliwa kama:

p02-02.png

ambapo v<sub>t</sub>, vt′ ni vekta za maneno zenye viashiria t na t′, na v̂k ni vekta ya muktadho yenye kiashiria k. Hoja za kushoto za F ni vekta na upande wa kulia ni skala. Kwa kuwa F inaweza kuchukuliwa kama utendakazi changamano ulio na vigezo kama mtandao wa neva kwa mfano, kufanya hivyo kungepotosha muundo wa mstari tunajaribu kufafanua. Ili kuepuka suala hili, tunaweza kwanza kuchukua zao la nukta la hoja, kuzuia F kutoka kuchanganya vipimo vya vekta katika njia zisizohitajika. Mlinganyo (2) unakuwa:

p02-03.png

Kwa kuwa katika matriksi ya kutokea pamoja kwa maneno, tofauti kati ya maneno ya muktadha na maneno ya kawaida ni ya kichaguo, uwiano wa uwezekano hubadilishwa na mlinganyo (3) unakuwa:

p02-04.png

Katika makala ya awali, Pennington et al. (2014) waliweka mlinganyo (5) na kuutatua kwa F ikiwa kazi ya kipeo:

p02-05.png

Suluhisho la mwisho la mlingano huo (5) ni:

p02-06.png

ambapo b<sub>t</sub> na b̂k ni upendeleo husika kwa v<sub>t</sub> na v̂k, aliongeza kurejesha ulinganifu.

Hatimaye, kazi ya upotevu inayopunguzwa ni hivyo kazi ya regresheni ya mstari iliyofafanuliwa kama:

p02-07.png

ambapo V ni ukubwa wa istilahi za WE. f(A<sub>tt</sub>′) ni utendakazi uliobainishwa mapema wa uzito, ambao unapaswa kuwa endelevu, usioongezeka na mdogo kwa thamani kubwa za hoja. Bila shaka, kuna kazi nyingi sana ambazo zingeweza kutengenezwa ili kutosheleza kanuni hizo. Waandishi Pennington et al. (2014) walitumia kazi f iliyobainishwa kama:

p02-08.png

## 2.2 Word2Vec

Kuna aina 3 tofauti za kujifunza vigezo Word2Vec, na wote wao ni msingi wa mifano ya mtandao wa neva (Mikolov et al., 2013).

## 2.2.1 Muktadha wa Neno Moja

Njia hii inajulikana kama Continuous Bag-Of-Word (CBOW). Kauli mkuu ni kuzingatia neno moja kwa muktadha mmoja yaani tunapaswa kutabiri neno moja tukipewa neno moja tu. Ingizo la mtandao wa neva katika muktadha huu ni vekta iliyosimbwa kwa one-hot ya ukubwa (V,) ikifuatiwa na tabaka lililofichika la ukubwa N lenye matriksi ya uzito wa tabaka lililofichika la ingizo W ya ukubwa V×N, na matriksi ya uzito wa tabaka la pato W' ya ukubwa N×V, yenye kazi ya uamuzi ya softmax. Lengo hapa ni kuhesabu kama uwezekano, uwakilishi wa vekta wa neno lenye faharasa i:

p03-01.png

Acha a iwe vekta yetu ya pembejeo iliyojazwa sifuri, na 1 moja katika nafasi t. Vekta iliyofichwa h hukokotolewa kwa fomula iliyo hapa chini:

p03-02.png

ambapo z ni vekta ya pato ya neno w. Tunaweza kuangalia h kama «vekta ya ingizo» ya neno a. Katika hatua inayofuata, tunachukua vekta h na kutumia zao la matriki linalofanana na lile la awali:

p03-03.png

ambapo z′ ni vekta ya pato ya neno w<sub>j</sub> na. Zidisho hili hufanywa kwa kila ingizo o lenye faharasa j. Softmax activation inafafanuliwa kama ifuatavyo:

p03-04.png

## 2.2.2 Maneno mengi katika muktadha

Dhana ya Muktadha wa Maneno Mengi inafanana sana na dhana ya CBOW. Tofauti pekee ni kwamba tunataka kunasa uhusiano kati ya neno letu lengo na maneno mengine kutoka korasi. Usambazaji wa uwezekano kisha hufafanuliwa kama:

p03-05.png

zilizopatikana kwa kubadilisha utendaji wa tabaka lililofichika kuwa:

p03-06.png

Kazi ya uboreshaji inakuwa kisha:

p03-07.png

## 2.2.3 Mfano wa Skip-Gram

Mtindo wa Skip-Gram ni kinyume cha Mtindo wa Neno-Nyingi: kazi ni kutabiri maneno ya muktadha yaliyo na neno moja la lengo kwenye pembejeo. Mchakato wa Skip-Gram ni mchakato wa kinyume cha muktadha wa maneno mengi (Mikolov et al., 2013). Kazi ya uboreshaji kisha hufafanuliwa kama ifuatavyo:

p03-08.png

-c na c ni mipaka ya dirisha la muktadha na w<sub>t</sub> ni neno lililo kwenye faharasa t. T ni jumla ya idadi ya maneno katika istilahi. Vekta iliyofichwa h inakokotolewa kwa njia ileile kama katika hali ya CBOW na Muktadha wa Maneno Mengi. Tabaka la pato hukokotolewa kwa:

p03-09.png

na utendaji huo unaelezwa kama ifuatavyo:

p03-10.png

## 2.3 Upachikaji wa Poincaré

Mtazamo wa Poincaré Embeddings hutumia jiometri ya hyperbolic kukamata utata wa ngazi (Ravasz na Barabási, 2003) na mali za maneno ambayo hayawezi kukamatwa moja kwa moja katika nafasi ya Euclidean. Kuna hitaji la kutumia aina hii ya jiometri pamoja na tufe la Poincaré ili kushika ukweli kwamba umbali kutoka kwenye mzizi wa mti hadi majani yake huongezeka kwa kasi ya kipeo na kila mtoto mpya, na jiometri ya hyperbolic inaweza kuwakilisha sifa hii. Jiometri ya hyperbolic huchunguza nafasi zisizo-Euclidean zenye mzingo hasi thabiti. Axiomu zake kuu 2 na nadharia ni:

Kwa kila mstari a na kwa kila nukta p ̸∈ a, kuna angalau mistari miwili tofauti sambamba inayopita kupitia p.

pembetatu zote zina jumla ya pembe chini ya digrii 180.

Kwa nafasi ya hyperbolic yenye vipimo 2, eneo s na urefu l wa duara hukua kwa kasi ya kipeo. Zinafafanuliwa kwa fomula zifuatazo:

p03-11.png

ambapo r inawakilisha nusu kipenyo. Tufe la Poincaré linafafanuliwa kisha kama:

p03-12.png

Kipimo cha umbali kati ya WE 2 t na t′ kimefafanuliwa kama:

p03-13.png

Nickel na Kiela (2017) walidai kuwa, kipimo hiki kinaruhusu si tu kufyonza kwa ufanisi mfanano kati ya WE mbili bali pia hufanya iwezekane kudumisha mpangilio wao (kupitia kanuni yao).

Kazi za upachikaji wa maneno zinazohusiana na Lugha za Afrika: Kuhusu hili, uchunguzi mdogo sana umefanywa, kwa ufahamu wetu bora. Hata hivyo, inafaa kutaja kazi ya Alabi et al. (2019) ambayo ilianzisha upachikaji mkubwa na wa kuponya kwa Yoruba na Twi, lugha mbili nyingine za Afrika zenye rasilimali chache. Upachikaji wa maneno wa kimuktadha uliopatikana umetumika kutathmini BERT ya lugha nyingi katika kazi ya utambuzi wa entiti zilizotajwa. Kwa njia nyingine, van der Westhuizen na Niesler (2017) ingawa katika korasi ndogo sana ya maandishi ya mtandao ya lugha moja ya Kiingereza, walichunguza matumizi ya upachikaji wa maneno katika usanisi wa bigramu za kubadili msimbo wa lugha za isiZulu hadi Kiingereza zilizotumiwa kuongeza data chache za mafunzo ya mfano wa lugha.

## 3 Uundaji wa Upachikaji wetu wa Maneno: Uchunguzi wa Kisa wa Lugha za Fon na Nobiin

## 3.1 Uwekaji katika Muktadha

Uchunguzi katika modeli ya Word2Vec ya Google unaweza kuturuhusu kufafanua malkia kama ifuatavyo: malkia = (mfalme − mwanamume) + mwanamke. Mwanamke na Mwanaume ni jinsia, huku malkia na mfalme wakiweza kuitwa kama vyeo. Hata hivyo, mlinganisho huu, unatoa uwakilishi wa maana na wa kipekee kwa neno malkia, na kufanana kwake na maneno ya mfalme, mwanamume na mwanamke.

Katika muktadha wa Lugha za Asili (ALs), kwa maarifa yetu bora, hakuna mifano kama hiyo inayoweza kushika uhusiano wa kiwango cha juu kati ya maneno na vitu. Alabi et al. (2019) pia walisisitiza ugumu wa tathmini kwenye lugha zenye rasilimali chache, wa usanifu kadhaa unaoweza kujifunza uwakilishi wa kisemantiki kutoka kwa data isiyofafanuliwa, unaofaa zaidi kwa lugha zenye rasilimali nyingi, ambazo zina mchanganyiko wa kazi na seti za majaribio za kutathmini.

Kwa ujumla, ukosefu huu wa utafiti unakuja pamoja na upungufu wa data na utajiri wa kimorfolojia wa Lugha za Afrika (ALs). Utafiti mwingi, ikiwa ni pamoja na (Orife, 2018; Dossou na Emezue, 2020), kuhusu njia ya kushughulikia data ya maandishi ya lugha za Afrika, umethibitisha umuhimu wa alama za sauti katika kazi ngumu ya kuunda mifumo yenye ufanisi na imara ya tafsiri ya mashine ya neva na zana za Usindikaji wa Lugha Asilia (NLP) kwa ALs. Kwa hiyo, wakati wa usindikaji wa awali wa data iliyotumika kwa utafiti huu, tulihakikisha kuwa tunahifadhi alama za kidiakritiki za maneno, ili tusipoteze taarifa yoyote yenye maana.

Tunalenga kuchunguza uwezekano wa kuunda mifano sahihi ya upachikaji wa maneno kwa ajili ya uwakilishi bora na wenye maana zaidi wa maneno na vitu vya ALs; mifano inayoweza kushika uhusiano wa kipekee kati ya maneno ya lugha moja. Zaidi ya hayo, matokeo ya kazi yetu, yanaweza kuwa juhudi za kuunda au kuboresha mifano ya Utambuzi wa Huluki Zenye Majina (NER) kwa ALs. Kwa kila moja ya lugha zilizochaguliwa (Fon na Nobiin), tulijaribu yafuatayo:

p04-01.png

Picha 1: Uonyeshaji wa Nafasi ya Upachikaji wa Fon Word2Vec

unda muundo wa upachikaji wa word2vec, na ujaribu uwezo wake wa kuanzisha uhusiano au mfanano kati ya maneno.

jenga mfano wa Poincaré WE na uutumie kutabiri aina za vitu.

Ili kuendeleza uwezo wa kurudishwa, na pia uboreshaji zaidi pamoja na matumizi ya matokeo yetu katika shughuli za NLP kwenye ALs. Seti za data na msimbo chanzo wa mifano zitawekwa wazi, na michango inakaribishwa.

## 3.2 Mifano ya Upachikaji wa Word2Vec ya Fon na Nobiin

Ili kuchunguza jinsi usanifu wa mfano wa Word2Vec unavyoweza kutoa uwakilishi wa vekta wa maneno ya seti yetu ya data, pamoja na kuanzisha uhusiano kati yao, tulitengeneza mfano msingi wa upachikaji wa Word2Vec kwa kutumia maktaba gensim. Katika muktadha wetu, tulitumia CBOW kama algoriti ya mafunzo, ambayo ni Mfano wa Lugha wa Mtandao wa Neva wa mbele, ambapo tabaka lililofichwa lisilo la mstari limeondolewa na tabaka la makadirio linashirikiwa kwa maneno yote. Hilo lahakikisha kwamba uwakilishi unaosambazwa kwa mfululizo wa maneno katika muktadha wayo mbalimbali unatumiwa.

## 3.2.1 Word2Vec kwa Fon

Kwa Fon, kama pointi ya kuanzia, tulichagua kuzingatia eneo la familia (muktadha) ambapo maneno ni baba, mama, dada, kaka, mwana, binti. Kutoka kwenye seti ya data ya FFR yenye maneno sambamba (Dossou na Emezue, 2020; Dossou et al., 2021), tulichuja na kutoa, na tulisafisha kwa mkono sentensi za Fon zilizobeba maneno muhimu yaliyotajwa hapo juu. Seti ya data iliyotokea ina sentensi 739, kwa wastani wa maneno 8 kwa kila sentensi. Vigezo vifuatavyo vimeatumika kuunda na kufunza modeli ya Word2Vec kwa Fon:

p05-01.png

Kielelezo 2: Taswira ya Nafasi ya Upachikaji ya Word2Vec ya Nobiin

size: idadi ya vipimo vya upachikaji, imewekwa kuwa 100.

min_count: idadi ya chini ya maneno ya kuzingatia wakati wa kufunza mfano, imewekwa kuwa 5.

α: kiwango cha kujifunza kilichowekwa kuwa 0.5.

window: umbali wa juu zaidi kati ya neno lengwa na maneno yanayozunguka neno lengwa, uliowekwa kuwa 5.

workers: idadi ya nyuzi za kutumia wakati wa mafunzo, imewekwa kuwa 3.

sg: algoriti ya mafunzo; 0 kwa CBOW.

Mnyororo wa msimbo wa chanzo umehamasishwa kutoka «Chapter 11: The Word Embedding Model» kutoka (Brownlee, 2017).

Kielelezo cha 1, kinaonyesha taswira ya Nafasi ya Upachikaji wa Maneno ya Kifon. Tunaweza kuona kwamba maneno kama tɔ (baba) yanakusanyika karibu na fofó (kaka mkubwa). Tunaweza pia kuona neno fofó (kaka mkubwa) linakusanyika karibu na sunnu (mvulana, mwanamume), huku neno yɔnnúvi (msichana, msichana mdogo) linakusanyika karibu na nɔ (mama). Tulitumia Word2Vec ya Kifon kupata maneno yanayofanana zaidi kutokana na marejeleo chanya (tazama Jedwali 1).

Kikwazo kimoja cha Word2Vec ni kuwa umefungwa kwenye msamiati wa korasi za ingizo. Hii inafanya mfano, katika hali ya korasi ndogo sana, huathiriwa sana na maneno yaliyo nje ya msamiati, kwa sababu uwakilishi unaofanana hauwezi kupatikana au kutolewa.

p05-03.png

Kielelezo 3: Grafu ya Daraja ya Poincare ya Fon/Nobiin yenye upindo hasi usiobadilika c = 10

p05-04.png

Kielelezo 4: Grafu ya Daraja ya Poincare ya Fon yenye upindo hasi usiobadilika c = 15

Hata hivyo, mifano hii inaonyesha kwamba mtindo huu unaweza kulinganisha maneno kati yao wenyewe kwa kuzingatia muktadha wao. Hili linathibitisha dhana na umuhimu wa kujenga vielelezo vya upachikaji wa maneno kwa maneno na huluki za lugha za Kiafrika, ambavyo vinaweza kurahisisha kazi za NLP juu yake.

## 3.2.2 Word2Vec kwa ajili ya Nobiin

Kuhusu Nobiin, tunalenga muktadha wa maisha ya kila siku ya wanafamilia, jambo ambalo kwa kiwango fulani huakisi utamaduni katika maeneo ya kijiografia ya lugha hii. Seti yetu ya data ina takriban sentensi 40, zenye maneno 7-50 kwa kila sentensi, zikiakisi muktadho wa maisha ya kila siku ya watu wa Nobiin. Tunatumia word2Vec na hyperparameta zifuatazo:

p06-01.png

Jedwali 1: Mifano ya uwakilishi unaofanana zaidi katika nafasi ya upachikaji wa Fon word2vec, ikipewa kama ingizo, marejeleo chanya.

size: idadi ya vipimo vya upachikaji, imewekwa kuwa 200.

min_count: idadi ya chini ya maneno ya kuzingatia wakati wa kufunza mfano, imewekwa kuwa 1.

α: kiwango cha kujifunza kilichowekwa kuwa 0.025.

window: umbali wa juu kati ya neno lengwa na maneno yanayozunguka neno lengwa, uliowekwa kuwa 15.

workers: idadi ya nyuzi za kutumia wakati wa mafunzo, imewekwa kuwa 3.

sg: algoriti ya mafunzo; 0 kwa CBOW.

Picha ya 2, inaonyesha jinsi mfano huo unavyowakilisha uhusiano kati ya maneno mbalimbali pamoja na muktadha wake. Kama tunavyoweza kuona, maneno (abô, anên, annenga, annessi) ambayo kwa mtiririko huo yanafafanuliwa kama (baba, mama, kaka, dada) yamekusanyika karibu na kila mmoja pamoja na maneno (Hassan, Umar, Nabra, Munâ) ambayo pia ni majina ya watu. Pia tunaona kuwa maneno kama (shây, fatûr) yaliyotafsiriwa kwa mtiririko huo kama (chai, chakula cha asubuhi), yakiwa karibu sana na kila mmoja, na maneno kama (tâjir, girish, dukkân) yanayowakilisha (mwuzaji, pesa, duka kubwa) pia yamekusanyika karibu. Neno hili pia linatumika kwa maneno mengine kama (semâ, masha, unatti, winji) maana yake ni (mbingu, jua, mwezi, nyota).

## 4 Mifano ya Upachikaji wa Poincaré wa Fon na Nobiin

Tulitumia pia genism kutekeleza Upachikaji wa Poincaré. Ili kutathmini mfano, tulitumia vigezo vifuatavyo: mean_rank (MR), na Mean Average Precision (MAP). Tathmini hufanywa katika ngazi mbili:

ujenzi upya ambao unafafanuliwa kama uwezo wa data iliyotazamwa kujijenga upya kutoka kwenye upachikaji. Nickel na Kiela (2017) waliielezea kama kipimo cha kutathmini uwezo wa uwakilishi wa mfano.

utabiri wa viungo ili kupima utendaji wa ujumuishaji.

Pia, marekebisho yafuatayo yamefanywa kwenye msimbo wa chanzo wa mfano:

parameta encoding = "utf-8" imeongezwa kama parameta kwa kifaa cha kusoma csv, kinachotumika kwa usomaji wa faili za Utabiri wa Kiungo na Ujenzi Upya, ili kukisaidia kushughulikia alama za matamshi (herufi zisizo za ascii).

kazi find_matching_terms() ili kuweka uwezekano bora katika istilahi ya mfano karibu na neno la ingizo, badala ya kuzingatia tu maneno ya istilahi yanayoanza kwa neno la ingizo (kama katika chanzo cha msimbo asilia), jambo linalosababisha hitilafu ya KeyError.

Pull requests zimewasilishwa kwenye hazina rasmi, na hazina yenye toleo jipya pia imeundwa. Mfano uliosasishwa wa Poincaré unapatikana hapa: https://github.com/bonaventuredossou/poincare_glove/blob/patch-3/gensim/models/poincare.py.

## 4.1 Mfano wa Upachikaji wa Poincaré kwa Fon

Tunatekeleza Upachikaji wa Poincaré wa Fon kwenye seti ya data ya majina (wavulana, wasichana au majina ya mchanganyiko), miji ya Benin, sehemu za mwili, na sehemu za tarehe (miezi ya mwaka, siku za juma). Majina mchanganyiko yanawakilisha majina ambayo yanaweza kuhusishwa na wavulana na wasichana wote. Seti ya data inajumuisha uhusiano mmoja wa kipekee kati ya vitu viwili tofauti kwenye kila mstari kufuatana na muundo wa HyperLex (Vulić et al., 2016), na ina sampuli 642 za data. Seti ya data imegawanywa katika mafunzo (sampuli 572), uthibitishaji (sampuli 25) na majaribio (sampuli 45). Pamoja na seti ya data ya mafunzo, tuna majina 218 ya wavulana, majina 192 ya wasichana, majina 67 ya mchanganyiko, miji 43 ya Benin, miezi 12 ya mwaka na siku 7 za wiki. Taarifa zote na uingizaji wa data wa kila kitu, zimekusanywa kutoka kwenye tovuti za nje, na kutoka kwa ukusanyaji wa data kupitia umma kwa kutumia Google Form Surveys. Ili kuweza kuona na kufasiri kwa urahisi na kwa kueleweka vizuri, kwanza tulizoeza vielelezo vya Fon Poincaré vyenye ukubwa wa nafasi ya upachikaji uliowekwa kuwa 2. Tunaamini kwamba dhana hiyo bado ingeweza kutumiwa kwa vipimo vya juu zaidi ambavyo hata hivyo havingekuwa na uelewevu na uwezo wa kufasiri mambo. Tulijaribu pia mipindo hasi tofauti isiyobadilika (10, 15). Mifano yote imefunzwa kwa epoki 2000. Kielelezo 3 na 4 vinaonyesha nafasi tofauti za upachikaji kulingana na thamani ya upindo hasi usiobadilika. Tunaweza kugundua waziwazi aina tatu tofauti za vitu: boy_name, girl_name na mixed_name. Vipengele vya vitu vya benin_city na body_part vyote vimekusanyika pamoja na kuwa karibu sana: vipengele vya kila kikundi, kulingana na michoro, havibainishiki kivitendo. Kwa kuzingatia Vielelezo 3, na 4 twaweza kuona kwamba kuna miunganisho ya kawaida kati ya boy_name na mixed_name, na pia kati ya girl_name na mixed_name. Hata hivyo, kwenye kila kielelezo, kuna miunganisho isiyo sahihi au isiyo ya kawaida kati ya boy_name na girl_name kwa sababu zote hazipaswi kuunganishwa pamoja, isipokuwa katika hali ya mixed_names. Tunahitimisha kuwa mviringo hasi thabiti hauna athari jinsi makundi yanavyokutana, bali badala yake, unaathiri umbali kati ya vipengele ndani ya na kati ya makundi.

p07-01.png

Jedwali 2: Wastani wa Kiwango na Wastani wa Usahihi wa Wastani kwa Ujenzi Upya na Utabiri wa Viungo kwa Fon

p07-02.png

Jedwali 3: Wastani wa Daraja na Wastani wa Ushabaha wa Wastani kwa Ujenzi Upya na Utabiri wa Kiungo kwa Nobiin

Tunachagua modeli bora kati ya hizo mbili zilizoelezwa hapo juu, ambayo ni ile yenye upindo hasi usiobadilika c = 15. Pia tulijaribu ukubwa mwingi wa vipimo (5, 10, 15) na kuyathibitisha. Matokeo ya tathmini yanaweza kuonekana kwenye jedwali 2. Kutoka kwenye matokeo haya, tunaweza kuhitimisha kwamba kadiri vipimo vinavyokuwa vikubwa, ndivyo uwezo wa kurudishwa na ujumuishaji wa muundo unavyokuwa bora.

Tuliendelea majaribio kwa kutumia Fon kwa ukubwa wa vipimo d = 15. Kisha, tulitumia mfano kutabiri aina za huluki kwa kutumia kazi ya score_function(), ambayo inahesabu alama iliyotabiriwa; kiwango ambacho neno a ni cha aina ya huluki b. Kwa utabiri, tulichagua kuzingatia vitu: boy_name, girl_name, body_part, benin_city. Vitu body_part na benin_city vilikwisha kutabiriwa tu kama boy_name au girl_name, lakini zaidi kama boy_name kuliko girl_name. Kwa hivyo, tuliamua kuviacha na kuzingatia tu vitu vya majina (boy_name na girl_name). Mfumo ulifikia usahihi wa 49%. Uchunguzi wa karibu wa ripoti ya uainishaji (angalia jedwali 4), unaonyesha kwamba mfano wa sasa ni bora katika kutabiri majina ya wavulana kuliko ya wasichana.

p07-03.png

Jedwali 4: Ripoti ya Uainishaji ya Utabiri wa mfumo wa Fon kwenye Seti ya Majaribio ya Fon

p07-04.png

Jedwali 5: Ripoti ya Uainishaji ya Utabiri wa mfano wa Nobiin kwenye Seti ya Data ya Majaribio ya Nobiin

p07-05.png

Jedwali 6: Ripoti ya Uainishaji ya Utabiri wa mfumo wa Nobiin kwenye Seti ya Majaribio ya Fon

Kukusanya data zaidi juu ya aina mbalimbali za vitu, kufunza kwa epoki nyingi zaidi, kwa upindo hasi usiobadilika wa juu zaidi, au katika vipimo vikubwa zaidi kunaweza kuboresha utendaji na uwezo wa utabiri wa mfano. Nickel na Kiela (2017) pia walionyesha kuwa upachikaji wa Poincaré unafaulu sana katika upachikaji wa taksonomia kubwa, kuhusu uwezo wake wa uwakilishi na utendaji wake wa ujumuishaji.

p07-06.png

Jedwali 7: Ripoti ya Uainishaji ya Utabiri wa mfano wa Fon kwenye Seti ya Data ya Majaribio ya Nobiin

p08-01.png

Kielelezo 5: Grafu ya Daraja ya Poincare ya Nobiin yenye upindo hasi usiobadilika c = 15

## 4.2 Mfano wa Upachikaji wa Poincaré kwa Nobiin

Kuhusu Nobiin, tunatekeleza mfano wa upachikaji wa Poincaré wenye mipindo hasi isiyobadilika tofauti (10, 15, 20, 25, 30) kwenye seti ndogo ya data ya majina ya Nobiin (wavulana na wasichana). Seti ya data ni uhusiano wa kiwango kimoja kati ya vitu katika kila mstari ufuatao muundo wa HyperLex (Vulić et al., 2016). Inajumuisha sampuli 108 za data (sampuli za mafunzo: 84 na sampuli za majaribio: 24). Mifano yote imefunzwa kwa epoki 2000.

Tulitathmini mifano hii kwa vigezo vilivyoelezwa mwanzoni mwa sehemu hii ya 4. Tumegundua kuwa uwakilishi bora umepatikana kwa mifano yenye upindo hasi usiobadilika wa 15 na 20 (angalia picha 5 na 6). Ili kuendelea na majaribio kwa lugha ya Nobiin, tulitumia mfano wenye upindo hasi usiobadilika c = 20.

Jedwali 3 linaonyesha matokeo ya utabiri wa kiungo na ujenzi upya kwa modeli zote zilizofundishwa. Matokeo bora tayari yamepatikana kutoka kwa ukubwa wa vipimo d = 5. Kwa majaribio yote ya baadaye yanayohusisha Nobiin, tunachagua ukubwa wa vipimo d = 10.

Jedwali 5 linaonyesha ripoti ya uainishaji, yenye usahihi wa jumla wa 50% wa mfano bora ulioundwa kwa kutumia upinda hasi thabiti c = 20, na ukubwa wa vipimo d = 10.

## 4.3 Ujifunzaji Hamishi wa Mifano ya Upachikaji wa Poincaré

Tukichochewa na utendaji wa ujifunzaji hamishi na mchango wake katika hali ya kisasa katika anuwai ya kazi za NLP, tulijaribu mfano wa Upachikaji wa Poincaré wa Fon kwenye majina 45 ya Nobian, na mfano wa Upachikaji wa Poincaré wa Nobiin kwenye majina 45 ya Fon.

p08-02.png

Kielelezo 6: Grafu ya Daraja ya Poincare ya Nobiin yenye upindo hasi usiobadilika c = 20

Kwa maneno mengine, tunataka kuchunguza jinsi taarifa zilizojifunzwa na mifano ya Poincaré ya Fon na Nobiin zinavyoweza kuwa nzuri ili kuboresha utabiri wa vitu vya Fon na Nobiin. Kufikia kiwango hicho, tulipima mfano wa Nobiin Poincaré kwenye seti ya data ya upimaji wa Fon: tulipata 62% kama usahihi wa jumla: mfano ulitabiri vizuri sehemu kubwa ya boy_name na baadhi ya girl_name (angalia Jedwali 6).

Kisha, tulihakiki mfano wa Fon Poincaré kwenye seti ya data ya majaribio ya Nobiin. Kama ilivyotangazwa kwenye Jedwali 7, mfano wa Fon Poincaré ulifikia usahihi wa jumla wa 51.11%. Tunaweza pia kuona kutoka hapo kwamba mfano wa Fon ulitabiri vizuri boy_name ya Nobian na baadhi ya girl_name.

Ijapokuwa ukubwa wa seti za data ni mdogo sana, angalizo moja muhimu hapa ni uboreshaji wa usahihi wa uainishaji baada ya ujifunzaji hamishi: usahihi wa uainishaji wa mfano wa Fon Poincaré uliboreshwa kwenye seti ya data ya majaribio ya Nobiin, na vivyo hivyo kwa mfano wa Nobiin Poincaré kwenye seti ya data ya Fon. Hata hivyo, kuna hitaji la kujenga korasi kubwa zaidi na zenye muktadha, ili kuthibitisha kwa kiwango kinachopanuka zaidi, ukweli wa matokeo haya yanayowezesha matumaini, kwa jamii za utafiti wa NLP za lugha za Afrika na zenye rasilimali chache.

Kufikiria kuhusu uwezo wa kurudia, ujifunzaji hamishi, na kuandamana na nia na matumaini, kwamba matokeo ya utafiti huu yanaweza kupanuliwa kwa Lugha za Afrika nyingi iwezekanavyo, tunaweza kusema kuwa taarifa ambazo mifano ilijifunza kwa mtiririko huo na kipekee kuhusu data ya Fon na Nobiin, ziliwasaidia kutabiri kwa wastani vizuri boy_name na girl_name katika lugha nyingine: mifano yote miwili ilitumia sifa zilizojifunza kuhusu data ambazo zimefunzwa, na kuzipanua kwa lugha nyingine, ili kupata aina za entiti sahihi.

p09-01.png

Picha 7: Uonyeshaji wa Upendeleo katika Moja ya Mifano ya Word2Vec ya Lugha ya Nobiin

## 5 Mbinu ya Ufafanuzi wa Lugha na Jamii

Tofauti na boy_name, tuligundua kumbuko tambuzi ndogo ya girl_name katika modeli za Poincaré. Kwa kuwa matokeo hayo yanaweza kudokeza baadhi ya tofauti, tulijaribu kutafuta tafsiri za kiisimu na kijamii. Tuligundua kuwa maelezo yanayowezekana yanaweza kuwa kwamba majina ya asili ya wasichana yana mfanano mkubwa na majina ya asili ya wavulana (hasa yakitokana nayo), kama vile majina ahɔví (mwanamfalme) na ahɔssí (binti mfalme), yanayoshiriki mzizi mmoja.

Mifano ya WEs inaweza kuonyesha mahusiano ya semantiki na kisintaksia kati ya maneno, lakini zina dosari zake. Picha 7 inaonyesha moja ya mifano yetu ikikusanya maneno ya shughuli za nyumba: (kusafisha sakafu: tôyi), (kuogea: shûkki), (vyombo: dâddi), (kupika: okke) karibu na neno mama (anên). Sisi tulipunguza upendeleo huu kwa kurekebisha umbali kati ya maneno ya sasa na yaliyotabiriwa ndani ya sentensi, katika mfano wa sehemu ya 3.2.2, ambayo ilikusanya maneno mama na baba (abô), dada (annessi), ndugu (annenga), na maneno ya shughuli za nyumbani na neno nyumba (nôg).

Bolukbasi et al. (2016), pia walionyesha katika utafiti wao jinsi WEs ilivyoimarisha ubaguzi wa kijinsia kwa kiwango cha kutisha. Walijaribu jinsi Google ingetafsiri sentensi kutoka Kituruki, kinachotumia viwakilishi visivyo na jinsia, kwa Kiingereza. Kwa kiasi kikubwa, wakati sentensi ilikuwa na maneno ya kuelezea ambayo hudhaniwa kwa mtazamo potofu kuwahusu wanawake (mpishi, mwalimu, muuguzi), kiwakilishi kisicho na jinsia 'o' cha Kituruki kilitafsiriwa kama 'she'. Kinyume chake, sentensi zenye maneno kama vile bidii, mwanasheria, na injiniari ziliona kiwakilishi kikitafsiriwa kama 'he'.

Bolukbasi et al. (2016) na Manzini et al. (2019) (wakiongozwa na (Bolukbasi et al., 2016)), walipendekeza mbinu bora za kuondoa upendeleo (kuondoa upendeleo ngumu na laini) kwa mazingira ya makundi mawili (mfano. mwanamume, mwanamke) na kwa makundi mengi (jinsia, rangi, dini n.k.) mtawalia.

Tunataka kufafanua kwamba hoja yetu si kumlaumu Google bali kusisitiza kwamba algoriti zinategemea korasi ya maneno ya binadamu yenye mabilioni ya pointi za data. Kwa hiyo, WEs huakisi tu upendeleo uliopo tayari katika jamii. Kadiri miundo yetu ya programu huria ya Afrika ya upachikaji wa maneno inavyobadilika, kufanyia kazi upunguzaji wa tofauti na ukosefu wa usawa itakuwa njia kuu ya kazi ya baadaye.

## 6 Hitimisho na Kazi za Baadaye

Katika makala hii tulionyesha uwezekano na umuhimu wa kujenga mifano inayofaa ya upachikaji wa maneno kwa maneno na entiti za Lugha za Afrika. Tulitengeneza mifano ya Word2Vec na Poincaré Embedding, kwa Fon na Nobiin, na kuonyesha kwamba yanaweza kuwakilisha kwa mafanikio mifanano na uhusiano kati ya maneno na vitu hivyo. Pia tuliwasilisha matokeo yenye matumaini ya ujifunzaji hamishi, kutoka kwa mifano katika lugha zote. Mifano tuliyopendekeza, ingawa kwenye data ndogo sana, inaweza kuendelea kuboreshwa kwa kiasi kikubwa, kwa sababu baadhi ya uhusiano haukuenea vizuri. Hata hivyo, tunaamini kuwa matokeo yetu ni nafasi za kuendeleza mifano bora ya upachikaji wa maneno, ambayo ingerahisisha kwa kiasi kikubwa kazi na changamoto za NLP zinazofuata kwenye lugha za Afrika.

## 7 Shukrani

Waandishi wangependa kuwashukuru wote waliochangia ambao walisaidia kukusanya data zinazohitajika kwa ajili ya utafiti wa sasa, hasa Fabroni Bill Yoclunon, Ricardo Ahounvlame, na Nerry Koukoui.

## Maelezo

1 https://radimrehurek.com/gensim/models/word2vec.html

2 https://radimrehurek.com/gensim/models/poincare.html

3 https://github.com/alextifrea/poincare_glove/blob/master/gensim/models/poincare.py

## Marejeo

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2019. Massive vs. curated word embeddings for low-resourced languages. the case of yorùbá and twi.

Tolga Bolukbasi, Kai-Wei Chang, James Zou, Venkatesh Saligrama, and Adam Kalai. 2016. Man is to computer programmer as woman is to homemaker? debiasing word embeddings.

Jason Brownlee. 2017. Deep Learning for Natural Language Processing. Machine Learning Mastery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.1: Fon-french neural machine translation.

Bonaventure F. P. Dossou, Fabroni Yoclounon, Ricardo Ahounvlamè, and Chris Emezue. 2021. Fon french daily dialogues parallel data.

Thomas Manzini, Yao Chong Lim, Yulia Tsvetkov, and Alan W Black. 2019. Black is to criminal as caucasian is to police: Detecting and removing multiclass bias in word embeddings.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient estimation of word representations in vector space.

Maximilian Nickel and Douwe Kiela. 2017. Poincaré embeddings for learning hierarchical representations.

Mohammad Norouzi, Tomas Mikolov, Samy Bengio, Yoram Singer, Jonathon Shlens, Andrea Frome, Greg S. Corrado, and Jeffrey Dean. 2014. Zero-shot learning by convex combination of semantic embeddings.

Iroro Orife. 2018. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text.

Jeffrey Pennington, Richard Socher, and Christopher Manning. 2014. GloVe: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. Association for Computational Linguistics.

Erzsébet Ravasz and Albert-László Barabási. 2003. Hierarchical organization in complex networks. Phys. Rev. E, 67:026112.

Prateek Veeranna Sappadla, Jinseok Nam, Eneldo Loza Mencía, and Johannes Fürnkranz. 2016. Using semantic similarity for multi-label zero-shot classification of text documents. In Proceedings of the 23rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN-16), Bruges, Belgium. d-side publications.

Ivan Vulić, Daniela Gerz, Douwe Kiela, Felix Hill, and Anna Korhonen. 2016. Hyperlex: A large-scale evaluation of graded lexical entailment.

Ewald van der Westhuizen and Thomas Niesler. 2017. Synthesising isizulu-english code-switch bigrams using word embeddings.

Yongqin Xian, Christoph H. Lampert, Bernt Schiele, and Zeynep Akata. 2017. Zero-shot learning – a comprehensive evaluation of the good, the bad and the ugly.
