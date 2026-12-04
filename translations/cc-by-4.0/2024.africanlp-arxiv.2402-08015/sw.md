> Machine translation (sw) of "Walia-LLM: Enhancing Amharic-LLaMA by Integrating Task-Specific and Generative Datasets" by Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, Seid Muhie Yimam, https://arxiv.org/abs/2402.08015, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Walia-LLM: Kuboresha Amharic-LLaMA kwa Kuunganisha Seti za Data za Kazi Maalum na za Uzalishaji

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, Seid Muhie Yimam

**Taasisi**  
Israel Abebe Azime 1, Atnafu Lambebo Tonja 2,3, Tadesse Destaw Belay 2, Mitiku Yohannes Fuge 4,  
Aman Kassahun Wassie4, Eyasu Shiferaw Jada, Yonas Chanie5, Walelign Tewabe Sewunetie 6,  
Seid Muhie Yimam7  
∀ Masakhane NLP, ∀ Ethio NLP,1 Saarland University, Germany,,2 Instituto Politécnico Nacional, Mexico,3 Lelapa AI,4 AIMS  
5Carnegie Mellon University,6 Debre Markos University, 7Universität Hamburg, Germany

## Muhtasari

Mifano mikubwa ya lugha (LLMs) imepata umakini mwingi katika utafiti wa usindikaji wa lugha asilia (NLP) kwa sababu ya utendaji wao wa kipekee katika kuelewa na kuzalisha lugha za binadamu. Hata hivyo, lugha za hali ya chini zimeachwa nyuma kwa sababu ya kukosekana kwa rasilimali. Katika kazi hii, tunalenga kuboresha mfano wa LLAMA-2-Amharic kwa kuunganisha seti za data maalum za kazi na za uzalishaji ili kuboresha utendaji wa mfano wa lugha kwa ajili ya Amharic. Tunakusanya seti ya data ya maagizo ya Kiamhari kwa ajili ya uboreshaji na tunaboresha modeli ya LLAMA-2-Amharic. Modeli iliyorekebishwa kwa kina inaonyesha matokeo yenye matumaini katika kazi mbalimbali za NLP. Pia tunachunguza ufanisi wa seti za data za maagizo zilizotafsiriwa ikilinganishwa na seti ya data tuliyotengeneza. Mfumo wetu wa uundaji wa seti ya data, pamoja na seti za data za maagizo, modeli zilizofundishwa, na matokeo ya tathmini, umetolewa kwa umma ili kuhamasisha utafiti katika modeli maalum za lugha.

## 1 Utangulizi

Mifano mikubwa ya lugha (LLMs) kama vile mfululizo wa GPT (Brown et al., 2020), LLAMA-2 (Touvron et al., 2023), Phi2 (Javaheripi et al., 2023), Mistral (Jiang et al., 2023), Mixtral (Jiang et al., 2024), PaLM (Chowdhery et al., 2023), Gemini (Team et al., 2023), BLOOM (Workshop et al., 2022), zimeonyesha utendaji wa kipekee katika kuelewa na kuzalisha lugha ya binadamu, kuonyesha aina ya uwezo kutoka kwa ufahamu wa lugha ya msingi hadi uzalishaji wa maandishi tata.

LLAMA-2 (Touvron et al., 2023), familia ya mifano ya lugha kubwa iliyofunzwa na iliyoboreshwa (LLMs), ilionyesha utendaji wa kuvutia katika kazi nyingi, hasa katika mwingiliano wa mazungumzo. Licha ya mafanikio haya, mafunzo ya awali ya LLAMA-2 yanasaidia idadi ndogo ya lugha, ambayo haijumuishi lugha zenye rasilimali chache kama vile Kiamhariki. Hii hufanya kubadilisha LLMs kwa lugha za rasilimali za chini ambazo hazijajumuishwa kuwa changamoto kubwa.

Kupitisha LLM hizi kwa lugha za ndani kunahitaji utayarishaji wa seti ya data ya maagizo yenye ubora. Kiamhari ni mojawapo ya lugha za Kisemiti chini ya familia ya lugha ya Kiafroasia inayozungumzwa nchini Ethiopia ikiwa na zaidi ya wasemaji milioni 57. Kuna seti nyingi za data maalum kwa ajili ya Kiamhari (Tonja et al., 2023) ikilinganishwa na lugha nyingine za Ethiopia. Makala hii inalenga kuboresha mfano wa LLAMA-2-Amharic (Andersland, 2024) na seti za data zenye ubora ambazo zimeundwa kwa kubadilisha seti za data zilizopo kwa Kiingereza katika seti za data za Kiamhari zinazotegemea maagizo. Zaidi ya hayo, tunatengeneza seti mpya za data za maagizo kufuatana na mbinu ya Wei et al. (2022).

Mfano wa LLAMA-2-Amharic uliotengenezwa na Andersland (2024) ulitengenezwa kwa kufanya mafunzo ya awali ya mfano wa LLAMA-2 7B kwa kutumia korasi ya Kiamhari iliyo programu huria na iliyotafsiriwa. Baada ya kufanya upanuzi wa msamiati na mafunzo ya awali, Andersland (2024) alifanyia marekebisho maalumu modeli iliyoundwa kwa kutafsiri seti za data za maagizo ya Kiingereza katika Kiamhari kwa kutumia zana za tafsiri za kibiashara. Katika utafiti wetu, lengo letu ni kuboresha utendaji wa mfano wa LLAMA wa Kiamharic kwa kuunganisha seti za data za kazi maalumu na zinazozalisha, kama ilivyoonyeshwa katika Jedwali 1. Michango ya makala hii ni kama ifuatavyo:

Kuunda data ya uelekezo wa Amhariki kwa ajili ya uboreshaji modeli kutoka kwenye seti za data za NLP zinazotegemea kazi maalum na zenye uwezo wa kuzalisha.

Tathmini ya utendaji wa modeli mpya na zilizopo.

Kuchunguza athari ya seti za data zilizochaguliwa kwa makini kwa kuziunganisha na seti za data za maagizo zilizotafsiriwa na mashine.

Kuchunguza athari ya maagizo kwenye utendaji wa modeli kwa kuanzisha maagizo ya mchanganyiko wa misimbo.

Kufungua chanzo kwa mnyororo wetu wa uundaji wa seti ya data, seti za data za maagizo, mifano iliyofundishwa, na matokeo ya tathmini ili kuendeleza utafiti maalum wa lugha kuhusu mifano hii.

## 2 Kazi Zinazohusiana

