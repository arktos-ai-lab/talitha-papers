> Machine translation (sw) of "Beyond English: Offensive Language Detection in Low-Resource Nigerian Languages" by Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Murtala Muhammad, Lukman Jibril Aliyu, https://openreview.net/forum?id=8H6fHHZI36, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## BEYOND ENGLISH: Ugunduzi wa lugha ya matusi katika lugha za Nigeria zenye rasilimali chache

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Murtala Muhammad, Lukman Jibril Aliyu

**Taasisi**  
Saminu Mohammad Aliyu  
Department of Computer Science  
Bayero University Kano  
  
Gregory Maksha Wajiga & Murtala Muhammad  
Department of Computer Science  
Modibbo Adama University, Yola  
Adamawa, Nigeria  
  
Lukman Jibril Aliyu  
HausaNLP Research Community  
Kaduna state  


## MUHTASARI

Kuenea kwa lugha ya matusi mtandaoni kunahitaji uundaji wa mbinu bora za kugundua, hasa katika mazingira ya lugha nyingi. Utafiti huu unashughulikia changamoto kwa kuendeleza na kuanzisha seti mpya za data kwa ajili ya kugundua maneno ya chuki katika lugha tatu kuu za Nigeria: Hausa, Yoruba, na Igbo. Tulikusanya data kutoka Twitter na kuitaja kwa mikono ili kuunda seti za data kwa kila moja ya lugha tatu, tukitumia wasemaji asilia. Tulitumia modeli za lugha zilizofunzwa awali ili kutathmini ufanisi wake katika kugundua lugha ya matusi katika seti zetu za data. Mfano uliofanya kazi vizuri zaidi ulifikia usahihi wa 90%. Ili kusaidia zaidi utafiti katika ugunduzi wa lugha ya matusi, tuna mpango wa kufanya seti ya data na modeli zetu zipatikane kwa umma.

## 1 UTANGULIZI

Tovuti za mtandao wa kijamii zimekuwa moja ya vyombo vya habari yenye nguvu zaidi kwa ajili ya kupata habari, kusema maoni na hisia pamoja na kupostia maudhui ya multimedia. Watu huwasiliana kwa uhuru na kwa kutotajwa majina kupitia majukwaa haya bila kujali maeneo ya kijiografia (Alsafari et al., 2020). Hata hivyo, kugawana maudhui ya chuki na uhasama wa mtandaoni inakuwa tatizo katika jamii hizi za mtandaoni. Kwa hiyo, tovuti hizi za mitandao ya kijamii zilitengeneza kanuni ambazo zinakataza kuchapisha maudhui ya kukera na chuki, lakini ukosefu wa utofauti wa wazi kati ya uhuru wa kutoa maoni na matamshi ya kukera au chuki umefanya kanuni hizi kutokuwa na ufanisi mkubwa (Chetty & Alathur, 2018; Alkiviadou, 2019). Zaidi ya hayo, majukwaa haya hutumia mbinu za moja kwa moja na nusu-moja kwa moja kwa kutumia akili bandia kutuma onyo kwa watumiaji dhidi ya kuchapisha maudhui ya kukera na ya chuki, pamoja na kugundua na kuondoa machapisho na maoni ya kukera na ya chuki Schneider & Rizoiu (2023).

Kiasi kikubwa cha data kinachozalishwa kutoka kwenye tovuti hizi za mtandao wa kijamii kimefanya njia ya jadi ya kutambua na kuondoa kwa mkono maudhui yanayokera na yenye chuki kuwa karibu isiwezekani. Kwa hiyo, mbinu za kiotomatiki zinazotumia Usindikaji wa Lugha Asilia (NLP) na Akili Bandia zinatumika kuunda mifano inayoweza kutumika si tu kutambua bali pia kuondoa maudhui yanayokera na yenye chuki kutoka kwenye chapisho na maoni ya watumiaji katika mitandao ya kijamii.

Kwa mujibu wa Husain & Uzuner (2021), kile kinachounda lugha ya matusi hutegemea maana ya muktadha na nia ya mwandishi pamoja na jamii. Lugha ya matusi imefafanuliwa kama lugha yoyote inayodhalilisha, kushambulia, kudharau, kukashifu au kudhalilisha mtu binafsi au kikundi cha watu (Díaz-Torres et al., 2020; Fieri & Suhartono, 2023). Lugha ya kuudhi inaweza kuonyeshwa kama usemi wa chuki, unyanyasaji wa mtandaoni, ubaguzi wa kijinsia, lugha ya matusi na aina nyingine nyingi huku usemi wa chuki ukiwa mojawapo ya utafiti mwingi zaidi pamoja na lugha ya kuudhi (Caselli et al., 2020; Davidson et al., 2017; Dorris et al., 2020).

