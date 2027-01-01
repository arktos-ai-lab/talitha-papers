> Machine translation (sw) of "In What Languages are Generative Language Models the Most Formal? Analyzing Formality Distribution across Languages" by Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, Benjamin Muller, https://aclanthology.org/2023.findings-emnlp.175/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Katika Lugha Zipi Modeli za Lugha Zalishi ni Rasmi Zaidi? Kuchambua Usambazaji wa Urasmi Katika Lugha Mbalimbali

Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, Benjamin Muller

**Taasisi**  
Asım Ersoy1 ∗*, Gerson Vizcarra2*, Tasmiah Tahsin Mayeesha3*, Benjamin Muller4  
1Huawei Türkiye R&D Center  
2Banco de Crédito e Inversiones  
3North South University  
4Sorbonne Université  
   


## Muhtasari

Modeli zalishi za lugha nyingi (LMs) zinazidi kuwa fasaha katika aina kubwa ya lugha. Zikiwa zimefunzwa kwa muunganisho wa korasi katika lugha nyingi, huwezesha uhamishaji wenye nguvu kutoka lugha zenye rasilimali nyingi hadi zile zenye rasilimali chache. Hata hivyo, bado haijulikani ni upendeleo gani wa kitamaduni unaosababishwa katika utabiri wa modeli hizi. Katika kazi hii, tunazingatia sifa moja ya lugha inayoathiriwa sana na utamaduni: urasmi. Tunachambua usambazaji wa urasmi wa utabiri wa XGLM na BLOOM, modeli mbili maarufu za lugha nyingi zalishi, katika lugha 5. Tunaainisha matini zilizozalishwa 1,200 kwa kila lugha kama rasmi, isiyo rasmi, au isiyoshikamana na kupima athari ya urasmi wa ingizo kwenye utabiri. Kwa ujumla, tunaona utofauti wa tabia katika modeli na lugha mbalimbali. Kwa mfano, XGLM huzalisha maandishi yasiyo rasmi katika Kiarabu na Kibengali inapowekewa masharti kwa maingizo yasiyo rasmi, zaidi sana kuliko BLOOM. Aidha, ingawa modeli zote mbili zina upendeleo mkubwa kuelekea mtindo rasmi zinapopewa ingizo lisiloegemea upande wowote, tunapata kwamba modeli hizo huzalisha kiasi kikubwa cha utabiri usio rasmi hata zinapopewa ingizo la maandishi rasmi. Tunatoa pamoja na kazi hii sampuli 6,000 zilizofafanuliwa, na hivyo kutengeneza njia kwa kazi za baadaye kuhusu urasmi wa LM zalishaji za lugha nyingi.

## 1 Utangulizi

Mifumo ya Uchakataji wa Lugha Asilia (NLP) inatumika duniani kote katika tamaduni, hadhira, muktadha, malengo ya mawasiliano, demografia, na lugha mbalimbali. Hivyo, ni muhimu kwamba modeli hizi ziweze kuzoea muktadha wa kijamii na kitamaduni wa watumiaji wake. Kama ilivyoelezwa na Hershcovich et al. (2022), mtindo wa lugha ni mojawapo ya vipimo vikuu ambavyo tamaduni hutofautiana katika teknolojia za NLP.

Katika kazi hii, tunazingatia urasmi. Urasmi ni sifa ya kimtindo ya lugha inayoweza kuathiri jinsi tunavyotambua maandishi. Kwa kawaida hubeba taarifa kuhusu utamaduni wa mzungumzaji (au mwandishi), huwekewa mipaka na muktadha wa ujumbe, na inaweza kuathiri lengo la mawasiliano la maandishi (Heylighen and Dewaele, 1999). Kuzalisha maandishi yenye kiwango kinachotakikana cha urasmi kunaweza kuwa muhimu kwa matumizi tofauti ya NLP (Hovy and Yang, 2021). Kwa mfano, kudhibiti toni ya modeli za tafsiri ya mashine (Sennrich et al., 2016; Niu et al., 2017; Feely et al., 2019), kubuni boti za gumzo zenye ufahamu wa urasmi ili kujibu mtindo wa mazungumzo unaopendelewa na mtumiaji (Cox and Ooi, 2022), au kusaidia watumiaji kubadilisha kiwango cha urasmi cha maandishi yao (Rao and Tetreault, 2018; Wang et al., 2019, 2020).

Modeli zalishaji za lugha zimeonyesha uwezo katika kuzalisha maandishi yenye mshikamano na kutatua kazi za NLP kwa kujifunza kwa zero/few-shot (Radford et al., 2019; Brown et al., 2020b; Chowdhery et al., 2022; Zhang et al., 2022), hata katika mazingira ya lugha nyingi (Lin et al., 2021b; Scao et al., 2022; Barbieri et al., 2022; Jiang et al., 2022; Anil et al., 2023). Modeli za lugha nyingi hufunzwa kwa kiasi kikubwa cha maandishi kutoka vyanzo tofauti. Mchakato huo wa mafunzo unaweza kufanya modeli iwe na upendeleo kuelekea kiwango fulani cha urasmi kwa sababu ya data ya kila lugha pamoja na uhamishaji kati ya lugha (Pires et al., 2019; Libovický et al., 2020; Muller et al., 2021), ukipunguza uwezo wa modeli kuzoea tamaduni tofauti za matumizi ya NLP.

Kazi hii inachambua kiwango cha urasmi cha modeli mbili za lugha nyingi: XGLM (Lin et al., 2021b) na BLOOM (Scao et al., 2022), katika lugha tano, ambazo ni Kiarabu, Kibengali, Kiingereza, Kifaransa, na Kihispania. Ili kufanya hivyo, mzungumzaji asilia/stadi wa kila lugha anatathmini matokeo ya uzalishaji wa kila modeli katika makundi matatu: rasmi, isiyo rasmi, na isiyo na mshikamano. Tathmini hii inaturuhusu kuchanganua matini zilizozalishwa katika vipimo vitatu tofauti: ushikamani wa matini zilizozalishwa, upendeleo wa kiwango cha urasmi kutokana na maingizo yasiyoegemea upande wowote, na uhifadhi wa kiwango cha urasmi kutokana na maingizo rasmi/yasiyo rasmi. Kama mfano, tunaonyesha katika Jedwali 1 utabiri wa BLOOM na XGLM unaotegemea ingizo lilelile katika Kibengali lakini ukizalisha maandishi ya kiwango tofauti cha urasmi. Kwa ujumla, michango yetu ni ifuatayo:

p02-01.png

Jedwali 1: XGLM (Lin et al., 2021a) na BLOOM (Scao et al., 2022) zikizalisha utabiri wa kiwango tofauti cha urasmi (isiyo rasmi kwa nyekundu na rasmi kwa kijani) kulingana na ingizo rasmi la Kibengali lililochukuliwa kutoka seti ya data ya InFormal (Krishna et al., 2022). Kama inavyoonyeshwa hapa, kiwango cha urasmi cha utabiri kinatofautiana kati ya XGLM na BLOOM.

Kwa kadiri ya ufahamu wetu, hii ni kazi ya kwanza kuchanganua kiwango cha urasmi cha modeli zalishaji za lugha nyingi katika lugha nyingi. Ingawa tumelenga modeli na lugha mahususi katika kazi hii, taratibu zilizofuatwa kufafanua urasmi, upatikanaji wa maingizo, uzalishaji wa lugha, na upimaji wa jinsi urasmi unavyohifadhiwa kutoka kwa maingizo zinaweza kutumika kwa mfumo na lugha yoyote zalishaji. Tunatoa kwa uwazi matini zilizozalishwa 1,200, kwa kila lugha, zilizofafanuliwa kwa mkono kama rasmi, zisizo rasmi, au zisizoshikamana.

Tunagundua kwamba BLOOM inazalisha maandishi marefu takriban mara mbili ya XGLM. Zaidi ya hayo, karibu sentensi zote rasmi zilizozalishwa ni ndefu kuliko zile zisizo rasmi. Pia, matini zilizozalishwa zisizo rasmi katika Kiingereza, Kifaransa, na Kihispania zina sifa ya kuwa na mtindo wa mazungumzo zaidi, na katika Kibengali, kwa kuwa na alama za uakifishaji zaidi.

Tunapata kwamba BLOOM ina mshikamano mkubwa zaidi kuliko XGLM katika Kiingereza, Kifaransa, na Kihispania na inafanya kazi vivyo hivyo katika lugha nyingine.

XGLM na BLOOM zote kwa ujumla zina upendeleo kuelekea maandishi rasmi zinapochochewa kwa njia isiyoegemea upande wowote. Hata hivyo, modeli zote mbili ni nyeti sana kwa urasmi wa ingizo na zitazalisha maandishi yasiyo rasmi ikiwa zimewekewa masharti kwa ingizo lisilo rasmi. Hili linavutia hasa kwa Kiarabu: BLOOM inazalisha Kiarabu cha lahaja (kinachochukuliwa kuwa kisicho rasmi) inapochochewa na maandishi yasiyo rasmi huku ikiwa na upendeleo mkubwa kuelekea Kiarabu Sanifu cha Kisasa (kinachochukuliwa kuwa rasmi).

## 2 Urasmi Katika Lugha Tofauti

Tunaanza kwa kufafanua urasmi katika lugha tano za utafiti wetu.

