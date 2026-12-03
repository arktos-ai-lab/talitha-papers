> Machine translation (sw) of "Evaluating the Robustness of Machine Reading Comprehension Models to Low Resource Entity Renaming" by Clemencia Siro, Tunde Oluwaseyi Ajayi, https://arxiv.org/abs/2304.03145, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUTATHMINI UTHABITI WA MODELI ZA UFAHAMU WA KUSOMA KWA MASHINE KWA KUBADILISHA MAJINA YA HULUKI KUTOKA MAENEO YENYE RASILIMALI CHACHE

Clemencia Siro, Tunde Oluwaseyi Ajayi

**Taasisi**  
Clemencia Siro  
University of Amsterdam  
Amsterdam, The Netherlands  
  
Tunde Oluwaseyi Ajayi  
Insight Centre for Data Analytics  
University of Galway  
Galway, Ireland  


## MUHTASARI

Mifano ya kujibu maswali (QA) imeonyesha matokeo ya kuvutia katika kazi ya ufahamu wa kusoma kwa mashine (MRC). Hivi karibuni, mifumo hii imethibitisha kufanya kazi vizuri zaidi kuliko binadamu kwenye seti za majaribio zilizohifadhiwa za data, k.m. SQuAD, lakini uimara wake hauhakikishwi. Udhaifu wa modeli ya QA hubainika inapotathminiwa kwa mifano pinzani iliyozalishwa, kupitia kushuka kwa utendaji. Katika utafiti huu, tunachunguza uthabiti wa modeli za MRC dhidi ya kubadilisha majina ya huluki, kwa huluki kutoka maeneo yenye rasilimali chache kama Afrika. Tunapendekeza EntSwap, njia ya mabadiliko ya wakati wa jaribio, ili kuunda seti ya jaribio ambayo vitu vyake vimebadilishwa jina. Hasa, tunabadilisha majina ya huluki za aina: nchi, mtu, utaifa, mahali, shirika na mji, ili kuunda AfriSQuAD2. Kwa kutumia seti ya jaribio iliyobadilishwa, tunatathmini uthabiti wa modeli tatu maarufu za MRC. Tunagundua kuwa ikilinganishwa na mifumo ya msingi, mifumo mikubwa inafanya kazi vizuri kwa huluki mpya. Zaidi ya hayo, uchambuzi wetu unaonyesha kuwa mtu, kama aina ya huluki, hupinga sana utendaji wa modeli.

## 1 UTANGULIZI

Ufahamu wa kusoma kwa mashine (MRC) ni kazi ya kujibu swali juu ya maandishi yasiyo na muundo kwa lengo la kuchunguza ufahamu na uwezo wa kufikiri wa mfano. Katika miaka michache iliyopita, kumekuwa na hamu ya kuongezeka katika kazi hii kutokana na upatikanaji wa seti kubwa za data kama vile SQuAD (Rajpurkar et al., 2016), MS MARCO (Nguyen et al., 2016). Zaidi ya hayo, ujio wa mbinu na miundo ya kujifunza kwa kina (Sukhbaatar et al., 2015; Vaswani et al., 2017; Devlin et al., 2019) umeboresha utendaji wa mifano ya MRC kama ilivyoonyeshwa katika utendaji wa baadhi ya mifano kwenye baadhi ya kazi maalum ikilinganishwa na binadamu (Rajpurkar et al., 2016).

Licha ya utendaji wa kuvutia, mifano hii inaonyesha utendaji duni katika mashambulizi pinzani ikilinganishwa na binadamu. Kwa kuzingatia matokeo katika kazi za hivi karibuni, mifano ya MRC bado si thabiti dhidi ya mashambulizi pinzani katika kazi zote za uelewa wa lugha asilia (NLU) (Jia & Liang, 2017; Belinkov & Bisk, 2018) na mifano pinzani ya nje ya usambazaji (Talmor & Berant, 2019; McCoy et al., 2020). Kazi kadhaa zimependekeza kuchunguza uthabiti wa mifano ya MRC dhidi ya mabadiliko wakati wa jaribio kwa kuunda mifano pinzani (Jia & Liang, 2017). Mojawapo ya kazi za awali za (Jia & Liang, 2017) ziliongeza kwenye muktadha sentensi zisizohusiana kisemantiki zenye jibu bandia linalofanana kisintaksia na swali ili kuchanganya modeli. Waandishi wanaonyesha jinsi mifano ya SQuAD inavyokuwa dhaifu na uingizwaji wa matukio ya nje ya usambazaji ambapo kuvuruga seti ya majaribio hutoa kushuka karibu na 50% katika utendaji wa ujumlishaji.

Dhana ya uthabiti wa MRC imechunguzwa katika mazingira mbalimbali tofauti (Jin et al., 2020; Si et al., 2021; Liu et al., 2022). Hivi karibuni Yan et al. (2022) walitengeneza mifano pinzani kwa kubadilisha majina ya huluki katika seti kadhaa za data kwa huluki mpya. Waandishi walithibitisha kuna tofauti katika utendaji wa mfano kati ya huluki katika majibu yaliyoonekana wakati wa mafunzo na majibu mapya. Kazi yetu inajenga juu ya wazo hili kuchunguza uthabiti wa mifano ya MRC katika kubadilisha majina ya huluki za Kiingereza na huluki zenye asili ya Kiafrika. Tunatumia njia ya kubadilishana vitu ili kutengeneza seti ya data ya majaribio. Hasa, tunachunguza mabadiliko ya usambazaji wakati wa majaribio yanayosababishwa na vitu (k.m., nchi na miji) yenye majina kutoka eneo la Afrika. Kwa kutumia seti za data za MRC zilizopo, SQuAD2.0 (Rajpurkar et al., 2018) tunatengeneza mifano pinzani ili kutathmini uthabiti wa modeli za MRC zinazotegemea empan dhidi ya mabadiliko wakati wa majaribio.

