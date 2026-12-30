> Machine translation (sw) of "DIA-HARM: Dialectal Disparities in Harmful Content Detection Across 50 English Dialects" by Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee, https://aclanthology.org/2026.acl-long.144/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## DIA-HARM: Tofauti za Kilahaja katika Utambuzi wa Maudhui Hatari Katika Lahaja 50 za Kiingereza

Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee

**Taasisi**  
Jason Lucas1, Matt Murtagh-White*2, Ali Al-Lawati*1, Uchendu Uchendu1, Adaku Uchendu3  
Dongwon Lee1  
1The Pennsylvania State University, USA  
2Trinity College Dublin, Ireland  
3MIT Lincoln Laboratory, USA  
; *Equal contribution as co-second authors

## Muhtasari

Vigunduzi vya maudhui hatari—hasa viainishaji vya upotoshaji—vimeundwa na kutathminiwa kwa kiasi kikubwa kwenye Kiingereza Sanifu cha Marekani (SAE), na hivyo kuacha uthabiti wake kwa tofauti za kilahaja haujachunguzwa. Tunawasilisha DIA-HARM, kipimo cha kwanza cha kutathmini uthabiti wa utambuzi wa upotoshaji katika lahaja 50 za Kiingereza zinazojumuisha aina za Marekani, Uingereza, Afrika, Karibiani, na Asia-Pasifiki. Kwa kutumia mabadiliko ya Multi-VALUE yenye msingi wa kiisimu, tunatanguliza D-CUBE (Korasi ya Utambuzi wa Upotoshaji wa Kilahaja), sehemu kuu ya korasi ya DIA-HARM inayojumuisha sampuli 195K zilizotokana na vipimo vya upotoshaji vilivyothibitishwa. Tathmini yetu ya modeli 16 za utambuzi inafichua udhaifu wa kimfumo: maudhui ya kilahaja yaliyoandikwa na binadamu yanapunguza utambuzi kwa 1.4–3.6% F1, huku maudhui yanayozalishwa na AI yakibaki thabiti. Transfoma zilizofanyiwa marekebisho maalum zinafanya vizuri zaidi kuliko LLM za zero-shot (96.6% dhidi ya 78.3% F1 ya hali bora), huku baadhi ya mifano ikionyesha kushindwa kwa kiwango kikubwa kunakozidi upungufu wa 33% kwenye maudhui mchanganyiko. Uchambuzi wa uhamishaji baina ya lahaja katika jozi 2,450 za lahaja unaonyesha kuwa modeli za lugha nyingi (mDeBERTa: 97.2% wastani wa F1) zinajumlisha kwa ufanisi, huku modeli za lugha moja kama RoBERTa na XLM-RoBERTa zikishindwa kwenye pembejeo za kilahaja. Matokeo haya yanaonyesha kuwa vigunduzi vya sasa vya upotoshaji vinaweza kuwaweka katika hali duni kimfumo mamia ya mamilioni ya wazungumzaji wasio wa SAE duniani kote. Tunatoa kigezo cha DIA-HARM, ikijumuisha korasi ya D-CUBE, na zana za tathmini

## 1 Utangulizi

Vigunduzi vya maudhui hatari—ikiwemo viainishaji vya taarifa potofu—vinatumika kama miundombinu muhimu ya kuwalinda watumiaji dhidi ya taarifa za uongo na za kupotosha zinazotishia afya ya umma, michakato ya kidemokrasia, na mshikamano wa kijamii (Lucas et al., 2024a; Maung et al., 2024). Ili mifumo hii itimize kazi yake ya ulinzi, ni lazima iwe thabiti (ikidumisha utendaji licha ya tofauti za pembejeo) na yenye usawa (ikitoa ulinzi thabiti bila kujali jinsi watumiaji wanavyojieleza). Hata hivyo, mifumo ya sasa ya ugunduzi wa taarifa potofu inaundwa na kutathminiwa kwa kiasi kikubwa kwa Kiingereza Sanifu cha Marekani (SAE), na hivyo kuacha uthabiti wake dhidi ya tofauti za kilahaja haujachunguzwa kwa kiasi kikubwa. Pengo hili ni muhimu: Kiingereza kinaonyesha tofauti kubwa katika vipimo vya kikanda, kijamii, na kiuchumi (Ziems et al., 2023), huku mamia ya mamilioni ya wazungumzaji duniani kote wakiwasiliana kwa kutumia aina za kilahaja zinazotofautiana kimfumo na SAE katika mofolojia, sintaksi, na uchaguzi wa msamiati (Joshi et al., 2025; Faisal et al., 2024). Haya si makosa bali ni mifumo halali ya kiisimu inayostahili ulinzi sawa (Peppin et al., 2025).

p01-01.png

Kielelezo 1: Kushoto: Mshambuliaji anatumia Multi-VALUE kubadilisha taarifa potofu za SAE (mfano, "cold weather causes the flu") kuwa vibadala 50 vya lahaja za Kiingereza (mfano, Patois: "gi yuh flu"). Kulia: Ingawa vigunduzi vya AI hutambua kwa usahihi maudhui ya SAE kama Bandia, vibadala vya lahaja hukwepa ugunduzi—hutambuliwa kimakosa kama Halisi—katika LLM za zero-shot, few-shot, na zilizorekebishwa.

Mbinu hii inayozingatia SAE inaleta hatari kubwa. Fikiria dai la afya la uwongo katika SAE: "A report said the 'cold weather causes the flu'"—inapobadilishwa kuwa Kiingereza cha Krioli cha Jamaika: "Dem ah say 'cold weather gi yuh flu'"—usahihi wa utambuzi unaweza kuharibika kwa kiasi kikubwa. Mabadiliko ya lahaja hubadilisha muundo wa mofosintaksia huku yakihifadhi maudhui ya semantiki ya uwongo—usumbufu wa asili ambao unaweza kuwezesha habari potofu kukwepa vigunduzi ambavyo havijatathminiwa katika tofauti mbalimbali za Kiingereza, lugha inayozungumzwa zaidi duniani. Mfano huu unaonyesha kwamba vigunduzi vya habari potofu vinaweza kutegemea sana ruwaza za kijuujuu badala ya uelewa wa kina wa semantiki wa ukweli. Kazi za awali kuhusu utambuzi wa habari potofu zimetumia mbinu mbalimbali zinazojumuisha usanifu wa neva, mifano inayotegemea transfoma, na tathmini ya LLM bila mafunzo ya awali (Shu et al., 2019; Nguyen et al., 2020; Devlin et al., 2018; Lucas et al., 2023), na kufikia utendaji imara kwenye vigezo vya SAE. Hata hivyo, fasihi hii imepuuza kabisa tathmini ya tofauti za lahaja—kasoro muhimu ikizingatiwa kwamba mamilioni ya watumiaji, wakiwemo wapinzani wanaowezekana, wanawasiliana kupitia lahaja kwenye mitandao ya kijamii na majukwaa mengine.

Kazi za awali zimeandika upendeleo na tofauti za utendaji katika lahaja katika utambuzi wa matamshi ya chuki (Sap et al., 2019), uainishaji wa sumu (Okpala et al., 2022), na makisio ya lugha asilia (Ziems et al., 2023), huku vigezo vya hivi karibuni vikitathmini kwa utaratibu uthabiti wa lahaja katika kazi za jumla za NLU (Faisal et al., 2024; Ziems et al., 2022). Hata hivyo, tathmini ya kina ya mifumo ya utambuzi wa habari potofu katika anuwai pana ya lahaja za Kiingereza bado haijachunguzwa—pengo muhimu, kwani kushindwa kwa utambuzi kunaweza kuwaacha wazungumzaji wa lahaja wakiwa na ulinzi mdogo dhidi ya habari potofu hatari huku wakati huohuo ikiwezekana kuashiria matamshi yao halali, na hivyo kuzidisha ukosefu wa usawa wa habari badala ya kuupunguza.

Tunadhania kwamba vigunduzi vya kisasa vya habari potofu vitaonyesha uharibifu mkubwa wa utendaji kwenye tofauti za lahaja. Kwa kuzingatia hili, tunauliza swali kuu la utafiti: Je, vigunduzi vya habari potofu vya hali ya sasa vinaweza kudumisha utendaji thabiti katika lahaja za Kiingereza? Tunagawanya hili katika maswali madogo manne yanayochunguza nyuso tofauti za uthabiti:

(SQ1) Je, modeli zilizofunzwa kwenye SAE pekee zinajumlisha kwa vibadala vya lahaja ambavyo hazijawahi kuvikumbana navyo?

(SQ2) Je, mafunzo yanayofahamu lahaja yanaboresha uthabiti ikilinganishwa na mafunzo ya SAE pekee?

(SQ3) Je, modeli zinaweza kuhamisha maarifa yaliyojifunza kutoka lahaja moja hadi nyingine?

(SQ4) Ni usanifu gani wa mifano unaoonyesha ustahimilivu mkubwa zaidi wa lahaja?

Tunawasilisha DIA-HARM, kipimo cha kwanza cha kina cha kutathmini uthabiti wa ugunduzi wa upotoshaji katika lahaja 50 za Kiingereza zinazojumuisha aina za Marekani, Uingereza, Afrika, Karibiani, na Asia-Pasifiki. Kwa kutumia mabadiliko ya kiisimu yanayotegemea sheria ya Multi-VALUE (Ziems et al., 2023), tunatanguliza D-CUBE (Ugunduzi wa Upotoshaji wa Lahaja), korasi ya sampuli 195K+ inayotokana na vipimo 9 vilivyozoeleka vya upotoshaji (Angalia Jedwali 1). Tathmini yetu ya mifano 16 ya utambuzi—inayojumuisha visimbaji vilivyorekebishwa, usanifu wa jadi wa kujifunza kwa kina, na LLM za zero-shot—inafichua udhaifu wa kimfumo katika aina zote za vitambuzi.

Tathmini yetu inafichua mapungufu makubwa ya uthabiti. Maudhui ya lahaja yaliyoandikwa na binadamu hupunguza utambuzi kwa 1.4–3.6% F1, huku maudhui yanayozalishwa na AI yakibaki thabiti kwa kushangaza. Transfoma zilizorekebishwa kwa kina zinafanya vizuri zaidi kuliko LLM za zero-shot: Mistral-7B inafikia 78.3% tu ya F1 ya lahaja ikilinganishwa na 96.6% kwa visimbaji vilivyorekebishwa kwa kina. Athari za lahaja hutofautiana kwa utaratibu—aina zenye vipengele vingi na zilizotengwa kijiografia husababisha upungufu mkubwa zaidi wa utendaji (Maltese, Australian Vernacular, Southeast England), huku lahaja zilizo karibu na SAE na vyanzo vikali vya uhamishaji kama Ghanaian na Manx English zikibaki thabiti. Uchambuzi wa uhamishaji wa lahaja mbalimbali unaonyesha kuwa modeli za lugha nyingi (mDeBERTa: 97.2% wastani wa F1) zinajumlisha kwa ufanisi bila kujali uoanishaji wa chanzo na lengwa, huku modeli za lugha moja kama RoBERTa zikionyesha kushindwa kwa kiwango kikubwa kwenye mgawanyo wa maudhui mchanganyiko. Michango yetu ni kama ifuatavyo:

(1) Tunatanguliza DIA-HARM, kipimo cha kwanza cha kutathmini uthabiti wa utambuzi wa habari potofu katika lahaja 50 za Kiingereza, kikishughulikia pengo muhimu katika tathmini ya maudhui hatarishi (§3). DIA-HARM inajumuisha vipengele vitatu: korasi ya D-CUBE, mnyororo wa uthibitishaji wa ubora wa D-PURIFY, na mfumo wa tathmini wa kina unaofunika mazingira ya majaribio manne (SQ1–SQ4).

(2) Tunatoa D-CUBE, kipengele cha korasi cha DIA-HARM kinachojumuisha sampuli zaidi ya 195K za upotoshaji wa lahaja zilizotokana na vigezo 9 vya SAE kwa kutumia mabadiliko ya Multi-VALUE, zilizothibitishwa kupitia uhakikisho wa ubora wa D-PURIFY (§4).

(3) Tunatoa tathmini ya kina ya vigunduzi 16 vya upotoshaji katika mipangilio ya usambazaji-ndani, usambazaji-nje, na uhamishaji wa lahaja mtambuka (§6).

(4) Tunaonyesha kuwa tofauti za lahaja husababisha upungufu wa F1 wa 1.4–3.6% katika mifano iliyorekebishwa kwa undani na hadi upungufu wa 27% katika LLM za zero-shot, huku kukiwa na ruwaza za kimfumo katika familia za lahaja na usanifu wa mifano (§6).

(5) Tunatoa kigezo cha DIA-HARM, ikijumuisha korasi ya D-CUBE, zana za uthibitishaji ubora za D-PURIFY, na mfumo wa tathmini na hati ili kuwezesha upimaji wa uthabiti wa lahaja unaoweza kurudiwa.

## 2 Kazi Zinazohusiana

Utafiti wa NLP wa Lahaja juu ya tofauti za lahaja katika NLP umekua kwa kiasi kikubwa, ingawa kukiwa na mapungufu makubwa katika ufunikaji. Kiingereza cha Wamarekani Weusi (AAE) kinasalia kuwa aina iliyofanyiwa utafiti zaidi (Joshi et al., 2025), kukiwa na tofauti zilizothibitishwa katika ugunduzi wa sumu (Okpala et al., 2022), utambuzi wa lugha (Blodgett na Eisenstein, 2016), na kazi ya hivi karibuni inayoonyesha usahihi wa chini wa LLM kwenye maingizo ya AAE ikilinganishwa na SAE (Zhou et al., 2025; Mire et al., 2025). Tofauti zinaenea hadi kwenye kazi nyinginezo ikijumuisha uchambuzi wa hisia (Ziems et al., 2022), ufupishaji (Keswani na Celis, 2021), tafsiri ya mashine (Kantharuban et al., 2023), na uchanganuzi wa sarufi (Scannell, 2020).

Vigezo kadhaa vya upimaji vimeibuka ili kutathmini uthabiti wa lahaja kwa utaratibu. DialectBench (Faisal et al., 2024) inakusanya seti za data zilizopo katika lahaja 281 zinazohusisha kazi 10 za NLU/NLG, lakini inashughulikia aina 18 tu za Kiingereza. Multi-VALUE (Ziems et al., 2023) hutoa mabadiliko yanayotegemea kanuni katika lahaja 50 za Kiingereza kwa kutumia vipengele 189 vya kiisimu katika kategoria 12 za kisarufi zilizotokana na Electronic World Atlas of Varieties of English (eWAVE) (Kortmann et al., 2020b), na kufikia ukubalifu wa mzungumzaji asilia wa >95%. Hata hivyo, vigezo hivi vya upimaji hulenga hasa kazi za jumla za NLU/NLG—vinashughulikia lahaja moja au chache za Kiingereza, na kusababisha ufunikaji mdogo wa kimataifa na kutoweza kushughulikia mazingira tofauti. Muhimu zaidi, vinapuuza athari za maudhui hatari kama vile taarifa potofu na athari za kimofosintaksia za lahaja kwa mifumo ya ulinzi ya AI na wazungumzaji wa kimataifa katika mfumo wetu wa kijamii na kiufundi. Lahaja zinawakilisha mojawapo ya njia za kawaida za mawasiliano ya kifonetiki na kimofosintaksia, lakini hakuna kati ya vigezo hivi vya upimaji vinavyotathmini mifumo ya utambuzi wa taarifa potofu.

Utambuzi wa Taarifa Potofu Vigunduzi vya awali vya taarifa potofu hutumia mbinu mbalimbali ikiwemo za neva, za ngazi mbalimbali, za mkusanyiko, na za ugatuzi (Aslam et al., 2021; Upadhayay na Behzadan, 2022; Jayakody et al., 2022; Ali et al., 2022; Cui et al., 2020). Ubunifu muhimu wa kiusanifu unajumuisha dEFEND (Shu et al., 2019), inayotumia mbinu za uangalizi-shirikishi kwenye maudhui ya habari na maoni ya watumiaji, na FANG (Nguyen et al., 2020), inayotumia mitandao ya neva ya grafu kwa uigaji wa muktadha wa kijamii. Hivi karibuni zaidi, miundo inayotegemea transfoma kama vile BERT (Devlin et al., 2019) na RoBERTa (Liu et al., 2019) imefikia utendaji wa hali ya juu, ikizishinda vigunduzi vya jadi vya kujifunza kwa kina kwa gharama ya mafunzo na ukokotoaji mkubwa.

Kazi za hivi karibuni zimechunguza hatari za LLM za hali ya juu katika kuzalisha taarifa potofu na kutathmini uwezo wa utambuzi wa zero-shot katika mipangilio ya ndani ya usambazaji na nje ya usambazaji (Zhou et al., 2023; Liu et al., 2023; Qin et al., 2023; Lucas et al., 2023). Seti za data za kigezo hujumuisha vikoa vingi ikiwemo taarifa potofu za kisiasa (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), taarifa potofu za kiafya (CoAID (Cui and Lee, 2020), MM-COVID (Li et al., 2020)), na madai ya lugha nyingi (MultiClaim (Pikuliak et al., 2023)). Hata hivyo, kazi za awali zimepuuza kwa kiasi kikubwa tathmini ya tofauti za lahaja—usimamizi muhimu ukizingatia kwamba mamilioni ya watumiaji, wakiwemo wapinzani watarajiwa, huwasiliana kupitia lahaja kwenye mitandao ya kijamii na majukwaa mengine ambako taarifa potofu huenea.