Kuanzishwa kwa LLMs za chanzo wazi kama vile LLAMA-2 (Touvron et al., 2023) kuliwezesha kuundwa kwa mifano kadhaa ya lugha inayolenga maombi maalum. Programu hii inatoa uwezo zaidi kwa LLM hizi kwa kuwafundisha kutumia zana (Schick et al., 2023), kuandika msimbo (Roziere et al., 2023), kuelewa video (Zhang et al., 2023a), au kufanya kazi kwa lugha tofauti (Cui et al., 2023). Ili kufikia uwezo wa ajabu wa uelewa na uzalishaji, LLM zinahitaji data zoezi kubwa na rasilimali kubwa za kompyuta (Hoffmann et al., 2022).

Kazi ya Dong et al. (2023) inachunguza jinsi uwezo wa LLM wa uzalishaji, uelewa wa lugha asilia, na utatuzi wa matatizo unavyohusiana na data wanazofunzwa nazo na muundo wake. Kazi hii inapendekeza kuwa kiasi cha data ya muundo ni muhimu zaidi ili uwezo huu uonekane katika hali ya rasilimali ndogo.

Kwa kutumia uboreshaji uliojiongoza, kazi ya Wei et al. (2022); Taori et al. (2023); Cui et al. (2023) ilionyesha mbinu mpya ya kupatanisha matokeo ya uzalishaji wa modeli za kuzalisha kupitia utumiaji wa kazi za NLP. Kazi hizi zimepangwa kuzunguka violezo vya maagizo ya lugha asilia, zikitoa njia mpya ya kuongoza mchakato wa uzalishaji wa modeli kuelekea ufuataji bora wa mahitaji maalum ya kazi. LLAMA-Adapter (Zhang et al., 2023b) pia inaonyesha kuwa inawezekana kupunguza muda wa uboreshaji modeli wa LLAMA-7B kwa kuanzisha adapter nyepesi juu ya modeli.

Kupata na kutayarisha seti ya data kwa ajili ya kurekebisha maagizo kunawakilisha changamoto kubwa kutokana na kazi na rasilimali nyingi zinazohitajika. Kuna njia kadhaa za kupata data ya maagizo, ikiwa ni pamoja na uundaji wa seti ya data ya mwongozo, kwa kutumia mifano ya kuzalisha (Wang et al., 2022; Taori et al., 2023), au kwa kutumia data ya maagizo ya tafsiri ya mashine kwa mafunzo ya LLMs kwa lugha maalum (Cui et al., 2023).

Uboreshaji wa LLM kama vile LLAMA-2 kwa kazi maalum ni eneo la uchunguzi pia. Mtafsiri wa hali ya juu unaotegemea modeli ya lugha (ALMA) (Xu et al., 2023) uliifanya vizuri zaidi kuliko modeli ya hali ya sanaa (SOTA) ya hakuna lugha iliyoachwa nyuma (NLLB) (NLLB Team et al., 2022) katika kazi ya MT. Walifanya kazi kwenye uboreshaji wa data ya lugha moja na uboreshaji uliofuata kwa kutumia data sambamba. Mbali na LLAMA-2, (Moslem et al., 2023) walifanya kazi kwenye uboreshaji wa Mistral 7B kwa ajili ya tafsiri ya mashine katika eneo la matibabu, ambapo walionyesha uboreshaji katika tafsiri kutoka Kihispania hadi Kiingereza kutoka kwa utendaji wa msingi.

Baada ya LLAMA-2 kutolewa, watafiti walifanikiwa kurekebisha mfano huo kwa lugha nyingine. Kazi ya Cui et al. (2023) ilihusisha kuunda tokenizer ya kipekee kwa Kichina, kupanua awamu ya mafunzo ya awali, na kisha kuboresha mfano. Kazi hii inajumuisha mafunzo ya awali ya sekondari kwa kutumia data ya Kichina na kurekebisha mfano huo kwa kutumia seti za data za maagizo ya Kichina. Matokeo yanaonyesha uboreshaji mkubwa wa uwezo wa modeli kuelewa na kutekeleza maagizo.

Kwa mkabala uleule wa kazi ya Cui et al. (2023), LLAMA-2 pia ilitumika kwa Kiamhariki (Andersland, 2024). Wakati wa mafunzo ya awali, Andersland (2024) alitumia korasi ya Kiamharic ya programu huria pamoja na baadhi ya korasi iliyotafsiriwa kutoka Kiingereza, na kwa uboreshaji modeli, seti za data za maelekezo za Kiingereza zilizopatikana zilitafsiriwa kwa Kiamharic kwa kutumia Google Translate API na SeamlessM4T. Kufuatia ongezeko la ukubwa wa msamiati wa LLAMA kutoka 32k hadi 51k na mafunzo ya awali yaliyofuata kwa kutumia korasi kubwa ya maandishi ya Kiamharic, walifanya uboreshaji modeli wa maelekezo yaliyosimamiwa kwa kutumia seti za data zilizotafsiriwa na mashine. Kisha, walipima mfano wao kwa kutumia MMLU (Hendrycks et al., 2020) seti ya data ya Kiingereza ya chaguo nyingi kwa kutafsiri kwa Kiamhari. Mfano huu unapatikana bila tathmini za Kiamhari asilia kwa sababu hakuna seti za data zinazotegemea maagizo kwa lugha ya Kiamhari.

## 3 Dataset maandalizi

Katika kazi hii, tumebadilisha seti za data za NLP za kazi maalum zilizopo, kama vile uchambuzi wa hisia na tafsiri ya mashine, kuwa seti za data za maagizo. Tumeunda kiolezo cha maagizo kwa kila kazi na kutengeneza mnyororo wa uundaji wa data (Picha 1) unaochanganya kila maagizo ya kiolezo na data inayofaa kutoka kwenye seti ya data iliyopo tayari. Mfumo huu unasaidia kutengeneza seti za data za maagizo kutoka kwa seti za data za kazi za NLP zilizopo tayari. Kwa ajili ya kazi mpya ya NLP, tulilenga kukusanya seti ya data mpya inayoweza kubadilishwa kuwa data ya maagizo. Pia tulitengeneza seti mpya za data kwa kubadilisha seti za data zilizopo. Hatimaye, tulijumuisha seti ya data ya urekebishaji wa maelekezo iliyobadilishwa kuwa lugha ya Kiamhari kwa kutumia mifumo ya tafsiri ya mashine. Jedwali 1 linaonyesha usambazaji wa kina wa data ya kazi ya maagizo.

p03-01.png

Jedwali 1: Seti ya data iliyotumika katika kuandaa data ya kurekebisha maagizo. Ni mpya = seti ya data maalum mpya. Maelezo ya kila chanzo cha data yanaelezewa katika Sehemu 3. Picha 1 inaonyesha jinsi seti ya data inavyobadilishwa kuwa data ya maagizo kwa kutumia Mfumo wetu wa Usindikaji wa Data.

