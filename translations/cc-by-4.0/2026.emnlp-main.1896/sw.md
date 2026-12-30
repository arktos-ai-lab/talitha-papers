> Machine translation (sw) of "AfriSUD: A Dependency Treebank Collection for Evaluating Models on African Languages" by Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum, https://aclanthology.org/2026.emnlp-main.1896/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriSUD: Mkusanyiko wa Treebank za Utegemezi kwa Ajili ya Kutathmini Modeli kwenye Lugha za Afrika

Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum

**Taasisi**  
Happy Buzaaba1,2, Cheikh Mouhamadou Bamba Dione3, David Ifeoluwa Adelani4,  
Sylvain Kahane5, Kim Gerdes6, Bruno Guillaume7, Shamsuddeen Hassan Muhammad8,  
Kevin Guan1, Aremu Anuoluwapo9, Naome A. Etori10, Utitofon Inyang11, Peter Nabende12,  
David Sabiiti Bamutura14, Andiswa Bukula13, Chinedu Uchechukwu16,  
Rooweither Mabuya17, Idris Akinade15, Christiane Fellbaum1  
1Princeton University  
2Princeton Language and Intelligence  
3Gaston Berger University  
4Mila, McGill University & Canada CIFAR AI Chair  
5Paris Nanterre University  
6Paris-Saclay University  
7CNRS, Inria, LORIA & Université de Lorraine  
8Imperial College London, UK  
9University of Trento  
10University of Minnesota–Twin Cities  
11Binghamton University  
12Makerere University  
13Penn State University  
14Mbarara University of Science and Technology & Chalmers University of Technology  
15University of Ibadan  
16Nnamdi Azikiwe University  
17South African Centre for Digital Language Resources  
Correspondence: 

## Muhtasari

Licha ya utofauti wao wa kiisimu na umuhimu wa kimataifa, lugha za Afrika bado hazijawakilishwa vya kutosha katika utafiti na rasilimali za kusaidia NLP. Tunalenga kuziba pengo hili kwa kuanzisha AfriSUD, mkusanyiko wa kwanza wa lugha nyingi wa treebank zilizo na vidokezo vya kisintaksia kwa lugha tisa tofauti za Afrika zinazojumuisha familia kuu za lugha na maeneo kote katika Afrika Kusini mwa Jangwa la Sahara. Kwa kutumia mfumo wa Surface-Syntactic Universal Dependencies (SUD), juhudi zetu zinazoongozwa na jamii hutoa data ya ubora wa juu, iliyothibitishwa na wazungumzaji asilia ambayo inanasa vipengele muhimu vya kitipolojia kama vile uambishaji na toni. Tunatathmini aina mbalimbali za modeli kwenye AfriSUD kwa ajili ya uwekaji tagi wa aina za maneno na uchanganuzi wa vitegemezi ikiwa ni pamoja na misingi isiyo ya transfoma, visimbaji vilivyofunzwa awali vya lugha nyingi, na LLM. Matokeo yetu yanaonyesha pengo kubwa la sintaksi, ambapo modeli bado zinaonyesha vikwazo dhahiri katika lugha zote tisa, ikipendekeza kwamba usanifu uliopo huenda usinase kikamilifu utofauti wa kimuundo wa sintaksi ya lugha za Afrika.

## 1 Utangulizi

Lugha za Afrika zinachangia karibu theluthi moja ya utofauti wa kiisimu duniani, lakini bado hazijawakilishwa kwa uwiano katika utafiti wa NLP. Licha ya jukumu la msingi la uchanganuzi wa vitegemezi katika kazi kama vile tafsiri ya mashine (Duan et al., 2023; Li et al., 2023) na uchimbaji wa taarifa (Joshi and Rekik, 2025; Fei et al., 2023), lugha nyingi za Afrika hazina treebank za kiwango cha dhahabu zinazohitajika kwa ajili ya kuunda na kutathmini modeli za kisintaksia. Ingawa juhudi za kiwango kikubwa kama Universal Dependencies (UD) (Nivre et al., 2016) zimepiga hatua muhimu, ufunikaji wake wa lugha za Afrika bado ni mdogo. Kati ya lugha 186 zilizoandikwa katika UD v2.17 (Nivre et al., 2020), chini ya 15 ni lugha za Afrika au zenye asili ya Afrika. Ufunikaji huu mdogo wa kisintaksia unaleta kikwazo katika kujenga zana zinazozingatia sarufi, kufanya uhawilishaji kati ya lugha, na kufanya tathmini za modeli za kisasa za lugha nyingi katika mazingira yenye rasilimali chache.

Kuendeleza rasilimali za kisintaksia kwa lugha za Afrika kunaweka changamoto kubwa, kwani lugha nyingi katika familia za Kiniger-Kongo na Kiafrika-Kiasia zinaonyesha sifa changamano za kimofimu na kifonolojia, hasa aglutinasheni (muunganisho wa mizizi na mofimu za kigramu), mifumo mirefu ya ngeli, na tofauti za toni zinazoathiri uanachama wa aina za maneno, ambazo hazisaidiwi kwa kutosha na mifumo ya kawaida ya NLP na hazijawakilishwa vya kutosha katika korasi zilizopo zilizofafanuliwa (Alabi et al., 2025). Ingawa mipango ya hivi karibuni inayoongozwa na jamii imeanzisha vigezo vya tafsiri ya mashine (Adelani et al., 2022a), utambuzi wa huluki zenye majina (Adelani et al., 2022b), na uwekaji tagi wa aina za maneno (Dione et al., 2023), rasilimali kamili za kisintaksia kwa lugha za Afrika bado hazipo kwa kiasi kikubwa.

Katika kazi hii, tunatanguliza AfriSUD, juhudi ya kwanza iliyoratibiwa, inayoongozwa na jamii kuziba pengo hili. Tunawasilisha mkusanyiko wa treebank zilizofafanuliwa kisintaksia kwa lugha tisa tofauti za Afrika zinazoenea maeneo mengi ya kijiografia na familia za lugha, zikitumika kama lingua franca kwa mamilioni ya wazungumzaji wa lugha ya kwanza na ya pili. Kazi yetu imejikita katika mfumo wa Surface-Syntactic Universal Dependencies (SUD) (Gerdes et al., 2018, 2021), ambao tunadai kuwa unafaa hasa kwa lugha nyingi za Afrika. Hasa, SUD inatofautiana na UD katika jinsi inavyowakilisha viashiria vya kisarufi, UD kwa ujumla huviambatanisha na vichwa vya msamiati, ilhali SUD mara nyingi zaidi huwawakilisha kama vichwa vya kisintaksia. Tofauti hii ni muhimu hasa kwa viashiria huru vya Njeo–Hali–Dhamira (TAM) katika lugha nyingi za Kibantu, ambavyo jukumu lake la kimuundo linaweza kuwakilishwa moja kwa moja katika SUD. Muhimu, SUD inaweza kubadilishwa kwa namna ya hakika kwenda na kutoka UD, ikihakikisha ushirikiano kati ya mifumo hiyo miwili. Ili kutathmini AfriSUD kama kigezo cha NLP kisintaksia cha lugha za Afrika, tunalinganisha seti mbalimbali za modeli ikiwemo vichanganuzi vilivyosimamiwa, modeli zilizofunzwa awali za lugha nyingi, visimbaji vinavyolenga Afrika na modeli kubwa za lugha (LLMs) kuhusu uwekaji tagi wa aina za maneno na uchanganuzi wa utegemezi katika lugha tisa za Afrika. Matokeo yetu yanafichua pengo endelevu kati ya muundo na uwekaji lebo: modeli ni bora zaidi katika kutambua viambatisho vya utegemezi (kama kati ya kibainishi na kichwa cha nomino) kuliko mahusiano ya utegemezi (kama kati ya kitenzi na yambwa), hasa kwa mahusiano mahususi ya lugha.

Kwa muhtasari, tunatanguliza AfriSUD, mkusanyiko wa treebank ya SUD ya lugha nyingi kwa lugha za Afrika, iliyofafanuliwa na kuthibitishwa na wanaisimu wenyeji wa lugha. Pia tunaandika changamoto muhimu za ufafanuzi chini ya mfumo wa SUD (Gerdes et al., 2018), ikiwemo jinsi ya kushughulikia klitiki na mofimu funge, utata wa kisintaksia na wa msamiati, na chaguo za mahusiano mahususi ya lugha. Tunapima kiwango cha modeli mbalimbali ikiwemo vichanganuzi vilivyosimamiwa, visimbaji vya lugha nyingi na vinavyolenga Afrika, na LLMs, tukigundua pengo thabiti kati ya utabiri wa kichwa na uwekaji lebo wa mahusiano. Hatimaye, tunatoa uchanganuzi wa kiwango cha muundo unaoonyesha kwamba makosa ya kuweka lebo mara nyingi hujikita katika miundo ya vitenzi mfululizo, visaidizi vya Njeo-Hali-Dhamira (TAM), na vimilikishi. Tunatoa AfriSUD na miongozo ya ufafanuzi chini ya leseni ya kitaaluma au CC BY-NC 4.0 kwenye HuggingFace. Efik haijajumuishwa katika toleo la umma kwa sababu ya vikwazo kwenye data yake chanzi (tazama Kiambatisho A).

## 2 Kazi Zinazohusiana

