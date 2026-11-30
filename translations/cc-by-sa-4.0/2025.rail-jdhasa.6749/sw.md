> Machine translation (sw) of "Siswati Part of Speech Tagger: A Quantitative Evaluation" by Muzi Matfunjwa, https://upjournals.up.ac.za/index.php/dhasa/article/view/6749, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kiteuzi cha Aina za Maneno cha Siswati: Tathmini ya Kiidadi

Muzi Matfunjwa

**Taasisi**  
Muzi Matfunjwa  
South African Centre for Digital Language Resources, North-West University  


## Muhtasari

Makala haya yanatathmini utendakazi wa kiteuzi cha aina za maneno cha Zana ya Ufafanuzi wa Maandishi ya Siswati (STAT POS) kwa kutumia vipimo vya Kumbuko tambuzi, Ushabaha na alama ya F1. Muundo wa utafiti wa kiidadi ulipitishwa kwa uchanganuzi, na data ilikusanywa kupitia sampuli ya kimakusudi. Python 3 ilitumika kukokotoa Kumbuko tambuzi na Ushabaha wa matokeo ya kiteuzi cha STAT POS. Matokeo yanaonyesha kuwa kumbuko tambuzi kwa nomino ilikuwa 0.761, ushabaha 0.417, na alama ya F1 ya 0.54; kwa vitenzi, kumbuko tambuzi ilikuwa 0.756, ushabaha 0.798 na alama ya F1 ya 0.54; kwa vielezi, kumbuko tambuzi ilikuwa 0.571, ushabaha 0.8, na alama ya F1 ya 0.67; kwa vimilikishi, kumbuko tambuzi ilikuwa 0.963, ushabaha 0.813 na alama ya F1 ya 0.88. Kwa viwakilishi vya uhusiano (REL), Kumbuko tambuzi ilikuwa 0.706, Ushabaha 0.523, na alama ya F1 0.60; kwa viashiria vya darasa, Kumbuko tambuzi ilikuwa 0.333, Ushabaha 0.25, na alama ya F1 0.29; na kwa vitenzi vishirikishi (COP), Kumbuko tambuzi ilikuwa 0.75, Ushabaha 0.75, na alama ya F1 0.75. Kwa viunganishi, Kumbuko tambuzi ilikuwa 0.85, Ushabaha ulikuwa 0.68, na alama ya F1 ilikuwa 0.76; kwa viwakilishi, Kumbuko tambuzi ilikuwa 0.563, Ushabaha ulikuwa 1.0, na alama ya F1 ilikuwa 0.72; kwa vivumishi, Kumbuko tambuzi ilikuwa 0.75, Ushabaha ulikuwa 0.75, na alama ya F1 ilikuwa 0.75. Hata hivyo, maneno ya swali, vihisishi na viitikio vya sauti vilipata 0.0, ikionyesha hitaji la kuboreshwa kwa kiteuzi cha STAT POS.

## Maneno Muhimu

Siswati, kitambulishi cha aina za maneno,

Kumbuko tambuzi, Ushabaha, alama ya F1

## 1 Utangulizi

Siswati ni mojawapo ya lugha zenye rasilimali chache nchini Afrika Kusini, hasa katika zana za Teknolojia ya Lugha ya Kibinadamu (HLT) (Mlambo na Matfunjwa 2025). Ingawa HLT imekuwepo nchini Afrika Kusini kwa miongo miwili iliyopita, Siswati bado haipati umakini wa kutosha katika uwanja huu ikilinganishwa na lugha nyingine za Kinguni kama vile isiZulu na isiXhosa. Katika miaka ya hivi karibuni, kumekuwa na maendeleo makubwa katika utengenezaji wa HLT kwa Siswati, ikiwa ni pamoja na tafsiri ya mashine, wachanganuzi wa kimofolojia na watenganishaji, virekebishaji vya maneno ya msingi, na vitambulishi vya aina za maneno vilivyoundwa na mashirika mbalimbali kama vile Kituo cha Teknolojia ya Maandishi (CTexT) katika Chuo Kikuu cha North-West. Kwa kawaida, usahihi na ufanisi wa zana hizi ni wa chini kuliko ule wa lugha zenye rasilimali nyingi kwa sababu zinatengenezwa kwa kutumia data isiyotosheleza, hasa kutoka kwa nyaraka za serikali (Bosch, Pretorius & Fleisch 2008; Grover et al. 2011; Heeringa, De Wet na Van Huyssteen 2015; Koehn & Knowles 2017; Mlambo na Matfunjwa 2024). Hii inafanya iwe lazima kutathmini zana za HLT ili kubaini ubora wa matokeo yake kwa kutumia korasi tofauti. Kwa hiyo, makala hii inatathmini utendaji wa kitambulishi cha Siswati Text Annotation Part of Speech (POS) kwa kutumia Kumbuko tambuzi, Ushabaha na alama ya F1.

