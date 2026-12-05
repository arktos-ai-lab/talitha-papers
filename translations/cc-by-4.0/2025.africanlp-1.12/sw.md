> Machine translation (sw) of "Who Wrote This? Identifying Machine vs Human-Generated Text in Hausa" by Babangida Sani, Aakansha Soy, Sukairaj Hafiz Imam, Ahmad Mustapha, Lukman Jibril Aliyu, Idris Abdulmumin, Ibrahim Said Ahmad, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2025.africanlp-1.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Nani Aliandika Hii? Kutambua Maandishi Yaliyotengenezwa na Mashine dhidi ya Yaliyotengenezwa na Binadamu kwa Lugha ya Hausa

Babangida Sani, Aakansha Soy, Sukairaj Hafiz Imam, Ahmad Mustapha, Lukman Jibril Aliyu, Idris Abdulmumin, Ibrahim Said Ahmad, Shamsuddeen Hassan Muhammad

**Taasisi**  
Babangida Sani1,3, Aakansha Soy1, Sukairaj Hafiz Imam2,3, Ahmad Mustapha1,3,  
Lukman Jibril Aliyu3, Idris Abdulmumin3,4, Ibrahim Said Ahmad2,3,5,  
Shamsuddeen Hassan Muhammad2,3,6  
1Kalinga University, 2Bayero University, Kano, 3HausaNLP  
4DSFSI, University of Pretoria, 5Northeastern University, 6Imperial College London  
correspondence: 

## Muhtasari

Maendeleo ya mifano ya lugha kubwa (LLMs) imewaruhusu kuwa na ujuzi katika kazi mbalimbali, ikiwa ni pamoja na uzalishaji wa maudhui. Hata hivyo, matumizi yao yasiyodhibitiwa yanaweza kusababisha shughuli mbaya kama vile wizi wa maandishi na kuzalisha na kusambaza habari za uongo, hasa kwa lugha zenye rasilimali chache. Detekta nyingi za maandishi zilizotengenezwa na mashine zinazopo zimefunzwa kwa lugha zenye rasilimali nyingi kama vile Kiingereza, Kifaransa, n.k. Katika utafiti huu, tulitengeneza kigunduzi cha kwanza cha kiwango kikubwa ambacho kinaweza kutofautisha kati ya maudhui yaliyotengenezwa na binadamu na maudhui yaliyotengenezwa na mashine katika lugha ya Hausa. Tulikusanya kiotomatiki maandishi kutoka kwenye vyombo saba vya habari vya lugha ya Hausa kwa ajili ya maandishi yaliyotengenezwa na binadamu na mfano wa Gemini-2.0 flash ili kuzalisha moja kwa moja makala zinazolingana za lugha ya Hausa kulingana na vichwa vya habari vilivyotengenezwa na binadamu. Tuliboresha kwa kina mifano minne iliyofunzwa awali yenye mwelekeo wa Afrika (AfriTeVa, AfriBERTa, AfroXLMR, na AfroXLMR-76L) kwenye seti ya data iliyopatikana na kutathmini utendaji wao kwa kutumia vigezo vya usahihi na alama ya F1. AfroXLMR ilipata ufanisi mkubwa zaidi kwa usahihi wa 99.23% na alama ya F1 ya 99.21%, ikionyesha ufanisi wake kwa utambuzi wa maandishi ya Hausa. Seti yetu ya data inapatikana kwa umma ili kuruhusu utafiti zaidi.

## Maneno Muhimu

Modeli Kubwa ya Lugha (LLM), Uchakataji wa Lugha Asilia (NLP), Hausa, Transformer, Gemini, Boresha

## 1 Utangulizi

