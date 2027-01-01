> Machine translation (sw) of "Tue-JMS at SemEval-2025 Task 11: KReLax: An Ensemble-Based Approach for Multilingual Emotion Detection and Addressing Data Imbalance" by Jingyu Han, Megan Horikawa, Suvi Lehtosalo, https://aclanthology.org/2025.semeval-1.113/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tue-JMS katika SemEval-2025 Kazi 11: KReLax: Mbinu Inayotegemea Mjumuisho kwa Utambuzi wa Hisia za Lugha Nyingi na Kushughulikia Ukosefu wa Usawa wa Data

Jingyu Han, Megan Horikawa, Suvi Lehtosalo

**Taasisi**  
Jingyu Han  
Megan Horikawa  
Suvi Lehtosalo  
Universität Tübingen  
Universität Tübingen  
Universität Tübingen  


## Muhtasari

Utafiti wa utambuzi wa hisia umejikita zaidi katika Kiingereza, ukiacha pengo kwa lugha zenye rasilimali chache. Ili kushughulikia hili, tunawasilisha KReLaX, modeli ya kundi ya lugha nyingi kwa ajili ya utambuzi wa hisia zenye lebo nyingi, ikichanganya visimbaji vitatu vinavyotegemea BERT na safu ya upigaji kura yenye uzani. Ndani ya kazi ya pamoja, mfumo wetu ulifanya vizuri katika uainishaji wa lebo nyingi, ukishika nafasi ya 2 katika Kitatari na kupata matokeo imara katika Kihindi, Kirusi, Kimarathi, na Kihispania. Katika uainishaji wa ukali wa hisia, tulishika nafasi ya 4 kwa Kihausa na ya 5 kwa Kiamhari. Ingawa mfumo wetu ulitatizika katika mkondo wa bila mifano, ulipata nafasi ya 7 katika Kiindonesia. Matokeo haya yanaangazia uwezo na changamoto za utambuzi wa hisia za lugha nyingi, yakisisitiza hitaji la ujumlishaji ulioboreshwa katika mazingira yenye rasilimali chache.

## 1 Utangulizi

Utambuzi wa hisia unavuka mipaka ya uchambuzi wa hisia wa kijadi kwa kufasiri toni ya kihisia, hali ya akili, au hali ya kisaikolojia inayowasilishwa katika usemi. Hisia zina vipimo vingi, zinategemea muktadha, na hutofautiana katika tamaduni na watu binafsi (Mohammad and Kiritchenko, 2018), jambo linalofanya tafsiri yake katika lugha kuwa changamoto.

SemEval-2025 Task 11 (Muhammad et al., 2025b) inalenga hisia zinazotambuliwa na watu—kubainisha ni hisia zipi watu wengi wangemhusisha nazo mzungumzaji wakipewa maandishi mafupi. Ingawa maendeleo makubwa yamefanyika katika utambuzi wa hisia katika lugha zenye rasilimali nyingi, hasa Kiingereza (De Bruyne, 2023), bado kuna pengo katika rasilimali na mifumo kwa lugha zenye rasilimali chache.

Ili kukabiliana na hili, kazi hii inahimiza uundaji wa mifumo ya utambuzi wa hisia yenye lebo nyingi kwa lugha zisizowakilishwa vya kutosha, ikijumuisha mikondo mitatu:

1. Mkondo A: Utambuzi wa Hisia wenye Lebo Nyingi - kutabiri hisia nyingi kwa kila maandishi.

2. Mkondo B: Uainishaji wa Ukali wa Hisia - kutabiri ukali wa kila hisia.

3. Mkondo C: Utambuzi wa Hisia wenye Lebo Nyingi Kati ya Lugha, kupima ujumuishaji kwa lugha zisizoonekana.

Katika makala hii, tunawasilisha mfumo wetu wa pamoja wa lugha nyingi, KReLaX, uliotengenezwa kwa mikondo yote mitatu. Mbinu yetu inatumia kuhamisha mafunzo kati ya lugha (Lin et al., 2019) ili kuboresha utambuzi wa hisia katika lugha zenye rasilimali chache na inatumia ujalizaji data ili kuboresha uthabiti (Wei and Zou, 2019; Dai et al., 2023). Mfumo wetu ni modeli ya mjumuisho inayotegemea transformer inayochanganya vibadala vingi vya BERT ya lugha nyingi na safu ya utabiri yenye uzani. Kazi za awali zimeonyesha kuwa usanifu wa mjumuisho unaweza kusaidia kupunguza upendeleo na kuboresha ujumlishaji katika kazi za uainishaji wa maandishi (Krishnan, 2023; Kumar et al., 2020).

Tunatathmini mfumo wetu katika mikondo yote, tukichanganua athari za wingi wa lugha, ujalizaji data, na ujifunzaji wa mjumuisho kwenye utendaji. Matokeo yetu yanaonyesha utendaji imara katika uainishaji wa lebo nyingi (nafasi ya 3 katika Kitatari) na uainishaji wa ukali wa hisia (nafasi ya 6 katika Kiamhari na Kihausa). Hata hivyo, utendaji wa bila mifano katika Mkondo C ulikuwa na changamoto, ukiangazia hitaji la ujumlishaji bora kati ya lugha.