Tathmini ya Uthabiti Tathmini ya uthabiti kwa mifumo ya NLP kwa kawaida imejikita katika misukosuko ya kishindani—marekebisho sintetiki yaliyoundwa kudanganya viainishaji huku yakihifadhi semantiki (Alzantot et al., 2018; Jin et al., 2020). Kwa utambuzi wa taarifa potofu hasa, tafiti za uthabiti zimechunguza mabadiliko ya kikoa (Zellers et al., 2019), mchepuko wa muda (Horne et al., 2019), na ujumlishaji wa majukwaa mbalimbali (Sheng et al., 2022).

Tofauti za lahaja hutoa lenzi inayosaidia: misukosuko ya asili ya kishindani ambayo hubadilisha kwa utaratibu umbo la nje huku ikihifadhi semantiki (Ziems et al., 2023). Tofauti na mashambulizi sintetiki, pembejeo za lahaja huwakilisha matumizi halisi ya lugha na jamii halisi. Iwapo vigunduzi vya taarifa potofu vinashindwa kufanya kazi kwenye aina za lugha zinazozungumzwa na mamilioni ya watu, vinaonyesha udhaifu wa kimsingi unaozidi unyonyaji wa kishindani—na muhimu zaidi, vinashindwa kulinda kwa usawa idadi mbalimbali za watu dhidi ya maudhui hatari. Kazi yetu ni ya kwanza kutathmini uthabiti wa ugunduzi wa taarifa potofu dhidi ya tofauti za asili za lahaja katika aina 50 za Kiingereza.

## 3 Uundaji wa Tatizo

Tunarasimisha tathmini ya uthabiti wa lahaja kwa mifumo ya ugunduzi wa taarifa potofu. Kielelezo cha 2 kinaonyesha mfumo wetu wa tathmini.

Kazi ya 1: Uzalishaji wa Data za Lahaja. Kwa kuzingatia maandishi x katika Kiingereza Sanifu cha Kimarekani (SAE) na lahaja lengwa d ∈ D ambapo |D| = 50, kazi ya mabadiliko ya lahaja T<sub>d</sub> : X → X<sub>d</sub> hutoa kibadala cha lahaja x<sub>d</sub> = T<sub>d</sub>(x). Mabadiliko halali lazima yatimize vikwazo viwili: (1) uhifadhi wa semantiki: sim(x, x<sub>d</sub>) ≥ τ, ambapo sim(·) hupima ufanano wa semantiki; na (2) uhifadhi wa lebo: y<sub>x</sub> = y<sub>xd</sub>, kuhakikisha lebo ya msingi (halisi/bandia) inabaki bila kubadilika.

Tunatathmini ubora wa mageuzi kwa kutumia vipimo sanifu vya kiotomatiki (BERTScore, BARTScore, AlignScore, METEOR, ROUGE-L, DiffLib) na kipimo kipya cha Usahihi wa Kipengele kinachochanganya LLM-kama-Jaji na urejeshaji wa moja kwa moja kutoka hifadhidata tuli ya eWAVE. Usahihi wa Kipengele huhakiki kila mageuzi dhidi ya vipengele 235 vya eWAVE na kukagua ufaafu wa lahaja kwa kutumia viwango vya uthibitisho vya A/B/C/D vya eWAVE, ambapo A (kinachoenea), B (cha kawaida), na C (adimu) huashiria vipengele halali kwa lahaja, huku D (hazipo) ikiashiria matumizi yasiyo sahihi (Kortmann et al., 2020a). Maelezo kamili ya vipimo na vizingiti yametolewa katika Kiambatisho A.

## Kazi ya 2: Uthabiti wa Utambuzi wa Taarifa Potofu.

Tuchukue f : X → {0, 1} kuwa kigunduzi cha habari potofu ambacho kinaainisha maudhui kuwa halisi (0) au uongo (1). Kwa kuzingatia seti ya majaribio X na kibadala chake cha lahaja X<sub>d</sub> = {T<sub>d</sub>(x) : x ∈ X}, tunapima pengo la uthabiti:

p04-01.png

ambapo ∆<sub>d</sub> > 0 huashiria uharibifu wa utendaji kwenye lahaja d. Kitambuzi imara huonyesha ∆<sub>d</sub> ≈ 0 katika lahaja zote. Tunatathmini uthabiti katika mipangilio minne ya majaribio: (SQ1) mifano iliyofunzwa kwenye SAE ikijaribiwa kwenye lahaja zisizoonekana; (SQ2) mifano iliyofunzwa kwenye data iliyochanganywa lahaja; (SQ3) uhamishaji baina ya lahaja katika jozi 2,450 za lahaja; na (SQ4) ulinganisho wa usanifu kati ya visimbaji vilivyorekebishwa kwa kina na LLM za risasi-sifuri.

## 4 D-CUBE: Korasi ya Kugundua Taarifa Potofu za Kilahaja

D-CUBE ni sehemu ya korasi ya kigezo cha DIA-HARM. Sehemu hii inaelezea ujenzi wa D-CUBE, korasi ya sampuli 195K+ inayoshughulikia lahaja 50 za Kiingereza iliyotokana na vigezo 9 vya taarifa potofu vilivyoanzishwa (vimefafanuliwa katika Jedwali 1).

p04-02.png

Jedwali 1: Ulinganisho wa seti ya data ya taarifa potofu. D-CUBE inatoa kipekee ufunikaji wa kina wa lahaja (aina 50), maudhui yaliyoandikwa na binadamu na yaliyozalishwa na AI, na inashughulikia vikoa vyote vikuu vya taarifa potofu. Lah.=Lahaja, B=Zilizoandikwa na Binadamu, AI=Zilizozalishwa na AI.

Ufunikaji wa Lahaja Tunalenga lahaja 50 za Kiingereza zilizotokana na Atlasi ya Kielektroniki ya Dunia ya Aina za Kiingereza (eWAVE) (Kortmann et al., 2020b), zikishughulikia maeneo matano ya kijiografia: aina za Marekani (ikijumuisha vibadala vya Kiingereza cha Kienyeji cha Waamerika wa Kiafrika, Kiingereza cha Appalachian, Chicano, na Ozark), aina za Visiwa vya Uingereza (Kiskoti, Kiairishi, Kiwelshi, na lahaja za kieneo za Kiingereza), aina za Kiafrika (vibadala vya Kinigeria, Kighana, Kikenya, Afrika Kusini), aina za Asia-Pasifiki (Kiingereza cha Kihindi, Kisingapoo, Kifilipino, Kiaustralia, na Fiji), na aina za Karibea/Atlantiki (Kiingereza cha Kijamaika, Kibahama, na visiwani). Orodha kamili ya lahaja imetolewa katika Kiambatisho B.

Seti za Data Chanzi Tunakusanya seti 9 za data za kiwango zinazoshughulikia vikoa mbalimbali vya taarifa potofu (Jedwali 1): taarifa potofu za kisiasa (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), taarifa potofu za kiafya (CoAID (Cui and Lee, 2020), MM-COVID (Li et al., 2020)), uvumi wa mitandao ya kijamii (Twitter15, Twitter16 (Ma et al., 2017), MiDe (Toraman et al., 2024)), madai ya lugha nyingi (MultiClaim (Pikuliak et al., 2023)), na taarifa potofu zilizozalishwa na LLM (F³ (Lucas et al., 2023)).

## 4.1 Ubadilishaji wa Multi-VALUE

Tunatumia Multi-VALUE (Ziems et al., 2023) kwa ubadilishaji wa lahaja unaozingatia lugha. Multi-VALUE inatekeleza sheria 189 za ubadilishaji wa kimofosintaksia zilizopangwa katika kategoria 12 za kisarufi zilizotokana na eWAVE: viwakilishi, vishazi vya nomino, njeo na hali, vitenzi vya modali, mofolojia ya vitenzi, ukanushi, upatanifu, uhusishaji, ukamilishaji, vielezi, mpangilio wa maneno, na mazungumzo. Vipengele vinatumika kwa uwezekano kulingana na nguvu ya uthibitisho (A: inayoenea, B: ya kawaida, C: adimu) kwa kila lahaja katika eWAVE.

p05-01.png

Kielelezo 2: Mfumo wa utendaji wa kigezo cha DIA-HARM, unaojumuisha vipengele vitatu: D-CUBE, D-PURIFY, na mfumo wa tathmini Kuanzia vigezo 9 vya upotoshaji vya SAE, tunatumia ubadilishaji wa lahaja unaozingatia sheria za Multi-VALUE kuzalisha D-CUBE, korasi ya vibadala 50 vya lahaja za Kiingereza. D-PURIFY inathibitisha ubora wa ubadilishaji kwa kutumia vipimo vya usahihi wa semantiki, mantiki, na vipengele. Mfumo wa tathmini kisha unatathmini vigunduzi 16 katika mipangilio mbalimbali ya majaribio (SQ1–SQ4), ukipima uthabiti wa uainishaji chini ya hali zisizoonekana, zinazoonekana, na za kuvuka lahaja.

p05-02.png

Jedwali 2: Mifano ya ubadilishaji wa lahaja inayohifadhi maudhui ya semantiki huku ikianzisha tofauti halisi za kimofosintaksia.

Jedwali 2 linaonyesha ubadilishaji mwakilishi unaohifadhi maudhui ya semantiki huku ukianzisha mofosintaksia halisi ya lahaja. Mifano hii inaonyesha vipengele kama vile alama ya wakati ujao ya AAVE (finna), hali ya kuendelea na vitenzi vya hali (are needing), na viwango vya juu zaidi maradufu (most worst)—vyote vilivyoandikwa katika eWAVE kama vipengele halali vya lahaja ambavyo vipimo vya tathmini vilivyofundishwa kwa SAE vinaweza kuadhibu vibaya.

## 4.2 Uthibitishaji wa Ubora (D-PURIFY)

Tunathibitisha ubora wa mabadiliko kwa kutumia D-PURIFY, mfumo wa kuchuja wenye vipimo vingi unaochanganya vipimo vya kawaida vya tathmini ya kiotomatiki na uthibitishaji mahususi wa lahaja.

Vipimo vya Kiotomatiki. Tunatathmini mabadiliko kwa kutumia BERTScore (Zhang et al., 2020) na BARTScore (Yuan et al., 2021) kwa ufanano wa semantiki, AlignScore (Zha et al., 2023) kwa uthabiti wa kimantiki, METEOR (Banerjee na Lavie, 2005) na ROUGE-L (Lin, 2004) kwa ubora wa tafsiri, na DiffLib ya Python kwa tofauti za kiwango cha juu juu.

Usahihi wa Kipengele. Tunaanzisha kipimo cha Usahihi wa Kipengele kinachochanganya LLM-kama-Jaji na urejeshaji wa moja kwa moja kutoka kwa hifadhidata tuli ya eWAVE. Mfumo huo unatoa vipengele vya lahaja kutoka kwa maandishi yaliyobadilishwa, unathibitisha kila kipengele dhidi ya vipimo 235 vya eWAVE, na kuangalia ufaafu wa lahaja kwa kutumia viwango vya uthibitisho vya eWAVE (A/B/C = halali; D = haipo). Maelezo kamili ya vipimo yametolewa katika Kiambatisho A.

Vizingiti vya Uchujaji. Tunatumia vizingiti vilivyolegezwa kimakusudi (Jedwali 3) ili kuhifadhi utofauti wa lahaja. Vipimo vya kawaida vya tathmini hufunzwa hasa kwenye korasi za SAE na vinaweza kupuuza kwa utaratibu utofauti halisi wa lahaja. Kwa kuvutia, lahaja zenye viwango vya chini vya kufaulu (k.m., Chicano English: 71.4%, Southeast England English: 72.7%) huwa ni aina zilizo karibu na SAE zenye tofauti ndogo za kimofosintaksia, huku aina zilizo mbali zaidi kiisimu (k.m., Hong Kong English: 99.5%, Indian English: 99.3%) zikifaulu kwa viwango vya juu zaidi. Hii inapendekeza kuwa vipimo vilivyofunzwa kwa SAE vinaweza kuadhibu tofauti ndogo kama makosa huku vikikubali mifumo iliyo tofauti wazi. Vizingiti vikali zaidi vingetenga lahaja zilizo karibu na SAE bila uwiano, na hivyo kudhoofisha utofauti wa vigezo. Tunaripoti viwango vya kufaulu vya uchujaji kwa lahaja katika Jedwali 4 na tunatoa uchambuzi wa kina katika Kiambatisho F.

Matokeo ya Ubora: Jedwali la 5 linawasilisha vipimo vya ubora vya D-PURIFY katika maudhui yaliyoandikwa na binadamu na yale yaliyozalishwa na AI. Mabadiliko yanafanikisha uhifadhi imara wa semantiki (BERTScore: 0.83 kwa binadamu na AI), ikionyesha kwamba vibadala vya lahaja hudumisha maana asilia. Maudhui yanayozalishwa na AI yanaonyesha uthabiti wa juu wa kimantiki (AlignScore: 0.92) lakini mwingiliano mdogo wa uso (METEOR: 0.47, ROUGE-L: 0.47), ikipendekeza mabadiliko makubwa zaidi ya kimofosintaksia. Maudhui yaliyoandikwa na binadamu yanafikia Usahihi wa Kipengele wa juu zaidi (0.20 dhidi ya 0.10), ikionyesha ulinganifu mkubwa na vipimo vya eWAVE. Korasi ya mwisho ya D-CUBE ina sampuli 194,960 katika lahaja 50 (kiwango cha uhifadhi cha 93.7%). Uchanganuzi wa ubora kwa kila lahaja umetolewa katika Kiambatisho H.

p06-01.png

Jedwali la 3: Vizingiti vya uchujaji vya D-PURIFY na viwango vya kufaulu. Vizingiti vya upole huhifadhi utofauti wa lahaja; uchujaji mkali zaidi ungetenga kwa kiasi kikubwa aina zilizo karibu na SAE.

p06-02.png

Jedwali la 4: Viwango vya kufaulu vya D-PURIFY kwa lahaja (5 za juu/chini). Lahaja zilizo karibu na SAE (Chicano, SE England) zinaonyesha viwango vya chini vya kufaulu, ikipendekeza upendeleo wa kipimo dhidi ya mikengeuko midogo. Matokeo kamili katika Kiambatisho D.

## 5 Mpangilio wa Majaribio

Tunachunguza jinsi mifano ya utambuzi wa habari potofu inavyojumlisha kutoka SAE hadi habari potofu za lahaja. Hasa, tunatathmini dhana kwamba mafunzo kwenye SAE husababisha utendakazi duni kwenye pembejeo za lahaja katika maswali madogo manne yanayolenga vipimo tofauti vya uthabiti.

Miundo ya Utambuzi Tunatathmini modeli 16 zinazojumuisha dhana tatu za usanifu (Jedwali 6): (a) Kujifunza kwa Kina kwa Jadi (miundo 3)—misingi inayowakilisha mbinu za kabla ya Transformer ambazo bado zinatumika katika mazingira yenye vikwazo vya rasilimali; (b) Visimbaji vya Transformer (miundo 7)—miundo ya lugha moja (k.m., BERT-Large (Devlin et al., 2019)) na ya lugha nyingi (k.m., XLM-RoBERTa-Large (Conneau et al., 2020)), kuwezesha tathmini ya athari za uhamishaji kati ya lugha kwenye uthabiti wa lahaja; na (c) Visimbuaji vya Zero-shot (miundo 6)—LLM zilizorekebishwa kwa maelekezo zilizotathminiwa bila uboreshaji maalum wa kazi ili kutathmini uthabiti wa lahaja wa moja kwa moja.

p06-03.png

Jedwali 5: Vipimo vya ubora vya D-CUBE (wastani). Maudhui ya binadamu na AI yanafikia uhifadhi wa semantiki unaolingana; AI inaonyesha tofauti kubwa zaidi ya uso ikiwa na Usahihi wa Kipengele wa chini.

p06-04.png

Jedwali 6: Orodha ya modeli. †Mafunzo ya awali ya lugha nyingi.

Mifumo ya Tathmini Tunabuni mifumo minne ya tathmini inayolingana na maswali yetu madogo: (SQ1) Isiyoonekana—miundo iliyofunzwa kwenye SAE inajaribiwa kwenye vibadala vya lahaja ambavyo havijawahi kukutana navyo wakati wa mafunzo, ikipima ujumlishaji wa zero-shot katika hali tatu za maudhui (binadamu pekee, AI pekee, mchanganyiko); (SQ2) Inayoonekana—miundo iliyofunzwa kwenye data iliyochanganywa lahaja inatathminiwa katika lahaja zote 50, ikilinganisha mikakati ya mafunzo ya lahaja pekee dhidi ya iliyoshikamana na SAE; (SQ3) Kati ya lahaja—miundo iliyofunzwa kwenye lahaja moja inajaribiwa kwenye nyingine zote 49 (jozi 2,450 za mafunzo-mtihani), ikitambua lahaja chanzi bora kwa uhamishaji; (SQ4) Usanifu—miundo iliyoboreshwa inalinganishwa dhidi ya LLM za zero-shot ili kutambua ni dhana ipi inayoonyesha uthabiti mkubwa wa lahaja.

