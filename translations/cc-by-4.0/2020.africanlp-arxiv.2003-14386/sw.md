> Machine translation (sw) of "Evaluating Amharic Machine Translation" by Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi, https://arxiv.org/abs/2003.14386, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUTATHMINI TAFSIRI YA MASHINE YA KIAMHARI

Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi

**Taasisi**  
Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi  


## MUHTASARI

Mifumo ya tafsiri ya mashine (MT) sasa inaweza kutoa matokeo sahihi sana kwa jozi za lugha zenye rasilimali nyingi. Hata hivyo, kwa lugha nyingi zenye rasilimali chache, MT bado iko chini ya utafiti. Katika makala hii, tunaunda na kushiriki seti ya data ili kutathmini moja kwa moja ubora wa mifumo ya MT kwa Kiamhari. Tunalinganisha mifumo miwili ya kibiashara iliyopo MT inayounga mkono tafsiri ya Kiamhari na Kiingereza na kuipima hali ya sasa ya MT kwa lugha ya Kiamhari. Matokeo ya alama ya BLEU yanaonyesha kuwa matokeo ya tafsiri ya Kiamhari yanatia matumaini lakini bado ni ya chini. Tunatumaini kuwa seti hii ya data itakuwa na faida kwa jamii ya utafiti katika elimu na sekta kama kiwango cha kurejelea cha kutathmini mifumo ya MT ya Kiamhari.

## 1 UTANGULIZI

Tafsiri ya mashine (MT) ina maombi mengi katika maeneo tofauti kama vile mapitio ya wateja kwa masoko (Guha & Heger, 2014), ufahamu na uchambuzi wa hisia kwa ajili ya vyombo vya habari vya kijamii (Balahur & Turchi, 2012), kuboresha kasi ya tafsiri ya binadamu (Koehn & Haddow, 2009) na tafsiri kubwa ya maudhui kwa ajili ya vivinjari vya wavuti. Utekelezaji wa MT umethibitishwa kuongeza biashara ya kimataifa (Brynjolfsson et al., 2019). Ingawa kuna matumizi mengi ya MT, ubora wa mifumo ya biashara inayopatikana kwenye soko unatofautiana sana kutoka mfumo hadi mfumo na kutoka lugha hadi lugha.

Mojawapo ya changamoto za kujenga mifumo madhubuti ya MT ni kupima kwa idadi uboreshaji wa ubora. E.g., mfumo wa MT uliozoezwa juu ya maandiko ya kidini kwa ajili ya mazoezi na majaribio huenda ukaonekana kuwa na matokeo mazuri lakini kihalisi huenda usionyeshe maendeleo mazuri. Hii inaweza kuwa tatizo la (i) kutiririka kwa data (kuwa na sentensi zinazofanana/zozi kati ya mafunzo na majaribio) au (ii) kutofautiana kwa eneo (eneo tofauti kati ya mafunzo na majaribio). Kipimo cha kulinganisha kilicho thabiti, cha kuaminika na cha aina mbalimbali ni muhimu ili kuamua ubora wa mifumo ya MT. Katika makala haya, tunachangia seti ya data (Hadgu et al., 2020) kuelekea jitihada hiyo kwa Kiamhari, lugha rasmi ya Ethiopia.

## 2 SETI YA DATA

Abate et al. (2018) walishiriki korasi sambamba ili kujenga mifumo ya MT kwa jozi saba za lugha za Ethiopia. Lengo la muundo wa seti ya tathmini ni tofauti kwa sababu imetengenezwa kujaribu matumizi tofauti ya mfumo wa MT. Kwa hiyo, seti ya data ya tathmini inapaswa kufunika makundi mengi ambapo mifumo ya MT inatumika. Tulitambua habari, maandishi ya maarifa ya jumla, ujumbe mfupi na maandishi ya mazungumzo ya kila siku ili kufunika vipengele hivi.

Ili kutathmini mfumo wa MT kwa lugha ya Kiamharic kwenda na kutoka Kiingereza, tunahitaji kukusanya aina mbili za vyanzo vinavyolingana na lugha hizo mbili. Kwa ujumla, tunataka sentensi za vyanzo vya Amhariki kufunika matukio ya ndani na sentensi za vyanzo vya Kiingereza kuelezea matukio ya kimataifa.