## 3.1 Seti ya data ya maagizo kutoka kwenye seti za data zilizopo

Tumetumia seti kadhaa za data zilizopo ili kuunda seti ya data ya maagizo kutoka kwa ile iliyopo tayari. Utengenezaji wa seti hizi za data unajumuisha uvunaji wa maudhui kutoka tovuti, uwekaji lebo na binadamu, na uthibitishaji. Kwa kukusanya na kutumia seti ya data hii kwa maagizo, tunahakikisha ubora wa seti yetu ya data ya maagizo. Faida nyingine ya kufanya kazi na seti hizi za data ni kwamba tunahakikisha vidokezo vinavyofanana katika mifano yetu yote kwa ajili ya majaribio, jambo ambalo linaondoa tofauti za utendaji zinazohusiana na kidokezo ambazo mara nyingi huripotiwa wakati wa kutathmini utendaji wa seti hii ya data katika LLM za kuzalisha.

Kwa data ya uchambuzi wa hisia, tulitumia AfriSenti (Muhammad et al., 2023), seti ya data ya kipimo cha uchambuzi wa hisia kwa lugha 14 za Afrika ambapo Kiamhari ni miongoni mwazo. Seti ya data imewekewa lebo za kategoria tatu za hisia: chanya, hasi, na isiyoegemea upande wowote. Idadi ya seti za mafunzo, majaribio, na uhakiki zinaonyeshwa kwenye Jedwali 1. Tulitumia toleo la Kiamhari la madarasa kwa visa vya majaribio, na majaribio yalifanywa ili kuangalia kama modeli inatoa mojawapo ya madarasa ya hisia wakati wa uzalishaji.

Pia tulifanya kazi na MasakhaNews (Adelani et al., 2023), seti ya data ya kiwango cha kugawa mada za habari inayofunika lugha 16 zinazozungumzwa sana barani Afrika. Inatoa tathmini ya modeli za msingi kutoka kwa modeli za kawaida za ujifunzaji wa mashine na kuboresha modeli kadhaa za lugha.

Ili kujaribu ikiwa mfano wetu una uwezo wa kutambua majina kutoka kwenye sentensi, tulirekebisha MasakhaNER (Adelani et al., 2021), ambayo ni seti ya data ya utambuzi wa huluki zenye majina (NER) katika lugha kumi za Afrika. Tulibuni maswali ili kupata majina ya kibinafsi tu kwa ajili ya kazi hii, nasi tunapanga kutia ndani mengi zaidi katika kazi zetu za wakati ujao.

AmharicQA (Abedissa et al., 2023) ni seti ya data ya maswali na majibu ya Amhariki inayopatikana kwa umma. Ni jozi 2,628 za maswali na majibu zilizokusanywa kutoka kwa watu wengi juu ya makala 378 za Wikipedia. Jozi hizi za maswali na majibu zimeongezewa muktadha ambao mfano wa lugha unaweza kutumia kujibu maswali hayo. Pia tumetumia seti hii ya data kutathmini modeli zetu kwa kuibadilisha kuwa seti ya data ya maagizo.

Kwa kazi kama ufupishaji wa maandishi ya Kiamhari, tulitumia XL-Sum (Hasan et al., 2021), seti ya data pana na tofauti inayojumuisha jozi milioni 1 za makala na muhtasari wake zilizofafanuliwa. Seti ya data hii inafunika lugha 44, ikiwa ni kuanzia zile zenye rasilimali chini hadi zile zenye rasilimali nyingi. Tulitumia sehemu ya Kiamhari ya seti ya data kwa njia mbili. Kwanza, tulichukua maandishi hayo na kutayarisha seti ya data ya maelekezo ili kujaribu uwezo wa modeli yetu wa kutoa muhtasari wa maandishi. Pia tulitengeneza kazi ya kupanua maandishi ambapo modeli yetu inachukua sentensi fupi na kutoa maelezo ya kina ya maandishi, ambayo ni kinyume cha kazi ya muhtasari ya maandishi.

Hatimaye, tumetumia seti ya data ya Barrault et al. (2019); NLLB Team et al. (2022) kuandaa mafunzo, uthibitishaji, na upimaji kwa tafsiri ya mashine. Seti yetu ya data ya mafunzo inatoka WMT19 (Barrault et al., 2019), na uthibitishaji na upimaji ni kutoka (NLLB Team et al., 2022).

Seti ya data ya kusahihisha tahajia ya Kiamhari imeundwa kutathmini ufanisi wa modeli katika kusahihisha makosa ya tahajia ya Kiamhari, ikishughulikia makosa ya kawaida ya tahajia ili kuendeleza zana za NLP kwa lugha hiyo. Tulitumia maandishi ya habari za BBC ya Kiamhara kutoka XL-Sum (Hasan et al., 2021) kwa kazi hii. Pia tulitumia maktaba ya kuongeza maandishi nlpaug (Ma, 2019). Tulianzisha baadhi ya vibadilishaji vya herufi nasibu, vikiwemo uingizaji, ubadilishaji, ubadilishanaji, ufutaji, na ukataji wa maneno. Uboreshaji huu hufanywa kwa nasibu na hutumiwa kwenye sehemu ya seti ya data.

p04-01.png

Kielelezo 1: Msururu wa Uchakataji wa Data. Msururu huu huunda data ya maagizo kutoka kwa seti za data za kazi zilizopo, na kutoka kwa seti za data za kuzalisha tulizokusanya. Maagizo yote, ingizo, na matokeo yako katika Kiamhariki isipokuwa kwa hali ya MT, kama inavyoonyeshwa kwenye kielelezo. Chanzo cha data hakitatumika wakati wa mafunzo.

Baada ya kutayarisha kila seti ya data, tuligundua kuwa seti ya data ya tafsiri ya mashine tuliyokuwa nayo ilikuwa kubwa zaidi kuliko kazi nyingine, kwa hivyo tuliweka kikomo cha juu cha maagizo 10k yaliyochaguliwa kwa nasibu kwa sehemu ya mafunzo ya kila seti ya data. Kwa uthibitishaji na upimaji, tulitumia tu kiolezo kimoja kwa kila kazi, na hatukuongeza ukubwa wa data. Mifano zaidi ya seti ya data na maelezo yanapatikana katika Kiambatisho B.

## 3.2 Seti za Data Maalum Mpya

Seti nyingi za data za kazi tulizotayarisha katika Sehemu 3.1 hazikulenga kazi za uzalishaji. Kazi za uzalishaji hazijachunguzwa sana kwa lugha zenye rasilimali chache kama Kiamhari, kwa hivyo tuliunda seti za data asili zilizokusanywa kutoka vyanzo vilivyopatikana kwa umma.