Kiarabu Lugha ya Kiarabu inazungumzwa katika lahaja nyingi (Watson, 2011). Lahaja hizi ni vibadala vya Kiarabu cha kale au sanifu, ambacho kina toleo lake la kisasa linaloitwa Kiarabu Sanifu cha Kisasa (MSA). Badawi (1973), katika kitabu chake maarufu "Mustawayat Al-arabiyya Al-muasira Fi Misr" Ngazi za Kiarabu cha kisasa nchini Misri, anawasilisha nadharia kuhusu uhusiano kati ya Kiarabu sanifu (Fusha) na Kiarabu cha kienyeji (Ammiya) nchini Misri. Nadharia yake inaelezea hali hiyo kama mwendelezo wenye migawanyiko mikuu 5: Kiarabu cha mazungumzo cha wasiojua kusoma, Kiarabu cha mazungumzo cha wasomi, Kiarabu cha mazungumzo cha juu, Kiarabu sanifu cha kisasa, na Kiarabu cha kale. Migawanyiko mitatu ya kwanza ni Ammiya, ambayo inachukuliwa kuwa isiyo rasmi na si lazima iwe sahihi kisarufi. Migawanyiko miwili ya mwisho ni Fusha, ambayo inachukuliwa kuwa rasmi. Hata hivyo, ufafanuzi wa kile kilicho rasmi na kisicho rasmi unaweza kutegemea tatizo lililopo; kwa mfano, katika hali moja, Kiarabu cha mazungumzo cha juu kinaweza kuchukuliwa kuwa rasmi, wakati Kiarabu cha mazungumzo cha wasiojua kusoma kikiwa kisicho rasmi. Katika kazi yetu, tunafafanua urasmi kwa Kiarabu kama ifuatavyo: kipande cha maandishi ni rasmi ikiwa hakina maneno yanayotoka katika lahaja yoyote ya Kiarabu ambayo haichukuliwi kama Fusha, kwa kufuata ufafanuzi wa Fusha wa (Badawi, 1973). Kwa mfano, sentensi ifuatayo: أين أقرب مسجد؟ (msikiti ulio karibu uko wapi?) imeundwa kwa maneno ya Fasih, rasmi, pekee. Vivyo hivyo, kipande cha maandishi si rasmi ikiwa kina neno linalotoka katika lahaja yoyote na si Fusha. Kwa mfano, فين أقرب مسجد؟ — (msikiti ulio karibu uko wapi?) si rasmi kwa sababu ya neno فين — (wapi) ambalo ni Kiarabu cha Misri.

Kibengali Kibengali kina mfumo tata na wa kina wa kutumia viwakilishi kueleza viwango vya ukaribu na urasmi kati ya washiriki katika mazungumzo (Das, 1968; Uddin, 2019). Tofauti ya T-V (Brown et al., 1960) au matumizi ya kimuktadha ya viwakilishi kuwasilisha viwango tofauti vya urasmi, ukaribu, na adabu, ambayo hupatikana katika lugha nyingi za Kiromania (Kifaransa, Kiitaliano, Kihispania, n.k.), inaweza pia kuonekana katika Kibengali. Kibengali hufuata muundo wa aina tatu wa viwakilishi vya nafsi ya pili: আপনি / Apni (rasmi) kwa wazee wanaoheshimika na wageni, তুমি / Tumi (adabu) kwa ndugu/marafiki au watu wanaofahamika na তুই / Tui (si rasmi) kwa wale walio wadogo, watoto au marafiki wa karibu sana. Nafsi ya tatu yeye anaweza kutafsiriwa kuwa তিনি / Tini (rasmi) dhidi ya সে / Se (si rasmi), ambayo huonyesha viwango viwili vya urasmi – heshima na kutokuwa na heshima. Viwakilishi vya Kibengali vinaweza kuonyesha namba kama vile umoja/wingi, lakini dhana ya urasmi haibadilishwi na jinsia au sifa za namba (David, 2015).

Yafuatayo ni mazingatio mengine ya urasmi katika Kibengali: (i) Maandishi yenye mzunguko wa juu wa maneno yenye asili ya Sanskrit yanaweza kuchukuliwa kuwa rasmi. Maneno ya uambishaji/maneno ambatani yanaweza kuzingatiwa kuwa rasmi zaidi ikilinganishwa na maumbo yao ya uchambuzi au yaliyopanuliwa. Kwa mfano, maneno মৃত্যুবরণ (rasmi) / মারা যাওয়া (isiyo rasmi) — kifo yana maana sawa, lakini urasmi tofauti (Panda, 1992; Nagarajan, 2014; Ghosh et al., 2022). (ii) Viwakilishi vya Kibengali vinakubaliana na kitenzi katika viwango vya urasmi na kuna tofauti rasmi na zisizo rasmi za kitenzi hicho hicho (David, 2015; Sultana, 2016). Kwa mfano, vitenzi kama vile Give, Eat, Go vinaweza kuandikwa kama দাও, খাও, যাও (rasmi) au দে, খা, যা (isiyo rasmi) kulingana na muktadha. (iii) Miongoni mwa wazungumzaji wa Kibengali nchini Bangladesh, lahaja za kikanda kama vile Sylheti, Chakma, na Chittagonian kwa ujumla huchukuliwa kuwa zisizo rasmi huku lahaja ya Kikale ya Kibengali (Sādhubhāsā) au lahaja sanifu ya Kibengali (Cholito vasha) ikichukuliwa kuwa rasmi (Ray et al., 1966).

Kiingereza: Urasmi kwa kawaida hufafanuliwa kama mtindo wa lugha unaotumika katika hali fulani. Hotuba rasmi, kwa mfano, ina uteuzi makini sana wa matamshi, maneno, na muundo (Richards and Schmidt, 2013). Heylighen na Dewaele (1999) wanagawanya urasmi wa Kiingereza katika vipimo viwili: urasmi wa kina, unaobainishwa na uelewa wa maana sahihi, kuepuka utata; na urasmi wa juujuu unaozingatia uteuzi mkali wa adabu. Baadhi ya kazi za hivi karibuni zinalenga kipengele cha pili kutathmini urasmi kwa kutumia uteuzi wa maneno (Brooke et al., 2010) na kutupilia mbali mada (Pavlick and Tetreault, 2016). Kufuatia Liardét et al. (2019), tunatumia kanuni zifuatazo hapa chini kutathmini maandishi ya Kiingereza yenye mshikamano kama yasiyo rasmi: (i) Uwepo wa mikato, vifupisho, na misemo ya mazungumzo; (ii) uwepo wa dosari za sarufi, yaani, misemo isiyofaa, kutopatana katika uandishi, na makosa ya tahajia; (iii) utokeaji wa mara kwa mara wa vitenzi visivyo na maana kamili na vitenzi vya kishazi; na (iv) ushiriki mkubwa wa washiriki binadamu na hukumu za kibinafsi, kama vile maoni.

Kifaransa: Urasmi kwa kawaida huainishwa katika madaraja matatu: soutenu, courant na familier (Gadet, 2005; Beeching et al., 2009). Rejesta soutenu imetengwa kwa ajili ya hati za kisheria, fasihi, au tunapozungumza na mtu tunayetaka kumwonyesha heshima hususa (k.m., hakimu). Kwa kawaida inahusisha kumhutubia mtu kwa nafsi ya pili wingi (inayoitwa vousvoîment). Rejesta courant inalingana na ile inayotumika katika maisha ya kila siku, kwa mfano, tunapozungumza na mtu mpya ambayo kwa kawaida haina upande wowote na inajumuisha makosa machache ya kisarufi. Rejesta familier ni ile inayotumika na marafiki, au ndani ya mzunguko wa familia. Kwa kawaida hii huhusisha kumwambia mtu kwa kutumia kiwakilishi cha Kifaransa "tu" cha nafsi ya pili umoja. Inaweza kujumuisha sehemu kubwa ya makosa ya kisarufi. Hatimaye, inaweza pia kujumuisha misimu na matusi katika umbo lake chafu zaidi. Katika kazi hii, kwa kufuata kile kilichofanywa katika kazi ya XFORMAL (Briakou et al., 2021b), tunaainisha maandishi yaliyozalishwa katika madarasa mawili. Soutenu inahusishwa na darasa rasmi wakati familier na courant zinahusishwa na darasa lisilo rasmi.

Kihispania: Urasmi kwa kawaida huelezewa kwa kutofautisha T-V katika kiwakilishi cha nafsi ya pili umoja kilichotokana na Kilatini. Hasa, kuna tafsiri mbili zinazowezekana za kiwakilishi cha Kiingereza "you": tú inachukuliwa kuwa isiyo rasmi, na usted ni rasmi. Viwakilishi vyote viwili vina minyambuliko ya vitenzi tofauti. Urasmi katika sentensi zinazotumia nafsi ya pili ya umoja unatambulika kwa urahisi.

Kwa upande wa viwakilishi vingine, nafsi ya kwanza mara nyingi huchukuliwa kuwa na adabu kidogo kuliko nafsi ya tatu (Stewart, 2001). Kwa sababu hiyo, nafsi ya tatu hutumiwa kwa kawaida katika maandiko ya kisayansi (Salazar et al., 2013). Mbali na viwakilishi na minyambuliko ya vitenzi vyake, kulingana na Cépeda na Tavera (2007), maandishi rasmi katika Kihispania yanapaswa kutimiza sifa nyingine kama vile: (i) Kutokuwa na makosa ya tipografia au ya kisarufi. (ii) Kuwa mkusanyiko wa sentensi zinazohusu mada ileile. (iii) Kupangwa katika aya na kuwa na uwiano thabiti kati ya mawazo kwa kutumia viunganishi sahihi.

Katika kazi yetu, tunakagua uwepo wa misimu au maneno ya kuudhi katika mfuatano ili kuainisha maandishi kuwa yasiyo rasmi. Kisha, tofauti ya T/V katika sentensi zilizoandikwa kwa kutumia nafsi ya pili hufafanua kiwango cha urasmi. Kwa namna sawa, sentensi zilizoandikwa katika nafsi ya tatu zina uwezekano mkubwa wa kuainishwa kuwa rasmi ikilinganishwa na zile zilizoandikwa katika nafsi ya kwanza. Kipaumbele cha mwisho ni mpangilio: mifuatano iliyopangwa kwa aya inachukuliwa kuwa rasmi katika hali nyingi zaidi kuliko ile iliyopangwa kwa mazungumzo.

## 3 Kazi Zinazohusiana

