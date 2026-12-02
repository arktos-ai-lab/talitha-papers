> Machine translation (sw) of "The Effect of Domain and Diacritics in Yorùbá-English Neural Machine Translation" by David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, Cristina España-Bonet, https://arxiv.org/abs/2103.08647, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Athari ya Kikoa na Alama za Diakritiki katika Tafsiri ya Mashine ya Neva ya Yorùbá-Kiingereza

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, Cristina España-Bonet

**Taasisi**  
David Ifeoluwa Adelani∗  
  
Spoken Language Systems Group (LSV), Saarland University, Germany & Masakhane NLP  
Dana Ruiter∗  
  
Spoken Language Systems Group (LSV), Saarland University, Germany  
Jesujoba O. Alabi∗  
  
Max Planck Institute for Informatics, Saarbrücken, Germany & Masakhane NLP  
Damilola Adebonojo  
  
Alamoja Yoruba & Masakhane NLP  
Adesina Ayeni  
  
Yobamoodua Cultural Heritage (YMCH)  
Mofe Adeyemi  
  
Defence Space Administration, Abuja, Nigeria & Masakhane NLP  
Ayodele Awokoya  
  
University of Ibadan, Nigeria & Masakhane NLP  
Cristina España-Bonet  
  
DFKI GmbH, Saarland Informatics Campus, Saarbrücken, Germany

## Muhtasari

Tafsiri ya mashine yenye lugha nyingi sana (MT) imeonyesha uwezo wa kushangaza, ikiwa ni pamoja na tafsiri ya sifuri na ya matukio machache kati ya jozi za lugha zenye rasilimali chache. Hata hivyo, mifano hii mara nyingi huchunguzwa kwa lugha zenye rasilimali nyingi kwa kudhani kwamba hujumlisha kwa zile zenye rasilimali chache. Ugumu wa kutathmini mifano ya MT kwenye jozi za rasilimali za chini mara nyingi hutokana na ukosefu wa seti za takwimu za tathmini. Katika makala haya, tunawasilisha MENYO-20k, korasi sambamba ya kwanza ya vikoa vingi yenye mkazo maalum kwenye tahajia safi kwa ajili ya Kiyorùbá-Kiingereza ikiwa na migawanyo sanifu ya mafunzo-mtihani kwa upimaji. Tunatoa vigezo kadhaa vya kupimia vya MT ya neva na kulinganisha na utendaji wa mifano maarufu ya MT iliyofunzwa awali (yenye lugha nyingi sana) kwa seti ya majaribio isiyofanana na nyanja zake ndogo. Kwa kuwa mifano hii iliyofunzwa mapema hutumia kiasi kikubwa cha data yenye ubora usiohakika, pia tunachambua athari za diacritics, sifa kuu ya Yorùbá, katika data ya mafunzo. Tunachunguza jinsi na lini hali hii ya mafunzo inavyoathiri ubora wa mwisho na uelewa wa tafsiri. Mifano yetu inazidi kwa kiasi kikubwa mifano ya lugha nyingi sana kama vile Google (+8.7 BLEU) na Facebook M2M (+9.1 BLEU) wakati wa kutafsiri kwa Yorùbá, ikiweka kiwango cha ubora cha juu kwa utafiti wa siku zijazo.

## 1 Utangulizi

Tafsiri ya mashine ya neva (NMT) hupata utendaji wa ubora wa juu wakati kiasi kikubwa cha sentensi sambamba kinapatikana (Barrault et al., 2020). Korasi kubwa na za bure za sentensi sambamba zinapatikana kwa idadi ndogo ya jozi na vikoa vyenye rasilimali nyingi. Hata hivyo, kwa lugha zenye rasilimali chache kama vile Yorùbá (yo), mtu anaweza kupata sentensi chache tu za sambamba mtandaoni. Katika hali bora, yaani kuna kiasi fulani cha data sambamba, mtu anaweza kutumia Biblia — Biblia ni rasilimali inayopatikana zaidi kwa lugha zenye rasilimali chache (Resnik et al., 1999)— na JW300 (Agić na Vulić, 2019). Angalia kwamba korasi zote mbili ni za kikoa cha kidini na hazijumlishi vizuri kwenye vikoa maarufu kama vile habari na mazungumzo ya kila siku.

Katika makala hii, tunashughulikia tatizo hili kwa jozi ya lugha ya Yorùbá-Kiingereza (yo–en) kwa kuunda seti ya data sambamba ya vikoa vingi, MENYO-20k, ambayo tunaitoa kwa umma kwa leseni ya CC BY-NC 4.0. Ni seti ya data ya heterojeni ambayo inajumuisha maandishi yaliyopatikana kutoka kwa makala za habari, mazungumzo ya TED, nakala za filamu na redio, maandishi ya sayansi na teknolojia, na makala nyingine fupi zilizokusanywa kutoka kwenye wavuti na kutafsiriwa na watafsiri wa kitaalamu. Kulingana na mgawanyiko wa mafunzo-maendeleo-majaribio unaotokea, tunatoa benchmark kwa kazi ya tafsiri ya yo-en kwa utafiti wa baadaye wa jozi hii ya lugha. Hii inatuwezesha kutathmini kwa usahihi ujumla wa mifano ya MT iliyofunzwa kwenye JW300 na Biblia kwenye vikoa vipya. Tunachunguza zaidi mbinu za ujifunzaji hamishi zinazoweza kutumia jozi elfu chache za sentensi kwa urekebishaji wa kikoa. Hatimaye, tunachambua athari ya alama za sauti za Yorùbá kwenye ubora wa tafsiri wa mifumo ya MT iliyofunzwa awali, tukijadili kwa undani jinsi hii inavyoathiri uelewa wa maandishi yaliyotafsiriwa hasa katika mwelekeo wa en-yo. Tunaonyesha faida ya urejeshaji wa alama za diacritic kiotomatiki katika kushughulikia tatizo la alama za diacritic zenye kelele.

## 2 Lugha ya Yorùbá

Lugha ya Yorăbá ndiyo lugha ya tatu inayozungumzwa zaidi barani Afrika, na ni ya asili katika nchi ya kusini - magharibi mwa Nigeria na Jamhuri ya Benin. Ni mojawapo ya lugha za kitaifa nchini Nigeria, Benin na Togo, na inazungumzwa katika maeneo yote ya Afrika Magharibi. Lugha hiyo ni ya jamii ya Niger-Congo, na inazungumzwa na wazungumzaji wenyeji zaidi ya milioni 40 (Eberhard et al., 2019).

Yorùbá ina herufi 25 bila herufi za Kilatini c, q, v, x na z, na pamoja na herufi za ziada ẹ, gb, ṣ, ọ. Yorùbá ni lugha ya toni yenye toni tatu: chini, kati na juu. Toni hizi zinawakilishwa na alama ya grave (k.m. "à"), alama ya macron ya hiari (k.m. "ā") na alama ya acute (k.m. "á") mtawalia. Toni hizi zinatumiwa kwenye irabu na nasali za silabi, lakini toni ya kati kwa kawaida hupuuzwa katika maandishi. Maelezo ya toni na underdots ni muhimu kwa ajili ya kutamka sahihi ya maneno. Mara nyingi, makala zilizoandikwa mtandaoni, ikiwa ni pamoja na makala ya habari kama vile BBC hupuuza alama za diacritic. Kutozingatia alama za diacritic hufanya iwe vigumu kutambua au kutamka maneno isipokuwa pale yanapoingizwa katika muktadha. Kwa mfano, èdè (lugha), edé (krayfish), ẹdẹ (mji nchini Nigeria), ẹ̀dẹ (mtego) na ẹ̀dẹ̀ (roshani) zitawekwa ramani kuwa ede bila alama za matamshi.

Tafsiri ya mashine inaweza kujifunza kutofautisha maana ya maneno na kuzalisha Kiingereza sahihi hata kwa Yorùbá isiyo na alama za sauti. Hata hivyo, haiwezekani kuzalisha Yorùbá sahihi ikiwa data ya mafunzo haina alama za sauti. Moja ya madhumuni ya kazi yetu ni kujenga korasi yenye alama za sauti sahihi na kamili katika nyanja kadhaa.

## 3 MENYO-20k