## 2 Maelezo ya Kazi

Lengo la kazi hii ni juu ya hisia zinazotambuliwa na watu: kuamua ni hisia zipi watu wengi wangehusisha na mzungumzaji kulingana na sentensi au maandishi mafupi.

Mkusanyiko wa BRIGHTER wa seti za data za utambuzi wa hisia uliundwa kwa madhumuni ya kazi hii; una seti za data kwa lugha 28, zikiwemo lugha nyingi zenye rasilimali chache (Muhammad et al., 2025a). Lugha nne za ziada zilichukuliwa kutoka seti ya data ya EthioEmo (Belay et al., 2025). Uchambuzi wa lugha na seti za data zilizotolewa unaonyeshwa kwenye Jedwali 4.

Data zoezi kwa kazi hii inajumuisha maandishi mafupi kutoka vyanzo mbalimbali katika lugha 28 kwa mkondo A, na lugha 11 kwa mkondo B; kwa vile mkondo C unahusu utambuzi wa hisia kati ya lugha, hakuna data zoezi inayotolewa kwa mkondo huu. Kila maandishi yamefafanuliwa kama ifuatavyo, kulingana na kazi:

Mkondo A & Mkondo C (Utambuzi wa Hisia wenye Lebo Nyingi): Kila hisia — hasira, karaha, hofu, furaha, huzuni, na mshangao — imewekwa lebo kama ipo ("1") au haipo ("0").

Mkondo B (Uainishaji wa Ukali wa Hisia): Kila hisia imewekwa lebo yenye alama ya ukali, kuanzia 0 hadi 3.

Kila maandishi yanaweza kuwa na lebo nyingi za hisia, na kusababisha ukosefu wa uwiano wa lebo ambapo hisia fulani hazijawakilishwa vya kutosha. Ili kushughulikia hili, tunachukulia uhuru kati ya lebo za hisia na kukabili kazi hiyo kama mfululizo wa matatizo ya uainishaji jozi.

## 2.1 Kipimo cha Tathmini

Mkondo A na Mkondo C hutathminiwa kwa kutumia alama ya F1 jumla kulingana na lebo zetu zilizotabiriwa na lebo za kiwango cha dhahabu. Alama ya F1 ni wastani wa muwiano wa Ushabaha na Kumbuko Tambuzi kwa darasa fulani na inahakikisha kwamba utendaji wa modeli unatathminiwa kwa usawa katika lebo zote.

Kwa mkondo B, alama ya Uwiano wa Pearson inatumika, kwani inapima uhusiano wa mstari kati ya alama ya ukali wa hisia iliyotabiriwa na alama za kiwango cha dhahabu. Hii inahakikisha kwamba modeli zinatathminiwa kulingana na jinsi zinavyonasa tofauti katika ukali badala ya usahihi kamili.

## 2.2 Modeli ya Msingi

Waandaaji wa kazi walitoa modeli ya RemBERT (Chung et al., 2021) iliyorekebishwa kikamilifu kama msingi. Kwa Mikondo A na B, modeli ilifunzwa na kutathminiwa kivyake kwa kila lugha. Uzani wa darasa ulitumika katika mafunzo kwa mkondo A na C. Kwa mkondo C (Utambuzi wa Hisia Kati ya Lugha Bila Mifano), mbinu ya kuacha moja kwa msingi wa familia ilitumika: lugha lengwa (yaani lugha inayotathminiwa) ilitengwa kutoka kwa data zoezi huku lugha nyingine kutoka familia hiyohiyo zikihifadhiwa. Matokeo ya msingi yanajumuishwa katika jedwali 1, 2, na 3.

## 3 Muhtasari wa Mfumo

Mfumo wetu unatekeleza mbinu ya kujifunza kwa mjumuisho, ambapo modeli nyingi hufanya utabiri, na utabiri wa mwisho huamuliwa kupitia safu ya upigaji kura laini yenye uzani ili kubaini uainishaji wa mwisho. Mchoro wa usanifu wa modeli unaonyeshwa katika Kielelezo 1.

Tuliboresha modeli tatu za lugha nyingi katika familia ya BERT - XLM-RoBERTa (Conneau et al., 2019), LaBSE (Wang et al., 2022), na RemBERT (Chung et al., 2021) kwenye uainishaji wa mfuatano. Kila modeli ilifunzwa kwa lugha zote zilizojumuishwa katika data zoezi za mkondo A, ukiondoa Kiafrikana kutokana na ugumu wa kushughulikia upatanishi wa lebo (seti ya data ya Kiafrikana ilijumuisha hisia 5 tu kati ya 6 — hali ilikuwa hivyohivyo kwa Kiingereza, lakini tuliamua bado kutumia data ya Kiingereza kwa sababu ni mojawapo ya seti kubwa za data zilizotolewa).

## 3.1 Uthibitishaji mtambuka wenye matabaka

Tunatumia uthibitishaji mtambuka wa K-fold wenye matabaka (mikunjo 3) ili kuhakikisha kwamba kila mkunjo unadumisha usambazaji sawa wa lebo. Modeli iliyofanya vizuri zaidi kwenye data ya uthibitishaji ilichaguliwa kwa tathmini ya mwisho.

