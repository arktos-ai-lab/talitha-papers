> Machine translation (sw) of "ArSen-20: A New Benchmark for Arabic Sentiment Detection" by Yang Fang, Cheng Xu, https://openreview.net/forum?id=GgsRUF5kJt, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ARSEN-20: KIWANGO KIPYA CHA UTAMBUZI WA HISIA ZA KIARABU

Yang Fang, Cheng Xu

**Taasisi**  
Yang Fang  
School of Computer Science and Technology  
Huaibei Normal University  
Huaibei, China  
Cheng Xu  
School of Computer Science  
University College Dublin  
Dublin, Ireland  
  


## 1 UTANGULIZI

Uchambuzi wa hisia (SA), pia unaoitwa uchimbaji wa maoni, unasimama kama moja ya shughuli zenye mafanikio zaidi ndani ya uwanja wa Uchakataji wa Lugha Asilia (NLP) (Marreddy & Mamidi, 2023; Hussein, 2018). Inahusisha ugunduzi, uchimbaji, na uainishaji wa maoni na hisia zilizoonyeshwa katika maandishi yaliyoingizwa na watumiaji (Ravi & Ravi, 2015). Licha ya Kiarabu kukua kwa kasi katika watumiaji wa mtandao (Al-Ayyoub et al., 2019), utata wa lugha, tofauti yake na sifa za lugha ya Kiingereza, na mambo mbalimbali ya kitamaduni na kihistoria yamesababisha uhaba wa masomo juu ya uchambuzi wa hisia za Kiarabu (ASA)(El-Masri et al., 2017).

Kiarabu kinaweza kugawanywa katika aina tatu kuu: Kiarabu cha Kale (CA), Kiarabu Sanifu cha Kisasa (MSA), na Kiarabu cha Lahaja (DA) (Ghallab et al., 2020). Miongoni mwa haya, wengi wa watumiaji wa mtandaoni huwa wanatumia mchanganyiko wa Kiarabu Sanifu cha Kisasa (MSA) na Kiarabu cha Lahaja (DA), jambo linaloleta changamoto kubwa katika uchakataji wa maandishi ya Kiarabu (Abdulla et al., 2013).

Utafiti huu unaonyesha upungufu wa seti za data za Kiarabu zilizojitolea kwa uchambuzi wa hisia, ambazo nyingi ni za zamani (Alayba et al., 2018), na nyingi zinakabiliwa na ukubwa mdogo (chini ya 20,000) (Alharbi et al., 2020). Kwa mfano, seti za data kama vile ArTwitter (Abdulla et al., 2013), iliyoanzishwa mwaka 2013, ASTD (Nabil et al., 2015), iliyopendekezwa mwaka 2015, na seti ya data ya Huduma za Afya za Kiarabu (AHS) (Alayba, 2019), iliyotolewa mwaka 2019, ni mifano muhimu. Kwa ajabu, seti za data za kiwango cha uchambuzi wa hisia za Kiarabu zinazohusiana na COVID-19 ni chache sana. Upungufu huu sio tu unakwamisha utafiti wa ASA bali pia unashindwa kuakisi maendeleo ya hivi karibuni katika uwanja huu. Ili kuziba mapengo haya, makala hii inapendekeza ArSen-20, seti ya data ya kigezo ya Kiarabu yenye mada ya COVID-19 iliyotayarishwa kwa ufafanuzi wa mikono na timu yetu ya ufafanuzi iliyofunzwa na ya kitaalamu. Kwa kufanya hivyo, tunalenga kupunguza matatizo yaliyotajwa hapo juu na kutoa utafiti wa ASA seti ya data ya kiwango iliyosasishwa yenye uainishaji wa data sahihi zaidi na kiasi kikubwa cha data, hivyo kuchangia dhamira ya ASA ndani ya uwanja wa NLP.

Sehemu inayobaki ya gazeti hili imechorwa kama ifuatavyo: Sehemu ya 2 inaondoa habari zinazohusika za takwimu zilizopendekezwa na ArSen-20, wakati Sehemu ya 3 ikitoa muhtasari wa makala hiyo na kuonyesha njia za utafiti wa wakati ujao.

## 2 MAELEZO YA SETI YA DATA

