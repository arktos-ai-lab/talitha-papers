> Machine translation (sw) of "Misinformation detection in Luganda-English code-mixed social media text" by Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende, https://arxiv.org/abs/2104.00124, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ugunduzi wa habari potofu katika maandishi ya mitandao ya kijamii yenye mchanganyiko wa lugha za Luganda na Kiingereza

Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende

**Taasisi**  
Peter Nabende 1, David Kabiito 2, Claire Babirye 2, Hewitt Tusiime 2,  
Joyce Nakatumba-Nabende3  
1Makerere University, Department of Information Systems,  
2Makerere University, Artificial Intelligence Lab,  
3Makerere University, Department of Computer Science.

## Muhtasari

Kuongezeka kwa matukio, aina, na athari mbaya za habari potofu kwenye majukwaa ya mitandao ya kijamii kumehitaji zana zaidi za kugundua habari potofu. Sasa, kazi inafanywa kukabiliana na habari potofu kuhusu COVID-19; hata hivyo, hakuna zana za kutambua habari potofu kwa lugha zozote 40 za asili za Uganda. Makala hii inashughulikia pengo hili kwa kuwasilisha rasilimali za msingi za lugha na seti ya data ya kugundua habari potofu inayotokana na ujumbe unaochanganya Luganda na Kiingereza uliopatikana kutoka kwenye majukwaa ya mitandao ya kijamii ya Facebook na Twitter. Mbinu kadhaa za kujifunza kwa mashine hutumika kwenye seti ya data ya utambuzi wa habari potofu ili kuendeleza mifano ya uainishaji kwa kutambua ikiwa ujumbe uliochanganywa wa Luganda-Kiingereza una habari potofu au la. Tathmini ya uthibitishaji mtambuka wa mara 10 ya mbinu za uainishaji katika kazi ya majaribio ya ugunduzi wa taarifa potofu inaonyesha kuwa mbinu ya Discriminative Multinomial Naïve Bayes (DMNB) inapata usahihi wa juu zaidi na kipimo F cha 78.19% na 77.90% mtawalia. Pia, Support Vector Machine na Bagging ensemble classification models hupata matokeo yanayofanana. Matokeo haya yana matumaini kwa sababu mifano ya kujifunza kwa mashine inategemea vipengele vya n-gram kutoka tu kwenye seti ya data ya kutambua habari potofu.

## 1 Utangulizi

Internet na World Wide Web zimeandaa uwanja wenye rutuba ili kutokeza kiasi kikubwa cha habari kwa sababu ya faida na mafaa mbalimbali yanayoshirikishwa nayo. Tangu tovuti za kwanza za blogu mwaka 1999 ambapo watu walianza kuunda blogu zao wenyewe na kushirikisha maoni (Siles, 2012), majukwaa ya mitandao ya kijamii ya mtandao na simu za mkononi yamekuwa maarufu, yamekubaliwa sana, na yamepita vyombo vya habari vya jadi katika kurahisisha mwingiliano na masuala mbalimbali ya kijamii. Kama matokeo, majukwaa mengi ya mitandao ya kijamii huzalisha kiasi kikubwa cha data na habari. Aina mbalimbali za maudhui ya mitandao ya kijamii zimeonekana kuwa na manufaa katika maombi ya msaada wa uamuzi katika maeneo kadhaa kama vile biashara, afya, na huduma zingine. Hata hivyo, kutokana na majaribu ya kuchapisha habari kwa haraka na ukosefu wa udhibiti (Jain et al., 2016), aina zaidi za maudhui ya mitandao ya kijamii zimebainika kuwa si halali, si sahihi, huenda zikawa na madhara na katika baadhi ya kesi huenda zikawa na madhara kwa makusudi (Shu et al., 2017) kwa watu binafsi, makundi, jamii na mashirika mengine yaliyoathirika moja kwa moja au kwa njia isiyo ya moja kwa moja. Kwa sasa kuna tafiti kadhaa ambazo zimetafuta na kuendelea kutafuta ufumbuzi wa kugundua aina hasi, mbaya au zisizohitajika za habari katika machapisho ya mitandao ya kijamii. Kazi ya hivi karibuni zaidi imejikita kushughulikia habari potofu kuhusu ugonjwa wa Corona Virus 2019 (COVID-19) (Brennen et al., 2020; Pennycook et al., 2020; Serrano et al., 2020).

Hata hivyo, kama ilivyo kwa matumizi kadhaa ya usindikaji wa lugha asilia (NLP), hakuna lugha nyingi za rasilimali ndogo zinazohusika katika kutambua habari potofu, hasa katika wakati wa sasa wa COVID-19. Kizuizi kikuu kimoja cha kutokuwepo kwa lugha za rasilimali ndogo ni rasilimali chache au kutokuwepo kwa rasilimali za lugha kama vile maandishi ya mitandao ya kijamii yenye lebo, kamusi husika, na rasilimali nyingine za msingi za NLP za kukuza mifano ya kutambua habari potofu. Katika Afrika Mashariki na Uganda hasa, juhudi kuu za kugundua taarifa potofu zimelenga uchambuzi wa data ya usemi iliyochimbwa kutoka redio za jamii (WHO, 2020; Pulse, 2020) ili kugundua aina mbalimbali za habari za kuvutia ikiwa ni pamoja na taarifa potofu. Hadi sasa, ni data ya usemi ya Kiingereza na 'Kiingereza cha Uganda' ndiyo inayochambuliwa. Hii ni kesi ileile na juhudi nyingine ya hivi karibuni ya uainishaji wa hisia wa maoni ya Twitter kuhusu kampuni za mawasiliano ya Uganda (Kabiito na Nakatumba-Nabende, 2020) ambapo Kiingereza na 'Kiingereza cha Uganda' pekee zilichambuliwa.