p07-01.png

Kielelezo 3: SQ1: Pengo la ujumlishaji (∆ F1) kutoka SAE hadi vibadala vya lahaja kwa aina ya maudhui. Bluu kamili = maudhui ya binadamu; kijani chenye mistari = maudhui ya AI; chungwa chenye nukta = maudhui mchanganyiko. Thamani hasi zinaonyesha kuzorota kwenye lahaja.

Vipimo vya Tathmini Tunaripoti alama ya F1 ya wastani-jumla na kukokotoa pengo la ujumlishaji ∆ = F1<sub>dialect</sub> − F1<sub>SAE</sub>, ambapo thamani hasi zinaonyesha kuzorota kwenye maudhui ya lahaja. Mipangilio ya mafunzo na maelezo ya kikokotoo yametolewa katika Kiambatisho G.

## 6 Matokeo

Tunawasilisha matokeo katika mifumo minne ya tathmini, huku matokeo kamili kwa kila lahaja yakiwa katika Viambatisho H-K.

## 6.1 SQ1: Ujumlishaji kwa Lahaja Zisizoonekana

Kielelezo 3 kinawasilisha pengo la ujumlishaji (∆) kwa miundo iliyofunzwa kwenye SAE pekee na kutathminiwa kwenye vibadala 50 vya lahaja katika hali tatu za maudhui.

Maudhui ya binadamu yanaonyesha uharibifu thabiti katika modeli zote (∆ = -1.4% hadi −3.6%), huku dEFEND ikionyesha pengo kubwa zaidi. Maudhui yanayozalishwa na AI yanaonyesha utambuzi thabiti au ulioboreshwa (∆ = +0.4% hadi +1.9%), ikipendekeza kuwa mabadiliko ya lahaja huhifadhi alama za kutambulika. CT-BERT inaonyesha uboreshaji usio wa kawaida (+11.4% kwenye maudhui ya binadamu), pengine kutokana na kutolingana kwa kikoa kati ya mafunzo ya awali ya COVID-Twitter na makala ya habari.

Matokeo 1: Maudhui ya lahaja yaliyoandikwa na binadamu huharibu utambuzi kwa 1.4–3.6%, huku maudhui yanayozalishwa na AI yakibaki thabiti (+0.4% hadi +1.9%).

p07-02.png

Jedwali 7: SQ2: Ulinganisho wa utaratibu wa mafunzo. ∆<sub>best</sub> = bora iliyoonekana − isiyoonekana. †Ya lugha nyingi. ▲Bora. ▼Mbaya. §Kushindwa.

p07-03.png

Jedwali 8: SQ3: Uwezo wa uhamishaji wa modeli katika jozi 2,450. †Ya lugha nyingi. ▲Bora. ▼Mbaya.

## 6.2 SQ2: Athari za Mfiduo wa Lahaja

Jedwali 7 linalinganisha taratibu tatu za mafunzo: SAE-pekee (msingi wa SQ1), lahaja-pekee, na iliyotia nanga SAE.

Mfiduo wa lahaja hurekebisha kushindwa kwa janga: RoBERTa inaboreka kutoka 87.3% hadi 97.1%. Kwa Transfoma, mafunzo ya lahaja-pekee yanalingana au kuzidi utendaji uliotia nanga SAE, ikipendekeza kuwa ujumuishaji wa SAE hautoi faida. Modeli za kijadi zinaonyesha kinyume: utendaji unashuka bila kutia nanga SAE (dEFEND inashuka hadi 88.6%).

Matokeo 2: Mafunzo ya lahaja-pekee yanatosha kwa Transfoma na hurekebisha kushindwa. Miundo ya kijadi inahitaji uwekaji nanga wa SAE, ikifunua mikakati ya mafunzo inayotegemea usanifu.

## 6.3 SQ3: Uhamisho wa Kati ya Lahaja

Tunatathmini jozi 2,450 za kipekee za lahaja za mafunzo-mtihani. Jedwali la 8 linafupisha uwezo wa uhawilishaji wa modeli; Jedwali la 9 linabainisha lahaja bora na mbaya zaidi za chanzo/lengwa. Matriki kamili ya 50×50 inaonekana katika Jedwali la 29 katika Kiambatisho J.

mDeBERTa inafanikisha uhawilishaji unaokaribia ukamilifu (wastani wa 97.2%, masafa 2.0%), huku XLM-R ikishindwa kwa janga (wastani wa 39.8%, masafa 80.3%). Uhawilishaji hauna ulinganifu: Kiingereza cha Kiskoti na cha Wales ni vyanzo duni vya mafunzo lakini ni malengo rahisi, ikipendekeza kuwa vina vipengele ambavyo haviwezi kujumlishwa vizuri lakini vinatambulika kwa urahisi.

p08-01.png

Jedwali la 9: SQ3: Lahaja bora/mbaya zaidi kwa uhawilishaji. Matriki kamili katika Kiambatisho J.

p08-02.png

Jedwali 10: SQ4: Ulinganisho wa usanifu kwenye maudhui ya kilahaja. ∆<sub>SAE</sub> = lahaja − SAE. †Ya lugha nyingi. ▲Bora katika kategoria. ▼Mbaya zaidi.

Matokeo 3: Uhawilishaji baina ya lahaja hauna ulinganifu. mDeBERTa inafanikisha uhawilishaji imara (97.2%); XLM-R inashindwa (39.8%). Baadhi ya lahaja huhawilisha nje vibaya lakini ni shabaha rahisi.

## 6.4 SQ4: Imerekebishwa kwa Undani dhidi ya Zero-Shot

Jedwali 10 linalinganisha mifano iliyorekebishwa kwa undani dhidi ya LLM za zero-shot kwenye seti za majaribio za kilahaja zinazofanana.

Transfoma zilizorekebishwa kwa undani zinafanikisha utendaji imara wa kilahaja (96.6% binadamu, 99.4% AI). LLM za zero-shot hazifanyi vizuri kwa kiasi kikubwa: hata Mistral-7B (78.3%) inabaki nyuma kwa takriban pointi 18. Modeli ndogo hushindwa kwa janga—Llama-3.2-1B inafikia 0.2% F1. Alama sawa za Binadamu/AI kwa mifano ya zero-shot zinapendekeza kwamba haiwezi kutofautisha aina za maudhui kabisa.

Matokeo 4: Transfoma zilizorekebishwa kwa data maalum zinafanya vizuri zaidi kuliko LLM za zero-shot kwa pointi 18–96 za F1. Mbinu za zero-shot hazifai kwa utambuzi imara wa lahaja.

## 7 Mjadala

Matokeo yetu yanafichua upendeleo wa kitaratibu wa lahaja katika utambuzi wa taarifa potofu wenye athari kwa usambazaji wa usawa. Tunaangazia maarifa muhimu na kutoa mapendekezo kwa watendaji; majadiliano ya kina na mapendekezo ya kina yanapatikana katika Kiambatisho L.

Madhara Yasiyolingana Katika Lahaja. Uchambuzi wa FPR/FNR kwa kila lahaja (Kielelezo 4; Jedwali 33; uchanganuzi kwa kila muundo katika Kielelezo 5, Kiambatisho M) unafichua upendeleo wa lahaja unajidhihirisha kwa njia isiyolingana. Chini ya hali zisizoonekana (SQ1), maudhui ya binadamu yanaonyesha lahaja 33/50 zikiwa na ulinzi duni (∆FNR = +1.4%), maudhui ya AI hugeuka kuwa 50/50 yaliyotiliwa alama kupita kiasi (∆FPR = +0.6%), na maudhui mchanganyiko husababisha ulinzi duni wa janga (∆FNR = +5.1%), ukisukumwa na RoBERTa (+27.1%) na XLM-R (+29.1%). Mafunzo yanayozingatia lahaja (SQ2) huelekea kwenye utiaji alama kupita kiasi: lahaja pekee hutoa 43/50 zilizotiliwa alama kupita kiasi (∆FPR = +4.7%), uwekaji nanga wa SAE huongeza hadi 50/50 (∆FPR = +11.3%), ukisukumwa na dEFEND (+43.5%). Muhimu, muundo wa mafunzo hugeuza ni jamii zipi zinazodhuriwa: RoBERTa hugeuka kutoka utiaji alama kupita kiasi chini ya lahaja pekee hadi ulinzi duni chini ya uwekaji nanga wa SAE. LLM za zero-shot (SQ4) hutia alama kupita kiasi lahaja zote 48 (∆FPR = +8.3%), huku Mistral-7B na Llama-3.2-1B wakikosa 99.3% na 61.2% ya upotoshaji wa kilahaja mtawalia. Tofauti hii ni muhimu kwa usambazaji wa usawa: utiaji alama kupita kiasi hunyamazisha usemi halisi wa lahaja, huku ulinzi duni ukiacha jamii katika mazingira hatarishi.

Mifumo ya Kiisimu na Miundo ya Kujiamini. Uchambuzi wa makosa 31,189 yanayosababishwa na lahaja (Kiambatisho N) unaonyesha utiaji alama kupita kiasi unatawala ulinzi duni kwa 6.5:1 (FP 27,020 dhidi ya FN 4,169). Mifumo sita ya kiisimu husababisha makosa (Jedwali 41), hasa mofolojia ya lahaja (uambishaji wa 'them', uambishaji wa 'a-') inayounda vipashio msingi ambavyo modeli huhusisha na maudhui ya kutungwa, pamoja na upangaji upya wa kisintaksia na ubadilishaji wa viwakilishi unaovuruga viashiria vya nafasi. Machapisho ya Twitter yanachangia 71.7% ya FP licha ya kujumuisha 33% ya data ya majaribio. Kimsingi, 81.4% ya FP na 75.5% ya FN huzidi >0.95 kujiamini (Jedwali 46), huku RoBERTa ikipata wastani wa 99.5%, ikiondoa marekebisho ya kalibresheni na kuashiria kuwa vipengele vya lahaja vimesimbwa kama ishara za kutofautisha za madarasa zinazohitaji uingiliaji wa kiusanifu au wa mafunzo.

Asimmetria ya Aina ya Maudhui. Mitindo tofauti kati ya maudhui ya binadamu (uharibifu) na maudhui ya AI (uthabiti) inapendekeza mbinu tofauti kimsingi za utambuzi. Utambuzi wa habari potofu zilizoandikwa na binadamu hutegemea viashiria vya kimtindo vinavyovurugwa na mabadiliko ya lahaja, huku utambuzi wa AI ukitumia vizalia vilivyohifadhiwa katika aina mbalimbali za lugha. Asimmetria hii inaashiria kuwa kadri habari potofu zinazozalishwa na AI zinavyoenea, upendeleo wa lahaja unaweza kupungua kwa namna ya kushangaza, lakini maudhui yaliyoandikwa na binadamu kutoka jamii za lahaja yatabaki bila ulinzi wa kutosha.

Faida ya Lugha Nyingi. Mifano yenye mafunzo ya awali ya lugha nyingi (mDeBERTa, mBERT) mara kwa mara hufanya vyema kuliko mifano ya lugha moja katika uthabiti wa lahaja, licha ya lahaja za Kiingereza kutoonekana katika data zao zoezi. Hii inapendekeza kwamba kukabiliwa na utofauti wa kitipolojia wakati wa mafunzo ya awali kunasababisha uwakilishi imara dhidi ya tofauti za ndani ya lugha, ugunduzi wenye athari kwa NLP ya rasilimali chache kwa upana zaidi.

Kitendawili cha Kutia Nanga cha SAE. Kinyume na dhana, kujumuisha SAE katika data zoezi hakuna faida kwa Transformer na kunadhuru kwa dhahiri modeli za jadi. Tunadhania kwamba uwakilishaji kupita kiasi wa SAE unasababisha mporomoko wa kipengele kuelekea mifumo sanifu, na hivyo kuharibu ujumlishaji wa lahaja. Wataalamu wanapaswa kuweka kipaumbele korasi zenye lahaja mbalimbali bila kutia nanga kwa SAE.

Udhaifu wa Zero-Shot. Kushindwa kwa janga kwa LLM za zero-shot (0.2–78.3% F1) kunasisitiza kwamba miundo iliyorekebishwa kwa maelekezo haiwezi kujumlisha kwa uhakika kwa pembejeo za lahaja bila urekebishaji mahususi wa kazi. Viwango vya juu vya kujiepusha (hadi 98%) vinaashiria kuwa modeli hizi huchukulia maandishi ya lahaja kuwa nje ya usambazaji, na kusababisha wasiwasi kwa mifumo ya udhibiti wa maudhui inayohudumia jamii mbalimbali.

Uthabiti kwa Mkakati wa Ingizo. Kutathmini vibadala vinne vya ingizo (asili, lililorahisishwa, mnyororo-wa-mawazo, lenye msingi wa jukumu) na hali nne za ICL (mifano 0/2/5 kwa kutumia SAE na mifano inayolingana na lahaja) katika mifano mitatu na lahaja tano (Kiambatisho O) kunathibitisha kuwa udhaifu wa hali ya mifano sifuri ni wa kimuundo, hautegemei ingizo. Ingizo bora zaidi linafikia asilimia 65.0 tu ya F1 ya lahaja (∆ = -10.7), huku ∆ ikifikia −74.4 kwa uingizaji wenye msingi wa jukumu. Mifano ya few-shot ya SAE inapunguza pengo la Llama-3.2-3B kutoka ∆ = -63.0 hadi −18.8, lakini mifano inayolingana na lahaja inayotumia maudhui chanzi yanayofanana inalipanua (∆ = -57.3), ikifichua kuwa upungufu wa ufahamu unaenea hadi kwenye mifano yenyewe ya ndani ya muktadha. Hata usanidi bora zaidi unaanguka pointi 30+ za F1 chini ya Transformer zilizoboreshwa.

Mapendekezo kwa Watendaji. Matokeo yetu yanatoa mapendekezo matano yanayoweza kutekelezeka (yaliyofafanuliwa katika Kiambatisho L): (R1) Pendekeza visimbaji vya lugha nyingi: mDeBERTa na mBERT mara kwa mara hufikia uthabiti bora wa lahaja, huku mDeBERTa ikidumisha wastani wa 97.2% wa F1 katika jozi 2,450 za uhamishaji (§6.3); (R2) Tumia uboreshaji wenye lahaja mbalimbali bila nanga ya SAE, ambao hurekebisha kushindwa kwa janga (k.m., RoBERTa: 87.3%→97.1%) huku ukiepuka mporomoko wa vipengele kuelekea mifumo sanifu (§6.2); (R3) Fanya ukaguzi wa lahaja kabla ya usambazaji katika familia za lahaja kwa kutumia kigezo chetu cha D-CUBE kilichotolewa na hati za tathmini, ukiweka vizingiti vya chini kwa kila familia ya lahaja badala ya kutegemea vipimo vya jumla; (R4) Epuka LLM za hali ya sifuri kwa udhibiti wa maudhui, kutokana na mapengo ya utendaji ya pointi 18–97 za F1 na viwango vya kutoshiriki vinavyofikia 98% kwenye pembejeo za lahaja (§6.4); na (R5) Fuatilia utendaji wa lahaja kwa muda mrefu, kwani kufunza upya kwa data inayotawaliwa na SAE kunaweza kurejesha upendeleo ambao upimaji endelevu wa lahaja kwa kutumia kigezo unaweza kugundua.

## 8 Hitimisho

Tumeanzisha DIA-HARM, kigezo kinachojumuisha vipengele vitatu: D-CUBE, korasi ya sampuli 195K inayofunikia lahaja 50 za Kiingereza; D-PURIFY, mstari wa uthibitishaji wa ubora; na mfumo wa tathmini unaoenea katika mifumo minne ya majaribio (SQ1–SQ4). Tulitathmini mifano 16 ya utambuzi katika mifumo hii, na kupata matokeo makuu manne: (1) maudhui ya binadamu hushuka kwa 1.4–3.6% huku AI ikibaki thabiti; (2) mafunzo ya lahaja pekee hurekebisha kushindwa kwa janga; (3) uhamishaji baina ya lahaja hauna ulinganifu; (4) mifano iliyorekebishwa kwa undani inashinda LLM za zero-shot kwa 18–97 F1-Score. Matokeo haya yanadhihirisha hasara za kimfumo kwa jamii zisizo za SAE. Tunapendekeza usanifu wa lugha nyingi, mafunzo yenye anuwai ya lahaja, na tathmini kali ya lahaja kabla ya kupelekwa kwa matumizi.

## Mapungufu

Utafiti wetu una vikwazo kadhaa vinavyoongoza mielekeo ya utafiti wa baadaye.

