> Machine translation (sw) of "Better Quality Pre-training Data and T5 Models for African Languages" by Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, Jimmy Lin, https://aclanthology.org/2023.emnlp-main.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Data Bora ya Mafunzo ya Awali na Modeli za T5 kwa Lugha za Afrika

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, Jimmy Lin

**Taasisi**  
Akintunde Oladipo1, Mofetoluwa Adeyemi1, Orevaoghene Ahia2, Odunayo Ogundepo1,  
Abraham Toluwalase Owodunni3, David Ifeoluwa Adelani3,4, Jimmy Lin1  
1University of Waterloo  
2University of Washington  
3Masakhane  
4University College London  


## Muhtasari

Katika utafiti huu, tunaangazia umuhimu wa kuimarisha ubora wa data ya mafunzo ya awali katika modeli za lugha nyingi. Utambazaji wa wavuti uliopo umeonyesha masuala ya ubora, hasa katika muktadha wa lugha zenye rasilimali chache. Kwa hivyo, tunatanguliza korasi mpya ya mafunzo ya awali ya lugha nyingi kwa lugha 16 za Afrika, iliyoundwa kwa kukagua kwa makini korasi zilizopo za mafunzo ya awali ili kuelewa na kurekebisha masuala ya ubora yaliyoenea. Ili kukusanya seti hii ya data, tunafanya uchunguzi wa kina wa vyanzo vya sasa vya data kwa lugha kumi na tatu ndani ya mojawapo ya utambazaji wa wavuti wa lugha nyingi ulioenea zaidi, mC4, na kutoa data safi zaidi kupitia ukaguzi wa makini na mikakati iliyoboreshwa ya utambazaji wa wavuti. Baadaye, tunafunza awali modeli mpya inayotegemea T5 kwenye seti hii ya data na kutathmini utendaji wake kwenye kazi nyingi za mkondo wa chini. Modeli yetu inaonyesha ufanisi bora wa mkondo wa chini juu ya modeli zilizopo zilizofunzwa awali katika kazi nne za NLP, ikisisitiza jukumu muhimu la ubora wa data katika mafunzo ya awali ya modeli za lugha katika hali za rasilimali chache. Hasa, katika tathmini ya QA kati ya lugha, modeli yetu mpya ina ufanisi zaidi ya mara mbili ya T5 ya lugha nyingi. Msimbo wote, data na modeli zinapatikana kwa umma kwenye https://github.com/castorini/AfriTeVa-keji.

## 1 Utangulizi

Kadiri modeli za lugha zilivyoongezeka kwa ukubwa na uwezo wa lugha nyingi katika miaka ya hivi karibuni, juhudi sawia zimefuata kukusanya data ya mafunzo ya awali (Raffel et al., 2020) ili kusaidia ukuaji huu na kuboresha upatanishi wa modeli za lugha.

Modeli za awali za lugha nyingi kama vile mBERT (Devlin et al., 2019) na XLM-R (Conneau et al., 2019) zilifundishwa kwa data ya lugha moja kutoka Wikipedia na/au utambazaji mwingine mkubwa wa wavuti ambao ulijumuisha lugha chache tu za Afrika. Kuanzishwa kwa mC4 (Xue et al., 2021), seti ya data ya kiwango cha hati inayojumuisha lugha 101 kumesaidia kupunguza pengo hili la ufunikaji. Hata hivyo, kazi ya awali (Kreutzer et al., 2022) imeonyesha kuwa mC4 na korasi nyingine zilizopo za mafunzo ya awali za kiwango kikubwa zina masuala mengi ya ubora, hasa kwa lugha za Afrika zenye rasilimali chache zilizomo.

Kinyume na usuli huu, juhudi za kienyeji za kujenga rasilimali za lugha kwa lugha za Afrika zimekusanyika katika mbinu mbili: (1) Mafunzo ya awali ya data ndogo yenye ubora wa juu (k.m., 1GB) ambapo data nyingi zinatoka kwenye vyanzo safi au vilivyothibitishwa kama vile kikoa cha habari (Ogueji et al., 2021). (2) Mkusanyiko mkubwa wa data zote zilizopo (k.m., 15 − 42 GB) kutoka vyanzo vyenye kelele au visivyothibitishwa kama vile CC-100 (Conneau et al., 2020), na mC4, zikiunganishwa na vyanzo vya ubora wa juu kama vile korasi za habari (Adelani et al., 2022; Alabi et al., 2022; Adebara et al., 2022).

Usawazishaji huu kati ya wingi na ubora unalazimishwa na kutopatikana kwa data kubwa na bora ya mafunzo ya awali kwa lugha za Afrika. Kwa kuchochewa na hitaji hili, tunatanguliza korasi mpya ya mafunzo ya awali ya lugha nyingi katika lugha 20 za Afrika. Tunachota kutoka ukaguzi wa Kreutzer et al. (2022) wa korasi zilizopo za mafunzo ya awali ili kuelewa masuala yaliyoenea ya ubora. Kwa mC4, wanataja uwiano mkubwa wa sentensi katika lugha zisizo sahihi (wastani wa 15.98%) na maudhui yasiyo ya lugha (wastani wa 11.40%). Tunafuatilia masuala haya hadi ubora wa vyanzo vya data vilivyotumika katika mC4 kwa lugha katika utafiti wetu na kubuni heuristiki ili kutoa kwa ufanisi maandishi safi ya lugha moja.

