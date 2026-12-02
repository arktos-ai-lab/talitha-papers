> Machine translation (sw) of "Towards a parallel corpus of Portuguese and the Bantu language Emakhuwa of Mozambique" by Felermino D. M. A. Ali, Andrew Caines, Jaimito L. A. Malavi, https://arxiv.org/abs/2104.05753, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuelekea korasi sambamba ya Kireno na lugha ya Kibantu ya Emakhuwa ya Msumbiji

Felermino D. M. A. Ali, Andrew Caines, Jaimito L. A. Malavi

**Taasisi**  
Felermino D. M. A. Ali1, Andrew Caines2, Jaimito L. A. Malavi1  
1Department of Computer Engineering, Lurio University, Mozambique  
2Computer Laboratory, University of Cambridge, United Kingdom  
,  


## Muhtasari

Maendeleo makubwa katika utendaji wa modeli za tafsiri ya mashine yamewezeshwa kwa sehemu kutokana na upatikanaji wa korasi kubwa sambamba. Lakini kwa lugha nyingi za dunia, uwepo wa korasi kama hizo ni nadra. Kiemakhuwa, lugha inayozungumzwa Msumbiji, ni kama lugha nyingi za Kiafrika zenye rasilimali chache katika istilahi za NLP. Inakosa rasilimali za kikompyuta na za lugha na, kwa ufahamu wetu, korasi sambamba chache zinazojumuisha Emakhuwa tayari zipo. Katika makala hii tunaelezea uundaji wa korasi sambamba ya Kiemakhuwa-Kireno, ambayo ni mkusanyiko wa maandiko kutoka tovuti ya Mashahidi wa Yehova na vyanzo vingine mbalimbali ikiwa ni pamoja na tovuti ya African Story Book, Azimio la Kimataifa la Haki za Binadamu na nyaraka za kisheria za Msumbiji. Seti ya data ina jozi 47,415 za sentensi, zikiwa sawa na tokeni za maneno 699,976 za Emakhuwa na tokeni za maneno 877,595 kwa Kireno. Baada ya michakato ya usawazishaji ambayo bado inahitaji kukamilika, korasi itafanywa ipatikane kwa uhuru kwa matumizi ya utafiti.

## 1 Utangulizi

Tafsiri ya mashine (MT) ni mchakato ambao mifano ya kompyuta hufundishwa kubadilisha maandishi ya lugha ya chanzo kuwa maandishi ya lugha ya lengo, na ni teknolojia ambayo katika miaka ya hivi karibuni imeona uboreshaji mkubwa katika utendaji kazi kutokana na maendeleo ya MT na mitandao ya neva (NMT) (Kalchbrenner na Blunsom, 2013; Sutskever et al., 2014; Bahdanau et al., 2015). NMT kwa kawaida inategemea ujifunzaji wa mashine chini ya usimamizi kutoka kwa korasi kubwa sambamba za maandishi katika jozi ya lugha ya chanzo na lugha lengwa. Uundaji wa korasi kama hizo kwa kawaida hutegemea motisha ya nje kwa kuwepo kwa maandishi mengi ya sambamba: kwa mfano, shughuli za serikali katika mazingira ya lugha nyingi kama vile Bunge la Ulaya na Bunge la Kanada. Katika muktadha wa NMT, ukweli huu umesababisha hali ya mgawanyiko wa jozi za lugha zenye rasilimali nyingi na chache. Kwa jumuiya ya kitaaluma, Kiingereza-Kijerumani au Kiingereza-Kifaransa ni jozi za lugha za kiwango cha juu cha rasilimali za mfano wa kawaida, ilhali jozi nyingine nyingi za lugha zina rasilimali chache kwa kulinganisha.

Tunawasilisha korasi kwa jozi ya lugha yenye rasilimali chache: Kireno na Emakhuwa (au, 'Makhuwa' au 'Makua'), lugha rasmi na lugha inayozungumzwa zaidi nchini Msumbiji, mtawalia. Kiemakhuwa kinazungumzwa katika majimbo yote ya kaskazini mwa Msumbiji, yaani Niassa, Cabo Delgado na Nampula na pia katika Zambezia katikati ya kaskazini mwa Msumbiji. Inakadiriwa kuwa takriban 25% ya idadi ya watu wa nchi hiyo ya watu milioni 30 hutumia lugha hiyo kila siku kama mbadala wa Kireno (de Paula na Duarte, 2016). Kiemakhuwa pia huzungumzwa katika baadhi ya nchi jirani kaskazini mwa Msumbiji – yaani, Tanzania na Malawi (Ngunga, 2012) lakini idadi za wazungumzaji katika nchi hizi ni ndogo kiasi.