Katika Kiamhari, muziki, hadithi, na mashairi huwakilisha vitu vya kiutamaduni vinavyovutia. Tumeunda seti tatu mpya za data ili kuwezesha mafunzo na tathmini ya uwezo wa modeli katika kuchakata kazi hizi. Kazi ya kwanza tuliyoizingatia ni utungaji wa mashairi ya nyimbo za kidini. Tulitia ndani aina kadhaa za maneno ya muziki katika data hii. Tulikusanya zaidi ya 2k ya mashairi ya nyimbo za kiroho za Kiamhari kutoka WikiMezmur. Pamoja na umaarufu wa muziki usio wa kidini nchini Ethiopia, kutafuta chanzo kinachopatikana bure ili kujumuisha hii katika data zetu ilikuwa vigumu; kwa hiyo, data zetu za muziki zisizo za kidini zilikuwa ndogo kuliko zingine. Ili kupanua seti hii ya data, tuligawanya mashairi katika beti na kutengeneza kazi mpya ya kukamilisha ambapo ingizo ni beti ya kwanza na matokeo ni beti yote iliyobaki.

Ili kuelewa uwezo wa kuzalisha hadithi wa mifano tofauti, tuliunda seti ya data kwa hadithi za watu wa Ethiopia: Tulikusanya hadithi kadhaa za watu wa Ethiopia kutoka EthopianFolkTales. Hadithi hizi zimekusanywa kutoka katika mikoa yote ya Ethiopia. Kwa kuwa seti ya data inajumuisha hadithi za jadi za Ethiopia, hakuna vikwazo vya hakimiliki juu yao, na matumizi yetu ni kwa madhumuni ya utafiti tu. Pia tulikusanya mashairi ya Kiamhari kutoka kwenye vituo kadhaa vya umma vya Telegram.

Kwa ajili ya uzalishaji wa vichwa vya habari, tulikusanya jozi 50k za vichwa vya habari na maandishi ya habari kutoka vyanzo mbalimbali vya habari vya Kiamhari kama vile BBC News, Deutsche Welle (DW) news, Sheger FM, Addis Admass Newspaper, na VOA Amharic. Ili kuokoa salio la matumizi ya GPT-4, tulifanya majaribio yetu kwenye vitu 1,300 vya kwanza vya data hii pekee.

## 3.3 Seti ya data ya uboreshaji wa maagizo yaliyotafsiriwa

Wakati wa uboreshaji wa modeli ya LLAMA kwa maagizo yaliyozalishwa yenyewe (Touvron et al., 2023), seti za data za maagizo kama Alpaca (Taori et al., 2023) na dolly (Conover et al., 2023) zimetumika sana. Katika kazi ya Andersland (2024), mifumo ya tafsiri ya mashine ilitumika kutafsiri seti hizi za data kuwa data ya uboreshaji ya maagizo ya Kiamhari. Njia hii inatumiwa na makala nyingi zinazojaribu kutumia modeli za LLAMA kwa lugha zao, kama (Cui et al., 2023). Kwa matoleo ya Kiamhari ya seti za data za alpaca na dolly, tulitumia seti za data zilizotumika katika mafunzo ya LLAMA-2-Amharic (Andersland, 2024). Tulichunguza athari ya kufunza modeli kwa kutumia data yetu safi na iliyothibitishwa na binadamu pekee na pamoja na data hii ya tafsiri ya mashine.

## 4 Majaribio

Tulifuata majaribio ya Chinese LLAMA (Cui et al., 2023) kufanya uboreshaji unaosimamiwa (SFT) kwenye seti yetu ya data kwa kutumia aina tofauti za seti ya data tuliyounda. Kielelezo cha 2 kinaonyesha mkondo kamili wa mafunzo unaofupisha hatua za jumla za jaribio tulizofuata. Tulitumia misimbo inayopatikana kwenye hazina ya Chinese-LLAMA-Alpaca. Tulitumia GPU 4 za A100 na vigezo chaguo-msingi katika hazina. Mafunzo yote yanafanywa kwa epoka tatu. Modeli zote na misimbo ya tathmini zitapatikana katika hazina yetu. Kwa kazi ya MT, pia tulifanya kazi kwenye modeli za M2M100 (Fan et al., 2021) na NLLB (NLLB Team et al., 2022).

Wakati wa tathmini ya modeli, tulitumia gpt-4-0613 kwa GPT-4. Kwa modeli zetu zinazotegemea LLAMA, tulitumia vigezo vilivyowekwa vya uzalishaji katika modeli zote. Pia tulitathmini modeli mbalimbali zinazodaiwa kuunga mkono lugha hii lakini tuliziacha nje kwa sababu ya kushindwa kwake kutekeleza kazi zinazohitajika. Hili linajadiliwa zaidi katika Kiambatisho A.

Jaribio letu kuu linajumuisha:

Kutathmini modeli zilizopo kwenye seti yetu ya data.

Uboreshaji wa modeli kwa kutumia seti ya data iliyoelezwa kwa undani katika Jedwali 1, inayojulikana kama Walia (data ya kazi). Tofauti na mbinu iliyochukuliwa katika mfano wa LLAMA-2-Amharic (Andersland, 2024), jaribio hili halikujumuisha data ya maagizo iliyotafsiriwa na mashine.

Uboreshaji wa mfano kwa kutumia Walia (data iliyochanganywa), ambayo inajumuisha seti yetu ya data iliyoandaliwa pamoja na data ya maelekezo iliyotafsiriwa na mashine iliyotumika hapo awali katika mfano wa LLAMA-2-Amharic (Andersland, 2024).

Uboreshaji wa Walia MT, modeli ya MT tuliyoifunza ili kutekeleza kazi ya tafsiri ya mashine katika seti yetu ya data. Katika jaribio hili, tulitumia seti za data za MT pekee kutoka Jedwali 1 na kuzipandisha hadi data 200k badala ya 20k kama inavyoonyeshwa kwenye jedwali.

Kuchunguza athari za maingizo katika modeli zilizopo na zinazopatikana kwa kazi za Kiamhari. Zaidi, jinsi mchanganyiko wa misimbo unavyoathiri utendaji wa modeli. Hii inashughulikia majaribio yaliyojadiliwa katika 4.3.

## 4.1 Seti za Data

