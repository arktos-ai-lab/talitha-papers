> Machine translation (sw) of "Exploring ASR fine-tuning on limited domain-specific data for low-resource languages" by Franco Mak, Avashna Govender, Jaco Badenhorst, https://upjournals.up.ac.za/index.php/dhasa/article/view/5024, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuchunguza uboreshaji wa ASR kwenye data chache za nyanja mahususi kwa lugha zenye rasilimali chache

Franco Mak, Avashna Govender, Jaco Badenhorst

**Taasisi**  
Mak, Franco  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  
  
Govender, Avashna  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  
  
Badenhorst, Jaco  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  


## Muhtasari

Idadi kubwa ya lugha kumi na moja za Afrika Kusini ni za rasilimali ndogo, ikisababisha changamoto kubwa kwa maendeleo ya Utambuzi wa Usemi wa Otomatiki (ASR). Mifumo ya kisasa ya ASR inahitaji kiasi kikubwa cha data ambacho ni vigumu sana kupatikana kwa lugha zenye rasilimali chache. Zaidi ya hayo, korasi za usemi na maandishi zinazopatikana kwa lugha hizi kwa kiasi kikubwa zinazunguka mada za serikali, siasa na maudhui ya Biblia. Kwa hiyo, hii inazuia uwezo wa mifumo ya ASR iliyoundwa kwa ajili ya lugha hizi kufanya vizuri hasa wakati wa kutathmini data nje ya maeneo haya. Ili kupunguza tatizo hili, zana ya Icefall Kaldi II ilianzisha hati mpya za programu za modeli za Transformer, kuwezesha marekebisho ya modeli zilizofunzwa awali kwa kutumia data ndogo ya marekebisho. Katika makala hii, tulichunguza mbinu ya kutumia modeli za ASR zilizojifunza awali katika sekta ambapo data nyingi zinapatikana (data ya serikali) na kuzirekebisha kwa sekta tofauti kabisa yenye data ndogo (data ya habari za redio). Lengo lilikuwa ni kutathmini kama mbinu kama hizo zinaweza kuzidi usahihi wa modeli za ASR za awali zilizotengenezwa kwa lugha hizi.

Matokeo yetu yalionyesha kuwa mfano wa Conformer wa uainishaji wa muda wa kiunganishi (CTC) ulipata viwango vya chini vya makosa ya maneno kwa tofauti kubwa ikilinganishwa na mifano ya awali ya TDNN-F iliyotathminiwa kwenye seti sawa za data. Utafiti huu unamaanisha hatua mbele katika kupunguza changamoto za upungufu wa data na kuboresha utendaji wa ASR kwa lugha zenye rasilimali ndogo nchini Afrika Kusini.

## Maneno Muhimu

Utambuzi wa usemi wa kiotomatiki, uboreshaji, lugha zenye rasilimali chache, ukusanyaji wa data, data za habari za redio

## 1 Utangulizi

Utambuzi wa Usemi wa Otomatiki, mfano unaobadilisha lugha inayosemwa kuwa maandishi, unazidi kuunganishwa katika maisha yetu ya kila siku. Sasa ASR inacheza jukumu muhimu katika kuendesha wasaidizi wa sauti, huduma za unukuzi na huduma za imla, na zaidi ya yote imekuwa zana inayobadilisha ambayo inaweza kuruhusu jamii kuwasiliana na vifaa katika lugha nyingi. Hata hivyo, maendeleo ya ASR yamepindika kwa kiasi kikubwa kuelekea lugha zenye rasilimali nyingi ambazo mara nyingi hujibu mahitaji ya tamaduni za Magharibi, na kuunda pengo la ufikiaji kwa jamii zinazowasiliana kwa lugha zenye rasilimali chache. Katika Afrika Kusini, mgawanyiko huu unaonekana wazi ambapo lugha 10 kati ya 12 rasmi za Afrika Kusini ni zenye rasilimali chache na zinakabiliwa na upungufu mkubwa wa data iliyowekewa lebo kwa ajili ya kufunza mifano ya ASR yenye ufanisi Badenhorst & de Wet (2022). Zaidi ya hayo, korasi za sauti na maandishi zinazopo kwa lugha hizi zimejikita hasa kwenye maudhui ya serikali, siasa na Biblia. Upungufu huu wa upatikanaji wa maudhui husababisha viwango vya juu vya makosa wakati wa kujaribu kuandika maudhui katika maeneo ya nje ya wigo huu. Utafiti wetu unalenga kushughulikia changamoto hii kwa kuchunguza mbinu ambapo tunaweza kutumia data iliyopo kwa kutumia mbinu za urekebishaji na uboreshaji ili kuongeza usahihi kwenye maudhui ya nje ya nyanja, jambo ambalo kisha litachangia kuunda seti mpya za data zilizowekewa lebo maalum kwa nyanja. Kwa mfano, data ya matangazo ya redio ni rasilimali isiyotumiwa sana nchini Afrika Kusini ambayo hutoa mkusanyiko wenye nguvu na unaoendelea kukua wa maudhui ya sauti katika lugha nyingi za Afrika Kusini. Kutumia rasilimali hii inaweza kufungua njia kwa mifano ya ASR iliyoboreshwa maalum kwa habari za matangazo ya redio.