## 3.2 Uzito wa Darasa

Kushughulikia ukosefu wa usawa wa darasa, uzito wa darasa w <sub>j</sub> ulihesabiwa kulingana na mzunguko wa kinyume wa darasa. Kwanza, kigezo cha kusawazisha f<sub>j</sub> kinatokana kwa kugawanya jumla ya idadi ya sampuli N kwa zao la idadi ya lebo L na hesabu ya sampuli kwa darasa j, s<sub>j</sub>, pamoja na kigezo kidogo cha kulainisha ϵ ili kuzuia kuyumba kwa kihesabu:

p02-01.png

Kisha, operesheni ya kukata inatumika kwa f<sub>j</sub> ili kuhakikisha kwamba uzani wa darasa uliokokotolewa unabaki ndani ya masafa yaliyofafanuliwa awali, kuzuia thamani kubwa mno au ndogo mno ambazo zinaweza kuvuruga mafunzo. Hasa, uzani wa mwisho wa darasa w<sub>j</sub> unazuiliwa ndani ya mipaka iliyofafanuliwa na vipengele vya chini na vya juu vya kusawazisha l<sub>b</sub> na u<sub>b</sub>:

p02-02.png

Mbinu hii inasawazisha athari za madarasa mbalimbali huku ikidumisha uthabiti wa kihisabati, na hivyo kuboresha uthabiti na ujumlishaji wa modeli wakati wa mafunzo.

p03-01.png

Kielelezo 1: Mchoro wa usanifu wa modeli.

## 3.3 Kichwa cha uainishaji kwa mkondo B

Kwa mkondo B, uboreshaji wa ziada ulifanywa kwa kutumia kichwa cha uainishaji chenye lebo nyingi na madarasa mengi. Modeli inatabiri lebo nyingi za hisia kwa kila ingizo, ambapo kila lebo ina madarasa mengi tofauti tofauti.

## 3.4 Upigaji kura wa SF1

Tabaka la utabiri linatumia mfumo wa upigaji kura wenye uzani ili kuruhusu modeli zinazofanya vizuri zaidi kuwa na ushawishi mkubwa zaidi katika uainishaji wa mwisho. Uzito kwa kila modeli unaamuliwa kwa kuinua mraba alama ya wastani ya F1 na kuitumia kupima utabiri wake. Kwa kuinua alama ya F1 mraba tunazidisha tofauti kati ya modeli ili kuzipa modeli zenye utendaji wa juu uzito zaidi na kupunguza ushawishi wa modeli zenye utendaji duni. Utabiri wa mwisho hupatikana kwa kujumlisha uwezekano wenye uzani na kuurekebisha kwa jumla ya alama za F1 zilizoinuliwa mraba kama inavyoonyeshwa katika mlinganyo hapa chini:

p03-02.png

p03-03.png

Wastani wa alama ya F1 kwa kila modeli binafsi unaonyeshwa kwenye Jedwali 5 katika kiambatisho.

## 4 Mpangilio wa Majaribio

Mfumo wetu ulirekebishwa kwa kina kwenye data ya mafunzo na maendeleo iliyounganishwa kwa mkondo A, ukiondoa Kiafrikana. Sampuli kutoka kwa data iliyoongezwa zilichaguliwa kwa nasibu ili kujumuishwa katika data ya mafunzo na uthibitishaji ili kusawazisha madarasa kupitia sampuli za kitabaka, huku ikidumisha uwiano wa data iliyoongezwa chini ya 20%. Maelezo zaidi kuhusu mbinu zetu za ujalizaji data yamejumuishwa katika sehemu hapa chini. Seti za data za mafunzo na maendeleo ziliunganishwa na kugawanywa katika mikunjo 3 ya sawia kwa ajili ya uthibitishaji mtambuka.

Tulitumia kiboreshaji cha AdamW (Loshchilov and Hutter, 2019) kwa kiwango cha ujifunzaji cha 1e-5, ukubwa wa kundi wa 16 na urefu wa juu wa mfuatano wa 128. Kwa ujumla, 19.1% ya maandishi yaliyotolewa kwa kazi hii yalikuwa marefu kuliko hii, na tofauti ndogo kati ya mgawanyo wa mafunzo, maendeleo na majaribio, lakini kukiwa na tofauti kubwa kati ya lugha (kutoka 0.2% katika Kihispania hadi 57.5% katika Kijerumani). Urefu wa maandishi ulionekana kuwa na athari ndogo kwa usahihi. Modeli ilifunzwa kwa epoka 20 kwa kutumia uthibitishaji mtambuka wa mikunjo 3 na kusimamisha mapema na upunguzaji wa uzani wa .01.

Tuliamua kutotumia data iliyoongezwa kwa mkondo B. Hii ni kwa sababu ubadilishaji na uandishi upya unaweza kuathiri kwa bahati mbaya ukali wa hisia, na hatukuwa na njia isiyo na upendeleo ya kupima athari hii.

## 4.1 Ujalizaji Data

