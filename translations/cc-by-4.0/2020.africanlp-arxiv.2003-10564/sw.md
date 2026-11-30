> Machine translation (sw) of "Improving Yorùbá Diacritic Restoration" by Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún, https://arxiv.org/abs/2003.10564, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUBORESHA UREJESHAJI WA DIAKRITIKI ZA KIORÙBÁ

Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún

**Taasisi**  
Iroro Fred Ọ̀nọ̀mẹ̀ Orife  
Niger-Volta LTI  
David I. Adélaní  
Saarland University, Niger-Volta LTI  
Timi Fasubaa  
Niger-Volta LTI  
Victor Williamson  
University of Wisconsin-Milwaukee  
Wuraola Fisayo Oyewusi  
Data Science Nigeria  
Ọlámilékan Wahab  
Niger-Volta LTI  
Kọ́lá Túbọ̀sún  
Yorùbá Name  
,   
,   
, , 

## 1 UTANGULIZI

Yorùbá ni lugha ya toni inayozungumzwa na watu zaidi ya milioni 40 nchini Nigeria, Benin na Togo katika Afrika Magharibi. Fonolojia ina konsonanti kumi na nane, vokali saba za mdomo na vokali tano za pua na aina tatu za toni zinazopatikana katika vokali zote na konsonanti za pua za silabi (Akinlabi, 2004). Tahajia ya Yorùbá hutumia sana alama za toni, zinazoitwa amí ohùn, kuashiria muundo wa toni, na alama za tahajia kama alama za chini kwa sauti mbalimbali za lugha (Adegbola & Odilinye, 2012; Wells, 2000).

Alama za diacritic hutoa taarifa za kimofolojia, ni muhimu kwa utatuzi wa utata wa kileksika na matamshi, na ni muhimu kwa kazi yoyote ya kikompyuta ya usindikaji wa usemi au wa lugha asilia (NLP). Ili kujenga mfumo imara wa teknolojia za lugha zinazoweka Yorùbá kwanza, maandishi ya Yorùbá lazima yawakilishwe kwa usahihi katika mazingira ya kompyuta. Lengo la mwisho la mifumo ya kurejesha alama za diacritic kiotomatiki (ADR) ni kurahisisha kuingia kwa maandishi na marekebisho ya maandishi ambayo yanahimiza uandishi sahihi na kukuza matumizi ya kila siku ya lugha katika vyombo vya habari vya kielektroniki.

## 1.1 Utata katika maandishi yasiyo na herufi maalumu

Changamoto kuu katika maandishi yasiyo na alama za sauti ni kwamba yana utata mkubwa (Orife, 2018; Asahiah et al., 2017; Adegbola & Odilinye, 2012; De Pauw et al., 2007). ADR inajaribu kuelezea utata uliopo katika maandishi yasiyo na alama. Adegbola et al. wanasisitiza kwamba kwa ADR "kisababishi kikuu cha makosa ni idadi ya mpangilio mbadala halali wa alama za diacritical ambazo zinaweza kutumika kwa vokali na silabi za pua ndani ya maneno" (Adegbola & Odilinye, 2012).

Jedwali 1: Herufi zenye alama za diacritic pamoja na umbo lao lisilo na diacritic

p01-01.png

## 1.2 KUBORESHA UTENDAJI WA UJUMLISHAJI

Ili kufanya mifumo ya ADR ya chanzo wazi ya kwanza iwe inapatikana kwa hadhira pana, tulifanya majaribio makubwa kwenye maandishi ya lugha ya kila siku na ya mazungumzo. Mifumo hii ya seq2seq ya umakini laini (Orife, 2018), iliyofunzwa kwenye vyanzo vitatu vya kwanza katika Jedwali 2, ilikumbwa na makosa ya ujumlishaji ya kutolingana kwa kikoa na ilionekana dhaifu hasa wakati ikionyeshwa na vifupisho, maneno ya mkopo au vibadala vya misemo ya kawaida. Kwa sababu walifundishwa juu ya maandiko mengi ya Biblia, tulihusisha makosa haya na utofauti mdogo wa vyanzo na idadi isiyotosha ya mifano ya mafunzo. Ili kutatua tatizo hili, tulikusanya maandishi kutoka kwa vyanzo mbalimbali vya umma vya mtandao pamoja na vitabu halisi. Baada ya kuchanganua vitabu halisi kutoka maktaba binafsi, tulifanikiwa kutumia programu ya kibiashara ya Kutambua Herufi (OCR) ili kutumia herufi za Kiingereza, Kiromania na Kivietinamu kwa wakati mmoja, na kuunda seti kuu inayokaribia seti ya herufi za Yorùbá. Maandishi yenye ubora usiofaa yaliwekwa katika foleni maalumu kwa ajili ya usimamizi wa baadaye na marekebisho ya mikono. Urekebishaji wa baada ya OCR wa Háà Ènìyàn, kazi ya kubuni ya maneno 20,038, ilichukua mtaalamu mmoja wiki mbili za kazi ya muda mfupi kupitia na kurekebisha. Kwa ujumla, vyanzo vipya vya data vilijumuisha maandishi mbalimbali kutoka kwa mazungumzo, vyanzo mbalimbali vya fasihi na vya kidini pamoja na magazeti ya habari, kitabu cha methali na tamko la Haki za Binadamu.

## 2 MBINU