Ukusanyaji wa dataset ulichochewa na ukosefu wa uwezo wa mifano ya tafsiri ya mashine iliyofundishwa kwenye JW300 kujumlisha kwa maeneo mapya (∀ et al., 2020). Ingawa ∀ et al. (2020) walitathmini hili kwa Kiyorùbá kwa alama za juu za kushangaza za BLEU, tathmini ilifanywa kwa mifano michache sana kutoka vikoa vya COVID-19 na Mazungumzo ya TED vyenye sentensi 39 na 80 mtawalia. Tukichochewa na seti ya data ya FLoRes kwa Kinepali na Kisinhala (Guzmán et al., 2019), tunaunda seti ya majaribio ya ubora wa juu kwa Kiyorùbá-Kiingereza yenye maelfu machache ya sentensi katika vikoa tofauti ili kuangalia ubora wa miundo ya MT ya kiviwanda, miundo ya MT iliyofunzwa awali, na miundo ya MT inayotegemea korasi maarufu kama vile JW300 na Biblia.

p03-patch01.png

Jedwali 1: Kushoto: Ukusanyaji wa data. Kulia: Vikoa vya MENYO-20k na migawanyo ya mafunzo, maendeleo na majaribio (juu); takwimu za korasi sanifu zilizotumika katika kazi hii (chini).

## 3.1 Ukusanyaji wa Takwimu kwa MENYO-20k

Jedwali 1 linafupisha maandishi yaliyokusanywa, chanzo chao, lugha asilia ya maandishi na idadi ya sentensi kutoka kila chanzo. Tulikusanya korasi sambamba zinazopatikana bure mtandaoni (k.m. JW News) na korasi za lugha moja ambazo tunapenda kuzitafsiri (k.m. mazungumzo ya TED) ili kujenga korasi ya MENYO-20k. Habari za JW ni tofauti na JW300 kwa sababu zinaripoti habari tu, na tumethibitisha kwa mikono kwamba hazipo katika JW300. Baadhi ya sentensi chache zilitolewa na watafsiri wa kitaalamu kama vile "maandishi mafupi" katika Jedwali 1. Usimamizi wetu wa data ulifuata hatua mbili: (1) tafsiri ya maandishi ya lugha moja yaliyotambaa kutoka kwenye mtandao na watafsiri wa kitaalamu; (2) uhakiki wa tafsiri, tahajia na alama za diacritic kwa maandishi sambamba yaliyopatikana mtandaoni na kutafsiriwa. Maandishi yaliyopatikana kutoka kwenye mtandao ambayo yalionekana kuwa na ubora wa juu yalithibitishwa mara moja, mengine yalithibitishwa mara mbili. Uhakiki wa tafsiri na diacritics ilifanyika na wataalamu watafsiri na wafanyakazi wa kujitolea ambao ni wasemaji wa asili.

Jedwali 1 upande wa kulia (juu) linafupisha takwimu za seti ya data ya MENYO-20k yenye sentensi 20,100 zinazolingana zilizogawanywa kuwa sentensi 10,070 za mafunzo, sentensi 3,397 za maendeleo, na sentensi 6,633 za majaribio. Gawio la majaribio lina vikoa 6, 3 kati yake vina sentensi zaidi ya 1000 na vinaweza kutumika kama seti za majaribio za kikoa kwa ajili yao wenyewe.

## 3.2 Korasi Nyingine za Kiyorùbá na Kiingereza

Korasi sambamba Kwa majaribio yetu, tunatumia korasi sambamba mbili zinazopatikana kwa wingi kutoka kikoa cha dini, Biblia na JW300 (Jedwali 1, chini). Toleo sambamba la Biblia halipatikani, kwa hivyo tunalinganisha mistari kutoka New International Version (NIV) kwa Kiingereza na toleo la Bible Society of Nigeria (BSN) kwa Yorùbá. Baada ya kuunganisha mistari hiyo, tunapata sentensi 30,760 zinazolingana. Pia, tunapakua korasi sambamba ya JW300 ambayo inapatikana kwa aina mbalimbali za jozi za lugha zenye rasilimali chache. Ina korasi sambamba kutoka Kiingereza hadi lugha 343 zilizo na maandishi yanayohusiana na dini. Kutoka kwenye korasi ya JW300, tunapata jozi za sentensi 459,871 ambazo tayari zimegawanywa vipashio kwa kutumia Polyglot (Al-Rfou, 2015).

p04-01.png

Kielelezo 1: Juu: Utata wa modeli ya lugha ya KenLM ya 5-gram iliyojifunza kwenye korasi tofauti za mafunzo na kujaribiwa kwenye vikundi vidogo vya MENYO-20k kwa Kiingereza (kushoto) na Kiyorùbá (kulia) mtawalia. Chini: Ufunikaji wa msamiati (%) wa vikundi vidogo tofauti vya seti ya majaribio ya MENYO-20k kwa kila seti ya mafunzo kwa Kiingereza (kushoto) na Kiyorùbá (kulia).

Korasi za Lugha Moja Tunatumia data za ziada za lugha moja kufunza mfumo wa MT unaotumia usimamiaji nusu kwa kutumia tafsiri ya nyuma. Matini za lugha moja za Kiyorùbá zinatoka katika korasi ya upachikaji ya Kiyorùbá (Alabi et al., 2020), kitabu kimoja cha ziada ("Ojowu") kwa ruhusa ya mwandishi, JW300-yo, na Bible-yo. Tunatumia maandishi ya Yorùbá ambayo yameandikwa kwa diacritics sahihi tu. Ili kuweka mada katika korasi za lugha moja za Kiyorùbá na Kiingereza karibu, tunachagua tovuti mbili za habari za Nigeria (The Punch Newspaper na Voice of Nigeria) kwa ajili ya korasi ya lugha moja ya Kiingereza. Habari zilizochukuliwa zilifunika makundi kama vile siasa, biashara, michezo na burudani. Kwa ujumla, tunakusanya sentensi 475,763 za lugha moja kutoka kwenye tovuti.

## 3.3 Uchambuzi wa Eneo la Seti ya Data

MENYO-20k, kwa makusudi, ni tofauti sana. Katika sehemu hii tunachambua tofauti na jinsi vikoa (vidogo) vyake vinavyojitenga na sifa za korasi za Kiyorùbá-Kiingereza zinazotumika kwa kawaida kwa MT.

Kutofautisha uwanja wa seti ya data ni kazi ngumu. Baadhi ya vipimo vilivyotumika awali vinahitaji ama korasi kubwa au msamiati bainifu wa kikoa (Beyer et al., 2020; España-Bonet et al., 2020). Hapa, hatuna nyenzo hizi na tunaripoti msamiati unaopishana kati ya seti za mafunzo na seti za majaribio na "perplexity" inayozingatiwa katika seti za majaribio wakati modeli ya lugha (LM) inapofunzwa kwenye korasi za mafunzo za MT.

Ili kukadiria viwango vya perplexity, tunafunza mfano wa lugha wa daraja la 5 kwa kutumia KenLM (Heafield, 2011) kwenye kila moja ya sehemu tatu za data za mafunzo: JW300 (inayoitwa C2 kwa kifupi kwenye jedwali), JW300+Bible (C3), JW300+Bible+MENYO-20k (C4). Kwa kufuata mikondo ya kawaida ya uchakataji wa NMT (tazama kifungu kidogo cha 4.2), tunafanya usimbaji wa jozi-baiti (BPE) (Sennrich et al., 2016) kwenye korasi ili kuepuka idadi kubwa ya vipashio msingi visivyo vya msamiati ambavyo, kwa korasi ndogo, vinaweza kubadilisha uwezekano wa LM. Kwa kila moja ya mifano ya lugha iliyotokana, tunapima wastani wa utata wao katika maeneo tofauti ya seti ya mtihani ili kutathmini tofauti za uundaji wa uwanja (Kielelezo 1, juu). Kama ilivyotarajiwa, perplexity ya wastani hupungua wakati wa kuongeza data zaidi za mafunzo. Kwa sababu ya kikoa finyu cha JW300 na Biblia, mtindo wa kifasihi unaokaribia kikoa cha Vitabu, kupungua kwa perplexity ni kidogo wakati wa kuongeza data ya ziada ya Biblia kwenye JW300, yaani −8% (en) na −11% (yo). Kwa kuvutia, JW300 na Biblia pia zinaonekana kuwa karibu na kikoa cha TED (viwango vya chini vya 1 na vya 2 vya utata kwa en na yo mtawalia), jambo ambalo linaweza kutokana na maudhui ya mazungumzo/monologia katika korasi zote mbili za mafunzo. Kuongeza korasi ya MENYO-20k yenye vikoa mbalimbali kunapunguza kwa kiasi kikubwa perplexity katika vikoa vyote, kukiwa na upungufu mkubwa wa −66% kwenye IT (yo) na upungufu mdogo zaidi wa −1% kwenye Vitabu (en). Alama za perplexity zinahusiana vibaya na alama za BLEU zinazotokana katika Jedwali 3, zikiwa na Pearson's r (r) ya −0.367 (en) na −0.461 (yo), ikisisitiza kwamba tofauti za muundo wa kikoa kati ya vikundi vya mafunzo na majaribio ndio sababu kuu ya tofauti katika ubora wa tafsiri.