Kwa maarifa yetu bora, hakuna rasilimali na mifumo ya kutambua habari potofu zinazohusisha lugha zote asilia 40 zaidi tofauti za Uganda. Katika makala hii, tunawasilisha rasilimali za kwanza za lugha zikiwemo maandishi yaliyofafanuliwa ya mitandao ya kijamii na rasilimali za uchakataji wa awali kama vile kamusi ya mwelekeo wa hisia na rasilimali nyingine za msingi za NLP kwa matumizi katika ugunduzi wa taarifa potofu za COVID-19 unaohusisha lugha ya kiasili inayozungumzwa zaidi nchini Uganda iitwayo Luganda. Lugha ya Luganda pia bado ni lugha yenye rasilimali chache sana katika maneno ya NLP ingawa ina uwepo mkubwa sana kwenye majukwaa ya mitandao ya kijamii kama vile Twitter na Facebook ikilinganishwa na lugha nyingine zote za asili za Uganda. Tunatumia rasilimali za lugha ya Luganda kutathmini mbinu mbalimbali za uainishaji wa maandishi kwa ajili ya kugundua taarifa potofu.

## 2 Kazi Zinazohusiana

Tangu mwanzo wa janga la COVID-19, tafiti kadhaa zimefanyika kuhusu uundaji wa seti za data za habari potofu za COVID-19. Fourati et al. (2020) wameunda seti ya data ya uchambuzi wa hisia ya Arabizi ya Tunisia. Elhadad et al. (2020) wanatoa seti ya data ya lugha mbili ya Kiarabu kwa Kiingereza ya COVID-19 iliyo na ufafanuzi inayotokana na data za Twitter. Dataset hii ni muhimu kwa kugundua habari potofu kuhusu COVID-19 na pia ni sawa na kazi ya Al-Zaman et al. (2020) ambapo wanaendeleza dataset ya habari za uongo za COVID-19 za mitandao ya kijamii kwa India. Memon na Carley (2020) hutoa seti ya data ya Twitter ya COVID-19 kwa Kiingereza ambayo imegawanywa katika makundi yenye taarifa sahihi, yenye taarifa potofu na yasiyofaa. Cui na Lee (2020) wameunda seti ya data ya habari potofu za afya za COVID-19 ambayo inajumuisha habari potofu kwenye tovuti mbalimbali na tovuti za mitandao ya kijamii.

Ili kutambua habari potofu za COVID-19 kwenye data za mitandao ya kijamii, mbinu kadhaa zimetumika ikiwa ni pamoja na matumizi ya ushirikiano wa watu wengi (crowd sourcing) kuchunguza habari potofu (Kim na Walker, 2020), utambuzi kwa kutumia mifano ya uwezekano wa kina ya ushawishi kutoka kwenye machapisho ya mitandao ya kijamii (Janze na Risius, 2017) au kujenga mifano ya ujifunzaji wa mashine kwa ajili ya kutambua habari potofu za COVID-19 (Monti et al., 2019). Patwa et al. (2020) hukusanya seti ya data iliyofafanuliwa ya machapisho ya mitandao ya kijamii na makala za habari za kweli na za uongo kuhusu COVID-19 na pia hujenga mifano minne ya ujifunzaji wa mashine (Decision Tree, Logistic Regression, Gradient Boost, na Support Vector Machine) huku SVM ikitoa utendaji bora wa mfano. Vilevile, Cui na Lee (2020) wanaelezea mfano wa kujifunza kwa mashine uliofunzwa kwenye seti ya data ya habari potofu za COVID-19 ambayo iko kwa Kiingereza.

Utafiti uliotajwa hapo juu unasisitiza uwezekano wa kuendeleza rasilimali na ufumbuzi wa kutambua taarifa potofu kutoka kwenye mitandao ya kijamii. Hadi sasa, hakuna kazi yoyote inayohusisha lugha za Afrika Mashariki katika kugundua habari potofu kutoka kwenye mitandao ya kijamii. Kama juhudi za kufunika pengo hili, utafiti huu unakuza seti ya data ya awali ya kutambua habari potofu inayohusisha Luganda (lugha ya Afrika Mashariki yenye rasilimali ndogo sana), na inachunguza matumizi ya njia kadhaa za kujifunza kwa mashine kwenye seti ya data hiyo.

## 3 Lugha ya Luganda