Tulifanya ujalizaji data kwa kutumia mbinu kama vile ubadilishaji wa visawe, ubadilishanaji nasibu, tafsiri ya kurudi nyuma, na ufutaji nasibu kama ilivyotumiwa na Wei na Zou (2019). Katika muktadha wa kazi hii, ufutaji nasibu unaweza kubadilisha hisia inayotambuliwa katika sentensi, na majaribio ya awali juu ya tafsiri ya kurudi nyuma hayakuleta maboresho yoyote yanayopimika, kwa hivyo tulizingatia ubadilishaji wa visawe na ubadilishanaji nasibu.

Tulitumia LLM ya lugha nyingi kuzalisha uandishi upya wa maandishi ya mafunzo kama ilivyofanywa katika Dai et al. (2023). Suzume-8b (Devine, 2024), modeli ya lugha nyingi iliyoboreshwa inayotegemea Llama 3 (Grattafiori et al., 2024) ilipewa ingizo lenye mifano 3, mfano ambao unaweza kupatikana katika A.1. Maandishi yaliyozalishwa na LLM yalikaguliwa zaidi kwa ufanano na maandishi asili kwa kutumia kipimo cha alama ya BERT (Zhang et al., 2020). Sentensi zilizozalishwa tu zilizopewa alama ya BERT kubwa kuliko 70% zilitumika. Data zilizoongezwa kwa Kiamhara, Kireno cha Brazili, Kiingereza, Kijerumani, Kirusi, Kisomali, Kisudani, na Kitigrinya zilizalishwa na LLM.

## 5 Matokeo

Sehemu zinazofuata zinaelezea kwa kina matokeo yetu katika kila mkondo. Kila modeli ilifanyiwa uboreshaji kwenye data zoezi zilizokusanywa kwa mkondo A, ambazo zilijumuisha lugha zilizoorodheshwa katika Jedwali 4, bila kujumuisha Kiafrikana.

## 5.1 Mkondo A

Mfumo wetu ulipata wastani wa alama ya F1 ya .636 katika lugha 24 katika Mkondo A ambazo tuliwasilisha matokeo, kama inavyoonekana katika Jedwali 1. Uchanganuzi wa kina zaidi wa alama kulingana na hisia unaweza kuonekana katika kiambatisho, katika Jedwali la 7.

Utendaji bora zaidi kwa ujumla ulionekana katika Kihindi, Kirusi, Kimarathi, Kitatari, na Kihispania. Ukiondoa Kitatari, ambapo kushuka kwa utendaji kulionekana kwa hisia ya karaha, mfumo wetu ulionyesha utendaji uliosawazishwa katika uainishaji kwa kila hisia. Nafasi ya juu zaidi iliyofikiwa katika kazi hiyo ilikuwa nafasi ya 2 katika Kitatari.

Katika lugha zote, mfumo wetu uliweza kutambua kwa uthabiti Furaha na Huzuni, labda kutokana na uwepo mkubwa wa hisia hizi katika seti ya data. Hofu, Karaha na Mshangao mara nyingi ziliwakilishwa kidogo katika seti ya data, jambo ambalo lingeunga mkono uchunguzi wetu kwamba hisia hizi zilikuwa vigumu kutambulika. Hisia hizi zinaweza pia kutegemea muktadha na viashiria vidogo vinavyoweza kutofautiana katika tamaduni au lugha, na hivyo kufanya iwe vigumu kwa modeli kujumlisha kwa njia ya lugha mbalimbali.

## 5.2 Mkondo B

Kwa uainishaji wa ukali wa hisia, mfumo wetu ulifikia wastani wa jumla wa alama ya uwiano wa Pearson ya .6724. Kama inavyoonyeshwa katika Jedwali 2, modeli yetu ilifanya vizuri zaidi kwa kuainisha Kirusi, Kihispania na Kiamhariki, ikipata nafasi ya 5 katika Kiamhariki, nafasi ya 4 katika Kihausa, na nafasi ya 6 katika Kirusi. Alama za kina kwa kila hisia zinaonyeshwa katika Jedwali 8 katika kiambatisho.

Utendaji thabiti zaidi katika hisia zote ulionekana katika Kirusi. Miongoni mwa hisia, Furaha iligunduliwa kwa uthabiti zaidi, ikiwa na alama za uwiano imara katika lugha nyingi. Kinyume chake, modeli yetu ilitatizika kutabiri kwa usahihi ukali wa Mshangao, pengine kutokana na uwakilishi wake mdogo katika seti ya data.

p04-01.png

Jedwali 1: Alama ya F1 jumla kwa kila lugha kwa mkondo A. Lugha 5 za juu zimeandikwa kwa herufi nzito. Safu ya kushoto inaonyesha nafasi yetu miongoni mwa washiriki wengine katika kazi.

p05-01.png

Jedwali 2: Alama za uwiano wa Pearson kwa lugha katika uainishaji wa ukali wa hisia wa Mkondo B.

## 5.3 Mkondo C

Ni lugha tano pekee kati ya zile zilizojumuishwa katika kazi hiyo ambazo hazikutumika katika kufunza modeli yetu; kwa hivyo katika mkondo C tuliwasilisha matokeo kwa lugha hizi tano pekee, kama inavyoonyeshwa katika Jedwali 3. Mfumo wetu ulikumbana na changamoto katika uainishaji bila mifano kwa lugha zenye rasilimali chache; lugha iliyofanya vizuri zaidi ilikuwa Kiindonesia, ikiwa na alama ya F1 jumla ya .5077, ikishika nafasi ya 7. Matokeo ya kina yameonyeshwa katika kiambatisho katika Jedwali 9.