Maneno ya chuki hayana ufafanuzi unaokubalika kimataifa. Waandishi tofauti wametoa maoni sawa juu ya kile kinachounda matamshi ya chuki (MacAvaney et al., 2019). Miongoni mwa ufafanuzi wa kawaida zaidi wa matamshi ya chuki ni kwamba ni aina yoyote ya mawasiliano, ya kusema au ya maandishi, inayoshambulia mtu binafsi au makundi kulingana na sifa kama vile rangi, dini, jinsia, asili ya kikabila, uraia, ulemavu, vyama au mielekeo ya kisiasa, na zaidi (Aliyu et al., 2022; Patil et al., 2023; Fortuna & Nunes, 2018; Alkomah & Ma, 2022). Matamshi ya chuki yameripotiwa kuathiri vibaya saikolojia ya mhasiriwa na yamesababisha madhara ya kimwili katika visa fulani (Saha et al., 2019; Bilewicz & Soral, 2020).

Nigeria ni nchi yenye utamaduni mbalimbali iliyo Afrika Magharibi. Kuna zaidi ya lugha 522 zinazozungumzwa nchini humo na lugha za Hausa, Yoruba na Igbo kama lugha zinazotawala zaidi. Lugha ya Hausa huzungumzwa hasa kaskazini mwa nchi, lugha ya Yoruba magharibi na lugha ya Igbo mashariki mwa nchi (Orekan, 2010; Burns, 2023). Lugha rasmi ya nchi ni Kiingereza, lakini lugha hizi tatu pamoja na Kiingereza cha Pidgin cha Nigeria zimekuwa na nguvu katika mawasiliano hasa kwenye tovuti za mitandao ya kijamii. Nchi hiyo imerekodi matatizo kadhaa ya kijamii, kikabila na kidini ambayo yanaaminika kuwa yanachochewa na kuenea kwa hotuba za chuki kwenye mitandao ya kijamii (Pate & Ibrahim, 2020). Twitter ni mojawapo ya mitandao ya kijamii inayotumiwa sana na Wanigeria. Kulingana na ripoti ya 2023 ya Statista, kuna zaidi ya watumiaji milioni 4.9 wa Twitter nchini Nigeria. Watu wengi wa Nigeria huwasiliana kwenye mtandao wa twita katika lugha za kienyeji. Mawasiliano haya yamejaa maneno ya chuki na matusi ambayo ni hatari kwa afya ya waathirika na pia yanaweza kusababisha makabiliano ya kimwili.

Utafiti uliopo juu ya utambuzi wa maneno ya uchochezi na chuki ni hasa katika lugha zenye rasilimali nyingi (Davidson et al., 2017; Mollas et al., 2022; Mathew et al., 2021; De Gibert et al., 2018) na utafiti mdogo unaoshughulikia lugha zenye rasilimali chache hasa, lugha za Afrika (Demilie & Salau, 2022). Kwa kadiri tujuavyo, hakuna uchunguzi juu ya ugunduzi wa usemi wenye kuudhi na matamshi ya chuki katika lugha tatu kubwa za Nigeria. Kwa hiyo, tunakusudia kuunda seti ya data mpya ambayo inaweza kusaidia katika kugundua maudhui ya chuki na uchochezi katika tweets ambazo zimeandikwa kwa lugha za Hausa, Yoruba na Igbo.

Mchango mkuu wa utafiti ni:

Tulitengeneza data ya kwanza iliyoandikwa kwa mkono kwa ajili ya kugundua maneno ya chuki na matusi katika lugha za Hausa, Yoruba na Igbo.

Tumefanya majaribio ya msingi kwa ajili ya kugundua chuki na lugha ya matusi katika maandishi ya mitandao ya kijamii ya Hausa, Yoruba na Igbo.

## 2 MAPITIO YA MAANDIKO