Juhudi za hivi karibuni zimepanua rasilimali za NLP za lugha za Afrika, lakini ufafanuzi wa kisintaksia unasalia kuwa mdogo kwa kulinganisha. treebank zilizopo za vitegemezi kwa ujumla zimetoa rasilimali za lugha mojamoja, kama kwa Bambara (Aplonova na Tyers, 2017), Kiamhari (Seyoum et al., 2018), Naija (Nigerian Pidgin) (Caron et al., 2019), Wolof (Dione, 2019), Yorùbá (Ishola na Zeman, 2020), Beja (Kahane et al., 2021), Khoekhoe (Tulchynska et al., 2025), na Gbaya (Roulon-Doko et al., 2025). Ufunikaji unaotokana ni mdogo na haujakamilika, na hivyo kufanya iwe vigumu kutathmini vichanganuzi kwa utaratibu katika lugha za Afrika. Sambamba na hilo, mipango inayoongozwa na jamii ambayo imetoa seti za data za kigezo kwa kazi za NLP kama vile utambuzi wa huluki zenye majina, uwekaji lebo wa aina za maneno, na uelewa wa lugha, inajumuisha MasakhaNER (Adelani et al., 2021a), MasakhaPOS (Dione et al., 2023), IrokoBench (Adelani et al., 2025), na INJONG (Yu et al., 2025). Modeli za hivi karibuni zinazozingatia Afrika kama vile AfriBERTa (Ogueji et al., 2021) na AfroXLMR (Alabi et al., 2022; Adelani et al., 2024), Lugha-Llama (Buzaaba et al., 2025), na AfriqueLLM (Yu et al., 2026) zinaonyesha zaidi thamani ya kurekebisha modeli kwa data za lugha za Afrika. AfriSUD inakamilisha juhudi hizi kwa kutoa mkusanyiko wa treebank za utegemezi ulioratibiwa ulioundwa kwa ajili ya tathmini ya kisintaksia katika lugha za Afrika zenye utofauti wa kitipolojia.

## 3 Seti ya Data ya AfriSUD

Seti ya data ya AfriSUD ina treebank za lugha tisa za Afrika zinazoenea Afrika Magharibi, Mashariki, na Kusini na zinazowakilisha familia tatu za lugha: lugha za Kiniger-Kongo, Kiafroasia na krioli zenye msingi wa Kiingereza. Ndani ya Kiniger-Kongo, lugha nne (Kiswahili, Kinyarwanda, Runyankore, na IsiXhosa) ni za kikundi kidogo cha Kibantu, Wolof ni mwanachama wa kikundi kidogo cha Kisengambia, huku Yorùbá na Efik zikiwa za vikundi vidogo vya Volta–Niger na Cross River, mtawalia (Nurse na Philippson, 2003). Kihausa ni cha tawi la Kichadi la familia ya Kiafroasia, huku Naija ikiwa ni kreoli inayotegemea Kiingereza. Ufunikaji huu wa kijiografia, wa kijinasaba, na wa kitipolojia unaakisi utofauti wa lugha wa bara la Afrika na unalingana na juhudi za hivi karibuni za kujenga vigezo vya lugha nyingi kwa ajili ya lugha za Afrika (Adelani et al., 2021a; Dione et al., 2023; Adelani et al., 2025).

Lugha katika seti ya data zinatofautiana kwa kiasi kikubwa kuhusiana na mofosintaksia. Nyingi kati yao ni za uambishaji, hasa lugha za Kibantu, ambapo mofolojia changamano ya vitenzi inaweza kusimba kategoria nyingi za kisarufi ndani ya neno moja. Kinyume chake, lugha kama vile Yorùbá na Naija ni za kutenganisha, zikitegemea hasa mpangilio wa maneno na chembechembe kueleza mahusiano ya kisarufi, huku Hausa ikionyesha mofolojia ya muunganiko, ambapo mizizi na mofimu hazitenganishwi wazi kama ilivyo katika lugha za kuambatanisha. Tofauti hizi huathiri jinsi taarifa za kisintaksia zinavyosambazwa kwenye vipashio msingi na huleta changamoto zinazojulikana kwa uchanganuzi wa utegemezi na uundaji wa miundo ya lugha nyingi (Ogueji et al., 2021; Adebara na Abdul-Mageed, 2022). Hausa, Yorùbá, Efik, Kinyarwanda, na IsiXhosa hutumia toni za msamiati kutofautisha maana kwenye umbo linalofanana kwa namna nyingine, na hili linaweza kuathiri ugawaji wa aina za maneno. Lugha za Kibantu hutofautisha kati ya ngeli kumi na ishirini tofauti, ambazo hutawala upatanifu kati ya vichwa na vitegemezi (Katamba et al., 2003; Babou na Loporcaro, 2016) na kuingiliana na mofolojia ya vitenzi na nomino (Dione et al., 2023), na kuathiri muundo wa kisintaksia. Kwa pamoja, sifa hizi hufanya lugha za AfriSUD kuwa uwanja muhimu wa majaribio kwa ajili ya kutathmini modeli za kisintaksia katika lugha za Afrika zenye utofauti wa kitipolojia.

p03-01.png

Jedwali la 1: Takwimu za lugha na korasi za AfriSUD. Tunaripoti chanzo cha korasi, aina ya maandishi, aina ya mofolojia (Iso = ya kutenganisha, Agg = ya kuambatanisha, Fus = ya muunganiko), toni, na takwimu za treebank baada ya uhakiki wa ubora, ikijumuisha sentensi zilizofafanuliwa (Ann. Sents.), na vipashio msingi. Vipashio msingi hurejelea vipashio msingi vya maneno ya tahajia vinavyotumika kwa ufafanuzi wa kisintaksia. Mfano kamili wa ufafanuzi wa CoNLL-U/SUD kwa Wolof umetolewa katika Jedwali la 6 la Kiambatisho

Jedwali la 1 linaripoti takwimu za treebank za AfriSUD baada ya uhakiki wa ubora, ikijumuisha chanzo na aina ya maandishi ya korasi. Korasi zote zinajumuisha maandishi yaliyoandikwa. Lugha saba zina data kutoka MasakhaPOS (Dione et al., 2023), kigezo cha lugha za Kiafrika kinachotumika sana kinachoshughulikia habari na maandishi ya kikoa cha jumla. Yorùbá inajumuisha data ya ziada kutoka Menyo-20k (Adelani et al., 2021b), korasi ya tafsiri ya mashine ya kikoa cha jumla. Korasi ya Efik inatoka katika vitabu vya shule vya msingi vilivyoandikwa, wakati korasi ya Runyankore inatoka katika maandishi yaliyotafsiriwa ya SALT-MT (Akera et al., 2022). Zaidi ya ukubwa wa korasi, treebank pia hutofautiana katika sifa zao za kimuundo. Idadi ya mahusiano tofauti ya utegemezi inaanzia 29 katika Wolof hadi 69 katika IsiXhosa, wakati uwiano wa tao zisizo-projektivu unaanzia 0.01% katika Hausa hadi 3.63% katika IsiXhosa. Miundo bainifu ya SUD ni mahususi kwa lugha kwa kiwango kikubwa: comp:poss hutokea hasa katika Kinyarwanda, wakati comp:cleft inawekewa mipaka kwa kiasi kikubwa kwa IsiXhosa. Uhusiano wa udep usiobainishwa kikamilifu unaanzia matukio 0.0 hadi 186.9 kwa kila vipashio msingi 1,000. Takwimu zaidi kuhusu usambazaji wa mahusiano, lebo adimu, kina cha mti, urefu wa utegemezi, kutokuwa na uprojektivu, na masafa ya miundo zinaripotiwa katika Kiambatisho C.

## 3.1 Mbinu ya Ufafanuzi

Ufafanuzi wa AfriSUD unafuata mfumo wa Surface-Syntactic Universal Dependencies (SUD) (Gerdes et al., 2018), ambao unawakilisha mahusiano ya kisintaksia karibu na muundo wa uso. Hii inathibitisha kuwa na faida kwa lugha lengwa ambapo vitenzi vya msaada na vipengele vingine vya utendaji mara nyingi huashiria taarifa za njeo, hali, dhamira, na upatanifu. Mchakato wa ufafanuzi unajumuisha uwekaji-lemma, uwekaji-tagi wa aina za maneno za Universal (UPOS), ufafanuzi wa kichwa cha utegemezi, na uwekaji lebo za uhusiano wa utegemezi, kama inavyoonyeshwa na mfano wa Wolof katika Kielelezo 1. Tunatumia tagi 17 za kawaida za UPOS (Petrov et al., 2012) na seti ya uhusiano wa SUD inayoshughulikia mahusiano ya msingi kama vile viima, vijalizo, na virekebishi, pamoja na miundo kama vile vijalizo visaidizi (comp:aux), vijalizo vihusishi (comp:pred), na miundo ya vitenzi mfululizo (compound:svc). Jedwali la 11 la Kiambatisho linatoa seti kamili ya tagi za POS na mahusiano ya utegemezi yaliyotumika katika ufafanuzi wetu, pamoja na ufafanuzi wake.