Muhimu zaidi, tunaonyesha jinsi utambazaji wa wavuti kwa kiwango kikubwa na seti za data za kiwango cha hati, kama vile mC4, zinavyoweza kuimarishwa kupitia ukaguzi wa kina wa vyanzo vyake vya hati yaani, URL za msingi (kwa mfano, www.voahausa.com). Kwa kuvutia, kwa vyanzo vingi vya kuaminika, mC4 inajumuisha hati chache kuliko zile zinazopatikana kihalisi. Tunafanya utambazaji wetu wenyewe wa wavuti wa vyanzo hivi, tukikusanya hati nyingi zaidi kuliko zile zilizopo katika mC4 kwa lugha husika. Tunaunganisha matokeo ya juhudi zetu (kusafisha na kutambaza) na data kutoka vyanzo vingine, hasa Wikipedia, na kujumuisha lugha nne zenye rasilimali nyingi – Kiarabu, Kiingereza, Kifaransa na Kireno.

Ili kutathmini ubora wa korasi yetu mpya, tunafanya mafunzo ya awali ya LM mpya inayotegemea T5 kwenye seti ya data iliyokusanywa na kuweka kigezo cha utendaji wake kwenye kazi nyingi za mtiririko wa chini. Modeli yetu inaonyesha ufanisi ulioboreshwa juu ya LM zilizopo zilizofunzwa awali, ikisisitiza zaidi umuhimu wa seti za data zilizoratibiwa kwa uangalifu kwa ajili ya mafunzo ya awali ya modeli za lugha katika hali za rasilimali chache. Modeli yetu ilikuwa bora zaidi kwa kiasi kikubwa kuliko modeli za msingi za mT5 katika kazi nne tofauti za mtiririko wa chini. Hasa, katika tathmini ya QA kati ya lugha, modeli yetu mpya inafikia zaidi ya mara mbili ya utendaji wa T5 ya lugha nyingi.

## 2 Seti ya Data ya WURA

Tunawasilisha WURA, seti ya data ya lugha nyingi inayojumuisha lugha 16 za Afrika na lugha 4 zenye rasilimali nyingi zinazozungumzwa sana katika bara la Afrika - Kiarabu, Kiingereza, Kifaransa, na Kireno.

Uandaaji wa WURA ulifanyika katika mchakato wa sehemu tatu: – (i) Ukaguzi na usafishaji wa mC4 (ii) Utambazaji wa tovuti za asili na (iii) Mchanganyiko na rasilimali za lugha zilizopo.

## 2.1 Kukagua na Kusafisha mC4

## 2.1.1 Uchafuzi wa Lugha

Kreutzer et al. (2022) wanaripoti uwiano mkubwa wa mC4 wa maudhui yasiyo ya kilugha na sentensi katika lugha zisizo sahihi, huku lugha za Afrika zikiwa za wasiwasi hasa. Waandishi wanaripoti upotevu mkubwa (hadi 50%) katika kumbuko tambuzi ya sentensi sahihi za lugha husika walipoongeza ushabaha wa uainishaji wao wa kiotomatiki wa lugha.

Ukaguzi wetu wa mikono wa mC4 unathibitisha masuala yaliyorekodiwa. Tunaangazia matokeo matatu muhimu: (1) Usambazaji wa vyanzo vya hati za mC4 una mkia mrefu. Machapisho mengi ya habari moja moja yanatoa maelfu ya hati katika mC4. (2) Hati kutoka kwa machapisho ya habari zina uwezekano mkubwa wa kuwa na ubora wa juu yaani, zote zikiwa za lugha husika na kisarufi ikilinganishwa na hati kutoka kwa vyanzo vingine vya wavuti. (3) Baadhi ya hati zinatoka kwenye tovuti ambazo hutafsiri maudhui kwa kutumia zana za tafsiri za mtandaoni. Hati kama hizo mara nyingi ni mchanganyiko wa maandishi ya lugha husika na maandishi yenye kelele au yasiyo ya lugha, na huenda ikawa bora kuchujwa katika kiwango cha sentensi. Kwa kuzingatia masuala na matokeo haya yote, tunachuja katika viwango vitatu:

Kiwango cha korasi. Kwanza, tunaorodhesha tovuti za kipekee kwa mpangilio wa kushuka wa idadi ya nyaraka zinazochangia kwenye korasi ya mC4 kwa kila lugha. Kisha, tunachagua asilimia 20 ya juu ya tovuti kwa kila lugha na kukusanya hati zilizotolewa kutoka tovuti katika orodha hii. Hii inahifadhi vyanzo vyenye uwezo mkubwa kwa uchujaji zaidi katika kiwango cha hati.

Kiwango cha hati. Katika kiwango cha hati, tunachuja hati ambazo hazina angalau maneno 5 ya kusimamisha ndani yake (Caswell et al., 2020) kwa kutumia maneno ya kusimamisha kutoka seti ya data ya Orodha za Maneno ya Kusimamisha kwa Lugha za Afrika.

Kiwango cha kifungu. Baada ya uchujaji wa kiwango cha hati, tunagawanya seti ya data katika vifungu vya takriban vipashio msingi 512. Mwishowe, tunachuja vifungu ambavyo vina maneno ya kipekee chini ya 4 au vina marudio kwa zaidi ya 20% ya urefu wa maneno yake; vina zaidi ya 40% ya herufi zake zikiwa nambari au vina viashiria vya maudhui yanayoweza kuwa ya kuudhi kama vile vilivyojumuishwa katika seti ya data ya Toxicity-200 (NLLB Team et al., 2022) kwa lugha husika.

Ingawa ukaguzi wa Kreutzer et al. (2022) wa mC4 haukutoa kiasi kikubwa cha maudhui ya kukera (0.06% ya sentensi walizokagua) na utambazaji wetu wa wavuti ulilenga hasa machapisho ya habari yaliyothibitishwa, vichungi hivi vinahakikisha kwamba maudhui yasiyo ya kiisimu na ya kukera yanaondolewa katika ngazi ya kifungu.

## 2.1.2 mC4 ni Chanzo Bora!

