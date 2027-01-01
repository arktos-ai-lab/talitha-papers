> Machine translation (sw) of "YNWA_PZ at SemEval-2025 Task 11: Multilingual Multi-Label Emotion Classification" by Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi, https://aclanthology.org/2025.semeval-1.71/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YNWA_PZ katika SemEval-2025 Kazi ya 11: Uainishaji wa Hisia wa Lugha Nyingi na wa Lebo Nyingi

Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi

**Taasisi**  
Mohammad Sadegh Poulaei<sup>1</sup>, Erfan Zare<sup>1</sup>,  
Mohammad Reza Mohammadi<sup>1</sup>, Sauleh Etemadi<sup>2</sup>,  
<sup>1</sup>Iran University of Science and Technology, <sup>2</sup>University of Birmingham,  
, ,  
, 

## Muhtasari

Makala haya yanachunguza uainishaji wa hisia za lugha nyingi katika kazi tatu: uainishaji jozi, ukadiriaji wa ukali, na utambuzi wa hisia kati ya lugha. Ili kukabiliana na changamoto zinazoletwa na utofauti wa lugha na data chache zilizo na maelezo, tunachunguza mbinu mbalimbali za kujifunza kwa kina, ikiwemo upachikaji unaotegemea transformer na viainishaji vya kawaida. Kufuatia majaribio ya kina, modeli za upachikaji mahususi kwa lugha zilichaguliwa kama mbinu ya mwisho kutokana na uwezo wao bora wa kunasa tofauti fiche za kiisimu na kitamaduni. Tathmini katika lugha zenye rasilimali nyingi na chache zinaonyesha kuwa mbinu hii inatoa utendaji imara, ikifikia alama za ushindani za wastani-mkuu wa F1 katika kazi zote. Hasa, katika kazi ya utambuzi kati ya lugha, mbinu yetu ilipata nafasi za kwanza katika Oromo, Tigrinya, na Kinyarwanda, ikisukumwa na ujumuishaji wa mbinu za hali ya juu za uchakataji awali na uundaji modeli wa lugha uliobinafsishwa. Licha ya maendeleo haya, changamoto zinaendelea kutokana na uhaba wa data katika lugha zisizowakilishwa vya kutosha na ugumu wa asili wa kujieleza kwa hisia. Utafiti huu unasisitiza umuhimu wa kuunda mifumo imara, inayozingatia lugha ya utambuzi wa hisia na unaangazia mielekeo ya baadaye, ikiwemo upanuzi wa seti za data za lugha nyingi na uboreshaji endelevu wa mbinu za uundaji modeli.

## 1 Utangulizi

Uchambuzi na usindikaji wa hisia kutoka kwa data za kimaandishi umekuwa muhimu katika kuelewa mawasiliano ya binadamu katika lugha na tamaduni mbalimbali. Utafiti huu unazingatia ugunduzi na uainishaji wa hisia katika miktadha mbalimbali ya lugha, ukienea katika maeneo kutoka Amerika Kusini hadi Asia Mashariki. Lengo letu ni kuainisha hisia katika vipimo muhimu, yaani huzuni, hasira, hofu, karaha, shangwe, na mshangao, huku tukizingatia tofauti za kati ya lugha na utata wa kiisimu.

Ili kukabiliana na changamoto hizi, tunapanga utafiti wetu katika mikondo mitatu tofauti: (1) Mkondo A unahusisha uainishaji wa hisia kwa namna ya jozi, ikibainisha kama maandishi fulani yanaeleza hisia mahususi; (2) Mkondo B unapima ukubwa wa hisia kwa kipimo cha 0 hadi 3, hivyo kuwezesha uelewa wa kina zaidi wa maonyesho ya hisia; na (3) Mkondo C unachunguza ugunduzi wa hisia kati ya lugha, ikirahisisha ufahamu wa mifumo ya hisia katika lugha tofauti.

Kuelewa hisia kwa kuzingatia data za kimaandishi kunachukua nafasi muhimu katika matumizi mbalimbali, ikiwemo uchambuzi wa mitandao ya kijamii, utafiti wa kitabia, na uchunguzi wa ushawishi wa hisia kwenye mwingiliano wa kijamii. Kazi yetu inachangia katika uundaji wa mifumo thabiti ya utambuzi wa hisia, ikiwezesha ufahamu bora wa maonyesho ya hisia ya lugha nyingi na athari zake katika isimu ya kikompyuta.

Licha ya maendeleo makubwa katika uainishaji wa hisia, changamoto kadhaa bado zinaendelea. Baadhi ya lugha zinaonyesha miundo ya kisarufi iliyo tata sana, hivyo kufanya iwe vigumu kufunza modeli zenye ufanisi. Zaidi ya hayo, uainishaji wa hisia katika lugha zenye rasilimali chache unakwamishwa na uhaba wa data na utata wa kisintaksia. Aidha, baadhi ya modeli za ujifunzaji wa mashine zinaonyesha utendakazi duni zinapotumika kwa uainishaji wa hisia wa lugha nyingi, jambo linalohitaji uundaji wa mbinu bunifu ili kuimarisha ubadilikaji na ujumlishaji wa modeli.