Katika kazi hii, tumelenga lugha 3 za Afrika Kusini ambazo ni: Afrikaans (Afr), isiZulu (Zul) na Sesotho (Sot). Kila moja ya lugha hizi inatoka katika familia tofauti za lugha nchini Afrika Kusini. isiZulu ni lugha ya Nguni na Sesotho ni moja ya lugha za Sotho. Kwa kuwa kuna tofauti maalum za akustiki na za lugha kati ya lugha hizi, kutathmini lugha hizi kutatoa ufahamu muhimu juu ya swali la kama mbinu zilizochunguzwa katika makala hii zitatoa unukuzi bora zinapotathminiwa kwenye lugha zilizobaki zenye rasilimali ndogo nchini Afrika Kusini ambazo kwa ujumla ziko chini ya familia hizi mbili kubwa za lugha.

## 2 Kazi za Awali

Uwezekano wa kukusanya data za matangazo ya redio kwa ajili ya maendeleo ya mifumo ya ASR kwa lugha za Afrika Kusini ulitathminiwa kwa mara ya kwanza katika Badenhorst & de Wet (2021). Katika kazi hii, utaratibu wa uvunaji wa data ulio nusu-utomatiki ulipendekezwa. Mifumo ya mtandao wa neva wa ucheleweshaji wa muda uliogawanywa (TDNN-F) ilitumika kuzalisha unukuzi wa kiwango cha foni za data ya hotuba iliyokusanywa kutoka kwa nyanja tofauti. Matokeo yalionyesha kwamba wakati wa kutathmini kwenye data ya hotuba kutoka nyanja mpya kwa Afrikaans, viwango vya makosa ya sauti (PERs) vya takriban 20% vilipimwa. Kwa viwango hivi vya PER, majaribio ya ufuatiliaji yalithibitisha kiwango cha unukuzi wa neno ndani ya makumi matatu kwa data ya habari (Badenhorst & de Wet 2023). Hata hivyo, viwango vya makosa ya unukuzi katika lugha nyingine vilipimwa kuwa juu zaidi na hivyo kwa ajili ya kuunda data ya hotuba iliyowekewa maelezo kwa usahihi, chapisho la kwanza tayari lilisema kwamba mbinu bora za uigaji wa akustiki zinahitaji kutafutwa.

Kazi iliyowasilishwa katika Badenhorst & de Wet (2023) ilichunguza zaidi uwezekano wa kuunda rasilimali mbalimbali za hotuba kutoka kwa data isiyo na maelezo ya matangazo ya redio kwa kutumia toleo lililoboreshwa la utaratibu wa kuvuna data ya nusu-otomatiki uliopendekezwa katika Badenhorst & de Wet (2021). Kazi hiyo ililenga kubadilisha mifano ya ASR katika maeneo mawili ndani ya data ya matangazo, yaani taarifa za habari na tamthilia za redio. Mifano ya msingi ilifundishwa kwa kutumia data ya NCHLT (Barnard et al. 2014) ambayo kwa ujumla inajumuisha matamshi mafupi ya kusoma. Kubadilisha mifano hii ya msingi kwa habari na data ya tamthiliya, kama ilivyotarajiwa, kulisababisha makosa zaidi ya uandishi. Sababu kuu ya hili ni kwamba data ya habari inatofautiana kwa kiasi kikubwa na data ya hotuba ya NCHLT kwa kuwa ilikuwa na matamshi ya muda mrefu zaidi. Data ya tamthilia za redio ilitofautiana sana na data ya NCHLT katika mtindo wa kuzungumza kwa sababu data ya tamthilia inalingana zaidi na hotuba ya mazungumzo badala ya hotuba ya kusoma inayopatikana katika data ya NCHLT. Zaidi ya hayo, data ya tamthilia ilikuwa na kelele za chinichini. Hata hivyo, uboreshaji katika viwango vya makosa ulipatikana kwa kurekebisha mifano ya akustiki kwa kutumia data iliyowekewa maelezo kwa mikono chini ya masaa 10 kutoka nyanja ileile, kwa mitindo ya kuzungumza na hali za akustiki ambazo hazijawakilishwa katika korasi zozote za hotuba zinazopo.

## 3 Muundo wa Majaribio

## 3.1 Data na maandalizi

## 3.1.1 Data zoezi