Ukusanyaji na usindikaji wa awali wa vyanzo vya lugha ya Amharic Mahitaji yetu ya vyanzo vya lugha ya Amharic yalikuwa ni kushughulikia maudhui ya ndani.

Habari: tulikusanya vichwa vya habari kutoka kwenye tovuti za habari za Kiamhari ikiwa ni pamoja na: Ethiopian Press Agency, Fana Broadcasting Corporate, The Ethiopian Reporter, Walta Information Center na BBC ya Kiamhari katika makundi mbalimbali kama vile: siasa, biashara na uchumi, afya, michezo n.k.

Wikipedia: Tulichukua nakala kamili ya Wikipedia ya Kiamhari, tukatoa sentensi, tukafanya utambuzi wa lugha kwa Kiamhari na tukafuta sentensi ambazo hazina angalau tokeni mbili. Kisha tulichagua sentensi kwa nasibu ili tafsiriwe na watu.

Twitter: Tulikusanya twiti za Kiamhari kwa kutafuta maneno ya kawaida yasiyo na maana (stop words) ya Kiamhari kwa kutumia kifuniko cha Hadgu & Jschke (2019) karibu na utafutaji wa kina wa Twitter. Kama Wikipedia, tulifanya utambuzi wa lugha, na tukafuta tweet ambazo hazina angalau tokeni mbili.

Mazungumzo: Kwa aina ya mazungumzo ya maandishi, tulitumia wasemaji wa asili wa Kiamharic ili kupata sentensi za asili za Kiamharic na tafsiri zao zinazolingana.

Ukusanyaji na Uchakataji wa Awali wa Vyanzo vya Kiingereza Kwa vyanzo vya Kiingereza, mahitaji yetu yalikuwa kuwa maudhui yawe na umuhimu wa kimataifa. Tuligundua kuwa mlango wa matukio ya sasa ya Wikipedia unakidhi sharti hili. Mlango wa matukio ya sasa ya Wikipedia unajumuisha habari zilizoorodheshwa kila siku pamoja na kiungo cha makala za nyuma zinazohusiana. Matukio ndio ya umuhimu mkubwa zaidi. Hata hivyo, pia inajumuisha mienendo na maendeleo. Habari hizi zina makundi tofauti, kama vile: vita, sanaa na utamaduni, biashara na uchumi, majanga na ajali, afya na mazingira, mahusiano ya kimataifa, sheria na uhalifu, siasa na uchaguzi, sayansi na teknolojia, michezo. Katika ukusanyaji wetu, muda unatoka 2013 hadi 2020 ikiwemo.

Habari: Kwa kichwa cha habari, tulichukua sampuli ya vichwa vya habari katika makundi tofauti kwa kila mwaka kutoka kwenye mlango wa matukio ya sasa ya Wikipedia.

Twitter: Lango la matukio ya Wikipedia tayari lina huluki zenye majina katika kila kichwa cha habari. Tulichukua vitu hivi na tarehe inayolingana kama vigezo vya uchunguzi na kufanya uchunguzi kwenye uchunguzi wa kina wa Twitter kwa kutumia Hadgu & Jschke (2019) ambayo inapatikana kwenye Github.

Wikipedia: Sawa na Wikipedia ya Kiamhari, tulitumia nakala kamili ya Wikipedia ya Kiingereza, tukatoa sentensi, tukafanya utambuzi wa lugha kwa Kiingereza na kuondoa sentensi ambazo hazina angalau tokeni mbili.

Mazungumzo: Tulikusanya maneno na msemo wa kawaida kutoka kwa wasemaji asilia na tovuti za Kiingereza cha kusemwa ambazo zilitumika kama mbadala wa Kiingereza cha kila siku cha mazungumzo.

Mchakato wa jumla wa kutafsiri sentensi hizi za chanzo unaelezwa kama ifuatavyo.

