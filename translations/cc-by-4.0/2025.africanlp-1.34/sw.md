> Machine translation (sw) of "Y-NQ: English-Yorùbá Evaluation dataset for Open-Book Reading Comprehension with Open-Ended Questions" by Marta R. Costa-jussà, Joy Chen, Ife Adebara, Joe Chuang, Christophe Ropers, Eduardo Sánchez, https://aclanthology.org/2025.africanlp-1.34/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Y-NQ: Seti ya data ya Tathmini ya Kiingereza-Kiyorùbá kwa Ufahamu wa Kusoma kwa Kitabu Wazi na Maswali ya Wazi

Marta R. Costa-jussà, Joy Chen, Ife Adebara, Joe Chuang, Christophe Ropers, Eduardo Sánchez

**Taasisi**  
Marta R. Costa-jussà, Joy Chen, Ifeoluwanimi Adebara,  
Joe Chuang,Christophe Ropers, Eduardo Sánchez  
FAIR, Meta  


## Muhtasari

Lengo la kazi hii ni kugawana seti ya data ya tathmini ya Kiingereza-Yorùbá ya uelewa wa kusoma kwa kitabu wazi na maswali ya wazi ili kupima utendaji wa mifumo katika lugha yenye rasilimali nyingi na lugha yenye rasilimali chache. Seti ya data ina maswali 358 na majibu kwenye hati 338 za Kiingereza na hati 208 za Kiyorùbá. Majaribio yanaonyesha ukosefu wa usawa katika utendaji kati ya lugha hizo mbili, na Yorùbá kuanguka nyuma ya Kiingereza kwa vipimo vya moja kwa moja hata kama nyaraka ni fupi zaidi kwa lugha hii. Kwa seti ndogo ya nyaraka zenye urefu wa kulinganisha, utendaji wa Yorùbá hupungua kwa mara 2.5 na ulinganisho huu unathibitishwa na tathmini ya binadamu. Wakati wa kuchambua utendaji kwa urefu, tunaona kwamba Yorùbá hupunguza utendaji kwa kiasi kikubwa kwa nyaraka ambazo zinafikia maneno 1500 wakati utendaji wa Kiingereza hauathiriki kwa urefu huo. Seti yetu ya data inafungua mlango wa kuonyesha ikiwa uwezo wa uelewa wa kusoma wa LLM za Kiingereza unapanuka hadi Kiyorùbá, ambayo kwa LLM zilizotathminiwa si kesi hiyo.

## 1 Utangulizi

Utafiti huu unachunguza makutano ya ufahamu wa kusoma na maswali ya wazi, ukichunguza jinsi mifumo inavyofanya kazi katika kazi inayohitaji uelewa wa muktadha (yaani, mfano wa kitabu wazi, ambapo mfumo una ufikiaji wa hati ya muktadha wakati wa makisio ili kujibu swali fulani) na uzalishaji wa maandishi ya kuzalisha (yaani, jibu ni maandishi huru ambayo lazima yalinganishwe na marejeleo ya gold standard). Tunalenga kuchunguza utendaji wa kazi hii katika lugha mbili: lugha yenye rasilimali nyingi (Kiingereza) na lugha yenye rasilimali chache (Yorùbá). Kwa ajili ya hili, tunatangaza Y-NQ (Maswali Asilia ya Yorùbá) seti ya data ya swali-jibu ya kitabu wazi (Sehemu 2). Y-NQ imetokana na NQ (Kwiatkowski et al., 2019) na hutoa muktadha kamili wa makala kwa majibu yenye taarifa za kutosha, na nyaraka sambamba juu ya mada hiyo hiyo kwa lugha zenye rasilimali nyingi na chache. Seti ya data pia inajumuisha ulinganifu wa majibu katika lugha. Kwa matokeo hayo, tunazidisha rasilimali za Usindikaji wa Lugha Asilia (NLP) katika Yorùbá (Ahia et al., 2024). Seti yetu ya data inalinganishwa kwa benchmark na modeli kubwa za lugha za kisasa (LLMs). Matokeo na uchambuzi (Sehemu ya 3) yanaonyesha kuwa majibu katika lugha ya Yorùbá ni yasiyo sahihi zaidi kuliko yale katika lugha ya Kiingereza. Kama matokeo ya maelezo ya binadamu, tunatambua makosa katika toleo la lugha ya Kiingereza la baadhi ya makala za Wikipedia (majibu 26 yasiyo sahihi kutoka kwa maswali 1,566 yaliyochambuliwa na binadamu katika sehemu ya makala za lugha ya Kiingereza), ambayo inathibitisha kuwepo kwa tofauti za usahihi katika lugha mbalimbali kwa mada sawa za Wikipedia, na hivyo kuunga mkono, kwa mfano, haja ya kuunganisha vizuri makala za Wikipedia katika lugha mbalimbali (Klang na Nugues, 2016).