Hatua ya Xue et al. (2021) ya kujumuisha URL ambayo kila hati inatolewa inafanya korasi ya mC4 kuwa muhimu zaidi kama chanzo cha data. Kwa kawaida, makala nyingi hukusanywa kutoka tovuti msingi ileile, k.m., machapisho ya habari. Kwa machapisho mengi ya habari ambayo hutoa ramani ya tovuti, tunapata kwamba kuna makala machache katika mC4 kuliko inavyopatikana hasa kwenye tovuti. Zaidi ya hayo, mC4 inashughulikia tu hadi Agosti, 2020 kwa hivyo kusasisha utambazaji hadi siku ya sasa kunatoa data zaidi.

Tunaanzisha utambazaji uliolengwa kwa tovuti kama hizo na hii inasababisha ongezeko kubwa (> 100% kwa Kihausa na Kisomali) katika kiasi cha makala zinazopatikana kwa kila lugha. Kwa lugha zote tunazozingatia isipokuwa Chichewa, Sesotho, Xhosa na Zulu, tunakusanya makala 1.39M (tazama Jedwali 6) kutoka vyanzo vya kuaminika vinavyopatikana katika mC4.

p03-01.png

Jedwali la 1: Matokeo ya uainishaji wa MasakhaNews: Tathmini inafanywa kwa kutumia alama ya F1 iliyopimwa uzito na alama zilizowasilishwa ni wastani katika mbegu 3. AfriTeVa V2 inapita mT5-base kwa hadi pointi 10. Alama za wastani bila kujumuisha lugha ambazo hazipo katika korasi ya mC4 pia zimetolewa katika AVG SL.

## 2.2 Mchanganyiko na Rasilimali za Lugha Zilizopo na Lugha Zisizo za Afrika

Kufuatia kazi za awali (Alabi et al., 2022; Adebara et al., 2022), tunajumuisha baadhi ya lugha zisizo za Afrika katika data yetu ya mafunzo ya awali. Hasa, tunajumuisha zaidi ya makala 240,000 zilizokusanywa hivi karibuni kutoka tovuti 10 za habari za Afrika zinazoripoti kwa Kiingereza, Kifaransa na Kireno. Pia tunajumuisha sampuli ya makala za Wikipedia milioni 1.5 kwa Kiingereza na Kifaransa, pamoja na makala za Wikipedia zilizoandikwa kwa Kiarabu cha Misri. Kwa lugha za Afrika, tunajumuisha makala zote za Wikipedia. Mwishowe, tunafuta nakala rudufu kwa kutumia URL za hati. Wakati wa kufanya hivi, tunatoa kipaumbele kwa makala za habari katika utambazaji wetu maalum kuliko nakala zao zinazolingana zilizopo katika mC4.

Jedwali la 6 la Takwimu za Seti ya Data ya Mwisho linawasilisha muhtasari wa takwimu wa seti yetu ya data. Seti ya data iliyojumuishwa kutoka kwa utambazaji, ikichanganywa na vyanzo vilivyopo na uondoaji wa nakala rudufu inafikia takriban GB 30 za data katika lugha zote na takriban GB 19 kwa lugha za Afrika.

## 3 Mpangilio wa Majaribio

## 3.1 Modeli

Kwa kutumia t5x na seqio (Roberts et al., 2022), tunafanya mafunzo ya awali ya modeli ya T5 (Shazeer, 2020; Raffel et al., 2020) ikiwa na kigawanyaji-vipande vya maneno chenye ukubwa wa msamiati 150,000. Tunafanya mafunzo ya awali kwa hatua 524,288 kwenye lengo la uharibifu wa vipindi kwa kutumia kiboreshaji cha Adafactor. Kila kundi la mafunzo lina mifano 512, kila moja ikiwa na pembejeo ya vipashio msingi 512 na matokeo ya vipashio msingi 114. Modeli yetu mpya inajulikana kama AfriTeVa V2, modeli yenye vigezo 428M.

## 3.2 Kazi za Tathmini

## 3.2.1 Kujibu Maswali kati ya Lugha

Tulitathmini modeli zetu kwenye seti ya majaribio ya AfriQA Ogundepo et al. (2023), seti ya data ya kujibu maswali kati ya lugha yenye maswali katika lugha 10 za Afrika na vifungu bora vya dhahabu kwa Kiingereza au Kifaransa. Tulitathmini katika mipangilio ya QA ya kuzalisha kati ya lugha ya zero-shot kwa kutumia hoja za lugha-husika na vifungu bora vya dhahabu vilivyotolewa kwa Kiingereza.

## 3.2.2 Tafsiri ya Mashine

Tulitathmini kwa kutumia MAFAND-MT (Adelani et al., 2022) − kipimo cha tafsiri ya mashine katika kikoa cha habari. MAFAND-MT ina sentensi elfu chache za mafunzo ya sambamba (sentensi 2,500-30,000) kwa lugha 16 za Afrika, ni bora kwa ajili ya tathmini ya ufanisi wa kurekebisha LMs zilizofunzwa kwa lugha na maeneo mapya.

## 3.2.3 Ufupishaji

Kwa ufupishaji, tunatumia XL-Sum (Hasan et al., 2021), seti ya data ya ufupishaji dhahania ambayo inashughulikia lugha 44, ikiwemo lugha 9 za Afrika. Waandishi wanaweka baseline imara katika lugha zenye rasilimali chache na nyingi katika seti ya data kupitia finetuning ya lugha nyingi ya mT5.

## 3.2.4 Uainishaji wa Maandishi

Tunatumia seti ya data ya uainishaji wa mada za habari iliyoletwa hivi karibuni na Adelani et al. (2023) kwa lugha 16 za Afrika, MasakhaNews. Waandishi wanaanzisha baseline nyingi kwenye seti ya data kwa kutumia modeli za kawaida za ujifunzaji wa mashine na kufanyia marekebisho maalum au kuchochea modeli za lugha.

## 3.3 Modeli za Msingi