Ufafanuzi Ili kuzalisha seti ya data mbalimbali ya mazungumzo, twiti, Wikipedia na maudhui ya habari, tangazo la kazi la mtafsiri wa maandishi mafupi lilichapishwa kwenye kikundi cha Telegram. Waombaji 198 waliuliza kuhusu nafasi hiyo na baada ya kuchunguza ubora wa majibu yao, waombaji 124 walipelekewa sampuli ya sentensi 10 za Kiamhari za maudhui ya Wikipedia au vichwa vya habari. Kazi ilichunguzwa na kupewa alama ili kutathmini na kuchagua tafsiri tu ikiwa zinafikia kiwango fulani. Alama za mbaya, sawa, nzuri, nzuri sana na kamili ziliagizwa. Maudhui yoyote chini ya kiwango cha ubora mzuri haikutumika. Baada ya kuchunguza mfano wa awali, watafuta kazi 28 walipewa mistari 50 ya maudhui ya Wikipedia au vichwa vya habari ili kutafsiri. Kazi yao ilichunguzwa na kuhariri baadaye ili kuhakikisha kiwango cha juu cha ubora wa tafsiri. Waombaji waliofanikiwa walitakiwa kutoa maandishi ya mazungumzo na walipewa habari za Kiingereza, tweets na maandishi ya Wikipedia kutafsiri pia. Tafsiri ya Tweet na uhariri wa baada ulikamilika kwa kutumia mchakato sawa. Kutafsiri tweet ni changamoto kwa sababu si rasmi kabisa, zina mchanganyiko wa lugha na sifa maalum za mitandao ya kijamii kama vile @mentions, hashtags na URL zilizowekwa ndani. Jedwali 1 inaonyesha uwanja na idadi ya bitext katika dataset tathmini.

Jedwali 1: Eneo na idadi ya bitexti iliyotumika kwa tathmini

p03-01.png

## 3 TATHMINI NA MATOKEO

Mifumo miwili ya kibiashara ilitumika kutathmini hali ya sasa ya MT kwa ajili ya Kiamhari. Hizi ni Google Translate na Yandex Translate. Google hutumia mfumo wa neva wa MT (Wu et al., 2016) ambao umetokeza maendeleo makubwa katika ubora wa mifumo ya MT kwa lugha nyingi. Yandex Translate inatumia mfumo mchanganyiko wa MT ya neva na MT ya takwimu. Huduma zote mbili zinatoa API ili kufikia mfumo wao. Mtumiaji anaweza kutuma mnyororo na kupata tafsiri inayolingana. Mifumo ilifikwa tarehe 14 Februari 2020 kwa chanzo cha Kiamhariki (kutathmini Am → En) na tarehe 30 Machi 2020 kwa chanzo cha Kiingereza (kutathmini En → Am) mtawalia. Tulitumia utekelezaji wa SacreBLEU (Post, 2018) kutathmini matokeo. Tulijaribu tokenizer tofauti. Tunaripoti matokeo wakati ishara zinapowekwa kwa 'hakuna'. Tokenization chaguo-msingi kwenye SacreBLEU, 13a, huongeza matokeo ya tafsiri ya tweet. Hii ni kwa sababu inagawanya URL kuwa tokeni ndogo nyingi zinazozidi tokeni za sentensi. Tulichagua tokenization 'hakuna' kwa usawa lakini pia tunaripoti tofauti wakati wa kutumia tokenizer '13a' kwa News, Wikipedia na Conversational domains.

Jedwali 2 linaonyesha alama za BLEU za Google Translate na Yandex Translate. Katika nyanja zote Google Translate ni bora zaidi kuliko tafsiri ya Yandex. Google Translate inafanya vizuri zaidi kwenye vichwa vya habari za habari na maandishi ya aina ya mazungumzo kuliko kwenye Wikipedia na Twitter. Mifumo yote miwili inafanya kazi vibaya zaidi wakati wa kutafsiri kutoka Kiingereza hadi Kiamhari. Huu ni ugunduzi muhimu kwa watafiti katika tafsiri ya mashine ya lugha zenye rasilimali chache. Kuna fursa kubwa ya kuboresha mifumo hii na kuruhusu jumuiya zaidi zinufaike na tekinolojia hii.

Jedwali 2: Alama ya BLEU kwa tafsiri ya Kiamhari kwenda Kiingereza na Kiingereza kwenda Kiamhari kwa kutumia mifumo miwili ya kibiashara ya MT.