## 2 Kazi Zinazohusiana

Wataalamu wameunda na kutathmini aina mbalimbali za vitambulishi vya POS kwa lugha rasmi za Afrika Kusini kwa kutumia vipimo mbalimbali. Eiselen na Puttkammer (2014) waliunda na kutathmini vitambulishi vya POS kwa lugha kumi za Afrika Kusini, bila kujumuisha Kiingereza, kama sehemu ya mradi wa Kituo cha Kitaifa cha Teknolojia ya Lugha ya Kibinadamu. Vitambulishi hivyo vilitathminiwa, na kubainisha utendaji bora kwa Kiafrikana, Xitsonga, Tshivenda, Sesotho sa Leboa, Setswana, na Sesotho, ambazo zinatumia mifumo ya uandishi yenye kutenganisha maneno, tofauti na lugha za Nguni zinazotumia mfumo wa uandishi unaoshikamanisha. Hili lilihusishwa na uchangamano wa kimofolojia wa lugha za Nguni na hitaji la data zaidi ili kupunguza hili. Kinyume chake, kwa kutumia korasi zilizo na ufafanuzi, Du Toit na Puttkammer (2021) walitengeneza zana nne za lugha za ufafanuzi wa maandishi kwa lugha za Nguni: isiNdebele, Siswati, isiXhosa, na isiZulu. Zana hizi zilijumuisha vitambulishi vya POS, virejeshi vya maneno, vichanganuzi vya kimofolojia, pamoja na vitenganishi vya kimofolojia. Vifaa vilivyotengenezwa hapo awali kama sehemu ya mradi wa NCHLT viliboreshwa kwa njia hii.

Heid, Prinsloo, Faaß, na Taljard (2009) waliunda kitambulishi cha POS cha nomino kwa Kisotho cha Kaskazini, ambacho pia hujulikana kama Sesotho sa Leboa. Kitambulishi kilijaribiwa, na matokeo yalionyesha kiwango cha usahihi cha 90% katika kutambua nomino pamoja na nambari zake za ngeli zinazolingana. Mathe na Eiselen (2021) kisha walitathmini utendaji wa vitambulishi viwili vya POS vya Sesotho sa Leboa vilivyoundwa na NCHLT na CTexT. Waandishi walibaini kuwa kitambulishi cha NCHLT kilionyesha ugumu katika kuweka ngeli kwa usahihi, hasa kushindwa kutofautisha kati ya nomino za Ngeli ya 9 na zile za Ngeli ya 10, na kusababisha usahihi wa 88.40%. Kitambulishi cha CTexT kilipata usahihi wa 94.18%, ikionyesha makosa madogo katika uwekaji wa ngeli. Makosa yaliyotambuliwa katika kitambulishi cha CTexT yalihusishwa na maneno ya kigeni na nomino za pekee, ambazo ziliainishwa kama aidha nomino za Ngeli ya 9 au maneno ya kigeni.