Tunalinganisha modeli yetu mpya, AfriTeVa V2, na vibadala vya msingi vya modeli zilizopo za lugha nyingi za T5: mT5 (Xue et al., 2021), ByT5 (Xue et al., 2022) na FlanT5 (Chung et al., 2022), pamoja na modeli zenye mwelekeo wa Afrika: AfriTeVa (Ogundepo et al., 2022), AfriMT5 & AfriByT5 (Adelani et al., 2022).

mT5 ilifunzwa awali kwenye korasi ya mC4 ambayo ni hatua ya kuanzia kwa kazi hii wakati ByT5 ni urekebishaji wa kiwango cha baiti wa modeli ya mT5. FlanT5 ni T5 iliyofanyiwa marekebisho maalum kwa maelekezo kwa utendaji ulioboreshwa. Modeli za AfriTeVa, AfriMT5 na AfriByT5 zinatoa ulinganisho wa karibu zaidi kutokana na asili na mwelekeo wa utafiti wetu. Wakati AfriTeVa ni modeli ya T5 iliyofunzwa awali kwenye korasi ndogo (∼1GB), AfriMT5 & AfriByT5 zimerekebishwa kutoka kwa modeli za mT5 na ByT5 kwa kutumia mafunzo ya awali endelevu. Mbali na AfriTeVa, AfriTeVa V2 ina takriban 26% vigezo vichache kuliko modeli nyingine za msingi.

p04-01.png

Jedwali la 2: Matokeo ya MAFAND-MT: Tathmini inafanywa kwa kutumia alama ya BLEU na tunapata utendaji bora zaidi kwa wastani katika lugha zote katika mielekeo yote ya en-xx na xx-en, isipokuwa kwa ibo na pcm.

## 4 Matokeo na Majadiliano

## 4.1 Utendaji wa Kazi za Mkondo wa Chini

Katika sehemu hii, tunalinganisha AfriTeVa V2 na modeli za msingi kwenye kazi zilizochaguliwa. Kwa kila kazi ya mkondo wa chini, tunatathmini chini ya hali sawa. Tulifanya urekebishaji wa kila lugha kwa tafsiri ya mashine na uainishaji wa maandishi, urekebishaji wa lugha nyingi kwa hatua zaidi ya 35K kwa ufupishaji.

## 4.1.1 Kujibu Maswali kati ya Lugha:

AfriTeVa V2 inapata matokeo ya kuvutia sana katika kazi ya kujibu maswali kati ya lugha, hasa kwa lugha zilizo katika data yetu ya mafunzo ya awali. Tunarekebisha vizuri kwenye seti ya mafunzo ya seti ya data ya Squad 2.0 (Rajpurkar et al., 2016) na kutathmini utendaji wa modeli kwenye seti ya majaribio ya AfriQA. Tunalinganisha utendaji kwenye utabiri wa kuzalisha jibu la kifungu bora, kwa maswali ya ndani ya lugha na vifungu vya Kiingereza. Jedwali la 4 linaonyesha kuwa AfriTeVa V2 inapata alama bora zaidi za F1 na usahihi wa Kulingana Kabisa (∼2×) katika lugha 6 kati ya 7 ikilinganishwa na kutumia mT5-Base kama modeli ya msingi.

## 4.1.2 Tafsiri ya Mashine

Tunaona alama za juu za BLEU wakati wa kutafsiri kutoka lugha za Afrika kwenda Kiingereza kuliko katika mwelekeo wa kinyume. Kulingana na Jedwali la 2, tunapata alama bora kwa wastani, tukizipita modeli za msingi za mT5 na AfriMT5 kwa ∼1-3 pointi. Ingawa modeli zote za mtindo wa ByT5 zinaonyesha ufanisi mkubwa zaidi ya modeli za mT5, AfriTeVa V2 inaboresha mara kwa mara matokeo yote mawili kwa lugha zote isipokuwa ibo na pcm, lugha ya krioli yenye msingi wa Kiingereza.

## 4.1.3 Ufupishaji

Tunafanya mafunzo ya lugha nyingi kwa hatua 35,000 na kuchukua sampuli ya kila kundi kutoka lugha moja. Jedwali 3 linaonyesha kwamba tunalingana na utendaji wa mT5 kwenye orm & pcm na kupata maboresho juu ya alama za msingi za Rouge kwa lugha nyingine tunazozingatia, huku yor ikinufaika zaidi.

## 4.1.4 Uainishaji wa Maandishi

Matokeo yetu kwa kazi ya uainishaji wa habari yameonyeshwa katika Jedwali 1. Tunafanya fine-tuning ya AfriTeVa V2 kwenye MasakhaNews kwa kila lugha, tukiunda kama kazi ya maandishi-kwa-maandishi kwa kutabiri darasa la kila makala katika mfuatano wa usimbuaji na kuripoti matokeo ya mbegu 3 za nasibu. Kwa wastani, AfriTeVa V2 inatoa alama bora za F1 katika lugha zote na ina alama bora ya F1 kwenye lugha 10 kati ya 16.

## 4.2 Mjadala

## 4.2.1 Matokeo kwa Kipidgin cha Nigeria

AfriTeVa V2 haizidi baseline za uainishaji wa maandishi, tafsiri ya mashine na ufupishaji kwenye Lugha ya Pidgin ya Nigeria (pcm). Tunabainisha kuwa AfriTeVa V2 haikufunzwa awali kwa Pidgin ya Nigeria. Kwa vile Pidgin ya Nigeria ni kreoli inayotokana na Kiingereza, modeli zilizofunzwa awali kwa kiasi kikubwa cha maandishi ya Kiingereza zinatarajiwa kuwa na utendaji mzuri kwa lugha hiyo. Hata hivyo, AfriTeVa V2 ilifunzwa awali kwa maandishi ya Kiingereza machache zaidi kuliko baseline tunazozilinganisha, isipokuwa AfriTeVa. Hata hivyo, tunapata matokeo kwa Pidgin ya Nigeria ambayo yana ushindani na baseline bora katika kazi za tathmini.