Hausa iko kati ya lugha za Chadic zinazozungumzwa zaidi, ikiwa ni sehemu ya phylum ya Afroasiatic. Zaidi ya watu milioni 100 wanakadiriwa kuzungumza lugha hiyo, huku wasemaji wengi wakiishi Nigeria Kaskazini na Jamhuri ya Niger, mtawalia (Inuwa-Dutse, 2021). Hata hivyo, kutoka kwa isimu ya kompyuta, inachukuliwa kuwa lugha yenye rasilimali chache, ikiwa na rasilimali zisizotosha kusaidia shughuli zinazohusisha Uchakataji wa Lugha Asilia (NLP; Adam et al. 2023; Muhammad et al. 2023).

Lugha ya Hausa huandikwa kwa herufi za Kilatini (au Boko) na za Kiarabu (au Ajami) (Jaggar, 2006). Herufi za Boko, zilizopo tangu miaka ya 1930, ziliingizwa na utawala wa kikoloni wa Wabriteni, na hutumika katika elimu, serikali, na mawasiliano ya kidijitali. Maandishi ya Ajami, mfumo wa zamani wa uandishi wa lugha ya Kihausa uliokuwepo kabla ya ukoloni, hutumiwa hasa katika uandishi wa kidini, kitamaduni, na usio rasmi. Kwa madhumuni ya kazi yetu, na kwa vile Kihausa huandikwa sana siku hizi, tulikusanya data kiotomatiki na kuzalisha data kulingana na maandishi ya Kilatini.

Mifano mikubwa ya lugha (LLMs) imekuwa ya kawaida na inapatikana kwa urahisi, na kusababisha mlipuko wa maudhui yaliyotengenezwa na mashine katika njia mbalimbali, kama vile habari, vyombo vya habari vya kijamii, majukwaa ya kujibu maswali (QA), elimu, na hata mazingira ya kitaaluma (Wang et al., 2023). Ubora unaofanana na wa binadamu wa maandishi yanayotengenezwa na mifano ya LLM kwa lugha mbalimbali ikiwemo lugha ya Hausa unazidi kuwa bora daima, ukiwaruhusu kutengeneza maudhui mbalimbali. LLM, kwa makusudi au bila kukusudia, zina uwezo wa kutumiwa kuunda na kueneza maudhui yenye madhara au ya kupotosha, kama vile habari za uongo au matamshi ya chuki (Xie et al., 2024), au hata kazi za kitaaluma bandia au za kubuni. Ili kuhakikisha uhalisia, usahihi, na uaminifu wa maudhui, kuna haja ya vigunduzi vya maandishi yanayozalishwa na mashine. Utafiti mkubwa umefanyika ili kutofautisha kati ya maandishi yaliyotengenezwa na mashine (MGTs) na maandishi yaliyotengenezwa na binadamu (HGTs), hasa kwa kutumia mbinu za mfano (Wang et al., 2023; Alshammari, 2024; Ji et al., 2024).

Katika tafiti zilizopo, (i) mkazo umekuwa hasa kwenye lugha zenye rasilimali nyingi kama Kiingereza; (ii) hakuna vifaa vya kuaminika vya kugundua maandishi ya binadamu dhidi ya maandishi yaliyotengenezwa na AI katika lugha ya Hausa; (iii) ni vigumu kuhakikisha ukweli wa maudhui, hasa kwa lugha zenye rasilimali chache kama Hausa (Ji et al., 2024). Lengo letu, kwa hivyo, ni kuendeleza kigunduzi cha kiotomatiki ili kuainisha maandishi yaliyotengenezwa na binadamu na maandishi yaliyotengenezwa na mashine kwa lugha ya Hausa, yaliyolenga katika uwanja wa habari, na hivyo kujaza pengo hili. Yafuatayo ni michango yetu:

Sisi ni wa kwanza kutengeneza kigunduzi cha Kihausa chenye uwezo wa kutofautisha HGT na MGT katika Kihausa. Tunaamini kuwa itasaidia katika kuhakikisha uhalisia wa maudhui katika mawasiliano ya kidijitali, vyuo vikuu, na kupunguza habari za uongo.

Tumekusanya seti ya data inayojumuisha data zilizotengenezwa na binadamu kwa kukusanya kiotomatiki kutoka tovuti saba za habari za Hausa na data zilizotengenezwa na mashine kwa kutumia Gemini, kushughulikia ukosefu wa data za ubora wa juu katika eneo hilo.

