> Machine translation (sw) of "How Good are Commercial Large Language Models on African Languages?" by Jessica Ojo, Kelechi Ogueji, https://arxiv.org/abs/2305.06530, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MIFANO MIKUBWA YA LUGHA YA KIBIASHARA NI BORA KIASI GANI KWENYE LUGHA ZA AFRIKA?

Jessica Ojo, Kelechi Ogueji

**Taasisi**  
Jessica Ojo  
Masakhane  
  
Kelechi Ogueji  
Masakhane  


## MUHTASARI

Maendeleo ya hivi karibuni katika Uchakataji wa Lugha Asilia (NLP) yamesababisha kuenea kwa modeli kubwa za lugha zilizofunzwa awali. Modeli hizi zimethibitishwa kutoa utendaji mzuri, kwa kutumia ujifunzaji katika muktadha, hata kwenye kazi na lugha ambazo hazijakutana. Pia zimewekwa wazi kama API za kibiashara kama aina ya modeli ya lugha kama huduma, zikiwa na kupitishwa kwa wingi. Hata hivyo, utendaji wao kwenye lugha za Afrika bado haujulikani kwa kiasi kikubwa. Tunatoa uchambuzi wa awali wa mifano mikubwa ya lugha ya biashara kwenye kazi mbili (tafsiri ya mashine na uainishaji wa maandishi) katika lugha nane za Afrika, zinazofunikia familia tofauti za lugha na maeneo ya kijiografia. Matokeo yetu yanaonyesha kuwa mifano ya lugha ya kibiashara huzalisha matokeo ya chini ya wastani katika lugha za Afrika. Pia tunagundua kuwa modeli zinafanya vizuri zaidi kwenye uainishaji wa maandishi kuliko tafsiri ya mashine. Kwa ujumla, matokeo yetu yanatoa wito wa kuchukua hatua ili kuhakikisha kuwa lugha za Afrika zinawakilishwa vizuri katika mifano ya lugha kubwa za kibiashara, kutokana na umaarufu wao unaoongezeka.

## 1 UTANGULIZI

Modeli kubwa za lugha zimepanda mbele katika Uchakataji wa Lugha Asilia (NLP). Modeli hizi zimethibitishwa kufikia utendaji wa kiwango cha juu kabisa (state-of-the-art) katika kazi kadhaa. Katika miaka ya hivi karibuni, msisitizo umebadilika kutoka kwa mfano wa pretrain-finetune (Howard & Ruder, 2018; Devlin et al., 2019; Liu et al., 2019; Raffel et al., 2020) hadi kujifunza katika muktadha (Brown et al., 2020; Lin et al., 2021; Wei et al., 2022a; Chowdhery et al., 2022; Chung et al., 2022; Sanh et al., 2022; Dong et al., 2023). Ujifunzaji katika muktadha huthibitisha kwamba kutoa mifano maalum ya kazi kwa modeli kubwa za lugha huruhusu zifanye vizuri kwenye mifano ya majaribio ya kazi hiyo, yote bila kusasisha vigezo vya modeli. Hii imesababisha kupungua kwa gharama za kukokotoa na kufanya iwezekane kuunda modeli za lugha-kama-huduma (Sun et al., 2022), katika mfumo wa Violesura vya Kuandaa Programu (API) za kibiashara. Modeli za lugha za kibiashara zimeenea sana. Kwa muktadha, ChatGPT iliyotolewa hivi karibuni ilipata watumiaji milioni 100 katika miezi miwili, ikifanya iwe programu ya matumizi inayokua kwa kasi zaidi katika historia ya hivi karibuni. Kutokana na utawala wao na kuongezeka kwao kusikoepukika, ni muhimu kuelewa jinsi mifano hii inavyofanya kazi katika lugha za Kiafrika. Kwa hivyo, tunawasilisha juhudi za awali za kuziba pengo hili kwa kutathmini mifano miwili ya lugha kubwa ya kibiashara kwa kutumia kujifunza katika muktadha wa lugha za Afrika. Tathmini inafanywa kwenye kazi mbili - uainishaji wa maandishi na tafsiri ya mashine. Majaribio yetu, yaliyohusisha lugha 8 za Kiafrika kutoka familia tofauti za lugha na maeneo tofauti ya kijiografia, yanaonyesha kuwa mifano ya lugha za kibiashara haifanyi kazi vizuri katika lugha za Kiafrika. Hasa, tunaona tofauti kubwa katika utendaji, ikitegemea kazi ya ukadiriaji - modeli hufanya vizuri zaidi kwa uainishaji wa maandishi kuliko tafsiri ya mashine. Kazi yetu inatoa mwanga juu ya haja ya kuhakikisha ujumuishaji wa lugha za Afrika katika maendeleo ya mifano ya lugha za kibiashara, kutokana na matumizi yao yasiyoepukika katika maisha yetu ya kila siku.

## 2 KAZI ZINAZOHUSIANA

## 2.1 Kujifunza katika muktadha