Korasi ya hotuba ya Kituo cha Kitaifa cha Teknolojia ya Lugha ya Binadamu (NCHLT) ni korasi kubwa zaidi inayopatikana kwa umma ambayo inajumuisha data ya maandishi na hotuba zinazojumuisha takriban masaa 55 ya vipande vya sauti vya mfumo mfupi kutoka kwa takriban wasemaji 200 katika lugha zote 11 rasmi za kuandika za Afrika Kusini (Barnard et al. 2014). Dataset hii ilitumika kufundisha mifano ya msingi katika kazi hii, inayojulikana kama mifano ya mafunzo ya awali. Seti hii ya data inajumuisha faili za sauti za mono-channel zenye mzunguko wa sampuli wa 16 kHz na kiwango cha 16-bit. Data hii ya hotuba inajumuisha ingizo za hotuba zilizosomwa wazi na kelele chache sana za chinichini. Jedwali 1 linafupisha takwimu za sauti za korasi ya hotuba ya NCHLT.

## 3.1.2 Data ya kurekebisha modeli

Seti ya data ya habari za redio iliyotumika kama data ya kurekebisha modeli kwa ajili ya uboreshaji katika kazi hii ilipatikana kama sehemu ya mradi unaoendelea wa kukusanya data wa kurekodi data mpya za sauti kutoka vituo vya redio nchini Afrika Kusini.

Jedwali 1: Muhtasari wa takwimu za NCHLT

p03-01.png

Unukuzi unaolingana kwa data hii ulifanywa kiotomatiki kwa kutumia utaratibu wa kuvuna data uliopendekezwa katika Badenhorst & de Wet (2023), na kusababisha seti za data zinazojumuisha takriban masaa 150 (kwa kila lugha) ya sauti iliyoandikwa kwa lugha sita za Afrika Kusini inayohusu taarifa za habari. Lugha sita hizo zinajumuisha: Afrikaans, isiZulu, Sesotho, isiXhosa, Tshivenda, na Sesotho sa Leboa.

Sehemu ndogo ya unukuzi hizi zilizotengenezwa kiotomatiki ilithibitishwa kwa mikono ili kurekebisha makosa yoyote ya unukuzi yaliyopo, jambo ambalo lilisababisha saa 15 za data ya sauti iliyothibitishwa na yenye lebo kwa kila lugha. Wakati wa uthibitisho wa mkono, kila unukuzi ulipewa alama za makosa ndani ya mabano mraba. Kwa mfano, maneno yote yasiyoeleweka yalipewa alama ya "[?]", maneno yote kutoka kwa lugha nyingine yalipewa alama ya "['foreign'+neno la unukuzi]" na sehemu zote za maneno au maneno yasiyokamilika yalipewa alama kama vipande vya maneno. Baada ya uthibitisho wa mkono, uchambuzi ulifanywa kwenye matokeo ya unukuzi ili kuandaa orodha ya makosa yote ya unukuzi yaliyopo kwenye seti ya data. Matokeo yalionyesha kwamba wasomaji wa habari za redio hutumia mara nyingi maneno ya Kiingereza katika kutangaza, jambo ambalo linajulikana pia kama kubadilishana msimbo. Kwa kuwa maendeleo ya mfano kwenye kazi hii yalilenga tu mifano maalum ya lugha inayojumuisha chanzo cha lugha moja, sehemu za sauti pekee ambazo unukuzi zinazolingana hazikuwa na makosa zilitumika. Kwa njia hii, data ya marekebisho haikuwa na maneno yoyote ya kigeni au yasiyoeleweka. Jedwali 2 linafupisha takwimu za sauti kwa seti ya data ya habari za redio na runinga inayotumika kurekebisha modeli.

Jedwali 2: Muhtasari wa takwimu za matangazo ya habari baada ya kuondoa sehemu zote zenye makosa

p03-02.png

## 3.2 Uchaguzi wa Mfano

Kaldi ni programu huria ya utambuzi wa usemi kwa ajili ya ASR na usindikaji wa ishara. Katika Badenhorst & de Wet (2019), mifano ya TDNN-F ilifundishwa kufuatia mapishi kutoka kwa Kaldi toolkit (Povey et al. 2011). Zana ya Kaldi tangu hapo imesasishwa kuwa Kaldi 2 (K2) pamoja na mapishi mapya ya mifano yaliyopatikana katika hazina ya programu huria inayoitwa Icefall. Aina nyingi za mapishi ya mifano kwa ASR ya mtiririko na isiyo ya mtiririko zinapatikana katika Icefall. Katika kazi hii, mapishi matatu ya Icefall yalichaguliwa kwa uchunguzi wa awali, ambayo ni pamoja na: Conformer CTC, pruned transducer stateless na mapishi ya TDNN LSTM CTC. Mfano wa Conformer CTC ni mfano wa transformer (Gulati et al. 2020) uliounganishwa na moduli ya convolution na hutumia CTC (au uainishaji wa muda wa connectionist) kwa hasara na decoding (Graves et al. 2006). Transducer iliyokatwa bila hali ni mfano wa transducer ya mtandao wa neva unaojirudia (RNN-T) na hesabu ya hasara ya haraka inayohusisha mipaka ya kukata ya RNN-T recursion (Kuang et al. 2022). Mfano wa tatu ni Mtandao wa Neural wa Ucheleweshaji wa Muda (TDNN) wenye Kumbukumbu ya Muda Mrefu na Mfupi (LSTM) inayotumia hasara ya CTC. Kwa kila moja ya mapishi haya, mfano wa msingi wa isiZulu ulifundishwa kwa kutumia seti ya data ya NCHLT isiZulu. Kati ya utekelezaji wote 3, mfano wa Conformer CTC ulizalisha viwango vya makosa ya maneno (WERs) vya chini zaidi na hivyo ulikuwa mfano wa chaguo.

