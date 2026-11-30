> Machine translation (sw) of "Igbo-English Machine Translation: An Evaluation Benchmark" by Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, Mark Hepple, https://arxiv.org/abs/2004.00648, licensed Creative Commons CC0 1.0 Universal (Public Domain Dedication) (https://creativecommons.org/publicdomain/zero/1.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tafsiri ya mashine ya Kigbo-Kiingereza: Kigezo cha tathmini

Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, Mark Hepple

**Taasisi**  
I. Ezeani, P. Rayson  
Lancaster University,  
Lancaster, UK  
I. Onyenwe, C. Uchechukwu  
Nnamdi Azikiwe University,  
Awka, Nigeria  
Mark Hepple  
Sheffield University,  
Sheffield, UK

## 1 UTANGULIZI

Ingawa watafiti wanavuta mipaka na kuongeza uwezo wa zana na mbinu za NLP, kazi za lugha za Afrika zimebaki nyuma. Kuna mkazo mwingi kwenye lugha zenye rasilimali nyingi kama vile Kiingereza, Kijapani, Kijerumani, Kifaransa, Kirusi, Kimandarin ya China n.k. Zaidi ya asilimia 97 ya lugha za dunia 7000, ikiwa ni pamoja na lugha za Afrika, hazina rasilimali za kutosha kwa ajili ya NLP yaani hazina data, zana na mbinu za kutosha kwa ajili ya utafiti wa NLP. Kwa mfano, waandishi 5 pekee kati ya 2965 (0.19%) wa makala kamili katika ACL Anthology yaliyochukuliwa kutoka kwa mikutano mikubwa 5 mwaka 2018 (ACL, NAACL, EMNLP, COLING na CoNLL) wanahusishwa na taasisi za Afrika.

Katika kazi hii, tunajadili jitihada zetu za kujenga seti ya data ya benchmark ya tathmini sanifu kwa ajili ya kazi za tafsiri ya mashine za Kigbo-Kiingereza. Igbo ni mojawapo ya lugha 3 kuu za Nigeria zinazozungumzwa na zaidi ya watu milioni 50 duniani kote, na asilimia 50 kati yao wako kusini - mashariki mwa Nigeria. Kigbo ni lugha yenye rasilimali chache licha ya juhudi fulani za kukuza IgboNLP kama vile uainishaji wa aina za maneno: Onyenwe et al. (2014), Onyenwe et al. (2019); na urejeshaji wa alama za sauti: Ezeani et al. (2016), Ezeani et al. (2018).

Ingawa kuna vyanzo vilivyopo vya kukusanya data za Kigbo za lugha moja na data sambamba, kama vile OPUS Project (Tiedemann (2012)) au JW.ORG, vina vikwazo fulani. Mradi wa OPUS ni chanzo nzuri cha data ya mafunzo, lakini, kwa kuwa hakuna uthibitisho wa binadamu, huenda isifai kama kiwango cha tathmini. Maudhui ya JW.ORG, kwa upande mwingine, ni yaliyotengenezwa na binadamu na ni ya ubora mzuri, lakini aina hiyo mara nyingi huelekezwa kwa muktadha wa kidini na kwa hivyo inaweza kuwa si nzuri kwa kujenga mfano wa jumla.

Mradi huu unalenga kuunda na kutoa hadharani seti ya data ya benchmark ya tathmini ya kawaida kwa utafiti wa tafsiri ya mashine ya Igbo-Kiingereza kwa jamii ya utafiti wa NLP. Mradi huu unalenga kujenga, kudumisha na kushirikisha hadharani seti ya data ya benchmark ya kawaida kwa utafiti wa tafsiri ya mashine ya Igbo-Kiingereza. Kuna malengo matatu makuu:

1. Kutengeneza angalau jozi za sentensi 10,000 za Kiingereza-Kiigbo zenye ubora wa kiwango cha binadamu, nyingi zikiwa kutoka kwenye kikoa cha habari

2. Kukusanya na kusafisha angalau sentensi 100,000 za lugha moja za Kiigbo, nyingi zikiwa kutoka katika kikoa cha habari, kama data shirikishi ya lugha moja kwa ajili ya kufunza mifumo ya MT.

3. Kutolea seti ya data kwa jamii ya utafiti pamoja na kuionyesha katika mkutano na kuchapisha makala ya jarida inayoelezea kwa undani mchakato uliohusika.