Matumizi ya mifano ya lugha iliyofunzwa awali imekuwa mbinu de-facto ya kutatua kazi za uchakataji wa lugha asilia (NLP). Modeli za awali kama vile BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019) na T5 (Raffel et al., 2020) kwa kiasi kikubwa hufuata mpangilio wa mafunzo ya awali kisha uboreshaji (pretrain-finetune) (Howard & Ruder, 2018). Katika mbinu hii, mfano uliofunzwa mapema unarekebishwa kwa kazi ya mkondo wa chini, kama vile uainishaji wa maandishi, na kisha kutumika kwa kazi hiyo. Ingawa hii inafanya kazi vizuri sana, ina upungufu kadhaa. Kwa mfano, modeli zilizoboreshwa kwa kawaida ni maalum kwa kazi, na hii inamaanisha kwamba mtu anapaswa kudumisha modeli tofauti kwa kazi tofauti. Zaidi ya hayo, ukubwa unaoongezeka wa miundo ya lugha iliyofunzwa mapema (Kaplan et al., 2020) unamaanisha kuwa inazidi kuwa ghali kufanyia marekebisho maalum miundo hiyo mikubwa mno. Suluhisho moja ambalo limeonyesha kuwa maarufu katika wakati wa hivi karibuni ni ujifunzaji katika muktadha (Brown et al., 2020; Schick & Schütze, 2021; Wei et al., 2022a; Chowdhery et al., 2022; Chung et al., 2022; Sanh et al., 2022; Dong et al., 2023). Wazo la msingi nyuma ya mbinu hii ni kuwezesha miundo ya lugha iliyozoezwa kimbele kujifunza kutokana na mifano iliyo ndani ya muktadha. Katika mpangilio huu, mtumiaji anatoa ingizo kwa modeli ya lugha iliyofunzwa awali kwa mifano michache iliyowekewa lebo ya kazi inayofuata muundo mahususi, na mifano isiyo na lebo inayohitaji kutabiriwa (Wei et al., 2022c; Liu et al., 2022; Wei et al., 2022b). Ujifunzaji katika muktadha pia unaweza kufanya kazi katika mpangilio wa bila mifano ambapo hakuna mifano yenye lebo inayojumuishwa katika ingizo. Ujifunzaji katika muktadha unafanya kazi vizuri sana na ni bora kwa sababu hakuna mabadiliko kwa vigezo vya mfano. Kutokana na hayo, gharama za kukokotoa hupunguzwa kwa kiasi kikubwa na inakuwa inawezekana kutoa modeli za lugha kama huduma (Sun et al., 2022). API za biashara zinategemea sana ujifunzaji katika muktadha kwa sababu hii ni njia kuu ambayo watumiaji wanafanya mwingiliano na mifano.

## 2.2 UJIFUNZAJI KATIKA MUKTADHA KWA LUGHA NYINGI

Modeli kubwa za lugha zimethibitika kuwa zenye mafanikio katika mazingira ya lugha nyingi. Lin et al. (2021) wanafundisha modeli kadhaa za lugha nyingi, ambapo kubwa zaidi (vigezo 7.5B) inaweka kiwango bora zaidi katika ujifunzaji kwa mifano michache kwenye lugha zaidi ya 20. Modeli yao inafanya vizuri zaidi kuliko GPT3 katika kazi kadhaa za lugha nyingi. Muennighoff et al. (2022) wanafanya uboreshaji modeli uliochochewa kwa kazi nyingi kwenye modeli za lugha zilizopata mafunzo ya awali kwa lugha nyingi na kuona uwezo wa kuvutia wa ujumlishaji wa zero-shot kwa kazi katika lugha ambazo hazijaonekana. Kufuatia matokeo kutoka kwa Blevins & Zettlemoyer (2022) kwamba seti ya data isiyo ya Kiingereza iliyopo katika korasi za mafunzo ya awali za modeli za lugha ya Kiingereza inaelezea uwezo wao wa kushangaza kati ya lugha, Chowdhery et al. (2022) huingiza kwa makusudi korasi zisizo za Kiingereza (≈ 22%) katika korasi za mafunzo ya awali za modeli yao ya PaLM na kupata utendaji wa kuvutia wa lugha nyingi kwa mifano michache. Shi et al. (2022) hutathmini GPT3 na PaLM kwenye kipimo kipya cha lugha nyingi cha hisabati cha shule ya msingi. Wao hupata kwamba kutumia hatua za katikati za kusababu katika Kiingereza kuliongoza daima kwenye matokeo yenye ushindani au yaliyo bora zaidi kuliko yale yaliyoandikwa katika lugha ya asili ya swali hilo. Wao pia waliweka hali mpya ya kisasa kwenye kipimo cha lugha nyingi cha mantiki ya kawaida, XCOPA (Ponti et al., 2020), kwa kutumia mifano michache. Zhao & Schütze (2021) wanaonyesha kuwa utoaji wa maelekezo hutoa uhamishaji bora kati ya lugha katika mipangilio ya mifano michache kuliko uboreshaji na mafunzo ya ndani ya lugha ya makisio ya lugha asilia ya lugha nyingi. Pia, Winata et al. (2021) hupima uwezo wa lugha nyingi wa mifano ya GPT (Radford et al., 2019) na T5 (Raffel et al., 2020) juu ya uainishaji wa maandishi ya madarasa mengi, na kugundua kwamba hufanya kazi vizuri katika lugha zisizo za Kiingereza zilizopewa mifano michache ya Kiingereza. Kazi sanjari (Jiao et al., 2023) zimetathmini ChatGPT kwenye tafsiri ya mashine na kupata kuwa, ingawa inashindana na API za tafsiri za kibiashara nyingine kama vile Google translate, ni dhaifu zaidi katika nyanja nyingine kama vile ya kibayolojia. Kazi nyingine inayofanyika kwa wakati huo huo (Zhang et al., 2023) inafanya utafiti juu ya utendaji wa GLM (Zeng et al., 2022) kwenye tafsiri ya mashine. Wanabainisha matokeo kadhaa ya kuvutia kuhusu athari ya kiolezo cha ingizo, mifano na lugha. Licha ya wingi wa kazi za kutoa ingizo la lugha nyingi, lugha za Afrika ni chache au hazipo kabisa katika seti za tathmini za karibu kazi hizi zote. Wakati zinapopatikana, mara nyingi hupatikana kwa kutafsiri seti za data za lugha nyingine (Yu et al., 2022) Njia hii imeonyeshwa kuwa na vitu visivyo vya kawaida vinavyoweza kuongeza utendaji wa mifumo iliyopimwa kwenye seti za data kama hizi (Artetxe et al., 2020). Kazi yetu ni tofauti na kazi zote hizi kwa sababu tunalenga tu API za mfumo wa lugha za biashara, ikizingatiwa uwepo wao. Kazi iliyo karibu zaidi na yetu ni ya wakati mmoja ya Abott et al. (2023), ambao wanatathmini GPT 3.5 kwenye utambuzi wa huluki zenye majina na tafsiri ya mashine kwa Kizulu pekee. Hata hivyo, kazi yetu ni tofauti na hii kwa sababu tunalinganisha API za biashara mbili katika tathmini ya uainishaji wa maandishi na Tafsiri ya Mashine katika lugha 8 za Afrika.