Ukuaji wa kipeo wa data iliyotengenezwa na watumiaji kwenya mitandao ya kijamii umefanya njia ya mkono ya udhibiti wa maudhui kuwa isiyo na ufanisi. Ushirikishaji wa maudhui ya chuki na yanayokera unazidi kuongezeka kwenye mitandao ya kijamii kwa sehemu kwa sababu ya ukosefu wa ufafanuzi wa wazi wa kile kinachounda chuki au kero na kutokujulikana kwa mtumiaji. Tovuti hizi za mitandao ya kijamii (SNS) kama vile Facebook, YouTube na X (Twitter) zimeweka mipaka kati ya kauli za uchochezi na uhuru wa kutoa maoni na pia kutumia mbinu tofauti za kugundua na kuondoa maudhui ya uchochezi na chuki. Hata hivyo, hatua hizi za SNS hazitoshi, hasa kwa lugha zenye rasilimali ndogo. Kwa hiyo, kuna idadi kubwa ya utafiti katika elimu ya juu ambao wamependekeza suluhisho kwa ajili ya utambuzi wa kiotomatiki wa chuki kwenye maudhui ya mitandao ya kijamii kama ilivyo katika (Poletto et al., 2021; Fortuna & Nunes, 2018). Utafiti mwingi unahusu lugha zenye rasilimali nyingi huku Kiingereza kikiongoza (Swamy et al., 2019; Waseem & Hovy, 2016; Davidson et al., 2017). Katika miaka ya hivi karibuni, kumekuwa na ongezeko kubwa katika utafiti wa utambuzi wa lugha ya matusi na chuki katika lugha zenye rasilimali chache kama vile Kiarabu (Husain & Uzuner, 2021), Indonesia (Ibrohim & Budi, 2018) na India (Bohra et al., 2018). Baadhi ya waandishi walichukulia tatizo kama kazi ya uainishaji wa pande mbili Risch et al. (2020); Pelicon et al. (2021); Mozafari et al. (2022), wa tabaka nyingi Djandji et al. (2020); Plaza-del Arco et al. (2022) na wa lebo nyingi Ibrohim & Budi (2019); Omar et al. (2021); Azzi & Zribi (2023). Kwa upande wa mbinu, wengi wamefanya majaribio na algoriti za kawaida za ujifunzaji wa mashine (Pitenis et al., 2020; HaCohen-Kerner & Uzan, 2021; De Souza & Da Costa-Abreu, 2020; Swain et al., 2022), modeli za kujifunza kwa kina (Wei et al., 2021; Roy et al., 2022; Mahibha et al., 2021) na modeli za kisasa za Transformer (Molero et al., 2023; Elmadany et al., 2020; Ranasinghe & Zampieri, 2021; Subramanian et al., 2022).

Ali et al. (2021) walitumia mchanganyiko wa maneno muhimu na kamusi kukusanya tweets katika lugha ya Kiurdu. Mitweo hiyo ilichakatwa awali na korasi ya mwisho ya mitweo 16,000 ilipatikana. Wao walitumia Support Vector Machine (SVM) na Multinomial Naive Bayes (MNB) ili kuainisha tweets kama aidha zenye matusi au zisizo na matusi. Essefar et al. (2023) walitumia kujifunza kwa mashine na algorithms za kujifunza kwa kina ili kuainisha maoni ya mitandao ya kijamii yaliyoandikwa katika lahaja ya Kiarabu ya Moroko kama ya kukera au la. Wao waliona kwamba emoji mara nyingi hutumiwa kuonyesha dharau. Katika utafiti unaohusiana, Pookpanich & Siriborvornratanakul (2024) walichunguza utendaji wa modeli tano tofauti za Transformer katika kazi ya kutambua lugha ya matusi katika maoni ya michezo ya Thailand. Waandishi waligundua kuwa utendaji wa modeli ni sawa karibu na XLM-ROBERTa ikizidi wengine. Mazari & Kheddar (2023) walitengeneza seti ya data ya maoni 14150 ya Kiarabu cha Algeria kutoka kwa jukwaa mbalimbali za mitandao ya kijamii mtandaoni. Walichunguza upachikaji wa word2vec na FastText pamoja na baadhi ya modeli za kawaida na za kujifunza kwa kina ili kutambua maoni yanayokera, ya chuki na ya unyanyasaji mtandaoni na kufikia utendaji bora kwa wastani wa zaidi ya 75% F1-score. Aliyu et al. (2022) waliunda seti ya data ya lugha za Kiingereza, Kihausa na Nigerian-Pidgin kwa ajili ya utambuzi wa hotuba ya chuki dhidi ya wafugaji wa Fulani nchini Nigeria. Seti ya data inajumuisha takriban mitweo 6000 iliyowekewa lebo kwa mikono. Walitumia mifano iliyofunzwa awali ya mBERT, XLM-T na AfriBERTa kuunda mifano ya msingi na XLM-T ilifanya vizuri zaidi kwa f1-score ya 99.3%. Utafiti uliohusiana ulifanyika na Ndabula et al. (2023), ambapo walikusanya tweets zilizochanganywa kwa lugha ya Kiingereza, Hausa, Yoruba, Igbo na lugha ya pidgin zilizochapishwa wakati wa maandamano ya EndSARS na uchaguzi mkuu wa 2023. Wao walitumia mifuko ya maneno na vipengele vya tf-idf na Support Vector Machine (SVM) na Random Forest (RF) ili kuainisha tweets kama chanya (kuchukiza) au hasi (si-kuchukiza). SVM ilipata alama bora ya f1 ya 93.57%.

## 3 MBINU

Sehemu hii inazungumzia mbinu ya ukusanyaji wa tweets, ufafanuzi, na uchambuzi wa data ya utafiti.

## 3.1 CHANZO CHA DATA

Waandishi mbalimbali wametumia vyanzo mbalimbali vya data kwa ajili ya ukusanyaji wa data. Utafiti wa Jahan & Oussalah (2023) umethibitisha kuwa Twitter ndiyo chanzo cha data kinachotumika zaidi katika kazi ya kutambua lugha ya uhasama na uchochezi. Hii imekuwa ikisababishwa na kiasi kikubwa cha data ya umma inayopatikana kutoka Twitter na upatikanaji wake bure. Katika Nigeria, Twitter imekuwa moja ya majukwaa ya mitandao ya kijamii yanayotumiwa zaidi ambapo watu wa utamaduni tofauti, dini na vyama vya kisiasa huwasiliana. Kwa hivyo, uchaguzi wetu wa Twitter kama chanzo cha data.