Utendaji wa chini katika isiZulu na isiXhosa unaweza kuhusishwa na tofauti zao za kitipolojia kutoka lugha zilizojumuishwa katika data ya mafunzo. Kinyume chake, Kiindonesia na Kijava huenda zilifaidika kutokana na kujumuishwa kwa Kisunda katika data zoezi, na Kiafrikana na Kijerumani, kwani zinaainishwa katika familia za lugha za kitipolojia zinazofanana. Uainishaji wa Kiindonesia huenda pia ulifaidika kutokana na idadi kubwa ya maneno ya mkopo ambayo Kiindonesia imechukua kutoka kwa lugha kama vile Kihindi, Kireno, na Kiingereza (Tadmor, 2009). Hata hivyo, uchunguzi zaidi unahitajika ili kubaini kiwango cha athari za ufanano wa lugha kwenye utendaji wa modeli.

## 6 Hitimisho

Kwa kutumia mbinu ya mkusanyiko na ujalizaji data, tulitengeneza mfumo wa uainishaji wa hisia unaofanya vizuri katika lugha nyingi. Mfumo wetu ulipata matokeo imara katika Mkondo A, hasa katika Kihindi, Kirusi, Kimarathi, Kihispania, na Kitatari, na ulionyesha utendaji shindani katika Mkondo B kwa Kiamhari, Kihausa, na Kirusi. Hata hivyo, Mkondo B ulileta changamoto kubwa zaidi kwani mbinu za ujalizaji data tulizotumia katika Mkondo A hazikuwa zinatumika moja kwa moja kwa uainishaji wa ukali wa hisia. Kazi za baadaye zinaweza kuchunguza mikakati mbadala ya ujalizaji ili kuhifadhi taarifa za ukali.

p05-02.png

Jedwali la 3: Alama ya F1 jumla kwa kila lugha kwa uainishaji wa hisia bila mifano. Lugha yenye utendaji bora imeandikwa kwa herufi nzito.

Matokeo yetu katika Mkondo C yanaangazia ugumu wa uainishaji bila mifano, hasa kwa lugha zenye rasilimali chache na lugha zenye tofauti za kitipolojia kutoka kwa data zoezi. Utendaji kwenye lugha ambazo hazijaonekana unaonekana kuathiriwa na ufanano wa kiisimu na lugha za mafunzo, ikipendekeza kwamba mbinu zaidi za ujumlishaji kati ya lugha zinaweza kuboresha uthabiti.

Maboresho yanayowezekana ya baadaye yanajumuisha kushughulikia upangaji vibaya wa lebo, kufanya majaribio na usanifu unaotegemea dekoda, na kuboresha mbinu za ujalizaji data kwa ajili ya kuimarisha utabiri wa ukali wa hisia na ujumlishaji kwa lugha ambazo hazijaonekana.

## 7 Masuala ya Kimaadili

Kwa mfumo wowote wa utambuzi wa hisia, kuna hatari kwamba unaweza kutumika kwa madhumuni mabaya, kama vile serikali kufuatilia mitandao ya kijamii kwa mitazamo hasi ili kuwalenga wapinzani, au uuzaji wa kinyonyaji unaowalenga watu walio katika hali ya kihisia ya hatari (Mohammad, 2022).

Upendeleo katika uainishaji wa hisia ni changamoto nyingine, kwani hisia hutofautiana katika tamaduni na lugha. Modeli zilizofunzwa kwenye seti za data zenye upendeleo zinahatarisha kuainisha vibaya au kutenga makundi yasiyowakilishwa vya kutosha (Janyce Wiebe na Cardie, 2005; Mohammad, 2023; Woensel na Nevil, 2019; De Bruyne, 2023). Ili kukabiliana na hili, uwazi katika vyanzo vya data, upendeleo, na vikwazo ni muhimu ili kuhakikisha utumiaji wa kuwajibika na wa haki.

## Shukrani

Tunawashukuru waandaaji wa SemEval-2025 Task 11 kwa muda na juhudi zao katika kuandaa data na kuandaa tukio ili liweze kuendeshwa vizuri.

Tungependa pia kumshukuru Çağrı Çöltekin kwa kututia moyo na ushauri wake katika hatua zote za kazi.

## Maelezo

1 Hazina ya Github inayopatikana https://github.com/HJYnoDebug/KReLaX

## Marejeo

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Hyung Won Chung, Thibault Févry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Haixing Dai, Zhengliang Liu, Wenxiong Liao, Xiaoke Huang, Yihan Cao, Zihao Wu, Lin Zhao, Shaochen Xu, Wei Liu, Ninghao Liu, Sheng Li, Dajiang Zhu, Hongmin Cai, Lichao Sun, Quanzheng Li, Dinggang Shen, Tianming Liu, and Xiang Li. 2023. AugGPT: leveraging ChatGPT for text data augmentation. Preprint, arXiv:2302.13007.

Luna De Bruyne. 2023. The paradox of multilingual emotion detection. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 458–466, Toronto, Canada. Association for Computational Linguistics.