Malema, Okgetheng na Motlhanka (2017) waliunda na kutathmini kitambulishi cha POS cha Setswana kwa ajili ya utambuzi wa viwakilishi vya uhusiano. Seti ya kurasa kumi za maandishi ya Kisetswana, ikijumuisha viwakilishi 77, ilichambuliwa. Kitambulishi hicho kilifanikiwa kutambua 65 kati ya viwakilishi hivyo, na kusababisha kiwango cha utendaji cha jumla cha 84%. Ilibainika kuwa tahajia ya lugha hiyo yenye kutenganisha ilifanya iwe vigumu kutekeleza utambulishaji sahihi wa kiotomatiki wa POS na utokenishaji wa viwakilishi. Dibitso, Owolawi, na Ojo (2019) walitumia korasi zilizofafanuliwa zilizojumuisha tokeni 65,784 zilizotokana na nyaraka za serikali ili kuunda na kufundisha kitambulishi cha POS cha Setswana. Korasi hii ilifafanuliwa kwa seti za vitambulisho zilizotengenezwa kufuatia miongozo ya EAGLES na seti za vitambulisho zilizopendekezwa na Taljard, Faaß, Heid, na Prinsloo (2008). Seti za vitambulisho zilizotumika zilijumuisha vitambulisho 128 vilivyoundwa ili kukidhi mahitaji ya kimofosintaksia ya maandishi ya Kisetswana. Kitambulishi cha POS kilichotengenezwa kilifanyiwa tathmini ya usahihi, ikifichua kuwa usahihi wake uliboreshwa na ongezeko la idadi ya maneno ya mafunzo.

Matfunjwa (2025) alitathmini na kulinganisha kitambulishi cha POS cha CTexT NCHLT Web Service na kitambulishi cha POS cha Text Annotation Tools kwa Kiswati kwa kuzingatia usahihi kwa kutumia data iliyopatikana kutoka riwaya yenye jina Tinyembeti. Mwandishi aligundua kwamba usahihi wa jumla wa kialamishi cha POS cha Text Annotation Tools ulikuwa juu kuliko ule wa kialamishi cha POS cha CTexT NCHLT Web Service katika kategoria zote za neno zilizowekwa alamisho. Pia ilibainishwa kuwa vialamishi hivi vilishindwa kutambua vihisishi, viitikio, na nomino za Darasa la 1a.

Kutokana na kazi iliyoshauriwa, ni dhahiri kwamba hakuna utafiti uliotathmini utendaji wa kialamishi cha POS cha Siswati Text Annotation Tools kwa kuzingatia vipimo: Kumbuko tambuzi, Ushabaha na alama ya F1.

## 3 Mbinu

Utafiti huu ni wa kiasi na unatumia data iliyopatikana kutoka katika kitabu cha tamthilia ya Siswati kinachoitwa Hawu Babe kilichoandikwa na Malindzisa (2005). Sampuli ya tokeni 389, ikijumuisha maneno, alama ya uakifishaji, na nambari, ilikusanywa kwa makusudi katika muundo wa PDF kutoka kwenye kitabu na kubadilishwa kuwa hati ya maandishi. Maneno haya yalichaguliwa kwa sababu yanawakilisha POS zinazopatikana katika Siswati. Data hii kisha ilisafishwa kwa mikono ili kuondoa nambari, maneno ya Kiingereza, na alama ya uakifishaji, na kusababisha korasi safi ya maneno 345 ya Siswati. Hii kisha ilipakiwa kwenye kialamishi cha Siswati Text Annotation Tool (hapa kinajulikana kama, STAT POS) kwa ajili ya kuweka alamisho kiotomatiki, kama inavyoonyeshwa katika Kielelezo cha 1. Kiteuaji hiki cha POS katika Kielelezo 1 kilipatikana kutoka kwenye tovuti ya Kituo cha Afrika Kusini cha Rasilimali za Dijitali katika https://repo.sadilar.org/handle/20.500.12185/548. Matokeo yaliyopokelewa kutoka kwa kiteuaji cha STAT POS kisha yalihamishwa hadi kwenye lahajedwali la Excel na kuhifadhiwa kama faili ya CSV. Kiwango cha dhahabu kiliundwa, kikikabidhi lebo sahihi kwa kila neno dhidi ya lebo za POS zilizotabiriwa na kiteuaji. Seti za lebo zilizotumika katika kiteuaji cha POS zinawasilishwa katika Jedwali 1. Hii ilisababisha safu wima tatu: pos, iliyokuwa na maneno, prediction, iliyojumuisha uwekaji lebo na kiteuaji, na truth, ambayo ilikuwa kiwango cha dhahabu kinachoundwa. Kufuatia hilo, faili ya CSV ilipakiwa kwenye Jupyter Notebook na kisha ikaingizwa kwenye Python 3 kwa kutumia kifurushi cha Pandas. Kumbuko tambuzi na Ushabaha zilikokotolewa kwa kutumia Python 3. Fomula za Kumbuko tambuzi = TP / (TP + FN) na za Ushabaha = TP / (TP + FP) zilitumika. Baada ya hapo, alama za F1 za POS zilikokotolewa kwa kutumia fomula alama ya F1 = 2 x Ushabaha x Kumbuko tambuzi / (Ushabaha + Kumbuko tambuzi).