Kwa kuzingatia lugha ya Kihausa, tunachangia katika uwezo unaopanuka wa NLP kwa lugha zenye rasilimali chache.

Rasilimali zetu zote zitakuwa wazi ili kuhamasisha utafiti wa baadaye katika lugha ya Hausa.

## 2 Kazi Zinazohusiana

## 2.1 Ugunduzi wa MGTs kabla ya ChatGPT

Radford et al. (2019) walitoa wasiwasi kuhusu matumizi ya maandishi yaliyotengenezwa na mashine kwa madhumuni mabaya kama vile spam, habari za uongo, udanganyifu, na habari potofu. Kifaa cha GLTR (Giant Language Model Test Room) (Gehrmann et al., 2019), kilichotolewa Juni 2019, ni mfumo wa chanzo wazi wa kugundua maandishi yaliyozalishwa na GPT-2 kwa kutumia mbinu za takwimu za msingi. Baadaye mwaka huo, OpenAI iliboresha mfano wa Roberta (Liu et al., 2019) kwa kuanzisha kigunduzi maalum cha GPT-2 (Radford et al., 2019). Maendeleo mengine makubwa yalikuwa mfumo wa GROVER (Zellers et al., 2019), ambao unaweza kuzalisha na kutambua habari za uongo. Pamoja na makala 5,000 za kujitengenezea na maudhui mengi ya habari halisi, GROVER ilipata usahihi wa kugundua wa asilimia 92, ikizidi mifano kama Plug and Play Language Model (PPLM) (Dathathri et al., 2019) na BERT (Devlin et al., 2019). Utafiti mwingine wa Ippolito et al. (2019) unachunguza ugunduzi wa maandishi yaliyotengenezwa na mashine (MGTs) kutoka GPT-2 kwa mikakati ya dekodi kama vile top-k, untruncated random sampling, na nucleus sampling katika Kiingereza. Waligundua kuwa BERT iliyoboreshwa ilikuwa bora lakini ilikuwa na uwezo duni wa ujumlishaji katika mikakati tofauti, huku viainishi vya kiotomatiki vilivyofanya vizuri zaidi kuliko binadamu, ambao walipanga vibaya maandishi ya AI zaidi ya 30% ya wakati. AraGPT-2 (Antoun et al., 2020) ilianzisha mfano wa kwanza wa lugha ya Kiarabu ya hali ya juu ambayo inasaidia katika kutofautisha maandishi ya Kiarabu yaliyoandikwa na binadamu na yaliyotengenezwa na mashine.

## 2.2 Ugunduzi wa MGTs baada ya ChatGPT

Kuanzishwa kwa ChatGPT mwishoni mwa 2022 na baadaye mifano ya mfululizo kama GPT-4, Gemini, Claude, Llama, DeepSeek, nk, kumesababisha changamoto mpya kwani maandishi yaliyotengenezwa na mashine (MGTs) yanaiga mitindo ya kuandika ya binadamu kwa ufanisi zaidi kuliko hapo awali. Hii inazua wasiwasi na hitaji la mifumo ya utambuzi kutofautisha kati ya HGTs na MGTs katika nyanja tofauti, kama vile taaluma, ili kukomesha wizi wa kitaaluma. Katika mwaka wa 2024, utafiti wa Jawaid et al. (2024) unawasilisha mbinu ya mfumo kwa kutambua kati ya HWTs na MGTs kwa kutumia mchanganyiko wa mifano ya kujifunza kwa kina, mifano ya maandishi inayotegemea sifa, na mifano ya kujifunza kwa mashine. Vilevile, Xie et al. (2024) walitumia mifano nane ya jadi ya kujifunza kwa mashine na kuunganisha uchambuzi wa takwimu, mifumo ya lugha, uchambuzi wa hisia na ukaguzi wa ukweli kama vigezo vya kutofautisha kati ya maudhui yaliyotengenezwa na binadamu na yaliyotengenezwa na mashine katika seti tatu tofauti za data. Katika utafiti mwingine, Mitrović et al. (2023) inachunguza utambuzi wa maandishi mafupi yaliyotengenezwa na ChatGPT kwa kutumia DistilBERT na kifaa cha kutambua kinachotegemea perplexity kwenye maoni ya mtandaoni, ikitengeneza seti tatu za data: zilizoandikwa na binadamu, zilizotengenezwa na ChatGPT, na zilizoandikwa upya kwa maneno mengine na ChatGPT. DistilBERT ilifikia usahihi wa 98% kwenye maandishi asilia yaliyotengenezwa na AI lakini 79% tu kwenye maandishi yaliyobadilishwa, ikionyesha changamoto ya kugundua maandishi yaliyoandikwa upya na AI.

