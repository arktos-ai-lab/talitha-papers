> Machine translation (sw) of "MphayaNER: Named Entity Recognition for Tshivenda" by Rendani Mbuvha, David I. Adelani, Tendani Mutavhatsindi, Tshimangadzo Rakhuhu, Aluwani Mauda, Tshifhiwa Joshua Maumela, Andisani Masindi, Seani Rananga, Vukosi Marivate, Tshilidzi Marwala, https://arxiv.org/abs/2304.03952, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MPHAYANER: UTAMBUZI WA HULUKI ZENYE MAJINA KWA TSHIVENḒA

Rendani Mbuvha, David I. Adelani, Tendani Mutavhatsindi, Tshimangadzo Rakhuhu, Aluwani Mauda, Tshifhiwa Joshua Maumela, Andisani Masindi, Seani Rananga, Vukosi Marivate, Tshilidzi Marwala

**Taasisi**  
Rendani Mbuvha*,1,2, David I. Adelani3, Tendani Mutavhatsindi2, Tshimangadzo Rakhuhu4,  
Aluwani Mauda5, Tshifhiwa Joshua Maumela6, Andisani Masindi, Seani Rananga7,  
Vukosi Marivate7,8, and Tshilidzi Marwala9  
1School of Electronic Engineering and Computer Science, Queen Mary University of London.  
2School of Statistics and Actuarial Science, University of Witwatersrand  
3Department of Computer Science, University College London.  
4School of Business, National College of Ireland  
5Centre for Development Support, University of the Free State  
6School of Electrical and Electronic Engineering, University of Johannesburg  
7Department of Computer Science, University of Pretoria  
8Lelapa AI  
9United Nations University  
*Corresponding email 

## MUHTASARI

Utambuzi wa Huluki Zenye Majina (NER) una jukumu muhimu katika kazi mbalimbali za uchakataji wa lugha asilia kama vile utafutaji wa habari, uainishaji wa maandishi, na kujibu maswali. Hata hivyo, NER inaweza kuwa changamoto, hasa katika lugha zenye rasilimali chache zenye seti za data na zana zilizofafanuliwa kwa kiasi kidogo. Makala hii inachangia juhudi za kukabiliana na changamoto hizi kwa kuwasilisha MphayaNER, korasi ya kwanza ya NER ya Tshivenḓa katika uwanja wa habari. Tunaweka vipimo vya msingi vya NER kwa kuboresha modeli za kisasa zaidi kwenye MphayaNER. Utafiti pia unachunguza uhamisho bila mifano kati ya Tshivenḓa na lugha nyingine za Kibantu zinazohusiana, huku chiShona na Kiswahili zikionyesha matokeo bora. Kuongeza data ya chiShona kwenye MphayaNER pia kuligundulika kuboresha utendaji wa modeli kwa kiasi kikubwa. MphayaNER na mifano ya msingi hutolewa kwa umma.

Utambuzi wa Huluki Zenye Majina (NER) ni kazi ya uchakataji wa lugha asilia (NLP) inayohusisha kutambua na kuainisha huluki zenye majina kama vile majina ya watu, majina ya maeneo, na majina ya mashirika katika maandishi (Mohit, 2014; Eiselen, 2016). NER ni muhimu katika maombi mbalimbali ya NLP, ikiwa ni pamoja na utafutaji wa habari, uainishaji wa maandishi, na kujibu maswali. Kutambua huluki zenye majina ni changamoto, hasa katika lugha zenye rasilimali chache ambapo seti za data zilizofafanuliwa na zana za NER ni chache (Adelani et al., 2021). Tshivenḓa ni lugha ya idadi ndogo inayozungumzwa na watu takriban milioni 1.3, hasa nchini Afrika Kusini na jirani zake za kaskazini za Zimbabwe, Msumbiji na Botswana StatsSA (2016). Kwa kuzingatia idadi ndogo ya wazungumzaji asilia wa lugha hiyo, Tshivenḓa imepata umakini mdogo katika jamii ya NLP, hasa kuhusu NER. Shughuli za NER katika Tshivenḓa zimekuwa ikiishia kwenye korasi ya SADiLaR, ambayo kwa kiasi kikubwa imebaki ndani ya nyanja ya serikali (Eiselen, 2016). Kazi ya NER katika Tshivenḓa inakuwa ngumu kutokana na ukweli kwamba Tshivenḓa, kama lugha nyingine nyingi za Kibantu, ni lugha yenye utajiri wa kimofolojia na maumbo changamano ya kimofolojia ambayo yanaweza kuwa changamoto kwa mifumo ya NER (van Huyssteen & Griesel, 2014; Adelani et al., 2022). Aidha, Tshivenḓa ina rasilimali chache, ikiwa ni pamoja na seti za data zilizofafanuliwa na modeli zilizofunzwa awali, ambazo ni muhimu kwa maendeleo ya mifumo ya NER. Changamoto hizi zinaangazia haja ya kuunda mifumo ya NER iliyoboreshwa kwa Tshivenḓa, iliyosanifiwa mahsusi kushughulikia utajiri wa kimofolojia wa lugha hiyo na hali yake ya uhaba wa rasilimali. Tunashughulikia uwakilishi mdogo wa Tshivenḓa katika NER kwa kufanya uboreshaji wa modeli za lugha zilizofunzwa awali za kisasa na kuchunguza zaidi uhamisho wa lugha mtambuka bila mifano kati ya Tshivenḓa na lugha nyingine tano za Afrika.

