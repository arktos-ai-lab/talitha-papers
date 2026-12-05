> Machine translation (sw) of "Neural Morphological Tagging for Nguni Languages" by Cael Marquard, Simbarashe Mawere, Francois Meyer, https://aclanthology.org/2025.africanlp-1.31/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchambuzi wa Umbo la Maneno kwa Lugha za Nguni

Cael Marquard, Simbarashe Mawere, Francois Meyer

**Taasisi**  
Cael Marquard∗  
Simbarashe Mawere∗  
Francois Meyer  
Department of Computer Science  
University of Cape Town  
, 

## Muhtasari

Uchanganuzi wa kimofolojia ni kazi ya kutenganisha maneno kuwa mofimu, vitengo vidogo vya maana katika lugha, na kuweka lebo kwa majukumu yake ya kisarufi. Ni kazi yenye changamoto hasa kwa lugha zinazojumlisha, kama vile lugha za Nguni za Afrika Kusini, ambazo huunda maneno kwa kuunganisha morfemi nyingi. Mfumo wa uchanganuzi wa mofolojia unaweza kujengwa kama mkondo wa uchakataji wenye vipengele viwili tofauti, kigawanyaji kinachofuatiwa na kiwekaji lebo. Makala hii inachunguza matumizi ya mbinu za neva ili kujenga viambishi vya kimaumbo kwa lugha nne za Nguni. Tunalinganisha aina mbili za mbinu: kufunza vibainishi vya mfuatano wa neva (LSTM na CRF za neva) kutoka mwanzo na kurekebisha vizuri modeli za lugha zilizofunzwa awali. Tunalinganisha utendaji katika makundi haya mawili, na pia dhidi ya kichanganuzi cha kimofolojia cha jadi chenye msingi wa kanuni. Vibainishi vya neva vinazidi kwa urahisi msingi unaotegemea kanuni na modeli zilizofunzwa kutoka mwanzo huwa na mwelekeo wa kuzidi modeli zilizofunzwa mapema. Tunalinganisha pia matokeo ya uchanganuzi kati ya vigawanyaji tofauti vya awali na kwa vipengele mbalimbali vya pembejeo za kiisimu. Matokeo yetu yanathibitisha uwezekano wa kutumia vitambulisho vya neva kulingana na vigawanyaji vya mofolojia vilivyopo kwa lugha za Nguni.

## 1 Utangulizi

Kipengele kidogo zaidi cha maana ya lugha ambacho neno kinaweza kugawanywa ndani yake kinajulikana kama morfimu (Matthews, 1991). Uchambuzi wa mofolojia ni kazi ya kutambua jukumu la kisarufi la kila mofimu ndani ya neno (Puttkammer na Du Toit, 2021). Kwa mfano, "izinhlobo" (maana yake "aina" katika isiZulu) imegawanywa katika mofimu "i-zin-hlobo", ambayo huchanganuliwa kama "i[NPrePre10] - zin[BPre10] - hlobo[NStem]" (Gaustad na Puttkammer, 2022) (angalia Kielelezo 1). Kila tagi iliyo katika mabano inaweka lebo kwenye mofimu iliyotangulia ikionyesha kazi yake ya kisarufi na ngeli (ikiwa inafaa).

p01-01.png

Kielelezo 1: Uchanganuzi wa kimofolojia kama mchakato wa hatua mbili. Tunajikita katika uwekaji lebo, tukifunza viwekaji lebo vyetu kwenye matokeo ya vigawanyaji vya kimofolojia vilivyopo tayari.

Taarifa za umbo la maneno ni muhimu hasa kwa lugha za Nguni, kundi la lugha zinazohusiana (isiNdebele, isiXhosa, isiZulu, na Siswati) zinazozungumzwa katika Afrika Kusini na zaidi ya wasemaji milioni 23 wa lugha ya nyumbani (Eberhard et al., 2019). Lugha za Nguni ni za kuunganisha, ikimaanisha kuwa maneno mengi hutengenezwa kwa kuunganisha morfemi nyingi (Taljard na Bosch, 2006). Pia huandikwa kwa kuunganisha—mofimu huunganishwa kuwa neno moja la kiothografia (linalotengwa kwa nafasi) (Taljard na Bosch, 2006). Hii inaweza kuzalisha umbo la maneno marefu na changamano linalojumuisha mofimu kadhaa, kama vile neno la isiXhosa "andikambuzi", ambalo linamaanisha "sijawauliza bado", lililoundwa na mofimu "a", "ndi", "ka", "m", "buza", na "i".

Kwa matokeo ya utata huu wa kimorfolojia, uchambuzi wa kimorfolojia ni kazi ngumu lakini muhimu kwa lugha za Nguni. Licha ya hayo, kuna vichanganuzi vichache vya kimofolojia vinavyopatikana kwa lugha za Nguni.

Zaidi ya hayo, hakuna vichanganuzi vya kimofolojia vilivyopo vinavyotumia mbinu za neva, licha ya faida zake zilizothibitishwa za utendaji kazi kwa shughuli za ufafanuzi wa lugha (Min et al., 2023). Katika makala hii tunachunguza uwezekano wa vichanganuzi vya kimofolojia vya neva kwa lugha za Nguni.

Uchambuzi wa kimofimu unaweza kuonekana kama mchakato wa hatua mbili (Tsarfaty et al., 2013; Puttkammer and Du Toit, 2021), ambapo maandishi ya asili kwanza hugawanywa kuwa mofimu, ambayo kisha huwekwa lebo za kimofimu. Sehemu ya kwanza ya mchakato huu inajulikana kama ugawaji wa kimofolojia, wakati sehemu ya pili inajulikana kama uwekaji lebo za kimofolojia. Tunaonyesha kwa picha msururu huu wa hatua kwa neno la isiZulu "izinhlobo" katika Kielelezo 1. Katika kazi hii tunazingatia kazi ndogo ya pili, uwekaji lebo za kimofolojia. Badala ya kufunza mifano kwa ajili ya kazi nzima, tunatumia vigawaji vya kimofolojia vilivyopo tayari kwa lugha za Nguni (Moeng et al., 2021) na kufunza vitambulishi vya neva juu ya matokeo yao.

