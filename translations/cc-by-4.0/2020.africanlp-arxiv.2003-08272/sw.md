> Machine translation (sw) of "Unsupervised Pidgin Text Generation By Pivoting English Data and Self-Training" by Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg, https://arxiv.org/abs/2003.08272, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UZALISHAJI WA MAANDISHI YA PIDGIN BILA USIMAMIZI KWA KUTUMIA DATA YA KIINGEREZA KAMA LUGHA YA KATI NA KUJIFUNZA MWENYEWE

Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg

**Taasisi**  
Ernie Chang1, David Ifeoluwa Adelani2, Xiaoyu Shen2 & Vera Demberg1  
1Department of Language Science and Technology, Saarland University, Germany  
2Spoken Language Systems (LSV), Saarland Informatics Campus, Germany  


## MUHTASARI

Kiingereza cha Pidgin cha Afrika Magharibi ni lugha inayozungumzwa sana katika Afrika Magharibi, ikiwa na angalau wasemaji milioni 75. Hata hivyo, mifumo sahihi ya tafsiri ya mashine na seti muhimu za data za NLP kwa Kiingereza cha Pidgin karibu hazipo kabisa. Katika kazi hii, tunaweka mbinu zilizolengwa kufunga pengo kati ya Kiingereza cha Pidgin na Kiingereza katika muktadha wa uzalishaji wa lugha asilia. Kwa kujenga juu ya maandishi ya Kiingereza cha Pidgin ya lugha moja yaliyotolewa awali na korasi ya kutoka data hadi maandishi ya Kiingereza sambamba, tunatumai kujenga mfumo unaoweza kuzalisha kiotomatiki maelezo ya Kiingereza cha Pidgin kutoka kwa data iliyopangwa. Kwanza, tunafunza mfumo wa uzalishaji wa maandishi kutoka data hadi Kiingereza, kabla ya kutumia mbinu katika tafsiri ya mashine ya neva isiyo na usimamizi na kujifunza mwenyewe ili kuanzisha usawazishaji kati ya lugha kutoka Kipidgin hadi Kiingereza. Tathmini ya kibinadamu iliyofanywa kwenye maandishi ya Pidgin yaliyozalishwa inaonyesha kwamba, ingawa bado ni mbali na kuwa na manufaa ya kivitendo, mbinu ya lugha ya kati + kujifundisha inaboresha ufasaha wa maandishi ya Pidgin na umuhimu wake.

## 1 UTANGULIZI

Kiingereza cha Pidgin ni mojawapo ya lugha zinazozungumzwa sana katika Afrika Magharibi na takriban wasemaji milioni 75 wanaokadiriwa nchini Nigeria; na zaidi ya wasemaji milioni 5 wanaokadiriwa nchini Ghana (Ogueji & Ahia, 2019). Ingawa kuna juhudi za hivi karibuni za kueneza Kiingereza cha Pidgin cha lugha moja kama inavyoonekana katika BBC Pidgin, bado kinakosa rasilimali kwa upande wa korasi sambamba inayopatikana kwa ajili ya tafsiri ya mashine. Vilevile, hali hii ya rasilimali chache inaenea kwa nyanja nyingine katika uzalishaji wa lugha asilia (NLG) kama vile ufupisho, data-kwa-maandishi na kadhalika (Lebret et al., 2016; Hong et al., 2019; de Souza et al., 2018; Chang et al., 2021b;a) −ambapo uzalishaji wa Kiingereza cha Pidgin kwa kiasi kikubwa haujachunguzwa. Uhaba huu unazidishwa zaidi wakati mfumo wa uzalishaji wa lugha wa mnyororo unajumuisha moduli ndogo nyingine zinazokokotoa mfanano wa maandishi wa kisemantiki (Zhuang & Chang, 2017), ambazo zipo kwa Kiingereza pekee.

Kazi za awali kuhusu tafsiri ya mashine ya neva isiyo na usimamizi kwa Kiingereza cha Pidgin ziliunda korasi ya lugha moja (Ogueji & Ahia, 2019), na kufikia alama ya BLEU ya 5.18 kutoka Kiingereza hadi Pidgin. Hata hivyo, kuna tatizo la kutofautiana kwa uwanja kati ya kazi za NLG za hatua za baadaye na mfumo wa tafsiri ya mashine uliofunzwa. Hii inasababisha tahadhari ambapo mifumo ya tafsiri ya mashine kutoka Kiingereza hadi Pidgin (iliyofunzwa kwenye uwanja wa habari na Biblia) haiwezi kutumika moja kwa moja kutafsiri maandishi ya Kiingereza yasiyo katika uwanja huo hadi Pidgin. Mfano wa maandishi ya Kiingereza/Pidgin katika uwanja wa mikahawa (Novikova et al., 2017) unaonyeshwa kwenye Jedwali 1.

