> Machine translation (sw) of "What Happens When Small Is Made Smaller? Exploring the Impact of Compression on Small Data Pretrained Language Models" by Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole, https://arxiv.org/abs/2404.04759, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NINI KINATOKEA WAKATI NDOGO INAFANYWA NDOGO ZAIDI? KUCHUNGUZA ATHARI YA UKANDAMIZAJI KWA MIUNDO YA LUGHA ILIYOFUNZWA KWA DATA NDOGO

Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole

**Taasisi**  
Busayo Awobade ∗,  
Mardiyyah Oduwole ∗,  
Steven Kolawole∗  
ML Collective  


## MUHTASARI

Mbinu za kukandamiza zimekuwa muhimu katika kuendeleza kujifunza kwa mashine kwa kuruhusu mafunzo ya ufanisi na usambazaji wa mifano ya lugha ya kiwango kikubwa. Hata hivyo, mbinu hizi zimepokea umakini mdogo katika muktadha wa mifano ya lugha yenye rasilimali chache, ambayo hufunzwa kwa kiasi kidogo zaidi cha data na chini ya vikwazo vya kikokotoo, hali inayojulikana kama "mfinyo wa rasilimali chache maradufu." Makala hii inachunguza ufanisi wa pruning, knowledge distillation, na quantization kwenye modeli ya lugha yenye rasilimali chache na data ndogo, AfriBERTa. Kupitia msururu wa majaribio, tunatathmini athari za ukandamizaji kwenye utendaji katika vipimo kadhaa zaidi ya usahihi. Utafiti wetu unatoa ushahidi kwamba mbinu za ukandamizaji huboresha kwa kiasi kikubwa ufanisi wa matumizi ya rasilimali na ufanisi katika matokeo wa modeli za lugha za data ndogo, ukithibitisha kwamba imani zinazotawala kuhusu athari za ukandamizaji kwenye modeli kubwa zenye vigezo vingi ni kweli kwa modeli zenye vigezo vichache na data ndogo.

## 1 UTANGULIZI

Mojawapo ya mambo magumu zaidi katika kufanya kazi kwa kutumia modeli kubwa za lugha (LLMs) ni utata wake wa kimahesabu (Zhang et al., 2021). Kwa vigezo vya 340M, hata modeli kubwa ya BERT haiwezi kutumika kwenye vifaa vya kiwango cha chini vyenye uwezo mdogo wa kikokotoo (Treviso et al., 2022). Mabadiliko kadhaa ya usanifu ili kufanya modeli ya BERT iwe na ufanisi zaidi yamefanyika (Jiao et al., 2019; Sanh et al., 2019; Lan et al., 2019). Hata hivyo, ili kufikia utendaji wa kutosha kwenye kazi za mkondo wa chini, LLMs zinahitaji korasi kubwa za mafunzo (mabilioni ya vipashio msingi), ambazo hazipatikani kwa lugha nyingi za Afrika (Nekoto et al., 2020). Kuondolewa kwa lugha za Kiafrika katika awamu ya mafunzo ya awali ya LLMs kunasababisha utendaji mdogo katika lugha hizi, na kufanya kazi za NLP kuwa ngumu (Kreutzer et al., 2022). Ahia et al. (2021) waliita hali hii "mfumo wa vikwazo viwili vya rasilimali chache" kuelezea kuwepo kwa pamoja kwa vikwazo vya data na ukokotoaji kwenye rasilimali. Hii ni mazingira maarufu ya NLP kwa lugha za rasilimali ndogo, ingawa mabadiliko ya utendaji hayajachunguzwa vya kutosha.

Moja ya majaribio yenye matumaini zaidi ya kupunguza uwepo mdogo wa lugha za Afrika zenye rasilimali ndogo katika mafunzo ya modeli ni uundaji wa AfriBERTa, modeli ya kwanza ya lugha nyingi iliyofundishwa kikamilifu na kutoka mwanzo kwenye lugha za Afrika kwa kutumia < 1GB ya data. AfriBERTa (Ogueji et al., 2021) inashinda modeli shindani kama mBERT (Devlin et al., 2019) na XLM-R (Conneau et al., 2020) katika kazi za uainishaji wa maandishi na NER. Badala ya kutegemea lugha zenye rasilimali nyingi kwa ajili ya kuhamisha mafunzo, AfriBERTa inachukua faida ya ulinganifu wa lugha kati ya lugha kutoka mazingira yenye rasilimali chache ili kutoa matokeo yenye matumaini, jambo ambalo ni muhimu katika kuamua uendelevu wa modeli za lugha zilizofundishwa kwenye seti ndogo za data. Hata hivyo, ikiwa na vigezo 126M, modeli ya AfriBERTa-large bado haiwezi kutumika kwa uwekaji kwenye vifaa vya hali ya chini visivyo na uwezo wa kutosha wa kikokotoo. Zaidi ya hayo, kidogo kinajulikana kuhusu uwezo wa modeli ya data ndogo, inayolenga rasilimali chache kama AfriBERTa, kujumlisha kwa lugha ambazo hazijaonekana kabla, ikizingatiwa ukubwa wake mdogo, na uwezo wake wa kuwa "ndogo" zaidi kwa matumizi bora na watumiaji wenye vikwazo vya rasilimali.