## 2 Ufafanuzi wa dataset

## 2.1 Mahitaji na Mazingira

Utendaji wa Ufahamu wa Kusoma (RC) katika LLMs umechunguzwa katika mazingira tofauti. Kwa kiwango cha juu, kazi za RC zinaweza kugawanyika katika makundi mawili makuu: kazi za kitabu wazi, kama vile katika SQuAD (Rajpurkar et al., 2016), na kazi za kitabu kilichofungwa, kama vile katika TriviaQA (Joshi et al., 2017). Miundo ya majibu hutofautiana katika kazi za RC pia na ni pamoja na: uainishaji wa kweli / uongo (mfano, BoolQ; Clark et al., 2019), maswali ya chaguzi nyingi (mfano, Belebele), uteuzi wa span (mfano, SQuAD), na uzalishaji wa maandishi (mfano, NQ au TriviaQA).

Kwa kuwa tunavutiwa kuchunguza makutano ya uelewa wa kusoma na maswali ya wazi yanayofunika lugha yenye rasilimali nyingi na lugha yenye rasilimali chache, tunaweza kuweka wazi mahitaji yetu kujumuisha kwa kila moja ya aina hizi mbili za lugha: (a) makala marefu (>maneno 100), (b) jozi za maswali na majibu yenye majibu marefu (>maneno 10), na (c) ufafanuzi wa usawa kwa majibu kati ya lugha. Kwa kuwa hakuna seti za data zilizopo kwa madhumuni haya, tunapanua utafiti uliopo kwa kurekebisha seti ya data iliyoimarika ili kukidhi mahitaji yetu mahususi. Tunatetea uchaguzi wetu wa data na uteuzi wa lugha wa hali ya chini kama ilivyoelezwa katika yafuatayo.

Seti ya data. Miongoni mwa ufahamu wa kusoma kwa kitabu wazi na maswali ya wazi, mojawapo ya seti kubwa zaidi za data zenye taarifa za lugha nyingi zinazopatikana ni NQ ambayo imetolewa chini ya leseni ya Creative Commons Share-Alike 3.0.

Lugha yenye rasilimali chache. Kuna idadi kubwa ya lugha zenye rasilimali chache ambazo zinaweza kuchunguzwa hapa. Tunatoa kipaumbele kwa lugha zenye rasilimali chache ambazo kwa jumla zina rasilimali chache za kidijitali (katika kufuata ufafanuzi wa rasilimali chache), lakini zina uwakilishi mkubwa katika Wikipedia (katika utaratibu wa maelfu kadhaa ya vifungu) na idadi kubwa ya wasemaji (katika utaratibu wa makumi ya mamilioni), na hutumia maandishi sawa (Kilatini) kama lugha zenye rasilimali nyingi ambazo matokeo yake yanalinganishwa. Mojawapo ya lugha ambazo zinakidhi vigezo hivi vyote ni Yorùbá, ambapo pia tunaweza kupata kazi za kuelewa lugha katika uwanja wa mitihani ya lugha (Aremu et al., 2024), kulingana na vifungu vifupi na majibu ya chaguo nyingi. Kazi nyingine ni seti ya data ya AfriQA (Ogundepo et al., 2023) ya kujibu maswali ya utafutaji wazi, ikiangazia hasa kupata majibu sahihi yanayoweza kujibiwa kwenye Wikipedia. Hata hivyo, jambo hilo haliwezi kutumiwa kama kitabu kilichofunguliwa. Hatimaye, Bebebele (Bandarkar et al., 2024) pia inajumuisha Yorùbá, ingawa inatumia vifungu vifupi na majibu ya chaguzi nyingi.

## 2.2 Uundaji wa seti ya data

Chaguo la awali la NQ. Tulichunguza mifano 315,203 na kurasa 231,695 tofauti za Wikipedia ya Kiingereza kutoka kwenye data za mafunzo na uthibitishaji za NQ. Tunachuja maswali kwa yale ambapo kila jibu refu linapatikana ndani ya lebo ya html < p > ambapo < p > ni lebo ya kwanza ya html iliyotambuliwa katika eneo la jibu refu. Hii inachuja takriban asilimia 25 ya maswali.