## 3 MBINU

## 3.1 SETI ZA DATA

Kutafsiriwa kwa maandishi - maandishi na tafsiri ya mashine hufanywa kwa njia mbili.

## 3.1.1 UAINISHAJI WA MAANDISHI

Tunatumia seti za data za uainishaji wa mada za habari kutoka kwa Hedderich et al. (2020) na Alabi et al. (2022). Tunachagua lugha ya Kihausa (hau) kutoka kwa Hedderich et al. (2020) ambayo ina makundi 5. Miundo ya lugha iliyofunzwa awali imeonyeshwa kufanya kazi vizuri sana kwenye seti hii ya data katika mipangilio ya mifano michache na bila mifano. Seti ya data kutoka Alabi et al. (2022) inashughulikia lugha tano, kati ya hizo tunachagua nne - Pidgin ya Nigeria (pcm), Malagasay (mlg), Somali (som), na isiZulu (zul). Kila lugha ina makundi 5, isipokuwa Kisomali chenye makundi 6. Kwa seti zote mbili za data, tunatumia mgawanyiko wa mafunzo, uthibitisho na majaribio kama vilivyotolewa na waandishi. Tunachagua lugha hizi kwa sababu zinajumuisha familia tofauti za lugha na maeneo ya kijiografia.

## 3.1.2 Tafsiri ya mashine

Tunatumia seti ya data ya tafsiri ya mashine ya MAFAND-MT kutoka Adelani et al. (2022) ambayo inajumuisha lugha 16 za Afrika. Kuendesha tafsiri kwenye API za kibiashara ni ngumu na ghali, kwa hivyo tunachagua lugha 5 kati ya 16. Lugha tano ni isiZulu (zul), Yoruba (yor), Nigerian Pidgin (pcm), Kiswahili (Swa) na Lugala (lug). Tunatumia mgawanyiko kama ilivyotolewa na waandishi.

## 3.2 MODELI

Masuala mawili ya kibiashara yanafikiriwa: ChaGPT na Cohere. Sisi kufikiria wote APIs hizi kwa sababu wao ni arguably maarufu zaidi. ChatGPT inategemea mifano ya Instruct-GPT (Ouyang et al., 2022). Imefaa zaidi kwa mazungumzo na imeonyeshwa kuwa na uwezo wa kazi kadhaa za NLP kutia ndani kuainishwa kwa maandishi, kutafsiriwa kwa mashine, kujibu maswali, na kadhalika. Tunatumia modeli ya lugha nyingi ya Cohere ambayo inategemea modeli yao ya upachikaji ya lugha nyingi. Modeli ya upachikaji inaunga mkono lugha 100, ikiwa ni pamoja na lugha 15 za Afrika. Lugha zote tunazoziangalia, isipokuwa Nigerian Pidgin, zinaungwa mkono na modeli hiyo. Hata hivyo, kutokana na ukaribu wa lugha ya Pidgin ya Nigeria na Kiingereza (Faraclas, 2008; Ogueji & Ahia, 2019; Chang et al., 2020; Ahia & Ogueji, 2020a; Lent et al., 2021; 2022), mfano unapaswa kuwa na uwezo wa kufanya vizuri kwenye seti ya data.

## 3.3 KUTOA INGIZO NA TATHMINI

Tunaelezea mbinu zetu za kutoa ingizo na tathmini kwa ajili ya uainishaji wa maandishi na tafsiri ya mashine.

## 3.3.1 UAINISHAJI WA MAANDISHI

Kuhusu Cohere, tunatumia sehemu ya mwisho ya Classify na kufuata muundo uliobainishwa katika nyaraka za API. Wakati wa kutumia ChatGPT, tunabuni maingizo kadhaa wenyewe na pia tunaiuliza ChatGPT ingizo bora kwa ajili ya uainishaji, kufuatia kazi ya wakati mmoja (Jiao et al., 2023). Tunafanya tathmini ya awali ya ingizo na kuchagua lile bora.

Ingizo letu bora linaonyeshwa hapa chini:

p04-01.png

Ambapo Sentensi ni kichwa cha habari kinachopaswa kuainishwa, Category ni mada ya habari, na LabelList ni orodha iliyotenganishwa kwa koma ya lebo zote za kipekee kwa lugha hiyo.

Kwa modeli zote mbili, tunatoa mifano miwili ya maonyesho kwa kila kategoria kutoka seti ya mafunzo. Tunachagua nasibu sampuli 100 kutoka kwenye seti ya majaribio kwa kila lugha na kufanya tathmini kwenye hii. Uonyeshi na tathmini zote zinafanywa kupitia mbegu mbili za nasibu, ili tuweze kuchagua mifano tofauti ya uonyeshi na sampuli za majaribio kwa kila lugha kwa kila mbegu ya nasibu. Tunaripoti wastani wa alama ya F1 kwa kila lugha katika mbegu zote mbili. Yapasa itambuliwe kwamba tunaamua kutathmini kwenye kikundi kidogo cha seti ya majaribio kwa sababu ya hali ya kuchosha ya kupata matokeo ya ChatGPT.