## TSHIVENḒA

Tshivenḓa ni sehemu ya kundi la Kusini-Mashariki la lugha za Kibantu na inajulikana kwa ufanano wake na lahaja ya Karanga ya Shona, kama ilivyotajwa katika (Cassimjee, 1992). Tshivenḓa hutumia herufi za Kilatini pamoja na herufi tano zenye alama za lafudhi. Nne kati ya herufi hizi ni konsonanti za meno zenye alama ya sirkamfleksi chini yake (ḓ, ḽ, ṋ, ṱ). Moja ni nukta juu ya herufi kwa konsonanti ya kaakaa laini (ṅ). Irabu saba zinawakilishwa kwa kutumia herufi tano za irabu. J na Q hutumiwa kwa ajili ya maneno na majina ya kigeni pekee. Tshivenḓa ina muundo wa kimorfolojia wenye ngeli 21 (Musehane, 2014). Kama lugha nyingi za Kibantu, inatumia toni mbili tu - ya juu (inayoonyeshwa na alama ya akuti) na ya chini (bila alama) (Reynolds, 1997). Idadi ya wasemaji wa Tshivenḓa ni ya pili ya chini zaidi nchini Afrika Kusini baada ya wasemaji wa isiNdebele. Kama sehemu ya wazungumzaji wachache, hakujakuwa na uangalifu mkubwa wa kuhakikisha lugha hii imetiwa ndani ya majukwaa ya kidijitali, hasa vyombo vya habari.

## KORASI YA MPHAYANER

Tunatumia data kutoka Vuk'uzenzele, gazeti la kila mwezi linalochapishwa katika lugha mbalimbali, ikiwa ni pamoja na Tshivenḓa, na kitengo cha mawasiliano cha Serikali ya Afrika Kusini. Kwa utafiti huu, makala za habari za Vuk'uzenzele za Tshivenḓa zilitumiwa. Makala hizo awali zilikuwa katika muundo wa PDF, zilibadilishwa kuwa faili za maandishi kwa kutumia py2PDF (Fenniak et al., 2022), zilizosafishwa na kuwekwa viwango na kundi la utafiti la Data Science for social impact (DSFSI) katika Chuo Kikuu cha Pretoria Marivate et al. (2023); Lastrucci et al. (2023). Tunachakata awali kwa mkono faili ya maandishi iliyobadilishwa ili kupunguza makosa ya utoaji maandishi kama vile vishazi vinavyorudiwa na muunganisho au mgawanyiko wa maneno usio sahihi ili kuunda korasi ya MphayaNER.

## UFAFANUZI

Tunatumia mwongozo, mpango na lebo za ufafanuzi sawa na zile zilizotumiwa na (Adelani et al., 2021). Pia tunatumia zana ya ufafanuzi ya ELISA kwa ajili ya kuweka lebo kwenye maandishi ya Tshivenḓa. Tuliwaajiri wazungumzaji asilia 5 kwa ajili ya kuweka lebo na walifundishwa kutumia mwongozo wa MasakhaNER kwa ajili ya kuweka lebo jina la mtu binafsi (PER), shirika (ORG), eneo (LOC), na tarehe (DATE). Ili kuharakisha juhudi za ufafanuzi, tuligawa sentensi ili ifafanuliwe na wafafanuzi wawili tu. Baada ya ufafanuzi, tunatumia kipengele cha uamuzi wa mwisho cha zana ya ELISA kutambua makosa kati ya wafafanuzi. Wafafanuzi walikutana kutatua migogoro, na kwa sentensi ambazo bado zilikuwa na kutokubaliana, tulimwomba mfafanuzi mkuu wa Tshivenḓa kuamua lebo inayofaa zaidi kwa tokeni. Seti yetu mpya ya data inajulikana kama MphayaNER. Baada ya ufafanuzi na uthibitisho, tuligawanya sentensi 1,359 katika sehemu za MAFUNZO, UTHIBITISHAJI na MAJARIBIO (TRAIN, DEV, TEST) kwa uwiano wa 70%/10%/20%. Kwa jumla, seti ya data ina vipashio msingi 40,778, ambapo sehemu za MAFUNZO, UTHIBITISHAJI na MAJARIBIO zina vipashio msingi takriban 29,239, 4,212 na 7,327 mtawalia kama ilivyoonyeshwa kwenye Jedwali 1. Katika MphayaNER, kuna huluki chache kwa ujumla, tuligundua tu huluki 251 za PER, 409 za LOC, 702 za ORG, na 504 za DATE.