## 3.2 Mkakati wa Utafutaji

Tulitumia njia ya maneno muhimu kutafuta twiti katika lugha tatu. Maneno muhimu ya kukera na ya chuki yalikusanywa kwa njia ya crowd-sourcing na kuthibitishwa na wataalamu wa lugha. Maswali yalitengenezwa kwa kutumia maneno muhimu na API ya kitaaluma ya Twitter ilitumika kutafuta tweets 20,000 kwa lugha. Mbinu ya maneno muhimu hutumiwa kuongeza uwezekano wa kukusanya twiti zenye kuchukiza na zenye chuki (Warner & Hirschberg, 2012; Davidson et al., 2017). Tweets zote zilizokusanywa zilikuwa katika lugha za asili, yaani, tulikusanya tweets zilizoandikwa kwa lugha ya Hausa, Yoruba na Igbo.

## 3.3 UCHAKATAJI WA AWALI NA UWEKAJI LEBO

Twiti hizo zilisafishwa kwa kuondoa nakala rudufu na twiti ambazo zimeandikwa katika lugha nyingine au ambazo hazieleweki. Tulibadilisha zote zilizotajwa kwa jina la mtumiaji na "@USER", barua pepe na "@email" na viungo na "@URL". Wasemaji watatu wenyeji kwa kila lugha waliajiriwa na kuzoezwa kwa kazi hiyo ya kutoa maelezo. Tuliandaa mwongozo wa uwekaji lebo sawa na ule wa Sigurbergsson & Derczynski (2019) pamoja na marekebisho fulani. Kazi ya kutoa alama inajumuisha viwango viwili tofauti:

Kiwango 1: Aina ya tweet Katika kiwango hiki, kila tweet inapewa lebo kama ya uchochezi, ya uhasama, isiyo na uhakika au ya kawaida. Tweet ni ya kukera ikiwa ina aina yoyote ya lugha mbaya dhidi ya mtu binafsi au kundi. Tweet inapewa lebo ya uhasama ikiwa ni ya uchochezi na inategemea sifa kama dini, rangi, n.k. Tweet inapewa lebo ya kutokuwa na uhakika ikiwa iko kabisa katika lugha tofauti au isiwezekani kueleweka. Tweet inapewa lebo ya kawaida ikiwa inaeleweka na hakuna matumizi ya lugha mbaya yoyote.

Kiwango cha 2: Utambuzi wa Lengo la Chuki. Twiti zilizopewa lebo ya chuki zinafafanuliwa zaidi ili kutambua lengo la chuki hiyo. Malengo haya ni pamoja na: dini, kabila, jinsia, ulemavu, siasa, wengine. Ikiwa mtumiaji wa kufanya tathmini anachagua kategoria ya "wengine", atakabiliwa na sanduku la ingizo ili kuandika kategoria hiyo.

Baada ya mzunguko wa kwanza wa mafunzo, watoa lebo walipewa seti ya twiti 100 kila mmoja ili kuweka lebo na makubaliano kati ya watoa lebo (IAA) yalikokotolewa kwa kutumia kappa ya Fleiss (Fleiss, 1971). Tulikubali IAA ya 60% na zaidi. Pale alama ya IAA ilipokuwa chini ya kizingiti chetu, watoa lebo walifunzwa upya na kupewa seti nyingine ya sampuli za mafunzo za kuwekea lebo. Mchakato huu ulirudiwa hadi watoa lebo walipopata alama ya IAA juu ya 60.

Uchambuzi wa haraka wa sampuli zilizofafanuliwa kwa mikono unaonyesha kwamba twiti nyingi zilipewa lebo ya kawaida katika lugha zote. Kwa hivyo, tulifanya uteuzi mwingine wa kichujio cha awali ambapo tulichagua tweet zinazoweza kuwa na madhara kabla ya uchambuzi mkuu. Hilo lilifanywa ili kuongeza uwezekano wa kuwa na madarasa yenye kuudhi zaidi na yenye chuki zaidi. Seti zetu za data za mwisho baada ya kuondoa tweet zilizotambulishwa kama 'Indeterminate' zilikuwa na jumla ya tweet 6476, 4926 na 2974 kwa lugha za Kihausa, Kiyoruba na Kiigbo mtawalia. Kila moja ya seti hizi za data ilifanyiwa majaribio ya kujitegemea. Jedwali 1 linaonyesha usambazaji wa darasa za seti kwa kila lugha.

## 3.4 MBINU

## 3.4.1 MAANDALIZI YA DATA NA MGAWANYO WA MAFUNZO/MAJARIBIO