Tunafunza aina mbili za vitambulishi vya neva – vitambulishi vya mfuatano vya neva vilivyofunzwa kutoka mwanzo na mifano ya lugha iliyofunzwa awali iliyorekebishwa (PLMs). Mifumo yetu iliyofundishwa kutoka mwanzo ni bi-LSTM (Hochreiter na Schmidhuber, 1997) na uwanja wa nasibu wa masharti (CRF) (Lafferty et al., 2001) zenye sifa za bi-LSTM, zikitumia sifa za ingizo za kiwango cha mofimu au herufi. Kwa PLMs, tunafanya fine-tuning ya XLM-R-large (Conneau et al., 2020), Afro-XLMR-large (Alabi et al., 2022), na Nguni-XLMR-large (Meyer et al., 2024), ambazo kwa mtiririko huo zinawakilisha viwango tofauti vya ufunikaji wa lugha za Nguni.

Tunaunda vitambulishi vya neva kwa kuzingatia aina mbili za ugawaji wa kimofolojia: ugawaji wa kikanoni na wa kijuujuu (Cotterell et al., 2016). Ugawaji wa kikanuni hutenganisha neno kuwa mofimu zake, katika umbo lao sanifu (lililoundwa awali). Kwa mfano, neno la isiXhosa "zobomi" linagawanywa kikanoni kuwa "za-u-(bu)-bomi", ambapo baadhi ya mofimu hupitia mabadiliko ya tahajia katika utungaji wa neno (Gaustad na Puttkammer, 2022). Neno "morfema" linatokana na neno la Kigiriki μορφή, morphē, ambalo linamaanisha sura ya nje ya kitu. Kwa mfano, "zobomi" linagawanywa kwa uso kuwa "zo-bomi". Kama ilivyoonyeshwa na mfano huu, mgawanyiko wa kanuni na ngazi ya uso wa neno unaweza kutofautiana.

Tunatathmini mifano yetu yote katika mipangilio miwili. Katika ya kwanza, tunajaribu viambishi vyetu kwenye ugawaji wa kimofolojia unaopatikana katika seti yetu ya data ya kazi (Gaustad na Puttkammer, 2022). Hii inatoa mazingira yaliyoboreshwa ambapo tunatathmini mifano yetu kwenye ugawaji uliofafanuliwa kwa usahihi, ambao tunajua kuwa ni sahihi, ukitenga utendaji wa utambulishaji kutoka kwa makosa ya ugawaji. Katika mazingira ya pili, tunajaribu viambishi vyetu kwenye ugawaji unaozalishwa na vigawaji vya neva vya Moeng et al. (2021). Hizi ni migawanyiko iliyotabiriwa na mfano, kwa hivyo baadhi ya migawanyiko haitalingana na mipaka ya kimorfolojia. Hii inaweza kusababisha uenezaji wa makosa, ambapo makosa ya ugawaji hupunguza utendaji wa utambulishaji. Hata hivyo, pia inatupatia makadirio ya jinsi vitambulishi vyetu vinavyofanya katika mazingira halisi ambapo mchakato mzima wa uchanganuzi wa kimofolojia unatabiriwa na miundo ya neva.

Kwa ujumla, tunatathmini vibadala vinne vya kila usanidi wa modeli – vilivyofunzwa kwenye ugawaji wa kikanuni/wa kijuujuu, na kupimwa kwa mtiririko huo kwenye ugawaji uliofafanuliwa na wataalamu (rejeleo)/uliotabiriwa na modeli. Utafiti wetu ni uchunguzi wa kina wa uwezo wa vichanganuzi vya neva kwa lugha zote nne za Nguni. Matokeo yetu makuu yanaweza kufupishwa kama ifuatavyo:

Uchanganuzi wa neva unashinda kwa urahisi msingi wetu unaotegemea sheria, na hivyo kuthibitisha faida ya ugawaji na uwekaji tagi unaoendeshwa na data.

Vifaa vya kutaja mfuatano wa neva vilivyofunzwa kutoka mwanzo hushinda PLM zilizobadilishwa katika kazi ndogo ya kutaja umbo la neno.

Bila upatikanaji wa ugawaji wa kimofolojia uliofafanuliwa kwa usahihi, ugawaji wa kikanuni mara kwa mara husababisha utendaji bora wa uchanganuzi kuliko ugawaji wa uso.

Sisi ndio wa kwanza kutumia mifumo ya neva ili kufunza vitambulishi vya umbo kwa lugha za Nguni. Kwa kadiri ya ufahamu wetu, matokeo yetu ya uchanganuzi wa kimofolojia yanawakilisha utendaji wa hali ya juu. Mifumo yetu inaweza kutumika kuunganisha taarifa za umbo katika mifumo ya NLP ya hatua zinazofuata, jambo linalo na uwezo wa kuboresha utendaji kwa lugha za Nguni zenye umbo changamano.

## 2 Kazi Zinazohusiana

Uchambuzi wa mofolojia umechunguzwa sana katika NLP (Tsarfaty et al., 2013; Klemen et al., 2023). Kijadi, hufanywa kwa kujumuisha sheria za kisarufi na kimofolojia kutoka lugha husika ndani ya kigeuzi cha hali zenye kikomo. Hii ni mchakato unachukua muda ambapo wanasayansi wa lugha huunda sheria zilizotengenezwa kwa mikono (Chapin na Norton, 1968). Kama katika kazi zingine za annotasheni ya lugha (Min et al., 2023), mifano ya neva hutoa mbinu ya ufanisi, suluhisho lililoongozwa na data kwa uchanganuzi wa mofolojia.

Kazi kadhaa zimefundisha mfano mmoja kwa uchanganuzi wa kimofolojia, zikifanyia kwa pamoja ugawaji wa kimofolojia na uwekaji lebo (Seker na Tsarfaty, 2020a; Aleçakır, 2020; Abudouwaili et al., 2023; Yshaayahu Levi na Tsarfaty, 2024). Kwa njia nyingine, Tsarfaty et al. (2013) wanapendekeza muundo wa hatua mbili kwa ajili ya kuchambua lugha zenye utajiri wa kimaumbo kwa kuzigawa kwanza katika mofimu zao na kisha kuzitaja mofimu hizo kwa vitambulisho. Kutokana na kuwepo kwa vikundi vya mofolojia kwa lugha za Nguni (Moeng et al., 2021), tunachagua kutumia mbinu hii ya hatua mbili, iliyoonyeshwa katika Kielelezo 1. Licha ya upungufu wa uenezaji wa makosa, mafunzo ya vitambulishi vya neva pekee ni rahisi zaidi kuliko mafunzo ya mifano ya pamoja ya utambulishaji-ugawaji. Njia hii pia ina muundo wa kawaida zaidi, ikiruhusu vigawanyiko bora zaidi kubadilishwa ndani ya wakati ambapo vinatengenezwa.