## 3 Mbinu

## 3.1 Seti za Data

Tulitumia maandishi yaliyotengenezwa na binadamu (HGTs) na maandishi yaliyotengenezwa na mashine (MTGTs) kwa lugha ya Hausa katika uwanja wa habari. Tulikusanya HGTs 2,586 kutoka vituo saba tofauti vya habari za ndani na za kimataifa na kutengeneza kiasi sawa cha maandishi kwa MGTs kwa kutumia mfumo wa Gemini-2.0-flash wa chanzo kilichofungwa. Tuliunganisha seti za data hizo na kufanyiza faili moja na kuunda safu ya chanzo ili kuainisha kama maandishi ni HGT au MGT kisha tukachanganya data bila mpangilio kwa ajili ya mafunzo na tathmini yenye ufanisi. Jedwali 1 linaonyesha sampuli zilizochaguliwa kutoka kwenye seti yetu ya data ya HGT na MGT iliyotumika katika majaribio, na Jedwali 2 linatoa maelezo kuhusu muundo wa seti yetu ya data kwa mujibu wa idadi ya sentensi, maneno, na maneno yasiyorudiwa.

p03-01.png

Picha 1: Muhtasari wa ukusanyaji wa data wa mchakato kwa maandishi yaliyotengenezwa na binadamu.

Data Iliyotengenezwa na Binadamu Data iliyotengenezwa na binadamu ilitolewa kutoka tovuti saba tofauti za vyombo vya habari vya mtandaoni vya ndani na kimataifa vilivyoandikwa kwa lugha ya Kihausa kupitia ukusanyaji wa kiotomatiki wa data kutoka wavuti (web scraping), ikapangwa katika vichwa vya habari na maudhui. Hapo awali, tulikusanya makala 3,700 za habari; na baada ya kuchuja kiotomatiki maandishi yasiyotakikana, tulifanyia usindikaji wa awali seti ya data ili kuondoa safu zenye maudhui tupu, na hivyo kupunguza makala za habari hadi 2,586 hasa. Picha 1 inaonyesha muhtasari wa mchakato wa ukusanyaji wa data wa mnyororo kwa data zilizotengenezwa na binadamu.

Data Zilizotengenezwa na Mashine Kwa maandishi yaliyotengenezwa na mashine, tumetumia mfano wa Gemini-2.0 flash, kupitia Google AI Studio, kuunda moja kwa moja makala za habari za Kihausa zinazolingana kulingana na kila kichwa cha habari katika maandishi yaliyotengenezwa na binadamu. Seti ya data inajumuisha vichwa vya habari, maudhui, na hesabu ya maneno kwa kila makala ili urefu wa maandishi ya makala iliyotengenezwa uwe karibu au sawa na ule wa makala halisi. Ili kutokeza makala zilizoundwa kwa mashine, tulishughulikia seti ya data katika mafungu ya 10 na kukagua kama maandishi ya mashine yalikuwepo na tukaanzisha thamani zilizokosekana mahali ilipohitajika. Kwa kila kundi, mfano ulizalisha makala kamili kutoka kwenye vichwa vya habari, na baada ya kila kundi, maendeleo yalihifadhiwa ili kutopoteza data, na kuchelewa kwa sekunde 10 kuliongezwa kati ya makundi ili kuepuka kuvuka vikomo vya matumizi ya API. Mchakato huu wa kurudia uliendelea hadi makala zilizotengenezwa na mashine ziliundwa kwa vichwa vyote.