Mfano thabiti, ingawa umechunguza sehemu ndogo ya majina yote yanayowezekana ya huluki zilizopo, unapaswa kuwa na uwezo wa kujumlisha kwa huluki mpya. Ingawa ni rahisi na haijasomwa kwa kina, majaribio ya kubadilishana huluki yanapima uwezo wa mfano wa kujumlisha kwa huluki mpya kutokana na idadi kubwa ya huluki zinazowezekana. Zaidi ya hayo, jina la huluki lina maarifa ya ulimwengu yanayohusianishwa nalo na haya yanaweza kubadilika wakati wowote. Kwa hiyo, mifano ya MRC haipaswi kutegemea sana huluki maalum kwani hii ingesababisha ujumlishaji duni kwenye huluki mpya. Kwa hivyo katika utafiti huu, kwanza tunachunguza usambazaji wa majina ya vitu kutoka kwenye seti ya mafunzo na ya maendeleo ya SQuAD2.0. Tunaonyesha kuwa majina ya huluki yanayotumika zaidi yanatoka katika maeneo yenye rasilimali nyingi (k.m., Ulaya, Amerika, n.k.) ikilinganishwa na Afrika. Kwa hivyo, tunachunguza uthabiti wa mifano ya MRC katika kujibu maswali na kutoa majibu kwa kutumia majina ya huluki kutoka Afrika.

Michango yetu muhimu ni kama ifuatavyo: 1) Tunapendekeza njia ya kuunda mifano pinzani kwa kutumia huluki kutoka maeneo yenye rasilimali chache kama vile Afrika. Kwa kuwa maeneo hayo mengi yana makala chache zilizobadilishwa kuwa dijitali kwenye Wikipedia, njia hii inaweza kutumika kuhakikisha uwakilishi wa haki wa maeneo wakati wa uundaji wa seti ya data. 2) Tunatoa uchambuzi wa kina juu ya uthabiti wa mifano ya MRC kwa majina ya huluki kutoka Afrika. Tunaonyesha kuwa ingawa modeli kubwa hujumlisha vizuri zaidi kwa huluki mpya, bado kuna kushuka kwa utendaji. 3) Katika uchambuzi wetu wa makosa, tunaangazia sababu zinazoathiri utendaji wa mfano, hivyo kuzuia uthabiti wake dhidi ya kubadilisha majina ya huluki, ambayo tunaamini itasaidia utafiti wa siku zijazo kuelekea mifano thabiti zaidi ya MRC.

## 2 KAZI ZINAZOHUSIANA

Matumizi ya mifano pinzani kutathmini na kuboresha uthabiti wa modeli za kujifunza mashine ina historia ya muda mrefu (Holmstrom et al., 1992; Wager et al., 2013). Katika uwanja wa NLP, moja ya kazi za awali na Jia & Liang (2017) ilionyesha kwamba licha ya mifumo ya QA ya mtandao wa neva iliyopo kuthibitisha mafanikio yao wakati wa kutathminiwa kwa vipimo vya kawaida, hufanya vibaya wakati wa kutathminiwa kwa mifano pinzani. Katika kazi yao, wanapendekeza uundaji wa mifano pinzani kwa SQuAD v1.1 kwa kutumia algoriti za AddSent na AddAny. Katika AddSent, sentensi ya kuvuruga huongezwa mwishoni mwa kila muktadha. Kwa algoriti ya AddAny, mfuatano wa nasibu wa maneno ya gramati na yasiyo ya gramati huongezwa kwenye kila muktadha. Wao walifundisha upya mfano wa BIDAF (Seo et al., 2017) juu ya mifano hii iliyozalishwa ili kupima uimara wake. Algoriti ya AddSent hubadilisha huluki zenye majina na nambari katika swali na neno lililo karibu zaidi katika nafasi ya vekta ya neno ya GloVe (Manning et al., 2014). Njia yetu, EntSwap, inatofautiana kidogo na AddSent. Tunabadilisha huluki zenye majina, huku tukiacha nambari bila kubadilika. Tofauti na AddSent, ambayo hubadilisha entiti katika swali, huongeza sentensi zinazovuruga kwenye muktadha, na kuacha majibu yasiyobadilika, EntSwap hubadilisha entiti zote zilizopewa jina zilizotambuliwa kwa maswali, muktadha, na majibu ili kuunda seti iliyobadilishwa ya maendeleo ya SQuAD2.0.

Ingawa mfano wa BIDAF (Seo et al., 2017) ulifundishwa upya kwa mifano pinzani, hakuna uhakika wa uthabiti wake wakati wa kutathminiwa kwa mifano pinzani iliyozalishwa tofauti. Wang na Bansal (Wang & Bansal, 2018) walizalisha mifano pinzani tofauti kidogo kwa SQuAD kwa kutumia algoriti ya AddSentMod kwa kuweka sentensi za kuvuruga mwanzoni mwa muktadha badala ya kuziongeza mwishoni, na pia walitumia seti tofauti ya majibu bandia kutoka ADD-SENT. Wandishi wanaonyesha kuwa mfano wa BiDAF uliofunzwa awali (Seo et al., 2017) hauna uimara dhidi ya seti hii ya mifano pinzani kwani alama ya F1 ya mfano huo inashuka kwa asilimia 30. Ingawa kazi zote mbili hutumia sentensi za kuvuruga kuunda mifano pinzani, utafiti wetu hubadilishana kwa nasibu huluki zenye majina za Kiingereza na majina ya huluki za asili ya Kiafrika.