Hata hivyo, tunasisitiza kuwa tatizo hili la kutofautiana kwa uwanja linaweza kupunguzwa kwa kutumia maandishi ya Kiingereza katika uwanja lengwa kama lugha ya kati (Guo et al., 2019). Ili kufikia lengo hili, tunachunguza wazo hili kwenye kazi ya uzalishaji wa maandishi kutoka kwa data wa neva ambayo imekuwa mada ya utafiti mwingi wa hivi karibuni. Uzalishaji wa data-kwa-Pidgin kwa njia ya neva ni muhimu katika bara la Afrika hasa kutokana na ukweli kwamba mifumo mingi iliyopo ya data-kwa-maandishi inategemea Kiingereza, k.m. mifumo ya kuripoti hali ya hewa (Sripada et al., 2002; Belz, 2008). Kazi hii inalenga kufunga pengo kati ya mifumo mingi hii inayotegemea Kiingereza na Pidgin kwa kufunza mfumo wa tafsiri ya mashine (MT) wa Kiingereza-hadi-Pidgin ndani ya uwanja kwa njia isiyo na usimamizi. Kwa njia hii, mifumo ya NLG inayotegemea Kiingereza inaweza kubadilishwa kikanda kwa kutafsiri maandishi ya Kiingereza katika Kiingereza cha Pidgin. Tunatumia korasi sambamba ya kutoka data hadi maandishi ya E2E (Novikova et al., 2017) inayopatikana kwa umma, inayojumuisha data iliyopangwa kwenye jedwali na maelezo ya Kiingereza katika uwanja wa mikahawa. Mafunzo ya mfumo wa MT wa ndani ya uwanja hufanywa kwa mchakato wa hatua mbili: (1) Tunatumia maandishi ya Kiingereza ya upande wa lengo kama lugha ya kati, na kufunza NMT isiyo na usimamizi (model<sub>unsup</sub>) moja kwa moja kati ya maandishi ya Kiingereza ya ndani ya uwanja na korasi ya lugha moja ya Pidgin inayopatikana. (2) Kisha, tunatumia kujifundisha (He et al., 2019) kuunda jozi sambamba zilizoongezwa ili kuendelea kusasisha mfumo (model<sub>self</sub>).

p02-patch01.png

Jedwali 1: Mfano wa maandishi ya Kiingereza na Kipidgin yanayolingana kutoka katika uwanja wa mikahawa.

p02-01.png

Jedwali 2: PidginUNMT imefunzwa kwa kutumia maandishi ya Kiingereza na ya Pidgin yasiyo sambamba, ya nje ya uwanja. modeli<sub>unsup</sub> inarejelea NMT isiyo na usimamizi iliyofunzwa kwa kutumia maandishi ya Kiingereza ya ndani ya uwanja na maandishi ya Pidgin ya nje ya uwanja. modeli<sub>self</sub> inaongeza zaidi modeli<sub>unsup</sub> kwa kutumia jozi bandia sambamba zilizopatikana kutokana na mafunzo ya kujitegemea.

## 2 MBINU

Awamu ya kwanza ya njia hii inahitaji mafunzo ya mfumo wa NMT usio na usimamizi unaofanana na Ogueji & Ahia (2019) (PidginUNMT). Kama ilivyo kwa Ogueji & Ahia (2019), tunafundisha mfumo kati ya lugha kwa kutumia FastText Bojanowski et al. (2017) kwenye korasi iliyounganishwa ya Pidgin-Kiingereza. Kisha, tunafunza NMT isiyo na usimamizi inayofanana na Lample et al. (2017); Artetxe et al. (2017); Ogueji & Ahia (2019) kati yao ili kupata model<sub>unsup</sub>. Kisha tunatumia zaidi model<sub>unsup</sub> kujenga korasi sambamba bandia kwa kutabiri maandishi lengwa ya Pidgin kutokana na ingizo la Kiingereza. Tunaongeza seti hii ya data kwenye korasi ya lugha moja iliyopo. Hatua ya kujifunza mwenyewe inahusisha kusasisha zaidi model<sub>unsup</sub> kwenye korasi sambamba bandia na korasi ya lugha moja isiyo sambamba ili kutoa model<sub>self</sub>.

## 3 MAJARIBIO NA MATOKEO

Tunafanya majaribio kwenye korasi ya E2E (Novikova et al., 2017) ambayo inafikia takriban sampuli 42k katika seti ya mafunzo. Korasi ya lugha moja ya Pidgin ina sentensi 56,695 na maneno 32,925 yasiyorudiwa. Tathmini ya kibinadamu ilifanywa kwenye seti ya majaribio (mifano 630 ya data kwa E2E) kwa wastani wa alama za wasemaji wawili wa asili wa Pidgin kwa Umuhimu (0 au 1 kuonyesha ikiwa ni muhimu au la) na Ufasaha (0, 1, au 2 kuonyesha usomaji). Jedwali 2 linaonyesha kwamba model<sub>self</sub> inafanya vizuri zaidi kuliko tafsiri ya moja kwa moja (PidginUNMT) na model<sub>unsup</sub> iliyofunzwa bila usimamizi katika umuhimu na inafanya kwa usawa na PidginUNMT katika ufasaha. Pia tunaonyesha matokeo ya sampuli muhimu katika Jedwali 3 katika viwango vyote vya ufasaha.