Seti ya kwanza ya majaribio tuliyofanya ilihusisha kutathmini modeli ya msingi ya LLAMA-2-Amharic (Wei et al., 2022) kwenye seti yetu maalum ya majaribio, ambayo ilitokana na seti tofauti za data za kazi za NLP. Hii itatupatia utendaji wa msingi kwa kazi za Kiamhari. Seti inayofuata ya majaribio ilitumia seti tofauti za data za kazi za NLP ambazo zilibadilishwa kuwa seti ya data ya maagizo kupitia mkondo wetu wa uzalishaji wa data. Tulitumia modeli ya LLAMA-2-Amharic (Andersland, 2024), ambayo imefunzwa awali kwa kutumia modeli ya LLAMA-2 kwa lugha ya Kiamhara na kufanya uboreshaji wa maelekezo yaliyosimamiwa kwenye seti za data za kazi. Hii inahakikisha kwamba modeli yetu ina ufikiaji tu wa seti za data bora ambazo zilichukuliwa kutoka kwenye kazi za NLP zilizothibitishwa. Hatimaye, tulichanganya seti yetu ya data ya maagizo na seti za data za maagizo zilizotafsiriwa na mashine. Katika seti tofauti za data hapo juu, tulipunguza seti yetu ya data ya mafunzo hadi kiwango cha juu cha data 10k kutoka kwenye kazi binafsi, kama ilivyoonyeshwa kwenye Jedwali 1. Tulibaki na maagizo na data yaleyale katika seti zetu za uthibitisho na majaribio ili kuepuka tofauti yoyote ya utendaji kutokana na tofauti za maagizo. Kwa majaribio ya tafsiri ya mashine, tulitengeneza data ya ziada iliyo na vipengele vya data 200k kutoka Barrault et al. (2019) na NLLB Team et al. (2022).

## 4.2 Vipimo vya Tathmini

Kwa kazi zilizochaguliwa za NLP katika makala hii, tumetumia vipimo tofauti vya tathmini. Kwa ajili ya kazi za uchambuzi wa hisia na uainishaji wa habari, tumetumia alama ya f1 iliyopimwa. Kwa ajili ya kazi hizi za uainishaji, tunafuatilia pia idadi ya mara ambazo mfumo unarudisha matokeo ambayo hayawezi kuainishwa kama moja ya darasa.

p06-01.png

Picha 2: Mfumo kamili wa mafunzo unao muhtasari kazi iliyofanywa.

Kwa kazi za uzalishaji, tulitumia alama za Rogue (Lin, 2004). Tulitumia alama za Rogue kutathmini kazi za xlmsummarization, ufupishaji wa kinyume, na AmharicQA. Tuliripoti vipimo vya Rogue1, Rogue2, na RogueL kwa kazi za uzalishaji, lakini tunategemea sana RogueL kwa uchambuzi kwa sababu inazingatia mfuatano wa pamoja mrefu zaidi badala ya n-gramu. Tuligundua kuwa matokeo yetu mengi ya uzalishaji hayashiriki n-gramu zinazofanana wakati n ni kubwa kuliko 2, na uzalishaji kutoka kwa mifumo kama GPT-4 huwa mrefu zaidi ambapo njia za kulinganisha n-gramu huonyesha matokeo kidogo. Zaidi ya hayo, tumetumia vipimo vya tathmini vya neno, SacreBLEU (Post, 2018) na vipimo vya tathmini vya herufi, chrF++ (Popović, 2017) vipimo vya tathmini ya kiotomatiki kwa kazi za MT. Tumeongeza vipimo vya herufi (chrf++) kwa sababu, kwa lugha zenye rasilimali chache zenye umbo la neno changamano, chrF++ inatoa kipimo chenye nguvu na kinachoweza kubadilika zaidi ikilinganishwa na vipimo vya neno kama SacreBLEU.

Hatimaye, tulifanya tathmini ya binadamu kwa kazi za kuzalisha kama vile muziki, mashairi, na uundaji wa hadithi. Tulichukua sampuli ya vitu 120 na kufanya mapitio ya upofu kwa kutumia watu watatu kwa kila swali. Tuliunda mfumo wa ukadiriaji kutoka 1 hadi 5 wenye maagizo ya kina na tukaripoti wastani wa ukadiriaji kwa kila kazi na modeli.

Tulifanya tathmini kadhaa kwa baadhi ya kazi ambazo zilikuwa ngumu kutathmini, kwa mfano, tulitumia usahihi na alama za SacreBLEU kama vigezo vya tathmini kwa AmharicQA kufuatia mapendekezo ya Abedissa et al. (2023); Lee et al. (2021). Kwa kazi zinazohitaji pato maalum la maandishi, tulifanya ubadilishaji wa herufi na usafi wa maandishi kwenye matokeo kabla ya tathmini ili kuepuka uchambuzi kutokana na makosa ya uandishi na matatizo ya muundo.

Kwa kuongezea njia za ukadiriaji zilizotajwa hapo juu, tulichunguza uwezekano wa kutumia GPT-4 kwa ajili ya tathmini, kufuatia kazi ya LLAMA ya Kichina (Cui et al., 2023). Tathmini yetu ilifunika shughuli mbalimbali za uzalishaji, ikionyesha kuwa GPT-4 inafanya kazi vizuri katika maeneo mengi. Hata hivyo, inaonyesha kutokuwa thabiti katika utoaji alama kutokana na tofauti katika kiwango cha ukadiriaji inachokitoa wakati wa kila mzunguko. Aidha, inapambana na tathmini ya kazi za utungaji wa mashairi na muziki, kwa sababu haielewi kikamilifu muundo wa kishairi wa Kiamhari. Aidha, inakumbana na baadhi ya changamoto katika kutathmini tafsiri ya mashine, mara nyingi ikikosa maelezo ya kisarufi katika sentensi za Kiamhari. Licha ya upungufu huu, GPT-4 ina uwezo wa kutathmini kazi ikiwa imeunganishwa na ukaguzi wa mikono ili kuhakikisha uthabiti. Tunatarajia shida zinazofanana katika lugha nyingine za rasilimali ndogo kulingana na maelezo yetu ya awali. Ingawa hatujajumuisha alama za GPT-4 katika ripoti zetu za sasa kutokana na vikwazo vya muda na gharama, tunapanga kujumuisha katika utafiti wa siku zijazo.

p06-02.png

Picha 3: Alama za uzalishaji: alama za f1 zenye uzito kwa AfriSenti na MasakhaNews (kushoto) na alama ya SacreBLEU kwa QA ya Kiamhari (kulia)

## 4.3 Majaribio yaliyotegemea ingizo

Katika uchunguzi wetu wote, tuligundua kuwa kutumia maagizo moja tu kwa kazi kunasababisha utegemezi mkubwa wa ingizo, na kusababisha ufaafu kupita kiasi wa ingizo.