Utafiti huu unajaribu kuziba pengo kati ya modeli ya lugha nyingi yenye rasilimali chache, data ndogo, na utendaji wa juu na modeli yenye ufanisi wa hali ya juu, inayoweza kutumika kwa watumiaji wa double-bind. Matokeo yetu ya majaribio yanaonyesha kuwa upogoaji unafanikisha upunguzaji wa ≈ 60% katika ukubwa wa modeli kwa kushuka kidogo tu katika utendaji. Zaidi ya hayo, majaribio ya ujumuishaji yanaonyesha matokeo tofauti, ambapo lugha fulani zinaishinda modeli zenye msongamano hata kwa kukata matawi kwa kiasi kikubwa. Distillation inafikia viwango vya ukandamizaji kati ya 22% na 33% kwa utendaji unaolinganishwa. Zaidi ya hayo, quantization inapunguza ukubwa wa modeli kwa 64.08%, muda wa makisio kwa 52.3%, na hata kushinda modeli ya msingi katika alama ya F1 kwa lugha fulani. Michango yetu inashughulikia maswali yafuatayo:

1. Je, tunaweza kujenga modeli ndogo kiasi gani ya data ndogo kwa kutumia mfumo wa knowledge distillation?

2. Ni ipi mipaka ya ufanisi na ujanibishaji wa upogoaji kwenye modeli ya data ndogo?

3. Ni upunguzaji gani bora tunaweza kufikia katika ukubwa na ucheleweshaji kwa kutumia quantization?

Kazi zinazohusiana: Iliyoanzishwa kwanza na Hinton et al. (2015), Sanh et al. (2019) ilionyesha utendaji sawa kwenye kazi za mkondo wa chini kwa kutumia modeli za lugha ndogo zilizozoezwa kimbele kwa kutumia distillation, ambayo ni ya haraka zaidi wakati wa makisio na inafaa kwa vifaa vya ukingoni. Jiao et al. (2019) walipendekeza mbinu maalum ya distillation ya Transformer, wakitumia mfumo wa kujifunza wa hatua mbili wenye distillation ya jumla na ya kazi maalum kwa kutumia BERT. Han et al. (2015) alianzisha upya upogoaji wa kisasa kama "upogoaji wa mtandao." na mwangaza uliongezeka huku Frankle & Carbin (2019) wakipendekeza kuwepo kwa mitandao ndogo ndani ya mtandao mnene wa neva ambao unalingana au kuzidi utendaji wa mfano mnene—ulioitwa "tiketi za kushinda." Yu et al. (2019) na Renda et al. (2020) pia walipata tiketi za kushinda mapema katika mafunzo kwa Transformers na LSTMs. Chen et al. (2020) na Prasanna et al. (2020) pia walichunguza mitandao ndogo inayoweza kufundishwa katika mifano ya BERT iliyofundishwa hapo awali, kutafuta mitandao ndogo inayolingana kwa asilimia 40 hadi 90 katika programu mbalimbali. Li et al. (2020) walionyesha kwamba kukandamiza sana modeli kubwa kulisababisha usahihi wa juu kuliko kukandamiza kidogo modeli ndogo. Bai et al. (2022) pia walianzisha quantization baada ya mafunzo kwa mifano ya lugha, wakipunguza muda wa mafunzo, kumbukumbu, na matumizi ya data, huku Wang et al. (2022) wakipata ukandamizaji wa 16× kwa kufanya quantization ya miundo ya msingi ya Transformer hadi 4-bit na kutumia 50% ya sparsity ya kimuundo ya kina. Zaidi ya hayo, Xiao et al. (2022) waliwezesha quantization ya uzani wa 8-bit na ya uamilishaji wa 8-bit kwa modeli kubwa za lugha, wakishughulikia vichache vya uamilishaji, na Dettmers et al. (2022) walitumia LLM.int8() kwenye Transformer zenye uzani wa 16 au 32-bit kwa makisio ya papo hapo kwa kutumia quantization ya kivekta na utenganishaji wa usahihi mchanganyiko. Kwa kadiri tujuavyo, kazi yetu ni ya kwanza kuchunguza ufanisi wa mbinu hizi katika mazingira ya rasilimali chache yenye hali ya double-bind.

## 2 MBINU

Sehemu hii inaeleza kwa kina mipangilio yetu ya majaribio kwa mbinu za ukandamizaji tulizotumia kutathmini ufanisi katika mfano wetu uliofunzwa awali wa data ndogo tuliochagua. Maelezo zaidi kuhusu mpangilio wetu wa mafunzo yanapatikana katika Kiambatisho A, na mipangilio yote inabaki thabiti kwa majaribio yetu yote.

Data Tunatumia korasi ya AfriBERTa kwa distillation; inajumuisha lugha 11 za Afrika. Tunatumia seti ya data ya MasakhaNER (Adelani et al., 2021), seti ya data ya Utambuzi wa Huluki Zenye Majina ambayo inajumuisha lugha 10 za Afrika, kwa ajili ya tathmini ya kukandamiza kazi maalum.

Mafunzo ya Modeli Utafiti huu unatumia modeli za AfriBERTa, Base na Large, ambazo zinategemea usanifu wa XLM-R. Kwa mikakati tofauti ya ukandamizaji tunayochunguza, tunatumia ama toleo kubwa au toleo la msingi, au vyote viwili, kwa ajili ya utafiti wetu. Matokeo ya mwisho yalikokotolewa wastani kutoka kwa mbio tatu za mafunzo kwa kutumia vianzio tofauti vya mafunzo kwa matokeo yote yaliyoripotiwa. Tunaona mkengeuko sanifu na mgawanyo usio na maana kati ya matokeo ya mbegu tofauti.

Tathmini ya Kazi Tathmini ya miundo iliyobanwa katika utafiti huu inalenga kazi ya NER kutokana na umuhimu wake mkubwa katika matumizi ya kimatendo kama vile kujibu maswali na uchimbaji wa taarifa (Tjong Kim Sang & De Meulder, 2003). Tunatumia alama ya F1 kama kipimo chetu kuu cha tathmini, na seti ya data ya tathmini ni seti ya data ya MasakhaNER (Adelani et al., 2021).

