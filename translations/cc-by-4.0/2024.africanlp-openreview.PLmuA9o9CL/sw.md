> Machine translation (sw) of "Leveraging Geo-NLP for Enhanced Antiretroviral Drug Distribution in Nigeria: Insights from Social Media and News Data" by Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi, Ahmad Ibrahim Ismail, David Akanji, https://openreview.net/forum?id=PLmuA9o9CL, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUTUMIA GEO-NLP KWA USAMBAZAJI ULIOBORESHWA WA DAWA ZA KUPUNGUZA MAKALI YA VVU NCHINI NIGERIA: MAONI KUTOKA KWA DATA YA MITANDAO YA KIJAMII NA HABARI

Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi, Ahmad Ibrahim Ismail, David Akanji

**Taasisi**  
Bashirudeen Opeyemi Ibrahim, Anthony Soronnadi, Olubayo Adekanmbi,  
Ahmad Ibrahim Ismail & David Akanji  
Research and Innovation Department  
Data Scientist Networks  
33, Queens Street, Yaba, Lagos, Nigeria  


## MUHTASARI

Wakikabiliwa na zaidi ya visa milioni 1.9 vya VVU/UKIMWI, uhitaji wa Naijeria wa kutumia vizuri dawa za kudhibiti virusi (ART) ni muhimu. Mbinu za kawaida za tathmini, zilizozuiliwa na masuala ya usafirishaji na uhaba wa data, zinahitaji ufumbuzi wa ubunifu. Utafiti huu unatumia Geographic Natural Language Processing (Geo-NLP) kuchambua maudhui ya mitandao ya kijamii na habari, ikitoa ufahamu mpya kuhusu mazungumzo ya umma juu ya UKIMWI/VVU na ART katika Nigeria. Kwa kutumia modeli maalumu ya Utambuzi wa Huluki Zenye Majina (NER) ili kuchakata data kutoka NairaLand na magazeti makubwa, utafiti huu unagundua mifumo ya kijiografia katika mazungumzo yanayohusiana na VVU/UKIMWI, na kufikia utendaji muhimu wa modeli kwa jumla ya F1-Score ya asilimia 83.27. Matokeo yanaonyesha maeneo yenye majadiliano makali kuhusu VVU/UKIMWI, yakipendekeza miji mikubwa kama Bauchi, Jos, na Ibadan kama maeneo ya kipaumbele kwa shughuli za ART. Njia hii inaahidi kuboresha mikakati ya usambazaji wa ART na kuweka mfano kwa kuajiri Geo-NLP katika mipango ya afya ya umma. Licha ya ufupi wake, utafiti unasisitiza uwezekano wa kuunganisha Geo-NLP na data za jadi ili kuboresha utoaji wa huduma za afya nchini Nigeria, kufungua njia kwa hatua za ufanisi zaidi za afya ya umma dhidi ya ugonjwa wa VVU / UKIMWI.

## 1 UTANGULIZI