Wigo wa Mabadiliko ya Lahaja. Mabadiliko yetu ya lahaja kupitia Multi-VALUE ni makadirio yanayotegemea kanuni yaliyojikita katika eWAVE—atlasi ya kiisimu iliyopitiwa na wenzao inayoshughulikia vipengele 235 katika kategoria 12 za kisarufi yenye kukubalika kwa mzungumzaji asilia zaidi ya 95% (Ziems et al., 2023). Ingawa hii inaweka mfumo uliodhibitiwa unaotenga athari za kimofosintaksia kutoka kwa vipengele vya kutatanisha—mada, kikoa, mtindo wa mwandishi—huenda isiweze kunasa kikamilifu tofauti za kipragmatiki, za kiwango cha mazungumzo, au za kijamiiisimu pana zaidi. Tunaweka matokeo yetu kama kikomo cha chini: ikiwa vigunduzi vinashindwa kwenye tofauti za kimofosintaksia zilizodhibitiwa, kuna uwezekano vitaharibika zaidi kwenye maandishi asilia ya lahaja—ambapo tofauti za kipragmatiki, za msamiati, na za kiwango cha mazungumzo huongeza changamoto. Kazi ya baadaye inapaswa (a) kuthibitisha mabadiliko ya Multi-VALUE dhidi ya korasi za lahaja asilia, na (b) kuendeleza mbinu za mabadiliko ya lahaja zinazotegemea LLM kwa kutumia mbinu za hali ya juu kama vile Chain-of-Interactions (Lucas et al., 2025) na LLM-as-a-judge (Gu et al., 2024) ambazo hunasa tofauti, kuthibitisha ubora wa lahaja, vipengele na marekebisho zaidi ya mofosintaksia inayotegemea kanuni.

Tunabainisha kuwa hakuna seti ya data iliyopo yenye taarifa potofu zilizoandikwa na binadamu kwa asili katika lahaja zisizo za SAE; kuunda rasilimali kama hiyo, kupitia ukusanyaji wa data kwa ushirikiano wa jamii katika lahaja 3–5 zenye athari kubwa (k.m., AAVE, Singlish, Kiingereza cha Nigeria), ni kipaumbele kwa kazi ya baadaye na kitawezesha uthibitishaji wa moja kwa moja ikiwa mapengo ya utendaji yanayoonekana kwenye mabadiliko ya sintetiki yanaendelea kwenye taarifa potofu za lahaja zinazotokea kiasili.

Zana za Tathmini. D-PURIFY inategemea metriki zilizofunzwa kwa SAE—BERTScore, BARTScore, AlignScore—ambazo zinaweza kusimba kanuni za SAE, zikichukulia mikengeuko midogo ya lahaja kama makosa badala ya tofauti halali (Kiambatisho F). Hii inaweza pia kupendelea uwakilishi dhidi ya lahaja zenye viwango vya chini vya upitishaji—k.m., Kiingereza cha Chicano kwa 71.4%—ikiwezekana kuwawakilisha kidogo jamii fulani. Kazi ya baadaye inapaswa kuendeleza zana za tathmini zinazozingatia lahaja—ikiwa ni pamoja na metriki nyeti kwa lahaja na mbinu za LLM-as-Judge—ambazo hutathmini ubora bila kuadhibu vipengele halisi vya lahaja.

Wigo na Ujumlishaji. Tathmini yetu inalenga lahaja za Kiingereza na ugunduzi wa taarifa potofu. Ingawa ufunikaji wetu—lahaja 50 zinazozunguka maeneo matano ya kijiografia—hauna kifani katika kikoa hiki, ujanibishaji kwa lugha nyingine unahitaji uchunguzi. Kazi ya baadaye inapaswa kupanua mfumo huu kwa lugha nyingine—k.m., aina za Kifaransa, Kiarabu, Kihispania—na vikoa vingine vya maudhui hatarishi kama vile kuvunja vizuizi, uchopekaji vidokezo hadaifu, na utengenezaji wa msimbo pinzani, ambapo tofauti za lahaja zinaweza kufichua udhaifu kwa namna sawa.

p10-01.png

Kielelezo 4: Madhara yasiyolingana katika taratibu za tathmini. ∆FPR (kijani, utiaji-alama kupita kiasi) na ∆FNR (nyekundu, ulinzi duni) ikilinganishwa na msingi wa SAE. Nukta kubwa zinaonyesha wastani wa miundo mbalimbali; nukta ndogo zinaonyesha miundo binafsi. Maeneo yenye kivuli yanaonyesha vipindi vya kujiamini vya 95% katika lahaja 50. Uchanganuzi wa kila muundo katika Kielelezo 5.

Tathmini Zero-Shot Tathmini ya zero-shot ilitumia kiolezo kimoja cha ingizo; utendaji unaweza kutofautiana na mikakati mbadala au ujifunzaji katika muktadha wa few-shot. Hata hivyo, ruwaza zilizoonekana—viwango vya juu vya kujizuia (58–98%) na kushindwa kwa janga katika modeli ndogo—zinaakisi vikwazo vya kimsingi vya ufuataji-maagizo kwenye ingizo za lahaja badala ya unyeti wa ingizo pekee. Kazi ya baadaye inapaswa kuchunguza ujifunzaji katika muktadha wa mifano michache, uboreshaji wa ingizo, na utengenezaji wa lahaja unaoendeshwa na LLM ili kubainisha zaidi aina hizi za kushindwa.

## Taarifa ya Maadili

Matumizi yaliyokusudiwa na uwezekano wa matumizi mabaya. Utafiti huu unalenga kuboresha usawa wa ugunduzi wa taarifa potofu katika jamii za lugha mbalimbali. Ingawa D-CUBE imeundwa kutathmini na kuboresha uthabiti wa kigunduzi, tunatambua uwezekano wa matumizi mabaya: wapinzani wanaweza kutumia udhaifu uliogunduliwa kuunda taarifa potofu mahususi za lahaja zinazokwepa ugunduzi. Ili kupunguza hatari hii, tunatoa kigezo cha DIA-HARM, kikijumuisha korasi ya D-CUBE, zana za uthibitisho za D-PURIFY, na msimbo wa tathmini na checkpoints za modeli, lakini tunashikilia mstari wa utengenezaji wa kishindani. Tunawahimiza watafiti kutumia rasilimali hizi kwa madhumuni ya kujihami pekee.

Athari kwa Jamii. Matokeo yetu yanafichua kuwa mifumo ya sasa ya ugunduzi inaweza kuwaweka katika hali duni wazungumzaji wa aina zisizo sanifu za Kiingereza, jambo linaloweza kusababisha mfichuo wa juu kwa taarifa potofu zisizogunduliwa au, kinyume chake, viwango vya juu vya chanya hadaifu vinavyotia alama maudhui halali ya lahaja kwa njia isiyo na uwiano kuwa ya kutiliwa shaka. Athari kama hizo zinaweza kuwa mbaya katika mazingira yenye uhaba wa rasilimali na miongoni mwa idadi ya watu walio pembezoni ambao hubeba mzigo usio na uwiano wa uenezaji wa taarifa potofu (mau; Lucas et al., 2024b). Tunatumai kazi hii itachochea uundaji wa mifumo ya NLP yenye usawa zaidi na kuwahimiza watendaji kufanya ukaguzi wa lahaja kabla ya usambazaji.

Mazingatio ya Data. D-CUBE imetokana na seti za data za upotoshaji zilizopo hadharani (GossipCop, PolitiFact, CoAID) zilizobadilishwa kwa kutumia mfumo wa programu huria wa Multi-VALUE. Hakuna taarifa binafsi zinazotambulika zinazokusanywa au kuzalishwa. Mabadiliko ya lahaja ni makadirio yanayotegemea kanuni ambayo hayahusishi washiriki. Tunatambua kuwa uundaji wa kikompyuta wa lahaja una hatari ya kuimarisha dhana potofu za kiisimu; orodha yetu ya vipengele inatokana na usomi wa kiisimu uliopitiwa na wenzao (eWAVE) ili kupunguza wasiwasi huu.

Athari pana. Upotoshaji unalenga kwa kiasi kikubwa jamii zilizotengwa ambao mara nyingi huzungumza aina za lugha zisizo sanifu. Kwa kukadiria tofauti za utambuzi wa lahaja, tunalenga kuarifu mijadala ya sera kuhusu usawa wa udhibiti wa maudhui na kuhimiza watoa huduma za majukwaa kukagua mifumo yao katika demografia za kiisimu.

## Shukrani

Kazi hii iliungwa mkono kwa sehemu na tuzo za U.S. NSF #2114824 na #2438810. Baadhi ya matokeo ya majaribio yalipatikana kwa kutumia rasilimali za kikokotozi zilizotolewa na CloudBank, zikiungwa mkono kupitia tuzo ya U.S. NAIRR #240336.

TAARIFA YA USAMBAZAJI A. Imeidhinishwa kwa kutolewa kwa umma. Usambazaji hauna kikomo. Nyenzo hii inategemea kazi inayoungwa mkono na Idara ya Jeshi la Anga chini ya Mkataba wa Jeshi la Anga Na. FA8702-15-D-0001 au FA8702-25-D-B002. Maoni yoyote, matokeo, hitimisho au mapendekezo yaliyotolewa katika nyenzo hii ni ya mwandishi/waandishi na si lazima yaakisi maoni ya Idara ya Jeshi la Anga. © 2025 Massachusetts Institute of Technology. Imewasilishwa kwa Serikali ya Marekani ikiwa na Haki Zisizo na Kikomo, kama inavyofafanuliwa katika DFARS Sehemu ya 252.227-7013 au 7014 (Februari 2014). Bila kujali notisi yoyote ya hakimiliki, haki za Serikali ya Marekani katika kazi hii zinafafanuliwa na DFARS 252.227-7013 au DFARS 252.227-7014 kama ilivyoelezwa kwa kina hapo juu. Matumizi ya kazi hii isipokuwa kama yalivyoidhinishwa mahususi na Serikali ya Marekani yanaweza kukiuka hakimiliki zozote zilizopo katika kazi hii.

## Maelezo

1 https://jsl5710.github.io/dia-harm

2 https://docs.python.org/3/library/difflib.html

## Marejeo

Abdullah Marish Ali, Fuad A Ghaleb, Bander Ali Saleh Al-Rimy, Fawaz Jaber Alsolami, and Asif Irshad Khan. 2022. Deep ensemble fake news detection model using sequential deep learning technique. Sensors, 22(18):6970.

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. 2018. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2890–2896, Brussels, Belgium. Association for Computational Linguistics.

Nida Aslam, Irfan Ullah Khan, Farah Salem Alotaibi, Lama Abdulaziz Aldaej, and Asma Khaled Aldubaikil. 2021. Fake detect: A deep learning ensemble model for fake news detection. Complexity, 2021:1–8.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Su Lin Blodgett and Jacob Eisenstein. 2016. Demographic dialectal variation in social media: A case study of African-American English. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1119–1130, Austin, Texas. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. Preprint, arXiv:2006.00885.

Limeng Cui, Haeseung Seo, Maryam Tabar, Fenglong Ma, Suhang Wang, and Dongwon Lee. 2020. DETERRENT: Knowledge guided graph attention network for detecting healthcare misinformation. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 492–502, New York, NY, USA. Association for Computing Machinery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal, Orevaoghene Ahia, Aarohi Srivastava, Kabir Ahuja, David Chiang, Yulia Tsvetkov, and Antonios Anastasopoulos. 2024. DIALECTBENCH: An NLP benchmark for dialects, varieties, and closely-related languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14412–14454, Bangkok, Thailand. Association for Computational Linguistics.

Jiawei Gu, Xuhui Jiang, Zhichao Shi, Hexiang Tan, Xuehao Zhai, Chengjin Xu, Wei Li, Yinghan Shen, Shengjie Ma, Honghao Liu, and 1 others. 2024. A survey on llm-as-a-judge. The Innovation.

Benjamin D. Horne, Jeppe Nørregaard, and Sibel Adalı. 2019. Robust fake news detection over time and attack. ACM Transactions on Intelligent Systems and Technology, 11(1).

Nirosh Jayakody, Azeem Mohammad, and Malka N Halgamuge. 2022. Fake news detection using a decentralized deep learning model and federated learning. In IECON 2022 – 48th Annual Conference of the IEEE Industrial Electronics Society, pages 1–6. IEEE.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. 2020. Is BERT really robust? a strong baseline for natural language attack on text classification and entailment. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 34, pages 8018–8025. Association for the Advancement of Artificial Intelligence.

Aditya Joshi, Raj Dabre, Diptesh Kanojia, Zhuang Li, Haolan Zhan, Gholamreza Haffari, and Doris Dippold. 2025. Natural language processing for dialects of a language: A survey. ACM Computing Surveys, 57(6):1–37.

Anjali Kantharuban, Ivan Vulić, and Anna Korhonen. 2023. Quantifying the dialect gap and its correlates across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 7226–7245, Singapore. Association for Computational Linguistics.

Vijay Keswani and L Elisa Celis. 2021. Dialect diversity in text summarization on twitter. In Proceedings of the web conference 2021, pages 3802–3814.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret, editors. 2020a. eWAVE.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret. 2020b. eWAVE: The electronic world atlas of varieties of English. In The Handbook of English Linguistics, pages 613–635. John Wiley & Sons.

Yichuan Li, Bohan Jiang, Kai Shu, and Huan Liu. 2020. Mm-covid: A multilingual and multimodal data repository for combating covid-19 disinformation. Preprint, arXiv:2011.04088.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Hanmeng Liu, Ruoxi Ning, Zhiyang Teng, Jian Liu, Qiji Zhou, and Yue Zhang. 2023. Evaluating the logical reasoning ability of ChatGPT and GPT-4. arXiv preprint arXiv:2304.03439.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint arXiv:1907.11692.

Jason Lucas, John Chen, Ali Al-Lawati, Mahjabin Nahar, and Mahnoosh Mehrabani. 2025. Chain-of-interactions: Multi-step iterative ICL framework for abstractive task-oriented dialogue summarization of conversational AI interactions. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 3560–3599, Suzhou, China. Association for Computational Linguistics.

Jason Lucas, Adaku Uchendu, Michiharu Yamashita, Jooyoung Lee, Shaurya Rohatgi, and Dongwon Lee. 2023. Fighting fire with fire: The dual role of LLMs in crafting and detecting elusive disinformation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14279–14305, Singapore. Association for Computational Linguistics.

Jason S. Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024a. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jason S Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024b. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jing Ma, Wei Gao, and Kam-Fai Wong. 2017. Detect rumors in microblog posts using propagation structure via kernel learning. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 708–717, Vancouver, Canada. Association for Computational Linguistics.

Barani Maung Maung, Keegan McBride, Jason S. Lucas, Maryam Tabar, and Dongwon Lee. 2024. Generative ai disproportionately harms long tail users. Computer, 57(11):82–85.

Joel Mire, Zubin Trivadi Aysola, Daniel Chechelnitsky, Nicholas Deas, Chrysoula Zerva, and Maarten Sap. 2025. Rejected dialects: Biases against african american language in reward models. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 7468–7487.

Van-Hoang Nguyen, Kazunari Sugiyama, Preslav Nakov, and Min-Yen Kan. 2020. FANG: Leveraging social context for fake news detection using graph representation. In Proceedings of the 29th ACM International Conference on Information & Knowledge Management, CIKM '20, pages 1165–1174, New York, NY, USA. Association for Computing Machinery.

Ebuka Okpala, Long Cheng, Nicodemus Mbwambo, and Feng Luo. 2022. Aaebert: Debiasing bert-based hate speech detection models via adversarial learning. In 2022 21st IEEE International Conference on Machine Learning and Applications (ICMLA), pages 1606–1612. IEEE.

Aidan Peppin, Julia Kreutzer, Alice Schoenauer Sebag, Kelly Marchisio, Beyza Ermis, John Dang, Samuel Cahyawijaya, Shivalika Singh, Seraphina GoldfarbTarrant, Viraat Aryabumi, and 1 others. 2025. The multilingual divide and its impact on global ai safety. arXiv preprint arXiv:2505.21344.

Matúš Pikuliak, Ivan Srba, Robert Moro, Timo Hromadka, Timotej Smoleň, Martin Melišek, Ivan Vykopal, Jakub Simko, Juraj Podroužek, and Maria Bielikova. 2023. Multilingual previously fact-checked claim retrieval. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 16477–16500, Singapore. Association for Computational Linguistics.

Chengwei Qin, Aston Zhang, Zhuosheng Zhang, Jiaao Chen, Michihiro Yasunaga, and Diyi Yang. 2023. Is ChatGPT a general-purpose natural language processing task solver? arXiv preprint arXiv:2302.06476.

Maarten Sap, Dallas Card, Saadia Gabriel, Yejin Choi, and Noah A. Smith. 2019. The risk of racial bias in hate speech detection. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1668–1678, Florence, Italy. Association for Computational Linguistics.

Kevin Scannell. 2020. Universal Dependencies for Manx Gaelic. In Proceedings of the Fourth Workshop on Universal Dependencies (UDW 2020), pages 152–157, Barcelona, Spain (Online). Association for Computational Linguistics.

Qiang Sheng, Juan Cao, H. Russell Bernard, Kai Shu, Jintao Li, and Huan Liu. 2022. Characterizing multi-domain false news and underlying user effects on Chinese Weibo. Information Processing & Management, 59(4):102959.

Kai Shu, Limeng Cui, Suhang Wang, Dongwon Lee, and Huan Liu. 2019. dEFEND: Explainable fake news detection. In Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '19, pages 395–405, New York, NY, USA. Association for Computing Machinery.