Kazi kadhaa zimeunda vigawanyaji vya mofolojia, vitambulishaji, na vichanganuzi kwa lugha za Kinguni. ZulMorph (Bosch et al., 2008) ni kigawanyaji na kitambulishaji cha kisheria kinachotegemea kanuni kwa ajili ya isiZulu, chenye msingi wa vipitishio vya hali-kikomo. Puttkammer na Du Toit (2021) wameunda vigawanyaji vya kanuni na vitambulishi vya kanuni vinavyotegemea data (si vya neva) kwa lugha zote nne za Nguni. Wameatumia TiMBL (Daelemans et al.), pakiti ya kujifunza inayotegemea kumbukumbu, kwa hatua ya ugawaji, na MarMoT (Björkelund et al., 2013; Mueller et al., 2013), mnyororo wa CRF unaojifunza, kwa hatua ya uwekaji tagi. Moeng et al. (2021) walikuwa wa kwanza kutumia mbinu za neva kwa ugawaji, wakitumia CRFs (Lafferty et al., 2001), LSTMs (Hochreiter na Schmidhuber, 1997), na Transformers (Vaswani et al., 2023) kufundisha vigawaji vya kanuni na vya usoni kwa lugha zote nne za Nguni. Waligundua kuwa CRFs zisizo za neva zilikuwa bora kwa kugawanya uso, wakati Transformers zilifanya vizuri zaidi kuliko mbinu zingine katika kugawanya kanuni. Licha ya maendeleo ya hivi karibuni katika mifano ya neva, kama vile mfuatano-hadi-mfuatano (Akyürek et al., 2019) na mifano ya kuweka lebo kwenye mfuatano (Ma na Hovy, 2016), hakuna viweka lebo vya kimofolojia vya neva vinavyopatikana kwa sasa kwa lugha za Nguni.

## 3 Mifano ya Kufanya Lebo

Sasa tunatanguliza vitambulishi vyetu vya kimofolojia vya neva. Mifano yetu imefundishwa kwa kutumia mfuatano wa mofimu zilizogawanywa mapema kama ingizo, na zimeagizwa kuweka lebo ya kimorfolojia kwa kila mofimu. Kwa kuzingatia kijenzi cha uwekaji tagi za kimofolojia cha mtiririko wa uchanganuzi wa kimofolojia (Kielelezo 1), tunaweza kutumia mbinu zilizoimarika za uwekaji tagi za mfuatano kwa kutumia mitandao ya neva.

## 3.1 Watambulishaji wa mfuatano wa neva

Tunafunza aina mbili za mifano ya neva kutoka mwanzo: mitandao ya kumbukumbu ya muda mrefu fupi ya pande mbili (bi-LSTM) (Hochreiter na Schmidhuber, 1997) na uga nasibu wa masharti (CRFs) (Lafferty et al., 2001) yenye vipengele vya bi-LSTM. Bi-LSTMs hapo awali zilitumika kwa mafanikio kwa POS tagging (Pannach et al., 2022) na sehemu za mofolojia (Moeng et al., 2021) kwa lugha za Nguni.

CRFs ni mifano ya kihisabati ya uwezekano kwa ajili ya uwekaji lebo kwenye mfuatano. CRF hukadiria uwezekano wa mtiririko wa matokeo (lebo) uliotolewa kwa kuiga utegemezi wa lebo kwa kila moja, pamoja na utegemezi wao kwa mtiririko wa pembejeo. Tunatumia CRF za mnyororo wa mstari kwa sababu ya utata wao mdogo wa kikokotoo (ikilinganishwa na CRF za daraja la juu). Kwa kawaida, CRF hutumia seti ya vipengele vilivyotengenezwa kwa mikono ili kuainisha uwezekano (Moeng et al., 2021). Hata hivyo, badala ya kubuni vipengele hivi kwa mikono, mtandao wa neva unaweza kutumika kujifunza vipengele kutoka kwa data kwa utaratibu (Moeng et al., 2021; Lample et al., 2016; Ma and Hovy, 2016). Tunachagua bi-LSTM kuzalisha vipengele hivi, kwani hii imethibitishwa hapo awali kuwa na mafanikio katika uwekaji tagi za POS (Pannach et al., 2022) na ugawaji wa kimofolojia (Moeng et al., 2021) kwa lugha za Nguni.

Tulifanya majaribio na chaguo kadhaa za muundo kwa mifano yetu ya neva iliyofunzwa kutoka mwanzo, tukibadilisha vigezo vifuatavyo:

Kiwango cha kipengele. Mifano ilifundishwa kwa vipengele vya pembejeo vya kiwango cha mofimu au kiwango cha herufi, vikiwakilishwa na upachikaji uliojifunza katika hali zote mbili. Kwa sifa za kiwango cha mofimu, tulibadilisha mofimu nadra (<2 mifano katika data zoezi) na kipashio msingi maalum kisichojulikana ili kusaidia mfano kujumlisha data isiyoonekana. Kwa vipengele vya kiwango cha herufi, tulijumlisha upachikaji wa herufi ili kutoa upachikaji wa pembejeo wa kiwango cha mofimu. Mifano ya uso pia ina toleo la herufi ndogo za sifa hizi.

Kiwango cha muktadha. Mifano ilifundishwa juu ya maneno ya pekee kwa kujitenga, au juu ya sentensi nzima. Lengo letu lilikuwa ni kuchunguza kama muktadha wa ziada uliopo kwa mifano ya mlolongo wa kiwango cha sentensi ungeboresha utendaji.

p04-01.png

Jedwali 1: Mifano mitatu kutoka sehemu ya isiXhosa ya seti ya data iliyotumika katika majaribio yetu (Gaustad na Puttkammer, 2022). Vipengele muhimu pekee ndivyo vimejumuishwa.

## 3.2 Miundo ya lugha iliyofunzwa awali

Tunafanya uboreshaji wa mifumo mitatu ifuatayo ya PLM kwenye kazi yetu:

1. XLM-R-large (Conneau et al., 2020): PLM ya lugha nyingi sana iliyofunzwa kwa lugha zaidi ya 100, ikiwa ni pamoja na isiXhosa.

2. Afro-XLMR-large (Alabi et al., 2022): XLM-R iliyofunzwa awali zaidi kwenye lugha 20 za Afrika, ikijumuisha isiXhosa na isiZulu.

3. Nguni-XLMR-large (Meyer et al., 2024): XLM-R iliyobadilishwa kwa ajili ya lugha nne za Nguni.