Katika utafiti wetu, tulilenga kuchambua seti za data za tweet katika lugha tatu kuu za Nigeria: Hausa, Igbo, na Yoruba. Tulichukua mbinu ya kimfumo ya kudhibiti seti hizi za data maalum za lugha. Darasa la seti ya data lililoundwa kwa ajili yake lilibuniwa, likilengwa sifa za kipekee za maandishi za kila lugha. Darasa hili lilishughulikia mahitaji maalum ya usindikaji wa awali, kama vile usawazishaji wa maandishi na ushughulikiaji wa miundo ya kipekee ya lugha, kuhakikisha uchimbaji wa sifa na upachikaji kwa ufanisi.

Kwa kila seti ya data ya lugha, tulitekeleza mgawanyiko wa mafunzo/ujaribio wa 80/20. Hii inamaanisha kwamba asilimia 80 ya twiti hizo zilitumiwa kwa kuzoeza modeli zetu, huku asilimia 20 iliyobaki ikiunda seti za majaribio. Utengano huu ulihakikisha tathmini kamili ya utendaji wa mifano kwenye data isiyoonekana, ikionyesha uwezekano wao wa kutumika katika ulimwengu halisi.

## 3.4.2 MODELI NA UCHIMBAJI WA SIFA

Tulifunza mifano minne tofauti, kila mmoja ukipatikana kutoka kwenye hazina ya mifano ya Huggingface, hazina ya mifano ya Huggingface:inayojulikana kwa mkusanyiko wake mkubwa wa mifano ya hali ya juu ya NLP. Modeli zilizotumiwa zilikuwa:

1. XLM-Roberta-Base: Ilitumika kama msingi wa kulinganisha. Ilitoa uelewa mpana wa muktadha wa lugha nyingi.

2. BERT-Base-Multilingual-Cased: Ilichaguliwa kwa uwezo wake ulioimarishwa wa muktadha wa lugha, ukitoa uelewa wa kina zaidi wa tofauti ndogo ndogo za lugha mbalimbali.

3. Morit/XLM-T-Full-XNLI: Ilichaguliwa kwa muktadha wake uliopanuliwa wa lugha, ikiwa imefunzwa kwa ajili ya kutambua matamshi ya chuki nje ya lugha zetu lengwa.

4. Davlan/Naija-Twitter-Sentiment-Afriberta-Large: Hapo awali ilifunzwa kwenye hisia za Twitter za Nigeria, tulifanyia marekebisho ya kina modeli hii ili kulenga hasa uainishaji wa matamshi ya kukera katika lugha zetu lengwa.

Kila modeli, hasa inayotegemea kisimbaji na inayofanana na usanifu wa BERT, ilipitia mchakato wa uboreshaji kwenye seti zetu maalum za data. Hii ilihusisha kurekebisha maarifa yaliyokuwepo awali ya mifano hii iliyofunzwa awali kwa miktadha ya lugha ya twiti za Hausa, Igbo, na Yoruba.

Mchakato wa kutolea vipengele uliboreshwa kwa kiasi kikubwa kwa kutumia madarasa ya AutoModel na AutoTokenizer kutoka Huggingface. AutoModel ilijirekebisha kiotomatiki kulingana na usanifu wa kila modeli iliyochaguliwa, huku AutoTokenizer ikihakikisha utoaji wa tokeni sahihi na thabiti na usimbaji wa data ya maandishi ya lugha nyingi. Hii ilikuwa muhimu hasa kutokana na upekee wa lugha za lengo letu.

Jedwali 1: Usambazaji wa lebo za seti za data

p05-01.png

Jedwali 2: Matokeo ya mifano yenye alama za usahihi

p05-02.png

## 3.4.3 TATHMINI NA UCHAMBUZI

Utendaji wa kila modeli ulitathminiwa kwenye seti tofauti za majaribio kwa twiti za Kihausa, Kiigbo, na Kiyoruba. Kipimo kikuu cha tathmini kilikuwa usahihi wa modeli, ambao ulitoa ufahamu muhimu kuhusu ufanisi wa kila modeli katika kuainisha kwa usahihi tweet maalum za lugha. Tathmini hii ya kina ilituwezesha kubaini nguvu za kulinganisha za kila modeli na maeneo ya kuboresha katika mbinu yetu ya uainishaji wa lugha nyingi. Jedwali 2 linaonyesha modeli na usahihi uliopatikana kwenye seti za majaribio. Modeli ya morit/XLM-T-full-xnli ilipata matokeo ya juu zaidi ya 0.85 na 0.90 kwa lugha za Kiyoruba na Kiigbo. Devlan/Naija-Twitter-Sentiment-Afriberta-Large ilipata matokeo ya ushindani ya 0.85 kwa lugha ya Hausa, Yoruba na 0.88 kwa lugha ya Igbo. Kwa wastani, modeli hii inatoa usahihi bora katika seti zote tatu za data. Hii inaweza kuwa kwa sababu chanzo chetu cha data pia ni Twitter. Modeli nyingine mbili pia zilifikia alama za usahihi zinazokubalika. Hii inaonyesha ufaafu wa modeli hizi katika kutambua maoni ya uchochezi katika lugha ya Kiafrika.