Kwa kuwa Nigeria inakabiliwa na changamoto endelevu ya VVU/UKIMWI inayohusu nafasi yake ya afya ya umma, hitaji la suluhisho bunifu na mpya za kuboresha usambazaji wa dawa za kupunguza makali ya VVU (ARV) halijawahi kuwa muhimu zaidi. Kukiwa na zaidi ya watu milioni 1.9 wanaoishi na VVU nchini Nigeria (Shirika la Kitaifa la Kudhibiti UKIMWI, NACA, 2021), utoaji bora wa tiba ya kudhibiti virusi vya UKIMWI (ART) unasimama kama jiwe la pembeni katika vita dhidi ya janga hili. Mbinu za kawaida zinazotumika katika tathmini ya mahitaji ya usambazaji wa dawa mara nyingi hazifikii malengo, kutokana na ugumu wa usafirishaji na uhaba wa takwimu za kikanda kuhusu kuenea kwa VVU/UKIMWI na mahitaji ya matibabu. Olutuase et al., (2022) Utafiti huu unaonyesha mbinu ya kipekee kwa kutumia Geographic Natural Language Processing (Geo-NLP) kuchambua mazungumzo kwenye mitandao ya kijamii na katika machapisho ya habari, kwa lengo la kugundua ufahamu wa umma na usambazaji wa nafasi ya majadiliano yanayohusiana na VVU / UKIMWI na dawa za antiretroviral kote Nigeria. Ugani wa majukwaa ya kidijitali na kuenea kwa vyombo vya habari vinatoa hazina isiyo na matumizi ya data, ikithibitisha wasiwasi, mahitaji, na mapengo katika mfumo wa sasa wa utoaji wa huduma za afya. Kwa kuunda modeli maalum ya Utambuzi wa Huluki zenye Majina (NER), utafiti huu unachanganua kiasi kikubwa cha data za maandishi zisizo na muundo kutoka NairaLand, jukwaa kubwa zaidi la mtandaoni nchini Nigeria, na magazeti mbalimbali yanayoongoza. Uwezo wa modeli kutambua na kuainisha huluki husika hutoa uelewa wa kina wa tofauti za kijiografia katika majadiliano yanayohusiana na VVU/UKIMWI na virejeleo vya dawa. Uvumbuzi huu wa kimbinu unaboresha kiwango cha undani cha data zinazopatikana kwa wadau wa huduma za afya na kufungua njia mpya kwa ajili ya uingiliaji uliokusudiwa. Matokeo yanayotarajiwa ya utafiti huu ni ramani kamili ambayo inaonyesha mikoa yenye majadiliano ya wazi juu ya VVU/UKIMWI na dawa za antiretroviral, ikionyesha maeneo yenye uwezekano wa kuingiliwa. Njia hii ya kutumia takwimu inaahidi kuleta mapinduzi katika mipango na utekelezaji wa mikakati ya usambazaji wa dawa za antiretroviral, na kuzifanya ziweze kukabiliana na mahitaji halisi na mazungumzo yanayotokea ndani ya jamii kote nchini Nigeria. Kwa kufanya hivyo, utafiti huu unapatana na jitihada za duniani pote za kumaliza mweneo wa VVU/UKIMWI, ukichangia ufahamu wenye thamani katika kufikia Mradi wa Umoja wa Mataifa wa Maendeleo endelevu wa afya njema na usitawi kwa wote.

## 2 KAZI ZINAZOHUSIANA

## 2.1 GEO-NLP KATIKA HUDUMA ZA AFYA

Geo-NLP inashirikisha uwezo wa Usindikaji Lugha Asilia (NLP) na Mifumo ya Habari Kijiografia (GIS) ili kutoa na kuchunguza data iliyoimbishwa kijiografia kutoka vyanzo vya maandishi. Mchanganyiko huu wa taaluma umeonyesha kuongezeka kwa thamani katika taaluma zinazohusiana na afya, kuwezesha kuboreshwa kwa ufuatiliaji wa dawa, ufuatiliaji wa afya ya umma, na uboreshaji wa huduma za afya. Katika utafiti wa kuelezea wa Nikfarjam et al. (2015), umuhimu wa NLP kwa kutambua athari mbaya za dawa ndani ya hadithi za vyombo vya habari vya kijamii ulionyeshwa, ukionyesha umuhimu wa kutumia maudhui yaliyotengenezwa na mtumiaji kwa malengo ya ufuatiliaji wa dawa. Vile vile, utafiti uliofanywa na Gammino et al. (2014) ulitumia teknolojia za GIS kuchunguza ufanisi wa kampeni za chanjo katika Kaskazini mwa Nigeria, ukionyesha athari kubwa za uchambuzi wa kijiografia katika kuboresha usimamizi na utoaji wa huduma za afya.

## 2.2 MITANDAO YA KIJAMII KAMA CHANZO CHA DATA KWA AFYA YA UMMA

Conway et al. (2019) huchunguza matumizi ya NLP katika kuchambua vyombo vya habari vya kijamii kwa utafiti wa afya ya umma, ikisisitiza jukumu lake katika kugundua mwenendo na imani zinazohusiana na afya. Ukaguzi huu unazingatia mabadiliko kutoka ufuatiliaji wa magonjwa ya kuambukiza hadi masuala ya afya ya akili na matumizi mabaya ya dawa za kulevya, ikionyesha upanuzi wa masafa ya matumizi ya Geo-NLP katika afya ya umma. Calvo et al. (2017) huchunguza matumizi ya NLP katika kuhitimisha hali za akili kutoka kwa machapisho ya vyombo vya habari vya kijamii, kutoa njia ya kutumia Geo-NLP kuelewa na kushughulikia masuala ya afya ya akili katika ngazi ya idadi ya watu.

## 3 MBINU ZA UTAFITI

## 3.1 UKUSANYAJI WA DATA NA MAANDALIZI