Katika hali hii, modeli hushindwa kufanya kazi kama vile uainishaji wa hisia zinapoonyeshwa kwa izingizo tofauti za maagizo. Ili kukabiliana na tatizo hilo, tulifanyia kazi violezo vilivyotayarishwa kwa mikono kwa kila kazi kama inavyoonyeshwa katika Jedwali 1.

p07-01.png

Kielelezo 4: Alama za tafsiri ya mashine. Alama za tafsiri kutoka Kiamhari kwenda Kiingereza (Kulia) na alama za tafsiri kutoka Kiingereza kwenda Kiamhari (Kushoto).

Zaidi ya hayo, tulifanya majaribio na sehemu ya kichwa cha ingizo cha seti ya data iliyoonyeshwa katika 1. Kichwa cha ingizo ni maandishi ya ziada ya Kiingereza yanayosema, "Hapa chini kuna maagizo yanayoelezea kazi. Andika jibu linalokamilisha ombi ipasavyo." Kuanzisha hii katika mifano kama GPT-4 ilileta kupungua kwa kiasi kikubwa cha matokeo yanayoweza kutambuliwa, jambo linaloangazia ufanisi wa kujumuisha maagizo ya wazi ya Kiingereza ili kuongoza mfano kwenda kwenye matokeo yanayotaka.

p07-02.png

Jedwali 2: I = Walia (data ya kazi), II = Walia (data iliyochanganywa). Alama za ROUGEL kwa ufupishaji wa maandishi, upanuzi wa maandishi na Amharic QA.

## 5 Matokeo

Hapa chini, tunajadili utendaji wa kila modeli tuliyoijaribu kwa aina ya kazi na mkakati wa tathmini.

## 5.1 Matokeo ya Uainishaji

Kwa ajili ya kazi za uainishaji, tulitumia vipimo viwili. Modeli zetu zinaboresha alama za LLAMA-2-Amharic kama inavyoonyeshwa katika kazi za AfriSenti, MasakhaNews, na QA kwenye Kielelezo 3. Vipimo vingine tulivyoripoti vinapima mara ngapi modeli inarudisha moja ya makundi. Kwa kazi ya uainishaji wa AfriSenti, data 759 na 52 kati ya data 1999 za majaribio hazipo katika yoyote ya darasa tatu kwa LLAMA-2-Amharic na GPT-4, mtawalia. Modeli zetu hupunguza matokeo hayo yasiyotumika na hazitoi matokeo yasiyotumika. Kwa MasakhaNews 248, 136, 106, na 3, matokeo hayawezi kutumika kwa LLAMA-2-Amharic, Walia (data ya kazi), Walia (data iliyounganishwa), na GPT-4, mtawalia. Katika kesi ya MasakhaNews, GPT-4 huwa na mwelekeo wa kuongoza katika kuzalisha matokeo yanayofaa.

p07-03.png

Jedwali 3: I = Walia (data ya kazi), II = Walia (data iliyochanganywa). Wastani wa tathmini ya kibinadamu isiyojulikana kati ya 5, kwa watu watatu katika kila kazi. (1) maandishi tupu au si Kiamhari. (2) hayajaandikwa katika muundo wa kazi. (3) yameandikwa katika muundo wa kazi lakini hakuna wazo thabiti na kuna makosa ya tahajia. (4) yanaonekana kama kazi hiyo mahususi ya uzalishaji lakini yana makosa ya tahajia na sarufi. (5) haya yanaonekana kama uzalishaji kamili wa kazi. Maandishi yaliyopigiwa mstari yanaonyesha hali ambapo tunaona uboreshaji ikilinganishwa na LLAMA-2-Amharic.

## 5.2 Matokeo ya Uzalishaji

Kama inavyoelezwa katika Sehemu ya 4.2, tunakazia vitabu vya RogueL kwa ajili ya uchunguzi wetu. Katika ufupishaji wa maandishi na AmharicQA, GPT-4 inachukua uongozi, ikionyesha uwezo wa uzalishaji wa modeli ni mkubwa sana. Tulifanikiwa kuboresha uwezo wa modeli ya LLAMA-2-Amharic kwa kazi hii kwa kutumia data yetu, kama ilivyoonyeshwa kwenye Jedwali 2.

Tulifanya tathmini ya kibinadamu kwa modeli ambazo hazina lebo za dhahabu zisizobadilika, kama inavyoonyeshwa kwenye Jedwali 3. Matokeo ya Jedwali 3 yanaonyesha kuwa uwezo wa uzalishaji wa LLLAMA-2-Amharic unaweza kuimarishwa kwa kuongeza seti za data maalum za uzalishaji. Walia haina uelewa wa muundo maalum wa maandishi kwa sababu ya vikwazo katika usindikaji wetu wa awali. Hata hivyo, inaonyesha uboreshaji mkubwa mahali ambapo LLAMA-2-Amharic hufeli kuelewa swali.

## 5.3 Tafsiri ya mashine (MT)

Kwa kazi ya MT tulitathmini modeli mbili za programu huria za mpangilio hadi mpangilio (M2M100 (Fan et al., 2021) na NLLB (NLLB Team et al., 2022)), GPT-4, LLAMA-2-Amharic, na modeli zetu. Mchoro 4 unaonyesha matokeo ya SacreBLEU na chrF++ kwa mifano ya MT iliyotajwa hapo juu. Kama inavyoonyeshwa kwenye picha, kati ya modeli za MT, GPT-4 ilionyesha matokeo bora kuliko modeli nyingine wakati wa kutumia Kiingereza kama lugha lengwa. Hata hivyo, modeli zetu zilionyesha matokeo yanayolinganishwa na modeli za NLLB na m2m100 na kushinda modeli ya LLAMA-2-Amharic kwa tafsiri ya Kiamhari-Kiingereza. Kwa tafsiri ya Kiingereza-Kiamhari, modeli ya NLLB ilizishinda nyingine katika alama ya SacreBLEU, huku modeli zetu zikionyesha matokeo yanayolingana na kuzishinda modeli za GPT-4, LLAMA-2-Amharic na m2m100 katika mwelekeo huu wa tafsiri. Katika tathmini yetu ya MT, tuligundua kutokuwa na utaratibu kati ya matokeo ya vipimo viwili vya tathmini. Kwa kuwa SacreBLEU ni kipimo kinachotegemea maneno, matokeo yanaonyesha kuwa alama ni chini sana. Hii inaonyesha kuwa kutumia vipimo vya tathmini otomatiki pekee kunafanya kuwa vigumu kufafanua na kueneza matokeo. Tutaongeza vipimo kama tathmini ya kibinadamu ili kutathmini matokeo ya MT katika siku zijazo.