Icefall inatoa toleo tatu la modeli ya Conformer CTC. Kulingana na hati zilizopatikana katika kituo cha Icefall, tofauti kati ya kila aina ni kama ifuatavyo:

Mfano wa msingi.

2. Conformer CTC 2: Kulingana na hati ya Results.md iliyopatikana katika hazina ya Github ya Icefall, waandishi wameiboresha Conformer CTC ya asili kwa kutumia mfano wa CTC wa makini uliobadilishwa upya ambao wanasema hufunzwa haraka zaidi, unatoa uthabiti bora na WERs kidogo bora.

3. Conformer CTC 3: Conformer inayotekeleza hali ya mtiririko inayounga mkono adhabu ya ucheleweshaji wa alama. Adhabu ya ucheleweshaji ni njia inayopunguza ucheleweshaji wa mtiririko huku ikiwa na athari ndogo sana kwenye usahihi wa kutambua (Kang et al. 2022).

Mifano ya kila toleo jipya la mfano wa Conformer CTC ilifundishwa kwa kutumia seti ya data ya NCHLT isiZulu. Katika mifano mitatu iliyolinganishwa, Conformer CTC 2 ilifanya kazi vizuri zaidi. Mchakato huo huo wa uteuzi wa mfano ulirudiwa kwa seti ya data ya NCHLT ya Kiafrikana, na mwelekeo huohuo ulijitokeza kwa isiZulu. Kwa sababu hii, mfano wa Conformer CTC 2 ulichaguliwa kwa kazi iliyofuata.

## 3.3 Mafunzo ya Mfano

Jedwali 3: Vigezo vya modeli wakati wa mafunzo

p04-01.png

Mfumo wa msingi wa Conformer CTC 2 ulifunzwa kwa lugha zote 3 kwenye seti za data za lugha za NCHLT zinazohusiana: Afrikaans, isiZulu na Sesotho. Jedwali 3 linafupisha vigezo vya mfumo vilivyotumika wakati wa mafunzo. Vigezo hivyo hivyo vilitumika kwa mifano yote 3 ya msingi. Mifano ilifundishwa kwa epoka 30, na kisha kila epoka ilitathminiwa ili kuamua kiwango cha makosa ya sauti (PER). PER ilikuwa kipimo kikuu kilichotumika kutathmini utendaji, kwa sababu utathmini wa kiwango cha fonemu unatoa ripoti sahihi zaidi ya marudio ya makosa ya kubadilisha, kutoa, na kuongeza ambayo mfumo ulifanya ikilinganishwa na utathmini wa kiwango cha neno. Ili kupima utendaji wa unukuzi, viwango vya makosa ya maneno (WERs) vinahesabiwa tu kwa PERs zilizochaguliwa kwa kutumia mifumo ya lugha iliyochukuliwa kutoka kwenye kazi ya marekebisho ya maandishi yaliyofanywa na Badenhorst & de Wet (2023). Mifumo hii ya lugha ilikuwa mifumo ya ARPA ya 3-gram iliyotengenezwa kutoka kwenye Korasi za Maandishi za CTexT NCHLT (Puttkammer et al. 2014) za lugha husika.

Ili kuanza uboreshaji, lengo lilikuwa kwanza kupata mfumo wa msingi wa NCHLT uliofunzwa awali ambao ulikuwa umeboreshwa zaidi kwa eneo la habari za redio, hivyo seti ya majaribio iliyotumika kupima utendaji wa kila epoch ya msingi ilikuwa saa moja ya data ya habari za redio. Epoch yenye PER ya chini zaidi ilichaguliwa kisha. Wakati wa uboreshaji, mifano hii ya msingi iliyofundishwa awali ilifundishwa zaidi kwa kutumia data ya marekebisho ya habari za matangazo hadi mfano ulipofikia muunganiko tena.

## 3.3.1 Data ya majaribio