## 2 MBINU

Ili kufikia malengo yaliyotajwa hapo juu, kazi iligawanywa katika awamu zifuatazo:

## Hatua ya 1: Ukusanyaji wa data asilia na usindikaji wa awali:

Awamu hii inalenga kutengeneza sentensi angalau 10,000 zilizosafishwa na kuchakatawa awali: 5,000 kwa Kiingereza na 5,000 kwa Kigbo. Ilihusisha ukusanyaji, usafishaji na uchakataji awali (kusanifisha, urejeshaji wa diacritics, marekebisho ya tahajia n.k.) wa sentensi za Kigbo na Kiingereza kutoka kwa maandishi ya kielektroniki yanayopatikana bure (k.mf. Wikipedia, CommonCrawl, nyenzo za serikali za mitaa, stesheni za TV/Radio za mitaa n.k.).

## Awamu ya 2: Tafsiri na marekebisho

Katika hatua hii, jozi 10,000 za sentensi zinatengenezwa kwa kutafsiri na kurekebisha kwa mikono. Kazi muhimu zinajumuisha:

1. Kutafsiri sentensi za Kiingereza kwenda Kiigbo (EN-IG)

2. Kutafsiri sentensi za Igbo kwa Kiingereza (IG-EN)

3. Kurekebisha tafsiri

Wazungumzaji 5 wa lugha ya Igbo walishiriki katika kutafsiri kwa pande zote mbili wakati wazungumzaji wengine 3 wa lugha ya Igbo, ikiwa ni pamoja na mtaalamu wa lugha ya Igbo wanasaidia katika marekebisho yanayoendelea. Vipande (≈ 250 kila moja) vya sentensi vinatolewa kwa kila mtafsiri katika kila mwelekeo (yaani IG-EN na EN-IG). Wakati wa uwasilishaji, tuna jozi 11,584 za sentensi kama ilivyoelezwa katika Jedwali 1 huku mgawanyiko wa data sambamba kuwa seti za maendeleo, maandishi na majaribio yaliyofichwa unaoonyeshwa katika Jedwali 2.

Jedwali 1: Ugawaji wa Data Sambamba za Tathmini ya Benchmarks

p02-01.png

Jedwali 2: Ugawaji wa Data Sambamba ya Tathmini ya Benchmarks

p02-02.png

## Awamu ya 3: Ukaguzi wa mikono na Makubaliano kati ya watafsiri

Hatua hii inaendelea hivi sasa na inahusisha kuchunguza na kusahihisha sentensi 10,000 zilizotafsiriwa. Hii ni kuhakikisha kuwa tafsiri zinalingana na matumizi ya kisasa ya mawasiliano ya lugha hizo. Mbinu yetu hadi sasa ni rahisi k.v. inatafuta kuanzisha makubaliano kamili kati ya watafsiri. Tunajua inaweza kuongeza kukubaliana (Lommel et al. (2014)), lakini tunaamini itaboresha ubora wa tafsiri. Kazi zaidi itafanywa katika eneo hili wakati ujao.

## Hatua ya 4: Ukusanyaji na usindikaji wa awali wa sentensi za Kigbo za lugha moja

Lengo hapa ni kukusanya na kusafisha angalau sentensi 100,000 za lugha moja ya Igbo. mchakato wa kusafisha unahusisha kurejesha hali ya kawaida, kurejesha alama za diacritic, marekebisho ya herufi kutoka kwa vyanzo vya bure (habari, vifaa vya serikali, fasihi ya Igbo, vituo vya TV / Radio vya mitaa nk).