Sawa na kazi yetu, Yan et al. (2022), huunda mifano pinzani kwa kubadilisha majina ya huluki katika seti kadhaa za data, ikiwa ni pamoja na SQuAD, na huluki mpya. Uvurugaji wa waandishi ulihusisha kugundua huluki ndani ya empan ya jibu kisha kubadilisha matukio yote ya huluki hiyo katika kifungu kwa makundi: majina ya watu, mashirika na huluki za kijiopolitiki. Kazi yetu inatofautiana na (Yan et al., 2022) kwa njia zifuatazo: tunabadilisha makundi sita ya aina za huluki: mtu, jiji, nchi, shirika, utaifa, na mahali. Kila huluki iliyobadilishwa katika muktadha inabadilishwa katika swali, jibu, na kichwa cha makala ili kuunda seti ya majaribio inayoundwa na majina ya huluki yenye asili ya Kiafrika.

## 3 MBINU

## 3.1 DATA

Tunatumia seti ya data ya MRC ya uchimbaji iliyopo, SQuAD2.0 (Rajpurkar et al., 2018), ambapo tunatumia njia yetu ya kuvuruga kwenye seti ya maendeleo ili kuunda seti ya maendeleo iliyovurugwa tunayoiita AfriSQuAD2. Tunachagua kufanya tathmini yetu kwenye SQuAD2.0 kwa sababu 1) SQuAD2.0 ni seti ya data ya QA ya uchimbaji, yaani majibu ni mafupi na ni vipande vya maandishi kutoka kifungu. 2) Maswali au majibu yanajumuisha huluki zenye majina. Hii inaruhusu sisi kupima uwezo wa mfano wa kujibu swali juu ya huluki mpya au kutoa huluki mpya kama jibu.

## 3.2 MAJINA YA HULUKI KATIKA SETI ZA DATA ZA MRC YANAWAKILISHA KWA KIASI GANI?

Ili kuelewa jinsi majina ya huluki katika seti za data za MRC kama vile SQuAD yalivyo wakilishi, tunachambua aina za huluki za jiji na nchi katika SQuAD2.0. Tunachagua huluki 14 zinazotokea mara nyingi zaidi katika seti ya mafunzo na ya maendeleo na kuziweka kwenye ramani kwa uhusiano wake katika Wikidata, hasa uwakilishi wake wa kijiografia na kisiasa. Kielelezo 1 kinaonyesha huluki 14 bora zenye majina katika seti ya mafunzo na seti ya maendeleo kwa aina ya huluki mji katika Vielelezo 1a na 1b mtawalia, na aina ya huluki nchi katika Vielelezo 1c na 1d.

Tunabainisha kuwa asilimia 90 ya majina ya huluki yanatoka Ulaya au bara la Amerika, hivyo kuonyesha jinsi makala nyingi katika SQuAD2.0 na seti nyingine za data za MRC kwa ujumla haziwakilishi maeneo yenye rasilimali chache. Ili kuunda data, watafiti wengi wanategemea Wikipedia kama chanzo cha data. Takwimu zilizokusanywa pia huathiriwa na idadi ya makala zinazopatikana katika eneo fulani. Zaidi ya hayo, maeneo yenye rasilimali chache mara nyingi yana uwiano mdogo wa rasilimali za kidijitali ikilinganishwa na maeneo yenye rasilimali nyingi. Hii inamaanisha kuwa kuna data ndogo ya maandishi inayopatikana kwa ajili ya kufunza mifumo ya MRC kwa maeneo hayo yenye rasilimali ndogo. Hii inaweza kusababisha mifano dhaifu na seti za data ambazo hazionyeshi jinsi dunia ilivyo tofauti. Kwa ujumla tunaona kwamba kuna uwakilishi uliopotoka wa huluki zenye majina kuelekea maeneo yenye rasilimali nyingi ikilinganishwa na Afrika katika seti ya data ya SQuAD. Kwa sababu ya hili, tunapendekeza kuchunguza uimara wa mifumo ya MRC kwa kubadilisha majina ya vitu wakati wa majaribio. Tunalenga hasa majina ya huluki zenye asili ya Kiafrika. Katika Sehemu ya 4 tunafafanua uundaji wa seti ya maendeleo iliyovurugwa (AfriSQuAD2) na majaribio yaliyofanywa.

## 3.3 MODELI ZA MRC

Tunafanya majaribio na mifano mitatu ya lugha iliyofunzwa awali, ambayo imeonyesha utendaji linganishi kwenye kipimo maarufu cha SQuAD2.0 kwa tofauti za msingi na kubwa za mifano hiyo. BERT (Devlin et al., 2019), ni kisimbaji cha kina chenye mwelekeo kilichofunzwa awali kwenye Wikipedia ya Kiingereza na BookCorpus, kikiwa na uigaji wa lugha iliyofichwa (MLM) na utabiri wa sentensi inayofuata (NSP) kama lengo la mafunzo ya awali. Tofauti na BERT, RoBERTa (Liu et al., 2019) imeonyesha utendaji bora kwa kutumia lengo la mafunzo la MLM pekee na mafunzo ya awali kwenye korasi kubwa na mbalimbali. Ikilinganishwa na BERT na RoBERTa, DeBERTa (He et al., 2021) hutumia ukubwa mkubwa zaidi wa mfano na korasi ya mafunzo, ambayo inaruhusu kunasa mahusiano magumu zaidi kati ya maneno na sentensi katika lugha.