p03-01.png

Kielelezo 1: Kitambulishi cha POS cha Ufafanuzi wa Maandishi ya Siswati

p03-02.png

Jedwali la 1: Seti za vitambulisho vilivyotumika katika kitambulishi cha POS cha STAT

## 4 Matokeo

## 4.1 Kumbuko tambuzi

Jedwali la 2 linaonyesha matokeo ya Kumbuko tambuzi iliyokokotolewa kwa kila POS kwa kutumia Python 3.

p03-03.png

Jedwali la 2: Kumbuko tambuzi kwa POS zote katika data

Katika Jedwali 2, Kumbuko tambuzi kwa N (nomino) ni 0.761, V (vitenzi) 0.571, ADV (vielezi) 0.571, POSS (vimilikishi) 0.963, REL (viwakilishi vya uhusiano) 0.706, CDEM (viwakilishi vinavyoonyesha kikundi) 0.5, COP (vitenzi vishirikishi) 0.75, CONJ (viunganishi) 0.85, PRO (viwakilishi) 0.563, ADJ (vivumishi) 0.75, INTER (maneno ya kuuliza) 0.0, INT (vihisishi) 0.0 na IDEO (ideofoni) 0.0.

## 4.2 Ushabaha

Jedwali la 3 linaonyesha matokeo ya Ushabaha uliokokotolewa kwa kila POS kwa kutumia Python 3.

p04-01.png

Jedwali la 3: Ushabaha kwa POS zote katika data

Katika Jedwali la 3, Ushabaha kwa N ni 0.417, V 0.798, ADV 0.80, POSS 0.813, REL 0.523, CDEM 0.25, COP 0.75, NPP 0.0, CONJ 0.68, PRO 1.0, ADJ 0.75, INTER 0.0, INT 0.0 na IDEO 0.0.

## 4.2 F1 alama

Jedwali la 4 linaonyesha matokeo ya alama za F1 zilizokokotolewa kwa kila POS.

p04-02.png

Jedwali la 4: Alama ya F1 kwa POS

Katika Jedwali la 4, alama ya F1 iliyokokotolewa kwa N ni 0.54, V 0.78, ADV 0.67, POSS 0.88, REL 0.60, CDEM 0.29, COP 0.75, CONJ 0.76, PRO 0.72, ADJ 0.75, INTER 0.0, INT 0.0 na IDEO 0.0.

## 5 Mjadala

## 5.1 Majina

Kumbuko tambuzi ya 0.761 kwa nomino inamaanisha kwamba kati ya nomino zote za kweli katika data, kitambulishi cha POS cha STAT kilitambulisha kwa usahihi 76.1% yazo, ikionyesha kwamba kilitambua nomino nyingi katika data.