Seti ya data ya kurekebisha modeli ya habari iliyotolewa kwenye Jedwali 2 ni ndogo. Kuhifadhi sehemu ya seti ya data iliyopo kwa ajili ya matumizi kama seti ya majaribio huenda isitumike kama kiashiria kizuri cha utendaji halisi wa mfano. Kwa hiyo, uthibitishaji mtambuka wa mikunjo 5 ulitumika kutathmini utendaji wa mfano wa Conformer CTC 2 baada ya uboreshaji. Data ya kurekebisha modeli ya habari iligawanywa kwa nasibu katika sehemu 5 sawa. Mfano wa msingi wa NCHLT uliboreshwa kupitia mafunzo ya ziada kwenye nne ya sehemu hizo, na sehemu ya tano ikifanya kazi kama seti ya majaribio. Modeli ilitathminiwa, na kisha mchakato wa uboreshaji ulianzwa upya na mfano huo huo wa msingi wa NCHLT lakini na sehemu tofauti ikatumika kama seti ya majaribio. Rudia mchakato huu hadi kila sehemu ifanyie kazi kama seti ya majaribio. Wastani wa matokeo ya utambuzi kwenye mifano mitano ulifanya kazi kama kipimo cha jumla cha utendaji wa mfano.

Seti ya data ndogo tofauti ya data ya habari za redio ilikuwa pia inapatikana kwa ajili ya tathmini ya mfano. Hii ni dataset ya habari ya zamani ambayo ilitumika katika Badenhorst & de Wet (2023) kutathmini utendaji wa mifano ya awali ya TDNN-F. Chanzo cha seti hii ya data ni sawa na data ya marekebisho ya habari iliyoelezwa katika Jedwali 2, lakini hakuna kuingiliana. Katika makala hii, seti hii ya majaribio ya zamani itatumika tu kulinganisha matokeo ya mifano mipya ya Conformer CTC 2 dhidi ya matokeo ya TDNN-F yaliyopatikana awali. Jedwali 4 linaelezea takwimu za sauti za seti hii ya majaribio ya habari ya zamani.

Jedwali 4: Takwimu za muhtasari kwa seti ya zamani ya data ya habari ya matangazo iliyotumika katika kazi ya awali (Badenhorst & de Wet 2023)

p05-01.png

## 4 Matokeo

## 4.1 Mifano ya Msingi

Ili kuunda mfano wa msingi wa NCHLT ulioandaliwa mapema, mapishi ya Conformer CTC 2 yalitumika kwa data ya mafunzo ya NCHLT. Jedwali 5 linaonyesha utendaji bora wa kutambua uliopatikana kwa kila mfano wa msingi. Kiwango cha makosa ya maneno na kiwango cha makosa ya foni katika makala hii vilipatikana kutoka kwa usimbuaji wa 1-bora, ambao hutupa njia bora kutoka kwenye kimiani cha usimbuaji kama matokeo ya usimbuaji.

Wakati wa mafunzo, iligunduliwa kuwa idadi ya epoch zinazohitajika kwa mifano ya NCHLT kufikia muunganiko katika utambuzi wa habari za redio kwa kila lugha ilikuwa tofauti. Mfano wa Afrikaans ulifikia ubora wake baada ya epoch 6 tu, wakati isiZulu na Sesotho zote zilihitaji epoch 17 kabla ya mfano kuanza kuzidi kufaa kwa NCHLT.

Jedwali 5: Kiwango bora cha makosa ya sauti na kiwango cha makosa ya maneno kwa kila mfano wa msingi uliotathminiwa kwa saa moja ya seti ya majaribio ya habari za redio

p05-02.png

## 4.2 Mifano Iliyoboreshwa

Epoki yenye utendaji bora zaidi kutoka mafunzo ya awali iliyoonyeshwa kwenye Jedwali 5 ilichaguliwa kwa mafunzo zaidi kwa kufanya uboreshaji wake kwenye seti ya data ya kurekebisha modeli ya habari za redio kwa epoki 25 nyingine. Kama ilivyotajwa katika Sehemu 3.3.1, mkakati wa uthibitishaji mtambuka wa mikunjo 5 ulitumika kutathmini utendaji wa mfano baada ya uboreshaji kwenye eneo la habari za redio. Jedwali 6 linaonyesha utendaji bora wa kila mfano ulioboreshwa uliotathminiwa kwenye sehemu yake ya majaribio.

Kutokana na matokeo yaliyotolewa katika Jedwali 6, ni dhahiri kwamba PER na WER zimeimarika baada ya kuboresha modeli ya msingi juu ya data ya kurekebisha modeli ya habari za redio. Mkengeuko wa kawaida wa PER na WER kutoka kwenye kila moja ya sehemu tano ni mdogo, ambayo inaashiria kuwa utendaji wa mfano ni thabiti na imara.