Kwa tathmini ya mfano, tunatumia mifano iliyoboreshwa kwenye data ya mafunzo ya awali ya SQuAD2.0 kutoka Deepset, inayopatikana kwa umma kwenye Huggingface (Wolf et al., 2020). Kwa BERT na RoBERTa, tunatumia matoleo ya uncased na distilled mtawalia.

p04-01.png

Kielelezo 1: Usambazaji wa huluki 14 bora zenye majina zinazotokea kwa kategoria ya miji katika (a) seti ya mafunzo na (b) seti ya maendeleo, na kwa kategoria ya nchi katika (c) seti ya mafunzo na (d) seti ya maendeleo.

## 4 KUBADILISHANA MAJINA YA VITU

Katika sehemu hii, tunaelezea EntSwap, mbinu yetu ya kuvuruga seti ya maendeleo ya MRC kwa kubadilisha majina ya huluki na huluki zenye majina za asili ya Kiafrika. Pia tunaelezea jinsi tunavyotengeneza makusanyiko ya majina ya huluki kwa ajili ya kubadilisha makundi sita, kwa lengo la kuchunguza uthabiti wa mfano.

## 4.1 NJIA YA UVURUGAJI

Kazi za awali huunda mifano ya adversarial kwa kutumia mbinu tofauti kama vile kuingiza mabadiliko kwa kupitisha maandishi (Iyyer et al., 2018), kuweka makosa ya herufi (Belinkov & Bisk, 2018), kuongeza vichanganyiko kwenye ingizo Jia & Liang (2017), na kubadilisha matukio ya maneno fulani kwenye maandishi kwa maneno yanayolingana (Alzantot et al., 2018). Katika kazi yetu, tunatengeneza mifano ya adversarial kwa ajili ya SQuAD2.0 kwa kubadilisha nasibu vitu maalum. Tunatumia algoriti ya EntSwap kuunda seti ya maendeleo ya SQuAD2.0 iliyobadilishwa, yenye asilimia kubwa ya huluki za asili ya Afrika. Kielelezo 2, kinaonyesha hatua za uvurugaji.

Hatua ya 1: Utambuzi wa Huluki Zenye Majina. Ili kutambua huluki za kubadilishwa, tunaendesha kitambuzi cha huluki zenye majina kwa toleo la Stanza la zana ya Stanford CoreNLP (Qi et al., 2020) kwenye muktadha, maswali, majibu na vichwa. Utambuzi wa Huluki Zenye Majina (NER) umethibitika kuwa sehemu kuu katika kazi za kujibu maswali, hasa za uchimbaji. Tunatumia zana ya Stanford CoreNLP kwa sababu ya uwezo wake wa kutambua vitu vya GPE binafsi (yaani, nchi na jiji) tofauti na zana nyingine ambazo zina vitu vya nchi na jiji vilivyopangwa kama lebo ya GPE. Katika kazi hii, tunatambua aina sita za huluki: Mtu, Nchi, Jiji, Mahali, Shirika na Utaifa. Tunakazia hasa aina hizi za huluki kwa sababu ya kutokea kwao mara kwa mara katika swali au jibu na uwezekano mkubwa wa kuwa na majina halali.

p05-01.png

Kielelezo 2: Njia ya uvurugaji ya kubadilishana majina ya huluki katika seti ya data ya MRC. Per, Cty na Ctry zinawakilisha Mtu, Jiji na Nchi mtawalia.

p05-02.png

Jedwali 1: Usambazaji wa huluki zenye majina kwa kategoria katika seti za mafunzo na maendeleo za seti ya data ya majaribio

Hatua ya 2: Utambuzi wa Empan. Empan ya jibu katika seti ya data ya SQuAD2.0 ina nafasi ya mwanzo na ya mwisho. Ili kutambua empan ya jina la huluki litakalobadilishwa, tunabainisha nafasi za mwanzo na mwisho za huluki iliyotambuliwa. Kwa kutumia nafasi hizi, tunahakikisha kuwa kitu kinabadilishwa na kitu kingine chenye urefu sawa. Idadi ya empan zinazoweza kuvurugwa imeonyeshwa katika Jedwali 1, kwa seti za mafunzo na maendeleo. Tunabadilisha huluki katika seti ya maendeleo pekee.

Hatua ya 3: Uchaguzi wa sampuli na kubadilishana kwa huluki. Baada ya zana ya NER kutambua empan ya huluki litakalobadilishwa, tunapata jina la huluki litakalobadilishwa kutoka mkusanyiko wa huluki za aina ileile ya huluki. Jina la huluki yenye jina linachaguliwa kwa nasibu kutoka kwenye seti ya majina ya huluki zenye majina kutoka kwenye mkusanyiko wa aina ileile ya huluki.

Kwa kuwa tuna jina la huluki mgombea kwa kila empan inayoweza kuvurugwa, tunafanya ulinganishaji wa mfuatano kwenye muktadha, swali, jibu na kichwa. Ikiwa kitu kinatokea zaidi ya mara moja katika muktadha huo huo, kinabadilishwa na jina hilo hilo la kitu katika matukio yote. Jina la huluki linaloonekana katika zaidi ya muktadha mmoja linaweza kubadilishwa au lisibadilishwe kwa jina lilelile la huluki. Ili kushughulikia huluki ambazo ni maumbo yaliyonyambuliwa ya huluki nyingine, tunalinganisha mfuatano wa huluki kuu na kudumisha umbo lililonyambuliwa. Kwa mfano, normans ni umbo la wingi la norman, hivyo tunabadilisha norman na aremu na normans na aremus.