Pia, ili kutathmini tofauti za uwanja wa maneno, tunahesabu ufikiaji wa kamusi (tokenized, si byte-pair encoded ) wa maeneo tofauti ya seti ya mtihani na kila moja ya seti ndogo za mafunzo (Kielelezo 1, chini). Ufikivu wa msamiati huongezeka kwa kiasi kikubwa wakati MENYO-20k inapojumuishwa. Hata hivyo, ingawa ufikivu wa msamiati na wastani wa perplexity zina uhusiano mkali (hasi), r = -0.756 (en) na r = -0.689 (yo), perplexity ya juu haimaanishi lazima ufikivu wa msamiati wa chini. Kwa mfano, upatikanaji wa maneno katika uwanja wa IT na JW300 ni mkubwa (91% kwa en) licha ya kusababisha mkanganyiko mkubwa (765 kwa en). Kwa ujumla, upatikanaji wa maneno katika seti za majaribio ni kiashiria kidogo cha matokeo ya utendaji wa tafsiri kuliko utata, ikionyesha uhusiano dhaifu tu kati ya upatikanaji wa maneno na BLEU, na r = 0.150 na r = 0.281 kwa en na yo kulingana.

## 4 Tafsiri ya Mashine ya Neva kwa Yorùbá-Kiingereza

## 4.1 Mifumo

NMT iliyosimamiwa Tunatumia muundo wa transformer-base uliopendekezwa na Vaswani et al. (2017) kama ulivyotekelezwa katika Fairseq (Ott et al., 2019). Tunaweka dropout kwenye 0.3 na ukubwa wa kundi kwenye tokeni 10,240. Kwa ajili ya uboreshaji, tunatumia adam (Kingma na Ba, 2015) yenye β<sub>1</sub> = 0.9 na β<sub>2</sub> = 0.98 na kiwango cha kujifunza cha 0.0005. Kiwango cha kujifunza kina sasisho la joto la hatua 4000, kwa kutumia kazi ya hasara ya msalaba-entropi iliyolainishwa lebo yenye thamani ya kulainisha lebo ya 0.1.

Usimamizi nusu kupitia tafsiri-nyuma ya kurudiarudia Tunatumia mfumo bora wa kusimamiwa kutafsiri korasi za lugha moja zilizoelezwa katika sehemu ya 3 na kutoa tafsiri-nyuma 476k. Data hizi zinatumiwa pamoja na korasi asilia kufunza mfumo mpya. Mchakato huo unarudiwa hadi muunganiko.

Uboreshaji modeli wa mT5 Tunachunguza mbinu ya ujifunzaji hamishi kwa kuboresha modeli ya lugha nyingi sana iitwayo mT5 (Xue et al., 2021). mT5 ilikuwa imetengenezwa awali kwa kutumia tokeni 6.3T zilizotoka kwenye Common Crawl katika lugha 101 (ikiwemo Yorùbá). Njia hii tayari imeonyesha matokeo ya ushindani katika lugha nyingine (Tang et al., 2020). Katika majaribio yetu, tunatumia mT5-base, modeli yenye vigezo milioni 580. Tulihamisha vigezo vyote vya mfano ikiwa ni pamoja na msamiati wa kisehemu cha neno.

Mifumo ya NMT Inayopatikana kwa Umma Tunatathmini zaidi utendaji wa mifumo mitatu ya NMT ya lugha nyingi: OPUS-MT (Tiedemann na Thottingal, 2020), Google Multilingual NMT (GMNMT) (Arivazhagan et al., 2019) na M2M-100 ya Facebook (Fan et al., 2020) yenye vigezo 1.2B. Waigaji wote watatu waliyofunzwa awali huzoezwa katika lugha zaidi ya 100. Wakati GMNMT na M2M-100 ni modeli moja ya lugha nyingi, modeli za OPUS-MT ni za kila mwelekeo wa tafsiri, k.m. yo–en. Tunazalisha tafsiri za seti ya majaribio kwa kutumia kiolesura cha Google Translate, na OPUS-MT kwa kutumia Easy-NMT. Kwa M2M-100, tunatumia Fairseq kutafsiri seti ya majaribio.

## 4.2 Mipangilio ya Majaribio

Data na Uchakataji Awali Kwa majaribio ya MT, tunatumia sehemu ya mafunzo ya korasi yetu ya MENYO-20k na korasi nyingine mbili sambamba, Bible na JW300 (sehemu ya 3). Kwa kurekebisha hyperparameta, tunatumia mgawanyiko wa maendeleo wa data ya vikoa vingi ambayo ina jozi 3,397 za sentensi na kwa upimaji tunatumia mgawanyiko wa upimaji wenye sentensi sambamba 6,633. Ili kuhakikisha kuwa korasi zote sambamba ziko katika muundo sawa, tunabadilisha maandishi ya Kiyorùbá katika seti ya data ya JW300 kuwa Unicode Normalization Form Composition (NFC), muundo wa maandishi ya Kiyorùbá katika Biblia na seti ya data ya vikoa vingi. Mfuatano wetu wa usindikaji wa awali unajumuisha usawazishaji wa uakifishaji, tokenization, na truecasing. Kwa usawa wa alama ya uakifishaji na truecasing, tunatumia zana ya Moses (Koehn et al., 2007) huku kwa tokenization, tunatumia Polyglot, kwani ni tokenizer inayotumika katika JW300. Tunatumia BPE ya pamoja, na kizingiti cha msamiati cha 20 na operesheni 40k za kuunganisha.

Vipimo vya Tathmini Ili kutathmini mifano, tunatumia alama ya BLEU iliyotolewa kwa tokeni (Papineni et al., 2002) iliyotekelezwa katika multi-bleu.perl na vipindi vya kujiamini (p = 95%) katika paketi ya kupima alama. Kwa kuwa alama za diacritics zinatumika kwenye herufi binafsi, pia tunatumia chrF, alama ya F1 ya n-gramu ya herufi (Popović, 2015), kwa tafsiri za en-yo.

Diacritization Otomatiki Ili kufanya diacritization otomatiki ya matokeo ya Google MNMT na M2M-100 kwa kulinganisha, tunafunza mfumo wa diacritization otomatiki kwa kutumia mpangilio wa NMT unaosimamiwa. Tunatumia upande wa Yorùbá wa MENYO-20k na JW300, ambazo hutumia diacritization thabiti. Tunagawanya korasi iliyopatikana katika sehemu za mafunzo (sentensi 458k), majaribio (sentensi 517) na maendeleo (sentensi 500). Tunatumia BPE ndogo ya operesheni 2k za kuunganisha kwenye data. Tunatumia kelele kwenye alama za sauti kwa i) kuondoa alama ya sauti kwa nasibu kwa uwezekano p = 0.3 na ii) kubadilisha alama ya sauti kwa nasibu kwa p = 0.3. Toleo lililoharibika la korasi linatumika kama data chanzi, na modeli ya NMT inafunzwa kuunda upya alama za matamshi asilia. Katika seti ya mtihani, ambapo chanzo kilichoharibika kina BLEU (usahihi) wa 19.0 (29.8), kurejesha alama za diacritics kwa kutumia mfumo wetu kusababisha BLEU (usahihi) wa 87.0 (97.1), hivyo ongezeko kubwa la + 68.0 (+ 67.3) mtawalia.

## 4.3 Tathmini Otomatiki

Sisi hufundisha injini nne za msingi za NMT kwenye seti ndogo tofauti za data za mafunzo: Biblia (C1), JW300 (C2), JW300+Biblia (C3) na JW300+Biblia+MENYO-20k (C4). Zaidi, tunachambua athari ya uboreshaji modeli kwa tafsiri ya ndani ya kikoa. Kwa ajili ya hili, tunarekebisha modeli iliyokamilika iliyofunzwa kwenye JW300+Biblia kwenye MENYO-20k (C3+Transfer) na, kwa ufanano, tunarekebisha modeli iliyokamilika iliyofunzwa kwenye JW300+Biblia+MENYO-20k kwenye MENYO-20k (C4+Transfer). Hii inazalisha mifano sita ya NMT kwa jumla kwa en-yo na yo-en kila mmoja. Utendaji wao wa tafsiri unapimwa kwenye seti kamili ya majaribio ya MENYO-20k (Jedwali 2, juu) na baadaye tunachambua tafsiri ndani ya kikoa katika Jedwali 3.