Katika Jedwali 7 hapa chini, tunalinganisha PER na WER ya mfano wa TDNN-F uliofundishwa katika kazi ya awali (Badenhorst & de Wet 2023) dhidi ya mfano wa Conformer CTC 2 ulioboreshwa. Seti ya majaribio inayotumika hapa ni seti ya data ya habari ya zamani inayoelezewa katika Jedwali 4 hapo juu. Modeli za Conformer CTC 2 kutoka seti ndogo ya 2 ya seti ya uthibitishaji mtambuka wa mikunjo 5 kutoka Jedwali 6 zilitumika kwa tathmini, kwa sababu ziliweza kupata PER ya chini kwa lugha tatu.

## 4.3 Athari ya data ya kikoa maalum

Matokeo ya majaribio yaliyotajwa hapo juu yalionyesha kuwa uboreshaji wa mfano wa msingi wa NCHLT kwenye data za ziada za habari za kurekebisha modeli uliufanya uwe na utambuzi bora wakati ulipotathminiwa kwenye data za habari za redio. Hata hivyo, mifano ya ASR kwa ujumla hupata uboreshaji wa utambuzi wakati wa kupewa data ya mafunzo ya ziada. Ili kulinganisha ufanisi uliopatikana kutokana na uboreshaji wa mfano wa msingi wa data maalum ya uwanja ikilinganishwa na kutumia data zaidi ya nje ya uwanja wa wingi huo, jaribio la ziada kwa kutumia masaa 15 ya data ya habari za matangazo ya Kiafrikana (Jedwali 2) lilifanyika.

Jedwali 6: Viwango vya chini vya makosa ya sauti na makosa ya maneno ya kila moja ya sehemu tano za uthibitishaji mtambuka wa mikunjo 5 ya data ya kurekebisha modeli ya habari za redio

p06-01.png

Jedwali 7: Ulinganisho wa viwango vya makosa ya maneno kati ya TDNN-F iliyochukuliwa kutoka Badenhorst & de Wet (2023) na mfumo wa Conformer CTC ulioboreshwa kutoka seti ndogo ya 2 ya seti ya modeli ya uthibitishaji mtambuka

p06-02.png

Ili kulinganisha athari ya data ya ndani ya uwanja dhidi ya data ya nje ya uwanja, masaa 15 ya data ya mafunzo ya NCHLT ya Kiafrikana yaliyotolewa katika Jedwali 1 yalichaguliwa kwa bahati nasibu kwa matumizi kama data ya marekebisho ya nje ya uwanja. Mfano mpya wa msingi ulifundishwa kisha kwenye masaa 38 yaliyobaki ya data ya NCHLT ya Kiafrikana kwa epoch 20. Tena, epoka yenye utendaji bora zaidi ilipotathminiwa katika saa moja ya seti huru ya majaribio ya habari za redio ilichaguliwa kuwa modeli ya msingi ya kuanzia. Modeli hii ilinakiliwa na kila nakala iliboreshwa kando kwenye seti mbili za data ya kurekebisha modeli kwa epoki 20. Matokeo bora ya utambuzi kwa modeli zote mbili zilipotathminiwa kwenye seti ya majaribio ya habari za redio yametolewa kwenye Jedwali 8 hapa chini. Nambari ya epoch iliyosababisha utendaji bora zaidi pia imejumuishwa. Wakati wa kuboresha, mfano wa msingi ulichukuliwa kama kipindi cha sifuri.

Jedwali 8: Ulinganisho wa viwango vya makosa baada ya uboreshaji kwenye data za habari ndani ya eneo au data za NCHLT nje ya eneo

p06-03.png

## 5 Mjadala

Katika kazi hii, lengo lilikuwa ni kuchunguza mifano mbalimbali ili kuamua kama inawezekana kupunguza makosa ya uandishi kwenye seti ya majaribio ya nje ya uwanja. Uchunguzi wetu ulianza kwa kufunza kwanza aina 3 za mifumo ya Conformer CTC kwa kutumia data ya NCHLT ambayo ina maudhui yanayojumuisha hasa data ya serikali huku data ambayo tunataka kunakili kwa maandishi kwa usahihi au kujaribu ikiwa na maudhui ya habari. Matokeo ya mifumo hii ya msingi ya NCHLT wakati wa tathmini kwenye data ya habari za redio za nje ya eneo yanaonyeshwa kwenye Jedwali 5. Matokeo ya chini ya WER ya mifano ya msingi wakati wa kupimwa kwa saa moja ya habari za matangazo yalikuwa karibu 50% kwa Kiafrikana na isiZulu, na 77% kwa Sesotho. Viwango hivi vya juu vya makosa vinaonyesha kuwa mfumo unajikita sana kwenye maudhui yaliyomo katika NCHLT wakati wa mafunzo ya awali, na hivyo kufanya kazi vibaya kwenye data isiyoonekana nje ya eneo hili. Pia ilibainika kwamba kwa Afrikaans mfano ulifikia muunganiko kwa kasi zaidi, huku kwa isiZulu na Sesotho mfano ukichukua muda mrefu zaidi kufikia muunganiko.