Tulichuja kurasa 2,855 za Wikipedia ya Yorùbá ambazo zinahusishwa moja kwa moja na kurasa za Kiingereza zilizotajwa hapo juu. Tuliondoa hati zilizo na herufi chini ya 500, ikiwa ni pamoja na muundo, na kufanya mchakato mingi ya usafi, kama vile kuondoa muundo wa html, kuondoa alama za marejeleo, na kuchuja sehemu zisizo na uhusiano katika makala za Wikipedia (k.m., marejeleo, jedwali). Hati 664 za Yorùbá na maswali 1,566 zilitumwa kwa ajili ya uainishaji wa binadamu. Tulijaribu juhudi ya ufafanuzi wa awali ili kupunguza mzigo wa kazi kiotomatiki. Hata kama haikufanya kazi, tunairipoti kwa maslahi ya matokeo hasi.

Juhudi otomatiki ya ufafanuzi wa awali. Ili kupunguza mzigo wa kufanya alama, tulichagua kiotomatiki sentensi za Yorùbá ambazo zinaweza kuwa vigombetaji vizuri vya majibu kwa kuhesabu alama ya mfanano. Ikiwa jibu la swali lilikuwa linalingana na alama ya mfanano ya juu, mtu anayefanya alama angeokoa muda kwa kutazama kwenye hati na kukagua tu kama ulinganisho ulikuwa sahihi. Tulifanya uchambuzi wa mfanano wa upachikaji wa SONAR (Duquenne et al., 2023) kati ya nyaraka za Yorùbá na majibu marefu ya Kiingereza. Tulitumia sentensiza za Stopes kwenye maandishi yote yaliyotolewa kutoka kwa vipengele vya < p > kwa makala zote za Wikipedia ya Yorùbá zilizopakuliwa kutoka hatua iliyotangulia na kurasa asilia za Wikipedia za NQ. Kisha tuliunda upachikaji wa SONAR wa kila sentensi iliyotolewa na kutambua sentensi hizo katika kurasa za Kiyorùbá ambazo zilifanana zaidi na sentensi katika majibu marefu ya Kiingereza kulingana na alama zao za mfanano wa cosine. Kwa seti ndogo ya sampuli, tulivauliza wafanyiaji alama kuchunguza kumbukumbu kwenye seti ndogo ya data ya uthibitishaji ili kutambua kizingiti cha maana kinachoashiria mfanano wa juu kati ya sentensi za Yorùbá/Kiingereza, ambacho kisha kinaweza kutumika kwa sehemu nyingine ya seti ya data. Uchambuzi unaonyesha kiwango cha chini cha ulinganifu wa sentensi, jambo ambalo huenda linatokana na ubora duni na urefu mfupi wa makala nyingi za Kiyorùbá na/au upachikaji wa SONAR kutofaa kwa kazi kama hiyo. Kwa kuzingatia uaminifu huu wa chini, tuliacha ufafanuzi huu wa awali wa kiotomatiki, ambao haungepunguza juhudi za ufafanuzi.

Miongozo na mahitaji ya ufafanuzi. Tulibuni miongozo ya ufafanuzi kama ifuatavyo. Tulitoa muktadha kuhusu lengo la kazi pamoja na muktadha wa mradi na maelezo ya kazi. Miongozo imefupishwa katika Jedwali 1.

Hatimaye, zaidi ya miongozo, tulitoa mifano ya ziada na tukaomba kwamba wafafanuzi wawe wazungumzaji asilia wa lugha ya nyaraka chanzi na wawe na angalau ustadi wa kiwango cha CEFR C2 katika Kiingereza.

p03-01.png

Jedwali 1: Miongozo ya lugha na maelezo

p03-02.png

Jedwali 2: Takwimu za Seti ya Data. Urefu uko katika maneno.

Matokeo ya mfafanuzi. Tuligundua kuwa makala nyingi zina sehemu kubwa ya maudhui ya Kiingereza. Nyaraka kadhaa pia zilikuwa na makosa, kama vile uandishi usio sahihi, sentensi zisizo na sarufi, na sentensi ambazo hazikuwa na uwazi au maana. Tulipuuza makala kama hizo na kurekebisha makala ambazo zililengwa na kiasi kidogo cha maudhui ya Kiingereza. Pia tuliondoa kumbukumbu ambapo hakukuwa na majibu yanayopatikana katika makala za Yorùbá.