Ili kukabiliana na vikwazo hivi, tunawasilisha uchambuzi wa kina wa mbinu za kisasa na kutathmini ufanisi wake katika lugha nyingi. Matokeo yetu yanaangazia jukumu muhimu la mbinu bunifu za uchakataji wa awali, mikakati ya kurekebisha kikoa, na kuhamisha mafunzo katika kuboresha uainishaji wa hisia wa lugha nyingi.

Utekelezaji wote wa msimbo, ikiwa ni pamoja na modeli na mipangilio ya majaribio iliyotumika katika utafiti huu, unapatikana kwa umma kwenye GitHub:<sup>1</sup>. Hazina hii inatoa nyaraka kamili za mbinu zetu, matokeo ya majaribio, na usanifu wa mwisho wa modeli.

## 2 Kazi Zinazohusiana

Ugunduzi wa hisia wenye lebo nyingi umeibuka kama kazi muhimu katika NLP, hasa kwa lugha zenye rasilimali chache. Kazi hiyo imeundwa katika miundo miwili mikuu ya matokeo: (1) muundo wa jozi, unaoonyesha kama hisia ipo katika maandishi, na (2) kipimo cha ukali kinachoanzia 0 hadi 3, kinachowakilisha nguvu ya hisia katika maandishi.

Kwa kuzingatia kuwa kazi hii inafuata dhana ya uainishaji wa maandishi, modeli mbalimbali zimechunguzwa ili kutambua usanifu bora zaidi. Kiasi kikubwa cha utafiti kimejikita katika kutathmini miundo tofauti ili kubaini mbinu bora. Katika (Wang et al., 2016), mchanganyiko wa mitandao ya LSTM na CNN ulichunguzwa, ambapo usanidi mbalimbali wa modeli ulilinganishwa kulingana na utendaji wao wa alama ya F1. Maarifa haya yalitumika kutambua miundo ya modeli inayofaa kwa ajili ya kuunda modeli maalum iliyolengwa kwa mahitaji mahususi ya kazi hii.

Kwa lugha zenye rasilimali chache, uchakataji wa awali wa maandishi unacheza jukumu muhimu katika kuboresha utendaji wa modeli. Kazi iliyowasilishwa katika (Muhammad et al., 2023) ilionyesha ufanisi wa algoriti nyingi za uchakataji wa awali zilizoundwa mahususi kwa ajili ya lugha za Afrika. Utafiti umeonyesha kwamba miundo mizuri ya usindikaji wa awali husababisha uwakilishi bora wa maandishi, hatimaye kuboresha usahihi wa uainishaji.

Zaidi ya hayo, seti za data zilizokusanywa mahususi kwa ajili ya utambuzi wa hisia katika lugha zisizowakilishwa vya kutosha zimechunguzwa. Seti za data zilizowasilishwa katika (Muhammad et al., 2025a) na (Belay et al., 2025) hutumika kama nyenzo muhimu za kufundisha modeli na kutathmini utendaji katika mazingira ya ulimwengu halisi. Seti hizi za data huwezesha mafunzo ya modeli imara zenye uwezo wa kushughulikia utofauti wa lugha.

Ili kuimarisha utendaji wa modeli, marekebisho ya usanifu uliopo yamependekezwa. Kulingana na maarifa kutoka (Wang et al., 2016), tabaka za ziada zilijumuishwa katika modeli maalum ili kuboresha uwakilishi wa lugha zenye rasilimali chache. Hii inahakikisha kwamba modeli zinaweza kunasa mifumo tata ya lugha ambayo inaweza kupuuzwa vinginevyo.

## 3 Muhtasari wa Mfumo

Katika sehemu hii, tunawasilisha muhtasari wa kina wa mfumo wetu wa uainishaji wa maandishi wa lebo nyingi, unaojumuisha usanifu mbalimbali wa kujifunza kwa kina na viainishaji vya ujifunzaji wa mashine. Mfumo unafuata mkondo unaojumuisha uchakataji wa awali wa maandishi, uchimbaji wa sifa kwa kutumia modeli za mtandao wa neva, na uainishaji kupitia algoriti tofauti za ujifunzaji wa mashine.

## 3.1 Usindikaji wa awali

Mfumo wa uchakataji wa awali unahusisha hatua kadhaa za kusafisha na kusawazisha data ya maandishi. Hizi zinajumuisha kubadilisha maandishi kuwa herufi ndogo, kuondoa nafasi nyeupe zisizo za lazima, kuchuja herufi maalum, URLs, na emojis kwa kuzibadilisha na maelezo yake ya kimaandishi, kusawazisha vipashio msingi, kufanya utokenishaji mahususi wa lugha, na kuondoa stop words. Hatua hizi huhakikisha data ni thabiti na inafaa kwa kazi za NLP.