Mifano ilichaguliwa kuwakilisha viwango vya kuongezeka vya ufikiaji wa lugha ya Nguni kabla ya mafunzo: XLM-R inajumuisha data ndogo ya Nguni (isiXhosa pekee), Afro-XLMR inaongeza isiZulu, wakati Nguni-XLMR hasa inalenga lugha zote nne za Nguni. Tunachunguza kiwango ambacho viwango hivi tofauti vya ujumuishaji wa lugha za Nguni vinaathiri utendaji wa mchakato unaofuata.

## 4 Mpangilio wa Majaribio

## 4.1 Seti ya Data

Tunatumia seti ya data iliyoainishwa kimofolojia iliyotengenezwa na Gaustad na Puttkammer (2022). Ina sentensi kutoka machapisho ya serikali ya Afrika Kusini, ambapo kila neno linafafanuliwa kwa uchanganuzi wake wa kimofolojia (ugawaji na vitambulisho, kama inavyoonyeshwa katika Jedwali 1), lemma, na aina za maneno. Lina aya 1,431 zinazolingana zenye maneno takriban 50k kwa kila lugha. Data imegawanywa awali kwa asilimia 90/10 katika seti za mafunzo/ujaribio. Seti ya data ina ugawaji wa kisheria wa kiwango cha dhahabu pekee, hivyo ugawaji wa uso wa kiwango cha dhahabu ulipatikana kupitia skripti iliyotolewa na Moeng et al. (2021). Ugawaji uliotabiriwa kwa umbo la kawaida na la uso uliundwa kwa kutumia mbinu ya Moeng et al. (Moeng et al., 2021) kwenye safu ya maandishi ghafi ya seti ya data.

## 4.2 Mipangilio ya Miundo

Mifano yetu yote ni monolingually mafunzo na tathmini ya isiNdebele, isiXhosa, isiZulu, au Siswati.

Tunatathmini matoleo manne ya kila modeli ya neva, tukibadilisha pembejeo za kimofolojia kwa njia zifuatazo.

Sisi treni mifano kwa ajili ya aina zote mbili za mgawanyiko morphological, kuruhusu sisi kutathmini ugumu wao husika.

Ugawaji wa kikanuni: kuvunja maneno katika mofimu sanifu (k.mf., "zobomi" → "za-u-(bu)-bomi").

Ugawaji wa uso: kutenganisha maneno kuwa mofu kama zinavyoonekana katika maumbo yaliyojengwa (k.m., "zobomi" → "zo-bomi").

Ugawaji wa awali Wakati wa majaribio, tunatathmini utendaji katika hali zote mbili: zile zilizoboreshwa na zile za vitendo.

Ugawaji ulio na maelezo ya dhahabu: tumia vitambulisho moja kwa moja kwenye ugawaji wa kimofolojia ulio na maelezo ya kiisimu na kiwango cha dhahabu kutoka kwenye seti ya data ya kazi (Gaustad and Puttkammer, 2022). Hii inatoa mazingira yaliyoboreshwa ambapo ugawaji wa kimofolojia unajulikana kuwa sahihi, na kutenganisha utendaji wa utambulishaji kutoka kwa makosa ya ugawaji.

Ugawaji uliotabiriwa na mfano: tumia vigawaji kwenye ugawaji uliotengenezwa na vigawaji vya neva (Moeng et al., 2021). Tunafunza upya CRF zao zilizotegemea sifa na Transformers kwenye seti yetu ya mafunzo ili kulingana na mpangilio wetu wa data. Hii inaiga mnyororo wa kazi wa ulimwengu halisi ambapo ugawaji unatabiriwa, ikiruhusu usambazaji wa makosa kutoka ugawaji hadi uwekaji tagi.

## 4.3 Tathmini

Tunatumia alama ya F<sub>1</sub> kutathmini mifano yetu. Tunatathmini tu utendaji wa uwekaji tagi za kimofolojia, tofauti na uchanganuzi kamili wa kimofolojia (ugawaji + uwekaji tagi). Hata hivyo, kuweka lebo kwa asili inategemea ugawaji katika mpangilio wetu, kwa sababu mifano inafundishwa kwenye mfululizo wa mofimu ambazo zimegawanywa mapema.

Katika mazingira yetu ya kugawanya yaliyotabiriwa kwa mfano, makosa katika kugawanya yaliyotabiriwa kwa mofolojia yanaweza kusababisha mofimu chache au zaidi zilizotabiriwa kuliko lebo za mofolojia. Kwa matokeo hayo, katika baadhi ya hali tunapaswa kuhesabu alama ya F<sub>1</sub> kwa mlolongo wa lebo zilizotabiriwa na lengo zenye urefu tofauti. Tunatumia alama ya F<sub>1</sub> ya seti nyingi zilizolinganishwa iliyopendekezwa na Seker na Tsarfaty (2020b). Hii ni marekebisho ya alama ya sehemu iliyolinganishwa ya F<sub>1</sub> iliyotumika katika CoNLL18 (Zeman na Hajič, 2018). Tofauti kuu ni kwamba alama ya F<sub>1</sub> ya seti rudufu zilizolinganishwa inategemea hesabu za vipashio msingi kwenye makutano ya seti rudufu kati ya mfuatano lengwa na uliotabiriwa, ili kutatua tofauti za urefu kati ya lengo na utabiri.

p05-01.png

Jedwali 2: Masafa ya vigezo vya juu ya utafutaji wetu wa gridi.

Tunaripoti macro F<sub>1</sub> na micro F<sub>1</sub> katika matokeo yetu. Micro F<sub>1</sub> inakokotolewa kwa kuhesabu idadi ya chanya halisi/hasi halisi na chanya hadaifu/hasi hadaifu kwa madarasa yote. Kwa hiyo alama za kawaida zaidi zina athari kubwa zaidi kwenye alama ya Micro F<sub>1</sub>. Kwa kutumia lebo moja kwa kila kitu, ni sawa na usahihi. Macro F<sub>1</sub> inahesabu alama ya F<sub>1</sub> kwa kila ngazi na kuzichanganya, ikizipa uzito sawa kwa lebo zote bila kujali mzunguko. Alama ya juu ya macro F<sub>1</sub> inaonyesha utendaji mzuri katika lebo zote, ikiwa ni pamoja na aina za lebo nadra. Tulilenga macro F<sub>1</sub> wakati wa kurekebisha vigezo vya juu na wakati wa kujadili matokeo yetu, kwa sababu tunaona ni muhimu kwa mifano yetu kutenda vizuri kwenye lebo nadra. Seti yetu ya data ya tathmini (Gaustad na Puttkammer, 2022) haijasawazishwa kutoka kwa mtazamo wa lebo, kwa hiyo macro F<sub>1</sub> ni kipimo chenye changamoto zaidi cha kuboresha kuliko micro F<sub>1</sub>.

