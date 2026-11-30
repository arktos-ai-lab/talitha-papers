> Machine translation (sw) of "Using Punkt for Sentence Segmentation in non-Latin Scripts: Experiments on Kurdish (Sorani) Texts" by Roshna Omer Abdulrahman, Hossein Hassani, https://arxiv.org/abs/2004.14134, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutumia PUNKT kwa kugawa sentensi katika maandiko yasiyo ya Kilatini: majaribio katika maandishi ya Kikurdi (Sorani)

Roshna Omer Abdulrahman, Hossein Hassani

**Taasisi**  
Roshna Omer Abdulrahman, Hossein Hassani  
Department of Computer Science and Engineering  
University of Kurdistan Hewlêr  
Kurdistan Region - Iraq  


## MUHTASARI

Ugawaji ni hatua ya msingi kwa kazi nyingi za Usindikaji wa Lugha Asilia. Lugha ya Kikurdi ni lugha yenye lahaja nyingi na yenye rasilimali chache, inayoandikwa kwa herufi tofautitofauti. Ukosefu wa korasi mbalimbali zilizogawanywa ni mojawapo ya vizuizi vikubwa katika usindikaji wa lugha ya Kikurdi. Tulitumia Punkt, mbinu isiyosimamiwa ya ujifunzaji wa mashine, kugawanya korasi ya Kikurdi ya lahaja ya Sorani, iliyoandikwa kwa herufi za Kiajemi-Kiarabu. Kwa mujibu wa fasihi, tafiti za kutumia Punkt kwenye data zisizo za Kilatini ni chache. Katika jaribio letu, tulifanikiwa kupata alama ya F1 ya 91.10% na kuwa na Kiwango cha Hitilafu cha 16.32%. Kiwango cha juu cha makosa kinatokana hasa na hali ya vifupisho katika Kikurdi na kwa sehemu kwa sababu ya nambari za mpangilio. Data inapatikana kwa umma katika https://github.com/KurdishBLARK/KTC-Segmented kwa matumizi yasiyo ya biashara chini ya leseni ya CC BY-NC-SA 4.0.

## 1 UTANGULIZI

Kikurdi ni lugha ya Kihindi-Kiulaya yenye lahaja nyingi, ambayo imeandikwa kwa maandishi kadhaa na inazungumzwa na takriban watu milioni 30 katika nchi mbalimbali (Hassani, 2018). Lugha hii inachukuliwa kama lugha isiyo na vyanzo vya kutosha, hasa kutokana na ukosefu wa vyanzo vya kidijitali kwa ajili ya usindikaji wa lugha (Ahmadi et al., 2019).

Tunatumia Punkt (Kiss & Strunk, 2006), mbinu isiyosimamiwa ya ujifunzaji wa mashine, kugawanya Kurdish Textbook Corpus - KTC (Abdulrahman et al., 2019), ambayo ni katika lahaja ya Sorani, iliyoandikwa katika maandishi ya Kiajemi-Kiarabu. Ugunduzi wa Mipaka ya Sentensi (SBD) una baadhi ya matatizo katika Kisorani (Esmaili, 2012), na kwa ujuzi wetu, kwa sasa, hakuna korasi iliyogawanywa inayopatikana kwa umma kwa Kisorani.

Tunaonyesha kuwa Punkt inafanya kazi kwa ufanisi kwenye herufi zisizo za Kilatini, jambo linaloashiria kwamba inaweza kutumika kuongeza kasi ya mchakato wa ugawaji wa maandishi siyo tu kwa maandishi ya Kikurdi yaliyoandikwa kwa herufi za Kiarabu-Persia, bali pia kwa lugha zinazokabiliwa na hali inayofanana.

Sehemu iliyobaki ya makala hii imepangwa kama ifuatavyo. Sehemu ya 2 inataja mbinu ya mgawanyiko. Sehemu ya 3 inaonyesha majaribio, matokeo, na majadiliano. Hatimaye, Sehemu ya 4 inahitimisha makala na inapendekeza kazi ya siku zijazo kwenye mada hiyo.

## 2 MBINU

Njia kuu tatu za SBD zipo, za msingi wa kanuni, za kujifunza kwa mashine chini ya usimamizi, na za kujifunza kwa mashine bila usimamizi (Read et al., 2012). Kwa kutumia Punkt kwenye KTC, tunachukua njia ya mwisho kwa sababu haihitaji korasi yenye ufafanuzi.

KTC inajumuisha masomo 12 ya elimu ya vitabu vya shule za msingi na sekondari (K-12) yenye tokeni 693,800 (aina 110,297). Tunagawanya korasi katika 90-10% kwa ajili ya seti ya maendeleo (dev) na seti ya jaribio, mtawalia. Sehemu hii inashughulikia kila somo kwa kila ngazi. Tunafunza kigawanyaji cha sentensi cha Punkt kwenye seti ya maendeleo ya korasi.

Ili kufanya kazi ya ugawaji kuwa sahihi zaidi, pamoja na ufafanuzi wa kawaida, tunadhani kuwa sentensi pia inaweza kuwa mfululizo wa maneno (tokeni) kwenye mstari mmoja ambao haufuatiwi na alama ya uakifishaji ya mwisho wa sentensi, kama vile ., ?, na !. Kwa mfano, kurasa za kichwa cha kitabu hazimaliziki kwa alama za uakifishaji. Pia tunatambua vifupisho ili kuruhusu Punkt kufanya SBD kwa utata mdogo.