Kuna lahaja 8 za Emakhuwa (Ngunga na Faquir, 2012): Elomwe (msimbo wa ISO-639: ngl), Esankaci, Esaaka (msimbo wa ISO-639: xsq), Echirima (msimbo wa ISO-639: mhm), Emarevoni (msimbo wa ISO-639: xmc), Emeeto (msimbo wa ISO-639: mgh), Enahara na ya Kati (msimbo wa ISO-639: vmw). Lahaja hizo zinasambazwa katika wilaya mbalimbali za kaskazini na kati ya Msumbiji (tazama Kielelezo 1) na zinatofautiana kidogo kwa lafudhi na msamiati.

Kama lugha nyingi zinazozungumzwa katika bara la Afrika, Emakhuwa ina rasilimali chache kwa ajili ya isimu tarakilishi ikilinganishwa na Kiingereza, Kifaransa, Kireno, na kadhalika. Kwa hiyo, tunakusanya seti ya data ya MT ambapo maandishi ya Kireno yamepangwa pamoja na tafsiri za Emakhuwa. Jozi 47,415 za sentensi tulizokusanya zina tokeni 699,976 za maneno ya Emakhuwa na tokeni 877,595 za maneno ya Kireno. Korasi itafanywa ipatikane kwa matumizi ya utafiti pale urekebishaji wa mwisho na ukusanyaji wa data utakapokamilika. Zaidi ya hayo, tutatafuta vyanzo vipya vya data na kuendelea kupanua korasi.

p02-01.png

Kielelezo 1: Usambazaji wa kijiografia wa lahaja za Kimakhuwa nchini Msumbiji (Ngunga na Faquir, 2012).

## 2 Kazi Zinazohusiana

Kwa ujumla, lugha za Kiafrika hazijachunguzwa sana na jamii ya utafiti wa NLP. Hata hivyo, hivi karibuni hali hii inaonekana kuwa inaboresha kadiri data zaidi zinavyopatikana kwa matumizi ya utafiti, ikiwa ni pamoja na kazi ya tafsiri. OPUS (Tiedemann, 2012), korasi ya 1000Langs iliyokusanywa kwa kutambaza tovuti kutoka kwenye korasi za Biblia (Asgari na Schütze, 2017), na mradi wa JW300 (Agić na Vulić, 2019) ni mifano ya mwelekeo huu, kwani zilifanya korasi sambamba za lugha zaidi ya 300 zipatikane, zikiwemo Emakhuwa-Kireno. Mradi wa Crúbadán pia ulitumia nyenzo za Mashahidi wa Yehova kuunda korasi ya Emakhuwa. Hata hivyo, korasi hiyo ni ya lugha moja na ni ndogo kiasi ikiwa na takriban tokeni 44,071 zilizotolewa kutoka nyaraka 4.

Mradi wa Masakhane unafanya kazi hasa katika MT ya rasilimali chache kwa lugha za Afrika, na ni chanzo bora cha korasi sambamba za lugha za Afrika (Nekoto et al., 2020). Sasa, wana jamii ya mtandaio inayokua ya watafiti wanaoshirikiana, kuchangia na kushiriki maendeleo katika NLP kwa lugha za Afrika. Wao wana maktaba ya wazi kwa ajili ya kushirikisha data kama vile kanuni na zana kwa ajili ya kujenga na kurahisisha utafiti wa NLP katika lugha za Kiafrika. Hata hivyo, lugha ya Emakhuwa bado haijauchunguzwa na jamii.

## 3 Data

Seti ya data ina sentensi zinazolingana za Kireno na Kiemakhuwa, zilizokusanywa kwa kutambaza tovuti ya Mashahidi wa Yehova (JW) na tovuti ya African Story Book. Kitabu African Story Book kina hadithi fupi 17 katika lugha ya Emakhuwa pamoja na tafsiri za Kireno. Tovuti ya Mashahidi wa Yehova ina jarida la The Watchtower—Study Edition pamoja na The Watchtower na Awaque! kutoka 2016 hadi 2021. Pia, inajumuisha vitabu 27 vya Biblia ya Agano Jipya.