## 4.2.2 Athari za Ubora wa Data kwenye LM

Kazi za awali zimeonyesha uwiano kati ya ubora wa data inayotumika katika kufunza awali modeli na utendaji wa modeli iliyofunzwa (Rae et al., 2021; Kreutzer et al., 2022; Hernandez et al., 2022). Uboreshaji wa AfriTeVa V2 juu ya baseline katika kazi za mkondo wa chini unapendekeza kuwa hii ni kweli. Tunabainisha kuwa AfriTeVa V2 inafanya vizuri zaidi kuliko AfriMT5 na AfriByT5 kubwa zaidi (Alabi et al., 2022) ambazo zilifunzwa kwa korasi ya mC4 isiyochujwa.

p05-01.png

Jedwali 3: Matokeo ya XL-SUM: Utendaji kulingana na Rouge-1, Rouge-2 na Rouge-L. AfriTeVa V2 kwa ujumla ina ufanisi zaidi kuliko mT5.

p05-02.png

Jedwali 4: Matokeo ya Kujibu Maswali Kati ya Lugha: Alama za Usahihi za F1 na Usawa Kamili (EM) kwenye seti ya majaribio ya AfriQA (Ogundepo et al., 2023). Kwa vipimo vyote viwili, AfriTeVa V2 ina utendaji bora kuliko mT5 isipokuwa kwa twi.

Hata hivyo, seti yetu ya data ya mafunzo ya awali, WURA, ina takriban mara 1.5 zaidi ya data kuliko mC4 inavyo katika lugha 16 za Afrika. Kwa hivyo, majaribio zaidi yanahitajika ili kutenganisha athari za kiwango na zile za ubora wa data.

## 5 Modeli Kubwa ya AfriTeVa V2

Pia tunafundisha awali toleo kubwa la AfriTeVa V2 kwa kutumia usanidi sawa wa modeli ya T5-large isipokuwa kwa ukubwa wa msamiati ambao tunauweka kuwa 150,000, sawa na usanidi wa AfriTeVa V2 (base) kama ilivyoelezwa kwa kina katika kifungu kidogo cha 3.1. Tunawasilisha ufanisi wa kuongeza ukubwa wa modeli kwenye kazi za ufupishaji na uainishaji wa mada za habari katika Kiambatisho C.

## 6 Kazi Zinazohusiana

Kutokuwepo kwa korasi kubwa ya lugha moja daima imekuwa changamoto kuu ya kutumia faida za mafunzo ya awali ya kujisimamia kwa ajili ya kujenga uwakilishi na modeli za lugha kwa lugha za Afrika. Korasi inayopatikana zaidi ni hasa kutoka korasi za kidini kama vile Biblia (Resnik et al., 1999) au JW300 (Agić na Vulić, 2019), Wikipedia na hifadhi ya Common Crawl. Hii ya pili mara nyingi ina matatizo makubwa ya ubora (Kreutzer et al., 2022).

Kazi za awali za kujenga modeli za uwakilishi wa maneno kwa lugha za Afrika zilionyesha umuhimu wa kuunda upachikaji wa FastText kwa data ndogo ya ubora wa juu (Alabi et al., 2020) kuliko upachikaji wa FastText uliofunzwa awali uliotengenezwa kutoka data ya common crawl yenye kelele zaidi. Kupata data hiyo ya ubora wa juu ni kazi ngumu kwani ilihusisha kukusanya vyanzo kadhaa vilivyothibitishwa kwa mikono. Hivyo, kazi za awali zimetanguliza uchujaji wa data ya common crawl ili kutoa seti ya data ya ubora bora kwa mafunzo ya awali (Conneau et al., 2020; Ortiz Suárez et al., 2019; Xue et al., 2021; Bapna et al., 2022). Hata hivyo, matatizo ya ubora bado yanaendelea katika korasi hizo zilizochujwa. Njia mbadala ya hii kimsingi ni kukusanya data ya ubora wa juu kwa lugha za Afrika hasa kutoka vyanzo vilivyothibitishwa (Ogueji et al., 2021; Leong et al., 2022; Palen-Michel et al., 2022). Hata hivyo, hii mara nyingi husababisha korasi ya ukubwa mdogo.

Modeli za sasa zenye utendaji wa kuvutia kwenye lugha za Afrika hujumlisha tu data za ubora wa chini na data za ubora wa juu kwa ajili ya mafunzo ya awali (Alabi et al., 2022; Adebara et al., 2022). Ubora wa modeli hizi unamaanisha kwamba lazima kuwe na sehemu kubwa za data ambazo zina ubora mzuri. Kwa lengo hili, tulichuja kwa utaratibu na kwa ukali data hizi za ubora wa chini kutoka korasi ya mC4 kwa lugha za Afrika, sawa na mbinu ya seti ya data ya OSCAR. Kwa ufahamu wetu bora, hakuna kazi ya awali iliyofanya hivi. Seti ya data ya OSCAR ina nyaraka chache tu kwa lugha za Afrika k.m., 37.2MB kwa seti ya data ya Kiafrikana wakati korasi yetu iliyochujwa ina zaidi ya 4.5 GB.

## 7 Hitimisho

Katika kazi hii, tunalenga kushughulikia ukosefu wa seti kubwa ya data ya mafunzo ya awali yenye ubora kwa lugha za Afrika. Ingawa kazi za awali zimeangazia masuala ya ubora katika seti ya data ya mafunzo ya awali iliyopo kama vile mC4, tunaonyesha jinsi seti hizi za data zinavyoweza kuboreshwa kwa kukagua vyanzo vya nyaraka zake na kujumuisha mbinu kali za uchujaji wa data. Ili kuangazia ufanisi wa mbinu yetu na umuhimu wa seti hii mpya ya data, tunafunza modeli mpya ya T5, AfriTeVa V2, kwenye seti yetu ya data. Majaribio yetu yanaonyesha maboresho makubwa katika vigezo vya sasa vya NLP kwa lugha za Afrika, yakisisitiza athari ya data bora ya mafunzo ya awali katika kufunza modeli za lugha.