## Usindikaji wa Data

Takwimu zilizokusanywa, hasa takwimu zilizotengenezwa na binadamu, zilikuwa na kelele nyingi, zikiwa na nakala rudufu nyingi, maudhui ya Kiingereza, na alama zingine za lugha ya markup. Zaidi ya hayo, safu fulani katika data iliyotengenezwa ilitoa ujumbe wa hitilafu, wakati nyingine zilijumuisha kichwa cha habari ambacho kilihitaji usafi. Tulitambua na kuondoa maudhui yote yasiyotakikana, ikiwa ni pamoja na URL, katika seti zote mbili za data kabla ya kuziunganisha katika faili moja ili kuhakikisha mafunzo bora ya mfano wetu wa ugunduzi.

Uchambuzi wa Kategoria za Habari Ili kupata mtazamo wazi zaidi wa seti yetu ya data, tulifanya uchambuzi wa jinsi makala zinavyosambazwa katika kategoria tofauti za habari. Lengo lilikuwa kuona jinsi maudhui yanavyosambazwa kwa kuzingatia makundi kama vile siasa, afya, michezo, biashara, burudani, dini, na teknolojia. Jedwali 3 linaonyesha usambazaji wa makala ya habari katika maeneo tofauti ya seti ya data.

Seti ya data inatawaliwa na maudhui ya kisiasa, ambayo yanafanya zaidi ya nusu, 53.5% ya jumla ya makala. Makundi kama vile afya, 10.4% na michezo, 9.7% yana uwakilishi wa wastani, huku biashara, 8.8%, burudani, 7.9%, dini, 5.2%, na teknolojia, 4.5% ikiwa na uwakilishi mdogo zaidi katika seti ya data.

Mgawanyo wa Data na Kupunguza Uchafuzi Ili kuhakikisha tathmini imara, tuligawanya seti ya data katika seti za mafunzo (80%), uthibitishaji (10%), na jaribio (10%), bila mwingiliano wa kichwa cha habari kati ya migawanyiko. Kila kichwa cha habari (pamoja na makala zake zilizotengenezwa na binadamu na mashine) kilikundiwa na kugawiwa katika mgawanyiko mmoja ili kuepuka uchafuzi. Hii inahakikisha kuwa mfumo haupati mada zinazofanana maana kati ya awamu za mafunzo na tathmini. Seti ya data inajumuisha sampuli 5172 (2586 zilizotengenezwa na binadamu na 2586 zilizotengenezwa na mashine), zinazolingana na vichwa vya habari 2586 tofauti. Hivi viligawanywa kuwa vichwa vya habari 2068 (sampuli 4136) kwa ajili ya mafunzo, vichwa vya habari 258 (sampuli 516) kwa ajili ya uthibitishaji, na vichwa vya habari 260 (sampuli 520) kwa ajili ya jaribio.

## 4 Mpangilio wa majaribio

Kwa majaribio yetu, tulitumia mifano minne ya lugha iliyofunzwa awali ya Transformer inayozingatia Afrika: mitatu ya lugha nyingi na moja ya lugha moja. Mifano hii ilichaguliwa kutokana na uboreshaji wao wa awali kwa lugha za Afrika, ikiwa ni pamoja na Hausa. Mifano hiyo ni AfriTeVa (Jude Ogundepo et al., 2022), AfroXLMR-76L (Adelani et al., 2023), AfroXLMR (Alabi et al., 2022), na AfriBERTa (Ogueji et al., 2021), kwa mtiririko huo. Kila mfano wa lugha uliofunzwa awali uliboreshwa kwenye seti yetu ya data iliyoundwa kwa kuufunza hadi epoka 3. Mifano iliborewa kwa kutumia AdamW, kwa kiwango cha kujifunza cha 1e-5, ukubwa wa kundi wa 8, na urefu wa juu wa mlolongo wa 512, na tathmini ilifanywa baada ya kila epoki. Jedwali 4 linaonyesha mchanganyiko wa vigezo vya juu vilivyotumika kufunza mifano minne. Majaribio yalifanywa kwa kutumia PyTorch na Hugging Face Transformers. Baada ya kukamilika, kila mfano ulioboreshwa na kitenganishi cha tokeni ulihifadhiwa na kupakiwa kwenye Hugging Face Hub.