## 3.3.2 TAFSIRI YA KIMASHINE

Sisi si kutumia Cohere kwa ajili ya tafsiri ya mashine kwa sababu API yake kizazi kwa sasa inasaidia tu Kiingereza. ChatGPT inatumika kwa tathmini zetu zote za tafsiri ya mashine. Matokeo ya awali kutokana na kulinganisha tafsiri za mifano michache na bila mifano kwenye Kipidgin cha Nigeria yalionyesha kutokuwepo tofauti inayoonekana. Kwa hivyo, tunafanya tafsiri zote kwa njia ya bila mifano kwa sababu ya hali ya kuchosha na upitishaji mdogo wa kupata matokeo kutoka ChatGPT.

Tunatumia ingizo lililotumika katika kazi ya wakati mmoja (Jiao et al., 2023) ambalo linaonyeshwa hapa chini:

p04-02.png

Ambapo T GT ni lugha lengwa ambayo itatafsiriwa, na Sentensi ni sentensi ambayo itatafsiriwa. Tunachukua sampuli ya sentensi 100 kutoka seti ya majaribio ya kila lugha na kutathmini tafsiri yake kwenda na kutoka Kiingereza. Tunaripoti matokeo ya BLEU (Papineni et al., 2002) ambayo huhesabiwa kwa kutumia SacreBLEU (Post, 2018).

Imeonekana kwamba maingizo ya Kiingereza hufanya vizuri, kwa wastani, kuliko maingizo ya lugha (Lin et al., 2021; Shi et al., 2022), kwa hivyo hatuchunguzi uingizaji katika lugha lengwa kwa kazi zote mbili.

## 4 MATOKEO

## 4.1 UAINISHAJI WA MAANDISHI

Matokeo yanaripotiwa katika jedwali la 1. Kama tunavyoweza kuona, mifano yote miwili ya kibiashara inashindwa sana chini ya kiwango cha sasa cha juu kabisa (state of the art). Kwa kushangaza, modeli ya upachikaji ya lugha nyingi ya Cohere ndiyo yenye utendaji mbaya zaidi, licha ya kuunga mkono karibu lugha zote zilizotathminiwa. Nigerian Pidgin ina alama ya juu zaidi katika matokeo ya Cohere. Hii ina uwezekano mkubwa kutokana na uhusiano wake wa karibu wa kilugha na lugha ya Kiingereza, ambayo kwa kawaida hufanya sehemu kubwa ya korasi za mafunzo ya awali za modeli za lugha zilizofunzwa awali (Wenzek et al., 2020; Gao et al., 2020; Laurençon et al., 2022). ChatGPT ni mfano bora wa kibiashara, na inapata juu ya alama ya wastani ya F1 katika lugha zote. Kama ilivyo kwa Cohere, Hausa na Pidgin ya Nigeria zina alama za juu zaidi za F1. Maelezo ya korasi za mafunzo ya awali ya ChatGPT na mbinu halisi za mafunzo hayajulikani, kwa hivyo ni vigumu kudhania sababu ya utendaji wake mzuri kiasi. Hata hivyo, kuna uwezekano mkubwa kwamba korasi zake za mafunzo ya awali zina maandishi yasiyo ya Kiingereza. Zaidi ya hayo, uwezo wa lugha nyingi umethibitishwa kuwa sehemu ya uwezo unaoweza kutokea wa modeli kubwa za lugha (Wei et al., 2022b), kwa hivyo utendaji huo si wa kushangaza kabisa. Kwa ujumla, modeli zote mbili za kibiashara zinakosa kwa kiasi kikubwa kufikia kiwango cha sasa cha juu kabisa. Ingawa ChatGPT ndio wenye utendaji bora, utendaji wa Cohere ni wa ajabu hasa kwa sababu umefunzwa kwa lugha zote zilizotathminiwa.

Jedwali 1: Matokeo ya Uainishaji wa Maandishi: Tunaripoti alama za F1 kwa mifano ya kibiashara. Pia tunaripoti matokeo ya sasa ya kiwango cha juu kabisa yaliyopatikana kutoka Alabi et al. (2022). Matokeo bora kwa kila lugha yameandikwa kwa herufi nzito.

p05-01.png

## 4.2 TAFSIRI YA MASHINE

Matokeo yanaripotiwa katika jedwali la 2. ChatGPT ina utendaji duni sana katika tafsiri ya mashine, ikipata alama za BLEU chini ya 1.0 kwa lugha zote. Hii ni ya kushangaza sana kutokana na utendaji wake mzuri juu ya uainishaji wa maandishi. Matokeo yetu yanakubaliana na kazi sambamba (Abott et al., 2023) ambayo inagundua kuwa GPT 3.5 inapata alama ya BLEU ya 0 kwenye tafsiri ya Kizulu kwenda Kiingereza. Matokeo yetu pia ni kiasi fulani sawa na (Jiao et al., 2023), ambayo inaripoti utendaji mbaya zaidi kwa Kiromania, lugha yenye rasilimali chache, kuliko lugha zenye rasilimali nyingi kama Kiingereza na Kijerumani. Ingawa alama za BLEU ni chini sana kufanya hitimisho, inaonekana ChatGPT inafanya kazi vizuri zaidi wakati wa kutafsiri hadi Kiingereza kuliko kutoka kwake. Hii inakubaliana na kazi za awali (Belinkov et al., 2017; Bugliarello et al., 2020) ambazo zinaonyesha kwamba ni vigumu zaidi kutafsiri katika lugha zenye utajiri wa mofolojia, kama vile lugha za Kiafrika, kuliko zile zenye umaskini wa mofolojia kama vile Kiingereza. Kwa ujumla, matokeo yetu yanaashiria kuwa ChatGPT haijatosheleza kwa tafsiri inayohusisha lugha za Afrika. Pia inapendekeza kuwa ChatGPT inafanya kazi vizuri zaidi katika kazi za uainishaji wa mlolongo kuliko kazi za uzalishaji wa maandishi kwa lugha za Afrika.