## 4 HITIMISHO NA KAZI ZA BAADAYE

Makala hii inaonyesha seti za data kwa ajili ya utambuzi wa lugha ya matusi katika lugha tatu kuu za Nigeria. Tulitumia mbinu ya kukusanya maneno muhimu kutoka kwa umma (crowd-sourcing) kukusanya maneno muhimu ambayo yalitumika kukusanya tweets katika lugha hizi. Tulibuni miongozo ambayo ilitumiwa kuweka lebo kwa mikono data hizi kuwa za kukera, chuki, kawaida na zisizo na uhakika. Darasa lisilo na uhakika liliondolewa na seti za data za mwisho zina darasa tatu. Kwa kutumia modeli za lugha zilizofunzwa awali, tulitengeneza modeli za msingi kwa kila lugha na tukapima utendaji wake kwa kutumia alama za usahihi. Baadhi ya modeli hizi zimepata matokeo mazuri sana katika lugha zote tatu wakati nyingine zinafanya vizuri katika lugha moja tu. Hii imeonyesha umuhimu wa kuzingatia utofauti wa kiisimu katika kuunda na kutathmini modeli za lugha nyingi. Kama kazi za baadaye, tunakusudia kufafanua maoni zaidi kutoka YouTube na Instagram ili kuwa na seti za data kubwa zaidi na pia kutambua kategoria na shabaha za twiti za kukera na za chuki.

## SHUKRANI

Tunatoa shukrani zetu za dhati kwa Data Science Africa (DSA) kwa msaada wao mkubwa wa kifedha wakati wa utafiti huu. Kujitolea kwao katika kukuza sayansi ya data, hasa barani Afrika kumeongeza sana mafanikio ya juhudi zetu. Tunatazamia kushirikiana zaidi na shirika la DSA ili tuendelee kutafuta masuluhisho zaidi ya matatizo yetu.

## Maelezo

1 https://www.statista.com/statistics/1325514/number-of-potential-twitter-advertising-audience-in-nigeria/

## MAREJEO

Muhammad Z Ali, Sahar Rauf, Kashif Javed, Sarmad Hussain, et al. Improving hate speech detection of urdu tweets using sentiment analysis. IEEE Access, 9:84296–84305, 2021.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. Herdphobia: A dataset for hate speech against fulani in nigeria. arXiv preprint arXiv:2211.15262, 2022.

Natalie Alkiviadou. Hate speech on social media networks: towards a regulatory framework? Information & Communications Technology Law, 28(1):19–35, 2019.

Fatimah Alkomah and Xiaogang Ma. A literature review of textual hate speech detection methods and datasets. Information, 13(6):273, 2022.

Safa Alsafari, Samira Sadaoui, and Malek Mouhoub. Hate and offensive speech detection on arabic social media. Online Social Networks and Media, 19:100096, 2020.

Salma Abid Azzi and Chiraz Ben Othmane Zribi. A new classifier chain method of bert models for multi-label classification of arabic abusive language on social media. Procedia Computer Science, 225:476–485, 2023.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. arXiv preprint arXiv:2104.12250, 2021.

Michał Bilewicz and Wiktor Soral. Hate speech epidemic. the dynamic effects of derogatory language on intergroup relations and political radicalization. Political Psychology, 41:3–33, 2020.

Aditya Bohra, Deepanshu Vijay, Vinay Singh, Syed Sarfaraz Akhtar, and Manish Shrivastava. A dataset of hindi-english code-mixed social media text for hate speech detection. In Proceedings of the second workshop on computational modeling of people's opinions, personality, and emotions in social media, pp. 36–41, 2018.

Alan Burns. History of Nigeria, volume 30. Taylor & Francis, 2023.

Tommaso Caselli, Valerio Basile, Jelena Mitrović, and Michael Granitzer. Hatebert: Retraining bert for abusive language detection in english. arXiv preprint arXiv:2010.12472, 2020.

Naganna Chetty and Sreejith Alathur. Hate speech review in the context of online social networks. Aggression and violent behavior, 40:108–118, 2018.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116, 2019.

Thomas Davidson, Dana Warmsley, Michael Macy, and Ingmar Weber. Automated hate speech detection and the problem of offensive language. In Proceedings of the international AAAI conference on web and social media, volume 11, pp. 512–515, 2017.

Ona De Gibert, Naiara Perez, Aitor García-Pablos, and Montse Cuadros. Hate speech dataset from a white supremacy forum. arXiv preprint arXiv:1809.04444, 2018.

Gabriel Araújo De Souza and Márjory Da Costa-Abreu. Automatic offensive language detection from twitter data using machine learning and feature selection of metadata. In 2020 international joint conference on neural networks (IJCNN), pp. 1–6. IEEE, 2020.