Jedwali 1: Matokeo ya wastani kwa modeli zilizoyeyushwa kwenye kazi ya NER katika lugha 10. Toleo bora la mwanafunzi kwa kila mwalimu limeangaziwa, na toleo bora kwa kila mkakati limepigwa mstari.

p03-01.png

## 2.1 TATHMINI YA UFANISI

Distillation Tunatumia mbinu za distillation zisizotegemea kazi na zinazolenga kazi mahususi kwenye vibadala vya msingi na vikubwa vya modeli ya AfriBERTa. Tunafanya distillation ya maarifa kutoka kwa modeli ya AfriBERTa iliyofunzwa awali hadi kwenye modeli ndogo zaidi kwa ajili ya distillation isiyo na kazi maalum na kuzitathmini kwa kazi ya mkondo wa chini ya NER. Kwa distillation mahususi ya kazi, tunadistil maarifa kutoka kwa modeli iliyofanyiwa fine-tuning kwa ajili ya kazi ya NER downstream hadi kwenye modeli ndogo.

Majaribio yetu ya upogoaji katika viwango mbalimbali vya ufinyu yanaanzia asilimia 10 hadi 95. Tunakata matawi ya modeli kabla, baada, na wakati wa uboreshaji ili kuchunguza athari za kukata matawi katika kila awamu ya mchakato wa mafunzo. Pia tunachunguza ufanisi wa kikokotozi wa modeli zilizokatwa kwa kupima muda wao wa makisio kwenye data ya majaribio katika viwango vyote vya upungufu. Zaidi ya hayo, tunatathmini uwezo wa ujumla wa modeli zilizopogolewa kwa kuziboresha na kuzijaribu kwenye data za nje ya usambazaji (OOD). Tunalinganisha utendaji wa mifano iliyopogolewa na mfano mnene asilia ili kutathmini ushawishi wowote wa upogoaji kwenye uhamishaji wa maarifa kati ya lugha na kiwango cha uwezo wa mfano wa kujumlisha, kwa kutumia seti ya data ya MasakhaNER 2.0 (Adelani et al., 2022) na MSRA NER (Feng et al., 2006).

Quantization Tunachunguza athari za quantization kwenye modeli kubwa ya AfriBERTa, ambayo imefanyiwa fine-tuning kwa ajili ya kazi za utambuzi wa huluki zenye majina (NER). Utafiti wetu unatumia mbinu mbili za quantization. Ya kwanza ni mbinu ya LLM.int8(), ambayo inabadilisha kwa usawa uzito wa mfano, uanzishaji, na mitambo ya makini kuwa katika muundo wa nambari kamili ya biti 8 (int8). Njia ya pili ni quantization inayobadilika, ambayo hubadilisha uzito wa tabaka za mstari kutoka nukta-elea hadi aina za data kamili wakati wa utekelezaji na kufanya quantization ya tabaka za uamilishaji wakati wa makisio yanayotegemea CPU.

Jedwali 2: Ulinganisho wa matokeo ya NER kati ya walimu na wanafunzi bora. Alama zilizopigiwa mstari ni matukio ambapo modeli iliyoyeyushwa ilifanya vizuri kuliko modeli yoyote ya mwalimu.

p03-02.png

## 3 MATOKEO NA MJADALA

## 3.1 KWA KIASI GANI TUNAWEZA KUFANYA MODELI HIZI ZA LUGHA ZIWE NDOGO?

Kwa kutumia mbinu zetu za distillation, tunafikia upunguzaji wa hadi 31% huku tukidumisha matokeo yanayoshindana, na kupungua kwa utendaji wa 7% tu kwa modeli yetu yenye utendaji mdogo na kushuka kwa 1.9% tu ikilinganishwa na modeli bora ya AfriBERTa katika upunguzaji wa 22%, kama ilivyonyeshwa kwenye jedwali 2. Tunagundua tofauti ndogo tu kati ya utendaji wa walimu na wanafunzi katika lugha nyingine. Pia tunaona mfano wa mwanafunzi aliyeelimishwa na mwalimu mkubwa kushinda mwalimu wa msingi katika lugha maalum. Zaidi ya hayo, modeli zetu zisizo na kazi maalum zinashinda modeli za kazi maalum kwa suala la alama ya F1, lakini kwa tofauti ndogo sana.

p04-01.png

p04-02.png

Kielelezo 1: Upogoaji kabla dhidi ya baada ya uboreshaji modeli: Alama ya F1 ya modeli zilizopunguzwa, wastani katika lugha zote. (a) Upogoaji kabla ya uboreshaji modeli (b) Upogoaji baada ya uboreshaji modeli

## 3.2 IPI NI MWALIMU BORA: BASE DHIDI YA KUBWA?

Ingawa kuna kushuka kwa utendaji wa takriban 1.9% kutoka kwenye msingi wa AfriBERTa-large, tunagundua kuwa mfano wa AfriBERTa-large ulitengeneza mwanafunzi aliyepata alama bora zaidi. Hata hivyo, mwanafunzi aliyefanya vizuri zaidi kwa mfano wa msingi alionyesha tu kupungua kwa utendaji wa asilimia 1.3 kati ya alama za awali za mfano wa msingi na alama za mwanafunzi (angalia Jedwali 2). Kulingana na matokeo, mfano wa msingi ni bora zaidi kwa kiasi cha kulinganisha katika kufundisha sehemu kubwa ya maarifa yake kwa wanafunzi wake, ingawa mfano mkubwa zaidi hutengeneza mwanafunzi bora zaidi kwa ujumla. Zaidi ya hayo, kadiri uwiano wa kichwa cha makini na tabaka unavyopungua, wanafunzi wanaofundishwa kwa kutumia mfano wa msingi wanafikia wale waliofundishwa na mfano mkubwa zaidi bila tofauti inayoonekana katika utendaji, kama inavyoonekana katika Jedwali 1. Matokeo yetu yanapendekeza kuwa mfano uliochaguliwa wa mwalimu unaathiri kwa kiasi kikubwa utendaji wa mifano ya wanafunzi.