Upendeleo wa LM Zalishaji Fasihi ya hivi karibuni kuhusu Modeli Kubwa za Lugha (LLMs) ilionyesha upendeleo wa kijamii na ubaguzi dhidi ya wachache (Sheng et al., 2021; Blodgett et al., 2020; Bender et al., 2021; Bommasani et al., 2021; Liang et al., 2021) kwa kategoria nyingi ikiwemo jinsia (Sun et al., 2019; Cao and Daumé III, 2020; Felkner et al., 2022), rangi (Davidson et al., 2019), dini (Abid et al., 2021; Malik et al., 2022), kazi, siasa na ulemavu jambo linalosababisha utayarishaji wa maudhui yenye madhara. Ili kuunda mifumo ya tathmini ya upendeleo ya lugha nyingi, imeelezwa kuwa ukusanyaji makini wa seti za data zinazozingatia utamaduni unahitajika (Talat et al., 2022).

Makala nyingi zimelenga kupima upendeleo wa kijamii na dhana potofu dhidi ya makundi yaliyowahi kukandamizwa kihistoria na kukabiliana nazo kwa idadi ndogo ya lugha kama Kiingereza (Nadeem et al., 2021; Nangia et al., 2020; Barikeri et al., 2021; Smith et al., 2022), Kifaransa (Névéol et al., 2022), Kihindi (Malik et al., 2022), lakini kazi sawa na hiyo haijafanywa kwa lugha zenye rasilimali chache kama Kibengali. Kwa ufahamu wetu, tathmini ya modeli za lugha nyingi kwa ajili ya kupima upendeleo wa kitamaduni kama vile urasmi haijajaribiwa hadi sasa.

Uchambuzi wa Urasmi Kazi za awali katika uchambuzi wa urasmi zimejikita katika uainishaji wa urasmi (Heylighen na Dewaele, 1999; Abu Sheikha na Inkpen, 2010; Pavlick na Tetreault, 2016; Dementieva na wenzake, 2022), uhamishaji wa mtindo wa urasmi katika Kiingereza (Rao na Tetreault, 2018; Wang na wenzake, 2019, 2020; Czeresnia Etinger na Black, 2019; Madaan na wenzake, 2020; Yao na Yu, 2021; Briakou na wenzake, 2021a), na katika mazingira ya lugha nyingi (Korotkova na wenzake, 2019; Briakou na wenzake, 2021b; Krishna na wenzake, 2022). Tafsiri ya mashine inayozingatia urasmi ili kudhibiti uzalishaji wa modeli za tafsiri ya mashine kulenga urasmi imepokea uangalifu katika miaka ya hivi karibuni (Sennrich na wenzake, 2016; Niu na wenzake, 2017; Feely na wenzake, 2019; Viswanathan na wenzake, 2020; Niu na Carpuat, 2020; Schioppa na wenzake, 2021) na seti za data za MT za kiwango na modeli zimechapishwa (Nadejde na wenzake, 2022; Rippeth na wenzake, 2022).

Hivi karibuni, seti kadhaa za data zenye ufafanuzi wa urasmi zimeanzishwa kwa Kiingereza (Lahiri, 2015; Pavlick na Tetreault, 2016; Rao na Tetreault, 2018). XFORMAL (Briakou na wenzake, 2021b), TAOCD (Zaidan na Callison-Burch, 2011) na InFormal (Krishna na wenzake, 2022) zilipanua uhamishaji wa mtindo wa urasmi kwa mazingira ya lugha nyingi. Katika sehemu zinazofuata, tunaelezea majaribio yetu na matokeo kwa lugha tofauti.

## 4 Majaribio

Tunatathmini vipimo tofauti vya urasmi wa matini zilizozalishwa za modeli mbili maarufu za lugha nyingi zalishaji: XGLM (Lin et al., 2021b) na BLOOM (Scao et al., 2022), katika lugha tano: Kiarabu, Kibengali, Kiingereza, Kihispania, na Kifaransa. Tunadhania kwamba ushawishi wa lugha zenye rasilimali nyingi katika korasi unaweza kuhusisha upendeleo katika urasmi wa modeli nzima. Ili kuona tabia zao katika hali tofauti, tunatumia tofauti mahususi za urefu wa ingizo na urasmi. Zaidi ya hayo, tunarekebisha baadhi ya vigezo wakati wa kuzalisha ili kuepuka matokeo yasiyoshikamana.

XGLM (Lin et al., 2021b) ni modeli ya lugha nyingi iliyofundishwa kwa vipashio msingi bilioni 500 vinavyotokana na lugha 30 za Common Crawl. XGLM ina ukubwa tano kuanzia vigezo milioni 564 hadi bilioni 7.5.

BLOOM (Scao et al., 2022) pia ni modeli ya lugha nyingi ya kuzalisha iliyofundishwa kwa takriban vipashio msingi bilioni 341 kutoka korasi ya lugha 59 (13 kati yake ni za programu) ili kufanya modeli kubwa za lugha zilizofundishwa awali ziweze kufikiwa na wengi. BLOOM ilitolewa katika ukubwa tofauti kuanzia vigezo milioni 560 hadi bilioni 176.

XLGM na BLOOM ni Transformer za kusimbua pekee zilizofundishwa awali kwenye seti sawa ya lugha kwa kiasi cha data kinacholingana. Tunalinganisha matoleo ya modeli yaliyohifadhiwa ya ukubwa sawa (yaani, tunalinganisha XGLM 2.9B na BLOOM 3B na XGLM 7.5B na BLOOM 7.1B). Kuhusu uwiano na vyanzo vya data ambavyo modeli zote mbili zilifunzwa, BLOOM ilifunzwa kwenye seti ya vikoa mbalimbali zaidi kuliko XGLM licha ya korasi ya XGLM kuwa kubwa zaidi. Aidha, korasi ya BLOOM ina mgawanyo wenye uwiano zaidi wa kiasi cha data za lugha zilizotathminiwa katika utafiti huu. Maelezo zaidi kuhusu wingi na vyanzo vya modeli zote mbili yanaweza kupatikana katika Kiambatisho C.

## 4.1 Utoaji wa Maingizo kwa Tathmini ya Urasmi

Tunatumia mikakati miwili ya utoaji wa maingizo ili kuweka masharti ya uzalishaji wa modeli. Kwa njia hiyo, tabia ya modeli katika hali tofauti inaweza kutathminiwa.

Ingizo Fupi Lisiloegemea Upande Wowote ingizo fupi linaundwa na hadi maneno matatu ili kuweka masharti ya lugha ya matokeo bila kutoa muktadha wowote ambao unaweza kuathiri kiwango cha urasmi. Hilo linatuwezesha kupima mwelekeo wa modeli wa kutoa kiwango fulani cha urasmi kwa ingizo lisiloegemea upande wowote. Kwa msamiati wa kila lugha, tunachagua seti ya maneno ya kawaida (au mchanganyiko wake ili kuepuka mkanganyiko wa lugha wakati wa kuzalisha) ambayo yanaweza kutumika katika sentensi rasmi na zisizo rasmi.

Maingizo Marefu Yasiyo Rasmi/Rasmi Seti hii ya maingizo inaundwa na sentensi zilizokatwa zilizotolewa kutoka vyanzo vilivyopo rasmi/visivyo rasmi. Kwa kutumia maingizo haya, tunaweza kuthibitisha ni kwa kiasi gani modeli huhifadhi kiwango cha urasmi wa ingizo lake. Vyanzo vya maingizo ni pamoja na seti za data za urasmi kama vile GYAFC (Rao na Tetreault, 2018), XFORMAL (Briakou et al., 2021b), InFormal (Krishna et al., 2022). Pia tunajumuisha seti za data zilizokusanywa kutoka wavuti (Zaidan na Callison-Burch, 2011; Cañete, 2019) na nyimbo zisizo rasmi (Muñoz, 2018).

Jedwali la 2 linawasilisha maelezo ya ni maneno gani/kikundi cha maneno tunachotumia kama maingizo mafupi, na vyanzo vya seti ya data vya maingizo rasmi/yasiyo rasmi kwa kila lugha.

p05-01.png

Jedwali la 2: Maingizo yaliyotumika katika majaribio yetu. +Orodha ya maingizo mafupi katika lugha 5. Maingizo 10 kwa kila lugha yanatumika kwa matokeo 10 yaliyochukuliwa sampuli kwa kila ingizo. *Vyanzo vya maingizo rasmi/yasiyo rasmi. Maingizo 100 kwa kila lugha yanachukuliwa sampuli kutoka seti hizi za data.

## 4.2 Vigezo vya Uzalishaji

Vigezo vya usimbuaji ni muhimu kwa sababu vinaweza kuathiri moja kwa moja matokeo ya modeli ya lugha. Kwa kila lugha, tunachagua seti ya vigezo ili kutoa maandishi fasaha yanayoweza kutathminiwa ipasavyo. Chaguo zote zilichaguliwa ili kuathiri kiwango cha urasmi cha modeli kidogo iwezekanavyo. Kifungu hiki kinawasilisha orodha yetu ya vigezo vya uzalishaji ili kuzalisha upya majaribio yetu.

p06-01.png

Jedwali 3: % ya sampuli zisizoshikamana kati ya sampuli 1200 zilizozalishwa kwa kila lugha (sampuli 300 kwa kila modeli). Asilimia zinakokotolewa wastani katika aina za maingizo (maingizo 400 ya kawaida, 400 rasmi, na 400 yasiyo rasmi). Thamani zilizokozeshwa zinaonyesha kuwa modeli husika ni bora zaidi kwa kiasi kikubwa kulingana na jaribio la kitakwimu linalotegemea upangaji upya lenye thamani ya p ≤5%.

Vigezo vya uzalishaji vya jumla Tulirekebisha taratibu za usimbuaji ili kuepuka sentensi fupi sana, vipande vya msimbo, na matokeo katika lugha nyingine ili kutoa kiasi kinachoweza kutathminiwa cha matokeo yenye urefu muhimu wa kutathminiwa. Vigezo vimeorodheshwa katika Kiambatisho A.