## 4.4 Vigezo vya juu

Seti ya data iliyochorwa kwa sifa za kimofolojia (Gaustad na Puttkammer, 2022) imegawanywa katika seti za mafunzo na majaribio, lakini haijumuishi seti ya uthibitishaji. Ili kuzuia kuzoea kupita kiasi vigezo vya juu kwa seti ya jaribio, tulitengeneza seti yetu ya uthibitisho iliyohifadhiwa kutoka 10% ya seti ya mafunzo. Mipangilio ya vigezo vya juu ilirekebishwa ili kuongeza alama za F<sub>1</sub> jumla kwenye seti ya data ya uthibitishaji.

Kwa mifano yetu iliyofundishwa kutoka mwanzo, tulifanya utafutaji wa gridi katika masafa ya vigezo vya juu vilivyoonyeshwa kwenye Jedwali 2. Tulirekebisha mipangilio yetu ya vigezo vya juu kwa isiZulu pekee, kwa sababu kujumuisha lugha nyingine kungesababisha utafutaji wa gridi usiowezekana kimahesabu. Mara tu vigezo bora zaidi vya isiZulu vilipopatikana, mipangilio hii ilitumika kwa lugha nyingine. Kwa PLM zetu, tulifanya pia utafutaji wa gridi juu ya parameta juu za kurekebisha modeli kwenye gridi iliyoonyeshwa kwenye Jedwali 2.

Baada ya kukubaliana na mipangilio yetu ya mwisho ya vigezo vya juu kulingana na utendaji wa seti ya uthibitishaji, tulifunza upya mifano kwenye seti kamili ya asili ya mafunzo (ikijumuisha seti yetu mpya ya uthibitishaji) na kuitathmini kwenye seti ya majaribio. Kwa kila mpangilio wa mfano, tunafunza/kufanya fine-tuning ya mifano mitano yenye mbegu tofauti za nasibu na kuripoti wastani wa vipimo cha tathmini.

## 4.5 Misingi ya Ulinganisho

Tunalinganisha mbinu zetu za neva na ZulMorph (Bosch et al., 2008), mchanganuzi wa kawaida unaotegemea kanuni kwa lugha ya IsiZulu. ZulMorph inategemea transducers za hali finyi zenye kanuni za sarufi, mizizi, na viambishi vilivyochanganywa kwa mikono kwa lugha ya isiZulu. Tunatumia onyesho la ZulMorph (Pretorius na Bosch, 2018) ili kutathmini utendaji wake kwenye seti ya majaribio. Kwa kuwa ZulMorph inagawanya na pia kutambulisha data ya ingizo, tunailinganisha na vitambulishi vyetu vilivyopimwa kwenye migawanyiko iliyotabiriwa na mfano.

## 5 Matokeo

Matokeo yanayotokana na ugawaji uliofafanuliwa kwa dhahabu yameonyeshwa katika Jedwali la 3, huku yale yanayotokana na ugawaji uliotabiriwa na modeli yameonyeshwa katika Jedwali la 4.

Kwa ujumla, matokeo yetu yanaonyesha ufanisi wa mifano ya neva katika kazi ngumu ya kuweka tagi za mofolojia kwa lugha za Nguni. Mifano yetu yenye utendaji bora zaidi inayotegemea ugawaji wa kanuni uliofafanuliwa kwa dhahabu kwa mara kwa mara inafikia alama za micro F<sub>1</sub> zaidi ya 90% na alama za macro F<sub>1</sub> zaidi ya 60%. Hata bila upatikanaji wa ufafanuzi wa kimorfolojia wa dhahabu, kwa mifano iliyopimwa kwenye ugawaji wa kanuni uliopendekezwa na Moeng et al. (2021), mifano yetu bora kwa mara kwa mara inafikia alama za micro F1 zaidi ya 80% na alama za macro F<sub>1</sub> zaidi ya 55%. Hii inathibitisha uwezekano wa kuweka msingi wa mkondo mzima wa uchanganuzi wa kimofolojia kwenye mifano ya neva.

Ulinganisho na uchanganuzi wa kikanuni Miundo ya neva inaizidi kwa urahisi kanuni yetu msingi, ZulMorph, katika uwekaji tagi wa kimofolojia wa isiZulu. ZulMorph (Pretorius na Bosch, 2018) hupata makro F<sub>1</sub> ya 34% na mikro F<sub>1</sub> ya 71.8% kwenye seti ya majaribio. Mifano yetu yote ya isiZulu inapita kwa mbali ufanisi huu, ikiwa na F<sub>1</sub> za makro kutoka 43.1% hadi 60% na F<sub>1</sub> za mikro kutoka 72.7% hadi 85.8%.

p06-01.png

Jedwali 3: Matokeo ya mifano iliyotathminiwa kwenye ugawaji wa rejeleo uliofafanuliwa na wataalamu, yakiwa katika asilimia. Hii inatoa mazingira ya mafunzo yaliyobuniwa kuwa bora kabisa ambapo ugawaji wote wa kimofolojia ni sahihi, tukiruhusu kutenganisha utendaji wa uwekaji tagi wa kimofolojia. Mifano bora kwa kila mbinu (iliyofunzwa awali au kutoka mwanzo) imeandikwa kwa herufi nzito, wakati bora kwa kila aina ya ugawaji (ya uso au ya kikanuni) imepigiwa mstari.

Kwa kuwa ZulMorph inategemea kanuni na ina mashina na viambishi vilivyowekwa kwa mkono, ina uwezekano wa kushindwa kujumlisha kwa data ambayo haijaonekana. Kwa mfano, ZulMorph ilishindwa kugawanya na kuchambua "wezentuthuko", na badala yake ilitoa "wezentuthuko +?". Kwa upande mwingine, mifano ya neva haijumuishi kwa uwazi habari yoyote. Mifano inaweza kuainisha maandishi hata wakati kuna mofimu zisizojulikana zilizopo katika maandishi, kulingana na mazingira ya mofimu zinazojulikana.

Macro dhidi ya Micro F<sub>1</sub>: Macro F<sub>1</sub> ni mara kwa mara chini kuliko alama zinazolingana za micro F<sub>1</sub>. Hili linaangazia mojawapo ya ugumu wa utambulishaji wa kimofolojia kwa lugha za Nguni. Seti ya lebo ni kubwa na imesambazwa kwa njia isiyo na ulinganifu katika seti ya data, jambo linalofanya iwe changamoto kuiga kwa usahihi lebo nadra. Ukosefu huu wa uwiano ungeelezea kutolingana kati ya makro na mikro F<sub>1</sub> kwa miundo ya neva, kwa sababu haionyeshwi vyema vitambulisho vya nadra wakati wa mafunzo. Hata hivyo, kutofautiana huendelea kwa ZulMorph (Bosch et al., 2008) (angalia Jedwali 4), ambayo inategemea kanuni zilizoelezwa kisarufi, kinyume na kuwa inayoendeshwa na data. Hii inaweza kuashiria kwamba baadhi ya vitambulisho ni vigumu zaidi kutofautisha.