Tunajaribu njia yetu kwenye seti ya jaribio kwa mkono kwa kutenganisha 10% ya sentensi zilizogawanywa upya. Tunatathmini vipimo vya utendaji, ushabaha, kumbuko tambuzi, kiwango cha makosa, na alama ya F1.

## 3 MATOKEO NA MJADALA

Tuligawa seti ya maendeleo kwa vitengo vya maneno kwa kutumia kigawanyaji maneno cha NLTK (Bird et al., 2009), na tukafunza kigawanyaji sentensi maalum cha Punkt kwenye seti hiyo ya maendeleo. Tulilisha seti ya majaribio iliyogawanywa maneno kwenye kigawanyaji sentensi maalum na kuhifadhi kila faili kama faili ya XML ya sentensi zilizowekwa alama za mwanzo na mwisho wa sentensi ¡s¿ na ¡/s¿, mtawalia (tazama Kielelezo 1).

Tulijaribu kigawanyaji cha sentensi kwenye seti ya jaribio, na tukakikagua kwa mkono kwa kuongeza sifa ya "aina" kwenye kila sentensi iliyogawanywa kwa thamani: tp (chanya halisi), tn (hasi halisi), fp (chanya potofu), na fn (hasi potofu).

Tuliona kwamba vifupisho kama vile (.د Dr.), pamoja na namba za mpangilio, husababisha sentensi kugawanywa. Kama Kielelezo 1 kinavyoonyesha, alama ya uakifishaji baada ya namba hubadilika, inabadilika kutoka nukta hadi kistari, na kistari chini (.,-,_), jambo ambalo linachanganya kigawanyaji na kuzalisha vipengee vingi vya uwongo.

Tulijaribu seti ileile ya majaribio kwa kuzingatia vifupisho vitano (.د Dr.; .پ professor; خ.د S.W; .م teacher; ز‌.‌پ A.D). Tulipata matokeo mapya yaliyoonyesha kuwa kutambua vifupisho kungeboresha matokeo. Pale tu kutumia Punk bila vigezo, Ushabaha (80.64%) ulikuwa chini ikilinganishwa na (83.67%), huku kumbuko tambuzi ikisalia bila kubadilika katika (100%). Tofauti ya kiwango cha makosa ilionekana; ilishuka kutoka (19.35%) hadi (16.32%). Hatimaye, alama ya F1 iliongezeka kutoka (89.28%) hadi (91.10%)

p02-05.png

Picha 1: Mfano wa ugawaji wa sentensi kwa namba za mpangilio.

## 4 HITIMISHO

Tuligawanya maandishi ya Kikurdi Sorani kuwa sentensi kwa kutumia Punkt, ambayo inafuata njia ya ujifunzaji wa mashine isiyo na usimamizi. Majaribio yalionyesha alama ya F1 ya 91.10% na kiwango cha makosa ya 16.32% wakati wa kutoa kifupisho kama vigezo, lakini tulipokea usahihi wa 19.35% vinginevyo. Seti ya data ingeweza kuzingatiwa kama sehemu ya BLARK ya Kikurdi.

Kwa siku zijazo, tunavutiwa na kutumia mbinu nyingine na, pale inapowezekana, kuunganisha ile ya sasa na mbinu zinazotegemea kanuni ili kuboresha usahihi wa njia hiyo.

## Maelezo

1 Vifupisho katika lugha ya Kikurdi, hasa katika maandiko yaliyoandikwa kwa herufi za Kiajemi-Kiarabu, ni nadra sana ikilinganishwa na akronimu (Microsoft, 2020).

## MAREJEO

Roshna Omer Abdulrahman, Hossein Hassani, and Sina Ahmadi. Developing a fine-grained corpus for a less-resourced language: the case of kurdish. arXiv preprint arXiv:1909.11467, 2019.

Sina Ahmadi, Hossein Hassani, and John P. McCrae. Towards Electronic Lexicography for the Kurdish Language. In Proceedings of the eLex 2019 conference, pp. 881–906, Sintra, Portugal, 1–3 October 2019. Brno: Lexical Computing CZ, s.r.o.

Steven Bird, Ewan Klein, and Edward Loper. Natural language processing with Python: analyzing text with the natural language toolkit. " O'Reilly Media, Inc.", 2009.

Kyumars Sheykh Esmaili. Challenges in kurdish text processing. arXiv preprint arXiv:1212.0074, 2012.

Hossein Hassani. Blark for multi-dialect languages: towards the kurdish blark. Language Resources and Evaluation, 52(2):625–644, 2018.

Tibor Kiss and Jan Strunk. Unsupervised multilingual sentence boundary detection. Computational Linguistics, 32(4):485–525, 2006.

Microsoft. Central kurdish style guide, 2020. URL https://download.microsoft.com/download/9/3/e/93e78571-06f6-4f83-a4fc-beba2e941e28/ckb-irq-styleguide.pdf.

Jonathon Read, Rebecca Dridan, Stephan Oepen, and Lars Jørgen Solberg. Sentence boundary detection: A long solved problem? Proceedings of COLING 2012: Posters, pp. 985–994, 2012.