Seti ya data ya ArSen-20 inatokana na seti ya data ya AROT-COV23, kama ilivyotangazwa na (Xu & Yan, 2023). Seti ya data ya AROT-COV23 inajumuisha takriban twiti 500,000 za asili za Kiarabu zinazohusiana na COVID-19 kuanzia Januari 2020 hadi Januari 2023. Kutoka kwenye korasi hii pana, tulichagua kwa nasibu twiti 20,000 na tukazipanga kwa uangalifu katika aina tatu tofauti: hisia chanya, zisizoegemea upande wowote, na hasi.

Baada ya kuainisha taarifa za hisia za kila twiti, tulihesabu idadi ya kila kategoria na kugawanya seti ya data katika seti ya mafunzo, seti ya uthibitishaji na seti ya majaribio kwa uwiano wa 8:1:1. Taarifa maalum za takwimu zinaonyeshwa kwenye Jedwali 1. Zaidi ya hayo, kwa ufahamu kamili wa usambazaji wa lebo na sifa za seti ya data, tunatoa maana ya lebo na maelezo ya mchakato wa uainishaji katika Kiambatisho A, na maelezo zaidi yanatolewa katika Kiambatisho B.

Ni matumaini yetu kwamba seti ya data ya ArSen-20 itatumika kama nyenzo muhimu kwa jumuiya ya utafiti, ikiwezesha uchunguzi wa kina wa mandhari ya kihisia ya watu binafsi katika eneo la Kiarabu wakati wa janga la COVID-19. Kupitia jitihada hii, tunajitahidi kukuza umaarufu wa Kiarabu katika nyanja ya utafiti wa NLP.

Jedwali 1: Takwimu za seti ya data ArSen-20.

p02-01.png

## 3 HITIMISHO

Makala hii inatambulisha seti ya data ya ArSen-20, mkusanyiko ulioandaliwa unaojumuisha 20,000 ya data ya awali ya Twitter inayoanzia Januari 2020 hadi Januari 2023. Kupitia uwekaji lebo kwa mikono kwa uangalifu, tumeshughulikia kwa ufanisi matatizo yaliyoenea ndani ya seti za data za Kiarabu zilizopo, ikiwemo uchakavu, ujazo mdogo, na ubora usio bora. Kwa kufanya hivyo, hatujatoa tu seti ya data ya kiwango kilichosasishwa, kubwa zaidi na sahihi zaidi kwa eneo la ASA, bali pia tumeweka msingi wa kuendeleza utafiti katika eneo hili.

Umuhimu wa seti ya data ArSen-20 unazidi mipaka ya ASA, ikitoa uwezekano wa matumizi katika kazi mbalimbali nyingine za NLP. Kwa mfano, nguvu yake na utofauti hufanya iwe inafaa kwa kazi kama vile kuongoza mikakati ya masoko, kusimamia maoni ya umma, na zaidi. Kwa kutoa rasilimali hii kamili, tunajitahidi kuchochea maendeleo siyo tu katika ASA bali pia katika wigo mpana zaidi wa utafiti wa NLP.

Kwa ufupi, seti ya data ya ArSen-20 inawakilisha mchango mkubwa katika uwanja wa uchambuzi wa hisia wa Kiarabu na utafiti wa NLP kwa ujumla. Kwa kutumia nyenzo hii, watafiti wanaweza kufungua maarifa mapya, kushughulikia changamoto kubwa, na kusukuma uwanja huu kuelekea mipaka mipya ya ugunduzi na athari.

## Maelezo

1 Seti hii ya data inapatikana katika https://github.com/123fangyang/ArSen-20.

## MAREJEO

Nawaf A Abdulla, Nizar A Ahmed, Mohammed A Shehab, and Mahmoud Al-Ayyoub. Arabic sentiment analysis: Lexicon-based and corpus-based. In 2013 IEEE Jordan conference on applied electrical engineering and computing technologies (AEECT), pp. 1–6. IEEE, 2013.

Mahmoud Al-Ayyoub, Abed Allah Khamaiseh, Yaser Jararweh, and Mohammed N. Al-Kabi. A comprehensive survey of arabic sentiment analysis. Information Processing Management, 56(2): 320–342, 2019. ISSN 0306-4573. doi: https://doi.org/10.1016/j.ipm.2018.07.006. URL https://www.sciencedirect.com/science/article/pii/S0306457316306689. Advance Arabic Natural Language Processing (ANLP) and its Applications.

Abdulaziz Alayba. Twitter Sentiment Analysis on Health Services in Arabic. PhD thesis, Coventry University, 2019.