## 5 UCHAMBUZI WA MAKOSA

Twachunguza kwa makini baadhi ya makosa yaliyofanywa na modeli ya tafsiri ya mashine. Hasa, tunalenga lugha mbili - Yoruba na Nigerian Pidgin - kwa sababu zinaweza kueleweka na waandishi. Kwa kila lugha, tunachagua sampuli 3 bila mpangilio na kujadili utabiri wake.

## 5.1 TAFSIRI ZA KIYORUBA

Mifano inaonyeshwa katika jedwali 4. Tukiangalia sampuli 1, ChatGPT inatafsiri vibaya "Bí omi bá gbóná ju bí ó ṣe yẹ lọ" ambayo inamaanisha "Wakati maji yanapokuwa ya moto sana" kuwa "Maji yanamwagwa kwenye chombo". Zaidi ya hayo, tafsiri ya Kiingereza kwenda Kiyoruba ni mbaya kabisa na imejaa makosa mengi ya tahajia na ya kisarufi. Katika sampuli 3, ChatGPT hupata tafsiri zisizo sahihi na pia hubadilisha maneno "obìnrin" (mwanamke) na "okùnrin" (mwanamume) katika tafsiri. Uchunguzi mmoja muhimu katika tafsiri za Kiingereza hadi Kiyoruba ni kwamba ChatGPT haijumuishi daima alama za diakritiki katika utabiri wake wa Kiyoruba. Kwa ujumla, ChatGPT inafanya kazi mbaya sana katika kutafsiri katika mwelekeo wowote. Ni wazi kwamba utabiri wa modeli ni wa kuwaziwa tu, kwa kuwa tafsiri zote hazihusiani hata kidogo na sentensi za awali.

Jedwali 2: Matokeo ya Tafsiri ya Mashine: Tunaripoti alama za BLEU za tafsiri kutoka kwa ChatGPT. Pia tunaripoti matokeo ya hali ya sasa ya ubora wa juu yaliyopatikana kutoka kwa Adelani et al. (2022) na NLLB Team et al. (2022). Matokeo bora kwa kila lugha yameandikwa kwa herufi nzito.

p06-01.png

## 5.2 TAFSIRI ZA KIPIJINI CHA NIGERIA

Sampuli huonyeshwa mezani 3. Tunapotazama sentensi za Pijini za Nigeria, tunaweza kuona jinsi lugha hiyo inavyofanana na Kiingereza. Kwa kushangaza, ingawa utabiri wa ChatGPT hutoa alama za chini za BLEU, zinafanana kidogo kwa maana na ukweli wa msingi. Hata hivyo, kuna makosa makubwa yaliyofanywa kote. Kwa mfano, ikiangalia utabiri wa Kipidgini cha Nigeria hadi Kiingereza kwenye mfano 2, kuna makosa ya muda. Pia, mfano unaonekana kuelewa vibaya kile "idadi" inamaanisha katika maandishi ya kuingia, kama utabiri wake unaonyesha kwamba unachanganya kwa idadi ya malengo. Pia, katika sampuli zote, mfano unaonekana kuwa duni katika kutafsiri baadhi ya maneno ya Kiingereza kwa maneno ya Pidgin ya Kinigeria, kama vile "The" kwa "Di", hivyo daima huhifadhi neno la awali la Kiingereza. Kwa ujumla, ingawa utabiri katika mwelekeo wote kwa mifano yote una matatizo makubwa, unafanana zaidi kwa maana na ukweli wa msingi kuliko alama za BLEU zinavyoashiria. Hii inaashiria mapungufu ya vipimo vya otomatiki vinavyotegemea mwingiliano wa N-gram.

## 6 HITIMISHO

Tumeza uchambuzi wa awali wa mifumo ya lugha ya biashara kwenye lugha za Afrika. Joshi et al. (2020) wanataja kwamba zaidi ya asilimia 90 ya lugha zaidi ya 7000 duniani hazijafanyiwa utafiti wa kutosha na jamii ya NLP. Licha ya kuwa na lugha zaidi ya 2000 zinazozungumzwa na watu zaidi ya bilioni 1 barani Afrika, lugha zake ni sehemu muhimu ya lugha ambazo hazijafanyiwa utafiti wa kutosha (Blasi et al., 2022). Ingawa kumekuwa na juhudi kadhaa (∀ et al., 2020; Ahia & Ogueji, 2020b; Adelani et al., 2021; Ogueji et al., 2021; NLLB Team et al., 2022; Alabi et al., 2022; Dossou et al., 2022; Adebara et al., 2022) kuziba pengo hili, bado kuna kazi nyingi za kufanya. Hii ni muhimu zaidi kutokana na matumizi ya haraka ya kibiashara ya mifano ya lugha ya kiwango kikubwa. Matokeo yetu yanaonyesha kuwa mifano hii haifanyi kazi vizuri katika lugha za Kiafrika. Hasa, inaonekana kuna tofauti katika utendaji, kulingana na kazi inayotathminiwa. Ingawa kazi yetu inaripoti kile ambacho ni, kwa ujuzi wetu bora, tathmini ya kwanza ya mifano ya lugha ya kibiashara katika lugha za Afrika, tunatambua kwamba hii ni utafiti wa awali tu ambao unahitaji kuendelezwa zaidi. Kazi za baadaye zinaweza kulenga mbinu za juu zaidi za kutoa ingizo kama vile mnyororo wa mawazo (Wei et al., 2022c) na kutoa ingizo la pivot (Jiao et al., 2023), tathmini ya sampuli zaidi za mtihani na aina mbalimbali zaidi za kazi. Ingawa matokeo yetu yanaweza kuathiriwa na data ya majaribio iliyochaguliwa, matumizi ya kipimo otomatiki cha BLEU (Callison-Burch et al., 2006; Mathur et al., 2020; Freitag et al., 2020), kiolezo cha ingizo na mifano ya ingizo, bado yanatoa wito wa kuchukua hatua ili kuhakikisha kuwa lugha za Afrika zinawakilishwa vizuri katika enzi ya modeli kubwa za lugha za kibiashara.