## MODELI ZA MSINGI NA MATOKEO

Tunatoa mifano ya msingi ya NER inayotegemea uboreshaji wa modeli za lugha zilizofunzwa awali za lugha nyingi (PLMs) – hii ndiyo mbinu ya kisasa zaidi. Tumelinganisha mDeBERTaV3 (He et al., 2021), moja ya PLMs za kisasa na PLMs mbili za Afrika, yaani AfriBERTa (Ogueji et al., 2021) na AfroXLMR Alabi et al. (2022). Tunalinganisha ukubwa mbalimbali wa modeli ya AfroXLMR (ndogo, ya msingi na kubwa). Miundo yote imefunzwa kwa epoka 20, kiwango cha kujifunza cha 5e−5.

Jedwali 1(a) linaonyesha matokeo ya MphayaNER; mfano wa AfriBERTa una matokeo mabaya zaidi (58.7 F1) kwa sababu lugha ya Tshivenḓa na lugha nyingine zinazohusiana na lugha za Bantu za Kusini hazikujumuishwa wakati wa mafunzo ya awali. mDeBERTaV3 ilipata matokeo ya kuvutia (66.4 F1) licha ya kuona lugha mbili tu za Kibantu wakati wa mafunzo ya awali (Kiswahili na isiXhosa). AfroXLMR imeona lugha nyingi zaidi za Bantu, takriban nane. Tuligundua kuwa kadri uwezo/ukubwa wa AfroXLMR unavyoongezeka, ndivyo utendaji unavyokuwa bora — AfroXLMR-small (66.1 F1), AfroXLMR-small (67.3 F1), na AfroXLMR-large (71.0 F1). Tuligundua kwamba mifano yote inatatizika kutambua DATE katika korasi.

p03-01.png

p03-02.png

(b) Matokeo ya msingi ya MphayaNER. Wastani wa majaribio 5.

Jedwali 1: Mgawanyo wa data na matokeo ya Kipimo (alama-F1) kwa MphayaNER.

p03-03.png

p03-04.png

(b) matokeo ya bila mifano na mafunzo-pamoja kwenye lebo zote za huluki zenye majina

Jedwali 2: Matokeo ya tathmini ya ujifunzaji wa uhamisho na mafunzo-pamoja kwenye MphayaNER.

Matokeo ya uhamisho: Tunachunguza jinsi lugha nyingine za Kibantu zinavyojirekebisha kwa Tshivenḓa katika mazingira ya bila mifano. Vivyo hivyo, tulilinganisha urekebishaji wa modeli ya NER iliyofunzwa kwenye lugha kadhaa za Kusini mwa Afrika katika korasi ya MasakhaNER 2.0 (Adelani et al., 2022) hadi Tshivenḓa. Lugha za chanzo za uhamisho ni chiShona (sna), Kiswahili (swa), Setswana (tsn), isiXhosa (xho), na isiZulu (zul). Pia, tunafanya uhamisho bila mifano wa korasi ya SADILAR Tshivenḓa NER inayotokana na data za serikali hadi korasi ya MphayaNER inayotokana na habari (serikali → habari). Sisi kuondolewa tag miscellaneous (MISC) na DATE tag kwa ajili ya majaribio ya msalaba-eneo tangu MphayaNER dataset haina MISC.