Kai Shu, Deepak Mahudeswaran, Suhang Wang, Dongwon Lee, and Huan Liu. 2020. Fakenewsnet: A data repository with news content, social context, and spatiotemporal information for studying fake news on social media. Big Data, 8(3):171–188.

Cagri Toraman, Oguzhan Ozcelik, Furkan Sahinuc, and Fazli Can. 2024. MiDe22: An annotated multi-event tweet dataset for misinformation detection. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11283–11295, Torino, Italia. ELRA and ICCL.

Bibek Upadhayay and Vahid Behzadan. 2022. Hybrid deep learning model for fake news detection in social networks (student abstract). In Proceedings of the AAAI Conference on Artificial Intelligence, volume 36, pages 13067–13068.

William Yang Wang. 2017. "liar, liar pants on fire": A new benchmark dataset for fake news detection. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 422–426, Vancouver, Canada. Association for Computational Linguistics.

Weizhe Yuan, Graham Neubig, and Pengfei Liu. 2021. BARTscore: Evaluating generated text as text generation. In Advances in Neural Information Processing Systems, volume 34, pages 27263–27277. Curran Associates, Inc.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending against neural fake news. In Advances in Neural Information Processing Systems, volume 32.

Yuheng Zha, Yichi Yang, Ruichen Li, and Zhiting Hu. 2023. AlignScore: Evaluating factual consistency with a unified alignment function. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 11328–11348, Toronto, Canada. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTscore: Evaluating text generation with BERT. In International Conference on Learning Representations.

Jiawei Zhou, Yixuan Zhang, Qianni Luo, Andrea G Parker, and Munmun De Choudhury. 2023. Synthetic lies: Understanding AI-generated misinformation and evaluating algorithmic and human solutions. In Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems, CHI '23, New York, NY, USA. Association for Computing Machinery.

Runtao Zhou, Guangya Wan, Saadia Gabriel, Sheng Li, Alexander J Gates, Maarten Sap, and Thomas Hartvigsen. 2025. Disparities in llm reasoning accuracy and explanations: A case study on african american english. arXiv preprint arXiv:2503.04099.

Caleb Ziems, Jiaao Chen, Camille Harris, Jessica Anderson, and Diyi Yang. 2022. VALUE: Understanding dialect disparity in NLU. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3701–3720, Dublin, Ireland. Association for Computational Linguistics.

Caleb Ziems, William Held, Jingfeng Yang, Jwala Dhamala, Rahul Gupta, and Diyi Yang. 2023. Multi-VALUE: A framework for cross-dialectal English NLP. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 744–768, Toronto, Canada. Association for Computational Linguistics.

## A Vipimo vya Ubora na Vizingiti

Tunatathmini ubora wa mabadiliko ya lahaja kwa kutumia vipimo vya kawaida vya tathmini ya kiotomatiki na kipimo kipya cha Usahihi wa Kipengele. Jedwali la 11 linatoa maelezo ya kina ya kila kipimo na tafsiri yake kwa ajili ya tathmini ya mabadiliko ya lahaja.

Kuhesabu Usahihi wa Vipengele. Usahihi wa Kipengele unachanganya LLM-kama-Jaji na urejeshaji wa moja kwa moja kutoka kwa hifadhidata tuli ya eWAVE. Mfumo wa utekelezaji hufanya kazi kama ifuatavyo: (1) LLM hutambua mabadiliko yote kati ya maandishi asilia na yaliyobadilishwa; (2) LLM huthibitisha kila badiliko dhidi ya vipengele 235 vya eWAVE; (3) LLM hukagua ufaafu wa lahaja kwa kutumia viwango vya uthibitisho A/B/C/D vya eWAVE; (4) LLM huashiria makosa ya semantiki. Tunahesabu vipimo viwili vya usahihi:

p14-01.png

p14-02.png

ambapo Usahihi wa eWAVE hupima kama vipengele vilivyotambuliwa vipo katika lahaja yoyote, na Usahihi wa Lahaja hupima kama vipengele ni sahihi kwa lahaja lengwa hasa.

Viwango vya Uthibitisho vya eWAVE. Viwango vya A/B/C/D kutoka eWAVE vinaonyesha jinsi kipengele kilivyo bainifu kwa lahaja fulani:

Vizingiti vya Uchujaji. Jedwali la 13 linatoa vizingiti kamili vya kuchuja pamoja na mantiki na viwango vya kufaulu.

## B Orodha ya Lahaja

D-CUBE inashughulikia lahaja 50 za Kiingereza zilizotokana na Electronic World Atlas of Varieties of English (eWAVE). Jedwali la 14 linawasilisha orodha kamili iliyopangwa kulingana na eneo la kijiografia.

## C Vipengele vya Kiisimu vya Multi-VALUE

Multi-VALUE inatekeleza kanuni 189 za mabadiliko ya kimofosintaksia zilizopangwa katika kategoria 12 za kisarufi zilizotokana na eWAVE. Jedwali la 15 linatoa muhtasari wa kategoria na vipengele mwakilishi.

## D Vipimo vya Ubora kwa Kila Lahaja

Jedwali la 16 linawasilisha viwango kamili vya kufaulu kwa lahaja zote 50 baada ya uchujaji wa D-PURIFY.

Majedwali ya 17 na 18 yanawasilisha vipimo kamili vya ubora kwa kila lahaja kwa maudhui yaliyoandikwa na binadamu na yaliyozalishwa na AI mtawalia.

## E Mifano ya Uthibitishaji wa D-PURIFY

Tunatoa mifano inayoonyesha kwamba uchujaji wa D-PURIFY unatambua kwa usahihi ubora wa mageuzi katika wigo mzima wa DiffLib. Mifano hii kutoka Kiingereza cha Newfoundland inaonyesha jinsi vipimo vya kiotomatiki vinavyonasa tofauti za kimaana za lahaja.

## E.1 DiffLib = 1.0 (Hakuna Mageuzi)

Wakati DiffLib inapokuwa sawa na 1.0, maandishi hayajabadilishwa kabisa—hakuna vipengele vya lahaja vilivyotumika. D-PURIFY inachuja kwa usahihi sampuli hizi kwani hazitoi tofauti za lahaja kwa ajili ya tathmini.

p15-01.png

Jedwali la 11: Maelezo ya vipimo vya ubora na tafsiri zake kwa ajili ya tathmini ya mageuzi ya lahaja.

p15-02.png

Jedwali la 12: Ukadiriaji wa uthibitisho wa eWAVE na tafsiri yake kwa ajili ya ukokotoaji wa Usahihi wa Kipengele.

p15-03.png

Jedwali 19: Mifano ambapo hakuna mabadiliko ya lahaja yaliyotokea (DiffLib = 1.0). Sampuli hizi huchujwa kwa usahihi na D-PURIFY.

## E.2 DiffLib ≈ 0.5-0.7 (Mabadiliko ya Wastani)

Alama za wastani za DiffLib zinaonyesha mabadiliko yaliyosawazishwa ambayo huanzisha vipengele vya lahaja huku yakihifadhi muundo na maana kwa ujumla.

p15-04.png

Jedwali 20: Mabadiliko ya wastani (DiffLib 0.5–0.7) yanayoonyesha utumiaji wa vipengele vya lahaja uliosawazishwa.

## E.3 DiffLib < 0.3 (Mabadiliko Makubwa)

Alama za chini za DiffLib zinaonyesha urekebishaji mkubwa wa kimofosintaksia. Ingawa haya huhifadhi maudhui ya semantiki, mabadiliko makubwa ya juujuu yanaweza kutoa changamoto kwa vipimo vya tathmini vilivyofunzwa kwa SAE.

p15-05.png

Jedwali 21: Mabadiliko makubwa (DiffLib < 0.3) yenye urekebishaji mkubwa wa kimofosintaksia.

## E.4 Vipengele vya Lahaja Vilivyobainika

Jedwali la 22 linafupisha vipengele vya Kiingereza cha Newfoundland vilivyorekodiwa na eWAVE vilivyobainika katika mifano iliyobadilishwa, ikionyesha kwamba Multi-VALUE hutumia mifumo halisi ya kiisimu.

p16-01.png

Jedwali la 13: Vizingiti vya uchujaji vya D-PURIFY pamoja na viwango vya upitishaji na upotevu wa sampuli limbikizi. Vizingiti vya ulegevu huhifadhi utofauti wa lahaja.

p16-02.png

Jedwali la 22: Vipengele vya Kiingereza cha Newfoundland vilivyorekodiwa na eWAVE vilivyobainika katika sampuli zilizobadilishwa, ikithibitisha uhalisi wa kiisimu wa Multi-VALUE.

Mifano hii inaonyesha kwamba vipimo otomatiki vya D-PURIFY hutofautisha kwa ufanisi kati ya (1) sampuli zisizobadilishwa zinazohitaji uchujaji, (2) mabadiliko ya wastani yenye utumiaji wa vipengele uliosawazishwa, na (3) mabadiliko makubwa yanayohifadhi maana licha ya mabadiliko makubwa ya juu-juu. Vipengele vilivyobainika vinalingana na nyaraka za eWAVE, ikithibitisha uhalali wa kiisimu wa Multi-VALUE.

## F Uchunguzi Kifani: Mifumo ya Uchujaji wa Lahaja Zinazokaribiana na SAE

Tunabaini mfumo usio wa kawaida katika viwango vya upitishaji vya D-PURIFY: lahaja ambazo kiisimu ziko karibu zaidi na Kiingereza Sanifu cha Marekani zinaonyesha viwango vya chini vya upitishaji kuliko aina za mbali zaidi. Sehemu hii inachunguza jambo hili kwa kutumia Kiingereza cha Chicano na Kiingereza cha Kusini-Mashariki mwa Uingereza kama tafiti kifani.

## F.1 Kitendawili cha Ukaribu wa SAE

Jedwali la 23 linalinganisha viwango vya kufaulu kati ya vikundi vya lahaja zilizo karibu na SAE na zilizo mbali na SAE.

p16-03.png

Jedwali la 23: Wastani wa viwango vya kufaulu vya D-PURIFY kulingana na ukaribu wa lahaja na SAE. Lahaja zilizo karibu na SAE zinaonyesha viwango vya chini vya kufaulu kwa utaratibu.

## F.2 Nadharia: Tofauti ndogondogo kama "Makosa"

Tunadhani kwamba vipimo vya tathmini vilivyofunzwa kwa SAE hutafsiri mkengeuko mdogo wa kimofosintaksia kama makosa badala ya sifa za lahaja. Zingatia mabadiliko yafuatayo:

## Kiingereza cha Chicano (Kiwango cha Kufaulu: 71.4%)

Original: "The vaccine has been proven safe and effective in clinical trials."

Transformed: "The vaccine has been proven safe and effective in clinical trials, you know."

Kipengele: Uingizaji wa alama za mazungumzo ("you know")

Tatizo: Mabadiliko madogo ya uso; vipimo vinaweza kuashiria kuwa ni nakala zinazofanana sana

## Kiingereza cha Kusini-Mashariki mwa Uingereza (Kiwango cha Kufaulu: 72.7%)

Original: "Scientists say the new variant spreads more quickly than previous strains."

Transformed: "Scientists say the new variant spreads more quick than previous strains."

Kipengele: Kivumishi badala ya kielezi ("quick" badala ya "quickly")

Suala: Mabadiliko ya neno moja yanaadhibiwa kama kosa la kisarufi na vipimo vya SAE

## Kiingereza cha Hong Kong (Kiwango cha Kufaulu: 99.5%)

Original: "The government announced new restrictions yesterday."

Transformed: "The government have announced new restrictions yesterday one."

Kipengele: Tofauti ya upatanifu wa kiima na kitenzi + chembe ya mwisho wa sentensi

Suala: Tofauti iliyo wazi; vipimo vinatambua kama tofauti halali

## F.3 Ushahidi kutoka kwa Usambazaji wa Vipimo

Chicano English hujikusanya karibu na 1.0 kwenye DiffLib (mabadiliko madogo), ikichochea kichujio cha mpaka wa juu (DiffLib ≤ 0.99), wakati Hong Kong English inaonyesha tofauti kubwa zaidi ya uso ambayo inapita kuchujwa. Mtindo huu unapendekeza kwamba lahaja zilizo karibu na SAE zenye vipengele vidogo huchujwa kwa kiasi kikubwa kutokana na utambuzi wa karibu-nakala badala ya masuala ya ubora.

## F.4 Athari kwa Tathmini ya Uthabiti wa Lahaja

Uchambuzi huu unafichua mvutano wa kimsingi katika ujenzi wa korasi ya lahaja:

1. Vipimo vilivyofunzwa kwa SAE husimba kanuni za kisarufi za SAE, vikichukulia mikengeuko kama makosa badala ya tofauti halali.

2. Lahaja zilizo karibu na SAE zinakabiliwa na athari kwa kiasi kikubwa kwa sababu vipengele vyao vidogo hufasiriwa kama kelele au makosa.

3. Uchujaji mkali ungeunda vigezo vyenye upendeleo wa SAE kwa kutenga kwa utaratibu aina zilizo karibu zaidi na SAE.

Vizingiti vyetu vya upole huhifadhi wigo kamili wa tofauti za lahaja, hivyo kuwezesha tathmini ya uthabiti wa kigunduzi katika aina zote za lahaja zilizo karibu na SAE na zilizo mbali na SAE. Chaguo hili la muundo lenyewe ni mchango wa kimbinu: vigezo vya lahaja vya siku zijazo vinapaswa kuzingatia upendeleo wa vipimo wakati wa kuweka vizingiti vya ubora.

## F.5 Uchambuzi wa Ufunikaji wa Vipengele

Jedwali la 24 linawasilisha viwango vya utambuzi wa vipengele katika seti ya data nzima.

p17-01.png

Jedwali la 24: Viwango vya utambuzi wa vipengele kabla na baada ya uchujaji wa D-PURIFY. Uhifadhi unaboresha ufunikaji wa vipengele kidogo, ikionyesha kuwa sampuli zilizochujwa zilikuwa na vipengele vichache halali vya lahaja.

Uchunguzi huu wa kifani unaonyesha kuwa viwango vya kufaulu vya D-PURIFY vinaakisi upendeleo wa vipimo badala ya ubora wa mageuzi, hivyo kuunga mkono uamuzi wetu wa kutumia vizingiti vya upole vinavyohifadhi utofauti wa lahaja katika wigo mzima wa umbali wa SAE.

## G Maelezo ya Utekelezaji

Kiambatisho hiki kinatoa usanidi wa mafunzo, rasilimali za kikompyuta, na vigezo vya juu kwa ajili ya uzalishaji tena.

Mgawanyo wa Data. Tunatumia mgawanyo wa kitabaka katika majaribio yote, tukigawanya kwa lebo, aina ya maudhui (binadamu/AI), na seti ya data chanzi. Mgawanyo wa mafunzo/uthibitishaji/majaribio hufuata uwiano wa 80/10/10, huku vitambulisho vya UUID vya sampuli za majaribio vinavyofanana vikitumika katika tathmini za msingi za SAE na za lahaja ili kuhakikisha ulinganifu wa haki.

Usanidi wa Uboreshaji Visimbaji vyote vya Transformer vinaboreshwa kwa kutumia kiboreshaji cha AdamW chenye kiwango cha kujifunza 2 × 10⁻⁵, ukubwa wa kundi 16, na usimamishaji wa mapema kwa subira ya vipindi 3 vya mafunzo kulingana na F1 ya uthibitishaji. Urefu wa juu wa mfuatano umewekwa kuwa vipashio msingi 512. Mifano ya kimapokeo ya kujifunza kwa kina (BiGRU, TextCNN, dEFEND) hutumia vigezo vyao vya juu vilivyochapishwa awali kwa kiwango cha kujifunza 1 × 10⁻³.

Udokezaji Bila Mfano. Kwa tathmini ya zero-shot, tunatumia kiolezo kifuatacho cha ingizo:

p17-02.png

Jotoridi imewekwa kuwa 0 kwa matokeo yasiyobadilika. Modeli zinazorejesha majibu nje ya {"real", "fake"} zinawekwa alama kama kujiepusha na kutengwa kwenye ukokotoaji wa F1 lakini zinahesabiwa kwenye uchanganuzi wa kiwango cha kujiepusha.

## Mifumo ya Tathmini.

SQ1 (Isiyoonekana): Funza kwenye SAE, jaribu kwenye msingi wa SAE na vibadala 50 vya lahaja. Matukio matatu: Binadamu-pekee, AI-pekee, Binadamu+AI (Zote Mbili).

SQ2 (Imeonekana): Vibadala viwili—Lahaja-pekee: chukua lahaja moja × aina moja ya maudhui kwa kila UUID kutoka safu zilizobadilishwa; SAE+Lahaja: chukua kutoka safu zote ikijumuisha SAE.

SQ3 (Kivuka-lahaja): Funza kwenye lahaja moja, jaribu kwenye lahaja 49 nyingine. Jumla: jozi 2,450 za mafunzo-mtihani kwa kila modeli (50 × 49).

SQ4 (Usanifu): Linganisha Transformer zilizoboreshwa, DL za jadi zilizoboreshwa, na visimbuzi vya zero-shot kwenye seti za mtihani zinazofanana.