Korasi hiyo pia ina maandishi kutoka vyanzo mbalimbali vya kitaasisi. Hizi zilibadilishwa kwa kutumia teknolojia ya kutambua alama (OCR) kwenye seti ya faili za PDF kutoka Centro Catequético Paulo VI (Paul VI Catechetical Centre), Tamko la Kimataifa la Haki za Binadamu, na Sheria ya Ardhi ya Msumbiji. Sehemu kubwa ya maandiko yanatoka Centro Catequético Paulo VI ambayo imechapisha mfululizo wa vitabu vitatu vya katekisimu: Yesu Mopoli Ahu - Jesus Nosso Salvador ('Yesu Mwokozi Wetu'). Vitabu hivi, pamoja na kuwa vya kidini, pia vinagusa masuala mengi tofauti.

p03-01.png

Jedwali la 1: Mifano kutoka korasi sambamba ya Kireno-Kimakhuwa, pamoja na tafsiri ya Kiingereza.

Seti ya data ina maandishi yaliyoandikwa kwa lahaja ya kati ya Emakhuwa pekee, kwa sababu lahaja hii ina rasilimali nyingi zaidi ikilinganishwa na nyingine. Sentensi hizo zinatoka kwenye jozi 125 za nyaraka kwa jumla, na zinafika hadi tokeni za maneno 699,976 za Emakhuwa. Jedwali 1 linaonyesha mifano kutoka kwenye seti ya data, pamoja na sentensi sambamba za Kireno na Emakhuwa na maelezo ya Kiingereza.

Usindikaji wa OCR uliopatikana kutoka kwenye hati hizi ulihusisha kuondoa makosa fulani. Kwa mfano, herufi "ì" ilitambuliwa vibaya kama "T", na herufi "á" ilitambuliwa kama "6", kutoa tu mifano miwili ya makosa ya OCR. Usindikaji pia ulihusisha kugawanya sentensi ndefu kuwa sentensi fupi na muhimu pamoja na kutoa sentensi zilizotambuliwa vibaya. Kisha ulifuata upatanishi wa sentensi za Kireno na Kiemakhuwa ambao umefanywa kwa mkono. Usindikaji zaidi unahitaji kufanywa, kwani inabainika kuwa viwango vya uandishi vinatofautiana kati ya vyanzo vya data. Kwa mfano, kuna baadhi ya migongano ya kileksika katika korasi, hasa kuhusu matumizi ya herufi "j" na "c" pamoja na kiambishi tamati au kiambishi kati "erya". Maandiko ya JW yanaelekea kutumia herufi "cerya", wakati wengine hutumia "jerya". Hivyo kwa mfano neno la Kiingereza "begin" lingeandikwa kama "opacerya" katika maandishi ya JW, wakati katika rasilimali nyingine lingeandikwa kama "opajerya". Mfano mwingine ni neno la Kiingereza "kiss": tafsiri yake kwa Emakhuwa katika African Story Book ni "epeeco", ilhali katika vyanzo vingine imetafsiriwa kama "epexo".

p03-02.png

Jedwali 2: Idadi katika seti ya data ambapo: JW = Mashahidi wa Yehova, CCA = Centro Catequético Paulo VI, ASB = African Book Story, LL = Sheria ya Ardhi ya Msumbiji, HR = Azimio la Kimataifa la Haki za Binadamu; PT = Kireno, VMW = Emakhuwa.

Ukopaji wa maneno ni suala jingine la kuzingatia, kwani Emakhuwa inachukua maneno mengi kutoka Kireno, lakini bila makubaliano juu ya kanuni za tahajia. Kama mfano, chukua neno "bible" ambalo kwa Kireno ni "bíblia". Katika Emakhuwa wakati mwingine huandikwa kama "biblia" na wakati mwingine huandikwa kama "biibiliya". Ukosefu huu wa ulinganifu pia upo ndani ya rasilimali za lugha za Emakhuwa zenyewe, kwani alfabeti na viwango vya tahajia vilipitia masahihisho kadhaa – ya hivi karibuni zaidi mwaka 2012 (Ngunga na Faquir, 2012). Kwa hivyo, kuchakata fulani baadaye kunahitajika ili kurekebisha viwango vya maneno katika seti ya data. Korasi hiyo itapatikana kwa matumizi ya utafiti, na masasisho yanaweza kupatikana kutoka tovuti yetu ya mradi. Jedwali la 2 linafupisha korasi hiyo kwa sentensi na idadi ya tokeni zinazotoka kwa kila chanzo cha data.