p02-02.png

Jedwali 3: Sampuli muhimu (alama ya 1) za matokeo ya Pidgin kutoka kwa modeli<sub>self</sub> yenye alama mbalimbali za ufasaha.

## 4 HITIMISHO

Katika makala hii, tumeonyesha kuwa inawezekana kuboresha uzalishaji wa maandishi ya Kipidgin yenye rasilimali chache katika hali iliyothibitishwa ya rasilimali chache. Kwa kutumia maandishi ya Kiingereza yasiyo sambamba ndani ya uwanja na maandishi ya Kipidgin nje ya uwanja pamoja na algoriti ya kujifunza mwenyewe, tunaonyesha kuwa ufasaha na umuhimu zote mbili zinaweza kuboreshwa zaidi. Kazi hii hutumika kama mwanzo wa kazi za baadaye juu ya Pidgin NLG katika ukosefu wa data yenye ufafanuzi. Kwa ajili ya kazi za siku zijazo, tutatumia pia tafsiri ya mashine ya takwimu inayotegemea vifungu vya maneno ili kuboresha zaidi kazi ya sasa.

## 5 SHUKRANI

Utafiti huu ulifadhiliwa kwa sehemu na SFB 248 "Misingi ya Mifumo ya Programu ya Kompyuta Inayoeleweka". Tunawashukuru kwa dhati wakaguzi wasiojulikana kwa maoni yao yenye kina ambayo yalitusaidia kuboresha makala hii.

## Maelezo

1 Ingawa aina za Kiingereza cha Pidgin ni nyingi, lugha ni sawa katika bara lote. Katika kazi hii, tulielekeza utafiti wetu kwa lahaja inayozungumzwa zaidi ya Kiingereza cha Pijini cha Afrika Magharibi −Kiingereza cha Pijini cha Wanigeria.

2 https://www.bbc.com/pidgin

## MAREJEO

Mikel Artetxe, Gorka Labaka, Eneko Agirre, and Kyunghyun Cho. Unsupervised neural machine translation. arXiv preprint arXiv:1710.11041, 2017.

Anja Belz. Automatic generation of weather forecast texts using comprehensive probabilistic generation-space models. Natural Language Engineering, 14(4):431–455, 2008.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146, 2017. ISSN 2307-387X.

Ernie Chang, Vera Demberg, and Alex Marin. Jointly improving language understanding and generation with quality-weighted weak supervision of automatic labeling. Proceedings of EACL 2021, 2021a.

Ernie Chang, Xiaoyu Shen, Dawei Zhu, Vera Demberg, and Hui. Su. Neural data-to-text generation with lm-based text augmentation. Proceedings of EACL 2021, 2021b.

José GC de Souza, Michael Kozielski, Prashant Mathur, Ernie Chang, Marco Guerini, Matteo Negri, Marco Turchi, and Evgeny Matusov. Generating e-commerce product titles and predicting their quality. In Proceedings of the 11th International Conference on Natural Language Generation, pp. 233–243, 2018.

Yinpeng Guo, Yi Liao, Xin Jiang, Qing Zhang, Yibo Zhang, and Qun Liu. Zero-shot paraphrase generation with multilingual language models. arXiv preprint arXiv:1911.03597, 2019.

Junxian He, Jiatao Gu, Jiajun Shen, and Marc'Aurelio Ranzato. Revisiting self-training for neural sequence generation. arXiv preprint arXiv:1909.13788, 2019.

Xudong Hong, Ernie Chang, and Vera Demberg. Improving language generation from feature-rich tree-structured data with relational graph convolutional encoders. In Proceedings of the 2nd Workshop on Multilingual Surface Realisation (MSR 2019), pp. 75–80, 2019.

Guillaume Lample, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. Unsupervised machine translation using monolingual corpora only. arXiv preprint arXiv:1711.00043, 2017.

Rémi Lebret, David Grangier, and Michael Auli. Neural text generation from structured data with application to the biography domain. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 1203–1213, 2016.

Jekaterina Novikova, Ondřej Dušek, and Verena Rieser. The e2e dataset: New challenges for end-to-end generation. In Proceedings of the 18th Annual SIGdial Meeting on Discourse and Dialogue, pp. 201–206, 2017.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english. arXiv preprint arXiv:1912.03444, 2019.

Somayajulu Sripada, Ehud Reiter, Jim Hunter, and Jin Yu. Sumtime-meteo: Parallel corpus of naturally occurring forecast texts and weather data. Computing Science Department, University of Aberdeen, Aberdeen, Scotland, Tech. Rep. AUCS/TR0201, 2002.

WenLi Zhuang and Ernie Chang. Neobility at semeval-2017 task 1: An attention-based sentence similarity model. arXiv preprint arXiv:1703.05465, 2017.