Ushabaha wa 0.417 unadhihirisha kwamba kati ya maneno yote ambayo kitambulishi kiliyaita nomino, ni 41.7% tu ndizo zilikuwa nomino za kweli, ikionyesha kwamba kitambulishi pia kinatambulisha maneno mengi ambayo si nomino kama nomino. Alama ya F1 ya 0.54 inaonyesha kwamba kitambulishi kilipata utendaji wa jumla wa wastani, ingawa kuna tofauti kati ya Kumbuko tambuzi yake na Ushabaha wake.

## 5.2 Vitenzi

Kumbuko tambuzi ya 0.756 kwa vitenzi inafichua kwamba kati ya vitenzi vyote halisi katika data, kitambulishi kilitambua kwa usahihi 75.6% yake, huku 38.5% iliyobaki ikiwa ni hasi za uwongo, ambazo ni vitenzi halisi vilivyokosewa au kuainishwa vibaya na kitambulishi. Ushabaha wa 0.798 unamaanisha kwamba kati ya maneno yote ambayo kitambulishi kiliyaita vitenzi, 79.8% kwa hakika yalikuwa vitenzi, huku 20.2% iliyobaki ikiwa ni chanya za uwongo, yaani, maneno ambayo kitambulishi kiliyabandika vibaya kama vitenzi wakati yalikuwa POS nyingine. Alama ya F1 ya 0.78 inaonyesha kwamba kitambulishi kilifikia utendaji imara na uliosawazishwa, kikibandika vitambulisho vya vitenzi kwa usahihi wa juu.

## 5.3 Vielezi

Kumbuko tambuzi ya 0.571 kwa vielezi inamaanisha kwamba kati ya vielezi vyote vinavyotokea katika seti ya data, kitambulishi cha POS kilitambua kwa usahihi 57.1% yake kama vielezi, na 42.9% iliyobaki ni hasi za uwongo, ambazo ni vielezi halisi ambavyo kitambulishi kilikosa au kuviainisha kama POS nyingine. Ushabaha wa 0.80 unaonyesha kwamba kati ya maneno yote ambayo kitambulishi kiliyaita vielezi, 80% kwa hakika yalikuwa vielezi, huku 20% iliyobaki ikiwa ni chanya za uwongo, yaani, maneno ambayo kitambulishi kiliyabandika vibaya kama vielezi wakati yalikuwa kitu kingine. Alama ya F1 ya 0.67 inaonyesha utendaji wa jumla wa wastani wa kitambulishi, kwa utabiri sahihi kiasi wa vielezi, lakini kukosa vingi vyake. Alama hii ya F1 inafichua ukosefu wa usawa kati ya kumbuko tambuzi ya chini na ushabaha wa juu.

## 5.4 Vimilikishi

Kumbuko tambuzi ya 0.963 inamaanisha kwamba kati ya vimilikishi vyote halisi katika seti ya data, 96.3% vilitambuliwa kwa usahihi na kitambulishi cha POS, huku 3.7% iliyobaki ikiwa ni hasi za uwongo au vimilikishi halisi vilivyokosewa na kitambulishi. Ushabaha wa 0.813 unadhihirisha kwamba kati ya maneno yote ambayo kitambulishi kiliweka alama kama vimilikishi, 81.3% yalikuwa vimilikishi halisi, na 18.7% iliyobaki yalikuwa maneno ambayo kiliweka alama kama vimilikishi lakini hayakuwa hivyo. Alama ya F1 ya 0.88 inaonyesha utendaji wa jumla wenye nguvu na mzuri sana wa kitambulishi, kwa usahihi wa juu, uliosawazishwa vizuri.

## 5.5 Viwakilishi vya uhusiano

Kumbuko tambuzi ya 0.706 kwa viwakilishi vya uhusiano inamaanisha kwamba kati ya viwakilishi vyote vya uhusiano katika data, kitambulishi cha POS kiliweka alama kwa usahihi 70.6% yake. Ushabaha wa 0.523 unamaanisha kwamba kati ya maneno yote ambayo kitambulishi kiliweka alama kama viwakilishi vya uhusiano, ni 52.3% tu ndiyo yalikuwa sahihi, ikionyesha kwamba kitambulishi kinazalisha chanya nyingi za uwongo, yaani, maneno mengi ambayo huyaweka alama kama viwakilishi vya uhusiano si viwakilishi vya uhusiano. Alama ya F1 ya 0.60 inaonyesha kwamba kitambulishi cha POS kina utendaji wa wastani, kikifanikiwa kutambua viwakilishi vingi sahihi vya uhusiano pamoja na makosa ya mara kwa mara ya kuweka alama. Hii inadhihirisha ukosefu wa usawa kwani kitambulishi kina kumbuko tambuzi imara kwa gharama ya ushabaha.