p04-01.png

Jedwali 3: Alama za BLEU kwa modeli za NMT za Emakhuwa-Kireno na Kireno-Emakhuwa.

## 4 Modeli ya msingi ya tafsiri

Tunafunza mfumo wa awali wa NMT kwa kutumia usanidi wa chaguo-msingi wa OpenNMT, ambao unajumuisha LSTM yenye tabaka 2 yenye vitengo vya ndani 500 kwenye encoder na decoder (Klein et al., 2017). Sentensi kutoka kwenye korasi zimegawiwa kwa nasibu katika seti za mafunzo na za majaribio kwa uwiano wa 9:1. Vigawanyo hivi vya data vitatolewa pamoja na korasi ili wengine waweze kulinganisha utendaji wa modeli zao dhidi ya hii. Tunatathmini kwa kutumia BLEU (Papineni et al., 2002) kama ilivyoonyeshwa kwenye Jedwali 3. Hii inawakilisha kiwango cha msingi cha utendaji ambacho kinaweza kuboreshwa katika kazi za siku zijazo.

## 5 Hitimisho

Katika makala hii tunaelezea uundaji wa korasi mpya sambamba ya Emakhuwa na Kireno. Utayarishaji wa korasi unaendelea kwani maandiko yanahitaji uchakataji zaidi na usawazishaji, lakini itapatikana bure kwa matumizi ya utafiti, hasa kwa tafsiri ya mashine. Sasa hivi, seti ya data inajumuisha hasa maudhui ya kidini na ya kisheria, lakini katika siku zijazo lengo letu ni kutofautisha masafa ya vyanzo na mada zinazofunikwa. Hii ni muhimu ili modeli za tafsiri za Kireno-Emakhuwa zifanye kazi vizuri katika nyanja mbalimbali.

## Shukrani

Waandishi wanataka kushukuru Centro Catequético Paulo VI kwa kuruhusu kutumia nyenzo zao kwa ajili ya utafiti. Mwandishi wa pili anaungwa mkono na Research England kupitia Hazina ya Utafiti ya Chuo Kikuu cha Cambridge Global Challenges. Anataka kushukuru Paula Buttery, Tanya Hall, Carol Nightingale na Sara Serradas Duarte kwa msaada na mwongozo wao.

## Maelezo

1 katika placeholder.com

2 http://crubadan.org/languages/vmw

3 https://github.com/masakhane-io/masakhane-mt

4 https://www.jw.org

5 https://www.africanstorybook.org

6 placeholder.com

7 https://github.com/OpenNMT/OpenNMT-py/blob/master/docs/source/quickstart.md

## Marejeo

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Ehsaneddin Asgari and Hinrich Schütze. 2017. Past, present, future: A computational investigation of the typology of tense in 1000 languages. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In Proceedings of the International Conference on Learning Representations (ICLR).

Nal Kalchbrenner and Phil Blunsom. 2013. Recurrent continuous translation models. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing (EMNLP).

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander Rush. 2017. OpenNMT: Open-source toolkit for neural machine translation. In Proceedings of ACL 2017, System Demonstrations.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

Armindo Ngunga. 2012. Interferências de línguas moçambicanas em português falado em moçambique. Revista Científica Da Universidade Eduardo Mondlane, Série: Letras e Ciências Sociais, 1:7–20.

Armindo Ngunga and Osvaldo Faquir. 2012. Padronização da Ortografia de Línguas Moçambicanas: Relatório do III Seminário. Colecção As Nossas Línguas III. Maputo: CEA.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics.

Ronaldo Rodrigues de Paula and Fábio Bonfim Duarte. 2016. Diversidade linguística em moçambique. In Kadila: culturas e ambientes - Diálogos Brasil-Angola. São Paulo: Bluche.

Ilya Sutskever, Oriol Vinyals, and Quoc V. Le. 2014. Sequence to sequence learning with neural networks. In Proceedings of the 27th International Conference on Neural Information Processing Systems (NeurIPS).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in opus. In Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12).