## Mapungufu

Uwakilishi wa seti yetu ya data unaleta kizuizi kinachowezekana. Licha ya juhudi zetu za kukusanya data kutoka tovuti nyingi za habari za Afrika, inawezekana kwamba seti yetu ya data haijakamata kikamilifu upana na utofauti wa makala ya habari za Afrika. Utegemezi wa tovuti mahususi na utumiaji wa seti ya data ya mC4, pamoja na korasi zilizopo, unaweza kuanzisha upendeleo wa asili ambao kazi yetu haishughulikii.

Zaidi ya hayo, utekelezaji wetu wa mbinu za uchujaji wa ngazi kadhaa, ikiwemo uondoaji wa maudhui yasiyo ya kiisimu katika lugha lengwa, hauhakikishii uondoaji kamili wa maandishi yote katika lugha tofauti au maudhui mengine yenye sumu ambayo yanaweza kuwepo katika korasi iliyopo.

Mwisho, tunakiri haja ya kazi ya baadaye kujumuisha lugha zaidi za Afrika. Seti yetu ya data inashughulikia lugha 16 pekee, ikizuia uwezo wa kujumlisha wa matokeo yetu katika anuwai pana ya lugha zinazozungumzwa Afrika.

## Shukrani

Utafiti huu uliungwa mkono kwa sehemu na Baraza la Utafiti wa Sayansi Asilia na Uhandisi (NSERC) la Kanada na ruzuku ya AI kwa Manufaa ya Kijamii kutoka Taasisi ya AI ya Waterloo. Rasilimali za kikokotoo zilitolewa na Compute Ontario na Compute Canada. Pia tunashukuru mpango wa Google TRC kwa kutupatia ufikiaji bila malipo wa TPU ya wingu.

## Maelezo

1 Ingawa OSCAR (Suarez et al., 2019; Abadji et al., 2022) inajumuisha lugha 6 za Afrika, tatu kati yazo zina takriban hati 1000. Lugha zote 6 ni chini ya 200MB

2 Wura inamaanisha Dhahabu katika Kiyoruba – kwa kusafisha zaidi, ubora wa data na modeli yetu unaboreshwa.

3 https://www.kaggle.com/datasets/rtatman/stopword-lists-for-african-languages

4 Kutokana na kikwazo cha nafasi, tunajumuisha matokeo katika kiambatisho.

5 https://oscar-project.org/

6 Sifa ya jina la seva ya kiolesura cha URL ni mfuatano ulio na jina la kikoa la URL

7 Baadhi ya majina ya mwenyeji yanaweza kuwa yamehamia anwani mpya au kuzimwa kabisa. Katika hali kama hizo, tunakagua Internet Archive.

8 https://github.com/theyorubayesian/otelemuye

9 https://developers.google.com/search/docs/crawling-indexing/robots/intro

10 https://github.com/castorini/AfriTeVa-keji#dataset

## Marejeo

Julien Abadji, Pedro Ortiz Suarez, Laurent Romary, and Benoît Sagot. 2022. Towards a Cleaner DocumentOriented Multilingual Crawled Corpus. ArXiv, abs/2201.06642.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. SERENGETI: Massively Multilingual Language Models for Africa. ArXiv, abs/2212.10785.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Rabiu Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris C. Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Z. Abbott, Mohamed Ahmed, Millicent A. Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing K. Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. In North American Chapter of the Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris C. Emezue, Sana Sabah Al-Azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Rabiu Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka Ijeoma Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin A. Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. 2023. MasakhaNEWS: News Topic Classification for African languages. ArXiv, abs/2304.09972.

Željko Agić and Ivan Vulić. 2019. JW300: A Wide-Coverage Parallel Corpus for Low-Resource Languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David R. Mortensen, Noah A. Smith, and Yulia Tsvetkov. 2023. Do All Languages Cost the Same? Tokenization in the Era of Commercial Language Models. ArXiv, abs/2305.13707.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. Curated Embeddings for Low-Resourced Languages: The Case of Yoruba and Twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In International Conference on Computational Linguistics.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi N. Baljekar, Xavier García, Wolfgang Macherey, Theresa Breiner, Vera Axelrod, Jason Riesa, Yuan Cao, Mia Xu Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, Apurva Shah, Yanping Huang, Z. Chen, Yonghui Wu, and Macduff Hughes. 2022. Building Machine Translation Systems for the Next Thousand Languages. ArXiv, abs/2205.03983.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the Wild: Unexpected Challenges on the Path to a Thousand-Language Web Text Corpus. ArXiv, abs/2010.14571.

Hyung Won Chung, Le Hou, S. Longpre, Barret Zoph, Yi Tay, William Fedus, Eric Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Dasha Valter, Sharan Narang, Gaurav Mishra, Adams Wei Yu, Vincent Zhao, Yanping Huang, Andrew M. Dai, Hongkun Yu, Slav Petrov, Ed Huai hsin Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. 2022. Scaling Instruction-Finetuned Language Models. ArXiv, abs/2210.11416.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised Cross-lingual Representation Learning at Scale. In Annual Meeting of the Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised Cross-lingual Representation Learning at Scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In North American Chapter of the Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Oluwadara Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris C. Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing K. Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Rabiu Gwadabe, Mboning Tchiaze Elvis, Ikechukwu E. Onyenwe, Gratien Gualbert Atindogbé, Tolulope Anu Adelani, Idris Akinade, Olanrewaju Samuel, Marie-Rosette Nahimana, Th'eogene Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou T. Traoré, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abubakar Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-Speech Tagging for Typologically Diverse African Languages. In Annual Meeting of the Association for Computational Linguistics.