## 5.6 Darasa linaloonyesha viashiria vya kuonesha

Kumbuko tambuzi ya 0.333 kwa viashiria vya kuonesha inamaanisha kwamba kati ya viashiria vyote halisi vya kuonesha katika data, kitambulishi cha POS kilitambua kwa usahihi 33.3% yake na kukosa 66.7%, ikimaanisha kwamba vingi vya viashiria vya kuonesha viliwekwa alama kama kitu kingine. Ushabaha wa 0.25 unaonyesha kwamba kati ya maneno yote ambayo kitambulishi kiliyaita viashiria, ni 25% tu ndizo zilikuwa viashiria halisi. Ile 75% ilikuwa chanya za uwongo; maneno yaliyotambulishwa kimakosa kama viashiria. Alama ya F1 ya 0.29 inaonyesha utendaji duni wa kitambulishi, ikionyesha kushindwa katika kutambua viashiria kwa uthabiti na usahihi.

## 5.7 Vitenzi vishirikishi

Kumbuko tambuzi ya 0.75 kwa vitenzi vishirikishi inamaanisha kuwa kati ya vitenzi vishirikishi vyote halisi katika seti ya data, kifaa cha kuweka lebo za POS kilitambua 75% yake kwa usahihi. Hii ina maana kwamba ilikosa takriban 25% ya vitenzi vishirikishi, na hizi zilikuwa hasi za uongo. Ushabaha wa 0.75 unaonyesha kwamba kati ya maneno yote ambayo kitambulishi kilitabiri kuwa vitenzi vishirikishi, 75% vilikuwa viashiria, ikimaanisha kwamba 25% ya utabiri wake wa vitenzi vishirikishi ni chanya za uwongo (maneno yaliyotambulishwa kimakosa kama vitenzi vishirikishi). Alama ya F1 ya 0.75 inaonyesha utendaji wa jumla uliosawazika na imara wa kitambulishi.

## 5.8 Viunganishi

Kumbuko tambuzi ya 0.85 kwa viunganishi inamaanisha kwamba kati ya viunganishi vyote halisi katika seti ya data, kitambulishi kilipata 85% yake, kikikosa takriban 15% ya viunganishi (hasi za uwongo). Ushabaha wa 0.68 unamaanisha kuwa kati ya maneno yote ambayo kitambulishi kiliyaita viunganishi, ni 68% tu ndizo zilikuwa viunganishi halisi, ikidokeza kuwa 32% ya utabiri wa 'viunganishi' wa kitambulishi ni batili (chanya za uwongo). Alama ya F1 ya 0.76 inaonyesha kuwa kitambulishi kina utendaji mzuri kwa ujumla, kikitambua kwa usahihi viunganishi vingi, licha ya idadi kubwa ya makosa ya utambulishaji.

## 5.9 Viwakilishi

Kumbuko tambuzi ya 0.563 kwa viwakilishi inamaanisha kuwa kati ya viwakilishi vyote halisi katika data, kitambulishi kilitambua kwa usahihi 56.3% tu yao. Ushabaha wa 1.0 unamaanisha kuwa kati ya maneno yote ambayo kitambulishi kilitabiri kuwa viwakilishi, kila moja lilikuwa sahihi. Hii inaonyesha kuwa hakukuwa na chanya za uwongo, na kamwe hakikutambulisha kisichokuwa kiwakilishi kama kiwakilishi. Alama ya F1 ya 0.72 inaonyesha kuwa kitambulishi kina utendaji mzuri lakini kinakosa ukamilifu, na kusababisha ushabaha kamili lakini kumbuko tambuzi ya wastani.