## 6 Hitimisho na kazi ya baadaye

Katika kazi hii, tuliunda seti ya data ya uboreshaji wa maelekezo ya Kiamhari, tukapima utendaji wa modeli zilizopo na zile zilizoboreshwa katika seti mpya ya data, na tukachunguza athari za seti za data zilizoandaliwa kwa makini katika utendaji wa modeli. Tumeona uwezekano wa kutumia tena seti za data maalum za kazi ili kuboresha uzalishaji na utendaji wa kazi wa mfano wa LLAMA-2-Amharic uliopo.

Data yetu pipeline kizazi kwamba inazalisha maagizo datasets kutoka kazi datasets inaweza kutumika kwa ajili ya kizazi cha datasets sawa kwa lugha nyingine kupewa maagizo template. Tunafanya kazi kwenye aina hii ya seti ya data kwa lugha zote zilizojumuishwa katika MasakaNER (Adelani et al., 2021), MasakhaNews (Adelani et al., 2023), AfriSenti (Muhammad et al., 2023) na zaidi ili kuboresha modeli za LLAMA za lugha nyingi. Tunapanga kutoa seti za data za maagizo kama programu huria pamoja na msimbo wa uzalishaji.

Tunaposonga mbele, tunakusudia kuboresha ubora na kiasi cha habari kinachotumiwa. Uundaji wa seti za data maalum kwa kazi unalenga kuongeza, sio kubadilisha, uundaji wa seti za data za maagizo maalum kwa lugha, na tunapanga kufanya kazi juu ya kuunda seti za data za maagizo zenye ubora pamoja na kutumia seti za data za kazi zilizopo. Pia tunapanga kuchunguza umuhimu wa kutumia LLMs kwa tathmini katika lugha zenye rasilimali chache kama Kiamhari na kujumuisha LLMs kutathmini LLMs zetu.

## 7 Mapungufu

Kizuizi kimoja tulichotambua katika kazi yetu ni ukosefu wa vipimo vya uzalishaji vinavyoweza kutegemewa kwa ajili ya majukumu yetu. Modeli huwa na mwelekeo wa kuzalisha matokeo yenye maneno mengi na yaliyoelezewa licha ya majaribio yetu ya kubuni kiolezo cha maagizo kwa namna maalum. Kama suluhisho, tulitumia vipimo vinginevyo vinavyoweza kuonyesha uwezo wa kazi moja na tukaripoti ile iliyofaa zaidi.

Katika tathmini yetu ya sasa ya mifumo yote, tuligundua vikwazo vikubwa wakati wa kufanya kazi za marekebisho ya herufi na utambuzi wa majina halisi (NER). Kwa ajili ya marekebisho ya herufi kwa Kiamhari, modeli zote nne za uzalishaji, ikiwa ni pamoja na GPT-4, zinajaribu kuzalisha vitu vingine vinavyohusiana na maandishi, na kiwango cha makosa ya maneno kwa zote ni karibu na 99%.

Sisi bado kuchunguza athari ya kutumia mashine-kutafsiriwa maelekezo datasets kwa ajili ya kujenga lugha maalum LLMs kwa kuzingatia kuanzisha upendeleo wa kitamaduni.

## Maelezo

1 Kwa mkondo wa utayarishaji data, angalia https://github.com/EthioNLP/afri-sft-data. Kwa modeli na seti za data, rejea https://huggingface.co/EthioNLP.

2 https://wikimezmur.org/am

3 https://www.ethiopianfolktales.com/am

4 https://www.bbc.com/amharic

5 https://www.dw.com/am

6 https://www.shegerfm.com/

7 https://www.addisadmassnews.com/

8 https://amharic.voanews.com

9 https://github.com/ymcui/Chinese-LLaMA-Alpaca

10 https://github.com/ymcui/Chinese-LLaMA-Alpaca

## Marejeo

Tilahun Abedissa, Ricardo Usbeck, and Yaregal Assabie. 2023. Amqa: Amharic question answering dataset. arXiv preprint arXiv:2303.03290.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Michael Andersland. 2024. Amharic llama and llava: Multimodal llms for low resource languages. Preprint, arXiv:2403.06354.

Loïc Barrault, Ondřej Bojar, Marta R. Costa-jussà, Christian Federmann, Mark Fishel, Yvette Graham, Barry Haddow, Matthias Huck, Philipp Koehn, Shervin Malmasi, Christof Monz, Mathias Müller, Santanu Pal, Matt Post, and Marcos Zampieri. 2019. Findings of the 2019 conference on machine translation (WMT19). In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 1–61, Florence, Italy. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2023. Palm: Scaling language modeling with pathways. Journal of Machine Learning Research, 24(240):1–113.

Mike Conover, Matt Hayes, Ankit Mathur, Xiangrui Meng, Jianwei Xie, Jun Wan, Sam Shah, Ali Ghodsi, Patrick Wendell, Matei Zaharia, and Xin Reynold. 2023. Free dolly: Introducing the world's first truly open instruction-tuned llm.

Yiming Cui, Ziqing Yang, and Xin Yao. 2023. Efficient and effective text encoding for chinese llama and alpaca. arXiv preprint arXiv:2304.08177.

Guanting Dong, Hongyi Yuan, Keming Lu, Chengpeng Li, Mingfeng Xue, Dayiheng Liu, Wei Wang, Zheng Yuan, Chang Zhou, and Jingren Zhou. 2023. How abilities in large language models are affected by supervised fine-tuning data composition. arXiv preprint arXiv:2310.05492.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, et al. 2021. Beyond english-centric multilingual machine translation. Journal of Machine Learning Research, 22(107):1–48.

Tahmid Hasan, Abhik Bhattacharjee, Md Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M Sohel Rahman, and Rifat Shahriyar. 2021. Xl-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. In International Conference on Learning Representations.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Mojan Javaheripi, Sébastien Bubeck, Marah Abdin, Jyoti Aneja, Sebastien Bubeck, Caio César Teodoro Mendes, Weizhu Chen, Allie Del Giorno, Ronen Eldan, Sivakanth Gopi, et al. 2023. Phi-2: The surprising power of small language models.

Albert Q Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, et al. 2023. Mistral 7b. arXiv preprint arXiv:2310.06825.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, et al. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Hwanhee Lee, Seunghyun Yoon, Franck Dernoncourt, Doo Soon Kim, Trung Bui, Joongbo Shin, and Kyomin Jung. 2021. KPQA: A metric for generative question answering using keyphrase weights. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2105–2115, Online. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain.

Peiqin Lin, Shaoxiong Ji, Jörg Tiedemann, André F. T. Martins, and Hinrich Schütze. 2024. Mala-500: Massive language adaptation of large language models. Preprint, arXiv:2401.13303.