Guillaume Lample and Alexis Conneau. 2019. Cross-lingual Language Model Pretraining. In Neural Information Processing Systems.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Samin, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-Sum: Large-Scale Multilingual Abstractive Summarization for 44 Languages. In Findings.

Danny Hernandez, Tom Brown, Tom Conerly, Nova DasSarma, Dawn Drain, Sheer El-Showk, Nelson Elhage, Zac Hatfield-Dodds, Tom Henighan, Tristan Hume, et al. 2022. Scaling Laws and Interpretability of Learning from Repeated Data. ArXiv, abs/2205.10487.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Taku Kudo and John Richardson. 2018. SentencePiece: A Simple and Language Independent Subword Tokenizer and Detokenizer for Neural Text Processing. In Conference on Empirical Methods in Natural Language Processing.

Colin Leong, Joshua Nemecek, Jacob Mansdorfer, Anna Filighera, Abraham Owodunni, and Daniel Whitenack. 2022. Bloom Library: Multimodal Datasets in 300+ Languages for a Variety of Downstream Tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8608–8621, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672.

Kelechi Ogueji, Yuxin Zhu, and Jimmy J. Lin. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. Proceedings of the 1st Workshop on Multilingual Representation Learning.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz DIOP, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen H. Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Aremu Anuoluwapo, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amuok, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending Small Data Pretraining Approaches to Sequence-to-Sequence Models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135.

Pedro Javier Ortiz Suárez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous Pipelines For Processing Huge Corpora on Medium to Low-Resource Infrastructures. Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, pages 9 – 16, Mannheim. Leibniz-Institut für Deutsche Sprache.

Chester Palen-Michel, June Kim, and Constantine Lignos. 2022. Multilingual Open Text Release 1: Public Domain News in 44 Languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 2080–2089, Marseille, France. European Language Resources Association.

Aleksandar Petrov, Emanuele La Malfa, Philip H. S. Torr, and Adel Bibi. 2023. Language Model Tokenizers Introduce Unfairness Between Languages. ArXiv, abs/2305.15425.

Jack W Rae, S Borgeaud, T Cai, K Millican, J Hoffmann, HF Song, J Aslanides, S Henderson, R Ring, S Young, et al. 2021. Scaling Language Models: Methods, Analysis & Insights from Training Gopher (2021). ArXiv, abs/2112.11446.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the Limits of Transfer Learning With a Unified Text-to-Text Transformer. The Journal of Machine Learning Research, 21(1):5485–5551.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. SQuAD: 100,000+ Questions for Machine Comprehension of Text. In Conference on Empirical Methods in Natural Language Processing.

Philip Resnik, Mari Broman Olsen, and Mona T. Diab. 1999. The Bible as a Parallel Corpus: Annotating the 'Book of 2000 Tongues'. Computers and the Humanities, 33:129–153.

Adam Roberts, Hyung Won Chung, Anselm Levskaya, Gaurav Mishra, James Bradbury, Daniel Andor, Sharan Narang, Brian Lester, Colin Gaffney, Afroz Mohiuddin, Curtis Hawthorne, Aitor Lewkowycz, Alexandru Salcianu, Marc van Zee, Jacob Austin, Sebastian Goodman, Livio Baldini Soares, Haitang Hu, Sasha Tsvyashchenko, Aakanksha Chowdhery, Jasmijn Bastings, Jannis Bulian, Xavier García, Jianmo Ni, Andrew Chen, Kathleen Kenealy, J. Clark, Stephan Lee, Daniel H Garrette, James Lee-Thorp, Colin Raffel, Noam M. Shazeer, Marvin Ritter, Maarten Bosma, Alexandre Passos, Jeremy B. Maitin-Shepard, Noah Fiedel, Mark Omernick, Brennan Saeta, Ryan Sepassi, Alexander Spiridonov, Joshua Newlan, and Andrea Gesmundo. 2022. Scaling Up Models and Data with t5x and seqio. ArXiv, abs/2203.17189.

Noam M. Shazeer. 2020. GLU Variants Improve Transformer. ArXiv, abs/2002.05202.

Pedro Ortiz Suarez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous Pipeline for Processing Huge Corpora on Medium to Low Resource Infrastructures.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. ByT5: Towards a Token-Free Future with Pre-trained Byte-to-Byte Models. Transactions of the Association for Computational Linguistics, 10:291–306.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A Massively Multilingual Pre-trained Text-to-Text Transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Judit Ács. 2019. Exploring BERT's Vocabulary.

## A Data

## A.1 Ukaguzi wa mC4

Tunalenga kubaini mbinu za kiutendaji ambazo zina uhakika wa kutusaidia kutoa kwa haraka na kwa uaminifu maandishi ya lugha moja ya ubora wa juu katika lugha za Afrika ndani ya mC4. Kwanza, tunapunguza URL ya chanzo ya kila hati hadi jina la seva yake na kuhifadhi orodha ya majina ya seva ya kipekee yaliyopo kwa kila lugha. Kwa kila lugha, kwanza tunachukua sampuli ya jina la seva kisha tunachukua sampuli ya hati 20 zilizotoka kwenye jina la seva lililochukuliwa. Mkakati huu wa sampuli hauruhusu tu kukagua hati na vyanzo vingi zaidi kwa haraka, bali pia unaturuhusu kufuatilia masuala yaliyopo ya ubora hadi kwenye URL za chanzo zilizozalisha hati hizo. Tunafuata mikakati ya ukaguzi isiyo ya kitaalamu iliyopendekezwa na Kreutzer et al. (2022). Zaidi ya hayo, pia tunatembelea URL ya jina la seva ili kubaini madhumuni yake kwa wazungumzaji wa lugha hiyo na kutafsiri aya katika hati hiyo kwa kutumia Google Translate.

## A.2 Utambazaji wa Wavuti