## 5.9.1 Vivumishi

Kumbuko tambuzi ya 0.75 kwa vivumishi inamaanisha kuwa kati ya vivumishi vyote halisi katika seti ya data, kitambulishi cha POS kilitambua kwa usahihi 75% yao. Ushabaha wa 0.75 unaonyesha kuwa kati ya maneno yote ambayo kitambulishi kilitabiri kuwa vivumishi, 75% yalikuwa vivumishi halisi, ikimaanisha kuwa 25% ya utabiri wake wa vivumishi ulikuwa chanya za uwongo. Alama ya F1 ya 0.75 inaonyesha utendaji uliosawazika na imara kwa jumla wa kitambulishi.

## 5.9.2 Maneno ya kuuliza, vihisishi, na ideofoni

Kumbuko tambuzi ya 0.0 kwa maneno ya kuuliza (INTER), vihisishi (INT) na ideofoni (IDEO) inamaanisha kuwa kitambulishi cha POS kilishindwa kutambua yoyote kati ya POS hizi katika seti ya data kwa usahihi. Ushabaha wa 0.0 pia unamaanisha kuwa hakuna neno lolote kati ya maneno ambayo kitambulishi kiliyaita INTER, INT na IDEO lililokuwa katika kategoria hizi za maneno. Alama ya F1 ya 0.0 kwa hiyo, inaonyesha kuwa kitambulishi cha POS cha STAT kilifanya vibaya katika utambulishaji wa INTER, INT na IDEO.

## 6 Hitimisho

Matokeo yanaonyesha kuwa Kumbuko tambuzi kwa nomino ilikuwa 0.761, Ushabaha 0.417, ikiwa na alama ya F1 ya 0.54; kwa vitenzi, Kumbuko tambuzi ilikuwa 0.756, Ushabaha 0.798 na alama ya F1 0.54; kwa vielezi, Kumbuko tambuzi ilikuwa 0.571, Ushabaha 0.8, na alama ya F1 0.67; kwa vimilikishi, Kumbuko tambuzi ilikuwa 0.963, Ushabaha 0.813 na alama ya F1 0.88. Kwa viwakilishi vya uhusiano, Kumbuko tambuzi ilikuwa 0.706, Ushabaha 0.523, na alama ya F1 0.60; kwa viashiria vinavyoonyesha daraja, Kumbuko tambuzi ilikuwa 0.333, Ushabaha 0.25, na alama ya F1 0.29; na kwa vitenzi vishirikishi, Kumbuko tambuzi ilikuwa 0.75, Ushabaha 0.75, na alama ya F1 0.75. Kwa viunganishi, Kumbuko tambuzi ilikuwa 0.85, Ushabaha ulikuwa 0.68, na alama ya F1 ilikuwa 0.76; kwa viwakilishi, Kumbuko tambuzi ilikuwa 0.563, Ushabaha ulikuwa 1.0, na alama ya F1 ilikuwa 0.72; kwa vivumishi, Kumbuko tambuzi ilikuwa 0.75, Ushabaha ulikuwa 0.75, na alama ya F1 ilikuwa 0.75. Wakati huohuo, Kumbuko tambuzi, Ushabaha, na alama ya F1 kwa maneno ya swali, vihisishi na ideofoni vilikuwa 0.0. Matokeo haya yanaonyesha kuwa STAT POS ilifanya vyema katika kuweka tagi kwa vimilikishi, vitenzi, viunganishi, vitenzi vishirikishi, vivumishi, viwakilishi vya uhusiano, na nomino. Hata hivyo, ilifanya vibaya kwa viashiria, maneno ya swali, vihisishi na ideofoni, ikionyesha hitaji la kuboreshwa kwa kialamishi cha STAT POS ili kuimarisha uwekaji alama wake, hasa wakati data kutoka kikoa kisicho cha kiserikali inatumika.