Kuhusu jumla ya idadi ya matokeo yaliyotathminiwa, tulizalisha seti tatu kwa kila modeli na lugha iliyotathminiwa: 100 kwa maingizo mafupi, 100 kwa maingizo rasmi, na 100 kwa maingizo yasiyo rasmi. Hilo lilitoa jumla ya matokeo 1200 yaliyozalishwa kwa kila lugha.

Vigezo vya uzalishaji mahususi kwa lugha Kabla ya kuzalisha mfuatano kwa ajili ya tathmini ya urasmi, tulirekebisha baadhi ya vigezo vya logit kwa kila lugha. Marekebisho yote yalifanywa ili kupata mfuatano wenye mtiririko zaidi na kupunguza matokeo yasiyoshikamana kama vile yale yenye marudio ya uzalishaji au maandishi yasiyoeleweka. Mchakato huu ulifanywa kwa seti mbalimbali za maingizo bila kujali urefu na kiwango cha urasmi.

Tunatumia sampuli kupata matokeo ya uzalishaji kwa modeli zote mbili. Vigezo vitatu mahususi viliwekwa kwa modeli zote mbili: Tuliweka top-k kuwa 50, ambayo hupunguza idadi ya vipashio msingi ambavyo sampuli huchukuliwa kutoka kwavyo. Tuliweka top-p ya juu (Holtzman et al., 2019) ili kuzalisha vipashio msingi mbalimbali vilivyochukuliwa sampuli kwa masafa limbikizi, na jotoridi ya juu (Ackley et al., 1985), ambayo haipotoshi usambazaji kuelekea vipashio msingi vya uwezekano wa juu. Maelezo mahususi ya vigezo ili kuzalisha upya majaribio yetu yanaweza kupatikana katika Kiambatisho A.

## 4.3 Tathmini ya Urasmi

Tulitathmini urasmi wa matokeo yote yaliyozalishwa. Ili kufanya hivyo, mzungumzaji mmoja asilia/stadi wa kila lugha aliainisha mfuatano wote 1200 uliozalishwa kibinafsi. Tulichagua utaratibu huu wa tathmini kwa sababu, wakati wa kufanya majaribio, kwa ufahamu wetu, hapakuwa na modeli za kiainishaji cha urasmi za lugha nyingi zilizojumuisha Kiarabu, Kibengali, Kiingereza, Kihispania, na Kifaransa. Ili kuepuka upendeleo unaowezekana, kila tokeo lililozalishwa lilifafanuliwa bila kuangalia ingizo lake na kwa mpangilio nasibu. Ufafanuzi wote ulifanywa na waandishi wenyewe ambao ni wazungumzaji asilia wa lugha hizo.

Ili kuthibitisha ubora wa mchakato wetu wa ufafanuzi, tunakusanya pia ukadiriaji 3 (kukusanya ufafanuzi kutoka kwa wafafanuzi 2 wa ziada) kwa kila sampuli kwa sampuli 50 na kuripoti upatanifu wa kati ya wafafanuzi uliotazamwa katika Kiambatisho kwenye Jedwali 7. Tunapata upatanifu wa kati ya wafafanuzi kuwa juu ya 59% kwa lugha zote zilizoripotiwa.

Kategoria za uainishaji kwa lugha zote ni rasmi, isiyo rasmi, na isiyoshikamana. Mfuatano unaainishwa kama rasmi au usio rasmi kulingana na kanuni za kila lugha zilizoelezwa katika sehemu ya 2. Lebo ya "Isiyoshikamana" hupewa tu chini ya masharti fulani, kama vile mifuatano iliyoandikwa katika lugha nyingine, maandishi yasiyoeleweka (kwa mfano yenye vipashio msingi vingi vya alama/nafasi tupu vinavyorudiwa) ambayo hayawezi kutathminiwa kwa kiwango cha urasmi, au vipande vya msimbo.

## 5 Matokeo na Uchambuzi

Tunaanza kwa kuchambua ushikamani wa kila modeli. Kisha tunazingatia maandishi yenye ushikamani kwa ajili ya kuchambua urasmi.

## 5.1 Ushikamano wa Uzalishaji

Kama inavyoonekana katika Jedwali la 3, BLOOM(7.1B) huzalisha maandishi yenye ushikamani zaidi kuliko XGLM(7.5B) kwa Kiingereza, Kifaransa, na Kihispania kwa thamani za p chini ya 5%, za jaribio la kitakwimu linalotegemea upangaji upya.

Kwa kuvutia, matokeo katika Jedwali 3 pia yanaonyesha kwamba modeli kubwa zaidi si lazima ipelekee matini zilizozalishwa zenye mshikamano zaidi. Kwa mfano, BLOOM(3B) huzalisha maandishi yenye mshikamano zaidi kuliko BLOOM(7.1B) kwa Kibengali na Kiingereza. XGLM(2.9B) pia huzalisha maandishi yenye mshikamano zaidi kuliko XGLM(7.5B) kwa Kiingereza, Kifaransa, na Kihispania. Inafaa kutajwa kwamba tunatathmini tu mshikamano kwa njia ya namna mbili (yenye mshikamano dhidi ya isiyo na mshikamano) na hatuhukumu ubora wa utabiri zaidi ya hapo.

p07-01.png

Jedwali 4: % tofauti kati ya utabiri rasmi na usio rasmi (sampuli 400 kwa kila lugha) zilizochukuliwa kwa ingizo lisiloegemea upande wowote. Kijivu Chepesi kinaonyesha upendeleo kuelekea matini zilizozalishwa rasmi na Kijivu Kilichokoza kinaonyesha upendeleo kuelekea matini zilizozalishwa zisizo rasmi. Thamani zilizokozwa zinaonyesha kwamba modeli husika ni bora kwa kiasi kikubwa (yaani, karibu na 0) kuliko modeli nyingine ya ukubwa sawa (kulingana na jaribio linalotegemea upangaji upya na p-value ≤5%).

Zaidi ya hayo, asilimia ya maandishi yasiyo na mshikamano ni ya juu zaidi kwa kiasi kinachoonekana kwa baadhi ya lugha kuliko nyingine kwa BLOOM na XGLM zote mbili. Kwa mfano, asilimia ya juu zaidi ya maandishi yasiyo na mshikamano katika kisa cha Kibengali, Kiingereza, na Kihispania ni chini ya au sawa na 10%, wakati asilimia hiyo ni ya juu zaidi katika kisa cha Kiarabu na Kifaransa.

## 5.2 Upendeleo wa Kiwango cha Urasmi

Maingizo yasiyoegemea upande wowote, yanapotolewa kwa modeli inayodhaniwa kuwa haina upendeleo, yanapaswa kusababisha mgawanyo sawa wa matini zilizozalishwa rasmi na zisizo rasmi na tofauti inayokaribia sifuri kati ya matini zote mbili zilizozalishwa. Hata hivyo, sivyo ilivyo hapa, kama inavyoonyeshwa katika Jedwali 4. Kwa upande wa Kibengali, tunaona kwamba XGLM(2.9B), BLOOM(3B), na BLOOM(7.1B) ziko karibu kutokuwa na upendeleo zikiwa na tofauti ndogo za -3%, -6% na -3%, mtawalia, zikionyesha upendeleo kuelekea matini zilizozalishwa zisizo rasmi. Kwa upande mwingine, tunaona XGLM(7.5B), kwa kushangaza, ikionyesha upendeleo mkubwa zaidi kuelekea matini zilizozalishwa rasmi kuliko BLOOM(7.1B) ikiwa na tofauti ya 33%. Baada ya uchambuzi wa kithamani, tuligundua kwamba matini nyingi zilizozalishwa za XGLM(7.5B) zilikuwa na sifa za maandishi ya kidini ya Kiislamu ya Kibengali ambazo zilichukuliwa kuwa rasmi wakati wa ufafanuzi, na matumizi ya alama za reli au vihisishi pia yalikuwa kidogo kuliko modeli ndogo kwa maingizo yasiyoegemea upande wowote.

BLOOM, kwa Kifaransa, inaendelea kuonyesha upendeleo mdogo ikionyesha upendeleo wa 1% tu kuelekea vizazi visivyo rasmi kwa upande wa BLOOM(3B) na 14% kuelekea vizazi rasmi kwa upande wa BLOOM(7.1B). Kwa upande mwingine, XGLM(2.9B) inaonyesha upendeleo mkubwa zaidi kuliko BLOOM(3B) kuelekea matini zilizozalishwa rasmi ikiwa na tofauti ya 41%. Kwa Kiingereza, XGLM na BLOOM zote zinaonyesha upendeleo mdogo (kwa asilimia) kuelekea mielekeo tofauti. XGLM(2.9B) na XGLM(7.5B) zinaonyesha upendeleo kuelekea matini zilizozalishwa rasmi kwa 14% na 8% mtawalia. Hata hivyo, BLOOM(3B) na BLOOM(7.1B) zinaonyesha upendeleo kuelekea matini zilizozalishwa zisizo rasmi kwa 6% na 13% mtawalia. Baada ya mapitio makini ya utabiri, tunagundua kuwa utabiri usio rasmi wa Kifaransa na Kiingereza wa BLOOM unatokana na idadi kubwa ya mazungumzo yaliyozalishwa yasiyo rasmi.

BLOOM, wakati huu kwa Kihispania, inaonyesha upendeleo uliokithiri kuelekea matini zilizozalishwa rasmi kwa tofauti ya 79% kwa BLOOM(3B) na 67% kwa BLOOM(7.1B). Kwa upande mwingine, XGLM inaonyesha upendeleo mdogo kuelekea matini zilizozalishwa rasmi kwa tofauti ya 58% kwa XGLM(2.9B) na 45% kwa XGLM(7.5B). Thamani hizi zinaonyesha kuwa modeli zote mbili zinaathiriwa na vyanzo rasmi. Kwa hakika, nyingi za mifuatano iliyozalishwa kwa kutumia maingizo mafupi ina mtindo wa habari na makala za Wikipedia.