Ufafanuzi ulifanywa kwa kutumia ArboratorGrew (Guibon et al., 2020) na lugha za AfriSUD zenye treebank zilizopo za Naija, Wolof, na Yorùbá. Tulitumia kiolesura jumuishi cha mchanganuzi katika ArboratorGrew, chenye msingi wa BertForDeprel (Guiller, 2020) ili kuzalisha ufafanuzi wa awali kutoka kwa data iliyopo. Ufafanuzi wa awali ulipitiwa na kusahihishwa kwa mikono na wafafanuzi, huku lugha zilizobaki zikifafanuliwa kutoka mwanzo. Katika lugha zote, ufafanuzi unafuata mikataba ya SUD: vitenzi visaidizi vinachukuliwa kama vichwa vya kisintaksia, taarifa za ngeli zimesimbwa kama UFeats, miundo ya vitenzi mfululizo imefafanuliwa kwa compound:svc, na mahusiano yasiyobainishwa kikamilifu yanawekwa alama ya udep inapohitajika.

p04-01.png

Kielelezo 1: Mfano wa ufafanuzi wa sentensi ya Wolof katika AfriSUD ("Watu lazima wadai kwamba Karaa aitwe kabla timu haijazama."), kila kipashio msingi kinaonyesha umbo la neno, lemma kwa italiki, maelezo ya mofimu kwa rangi nyekundu, na vitambulisho vya POS katika kisanduku chenye rangi. Tao linaonyesha vichwa vya utegemezi na lebo za mahusiano.

## 3.2 Udhibiti wa Ubora

Kila lugha ilifafanuliwa na wazungumzaji asilia watatu: mratibu na wafafanuzi wawili. Wafafanuzi wote walikamilisha vipindi vya mafunzo kuhusu sarufi ya utegemezi, mfumo wa SUD, miongozo mahususi ya lugha, na zoezi la majaribio la ufafanuzi la sentensi kumi kwa kila lugha. Kwa kuwa ufafanuzi wa utegemezi unahitaji maamuzi yanayotegemeana kuhusu ugawaji wa vipashio msingi, vichwa, na lebo za mahusiano, vipimo vya kawaida vya Upatanifu Baina ya Wafafanuzi kama vile Fleiss's Kappa havikuweza kukokotolewa au kufasiriwa kwa urahisi. Kufuatia kazi ya awali ya ufafanuzi wa lugha za Kiafrika (Dione et al., 2023) tunatumia utaratibu wa uamuzi unaotegemea makubaliano ili kutatua kutokubaliana. Hata hivyo, katika Jedwali 2 tunaripoti upatanifu baina ya wafafanuzi kwa Efik, Runyankore, Kinyarwanda, na Yorùbá ambapo seti kubwa ya kutosha ya sentensi ilifafanuliwa kwa kujitegemea na wafafanuzi wote wawili. Mwingiliano ulikuwa mdogo sana kwa makadirio ya kuaminika katika lugha zilizobaki. Kama inavyoonyeshwa katika Jedwali 2, upatanifu ni wa juu katika lugha zote nne, huku κ<sub>UPOS</sub> ikianzia 0.88 katika Kinyarwanda hadi 0.96 katika Runyankore, sanjari na utata wa mofolojia ya vitenzi uliojadiliwa katika §3.3.2. LAS ni ya chini daima kuliko UAS, sanjari na pengo kati ya kiambatisho cha kichwa na uwekaji lebo wa uhusiano ulioonekana katika utabiri wa modeli (§5,§6) na kupendekeza kwamba uwekaji lebo wa uhusiano ni changamoto zaidi kuliko kutambua kichwa sahihi.

p04-02.png

Jedwali 2: Upatanifu baina ya wafafanuzi kwa lugha zenye mwingiliano wa kutosha wa ufafanuzi. Sents na Tok. zinaashiria idadi ya sentensi na vipashio msingi vilivyofafanuliwa kwa kujitegemea na wafafanuzi wote wawili. UPOS ni upatanifu ghafi, κ<sub>U</sub> ni kappa ya Cohen kwa UPOS, upatanifu wa kiambatisho cha UAS/LAS, na κ<sub>d</sub> ni kappa ya Cohen kwa lebo za utegemezi.

Waratibu wa lugha walisimamia ufafanuzi na kufanya mijadala ya mara kwa mara na wafafanuzi ili kutatua visa vyenye utata na kutokubaliana ili kuhakikisha ulinganifu na miongozo ya SUD katika lugha zote. Baada ya uamuzi, kila sentensi ilipokea ufafanuzi mmoja wa mwisho uliokubaliwa na timu ya lugha. Kisha tulitumia ukaguzi wa uthibitishaji wa kiotomatiki ili kugundua miundo ya utegemezi yenye kasoro, ikijumuisha kukosekana kwa aina za maneno au thamani za uhusiano wa Utegemezi, mizizi iliyokosekana au mingi, kutolingana kwa lebo ya mzizi/kichwa, na mizunguko katika grafu ya utegemezi. Wafafanuzi na waratibu walilipwa fidia kwa kazi yao.

## 3.3 Changamoto za Ufafanuzi

Sehemu hii inachambua changamoto za ufafanuzi zilizojitokeza wakati wa kutumia muundo wa SUD kwa lugha zetu za Afrika. Uchambuzi umejikita katika masuala makuu matatu: (i) klitiki na ufungamanishaji wa kimofolojia, (ii) utatuzi wa utata, (iii) changamoto mahususi za lugha na mahusiano ya SUD.

## 3.3.1 Klitiki na ufungamanishaji wa kimofolojia

Ugumu mkuu unatokana na muundo tajiri wa kimofolojia ambapo taarifa za kisarufi husimbwa katika viambishi au vipashio kama klitiki ambavyo vimefungamana kwa nguvu na mashina ya msamiati. Uambishaji unatambuliwa mara kwa mara kama suala muhimu katika lugha nyingi. Mbinu mbili tofauti ziliibuka kutoka kwenye data: utenganishaji wa kimofolojia (kuzingatia mizizi na mofimu zilizoambatishwa kivyake) dhidi ya uhifadhi wa kipashio kimoja. Timu za Efik, Yorùbá, na Kinyarwanda zilichagua kugawanya maneno ya tahajia katika vipashio vya kisintaksia. Efik, kwa mfano, ni lugha yenye uambishaji, inayoakisi uwiano wa moja kwa moja wa mofimu na maana, huku mofimu hizi mara nyingi zikipangwa katika mpangilio maalum wa mstari. Kwa mfano, kitenzi emetem ("Ulikuwa umekipika") kinagawanywa katika kiwakilishi cha nafsi ya pili e-, kiashiria cha njeo iliyopita me-, na mzizi wa kitenzi tem. Vivyo hivyo, katika Kiyoruba, miundo ya vihusishi vilivyounganishwa kama vile 'sílé' na 'níta' ilirejeshwa katika maumbo yao ya msingi 'sí ilé' (nyumbani) na 'ní ìta' (nje).

Kinyume chake, IsiXhosa, Kiswahili, na Kihausa zilidumisha ukamilifu wa msamiati. Katika IsiXhosa, vitenzi changamano vyenye viashiria vya kiima (ndi-, u-) na viashiria vya njeo (ya-) vinachukuliwa kama vipashio msingi vya kimoja. Timu ya Hausa ilichukulia nomino zilizotoholewa, kama vile ma'aurata, "wanandoa" (kutoka aure, "kuoa"), kama kipashio kimoja badala ya kutenganisha kiambishi awali cha unominishaji ma-. Uamuzi huu unalingana na mkabala unaozingatia uso wa SUD. Kivitendo, taarifa za kimofolojia husimbwa kupitia vipengele badala ya vitegemezi vya kisintaksia, hivyo kuhifadhi uthabiti wa kimuundo huku ikiepuka ugawaji wa kupita kiasi.

## 3.3.2 Utata wa Kisintaksia na ya Msamiati

Utata ni suala lililoenea katika seti ya data kwa viwango vingi, ikijumuisha utata wa msamiati, kimofolojia, na kisintaksia. Mkakati mkuu wa utatuzi wa utata ulitegemea sana uchanganuzi unaoongozwa na muktadha na mikataba ya ufafanuzi iliyoanzishwa katika ngazi ya timu. Wafafanuzi daima hupendelea tafsiri zinazowezekana kimaana na zenye upatano wa kimuundo.

Kwa mfano, katika Kiyorùbá, mofimu ní ina kazi nyingi (kikopula, kitenzi kikuu, au kiunganishi). Ikiwa ní inafuata kiima, inafafanuliwa kama kitenzi; ikiwa inaongoza kishazi tegemezi, huchukuliwa kama kiunganishi cha kutegemea. Katika Kinyarwanda, utata unaonekana hasa katika mofolojia ya vitenzi, ambapo umbo moja linaweza kujumuisha kazi nyingi za kisarufi. Maneno kama gukora yanaweza kuwa kitenzi ("kufanya") au nomino ("tendo la kufanya"), ikihitaji uchunguzi wa viashiria vya njeo vinavyozunguka ili kubaini aina sahihi ya maneno. Katika Efik, utata hutokea katika miundo changamano ya sentensi inayohusisha vishazi vya kivumishi, sentensi za kuchongoa, na viima na vitendwa vingi vilivyopachikwa. Baada ya kutambua mifumo husika, ufafanuzi mara nyingi ulihitaji kubaini uwepo wa vipengele sawa katika kila sentensi inayofuata na kufafanua ipasavyo. Wafafanuzi hapa walitegemea miongozo iliyoshirikiwa ili kuhakikisha uthabiti na muundo mmoja wa ufafanuzi katika korasi nzima.