## 3.3 JE, UPOGOAJI KABLA NA BAADA YA UBORESHAJI UNAATHIRI VIPI UTENDAJI WA MODELI?

Kama inavyoonekana katika Kielelezo 1, matokeo yetu yanaonyesha kwamba kukata kabla ya uboreshaji kunazalisha utendaji thabiti kwa kiasi na modeli mnene hadi kiwango cha sparsity cha 60%. Hata hivyo, juu ya kizingiti hiki, utendaji wa modeli unapungua polepole. Hata hivyo, bado lina ushindani hata kwa ufinyu wa asilimia 80, likiwa na wastani wa alama F1 ya zaidi ya asilimia 70 (majedwali na chati za kina katika Nyongeza D.1). Hata hivyo, wakati uboreshaji unafanywa kabla ya kukata matawi, matokeo yetu yanaonyesha kuwa utendaji wa modeli unabaki imara sawa na, na hata kuzidi, utendaji wa modeli yenye msongamano hadi kiwango cha uchache cha asilimia 50. Hata hivyo, kiwango cha uchache kinapoongezeka, hasa kuanzia uchache wa asilimia 70, tunapata kuzorota kwa kasi kwa utendaji. Inafaa kutajwa kwamba mbinu zote mbili zina faida na hasara. Kukata kabla ya uboreshaji kunasababisha utendaji thabiti na unaotabirika zaidi katika viwango vikubwa vya utupu, na kuifanya kuwa mbadala unaowezekana kwa matumizi yanayohitaji viwango vikubwa vya utupu. Kwa upande mwingine, kukata baada ya uboreshaji kunaweza kuboresha sana utendaji wa modeli katika viwango vya chini vya uchache, na kuifanya kuwa mbinu bora kwa maombi ambayo yanasisitiza usahihi wa juu.

## 3.4 KUCHUNGUZA MIPAKA YA KUKATA KWA AJILI YA MODELI ZILIZOFUNZWA KABLA KWA DATA NDOGO

Katika uchunguzi wetu (angalia Kiambatisho D.1), tunaona kuwa licha ya vikwazo vya seti ya data ya mafunzo ya AfriBERTa na muundo wake, tunapata utendaji thabiti hadi 50% na 60% ya utupu. Kwa kushangaza, lugha fulani hudumisha kiwango cha wastani cha utendaji hata kwa uchache wa 95%, ikionyesha kuwa modeli huenda ikawa na kiwango fulani cha uthabiti dhidi ya upogoaji. Hata hivyo, tunaona kupungua kwa kiasi kikubwa cha utendaji kwa lugha kadhaa, kama vile Yoruba na Luganda, katika kiwango hiki. Hii inaweza kuwa kwa sababu ya sifa maalum za lugha hizi, kama vile utata mkubwa wa viambishi na asili ya utupu wa seti zao za data, ambazo zinaweza kuzifanya ziwe na uwezekano mkubwa wa kuharibika kutokana na kukata. Ili kuthibitisha uthabiti wa matokeo yetu, pia tulichunguza uhamishaji kati ya lugha kwenye AfriBERTa kwa kutumia upogoaji, kama ilivyoelezwa kwa kina katika Kiambatisho D.2. Ingawa matokeo yetu yanaonyesha kuwa kukata kwa nguvu kunawezekana kwa mifano iliyofundishwa kwa data ndogo, ni muhimu pia kuzingatia sifa za kipekee za kila lugha na seti ya data wakati wa kuhesabu kiwango bora cha upungufu kwa ajili ya kukata.

Jedwali 3: Alama za F1 kwa Lugha na Mbinu za Quantization.

p05-01.png

Jedwali 4: Ulinganisho wa Muda wa Makisio (ms) kwa Mbinu za Quantization na modeli ya msingi.

p05-02.png

## 3.5 UPOGOAJI UNAATHIRI VIPI UJUMLAJI WA NJE YA KIKOA?

Matokeo yetu (Kielelezo 7) yanaonyesha kwamba upogoaji unaweza kuathiri kwa manufaa ujumlisho wa OOD kwa baadhi ya lugha, ilhali kwa zingine, manufaa ni madogo. Kwa ajabu, kwa lugha nyingi, ikiwemo Kiswahili, utendaji wa mifano iliyokatwa matawi unabaki kuwa thabiti au unazidi ule wa mfano asilia wenye msongamano hadi kiwango cha utupu cha 60%, na ≈ 90% kwa Kiswahili. Hata hivyo, kwa lugha kama vile Yoruba, ambayo inaonyesha kiwango cha juu cha utata wa lugha, utendaji ni mdogo hata kwa mfano mnene, na alama ya F1 ya karibu 60%, ikionyesha changamoto ya kukandamiza mifano na miundo tata ya lugha.

## 3.6 UFANISI KATIKA MATOKEO WA QUANTIZATION KWA UFANISI WA MATUMIZI YA RASILIMALI WA MODELI

Matokeo yetu, kama inavyoonekana kwenye Jedwali 3, yanaonyesha kuwa mbinu ya quantization ya LLM.int8() kwa ujumla ilifanya vizuri zaidi kuliko mbinu ya dynamic quantization katika lugha zote, ikiwa na wastani wa kushuka kwa alama ya F1 ya asilimia 4.7 tu. Zaidi ya hayo, matokeo yetu yanapendekeza kwamba kwa baadhi ya lugha, kama vile Kiswahili, Luganda, na Hausa, LLM.int8() inaweza kuwa bora kuliko modeli mnene asilia.