Sehemu kubwa ya data inakusanywa kutoka kwa maudhui ya Igbo ya Shuhuda wa Yehova. Ingawa tulijumuisha Biblia, maudhui ya kisasa zaidi (vitabu na jarida k.mf. Teta! (Awake!), Ulo Nche! (WatchTower) ndiyo iliyokuwa lengo kuu. Pia, tulipata maudhui kutoka BBC-Igbo na IgboRadio (https://www.bbc.com/igbo) pamoja na kazi za fasihi ya Igbo (Eze Goes To School na Mmadu Ka A Na-Aria na Chuma Okeke). Hatua hii bado inendelea lakini tumekusanya na kusafisha ≈ 380k sentensi za Igbo kama ilivyoelezwa katika Jedwali 3. Ni muhimu kusisitiza kwamba pia tumekusanya data katika miundo mingine (k.m. sauti, maandishi yasiyo ya kielektroniki) kutoka kwa vyombo vya habari vya ndani ambavyo tunatarajia pia kuviandika na kuvijumuisha katika mkusanyiko wetu.

Jedwali la 3: Vyanzo vya Data na Hesabu

p03-01.png

## 3 Upatikanaji wa data

Takwimu zote zinazozalishwa kama ilivyoelezwa hapo juu zinapatikana chini ya leseni ya Creative Commons kutoka kwa hazina hii ya GitHub na zitasasishwa mara kwa mara.

## 4 HITIMISHO

Kazi hii inaonyesha mradi unaoendelea wa kujenga seti ya takwimu za tathmini ya vigezo kwa mradi wa tafsiri ya mashine ya Igbo-Kiingereza. Inatarajiwa kuwa seti ya data iliyotolewa itakuwa na faida katika kulinganisha kwa haki na kwa uaminifu zaidi utendaji wa mifumo iliyotengenezwa kwa tafsiri za IG-EN.

Jitihada zetu za kuongeza idadi ya jozi za sentensi na vilevile kuboresha ubora wa tafsiri zitaendelea na zitachapishwa kadiri tunavyofanya maendeleo. Pamoja na kutolea seti ya data kwa jamii ya utafiti, mpango wetu wa kazi za siku zijazo unajumuisha kujenga na kulinganisha mifano mbalimbali ya tafsiri ya mashine kulingana na mbinu za kisasa zilizopo. Hii itafuatiwa na uchambuzi wa kina wa utendaji wao.

## SHUKRANI

Waandishi wanataka kutoa shukrani na kushukuru Facebook AI Research (Facebook AI) kwa kufadhili mradi huu. Shukrani zetu kubwa pia zinaenda kwa MarcAurelio Ranzato na Francisco Guzmán kwa kuanzisha, kurahisisha ufadhili na kutupa mawazo mengi ya kiufundi.

## Maelezo

1 https://www.aclweb.org/anthology/

2 Chanzo: http://www.marekrei.com/blog/geographic-diversity-of-nlp-conferences/

3 Igbo: https://en.wikipedia.org/wiki/Igbo_language

4 Chanzo: https://www.jw.org/ig/

5 https://www.bbc.com/igbo/

6 https://bit.ly/2vdGvKN

7 https://github.com/IgnatiusEzeani/IGBONLP/tree/master/ig_en_mt

## MAREJEO

Ignatius Ezeani, Mark Hepple, and Ikechukwu Onyenwe. Automatic restoration of diacritics for igbo language. In International Conference on Text, Speech, and Dialogue, pp. 198–205. Springer, 2016.

Ignatius Ezeani, Ikechukwu Onyenwe, and Mark Hepple. Transferred embeddings for igbo similarity, analogy, and diacritic restoration tasks. In Proceedings of the Third Workshop on Semantic Deep Learning, pp. 30–38, 2018.

Arle Lommel, Maja Popovic, and Aljoscha Burchardt. Assessing inter-annotator agreement for translation error annotation. In MTE: Workshop on Automatic and Manual Metrics for Operational Translation Evaluation, 2014.

Ikechukwu Onyenwe, Chinedu Uchechukwu, and Mark Hepple. Part-of-speech tagset and corpus development for igbo, an african language. In Proceedings of LAW VIII-The 8th Linguistic Annotation Workshop, pp. 93–98, 2014.

Ikechukwu E Onyenwe, Mark Hepple, Uchechukwu Chinedu, and Ignatius Ezeani. Toward an effective igbo part-of-speech tagger. ACM Transactions on Asian and Low-Resource Language Information Processing (TALLIP), 18(4):1–26, 2019.

Jörg Tiedemann. Parallel data, tools and interfaces in opus. In Nicoletta Calzolari (Conference Chair), Khalid Choukri, Thierry Declerck, Mehmet Ugur Dogan, Bente Maegaard, Joseph Mariani, Jan Odijk, and Stelios Piperidis (eds.), Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12), Istanbul, Turkey, may 2012. European Language Resources Association (ELRA). ISBN 978-2-9517408-7-7.