## 3.3.3 Changamoto maalum za lugha na uhusiano wa SUD

Zaidi ya changamoto zinazoshirikiwa, kila lugha inatoa matatizo ya kipekee yanayoathiri mchakato wa ufafanuzi. Aidha, mahusiano kadhaa ya SUD yanathibitika kuwa magumu kutumika kwa uthabiti katika lugha zote, hasa katika miktadha inayohusisha sintaksi changamano au mofolojia tajiri.

Baadhi ya matatizo yanaweza kuelezwa kama ifuatavyo. Uteuzi wa kichwa (au mzizi) katika lugha kama Yorùbá si rahisi kila wakati kwani lugha hiyo hutumia visaidizi vingi (k.m., viashiria vya hali ti na ǹ, au viashiria vya wakati ujao yóò). Makubaliano miongoni mwa wafafanuzi yalikuwa ni kuanzisha daraja kwa visaidizi na kuchagua kile kinachotangulia vingine kama kichwa halali. Katika lugha tenganishi kama Yorùbá ambapo uwingishaji hautokani na unyambulishaji, kiashiria àwọn huongezwa kabla ya nomino kuashiria wingi. Kufafanua uhusiano huu wa kisintaksia katika SUD haikuwa rahisi. Wafafanuzi waliamua kutumia uhusiano "compound:prt" ambao unaonekana kuhusiana kwa karibu na uhusiano wa kisintaksia unaopatikana kati ya nomino na kiashiria cha wingi. Zaidi ya hayo, matatizo yalijitokeza kuhusiana na uhusiano wa udep usiobainishwa vya kutosha, ambao hushughulikia comp na mod katika hali ambapo tegemezi haliwezi kuainishwa wazi kama hoja au kirekebishaji, au kubainishwa kama comp au mod. Baadhi ya lugha huonyesha miundo ya kopula bila kitenzi dhahiri cha kopula kama "to be" cha Kiingereza. Kwa mfano, katika IsiXhosa, kutokuwepo kwa miundo ya kopula kulisababisha kiarifu kutendewa kama kichwa na kialamishi kama kopula.

Kwa muhtasari, ingawa mfumo wa SUD unatoa msingi muhimu wa ufafanuzi wa lugha mbalimbali, matumizi yake kwa lugha za Afrika zenye mofolojia tajiri na zenye rasilimali chache yanahitaji urekebishaji makini. Changamoto za kawaida zinajumuisha ushughulikiaji wa mofimu funge, utata ulioenea, na kutolingana kwa kimuundo kati ya matukio ya kiisimu na mifumo rasmi ya ufafanuzi. Kukabiliana na changamoto hizi kunahitaji mchanganyiko wa unyumbufu wa kinadharia, uchunguzi wa kimajaribio, na mazoea shirikishi ya ufafanuzi. Wafafanuzi lazima wachukue mchanganyiko wa taratibu za usawazishaji na marekebisho mahususi ya lugha ya miongozo ya SUD. Mizunguko ya ufafanuzi na uthibitishaji wa kurudiarudia ilitumiwa mara kwa mara kuboresha maamuzi. Katika baadhi ya matukio, wafafanuzi walikiri kwa uwazi hitaji la kupotoka kidogo kutoka kwa miongozo sanifu ili kuakisi vyema uhalisia wa kiisimu wa lugha hiyo.

## 4 Mpangilio wa Majaribio

## 4.1 Modeli za Msingi

Stanza Tunatumia Stanza (Qi et al., 2020), mfumo wa uchanganuzi wa vitegemezi vya neva, kama msingi imara usio wa kibadilishaji. Tunaanzisha kichanganuzi kwa upachikaji wa fastText uliofunzwa awali (Grave et al., 2018) inapopatikana. Kwa Runyankore (nyn) na Efik (efi), ambazo hazijashughulikiwa na upachikaji uliofunzwa awali, tunafunza upachikaji mpya kutoka kwa korasi zinazopatikana kwa umma kwa kutumia SALT (Akera et al., 2022) kwa nyn na MT560 (Gowda et al., 2021) pamoja na SIB-200 Ibom (Kalejaiye et al., 2025) kwa efi.

Visimbaji vya lugha nyingi Kwa misingi ya Transformer, tunaboresha kichanganuzi cha vitegemezi cha biaffine kutoka mwanzo hadi mwisho (Dozat na Manning, 2016) kwa visimbaji vilivyofunzwa awali: (1) modeli za jumla za lugha nyingi mBERT (Devlin et al., 2019) na XLM-RoBERTa Large (Conneau et al., 2020) na (2) modeli zinazozingatia Afrika AfriBERTa-large (Ogueji et al., 2021), AfroXLMR-large (Alabi et al., 2022), na AfroXLMR-large-76L (Adelani et al., 2024). Katika majaribio, kila treebank imegawanywa katika mgawanyo wa 70/10/20 kwa mafunzo/dev/majaribio. Tunaripoti alama ya kiambatisho isiyo na lebo (UAS) na alama ya kiambatisho yenye lebo (LAS), ambazo hupima mgao sahihi wa kichwa na utabiri sahihi wa kichwa-pamoja-na-lebo, mtawalia. Modeli zote zinazotegemea Transformer zimeboreshwa kwa kutumia HuggingFace Transformers (Wolf et al., 2020), kwa kutumia urefu wa juu wa mfuatano wa 512, ukubwa wa kundi 16, ulimbikizaji wa gradient 2, kiwango cha kujifunza 5 × 10<sup>−5</sup>, na epochi 50 kwenye GPU moja ya NVIDIA A100.

## 4.2 Udokezaji wa LLM

Tunatathmini LLM zinazotumika sana: Gemini-3.1-Pro (Gemini Team, Google DeepMind, 2026), GPT-5.2, GPT-4o (Hurst et al., 2024), na Gemma-3-12B-IT/27B-IT (Team et al., 2025). Modeli zote zinatathminiwa kwa usimbuaji bainifu kwa kuweka jotoridi kuwa τ = 0. Kwa modeli za uzani-wazi, tunatumia usimbuaji wa pupa na kuweka idadi ya juu ya vipashio msingi vinavyozalishwa kuwa 2,048. Katika majaribio yetu, kazi inaundwa kama uzalishaji uliopangwa: kwa kutumia maandishi ghafi ya sentensi na vipashio msingi vilivyogawanywa awali (kitambulisho na umbo la uso), modeli inatabiri lemma ya kila kipashio msingi, lebo ya UPOS, kichwa cha kisintaksia, na uhusiano wa utegemezi. Kiolezo kimoja cha ingizo kinatumika katika modeli na lugha zote ili kuhakikisha ulinganifu wa haki. Ingizo kamili na muundo wa matokeo yametolewa katika Kielelezo 7. Tunafanya udokezaji wa bila-mfano na udokezaji kwa mifano kwa maonyesho ya K ∈ {0, 1, 5}. Mifano michache inachukuliwa kutoka kwenye kundi lililotengwa linalojumuisha 10% ya data ya kila lugha, ambalo limehifadhiwa kwa ajili ya maonyesho pekee na halijumuishwi kwenye tathmini. Kwa mipangilio yote ya mfano-1 na mfano-5, tunatumia seti tano tofauti za maonyesho zilizochukuliwa kwa mbegu 13–17 na tunaripoti wastani na mkengeuko wa kawaida katika marudio yote.

Zaidi ya hayo, tulifanya uboreshaji unaosimamiwa kwa kutumia gemma-3-12B kwa epoki 5 kwa kutumia kiwango cha ujifunzaji cha 1 × 10<sup>−5</sup>. Seti ya data ya SFT ilipatikana kwa kukusanya sampuli za mafunzo kutoka lugha zote tisa za AfriSUD. Kila mfano umepangwa kama jozi ya ingizo–ukamilishaji, ikioanisha sentensi ghafi na ufafanuzi wake wa dhahabu wa CoNLL-U/SUD. Tunatumia mbegu thabiti ya nasibu (42) kugawa kiolezo cha maagizo kwa kila sentensi ya mafunzo. Violezo vyote vya maelekezo vilivyotumika vimetolewa katika Kiambatisho cha 12.

## 4.3 Uhamishaji kati ya lugha

Uhamishaji kati ya lugha hutegemea mambo kadhaa, ikiwemo uchaguzi wa modeli, mkakati wa uhamishaji, na uteuzi wa lugha chanzo ifaayo. Kazi za awali kuhusu uchanganuzi wa vitegemezi kati ya lugha zinaonyesha kuwa katika mazingira ya bila-mfano, uchaguzi wa lugha chanzo ni muhimu, hasa wakati lugha chanzo na lugha lengwa ziko mbali kitipolojia (Tran and Bisazza, 2019; Agić, 2017). Ingawa Kiingereza hutumika kwa kawaida kama chanzo cha uhamishaji kutokana na upatikanaji wa rasilimali, ushahidi kutoka kwa uhamishaji kisintaksia kati ya lugha unaonyesha kuwa uhamishaji bora mara nyingi unaweza kupatikana kutoka kwa vyanzo ambavyo viko karibu kimuundo na lugha lengwa (Duong et al., 2015). Aidha, tafiti katika sintaksi kati ya lugha zinaonyesha kuwa utendaji wa uhamishaji unategemea kwa sehemu uhusiano kati ya lugha chanzo na lugha lengwa, ikiwemo ufanano wao wa kitipolojia na ukaribu mpana wa kimuundo (Litschko et al., 2020; Fisch et al., 2019).