Abdulaziz M Alayba, Vasile Palade, Matthew England, and Rahat Iqbal. Improving sentiment analysis in arabic using word representation. In 2018 IEEE 2nd International Workshop on Arabic and Derived Script Analysis and Recognition (ASAR), pp. 13–18. IEEE, 2018.

Basma Alharbi, Hind Alamro, Manal Alshehri, Zuhair Khayyat, Manal Kalkatawi, Inji Ibrahim Jaber, and Xiangliang Zhang. Asad: A twitter-based benchmark arabic sentiment analysis dataset. arXiv preprint arXiv:2011.00578, 2020.

Mazen El-Masri, Nabeela Altrabsheh, and Hanady Mansour. Successes and challenges of arabic sentiment analysis research: a literature review. Social Network Analysis and Mining, 7:1–22, 2017.

Abdullatif Ghallab, Abdulqader Mohsen, and Yousef Ali. Arabic sentiment analysis: A systematic literature review. Applied Computational Intelligence and Soft Computing, 2020:1–21, 2020.

Doaa Mohey El-Din Mohamed Hussein. A survey on sentiment analysis challenges. Journal of King Saud University-Engineering Sciences, 30(4):330–338, 2018.

Mounika Marreddy and Radhika Mamidi. Chapter 6 - learning sentiment analysis with word embeddings. In Dipankar Das, Anup Kumar Kolya, Abhishek Basu, and Soham Sarkar (eds.), Computational Intelligence Applications for Text and Sentiment Data Analysis, Hybrid Computational Intelligence for Pattern Analysis and Understanding, pp. 141–161. Academic Press, 2023. ISBN 978-0-323-90535-0. doi: https://doi.org/10.1016/B978-0-32-390535-0.00011-2. URL https://www.sciencedirect.com/science/article/pii/B9780323905350000112.

Mahmoud Nabil, Mohamed Aly, and Amir Atiya. Astd: Arabic sentiment tweets dataset. In Proceedings of the 2015 conference on empirical methods in natural language processing, pp. 2515–2519, 2015.

Kumar Ravi and Vadlamani Ravi. A survey on opinion mining and sentiment analysis: Tasks, approaches and applications. Knowledge-Based Systems, 89:14–46, 2015. ISSN 0950-7051. doi: https://doi.org/10.1016/j.knosys.2015.06.015. URL https://www.sciencedirect.com/science/article/pii/S0950705115002336.

Maite Taboada. Sentiment analysis: An overview from linguistics. Annual Review of Linguistics, 2: 325–347, 2016.

Cheng Xu and Nan Yan. AROT-COV23: A dataset of 500k original arabic tweets on COVID-19. In 4th Workshop on African Natural Language Processing, 2023. URL https://openreview.net/forum?id=aUZhVQBl2W.

Hong Yu and Vasileios Hatzivassiloglou. Towards answering opinion questions: Separating facts from opinions and identifying the polarity of opinion sentences. In Proceedings of the 2003 conference on Empirical methods in natural language processing, pp. 129–136, 2003.

## MCHAKATO WA UFAFANUZI A

Wakati wa kazi ya uchambuzi wa hisia (SA) ya maandishi ya tweet, mchakato wetu wa ufafanuzi huainisha tweet katika aina tatu tofauti: chanya, ya kati, na hasi. Tweets chanya kwa kawaida huonyesha mielekeo ya kihisia kama vile kujitolea, wingi, sifa, huku tweets zisizoegemea upande wowote zikiweza kuwasilisha toni kama vile msisitizo au tahadhari. Kwa upande mwingine, tweets hasi mara nyingi huonyesha hisia kama kuondolewa, utegemezi, au kujitenga (Taboada, 2016).

Watafiti wetu walifuata miongozo maalum katika mchakato mzima wa kuweka lebo:

1. Uainishaji wa Aina za Tweets: Tweets zilizoainishwa kama "Habari" na "Biashara" huchukuliwa kama kauli za ukweli, huku zile zilizoainishwa kama "Editorial" au "Letter to the Editor" zikichukuliwa kama maoni (Yu & Hatzivassiloglou, 2003).

2. Mambo halisi: Bila kujali kama taarifa hizo zinawasilisha habari chanya au hasi, kauli za kihalisia zimewekewa lebo ya kutokuwa na upande.