Jedwali 3: Mifano ya tafsiri ya Pidgin ya Nigeria kwa kutumia ChatGPT

p07-01.png

Jedwali 4: Mifano ya tafsiri ya Kiyoruba kwa kutumia ChatGPT

p08-01.png

## Maelezo

1 https://chat.openai.com/

2 https://www.theguardian.com/technology/2023/feb/02/chatgpt-100-million-users-open-ai-faste

3 https://platform.openai.com/docs/guides/completion/prompt-design

4 https://docs.cohere.ai/docs/prompt-engineering

5 https://translate.google.com/

6 Majaribio yalifanywa kati ya Januari 22, 2023 na Februari 5, 2023.

7 https://chat.openai.com/

8 https://www.cohere.ai

9 https://venturebeat.com/uncategorized/openai-rival-cohere-launches-language-model-api/

10 https://docs.cohere.ai/changelog/multilingual-support-for-coclassify

11 https://docs.cohere.ai/docs/multilingual-language-models

12 https://api.cohere.ai/classify

13 https://docs.cohere.ai/reference/classify

14 https://docs.cohere.ai/docs/generation-card#technical-notes

15 https://txt.cohere.ai/multilingual/

16 https://en.wikipedia.org/wiki/Demographics_of_Africa

## MAREJEO

Jade Abott, Bonaventure Dossou, and Rooweither Mbuya. Comparing africa-centric models to openai's gpt3.5, 2023. URL https://lelapa.ai/comparing-africa-centric-models-to-openais-gpt3-5-2/.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Serengeti: Massively multilingual language models for africa, 2022. URL https://arxiv.org/abs/2212.10785.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 10 2021. ISSN 2307-387X. doi: 10.1162/tacl a 00416. URL https://doi.org/10.1162/tacl_a_00416.

Orevaoghene Ahia and Kelechi Ogueji. Towards supervised and unsupervised neural machine translation baselines for nigerian pidgin. ArXiv, abs/2003.12660, 2020a.

Orevaoghene Ahia and Kelechi Ogueji. Towards supervised and unsupervised neural machine translation baselines for nigerian pidgin. CoRR, abs/2003.12660, 2020b. URL https://arxiv.org/abs/2003.12660.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Mikel Artetxe, Gorka Labaka, and Eneko Agirre. Translation artifacts in cross-lingual transfer learning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 7674–7684, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.618. URL https://aclanthology.org/2020.emnlp-main.618.

Yonatan Belinkov, Nadir Durrani, Fahim Dalvi, Hassan Sajjad, and James Glass. What do neural machine translation models learn about morphology? In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 861–872, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1080. URL https://aclanthology.org/P17-1080.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 5486–5505, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022. acl-long.376. URL https://aclanthology.org/2022.acl-long.376.

Terra Blevins and Luke Zettlemoyer. Language contamination helps explain the cross-lingual capabilities of english pretrained models, 2022. URL https://arxiv.org/abs/2204.08110.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. Language models are few-shot learners. In H. Larochelle, M. Ranzato, R. Hadsell, M.F. Balcan, and H. Lin (eds.), Advances in Neural Information Processing Systems, volume 33, pp. 1877–1901. Curran Associates, Inc., 2020. URL https://proceedings.neurips.cc/paper/2020/file/1457c0d6bfcb4967418bfb8ac142f64a-Pa

Emanuele Bugliarello, Sabrina J. Mielke, Antonios Anastasopoulos, Ryan Cotterell, and Naoaki Okazaki. It's easier to translate out of English than into it: Measuring neural translation difficulty by cross-mutual information. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 1640–1649, Online, July 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.acl-main.149.

Chris Callison-Burch, Miles Osborne, and Philipp Koehn. Re-evaluating the role of Bleu in machine translation research. In 11th Conference of the European Chapter of the Association for Computational Linguistics, pp. 249–256, Trento, Italy, April 2006. Association for Computational Linguistics. URL https://aclanthology.org/E06-1032.

Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, and Vera Demberg. Unsupervised pidgin text generation by pivoting english data and self-training, 2020. URL https://arxiv.org/abs/2003.08272.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, Parker Schuh, Kensen Shi, Sasha Tsvyashchenko, Joshua Maynez, Abhishek Rao, Parker Barnes, Yi Tay, Noam Shazeer, Vinodkumar Prabhakaran, Emily Reif, Nan Du, Ben Hutchinson, Reiner Pope, James Bradbury, Jacob Austin, Michael Isard, Guy Gur-Ari, Pengcheng Yin, Toju Duke, Anselm Levskaya, Sanjay Ghemawat, Sunipa Dev, Henryk Michalewski, Xavier Garcia, Vedant Misra, Kevin Robinson, Liam Fedus, Denny Zhou, Daphne Ippolito, David Luan, Hyeontaek Lim, Barret Zoph, Alexander Spiridonov, Ryan Sepassi, David Dohan, Shivani Agrawal, Mark Omernick, Andrew M. Dai, Thanumalayan Sankaranarayana Pillai, Marie Pellat, Aitor Lewkowycz, Erica Moreira, Rewon Child, Oleksandr Polozov, Katherine Lee, Zongwei Zhou, Xuezhi Wang, Brennan Saeta, Mark Diaz, Orhan Firat, Michele Catasta, Jason Wei, Kathy Meier-Hellstern, Douglas Eck, Jeff Dean, Slav Petrov, and Noah Fiedel. Palm: Scaling language modeling with pathways, 2022. URL https://arxiv.org/abs/2204.02311.