Kwa mtu, ili kuhakikisha kuwa majina yaliyochaguliwa mengi ni ya asili ya Kiafrika, tunachagua jina la pili au majina ya pili na ya tatu. Hii ni kwa sababu lengo letu ni kutathmini mifano yetu iliyochaguliwa katika huluki mpya (za Kiafrika). Majina ya kwanza mengi ni majina ya Kiingereza, na hivyo hayafai kwa uchaguzi.

## 4.2 MKUSANYIKO WA MAJINA YA HULUKI

Kwa kutumia makundi yaliyobainishwa awali katika sehemu ndogo 4.1, tulikusanya huluki zenye majina kutoka kwenye grafu ya maarifa ya Wikidata (Vrandecic & Krötzsch, 2014) yenye asili ya Afrika. Tunatengeneza makusanyiko kwa kutoa majina ya kisheria (k.mf. Kenya, Abidemi, Tripoli) ya huluki sita tofauti zenye majina. Tunatumia maswali ya SPARQL kutafuta Wikidata kwa ajili ya huluki zenye majina za kila aina ya kategoria kwa kutumia mahusiano kama vile: 'COUNTRIES IN AFRICA', 'CITY OF A COUNTRY, A COUNTRY IN AFRICA', na 'PERSON BORN IN A CITY, A CITY IN A COUNTRY, A COUNTRY IN AFRICA'.

Ili kuhakikisha hakuna maingizo yanayojirudia, tuliondoa huluki zote zenye Qid sawa zinazotokea zaidi ya mara moja. Vitu vyote vilivyowakilishwa kwa Qids badala ya jina la kitu pia viondolewa kwa mkono. Tulikusanya jumla ya makundi sita na kuhifadhi kila aina ya kitu kwenye faili tofauti la csv.

## 4.3 KUTEGEMEKA

Utendaji wa mifano ya MRC inategemea ubora wa njia yetu perturbation. Kwa hiyo tulichagua kwa nasibu muktadha 50 kutoka seti ya maendeleo na kukagua kwa mkono ubora wa empan zilizovurugwa. Tunathibitisha usahihi wa hatua ya 2 na 3, yaani kutambua empan inayoweza kubadilishwa na kubadilisha empan hiyo na huluki mpya kwa makundi ya Mtu, Nchi na Mji. Matokeo yaliyoripotiwa kwenye Jedwali 2 yanaonyesha kuwa njia yetu inapata usahihi unaokubalika, hivyo kuthibitisha ubora wa mfano uliobadilishwa.

p06-01.png

Jedwali 2: Usahihi wa hatua mbili muhimu katika mbinu yetu ya uvurugaji kwenye muktadha 50 ulichaguliwa kwa nasibu kutoka AfriSQuAD2. Tunaripoti asilimia ya usahihi.

## 5 MATOKEO NA UCHAMBUZI

Katika sehemu hii tunaripoti matokeo ya majaribio yetu na kutoa uchambuzi wa kina ili kuelewa ni aina gani za huluki zinazoweka changamoto kwa uthabiti wa mifano ya MRC. Tunaoripoti vipimo vya otomatiki vya tathmini yetu yaani alama ya F1 na usawa kamili (EM).

## 5.1 MODELI ZA MRC ZINA UTHABITI KIASI GANI DHIDI YA KUBADILISHA MAJINA YA HULUKI?

Tunafanya tathmini kwenye seti za maendeleo za SQuAD2.0 na AfriSQuAD2.

p06-02.png

Jedwali 3: Ulinganisho wa utendaji wa mifano kadhaa MRC juu ya SQuAD2.0 na AfriSQuAD2 dev kuweka. Sisi ripoti F1-score na mechi halisi kwa ajili ya dataset wote. Sisi kuwakilisha tofauti kati ya utendaji wa mifano juu ya dataset mbili na △. Sisi boldface mifano na kuanguka utendaji mkubwa.

Tunaripoti utendaji wa mifano kadhaa kwenye seti ya AfriSQuAD2 na SQuAD2.0 dev katika Majedwali 3 na 4. Kutokana na matokeo, twaona kwamba: 1) Mifumo yote inaonyesha kushuka kwa utendaji kwenye AfriSQuAD2 ikilinganishwa na seti ya awali ya dev ya SQuAD2.0. BERT-base ndio modeli iliyo hatarini zaidi kwa AfriSQuAD2 kwa vipimo vyote viwili. Hii inaashiria kwamba mifano yenye utendaji wa juu kwenye seti ya maendeleo ya awali pia huwa na utendaji bora zaidi kwenye mifano pinzani. 3) Mifano mikubwa hupata madhara machache zaidi kutokana na mashambulizi pinzani ikilinganishwa na mifano ya msingi. Hii ni kutokana na ongezeko la ukubwa na uwezo wao. Hivyo, wana uwezo wa kutambua mifumo na uhusiano tata zaidi katika data, kama vile kutambua empan ya jibu yenye jina jipya la huluki, jambo linaloboresha usahihi wake.

p07-01.png

Jedwali 4: Ulinganisho wa utendaji wa ukubwa tofauti wa mifano ya MRC. Alama za EM kwa matoleo makubwa/msingi ya mifano kwenye SQuAD2.0 na AfriSQuAD2.

p07-02.png

Jedwali 5: Ulinganisho wa utendaji wa BERT-large kwenye aina tofauti za huluki katika seti ya maendeleo ya AfriSQuAD2.

## 5.2 NI AINA GANI ZA HULUKI ZINAZOLETA CHANGAMOTO KWA MODELI ZA MRC?