## 3.1.1 CHANZO CHA DATA

Utafiti wetu ulitumia data za kina kutoka NairaLand, jukwaa maarufu la mtandaoni nchini Nigeria. Tumejikita hasa katika majadiliano na machapisho kuhusu dawa za antiretroviral (ARV), kama ilivyoorodheshwa katika Toleo la 7 la Orodha ya Dawa Muhimu za Nigeria iliyochapishwa na Wizara ya Afya ya Shirikisho (2020). Pia tulijumuisha makala muhimu kutoka magazeti maarufu ya Nigeria, ThisDay na Punch, ili kupata mtazamo mpana wa mazungumzo ya VVU/UKIMWI nchini.

## 3.1.2 USAFISHI WA DATA NA UIMARU WA DATA

Seti ya data, ikiwa na maneno takriban 160,000, ilipitia usafi wa kina ili kuhakikisha ubora na uadilifu wa habari. Mchakato huu ulijumuisha kuondoa alama maalum na kuficha taarifa zinazotambulisha kibinafsi ili kudumisha viwango vya faragha na uaminifu wa seti ya data. Taratibu za kusafisha ziliundwa kwa makini ili kuhifadhi usahihi wa muktadha na umuhimu wa data.

## 3.1.3 UTUMIAJI WA DATA

Sehemu ndogo ya seti ya data ya awali yenye maneno 52,858 ilichaguliwa kwa uangalifu kwa ajili ya kuweka lebo na kuunda mfano wa utambuzi wa huluki zenye majina (NER). Uchaguzi huu ulifanywa kwa kuzingatia vigezo vilivyolenga kuboresha ubora na umuhimu wa takwimu kwa ajili ya malengo yetu maalum ya uchambuzi.

## 3.2 UWEKAJI LEBO WA DATA

## 3.2.1 ZANA YA KUWEKA LEBO

Tulitumia NER Text Annotator, zana ya bure inayotegemea wavuti iliyobuniwa hasa kwa ajili ya kuainisha data ya maandishi katika lebo za huluki zilizobainishwa mapema kwa mchakato wa kuweka lebo. Kiolesura rahisi cha matumizi cha zana hii na uhusiano wake na SpaCy ulirahisisha ulezi wa vitambulisho kwa ufanisi na usahihi.

## 3.2.2 LEBO ZA HULUKI

Data iligawanywa katika lebo sita kuu za huluki:

Jedwali 1: Lebo za Kitambulisho na Maelezo

p03-01.png

## 3.3 MAFUNZO YA UTAMBUZI WA HULUKI ZENYE MAJINA

## 3.3.1 UUNDAJI WA MODELI

Tulitumia SpaCy2, maktaba ya kisasa na ya programu huria ya uchakataji wa lugha asilia, ili kujenga modeli ya utambuzi wa huluki zenye majina (NER). Uwezo wa nguvu wa SpaCy2 ulikuwa muhimu katika kuendeleza modeli inayoweza kutambua na kuainisha kwa usahihi vitambulisho maalum vya huluki. Seti ya data asili ya JSON iligawanywa katika seti ndogo tatu kwa madhumuni ya mafunzo, upimaji, na tathmini, ikijumuisha 70%, 20%, na 10% ya data. Njia hii iliyo na muundo iliwezesha mchakato wa mafunzo yenye ufanisi na tathmini kamili ya utendaji wa modeli ya NER.

## 3.3.2 CHAGUO NA TATHAMINI YA MODELI

## Mafunzo ya Modeli

Modeli hiyo ilizoezwa kwa kutumia faili ya JSON iliyofafanuliwa kwa epoki 172. Tulifuatilia na kutathmini kwa makini utendaji wa modeli hiyo katika mchakato huu wote, tukiruhusu uboreshaji na ufanisi wa mara kwa mara. Tabia ya kurudia ya mbinu hii ilihakikisha maendeleo ya sahihi na yenye ufanisi.

Mafunzo yalifanywa katika mazingira yenye uwezo wa GPU, jambo ambalo liliboresha kwa kiasi kikubwa kasi na ufanisi wa hesabu za mchakato wetu wa mafunzo ya modeli.