p07-01.png

Jedwali la 2: BLEU iliyogawanywa kwa tokeni na vipindi vya uhakika (p = 95%) na alama za chrF kwenye jaribio kamili kwa miundo ya NMT iliyofunzwa kwenye vikundi vidogo tofauti vya data ya mafunzo C<sub>i</sub> (juu) na utendaji wa mifumo ya nje (chini). Kwa Kiyorùbá, tunachambua athari ya uwekaji alama za matamshi: en–yop hutumia kiweka alama za matamshi cha ndani kwenye tafsiri zilizopatikana kutoka kwa miundo iliyofunzwa awali na yo–enu huripoti matokeo kwa kutumia maandishi ya Kiyorùbá yasiyo na alama za matamshi kama sentensi chanzi za mafunzo (tazama maandishi). Matokeo ya juu zaidi kwa kila kundi yamepigwa mstari na kwa ujumla yamekolezwa wino.

Kama ilivyotarajiwa, alama za BLEU zilizopatikana baada ya mafunzo kwenye Biblia pekee (C1) ni chini, na BLEU 2.2 na 1.4 kwa en-yo na yo-en mtawalia, jambo ambalo linatokana na kiasi chake kidogo cha data ya mafunzo. Mafunzo kwenye korasi kubwa ya JW300 (C2) husababisha alama za juu zaidi za BLEU 7.5 (en–yo) na 9.6 (yo–en), huku kuiunganisha na Biblia (C3) kunaongoza tu kwenye ongezeko dogo la BLEU +0.6 na +1.2 kwa en-yo na yo-en mtawalia. Wakati wa kuongeza zaidi MENYO-20k (C4) kwenye data ya mafunzo, ubora wa tafsiri huongezeka kwa +2.8 (en–yo) na +3.2 (yo–en). Wakati, badala ya kuongeza MENYO-20k kwenye hazina ya mafunzo, inatumika kuboresha modeli iliyokamilika ya JW300+Bible, (C3+Transfer) ongezeko la BLEU juu ya JW300+Bible ni kubwa zaidi kwa en-yo (BLEU +4.2), jambo ambalo linaleta modeli yenye alama bora kabisa kwa jumla na BLEU 12.3. Kwa yo-en fine-tuning ni kidogo chini ya ufanisi (BLEU 13.2) kuliko tu kuongeza MENYO-20k kwa data mafunzo (BLEU 14.0). Kama inavyoonekana katika kifungu kidogo cha 3.3, utata na ufunikaji wa msamiati katika Kiingereza haviko mbali kati ya seti za mafunzo/mtihani kama ilivyo katika Kiyorùbá, hivyo hatua ya uboreshaji modeli ilisababisha ufanisi mdogo.

Tunapotumia seti ya data ya MENYO-20k kufanyia marekebisho ya kina modeli iliyofikia muunganiko ya JW300+Bible+MENYO-20k (C4+Transfer), tunaona ongezeko la BLEU juu ya JW300+Bible kwa pande zote mbili za tafsiri: +4.3 kwa en-yo na +3.8 kwa yo–en. Hii ni mfumo unaofanya kazi vizuri zaidi na ule tunaoitumia kwa tafsiri nyuma. Jedwali 2 pia linaonyesha utendaji wa mfumo wa nusu-usimamizi (C4+Transfer+BT). Baada ya marudio mawili ya BT, tunapata uboreshaji wa pointi +3.6 za BLEU kwenye yo–en. Hata hivyo, hakuna uboreshaji katika mwelekeo wa en-yo labda kwa sababu sehemu kubwa ya data yetu ya lugha moja inategemea JW300. Hatimaye, uboreshaji modeli wa mT5 kwa kutumia MENYO-20k hauboreshi zaidi ya uboreshaji modeli wa mfumo wa JW300+Bible pekee kwenye en–yo, lakini unaboresha kwa yo–en. Tena, mifumo ya milugha ni imara zaidi inapotumika kwa Kiingereza, na tunahitaji mchango wa tafsiri nyuma kushinda mT5 wa jumla.

Ulinganisho wa Nje Tunatathmini utendaji wa injini za programu huria za lugha mbalimbali zilizoanzishwa katika sehemu ya awali kwenye seti kamili ya mtihani (Jedwali la 2, chini). OPUS-MT, ingawa haina modeli inayopatikana kwa en–yo, inafikia BLEU ya 5.9 kwa yo–en. Hivyo, licha ya kufunzwa kwenye JW300 na korasi nyingine za Kiyoruba–Kiingereza zinazopatikana kwenye OPUS, inashindwa kwa kiasi kikubwa na modeli yetu ya NMT iliyofunzwa kwenye JW300 pekee (BLEU +3.7). Hili linaweza kusababishwa na baadhi ya korasi zenye kelele zilizojumuishwa katika OPUS (kama vile CCaligned), ambazo zinaweza kushusha ubora wa tafsiri.

M2M-100 ya Facebook pia inashindwa sana hata na misingi yetu rahisi ya JW300 kwa pointi 5 za BLEU katika mwelekeo wote wa tafsiri. Uchunguzi wa mkono wa uchimbaji wa LASER wa en-yo uliotumika kufunza M2M-100 unaonyesha kuwa hizi zina kelele nyingi kama ilivyopatikana na Caswell et al. (2021), jambo linaloaelezea utendaji duni wa tafsiri.

Google, kwa upande mwingine, anapata matokeo ya kuvutia na GMNMT kwa ajili ya yo-en mwelekeo, na BLEU 22.4. Hata hivyo, mwelekeo kinyume en–yo unaonyesha utendaji wa chini sana (BLEU 3.7), ukizidiwa hata na msingi wetu rahisi wa JW300 (BLEU +3.8). Tofauti katika utendaji kwa Kiingereza inaweza kuhusishwa na asili yenye lugha nyingi lakini yenye Kiingereza kama kitovu ya modeli ya Google MNMT. Kama ilivyotajwa tayari na Arivazhagan et al. (2019), jozi za lugha zenye rasilimali ndogo zinapata faida kutoka kwa ulugha nyingi wakati zinapotafsiriwa kwa Kiingereza, lakini uboreshaji ni mdogo wakati wa kutafsiri kwa lugha isiyo ya Kiingereza. Kwa mwelekeo mwingine wa tafsiri, en–yo, tunaona kwamba alama nyingi za matamshi hupotea katika tafsiri za Google, na hivyo kuharibu alama za BLEU. Ikiwa kupungua kwa alama za BLEU kweli kunaathiri uelewa au la huchunguzwa kupitia tathmini ya binadamu (Sehemu ya 4.4).

Diacritization Diacritics ni muhimu kwa Yorùbá embeddings (Alabi et al., 2020). Hata hivyo, mara nyingi hupuuzwa katika miundo maarufu ya lugha nyingi (k.m. BERT ya lugha nyingi (Devlin et al., 2019)), na haipatikani kwa uthabiti katika korasi za mafunzo na hata seti za majaribio. Ili kuchunguza kama diakritiki katika MT ya Kiyorùbá zinaweza kusaidia kuondoa utata wa chaguo za tafsiri, tunazoeza pia miundo sawa ya yo–enu kwenye JW300 isiyo na diakritiki, JW300+Bible na JW300+Bible+MENYO-20k (Jedwali 2, iliyoonyeshwa kama yo–enu ikilinganishwa na ile yenye diakritiki yo–en). Kwa kuwa mtu hawezi kuzalisha maandishi sahihi ya Kiyorùbá wakati wa mafunzo bila alama za toni, mifumo ya en–you haifunzwi. Badala yake, tunarejesha diacritics kwa kutumia diacritizer yetu ya ndani katika pato la mifano ya chanzo wazi inayotengeneza maandishi yasiyo na diacritics.