Tunazingatia lugha chanzo saba kwa uhamishaji kisintaksia kati ya lugha: Kiingereza (eng), Kifaransa (fra), Kiafrikana (afr), Kiarabu (ara), Kiromania (ron), Naija (pcm), na Wolof (wol). Lugha hizi chanzo zilichaguliwa kwa kuzingatia upatikanaji wa treebank za SUD zilizosimamiwa na utofauti wa kitipolojia, ikiwemo tofauti katika mpangilio wa maneno na mpangilio jamaa wa vichwa vya kisintaksia na vitegemezi vyake, ambavyo vinajulikana kuathiri uchanganuzi wa vitegemezi kati ya lugha (Scholivet et al., 2019; Liu et al., 2020). Kwa Wolof na Naija, tunatathmini zaidi vibadala vilivyoongezwa, vinavyoashiriwa +wtb na +nsc, mtawalia. Katika mipangilio hii, data ya mafunzo ya lugha ya chanzo imeongezewa na SUD treebanks zilizokuwepo hapo awali kutoka kwa toleo la SUD:  na . Kiromania kimejumuishwa kwa kuzingatia kazi za awali zinazoonyesha kuwa uchaguzi wa lugha chanzo unaweza kuathiri kwa kiasi kikubwa utendaji wa uhamishaji kati ya lugha katika uchanganuzi wa vitegemezi (Agić, 2017; Dione et al., 2023).

## 5 Matokeo

## 5.1 Matokeo ya msingi

Jedwali la 3 linaonyesha kuwa visimbaji vinavyotegemea Transformer huboresha uwekaji tagi wa aina za maneno, huku AfroXLMR-large-76L ikifikia usahihi bora wa wastani-jumla wa 90.6 ikilinganishwa na 88.4 kwa Stanza. Hata hivyo, kwa uchanganuzi wa vitegemezi, Stanza inabaki kuwa msingi shindani ikiwa na alama ya juu zaidi ya wastani ya UAS ya 84.4 na wastani wa juu zaidi wa LAS wa 77.5. Miongoni mwa modeli zinazotegemea kisimbaji, modeli zinazozingatia Afrika zinashinda visimbaji vya jumla vya lugha nyingi kwa ujumla huku AfroXLMR-large-76L ikifikia 83.1 UAS na 73.9 LAS huku pia ikipata alama za juu za LAS kwa lugha kadhaa, zikiwemo Kihausa na Kiyorùbá.

Katika modeli zote, LAS ni ya chini daima kuliko UAS, ikionyesha kuwa uwekaji lebo wa uhusiano unasalia kuwa mgumu zaidi kuliko kutambua vichwa vya vitegemezi. Kwa ujumla, visimbaji vinavyozingatia Afrika vinatoa matokeo bora yanayotegemea Transformer, hasa kwa uwekaji tagi wa aina za maneno, lakini Stanza bado inafikia utendaji bora wa wastani wa uchanganuzi wa vitegemezi, ikijumuisha LAS ya juu zaidi, ikiwezekana ikionyesha uthabiti wa usanifu mahususi wa kichanganuzi kwa uwekaji lebo wa uhusiano katika mazingira yenye rasilimali chache.

## 5.2 Matokeo ya Udokezaji wa LLM

Jedwali la 4 linaripoti alama za wastani za UPOS, UAS, na LAS katika lugha tisa. Maonyesho ya ndani ya muktadha yanaboresha utendaji kwa uthabiti katika modeli na vipimo vyote, huku mafanikio makubwa zaidi yakionekana kwa LAS. Mafanikio hayo ni wazi hasa kwa modeli zenye LAS ya bila-mfano ya chini, yaani, GPT-5.2 inaboresha kutoka 16.5 hadi 52.5 LAS, huku Gemma-3-12B ikipanda kutoka 2.9 hadi 33.9. Mafanikio hayo yanaenea zaidi ya LAS, maonyesho ya ziada pia yanaboresha usahihi wa UAS na UPOS katika modeli zote. Matokeo yanaonyesha pengo la utendaji kati ya modeli funge na modeli wazi. Chini ya mpangilio wa mifano-5, Gemini-3.1-Pro inafanya vizuri zaidi kwa jumla, ikifikia 86.7 UPOS, 73.0 UAS, na 59.2 LAS ikifuatiwa na GPT-5.2, huku GPT-4o na modeli za Gemma zenye uzani-wazi zikifanya chini hasa kwenye LAS. Katika modeli zote, pengo thabiti la UAS–LAS linaonyesha kuwa modeli zinatambua vichwa vya kisintaksia kwa uhakika zaidi kuliko zinavyoweka lebo za uhusiano wa SUD.

Mwelekeo sawa unaonekana katika uchanganuzi wa kiwango cha lugha, Gemini-3.1-Pro inafikia utendaji bora wa mifano-5 katika lugha zote, huku Wolof, Nyankore, Kiswahili, na Yoruba zikiwa miongoni mwa lugha zinazofanya vizuri zaidi wakati Efik na Xhosa zikisalia kuwa changamoto zaidi. Kwa ujumla, uwekaji-tagi wa aina za maneno unapata alama za juu kuliko uchanganuzi wa vitegemezi, huku uwekaji lebo wa uhusiano wa SUD ukibaki kuwa changamoto zaidi. Matokeo ya kina kwa kila lugha yametolewa katika Jedwali la 10 la Kiambatisho.

Udokezaji kwa mifano dhidi ya uboreshaji unaosimamiwa (SFT) kwa uchanganuzi wa vitegemezi: Ingawa LLM kwa ujumla huboreshwa kwa mifano ya ziada, pengo kubwa linasalia kati ya udokezaji kwa mifano na SFT. Ikilinganishwa na Gemma-3-12B ya mifano 5, SFT inaboresha utendaji kwa +14.3 UPOS, +18.7 UAS, +24.1 LAS. Licha ya kutegemea modeli ndogo zaidi, SFT Gemma-3-12B inapunguza pengo hadi kwa Gemini-3.1-Pro ya mifano 5, ikiwa na tofauti iliyobaki ya pointi 1.2 za LAS. Tunaripoti matokeo kamili kwa kila lugha katika Jedwali la 10 la Kiambatisho.

## 5.3 Matokeo ya Uhamishaji kati ya lugha

Kielelezo cha 2 kinatoa muhtasari wa uhamishaji wa mifano 0 kwa kutumia AfroXLMR-large-76L katika jozi za chanzo–lengwa. pcm+nsc hufanya vizuri zaidi kwa jumla, huku ron ikiwa bora zaidi miongoni mwa vyanzo visivyo vya Kiafrika. Miongoni mwa malengo, swa ni rahisi zaidi daima, huku xho na efi zikisalia kuwa ngumu zaidi. Matokeo ya mipangilio ya all-shot yamejumuishwa katika Kiambatisho D. Kielelezo 4, kinagawanya matokeo kwa uhusiano, na Kiambatisho D.1 kinaonyesha machanganyiko ya uhusiano na athari za kitipolojia katika Kielelezo 6 na Jedwali 9 mtawalia.

p08-01.png

Jedwali 3: Utendaji wa uwekaji-tagi wa UPOS na uchanganuzi wa utegemezi kwenye AfriSUD. Alama zimechukuliwa wastani kwa marudio matano; Avg inaripoti wastani-jumla katika lugha zote pamoja na mkengeuko wastani wa kawaida kwa kila lugha. Nzito inaonyesha matokeo bora kwa kila lugha na kipimo.

p08-02.png

Kielelezo 2: Utendaji wa uhamishaji bila-mfano kati ya lugha wa AfroXLMR-large-76L kwenye AfriSUD. Safu mlalo zinaashiria lugha chanzo iliyotumika kwa uhamishaji na safu wima zinaashiria lugha lengwa.

p08-03.png

Kielelezo 3: Mgawanyo wa makosa kwa Gemini-3.1 Pro (0-shot) kwenye mahusiano manne bainifu ya SUD. Pau zinatenganisha utabiri sahihi kabisa, makosa ya lebo pekee, na makosa ya kichwa-pamoja-na-lebo.

## 6 Uchambuzi