## 5.1 Mafunzo ya vitambulishi vya neva kuanzia mwanzo

Kama ilivyoonyeshwa katika Jedwali 3 na 4, mifano ya ngazi ya sentensi iliyofundishwa kutoka mwanzo ilionekana kuwa bora kuliko wenzao wa ngazi ya neno. Miundo ya kiwango cha sentensi hufunzwa kwenye sentensi nzima kama muktadha, jambo ambalo linaweza kuwaruhusu kutumia utegemezi wa kisarufi ili kuboresha uwekaji lebo. Kwa mfano, katika sentensi ya Kixhosa "ipolisa liyahamba", neno "ipolisa" liko katika darasa la majina 5. Kiambishi awali kifupi "i" ("ipolisa") ni cha utata na pia kinatokea katika nomino za ngeli 9, kama vile "iteksi". Hata hivyo, kukiunganisha na kiambishi awali cha upatanisho wa kiima cha ngeli 5 "li" ("liyahamba") kunatoa taarifa zinazohitajika ili kutenganisha kwa usahihi na kuweka lebo "ipolisa" kama ngeli 5.

p07-01.png

Jedwali 4: Matokeo ya mifano iliyotathminiwa kwenye ugawaji uliotabiriwa na mfano, yakiwa katika asilimia. Hii inatathmini matumizi ya pamoja ya mbinu za neva kwa ugawaji na uwekaji tagi, bila upatikanaji wa ufafanuzi wa kimofolojia. Mifano bora kwa kila mbinu (iliyofunzwa awali au kutoka mwanzo) imeandikwa kwa herufi nzito, wakati bora kwa kila aina ya ugawaji (ya uso au ya kikanuni) imepigiwa mstari.

Upachikaji wa kiwango cha mofimu ulishinda upachikaji wa jumla ya herufi. Ingawa mtu angetarajia uigaji wa kiwango cha herufi kuboresha ujumlishaji kati ya mofimu, hii si lazima iwe hivyo. Uwakilishi wa morfeme umethibitishwa awali kuwa na ufanisi mkubwa kwa kazi za sintaksia (Üstün et al., 2018). Kwa kazi yetu, upachikaji wa kiwango cha mofimu huruhusu modeli kuwa nyeti zaidi kwa mabadiliko madogo katika mofimu. Kwa mfano, mofimu "ng" na "nga" hutofautiana kwa herufi moja tu, lakini zinaweza kuwa na maana tofauti kabisa ("ng" inaweza kuwa kiambishi awali cha kuunganisha na "nga" inaweza kuwa kiambishi awali cha kielezi). Kwa uwakilishi wa jumla ya herufi, mofimu hizo mbili zitakuwa na upachikaji unaofanana sana. Kwa kutumia upachikaji wa ngazi ya mofimu, kila upachikaji wa mofimu hujifunzwa kivyake. Kwa mofimu adimu au ambazo hazijaonekana awali, modeli ya kiwango cha mofimu inalazimika kutegemea taarifa za kisarufi za muktadha (ndani ya neno au sentensi inayozunguka), ambayo inatoa ishara ya kisarufi yenye kutegemeka zaidi kuliko idadi ya herufi zinazopishana kati ya mofimu.

Hatupata tofauti kubwa za utendaji kati ya bi-LSTMs na bi-LSTM CRFs. Hii inaonyesha kwamba kuiga sarufi kwa uwazi kupitia utegemezi wa tag kunatoa faida ndogo. Bi-LSTM zinaweza kusimba utegemezi huo wa kisarufi, kulingana na mifumo ya kutokea pamoja kwa mofimu, katika uwakilishi wao fiche.

## 5.2 Miundo ya lugha iliyofunzwa awali

Kama inavyoonyeshwa katika Majedwali 3 na 4, kufunza modeli kutoka mwanzo kulifanya vizuri zaidi kuliko kurekebisha modeli (fine-tuning) za PLM. Hii inatofautiana na kazi za awali kwenye kazi za ufafanuzi wa lugha, ambapo suluhu zilizofunzwa mapema zimezizidi modeli zilizofunzwa kutoka mwanzo (Min et al., 2023; Alabi et al., 2022). Hata hivyo, inalingana na kazi zinazohusiana na lugha za Nguni, ambazo zimefikia viwango vya juu vya utendaji na mifano ya neva iliyofundishwa kutoka mwanzo (Moeng et al., 2021; Pannach et al., 2022).

Kwa sababu ya vikwazo vya hesabu, hatukufanya fine-tuning ya PLMs kwenye ingizo la kiwango cha sentensi. Uwakilishi wa muktadha uliofundiwa awali wa PLMs unafaa sana kutumia faida ya muktadha wa kiwango cha sentensi, kwa hivyo inawezekana kwamba kufanya fine-tuning kwa matoleo ya kiwango cha sentensi ya PLMs zetu kunaweza kuboresha utendaji wake. Tunaacha uchunguzi wa PLM za kiwango cha sentensi kwa uwekaji tagi wa kimofolojia wa lugha za Nguni kwa kazi ya baadaye.

Sababu nyingine inayoweza kuchangia kushuka kwa utendaji wa PLM ni uwekaji-tokeni wa sehemu ndogo za maneno. Ingawa modeli zetu zilizofunzwa kutoka mwanzo hutumia uwakilishi wa kiwango cha herufi au mofimu, PLM zetu zina kikwazo cha kurekebisha uwakilishi kwa ajili ya tokeni za nusu-neno zinazozalishwa na vitengenezi vyao vya tokeni vilivyofunzwa awali. Wakati wa mafunzo ya awali, kigawanyaji cha ishara hugawanya maneno ghafi. Katika urekebishaji modeli, kitengenezi cha tokeni kinagawanya mofimu zilizogawiwa awali. Upotoshaji huu unaweza kuzuia uwezo wa modeli kutumia maarifa yaliyofunzwa awali wakati wa uboreshaji modeli, kwani tokeni za nusu-neno zilizojifunza wakati wa mafunzo ya awali hazilingani na zile za uboreshaji modeli. Hii pia inasababisha vipashio msingi vya neno dogo visivyo na mpangilio na visivyo na msingi wa kimofolojia. Kwa mfano, kigawanyaji cha XLM-R SentencePiece (Conneau et al., 2020; Kudo na Richardson, 2018), ambacho ni kigawanyaji cha PLM zetu zote, hugawanya mofimu ya isiXhosa "-bandela" kuwa "-ba", "#ndel", "#a", jambo ambalo ni isiyo na maana ya kimofolojia. Katika msururu wetu wa hatua kwa uchanganuzi wa kimofolojia, si dhahiri jinsi ya kuunganisha tofauti kati ya utokenishaji wa vipande vya maneno wakati wa mafunzo ya awali na urekebishaji. Inapaswa kutazamwa kama kikwazo cha PLM. Pamoja na mifano ya neva iliyofundishwa kutoka mwanzo, tuna uhuru wa kubuni vipengele vyetu vya ingizo vya kimorfolojia.