Ukubwa wa modeli ulipungua kwa viwango tofauti katika lugha mbalimbali, huku quantization ya nguvu ikisababisha upungufu wa 42.44% na LLM.int8() ikisababisha upungufu wa 64.08%. Hakuna suluhisho moja linalofaa kwa wote linapokuja suala la quantization. Utendaji wa modeli za quantization unategemea mambo mbalimbali, kama vile lugha, aina ya data inayoshughulikiwa, na mbinu ya quantization iliyobadilishwa.

Jedwali 4 linaonyesha kwamba quantization inaweza kupunguza kwa kiasi kikubwa muda wa makisio kwa lugha zote. Kwa mfano, katika kesi ya lugha ya Kiamhari, quantization inaweza kusababisha kupungua kwa 50% katika muda wa makisio ikilinganishwa na modeli ya msingi. Vilevile, kwa Kihausa na Kiswahili, quantization ilisababisha kupungua kwa 35% na 40% kwa muda wa makisio, mtawalia. Kupungua kwa wastani wa 40.9% kwa quantization ya nguvu na 52.3% kwa LLM.int8() kuligunduliwa. Matokeo haya yanaashiria kwamba quantization inaboresha kwa ufanisi mifano midogo iliyofunzwa awali kwa data kwa ajili ya kusambazwa kwenye vifaa vyenye rasilimali chache.

## 4 HITIMISHO NA KAZI ZA BAADAYE

Utafiti huu unachunguza ufanisi wa upogoaji, distillation ya maarifa, na quantization kwenye modeli ya lugha ya data ndogo, AfriBERTa, iliyofunzwa kwenye lugha zenye rasilimali chache. Matokeo yetu yanaonyesha kwamba mbinu za kubana zinaweza kuboresha kwa kiasi kikubwa ufanisi wa matumizi ya rasilimali na ufanisi katika matokeo wa modeli za lugha zenye data ndogo. Pia, tunatambua umuhimu wa kusawazisha kichwa cha umakini na tabaka zilizofichwa tunapotumia distillation ya maarifa kufinya modeli ndogo za lugha zenye data chache. Vilevile, majaribio zaidi na tofauti tofauti za mikakati ya quantization hutoa matokeo yanayofanana na modeli za awali. Utafiti wetu unasawazisha usawa wa ufanisi-na-usahihi na uwezo wa ujumuishaji wa modeli za lugha za data ndogo zilizobanwa.

Hata hivyo, ubunifu wa kazi yetu uko katika kutumia mbinu zilizopo za kukandamiza kwa mazingira ya chini ya rasilimali. Hatuleti mbinu au mikabala mipya bali tunarekebisha na kutathmini mbinu zilizopo. Zaidi ya hayo, ingawa NER ni kazi muhimu ya NLP, lengo la kazi ya siku zijazo ni kuchunguza uwezekano wa matumizi ya matokeo yetu kwa kazi nyingine za NLP.

## SHUKRANI

Tunasema asante jamii ya ML Collective kwa msaada mkubwa wa kompyuta, pamoja na majadiliano yanayofaa, mawazo, na maoni kuhusu majaribio.

## Maelezo

∗ Waandishi hawa walichangia kwa usawa katika kazi hii.

1 https://www.bbc.co.uk/ws/languages (scraped up to January 17, 2021)

## MAREJEO

D. Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, S. Muhammad, Chris C. Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, J. Alabi, Seid Muhie Yimam, Tajuddeen R. Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, V. Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin P. Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, C. Chukwuneke, N. Odu, Eric Peter Wairagala, S. Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane Mboup, D. Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima Diop, A. Diallo, Adewale Akinfaderin, T. Marengereke, and Salomey Osei. Masakhaner: Named entity recognition for african languages. ArXiv, abs/2103.11811, 2021.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391, 2022.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316–3333, 2021.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Haoli Bai, Lu Hou, Lifeng Shang, Xin Jiang, Irwin King, and Michael R Lyu. Towards efficient post-training quantization of pre-trained language models. Advances in Neural Information Processing Systems, 35:1405–1418, 2022.

Tianlong Chen, Jonathan Frankle, Shiyu Chang, Sijia Liu, Yang Zhang, Zhangyang Wang, and Michael Carbin. The lottery ticket hypothesis for pre-trained bert networks. In Advances in Neural Information Processing Systems, volume 33, pp. 15834–15846, 2020. URL https://proceedings.neurips.cc/paper/2020/hash/b6af2c9703f203a2794be03d443af2e3-Abstract.html.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Édouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, 2020.

Tim Dettmers, Mike Lewis, Younes Belkada, and Luke Zettlemoyer. Llm. int8 (): 8-bit matrix multiplication for transformers at scale. arXiv preprint arXiv:2208.07339, 2022.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://aclanthology.org/N19-1423.

David M Eberhard, Gary F Simons, and Charles D Fennig. Ethnologue: languages of the world. dallas, texas: Sil international. Online version: http://www. ethnologue. com, 22, 2019.

Yuanyong Feng, Le Sun, and Yuanhua Lv. Chinese word segmentation and named entity recognition based on conditional random fields models. In Proceedings of the Fifth SIGHAN Workshop on Chinese Language Processing, pp. 181–184, 2006.

Jonathan Frankle and Michael Carbin. The lottery ticket hypothesis: Finding sparse, trainable neural networks. In International Conference on Learning Representations, 2019.

Song Han, Huizi Mao, and William J. Dally. Deep compression: Compressing deep neural network with pruning, trained quantization and huffman coding. arXiv: Computer Vision and Pattern Recognition, 2015.