Ingawa mifano ya BERT haifanyi vizuri katika kazi ya MRC ikilinganishwa na wenzao, inaonyesha kushuka kidogo sana kwa utendaji inapotathminiwa kwenye AfriSQuAD2. Kwenye Jedwali 5, tunaonyesha utendaji wa mfano wa BERT-large kwenye mchanganyiko tofauti wa aina za huluki. AfriSQuAD2-w/o-L, ambapo L inawakilisha aina ya entiti inamaanisha kuwa tulibadilisha aina nyingine zote tano za entiti isipokuwa aina ya entiti L. Kwa mfano, AfriSQuAD2-w/o-city inamaanisha tulibadilisha aina nyingine zote za entiti isipokuwa city. Kubadilisha aina za huluki Per, Org na Loc kunaonekana kuwa changamoto kwa utendaji wa uthabiti wa modeli za MRC. Tunabaini kwamba wakati aina hizi za huluki hazipo kwenye seti ya dev ya AfriSQuAD2, mfano hufanya kazi karibu sana na seti ya data ya AfriSQuAD2. Hii inaonyesha kwamba kubadilisha majina ya aina hizi za huluki kunaleta changamoto kwa uthabiti wa mifano ya MRC. Hii inawezekana kwa sababu kwa majina ya watu, tunachagua jina la huluki kutoka huluki yake ya pili na kuepuka huluki ya kwanza kwa kuwa katika hali nyingi ni jina la Kiingereza. Kwa njia hii tunahakikisha majina mengi ni ya asili ya Kiafrika na modeli huenda hazikuyaona wakati wa mafunzo. Hii pia inatumika kwa aina za huluki za Shirika na Mahali, mashirika mengi katika mkusanyiko ni mashirika madogo, ya ndani ndani ya nchi binafsi, ambayo mfano haukuwa na ufikiaji wake wakati wa mafunzo. Katika seti ya mafunzo na dev ya SQuAD2.0, tunabaini kwamba aina hizi za huluki ndizo zinazojitokeza mara nyingi zaidi katika seti ya data zikiwa na majina 50k ya Watu, majina 27k ya Mashirika, na majina 22k ya Mahali. Kwa hiyo, huluki nyingi zenye majina kati ya hizi hubadilishwa katika seti ya data ikilinganishwa na aina za huluki za CITY, COUNTRY, na NATIONALITY.

## 5.3 UCHAMBUZI

Tunafanya uchambuzi kulingana na mfumo wa BERT ili kuelewa utendaji wa mfumo huo dhidi ya mifano ya AfriSQuAD2. Tunalenga mifano ambapo mifano ilitabiri awali empan sahihi ya jibu lakini ikashindwa kwenye mifano iliyobadilishwa. Pia tunalenga kesi ambapo mfano ulikuwa na alama ya ujasiri ya chini ikilinganishwa na seti ya data ya asili, hata wakati mfano unapotoa empan sahihi ya jibu.

p08-01.png

Jedwali 6: Alama ya EM ya BERT-large kwenye maswali yenye majibu (HasAns) na maswali yasiyoweza kujibiwa (NoAns).

Uchambuzi wa makosa. Jedwali 6 linaonyesha alama ya EM ya BERT-large kwenye maswali ya HasAns na NoAns. Ukilinganisha na SQuAD2.0, utendaji wa BERT kwenye AfriSQuAD2 kwa HasAns ni chini ikilinganishwa na NoAns (kushuka kwa 15.56%). Hilo laonyesha kwamba modeli hiyo yaweza kutabiri kwa usahihi wa hali ya juu wakati ambapo swali haliwezi kujibiwa, tofauti na swali lenye majibu. Kwa hiyo, tunatafuta kuelewa kwa nini utendaji wa BERT unashuka kwenye maswali ya HasAns kwenye AfriSQuAD2. Tunachagua nasibu maswali 100 na kuyagawanya katika HasAns (56%) na NoAns (44%) kulingana na ukweli wa msingi. Tunakumbuka kwamba 40% ya maswali ya HasAns yalidhaniwa vibaya kama maswali ya NoAns. Inakuwa hivyo hasa wakati ambapo ama swali ama jibu lilikuwa juu ya huluki mpya. Hasa kwa aina ya kitu cha mtu, jina la kitu lenye asili ya Kiafrika kabisa linahusika na sehemu kubwa ya kushuka kwa utendaji wa mfano.

Mafanikio na kushindwa kwa modeli. Mifano ya lugha kama vile BERT imefunzwa kwa maandishi makubwa yasiyo na mpangilio na yenye majina tofautitofauti. Wanafaidika kwa kuonyeshwa seti mbalimbali ya huluki zenye majina. Hii ndiyo sababu utendaji wa BERT kwenye AfriSQuAD2 hauishuki kwa kiasi kikubwa. Hatuwezi kuhakikisha utendaji sawa kwa miundo isiyotegemea transfoma, hasa ile ambayo haijafunzwa kwenye korasi kubwa zenye entiti zilizopewa jina mbalimbali.

Ingawa tunaripoti usahihi wa zaidi ya 80% katika kutambua empan na kubadilisha huluki katika seti ya maendeleo, hatuwezi kupima nafasi ya ubora wa data katika utendaji wa modeli, na hivyo baadhi ya kushuka kwa utendaji kunaweza kuhusishwa na ubora wa data.

## 6 HITIMISHO