Mchakato wetu wa mafunzo ulijumuisha vipengele viwili muhimu: 'tok2vec', inayohusika na kubadilisha vipashio msingi (maneno) kuwa vekta zenye maana (uwakilishi wa nambari), na 'ner', kipengele kilichopewa jukumu la kutambua na kuainisha huluki zenye majina ndani ya maandishi. Tulianza mafunzo yetu kwa kiwango cha kujifunza cha 0.001, kigezo muhimu kinachothibitisha kasi ambayo mfumo wetu unajifunza kutoka kwa data ya mafunzo.

Tulifuatilia kwa makini vipimo kadhaa vya utendaji wakati wote wa mafunzo ili kutathmini ufanisi na usahihi wa modeli yetu. Haya ni pamoja na:

Hasara: Tulifuatilia LOSS TOK2VEC na LOSS NER ili kupima kosa la utabiri wa modeli. Marekebisho ya mara kwa mara yalifanywa ili kupunguza thamani hizi, na kuongeza usahihi wa utabiri wa modeli.

Alama ya F1 (ENTS_F): Ikifanya kazi kama kipimo kilichooanishwa cha ushabaha na kumbuko tambuzi, alama ya F1 ikawa kiashiria muhimu cha usahihi wa modeli yetu katika kutambua kwa usahihi entiti zilizopewa jina.

Ushabaha (ENTS_P): Kipimo hiki kilisaidia kuelewa usahihi wa utabiri chanya wa modeli, kuhakikisha kuwa entiti zilizotambuliwa zilikuwa muhimu kwelikweli.

Kumbuko tambuzi (ENTS_R): Kwa kupima uwezo wa modeli wa kunasa huluki zote zenye majina zinazofaa, kumbuko tambuzi ilihakikisha ukamilifu wa modeli yetu katika utambuzi wa huluki zenye majina.

Katika mafunzo ya modeli, ambayo yalijumuisha epoki nyingi, tulishuhudia uboreshaji thabiti katika utendaji wa modeli yetu. Wakati huo huo, alama ya F1, ushabaha, na kumbuko tambuzi zilionyesha ukuaji mkubwa, zikiakisi uwezo ulioboreshwa wa modeli wa kutambua huluki zenye majina kwa usahihi. Mafunzo yalifikia kilele kwa modeli kupata alama ya F1 ya 87.01%, pamoja na viwango vinavyolingana vya ushabaha na kumbuko tambuzi ambavyo vilisisitiza kiwango chake cha juu cha usahihi na uaminifu kwa kazi zetu za NER.

## Uteuzi wa Modeli

Kufuatia hatua ya mafunzo ya kina, tulichagua modeli iliyofanya vizuri zaidi kulingana na vipimo vyake bora vya alama ya F1, ushabaha, na kumbuko tambuzi. Modeli hii ilijitokeza kwa usawa wake wa kipekee kati ya kutambua kwa usahihi huluki zenye majina na kupunguza chanya za uongo, ikifanya iwe mgombea bora wa kutumika katika uchambuzi wetu uliofuata.

## Tathmini ya Modeli

Modeli bora zaidi ilifanyiwa tathmini kwenye kikundi kidogo maalum cha 20% cha seti ya data ya tathmini, na kufikia alama ya F1 ya 83.27%. Metriki hii inasisitiza uthabiti wa modeli katika kutambua kwa usahihi huluki zenye majina, ikionyesha ushabaha na kumbuko tambuzi iliyo na uwiano mzuri.

## Utekelezaji na Uchambuzi

Modeli iliyofanya vizuri zaidi ilitumika kuchanganua kikundi kidogo cha seti yetu ya data ambayo haijawahi kutumika, ikijumuisha takriban maneno 105,000. Kutumia modeli yetu kwa data mpya kulituruhusu kupata ufahamu mpya na kuthibitisha ufanisi wa modeli katika matukio halisi ya dunia. Uchambuzi uliofanywa na data hii iliyo na lebo ulitoa mtazamo mpya, kuboresha uelewa wetu wa seti ya data na kuonyesha matumizi halisi ya modeli katika kutoa habari zenye maana kutoka kwa maandishi ya lugha ya asili.

## 3.4 UCHAMBUZI WA UCHUNGUZI WA DATA

## 3.4.1 MBINU ZA UONESHAJI NA UCHAMBUZI WA DATA

Tulitumia mbinu mbalimbali ili kuchanganua na kuonyesha kwa macho data iliyotiwa kibandiko:

Chati za Pau: Hizi zilitumika kuonyesha marudio na usambazaji wa huluki za juu ndani ya kila lebo.