Jedwali 2 linaonyesha matokeo ya uhamisho wa lugha mtambuka pamoja na au bila lebo ya DATE. Matokeo yetu katika Jedwali 2(a) yanaonyesha kushuka kwa kiasi kikubwa kwa utendaji wakati wa kuhamishia Tshivenḓa kwa lugha zote. Kwa kushangaza, uhamishaji wa nyanja ya serikali (35.2 F1) kwenda MphayaNER ni mbaya zaidi hata kuliko urekebishaji wa lugha kutoka lugha nyingine za Kusini mwa Afrika (> 37.0F1), jambo linaloonyesha kuwa tofauti ya nyanja ina athari kubwa kwenye utendaji wa uhamishaji. Zaidi ya hayo, tulifanya majaribio ya uhamishaji, ikiwa ni pamoja na lebo za DATE kwa lugha tatu bora zaidi zenye matokeo bora ya uhamishaji katika Jedwali 2(a). Tuligundua kuwa Kiswahili na chiShona vina matokeo mazuri sana ya uhamisho kwa lebo ya DATE (zaidi ya 64.0 F1); utendaji wa Kiswahili haukutarajiwa hasa kwa kuwa si lugha ya Kibantu ya Kusini kama nyingine. Setswana (tsn) inaonekana kuwa bora zaidi kwenye huluki ya LOC kwa kuwa wazungumzaji asilia wa lugha hizo wako karibu kijiografia (yaani zote mbili zinazungumzwa katika eneo lilelile kaskazini-mashariki mwa Afrika Kusini). Lugha zote chanzo zinatatizika kujirekebisha kwa huluki za ORG na PER. Hatimaye, tulifanya majaribio ya mafunzo-pamoja kwa kuchanganya korasi ya MphayaNER na ile ya chiShona, Kiswahili na Setswana; tuligundua kuwa mafunzo-pamoja yanaboresha utendaji kwa pointi 2.5−3.9 za F1. Kwa ujumla, mafunzo ya pamoja tu na Setswana husababisha pointi 3.5 F1.

## HITIMISHO

Katika makala hii, tunawasilisha korasi ya kwanza ya NER ya Tshivenḓa katika nyanja ya habari kulingana na seti ya data ya Vuk'zenzele. Tunaweka vipimo vya msingi vya kazi hii kwa kuboresha modeli za lugha za kisasa zilizofunzwa awali za lugha nyingi. Pia tunachunguza uhamisho bila mifano kati ya Tshivenḓa na lugha za Kibantu zinazohusiana na kugundua kwamba Setswana na Kiswahili hutoa matokeo bora. Majaribio ya ziada yanaonyesha kuongeza MphayaNER na data ya chiShona huboresha utendaji wa modeli kwa kiasi kikubwa.

## Maelezo

1 https://github.com/rendanim/MphayaNER

2 http://salanguages.com/Tshivenda/index.htm

3 https://www.vukuzenzele.gov.za/

4 https://github.com/dsfsi/vukuzenzele-nlp/

## MAREJEO

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 2021.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Farida Cassimjee. An autosegmental analysis of Venda tonology. Taylor & Francis, 1992.

Roald Eiselen. Government domain named entity recognition for south african languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 3344–3348, 2016.

Mathieu Fenniak, Matthew Stamy, pubpub zz, Martin Thoma, Matthew Peveler, exiledkingcc, and PyPDF2 Contributors. The PyPDF2 library, 2022. URL https://pypi.org/project/PyPDF2/.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing, 2021.

Richard Lastrucci, Isheanesu Dzingirai, Jenalea Rajab, Andani Madodonga, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and za-gov-multilingual south african multilingual corpora. arXiv preprint arXiv: Arxiv-2303.03750, 2023.

Vukosi Marivate, Daniel Njini, Andani Madodonga, Richard Lastrucci, and Isheanesu Dzingirai. The vuk'uzenzele south african multilingual corpus, February 2023. URL https://doi.org/10.5281/zenodo.7598539.

Behrang Mohit. Named Entity Recognition, pp. 221–245. Springer Berlin Heidelberg, Berlin, Heidelberg, 2014. ISBN 978-3-642-45358-8. doi: 10.1007/978-3-642-45358-8 7. URL https://doi.org/10.1007/978-3-642-45358-8_7.

Prof Nelson Musehane. An analysis of common methods of number distinction in tshivenda. IOSR Journal of Humanities and Social Science, 19(3):06–12, 2014. doi: 10.9790/0837-19360612.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021. mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

William T Reynolds. Post-high tone shift in venda nominals. Ms., University of the Witwatersrand, 1997.

StatsSA. Community survey 2016, 2016. URL https://www.statssa.gov.za/?page_id=3839.

Gerhard B van Huyssteen and Marissa Griesel. Translation technology in south africa. In Routledge Encyclopedia of Translation Technology, pp. 365–374. Routledge, 2014.