Wakifuata miongozo hiyo, wafafanuzi hao walikabili mambo yafuatayo: (a) maswali yenye majibu mengi sahihi, ambapo walifafanua kila jibu sahihi kwa swali; (b) maswali yenye majibu sahihi kwa Yorùbá, lakini yasiyo sahihi kwa Kiingereza, ambapo walifafanua Yorùbá kwa usahihi, lakini walitaja sehemu ya Kiingereza kama isiyo sahihi (kulikuwa na maswali 26 katika kategoria hii); (c) maswali yasiyo wazi (maswali 5) ambayo hakukufafanuliwa; (d) majibu yaliyopo katika vipande vingi vya maandishi ambapo walifafanua safu iliyo na vipande vyote. Kulikuwa na hati 456 za Yorùbá ambazo hazijajibu swali; kwa hiyo, tulizifuta. Majibu nane tu yasiyo sahihi ya Kiingereza kati ya 26 yaliyotangulia yamebaki katika seti ya mwisho ya data, na hatukuyarekebisha kwa sababu nyaraka za Kiingereza zilibaki kama ilivyokuwa katika NQ ya awali.

Takwimu. Jedwali 2 lina maelezo ya takwimu za seti ya data.Uchaguzi wetu uliochaguliwa kwa makini una nyaraka 208 za kipekee za Wikipedia ya Yorùbá zenye wastani wa maneno 430, na maswali 358. Ni maswali tu yafananayo kabisa. Nyaraka za Kiingereza na Yorùbá hazilinganiki kwa idadi au urefu, lakini ni hivyo katika mada na uwanja. Majibu hayalingani kwa urefu. Kumbuka kwamba nyaraka za Kiingereza zinazidi nyaraka za Yorùbá hasa kutokana na: (1) matoleo mengi ya mada moja ya Kiingereza yalihesabiwa kama nyaraka tofauti, wakati katika Yorùbá tulichagua toleo moja la hati; na (2) mada nyingi za Kiingereza ambazo zinalingana na mada moja ya Yorùbá, kutokana na rasilimali chache za Yorùbá kwenye Wikipedia. Pia, urefu mfupi wa nyaraka za Yorùbá (ukilinganisha na nyaraka za Kiingereza) ni kutokana na kiasi kidogo cha rasilimali za Yorùbá kwenye Wikipedia.

Ukweli kwamba nyaraka za Kiingereza ni ndefu kuliko zile za Yorùbá hufanya kazi kuwa rahisi kwa Yorùbá, kwa sababu nyaraka ni fupi sana ndani ya mada au eneo moja. Sisi tulitambua sehemu ya nyaraka nne ambazo ni sawa kabisa kwa urefu na mada kwa Kiingereza na Yorùbá, ambayo inatuwezesha kufanya ulinganisho wa haki. Jedwali 3 linaonyesha orodha ya uwanja katika Y-NQ na mfano wa ingizo.

## 3 Majaribio

Baselines Tunatathmini seti yetu ya data kwa GPT-4o (et al., 2024b), o1-mini, na LlaMA-3.1-8b (et al., 2024a), kwa njia hiyo tukifunika mifumo iliyo wazi na iliyofungwa, pamoja na mifumo ya ukubwa tofauti.

p04-01.png

Jedwali 3: Sehemu za Seti ya Data, Maelezo na Mfano wa Ingizo.

p04-02.png

Jedwali 4: Matokeo ya LLM 3 kwa mujibu wa Rouge yaliyohesabiwa kwa seti yote ya maswali.

Kwa kila ingizo la Y-NQ, tunawapa mifumo maagizo yaliyopangwa kama ifuatavyo.

p04-patch01.png

Kuchanganua. Tunatathmini matokeo kwa kulinganisha maandishi yaliyozalishwa na jibu refu la rejea kwa kutumia matoleo kadhaa ya Rouge (Lin, 2004) (Rouge-1, Rouge-2, Rouge-L).