Edward Ma. 2019. Nlp augmentation. https://github.com/makcedward/nlpaug.

Yasmin Moslem, Rejwanul Haque, and Andy Way. 2023. Fine-tuning large language models for adaptive machine translation. arXiv preprint arXiv:2312.12740.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Destaw Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Marta R. Costa-jussà NLLB Team, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pages 612–618.

Matt Post. 2018. A call for clarity in reporting bleu scores. arXiv preprint arXiv:1804.08771.

Baptiste Roziere, Jonas Gehring, Fabian Gloeckle, Sten Sootla, Itai Gat, Xiaoqing Ellen Tan, Yossi Adi, Jingyu Liu, Tal Remez, Jérémy Rapin, et al. 2023. Code llama: Open foundation models for code. arXiv preprint arXiv:2308.12950.

Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. 2023. Toolformer: Language models can teach themselves to use tools. arXiv preprint arXiv:2302.04761.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Moges Ahmed Mehamed, Olga Kolesnikova, and Seid Muhie Yimam. 2023. Natural language processing in Ethiopian languages: Current state, challenges, and opportunities. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pages 126–139, Dubrovnik, Croatia. Association for Computational Linguistics.

Hugo Touvron, Louis Martin, Kevin Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, Shruti Bhosale, et al. 2023. Llama 2: Open foundation and fine-tuned chat models. arXiv preprint arXiv:2307.09288.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2022. Self-instruct: Aligning language model with self generated instructions. arXiv preprint arXiv:2212.10560.

Jason Wei, Maarten Paul Bosma, Vincent Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew Mingbo Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Haoran Xu, Young Jin Kim, Amr Sharaf, and Hany Hassan Awadalla. 2023. A paradigm shift in machine translation: Boosting translation performance of large language models. arXiv preprint arXiv:2309.11674.

Hang Zhang, Xin Li, and Lidong Bing. 2023a. Videollama: An instruction-tuned audio-visual language model for video understanding. arXiv preprint arXiv:2306.02858.

Renrui Zhang, Jiaming Han, Aojun Zhou, Xiangfei Hu, Shilin Yan, Pan Lu, Hongsheng Li, Peng Gao, and Yu Qiao. 2023b. Llama-adapter: Efficient fine-tuning of language models with zero-init attention. arXiv preprint arXiv:2303.16199.

## maelezo ya majaribio

Tulichukua msimbo wetu wa majaribio ya urekebishaji wa maelekezo wa LLAMA-2 kutoka kwenye hazina ya Chinese-LLAMA-Alpaca ya (Cui et al., 2023). tulifanya uboreshaji wa maagizo kwa epoka tatu kwenye GPU 4 za A100 tukitumia vigezo vilivyotajwa kwenye Jedwali 4. Katika hatua ya uzalishaji, tulitumia vigezo vilivyotajwa kwenye Jedwali 5 kwa modeli zote isipokuwa GPT-4.

p11-01.png

Jedwali 4: Vigezo vya Mafunzo

## B Maelezo ya seti ya data

Picha ya 5 inaonyesha jinsi tulivyobadili mtazamo wetu na kuugeuza kuwa data ya maagizo. Tulitumia kiolezo cha kazi kilichochaguliwa kwa nasibu kutoka kwenye mkusanyiko wetu. Idadi ya violezo vilivyokusanywa kwa kila kazi imeonyeshwa katika jedwali. Sababu ya kuweka kichwa cha ingizo kwa lugha ya Kiingereza inajadiliwa katika Sehemu 4.3.

Ili kuepuka ufaafu kupita kiasi wa maagizo, kama ilivyojadiliwa katika Sehemu ya 4.3, tulikusanya aina mbalimbali za maagizo, kama mfano ulioonyeshwa katika Kielelezo cha 6. Mfano huo unaonyesha maagizo tofauti yanayoweza kuunganishwa na seti ya data ya tafsiri ya mashine ili kuunda seti ya data ya maagizo ya tafsiri ya mashine. Hatua hii inarudiwa kwa kazi zote, kutia ndani kazi kama vile uzalishaji wa mashairi, tulizounda kwa kukusanya kutoka tovuti tofauti.

Kwa sababu ya ugumu tuliokumbana nao katika kutathmini kazi za uzalishaji, tulitumia tathmini ya kibinadamu. Picha 7 inaonyesha jinsi watathmini walivyopiga alama kila matokeo ya uzalishaji kwa hali ya kazi ya uundaji wa hadithi.

p11-02.png

Picha 5: Mfano wa data iliyotoka kutoka kwenye mchakato wetu wa kuunda seti ya data. 1

p11-03.png

Jedwali 5: Configuration mipangilio kwa ajili ya kizazi ishara.

## C Maelezo ya matokeo

Katika Jedwali 6, tunawasilisha matokeo ya kina kwa muhtasari wa maandishi, upanuzi wa maandishi, na QA ya Kiamhari. Uchaguzi wa kigezo sahihi unahitaji uchunguzi zaidi lakini RogueL ni kipimo kizuri cha kuonyesha uboreshaji kwa sababu hakitumii ufanano mahususi wa n-gramu.

Katika Kielelezo 8 tunaonyesha kwamba hata kama matokeo ya modeli si mechi halisi, tumeunda mkondo wa kazi kuthibitisha na kutambua matokeo sahihi kutoka mlolongo uliozalishwa. Tunajiwekea kikomo kwa GPT-4 kama modeli ya nje kwa sababu haijachunguzwa katika modeli nyingine zinazojulikana sana. Zaidi ya hayo, tunaonyesha kwamba mfumo wa mala-500 (Lin et al., 2024) hutoa matokeo yasiyohusiana, jambo linalostahili uchunguzi wa kina zaidi.

p12-01.png

Kielelezo 6: Violezo vya mfano kwa kazi ya tafsiri ya mashine pamoja na tafsiri ya Kiingereza. Kwa kutumia maagizo ya nasibu kwa kazi, tunahakikisha kwamba modeli hailingani na maagizo mahususi ya kazi.

p12-02.png

Picha 7: Fomu inayotumika kwa ufafanuzi wa binadamu pamoja na maagizo ya kuweka lebo. Tunaweza kuona katika picha jinsi swali moja la kazi ya uundaji wa hadithi ya sampuli linavyothibitishwa.

p12-03.png

Jedwali 6: Matokeo ya Rogue1/Rogue2/RogueL kwa muhtasari wa maandishi, upanuzi wa maandishi na AmharicQA

p13-01.png

Picha 8: Mfano wa uchambuzi uliofanywa kwenye matokeo ya mfano.

p13-02.png