p04-01.png

Jedwali 1: Mifano ya data kutoka kwenye seti yetu ya data ya Kihausa iliyotengenezwa na Binadamu na Mashine

p04-02.png

Jedwali 2: Takwimu za seti ya data iliyotumika katika utambuzi wa maandishi ya mashine ya Hausa.

p04-03.png

Jedwali 3: Usambazaji wa makala ya habari katika subdomains tofauti.

## 5 Matokeo na Mjadala

## 5.1 Matokeo

Jedwali 5 linaonyesha utendaji wa mifano iliyoboreshwa. Utendaji mzuri wa mifano hii unaonyesha uwezo wao wa kutofautisha kati ya maandishi ya habari yaliyoandikwa kwa lugha ya Hausa yaliyotengenezwa na mashine na yale yaliyotengenezwa na binadamu. Sambamba na matokeo katika kazi nyingi za mkondo wa chini, AfroXLMR ilifanya vizuri zaidi, ikiwa na usahihi wa 0.9923 na alama ya F1 ya 0.9921. Hii imefuatiwa na AfriTeVa na AfriBERTa zenye usahihi wa 0.9884 na 0.9807 na alama ya F1 ya 0.9881 na 0.9805, mtawalia, wakati AfroXLMR-76L ilikuwa na utendaji wa chini zaidi na usahihi wa 0.9672 na alama ya F1 ya 0.9674. Hata hivyo, utendaji wa jumla unaonyesha kwamba mifano yote iliyoundwa ina uwezo mkubwa wa kugundua maandishi ambayo yanazalishwa moja kwa moja kutoka kwa makala za habari zilizoandikwa na binadamu.

p05-01.png

Jedwali 4: Vigezo hiper vilivyotumika kwa mafunzo ya mifumo ya lugha iliyofunzwa awali.

## 5.2 Mjadala

Matokeo ya majaribio yetu yanaonyesha ufanisi wa mifano ya lugha iliyofunzwa awali katika kutambua kati ya maandishi yaliyotengenezwa na binadamu (HGTs) na maandishi yaliyotengenezwa na mashine (MGTs) katika lugha ya Hausa. AfroXLMR, ulikuwa mfano bora zaidi, ulipata usahihi wa 99.23% kwenye seti ya majaribio na alama ya F1 ya 99.21%, ikionyesha ufanisi wake katika kutambua asili ya maandishi na upotoshaji mdogo. Hii inapendekeza kwamba mifano ya lugha iliyofunzwa awali kwa lugha nyingi na kuboreshwa kwa ajili ya lugha za Afrika inaweza kuboreshwa kwa ufanisi kwa ajili ya kazi za lugha yenye rasilimali chache kama vile utambuzi wa MGT. Kulinganisha na mifano mitatu mingine, AfriTeVa, AfriBERTa, na AfroXLMR-76L walionyesha viwango tofauti vya utendaji. AfriTeVa ulifikia usahihi wa 98.84% kwenye seti ya majaribio, ikifuatiwa na AfriBERTa yenye usahihi wa 98.07% kwenye seti ya majaribio na mwisho AfroXLMR-76L ulifikia usahihi wa chini zaidi wa 96.72% kwenye seti ya majaribio. Tofauti hii inaweza kutokana na usanifu wa mfano, data ya mafunzo ya awali, na mbinu za uboreshaji.

## 6 Hitimisho na Kazi za Baadaye