Luganda ni lugha ya Kibantu na ni lugha ya asili inayozungumzwa zaidi nchini Uganda. Inazungumzwa hasa katika eneo la Buganda la kusini-mashariki kando ya pwani ya Ziwa Viktoria na kuelekea kaskazini hadi pwani ya Ziwa Kyoga (Nakayiza, 2013; Fagbolu na Wasike, 2019). Kulingana na sensa ya lugha ya 2014 (Lewis et al., 2013), Luganda ina zaidi ya watu milioni saba wanaozungumza kama lugha ya kwanza na ya pili. Kwa kitipolojia, ni lugha yenye uambishaji mwingi, ya toni, yenye mpangilio wa maneno wa mtenda-kitenzi-mtendwa, na ulinganifu wa kimofosintaksia wa nomino-akusativo (Fagbolu and Wasike, 2019).

Ingawa Luganda ni lugha ya asili inayozungumzwa zaidi nchini Uganda, inachukuliwa kuwa lugha yenye rasilimali chini kwa sababu ya upatikanaji mdogo wa rasilimali za NLP za Luganda (Nandutu and Mwebaze, 2020). Upatikanaji ulioongezeka wa usajili wa Intaneti na simu zenye uwezo wa Intaneti katika maeneo kadhaa ya Uganda umesababisha kuongezeka kwa idadi ya watumiaji wa Mtandao wa Dunia (Commission, 2020). Idadi inayoongezeka ya watumiaji hawa hutumia majukwaa ya mitandao ya kijamii na kwa kawaida hutuma ujumbe kwa lugha ya Luganda na lugha iliyochanganywa ya Luganda na Kiingereza (Ssentumbwe et al., 2020). Maudhui ya Luganda yanayokua kwenye tovuti za mitandao ya kijamii zinazotegemea Mtandao kama vile Twitter na Facebook hufungua fursa za kupata maandishi ya Luganda yanayohitajika sana kwa matumizi mbalimbali ya NLP yanayohusiana na maandishi (Nannyonga et al., 2020).

## 4 Data ya mitandao ya kijamii iliyochanganywa ya Luganda-Kiingereza

Awali, mpango ulikuwa kukusanya tu maandishi ya Luganda kutoka kwenye tovuti za mitandao ya kijamii; hata hivyo, uchambuzi wa kibinafsi wa idadi ya kutosha ya ujumbe kutoka vyanzo vya wavuti ulionyesha ubadilishaji msimbo mwingi kati ya Luganda na Kiingereza. Maoni hayo yanaweza kuelezwa kwa kutumia Kiingereza kama lugha kuu rasmi na njia kuu ya mawasiliano katika mfumo wote wa Elimu na Serikali ya Uganda. Wazungumzaji wana mwelekeo wa kubadilisha msimbo kati ya lugha zao za asili na Kiingereza katika mawasiliano yasiyo rasmi kama vile jumbe zilizowekwa kwenye tovuti za mitandao ya kijamii. Seti ya data iliyotumika katika makala hii pia ilijumuisha maandishi ya Luganda-Kiingereza yenye mchanganyiko wa msimbo na hii pia ilituwezesha kuongeza ukubwa wa seti ya data kwa kiasi kikubwa. Zaidi ya hayo, sasa imethibitishwa kwamba kubadilisha msimbo ni kawaida sana na inakubalika katika jamii zenye lugha nyingi (Begum et al., 2016). Data ya habari potofu iliyotumika katika utafiti huu inapatikana kutoka kwa vyanzo viwili vya kawaida vya mitandao ya kijamii, yaani, Twitter na Facebook. Wakati wa zoezi la ukusanyaji wa data, taarifa zenye sumu au zenye kuudhi ambazo hazikuhusiana na COVID-19 ziliondolewa. Hata hivyo, kauli za sumu / za kukera ambazo zilijadili COVID-19 hazikuondolewa na zilipewa ufafanuzi ipasavyo kulingana na ikiwa zilikuwa za kweli au za uongo. Kwa mfano, kulikuwa na machapisho yaliyokanusha kuwepo kwa COVID-19 nchini Uganda na kuitaja kuwa ni biashara ya kutengeneza pesa kwa maafisa wa serikali. Machapisho kama hayo ni muhimu kwa sababu yana habari potofu kuhusu kuwepo kwa COVID-19; kwa hivyo, tumejumuisha machapisho kama hayo na kuyataja kuwa na habari potofu.

## 4.1 Data za Twitter