Matokeo ya yo-en hayana uhakika. Uwekaji alama za matamshi ni muhimu wakati data za nje ya kikoa pekee zinatumika katika mafunzo (JW300, JW300+Bible kwa upimaji kwenye MENYO-20k). Katika hali hii, kikoa cha data ya mafunzo ni tofauti sana na kikoa cha seti ya majaribio, na utatuzi wa utata unahitajika ili kusiwe na upendeleo wa kuelekeza leksimu yote kwenye kikoa cha kidini. Tunapojumuisha data ya ndani ya kikoa (JW300+Bible+MENYO-20k), modeli zote mbili zinafanya vizuri kwa usawa, zikiwa na BLEU 14.0 kwa matoleo yote mawili, yale yenye diacritics na yale yasiyo na diacritics. Uwekaji alama za matamshi hauhitajiki tunaporekebisha kwa kina mfano kwa data inayoshiriki kikoa na seti ya majaribio (JW300+Biblia+Uhamishaji), BLEU ni 13.2 kwa toleo lenye alama za matamshi dhidi ya BLEU 13.9 kwa lile lisilo na alama za matamshi.

Katika mazoezi, hii inamaanisha kuwa, wakati data ya mafunzo iko mbali na eneo linalotaka, kuwekeza kazi kwa ingizo la chanzo la Yorùbá lililo na alama za sauti (diacritics) safi kunaweza kusaidia kuboresha utendaji wa tafsiri. Kutokana na kuwepo kwa data zaidi, diacritization inakuwa na umuhimu mdogo, kwa sababu mazingira ni ya kutosha kwa ajili ya disambiguation.

Wakati Yorùbá ni lugha lengwa, diacritization daima inahitajika. Mfano ni alama za chini za kiotomatiki ambazo GMNMT (BLEU 3.7, chrF 18.5) na M2M-100 (BLEU 3.3, chrF 15.8) hufikia kwa tafsiri ya en-yo. Jedwali 2-chini (limeonyeshwa kama en–yop ) linaonyesha maboresho baada ya kurejesha alama za matamshi kiotomatiki, yaani BLEU + pointi 6.9, chrF +15.9 kwa GMNMT; na +3.5 na +9.9 kwa M2M-100. Hata kama kiweka-alama si kikamilifu, alama za matamshi hazionekani kutosha kupata matokeo ya hali ya juu kulingana na vipimo vya kiotomatiki: uboreshaji modeli kwa data ya ubora wa juu (C4+Transfer+BT, chrF 34.6) bado ni bora kuliko kutumia mifumo mikubwa lakini isiyorekebishwa.

p09-01.png

Jedwali 3: BLEU iliyotokanishwa kwa sehemu mbalimbali za seti ya majaribio kwa mifumo ya NMT iliyofundishwa kwa kutumia sehemu tofauti za data ya mafunzo, na matokeo bora zaidi kwa kila sehemu yakiwa na herufi nzito.

p09-02.png

Jedwali 4: Tathmini ya kibinadamu kwa miundo ya MT ya en-yo na yo-en (C4+Transfer (C4+Trf), C4+Trf+BT, mT5+Trf, na GMNMT) kwa kuzingatia Utoshelevu, Ufasaha na usahihi wa utabiri wa Viashiria vya Matamshi. Ukadiriaji ambao ni tofauti kwa kiasi kikubwa kutoka kwa GMNMT unaonyeshwa na * (Jaribio la T p < 0.05)

Tofauti za uwanja Ili kuchambua utendaji wa uwanja maalum wa mifano tofauti ya NMT, tunapima kila mfano kwenye seti ndogo tofauti za uwanja wa seti ya mtihani (Jedwali 3). Sehemu ndogo ya methali ni ngumu hasa katika pande zote mbili, kwani inaonyesha utendaji wa chini kabisa wa tafsiri katika vikoa vyote, yaani BLEU ya juu zaidi ya 9.04 (en–yo) na 8.74 (yo–en). Hii ni kutokana na ukweli kwamba methali mara nyingi hazina maana halisi katika lugha inayokusudiwa, hivyo kuzifanya kuwa vigumu kutafsiriwa. Kikoa cha TED ndicho kikoa cha majaribio kinachofanya vizuri zaidi, kikiwa na BLEU ya juu zaidi ya 16.1 (en–yo) na 16.8 (yo–en). Hii inaweza kuhusishwa na kufunika kwa msingi wa eneo la TED na JW300 na Biblia pamoja (monologues) na data ya ziada ya eneo la TED iliyojumuishwa katika mgawanyiko wa mafunzo wa MENYO-20k (jozi za sentensi 507). Pia, matokeo mengi ya BLEU ni sawa na matokeo ya LM perplexity na hitimisho lililotolewa katika sehemu ndogo ya 3.3. Kwa sababu ya ukaribu wa Biblia na JW300 na kikoa cha vitabu, tunaona maboresho madogo tu ya BLEU kwenye kikoa hiki, yaani +0.2 (en–yo) na +0.7 (yo–en), wakati wa kuongeza MENYO-20k (C4) kwenye mkusanyiko wa data ya mafunzo ya JW300+Biblia (C3). Kwa upande mwingine, kikoa cha TEHAMA kinanufaika zaidi kutokana na data ya ziada ya MENYO-20k, ikiwa na mafanikio makubwa ya BLEU +5.5 (en–yo) na 4.6 (yo–en), kutokana na kuanzishwa kwa maudhui ya kikoa cha TEHAMA katika data ya mafunzo ya MENYO-20k (∼ jozi za sentensi 1k), ambayo haipo kabisa katika JW300 na Biblia.

## 4.4 Tathmini ya Binadamu

Ili kuwa na uelewa bora wa ubora wa mifano ya tafsiri na uelewekaji wa tafsiri, tunalinganisha mifano mitatu yenye utendaji bora katika en-yo na yo–en.

Kwa en–yo, tunatumia C4+Transfer, C4+Transfer+BT na GMNMT.

Ingawa GMNMT si mfumo wa tatu bora kulingana na BLEU (Jedwali 2), tunavutiwa na utafiti wa diacritics katika ubora wa tafsiri na uelewa. Kwa yo–en, tunachagua C4+Transfer+BT, mT5+Transfer na GMNMT zikiwa mifano 3 yenye alama za juu zaidi za BLEU kwenye Jedwali 2.

Tunawauliza wasemaji asilia 7 wa Yorùbá ambao wanazungumza Kiingereza kwa ufasaha kutoa alama za kutosha, ufasaha na usahihi wa diacritic katika sehemu ya sentensi za majaribio. Wanne kati yao walikadiria mwelekeo wa tafsiri wa en–yo na wengine walikadiria mwelekeo kinyume yo–en. Tunachagua sentensi 100 kwa nasibu katika matokeo ya mifumo sita na kuzirudia 5 kati yake ili kuthibitisha usawa wa makubaliano ya ndani ya watathmini wetu. Kila mchambuzi kisha anaulizwa kukadiria sentensi 105 kwa kila mfumo kwa kipimo cha Likert cha 1−5 kwa kila kipengele (kwa Kiingereza, usahihi wa alama za matamshi hauwezi kutathminiwa). Tunahesabu makubaliano kati ya watathmini kwa kutumia Krippendorff's α. Makubaliano kati ya watathmini kwa kila kazi ni 0.44 (kutosha), 0.40 (ufasaha) na 0.87 (diacritics) kwa Yorùbá, na 0.71 (kutosha), 0.55 (ufasaha) kwa lugha ya Kiingereza. Tunaona kuwa watathmini wengi mara nyingi hukadiria alama ya ufasaha kwa sentensi nyingi kwa thamani zinazofanana (k.m. 4 au 5), jambo linalosababisha Krippendorff's α ya chini kwa ufasaha. Makubaliano ndani ya watathmini wanne wa Yorùbá ni 0.75, 0.91, 0.66, na 0.87, wakati makubaliano ndani ya watathmini watatu wa Kiingereza katika kazi zote za utathmini ni 0.92, 0.71, na 0.81.

Kwa yo–en, wakaguzi wetu walikadiria kwa wastani GMNMT kuwa bora zaidi kwa suala la utoshelevu (4.02 kati ya 5) na ufasaha (4.71), ikifuatiwa na mT5+Transfer, jambo linaloonyesha kuwa kuboresha modeli za lugha nyingi sana hunufaisha pia MT ya lugha yenye rasilimali chache hasa kwa suala la ufasaha (4.39). Hii inapingana na matokeo ya tathmini ya kiotomatiki ambayo inapendelea C4+Transfer+BT kuliko mT5+Transfer.