Geoffrey E. Hinton, Oriol Vinyals, and Jeffrey Dean. Distilling the knowledge in a neural network. ArXiv, abs/1503.02531, 2015.

Xiaoqi Jiao, Yichun Yin, Lifeng Shang, Xin Jiang, Xiao Chen, Linlin Li, Fang Wang, and Qun Liu. Tinybert: Distilling bert for natural language understanding. In Findings, 2019.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. CoRR, abs/1412.6980, 2014.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72, January 2022. ISSN 2307-387X. doi: 10.1162/tacl_a_00447. URL https://direct.mit.edu/tacl/article/doi/10.1162/tacl_a_00447/109285/Quality-at-a-Glance-An-Audit-of-Web-Crawled.

Zhenzhong Lan, Mingda Chen, Sebastian Goodman, Kevin Gimpel, Piyush Sharma, and Radu Soricut. ALBERT: A Lite BERT for Self-supervised Learning of Language Representations. April 2019. URL https://openreview.net/forum?id=H1eA7AEtvS&utm_campaign=The%20Batch&utm_source=hs_email&utm_medium=email&_hsenc=p2ANqtz-_QwAkpWYd5cbmMTX5gb9_GYEBsWkI_vi0WyIti1i3vzXI7Qw0zTGiLe6VfcuW-v15PRAlZ.

Zhuohan Li, Eric Wallace, Sheng Shen, Kevin Lin, Kurt Keutzer, Dan Klein, and Joey Gonzalez. Train big, then compress: Rethinking model size for efficient training and inference of transformers. In International Conference on machine learning, pp. 5958–5968. PMLR, 2020.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, et al. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.mrl-1.11.

Sumanth Prasanna, Anna Rogers, and Anna Rumshisky. When bert plays the lottery, all tickets are winning. arXiv preprint arXiv:2005.00561v2, May 2020. URL https://arxiv.org/abs/2005.00561v2.

Alaa Renda, Jonathan Frankle, and Michael Carbin. Comparing rewinding and fine-tuning in neural network pruning. arXiv preprint arXiv:2003.02389v1, 2020.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. ArXiv, abs/1910.01108, 2019.

Erik F Tjong Kim Sang and Fien De Meulder. Introduction to the conll-2003 shared task: language-independent named entity recognition. In Proceedings of the seventh conference on Natural language learning at HLT-NAACL 2003-Volume 4, pp. 142–147, 2003.

Marcelo Treviso, Tao Ji, Jung-uk Lee, Betty van Aken, Qingyun Cao, Marius R Ciosici, Meni Hassid, Kenneth Heafield, Simon Hooker, Pedro Henrique Martins, André FT Martins, Peter Milder, Colin Raffel, Edmund Simpson, Noam Slonim, Niranjan Balasubramanian, Leon Derczynski, and Roy Schwartz. Efficient methods for natural language processing: A survey. arXiv preprint arXiv:2209.00099, 2022. doi: 10.48550/arXiv.2209.00099.

Naigang Wang, Chi-Chun Charlie Liu, Swagath Venkataramani, Sanchari Sen, Chia-Yu Chen, Kaoutar El Maghraoui, Vijayalakshmi Viji Srinivasan, and Leland Chang. Deep compression of pre-trained transformer models. Advances in Neural Information Processing Systems, 35:14140–14154, 2022.

Guangxuan Xiao, Ji Lin, Mickael Seznec, Julien Demouth, and Song Han. Smoothquant: Accurate and efficient post-training quantization for large language models. arXiv preprint arXiv:2211.10438, 2022.

Haonan Yu, Sergey Edunov, Yuandong Tian, and Ari S Morcos. Playing the lottery with rewards and multiple languages: lottery tickets in rl and nlp. arXiv preprint arXiv:1906.02768, 2019.

Yian Zhang, Alex Warstadt, Xiaocheng Li, and Samuel R. Bowman. When Do You Need Billions of Words of Pretraining Data? In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 1112–1125, Online, 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.90. URL https://aclanthology.org/2021.acl-long.90.

## USANIDI WA MAFUNZO

## A.1 DATA

Korasi ya AfriBERTa ni seti ya data yenye lugha nyingi inayojumuisha lugha 11 za Afrika. Data ilitokana hasa na habari za BBC na Common Crawl Corpus (Conneau et al., 2020). Ingawa ni ndogo kiasi kwa ukubwa wa GB 0.91, iliundwa mahsusi kuwasilisha jaribio la kwanza la aina yake la kufunza modeli ya lugha ya lugha nyingi kwa kutumia lugha zenye rasilimali chache pekee. Jedwali 5 linaonyesha habari maalum za lugha na maelezo ya tokeni.

Seti ya data ya MasakhaNER (Adelani et al., 2021) hutumika kwa ajili ya ukandamizaji na tathmini mahususi wa kazi. Ni seti ya data ya utambuzi wa huluki zenye majina inayojumuisha huluki za PER, ORG, LOC, na DATE zilizofafanuliwa kwa lugha 10 za Afrika. Ilitumika kutathmini mfano wa awali wa AfriBERTa. Lugha zilizomo katika seti ya data ni Kiamhari, Kihausa, Kiigbo, Kinyarwanda, Kiganda, Kijaluo, Pijini ya Nigeria, Kiswahili, Kiwolofu, na Kiyoruba. Jedwali 7 linafupisha maelezo ya seti ya data, ikiwa ni pamoja na lugha zilizojumuishwa katika seti ya data.

Jedwali 5: Korasi ya AfriBERTa (Ogueji et al., 2021): Ukubwa wa kila lugha katika seti ya data inayofunika idadi ya sentensi, vipashio msingi, na ukubwa wa diski isiyo na msongamano.