## 3.2 Uchimbaji wa Sifa

Ili kuchimba sifa, tulitumia anuwai mbalimbali za modeli, ikiwa ni pamoja na mitandao ya LSTM, MLMs, na LLMs. LLM zilirekebishwa kwa kutumia LoRA (Hu et al., 2021), mbinu ya urekebishaji yenye ufanisi wa vigezo inayowezesha urekebishaji mahususi wa kazi huku ikidumisha ufanisi wa kikompyuta.

Vipengele vya vector vilivyotolewa vilitokana na kutumia mbinu mbili tofauti. Njia ya kwanza ilitumia matokeo kutoka kwenye tabaka ya upachikaji ya modeli, ambayo inashika uwakilishi wa maneno katika muktadha katika nafasi ya vekta yenye vipimo vya chini. Mbinu ya pili ilihusisha kutoa hali ya mwisho iliyofichwa ya mtandao wa neva, ambayo inajumuisha taarifa za kiwango cha juu za semantiki za maandishi.

## 3.3 Mbinu ya Uainishaji

Kufuatia uchimbaji wa sifa, tulitumia algoriti nyingi za uainishaji kutekeleza kazi ya uainishaji wenye lebo nyingi. Mojawapo ya viainishaji vilivyotumika ilikuwa MLP, mtandao wa neva bandia wa kusambaza mbele wenye uwezo wa kuiga uhusiano changamano kati ya sifa zilizotolewa na lebo lengwa. Zaidi ya hayo, mfumo ulitumia XGBoost, mfumo wa kuongeza gradient unaojulikana kwa ufanisi wake katika uainishaji wa data iliyopangwa (Chen na Guestrin, 2016). Aidha, SVM zilitumika kama mbinu ya uainishaji kutokana na uwezo wake wa kufanya kazi kwa ufanisi katika nafasi za sifa zenye vipimo vingi kwa kutambua hyperplanes bora za uainishaji (Cortes na Vapnik, 1995).

Kwa lugha zenye modeli za kutosha zilizofunzwa awali zinazopatikana kwa kutumia MTEB (Muennighoff et al., 2022), tulitambua modeli ya upachikaji yenye utendaji bora na kuioanisha hasa na SVM kama kiainishaji. Mbinu hii inatumia nguvu za modeli za upachikaji zilizofunzwa awali katika kunasa nuances mahususi za lugha, huku kiainishaji cha SVM kikihakikisha utendaji thabiti kwa uainishaji wenye lebo nyingi. Kwa upande mwingine, kwa lugha zenye rasilimali chache za mafunzo ya awali, tulitumia modeli ya upachikaji ya lugha nyingi "Multilingual E5 large instruct" (Wang et al., 2024) pamoja na XGBoost kama kiainishaji. Modeli hiyo, iliyoundwa kujumlisha katika lugha mbalimbali, iliwezesha mfumo kudumisha utendaji wa juu hata katika mazingira yenye ukomo wa rasilimali.

## 4 Mpangilio wa Majaribio

Sehemu hii inaelezea mpangilio wa majaribio, ikiwa ni pamoja na ugawaji wa data, usindikaji wa awali, urekebishaji wa vigezo vya juu, rasilimali za kikokotozi, na zana na maktaba zilizotumika, ikilenga uwezekano wa kuzalisha tena na uwazi. Majaribio na itifaki zote za tathmini katika kazi hii zinafanywa kwa kufuata miongozo iliyoainishwa katika SemEval-2025 Task 11 (Muhammad et al., 2025b), ambayo inaweka mfumo wa utambuzi wa hisia unaotegemea maandishi.

## 4.1 Ugawaji na Matumizi ya Data

Seti ya data (Muhammad et al., 2025a) iligawanywa katika seti ndogo tatu: mafunzo, maendeleo (uthibitishaji), na majaribio. Hasa, 80% ya seti ya data ya mafunzo ilitengwa kwa ajili ya mafunzo, wakati 20% iliyobaki iliwekwa akiba kwa ajili ya uthibitishaji ili kuwezesha uteuzi wa modeli. Mara tu modeli yenye utendaji bora ilipotambuliwa wakati wa awamu ya uthibitishaji, seti zote za data za mafunzo na maendeleo ziliunganishwa ili kufunza upya modeli ya mwisho. Modeli hii ya mwisho ilitathminiwa kwenye seti ya data ya majaribio, ambayo ilitengwa wakati wote wa mchakato wa mafunzo ili kuhakikisha tathmini isiyo na upendeleo ya utendaji wa ujumlishaji wa modeli. Mbinu hii inazingatia mazoea ya kawaida katika utafiti wa ujifunzaji wa mashine ili kuzuia uvujaji wa data na kuhakikisha tathmini thabiti (Goodfellow et al., 2016).

## 4.2 Uchakataji wa Awali