Peter Devine. 2024. Tagengo: A multilingual chat dataset. arXiv preprint arXiv:2405.12612.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, Christian Keller, Christophe Touret, Chunyang Wu, Corinne Wong, Cristian Canton Ferrer, Cyrus Nikolaidis, Damien Allonsius, Daniel Song, Danielle Pintz, Danny Livshits, Danny Wyatt, David Esiobu, Dhruv Choudhary, Dhruv Mahajan, Diego Garcia-Olano, Diego Perino, Dieuwke Hupkes, Egor Lakomkin, Ehab AlBadawy, Elina Lobanova, Emily Dinan, Eric Michael Smith, Filip Radenovic, Francisco Guzmán, Frank Zhang, Gabriel Synnaeve, Gabrielle Lee, Georgia Lewis Anderson, Govind Thattai, Graeme Nail, Gregoire Mialon, Guan Pang, Guillem Cucurell, Hailey Nguyen, Hannah Korevaar, Hu Xu, Hugo Touvron, Iliyan Zarov, Imanol Arrieta Ibarra, Isabel Kloumann, Ishan Misra, Ivan Evtimov, Jack Zhang, Jade Copet, Jaewon Lee, Jan Geffert, Jana Vranes, Jason Park, Jay Mahadeokar, Jeet Shah, Jelmer van der Linde, Jennifer Billock, Jenny Hong, Jenya Lee, Jeremy Fu, Jianfeng Chi, Jianyu Huang, Jiawen Liu, Jie Wang, Jiecao Yu, Joanna Bitton, Joe Spisak, Jongsoo Park, Joseph Rocca, Joshua Johnstun, Joshua Saxe, Junteng Jia, Kalyan Vasuden Alwala, Karthik Prasad, Kartikeya Upasani, Kate Plawiak, Ke Li, Kenneth Heafield, Kevin Stone, Khalid El-Arini, Krithika Iyer, Kshitiz Malik, Kuenley Chiu, Kunal Bhalla, Kushal Lakhotia, Lauren Rantala-Yeary, Laurens van der Maaten, Lawrence Chen, Liang Tan, Liz Jenkins, Louis Martin, Lovish Madaan, Lubo Malo, Lukas Blecher, Lukas Landzaat, Luke de Oliveira, Madeline Muzzi, Mahesh Pasupuleti, Mannat Singh, Manohar Paluri, Marcin Kardas, Maria Tsimpoukelli, Mathew Oldham, Mathieu Rita, Maya Pavlova, Melanie Kambadur, Mike Lewis, Min Si, Mitesh Kumar Singh, Mona Hassan, Naman Goyal, Narjes Torabi, Nikolay Bashlykov, Nikolay Bogoychev, Niladri Chatterji, Ning Zhang, Olivier Duchenne, Onur Çelebi, Patrick Alrassy, Pengchuan Zhang, Pengwei Li, Petar Vasic, Peter Weng, Prajjwal Bhargava, Pratik Dubal, Praveen Krishnan, Punit Singh Koura, Puxin Xu, Qing He, Qingxiao Dong, Ragavan Srinivasan, Raj Ganapathy, Ramon Calderer, Ricardo Silveira Cabral, Robert Stojnic, Roberta Raileanu, Rohan Maheswari, Rohit Girdhar, Rohit Patel, Romain Sauvestre, Ronnie Polidoro, Roshan Sumbaly, Ross Taylor, Ruan Silva, Rui Hou, Rui Wang, Saghar Hosseini, Sahana Chennabasappa, Sanjay Singh, Sean Bell, Seohyun Sonia Kim, Sergey Edunov, Shaoliang Nie, Sharan Narang, Sharath Raparthy, Sheng Shen, Shengye Wan, Shruti Bhosale, Shun Zhang, Simon Vandenhende, Soumya Batra, Spencer Whitman, Sten Sootla, Stephane Collot, Suchin Gururangan, Sydney Borodinsky, Tamar Herman, Tara Fowler, Tarek Sheasha, Thomas Georgiou, Thomas Scialom, Tobias Speckbacher, Todor Mihaylov, Tong Xiao, Ujjwal Karn, Vedanuj Goswami, Vibhor Gupta, Vignesh Ramanathan, Viktor Kerkez, Vincent Gonguet, Virginie Do, Vish Vogeti, Vítor Albiero, Vladan Petrovic, Weiwei Chu, Wenhan Xiong, Wenyin Fu, Whitney Meers, Xavier Martinet, Xiaodong Wang, Xiaofang Wang, Xiaoqing Ellen Tan, Xide Xia, Xinfeng Xie, Xuchao Jia, Xuewei Wang, Yaelle Goldschlag, Yashesh Gaur, Yasmine Babaei, Yi Wen, Yiwen Song, Yuchen Zhang, Yue Li, Yuning Mao, Zacharie Delpierre Coudert, Zheng Yan, Zhengxing Chen, Zoe Papakipos, Aaditya Singh, Aayushi Srivastava, Abha Jain, Adam Kelsey, Adam Shajnfeld, Adithya Gangidi, Adolfo Victoria, Ahuva Goldstand, Ajay Menon, Ajay Sharma, Alex Boesenberg, Alexei Baevski, Allie Feinstein, Amanda Kallet, Amit Sangani, Amos Teo, Anam Yunus, Andrei Lupu, Andres Alvarado, Andrew Caples, Andrew Gu, Andrew Ho, Andrew Poulton, Andrew Ryan, Ankit Ramchandani, Annie Dong, Annie Franco, Anuj Goyal, Aparajita Saraf, Arkabandhu Chowdhury, Ashley Gabriel, Ashwin Bharambe, Assaf Eisenman, Azadeh Yazdan, Beau James, Ben Maurer, Benjamin Leonhardi, Bernie Huang, Beth Loyd, Beto De Paola, Bhargavi Paranjape, Bing Liu, Bo Wu, Boyu Ni, Braden Hancock, Bram Wasti, Brandon Spence, Brani Stojkovic, Brian Gamido, Britt Montalvo, Carl Parker, Carly Burton, Catalina Mejia, Ce Liu, Changhan Wang, Changkyu Kim, Chao Zhou, Chester Hu, Ching-Hsiang Chu, Chris Cai, Chris Tindal, Christoph Feichtenhofer, Cynthia Gao, Damon Civin, Dana Beaty, Daniel Kreymer, Daniel Li, David Adkins, David Xu, Davide Testuggine, Delia David, Devi Parikh, Diana Liskovich, Didem Foss, Dingkang Wang, Duc Le, Dustin Holland, Edward Dowling, Eissa Jamil, Elaine Montgomery, Eleonora Presani, Emily Hahn, Emily Wood, Eric-Tuan Le, Erik Brinkman, Esteban Arcaute, Evan Dunbar, Evan Smothers, Fei Sun, Felix Kreuk, Feng Tian, Filippos Kokkinos, Firat Ozgenel, Francesco Caggioni, Frank Kanayet, Frank Seide, Gabriela Medina Florez, Gabriella Schwarz, Gada Badeer, Georgia Swee, Gil Halpern, Grant Herman, Grigory Sizov, Guangyi, Zhang, Guna Lakshminarayanan, Hakan Inan, Hamid Shojanazeri, Han Zou, Hannah Wang, Hanwen Zha, Haroun Habeeb, Harrison Rudolph, Helen Suk, Henry Aspegren, Hunter Goldman, Hongyuan Zhan, Ibrahim Damlaj, Igor Molybog, Igor Tufanov, Ilias Leontiadis, Irina-Elena Veliche, Itai Gat, Jake Weissman, James Geboski, James Kohli, Janice Lam, Japhet Asher, Jean-Baptiste Gaya, Jeff Marcus, Jeff Tang, Jennifer Chan, Jenny Zhen, Jeremy Reizenstein, Jeremy Teboul, Jessica Zhong, Jian Jin, Jingyi Yang, Joe Cummings, Jon Carvill, Jon Shepard, Jonathan McPhie, Jonathan Torres, Josh Ginsburg, Junjie Wang, Kai Wu, Kam Hou U, Karan Saxena, Kartikay Khandelwal, Katayoun Zand, Kathy Matosich, Kaushik Veeraraghavan, Kelly Michelena, Keqian Li, Kiran Jagadeesh, Kun Huang, Kunal Chawla, Kyle Huang, Lailin Chen, Lakshya Garg, Lavender A, Leandro Silva, Lee Bell, Lei Zhang, Liangpeng Guo, Licheng Yu, Liron Moshkovich, Luca Wehrstedt, Madian Khabsa, Manav Avalani, Manish Bhatt, Martynas Mankus, Matan Hasson, Matthew Lennie, Matthias Reso, Maxim Groshev, Maxim Naumov, Maya Lathi, Meghan Keneally, Miao Liu, Michael L. Seltzer, Michal Valko, Michelle Restrepo, Mihir Patel, Mik Vyatskov, Mikayel Samvelyan, Mike Clark, Mike Macey, Mike Wang, Miquel Jubert Hermoso, Mo Metanat, Mohammad Rastegari, Munish Bansal, Nandhini Santhanam, Natascha Parks, Natasha White, Navyata Bawa, Nayan Singhal, Nick Egebo, Nicolas Usunier, Nikhil Mehta, Nikolay Pavlovich Laptev, Ning Dong, Norman Cheng, Oleg Chernoguz, Olivia Hart, Omkar Salpekar, Ozlem Kalinli, Parkin Kent, Parth Parekh, Paul Saab, Pavan Balaji, Pedro Rittner, Philip Bontrager, Pierre Roux, Piotr Dollar, Polina Zvyagina, Prashant Ratanchandani, Pritish Yuvraj, Qian Liang, Rachad Alao, Rachel Rodriguez, Rafi Ayub, Raghotham Murthy, Raghu Nayani, Rahul Mitra, Rangaprabhu Parthasarathy, Raymond Li, Rebekkah Hogan, Robin Battey, Rocky Wang, Russ Howes, Ruty Rinott, Sachin Mehta, Sachin Siby, Sai Jayesh Bondu, Samyak Datta, Sara Chugh, Sara Hunt, Sargun Dhillon, Sasha Sidorov, Satadru Pan, Saurabh Mahajan, Saurabh Verma, Seiji Yamamoto, Sharadh Ramaswamy, Shaun Lindsay, Shaun Lindsay, Sheng Feng, Shenghao Lin, Shengxin Cindy Zha, Shishir Patil, Shiva Shankar, Shuqiang Zhang, Shuqiang Zhang, Sinong Wang, Sneha Agarwal, Soji Sajuyigbe, Soumith Chintala, Stephanie Max, Stephen Chen, Steve Kehoe, Steve Satterfield, Sudarshan Govindaprasad, Sumit Gupta, Summer Deng, Sungmin Cho, Sunny Virk, Suraj Subramanian, Sy Choudhury, Sydney Goldman, Tal Remez, Tamar Glaser, Tamara Best, Thilo Koehler, Thomas Robinson, Tianhe Li, Tianjun Zhang, Tim Matthews, Timothy Chou, Tzook Shaked, Varun Vontimitta, Victoria Ajayi, Victoria Montanez, Vijai Mohan, Vinay Satish Kumar, Vishal Mangla, Vlad Ionescu, Vlad Poenaru, Vlad Tiberiu Mihailescu, Vladimir Ivanov, Wei Li, Wenchen Wang, Wenwen Jiang, Wes Bouaziz, Will Constable, Xiaocheng Tang, Xiaojian Wu, Xiaolan Wang, Xilun Wu, Xinbo Gao, Yaniv Kleinman, Yanjun Chen, Ye Hu, Ye Jia, Ye Qi, Yenda Li, Yilin Zhang, Ying Zhang, Yossi Adi, Youngjin Nam, Yu, Wang, Yu Zhao, Yuchen Hao, Yundi Qian, Yunlu Li, Yuzi He, Zach Rait, Zachary DeVito, Zef Rosnbrick, Zhaoduo Wen, Zhenyu Yang, Zhiwei Zhao, and Zhiyu Ma. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Theresa Wilson Janyce Wiebe and Claire Cardie. 2005. Annotating expressions of opinions and emotions in language. Language resources and evaluation 39.