Mawingu ya Maneno: Mawingu ya maneno yaliyobinafsishwa yalizalishwa kwa kila lebo, yakionyesha kwa picha uwepo wa kila huluki, na maneno yanayotumika mara nyingi yakionekana kwa ukubwa zaidi.

## 3.4.2 LENGO MAALUM LA UCHAMBUZI

Tulifanya uchambuzi wa kina kwa ajili ya makundi ya 'ENEO LA KIJIOGRAFIA', 'SHIRIKA', 'DAWA ZA ANTIRETROVIRAL', na 'MANENO YANAYOHUSIANA NA VVU/UKIMWI'. Hii ilijumuisha kuzalisha mawingu maalum ya neno na chati za pau kuwakilisha data kwa macho na kwa kiasi ndani ya makundi haya.

## 3.4.3 MSISITIZO WA KIJIOGRAFIA

Msisitizo uliwekwa kwenye uchanganuzi wa kategoria ya 'ENEO LA KIJIOGRAFIA', kwa kulenga kutambua na kuorodhesha maeneo maalum ndani ya Nigeria. Uchambuzi huu ulilenga kuelewa usambazaji wa kijiografia na athari za VVU/UKIMWI nchini

p05-01.png

Picha 1: Mchoro wa mtiririko wa mbinu ya utafiti

## 4 MATOKEO

## 4.0.1 TATHMINI YA MODELI

Jedwali lifuatalo linaonyesha vipimo vya tathmini kulingana na modeli ya NER iliyofundishwa kwa kutumia mfumo wa spaCy. Tulipata jumla ya F1-Score ya 83.27.

p05-02.png

Jedwali 2: Vipimo vya Utendaji vya Modeli ya NER

## 4.1 UCHAMBUZI WA UCHUNGUZI WA DATA

## 4.1.1 USAMBAZAJI WA MARUDIO YA LEBO

Chati upande wa kushoto inaonyesha usambazaji wa mzunguko wa seti ya data ya lebo tofauti. Lebo hizo zinawakilisha makundi au uainishaji ulioagizwa kwa vitu mbalimbali ndani ya seti ya data. Kategoria ya 'HIV/AIDS-RELATED TERMS' ina idadi ya juu zaidi, ikionyesha kuwa ndiyo uainishaji wa kawaida zaidi miongoni mwa huluki zilizotolewa. Hii inapendekeza msisitizo mkubwa juu ya maneno yanayohusiana na VVU/UKIMWI ndani ya seti ya data. Lebo inayojitokeza zaidi ya pili ni 'ANTIRETROVIRAL DRUGS', ikifuatiwa na 'ORGANISATION' na 'GEOGRAPHICAL LOCATION'. Hii inaonyesha vitu vingi vinavyohusiana na dawa za matibabu ya HIV/AIDS, marejeleo ya mashirika, na vitu vya kijiografia.

## 4.1.2 HULUKI 20 ZA JUU

Chati ya upande wa kulia inaangazia huluki 20 bora katika makundi yote, zikipangwa kwa marudio kwa mpangilio wa kushuka. 'HIV' ni kitu kinachotajwa mara nyingi zaidi, kinakubaliana na uchunguzi kutoka kwenye chati ya kwanza kwamba 'MANENO YAYOHUSU HIV/AIDS' ni lebo inayotawala katika seti ya data. Kufuatia 'HIV', huluki kama vile 'World Health Organisation' na 'Nigeria' ni miongoni mwa zilizo maarufu zaidi. Huenda mambo hayo yakahusiana na kuripoti na kujadili VVU/UKIMWI katika mazingira ya afya ya dunia na maeneo ya nchi (Nigeria). Uwepo wa huluki kama 'PEP' (kinga baada ya kuathiriwa), 'tenofovir', 'lamivudine', 'efavirenz', 'lopinavir', na 'DTG' (dolutegravir) unaonyesha dawa maalum za antiretroviral au matibabu ambayo hutajwa mara nyingi, jambo linalolingana na masafa ya juu ya lebo ya 'DAWA ZA ANTIRETROVIRAL'. Huluki nyingine kama vile 'ARV' (antiretrovirals), 'HIV', 'ritonavir', 'UK', 'ARV', 'viral load', na 'dolutegravir' zinasisitiza zaidi vipengele vya kimatibabu na kijiografia vya VVU/UKIMWI kama maeneo makuu.

p06-01.png

