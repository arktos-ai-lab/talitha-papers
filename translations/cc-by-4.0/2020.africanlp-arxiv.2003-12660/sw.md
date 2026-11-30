> Machine translation (sw) of "Towards Supervised and Unsupervised Neural Machine Translation Baselines for Nigerian Pidgin" by Orevaoghene Ahia, Kelechi Ogueji, https://arxiv.org/abs/2003.12660, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUELEKEA MISINGI YA TAFSIRI YA MASHINE YA NEVA ILIYOSIMAMIWA NA ISIYOSIMAMIWA KWA PIDGIN YA NIGERIA

Orevaoghene Ahia, Kelechi Ogueji

**Taasisi**  
Orevaoghene Ahia∗  
Kelechi Ogueji∗  
InstaDeep  
InstaDeep  
  


## MUHTASARI

Kipidgini cha Nigeria huenda ikawa ndiyo lugha inayozungumzwa zaidi nchini Nigeria. Lahaja za lugha hii pia zinazungumzwa katika Afrika Magharibi na Afrika ya Kati, na hivyo kuifanya kuwa lugha muhimu sana. Kazi hii inalenga kuanzisha msingi wa tafsiri ya mashine ya neva iliyosimamiwa na isiyosimamiwa (NMT) kati ya Kiingereza na Pidgin ya Nigeria. Tunatengeneza na kulinganisha mifano ya NMT yenye njia tofauti za kutenganisha maneno, na kuunda msingi imara kwa kazi za siku zijazo.

## 1 UTANGULIZI

Kuna lugha zaidi ya 500 zinazozungumzwa nchini Nigeria, lakini Pidgin ya Kinigeria ndiyo lugha inayounganisha nchi. Inakadiriwa kwamba kati ya watu milioni tatu na tano wanatumia lugha hiyo kama lugha ya kwanza kufanya shughuli zao za kila siku. Pidgin ya Nigeria pia inachukuliwa kuwa lugha ya pili kwa watu hadi milioni 75 nchini Nigeria, ikihesabu takriban nusu ya idadi ya watu wa nchi hiyo kulingana na BBC (2017).

Lugha hii huhesabiwa kama lingua franca isiyo rasmi na hutoa faida kadhaa kwa nchi. Katika mwaka wa 2020, inakadiriwa kwamba asilimia 65 ya idadi ya watu nchini Naijeria wanaweza kutumia mtandao wa intaneti kwa mujibu wa Statista (2019). Hata hivyo, zaidi ya 58.4% ya maudhui ya mtandao ni kwa lugha ya Kiingereza, wakati lugha za Nigeria, kama vile Igbo, Yoruba na Hausa, zinachangia chini ya 0.1% ya maudhui ya mtandao kulingana na W3Techs (2020). Ili Wanigeria waweze kutumia kikamilifu faida ambazo intaneti inatoa, ni muhimu kwamba maudhui ya Kiingereza yaweze kutafsiriwa kwa lugha za Nigeria, na kinyume chake.

Kazi hii ni jaribio la kwanza la kutumia mbinu za kisasa za tafsiri ya mashine ya neva (NMT) kufanya tafsiri ya mashine kwa Kipidgin cha Nigeria, na kuweka msingi imara utakaorahisisha na kukuza kazi za siku zijazo. Tunatathmini utendaji wa mifano ya tafsiri ya mashine ya neva iliyosimamiwa na isiyosimamiwa kwa kutumia tokenization ya kiwango cha neno na ngazi ya sehemu ya neno ya Sennrich et al. (2015).

## 2 KAZI ZINAZOHUSIANA

Baadhi ya kazi imefanyika katika kuendeleza misingi ya kutafsiri mashine ya neva kwa lugha za Kiafrika. Abbott & Martinus (2018) walitekeleza mfumo wa transformer ambao ulivunja rekodi kwa kiasi kikubwa ikilinganishwa na miundo ya tafsiri ya mashine ya takwimu iliyopo kutoka Kiingereza hadi Setswana ya Afrika Kusini. Pia, Martinus & Abbott (2019) walikwenda mbali zaidi, kufunza mifumo ya tafsiri ya mashine ya neva kutoka Kiingereza hadi lugha tano za Afrika Kusini kwa kutumia miundo miwili tofauti - convolutional sequence-to-sequence na transformer. Matokeo yao yalionyesha kuwa mifumo ya tafsiri ya mashine ya neva ina matumaini makubwa kwa lugha za Afrika.

Kazi pekee iliyotajwa ya usindikaji wa lugha asilia iliyofanywa kwenye toleo lolote la Kiingereza cha Pidgin ni ya Ogueji & Ahia (2019). Waandishi walitoa korasi kubwa zaidi inayojulikana ya Kiingereza cha Pidgin cha Nigeria na walifundisha mifano ya kwanza kabisa ya tafsiri kati ya lugha zote mbili kupitia tafsiri ya mashine ya neva isiyo na usimamizi kutokana na ukosefu wa data ya mafunzo ya sambamba wakati huo.