p09-01.png

Jedwali 6: Maelezo ya muundo wa mfano kwa AfriBERTa-base na AfriBERTa-large.

p09-02.png

## A.2 UCHAKATAJI WA DATA

Sawa na hatua ya awali ya uchakataji kwa modeli ya AfriBERTa (Ogueji et al., 2021), tunatumia kigawanyaji cha AfriBERTa. Pia twaondoa mistari iliyo tupu au yenye alama za uakifishaji tu ili kuhakikisha kwamba seti ya data ni safi na ina maandiko yenye maana. Pia tunatekeleza kizuizi cha urefu wa chini kwa kuhifadhi sentensi zenye zaidi ya vipashio msingi 11. Hatua hii inasaidia kuchuja sentensi fupi ambazo huenda hazitoi muktadha wa kutosha ili mfumo ujifunze kwa ufanisi. Zaidi ya hayo, tunachukua hatua za usindikaji wa awali muhimu kwa utendaji wa mfano wa AfriBERTa na DistilBERT (Sanh et al., 2019). Tunatumia korasi yote ya mafunzo ya awali kwa sababu tayari ni kiasi kidogo cha data chenye ukubwa wa GB 1.

## A.3 NER

Imetolewa kutoka kwa usanidi wa jaribio la AfriBERTa kiwango cha ujifunzaji: 5e-5 urefu wa juu wa mfuatano: 164 ukubwa wa kundi: 16 idadi ya epoka:50

Tokenizer: 'afriberta original tokenizer' (Ogueji et al., 2021) optimizer: Adam (Kingma & Ba, 2014) training seeds: [1, 3, 5]

## B DISTILLATION

Tunafanya majaribio kwa kutumia mbinu za distillation zisizo na lengo maalum la kazi na zile zenye lengo maalum la kazi, kwenye toleo la msingi na toleo kubwa la modeli ya AfriBERTa.

Distillation Isiyotegemea Kazi Distillation isiyotegemea kazi inahusisha kufanya distillation ya modeli kubwa ya lugha iliyofunzwa awali kuwa modeli ndogo ambayo haijaboreshwa kwa kazi yoyote maalum ya mkondo wa chini. Maarifa kutoka kwa modeli ya mwalimu yalitumika kufunza awali modeli ya mwanafunzi ambayo kisha inarekebishwa zaidi kwenye kazi ya mkondo wa chini, katika kesi yetu hapa, kazi ya mkondo wa chini ya NER.

Distillation Maalum kwa Kazi Modeli ya mwalimu ambayo tayari ilikuwa imefanyiwa fine-tuning ilitumiwa kufundisha modeli ya mwanafunzi ambayo tayari ilikuwa imefanyiwa distillation kwenye kazi ya downstream. Distillation mahususi ya kazi inahusisha kuboresha modeli iliyofunzwa awali kwenye kazi lengwa na kutumia distillation kuhamisha maarifa kutoka kwa modeli iliyoboreshwa hadi kwenye modeli ya mwanafunzi iliyofunzwa awali ambayo tayari imepitiwa distillation.

Jedwali 7: Takwimu za seti za data za MasakhaNER Adelani et al. (2021) zikijumuisha chanzo chake, idadi ya sentensi katika kila mgawanyiko, idadi ya wawekaji maoni, na idadi ya entiti za kila aina ya lebo, zikiunganishwa na taarifa kuhusu lugha, familia, idadi ya wazungumzaji (Eberhard et al., 2019), na maeneo ya Afrika. Imechukuliwa kutoka (Adelani et al., 2021)

p10-01.png

## B.0.1 KAZI ISIYO TEGEMEA AINA MAALUM

Imetolewa kutoka kwenye jotoridi ya HuggingFace distillation: [2, 3, 6]

## B.0.2 KAZI MAALUM

Ilirekebishwa kutoka TextBrewer.

jotoridi: 8

## C MATOKEO YA ZIADA NA MAREJELEO YA DISTILLATION

Tazama jedwali 1 na vielelezo 3 na 4 kwa marejeo.

## D UPOGOAJI

Kupogoa kwa ukubwa usio na muundo kunahusisha kuweka maski ya jozi, M, ambayo huamua ni uzito gani katika mtandao unaopogolewa kulingana na ukubwa wake ikilinganishwa na kizingiti cha kupogoa, t. Hasa, tunafafanua kinyago cha jozi M kama:

p10-02.png

ambapo W<sub>i,j</sub> ni uzito katika nafasi (i, j) kwenye matriksi ya uzito, na t ni kizingiti kinachobainishwa na kiwango cha uchache kinachotakikana.

## D.1 WASTANI WA UTENDAJI KABLA NA BAADA YA UBORESHAJI

Sehemu hii inaelezea kwa kina alama za utendaji wa kazi zote za lugha katika viwango vyote vya uchache, kabla na baada ya uboreshaji. Angalia Jedwali 8 na 9 na Vielelezo 5 na 6 kwa marejeleo.

## D.2 ATHARI YA UPOGAJI KWENYE UHAMISHO KATI YA LUGHA

Sehemu hii inachambua athari za upogoaji kwenye uwezo wa kuhamisha mafunzo kati ya lugha wa modeli ya AfriBERTa.