Wubetu Barud Demilie and Ayodeji Olalekan Salau. Detection of fake news and hate speech for ethiopian languages: a systematic review of the approaches. Journal of big Data, 9(1):66, 2022.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805, 2018.

María José Díaz-Torres, Paulina Alejandra Morán-Méndez, Luis Villasenor-Pineda, Manuel Montes, Juan Aguilera, and Luis Meneses-Lerín. Automatic detection of offensive language in social media: Defining linguistic criteria to build a mexican spanish dataset. In Proceedings of the Second Workshop on Trolling, Aggression and Cyberbullying, pp. 132–136, 2020.

Marc Djandji, Fady Baly, Wissam Antoun, and Hazem Hajj. Multi-task learning using arabert for offensive language detection. In Proceedings of the 4th Workshop on Open-Source Arabic Corpora and Processing Tools, with a Shared Task on Offensive Language Detection, pp. 97–101, 2020.

Wyatt Dorris, Ruijia Hu, Nishant Vishwamitra, Feng Luo, and Matthew Costello. Towards automatic detection and explanation of hate speech and offensive language. In Proceedings of the sixth international workshop on security and privacy analytics, pp. 23–29, 2020.

AbdelRahim Elmadany, Chiyu Zhang, Muhammad Abdul-Mageed, and Azadeh Hashemi. Leveraging affective bidirectional transformers for offensive language detection. arXiv preprint arXiv:2006.01266, 2020.

Kabil Essefar, Hassan Ait Baha, Abdelkader El Mahdaouy, Abdellah El Mekki, and Ismail Berrada. Omcd: Offensive moroccan comments dataset. Language Resources and Evaluation, pp. 1–21, 2023.

Brillian Fieri and Derwin Suhartono. Offensive language detection using soft voting ensemble model. In MENDEL, volume 29, pp. 1–6, 2023.

Joseph L Fleiss. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378, 1971.

Paula Fortuna and Sérgio Nunes. A survey on automatic detection of hate speech in text. ACM Computing Surveys (CSUR), 51(4):1–30, 2018.

Yaakov HaCohen-Kerner and Moshe Uzan. Detecting offensive language in english, hindi, and marathi using classical supervised machine learning methods and word/char n-grams. In Forum for Information Retrieval Evaluation (Working Notes)(FIRE), CEUR-WS. org, 2021.

Fatemah Husain and Ozlem Uzuner. A survey of offensive language detection for the arabic language. ACM Transactions on Asian and Low-Resource Language Information Processing (TALLIP), 20(1):1–44, 2021.

Muhammad Okky Ibrohim and Indra Budi. A dataset and preliminaries study for abusive language detection in indonesian social media. Procedia Computer Science, 135:222–229, 2018.

Muhammad Okky Ibrohim and Indra Budi. Multi-label hate speech and abusive language detection in indonesian twitter. In Proceedings of the third workshop on abusive language online, pp. 46–57, 2019.

Md Saroar Jahan and Mourad Oussalah. A systematic review of hate speech automatic detection using natural language processing. Neurocomputing, pp. 126232, 2023.

Sean MacAvaney, Hao-Ren Yao, Eugene Yang, Katina Russell, Nazli Goharian, and Ophir Frieder. Hate speech detection: Challenges and solutions. PloS one, 14(8):e0221152, 2019.

C Jerin Mahibha, Sampath Kayalvizhi, Durairaj Thenmozhi, and Sundar Arunima. Offensive language identification using machine learning and deep learning techniques. 2021.

Binny Mathew, Punyajoy Saha, Seid Muhie Yimam, Chris Biemann, Pawan Goyal, and Animesh Mukherjee. Hatexplain: A benchmark dataset for explainable hate speech detection. In Proceedings of the AAAI conference on artificial intelligence, volume 35, pp. 14867–14875, 2021.

Ahmed Cherif Mazari and Hamza Kheddar. Deep learning-based analysis of algerian dialect dataset targeted hate speech, offensive language and cyberbullying. International Journal of Computing and Digital Systems, 2023.

José María Molero, Jorge Pérez-Martín, Alvaro Rodrigo, and Anselmo Peñas. Offensive language detection in spanish social media: Testing from bag-of-words to transformers models. IEEE Access, 2023.

Ioannis Mollas, Zoe Chrysopoulou, Stamatis Karlos, and Grigorios Tsoumakas. Ethos: a multi-label hate speech detection dataset. Complex & Intelligent Systems, 8(6):4663–4678, 2022.

Marzieh Mozafari, Reza Farahbakhsh, and Noel Crespi. Cross-lingual few-shot hate speech and offensive language detection using meta learning. IEEE Access, 10:14880–14896, 2022.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Anuoluwapo Aremu, Saheed Abdul, and Pavel Brazdil. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. arXiv preprint arXiv:2201.08277, 2022.