Katika makala hii, tulianzisha juhudi kubwa ya kwanza ya kuendeleza kigunduzi kinachoweza kutofautisha kati ya maandishi yaliyotengenezwa na binadamu (HGT) na maandishi yaliyotengenezwa na mashine (MGT) katika lugha ya Hausa. Utafiti huu una sehemu kuu mbili. Kwanza, tulitengeneza seti ya data inayojumuisha yale yaliyotengenezwa na binadamu na yale yaliyotengenezwa na mashine. Kisha, tulikuza na kutathmini vigunduzi hivyo kwa kuboresha mifano minne ya lugha iliyofunzwa awali inayojikita Afrika kwenye seti ya data. Mifano hizo ni AfriTeVa, AfriBERTa, AfroXLMR, na AfroXLMR-76L. Tulifunza mifano hiyo mara nyingi ili kuboresha haipaparamita na kuimarisha utendaji. Matokeo ya majaribio yalionyesha ufanisi wa mifano iliyopendekezwa, na AfroXLMR ikishinda mifano mingine, ikifikia usahihi wa 99.23% na alama ya F1 ya 99.21%.

p05-02.png

Jedwali 5: Matokeo na utendaji wa mifano iliyoboreshwa. Mfano wenye utendaji bora umeangaziwa kwa herufi nzito.

Utafiti huu haujaendeleza tu utambuzi wa maandishi yaliyotengenezwa na binadamu na maandishi yaliyotengenezwa na mashine katika lugha yenye rasilimali chache kama Hausa, bali pia unaonyesha kuwa mifano ya lugha nyingi iliyoboreshwa kwa ajili ya lugha za Afrika inaweza kubadilishwa kwa ufanisi kwa ajili ya kutambua maandishi yaliyotengenezwa na mashine katika lugha zenye rasilimali chache. Msaada wa lugha zenye rasilimali chini unaboresha endelevu katika mifano mbalimbali mikubwa ya lugha (LLMs). Kwa matokeo hayo, utambuzi wenye ufanisi ni muhimu ili kuzuia usambazaji wa habari potofu na uongo, ambazo mara nyingi zinawezeshwa na mifano hii. Tunatarajia kuwa utafiti huu utatoa tathmini kamili ya uwezo wa utambuzi na kuimarisha mazungumzo ya elimu yanayoendelea kuhusu kutambua maudhui yaliyotengenezwa na mifano ya lugha hasa katika lugha ambazo hazipati huduma ya kutosha.

Kwa utafiti wa siku zijazo, tunalenga kupanua seti ya data ili kufunika nyanja mbalimbali zaidi ya makala za habari kama vile machapisho ya mitandao ya kijamii, uandishi wa kitaaluma, na vitabu, pamoja na kuongeza ukubwa wa seti ya data kwa ujumuishaji bora wa mfano. Pili, tunakusudia kuunda mifumo ya ugunduzi wa wakati halisi kwa ajili ya matumizi kwenye majukwaa ya kidijitali ili kusaidia kupunguza kuenea kwa taarifa zisizo sahihi zinazoendeshwa na AI. Tatu, kuchunguza matumizi ya GPT na mifano mingine mikubwa ya lugha katika kutambua maandishi ya Hausa yaliyotengenezwa na mashine. Kwa kutumia mifano hii, yenye maarifa ya kiwango cha juu cha lugha na muktadha, usahihi wa utambuzi ungeweza kuimarishwa. Hatimaye, ili kupanua uwezo wa kugundua kwa lugha zingine za Afrika zenye rasilimali chache, utafiti wa baadaye unaweza kuchunguza ujifunzaji wa kuhamisha lugha.

## 7 Mapungufu

Utafiti wetu pia una vikwazo vingine. Kwanza, tulilenga kwenye eneo moja tu wakati wa kuunda seti yetu ya data, ambayo ni makala za habari. Mafunzo yalipunguzwa hadi epoki tatu, na ukubwa mdogo wa kundi wa 8 katika mifano yote, jambo ambalo linaweza kuathiri utendaji wa mifano hiyo. Kikwazo kingine ni kwamba maandishi yaliyotengenezwa na mashine yalifanywa kwa kutumia mfumo wa Gemini-2.0-flash pekee. Ingawa mfano huu una ufanisi mkubwa, kutegemea chanzo kimoja pekee kunaweza kupunguza utofauti wa mtindo wa maandishi yaliyozalishwa.