Vipimo vya kiotomatiki. Jedwali 4 linaripoti matokeo yanayoonyesha kwamba Yorùbá imekuwa ikifanya vibaya kuliko Kiingereza (mfano, kupoteza 0.4 katika Rouge-1). Hata hivyo, kazi ya Yorùbá ni rahisi zaidi kwa sababu nyaraka ni fupi zaidi, ambayo ina maana kwamba kujibu swali inakuwa kazi rahisi. Hata kama tutaingiza mfumo huo ili kujibu tu kwa kutegemea hati iliyotolewa katika muktadha, hatuwezi kutupilia mbali wazo la kwamba Kiingereza chaweza kupata matokeo bora zaidi kwa sababu ya kutumia ujuzi wa ndani kutoka kwa mfumo huo.

p04-03.png

Picha ya 1: Athari za Mabamba Yenye Urefu wa Vitabu Vingi vya Kiingereza (juu) na Yorăbá (chini) kwa ajili ya matokeo ya GPT-4

Uchambuzi wa urefu. Utendaji wa modeli hubadilika kulingana na urefu wa hati, kama inavyoonyeshwa katika Kielelezo 1. Seti ya data iligawanywa katika ukubwa sawa wa hati katika kila kikapu cha urefu. Tunaweza kuona kushuka kwa utendaji wakati hati za Yorùbá zinapofikia maneno 1,500, ambayo inaonyesha changamoto ambazo mifumo ya sasa inakabiliwa nazo katika uelewa wa muktadha mrefu wa lugha za rasilimali ndogo.

Hati zinazolingana. Kwa sehemu ndogo ya nyaraka zenye urefu wa kulinganisha kati ya Kiingereza na Yorùbá (nyaraka 4 tu zenye urefu wa zaidi ya maneno 900), utendaji wa Kiingereza unaonyesha pengo kubwa (1.58X-2.56X), tazama Jedwali 5.

Tathmini ya binadamu. Kwa nyaraka zinazolingana, tulifanya tathmini ya binadamu. Msemaji mwenye ujuzi wa lugha mbili za Kiingereza na Yorùbá alipima matokeo ya mifano hiyo. Tathmini ilifanywa kwa kutumia kiwango cha Likert kutoka 1-3, ambapo 3 ni jibu kamili. Kwa wastani, majibu ya Kiingereza katika mifano yote yalipata alama 2.33, wakati majibu ya Yorùbá yalipata alama 2.

Jedwali 6 inawasilisha sampuli kamili na alama zake za binadamu kwa matokeo ya mifumo yote.

p05-01.png

Jedwali 5: Matokeo na tathmini ya binadamu (Hum) kwa nyaraka nne zinazolingana za Kiingereza na Kiyoruba. Nyaraka za Kiingereza zina urefu wa wastani wa maneno 3299 na nyaraka za Kiyoruba zina urefu wa wastani wa maneno 3070.

p06-01.png

Jedwali 6: Mfano wa matokeo ya tathmini ya binadamu kwa mifano yote.

## 4 Hitimisho

Y-NQ ni seti ya data iliyotolewa hivi karibuni inayowezesha kulinganisha ufahamu wa kusoma wa kitabu wazi wa kizalishaji kati ya Kiingereza na Yorùbá. Michango mikuu ya seti yetu ya data ni kuruhusu ulinganisho wa matokeo ya LLM katika kazi ya uelewa wa kusoma kati ya lugha yenye rasilimali nyingi na lugha yenye rasilimali chache, ikionyesha uwezo wa LLM wa kujumlisha maarifa katika kesi hii maalum. Isitoshe, maelezo yetu yalithibitisha tofauti katika usahihi wa makala za Wikipedia katika lugha zote. Hasa, tunatambua majibu yasiyo sahihi ya Kiingereza kwa maudhui mahususi ya lugha ya Yorùbá. Y-NQ inatuwezesha kutathmini jinsi uwezo wa kuelewa kusoma unavyoenea hadi Yorùbá. Y-NQ hailingani kabisa katika jumla yake kati ya lugha.

Kwa kuwa lugha ya Kiyorùbá ina nyaraka fupi kuliko Kiingereza, kazi ya kuelewa kusoma ni rahisi zaidi kwa lugha ya Kiyorùbá. Kwa hiyo, matokeo kwa lugha hii yanapaswa kuwa bora zaidi kuliko Kiingereza ili kutarajia usawa kati ya lugha. Majaribio yetu yanaonyesha kuwa uwezo wa uelewa wa kusoma wa LLM za Kiingereza za sasa hauenei hadi Yorùbá. Y-NQ inapatikana bure.

## Mipaka na masuala ya maadili