## 3 MBINU

Mifano yote ya msingi ilifundishwa kwa kutumia usanifu wa Transformer wa Vaswani et al. (2017). Tunajaribu mbinu mbili za tokenization kwa mifano iliyosimamiwa: ngazi ya neno na ngazi ya sehemu ya neno kwa Byte Pair Encoding (BPE). Tulijifunza tokeni 4000 za byte pair encoding, tukifuata matokeo ya Martinus & Abbott (2019). Kwa mfano usiosimamiwa, tunajaribu tu kutenganisha alama za kiwango cha neno.

## 3.1 SETI YA DATA

Seti ya data iliyotumika kwa iliyosimamiwa ilipatikana kutoka kwa korasi kubwa, sambamba ya JW300 kwa ajili ya Tafsiri ya Mashine (MT) na Agić & Vulić (2019). Seti ya mafunzo ilikuwa na jozi 20214 za sentensi, wakati seti ya uthibitisho ilikuwa na jozi 1000 za sentensi. Aina zote mbili zilizosimamiwa na zisizosimamiwa zilitathminiwa kwenye seti ya majaribio ya sentensi 2101 zilizotayarishwa na kundi la Masakhane. Mfano wenye alama ya juu zaidi ya BLEU ya majaribio unachaguliwa kama bora.

## 3.2 MODELI

Mafunzo ya modeli isiyo na usimamizi yafuatilia Ogueji & Ahia (2019) ambayo ilitumia Transformer yenye tabaka 4 za encoder na tabaka 4 za decoder pamoja na vichwa 10 vya makini. Kipimo cha upachikaji kiliwekwa kuwa 300.

Mafunzo ya modeli iliyosimamiwa yalifanywa kwa kutumia zana huria ya tafsiri ya mashine JoeyNMT na Kreutzer et al. (2019). Kwa usimbaji wa jozi za baiti, kipimo cha upachikaji kiliwekwa kuwa 256, wakati kipimo cha upachikaji kiliwekwa kuwa 300 kwa ugawaji wa tokeni wa kiwango cha neno. Transformer iliyotumika kwa modeli ya kodisho la jozi za baiti ilikuwa na tabaka 6 za encoder na tabaka 6 za decoder, na vichwa 4 vya makini. Kwa ngazi ya neno, encoder na decoder kila moja ilikuwa na tabaka 4 na vichwa 10 vya makini kwa kulinganisha haki na modeli isiyo na usimamizi. Modeli zote zilielimishwa kwa epoki 200 kwenye mfano wa Amazon EC2 p3.2xlarge.

## 4 MATOKEO

## 4.1 KIIDADI

## Kiingereza kwa Pidgin:

Jedwali 1: BLEU alama (Kiingereza kwa Pidgin)

p02-01.png

Jedwali 2: Alama za BLEU (Kutoka Kipidgin hadi Kiingereza)

p02-02.png

Kwa mifano ya kiwango cha neno ya kutafsiri kutoka Kiingereza hadi Kipidgin, mfano uliosimamiwa unafanya vizuri zaidi kuliko mfano usiosimamiwa, na kupata alama ya BLEU ya 17.73 ikilinganishwa na alama ya BLEU ya 5.18 iliyopatikana na mfano usiosimamiwa. Mfano unaosimamiwa uliofundishwa na byte pair encoding tokenization hufanya vizuri zaidi kuliko mifano yote miwili ya kiwango cha neno, na kufikia alama ya BLEU ya 24.29.

## Pidgin hadi Kiingereza:

Kwa kuchunguza matokeo kutoka kwa mifano ya kutafsiri Kipidgin hadi Kiingereza kwa kutumia utenganishaji wa maneno kwa kiwango cha neno, mfano uliosimamiwa unafanya vizuri zaidi kuliko mfano usiosimamiwa, ukifikia alama ya BLEU ya 24.67 ikilinganishwa na alama ya BLEU ya 7.93 iliyopatikana na mfano usiosimamiwa. Mfano uliosimamiwa uliofundishwa na byte pair encoding tokenization ulipata alama ya BLEU ya 13.00. Kitu kimoja kinachostahili kuzingatiwa ni kwamba njia za utenganishaji kwa kiwango cha neno zinaonekana kufanya vizuri zaidi kwenye mifano ya kutafsiri Kipidgin hadi Kiingereza, ikilinganishwa na mifano ya kutafsiri Kiingereza hadi Kipidgin.

## 4.2 KIUBORA

Wakati ulipochambuliwa na wasemaji wa L1, ubora wa tafsiri ulipewa alama nzuri sana. Hasa, mfano usio na usimamizi hufanya tafsiri nyingi ambazo hazikulingana kabisa na tafsiri ya marejeleo, lakini zilionyesha maana ileile. Uchambuzi zaidi na mifano ya tafsiri ni katika nyongeza.