## 5.3 Mifano inayotegemea mgawanyiko wa uso

Katika Jedwali zote mbili 3 na 4, nusu ya juu ya kila jedwali inaripoti matokeo ya mifano iliyofundishwa katika ugawaji wa kikanuni (mofimu), wakati nusu ya chini inaripoti matokeo ya ugawaji wa kiwango cha uso (mofu). Kwa ujumla, alama za uwekaji tagi zinazotegemea kanuni ni kubwa kuliko uwekaji tagi wa kiwango cha uso. Tofauti ya utendaji ni hasa ya kushangaza na thabiti kwa mifano iliyopimwa kwenye ugawaji uliotabiriwa na mfano. Ingawa alama za uwekaji tagi za kikanuni na za kiwango cha uso haziwezi kulinganishwa moja kwa moja (kwa baadhi ya maneno, mfuatano wa tagi hautakuwa sawa), matokeo yetu yanaonyesha wazi kwamba kufundisha vitagi juu ya vigawanyaji vya kikanuni ni bora zaidi kuliko kufanya hivyo kwa kutumia vigawanyaji vya kiwango cha uso. Tunahusisha hili na sababu mbili.

Kwanza, utengaji wa uso wa neno hutoa habari ndogo ya kisarufi kwa mifano kuliko utengaji wa kanuni. Kwa mfano, neno "kwicandelo" linagawanywa kikanoni kama "ku-i-(li)-candelo" na linagawanywa kwa kijuujuu kama "kw-i-candelo" (Gaustad and Puttkammer, 2022). Muhimu, mofimu "(li)" inapotea, ambayo ni sehemu ya kiambishi awali cha nomino kwa darasa la 5. Mofimu pekee iliyobaki kwa kiambishi awali cha nomino ni hivyo "i". Hata hivyo, hili lenyewe lina utata, na laweza kuwa kiambishi awali cha nomino cha darasa la 5 au la 9. Katika hali hii, kitambulishi cha kanuni kingekuwa na habari zaidi zinazohusiana na uamuzi wa utambulishaji kuliko kitambulishi cha uso.

Pili, mara nyingi kuna kutofautiana kwa urefu kati ya mofimu za uso na zile za kanuni katika neno. Kwa mfano, "kubomi" hugawanywa kikanuni kuwa "ku-u-(bu)-bomi", lakini hugawanywa kiuso kuwa "ku-bomi". Tunatathmini mfano wetu kwenye data iliyo na maelezo ya dhahabu, ambayo inajumuisha vitambulisho vya kimofolojia kwa kila neno. Katika kesi kama "kubomi", hii ingekuzuia utendaji kufikia usahihi wa 50% katika hali bora zaidi. Kwa ujumla, kutofautiana kwa urefu huu kunazuia utendaji wa mifano inayotegemea ugawaji wa ngazi ya uso.

## 6 Hitimisho

Katika makala hii, tulichunguza uwezekano wa kutengeneza vitambulisho vya mofolojia ya neva kwa lugha za Nguni. Tunagawanya uchanganuzi wa kimofolojia katika kazi ndogo mbili, ugawaji na uwekaji tagi, tukizingatia ya pili. Tunachunguza bi-LSTM na CRF zilizofunzwa kutoka mwanzo, pamoja na PLM zilizofanyiwa marekebisho maalum. Miundo yetu ya neva inashinda kwa urahisi msingi unaotegemea sheria, huku miundo yetu iliyofunzwa kutoka mwanzo ikishinda PLM. Mifano inayotegemea mgawanyiko wa kanuni inazidi wenzao wa kiwango cha uso.

Tunatambua mwelekeo kadhaa wenye matumaini kwa utafiti wa siku zijazo ili kujenga juu ya matokeo yetu. Kwanza, vitambulishi vyetu vya PLM vinaweza kuboreshwa, ama kwa kufanyiwa fine-tuning kwenye pembejeo za kiwango cha sentensi au kwa kuchunguza njia za kusawazisha tofauti kati ya ugawaji wa maneno madogo katika mafunzo ya awali na fine-tuning. Vilevile, vichanganuzi vyetu vinaweza kutumika kujumuisha taarifa za kimofolojia katika mifano ya kazi za mkondo wa chini (Klemen et al., 2023). Hii imeonyeshwa kuboresha utendaji katika kazi kama vile uigaji wa lugha (Nzeyimana na Niyongabo Rubungo, 2022) na tafsiri ya mashine (Nzeyimana, 2024), lakini bado haijachunguzwa kwa lugha za Nguni.

## Mapungufu

Utafiti wetu ni wa lugha za Nguni pekee, kwa hiyo matokeo yetu huenda yasiwe ya jumla kwa familia nyingine za lugha au tipolojia nyingine kama lugha za Kisotho-Tswana ambazo mofolojia yake ni tengamano. Uchunguzi zaidi unahitajika ili kuthibitisha iwapo mafunzo ya vitambulishi kwenye ugawaji wa mofolojia uliotabiriwa na mfano ni yanayowezekana kwa lugha zenye miundo tofauti ya mofolojia. Hilo likizingatiwa, utendaji mzuri wa vielelezo vyetu katika lugha za Nguni unadokeza kwamba mbinu kama hizo za neva zinaweza kuwa na manufaa kwa lugha nyingine zenye rasilimali chache, zenye mofolojia tata.