Y-NQ ni mdogo katika ukubwa, lugha, na upatikanaji wa uwanja. Ukweli wa kutumia Wikipedia na kupanua seti ya data ya chanzo wazi iliyopo (NQ) unaweza kuwa na faida ya kupata matokeo bora zaidi katika lugha zote mbili kutokana na uchafuzi. Aidha, seti ya data haiwezi kulinganishwa kikamilifu kati ya Kiingereza na Yorùbá, kwa sababu nyaraka na majibu hutofautiana kwa urefu.

majaribio yetu ni mdogo kwa mifano na mita moja kwa moja tathmini, ambayo ni kulipwa kwa njia ya tathmini ndogo-size binadamu. Wafafanuzi walilipwa kiwango cha haki na walitoa idhini ya matumizi ya data walizokuwa wakizifafanua. Wafafanuzi wamejumuishwa kama waandishi wa makala.

## Shukrani

Makala hii ni sehemu ya mradi wa LCM na waandishi wanapenda kushukuru timu nzima ya LCM kwa majadiliano yenye tija.

## Maelezo

1 https://github.com/facebookresearch/stopes

2 toleo la gpt-4o 2024-08-06

3 o1-mini toleo 2024-09-12

4 https://huggingface.co/datasets/facebook/Y-NQ

5 https://github.com/facebookresearch/large_concept_models

## Marejeo

Orevaoghene Ahia, Anuoluwapo Aremu, Diana Abagyan, Hila Gonen, David Ifeoluwa Adelani, Daud Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: NLP resources and models for Yorùbá regional dialects. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 4392–4409, Miami, Florida, USA. Association for Computational Linguistics.

Anuoluwapo Aremu, Jesujoba O. Alabi, Daud Abolade, Nkechinyere F. Aguobi, Shamsuddeen Hassan Muhammad, and David Ifeoluwa Adelani. 2024. Naijarc: A multi-choice reading comprehension dataset for nigerian languages. Preprint, arXiv:2308.09768.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Christopher Clark, Matthew Gardner, Tom Fevry, and Robert Weischedel. 2019. Boolq: Exploring the surprising difficulty of natural yes/no questions. arXiv preprint arXiv:1905.10044.

Paul-Ambroise Duquenne, Holger Schwenk, and Benoît Sagot. 2023. Sonar: Sentence-level multimodal and language-agnostic representations. Preprint, arXiv:2308.11466.

Abhimanyu Dubey et al. 2024a. The llama 3 herd of models. Preprint, arXiv:2407.21783.

OpenAI et al. 2024b. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Mandar Joshi, Eunsol Choi, Daniel Weld, and Luke Zettlemoyer. 2017. Triviaqa: A large scale question-answer dataset for reading comprehension. arXiv preprint arXiv:1705.03551.

Marcus Klang and Pierre Nugues. 2016. Pairing Wikipedia articles across languages. In Proceedings of the Open Knowledge Base and Question Answering Workshop (OKBQA 2016), pages 72–76, Osaka, Japan. The COLING 2016 Organizing Committee.

Tom Kwiatkowski, Jennimaria Palomaki, Olivia Redfield, Michael Collins, Ankur Parikh, Chris Alberti, Danielle Epstein, Illia Polosukhin, Matthew Kelcey, Jacob Devlin, Kenton Lee, Kristina N. Toutanova, Llion Jones, Ming-Wei Chang, Andrew Dai, Jakob Uszkoreit, Quoc Le, and Slav Petrov. 2019. Natural questions: a benchmark for question answering research. Transactions of the Association of Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Odunayo Ogundepo, Tajuddeen Gwadabe, Clara Rivera, Jonathan Clark, Sebastian Ruder, David Adelani, Bonaventure Dossou, Abdou Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Kahira, Shamsuddeen Muhammad, Akintunde Oladipo, Abraham Owodunni, Atnafu Tonja, Iyanuoluwa Shode, Akari Asai, Anuoluwapo Aremu, Ayodele Awokoya, Bernard Opoku, Chiamaka Chukwuneke, Christine Mwase, Clemencia Siro, Stephen Arthur, Tunde Ajayi, Verrah Otiende, Andre Rubungo, Boyd Sinkala, Daniel Ajisafe, Emeka Onwuegbuzia, Falalu Lawan, Ibrahim Ahmad, Jesujoba Alabi, Chinedu Mbonu, Mofetoluwa Adeyemi, Mofya Phiri, Orevaoghene Ahia, Ruqayya Iro, and Sonia Adhiambo. 2023. Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. arXiv preprint arXiv:1606.05250.