Joseph Nda Ndabula, Oyenike Mary Olanrewaju, and Faith O Echobu. Detection of hate speech code mix involving english and other nigerian languages. Journal of Information Systems and Informatics, 5(4):1416–1431, 2023.

Ahmed Omar, Tarek M Mahmoud, Tarek Abd-El-Hafeez, and Ahmed Mahfouz. Multi-label arabic text classification in online social networks. Information Systems, 100:101785, 2021.

George Orekan. Language policy and educational development in africa: The case of nigeria. Scottish Languages Review, 21:17–26, 2010.

Umaru A Pate and Adamkolo Mohammed Ibrahim. Fake news, hate speech and nigeria's struggle for democratic consolidation: A conceptual review. Handbook of research on politics in the computer age, pp. 89–112, 2020.

Prachi Patil, Sakshi Raul, Dhanisha Raut, and Tatwadashi Nagarhalli. Hate speech detection using deep learning and text analysis. In 2023 7th International Conference on Intelligent Computing and Control Systems (ICICCS), pp. 322–330. IEEE, 2023.

Andraž Pelicon, Ravi Shekhar, Blaž Škrlj, Matthew Purver, and Senja Pollak. Investigating cross-lingual training for offensive language detection. PeerJ Computer Science, 7:e559, 2021.

Zeses Pitenis, Marcos Zampieri, and Tharindu Ranasinghe. Offensive language identification in greek. arXiv preprint arXiv:2003.07459, 2020.

Flor Miriam Plaza-del Arco, M Dolores Molina-González, L Alfonso Ureña-López, and María-Teresa Martín-Valdivia. Integrating implicit and explicit linguistic phenomena via multi-task learning for offensive language detection. Knowledge-Based Systems, 258:109965, 2022.

Fabio Poletto, Valerio Basile, Manuela Sanguinetti, Cristina Bosco, and Viviana Patti. Resources and benchmark corpora for hate speech detection: a systematic review. Language Resources and Evaluation, 55:477–523, 2021.

Peerat Pookpanich and Thitirat Siriborvornratanakul. Offensive language and hate speech detection using deep learning in football news live streaming chat on youtube in thailand. Social Network Analysis and Mining, 14(1):18, 2024.

Tharindu Ranasinghe and Marcos Zampieri. An evaluation of multilingual offensive language identification methods for the languages of india. Information, 12(8):306, 2021.

Julian Risch, Robin Ruff, and Ralf Krestel. Offensive language detection explained. In Proceedings of the second workshop on trolling, aggression and cyberbullying, pp. 137–143, 2020.

Pradeep Kumar Roy, Snehaan Bhawal, and Chinnaudayar Navaneethakrishnan Subalalitha. Hate speech and offensive language detection in dravidian languages using deep ensemble framework. Computer Speech & Language, 75:101386, 2022.

Koustuv Saha, Eshwar Chandrasekharan, and Munmun De Choudhury. Prevalence and psychological effects of hateful speech in online college communities. In Proceedings of the 10th ACM conference on web science, pp. 255–264, 2019.

Philipp J Schneider and Marian-Andrei Rizoiu. The effectiveness of moderating harmful online content. Proceedings of the National Academy of Sciences, 120(34):e2307360120, 2023.

Gudbjartur Ingi Sigurbergsson and Leon Derczynski. Offensive language and hate speech detection for danish. arXiv preprint arXiv:1908.04531, 2019.

Malliga Subramanian, Rahul Ponnusamy, Sean Benhur, Kogilavani Shanmugavadivel, Adhithiya Ganesan, Deepti Ravi, Gowtham Krishnan Shanmugasundaram, Ruba Priyadharshini, and Bharathi Raja Chakravarthi. Offensive language detection in tamil youtube comments by adapters and cross-domain knowledge transfer. Computer Speech & Language, 76:101404, 2022.

Manswini Swain, Manish Biswal, Priya Raj, Abhinav Kumar, and Debahuti Mishra. Hate and offensive language identification from social media: A machine learning approach. In Electronic Systems and Intelligent Computing: Proceedings of ESIC 2021, pp. 335–342. Springer, 2022.

Steve Durairaj Swamy, Anupam Jamatia, and Björn Gambäck. Studying generalisability across abusive language detection datasets. In Proceedings of the 23rd conference on computational natural language learning (CoNLL), pp. 940–950, 2019.

William Warner and Julia Hirschberg. Detecting hate speech on the world wide web. In Proceedings of the second workshop on language in social media, pp. 19–26, 2012.

Zeerak Waseem and Dirk Hovy. Hateful symbols or hateful people? predictive features for hate speech detection on twitter. In Proceedings of the NAACL student research workshop, pp. 88–93, 2016.

Bencheng Wei, Jason Li, Ajay Gupta, Hafiza Umair, Atsu Vovor, and Natalie Durzynski. Offensive language and hate speech detection with deep learning and transfer learning. arXiv preprint arXiv:2108.03305, 2021.