Uchakataji wa awali wa seti ya data ulifanywa kwa kutumia maktaba ya clean-text. Mchakato wa uchakataji wa awali ulihusisha hatua nyingi za kusafisha na kusawazisha data ya maandishi. Hapo awali, maandishi yote yalibadilishwa kuwa herufi ndogo, na nafasi nyeupe zisizo za lazima ziliondolewa ili kuondoa marudio yasiyohitajika. Herufi maalum, URL, na emoji zilichujwa kwa kutumia semi za kawaida. Emoji zilibadilishwa na maelezo yake ya kimaandishi yanayolingana (k.m., ☺→ "smiling face"). Alama za uakifishaji pia ziliondolewa, na utokenishaji ulifanywa kwa kutumia vitokenishaji mahususi kwa lugha ili kuhakikisha ugawaji bora, na maneno ya kusitisha yaliondolewa ili kupunguza kelele zaidi. Hatua hizi zilihakikisha data ni safi na thabiti katika vikundi vyote vidogo. Uchakataji wa awali ulitumika kwa uthabiti kwenye seti za data za mafunzo, uthibitishaji, na majaribio ili kuepuka kuanzisha upendeleo au kutokuthabiti. Hatua kama hizo za uchakataji wa awali zimeonyeshwa kuboresha utendaji wa modeli za NLP kwa kupunguza kelele na kurahisisha uwakilishi wa pembejeo (Zhang na Wang, 2020).

## 4.3 Urekebishaji wa Vigezo vya Juu

Urekebishaji wa vigezo vya juu ulitumia Optuna (Akiba et al., 2019) ili kuboresha vigezo vya juu vya SVM na XGBoost. Uboreshaji wa Bayesian ulisawazisha uchunguzi na utumiaji, huku usanidi ukitathminiwa kwenye seti ya uthibitishaji. Usanidi bora ulichaguliwa kulingana na kipimo cha utendaji.

## 4.4 Mafunzo na Uboreshaji wa Modeli

Uboreshaji wa modeli kwa kutumia LoRA, na mafunzo ya modeli za MLP na XGBoost, yalitumia Binary Cross-Entropy (BCE) kama dhima ya kubaini kasoro kwa Mikondo A na C, na Cross-Entropy kwa Mkondo B, kutokana na kufaa kwake kwa kazi za uainishaji. Wakati huo huo, mafunzo ya modeli ya SVM yalitumia hinge loss. Kwa kutumia LoRA, tuliboresha matriki za Q, K, na V kwa modeli za Transformer za kichota sifa, kama inavyoonyeshwa katika Jedwali la 3. Kwa kuzingatia seti ya data isiyo na uwiano, mbinu ya hasara yenye uzani ilitumika ili kuhakikisha kuwa modeli inajifunza vya kutosha kutoka kwa madarasa yote. Utafutaji bora wa uboreshaji wa modeli za kujifunza kwa kina ulifanywa kwa kutumia kiboreshaji cha AdamW, ambacho kinaboresha kiboreshaji cha kawaida cha Adam kwa kutenganisha upunguzaji wa uzani na masasisho ya kiwango cha ujifunzaji (Loshchilov na Hutter, 2019). Ili kuimarisha zaidi uthabiti wa mafunzo na utengemavu, kipangaji cha kiwango cha ujifunzaji cha cosine annealing chenye kuanzisha upya (Loshchilov na Hutter, 2017) kilitumika. Mbinu hii ya upangaji ilisaidia kupunguza kiwango cha ujifunzaji kwa njia ya kubadilika kadri muda unavyopita, kuwezesha uchunguzi bora wa mandhari ya hasara na kuboresha ujumlishaji. Modeli ilifunzwa kwa idadi maalum ya epoka, na kusimamisha mapema kulitumika kusitisha mafunzo ikiwa utendaji wa uthibitisho uliacha kuimarika, hivyo kuepuka ufaafu kupita kiasi.

p04-01.png

Jedwali la 1: Matokeo katika Mkondo A, B, na C yakionyesha alama za F1 za wastani-mkuu za Modeli Yetu, alama za Modeli Bora za Washiriki, Modeli Bora ya Seti ya Data ya Kazi yenye Baseline (Muhammad et al., 2025a) na viwango.

BP*=matokeo ya nafasi ya 1 BDP**=matokeo bora ya makala ya seti ya data (Muhammad et al., 2025a) pt***=Kireno Matokeo bora ya makala ya seti ya data kwa Mkondo A ni sawa na yale ya Mkondo C.

p04-02.png

Kielelezo 1: Matriki za mkanganyiko kwa kila lugha katika Mikondo A, B, na C.

## 4.5 Zana na Maktaba