p03-02.png

## 4 HITIMISHO

Katika kazi hii, tulitoa seti ya data ya tathmini ili kutathmini ubora wa mifumo ya tafsiri ya mashine kwa Kiamhari. Seti ya data ni mbalimbali, ikiwa na maandishi kutoka kichwa cha habari, Wikipedia, Twitter na aina za mazungumzo. Pia tulitathmini mifumo ya kisasa kabisa ya MT kwa jozi ya lugha ya Kiingereza na Kiamhari. Tuligundua kuwa ingawa Google Translate inafanya vizuri katika tafsiri ya Amharic hadi Kiingereza, tafsiri ya Kiingereza hadi Amharic kutoka kwa mifumo yote miwili ni duni. Katika kazi ya baadaye, tutaendelea kuongeza kiasi na aina ya dataset. Tunaamini kwamba seti ya data ya kipimo cha kulinganisha kama hiyo ni yenye thamani kwa jumuiya ya utafiti kulinganisha na kutathmini mifumo yao.

## Maelezo

1 https://zenodo.org/record/3734260

2 https://dumps.wikimedia.org/other/cirrussearch/20200120/amwiki-20200120-cirrussearch-content.json.gz

3 https://twitter.com/search-advanced

4 https://en.wikipedia.org/wiki/Portal:Current_events

5 https://github.com/asmelashteka/twitteradvancedsearch

6 https://dumps.wikimedia.org/other/cirrussearch/20200120/enwiki-20200120-cirrussearch-content.json.gz

7 https://translate.google.com/

8 https://translate.yandex.com/

9 https://tech.yandex.com/translate/doc/dg/concepts/how-works-machine-translation-docpage/

10 BLEU+case.mixed+numrefs.1+smooth.exp+tok.none+version.1.4.6

11 BLEU+case.mixed+numrefs.1+smooth.exp+tok.13a+version.1.4.6

## MAREJEO

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Binyam Ephrem Seyoum, Tewodros Abebe, et al. Parallel corpora for bi-directional statistical machine translation for seven ethiopian language pairs. In Proceedings of the First Workshop on Linguistic Resources for Natural Language Processing, pp. 83–90, 2018.

Alexandra Balahur and Marco Turchi. Multilingual sentiment analysis using machine translation? In Proceedings of the 3rd workshop in computational approaches to subjectivity and sentiment analysis, pp. 52–60. Association for Computational Linguistics, 2012.

Erik Brynjolfsson, Xiang Hui, and Meng Liu. Does machine translation affect international trade? evidence from a large digital platform. Management Science, 65(12):5449–5460, 2019.

Jyoti Guha and Carmen Heger. Machine translation for global e-commerce on ebay. In Proceedings of the AMTA, volume 2, pp. 31–37, 2014.

Asmelash Teka Hadgu and Robert Jschke. asmelashteka/twitteradvancedsearch: First release, March 2019. URL https://doi.org/10.5281/zenodo.2605413.

Asmelash Teka Hadgu, Adam Beaudoin, and Abel Aregawi. Machine translation evaluation dataset for amharic, February 2020. URL https://doi.org/10.5281/zenodo.3734260.

Philipp Koehn and Barry Haddow. Interactive assistance to human translators using statistical machine translation methods. MT Summit XII, 2009.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Yonghui Wu, Mike Schuster, Zhifeng Chen, Quoc V. Le, Mohammad Norouzi, Wolfgang Macherey, Maxim Krikun, Yuan Cao, Qin Gao, Klaus Macherey, Jeff Klingner, Apurva Shah, Melvin Johnson, Xiaobing Liu, ukasz Kaiser, Stephan Gouws, Yoshikiyo Kato, Taku Kudo, Hideto Kazawa, Keith Stevens, George Kurian, Nishant Patil, Wei Wang, Cliff Young, Jason Smith, Jason Riesa, Alex Rudnick, Oriol Vinyals, Greg Corrado, Macduff Hughes, and Jeffrey Dean. Google's neural machine translation system: Bridging the gap between human and machine translation. CoRR, abs/1609.08144, 2016. URL http://arxiv.org/abs/1609.08144.