Kielelezo 2: Mtazamo wa utabiri wa NER kwenye Data ya Maandishi Yasiyotambuliwa

p06-02.png

Kielelezo 3: Chati ya pau inayoonyesha usambazaji wa Marudio ya Lebo na Huluki 20 za Juu

ARV maarufu zaidi katika wingu la maneno ni lopinavir, ritonavir, tenofovir, na efavirenz. Hizi ni baadhi ya dawa zinazotumika na kuwa na ufanisi zaidi katika kategoria hii. Zinahusishwa na makundi tofauti ya ARV, kama vile vizuizi vya protease, nucleoside reverse transcriptase inhibitors, na nonnucleoside reverse transcriptase inhibitors. Utaratibu wa kawaida wa ARV nchini Nigeria ulikuwa Tenofovir/Lamivudine/Dolutegravir, uliotumiwa na 77.4% ya watu waliopokea ART iliyosaidiwa na PEPFAR. Dirlikov na wenzake, (2021). Maneno mengine katika wingu la maneno, kama vile "reverse transcriptase inhibitors" na "nucleoside", hupendekeza makundi ya dawa hizi au mifumo ya utendaji. Vizuizi vya reverse transcriptase huzuia kimeng'enya ambacho HIV inahitaji kutengeneza nakala za yenyewe, wakati nucleoside analogues ni vifaa vya ujenzi vya DNA vinavyovuruga mchakato wa uenezaji wa virusi. Maneno haya yanaonyesha utofauti na ugumu wa dawa za ARV na njia zao za utendaji.

p07-01.png

Kielelezo 4: Wingu la maneno kwa huluki zilizopewa jina la "DAWA ZA ANTIRETROVIRAL"

p07-02.png

Kielelezo cha 5: Ramani ya joto inayoonyesha kutokea kwa maeneo ambapo mazungumzo kuhusu VVU/UKIMWI na tiba ya kuzuia virusi vya UKIMWI yamekuwa mengi zaidi nchini Nigeria

Ramani ya joto iliyotolewa, ambayo ilifunikwa kwenye ramani ya kijiografia ya Nigeria, ilitafsiriwa ili kuonyesha pointi kadhaa muhimu za kuzingatia. Ilibainika kuwa kulikuwa na mkusanyiko mkubwa wa nukta za data katika katikati ya Nigeria, hasa karibu na Bauchi na Jos. Hii ilichukuliwa kuonyesha kutokea kwa juu au msongamano wa somo linalochunguzwa, ambalo linaweza kuwa sababu kama vile idadi ya kesi za VVU / UKIMWI, usambazaji wa vituo vya huduma za afya, au usambazaji wa ART. Uchunguzi zaidi ulifanywa wa mikusanyiko inayoonekana katika eneo la kusini-magharibi karibu na Ibadan, kaskazini mwa Lagos na kuelekea kusini-mashariki karibu na Enugu. Maeneo haya yalipendekezwa kuwakilisha vituo vya miji au maeneo mengine ya maslahi ya juu yanayohusiana na lengo la utafiti. Kinyume chake, ilionyeshwa kuwa mikoa ya kaskazini ya Nigeria ilionyesha shughuli chache kulingana na ramani ya joto, ikimaanisha ama umuhimu mdogo kwa utafiti au ukosefu wa pointi za data kutoka maeneo hayo. Ramani ya joto ilielezewa kama uwakilishi wa kuona ambao unaweza kuboresha kwa kiasi kikubwa uelewa wa usambazaji wa kijiografia na mifumo. Ilionekana kuwa na thamani hasa kwa kutambua maeneo yenye uwezekano wa kuingiliwa au utafiti zaidi katika muktadha wa afya ya umma na usambazaji wa rasilimali. Pia ilisisitizwa umuhimu wa kuhusisha data za picha na ukweli wa eneo husika na vyanzo vingine vya data ili kuhakikisha uchambuzi sahihi na wa kina.

## 5 MJADALA

## 5.1 UTENDAJI WA MODELI NA ATHARI ZAKE