Utekelezaji wa majaribio ulitumia zana na maktaba kadhaa za kisasa zaidi. Modeli za kujifunza kwa kina zilitekelezwa na kufunzwa kwa kutumia PyTorch (Paszke et al., 2019). Kwa uchakataji wa data na vipimo vya tathmini, Scikit-Learn ilitumika (Pedregosa et al., 2011). Modeli za kuongeza gradient zililinganishwa kwa kutumia XGBoost (Chen and Guestrin, 2016). Modeli za Transformer zilizofunzwa awali ziliboreshwa kwa kutumia Hugging Face Transformers (Wolf et al., 2020). Zaidi ya hayo, maktaba ya Sentence Transformers ilitumika kupakia modeli za upachikaji (Reimers and Gurevych, 2019)(Reimers and Gurevych, 2020a). Zana na maktaba hizi zinaheshimika sana katika jumuiya ya ujifunzaji wa mashine na zilichaguliwa kwa ajili ya kutegemewa na utendaji wake.

## 4.6 Rasilimali za Kikompyuta

Majaribio yalitumia GPU ya Kaggle Tesla P100 kwa mafunzo bora ya modeli, tathmini, na urekebishaji wa vigezo vya juu, ikihakikisha uzalishwaji tena kwa vifaa vinavyolingana.

## 5 Matokeo

Majaribio ya kina yalifanywa kwenye modeli nyingi ili kubaini mbinu bora zaidi ya utambuzi wa hisia zenye lebo nyingi katika lugha mbalimbali. Modeli iliyochaguliwa ilifundishwa kwenye seti za data zinazolingana na kila lugha, na utendaji wake ulichambuliwa kwa kutumia seti ya data ya majaribio. Matokeo ya tathmini yameonyeshwa katika Jedwali la 1. Matokeo ya kina zaidi na uchambuzi wa ziada unaweza kupatikana katika Kiambatisho A.

Kwa muhimu, mbinu yetu ilipata nafasi ya kwanza katika lugha za Oromo, Tigrinya, na Kinyarwanda katika Mkondo-C wa shindano hilo. Utendaji huu imara unaangazia ufanisi wa matumizi ya upachikaji wa modeli mahususi kwa lugha ulioundwa kulingana na sifa za kiisimu za kila lugha.

Ulinganisho wa matokeo yetu na tafiti za kumbukumbu (Muhammad et al., 2025a) unaangazia ufanisi wa mbinu yetu. Kwa kutumia upachikaji wa modeli mahususi kwa kikoa, modeli zetu ziliweza kuziba pengo katika uainishaji wa hisia kwa lugha zenye rasilimali chache.

Jedwali la 2 linaangazia vikwazo muhimu katika uelewa wa kimuktadha wa modeli. Kwa mfano, modeli ilitambua vibaya woga kama huzuni katika "I'm just numb," kutokana na uhusiano uliorahisishwa kupita kiasi kati ya kufa ganzi na woga, ikionyesha tafsiri potofu ya msamiati bila muktadha. Mfano mwingine unaonyesha kushindwa kwa modeli kutambua utofauti wa kimuda katika "at the time," ikikosa huzuni ya sasa inayodokezwa na kutojali kwa wakati uliopita, ikionyesha haja ya usindikaji wa kina zaidi wa semantiki. Katika mfano wa tatu, modeli ilitambua huzuni na woga katika ufunuo wa ugonjwa mbaya wa baba lakini ilikosa hasira na mshangao uliowekwa kimuktadha, hasa hasira isiyo wazi kuelekea "she" ambaye alijua kuhusu saratani na mshangao wa kupokea habari za kubadilisha maisha kabla ya tukio muhimu, ikifichua upungufu katika kutoa athari za kihisia kutoka kwa simulizi tata.

Kielelezo 1 kinawasilisha matriki za mkanganyiko zilizounganishwa kwa Mikondo A, B, na C, kikionyesha utendaji wa uainishaji na makosa ya uainishaji katika viwango tofauti vya ukali na lugha.

p05-01.png

Jedwali 2: Jedwali la Uchambuzi wa Makosa la lugha ya Kiingereza kwa mkondo A

## 6 Hitimisho

Utafiti huu uliwasilisha uchunguzi wa kina wa utambuzi wa hisia wenye lebo nyingi wa lugha nyingi, ukishughulikia uainishaji jozi, ukadiriaji wa ukali, na kazi za utambuzi kati ya lugha. Matokeo yetu yanaonyesha kwamba modeli za upachikaji mahususi kwa lugha, zinapounganishwa na viainishaji kama vile SVM na XGBoost, hutoa mbinu thabiti ya kunasa sifa nyeti za kiisimu na kitamaduni zilizomo katika data mbalimbali za kimaandishi. Matokeo ya majaribio, yaliyopimwa kwa alama shindani za wastani-mkuu wa F1, yanasisitiza uwezo wa modeli hizi zilizobinafsishwa kuziba mapengo ya utendaji, hasa katika lugha zenye rasilimali chache ambapo uhaba wa data na miundo tata ya kisarufi huleta changamoto kubwa.

Umuhimu wa utafiti huu upo katika udhihirisho wake kwamba kuunganisha mbinu bunifu za uchakataji wa awali na modeli za upachikaji za kisasa kunaweza kusababisha maboresho makubwa katika utendaji wa utambuzi wa hisia. Hii ina maana pana kwa matumizi katika uchanganuzi wa mitandao ya kijamii, utafiti wa kitabia, na nyanja nyingine ambapo kuelewa maonyesho nyeti ya hisia ni muhimu.