## 5 HITIMISHO

Kuna uhitaji wenye kuongezeka wa kutumia mbinu za utafsiri wa mashine za neva kwa lugha za Kiafrika. Kwa sababu ya asili ya rasilimali ndogo ya lugha hizi, mbinu hizi zinaweza kusaidia kujenga mifano ya tafsiri yenye faida ambayo inatarajiwa kusaidia katika uhifadhi na uwezo wa kupatikana wa lugha hizi.

Kazi za siku zijazo ni pamoja na kuanzisha vipimo vya ubora na matumizi ya miundo iliyofunzwa awali ili kuimarisha miundo hii ya tafsiri.

Msimbo, data, mifano iliyofunzwa na tafsiri za matokeo zinapatikana hapa - https://github.com/orevaoghene/pidgin-baseline

## SHUKRANI

Shukrani maalum kwa kundi la Masakhane kwa kuchochea kazi hii.

## Maelezo

∗ Mchango sawa

1 https://github.com/masakhane-io/masakhane/tree/master/jw300_utils/test/

## MAREJEO

Jade Z Abbott and Laura Martinus. Towards neural machine translation for african languages. NeurIPS Workshop on Machine Learning for the Developing World, 2018.

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, Florence, Italy, 2019. doi: 10.18653/v1/P19-1310. URL https://www.aclweb.org/anthology/P19-1310.

BBC. Bbc starts pidgin digital service for west africa audiences. https://www.bbc.com/news/world-africa-40975399, 2017.

Julia Kreutzer, Joost Bastings, and Stefan Riezler. Joey NMT: A minimalist NMT toolkit for novices. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP): System Demonstrations, Hong Kong, China, 2019.

Laura Martinus and Jade Z Abbott. A focus on neural machine translation for african languages. ArviX Preprint, 2019.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english, 2019.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Neural machine translation of rare words with subword units. arXiv preprint arXiv:1508.07909, 2015.

Statista. Internet user penetration in nigeria from 2017 to 2023. https://www.statista.com/statistics/484918/internet-user-reach-nigeria/, 2019.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Advances in Neural Information Processing Systems, pp. 5998–6008, 2017.

W3Techs. Usage of content languages for websites. https://w3techs.com/technologies/overview/content_2020.

## A KIAMBATISHO

## A.1 TAFSIRI KUTOKA KIINGEREZA HADI PIDGIN

## Bila usimamizi (Kiwango cha Neno):

p05-01.png

Jedwali 3: Matokeo Yasiyosimamiwa (Kiwango cha Neno) kutoka Kiingereza hadi Kipidgin cha Nigeria

## Iliyosimamiwa (Kiwango cha Neno):

p05-02.png

Jedwali 4: Matokeo Yaliyosimamiwa (Kiwango cha Neno) kutoka Kiingereza hadi Kipidgin cha Nigeria

## Kusimamiwa (Byte Pair Encoding):

p05-03.png

Jedwali 5: Matokeo Yaliyosimamiwa (Byte Pair Encoding) kutoka Kiingereza hadi Kipidgin cha Nigeria

Majadiliano: Maarifa yafuatayo yanaweza kutolewa kutokana na mifano ya tafsiri iliyoonyeshwa katika majedwali hapo juu:

1. Mfano usiosimamiwa ulifanya vibaya katika baadhi ya mifano rahisi ya tafsiri, kama vile mfano wa kwanza wa tafsiri.

2. Kwa mifano yote ya tafsiri, mfano huu hufanya dhahania ambazo ni sahihi kisarufi na kiubora, lakini hazifanani kabisa na tafsiri rejea, kama vile mfano wa tafsiri ya pili.

3. Kwa ajabu, mfano usio na usimamizi unafanya kazi vizuri zaidi katika mifano fulani ya tafsiri rahisi kuliko mifano yote miwili yenye usimamizi. Mfano wa tatu ni kesi ya kawaida kama hiyo.

4. Mifano ya tafsiri iliyosimamiwa inaonekana kufanya kazi vizuri zaidi katika tafsiri za mfano ndefu kuliko mfano usiosimamiwa.

## A.2 Tafsiri kutoka PIDGIN hadi KIINGEREZA

## Bila usimamizi (Kiwango cha Neno):

p06-01.png

Jedwali 6: Matokeo Yasiyosimamiwa (Kiwango cha Neno) kutoka Kiingereza hadi Kipidgin cha Nigeria

## Iliyosimamiwa (Kiwango cha Neno):

p06-02.png

Jedwali 7: Matokeo Yaliyosimamiwa (Kiwango cha Neno) kutoka Kiingereza hadi Kipidgin cha Nigeria

## Kusimamiwa (Byte Pair Encoding):

p06-03.png

Jedwali 8: Matokeo Yaliyosimamiwa (Byte Pair Encoding) kutoka Kiingereza hadi Kipidgin cha Nigeria