Kwa kutumia Twitter API, tuliingiza maneno muhimu yanayohusiana na vituo vya utangazaji kwa lugha ya Luganda, watu mashuhuri wa kisiasa (kwa mfano cpmayiga (waziri mkuu wa ufalme wa Buganda), ujumbe wa umma kwa ujumla (kwa mfano wale wenye hashtag StaySafeUG) ili kupata tweets za lugha ya Luganda na zile zilizochanganywa na lugha ya Luganda na Kiingereza. Tulikusanya twiti ghafi 12,049 zilizochapishwa kuanzia Machi 2020 hadi Julai 2020. Ukusanyaji ghafi ulichakatwa awali kwa kubadilisha tweets zote kuwa herufi ndogo na kuondoa yafuatayo: kutajwa kwa watumiaji wote (twitter handle), vifupisho visivyo na umuhimu (kama vile rt kwa retweet), kuondoa alama zisizohitajika (kama vile alama ya ampersand (&)) na herufi zote zisizo za ASCII. Usindikaji wa awali katika hatua hii ulisababisha jumla ya tweeti 7,136 zisizo na lebo.

## 4.2 Data za Facebook

Kwa kutumia Facebook API, tulitoa machapisho 430,075 kati ya Machi 2020 na Julai 2020 kutoka kurasa za Facebook zinazomilikiwa na makampuni ya utangazaji wa televisheni na redio ambayo huwasiliana hasa kwa kutumia lugha ya Luganda; haya ni pamoja na: Bukedde TV, CBS, Spark TV, na Radio Simba. Wizara ya Afya ya Uganda ilikuwa na jukumu kuu la kutoa taarifa za kuaminika na mwongozo kuhusu virusi vya COVID-19. Kwa hiyo, pia tulitoa machapisho ya Facebook kutoka ukurasa wa Facebook wa Wizara ya Afya ya Uganda (ambayo kwa kiasi kikubwa ni kwa Kiingereza) kwa madhumuni ya kuthibitisha usahihi wa baadhi ya taarifa katika machapisho yaliyopatikana kutoka kwa kurasa za Facebook za kampuni za utangazaji zinazotumia lugha ya Luganda.

## 4.3 Uundaji wa modeli za mada

Ili kupata ufahamu zaidi juu ya istilahi za ubadilishaji msimbo wa Luganda na Luganda-Kiingereza zilizotumika katika seti za data za Facebook na Twitter, tulitumia Latent Dirichlet Allocation (LDA) (Blei et al., 2003) kuunda mada kutoka kwa seti za data zisizo na lebo. LDA ni algoriti ya uundaji wa mada iliyothibitika vizuri ambayo hutumika kutambua mada ambazo zinaweza kuwa na faida kwa kazi zinazohusisha uainishaji wa maandishi. Seti ya data ilichakatwa awali ili kuondoa maneno ya kusimamisha, alama ya uakifishaji, URL, na anwani zozote za barua pepe. Maendeleo makuu moja yaliyotokea katika hatua hii ulikuwa ni uundaji wa orodha ya maneno ya kusimamisha ya Luganda; orodha hii haikuwepo hapo awali. Utafiti huu sasa umeunda orodha ya maneno ya kuacha ya Luganda ambayo yalitumika kwa ajili ya usindikaji wa awali wa seti ya data. Makundi ya data yalibadilishwa zaidi kwa herufi ndogo kabla ya kuunda bi-gramu na tri-gramu ambazo zilitumika kufundisha mfano wa LDA usiosimamiwa. Kwa kutumia maktaba ya Gensim, tulifunza mfano wa LDA kwa seti ifuatayo ya vigezo vya juu; num topics:10, random state:100, chunksize:100, passes:10, alpha:'auto', per word topics:True.

Tunafanya mifumo ya LDA kwenye data ya Twitter na Facebook pekee. Kutokana na tofauti kubwa ya mada kwenye data ya Facebook, tulipata alama ya perplexity ya 11.08 wakati ile ya data ya Twitter ilikuwa 9.01. Matokeo haya yalipatikana kwa ajili ya mada 10. Wakati data ya Facebook na Twitter ilipochanganywa na uundaji wa mada wa LDA ulifanywa, alama ya perplexity ya 13.66 ilipatikana na mada 10. Ongezeko la alama ya perplexity linaelezewa na ongezeko la mabadiliko ya mada yaliyotokana na kuchanganya chanzo hicho mbili cha data. Kukiwa na ongezeko la aina ya mada, modeli inaona ni vigumu zaidi kuweka maneno chini ya kila mada. Mada hizo zilizingatia idadi ya kesi za COVID-19 zilizoripotiwa, jibu la serikali kwa COVID-19, majadiliano juu ya mapendekezo ya COVID-19 kutoka kwa watu maarufu kama Kabaka "Mfalme" wa Buganda na Katikiro "Waziri Mkuu", asili ya COVID-19, hotuba ya Rais kuhusu COVID-19, jinsi polisi ilivyokuwa ikitekeleza amri ya kutotoka nje, ugumu wa kufungiwa ndani. Kwa sababu ya tofauti kubwa ya mada kwenye data ya Facebook, tulipata alama ya perplexity ya 11.08 wakati data ya Twitter ilitoa alama ya perplexity ya 9.01.

Wingu za maneno ziliamuliwa kwa data zote mbili za Twitter na Facebook ili kutoa uwakilishi wa kuona wa maandishi kutoka kwenye kila moja ya mifumo hiyo. Seti ya maneno yanayofanana ambayo hutumika kurejelea COVID-19 kwenye Facebook na Twitter pia ilipatikana. Picha ya 1 na ya 2 inaonyesha mawingu ya neno yanayoambatana na Facebook na data za Twita. Kama inavyoonekana kwenye wingu za maneno, COVID-19 na corona ni maneno yanayotumika zaidi. Ni muhimu kutambua kwamba COVID-19 katika seti za data ni sawa na corona, virus, obulwadde, ekilwadde, coronavirus, covid19, kolona, covid, na ssenyiga.

p04-01.png

Picha 1: Wingu la maneno la Facebook.

p04-02.png

Picha 2: Wingu la maneno la Twitter.

## 4.4 Uwekaji lebo kwa seti ya data ya habari potofu za COVID-19 zinazochanganya lugha

Miongozo ya ufafanuzi ilitumika kuchuja twiti na machapisho yanayohusiana na COVID-19 yaliyoandikwa kwa kuhusisha Luganda. Ufafanuzi ulifanywa na wafafanuzi wawili ambao walihitajika kutaja kila tweet au post kama "misinformation" au "no-misinformation". Wafafanuzi walipewa seti ya data ileile kuifafanua wakati wa mchakato wa mafunzo. Iwapo kulikuwa na hali ya kufungana, tofauti katika ufafanuzi ilijadiliwa na mkufunzi na baadaye machapisho yote yanayofanana yalifanyiwa ufafanuzi kulingana na kile kilichokubaliwa katika majadiliano. Baada ya zoezi la mafunzo wafafanuzi walipewa seti tofauti za data kufafanua. Kila post au tweet ilipaswa kuwa kwa lugha ya Luganda pekee au kuwa na mchanganyiko wa lugha ya Luganda na Kiingereza. Tulichuja machapisho na maoni yote yaliyokuwa kwa Kiingereza kabisa. Baada ya kuweka lebo, tulikuwa na jumla ya machapisho na twiti 1,045 kuhusu COVID-19 zenye lebo mbili za darasa. Machapisho 719 yalikuwa kwa lugha ya Luganda wakati machapisho 316 yalibadilishwa kati ya lugha ya Luganda na Kiingereza. Kama ilivyooneshwa kwenye Jedwali 1, maingizo 286 yaliyowekwa lebo yalikuwa kutoka Twitter wakati 759 yalikuwa kutoka Facebook. Machapisho 613 yaliwekewa lebo ya "habari potofu" wakati machapisho 432 yaliwekewa lebo ya "hakuna habari potofu". 76% ya machapisho ya Facebook yalitambuliwa kama "habari potofu" ilhali 12% tu ya tweets zilitambuliwa kama "habari potofu". Hata hivyo, wakati wa uchambuzi wa data, hatukuwa na alama ya kuonyesha kama maoni na machapisho yaliandikwa kwa lugha ya Luganda au kwa mchanganyiko wa lugha ya Kiingereza na Kiganda. Machapisho mengi ya "habari potofu" yalikuwa kuhusu kutokuwepo kwa COVID-19 nchini Uganda. Kundi la pili maarufu la machapisho ya upotoshaji lilikuwa likionyesha kwamba Wauganda hawawezi kuambukizwa virusi vya COVID-19.

## 5 Njia za uainishaji

Kwa kutumia seti ya data ya mchanganyiko wa lugha ya Luganda na Kiingereza, tulitumia aina zifuatazo za mbinu za kujifunza mifano ya uainishaji wa taarifa potofu: mbinu za Bayesian, kazi za mstari na zisizo za mstari, viainishaji vya uvivu, mbinu zinazotegemea mti wa maamuzi, na mbinu za meta (au ensemble).

p05-01.png

Jedwali 1: Takwimu kuhusu seti ya data.

## 5.1 Mbinu za Bayesian

Naïve Bayes (John na Langley, 2013), Bayesian Logistic Regression (Genkin et al., 2007), na Discriminative Multinomial Naïve Bayes classifier (Su et al., 2008). Mbinu ya Naïve Bayes kwa kawaida hutumika kama njia ya msingi katika masomo mengi ya uainishaji wa maandishi. Inatumia dhana kali ya uhuru ambayo inaweza kuzuia uwakilishi wa uhusiano wa vipengele katika seti ya data. Aina zilizopanuliwa zaidi za mitandao ya Bayes hupunguza dhana kali ya Naïve Bayes lakini zinahitaji rasilimali zaidi za kompyuta kutumika katika kesi zenye vipengele vingi. Bayesian Logistic Regression hupanua classical logistic regression kwa kuruhusu matumizi ya taarifa za awali (au imani) ili kuzalisha usambazaji wa baadaye. Mbinu ya Naïve Bayes ya Ubaguzi wa Multinomial hutumia mbinu rahisi na yenye ufanisi ya kujifunza vigezo vya ubaguzi kwa mtandao wa Naïve Bayes wa multinomial.

## 5.2 Kazi zisizo za mstari

Seti ya data ya mchanganyiko wa misimbo ya Kiganda-Kiingereza yenye taarifa potofu haina mstari. Kwa hivyo, tunatumia hasa Mashine za Wekto za Msaada (SVMs) ambazo ni haraka zaidi kutumika na kwa kawaida husababisha mifano ya uainishaji yenye utendaji wa hali ya juu inayoshindana. Njia ya SVM hutumia kazi za kiini (kama vile polynomial, sigmoid na msingi wa radial) kubadilisha seti ya data kutoka kikoa kisicho cha mstari hadi kikoa kinachotenganishika kwa mstari. Tunachunguza aina mbalimbali za SVM katika maktaba za Liblinear (Fan et al., 2008) na LibSVM (Chang na Lin, 2011), katika algoriti ya Sequential Minimal Optimization ya John Platt (Platt, 1998), na katika toleo la nasibu la njia ya Pegasos (Primal Estimated sub-GrAdient SOlver for SVMs) (Shalev-Shwartz et al., 2011).

## 5.3 Njia za uainishaji wa polepole

Tofauti na mbinu za zamani ambazo hukadiria mfumo wa uainishaji kulingana na data ya mafunzo, mbinu za uainishaji wa polepole hifadhi data ya mafunzo na huanza kutumia tu wakati wanapokutana na kesi mpya ambayo wanahitaji kukadiria ufanano wake na kesi katika data ya mafunzo. Mbinu za uainishaji wa lazy zilizochunguzwa hapa ni pamoja na: k-nearest neighbor (Aha et al., 1991), k-star (Cleary na Trigg, 1995), na locally weighted learning (Atkeson et al., 1997).

## 5.4 Njia za uainishaji wa miti

Vigambuzi vya miti vinategemea dhana ya mti wa uamuzi ambapo uamuzi unazingatia matawi au njia tofauti hadi uamuzi wa mwisho katika majani. Kwa kubadilisha sifa za matawi na majani ya mti, tunapata aina tofauti za miti. Katika gazeti hili, tunachunguza njia zifuatazo zinazotumiwa kwa ukawaida: Kipandikizi cha C 4.5 cha algrithm (Quinlan, 2014) na unamna - namna wacho (C 4.5 Consolidated (Ibarguren et al., 2015) na Kipandikizi cha Ci 4.5 (Web, 1999), miti ya muundo wa mashambani (Bigwehr et al., 2005), na misitu isiyo na mpango maalumu (Biman, 2001).

## 6 Mpangilio wa majaribio ya kutambua habari potofu

## 6.1 Uzalishaji wa sifa, mpangilio wa uthibitishaji mtambuka na vipimo vya tathmini

Kwa sababu ukubwa wa seti ya data ya utambuzi wa habari potofu (mifano 1,045) ni mdogo sana, tumetumia uthibitishaji mtambuka wa mikunjo 10 uliopangwa kwa tabaka kupima matumizi ya aina tofauti za njia za ujifunzaji wa mashine. Utendaji wa mifano ya uainishaji ulipimwa kwa kutumia usahihi, eneo chini ya mstari wa tabia ya uendeshaji wa mpokeaji (AUROC), na kipimo cha f. Usahihi ni asilimia ya mifano iliyopangwa kwa usahihi kutoka kwa jumla ya idadi ya mifano katika seti ya majaribio. AUROC ni kipimo cha uwezo wa kutofautisha wa kiainishaji. Kipimo cha f ni wastani wa harmoniki wa ushabaha na kumbuko tambuzi.

## 6.2 Sifa za n-gram za Maneno

Tulitumia kichujio cha TweetToSparseFeatureVector (Kiritchenko et al., 2014) kukokotoa vipengele adimu kulingana na n-gramu za maneno (unigramu, bigramu, na trigramu). Kitenganishi cha TweetNLP cha CMU kilitumika kuweka ramani ya maandishi ya pembejeo katika vekta ya kipengele kidogo kulingana na maandishi pekee katika seti ya data ya habari potofu. Jedwali la 2 linaonyesha idadi ya jumla ya vipengele kwa kila mpangilio wa n-gramu.

p06-01.png

Jedwali 2: Ukubwa wa vipengele vya n-gram ya maneno.

## 7 Matokeo na Mjadala

Jedwali 3 na Jedwali 4 zinaonyesha matokeo ya mipangilio ya sifa za uni-gram na bi-gram mtawalia katika kazi ya majaribio ya kutambua habari potofu zinazochanganya lugha za Luganda na Kiingereza. Matokeo ya mfumo bora zaidi kwa kila njia pekee yameonyeshwa.

Mfano bora wa Liblinear ulitumia mfano wa urejeshaji wa logistiki wenye urekebishaji wa L2 (dual) ili kufikia alama kubwa zaidi ikilinganishwa na kutumia aina zingine za SVM. Mfano bora wa LibSVM ulitumia kigezo cha udhibiti γ chenye thamani 0.4, kernel ya sigmoid (equation 1), na daraja la 5 kwa kernel.

p06-02.png

Algorithmu bora ya Sequential Minimization Optimization inatumia mfano wa urejeshaji wa logistiki wa multinomial na kikadiriaji cha ridge kama kirekebishaji na kiini cha polinomia (mlinganyo 2).

p06-03.png

Mfano bora wa SPegasos ulitumia kazi ya logi-hasara ambayo inaongoza kwa matokeo bora ya tathmini kuliko kazi ya hasara ya Hinge. Mipangilio ya muundo bora wa Random forest ilijumuisha kina cha juu cha usio na kikomo, na mizunguko 500. Kwa mbinu za pamoja (boosting (AdaBoostM1) na bagging), tulitumia kiainishaji cha DMNBtext kama kiainishaji cha msingi kwa sababu kilikuwa na thamani za juu zaidi kwa vipimo tofauti vya utendaji wa uainishaji. Tuligundua kuwa utendaji wa uainishaji ulipungua kadiri idadi ya mizunguko ilivyokuwa ikiongezeka.

Njia yenye utendaji bora katika hali zote mbili ni kiainishaji cha DMNBtext. Njia za mti wa maamuzi zilikua zikiuchukua muda mrefu zikifunzwa na bado hazifiki kuboresho lolote juu ya njia za Bayesian na SVM zenye utendaji bora. Kwa hiyo, hatukuzingatia njia za mti wa maamuzi kwa mipangilio yote miwili ya bi-gram na tri-gram.

Hatuoni tofauti kubwa kati ya matokeo ya utambuzi wa taarifa potofu kulingana na mipangilio ya kipengele cha uni-gram (Jedwali 3) na bi-gram (Jedwali 4).

Vile vile ilionekana kuwa kesi kwa ajili ya mipangilio ya kipengele tri-gram ambapo kulikuwa na kupungua kidogo katika utendaji katika mifano yote.

## 7.1 Hitimisho

Makala hii inakusudia kuwasilisha michango miwili kuu kuelekea kutatua pengo la ukosefu wa rasilimali za lugha na ufumbuzi wa kugundua taarifa potofu zinazohusisha lugha za asili za Uganda. Kwanza, kazi hii ilieleza seti ya data ya habari potofu iliyolebelwa kwa uangalifu ya kwanza inayohusisha Luganda, lugha ya asili ya Uganda yenye rasilimali chache sana. Pili, seti ya data ilitumika kutathmini mbinu kadhaa za kujifunza kwa mashine katika kazi ya majaribio ya kugundua habari potofu iliyochanganywa na lugha ya Luganda na Kiingereza. Matokeo ya tathmini yalionyesha utendaji wa juu na wenye kuahidi wa uainishaji kutoka kwa Discriminative Multinomial Naïve Bayes, mifano ya Support Vector Machine kutoka kwa maktaba ya liblinear, na mifano ya ensemble kutoka kwa njia ya bagging ambayo ilitumia mifano ya DMNB na SVM kama viainishaji vya msingi. Katika siku zijazo, tutaelekeza kuongeza zaidi maudhui na rasilimali za lugha kwenye seti ya data ya habari potofu ya Luganda, na kuchunguza matumizi ya njia zaidi za kujifunza kwa mashine.

## Shukrani

Utafiti huo unadhaminiwa na Tuzo ya Utafiti ya DSA 2020 kwa Chuo Kikuu cha Makerere.

## Maelezo

1 https://twitter.com

2 https://facebook.com

3 Mwongozo wa Annotation: https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/annotation_guidelines.md

4 Dataset:https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/covid_facebook_twitter_Luganda.json

p07-01.png

Jedwali 3: Matokeo ya utambuzi wa habari potofu kulingana na vipengele vya uni-gram.

p07-02.png

Jedwali 4: Matokeo ya utambuzi wa habari potofu kulingana na vipengele vya bi-gram.

## Marejeo

David W Aha, Dennis Kibler, and Marc K Albert. 1991. Instance-based learning algorithms. Machine learning, 6(1):37–66.

Md Al-Zaman et al. 2020. Covid-19-related fake news in social media. COVID-19-Related Fake News in Social Media (June 30, 2020).

Christopher G Atkeson, Andrew W Moore, and Stefan Schaal. 1997. Locally weighted learning. In Lazy learning, pages 11–73. Springer.

Rafiya Begum, Kalika Bali, Monojit Choudhury, Koustav Rudra, and Niloy Ganguly. 2016. Functions of code-switching in tweets: An annotation framework and some initial experiments. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1644–1650.

David M Blei, Andrew Y Ng, and Michael I Jordan. 2003. Latent dirichlet allocation. Journal of machine Learning research, 3(Jan):993–1022.

Leo Breiman. 2001. Random forests. Machine learning, 45(1):5–32.

J Scott Brennen, Felix Simon, Philip N Howard, and Rasmus Kleis Nielsen. 2020. Types, sources, and claims of covid-19 misinformation. Reuters Institute, 7:3–1.

Chih-Chung Chang and Chih-Jen Lin. 2011. Libsvm: A library for support vector machines. ACM transactions on intelligent systems and technology (TIST), 2(3):1–27.

John G Cleary and Leonard E Trigg. 1995. K*: An instance-based learner using an entropic distance measure. In Machine Learning Proceedings 1995, pages 108–114. Elsevier.

Uganda Communications Commission. 2020. Uganda communications commission market performance report q1 2020. https://www.ucc.co.ug/wp-content/uploads/2020/08/UCC-Market-Performance-1Q20-Report-FINAL.pdf.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. arXiv preprint arXiv:2006.00885.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2020. Covid-19-fakes: a twitter (arabic/english) dataset for detecting misleading information on covid-19. In International Conference on Intelligent Networking and Collaborative Systems, pages 256–268. Springer.

Olutola Olaideα Fagbolu and Azizi Wasike. 2019. Model for translation of english language noun phrases to luganda. London Journal of Research in Computer Science and Technology.

Rong-En Fan, Kai-Wei Chang, Cho-Jui Hsieh, Xiang-Rui Wang, and Chih-Jen Lin. 2008. Liblinear-a library for large linear classification.(2008). The Weka classifier works with version, 1.

Chayma Fourati, Abir Messaoudi, and Hatem Haddad. 2020. Tunizi: a tunisian arabizi sentiment analysis dataset. arXiv preprint arXiv:2004.14303.

Alexander Genkin, David D Lewis, and David Madigan. 2007. Large-scale bayesian logistic regression for text categorization. Technometrics, 49(3):291–304.

Igor Ibarguren, Jesús M Pérez, Javier Muguerza, Ibai Gurrutxaga, and Olatz Arbelaitz. 2015. Coverage-based resampling: Building robust consolidated decision trees. Knowledge-Based Systems, 79:51–67.

S. Jain, V. Sharma, and R. Kaushal. 2016. Towards automated real-time detection of misinformation on twitter. In 2016 International Conference on Advances in Computing, Communications and Informatics (ICACCI), pages 2015–2020.

Christian Janze and Marten Risius. 2017. Automatic detection of fake news on social media platforms. Pacis, 261.

George H John and Pat Langley. 2013. Estimating continuous distributions in bayesian classifiers. arXiv preprint arXiv:1302.4964.

David Kabiito and Joyce Nakatumba-Nabende. 2020. Sentitel: Tabsa for twitter reviews on uganda telecoms. In Proceedings of the The Fourth Widening Natural Language Processing Workshop, pages 55–57.

Hyunuk Kim and Dylan Walker. 2020. Leveraging volunteer fact checking to identify misinformation about covid-19 in social media. Harvard Kennedy School Misinformation Review, 1(3).

Svetlana Kiritchenko, Xiaodan Zhu, and Saif M Mohammad. 2014. Sentiment analysis of short informal texts. Journal of Artificial Intelligence Research, 50:723–762.

Niels Landwehr, Mark Hall, and Eibe Frank. 2005. Logistic model trees. Machine learning, 59(1-2):161–205.

Paul Lewis, Gary Simons, and Charles Fennig. 2013. Ethnologue: Languages of the world, seventeeth edition. SIL International.

Shahan Ali Memon and Kathleen M Carley. 2020. Characterizing covid-19 misinformation communities using a novel twitter dataset. arXiv preprint arXiv:2008.00791.

Federico Monti, Fabrizio Frasca, Davide Eynard, Damon Mannion, and Michael M Bronstein. 2019. Fake news detection on social media using geometric deep learning. arXiv preprint arXiv:1902.06673.

Judith Nakayiza. 2013. The sociolinguistics of multilingualism in Uganda: A case study of the official and non-official language policy, planning and management of Luruuri-Lunyara and Luganda. Ph.D. thesis, SOAS, University of London.

Irene Nandutu and Ernest Mwebaze. 2020. Luganda text-to-speech machine. arXiv preprint arXiv:2005.05447.

Betty Nannyonga, Rhoda Wanyenze, Pontiano Kaleebu, John Ssenkusu, Freddie Sengooba, Tom Lutalo, Willford Kirungi, Fredrick Edward Makumbi, Henry Kyobe Bosa, Vincent Ssembatya, Henry Mwebesa, Diana Atwine, Jane Ruth Aceng, and Yonas Tegegn Woldermariam. 2020. Infodemic: How an epidemic of misinformation could lead to a high number of the novel corona virus disease cases in uganda.

Parth Patwa, Shivam Sharma, Srinivas PYKL, Vineeth Guptha, Gitanjali Kumari, Md Shad Akhtar, Asif Ekbal, Amitava Das, and Tanmoy Chakraborty. 2020. Fighting an infodemic: Covid-19 fake news dataset. arXiv preprint arXiv:2011.03327.

Gordon Pennycook, Jonathon McPhetres, Yunhao Zhang, Jackson G Lu, and David G Rand. 2020. Fighting covid-19 misinformation on social media: Experimental evidence for a scalable accuracy-nudge intervention. Psychological science, 31(7):770–780.

John Platt. 1998. Sequential minimal optimization: A fast algorithm for training support vector machines.

UN Global Pulse. 2020. When old technology meets new: How un global pulse is using radio and ai to leave no voice behind.

John Quinlan. 2014. C4. 5: programs for machine learning. Elsevier.

J.C.M. Serrano, O. PAPAKYRIAKOPOULOS, and S. Hegelich. 2020. Nlp-based feature extraction for the detection of covid-19 misinformation videos on youtube. In Proceedings of the ACL 2020 Workshop on Natural Language Processing for COVID-19 (NLP-COVID), Seattle, CA. Association for Computational Linguistics.

Shai Shalev-Shwartz, Yoram Singer, Nathan Srebro, and Andrew Cotter. 2011. Pegasos: Primal estimated sub-gradient solver for svm. Mathematical programming, 127(1):3–30.

Kai Shu, Amy Sliva, Suhang Wang, Jiliang Tang, and Huan Liu. 2017. Fake news detection on social media: A data mining perspective. SIGKDD Explor. Newsl., 19(1):22–36.

Ignacio Siles. 2012. The rise of blogging: Articulation as a dynamic of technological stabilization. New Media & Society, 14(5):781–797.

Abdul Male Ssentumbwe, YuChul Jung, Hyunah Lee, and Byeong Man Kim. 2020. Low-resource youtube comment encoding for luganda sentiment classification performance. Journal of Digital Contents Society, 21(5):951–958.

Jiang Su, Harry Zhang, Charles X Ling, and Stan Matwin. 2008. Discriminative parameter learning for bayesian networks. In Proceedings of the 25th international conference on Machine learning, pages 1016–1023.

Geoffrey I Webb. 1999. Decision tree grafting from the all-tests-but-one partition. In Ijcai, volume 2, pages 702–707.

WHO. 2020. Immunizing the public against misinformation.