Modeli Hushindwa Wapi? Ijapokuwa Gemini-3.1 Pro inapata alama bora za jumla za udokezaji, metriki za jumla hazionyeshi ni miundo gani inabaki kuwa ngumu. Ili kubainisha makosa haya vyema, tulikusanya utabiri wake wa 0-shot katika lugha zote tisa za Afrika katika AfriSUD na kuchambua mahusiano manne bainifu ya SUD: miundo ya vitenzi mfululizo (comp:svc), miundo ya umiliki (comp:poss), vitegemezi visivyobainishwa vya kutosha (udep), na visaidizi vya Njeo-Hali-Dhamira (TAM) (comp:aux). Mahusiano haya manne pia ndiyo yaliyosambazwa kwa namna isiyo sawa zaidi katika mkusanyiko (Jedwali 7): comp:poss hufikia matao 63.0 kwa kila vipashio 1K katika Kinyarwanda na chini ya 4 mahali pengine, na comp:svc imekusanyika katika Kinyarwanda, Runyankore, na Efik, hivyo modeli haina uwezekano wa kuyarejesha kupitia ujumlisho wa kati ya lugha. Kielelezo 3 kinaonyesha upungufu wa wazi wa ulinganifu kati ya kichwa na lebo; Gemini hupata 0% LAS kwa comp:svc na comp:poss, lakini hutabiri kichwa sahihi (UAS) katika 46% na 65% ya matukio mtawalia. Kwa udep, alama za LAS hubaki chini licha ya 49% UAS ya kichwa. Modeli haitoi comp:svc au comp:poss katika matukio haya, lakini badala yake inapeana lebo pana zaidi kama vile mod na comp:obj. mod inachangia 45% ya makosa ya comp:svc na 14% ya makosa ya comp:poss, wakati comp:obj inachangia 23% na 42%, mtawalia. Kwa upande mwingine, makosa ya comp:aux ni ya kimuundo zaidi, usahihi wa kichwa hushuka hadi 39%, na minyororo ya TAM yenye vipashio msingi vingi mara nyingi hunyoshwa. Kwa mfano, minyororo ya visaidizi vya Naija kama vile don . . . dey . . . fit . . . go hutabiriwa kama viambatanisho bapa vya comp:obj badala ya vitegemezi vya mteremko vya comp:aux. Miundo ya Kiyoruba inayohusisha kiashirio cha mkazo ni inaonyesha muundo sawa: modeli inapandisha kitenzi kikuu hadi mzizi badala ya kukiambatanisha na ni kama comp:aux. Makosa haya yanaonyesha ugumu wa miundo ya TAM zaidi ya uteuzi wa lebo za SUD pekee. Udokezaji kwa mifano unapunguza baadhi ya makosa ya kuweka lebo: comp:poss LAS inapanda kutoka 0% hadi 6.8% kwa mfano mmoja na 7.5% kwa mitano, huku udep ikiboreshwa kutoka 4.0% hadi 11.3% na 18.2%. Hata hivyo, mahusiano yenye muundo tata kama vile comp:aux yanasalia kuwa yenye changamoto zaidi.

p09-01.png

Jedwali 4: Wastani wa usahihi wa POS, UAS, na LAS katika lugha za AfriSUD. Alama ni asilimia zilizokokotolewa wastani kwa marudio matano, matokeo bora kwa kila kipimo yameonyeshwa kwa herufi nzito.

Pengo sawa linaonekana katika uhamishaji kati ya lugha. Pengo la UAS–LAS linaloonekana kwa udokezaji wa LLM, pia linaonekana katika uhamishaji wa kati ya lugha unaosimamiwa Kielelezo 4. Mahusiano kama vile root, subj, na comp:obj yanaonyesha UAS na LAS zinazolingana, ilhali mahusiano kadhaa mahususi ya SUD yanaonyesha pengo kubwa zaidi. Kwa mfano, comp:poss na compound:prt huzidi 70% UAS lakini hupata 0% LAS, na tabia sawa kwa comp:svc na compound. Hii inapendekeza kwamba ugumu mkuu ni kuhamisha lebo za uhusiano badala ya kutambua vichwa.

p09-02.png

Kielelezo 4: AfroXLMR-large-76L UAS dhidi ya usahihi wa LAS kwa kila uhusiano wa SUD katika jozi za chanzo→lengwa za 0-shot kati ya lugha. Ukubwa wa nukta unaonyesha idadi ya vipashio msingi vya dhahabu, uhusiano ulio chini sana ya mstari wa diagonal unaonyesha pengo kubwa la UAS - LAS, ikionyesha kwamba kiambatisho sahihi mara nyingi hutambuliwa lakini uhusiano wa utegemezi umepewa lebo isiyo sahihi.

## 7 Hitimisho

Tulianzisha AfriSUD, rasilimali iliyoratibiwa ya SUD kwa lugha tisa za Afrika, na tunatoa vichanganuzi vya msingi kwa kutumia Stanza na Modeli za Lugha Zilizofunzwa Awali za lugha nyingi zilizorekebishwa. Matokeo yanaonyesha kwamba vichanganuzi vilivyosimamiwa vinasalia kuwa imara: Stanza inafikia LAS bora kwa jumla, wakati PLM zinazozingatia Afrika kama vile AfroXLMR zina ushindani na visimbaji vya jumla vya lugha nyingi. LLM huboreshwa kwa mifano ya ndani ya muktadha, lakini utendaji wao unasalia chini ya vichanganuzi vilivyosimamiwa, hasa kwenye LAS. Pengo linaloendelea la UAS–LAS linaonyesha kwamba LLM hurejesha vichwa vya kisintaksia kwa uhakika zaidi kuliko lebo za uhusiano wa SUD. Kwa jumla, AfriSUD inatoa msingi wa tathmini yenye msingi zaidi wa kiisimu na uundaji wa kisintaksia wa lugha za Afrika. Kazi ya baadaye inapaswa kuongeza ufunikaji wa ufafanuzi, kupanua seti ya lugha, miundo, na modeli zilizotathminiwa, na kupanua ufafanuzi huru maradufu katika lugha zote za AfriSUD.

## Mapungufu

Kazi yetu inaonyesha baadhi ya changamoto kubwa za kazi ya ufafanuzi, na data inashughulikia idadi ndogo ya mifano kwa baadhi ya mahusiano ya utegemezi. Miongozo ya ufafanuzi inahitaji kuboreshwa, hasa kwa kuzingatia baadhi ya mahusiano yasiyobainishwa vya kutosha. Majaribio yetu ya LLM yanahusisha modeli zilizochaguliwa na mipangilio ya udokezaji; modeli zilizofungwa zinaweza kubadilika kadri muda unavyopita, na kufanya urudiaji halisi kuwa mgumu. Hatimaye, uchambuzi wa makosa unazingatia mahusiano mahususi ya SUD na modeli bora ya udokezaji.

## Taarifa ya Maadili au Athari Pana

Kazi yetu inakusudiwa kusaidia utafiti wa kisintaksia wa NLP kwa lugha za Afrika kupitia treebank mpya za AfriSUD. Data nyingi zinatoka kwenye vyanzo vinavyopatikana kwa umma isipokuwa data ya Efik inayotoka kwenye chanzo kilichofungwa na kwa hiyo imetengwa kwenye toleo la umma. Hatutarajii hatari kubwa za faragha, kwa kuwa nyenzo zilizotolewa zinatokana na maandishi ya umma. LLM zilizotathminiwa zinatumika kwa madhumuni ya utafiti pekee, na rasilimali tunazotoa zinalenga kusaidia utafiti wa NLP unaoweza kurudiwa na unaojumuisha wote.

## Matumizi ya Wasaidizi wa AI

Tulitumia Claude Code (Anthropic) kwa utatuzi na uundaji wa sehemu za msimbo wa majaribio. Madai yote ya kisayansi, muundo wa majaribio, matokeo, na hitimisho yalitolewa na kuthibitishwa na waandishi.

## Shukrani

Kazi hii iliungwa mkono na Mpango wa Ruzuku ya Mbegu ya Princeton Language and Intelligence (PLI). Waandishi wanamshukuru Kituo cha Princeton cha Humaniti za Kidijitali kwa msaada wake katika kuandaa ombi la ruzuku, na Maabara ya Princeton ya Akili Unde kwa kutoa rasilimali za kompyuta. Pia tunamshukuru Wakfu wa Utafiti wa Masakhane kwa kushughulikia malipo kwa wafafanuzi walioko katika sehemu mbalimbali za dunia. Tunamshukuru Joakim Nivre na Dan Zeman kwa kuongoza kikao cha awali chenye mtindo wa warsha kuhusu mahusiano ya vitegemezi, ambacho kilisaidia kuanzisha mchakato wa mafunzo ya ufafanuzi, na Khensa Amani Daoudi kwa usaidizi wake mkubwa katika kutatua matatizo ya zana ya ufafanuzi. Happy Buzaaba anasaidiwa na Program in African Studies na Africa World Initiative katika Princeton. David Adelani anatambua usaidizi wa Natural Sciences and Engineering Research Council (NSERC) ya Kanada, IVADO na Canada First Research Excellence Fund, na kwa sehemu na mpango wa AI2050 katika Schmidt Sciences.

## Maelezo

1 https://huggingface.co/datasets/Lugha-Models/AfriSUD

2 https://arborator.grew.fr

3 Kila mfafanuzi alilipwa US$750.

4 Inapaswa kuzingatiwa kuwa SUD inategemea vigezo vya usambazaji na inachukulia maneno ya kazi kama vichwa, tofauti na UD. Kwa mfano, vihusishi (ADP) ni vichwa vya vishazi vya kihusishi, visaidizi (AUX) ni vichwa vya maumbo changamano ya vitenzi, na viunganishi tegemezi (SCONJ) ni vichwa vya vishazi tegemezi.

5 https://developers.openai.com/api/docs/models/gpt-5.2

6 https://surfacesyntacticud.org/data/

p14-01.png

Jedwali 5: Hali ya toleo la AfriSUD. Leseni na hali ya toleo la umma kwa kila treebank; angalia Jedwali 1 kwa chanzo cha korasi. Efik imeachwa nje ya toleo la umma kutokana na vikwazo vya chanzo kilichofungwa.

## Marejeo

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, and 42 others. 2021a. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, and 26 others. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021b. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of Machine Translation Summit XVIII: Research Track, pages 61–75, Virtual. Association for Machine Translation in the Americas.