Hyung Won Chung, Le Hou, Shayne Longpre, Barret Zoph, Yi Tay, William Fedus, Yunxuan Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Alex Castro-Ros, Marie Pellat, Kevin Robinson, Dasha Valter, Sharan Narang, Gaurav Mishra, Adams Yu, Vincent Zhao, Yanping Huang, Andrew Dai, Hongkun Yu, Slav Petrov, Ed H. Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. Scaling instruction-finetuned language models, 2022. URL https://arxiv.org/abs/2210.11416.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://www.aclweb.org/anthology/N19-1423.

Qingxiu Dong, Lei Li, Damai Dai, Ce Zheng, Zhiyong Wu, Baobao Chang, Xu Sun, Jingjing Xu, Lei Li, and Zhifang Sui. A survey for in-context learning, 2023. URL https://arxiv.org/abs/2301.00234.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages, 2022.

Nicholas Faraclas. Nigerian pidgin english: morphology and syntax. Varieties of English: Africa, South and Southeast Asia, 4:340–367, 2008. ∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. Findings of EMNLP, 2020.

Markus Freitag, David Grangier, and Isaac Caswell. BLEU might be guilty but references are not innocent. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 61–71, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.5. URL https://aclanthology.org/2020.emnlp-main.5.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, Shawn Presser, and Connor Leahy. The Pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027, 2020.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 2580–2591, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.204. URL https://www.aclweb.org/anthology/2020.emnlp-main.204.

Jeremy Howard and Sebastian Ruder. Universal language model fine-tuning for text classification. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 328–339, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-1031. URL https://aclanthology.org/P18-1031.

Wenxiang Jiao, Wenxuan Wang, Jen-tse Huang, Xing Wang, and Zhaopeng Tu. Is chatgpt a good translator? a preliminary study, 2023. URL https://arxiv.org/abs/2301.08745.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 6282–6293, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.560. URL https://aclanthology.org/2020.acl-main.560.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. Scaling laws for neural language models. CoRR, abs/2001.08361, 2020. URL https://arxiv.org/abs/2001.08361.

Hugo Laurençon, Lucile Saulnier, Thomas Wang, Christopher Akiki, Albert Villanova del Moral, Teven Le Scao, Leandro Von Werra, Chenghao Mou, Eduardo González Ponferrada, Huu Nguyen, Jörg Frohberg, Mario Šaško, Quentin Lhoest, Angelina McMillan-Major, Gérard Dupont, Stella Biderman, Anna Rogers, Loubna Ben allal, Francesco De Toni, Giada Pistilli, Olivier Nguyen, Somaieh Nikpoor, Maraim Masoud, Pierre Colombo, Javier de la Rosa, Paulo Villegas, Tristan Thrush, Shayne Longpre, Sebastian Nagel, Leon Weber, Manuel Romero Muñoz, Jian Zhu, Daniel Van Strien, Zaid Alyafeai, Khalid Almubarak, Vu Minh Chien, Itziar Gonzalez-Dios, Aitor Soroa, Kyle Lo, Manan Dey, Pedro Ortiz Suarez, Aaron Gokaslan, Shamik Bose, David Ifeoluwa Adelani, Long Phan, Hieu Tran, Ian Yu, Suhas Pai, Jenny Chim, Violette Lepercq, Suzana Ilic, Margaret Mitchell, Sasha Luccioni, and Yacine Jernite. The bigscience ROOTS corpus: A 1.6TB composite multilingual dataset. In Thirty-sixth Conference on Neural Information Processing Systems Datasets and Benchmarks Track, 2022. URL https://openreview.net/forum?id=UoEw6KigkUn.

Heather Lent, Emanuele Bugliarello, Miryam de Lhoneux, Chen Qiu, and Anders Søgaard. On language models for creoles. In Proceedings of the 25th Conference on Computational Natural Language Learning, pp. 58–71, Online, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.conll-1.5. URL https://aclanthology.org/2021.conll-1.5.

Heather Lent, Kelechi Ogueji, Miryam de Lhoneux, Orevaoghene Ahia, and Anders Søgaard. What a creole wants, what a creole needs. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 6439–6449, Marseille, France, June 2022. European Language Resources Association. URL https://aclanthology.org/2022.lrec-1.691.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. Few-shot learning with multilingual language models. CoRR, abs/2112.10668, 2021. URL https://arxiv.org/abs/2112.10668.

Jiachang Liu, Dinghan Shen, Yizhe Zhang, Bill Dolan, Lawrence Carin, and Weizhu Chen. What makes good in-context examples for GPT-3? In Proceedings of Deep Learning Inside Out (DeeLIO 2022): The 3rd Workshop on Knowledge Extraction and Integration for Deep Learning Architectures, pp. 100–114, Dublin, Ireland and Online, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.deelio-1.10. URL https://aclanthology.org/2022.deelio-1.10.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint, abs/1907.11692, 2019.