Kiwango cha jumla cha F1-Score 83.27 kilichofikiwa na modeli ya NER kinaonyesha utendaji imara katika kutambua na kuainisha huluki kwa usahihi katika makundi yaliyoainishwa hapo awali. Vipimo vya ushabaha na kumbuko tambuzi katika makundi maalum, kama vile 'GEOGRAPHICAL LOCATION', 'ORGANISATIONS', 'HIV/AIDS-RELATED TERMS', na 'ANTIRETROVIRAL DRUGS', huakisi uwezo wa modeli kushughulikia tofauti fiche za lugha asilia katika miktadha mbalimbali. Kiwango hiki cha juu cha usahihi ni muhimu kwa kuhakikisha uaminifu wa data zilizotolewa, ambazo huunda msingi wa uchambuzi na maarifa yanayofuata.

## 5.1.1 ATHARI ZA USAMBAZAJI WA MARUDIO YA LEBO

Utawala wa 'HIV/AIDS-Related Terms' na 'Antiretroviral Drugs' katika usambazaji wa mara kwa mara wa lebo unaonyesha kiwango cha juu cha umakini wa umma kwa mada hizi kwenye mitandao ya kijamii na katika machapisho ya habari. Ushiriki huu unaonyesha wasiwasi wa jumla na ufahamu kuhusu VVU / UKIMWI na dawa zinazotumika, ikionyesha uwezekano wa utayari wa idadi ya watu kushiriki na kusaidia mipango ya kuingilia kati ya afya.

## 5.1.2 UMUHIMU WA HULUKI 20 ZA JUU

Umuhimu wa huluki kama vile 'HIV', 'WHO (Shirika la Afya Duniani)', 'Nigeria', na dawa mbalimbali za antiretroviral unasisitiza vipimo vya kimataifa na vya ndani vya mazungumzo ya HIV/AIDS nchini Nigeria. Uwepo wa mashirika ya kimataifa kama Shirika la Afya Duniani katika mjadala unasisitiza ushawishi wa sera za kimataifa za afya na miongozo juu ya mazoea na mitazamo ya kikanda. Kutajwa mara kwa mara kwa dawa maalum za antiretroviral kunaonyesha kuwa kuna msingi wa maarifa ya umma ambayo inaweza kutumiwa ili kuboresha utii kwa mipango ya ART na kutoa upatikanaji wa kutosha wa dawa hizi.

## 5.2 MAARIFA YA USAMBAZAJI WA KIJIOGRAFIA

Uchambuzi wa ramani ya joto unafunua ufahamu muhimu katika tofauti za kijiografia za mazungumzo ya VVU/UKIMWI nchini Nigeria. Mkusanyiko wa majadiliano katikati na kusini magharibi mwa Nigeria, hasa karibu na miji mikubwa kama Bauchi, Jos, Ibadan, na Enugu, inapendekeza maeneo haya kama maeneo muhimu kwa ufahamu wa VVU / UKIMWI na uwezekano wa viwango vya juu vya maambukizi ya VVU au changamoto za usambazaji wa ART. Kupungua kwa shughuli katika maeneo ya kaskazini kunaweza kuashiria kiwango cha chini cha mazungumzo ya umma kuhusu VVU/UKIMWI, huenda kutokana na sababu za kitamaduni, kijamii, au za usafirishaji/lojistiki, au kunaweza kuakisi pengo katika ukusanyaji wa data kutoka maeneo haya.

## 5.2.1 VIPENGELE VYA KIMKAKATI VYA USAMBAZAJI WA DAWA ZA ANTIRETROVIRAL

Ufahamu wa kijiografia ambao ramani ya joto hutoa ni wa thamani kwa kubuni mipango ya usambazaji wa dawa za antiretroviral. Mikoa yenye mjadala mkali inaweza kupewa kipaumbele kwa ajili ya kuingilia kati ili kutumia ushiriki wa umma uliopo na kushughulikia mahitaji ya juu au ufahamu. Kinyume chake, maeneo yenye ukali mdogo wa mazungumzo, hasa katika mikoa ya kaskazini, yanaweza kuhitaji kampeni maalum za kuongeza ufahamu na uchunguzi zaidi ili kuelezea sababu za msingi za mazungumzo yaliyopungua na mahitaji yasiyotimizwa.

## 5.2.2 VIKWAZO NA MIELEKEO YA BAADAYE