Kwa en–yo, GMNMT bado ndiyo bora zaidi kwa upande wa utoshelevu (3.69) ikifuatiwa na C4+Transfer+BT, lakini inafanya vibaya zaidi kwa upande wa ufasaha na usahihi wa utabiri wa alama za matamshi. Kwa hiyo, ubora mbaya wa alama za sauti huathiri ufasaha na huadhibu sana vipimo vya otomatiki kama vile BLEU, lakini hauingilii uelewekaji wa tafsiri kama inavyoonyeshwa na wastani mzuri wa ukadiriaji wa utoshelevu. Ukarabati wa kiotomatiki wa alama za diacritic kwa Yorùbá (Orife, 2018; Orife et al., 2020) kwa hivyo unaweza kuwa na manufaa sana katika kuboresha ubora wa tafsiri. C4+Transfer na C4+Transfer+BT zinafanya kazi kwa kufanana na alama za juu katika ufasaha na alama karibu kamili katika usahihi wa utabiri wa alama za matamshi (4.91 ± 0.1) kutokana na kufunzwa kwenye korasi zilizosafishwa.

## 5 Kazi Zinazohusiana

Ili kufanya MT ipatikane kwa jamii pana zaidi za lugha, miaka ya hivi karibuni imeshuhudia juhudi za kuunda korasi mpya sambamba kwa jozi za lugha zenye rasilimali chache. Hivi karibuni, Guzmán et al. (2019) walitoa viwango vipya vya usimamizi, nusu-usimamizi na visivyo na usimamizi kwa lugha za Kihindi-Kiaryan {Sinhala,Nepali}–Kiingereza kwenye seti ya tathmini ya sentensi zilizotafsiriwa kitaalamu zilizotolewa kutoka Wikipedia za Kisinhala, Kinepali na Kiingereza.

Korasi mpya sambamba zinazolenga lugha za Afrika zinashughulikia lugha za Afrika Kusini ({Kiafrikana, isiZulu, Kisotho cha Kaskazini, Setswana, Xitsonga}–Kiingereza) (Groenewald na Fourie, 2009) zikiwa na vigezo vya MT vilivyotathminiwa katika Martinus na Abbott (2019), pamoja na vikoa vingi (Habari, Wikipedia, Twitter, Mazungumzo) Kiamhara–Kiingereza (Hadgu et al., 2020) na vikoa vingi (Serikali, Wikipedia, Habari n.k.) Kiigbo–Kiingereza (Ezeani et al., 2020). Aidha, mradi wa LORELEI (Strassel na Tracey, 2016) umeunda korasi sambamba kwa aina mbalimbali za jozi za lugha zenye rasilimali chache, zikiwemo idadi ya lugha za Kiniger-Kongo kama vile {isiZulu, Twi, Wolof, Yorùbá}-Kiingereza. Hata hivyo, hizi hazipo wazi kwa wote. Kinyume chake, Masakhane (∀ et al., 2020) ni mradi shirikishi unaoendelea unaolenga kuunda korasi mpya sambamba zinazopatikana kwa uhuru na vielelezo vya benchmark vya MT kwa aina mbalimbali za lugha za Afrika.

Ingawa kuunda rasilimali sambamba kwa jozi za lugha zenye rasilimali chini ni njia moja ya kuongeza idadi ya jamii za lugha zinazofunikwa na MT, hii haipatikani kwa kiasi kikubwa cha mchanganyiko wa lugha unaowezekana. Mwelekeo mwingine wa utafiti unalenga MT ya rasilimali ndogo kutoka upande wa uundaji wa mfano, ikibuni njia zinazoruhusu mfumo wa MT kujifunza kazi ya tafsiri kwa kiasi kidogo cha ishara za uongozi. Hili hufanywa kwa kutumia ishara dhaifu za usimamizi katika kiasi kikubwa cha data za lugha moja zinazopatikana, kwa mfano kwa kutambua data sambamba za ziada katika korasi za lugha moja (Artetxe na Schwenk, 2019; Schwenk et al., 2021, 2020), korasi linganishi (Ruiter et al., 2019, 2021), au kwa kujumuisha kazi za usimbaji-otomatiki (Currey et al., 2017) au uigaji wa lugha (Gulcehre et al., 2015; Ramachandran et al., 2017) wakati wa mafunzo. Jozi za lugha zenye rasilimali chache zinaweza kunufaika na lugha zenye rasilimali nyingi kupitia ujifunzaji hamishi (Zoph et al., 2016), kwa mfano katika mazingira ya zero-shot (Johnson et al., 2017), kwa kutumia mifano ya lugha iliyofunzwa awali (Lample na Conneau, 2019), au kwa kutafuta njia bora ya kutumia lugha ya kati kupitia lugha zinazohusiana (Leng et al., 2019). Kwa kubadilisha vigezo vya mfano kwa mazingira ya rasilimali ndogo, Sennrich na Zhang (2019) waliweza kufikia uboreshaji wa kushangaza juu ya mfumo wa kawaida wa NMT.

## 6 Hitimisho

Tunawasilisha MENYO-20k, korasi mpya ya vikoa vingi ya en-yo sambamba kwa ajili ya tafsiri ya mashine na urekebishaji wa kikoa. Kwa kufafanua mgawanyo sanifu wa mafunzo-maendeleo-mtihani wa korasi hii, tunatoa vigezo kadhaa vya NMT kwa utafiti wa baadaye kuhusu kazi ya MT ya en-yo. Zaidi, tunachambua tofauti za kikoa kwenye korasi ya MENYO-20k na utendaji wa tafsiri wa miundo ya NMT iliyofunzwa kwenye korasi za kidini, kama vile JW300 na Biblia, katika vikoa mbalimbali. Tunaonyesha kwamba, licha ya kuwa na jozi 10k za sentensi sambamba pekee, kuongeza mgawanyo wa mafunzo wa korasi ya MENYO-20k kwenye JW300 na Biblia kunaboresha kwa kiasi kikubwa utendaji wa tafsiri katika vikoa vyote. Zaidi, tunafunza aina mbalimbali za vigezo vya MT vinavyosimamiwa, nusu-simamiwa na vilivyorekebishwa kwa kina kwenye korasi za en-yo zilizopo, na kuunda msingi wa ubora wa juu unaozishinda mifano ya sasa ya lugha nyingi kwa wingi, k.m. Google MNMT kwa BLEU +18.8 (en–yo). Hii inaonyesha athari chanya ya kutumia kiasi kidogo cha data ya ubora wa hali ya juu (kwa mfano C4+Transfer, BLEU 12.4) inayozingatia sifa maalum za lugha, yaani diacritics, kuliko kiasi kikubwa cha data yenye kelele (Facebook M2M-100, BLEU 3.3). Mbali na kuwa na alama za chini za BLEU, tathmini yetu ya kibinadamu inaonyesha kuwa mifano iliyofunzwa kwenye alama za diacritics za ubora wa chini (Google MNMT) hupata hasara hasa katika ufasaha, ingawa bado inaeleweka na msomaji. Ingawa data iliyowekwa alama za matamshi kwa usahihi ni muhimu kwa kutafsiri en–yo, ina athari kwa ubora wa tafsiri ya yo-en pale tu kunapokuwa na tofauti ya kikoa kati ya data ya mafunzo na ya majaribio.

## Shukrani

Tunataka kushukuru Adebayo O. Adeojo, Babunde O. Popoola, Olumide Awokoya, Modupe Olaniyi, Princess Folasade, Akinade Idris, Tolulope Adelani, Oluyemisi Olaose, na Benjamin Ajibade kwa msaada wao katika kutafsiri sentensi za Kiingereza hadi Yorùbá, uthibitishaji wa diacritics za Yorùbá, na tathmini ya kibinadamu. Tunawashukuru Bayo Adebowale na 'Dele' Adelani kwa kuchangia vitabu vyao ("Out of His Mind", na "Ojowu"). Tunamshukuru Iroro Orife kwa kutoa korasi ya Biblia na korasi ya Methali za Kiyorùbá. Tunawashukuru Marine Carpuat, Mathias Müller, na jamii nzima ya Masakhane NLP kwa maoni yao. Pia tunashukuru Damyana Gateva kwa tathmini na mifumo ya chanzo wazi. Mradi huu ulifadhiliwa na fellowship ya seti ya data ya lugha ya AI4D (Siminyu et al., 2021). DIA inatambua msaada wa mradi wa H2020 unaofadhiliwa na Umoja wa Ulaya COMPRISE chini ya mkataba wa msaada No. 3081705. CEB inafadhiliwa kwa sehemu na Wizara ya Shirika la Elimu na Utafiti wa Ujerumani chini ya nambari ya ufadhili 01IW20010. Waandishi wanachukua jukumu la maudhui ya chapisho hili.