Rasilimali za Kikompyuta. Majaribio yalifanywa kwenye GPU za NVIDIA A100 80GB. Uboreshaji wa kila kisimbaji cha Transformer unahitaji takriban saa 2–4 kwa kila hali ya mafunzo. Tathmini ya zero-shot ya lahaja zote 50 inahitaji takriban saa 8–12 kwa kila modeli kutegemea kasi ya makisio. Mfumo mzima wa majaribio, ukijumuisha tathmini zote za SQ1–SQ4 kwenye modeli 16, ulihitaji takriban saa 1,200 za GPU.

## H SQ1: Matokeo Kamili kwa Kila Lahaja

Jedwali la 25, 26, na 27 linawasilisha alama za F1 kwa lahaja zote 50 katika hali tatu za maudhui (Binadamu, AI, Zote), zikiwa zimepangwa kwa kanda za kijiografia. Modeli hufunzwa kwenye maudhui ya SAE pekee na kutathminiwa kwenye vibadala vya lahaja ambavyo havijawahi kukutana navyo wakati wa mafunzo.

## I SQ2: Uchambuzi wa Mfumo wa Mafunzo

Jedwali la 28 linatoa matokeo ya kina kwa kila lahaja yakilinganisha mifumo mitatu ya mafunzo katika lahaja zote 50 kwa kikundi kiwakilishi cha modeli.

p18-01.png

Jedwali la 28: SQ2: Athari ya mfumo wa mafunzo kwa kategoria ya modeli. Thamani zinaonyesha wastani wa F1 (%) katika lahaja 50 na mkengeuko wa kawaida kwenye mabano.

†Mafunzo ya awali ya lugha nyingi. § Kushindwa kwa janga (wastani wa F1 < 90%). Mkengeuko wa kawaida uliopimwa katika lahaja 50.

## Uchunguzi Muhimu.

Urejeshaji wa Transformer: RoBERTa-Large hurejea kutoka 87.3% (Isiyoonekana) hadi 97.1% (Lahaja-Pekee), ikionyesha kwamba kushindwa kwa janga kunaweza kupunguzwa kupitia data zoezi za lahaja.

Kushindwa kudumu kwa XLM-R: XLM-RoBERTa hushindwa katika mifumo yote (kiwango cha juu 85.4%), ikipendekeza unyeti wa kimsingi wa usanifu kwa tofauti za lahaja ambao hauwezi kushughulikiwa kwa mafunzo pekee.

Uharibifu wa DL ya Kijadi: BiGRU, TextCNN, na dEFEND zinaonyesha kushuka kwa utendaji kwa 4–7% zinapofunzwa bila nanga ya SAE, ikionyesha usanifu huu hunufaika kutokana na Kiingereza sanifu kama ishara ya urekebishaji.

Uthabiti wa lugha nyingi: mDeBERTa na mBERT hudumisha utendaji thabiti (±0.2%) katika mifumo yote, ikipendekeza mafunzo ya awali ya lugha nyingi hutoa ustahimilivu wa asili wa lahaja.

## J SQ3: Matrix ya Uhamishaji Baina ya Lahaja

## J.1 Matriki Kamili ya Uhamisho 50×50

Jedwali 29 linaonyesha matriksi kamili ya uhamishaji wa lahaja mbalimbali inayoonyesha alama za F1 wakati wa mafunzo kwenye lahaja moja (safu) na upimaji kwenye nyingine (nguzo). Matriki hii inawakilisha jozi 2,450 za kipekee za mafunzo-mtihani zilizotathminiwa kwa kutumia mDeBERTa.

p19-01.png

Jedwali la 14: Orodha kamili ya lahaja 50 za Kiingereza katika D-CUBE kutoka kwa mageuzi ya Multi-VALUE (Ziems et al., 2023) iliyopangwa kwa eneo la kijiografia. # Feat. = idadi ya vipengele vilivyotekelezwa; % Feat. = uwiano wa vipengele vya eWAVE vilivyoorodheshwa vya lahaja vilivyotekelezwa; # Val. = idadi ya vipengele vilivyothibitishwa; % Val. = uwiano uliothibitishwa; # Total = sampuli baada ya uchakataji wa awali; # Pass = sampuli zinazopita vizingiti vya ubora; % Pass = kiwango cha kupita. Vizingiti vya ubora: BERTScore > 0.50, BARTScore ≥ -7.5, METEOR ≥ 0.40, ROUGE-L ∈ (0.01, 1.0), DiffLib ∈ [0.01, 0.99], BLEU > 0.01. Lahaja zote zinafikia ≥80% ya utekelezaji wa vipengele na >51% ya uthibitishaji.

p20-01.png

Jedwali la 15: Kategoria za kisarufi za Multi-VALUE na vipengele vya uwakilishi vilivyotokana na eWAVE.

p20-02.png

Jedwali la 16: Viwango kamili vya kupita vya D-PURIFY kwa lahaja zote 50, zilizopangwa kwa kiwango cha kupita. Lahaja zinazokaribiana na SAE zinajikusanya chini, zikipendekeza upendeleo wa metriki dhidi ya mikengeuko midogo ya kimofosintaksia.

p21-01.png

Jedwali la 17: Metriki za ubora kwa kila lahaja kwa maudhui yaliyoandikwa na binadamu. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Usahihi wa Kipengele.

p22-01.png

Jedwali la 18: Metriki za ubora kwa kila lahaja kwa maudhui yaliyozalishwa na AI. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Usahihi wa Kipengele.

p23-01.png

Jedwali la 25: Maudhui ya Binadamu ya SQ1: F1 (%) kwa lahaja na eneo. Modeli zilizofunzwa kwa maudhui ya binadamu ya SAE pekee. ∆ = Wastani wa Lahaja − msingi wa SAE.

p24-01.png

Jedwali la 26: Maudhui ya AI ya SQ1: F1 (%) kwa lahaja na eneo. Modeli zilizofunzwa kwa maudhui ya AI ya SAE pekee. Maudhui ya AI yanaonyesha utendaji wa juu kwa usawa na tofauti ndogo.

Kumbuka: Maudhui ya AI yanaonyesha utendaji wa juu kwa usawa katika lahaja zote na tofauti ndogo (masafa 0.3–0.4%), ikionyesha kwamba vizalia vya AI vinahifadhiwa kupitia mabadiliko ya lahaja.

p25-01.png

Jedwali 27: SQ1 Maudhui Yote (Binadamu+AI): F1 (%) kwa lahaja na eneo. Modeli zilizofunzwa kwa maudhui mchanganyiko ya SAE. §Kushindwa kwa janga (F1 < 70%).

§ Kushindwa kwa janga: RoBERTa-Large (wastani 67.3%, ∆ = -20.0) na XLM-RoBERTa (wastani 30.2%, ∆ = -33.1) zinaonyesha uharibifu mkubwa kwenye maudhui mchanganyiko ya binadamu-AI zinapofunzwa kwa SAE pekee. Mifumo yote mingine inabaki na utendaji thabiti (|∆| < 3%).

p26-01.png

Jedwali 29: RQ2: Matriki ya Uhamishaji wa Lahaja Mbalimbali (F1 %). Safu = lahaja ya mafunzo; Safu wima = lahaja ya jaribio. Ulalo (-) = lahaja sawa. Bora: SE→Nfld (99.51%); Mbaya: Cam→Pak (79.4%).

p27-01.png

Jedwali 30: SQ3: Takwimu za uhamishaji wa lahaja mbalimbali (mDeBERTa).

## J.2 Muhtasari wa Takwimu za Uhamishaji

Jedwali 30 linatoa takwimu za jumla kutoka kwa matriki ya uhamishaji wa lahaja mbalimbali.

## K SQ4: Matokeo Kamili ya Zero-Shot

Jedwali la 31 linawasilisha alama za F1 kwa miundo yote sita ya dekoda ya zero-shot katika lahaja 50, zikipangwa kwa eneo la kijiografia.

## K.1 Uchambuzi wa Kujizuia kwa Zero-Shot

Jedwali la 32 linachambua viwango vya kujizuia (majibu nje ya lebo halali) kwa miundo ya zero-shot.

p27-02.png

Abst. = kiwango cha kujiepusha; Prec. = ushabaha juu ya majibu halali; Rec. = kumbuko tambuzi ikizingatia kujiepusha Kujizuia kwa juu katika modeli za Qwen na Llama-3.2 kunapendekeza udhaifu wa kufuata maelekezo kwenye pembejeo za lahaja.

Jedwali la 32: Uchambuzi wa kutoshiriki kwa modeli za zero-shot.

## Uchambuzi wa Njia za Kushindwa.

Llama-3.2-1B: Kutoshiriki karibu kabisa (98%) huku majibu kwa kawaida yakiwa ni maelezo marefu badala ya lebo za jozi, ikionyesha kushindwa kimsingi kufuata maagizo kwenye pembejeo za lahaja.

Qwen3-8B/4B: Kutoshiriki kwa kiwango cha juu (58–64%) huku majibu mara nyingi yakijumuisha vishazi vya kusitasita ("Siwezi kubainisha...") au maombi ya muktadha wa ziada, ikipendekeza kuwa modeli zinaona maandishi ya lahaja kuwa na utata.

Mistral-7B: Kutoshiriki kwa kiwango cha chini kabisa (2%) na F1 ya juu zaidi (78.3%), ikionyesha ufuataji wa maagizo imara zaidi katika lahaja mbalimbali.

Ruwaza za kikanda: Modeli zote za zero-shot zinaonyesha utendaji wa juu zaidi kwenye lahaja zilizo karibu na SAE (Chicano, SE England, Channel Islands) na wa chini zaidi kwenye aina zenye vipengele vingi (Pure Fiji, Aboriginal, Jamaican).

## L Majadiliano Yaliyopanuliwa na Athari za Usambazaji

Kiambatisho hiki kinapanua majadiliano katika §7, kikitoa athari za kina za usambazaji, uchambuzi wa mifumo, na mapendekezo yanayoweza kutekelezeka.

## L.1 Athari za Usambazaji

Matokeo yetu yana athari kadhaa kwa usambazaji wa mifumo ya kugundua taarifa potofu katika idadi ya watu wenye utofauti wa lugha:

Udhaifu wa Maudhui ya Binadamu. Kushuka kwa F1 kwa asilimia 1.5–3.6 mara kwa mara kwenye maudhui ya lahaja yaliyoandikwa na binadamu kunapendekeza kwamba mifumo ya utambuzi inaweza kuathiri vibaya kwa utaratibu jamii zinazotumia aina zisizo sanifu za Kiingereza. Tofauti hii inaweza kujidhihirisha kama viwango vya juu vya hasi hadaifu kwa taarifa potofu zinazolenga jamii hizi.

Uchaguzi wa Muundo. Visimbaji vya Transformer vilivyorekebishwa kwa mafunzo maalum, hasa vile vilivyo na mafunzo ya awali ya lugha nyingi (mDeBERTa, mBERT), vinaonyesha uthabiti bora wa lahaja ikilinganishwa na LLM za zero-shot. Mashirika yanayosambaza mifumo ya kugundua yanapaswa kuweka kipaumbele mifano iliyorekebishwa kwa mafunzo maalum badala ya mbinu za zero-shot wakati wa kuhudumia idadi ya watu wenye utofauti wa lugha.

Muundo wa data za mafunzo. Kinyume na intuisheni, kujumuisha data ya SAE katika mafunzo hakuna faida na kunaweza kudhuru ujumlishaji wa lahaja kwa modeli za Transformer. Wataalamu wanapaswa kuzingatia seti za mafunzo zenye lahaja mbalimbali bila kuwakilisha kupita kiasi aina sanifu.

Njia za Kushindwa kwa Modeli. Kushindwa kwa janga kulikozingatiwa katika RoBERTa-Large, XLM-RoBERTa-Large (kwenye maudhui mchanganyiko), na miundo midogo ya zero-shot (Llama-3.2-1B) kunasisitiza umuhimu wa tathmini kamili ya lahaja kabla ya kupelekwa. Modeli zinazofanya vizuri kwenye vigezo vya SAE zinaweza kushindwa bila kutabirika kwenye pembejeo za lahaja.

Uhamishaji Kati ya Lahaja. Matriki ya uhamishaji inaonyesha kwamba lahaja fulani (Aboriginal English, Australian Vernacular, Manx English) hutumika kama vyanzo bora vya mafunzo vyenye utendaji wa juu wa uhamishaji wa nje, huku nyingine (Orkney & Shetland, Pakistani English) zikiwa malengo yenye changamoto hasa. Asimmetria hii inapaswa kuongoza mikakati ya ukusanyaji wa data na uongezaji.

## L.2 Mapendekezo kwa Watendaji

Matokeo yetu yanatoa mapendekezo matano yanayoweza kutekelezeka kwa usambazaji wa usawa wa mifumo ya kugundua upotoshaji.

(R1) Pendelea visimbaji vya lugha nyingi. Modeli zenye mafunzo ya awali ya lugha nyingi (mDeBERTa, mBERT) mara kwa mara huonyesha uthabiti bora wa lahaja. mDeBERTa inafikia wastani wa F1 wa 97.2% katika jozi 2,450 za uhamishaji baina ya lahaja na masafa ya 2.0% pekee, ikilinganishwa na kushindwa kwa janga katika mibadala ya lugha moja (§6.3).

(R2) Tumia uboreshaji wa lahaja mbalimbali bila unanga wa SAE. Mafunzo ya lahaja pekee hurejesha kushindwa kwa janga (RoBERTa: 87.3% → 97.1%) na yanalingana au kuzidi mafunzo yaliyotia nanga kwa SAE kwa Transformer. Kujumuisha data ya SAE hakuna faida na kunaweza kusababisha mporomoko wa vipengele kuelekea mifumo ya kawaida (§6.2).

(R3) Fanya ukaguzi wa lahaja kabla ya usambazaji. Tunatoa D-CUBE na hati za tathmini ili kuwezesha upimaji wa kimfumo katika lahaja 50 kabla ya usambazaji. Mashirika yanapaswa kuweka vizingiti vya chini vya utendaji katika familia za lahaja, si tu vipimo vya jumla.

(R4) Epuka LLM za zero-shot kwa udhibiti wa maudhui. Visimbuzi vya zero-shot havifai kwa utambuzi imara wa lahaja, vikiwa na mapengo ya utendaji ya pointi 18–97 za F1 ikilinganishwa na mibadala iliyofanyiwa uboreshaji na viwango vya kujizuia kufikia 98% kwenye pembejeo za lahaja (§6.4).

(R5) Fuatilia utendaji wa lahaja kwa muda mrefu. Kufanya mafunzo upya kwenye data mpya inayotawaliwa na SAE kunaweza kurejesha upendeleo wa lahaja. Tathmini endelevu dhidi ya vigezo vya lahaja inapaswa kuunganishwa katika mifumo ya kusasisha modeli.

## L.3 Uchambuzi wa Kina wa Utaratibu

Kwa Nini Maudhui ya Kibinadamu Huharibika? Modeli za utambuzi wa habari potofu zilizoandikwa na binadamu hujifunza saini za kimtindo (k.m., ushabiki, lugha ya hisia, mifumo ya maelezo ya chanzo) zinazohusiana na ukweli katika data zoezi za SAE. Mabadiliko ya lahaja huvuruga viashiria hivi vya juujuu huku yakihifadhi maudhui ya semantiki, na kusababisha modeli kupoteza ishara ya utofautishaji. Kinyume chake, maandishi yanayotokana na AI yana vizalia vya kitakwimu (hitilafu za usambazaji wa kipashio msingi, mifumo ya kurudia) vinavyodumu kupitia mabadiliko ya lahaja yanayotegemea kanuni.

Kwa Nini RoBERTa na XLM-R Hushindwa kwa Janga? Kushindwa kwa janga kwenye maudhui mchanganyiko (-20% na −33% ∆) kunapendekeza modeli hizi hutengeneza mipaka ya maamuzi dhaifu inayochanganya vipengele vya lahaja na ishara za aina ya maudhui. Yanapowasilishwa maandishi ya lahaja yenye sampuli za binadamu na AI, mifano inaonekana kuainisha vibaya kulingana na viashiria vya lahaja badala ya viashiria vya ukweli. Hali hii ya kushindwa haionekani katika modeli za lugha nyingi, ikidokeza kwamba mafunzo ya awali kati ya lugha huzalisha uwakilishi imara zaidi wa vipengele.

Mbinu za Asimmetria ya Uhamishaji Uchunguzi kwamba baadhi ya lahaja (Scottish, Welsh) huhamisha vibaya lakini ni shabaha rahisi unadokeza kwamba aina hizi zina vipengele bainifu ambavyo (a) havijumlishi kwa lahaja nyingine lakini (b) hutambulika kwa urahisi vinapokumbana. Kinyume chake, lahaja zenye vipengele vingi kama Aboriginal English (vipengele 89) zinaweza kutoa ishara mbalimbali za mafunzo inayofunika nafasi ya vipengele ya lahaja nyingi lengwa.

Mifumo ya Kushindwa kwa Zero-Shot. Viwango vya juu vya kujizuia katika Qwen (64%) na Llama-3.2-1B (98%) vinaonyesha kwamba pembejeo za lahaja huchochea majibu ya kutokuwa na uhakika badala ya majaribio ya uainishaji. Hii inapendekeza kwamba modeli zilizorekebishwa kwa maelekezo zimejifunza matarajio yasiyo wazi kuhusu usambazaji wa maandishi ya pembejeo ambayo hayajumuishi aina zisizo za kawaida—aina ya upendeleo wa lugha uliopachikwa wakati wa mafunzo ya RLHF.