Anusuya Krishnan. 2023. Optimizing multi-class text classification: A diverse stacking ensemble framework utilizing transformers. Preprint, arXiv:2308.11519.

Ayush Kumar, Harsh Agarwal, Keshav Bansal, and Ashutosh Modi. 2020. BAKSA at SemEval-2020 task 9: Bolstering CNN with self-attention for sentiment analysis of code mixed text. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 1221–1226, Barcelona (online). International Committee for Computational Linguistics.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Saif Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding emotions: A dataset of tweets to study interactions between affect categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Saif M. Mohammad. 2022. Ethics Sheet for Automatic Emotion Recognition and Sentiment Analysis. Computational Linguistics, 48(2):239–278. Place: Cambridge, MA Publisher: MIT Press.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhangand Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Uri Tadmor. 2009. 27. Loanwords in Indonesian, pages 686–716. De Gruyter Mouton, Berlin, New York.

Weikang Wang, Guanhua Chen, Hanqing Wang, Yue Han, and Yun Chen. 2022. Multilingual sentence transformer as a multilingual word aligner. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 2952–2963, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Lieve Van Woensel and Nissy Nevil. 2019. What if your emotions were tracked to spy on you? European Parliamentary Research Service, PE 634.415.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTScore: evaluating text generation with BERT. Preprint, arXiv:1904.09675.