Tunadhani kuwa huenda kukiwa na sababu kadhaa za tofauti hizo. Kwanza na zaidi, kuna tofauti za kimorfolojia kati ya lugha hizo zenyewe. Niesler et al. (2005) walifanya uchambuzi wa seti za sauti na unukuzi wa sauti kati ya lugha nne za Afrika Kusini (Afrikaans, Kiingereza, isiZulu na isiXhosa), na kugundua kuwa isiZulu ilikuwa na utata na utofauti mkubwa zaidi wa kimafonolojia kuliko Afrikaans. Walihitimisha kuwa utambuzi wa usemi unaweza kutarajiwa kuwa mgumu zaidi kwa asili kwa isiZulu na isiXhosa ikilinganishwa na Afrikaans na Kiingereza, ambayo inaweza kuwa sababu modeli ya Conformer CTC 2 iliweza kujifunza sifa za akustiki za Afrikaans kwa urahisi zaidi.

Kutoka kazi za awali pia ilikuwa wazi kwamba sababu za akustiki zipo kwa tofauti za utendaji wa ASR ikizingatiwa korasi za hotuba za NCHLT. Uchambuzi wa mfano wa TDNN-F 1d katika Badenhorst & de Wet (2019) ulionyesha kwamba PERs za mtihani wa NCHLT wa Kiafrikana zilikuwa karibu mara mbili ya zile za isiZulu na Sesotho. Kwa kweli, PER ya Sesotho ilikuwa ya pili ya juu zaidi kati ya lugha zote. Kwa hiyo, kiakustika, data ya mafunzo ya NCHLT kwa isiZulu na Sesotho haikuonekana kuwa na ufanisi hata kwa ASR ya NCHLT ya ndani ikilinganishwa na Kiafrikana. Si wazi kabisa kwa nini viwango vya makosa vilikuwa tofauti sana, lakini zaidi kama ilivyoonyeshwa katika Jedwali 1, sehemu za mafunzo ya isiZulu na Sesotho NCHLT zina wastani wa muda mrefu zaidi kuliko Kiafrikana. Vipande vya muda mrefu zaidi vinaweza kwa mfano kujumuisha utofauti wa ziada wa sauti kama vile athari mbalimbali za sauti za chinichini.

Ili kuboresha usahihi wa unukuzi, tulichunguza uwezo wa mfano kufanya kazi vizuri katika nyanja nyingine kwa kumpa mfano kiasi kidogo cha data ya kurekebisha modeli. Hivyo, tuliboresha modeli za msingi kwa kuendeleza mafunzo ya mfano kwenye data ya kurekebisha modeli ya habari za redio ambayo data yetu ya majaribio inatokana nayo. Kutokana na ukubwa mdogo wa data hii ya marekebisho, mbinu ya uthibitishaji mtambuka wa mikunjo 5 ilitumika kutathmini utendaji wa jumla wa mfano wa Conformer CTC 2. Matokeo yaliyomo kwenye Jedwali 6 yalionyesha kuwa uboreshaji katika vipimo vya kutambua kwa mkengeuko wa kawaida mdogo ulifikiwa katika lugha zote tatu. Mfano kutoka Sehemu 2 ulichaguliwa kwa tathmini zaidi kwenye seti ya majaribio ya habari za redio ya zamani kwenye Jedwali 7, na ulionyesha utendaji bora wa kutambua kuliko matokeo ya awali ya mfano wa TDNN-F kutoka Badenhorst & de Wet (2023).

Maelezo mbadala kwa ajili ya vipimo vya utambuzi vilivyoboreshwa baada ya uboreshaji yanaweza kuwa kwamba modeli ya msingi ilipewa data zoezi zaidi. Ili kuchunguza athari ya data maalum ya eneo, jaribio lililoelezwa katika Sehemu 4.3 liliendeshwa. Kuunda na kubadilisha mfano wa NCHLT wa saa 38 wa msingi na masaa 15 ya data ya ndani ya uwanja na nje ya uwanja ulionyesha kwamba kuanzisha masaa 15 ya ziada ya data ya nje ya uwanja wa NCHLT ilikuwa na athari ndogo sana kwenye vipimo vya utambuzi wa seti ya mtihani wa habari. Hata hivyo, kuanzisha masaa 15 ya data ya habari katika uwanja ulifanikiwa kupunguza vipimo vya utambuzi kwa nusu.

## 6 Hitimisho

Kuendeleza mifano ya ASR kwa lugha zenye rasilimali chache nchini Afrika Kusini kunakabiliwa na changamoto zinazotokana na uhaba wa data. Ni changamoto zaidi kukuza mifumo ya ASR ambayo inafaa zaidi kwa matumizi katika nyanja nje ya zile ambapo data iliyopo inatawala. Kazi iliyowasilishwa katika makala hii ilichunguza njia za kushughulikia changamoto hii, hasa ukaguzi wa uwezekano wa uboreshaji wa mifano ya msingi—iliyofundishwa awali kwa kutumia data iliyopo kwa lugha zetu zenye rasilimali chache—kupitia data chache ya kurekebisha modeli katika nyanja maalum, kwa lengo la kuboresha usahihi wa unukuzi.