Katika kazi hii, tunachunguza uimara wa mifano ya MRC wakati vitu vinapobadilishwa ili kuunda mifano ya adversarial wakati wa majaribio. Hasa, tunapendekeza EntSwap, mbinu ya kubadilishana majina ya huluki kutoka seti ya data ya awali pamoja na makusanyo ya huluki za aina sita tofauti za asili ya Afrika. Kwa kutumia mbinu hii, tunaunda AfriSQuAD2, kwa kubadilisha majina ya huluki katika seti ya maendeleo ya awali ya SQuAD2.0 kwa yale kutoka makusanyo yetu. Tunafanya majaribio na mifano mitatu maarufu ya MRC kwa kutumia seti ya dev ya SQuAD2.0 na AfriSQuAD2. Ingawa umbizo la awali la SQuAD lilidumishwa, tumegundua kuwa mifano ya AfriSQuAD2 inapinga uwezo wa modeli za MRC wa kutoa empan sahihi ya jibu wakati swali linahusu huluki mpya. Kubadilishana kwa aina za huluki: Mtu, Shirika, na eneo kunaweka changamoto kubwa zaidi kwa mifano ya MRC. Kushuka kwa utendaji wa mifano kunaweza kuhusishwa na utegemezi mwingi wa mifano ya MRC kwenye maarifa ya vitu vya ulimwengu halisi. Zaidi ya hayo, tunaona kuwa majina mengi ya huluki yanatoka katika maeneo yenye rasilimali nyingi, hivyo, mifano hii inaweza kuwa haijaonekana na kipande kidogo cha huluki katika makusanyo yetu.

Kwa ajili ya utafiti wa siku zijazo, tungependa kupanua utafiti huu hadi kwenye data nyingi zaidi zilizotengenezwa kutoka vyanzo tofauti. Kwa mfano, tungependa kuona jinsi mifumo hii itavyofanya kazi kwenye seti ya majaribio iliyobadilishwa ya data iliyotengenezwa kupitia usimamizi wa mbali ikilinganishwa na data iliyotengenezwa na binadamu kama SQuAD2.0.

## SHUKRANI

Tunawashukuru wakaguzi wetu kwa maoni muhimu. Utafiti huu uliungwa mkono kwa sehemu na Maabara ya Dreams, ushirikiano kati ya Huawei, Chuo Kikuu cha Amsterdam, na Vrije Universiteit Amsterdam, na Wakfu wa Sayansi wa Ireland (SFI) chini ya Nambari ya Ruzuku SFI/12/RC/2289 P2, unaofadhiliwa kwa pamoja na Mfuko wa Maendeleo wa Kikanda wa Ulaya.

Maudhui yote yanawakilisha maoni ya waandishi, ambao sio lazima washiriki au kukubaliwa na waajiri wao na pia wafadhili.

## Maelezo

1 https://github.com/

2 https://www.deepset.ai/

3 https://www.sfi.ie/

## MAREJEO

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pp. 2890–2896, Brussels, Belgium, October-November 2018. Association for Computational Linguistics. doi: 10.18653/v1/ D18-1316. URL https://www.aclweb.org/anthology/D18-1316.

Yonatan Belinkov and Yonatan Bisk. Synthetic and natural noise both break neural machine translation. In 6th International Conference on Learning Representations, ICLR 2018, Vancouver, BC, Canada, April 30 - May 3, 2018, Conference Track Proceedings. OpenReview.net, 2018. URL https://openreview.net/forum?id=BJ8vJebC-.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://www.aclweb.org/anthology/N19-1423.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. Deberta: decoding-enhanced bert with disentangled attention. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net, 2021. URL https://openreview.net/forum?id=XPZIaotutsD.

Lasse Holmstrom, Petri Koistinen, et al. Using additive noise in back-propagation training. IEEE transactions on neural networks, 3(1):24–38, 1992.

Mohit Iyyer, John Wieting, Kevin Gimpel, and Luke Zettlemoyer. Adversarial example generation with syntactically controlled paraphrase networks. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pp. 1875–1885, New Orleans, Louisiana, June 2018. Association for Computational Linguistics. doi: 10.18653/v1/N18-1170. URL https://www.aclweb.org/anthology/N18-1170.

Robin Jia and Percy Liang. Adversarial examples for evaluating reading comprehension systems. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pp. 2021–2031, Copenhagen, Denmark, September 2017. Association for Computational Linguistics. doi: 10.18653/v1/D17-1215. URL https://www.aclweb.org/anthology/D17-1215.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. Is BERT really robust? A strong baseline for natural language attack on text classification and entailment. In The Thirty-Fourth AAAI Conference on Artificial Intelligence, AAAI 2020, The Thirty-Second Innovative Applications of Artificial Intelligence Conference, IAAI 2020, The Tenth AAAI Symposium on Educational Advances in Artificial Intelligence, EAAI 2020, New York, NY, USA, February 7-12, 2020, pp. 8018–8025. AAAI Press, 2020. URL https://ojs.aaai.org/index.php/AAAI/article/view/6311.

Linqing Liu, Patrick S. H. Lewis, Sebastian Riedel, and Pontus Stenetorp. Challenges in generalization in open domain question answering. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Findings of the Association for Computational Linguistics: NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 2014–2029. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.findings-naacl.155. URL https://doi.org/10.18653/v1/2022.findings-naacl.155.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692, 2019. URL http://arxiv.org/abs/1907.11692.

Christopher D Manning, Mihai Surdeanu, John Bauer, Jenny Finkel, Steven J Bethard, and David McClosky. The {Stanford} {CoreNLP} Natural Language Processing Toolkit. In Association for Computational Linguistics (ACL) System Demonstrations, pp. 55–60, 2014. URL http://www.aclweb.org/anthology/P/P14/P14-5010.

R. Thomas McCoy, Junghyun Min, and Tal Linzen. Berts of a feather do not generalize together: Large variability in generalization across models with similar test set performance. In Afra Alishahi, Yonatan Belinkov, Grzegorz Chrupala, Dieuwke Hupkes, Yuval Pinter, and Hassan Sajjad (eds.), Proceedings of the Third BlackboxNLP Workshop on Analyzing and Interpreting Neural Networks for NLP, BlackboxNLP@EMNLP 2020, Online, November 2020, pp. 217–227. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.blackboxnlp-1.21. URL https://doi.org/10.18653/v1/2020.blackboxnlp-1.21.