Mpangilio wa majaribio Usindikaji wa awali wa data, utayarishaji wa maandishi sambamba na vigezo vya kipekee vya mafunzo ni sawa na katika (Orife, 2018). Majaribio yalijumuisha tathmini za athari za maandiko mbalimbali, hasa kwa JW300, ambayo ni mchangiaji mkubwa wa seti ya data. Pia tulitathmini mifano iliyofunzwa kwa kutumia upachikaji wa FastText uliofunzwa awali ili kuelewa ongezeko la utendaji linalowezekana kwa upachikaji wa maneno (Alabi et al., 2020; Bojanowski et al., 2017). Mpangilio wetu wa vifaa vya mafunzo ulikuwa mfano wa AWS EC2 p3.2xlarge pamoja na OpenNMT-py (Klein et al., 2017).

Jedwali 2: vyanzo vya data, kuenea na aina ya maandishi

p02-01.png

Seti ya data ya utathmini wa matumizi mengi, mpya na ya kisasa Ili ADR iwe na tija kwa watumiaji, majaribio ya utafiti wetu yalipaswa kuongozwa na seti ya majaribio iliyojengwa kuzunguka maandishi ya kisasa, ya lugha ya kila siku na si ya fasihi tu. Baada ya mapitio mengi, tulichagua Global Voices, korasi ya maandishi ya habari za kiuandishi wa habari kutoka kwa jamii ya lugha nyingi ya waandishi wa habari, watafsiri, wanablogu, wasomi na watetezi wa haki za binadamu (Global Voices, 2005).

## 3 MATOKEO

Tumevalua mifano ya ADR kwa kuhesabu alama moja ya marejeleo ya BLEU kwa kutumia hati ya kuhesabu alama ya Moses multi-bleu.perl, perplexity iliyotabiriwa ya utabiri wa mwenyewe wa mfano na Kiwango cha Makosa ya Maneno (WER). Miundo yote yenye data ya ziada iliboresha zaidi ya msingi wa kulinganisha wa umakini laini wa korasi 3, huku JW300 ikitoa ongezeko la {33%, 11%} katika BLEU na WER kamili mtawalia. Uchanganuzi wa makosa ulibaini kuwa Transformer ilikuwa imara kupokea tarakimu, maneno adimu au yaliyochanganywa kama ingizo na ilipunguza utendaji wa ADR kwa taratibu. Katika kesi nyingi, hii ilimaanisha kuwa mfano huo ulitabiri umbo la neno lisilo na alama au neno linalohusiana kutokana na muktadha, lakini uliendelea kutabiri kwa usahihi maneno ya baadaye katika mlolongo. Upachikaji wa fastText ulitoa nyongeza ndogo katika utendaji kwa Transformer, lakini ulikuwa umechanganyika katika vipimo kwa mifano ya umakini laini.

Jedwali 3: BLEU, perplexity iliyotabiriwa na WER kwenye seti ya majaribio ya Global Voices

p03-01.png

## 4 HITIMISHO NA KAZI ZA BAADAYE

Hatua zijazo zenye matumaini ni pamoja na uendeshaji otomatiki zaidi wa zana zetu za kusafisha data zenye binadamu katikati ya mchakato, utafiti zaidi juu ya upachikaji wa maneno wa kimuktadha kwa lugha ya Yorùbá na kutumikia au kusambaza mifano iliyoboreshwa ya ADR katika programu na vifaa vinavyotumiwa na watumiaji.

## Maelezo

1 https://github.com/Niger-Volta-LTI/yoruba-adr

2 https://github.com/Niger-Volta-LTI/yoruba-text

## MAREJEO

Tunde Adegbola and Lydia Uchechukwu Odilinye. Quantifying the effect of corpus size on the quality of automatic diacritization of Yorùbá texts. In Spoken Language Technologies for Under-Resourced Languages, pp. 48–53, 2012.

Akinbiyi Akinlabi. The sound system of Yorùbá. Lawal, N. Sadisu, MNO & Dopamu, A (Eds.) Understanding Yoruba life and culture. Trento: Africa World Press Inc, pp. 453–468, 2004.

Jesujoba O Alabi, Kwabena Amponsah-Kaakyire, David I Adelani, and Cristina España-Bonet. Massive vs. Curated Word Embeddings for Low-Resourced Languages. The Case of Yorùbá and Twi. In LREC, 2020.

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18(3):301–315, 2017. ISSN 2300-7036. URL https://journals.agh.edu.pl/csci/article/view/2128.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching Word Vectors with Subword Information. Transactions of the Association for Computational Linguistics, 5: 135–146, 2017. ISSN 2307-387X.

Guy De Pauw, Peter W Wagacha, and Gilles-Maurice De Schryver. Automatic Diacritic Restoration for Resource-Scarce Languages. In International Conference on Text, Speech and Dialogue, pp. 170–179. Springer, 2007.

Stichting Global Voices. Global Voices. https://yo.globalvoices.org, 2005. Accessed: 2020-02-12.

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander M. Rush. OpenNMT: Open-Source Toolkit for Neural Machine Translation. In Proc. ACL, 2017. doi: 10.18653/v1/ P17-4012. URL https://doi.org/10.18653/v1/P17-4012.

Iroro Fred Ọ̀nọ̀mẹ̀ Orife. Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pp. 27–35, 2018.

JC Wells. Orthographic diacritics and multilingual computing. Language Problems and Language Planning, 24(3):249–272, 2000.

## A KIAMBATISHO

Jedwali 4: Muundo bora wa Transformer uliofunzwa kwa upachikaji wa FastText ulitumika kuzalisha utabiri. Muundo wa Msingi ni muundo wa usikivu-laini wa korasi 3. Makosa ya ADR yako katika nyekundu, utabiri imara wa maneno adimu, maneno ya mkopo au tarakimu katika kijani.

p04-01.png