Katika siku zijazo, mtafiti atatumia data kutoka Wikipedia na vyanzo vingine vinavyoonyesha matumizi mbalimbali ya Kiswati ili kutathmini utendaji wa kialamishi cha STAT POS kwa kutumia vipimo vya usahihi, Kumbuko tambuzi, Ushabaha na alama ya F1. Kwa ajili ya kuboresha utendaji wa kialamishi cha STAT POS, utafiti huu unapendekeza kwamba ushirikiano kati ya watengenezaji wa kialamishi cha POS cha Kiswati, wazungumzaji wa lugha, na wanaisimu ni muhimu kwa ajili ya kuimarisha ufanisi wa kialamishi. Wazungumzaji wa lugha hiyo wanahitajika ili kutoa korasi pana zinazoweza kutolewa kutoka kwa fasihi ya Siswati na Wikipedia. Korasi hizo zingejumuisha POS zote, ikiwemo ideofoni na vihisishi, zinazotumika katika miktadha mbalimbali ndani ya lugha hii kwa ajili ya mafunzo, uboreshaji na upimaji wa kialamishi cha POS.

## 7 Mapungufu ya utafiti

Utafiti huu ulitumia korasi finyu kutoka aina moja ya maandishi kutathmini utendaji wa kitambulishi cha STAT POS.

## Marejeo

Sonja Bosch, Laurette Pretorius and Axel Fleisch. 2008. Experimental bootstrapping of morphological analysers for Nguni languages. Nordic Journal of African Studies, 17(2), 66–88.

Jakobus S. Du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(12), 520. https://doi.org/10.3390/info12120520.

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation, pages 3698-3703, Reykjavik, Iceland. European Language Resources Association.

Aditi Sharma Grover, Gerhard B. Van Huyssteen, and Marthinus W. Pretorius. 2011. The South African human language technology audit. Language Resources and Evaluation 45(3): 271–288. https://doi.org/10.1007/s10579-011-9151-2.

Wilbert Heeringa, Febe De Wet, and Gerhard B. Van Huyssteen.2015. Afrikaans and Dutch as closely related languages: A comparison to West Germanic languages and Dutch dialects. Stellenbosch Papers in Linguistics Plus 47: 1–18. https://doi.org/10.5842/47-0-649.

Ulrich Heid, Danie J. Prinsloo, Gertrud Faaß, and Elsabé Taljard. 2009. Designing a noun guesser for part of speech tagging in Northern Sotho. South African Journal of African Languages, 29(1): 1–19.

Philipp Koehn and Rebecca Knowles. 2017. Six challenges for neural machine translation. arXiv preprint arXiv:1706.03872.

Gabofetswe Malema, Boago Okgetheng, and Moffat Motlhanka. 2017. Setswana part of speech tagging. International Journal of Natural Language Computing, 6(6): 15–20.

Gubudla Aaron Malindzisa. 2005. Hawu babe! Shuter & Shooter, Pietermaritzburg.

Dimakatso S. Mathe and Roald Eiselen. 2021. Quantitative analysis of Sesotho sa Leboa part of speech tagger. South African. Journal of African Languages, 41(3): 259-269 https://doi.org/10.1080/02572117.2021.2010921.

Muzi Matfunjwa (2025). The efficacy of a Siswati part-of-speech tagger. In H. Ekkehard Wolff and Justus C. Roux, editors, Contextualising African Language Dynamics of Change, pages 251-268. African Sun Media, Stellenbosch, https://doi:10.52779/9781991260581.

Respect Mlambo and Muzi Matfunjwa. 2025. Human language technology tools for indigenous South African languages and their potential use. Literator 46(1), a2049. https://doi.org/10.4102/lit.v46i1.2049. Respect Mlambo and Muzi Matfunjwa. 2024. The use of technology to preserve indigenous languages of South Africa. Literator 45(1), a2007. https://doi.org/10.4102/lit. v45i1.2007 Siswati Text Annotation Tools Part of Speech Tagger. Available: https://repo.sadilar.org/handle/20.500.12185/548. Accessed on 5 August 2025.