Hata hivyo, vikwazo vya sasa katika uchanganuzi wa hisia wa lugha nyingi vinajumuisha ukosefu wa data zilizo na maelezo kwa lugha zisizowakilishwa vya kutosha na changamoto katika kunasa maonyesho nyeti ya hisia, vyote hivyo vikizuia utendaji wa modeli. Utafiti wa siku zijazo unapaswa kuweka kipaumbele katika kupanua seti za data za lugha nyingi, kuboresha mbinu za uchakataji wa awali, na kuunda usanifu mpya ili kuongeza ujumlishaji na ubadilikaji wa modeli. Uboreshaji wa modeli kwa lugha zenye rasilimali chache unaweza pia kuongeza usahihi wa utambuzi wa hisia, kuendeleza uwanja huu na kuunda mifumo bora zaidi ya utambuzi wa hisia inayozingatia lugha.

## Maelezo

1 https://github.com/YNWA-PZ/SemEval2025-task11

2 uchakataji wa lugha asilia

3 Kumbukumbu ya Muda Mfupi Mrefu

4 Mitandao ya Neva ya Kikonvolisheni

5 Modeli za Lugha Nyingi

6 Modeli Kubwa za Lugha

7 Urekebishaji wa Cheo cha Chini

8 Perceptron ya Tabaka Nyingi

9 Kigezo Kikubwa cha Upachikaji wa Maandishi

## Marejeo

Amine Abdaoui, Mohamed Berrimi, Mourad Oussalah, and Abdelouahab Moussaoui. 2021. Dziribert: a pre-trained language model for the algerian dialect. arXiv preprint arXiv:2109.12346.

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, Alon Benhaim, Misha Bilenko, Johan Bjorck, Sébastien Bubeck, Martin Cai, Qin Cai, Vishrav Chaudhary, Dong Chen, Dongdong Chen, and 110 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. Preprint, arXiv:2404.14219.

David Adelani. 2023a. bert-base-multilingual-cased-finetuned-kinyarwanda. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-kinyarwanda.

David Adelani. 2023b. xlm-roberta-large-finetuned-kinyarwanda. https://huggingface.co/Davlan/xlm-roberta-large-finetuned-kinyarwanda.

Meta AI. 2025. Llama 3.2 1b instruct model. https://github.com/meta/llama.A fine-tuned version of the Llama 3.2 model optimized for instruction-following tasks.

Takuya Akiba, Shotaro Sano, Toshihiko Yanase, Takeru Ohta, and Masanori Koyama. 2019. Optuna: A next-generation hyperparameter optimization framework. Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 2623–2631.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Zakaria Benmounah, Abdennour Boulesnane, Abdeladim Fadheli, and Mustapha Khial. 2023. Sentiment analysis on algerian dialect with transformers. Applied Sciences, 13(20):11157.

José Cañete, Gabriel Chaperon, Rodrigo Fuentes, JouHui Ho, Hojin Kang, and Jorge Pérez. 2020. Spanish pre-trained bert model and evaluation data. In PML4DC at ICLR 2020.

Branden Chan, Stefan Schweter, and Timo Möller. 2020. German's next language model. Preprint, arXiv:2010.10906.

Tianqi Chen and Carlos Guestrin. 2016. Xgboost: A scalable tree boosting system. In Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining, pages 785–794. ACM.

Aaron Chibb. 2023. German_semantic_sts_v2. https://huggingface.co/aari1995/German_Semantic_STS_V2.

Kevin Clark, Minh-Thang Luong, Quoc V Le, and Christopher D Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators. In International Conference on Learning Representations (ICLR).

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Corinna Cortes and Vladimir Vapnik. 1995. Supportvector networks. Machine Learning, 20(3):273–297.

Zihang Dai, Guokun Lai, Yiming Yang, and Quoc V. Le. 2020. Funnel-transformer: Filtering out sequential redundancy for efficient language processing. Preprint, arXiv:2006.03236.

Davlan. 2025. Bert base multilingual cased fine-tuned on amharic. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-amharic. Accessed: 2025-02-24.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Konstantin Dobler and Gerard de Melo. 2023. Focus: Effective embedding initialization for monolingual specialization of multilingual models. Preprint, arXiv:2305.14481.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Ricardo Filho. 2023. bert-base-portuguese-cased-nli-assin-2. https://huggingface.co/ricardo-filho/bert-base-portuguese-cased-nli-assin-2.

Kamel Gaanoun, Abdou Mohamed Naira, Anass Allak, and Imade Benelallam. 2023. Darijabert: a step forward in nlp for the written moroccan dialect.

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. 2016. Deep Learning. MIT Press.

Daniel Heinz. 2023. e5-base-sts-en-de: A bilingual text embedding model for english and german. Hugging Face Model Hub. Accessed: 2025-02-25.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, and Weizhu Chen. 2021. Lora: Low-rank adaptation of large language models. arXiv preprint arXiv:2106.09685. iampanda. 2024. zpoint-large-embedding-zh. https://huggingface.co/iampanda/zpoint_large_embedding_zh.