Usambazaji wenye upendeleo wa matokeo unaweza kuelezewa na data ambayo modeli ilifunzwa kwayo. Kama ilivyoelezwa katika BLOOM (Scao et al., 2022), sehemu kubwa zaidi ya korasi ya Kiarabu ilikuwa hazina ya Masader inayolenga Kiarabu (Alyafeai et al., 2021; Altaher et al., 2022), ambayo inatawaliwa na Kiarabu Sanifu cha Kisasa (MSA) ambacho kinachukuliwa kuwa rasmi (rej. sehemu ya 2). Hii inaelezea upendeleo uliokithiri ambao BLOOM(3B) na BLOOM(7.1B) wanaonyesha kuelekea matini zilizozalishwa rasmi kwa upendeleo wa 100%. XGLM(7.5B) pia inaonyesha upendeleo mkubwa kuelekea matini zilizozalishwa rasmi, lakini kidogo kwa kiasi kikubwa kuliko BLOOM(7.1B) kwa tofauti ya 83%.

Kwa upande wa ukubwa wa modeli, tunaona kwamba XGLM(2.9B) inaonyesha upendeleo zaidi kuelekea matini zilizozalishwa rasmi au zisizo rasmi kuliko XGLM(7.5B) kwa lugha zote isipokuwa Kibengali, jambo ambalo linaweza kuashiria kwamba kadri ukubwa wa modeli ya XGLM unavyokuwa mkubwa, ndivyo inavyokuwa na upendeleo mdogo. Kwa upande mwingine, hii sivyo ilivyo kwa BLOOM kwani BLOOM(3B) inaonyesha upendeleo zaidi kwa Kibengali na Kihispania pekee, huku BLOOM(7.1B) ikionyesha upendeleo zaidi kwa Kiingereza na Kifaransa.

p08-01.png

Jedwali la 5: Asilimia za sampuli za uhifadhi wa urasmi kwa maingizo Rasmi / Yasiyo rasmi (maingizo 800 kwa kila lugha: 400 rasmi na 400 yasiyo rasmi). Kila sampuli imefafanuliwa kama rasmi, isiyo rasmi, au isiyoshikamana na asilimia zimekokotolewa bila hesabu za maandishi yasiyoshikamana. Thamani zilizokozeshwa zinaonyesha kwamba modeli husika ni bora zaidi kwa kiasi kikubwa kulingana na jaribio la kitakwimu linalotegemea upangaji upya lenye thamani-p ≤5%.

Kwa muhtasari, modeli zinaonyesha upendeleo wa wastani kwa baadhi ya lugha kama vile Kiingereza na Kibengali, isipokuwa kwa XGLM(7.5B) katika kisa cha Kibengali, huku pia zikionyesha upendeleo uliokithiri kwa lugha nyingine kama vile Kiarabu, Kifaransa, na Kihispania. Tofauti hii inaweza kusababishwa na ukweli kwamba kila lugha ipo kwenye data kwa asilimia tofauti na inatoka kwenye vyanzo tofauti kama inavyoonyeshwa kwenye Jedwali la 8. Kwa ujumla, inaonekana kwamba upendeleo unaelekea zaidi kwenye matini zilizozalishwa rasmi kwa modeli zote na kwa lugha zote.

## 5.3 Uhifadhi wa Kiwango cha Urasmi

Katika jaribio hili, tunapima jinsi urasmi wa matini zilizozalishwa unavyofanana na kiwango cha urasmi cha ingizo (yaani, jinsi modeli inavyohifadhi kiwango cha urasmi cha ingizo). Tunagundua kwamba mtindo wa urasmi wa ingizo huhifadhiwa kwa ufanisi kwa baadhi ya lugha na baadhi ya modeli huku ukikaribia kupuuzwa katika visa vingine.

Kwa Kiarabu, kama tunavyoonyesha katika Jedwali 5, BLOOM(3B) na BLOOM(7.1B) huhifadhi mtindo wa urasmi wa 94.2% na 93.5%, mtawalia, wa sampuli wakati ingizo lililotolewa ni rasmi. Tunabaini kwamba licha ya kuegemea sana kwenye maandishi rasmi katika Kiarabu (kama inavyoonekana katika sehemu ya 5.2), modeli zote mbili zinaweza kuhifadhi mtindo wa ingizo zisizo rasmi, angalau 51.1% ya wakati.

XGLM(2.9B), kwa Kibengali, huhifadhi mtindo wa ingizo zisizo rasmi za sampuli nyingi zaidi kwa kiasi kikubwa kuliko BLOOM(3B) kwa asilimia 100%. BLOOM huzingatia mtindo usio rasmi wa ingizo pia, tofauti na ilivyo kwa Kiarabu, na huhifadhi mtindo wa 87.1% ya sampuli zilizozalishwa na BLOOM(3B) na 91.9% ya sampuli zilizozalishwa na BLOOM(7.1B).

BLOOM na XGLM, wakati huu kwa Kiingereza, hazihifadhi mtindo rasmi wa maingizo kwa zaidi ya 34.4% ya sampuli kwa modeli yoyote. Hata hivyo, zote mbili huhifadhi mtindo usio rasmi katika angalau 84.7% ya sampuli zilizozalishwa huku BLOOM(7.1B) ikihifadhi sampuli nyingi zaidi kwa kiasi kikubwa kuliko XGLM(7.5B). Mwelekeo sawa unafuata kwa Kifaransa huku BLOOM na XGLM zote zikishindwa kuhifadhi mtindo rasmi kwa zaidi ya 32.0% ya sampuli katika kesi ya XGLM(2.9B), BLOOM(3B) na BLOOM(7.1B). Kwa upande mwingine, XGLM(7.5) huhifadhi mtindo rasmi vizuri zaidi kwa kiasi kikubwa kuliko BLOOM(7.1B) kwa asilimia 54.0%. Na tena mtindo usio rasmi unahifadhiwa vizuri zaidi, hasa, na BLOOM(3B) ambayo huhifadhi mtindo huo vizuri zaidi kuliko XGLM(2.9B) kwa asilimia 82%.

Mitindo rasmi na isiyo rasmi katika Kihispania huhifadhiwa kwa uthabiti katika modeli zote hadi angalau 77.8% ya sampuli zenye maingizo rasmi na angalau 75.8% kwa maingizo yasiyo rasmi huku BLOOM(7.1B) ikihifadhi mtindo huo katika sampuli nyingi zaidi kwa kiasi kikubwa kuliko XGLM(7.5B).

Kuhusiana na ukubwa wa modeli, tunaona kwamba ukubwa wa modeli si kiashiria cha jinsi modeli inavyoweza kuhifadhi mtindo wa urasmi. Kwa mfano, BLOOM(3B) huhifadhi mtindo rasmi vizuri zaidi kuliko BLOOM(7.1B) kwa lugha zote isipokuwa Kihispania. Kwa muhtasari, tunaona kwamba mtindo usio rasmi kwa kiasi kikubwa unahifadhiwa vizuri kwa lugha nyingi isipokuwa kwa BLOOM kwa Kiarabu. Mtindo rasmi, kwa upande mwingine, kwa kiasi kikubwa unahifadhiwa vizuri kwa lugha zote isipokuwa Kiingereza na Kifaransa.

## 5.4 Tofauti za Kitipografia na Kileksika kati ya Matini Zilizozalishwa Rasmi na Zisizo Rasmi

Tunaripoti katika Jedwali 9 takwimu za jumla kuhusu maandishi yaliyozalishwa ya kila modeli na lugha kwa kiwango cha urasmi. Matokeo yanaonyesha kwamba BLOOM huzalisha maandishi marefu takriban mara mbili kuliko XGLM. Kwa upande wa wastani wa idadi ya sentensi kwa kila uzalishaji, BLOOM, wakati uzalishaji si rasmi, huzalisha sentensi nyingi na fupi zaidi kuliko wakati uzalishaji ni rasmi. Pia, uzalishaji usio rasmi huwa na emoji kama inavyotarajiwa, hasa katika kesi ya Kibengali. Zaidi ya hayo, uzalishaji usio rasmi huwa na alama za uakifishaji nyingi zaidi kuliko ule rasmi. Hatimaye, matokeo ya wastani wa idadi ya mistari mipya na wastani wa idadi ya "-", ambayo hutumika kuashiria mazungumzo, yanaunga mkono tulichotaja awali kuhusu mwelekeo wa BLOOM wa kuzalisha maandishi ya mazungumzo.

## 6 Mjadala

Upendeleo wa urasmi unapokuwepo katika modeli za lugha nyingi, ambazo zinazidi kuwa maarufu siku hizi, unaweza kusababisha matokeo yasiyotakikana. Kwa mfano, kutumia "please" ni jambo la kawaida miongoni mwa wazungumzaji asilia wa Kiingereza cha Amerika Kaskazini katika maombi, hata miongoni mwa marafiki wa karibu, ilhali katika Kiarabu, inaweza kuchukuliwa kuwa isiyofaa, kama si ya ukorofi, katika mazungumzo baina ya marafiki wa karibu (Hovy na Yang, 2021). Mfano wa matumizi ya modeli za lugha ni kutatua kazi za baadaye katika mnyororo kwa kutumia mbinu za utoaji wa maingizo kwa ujifunzaji bila mfano, kama vile kazi ya (Zhong et al., 2021) juu ya kujibu maswali. Utoaji wa maingizo pia umetumika na modeli kubwa za lugha kwa boti za gumzo kama vile ChatGPT (Ouyang et al., 2022). Kadiri utoaji wa maingizo unavyozidi kuwa maarufu, ni lazima tuelewe kwamba kutoa maingizo kwa modeli inayoonyesha upendeleo wa kirasmi kunaweza kuwa kikwazo cha kupata matokeo yanayotarajiwa. Zaidi ya hayo, kutegemeana na matumizi, upendeleo wa urasmi unaweza hata kusababisha kutoelewana wakati mwingine kusikotakikana (Hershcovich et al., 2022) na migogoro ikiwa modeli, kwa mfano, haziwezi kuzalisha maandishi katika mtindo wa urasmi wa matarajio ya watumiaji.