Katika utafutaji huu, data ya matangazo ya redio iliibuka kama rasilimali muhimu ya sauti. Upatikanaji wa unukuzi ulio na maelezo sahihi kwa data hii unaonekana kuwa shughuli ngumu na inayotumia rasilimali nyingi. Kwa kuweza kutoa unukuzi sahihi wa data ya redioni, twatazamia matokeo chanya sana juu ya jitihada za uvunaji wa data wakati ujao. Kama matokeo ya hili, linachangia katika maendeleo ya data zilizonukuliwa kiotomatiki na kuwekewa lebo ambazo zinaweza kutumika kwa maendeleo endelevu ya ASR nchini.

Mbinu mpya za uundaji wa mifano zilizotolewa katika kazi hii kama vile Conformer CTC 2 pamoja na uboreshaji wa ziada kwenye data chache ya kurekebisha modeli zimeonyesha matokeo yenye matumaini katika kupunguza makosa ya unukuzi kwenye data ya matangazo ya redio. Hii inawakilisha hatua muhimu kuelekea kuzalisha kwa mafanikio korasi zilizowekewa lebo kwa usahihi zaidi katika lugha zetu za ndani, ikionyesha maendeleo katika utengenezaji unaoendelea wa kuibadilisha ASR ili ifae lugha zetu za Afrika Kusini.

## Shukrani

Uhakiki uliofanywa kwa mikono wa data za habari za redio zilizoandikwa kwa otomatiki uliwezeshwa na ufadhili uliopokelewa kutoka Idara ya Sayansi na Ubunifu kupitia Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidijitali (SADiLaR), https://www.sadilar.org/.We pia Kituo cha Kompyuta za Uwezo wa Juu (CHPC) huko Cape Town kwa kutoa rasilimali za kompyuta.

## Maelezo

1 Conformer CTC: Modeli ya awali ya Conformer ambayo ilitumika kwa mafunzo ya isiZulu

## Marejeo

Badenhorst, J. & de Wet, F. (2019), 'The usefulness of imperfect speech data for ASR development in low-resource languages', Information 10(9).

Badenhorst, J. & de Wet, F. (2021), 'Investigating the feasibility of harvesting broadcast speech data to develop resources for South African languages', Journal of the Digital Humanities Association of Southern Africa 3(03).

Badenhorst, J. & de Wet, F. (2022), 'NCHLT Auxiliary speech data for ASR technology development in South Africa', Data in Brief p. 107860.

Badenhorst, J. & de Wet, F. (2023), 'Gauging the accuracy of automatic speech data harvesting in five under-resourced languages', Journal of the Digital Humanities Association of Southern Africa 4(02).

Barnard, E., Davel, M., van Heerden, C., Wet, F. & Badenhorst, J. (2014), 'The NCHLT speech corpus of the South African languages', SLTU 2014 pp. 194–200.

Graves, A., Fernández, S., Gomez, F. & Schmidhuber, J. (2006), 'Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks', Proceedings of the 23rd International Conference on Machine Learning p. 369–376.

Gulati, A., Qin, J., Chiu, C.-C., Parmar, N., Zhang, Y., Yu, J., Han, W., Wang, S., Zhang, Z., Wu, Y. & Pang, R. (2020), 'Conformer: Convolutionaugmented Transformer for Speech Recognition', arXiv preprint arXiv:2005.08100.

Kang, W., Yao, Z., Kuang, F., Guo, L., Yang, X., lin, L., Żelasko, P. & Povey, D. (2022), 'Delaypenalized transducer for low-latency streaming ASR', arXiv preprint arXiv:2211.00490.

Kuang, F., Guo, L., Kang, W., Lin, L., Luo, M., Yao, Z. & Povey, D. (2022), 'Pruned RNN-T for fast, memory-efficient ASR training', arXiv preprint arXiv:2206.13236.

Niesler, T., Louw, P. & Roux, J. (2005), 'Phonetic analysis of Afrikaans, English, Xhosa and Zulu using South African speech databases', Southern African Linguistics and Applied Language Studies 23,459–474.

Povey, D., Ghoshal, A., Boulianne, G., Burget, L., Glembek, O., Goel, N., Hannemann, M., Motlicek, P., Qian, Y., Schwarz, P., Silovsky, J., Stemmer, G. & Vesely, K. (2011), 'The Kaldi Speech Recognition Toolkit', IEEE 2011 Workshop on Automatic Speech Recognition and Understanding.

Puttkammer, M., Schlemmer, M., Pienaar, W. & Bekker, R. (2014), 'NCHLT Afrikaans text corpora'.