## Maelezo

∗ * Mchango sawa kwenye kazi

1 http://opus.nlpl.eu

2 https://github.com/uds-lsv/menyo-20k_MT

3 https://www.bbc.com/yoruba

4 https://github.com/aboSamoor/polyglot

5 https://punchng.com

6 https://von.gov.ng

7 Hatutumii data iliyosimbwa kwa jozi za baiti hapa, kwa kuwa, kwa sababu ya asili ya BPE, msamiati unaopishana ungekuwa karibu 1 kati ya seti zote za mafunzo na majaribio.

8 https://github.com/pytorch/fairseq

9 https://translate.google.com/

10 https://github.com/UKPLab/EasyNMT

11 https://github.com/lvapeab/confidence_intervals

12 Hatuzingatii Biblia pekee. Kwa sababu ya ukubwa mdogo wa data, alama za BLEU hazionyeshi kiashiria kikubwa.

13 https://www.k4all.org/project/language-dataset-fellowship/

14 https://globalvoices.org

15 Pia inapatikana katika https://github.com/Niger-Volta-LTI/yoruba-text

16 https://learningequality.org/kolibri

## Marejeo

Agić, Ž. and Vulić, I. (2019). JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Al-Rfou, R. (2015). Polyglot: A massive multilingual natural language processing pipeline. PhD thesis, Stony Brook University.

Alabi, J., Amponsah-Kaakyire, K., Adelani, D., and España-Bonet, C. (2020). Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Arivazhagan, N., Bapna, A., Firat, O., Lepikhin, D., Johnson, M., Krikun, M., Chen, M. X., Cao, Y., Foster, G. F., Cherry, C., Macherey, W., Chen, Z., and Wu, Y. (2019). Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv e-prints 1907.05019.

Artetxe, M. and Schwenk, H. (2019). Margin-based parallel corpus mining with multilingual sentence embeddings. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 3197–3203, Florence, Italy. Association for Computational Linguistics.

Barrault, L., Bojar, O., Bougares, F., Chatterjee, R., Costa-jussà, M. R., Federmann, C., Fishel, M., Fraser, A., Graham, Y., Guzman, P., Haddow, B., Huck, M., Yepes, A. J., Koehn, P., Martins, A., Morishita, M., Monz, C., Nagata, M., Nakazawa, T., and Negri, M., editors (2020). Proceedings of the Fifth Conference on Machine Translation. Association for Computational Linguistics, Online.

Beyer, A., Kauermann, G., and Schütze, H. (2020). Embedding space correlation as a measure of domain similarity. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2431–2439, Marseille, France. European Language Resources Association.

Caswell, I., Kreutzer, J., Wang, L., Wahab, A., van Esch, D., Ulzii-Orshikh, N., Tapo, A., Subramani, N., Sokolov, A., Sikasote, C., Setyawan, M., Sarin, S., Samb, S., Sagot, B., Rivera, C., Rios, A., Papadimitriou, I., Osei, S., Ortiz Suárez, P. J., Orife, I., Ogueji, K., Niyongabo, R. A., Nguyen, T. Q., Müller, M., Müller, A., Hassan Muhammad, S., Muhammad, N., Mnyakeni, A., Mirzakhalov, J., Matangira, T., Leong, C., Lawson, N., Kudugunta, S., Jernite, Y., Jenny, M., Firat, O., Dossou, B. F. P., Dlamini, S., de Silva, N., Çabuk Ballı, S., Biderman, S., Battisti, A., Baruwa, A., Bapna, A., Baljekar, P., Abebe Azime, I., Awokoya, A., Ataman, D., Ahia, O., Ahia, O., Agrawal, S., and Adeyemi, M. (2021). Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. arXiv e-prints, page arXiv:2103.12028.

Currey, A., Miceli Barone, A. V., and Heafield, K. (2017). Copied monolingual data improves low-resource neural machine translation. In Proceedings of the Second Conference on Machine Translation, pages 148–156, Copenhagen, Denmark. Association for Computational Linguistics.

Devlin, J., Chang, M.-W., Lee, K., and Toutanova, K. (2019). BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Eberhard, D. M., Simons, G. F., and (eds.), C. D. F. (2019). Ethnologue: Languages of the world. twenty-second edition.

España-Bonet, C., Barrón-Cedeño, A., and Màrquez, L. (2020). Tailoring and Evaluating the Wikipedia for in-Domain Comparable Corpora Extraction. arXiv e-prints 2005.01177, pages 1–26.

Ezeani, I., Rayson, P., Onyenwe, I., Chinedu, U., and Hepple, M. (2020). Igbo-english machine translation: An evaluation benchmark. In Eighth International Conference on Learning Representations: ICLR 2020.

Fan, A., Bhosale, S., Schwenk, H., Ma, Z., El-Kishky, A., Goyal, S., Baines, M., Celebi, O., Wenzek, G., Chaudhary, V., Goyal, N., Birch, T., Liptchinsky, V., Edunov, S., Grave, E., Auli, M., and Joulin, A. (2020). Beyond english–centric multilingual machine translation. arXiv e-prints 2010.11125.

∀, Nekoto, W., Marivate, V., Matsila, T., Fasubaa, T., Fagbohungbe, T., Akinola, S. O., Muhammad, S., Kabongo Kabenamualu, S., Osei, S., Sackey, F., Niyongabo, R. A., ..., Ogueji, K., Siminyu, K., Kreutzer, J., .., and Bashir, A. (2020). Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Groenewald, H. J. and Fourie, W. (2009). Introducing the autshumato integrated translation environment. In Proceedings of the 13th Annual conference of the European Association for Machine Translation, pages 190–196, Barcelona, Spain. European Association for Machine Translation.

Gulcehre, C., Firat, O., Xu, K., Cho, K., Barrault, L., Lin, H.-C., Bougares, F., Schwenk, H., and Bengio, Y. (2015). On using monolingual corpora in neural machine translation. arXiv preprint arXiv:1503.03535.

Guzmán, F., Chen, P.-J., Ott, M., Pino, J., Lample, G., Koehn, P., Chaudhary, V., and Ranzato, M. (2019). The FLORES evaluation datasets for low-resource machine translation: Nepali–English and Sinhala–English. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6098–6111, Hong Kong, China. Association for Computational Linguistics.

Hadgu, A. T., Beaudoin, A., and Aregawi, A. (2020). Evaluating Amharic Machine Translation. arXiv e-prints 2003.14386.

Heafield, K. (2011). KenLM: Faster and smaller language model queries. In Proceedings of the Sixth Workshop on Statistical Machine Translation, pages 187–197, Edinburgh, Scotland. Association for Computational Linguistics.

Johnson, M., Schuster, M., Le, Q. V., Krikun, M., Wu, Y., Chen, Z., Thorat, N., Viégas, F. B., Wattenberg, M., Corrado, G., Hughes, M., and Dean, J. (2017). Google's Multilingual Neural Machine Translation System: Enabling Zero-Shot Translation. Transactions of the Association for Computational Linguist, 5:339–351.

Kingma, D. P. and Ba, J. (2015). Adam: A method for stochastic optimization. In International Conference for Learning Representations (ICLR).

Koehn, P., Hoang, H., Birch, A., Callison-Burch, C., Federico, M., Bertoldi, N., Cowan, B., Shen, W., Moran, C., Zens, R., Dyer, C., Bojar, O., Constantin, A., and Herbst, E. (2007). Moses: Open source toolkit for statistical machine translation. In Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions, pages 177–180, Prague, Czech Republic. Association for Computational Linguistics.

Lample, G. and Conneau, A. (2019). Cross-lingual language model pretraining. In Wallach, H., Larochelle, H., Beygelzimer, A., d'Alché-Buc, F., Fox, E., and Garnett, R., editors, Advances in Neural Information Processing Systems, volume 32, pages 7059–7069. Curran Associates, Inc.

Leng, Y., Tan, X., Qin, T., Li, X.-Y., and Liu, T.-Y. (2019). Unsupervised pivot translation for distant languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 175–183.

Martinus, L. and Abbott, J. Z. (2019). A focus on neural machine translation for african languages. arXiv e-prints 1906.05685.

Orife, I., Adelani, D., Fasubaa, T. E., Williamson, V., Oyewusi, W. F., Wahab, O., and Túbosún, K. (2020). Improving Yorùbá Diacritic Restoration. ArXiv, abs/2003.10564.