## M Uchambuzi wa Chanya Hadaifu na Hasi Hadaifu kwa Lahaja

Tunachambua mifumo ya madhara yasiyolingana katika lahaja kwa kugawanya makosa ya utambuzi kuwa chanya hadaifu (FPR, maudhui halisi yanayotambulika kama ghushi, yanayoashiria utambuzi wa kupita kiasi wa usemi halali wa kilahaja) na hasi hadaifu (FNR, maudhui ghushi yanayopuuzwa kama halisi, yanayoashiria ulinzi duni dhidi ya taarifa potofu). Kwa kila lahaja, tunakokotoa ∆FPR = FPR<sub>dialect</sub> − FPR<sub>SAE</sub> na ∆FNR = FNR<sub>dialect</sub> − FNR<sub>SAE</sub>, tukiainisha lahaja kuwa zimetambuliwa kupita kiasi wakati ∆FPR > ∆FNR na kuwa na ulinzi duni wakati ∆FNR > ∆FPR. Tunaripoti F+ (= FPR) na F- (= FNR) katika majedwali hapa chini; thamani zilizowekwa alama ya † zinakadiriwa kutoka kwa alama za F1 zilizoripotiwa na zinasubiri kukokotolewa upya.

## M.1 SQ1: Lahaja Zisizoonekana

Majedwali 34, 35, na 36 yanawasilisha F+ na F− kwa kila lahaja kwa modeli zilizofunzwa kwenye SAE pekee na kutathminiwa kwenye vibadala 50 vya lahaja katika hali tatu za maudhui. Maudhui yaliyoandikwa na binadamu (Jedwali 34) yanaonyesha mfumo wa ulinzi duni kwa kiasi kikubwa (lahaja 33/50), pamoja na ongezeko dogo la makosa katika vipimo vyote viwili (wastani ∆F+ = +0.6%, wastani ∆F- = +1.4%). Maudhui yanayozalishwa na AI (Jedwali 35) yanageuza mfumo huu kabisa: lahaja zote 50 zimetambuliwa kupita kiasi, huku mabadiliko ya lahaja yakiongeza chanya hadaifu ilhali ishara zinazozalishwa na AI zinaendelea kutambulika (∆F- = -2.7%). Maudhui mchanganyiko (Jedwali 36) yanatawaliwa na ulinzi duni wa kiwango cha janga katika RoBERTa na XLM-R, ambao hukosa 27–29% zaidi ya taarifa potofu kwenye maudhui ya lahaja kuliko kwenye SAE, na kufanya lahaja zote 50 kuwa zisizolindwa vya kutosha.

## M.2 SQ2: Mafunzo Yanayozingatia Lahaja

Jedwali 37 na 38 vinalinganisha mikakati miwili ya mafunzo: ya lahaja pekee (bila SAE) na iliyotia nanga kwa SAE (pamoja na SAE). Mafunzo ya lahaja pekee (Jedwali 37) hubadilisha muundo mkuu kuwa wa utiaji alama kupita kiasi (lahaja 43/50; wastani ∆F+ = +4.7%), ingawa XLM-R na dEFEND hubaki kuwa na ulinzi duni. Mafunzo yaliyotia nanga kwa SAE (Jedwali 38) huongeza utiaji alama kupita kiasi kwa lahaja zote 50 (wastani ∆F+ = +11.3%), ukichochewa na dEFEND (∆F+ = +43.5%). Kwa umuhimu, modeli nne (RoBERTa, mBERT, CT-BERT, na dEFEND) hubadilisha kabisa mwelekeo wao wa upendeleo kati ya mikakati hiyo miwili, ikionyesha kwamba muundo wa mafunzo ndio unaoamua ni jamii zipi zinazodhuriwa, na si tu kwa kiwango gani.

## M.3 SQ4: Ujumlishaji wa Usanifu Mtambuka

Jedwali 39 na 40 vinalinganisha visimbaji vilivyorekebishwa kwa mafunzo maalumu na LLM za zero-shot. Miundo iliyorekebishwa vizuri (Jedwali 39) inaakisi muundo usioonekana wa SQ1 (16/50 zimepigwa alama kupita kiasi, 34/50 hazijalindwa vya kutosha), ikithibitisha kwamba usanifu uliorekebishwa vizuri huzalisha makosa ya wastani na yaliyosawazishwa. LLM za zero-shot (Jedwali 40) zinaonyesha upigaji alama kupita kiasi kwa jumla katika lahaja zote 48 zilizotathminiwa (wastani ∆F+ = +8.3%), lakini sababu ya msingi inatofautiana: Qwen3-4B inapiga alama kupita kiasi kwa ukali (F+ = 24.2%) huku ikidumisha utambuzi wa wastani (F- = 21.9%), ilhali Mistral-7B inaonyesha kushindwa kwa utambuzi karibu kabisa (F- = 99.3%), ikitoa karibu hakuna ulinzi dhidi ya habari potofu kwa jamii za lahaja.

p29-01.png

Jedwali 33: Muhtasari wa madhara yasiyolingana katika taratibu na hali zote za tathmini. # Zaidi = lahaja ambapo ∆FPR > ∆FNR (zimepigwa alama kupita kiasi); # Chini = lahaja ambapo ∆FNR > ∆FPR (hazijalindwa vya kutosha). Matokeo kamili kwa kila lahaja yapo katika Kiambatisho M.

## N Uchambuzi wa Hitilafu za Kimaelezo

Ili kukamilisha uchanganuzi wa kiasi wa FPR/FNR (Kiambatisho M), tunafanya uchunguzi wa kuelezea wa makosa ya modeli ili kutambua mifumo ya kiisimu ambayo kwayo mabadiliko ya lahaja husababisha chanya hadaifu (upigaji alama kupita kiasi) na hasi hadaifu (kutolindwa vya kutosha). Tunatoa makosa yote yanayosababishwa na lahaja, yanayofafanuliwa kama hali ambapo utabiri wa msingi wa SAE ni sahihi lakini utabiri wa lahaja si sahihi, na hivyo kutoa chanya hadaifu 27,020 na hasi hadaifu 4,169 katika modeli nane zilizorekebishwa vizuri na lahaja 50 (utaratibu usioonekana wa SQ1, maudhui ya binadamu). Tunachunguza zaidi mifumo ya kujiamini ili kutathmini kama makosa yanaonyesha kutokuwa na uhakika wa modeli au uainishaji potofu wa kujiamini.

## N.1 Uainishaji wa Mifumo ya Kushindwa kwa Lahaja

Jedwali la 41 linawasilisha uainishaji wa mifumo sita ya kiisimu inayojirudia ambayo husababisha makosa ya uainishaji katika utambuzi wa habari potofu. Mifumo hii haitengani; badiliko moja la lahaja linaweza kusababisha mifumo mingi kwa wakati mmoja.

## N.2 Mifano ya Makosa Wakilishi

Majedwali 42 na 43 yanawasilisha mifano wakilishi ya chanya hadaifu na hasi hadaifu kutoka kwa vigunduzi vya habari potofu vilivyorekebishwa kwa undani, yakionyesha jinsi kila utaratibu wa kushindwa unavyofanya kazi kwenye maudhui halisi kutoka kwa seti za data za CoAID, F³, LIAR, na MMCOVID.

## N.3 Usambazaji wa Makosa Kati ya Modeli na Lahaja

Jedwali la 44 linafupisha jinsi makosa yanayosababishwa na lahaja yanavyosambaa katika modeli zilizorekebishwa kwa undani. dEFEND inazalisha chanya hadaifu nyingi zaidi (6,094; 22.5% ya FP zote), huku TextCNN ikizalisha hasi hadaifu nyingi zaidi (1,036; 24.9% ya FN zote). DeBERTa na XLM-R hazizalishi makosa yanayosababishwa na lahaja kwa sababu utabiri wao duni wa darasa moja si sahihi kwa usawa kwenye maudhui ya SAE na ya lahaja (Sehemu N.4). Kinachojulikana, chanya hadaifu zinazidi hasi hadaifu kwa uwiano wa 6.5:1 kwa jumla, ikionyesha kwamba muundo mkuu wa madhara katika utambuzi wa taarifa potofu ni kutia alama kupita kiasi maudhui halisi ya lahaja badala ya kukosa taarifa potofu za lahaja.

p30-01.png

Jedwali 44: Usambazaji wa makosa yanayosababishwa na lahaja katika miundo iliyorekebishwa vizuri (SQ1 isiyoonekana, maudhui ya binadamu). Ni makosa pekee ambapo msingi wa SAE ni sahihi ndiyo yanayohesabiwa, ikitenga athari ya mabadiliko ya lahaja. FP = maudhui halisi yaliyotiwa alama kama taarifa potofu; FN = taarifa potofu zinazokwepa utambuzi.

Jedwali 45 linaonyesha lahaja tano zilizoathiriwa zaidi na kila aina ya kosa. Fiji (Kibasilektali) inashika nafasi ya juu zaidi kwa chanya hadaifu (1,294), ikionyesha umbali mkubwa wa kimofosintaksia kutoka SAE. Mtindo wa kutia alama kupita kiasi unaathiri kwa kiasi kikubwa aina za Kiafrika-Amerika (Rural AAVE, Earlier AAVE), Karibiani (Bahamian, Jamaican), na Kiafrika (Black S. African), jamii ambazo tayari zinakabiliwa na udhibiti wa maudhui usio na uwiano.

p30-02.png

Jedwali 45: Lahaja tano za juu kwa idadi ya chanya hadaifu zinazosababishwa na lahaja (zilizotiwa alama kupita kiasi) na hasi hadaifu (zisizolindwa vya kutosha) katika modeli zote nane zisizoharibika zilizorekebishwa vizuri.

Makosa ya chanya hadaifu yanagawanyika waziwazi kulingana na chanzo cha data: machapisho ya Twitter yanachangia 71.7% (19,387/27,020) ya chanya hadaifu zote, huku makala ya habari yakichangia 28.3% iliyobaki. Asimetria hii huenda inaonyesha hali fupi na isiyo rasmi zaidi ya twiti, ambapo vipengele vya lahaja huchangia sehemu kubwa zaidi ya maandishi yote na hivyo kuwa na athari kubwa zaidi kwa uwakilishi wa modeli. Hasi hadaifu hujilimbikizia katika MMCOVID (2,440; 58.5%) na LIAR (1,334; 32.0%), ikipendekeza kwamba madai ya ukaguzi wa ukweli wa kisiasa na taarifa potofu zinazohusiana na COVID huathirika kwa urahisi na ukwepaji wa lahaja.

## N.4 Uhakika wa Modeli Iliyorekebishwa kwa Usahihi kwenye Makosa

Tunachunguza uhakika wa utabiri kwa modeli zilizorekebishwa kwa usahihi ili kutathmini kama makosa ya lahaja hayana uhakika (uhakika mdogo, yanayoweza kusahihishwa kwa usawazishaji) au ni makosa yenye uhakika (uhakika mkubwa, ikionyesha kushindwa kimsingi kwa uwakilishaji). Jedwali la 46 linaripoti wastani wa uhakika kwenye makosa yanayosababishwa na lahaja na asilimia ya makosa yaliyofanywa kwa uhakika wa >0.95.

p30-03.png

Jedwali la 46: Wastani wa uhakika (c̄) na asilimia ya makosa yenye uhakika mkubwa (HC%, conf > 0.95) kwa chanya hadaifu na hasi hadaifu zinazosababishwa na lahaja. Makosa pekee ambapo msingi wa SAE ni sahihi yanajumuishwa.

Jedwali la 46 linaonyesha kwamba idadi kubwa ya makosa yanayosababishwa na lahaja hufanywa kwa uhakika mkubwa: 81.4% ya chanya hadaifu zote na 75.5% ya hasi hadaifu zote huzidi kizingiti cha uhakika cha 0.95. Mifumo mitatu inajitokeza:

Transfoma zenye makosa kwa uhakika. RoBERTa, mBERT, na BERT-Large hufanya zaidi ya 95% ya makosa yao yanayosababishwa na lahaja kwa uhakika wa >0.95. RoBERTa ndiyo kisa cha kupindukia zaidi: wastani wa uhakika wa FP ni 99.5% na wastani wa uhakika wa FN ni 99.8%, ikimaanisha kuwa modeli ina uhakika karibu kabisa katika uainishaji wake usio sahihi. Hii inaondoa uwezekano wa kalibresheni rahisi au urekebishaji wa kizingiti kuwa suluhisho; uwakilishi wa ndani wa modeli kimsingi husimba vipengele vya lahaja kama ishara za kutofautisha madarasa.

Mwelekeo wa uhakika. CT-BERT inaonyesha kuwa 75.1% (1,956/2,603) ya makosa yake yanayosababishwa na lahaja hufanywa kwa uhakika wa juu zaidi kwenye ingizo la lahaja kuliko kwenye ingizo la SAE. Hii inapendekeza kuwa vipengele vya lahaja haviingizi tu kelele bali huimarisha kikamilifu mifumo ya maamuzi yasiyo sahihi kwa usanifu fulani.

Profaili za uwezekano wa kuathirika mahususi kwa modeli. dEFEND inazalisha chanya hadaifu nyingi zaidi (6,094) kwa uhakika wa wastani (.933), ikipendekeza kuwa usanifu wake unaotegemea grafu ni nyeti kwa upana kwa tofauti za lahaja za kiwango cha juu juu. TextCNN huzalisha hasi hadaifu nyingi zaidi (1,036), ikiwa na uhakika wa chini zaidi wa FP (.905) lakini karibu na wastani wa uhakika wa FN (.909), ikionyesha kwamba vipengele vyake vya n-gramu katika kiwango cha herufi vinaathiriwa kwa njia tofauti na ruwaza za kimofolojia za kilahaja kulingana na mwelekeo wa makosa.

## N.5 Muhtasari wa Matokeo ya Kikualitativu

1. Uwekaji alama kupita kiasi unatawala. Chanya hadaifu zinazosababishwa na lahaja zinazidi hasi hadaifu kwa uwiano wa 6.5:1 (27,020 dhidi ya 4,169). Madhara ya msingi ni kwamba usemi halisi wa kilahaja, ikiwa ni pamoja na taarifa halali za afya ya umma na mijadala ya kisiasa, unawekwa alama kwa utaratibu kama taarifa potofu.

2. Viashiria vya kimofolojia ndio kichochezi kikuu. Utaratibu wa mara kwa mara wa chanya hadaifu ni mofolojia ya kilahaja: uambishaji wa them kama kiambishi tamati cha wingi, uambishaji wa kiambishi awali a-, na matumizi yasiyo ya kawaida ya vibainishi huunda vipashio msingi vya uso ambavyo modeli zimejifunza kuvihusisha na maudhui yaliyobuniwa, labda kwa sababu ruwaza kama hizo hazipo katika data zoezi zinazotawaliwa na SAE.

3. Maudhui ya muundo mfupi ndiyo hatarini zaidi. Machapisho ya Twitter yanachangia asilimia 71.7 ya matokeo chanya ya uongo licha ya kuwakilisha asilimia 33 tu ya data ya mtihani. Katika maandishi mafupi, vipengele vya lahaja hujumuisha sehemu kubwa ya vipashio msingi vyote, na hivyo kukuza ushawishi wao kwenye uwakilishaji wa modeli.

4. Lahaja zilizo mbali kimofosintaksia huathirika zaidi. Fiji (Basilectal), Rural AAVE, na Bahamian English zinaongoza kwa utiaji-alama kupita kiasi, huku aina za karibu zaidi (SE England, Chicano) zikionyesha makosa machache, jambo linalopatana na mteremko wa umbali wa kiisimu.

5. Makosa hufanywa kwa uhakika, si kwa kutokuwa na uhakika. 81.4% ya chanya hadaifu na 75.5% ya hasi hadaifu hufanywa kwa uhakika wa >0.95. RoBERTa inafikia wastani wa uhakika wa 99.5% kwenye chanya hadaifu, ikiondoa marekebisho yanayotegemea usawazishaji na kuashiria kuwa vipengele vya lahaja vimesimbwa kama vinavyotofautisha darasa katika uwakilishaji uliojifunza.

6. Ukwepaji wa habari potofu unalenga vikoa maalum. Hasi hadaifu hujikita katika ukaguzi wa ukweli wa kisiasa (LIAR, 32.0%) na habari potofu za COVID (MMCOVID, 58.5%), huku TextCNN ikiwa muundo ulio hatarini zaidi (24.9% ya FN zote). Hii inapendekeza kwamba mabadiliko ya kijilahaja ya habari potofu za mada yanaweza kutumia mbinu za utambuzi mahususi za kikoa.

## O Uchambuzi wa Vibadala vya Ingizo na ICL ya Mifano Michache

Ili kutathmini kama udhaifu wa zero-shot ulioripotiwa katika §6.4 unaakisi athari ya ingizo au kizuizi cha kimuundo, tunatathmini violezo vinne vya ingizo na hali nne za ujifunzaji katika muktadha (ICL) katika miundo mitatu na lahaja tano wakilishi.