Tunatoa programu huria ya Otelemuye, mfumo unaoweza kupanuliwa kwa ajili ya utambazaji wa wavuti kwa kiwango kikubwa. Katika kazi yetu, tunatambaa kwa kasi salama isiyoharibu utendaji wa tovuti na tunaheshimu sheria ambazo tovuti huchapisha katika robots.txt zao. Inapowezekana, tunajumuisha kategoria ambayo kila makala ilichapishwa. Taarifa hii inaweza kuwa muhimu kwa utambuzi wa vikoa katika seti yetu ya data. Pia tunatoa orodha ya URL za juu za hati kwa kila lugha na tunawaalika wazungumzaji asilia kukagua vyanzo hivi ili kutusaidia kuboresha ubora wa WURA.

p09-01.png

Jedwali la 5: Uzazi wa Kigawanyaji: Tunapima uzazi wa vigawanyaji vyetu vyenye ukubwa tofauti wa msamiati kwa kutumia seti ya data ya MasakhanePOS. Kigawanyaji cha 150k kinatoa ubadilishanaji bora zaidi katika ukubwa na alama za uzazi katika lugha zote, hasa katika usanidi wa pili wa sampuli.

## B Utokenishaji

Katika mazingira ya lugha nyingi, muundo wa vigawanyaji tokeni una athari kubwa kwa manufaa ya kazi za mkondo wa chini na gharama ya makisio ya modeli za lugha katika lugha mbalimbali (Petrov et al., 2023; Ahia et al., 2023). Tunabainisha utendaji wa vigawanyaji tokeni vyetu kwa kutumia kipimo cha uzazi (Ács., 2019), kinachofafanuliwa kama idadi ya vipande vya maneno vinavyoundwa kwa kila neno (au kwa kila seti ya data) na kigawanyaji tokeni. Tunakokotoa kipimo cha uzazi kwenye lugha zinazoshughulikiwa na MasakhanePOS (Dione et al., 2023).

Tunafunza modeli nyingi za lugha za unigram kwenye seti yetu ya data kwa kutumia Sentencepiece (Kudo and Richardson, 2018) zenye ukubwa wa msamiati kuanzia 100,000 hadi 250,000. Kama inavyoonyeshwa katika Jedwali la 6 hapo juu, ukubwa wa seti zetu za data hutofautiana kwa viwango vya ukubwa kati ya lugha. Ili kupunguza utendeaji usio wa haki kwa lugha zenye rasilimali chache zaidi kati ya zile tunazozingatia, tunafuata Guillaume Lample na Alexis Conneau (2019) kujifunza modeli za lugha za unigram kwenye sentensi zilizochukuliwa kwa sampuli kulingana na usambazaji wa multinomial wenye uwezekano q<sub>ii=1...N</sub> uliokokotolewa kama ifuatavyo:

p09-patch01.png

N inaashiria idadi ya lugha na n<sub>i</sub>, idadi ya sentensi katika lugha i. Tunabainisha hii kama usanidi wa sampuli ①. Pia tunachunguza usanidi wa sampuli ② ambapo tunaongeza sampuli zaidi kwa lugha ambazo bado hazina uwakilishi wa kutosha baada ya kuchukua sampuli za sentensi kwa uwezekano uliokokotolewa. Kwa urahisi, baada ya kukokotoa uwezekano kwa kutumia ①, tunaongeza sampuli kwa kizidisho cha 10 kwa ibo, kin, nya, sna, sot, tir, xho, na kizidisho cha 5 kwa amh, arz, mlg, som. Tunafanya uchaguzi huu wa kizidisho cha kuongeza sampuli kwa kuzingatia kiwango cha juu cha data tunachoweza kufunza nacho kutokana na rasilimali zetu za CPU. Uzazi wa vigawanyaji tokeni vilivyofunzwa kwenye sentensi zilizopatikana kwa usanidi wote wa sampuli umeonyeshwa katika Jedwali la 5.

p10-01.png

Jedwali la 6: Takwimu za Seti ya Data ya WURA: Tunatoa hesabu ya makala yaliyokusanywa kwa kutambaa, makala ya Wikipedia, makala asili ya mC4, na ukubwa wa mwisho kabla ya uchujaji wa kiwango cha kifungu kwa kila lugha. Kwa jumla, tuna makala ~4.7M, zaidi ya mara 1.5 ya kile mC4 inacho katika lugha 16 za Afrika.

p10-02.png

Jedwali la 7: Matokeo ya XL-SUM: Utendaji kulingana na Rouge-1, Rouge-2 na Rouge-L. AfriTeVa V2 Large inazidi AfriTeVa V2 Base katika lugha zote zilizozingatiwa.

p10-03.png

Jedwali la 8: Matokeo ya Uainishaji wa MasakhaNews: Tathmini inafanywa kwa kutumia alama ya F1 iliyopimwa na alama zilizoonyeshwa ni wastani katika mbegu 3. AfriTeVa V2 Large inaboresha kidogo matokeo ya Base.

Katika usanidi wote ① na ②, tunapata usawa bora kati ya mgawanyo wa uzazi katika lugha na ukubwa wa msamiati katika 150,000. Vigawanyaji maneno vilivyopatikana kutoka ② vinafanya vizuri zaidi kwa jumla, vikiboresha uzazi kwa kiasi kikubwa kwa ibo, kin, nya, sna, xho, yor na zul bila kuathiri uzazi wa hau na swa vibaya.

## C AfriTeVa V2 Kubwa

Pia tunafanya mafunzo ya awali ya toleo kubwa la AfriTeVa V2 na kuwasilisha ufanisi wake kwenye ufupishaji (Jedwali 7) na uainishaji (Jedwali 8). Kwa ufupishaji, tunarekebisha modeli zote mbili kwa epoka 10 na kufanya makisio kwa kutumia utafutaji wa boriti wenye upana wa 4. Tunapata maboresho juu ya modeli ya msingi katika kazi zote mbili, hasa kwa ufupishaji ambapo ibo inanufaika zaidi.