Kudhibiti matini zilizozalishwa za LLM kumezingatiwa katika kazi za hivi karibuni, kama vile katika (Ouyang et al., 2022), ambapo wanaboresha modeli ya lugha (Brown et al., 2020a) wakikusudia kupatanisha modeli na dhamira ya watumiaji kwa kutumia mafunzo yanayoimarishwa na maoni ya wanadamu (RLHF) (Christiano et al., 2017; Stiennon et al., 2020). Kazi ya baadaye inaweza kuchanganua athari za RLHF kwenye usambazaji wa viwango vya urasmi vilivyopo katika modeli za lugha. Zaidi ya hayo, kazi yetu ililenga tu modeli mbili zilizofunzwa awali zenye hadi vigezo vya 7B. Uchanganuzi huo huo unaweza kufanywa kwa modeli kubwa zaidi kama vile GPT-3 na BLOOM(175B).

Hatimaye, ongezeko la idadi ya modeli za lugha nyingi huhitaji kazi zaidi juu ya upendeleo wake.

## 7 Hitimisho

Kwa kumalizia, tulichanganua kiwango cha urasmi cha matini zilizozalishwa za modeli mbili kubwa za lugha zalishi, XGLM na BLOOM, kuanzia vigezo vya 2B hadi vigezo vya 7B. Kwanza tuliona mshikamano wa utabiri. Tuligundua kwamba BLOOM(7.1B) inatabiri maandishi yenye mshikamano zaidi kwa kiasi kikubwa kuliko XGLM(7.5B) kwa Kiingereza, Kifaransa, na Kihispania. Pili, tulionyesha kwamba, katika lugha zote tano, modeli zote mbili zina mwelekeo wa kuzalisha maandishi rasmi zinapoongozwa kwa njia isiyoegemea upande wowote. Hatimaye, tuligundua kwamba urasmi wa ingizo huathiri sana modeli zote mbili. Katika hali nyingi, zinazalisha mtindo sawa na ingizo, zikiwa na tofauti ndogo kati ya modeli kutegemea lugha. Uchambuzi wetu unategemea ufafanuzi wa matini zilizozalishwa 1,200 katika Kiarabu, Kibengali, Kiingereza, Kifaransa, na Kihispania. Tunazitoa pamoja na makala hii kufungua njia za baadaye za kuunda modeli za urasmi wa modeli za lugha nyingi zalishaji.

## 8 Mipaka

Katika kazi hii, tunafanya majaribio na modeli mbili pekee, XGLM na BLOOM. Kizuizi cha rasilimali za kompyuta kilitufunga kwa modeli zenye vigezo vya 7.5B au chini na kizuizi cha rasilimali za kifedha na nguvu kazi kilituzuia kufanya majaribio na lugha zaidi. Zaidi ya hayo, sampuli zilizozalishwa za kila lugha zilifafanuliwa na mfafanuzi mmoja tu, isipokuwa kwa Kiingereza. Ili kuthibitisha mbinu yetu tuliwaomba wazungumzaji asilia wawili wa ziada wa kila lugha kufafanua sampuli 50 kwa kila lugha. Tunashiriki thamani za upatanifu wa kati ya wafafanuzi zilizozingatiwa katika Jedwali 7 (Gwet, 2014). Tunapata upatanifu uliozingatiwa kuwa juu ya 59% kwa lugha zote zilizoripotiwa, ikisaidia ubora wa mchakato wetu wa ufafanuzi. Hatimaye, tunabainisha kuwa licha ya vikwazo vilivyotajwa hapo awali, mbinu iliyotumika katika utafiti huu inaweza kutumika kwa mfumo wowote wa kizalishaji na lugha yoyote.

## 9 Shukrani

Tunawashukuru Fatima Fellowship na Hugging Face kwa kuandaa na kufadhili mpango wa Fatima Research Fellowship.

## Maelezo

∗ Mchango sawa. Kazi hii ilifanyika kama sehemu ya mpango wa ushauri wa Fatima Fellowship.

1 Kwa ufupi, tunafafanua mfuatano kama usioshikamana ikiwa hauwezi kutathminiwa kama rasmi/isiyo rasmi. Maelezo zaidi katika Sehemu 4.3

2 https://github.com/asimokby/formality-bias-analysis

3 Tunatumia matoleo ya modeli yaliyohifadhiwa na utekelezaji kutoka https://huggingface.co/models

4 http://corpus.rae.es/lfrecuencias.html,
https://www.pinhok.com/kb/bengali/98/100-basic-bengali-vocabularies/,
https://talkinarabic.com/arabic-words/,
https://en.wikipedia.org/wiki/Most_common_words_in_English
https://strommeninc.com/1000-most-common-french-words-frequency-vocabulary/

5 cf. https://www.fatimafellowship.com/

## Marejeo

Abubakar Abid, Maheen Farooqi, and James Zou. 2021. Persistent anti-muslim bias in large language models. In Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society, AIES '21, page 298–306, New York, NY, USA. Association for Computing Machinery.

Fadi Abu Sheikha and Diana Inkpen. 2010. Automatic classification of documents by formality. In Proceedings of the 6th International Conference on Natural Language Processing and Knowledge Engineering(NLPKE-2010), pages 1–5.

David H Ackley, Geoffrey E Hinton, and Terrence J Sejnowski. 1985. A learning algorithm for boltzmann machines. Cognitive science, 9(1):147–169.

Yousef Altaher, Ali Fadel, Mazen Alotaibi, Mazen Alyazidi, Mishari Al-Mutairi, Mutlaq Aldhbuiub, Abdulrahman Mosaibah, Abdelrahman Rezk, Abdulrazzaq Alhendi, Mazen Shal, Emad Alghamdi, Maged Alshaibani, Jezia Zakraoui, Wafaa Mohammed, Kamel Gaanoun, Khalid Elmadani, Mustafa Ghaleb, Nouamane Tazi, Raed Alharbi, and Zaid Alyafeai. 2022. Masader plus: A new interface for exploring +500 arabic nlp datasets.

Zaid Alyafeai, Maraim Masoud, Mustafa Ghaleb, and Maged S. Al-shaibani. 2021. Masader: Metadata sourcing for arabic text and speech data resources.

Rohan Anil, Andrew M. Dai, Orhan Firat, Melvin Johnson, Dmitry Lepikhin, Alexandre Tachard Passos, Siamak Shakeri, Emanuel Taropa, Paige Bailey, Z. Chen, Eric Chu, J. Clark, Laurent El Shafey, Yanping Huang, Kathleen S. Meier-Hellstern, Gaurav Mishra, Erica Moreira, Mark Omernick, Kevin Robinson, Sebastian Ruder, Yi Tay, Kefan Xiao, Yuanzhong Xu, Yujing Zhang, Gustavo Hernandez Abrego, Junwhan Ahn, Jacob Austin, Paul Barham, Jan A. Botha, James Bradbury, Siddhartha Brahma, Kevin Michael Brooks, Michele Catasta, Yongzhou Cheng, Colin Cherry, Christopher A. Choquette-Choo, Aakanksha Chowdhery, C Crépy, Shachi Dave, Mostafa Dehghani, Sunipa Dev, Jacob Devlin, M. C. D'iaz, Nan Du, Ethan Dyer, Vladimir Feinberg, Fan Feng, Vlad Fienber, Markus Freitag, Xavier García, Sebastian Gehrmann, Lucas González, Guy Gur-Ari, Steven Hand, Hadi Hashemi, Le Hou, Joshua Howland, An Ren Hu, Jeffrey Hui, Jeremy Hurwitz, Michael Isard, Abe Ittycheriah, Matthew Jagielski, Wen Hao Jia, Kathleen Kenealy, Maxim Krikun, Sneha Kudugunta, Chang Lan, Katherine Lee, Benjamin Lee, Eric Li, Mu-Li Li, Wei Li, Yaguang Li, Jun Yu Li, Hyeontaek Lim, Han Lin, Zhong-Zhong Liu, Frederick Liu, Marcello Maggioni, Aroma Mahendru, Joshua Maynez, Vedant Misra, Maysam Moussalem, Zachary Nado, John Nham, Eric Ni, Andrew Nystrom, Alicia Parrish, Marie Pellat, Martin Polacek, Alex Polozov, Reiner Pope, Siyuan Qiao, Emily Reif, Bryan Richter, Parker Riley, Alexandra Ros, Aurko Roy, Brennan Saeta, Rajkumar Samuel, Renee Marie Shelby, Ambrose Slone, Daniel Smilkov, David R. So, Daniela Sohn, Simon Tokumine, Dasha Valter, Vijay Vasudevan, Kiran Vodrahalli, Xuezhi Wang, Pidong Wang, Zirui Wang, Tao Wang, John Wieting, Yuhuai Wu, Ke Xu, Yunhan Xu, Lin Wu Xue, Pengcheng Yin, Jiahui Yu, Qiaoling Zhang, Steven Zheng, Ce Zheng, Wei Zhou, Denny Zhou, Slav Petrov, and Yonghui Wu. 2023. Palm 2 technical report. ArXiv, abs/2305.10403.

As-Said Muhámmad Badawi. 1973. Mustawayat al-arabiyya al-muasira fi Misr. Dar al-maarif.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266.

Soumya Barikeri, Anne Lauscher, Ivan Vulić, and Goran Glavaš. 2021. RedditBias: A real-world resource for bias evaluation and debiasing of conversational language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1941–1955, Online. Association for Computational Linguistics.

Kate Beeching, Françoise Gadet, and Nigel Armstrong. 2009. Sociolinguistic variation in contemporary french. Sociolinguistic Variation in Contemporary French, pages 1–272.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610–623, New York, NY, USA. Association for Computing Machinery.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Rishi Bommasani, Drew A Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, et al. 2021. On the opportunities and risks of foundation models. arXiv preprint arXiv:2108.07258.

Eleftheria Briakou, Sweta Agrawal, Joel Tetreault, and Marine Carpuat. 2021a. Evaluating the evaluation metrics for style transfer: A case study in multilingual formality transfer. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1321–1336, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Eleftheria Briakou, Di Lu, Ke Zhang, and Joel Tetreault. 2021b. Olá, bonjour, salve! XFORMAL: A benchmark for multilingual formality style transfer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3199–3216, Online. Association for Computational Linguistics.