## O.1 Mpangilio wa Majaribio

Miundo. Tunatathmini Llama-3.2-3B-Instruct, Gemma-3-1B-IT, na Llama-3.2-1B-Instruct, zinazojumuisha vigezo vya 1B–3B. Modeli hizi zinawakilisha darasa la LLM ndogo, zinazoweza kutumika ambazo zina uwezekano mkubwa wa kutumika katika mifumo ya udhibiti wa maudhui yenye rasilimali chache.

Lahaja. Lahaja tano zilizochaguliwa ili kujumuisha wigo wa anuwai ya kimofosintaksia: Acrolectal Fiji English (iliyo mbali zaidi kimofosintaksia), Rural AAVE (iliyo na alama nyingi zaidi kupita kiasi katika tathmini ya uboreshaji), Singlish (isiyolindwa zaidi), Aboriginal English (alama nzito za kimofolojia), na Indian English (idadi kubwa zaidi ya wazungumzaji).

Violezo vya Ingizo. Jedwali la 47 linawasilisha vibadala vinne vya ingizo la zero-shot. Zote zinatumia kizuizi sawa cha umbizo la matokeo (uainishaji wa neno moja) isipokuwa P3 (msururu-wa-mawazo), ambayo inachochea hoja ya hatua kwa hatua kabla ya jibu la mwisho.

Masharti ya ICL ya Few-Shot. Kwa kutumia P1 (Asili) kama kiolezo cha msingi, tunatathmini usanidi nne wa ICL:

P1-2S / P1-5S: 2-shot na 5-shot kwa vielelezo vya SAE (usawa wa kweli/bandia).

P1-2D / P1-5D: 2-shot na 5-shot kwa vielelezo vilivyolingana na lahaja (maudhui sawa ya chanzo kama vielelezo vya SAE, yaliyobadilishwa kuwa lahaja lengwa kupitia Multi-VALUE).

Vielelezo vinachukuliwa kutoka seti ya mafunzo kwa mbegu thabiti ya nasibu kwa ajili ya uzalishaji tena. Vielelezo vya SAE na vilivyolingana na lahaja vinatumia maudhui sawa ya chanzo, vikitenga umbo la kiisimu kama kigezo pekee. Mifano ya urefu wa kati (vipashio msingi 50–150) huchaguliwa kwa ufanisi wa muktadha.

## O.2 Matokeo ya Vibadala vya Ingizo

Jedwali la 48 linaripoti alama za F1 katika violezo vinne vya ingizo. Misingi ya SAE ya Gemma-3-1B na Llama-3.2-1B imechukuliwa kutoka tathmini kamili ya SQ4 (Jedwali la 31); msingi wa SAE wa Llama-3.2-3B (81.1%) umepatikana kutoka kwa utekelezaji wetu wa majaribio chini ya hali zilezile.

## O.3 Matokeo ya ICL ya Mifano Michache

Jedwali la 49 linaripoti alama za F1 katika hali za ICL. Zote zinatumia kiolezo msingi cha P1 (Asili) ili kutenga athari za mifano dhihirishi kutoka kwa maneno ya ingizo.

## O.4 Uchambuzi

Matokeo matatu yanajitokeza kutoka kwa majaribio haya:

Utofauti wa ingizo hausuluhishi udhaifu wa kijilahaja. Katika mifano yote mitatu, hakuna kiolezo cha ingizo kinachofikia utendaji wa kuaminika wa kijilahaja. Usanidi bora wa zero-shot (Gemma-3-1B na P2: Kilichorahisishwa) unafikia wastani wa F1 ya lahaja wa 65.0% pekee (∆ = -10.7 kutoka SAE), chini sana ya vizingiti vya 90%+ vinavyofikiwa na mifano iliyoboreshwa katika SQ1–SQ3. Llama-3.2-3B inaonyesha mapengo makubwa zaidi, huku ∆ ikianzia −43.4 (CoT) hadi −74.4 (msingi wa jukumu). Ingizo la msingi wa jukumu (P4) mara kwa mara linatoa matokeo mabaya zaidi katika modeli zote, ikidokeza kwamba uundaji wa kitaalamu unaongeza usikivu kwa maumbo ya uso ya kijilahaja. Llama-3.2-1B inabaki kwenye 0.0% F1 kwa usanidi 6 kati ya 8; 'mafanikio' yake dhahiri ya P3 (66.7%) ni duni, huku Kumbuko Tambuzi = 1.0 katika lahaja zote ikionyesha inaainisha kila ingizo kama ghushi. Matokeo haya yanathibitisha kwamba udhaifu wa zero-shot ulioripotiwa katika §6.4 ni imara katika mikakati ya utoaji ingizo, si athari ya kiolezo kimoja.

Mifano ya SAE inasaidia; mifano inayolingana na lahaja inadhuru. Kwa Llama-3.2-3B, mifano ya SAE ya 2-shot inaleta uboreshaji mkubwa zaidi, ikipandisha wastani wa F1 ya lahaja kutoka 18.1% hadi 62.3% (∆ inapungua kutoka −63.0 hadi −18.8). Hata hivyo, mifano inayolingana na lahaja inayotumia maudhui chanzi yanayofanana inazidisha pengo hadi ∆ = -57.3 (23.8% wastani wa F1), pointi 38.5 chini ya hali ya mfano wa SAE. Asimmetria hii inaendelea kwa Gemma-3-1B (SAE ya 2-shot: ∆ = -12.3 dhidi ya lahaja ya 2-shot: ∆ = -34.0). Matokeo haya ni kinyume na matarajio: kutoa mifano ya lahaja kunapaswa kuifanya modeli izoee miundo ya lahaja, lakini modeli haziwezi kuchakata kwa ufanisi mifano ya lahaja, ikifichua kwamba upungufu wa ufahamu unaenea zaidi ya pembejeo za majaribio hadi kwenye mifano ya muktadha yenyewe. Llama-3.2-1B inaonyesha kushindwa kabisa kufuata maagizo (0.0% F1) katika hali zote za ICL, ikionyesha kwamba mifano ya few-shot haiwezi kuokoa ufahamu duni wa kimsingi wa lahaja.

Utendaji unabaki chini sana ya vigezo vya msingi vilivyoboreshwa. Hata mpangilio bora zaidi wa ingizo (Llama-3.2-3B na P1-2S: 62.3%, ∆ = -18.8) unapungua pointi 30+ za F1 chini ya Transformer zilizoboreshwa zilizopimwa chini ya hali zinazolingana katika SQ1 (k.m., mDeBERTa: 97.2%). Katika modeli zote, hakuna usanidi unaoondoa pengo la lahaja: ∆ inaanzia −10.7 (Gemma-3-1B, P2) hadi −74.4 (Llama-3.2-3B, P4). Uharibifu huu unaoendelea unaimarisha Pendekezo R4 (§7): LLM za zero-shot bado hazifai kwa usimamizi wa maudhui unaostahimili lahaja bila kujali mkakati wa udokezaji.

p33-01.png

Jedwali 31: SQ4 Zero-Shot ICL: F1 (%) kwa lahaja na eneo kwa miundo yote ya dekoda. ▲Lahaja bora kwa muundo. ▼Lahaja mbaya zaidi kwa muundo.

Kumbuka: Llama-3.2-1B inafikia F1 karibu na sifuri katika lahaja zote kutokana na kiwango cha kujizuia cha 98% (majibu nje ya {"real", "fake"}). Qwen3-8B inaonyesha kujizuia kwa 64%, ikielezea F1 ya chini licha ya ushabaha wa wastani wakati wa kujibu.

p34-01.png

Jedwali 34: Maudhui ya Binadamu ya SQ1: Kiwango cha chanya hadaifu kwa lahaja (F+) na kiwango cha hasi hadaifu (F-), kwa %. Modeli zilizofunzwa kwa maudhui ya binadamu ya SAE pekee. F+ = FPR (halisi imetambulishwa kama ghushi; utambulishaji kupita kiasi); F- = FNR (ghushi imekosewa kama halisi; ulinzi duni). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB† = DeBERTa, XLM† = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Imekadiriwa kutoka F1; inasubiri kuhesabiwa upya.

Kumbuka: Maudhui ya AI yanaonyesha utendaji wa juu kwa usawa na tofauti ndogo za lahaja. Lahaja zote zinaonyesha kutiwa alama kupita kiasi (∆F+ > 0) ikilinganishwa na SAE, sanjari na vipengele vya lahaja vinavyosababisha chanya hadaifu kwenye maudhui yanayozalishwa na AI.

p35-01.png

Jedwali 35: Maudhui ya AI ya SQ1: F+ na F- kwa lahaja (%) kwa modeli zilizofanyiwa marekebisho maalum zilizofunzwa kwa maudhui ya AI ya SAE. F+ = FPR (utambulishaji kupita kiasi); F- = FNR (ulinzi duni). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. Thamani zote zimekadiriwa kutoka F1; inasubiri kuhesabiwa upya.

p36-01.png

Jedwali 36: Maudhui Mchanganyiko ya SQ1 (Binadamu+AI): F+ na F- kwa kila lahaja (%) kwa modeli zilizofunzwa kwenye maudhui mchanganyiko ya SAE. F+ = FPR (kutia alama kupita kiasi); F- = FNR (ulinzi pungufu). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. §Kushindwa kwa janga: RoB na XLM zinaonyesha F- > 45% kwenye lahaja, ikionyesha kushindwa karibu kabisa kugundua maudhui bandia yaliyozalishwa na AI. Thamani zote zimekadiriwa kutoka F1; zinasubiri kuhesabiwa upya.

Kumbuka: § RoBERTa (F- 45.9-53.9%) na XLM-R (F- 80.1-85.3%) zinaonyesha ulinzi pungufu wa janga kwenye maudhui mchanganyiko ya lahaja, zikikosa idadi kubwa ya bandia zilizozalishwa na AI huku zikidumisha F+ ya chini. Asimmetria hii inawakilisha pengo kubwa la usalama: wazungumzaji wa lahaja hawapati ulinzi wowote dhidi ya taarifa potofu zinazozalishwa na AI.

Kumbuka: Mafunzo ya lahaja pekee yanahamishia makosa kuelekea kutia alama kupita kiasi (F+ ya juu) kwa modeli nyingi. XLM-R inaonyesha ulinzi pungufu mkubwa (wastani wa F- ≈ 23%), sanjari na hali yake ya kushindwa (F1 = 85.4%). Linganisha na Jedwali 38 kutathmini jinsi uwekaji nanga wa SAE unavyobadilisha mwelekeo wa upendeleo.

p37-01.png

Jedwali 37: Mafunzo ya Lahaja Pekee ya SQ2: F+ na F- kwa kila lahaja (%) kwa modeli zilizofunzwa kwenye data ya lahaja bila uwekaji nanga wa SAE. F+ = FPR (kutia alama kupita kiasi); F- = FNR (ulinzi pungufu). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Imekadiriwa kutoka F1; inasubiri kuhesabiwa upya.

p38-01.png

Jedwali 38: Mafunzo Yaliyowekwa Nanga ya SAE ya SQ2: F+ na F- kwa kila lahaja (%) kwa modeli zilizofunzwa kwenye data ya SAE + lahaja. F+ = FPR (kutia alama kupita kiasi); F- = FNR (ulinzi pungufu). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Imekadiriwa kutoka F1; inasubiri kuhesabiwa upya.

Kumbuka: Uwekaji nanga wa SAE unabadilisha mwelekeo wa upendeleo kwa modeli kadhaa dhidi ya mafunzo ya lahaja pekee (Jedwali 37): RoBERTa inageuka kutoka kutia alama kupita kiasi hadi ulinzi pungufu; mBERT na dEFEND zinageuka kutoka ulinzi pungufu hadi kutia alama kupita kiasi (dEFEND ikifikia 45–51% F+). XLM-R inaonyesha viwango vya juu vya kutia alama kupita kiasi na ulinzi pungufu (wastani wa F-≈ 28%, F1 = 79.7%). Muundo wa mafunzo huamua ni jamii zipi zinazodhurika na kwa jinsi gani.

Kumbuka: Modeli zilizoboreshwa zinaonyesha makosa ya wastani, yaliyosawazishwa huku lahaja 19/50 zikitiwa alama kupita kiasi na 31/50 zikiwa na ulinzi duni (wastani ∆F+ = +0.4%, wastani ∆F- = +1.0%), ikilingana na muundo usioonekana wa SQ1 (Jedwali 34).

p39-01.png

Jedwali 39: Modeli Zilizoboreshwa za SQ4: F+ na F- kwa kila lahaja (%) kwenye maudhui ya lahaja. F+ = FPR (kutia alama kupita kiasi); F-= FNR (ulinzi duni). Vifupisho vya modeli: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Imekadiriwa kutoka F1; inasubiri kuhesabiwa upya.

p40-01.png

Jedwali 40: LLM za SQ4 za Zero-Shot: F+ na F- kwa kila lahaja (%). F+ = FPR (kuweka alama kupita kiasi ikilinganishwa na uainishaji wa SAE wa modeli yenyewe); F- = FNR (kiwango kamili cha kukosa kwenye maudhui ya lahaja, ikijumuisha kutokushiriki). Vifupisho vya miundo: Mis = Mistral-7B, L3.1 = Llama-3.1-8B, L3.2 = Llama-3.2-1B, Q8 = Qwen3-8B, Q4 = Qwen3-4B.

Kumbuka: LLM za zero-shot zinaonyesha zaidi kuweka alama kupita kiasi (lahaja 48/48 zenye ∆F+ > 0; wastani ∆F+ = +8.3%). Mistral-7B inaonyesha kushindwa karibu kabisa (F- ≈ 99%), ikitoa karibu hakuna ulinzi dhidi ya habari potofu. Qwen3-4B inafidia kwa kutia alama vibaya kwa ukali (F+ hadi 30%), ikifanya biashara ya madhara moja kwa jingine.

p41-01.png

Kielelezo 5: Madhara yasiyolingana kwa kila modeli katika mifumo yote ya tathmini. Nukta za kijani zinaonyesha ∆FPR (kuweka alama kupita kiasi) na nukta nyekundu zinaonyesha ∆FNR (ulinzi duni) ikilinganishwa na msingi wa SAE, huku maeneo yenye kivuli yakionyesha vipindi vya kujiamini vya 95% katika lahaja 50. Vighairi vinavyojitokeza ni pamoja na dEFEND (∆FPR = +43.5) chini ya mafunzo yaliyotia nanga ya SAE, RoBERTa na XLM-R (∆FNR = +27–29) chini ya maudhui mchanganyiko, na CT-BERT (∆FNR = -20) ikionyesha uboreshaji usio wa kawaida chini ya mafunzo yanayofahamu lahaja. Muhtasari mfupi katika Kielelezo 4.

p42-01.png

Jedwali 41: Taksonomia ya mifumo ya kiisimu ambayo kwayo mabadiliko ya lahaja huchochea makosa ya uainishaji katika utambuzi wa habari potofu. FP = chanya hadaifu (kutia alama kimakosa maudhui halisi kama habari potofu); FN = hasi hadaifu (habari potofu inayokwepa utambuzi).

p42-02.png

Jedwali 42: Mifano wakilishi ya chanya hadaifu: maudhui halisi yaliyoainishwa kwa usahihi kama ya kweli kwenye SAE lakini yakabandikwa kama taarifa potofu baada ya mabadiliko ya lahaja. Mifano yote ni makosa yanayosababishwa na lahaja (msingi wa SAE ni sahihi, utabiri wa lahaja si sahihi).

p43-01.png

Jedwali 43: Mifano wakilishi ya hasi hadaifu: taarifa potofu zilizotambuliwa kwa usahihi kwenye SAE lakini zikakosekana baada ya mabadiliko ya lahaja. Maandishi ya SAE yanaonyeshwa pamoja na lahaja na modeli iliyoshindwa kuyatambua. Mifano yote inatoka kwenye vigezo vya uthibitishaji wa ukweli vilivyothibitishwa (LIAR, MMCOVID, CoAID).

p43-02.png

Jedwali 47: Violezo vya ingizo vya hatua sifuri. {content} inabadilishwa na maandishi ya pembejeo wakati wa tathmini.

p43-03.png

Jedwali 48: Athari ya kiolezo cha ingizo kwenye utambuzi wa taarifa potofu za lahaja (F1%). SAE = msingi wa Kiingereza Sanifu cha Marekani. Dia. Avg = wastani katika lahaja tano. ∆ = Dia. Avg −SAE. Matokeo bora ya hatua sifuri kwa kila modeli yameandikwa kwa herufi nzito. † Duni: inaainisha pembejeo zote kama bandia (Kumbuko tambuzi = 1.0 kwa lahaja zote).

p44-01.png

Jedwali 49: Athari ya ujifunzaji katika muktadha kwenye utambuzi wa taarifa potofu za lahaja (F1%). SAE = mifano katika Kiingereza Sanifu cha Marekani; Dia. = mifano katika lahaja lengwa. ∆ = Dia. Avg −SAE. Matokeo bora ya ICL kwa kila modeli yameandikwa kwa herufi nzito. Llama-3.2-1B imeachwa: 0.0% F1 katika hali zote za ICL (kushindwa kabisa kufuata maagizo).