Nitika Mathur, Timothy Baldwin, and Trevor Cohn. Tangled up in BLEU: Reevaluating the evaluation of automatic machine translation evaluation metrics. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 4984–4997, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.448. URL https://aclanthology.org/2020.acl-main.448.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. Crosslingual generalization through multitask finetuning, 2022. URL https://arxiv.org/abs/2211.01786.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Kelechi Ogueji and Orevaoghene Ahia. PidginUNMT: Unsupervised Neural Machine Translation from West African Pidgin to English. ArXiv, abs/1912.03444, 2019.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? No Problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.mrl-1.11.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Gray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Christiano, Jan Leike, and Ryan Lowe. Training language models to follow instructions with human feedback. In Alice H. Oh, Alekh Agarwal, Danielle Belgrave, and Kyunghyun Cho (eds.), Advances in Neural Information Processing Systems, 2022. URL https://openreview.net/forum?id=TG8KACxEON.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pp. 311–318, Philadelphia, Pennsylvania, USA, July 2002. Association for Computational Linguistics. doi: 10.3115/1073083.1073135. URL https://aclanthology.org/P02-1040.

Edoardo Maria Ponti, Goran Glavaš, Olga Majewska, Qianchu Liu, Ivan Vulić, and Anna Korhonen. XCOPA: A multilingual dataset for causal commonsense reasoning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 2362–2376, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020. emnlp-main.185. URL https://aclanthology.org/2020.emnlp-main.185.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. Language models are unsupervised multitask learners, 2019.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Victor Sanh, Albert Webson, Colin Raffel, Stephen Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, Debajyoti Datta, Jonathan Chang, Mike Tian-Jian Jiang, Han Wang, Matteo Manica, Sheng Shen, Zheng Xin Yong, Harshit Pandey, Rachel Bawden, Thomas Wang, Trishala Neeraj, Jos Rozen, Abheesht Sharma, Andrea Santilli, Thibault Fevry, Jason Alan Fries, Ryan Teehan, Teven Le Scao, Stella Biderman, Leo Gao, Thomas Wolf, and Alexander M Rush. Multitask prompted training enables zero-shot task generalization. In International Conference on Learning Representations, 2022. URL https://openreview.net/forum?id=9Vrb9D0WI4.

Timo Schick and Hinrich Schütze. It's not just size that matters: Small language models are also few-shot learners. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 2339–2352, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.185. URL https://aclanthology.org/2021.naacl-main.185.

Freda Shi, Mirac Suzgun, Markus Freitag, Xuezhi Wang, Suraj Srivats, Soroush Vosoughi, Hyung Won Chung, Yi Tay, Sebastian Ruder, Denny Zhou, Dipanjan Das, and Jason Wei. Language models are multilingual chain-of-thought reasoners, 2022. URL https://arxiv.org/abs/2210.03057.

Tianxiang Sun, Yunfan Shao, Hong Qian, Xuanjing Huang, and Xipeng Qiu. Black-box tuning for language-model-as-a-service. In Proceedings of ICML, 2022.

Jason Wei, Maarten Bosma, Vincent Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V Le. Finetuned language models are zero-shot learners. In International Conference on Learning Representations, 2022a. URL https://openreview.net/forum?id=gEZrGCozdqR.

Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, and William Fedus. Emergent abilities of large language models. Transactions on Machine Learning Research, 2022b. ISSN 2835-8856. URL https://openreview.net/forum?id=yzkSU5zdwD. Survey Certification.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, brian ichter, Fei Xia, Ed H. Chi, Quoc V Le, and Denny Zhou. Chain of thought prompting elicits reasoning in large language models. In Alice H. Oh, Alekh Agarwal, Danielle Belgrave, and Kyunghyun Cho (eds.), Advances in Neural Information Processing Systems, 2022c. URL https://openreview.net/forum?id=_VjQlMeSB_J.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Edouard Grave. CCNet: Extracting high quality monolingual datasets from web crawl data. In Proceedings of the 12th Language Resources and Evaluation Conference, pp. 4003–4012, Marseille, France, May 2020. European Language Resources Association. ISBN 979-10-95546-34-4. URL https://www.aclweb.org/anthology/2020.lrec-1.494.

Genta Indra Winata, Andrea Madotto, Zhaojiang Lin, Rosanne Liu, Jason Yosinski, and Pascale Fung. Language models are few-shot multilingual learners. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 1–15, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.mrl-1.1. URL https://aclanthology.org/2021.mrl-1.1. Xinyan Velocity Yu, Akari Asai, Trina Chatterjee, Junjie Hu, and Eunsol Choi. Beyond counting datasets: A survey of multilingual dataset construction and necessary resources. In Findings of EMNLP, 2022. Aohan Zeng, Xiao Liu, Zhengxiao Du, Zihan Wang, Hanyu Lai, Ming Ding, Zhuoyi Yang, Yifan Xu, Wendi Zheng, Xiao Xia, Weng Lam Tam, Zixuan Ma, Yufei Xue, Jidong Zhai, Wenguang Chen, Peng Zhang, Yuxiao Dong, and Jie Tang. Glm-130b: An open bilingual pre-trained model. arXiv preprint arXiv:2210.02414, 2022. Biao Zhang, Barry Haddow, and Alexandra Birch. Prompting large language model for machine translation: A case study, 2023. URL https://arxiv.org/abs/2301.07069.

Mengjie Zhao and Hinrich Schütze. Discrete and soft prompting for multilingual models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pp. 8547–8555, Online and Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.emnlp-main.672. URL https://aclanthology.org/2021.emnlp-main.672.