Tri Nguyen, Mir Rosenberg, Xia Song, Jianfeng Gao, Saurabh Tiwary, Rangan Majumder, and Li Deng. MS MARCO: A human generated machine reading comprehension dataset. In Tarek Richard Besold, Antoine Bordes, Artur S. d'Avila Garcez, and Greg Wayne (eds.), Proceedings of the Workshop on Cognitive Computation: Integrating neural and symbolic approaches 2016 co-located with the 30th Annual Conference on Neural Information Processing Systems (NIPS 2016), Barcelona, Spain, December 9, 2016, volume 1773 of CEUR Workshop Proceedings. CEUR-WS.org, 2016. URL http://ceur-ws.org/Vol-1773/CoCoNIPS_2016_paper9.pdf.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. Stanza: A python natural language processing toolkit for many human languages. In Asli Celikyilmaz and Tsung-Hsien Wen (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, ACL 2020, Online, July 5-10, 2020, pp. 101–108. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.acl-demos.14. URL https://doi.org/10.18653/v1/2020.acl-demos.14.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. SQuAD: 100,000+ questions for machine comprehension of text. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 2383–2392, Austin, Texas, November 2016. Association for Computational Linguistics. doi: 10.18653/v1/D16-1264. URL https://www.aclweb.org/anthology/D16-1264.

Pranav Rajpurkar, Robin Jia, and Percy Liang. Know what you don't know: Unanswerable questions for SQuAD. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 784–789, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-2124. URL https://aclanthology.org/P18-2124.

Min Joon Seo, Aniruddha Kembhavi, Ali Farhadi, and Hannaneh Hajishirzi. Bidirectional attention flow for machine comprehension. In 5th International Conference on Learning Representations, ICLR 2017, Toulon, France, April 24-26, 2017, Conference Track Proceedings. OpenReview.net, 2017. URL https://openreview.net/forum?id=HJ0UKP9ge.

Chenglei Si, Ziqing Yang, Yiming Cui, Wentao Ma, Ting Liu, and Shijin Wang. Benchmarking robustness of machine reading comprehension models. In Chengqing Zong, Fei Xia, Wenjie Li, and Roberto Navigli (eds.), Findings of the Association for Computational Linguistics: ACL/IJCNLP 2021, Online Event, August 1-6, 2021, volume ACL/IJCNLP 2021 of Findings of ACL, pp. 634–644. Association for Computational Linguistics, 2021. doi: 10.18653/v1/2021.findings-acl.56. URL https://doi.org/10.18653/v1/2021.findings-acl.56.

Sainbayar Sukhbaatar, arthur szlam, Jason Weston, and Rob Fergus. End-to-end memory networks. In C. Cortes, N. Lawrence, D. Lee, M. Sugiyama, and R. Garnett (eds.), Advances in Neural Information Processing Systems, volume 28, pp. 2440–2448. Curran Associates, Inc., 2015. URL https://proceedings.neurips.cc/paper/2015/file/8fb21ee7a2207526da55a679f0332de2-Paper.pdf.

Alon Talmor and Jonathan Berant. Multiqa: An empirical investigation of generalization and transfer in reading comprehension. In Anna Korhonen, David R. Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Conference of the Association for Computational Linguistics,

ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pp. 4911–4921. Association for Computational Linguistics, 2019. doi: 10.18653/v1/p19-1485. URL https://doi.org/10.18653/v1/p19-1485.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Isabelle Guyon, Ulrike von Luxburg, Samy Bengio, Hanna M. Wallach, Rob Fergus, S. V. N. Vishwanathan, and Roman Garnett (eds.), Advances in Neural Information Processing Systems 30: Annual Conference on Neural Information Processing Systems 2017, December 4-9, 2017, Long Beach, CA, USA, pp. 5998–6008, 2017. URL https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html.

Denny Vrandecic and Markus Krötzsch. Wikidata: a free collaborative knowledgebase. Commun. ACM, 57(10):78–85, 2014. doi: 10.1145/2629489. URL https://doi.org/10.1145/2629489.

Stefan Wager, Sida Wang, and Percy Liang. Dropout training as adaptive regularization. In Christopher J. C. Burges, Léon Bottou, Zoubin Ghahramani, and Kilian Q. Weinberger (eds.), Advances in Neural Information Processing Systems 26: 27th Annual Conference on Neural Information Processing Systems 2013. Proceedings of a meeting held December 5-8, 2013, Lake Tahoe, Nevada, United States, pp. 351–359, 2013. URL https://proceedings.neurips.cc/paper/2013/hash/38db3aed920cf82ab059bfccbd02be6a-Abstract.html.

Yicheng Wang and Mohit Bansal. Robust machine comprehension models via adversarial training. In Marilyn A. Walker, Heng Ji, and Amanda Stent (eds.), Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT, New Orleans, Louisiana, USA, June 1-6, 2018, Volume 2 (Short Papers), pp. 575–581. Association for Computational Linguistics, 2018. doi: 10.18653/v1/n18-2091. URL https://doi.org/10.18653/v1/n18-2091.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing, 2020.

Jun Yan, Yang Xiao, Sagnik Mukherjee, Bill Yuchen Lin, Robin Jia, and Xiang Ren. On the robustness of reading comprehension models to entity renaming. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 508–520. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.naacl-main.37. URL https://doi.org/10.18653/v1/2022.naacl-main.37.