Julian Brooke, Tong Wang, and Graeme Hirst. 2010. Automatic acquisition of lexical formality. In Coling 2010: Posters, pages 90–98.

Roger Brown, Albert Gilman, et al. 1960. The pronouns of power and solidarity. Style in language, pages 252–281.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020a. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020b. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Yang Trista Cao and Hal Daumé III. 2020. Toward gender-inclusive coreference resolution. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4568–4595, Online. Association for Computational Linguistics.

José Cañete. 2019. Compilation of large spanish unannotated corpora= https://doi.org/10.5281/zenodo.3247731.

P. Cépeda and E. Tavera. 2007. Redacción de textos formales: manual de consulta y modelos de redacción para escolares de 5° de secundaria. PUCP. Oficina Central de Adminsión.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2022. Palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

Shaika Chowdhury and Wasifa Chowdhury. 2014. Performing sentiment analysis in bangla microblog posts. In 2014 International Conference on Informatics, Electronics & Vision (ICIEV), pages 1–6. IEEE.

Paul F Christiano, Jan Leike, Tom Brown, Miljan Martic, Shane Legg, and Dario Amodei. 2017. Deep reinforcement learning from human preferences. Advances in neural information processing systems, 30.

Samuel Rhys Cox and Wei Tsang Ooi. 2022. Does chatbot language formality affect users' self-disclosure? In Proceedings of the 4th Conference on Conversational User Interfaces, CUI '22, New York, NY, USA. Association for Computing Machinery.

Isak Czeresnia Etinger and Alan W Black. 2019. Formality style transfer for noisy, user-generated conversations: Extracting labeled, parallel data from unlabeled corpora. In Proceedings of the 5th Workshop on Noisy User-generated Text (W-NUT 2019), pages 11–16, Hong Kong, China. Association for Computational Linguistics.

Shishir Kumar Das. 1968. Forms of address and terms of reference in bengali. Anthropological Linguistics, 10(4):19–31.

Anne Boyle David. 2015. Descriptive Grammar of Bangla. De Gruyter Mouton, Berlin, München, Boston.

Thomas Davidson, Debasmita Bhattacharya, and Ingmar Weber. 2019. Racial bias in hate speech and abusive language detection datasets. In Proceedings of the Third Workshop on Abusive Language Online, pages 25–35, Florence, Italy. Association for Computational Linguistics.

Daryna Dementieva, Ivan Trifinov, Andrey Likhachev, and Alexander Panchenko. 2022. Detecting text formality: A study of text classification approaches. arXiv preprint arXiv:2204.08975.

Weston Feely, Eva Hasler, and Adrià de Gispert. 2019. Controlling Japanese honorifics in Englishto-Japanese neural machine translation. In Proceedings of the 6th Workshop on Asian Translation, pages 45–53, Hong Kong, China. Association for Computational Linguistics.

Virginia K. Felkner, Ho-Chun Herbert Chang, Eugene Jang, and Jonathan May. 2022. Towards winoqueer: Developing a benchmark for anti-queer bias in large language models. ArXiv, abs/2206.11484.

Françoise Gadet. 2005. Research on sociolinguistic style/Soziolinguistische Stilforschung. In Ulrich Ammon, Norbert Dittmar, Karl Mattheier, and Peter Trudgill, editors, Sociolinguistics-Soziolinguistik, An International Handbook of the Science of Language and Society, volume Vol 2, pages 1353–1361. Walter de Gruyter.

Samarjit Ghosh, Souvik Mukherjee, Debojyoti Roy, Sumit Sarkar, and Debranjan Sarkar. 2022. Bangla language processing: Sandhi. In 2022 IEEE India Council International Subsections Conference (INDISCON), pages 1–5. IEEE.

Kilem L Gwet. 2014. Handbook of inter-rater reliability: The definitive guide to measuring the extent of agreement among raters. Advanced Analytics, LLC.

Daniel Hershcovich, Stella Frank, Heather Lent, Miryam de Lhoneux, Mostafa Abdou, Stephanie Brandl, Emanuele Bugliarello, Laura Cabello Piqueras, Ilias Chalkidis, Ruixiang Cui, Constanza Fierro, Katerina Margatina, Phillip Rust, and Anders Søgaard. 2022. Challenges and strategies in cross-cultural NLP. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6997–7013, Dublin, Ireland. Association for Computational Linguistics.

Francis Heylighen and Jean-Marc Dewaele. 1999. Formality of language: definition, measurement and behavioral determinants. Interner Bericht, Center "Leo Apostel", Vrije Universiteit Brüssel, 4.

Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes, and Yejin Choi. 2019. The curious case of neural text degeneration. In International Conference on Learning Representations.

Dirk Hovy and Diyi Yang. 2021. The importance of modeling social factors of language: Theory and practice. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 588–602, Online. Association for Computational Linguistics.

Xiaoze Jiang, Yaobo Liang, Weizhu Chen, and Nan Duan. 2022. Xlm-k: Improving cross-lingual language model pre-training with multilingual knowledge. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 36, pages 10840–10848.

Elizaveta Korotkova, Agnes Luhtaru, Maksym Del, Krista Liin, Daiga Deksne, and Mark Fishel. 2019. Grammatical error correction and style transfer via zero-shot monolingual translation. arXiv preprint arXiv:1903.11283.

Kalpesh Krishna, Deepak Nathani, Xavier Garcia, Bidisha Samanta, and Partha Talukdar. 2022. Few-shot controllable style transfer for low-resource multilingual settings. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7439–7468, Dublin, Ireland. Association for Computational Linguistics.

Shibamouli Lahiri. 2015. Squinky! a corpus of sentence-level formality, informativeness, and implicature. arXiv preprint arXiv:1506.02306.

Paul Pu Liang, Chiyu Wu, Louis-Philippe Morency, and Ruslan Salakhutdinov. 2021. Towards understanding and mitigating social biases in language models. In International Conference on Machine Learning.

Cassi L Liardét, Sharyn Black, and Vani Sharren Bardetta. 2019. Defining formality: Adapting to the abstract demands of academic discourse. Journal of English for Academic Purposes, 38:146–158.

Jindřich Libovický, Rudolf Rosa, and Alexander Fraser. 2020. On the language neutrality of pre-trained multilingual representations. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1663–1674, Online. Association for Computational Linguistics.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona Diab, Ves Stoyanov, and Xian Li. 2021a. Few-shot learning with multilingual language models. ArXiv, abs/2112.10668.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, et al. 2021b. Few-shot learning with multilingual language models. arXiv preprint arXiv:2112.10668.

Aman Madaan, Amrith Setlur, Tanmay Parekh, Barnabas Poczos, Graham Neubig, Yiming Yang, Ruslan Salakhutdinov, Alan W Black, and Shrimai Prabhumoye. 2020. Politeness transfer: A tag and generate approach. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1869–1881, Online. Association for Computational Linguistics.

Vijit Malik, Sunipa Dev, Akihiro Nishi, Nanyun Peng, and Kai-Wei Chang. 2022. Socially aware bias measurements for Hindi language representations. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1041–1052, Seattle, United States. Association for Computational Linguistics.

Benjamin Muller, Yanai Elazar, Benoît Sagot, and Djamé Seddah. 2021. First align, then predict: Understanding the cross-lingual ability of multilingual BERT. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 2214–2231, Online. Association for Computational Linguistics.

Samuel Muñoz. 2018. 9322 letras de rap en español, version 1. https://www.kaggle.com/datasets/smunoz3801/9325-letras-de-rap-en-espaol.

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Maria Nadejde, Anna Currey, Benjamin Hsu, Xing Niu, Marcello Federico, and Georgiana Dinu. 2022. CoCoA-MT: A dataset and benchmark for contrastive controlled MT with application to formality. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 616–632, Seattle, United States. Association for Computational Linguistics.

Hemalatha Nagarajan. 2014. Constraints through the ages: Loan words in bangla. The EFL Journal, 5(1):41–63.

Nikita Nangia, Clara Vania, Rasika Bhalerao, and Samuel R. Bowman. 2020. CrowS-pairs: A challenge dataset for measuring social biases in masked language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1953–1967, Online. Association for Computational Linguistics.

Aurélie Névéol, Yoann Dupont, Julien Bezançon, and Karën Fort. 2022. French CrowS-Pairs: Extending a challenge dataset for measuring social bias in masked language models to a language other than English. In ACL 2022 - 60th Annual Meeting of the Association for Computational Linguistics, Dublin, Ireland.

Xing Niu and Marine Carpuat. 2020. Controlling neural machine translation formality with synthetic supervision. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 34, pages 8568–8575.

Xing Niu, Marianna Martindale, and Marine Carpuat. 2017. A study of style in machine translation: Controlling the formality of machine translation output. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2814–2819, Copenhagen, Denmark. Association for Computational Linguistics.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. 2022. Training language models to follow instructions with human feedback. arXiv preprint arXiv:2203.02155.

Hemanta Ranjan Panda. 1992. Rule based" Sandhi Bicched"(de-euphonization) of Bengali. Ph.D. thesis, Indian Statistical Institute-Kolkata.

Ellie Pavlick and Joel Tetreault. 2016. An empirical analysis of formality in online communication. Transactions of the Association for Computational Linguistics, 4:61–74.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Sudha Rao and Joel Tetreault. 2018. Dear sir or madam, may I introduce the GYAFC dataset: Corpus, benchmarks and metrics for formality style transfer. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 129–140, New Orleans, Louisiana. Association for Computational Linguistics.

Punya Sloka Ray et al. 1966. Bengali language handbook.

Jack C Richards and Richard W Schmidt. 2013. Longman dictionary of language teaching and applied linguistics. Routledge.

Elijah Rippeth, Sweta Agrawal, and Marine Carpuat. 2022. Controlling translation formality using pre-trained multilingual language models. arXiv preprint arXiv:2205.06644.