Kujifunza kwa mifano michache Ili kutathmini ufanisi wa modeli ya AfriBERTa katika kunasa utata wa lugha katika lugha "zisizojulikana", tuliifanyia uboreshaji kwa lugha mbili za Afrika zenye rasilimali chache - Fon na Bambara - kutoka MasakhaNER 2.0. Matokeo yanaonyesha kuwa utendaji wakati wa kukata baada ya uboreshaji ulikuwa sawa na utendaji wa lugha zinazojulikana. Hata hivyo, tuligundua kuwa muda wa inferensi uliongezeka mara 2 hadi 3 ya muda wa kawaida wa inferensi, na utendaji ulipungua kwa kasi kutoka asilimia 70 ya utupu chini. Uchunguzi huu unaonyesha kwamba mfumo wa AfriBERTa unaweza kufaidika na mifanano na uhusiano wa lugha zinazoshiriki maeneo ya kijiografia.

Jedwali la 8: Upogoaji kabla ya Urekebishaji: Vipimo vya utendaji vya kila lugha katika viwango vyote vya uchache

p11-01.png

p12-01.png

Jedwali la 9: Upogoaji baada ya Uboreshaji: Vipimo vya utendaji vya kila lugha katika viwango vyote vya uchache

p13-01.png

p14-01.png

Kielelezo 2: Chati ya alama za F1 kwa modeli bora za wanafunzi na modeli za walimu katika kila lugha katika kazi ya NER.

p15-01.png

Kielelezo 3: Utendaji (alama ya F1) wakati wa distillation isiyozingatia kazi na inayozingatia kazi mahususi katika lugha mbalimbali katika kazi ya NER. (a) Isiyozingatia kazi (b) Inayozingatia kazi mahususi

p15-02.png

Uhamisho wa maarifa kutoka kwa lugha zenye rasilimali chini hadi zenye rasilimali nyingi Matokeo yeto yanaonyesha kuwa AfriBERTa inatumia mfanano na uhusiano wa lugha zinazoshiriki maeneo ya kijiografia (Ogueji et al., 2021). Ili kujaribu dhana hii, tulifanya kazi ya matumizi kwenye lugha yenye rasilimali nyingi, Kichina, kutoka kwa seti ya data ya MSRA NER (Feng et al., 2006). Kwa kushangaza, AfriBERTa ilifanya vizuri sana, ikimaanisha kuwa uhamishaji kati ya lugha unawezekana hata kati ya lugha zisizo na uhusiano unaojulikana. Hata hivyo, muda wa inferensi ni takriban mara nne (sekunde 5–7) ya muda wa kawaida unaochukua kufanya inferensi kwenye data ya lugha inayozoeleka.

p16-01.png

p16-02.png

Kielelezo 4: Ulinganisho wa utendaji kati ya wanafunzi na walimu (distillation). (c) Mwalimu wa msingi vs Wanafunzi (d) Mwalimu mkubwa vs Wanafunzi

p16-03.png

Kielelezo 5: Upogoaji kabla dhidi ya baada ya uboreshaji modeli: Alama za F1 zilizokokotwa wastani katika utendaji wa kila lugha. (a) Upogoaji kabla ya uboreshaji modeli (b) Upogoaji baada ya uboreshaji modeli

p16-04.png

p16-05.png

Kielelezo 6: Ulinganisho wa jinsi Kiwango cha Uchache na Makundi ya Lugha vinavyoathiri Muda wa Makisio. (a) Muda wa Makisio kuhusiana na Kiwango cha Uchache (b) Muda wa Makisio kuhusiana na Makundi ya Lugha

Ujifunzaji bila mfano wa awali Tulichunguza zaidi uwezo wa AfriBERTa wa kuhamisha maarifa bila mfano wa awali kwenye lugha ambayo haijaonekana kabla katika viwango tofauti vya uchache. Matokeo yetu yanaonyesha kuwa alama za F1 kati ya 40% na 60% bado zina ushindani na majaribio ya MasakhaNER 2.0 ya zero-shot kwenye Afro-XLMR (Alabi et al., 2022), hata kwa uchache wa 50%. Kutabiri kwa lugha mpya kutoka kwa mifano iliyofundishwa kwa lugha kutoka kwenye eneo la kijiografia lile lile inaonekana kufanya kazi kwa ujasiri zaidi bila mafunzo, inayolingana na matokeo ya majaribio ya MasakhaNER 2.0 (Adelani et al., 2022). Hata hivyo, tuliona kushuka kwa kiasi kikubwa kwa utendaji katika kiwango cha uchache wa 70%, ikionyesha kuwa upogoaji huenda usifae kwa ujifunzaji wa zero-shot katika mazingira ya rasilimali chache zaidi ya kizingiti fulani.

p17-01.png

p17-02.png

Kielelezo 7: Ujumlishaji wa OOD: Utendaji unasalia thabiti na miundo minene hadi kufikia 50% ya ufinyu. (a) Wastani wa alama za F1 za lugha katika viwango vya ufinyu (b) Usambazaji wa alama za F1 za lugha katika viwango vya ufinyu

## D.3 ATHARI YA KUKATA KWA MUDA WA MAKISIO

Athari ya upogoaji kwenye muda wa makisio ni sehemu muhimu ya utafiti wetu, na tuligundua kwamba kiwango cha ufinyu kinapoongezeka, muda wa makisio hupungua kwa dhahiri. Hata hivyo, uchunguzi wetu katika Kielelezo 6 ulionyesha tofauti kubwa za muda wa makisio, ambazo zinaweza kuhusiana na vigezo vingine isipokuwa kiwango cha upogoaji chenyewe. Matokeo yetu yanaonyesha kwamba sifa maalum za lugha zinaweza kuwa na athari kubwa kwa muda wa makisio, kwa sababu viashiria vya utendaji havikuonyesha uhusiano wa kweli na muda wa makisio. Uchunguzi zaidi unahitajika kuchunguza vipengele maalum vya lugha vinavyoathiri muda wa makisio na kuweka thamani bora za uchache kwa kila lugha, ikizingatiwa viashiria vya utendaji na muda wa makisio.