Ingawa utafiti huu unatumia mbinu za Geo-NLP za ubunifu kuchukua ufahamu muhimu kutoka kwa data ya maandishi yasiyopangwa, kuna vikwazo visivyoweza kuepukwa. Kutegemea mitandao ya kijamii na taarifa za habari kunaweza kushindwa kunasa kikamilifu misimamo na mahitaji ya watu wenye upatikanaji mdogo wa intaneti au wale ambao hawashiriki katika majadiliano ya umma kutokana na unyanyapaa au vikwazo vingine. Utafiti wa baadaye unaweza kujumuisha vyanzo vingine vya data, kama vile ushiriki wa moja kwa moja wa jamii na data ya kituo cha afya, ili kutoa picha kamili zaidi ya mazingira ya usambazaji wa dawa za antiretroviral nchini Nigeria. Matokeo ya utafiti pia yanasisitiza uwezekano wa kuunganisha ufahamu wa Geo-NLP na vyanzo vingine vya data, kama vile data za miundombinu ya epidemiolojia na huduma za afya, ili kuendeleza mbinu ya tabaka nyingi ya kupanga na kutekeleza uingiliaji wa afya.

## 6 HITIMISHO

Utafiti huu ulianzisha mbinu ya kimapinduzi ya kuboresha usambazaji wa dawa za antiretroviral nchini Nigeria kwa kutumia Geographic Natural Language Processing (Geo-NLP) kuchambua data za mitandao ya kijamii na habari. Modeli maalumu ya Utambuzi wa Huluki Zenye Majina (NER) iliundwa kuchuja maandishi yasiyo na muundo, ikifichua mifumo katika mazungumzo ya umma yanayohusiana na VVU/UKIMWI na tiba ya antiretroviral. Matokeo makuu yalijumuisha kutambua maeneo yenye mijadala iliyoongezeka na kubainisha maeneo yanayowezekana kwa ajili ya afua za kiafya zilizolengwa. Utafiti huo ulionyesha umuhimu wa Geo-NLP katika kubuni mikakati ya afya ya umma na kusisitiza utajiri wa vyombo vya habari vya kijamii na habari kama vyanzo vya data. Ingawa ulikuwa na ubunifu, utafiti huo pia ulitambua vikwazo vyake, hasa hatari ya kupuuza makundi ya watu yasiyowakilishwa vya kutosha. Utafiti huo ulisisitiza umuhimu wa kuunganisha maarifa haya na aina nyingine za data ili kuonyesha picha kamili ya mazingira ya afya, ukichangia katika mapambano ya kimataifa dhidi ya janga la VVU/UKIMWI na kusukuma mbele utafiti wa afya ya umma kupitia ushirikiano wa kitaaluma mbalimbali.

## MAREJEO

Conway, M., Hu, M., & Chapman, W. W. (2019). Recent Advances in Using Natural Language Processing to Address Public Health Research Questions Using Social Media and ConsumerGenerated Data. Yearbook of Medical Informatics, 28(01), 208–217. https://doi.org/10.1055/s-0039-1677918

Dirlikov, E., Jahun, I., Odafe, S. F., et al. (2021). Rapid Scale-up of an Antiretroviral Therapy Program Before and During the COVID-19 Pandemic — Nine States, Nigeria, March 31, 2019–September 30, 2020. MMWR. Morbidity and Mortality Weekly Report, 70(12), 421–426. https://doi.org/10.15585/mmwr.mm7012a3

Federal Ministry of Health. (2020). Nigeria Essential Medicines List 2020 7th Edition.

Gammino, V. M., Nuhu, A., Chenoweth, P., et al. (2014). Using Geographic Information Systems to Track Polio Vaccination Team Performance: Pilot Project Report. Journal of Infectious Diseases, 210(suppl 1), S98–S101. https://doi.org/10.1093/infdis/jit285

National Agency for the Control of AIDS (NACA). (2021). NATIONAL HIV AND AIDS STRATEGIC FRAMEWORK 2021-2025. https://www.naca.gov.ng/wp-content/uploads/2022/03/National-HIV-and-AIDS-Strategic-Framework-2021-2025-Final.pdf

Nikfarjam, A., Sarker, A., O'Connor, K., Ginn, R., & Gonzalez, G. (2015). Pharmacovigilance from social media: mining adverse drug reaction mentions using sequence labelling with word embedding cluster features. Journal of the American Medical Informatics Association, 22(3), 671–681. https://doi.org/10.1093/jamia/ocu041

Olutuase, V. O., Iwu-Jaja, C. J., Akuoko, C. P., Adewuyi, E. O., & Khanal, V. (2022). Medicines and vaccines supply chains challenges in Nigeria: a scoping review. BMC Public Health, 22(1), 11. https://doi.org/10.1186/s12889-021-12361-9