## Shukrani

Tunashukuru jamii ya HausaNLP kwa ukarimu wa kutoa upatikanaji wa toleo la Google Colab GPU Premium, kwa kiasi kikubwa kuboresha ufanisi wa mafunzo ya mfano wetu na kusaidia utafiti huu.

## Maelezo

1 https://github.com/TheBangis/hausa_corpus

## Marejeo

Fatima Muhammad Adam, Abubakar Yakubu Zandam, and Isa Inuwa-Dutse. 2023. Detection of offensive and threatening online content in a low resource language. arXiv preprint arXiv:2311.10541.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O Alabi, Yanke Mao, Haonan Gao, and Annie En-Shiun Lee. 2023. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. arXiv preprint arXiv:2309.07445.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hamed Alshammari. 2024. AI-Generated Text Detector for Arabic Language. Ph.D. thesis, University of Bridgeport.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2020. Aragpt2: Pre-trained transformer for arabic language generation. arXiv preprint arXiv:2012.15520.

Sumanth Dathathri, Andrea Madotto, Janice Lan, Jane Hung, Eric Frank, Piero Molino, Jason Yosinski, and

Rosanne Liu. 2019. Plug and play language models: A simple approach to controlled text generation. arXiv preprint arXiv:1912.02164.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 conference of the North American chapter of the association for computational linguistics: human language technologies, volume 1 (long and short papers), pages 4171–4186.

Sebastian Gehrmann, Hendrik Strobelt, and Alexander M Rush. 2019. Gltr: Statistical detection and visualization of generated text. arXiv preprint arXiv:1906.04043.

Isa Inuwa-Dutse. 2021. The first large scale collection of diverse hausa language datasets. arXiv preprint arXiv:2102.06991.

Daphne Ippolito, Daniel Duckworth, Chris Callison-Burch, and Douglas Eck. 2019. Automatic detection of generated text is easiest when humans are fooled. arXiv preprint arXiv:1911.00650.

P J Jaggar. 2006. Hausa. Elsevier Ltd, pages 222–225.

Urwah Jawaid, Rudra Roy, Pritam Pal, Srijani Debnath, Dipankar Das, and Sivaji Bandyopadhyay. 2024. Human vs machine: An automated machine-generated text detection approach. In Proceedings of the 21st International Conference on Natural Language Processing (ICON), pages 215–223.

Jiazhou Ji, Ruizhe Li, Shujun Li, Jie Guo, Weidong Qiu, Zheng Huang, Chiyu Chen, Xiaoyu Jiang, and Xinru Lu. 2024. Detecting machine-generated texts: Not just" ai vs humans" and explainability is complicated. arXiv preprint arXiv:2406.18259.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692.

Sandra Mitrović, Davide Andreoletti, and Omran Ayoub. 2023. Chatgpt or human? detect and explain. explaining decisions of machine learning model for detecting short chatgpt-generated text. arXiv preprint arXiv:2301.13852.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Yuxia Wang, Jonibek Mansurov, Petar Ivanov, Jinyan Su, Artem Shelmanov, Akim Tsvigun, Chenxi Whitehouse, Osama Mohammed Afzal, Tarek Mahmoud, Toru Sasaki, et al. 2023. M4: Multi-generator, multi-domain, and multi-lingual black-box machine-generated text detection. arXiv preprint arXiv:2305.14902.

Yaqi Xie, Anjali Rawal, Yujing Cen, Dixuan Zhao, Sunil K Narang, and Shanu Sushmita. 2024. Mugc: Machine generated versus user generated content detection. arXiv preprint arXiv:2403.19725.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending against neural fake news. Advances in neural information processing systems, 32.