Željko Agić. 2017. Cross-lingual parser selection for low-resource languages. In Proceedings of the NoDaLiDa 2017 Workshop on Universal Dependencies (UDW 2017), pages 1–10, Gothenburg, Sweden. Association for Computational Linguistics.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Ekaterina Aplonova and Francis M. Tyers. 2017. Towards a dependency-annotated treebank for Bambara.

In Proceedings of the 16th International Workshop on Treebanks and Linguistic Theories, pages 138–145, Prague, Czech Republic.

Cheikh Anta Babou and Michele Loporcaro. 2016. Noun classes and grammatical gender in wolof. Journal of African Languages and Linguistics, 37(1):1–57.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. ArXiv, abs/2504.06536.

Bernard Caron, Marine Courtin, Kim Gerdes, and Sylvain Kahane. 2019. A surface-syntactic ud treebank for naija. In Proceedings of the 18th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest 2019), pages 13–24.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M Bamba Dione. 2019. Developing universal dependencies for wolof. In Proceedings of the Third Workshop on Universal Dependencies (UDW, SyntaxFest 2019), pages 12–23.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Timothy Dozat and Christopher D. Manning. 2016. Deep biaffine attention for neural dependency parsing. ArXiv, abs/1611.01734.

Sufeng Duan, Hai Zhao, and Dongdong Zhang. 2023. Syntax-aware data augmentation for neural machine translation. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 31:2988–2999.

Long Duong, Trevor Cohn, Steven Bird, and Paul Cook. 2015. Cross-lingual transfer for unsupervised dependency parsing without parallel data. In Proceedings of the Nineteenth Conference on Computational Natural Language Learning, pages 113–122, Beijing, China. Association for Computational Linguistics.

Hao Fei, Meishan Zhang, Min Zhang, and Tat-Seng Chua. 2023. Constructing code-mixed Universal Dependency forest for unbiased cross-lingual relation extraction. In Findings of the Association for Computational Linguistics: ACL 2023, pages 9395–9408, Toronto, Canada. Association for Computational Linguistics.

Adam Fisch, Jiang Guo, and Regina Barzilay. 2019. Working hard or hardly working: Challenges of integrating typology into neural dependency parsers. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5714–5720, Hong Kong, China. Association for Computational Linguistics.

Gemini Team, Google DeepMind. 2026. Gemini 3.1 pro: Technical report and model card. Technical report, Google DeepMind. Accessed: 2026-05-16.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2018. SUD or surface-syntactic Universal Dependencies: An annotation scheme near-isomorphic to UD. In Proceedings of the Second Workshop on Universal Dependencies (UDW 2018), pages 66–74, Brussels, Belgium. Association for Computational Linguistics.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2021. Starting a new treebank? go sud! In Proceedings of the sixth international conference on dependency linguistics (depling, syntaxfest 2021), pages 35–46.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-English machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316, Online. Association for Computational Linguistics.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gaël Guibon, Marine Courtin, Kim Gerdes, and Bruno Guillaume. 2020. When collaborative treebank curation meets graph grammars. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5291–5300, Marseille, France. European Language Resources Association.

Kirian Guiller. 2020. Analyse syntaxique automatique du pidgin-créole du nigeria à l'aide d'un transformer (BERT) : Méthodes et résultats. Master's thesis, Sorbonne Nouvelle.

OpenAI Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander Mkadry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alexander Kirillov, Alex Nichol, Alex Paino, and 397 others. 2024. GPT-4o System Card.

Olájídé Ishola and Daniel Zeman. 2020. Yorùbá dependency treebank (YTB). In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5178–5186, Marseille, France. European Language Resources Association.

Devvrat Joshi and Islem Rekik. 2025. Dependency parsing-based syntactic enhancement of relation extraction in scientific texts. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24888–24897, Suzhou, China. Association for Computational Linguistics.

Sylvain Kahane, Martine Vanhove, Rayan Ziane, and Bruno Guillaume. 2021. A morph-based and a word-based treebank for beja. In Proceedings of the 20th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest), pages 48–60.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom NLP: A step toward inclusive natural language processing for Nigeria's minority languages. In Proceedings of the 14th International Joint Conference on Natural Language Processing and the 4th Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics, pages 372–382, Mumbai, India. The Asian Federation of Natural Language Processing and The Association for Computational Linguistics.

Francis Katamba and 1 others. 2003. Bantu nominal morphology. The bantu languages, 103:120.

Lei Li, Kai Fan, Ling Yang, Hongjian Li, and Chun Yuan. 2023. Neural machine translation with dynamic graph convolutional decoder. ArXiv, abs/2305.17698.

Robert Litschko, Ivan Vulić, Željko Agić, and Goran Glavaš. 2020. Towards instance-level parser selection for cross-lingual transfer of dependency parsers. In Proceedings of the 28th International Conference on Computational Linguistics, pages 3886–3898, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Lu Liu, Yi Zhou, Jianhan Xu, Xiaoqing Zheng, Kai-Wei Chang, and Xuanjing Huang. 2020. Cross-lingual dependency parsing by POS-guided word reordering. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2938–2948, Online. Association for Computational Linguistics.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Jan Hajič, Christopher D. Manning, Sampo Pyysalo, Sebastian Schuster, Francis Tyers, and Daniel Zeman. 2020. Universal Dependencies v2: An evergrowing multilingual treebank collection. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4034–4043, Marseille, France. European Language Resources Association.

Derek Nurse and Gérard Philippson. 2003. Towards a historical classification of the bantu languages. The Bantu Languages, pages 164–181.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Slav Petrov, Dipanjan Das, and Ryan McDonald. 2012. A universal part-of-speech tagset. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2089–2096, Istanbul, Turkey. European Language Resources Association (ELRA).

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 101–108, Online. Association for Computational Linguistics.

Paulette Roulon-Doko, Sylvain Kahane, and Bruno Guillaume. 2025. A morpheme-based treebank for gbaya, an ubanguian language of central africa. In Proceedings of the Eighth International Conference on Dependency Linguistics (Depling, SyntaxFest), pages 93–102.

Manon Scholivet, Franck Dary, Alexis Nasr, Benoit Favre, and Carlos Ramisch. 2019. Typological features for multilingual delexicalised dependency parsing. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3919–3930, Minneapolis, Minnesota. Association for Computational Linguistics.

Binyam Ephrem Seyoum, Yusuke Miyao, and Baye Yimam Mekonnen. 2018. Universal Dependencies for Amharic. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Ke Tran and Arianna Bisazza. 2019. Zero-shot dependency parsing with pre-trained multilingual sentence representations. In Proceedings of the 2nd Workshop on Deep Learning Approaches for Low-Resource NLP (DeepLo 2019), pages 281–288, Hong Kong, China. Association for Computational Linguistics.

Kira Tulchynska, Sylvanus Job, and Alena Witzlack-Makarevich. 2025. Universal Dependencies treebank for Khoekhoe (KDT). In Proceedings of the Eighth Workshop on Universal Dependencies (UDW, SyntaxFest 2025), pages 119–128, Ljubljana, Slovenia. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pre-training for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

## 8 Kiambatisho

## A Taarifa za Utoaji na Leseni za Treebank ya AfriSUD

Jedwali la 5 linafupisha taarifa za utoaji na leseni kwa treebank za AfriSUD. Treebank zote isipokuwa Efik zinapatikana kwa umma pamoja na miongozo ya ufafanuzi na msimbo wa kigezo. Efik imejumuishwa katika majaribio yetu lakini haiwezi kusambazwa tena kutokana na vikwazo kwenye data yake chanzi. Watafiti wanaweza kuwasiliana na waandishi kuhusu ufikiaji wa utafiti usio wa kibiashara.

## B Mfano wa ufafanuzi wa CoNLL-U SUD

Jedwali la 6 linaonyesha umbizo la CoNLL-U la sentensi ya Wolof iliyofafanuliwa. Hesabu za vipashio msingi katika Jedwali la 1 zinajumuisha tu vipashio msingi vya kisintaksia vya kawaida vya CoNLL-U, yaani, mistari yenye vitambulisho kamili katika Kiambatisho Jedwali la 6. Mistari ya vipashio vya maneno mengi, nodi tupu, maelezo, na mistari tupu hayajajumuishwa. Hivyo, hesabu zinaakisi vipashio msingi vilivyogawanywa vilivyotumika kwa ufafanuzi wa utegemezi badala ya maumbo ya uso yasiyogawanywa.

## C Muundo wa Utegemezi na Usambazaji wa Mahusiano

Vyanzo kadhaa vya tofauti ambavyo havijakamatwa na ukubwa wa korasi vimeangaziwa katika Jedwali la 7, IsiXhosa ina lebo 69 za mahusiano juu ya vipashio msingi 7.9K, ikilinganishwa na 29 juu ya vipashio msingi 19.4K katika Wolof na 51 juu ya vipashio msingi 33.3K katika Kinyarwanda. Muhimu zaidi, lebo 46 za IsiXhosa na lebo 38 za Naija hutokea mara zisizozidi kumi, wakati lebo 9 tu za Wolof ziko katika kiwango hiki. Mkia huu mrefu wa lebo zisizo za kawaida unaweza kufanya utabiri wa mahusiano kuwa mgumu zaidi, hasa kwa IsiXhosa na Efik, ambazo zinaonyesha LAS ya chini kabisa katika modeli katika Jedwali la 3.