## A Kiambatisho

## A.1 Ingizo la Ujalizaji Data

You are a helpful assistant that rephrases text while preserving its original meaning, tone, and style. Ensure the rephrased version is also in the same language and accurately reflects the given emotions. Adjust language to enhance clarity and flow as needed, without altering the message's intent or emphasis. Please output {k} unique rephrased sentences in JSON format. Here are some examples:

{examples}

Now it is your turn. Here is all the information you need:

Emotion(s): {emotion_label}

Language: {lang}

Text to rephrase: {text}

## A.2 Majedwali ya Ziada

p09-01.png

Jedwali 4: Ukubwa wa kila seti ya data iliyotolewa. Lugha zilizojumuishwa katika mkondo B zimeandikwa kwa herufi nzito; seti za data za mkondo B zilikuwa sawa kwa ukubwa na seti za mkondo A/C isipokuwa kwa Kirusi, ambapo ukubwa wa seti ya mkondo B umeonyeshwa baada ya kistari.

p09-02.png

Jedwali 5: Alama ya wastani ya F1 ya makro (wastani ± mkengeuko wa kawaida) ya modeli binafsi baada ya mafunzo.

p10-01.png

Jedwali 6: Usambazaji wa lebo za hisia katika data zoezi iliyotolewa.

p10-02.png

Jedwali 7: Alama za F1 jumla na uchanganuzi wa uainishaji wa hisia kwa kila lugha katika mkondo A. Lugha 5 bora zimeandikwa kwa herufi nzito.

p11-01.png

Jedwali 8: Alama za r za Pearson kwa Lugha na Hisia kwa mkondo B.

p11-02.png

Jedwali 9: Alama za F1 Jumla na za hisia kwa kila lugha katika mkondo C. Lugha yenye utendaji bora kwa F1 Jumla imeandikwa kwa herufi nzito.