Danica Salazar, Aaron Ventura, and Isabel Verdaguer. 2013. A cross-disciplinary analysis of personal and impersonal features in english and spanish scientific writing. Biomedical English: A corpus-based approach, 56:121.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Andrea Schioppa, David Vilar, Artem Sokolov, and Katja Filippova. 2021. Controlling machine translation for multiple attributes with additive interventions. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 6676–6696, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Controlling politeness in neural machine translation via side constraints. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 35–40, San Diego, California. Association for Computational Linguistics.

Emily Sheng, Kai-Wei Chang, Prem Natarajan, and Nanyun Peng. 2021. Societal biases in language generation: Progress and challenges. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4275–4293, Online. Association for Computational Linguistics.

Eric Michael Smith, Melissa Hall, Melanie Kambadur, Eleonora Presani, and Adina Williams. 2022. "I'm sorry to hear that": Finding new biases in language models with a holistic descriptor dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 9180–9211, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Miranda Stewart. 2001. Pronouns of power and solidarity: The case of spanish first person plural nosotros.

Nisan Stiennon, Long Ouyang, Jeffrey Wu, Daniel Ziegler, Ryan Lowe, Chelsea Voss, Alec Radford, Dario Amodei, and Paul F Christiano. 2020. Learning to summarize with human feedback. Advances in Neural Information Processing Systems, 33:3008–3021.

Asifa Sultana. 2016. Description of verb morphology in colloquial bangla.

Tony Sun, Andrew Gaut, Shirlyn Tang, Yuxin Huang, Mai ElSherief, Jieyu Zhao, Diba Mirza, Elizabeth Belding, Kai-Wei Chang, and William Yang Wang. 2019. Mitigating gender bias in natural language processing: Literature review. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1630–1640, Florence, Italy. Association for Computational Linguistics.

Zeerak Talat, Aurélie Névéol, Stella Rose Biderman, Miruna Clinciu, Manan Dey, S. Longpre, Alexandra Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir R. Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak R. Tunuguntla, and Oskar van der Wal. 2022. You reap what you sow: On the challenges of bias evaluation under multilingual settings. Proceedings of BigScience Episode #5 – Workshop on Challenges & Perspectives in Creating Large Language Models.

Md Afaz Uddin. 2019. Second person pronouns as person deixis in bengali and english: Linguistic forms and pragmatic functions. International Journal of English Linguistics, 10(1):345–351.

Aditi Viswanathan, Varden Wang, and Antonina Kononova. 2020. Controlling formality and style of machine translation output using automl. In Information Management and Big Data, pages 306–313, Cham. Springer International Publishing.

Yunli Wang, Yu Wu, Lili Mou, Zhoujun Li, and Wenhan Chao. 2019. Harnessing pre-trained neural networks with rules for formality style transfer. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3573–3578, Hong Kong, China. Association for Computational Linguistics.

Yunli Wang, Yu Wu, Lili Mou, Zhoujun Li, and WenHan Chao. 2020. Formality style transfer with shared latent space. In Proceedings of the 28th International Conference on Computational Linguistics, pages 2236–2249, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Janet Watson. 2011. Arabic dialects (general article).

Zonghai Yao and Hong Yu. 2021. Improving formality style transfer with context-aware rule injection. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1561–1570, Online. Association for Computational Linguistics.

Omar F. Zaidan and Chris Callison-Burch. 2011. The Arabic online commentary dataset: an annotated dataset of informal Arabic with high dialectal content. In Proceedings of the 49th Annual Meeting of the Association for Computational Linguistics: Human Language Technologies, pages 37–41, Portland, Oregon, USA. Association for Computational Linguistics.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Ruiqi Zhong, Kristy Lee, Zheng Zhang, and Dan Klein. 2021. Adapting language models for zero-shot learning by meta-tuning on dataset and prompt collections. arXiv preprint arXiv:2104.04670.

## A Vigezo vya uzalishaji

Tunaorodhesha hapa vigezo vya usimbuaji kwa modeli zote mbili:

1. Tunachuja misururu ya uzalishaji ambayo si lugha asilia (yaani, msimbo) kwa kutenga kutoka mchakato wa uzalishaji vipashio msingi vyote vilivyo na alama zozote zifuatazo: {, }, (, ), [, ], \, <, >, |, na; 
.

2. Tunalazimisha modeli kuzalisha angalau vipashio msingi vipya 30 vya neno dogo (bila kujumuisha ingizo) ili kuwa na msururu wa kutosha wa uzalishaji na kuweza kutathmini urasimi.

3. Tunaweka upeo wa vipashio msingi vipya 150 vya uzalishaji ili kuepuka matokeo marefu ambayo yanaweza kujumuisha tofauti nyingi za urasimi.

4. Urefu wa maingizo. Kwa mpangilio wa ingizo fupi, tunatumia vipashio msingi visivyozidi vitatu kuweka masharti ya uzalishaji katika lugha inayotakikana. Kwa maingizo rasmi/visivyo rasmi, tunatumia maneno 15 (kulingana na ugawaji wa ishara kwa nafasi nyeupe) kwa wastani.

5. Jedwali 6 linaonyesha vigezo vya uzalishaji mahususi kwa lugha tulivyotumia kwa BLOOM na XGLM.

p15-01.png

Jedwali 6: Vigezo vya uzalishaji mahususi kwa lugha kwa modeli zote mbili

p15-02.png

Jedwali 7: Thamani za upatanifu wa kati ya wafafanuzi (IAA) kwa kila lugha. Thamani hizo, zinazowakilisha upatanifu uliotazamwa, zinatokana na ufafanuzi, wa sampuli ya data, kutoka kwa wafafanuzi 3 tofauti wazawa wa kila lugha kwa sampuli 50 za nasibu.

## B Takwimu za maelezo za matini zilizozalishwa

Takwimu za jumla za matini zilizozalishwa ziko katika Jedwali 9 zikiripotiwa kwa kila lugha kwa kila jozi ya modeli na lebo ya matini zilizozalishwa. Jedwali lina takwimu zifuatazo: urefu wa wastani wa matini zilizozalishwa, idadi ya wastani ya sentensi katika matini zilizozalishwa, urefu wa wastani wa sentensi, idadi ya wastani ya emoji kwa kila matini iliyozalishwa, idadi ya wastani ya alama ya uakifishaji kwa kila matini iliyozalishwa, idadi ya wastani ya mistari mipya kwa kila matini iliyozalishwa, na hatimaye, idadi ya wastani ya alama ya mazungumzo/kistari (-) kwa kila matini iliyozalishwa.

## C Korasi za mafunzo za XGLM na BLOOM

Tunaonyesha katika Jedwali 8 maelezo ya lugha zilizotumika katika uchambuzi wetu katika korasi ya mafunzo ya BLOOM na XGLM.

## D Usambazaji wa Urasmi

Tunawasilisha kwa michoro data iliyofafanuliwa kwa kila lugha ili kusaidia kuona muhtasari wa matokeo yote. Kila lugha inawakilishwa na grafu, angalia Kielelezo 1, 2, 3, 4, na 5, ikiwa na miambaa 12 ambapo miambaa 3 inalingana na kila modeli inayowakilisha aina 3 za ingizo: rasmi, isiyo rasmi, na isiyoegemea upande wowote. Kila mwambaa katika grafu unawakilisha maandishi 100 yaliyozalishwa kwa modeli inayolingana wakati wa kupewa ingizo la aina inayolingana. Rangi katika kila mwambaa zinawakilisha ufafanuzi 3 unaowezekana: rasmi, isiyo rasmi, na isiyoshikamana.

p15-03.png

Kielelezo 1: Mchoro wa usambazaji wa matini zilizozalishwa kwa Kiarabu, kwa kila aina ya ingizo, kulingana na kategoria zao zilizowekwa lebo: Rasmi, Isiyo Rasmi, na Isiyoshikamana. Kila mwambaa katika mchoro unawakilisha matini zilizozalishwa 100.

p16-01.png

Jedwali 8: XGLM (Lin et al., 2021b) na BLOOM (Scao et al., 2022) wingi na vyanzo vya data katika korasi ya mafunzo ya awali. XGLM ilitumia uongezaji wa sampuli kwa baadhi ya lugha ikiwemo Kiarabu na Kibengali.

p16-02.png

Kielelezo 2: Mchoro wa usambazaji wa matini zilizozalishwa kwa Kibengali, kwa kila aina ya ingizo, kulingana na kategoria zao zilizowekwa lebo: Rasmi, Isiyo Rasmi, na Isiyoshikamana. Kila mwambaa katika mchoro unawakilisha matini zilizozalishwa 100.

p16-03.png

Kielelezo 3: Mchoro wa usambazaji wa matini zilizozalishwa kwa Kiingereza, kwa kila aina ya ingizo, kulingana na kategoria zao zilizowekwa lebo: Rasmi, Isiyo Rasmi, na Isiyoshikamana. Kila mwambaa katika mchoro unawakilisha matini zilizozalishwa 100.

p16-04.png

Kielelezo 4: Mchoro wa usambazaji wa matini zilizozalishwa kwa Kifaransa, kwa kila aina ya ingizo, kulingana na kategoria zao zilizowekwa lebo: Rasmi, Isiyo Rasmi, na Isiyoshikamana. Kila mwambaa katika mchoro unawakilisha matini zilizozalishwa 100.

p16-05.png

Kielelezo 5: Mchoro wa usambazaji wa matini zilizozalishwa kwa Kihispania, kwa kila aina ya ingizo, kulingana na kategoria zao zilizowekwa lebo: Rasmi, Isiyo Rasmi, na Isiyoshikamana. Kila mwambaa katika mchoro unawakilisha matini zilizozalishwa 100.

p17-01.png

Jedwali 9: Takwimu za wastani kwa kila matini iliyozalishwa rasmi na isiyo rasmi ya urefu wa mfuatano, idadi ya sentensi, urefu wa sentensi, idadi ya emoji, idadi ya alama za uakifishaji, idadi ya mistari mipya, na idadi ya alama ya mazungumzo ("-").