Zaidi ya hayo, ingawa mifano yetu iliyofundishwa kutoka mwanzo ilizidi mara kwa mara PLMs zilizosanifishwa, hatuhitimishi kwa uhakika kwamba PLMs ni duni kwa kazi hii. Kama ilivyojadiliwa katika sehemu ndogo 5.2, kwa sababu ya vikwazo vya kikokotoo hatukujaribu PLM za kiwango cha sentensi. Ujumuishaji wa muktadha wa kiwango cha sentensi unaweza kuboresha utendaji wa PLM ili kuwa na ushindani na mifano iliyofundishwa kutoka mwanzo. Tunahitaji kufanya majaribio zaidi ya kurekebisha modeli kwa kiwango cha sentensi ili kutathmini uwezo kamili wa PLMs kwa kazi hii.

## Maelezo

* Mchango sawa.

## Marejeo

Gulinigeer Abudouwaili, Kahaerjiang Abiderexiti, Nian Yi, and Aishan Wumaier. 2023. Joint learning model for low-resource agglutinative language morphological tagging. In Proceedings of the 20th SIGMORPHON workshop on Computational Research in Phonetics, Phonology, and Morphology, pages 27–37, Toronto, Canada. Association for Computational Linguistics.

Ekin Akyürek, Erenay Dayanık, and Deniz Yuret. 2019. Morphological analysis using a sequence decoder. Transactions of the Association for Computational Linguistics, 7:567–579.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hüseyin. Aleçakır. 2020. Joint learning of morphological segmentation, morpheme tagging, part-of-speech tagging, and dependency parsing. Master's thesis, Middle East Technical University.

Anders Björkelund, Özlem Çetinoğlu, Richárd Farkas, Thomas Mueller, and Wolfgang Seeker. 2013. (re) ranking meets morphosyntax: State-of-the-art results from the spmrl 2013 shared task. In Proceedings of the Fourth Workshop on Statistical Parsing of Morphologically-Rich Languages, pages 135–145.

Sonja Bosch, Laurette Pretorius, Kholisa Podile, and Axel Fleisch. 2008. Experimental fast-tracking of morphological analysers for nguni languages. In Proceedings of the Sixth International Conference on Language Resources and Evaluation (LREC'08), Marrakech, Morocco. European Language Resources Association (ELRA).

Paul G Chapin and Lewis M Norton. 1968. A procedure for morphological analysis.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Ryan Cotterell, Tim Vieira, and Hinrich Schütze. 2016. A joint model of orthography and morphological segmentation. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 664–669, San Diego, California. Association for Computational Linguistics.

W. Daelemans, J. Zavrel, K. Sloot, and A. Bosch. Timbl: Tilburg memory-based learner, version 6.4: reference guide.

David M. Eberhard, Gary F. Simons, , and Charles D. Fenning. 2019. Ethnologue: Languages of the World, 22 edition. SIL International.

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official south african languages with a conjunctive orthography: Isindebele, isixhosa, isizulu, and siswati. Data in Brief, 41:107994.

Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long Short-Term Memory. Neural Computation, 9(8):1735–1780.

Matej Klemen, Luka Krsnik, and Marko Robnik-Šikonja. 2023. Enhancing deep neural networks with morphological information. Natural Language Engineering, 29(2):360–385.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. CoRR, abs/1808.06226.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, page 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural architectures for named entity recognition. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 260–270, San Diego, California. Association for Computational Linguistics.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Peter H. Matthews. 1991. Morphology, 2 edition. Cambridge Textbooks in Linguistics. Cambridge University Press, Cambridge, UK.

Francois Meyer, Haiyue Song, Abhisek Chakrabarty, Jan Buys, Raj Dabre, and Hideki Tanaka. 2024. NGLUEni: Benchmarking and adapting pretrained language models for nguni languages. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 12247–12258, Torino, Italia. ELRA and ICCL.

Bonan Min, Hayley Ross, Elior Sulem, Amir Pouran Ben Veyseh, Thien Huu Nguyen, Oscar Sainz, Eneko Agirre, Ilana Heintz, and Dan Roth. 2023. Recent advances in natural language processing via large pre-trained language models: A survey. ACM Comput. Surv., 56(2).

Tumi Moeng, Sheldon Reay, Aaron Daniels, and Jan Buys. 2021. Canonical and surface morphological segmentation for nguni languages. Preprint, arXiv:2104.00767.

Thomas Mueller, Helmut Schmid, and Hinrich Schütze. 2013. Efficient higher-order CRFs for morphological tagging. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pages 322–332, Seattle, Washington, USA. Association for Computational Linguistics.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 182–195, Mexico City, Mexico. Association for Computational Linguistics.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2022. KinyaBERT: a morphology-aware Kinyarwanda language model. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5347–5363, Dublin, Ireland. Association for Computational Linguistics.

Franziska Pannach, Francois Meyer, Edgar Jembere, and Sibonelo Zamokuhle Dlamini. 2022. Nlapost2021 1st shared task on part-of-speech tagging for nguni languages. Journal of the Digital Humanities Association of Southern Africa, 3(01).

L. Pretorius and S. Bosch. 2018. Zulmorph: Finite state morphological analyser for zulu (version 20190103. [Software]. Web demo at.

Martin Puttkammer and Jakobus Du Toit. 2021. Canonical segmentation and syntactic morpheme tagging of four resource-scarce nguni languages. Journal of the Digital Humanities Association of Southern Africa (DHASA), 3.

Amit Seker and Reut Tsarfaty. 2020a. A pointer network architecture for joint morphological segmentation and tagging. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4368–4378, Online. Association for Computational Linguistics.

Amit Seker and Reut Tsarfaty. 2020b. A pointer network architecture for joint morphological segmentation and tagging. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4368–4378, Online. Association for Computational Linguistics.

Elsabe Taljard and Sonja Bosch. 2006. A comparison of approaches to word class tagging: Disjunctively vs. conjunctively written bantu languages. Nordic Journal of African Studies, 15.

Reut Tsarfaty, Djamé Seddah, Sandra Kübler, and Joakim Nivre. 2013. Parsing Morphologically Rich Languages: Introduction to the Special Issue. Computational Linguistics, 39(1):15–22.

Ahmet Üstün, Murathan Kurfalı, and Burcu Can. 2018. Characters or morphemes: How to represent words? In Proceedings of the Third Workshop on Representation Learning for NLP, pages 144–153, Melbourne, Australia. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2023. Attention is all you need. Preprint, arXiv:1706.03762.

Danit Yshaayahu Levi and Reut Tsarfaty. 2024. A truly joint neural architecture for segmentation and parsing. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1408–1420, St. Julian's, Malta. Association for Computational Linguistics.

Daniel Zeman and Jan Hajič, editors. 2018. Proceedings of the CoNLL 2018 Shared Task: Multilingual Parsing from Raw Text to Universal Dependencies. Association for Computational Linguistics, Brussels, Belgium.