Uwiano wa tao zisizo-projektivu unaanzia 0.01% katika Hausa hadi 3.63% katika IsiXhosa. IsiXhosa pia ina wastani mkubwa zaidi wa urefu wa utegemezi (vipashio msingi 3.36) na uwiano wa juu zaidi wa tao ndefu, ikiwa na 16.0% inayoenea angalau vipashio msingi saba. Kinyume chake, Kinyarwanda ina miti mirefu zaidi (12.9), lakini ina utegemezi mfupi kiasi (vipashio msingi 2.11) na karibu hakuna uprojektivu. Tofauti hizi zinaonyesha kuwa kina cha miti na urefu wa utegemezi zinaashiria vipengele tofauti vya utata wa muundo.

Kufuatia tofauti za kimuundo zilizo hapo juu, mahusiano yaliyochaguliwa ya SUD pia yanaonyesha mifumo thabiti inayotegemea lugha. Mahusiano ya vitenzi mfululizo hutokea kwa tao 64.6 kwa kila vipashio msingi 1,000 katika Kinyarwanda lakini 0.2 pekee katika Wolof. Vivyo hivyo, comp:poss hutokea kwa 63.0 katika Kinyarwanda na chini ya 4.0 kwingineko, huku comp:cleft ikifikia 108.9 katika IsiXhosa na kubaki chini ya 3.5 katika treebank nyingine, sanjari na miundo isiyo na kopula iliyojadiliwa katika §3.3.3. Baadhi ya tofauti pia huakisi kanuni za ufafanuzi. Katika Kiswahili, kwa mfano, udep hutokea kwa 186.9 kwa kila vipashio msingi 1,000, ilhali haitokei katika Yorùbá, na ubainishi huwakilishwa kwa mod na udep badala ya det. Kichanganuzi kilichohamishwa kwa hiyo kinaweza kupata vichwa sahihi katika Kiswahili huku bado kikipokea LAS ya chini kwa sababu lebo zake za uhusiano hazilingani na mpango wa ufafanuzi lengwa.

## D Uhamishaji kati ya lugha katika jozi zote za chanzo–lengwa

Jedwali la 8 linapanua matokeo ya mifano 0 katika Kielelezo cha 2 kwa uhamishaji wa mifano 1 na 5 kwa AfroXLMR-large-76L katika jozi zote za chanzo–lengwa. pcm+nsc hufikia wastani wa juu zaidi wa UAS katika viwango vyote vya mifano (63.3/65.4/70.8 UAS kwa mifano 0/1/5), huku mifano michache ikiboresha jozi zilizo mbali kitipolojia kwa mfano LAS huongezeka kutoka 26.8 kwa mifano 0 hadi 60.4 kwa mifano 5 kwa jozi ya wol→nyn. swa inasalia kuwa lugha lengwa rahisi zaidi na efi ngumu zaidi katika mipangilio yote. Kielelezo 5 kinaonyesha wastani wa UAS na LAS unaolingana kwa kila lugha chanzo katika mipangilio ya mifano.

p15-01.png

Jedwali 6: Ufafanuzi wa CoNLL-U/SUD kwa sentensi ya Wolof "Askan wi dañoo war a sàkku ñu woo Karaa bala ñoo diig". ('Watu wanapaswa kudai kwamba Karaa aitwe kabla timu haijazama.') Rangi za tagi za UPOS zinapatana na taswira za mti wa utegemezi katika makala yote.

## D.1 Mkanganyiko wa Uhusiano na Athari za Kitipolojia

Makosa ya kuweka lebo kati ya lugha yanajikita katika seti ndogo ya mahusiano badala ya kusambazwa kwa usawa. Kama inavyoonyeshwa katika Kielelezo 6, comp:aux na comp:svc hutabiriwa mara kwa mara kama comp:obj (29% na 53%, mtawalia), huku compound ikichanganyikiwa mara nyingi na mod (32%).

Jedwali 9 linaonyesha kuwa vyanzo vya lugha za Kiafrika husaidia baadhi ya mahusiano lakini si mengine. Zinaboresha comp:aux (+9.7) na comp:obj (+5.5), lakini zinapunguza kwa kiasi kikubwa usahihi kwenye udep (−20.6), ambao marudio yake yanahusiana kwa karibu zaidi na mikataba ya ufafanuzi ya lugha lengwa.

## E Alama za POS, UAS, na LAS kwa LLMS katika lugha zote

Jedwali la 10 linaripoti uchanganuzi kamili kwa kila lugha. Gemini-3.1-Pro inafanya vizuri zaidi katika kila kiwango cha mifano na karibu kila lugha. Licha ya ukubwa wake mdogo sana, Gemma-3-12B iliyofanyiwa fine-tuning inapata UAS na LAS bora zaidi katika lugha nne kati ya tisa (efi, hau, kin, xho).

## F Lebo za POS na mahusiano ya Utegemezi

Jedwali la 11 linaonyesha lebo za aina za maneno na mahusiano ya utegemezi yaliyotumika katika ufafanuzi.

## G Itifaki ya tathmini ya LLM

Tunaunda ufafanuzi wa Surface-Syntactic Universal Dependencies (SUD) kama kazi ya uzalishaji wa JSON yenye vikwazo. Kwa kuzingatia sentensi ya lugha lengwa na orodha yake ya vipashio msingi vya dhahabu (kitambulisho cha kipashio msingi na umbo la uso pekee), modeli hutoa matokeo ya kitu kimoja cha JSON chenye LEMMA, UPOS, HEAD, na DEPREL kwa kila kipashio msingi. Hakuna tafsiri ya Kiingereza au fafanuzi baina ya mistari inayotolewa. Kielelezo cha 7 kinaonyesha maingizo halisi yaliyotumika kwa uchanganuzi wa LLM.

p16-01.png

Jedwali la 7: Wasifu wa kimuundo wa treebank za AfriSUD. Paneli ya juu inatoa muhtasari wa hesabu za uhusiano na takwimu za muundo wa utegemezi, paneli ya chini inaripoti masafa mahususi ya uhusiano wa SUD yaliyopimwa kama tao za utegemezi kwa kila vipashio msingi 1,000. |R|: lebo tofauti za utegemezi, R<sub>≤10</sub>: lebo zinazojitokeza zisizozidi mara 10, Dep: kina cha wastani cha mti, MDL: urefu wa wastani wa utegemezi, % ≥ 7: asilimia ya tao zinazopita angalau vipashio msingi saba, %NP<sub>arcs</sub> na %NP<sub>trees</sub>: tao na miti zisizo-projektivu. Vichwa vya safu katika paneli ya chini hufupisha lebo husika za uhusiano wa SUD: aux (comp:aux), poss (comp:poss), cleft (comp:cleft), udep, det, na pred (comp:pred). Safu ya svc inachanganya comp:svc na compound:svc, ikionyesha tofauti katika uchaguzi wa ufafanuzi katika timu za lugha

p17-01.png

Jedwali la 8: UAS na LAS kwa uhamishaji kati ya lugha katika jozi zote za chanzo–lugha lengwa kwa kutumia modeli ya msingi. Alama ni asilimia. Avg inaripoti wastani-jumla katika lugha na wastani wa mkengeuko wa kawaida kwa kila lugha. Nzito inaonyesha matokeo bora kwa kila kipimo na lugha lengwa.

p18-01.png

Kielelezo cha 5: Uhamishaji kati ya lugha katika mipangilio ya mifano. Wastani wa UAS na LAS wa AfroXLMR-large-76L katika lugha chanzo chini ya uhamishaji wa mifano 0, 1, na 5.

p18-02.png

Kielelezo cha 6: Matriki ya mkanganyiko wa uhusiano, uhamishaji kati ya lugha wa 0-shot, uliosawazishwa kwa safu.

p18-03.png

Jedwali 9: LAS kwa uhusiano, uhamishaji wa chanzo cha Kiafrika dhidi ya chanzo kisicho cha Kiafrika, 0-shot AfroXLMR-large-76L. ∆ = Kiafrika − kisicho cha Kiafrika.

p19-01.png

Jedwali 10: Utendaji wa uwekaji-tagi wa POS na uchanganuzi wa vitegemezi kwa mifano michache wa LLM katika lugha za AfriSUD. Usahihi wa uwekaji-tagi wa POS, UAS, na LAS unaripotiwa kwa modeli za udokezaji (0/1/5-shot) na modeli iliyorekebishwa kwa uangalizi (FT). Kila seli iliyodokezwa ni wastani wa marudio 5, matokeo ya FT ni wastani wa violezo 5 vya ingizo. Herufi nzito inaonyesha matokeo bora kwa kila lugha na kipimo.

p20-01.png

Jedwali 11: Lebo za ufafanuzi zinazotumika katika AfriSUD, zikijumuisha vitambulisho vya UPOS na uhusiano wa vitegemezi wa SUD.

System Prompt

You are an expert linguist producing Surface-Syntactic Universal Dependencies (SUD) annotations. Return strict JSON only. Do not use markdown. Do not add extra text.

p21-01.png

Kielelezo 7: Kiolezo cha ingizo kinachotumika kwa ufafanuzi wa SUD unaotegemea LLM.

p22-01.png

Jedwali 12: Violezo vya maelekezo vinavyotumika kwa mafunzo ya SFT. Violezo vyote vinaomba matokeo ya CoNLL-U ya kiwango cha vipashio bila metadata.