3. Mtazamo wa Mwandishi: Ufafanuzi wa hisia unapaswa kuakisi mtazamo wa mwandishi wa tweet badala ya ule wa mfafanuzi.

4. Kuzingatia Muktadha: Uchaguzi wa lebo unategemea muktadha wa maudhui ya tweet.

5. Kushughulikia Maudhui ya Mchanganyiko: Tweets zenye mchanganyiko wa maneno chanya na hasi zinahitaji kuzingatiwa kwa makini wakati wa kuweka lebo.

6. Ushawishi wa Emoticon: Emoticon huchukuliwa kama viashiria vya kubainisha hisia za twiti.

Jedwali la 2: Taarifa za kipengele cha uga wa tweet.

p04-01.png

Mfano wa ufafanuzi wa tweet unatolewa katika Jedwali 4. Kwa tweet zenye maudhui mchanganyiko, tunatumia njia ya kiasi, kuhesabu idadi ya maneno chanya na hasi yaliyopo. Hisia kuu kisha huamuliwa kulingana na hesabu hii, huku tweet zenye maneno chanya zaidi zikiwekwa alama kama chanya, na kinyume chake.

## B MAELEZO YA SETI YA DATA

Kwa kutumia moduli ya Python 'random' na thamani ya mbegu ya 42, tulifanya sampuli ya random kwenye seti ya data ya AROT-COV23, na kusababisha uteuzi wa pointi za data 20,000 kuunda seti yetu ya data, iliyoitwa ArSen-20. Sababu ya njia hii ya uchaguzi wa nasibu ni kuchukua sehemu ndogo kutoka kwenye seti yote ya data ambayo inashika kwa ufanisi sifa zake za jumla. Njia hii haipunguzi tu ukubwa wa seti ya data hadi kiwango kinachoweza kudhibitiwa, bali pia inahifadhi uwakilishi wake, hivyo kurahisisha uchambuzi wa haraka na kasi ya usindikaji.

Seti yetu ya data ya ArSen-20 haijumuishi tu maudhui ya maandishi ya twiti asili kutoka kwa watumiaji wa Twitter bali pia inaunganisha metadata muhimu zinazohusiana na watumiaji na twiti. Njia hii ya kina inaboresha uelewa wa muktadha wa uchambuzi wa hisia za Kiarabu (ASA). Ukurasa wa 2 una habari za kina kuhusu maeneo ya Twita. Kupitia jedwali hili, watumiaji wanaweza kutambua kwa urahisi umuhimu unaowasilishwa na kila sehemu ya data katika seti yetu ya data, hivyo kurahisisha matumizi yake.

Katika muktadha wa kufanya utafiti wa ASA kwa kutumia seti ya data ya ArSen-20, si sehemu zote za data zinaweza kutumika. Kwa hiyo, ili kurahisisha juhudi za utafiti zitakazofuata, tumekusanya uteuzi wa sehemu za data muhimu zaidi ambazo zina uwezekano wa kutumika. Sehemu hizo zilizoteuliwa zinawakilishwa kwa kutumia alama za utendaji, kama inavyoonyeshwa katika Jedwali la 3. Kwa mfano, taarifa za sehemu zinaweza kuainishwa katika vipengele vitatu: taarifa za maandishi ya tweet f<sub>1</sub>, taarifa za muktadha{f<sub>2</sub>, f<sub>3</sub>}, na taarifa za muktadha wa nambari{f<sub>4</sub>, . . . , f<sub>12</sub>}. Watafiti wanaweza kisha kuunganisha sehemu hizi tatu kama ingizo katika modeli zao, kuwezesha majaribio na uchambuzi bila shida.

Usambazaji wa hisia katika seti ya data unaonyeshwa katika Kielelezo 1. Kama inavyoonyeshwa, idadi kubwa ya twiti zinaonyesha hisia zisizoegemea upande wowote (86.3%), zikifuatiwa na hisia hasi (9.3%), huku hisia chanya zikiwa ndizo zilizoenea kidogo zaidi (4.4%).

Jedwali 3: Mfano wa sehemu za seti ya data ya ArSen-20 zinazoweza kutumika katika ASA.

p05-01.png

Jedwali 4: Lebo zinazotumika katika uainishaji na mifano ya kila moja.

p05-02.png

p06-01.png

Kielelezo 1: Uwiano wa hisia tofauti katika seti ya data ArSen-20.