Ananya Joshi, Aditi Kajale, Janhavi Gadre, Samruddhi Deode, and Raviraj Joshi. 2022. L3cube-mahasbert and hindsbert: Sentence bert models and benchmarking bert sentence representations for hindi and marathi. arXiv preprint arXiv:2211.11187.

Per E Kummervold, Javier De la Rosa, Freddy Wetjen, and Svein Arne Brygfjeld. 2021. Operationalizing a national digital library: The case for a norwegian transformer model. In Proceedings of the 23rd Nordic Conference on Computational Linguistics (NoDaLiDa), pages 20–29, Reykjavik, Iceland (Online). Linköping University Electronic Press, Sweden.

Yurii Laba, Volodymyr Mudryi, Dmytro Chaplynskyi, Mariana Romanyshyn, and Oles Dobosevych. 2023. Contextual embeddings for Ukrainian: A large language model approach to word sense disambiguation. In Proceedings of the Second Ukrainian Natural Language Processing Workshop (UNLP), pages 11–19, Dubrovnik, Croatia. Association for Computational Linguistics.

Chankyu Lee, Rajarshi Roy, Mengyao Xu, Jonathan Raiman, Mohammad Shoeybi, Bryan Catanzaro, and Wei Ping. 2024. Nv-embed: Improved techniques for training llms as generalist embedding models. arXiv preprint arXiv:2405.17428.

Mike Lewis, Yinhan Liu, Naman Goyal, Marjan Ghazvininejad, Abdelrahman Mohamed, Omer Levy, Veselin Stoyanov, and Luke Zettlemoyer. 2019. BART: denoising sequence-to-sequence pre-training for natural language generation, translation, and comprehension. CoRR, abs/1910.13461.

Shiyu Li, Yang Tang, Shizhe Chen, and Xi Chen. 2024. Conan-embedding: General text embedding with more and better negative samples. Preprint, arXiv:2408.15710. lier007. 2023. xiaobu-embedding-v2: A text embedding model. Hugging Face Model Hub. Accessed: 2025-02-25.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692.

Ilya Loshchilov and Frank Hutter. 2017. Sgdr: Stochastic gradient descent with warm restarts. Preprint, arXiv:1608.03983.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. International Conference on Learning Representations.

Rui Melo. 2023. bert-large-portuguese-cased-sts. https://huggingface.co/rufimelo/bert-large-portuguese-cased-sts.

Benjamin Minixhofer. 2023. roberta-large-wechsel-ukrainian. https://huggingface.co/benjamin/roberta-large-wechsel-ukrainian.

Isabelle Mohr, Markus Krimmel, Saba Sturua, Mohammad Kalim Akram, Andreas Koukounas, Michael Günther, Georgios Mastrapas, Vinit Ravishankar, Joan Fontanals Martínez, Feng Wang, and 1 others. 2024. Multi-task contrastive learning for 8192-token bilingual text embeddings. arXiv preprint arXiv:2402.17016.

Niklas Muennighoff, Nouamane Tazi, Loïc Magne, and Nils Reimers. 2022. Mteb: Massive text embedding benchmark. arXiv preprint arXiv:2210.07316.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ayele, Saif M Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. Semeval-2023 task 12: sentiment analysis for african languages (afrisenti-semeval). arXiv preprint arXiv:2304.06845.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, and 29 others. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Jianmo Ni, Gustavo Hernández Ábrego, Noah Constant, Ji Ma, Keith B. Hall, Daniel Cer, and Yinfei Yang. 2021. Sentence-t5: Scalable sentence encoders from pre-trained text-to-text models. Preprint, arXiv:2108.08877.

Rodrigo Nogueira, Wei Yang, Jimmy Lin, and Kyunghyun Cho. 2019. Document expansion by query prediction. Preprint, arXiv:1904.08375.

Finbarrs Oketunji. 2024a. pmmlv2-fine-tuned-hausa. https://huggingface.co/0xnu/pmmlv2-fine-tuned-hausa.

Finbarrs Oketunji. 2024b. pmmlv2-fine-tuned-igbo. https://huggingface.co/0xnu/pmmlv2-fine-tuned-igbo.

Serry Taiseer Sibaee Omer Nacar, Anis Koubaa and Lahouari Ghouti. 2025. Gate: General arabic text embedding for enhanced semantic textual similarity with hybrid loss training. Submitted to COLING 2025.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, and 1 others. 2019. Pytorch: An imperative style, high-performance deep learning library. Advances in Neural Information Processing Systems, 32.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, and 1 others. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12:2825–2830.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, and 1 others. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Rasyosef. 2025a. Llama 3.2 1b fine-tuned on amharic. https://huggingface.co/rasyosef/Llama-3.2-1B-Amharic. Accessed: 2025-02-24.