Orife, I. F. d. (2018). Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pages 27–35.

Ott, M., Edunov, S., Baevski, A., Fan, A., Gross, S., Ng, N., Grangier, D., and Auli, M. (2019). Fairseq: A fast, extensible toolkit for sequence modeling. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 48–53, Minneapolis, Minnesota. Association for Computational Linguistics.

Papineni, K., Roukos, S., Ward, T., and Zhu, W.-J. (2002). Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Popović, M. (2015). chrF: character n-gram f-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Ramachandran, P., Liu, P., and Le, Q. (2017). Unsupervised pretraining for sequence to sequence learning. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 383–391, Copenhagen, Denmark. Association for Computational Linguistics.

Resnik, P., Olsen, M. B., and Diab, M. T. (1999). The Bible as a Parallel Corpus: Annotating the 'Book of 2000 Tongues'. Computers and the Humanities, 33:129–153.

Ruiter, D., España-Bonet, C., and van Genabith, J. (2019). Self-supervised neural machine translation. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1828–1834, Florence, Italy. Association for Computational Linguistics.

Ruiter, D., Klakow, D., van Genabith, J., and España-Bonet, C. (2021). Integrating Unsupervised Data Generation into Self-Supervised Neural Machine Translation for Low-Resource Languages. In Proceedings of Machine Translation Summit (Research Track). European Association for Machine Translation.

Schwenk, H., Chaudhary, V., Sun, S., Gong, H., and Guzmán, F. (2021). WikiMatrix: Mining 135M Parallel Sentences in 1620 Language Pairs from Wikipedia. In Merlo, P., Tiedemann, J., and Tsarfaty, R., editors, Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, EACL 2021, Online, April 19 - 23, 2021, pages 1351–1361. Association for Computational Linguistics.

Schwenk, H., Wenzek, G., Edunov, S., Grave, E., and Joulin, A. (2020). Ccmatrix: Mining billions of high-quality parallel sentences on the web. arXiv e-prints arXiv:1911.04944.

Sennrich, R., Haddow, B., and Birch, A. (2016). Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725.

Sennrich, R. and Zhang, B. (2019). Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221, Florence, Italy. Association for Computational Linguistics.

Siminyu, K., Kalipe, G., Orlic, D., Abbott, J., Marivate, V., Freshia, S., Sibal, P., Neupane, B., Adelani, D., Taylor, A., Ali, J. T., Degila, K., Balogoun, M., Diop, T. I., David, D., Fourati, C., Haddad, H., and Naski, M. (2021). Ai4d - african language program. ArXiv, abs/2104.02516.

Strassel, S. and Tracey, J. (2016). LORELEI language packs: Data, tools, and resources for technology development in low resource languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC 2016), pages 3273–3280, Portorož, Slovenia. European Language Resources Association (ELRA).

Tang, Y., Tran, C., Li, X., Chen, P., Goyal, N., Chaudhary, V., Gu, J., and Fan, A. (2020). Multilingual translation with extensible multilingual pretraining and fine-tuning. ArXiv, abs/2008.00401.

Tiedemann, J. and Thottingal, S. (2020). OPUS-MT – building open translation services for the world. In Proceedings of the 22nd Annual Conference of the European Association for Machine Translation, pages 479–480, Lisboa, Portugal. European Association for Machine Translation.

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L. u., and Polosukhin, I. (2017). Attention is all you need. In Advances in Neural Information Processing Systems, pages 5998–6008.

Xue, L., Constant, N., Roberts, A., Kale, M., Al-Rfou, R., Siddhant, A., Barua, A., and Raffel, C. (2021). mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zoph, B., Yuret, D., May, J., and Knight, K. (2016). Transfer learning for low-resource neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1568–1575, Austin, Texas. Association for Computational Linguistics.

p16-01.png

Jedwali 5: Vyanzo vya ukusanyaji wa seti ya data pamoja na lugha chanzo na idadi ya sentensi zilizopo.

## A Kiambatisho

## A.1 Ukusanyaji wa Seti ya Data kwa MENYO-20k

Jedwali 5 linatoa muhtasari wa maandiko yaliyokusanywa, chanzo chake, lugha asilia ya maandiko na idadi ya sentensi kutoka kila chanzo. Tulikusanya korasi sambamba zinazopatikana bure kwenye wavuti na korasi za lugha moja tunazopenda kutafsiri (k.m. mazungumzo ya TED) ili kujenga korasi ya MENYO-20k. Sentensi chache zilitolewa na wasimulizi wa kitaalamu kama vile "short texts" katika Jedwali 5. Tunatoa maelezo maalum zaidi ya vyanzo vya data hapa chini.

Habari za Shuhuda wa Yehova Tulikusanya tu makala zinazolingana za "chumba cha habari" (au "Ìròyìn" kwa Yorùbá) kutoka tovuti ya JW.org ili kukusanya maandishi ambayo hayapo katika eneo la kidini. Kama ilivyoonyeshwa katika Table 5, tulikusanya sentensi 3,508 kutoka tovuti yao, na tukathibitisha kwa mkono kwamba sentensi hizo haziko katika JW300. Maudhui ya habari mara nyingi huripoti mateso ya Mashahidi wa Yehova duniani kote, na wakati mwingine huweza kuwa na mistari ya Biblia ili kuwatia moyo waumini.

Sauti ya Habari za Nigeria Tulichukua maandishi yanayofanana kutoka tovuti ya VON, tovuti ya habari ya Serikali ya Nigeria inayosaidia lugha saba zenye hadhira pana nchini (Kiarabu, Kiingereza, Fulfulde, Kifaransa, Kihausa, Kiigbo, na Kiyorùbá). Licha ya upatikanaji mkubwa wa maandishi, ubora wa maandishi ya Yorùbá ni duni sana, mtu anaweza kuona masuala kadhaa na uandishi na alama za msamiati. Tuliwaomba watafsiri na wasemaji wengine wenyeji wahakikishe na kusahihisha kila sentensi.

Habari za Global Voices Tumepata sentensi zinazofanana kutoka tovuti ya Global Voices zilizochangiwa na waandishi wa habari, waandishi na wafanyakazi wa kujitolea. Tovuti hiyo inaunga mkono lugha zaidi ya 50, na yaliyomo mengi yametafsiriwa kutoka Kiingereza, Kifaransa, Kireno au Kihispania.

Makala za TED Talks Tulichagua makala 28 ya TED Talks kwa Kiingereza ambayo kwa kiasi kikubwa zinagusa masuala yanayozungumza Afrika kama afya, usawa wa jinsia, rushwa, wanyamapori, na mitandao ya kijamii, kwa mfano, "Jinsi vijana wa Afrika walivyopata sauti kwenye Twitter" (angalia Jedwali 6 kwa majina ya TED Talks zilizochaguliwa). Makala zilitafsiriwa na mtafsiri mtaalamu na kuthibitishwa na mwingine.

p17-01.png

Jedwali 6: Majina ya mazungumzo ya TED.

Yorùbá ina methali nyingi na maneno ya hekima yanayotajwa kitamaduni ambayo mara nyingi hutajwa na watu wazee. Tulipata sentensi 2,700 za maandishi sambamba ya yo-en kutoka Twitter.

Kitabu Kwa idhini ya mwandishi (Bayo Adebowale) wa kitabu cha "Out of His Mind" kilichochapishwa kwa lugha ya Kiingereza, tumekitafsiri kitabu kizima kwa lugha ya Yorùbá na kuthibitisha alama za msamiati.

Maandishi ya Ulokalishaji wa Programu (Kidijitali) Tulipata tafsiri za nyaraka za programu kadhaa kama vile Kolibri kutoka kwenye miradi ya zamani ya watafsiri wa kitaalamu. Maandiko haya yanajumuisha maneno ya kiufundi sana.

Movie Transcripts Tulipata tafsiri ya filamu ya Kinigeria "Unsane" kwenye YouTube kutoka kwenye mradi uliopita wa mtafsiri wa kitaalamu. Lugha ya filamu ni Yorùbá na Kiingereza, na tafsiri pia imetolewa kwa Kiingereza.

Maneno Mafupi Mengine Maneno mafupi mengine kama UDHR, Leseni ya Creative Commons, nyaraka za redio, na maneno yalipatikana kutoka kwa watafsiri wa kitaalamu na vyanzo vya mtandao. Jedwali 1 linaorodhesha idadi ya sentensi zilizopatikana kutoka kila chanzo.