Rasyosef. 2025b. Roberta amharic text embedding (medium). https://huggingface.co/rasyosef/roberta-amharic-text-embedding-medium. Accessed: 2025-02-24.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020a. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020b. Making monolingual sentence embeddings multilingual using knowledge distillation. Preprint, arXiv:2004.09813.

Manuel Romero. 2023. multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e. https://huggingface.co/mrm8488/multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e.

Ali Safaya, Moutasem Abdullatif, and Deniz Yuret. 2020. KUISAIL at SemEval-2020 task 12: BERTCNN for offensive speech identification in social media. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 2054–2059, Barcelona (online). International Committee for Computational Linguistics.

Stefan Schweter. 2020. electra-base-ukrainian-cased-discriminator. https://huggingface.co/lang-uk/electra-base-ukrainian-cased-discriminator. sentence transformers. 2024. all-minilm-l12-v2. https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2.

Artem Snegirev, Maria Tikhonova, Anna Maksimova, Alena Fenogenova, and Alexander Abramov. 2025. The russian-focused embedders' exploration: rumteb benchmark and russian embedding model design. Preprint, arXiv:2408.12503.

Fábio Souza, Rodrigo Nogueira, and Roberto Lotufo. 2020. BERTimbau: pretrained BERT models for Brazilian Portuguese. In 9th Brazilian Conference on Intelligent Systems, BRACIS, Rio Grande do Sul, Brazil, October 20-23 (to appear).

Saba Sturua, Isabelle Mohr, Mohammad Kalim Akram, Michael Günther, Bo Wang, Markus Krimmel, Feng Wang, Georgios Mastrapas, Andreas Koukounas, Andreas Koukounas, Nan Wang, and Han Xiao. 2024. jina-embeddings-v3: Multilingual embeddings with task lora. Preprint, arXiv:2409.10173.

Akshita Sukhlecha. 2024. Bhasha-embed-v0. Hugging Face.

Gemma Team. 2024a. Gemma.

Qwen Team. 2024b. Qwen2.5: A party of foundation models.

Jin Wang, Liang-Chih Yu, K Robert Lai, and Xuejie Zhang. 2016. Dimensional sentiment analysis using a regional cnn-lstm model. In Proceedings of the 54th annual meeting of the association for computational linguistics (volume 2: Short papers), pages 225–230.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2023. Improving text embeddings with large language models. arXiv preprint arXiv:2401.00368.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, and 1 others. 2020. Transformers: State-of-the-art natural language processing. Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45.

Rasy Yosef. 2025. Bert amharic text embedding (medium). https://huggingface.co/rasyosef/bert-amharic-text-embedding-medium. Accessed: 2025-02-24.

Dun Zhang, Jiacheng Li, Ziyang Zeng, and Fulong Wang. 2025. Jasper and stella: distillation of sota embedding models. Preprint, arXiv:2412.19048.

Li Zhang and Jun Wang. 2020. A comprehensive guide to text data preprocessing. Journal of Data Science, 12:45–67.

Xin Zhang, Yanzhao Zhang, Wen Xie, Mingxin Li, Ziqi Dai, Dingkun Long, Pengjun Xie, Meishan Zhang, Wenjie Li, and Min Zhang. 2024. Gme: Improving universal multimodal retrieval by multimodal llms. Preprint, arXiv:2412.16855.

## A Uteuzi wa Modeli

Seti ya data ya mafunzo ya Mkondo A ilitumika kwa uteuzi wa modeli, ambapo iligawanywa kwa uwiano wa 80/20 ili kuunda seti ya mafunzo na seti ya uthibitisho. Modeli kadhaa zilitathminiwa kwenye mgawanyiko huu ili kutambua modeli bora zaidi kulingana na vipimo vya utendaji kama vile kumbuko tambuzi, ushabaha, na alama ya F1. Modeli iliyofikia usawa bora zaidi katika vipimo hivi ilichaguliwa kama modeli ya mwisho na kutumika kwa uthabiti katika mikondo yote mitatu—A, B, na C. Uchambuzi wa kina wa kulinganisha utendaji wa modeli tofauti kwa kila lugha unawasilishwa katika Jedwali la 3, ambapo kila safu mlalo inalingana na lugha maalum na inajumuisha matokeo ya modeli nyingi, huku safu wima zikiripoti kumbuko tambuzi, ushabaha, na alama ya F1 kwa kila moja.

Jedwali la 3 linatoa ulinganisho wa kina wa utendaji wa modeli kwa kila lugha, likisaidia katika uteuzi wa modeli ya mwisho inayotumika kwa Nyimbo A, B, na C.

Jedwali la 3: Ulinganisho wa utendaji wa modeli kwa lugha tofauti

p10-01.png

Inaendelea kutoka ukurasa uliotangulia

p11-01.png

Inaendelea kutoka ukurasa uliotangulia

p12-01.png

Inaendelea kutoka ukurasa uliotangulia

p13-01.png

Inaendelea kutoka ukurasa uliotangulia

p14-01.png
