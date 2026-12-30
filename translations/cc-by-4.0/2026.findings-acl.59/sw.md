> Machine translation (sw) of "Pseudo2Real: Task Arithmetic for Pseudo-Label Correction in Automatic Speech Recognition" by Yi-Cheng Lin, Yu-Hsuan Li Liang, Hsuan Su, Tzu-Quan Lin, Shang-Tse Chen, Yun-Nung Chen, Hung-yi Lee, https://aclanthology.org/2026.findings-acl.59/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Pseudo2Real: Hesabu za Kazi kwa Usahihishaji wa Lebo-Bandia katika Utambuzi wa Usemi wa Kiotomatiki

Yi-Cheng Lin, Yu-Hsuan Li Liang, Hsuan Su, Tzu-Quan Lin, Shang-Tse Chen, Yun-Nung Chen, Hung-yi Lee

**Taasisi**  
Yi-Cheng Lin*  
Yu-Hsuan Li Liang∗  
Hsuan Su  
Tzu-Quan Lin  
Shang-Tse Chen  
Yun-Nung Chen  
Hung-yi Lee†  
National Taiwan University, Taipei, Taiwan  
†NTU Artificial Intelligence Center of Research Excellence, Taipei, Taiwan  


## Muhtasari

ASR imara chini ya mabadiliko ya kikoa ni muhimu kwa sababu mifumo ya ulimwengu halisi hukutana na lafudhi na vikoa visivyoonekana vyenye data chache zenye lebo. Ingawa uwekaji wa lebo-bandia unatoa suluhisho la kivitendo, mara nyingi huanzisha makosa ya kimfumo, mahususi kwa lafudhi ambayo uchujaji unashindwa kurekebisha. Tunauliza: Tunawezaje kurekebisha upendeleo huu unaojirudia bila ukweli wa msingi wa lengwa? Tunapendekeza usahihishaji rahisi wa nafasi ya parameta: katika kikoa cha chanzo chenye data halisi na zenye lebo-bandia, modeli mbili za ASR zinaboreshwa kutoka kwenye uanzishaji sawa, moja kwenye lebo za ukweli wa msingi na nyingine kwenye lebo-bandia, na tofauti yao ya uzani huunda vekta ya usahihishaji inayonasa upendeleo wa lebo-bandia. Inapotumika kwa modeli lengwa yenye lebo-bandia, vekta hii inaboresha utambuzi, ikifikia hadi punguzo la kiulinganifu la asilimia 35 la Kiwango cha Makosa ya Maneno (WER) kwenye AFRISPEECH-200 katika lafudhi kumi za Kiafrika kwa modeli ya Whisper TINY.

## 1 Utangulizi

Teknolojia za ASR zinazidi kusambazwa katika vikoa mbalimbali, ikiwemo wasaidizi mahiri, unukuzi wa kimatibabu, na lafudhi au lugha zinazoibuka zenye rasilimali chache (Zhang et al., 2023). Hata hivyo, wakati modeli zinapokabiliana na usemi kutoka kwenye vikoa vipya, data zoezi zilizo na lebo mara nyingi huwa chache au hazipatikani kabisa (Mai na Carson-Berndsen, 2022; Damianos et al., 2025). Kukusanya unukuzi wa ubora wa juu katika mazingira haya ni ghali, kunachukua muda, na wakati mwingine hakuwezekani kutokana na vikwazo vya faragha au kisheria (Bäckström, 2025; Shoemate et al., 2022).

Mbinu ya kawaida ni kuzalisha lebo-bandia kwa kutumia modeli za ASR zilizopo (Likhomanenko et al., 2023; Moritz et al., 2021). Hata hivyo, lebo-bandia hurithi upendeleo wa kimfumo wa modeli ya mwalimu, kama vile kutotambua vya kutosha maneno adimu, ubadilishaji unaosababishwa na lafudhi, au migawanyiko mibaya mahususi ya kikoa (Higuchi et al., 2022). Yanapotumiwa kwa urekebishaji, makosa haya yanaweza kujilimbikiza na kuharibu utendakazi wa ulimwengu halisi (Prakash et al., 2025), yakifichua hitaji la mbinu zinazotambua na kusahihisha kiotomatiki makosa ya lebo-bandia yaliyopangika bila kutegemea ukweli wa msingi wa kikoa lengwa.

p01-01.png

Kielelezo 1: Muhtasari wa Pseudo2Real. a) Katika kikoa chanzi, modeli mbili za ASR zinaboreshwa kutoka kwenye uanzishaji uleule uliofunzwa awali: moja ikitumia unukuzi wa ukweli wa msingi na nyingine ikitumia lebo-bandia. Tofauti yao ya kigezo inafafanua vekta ya kusahihisha inayonasa upendeleo wa kimfumo wa uwekaji lebo-bandia. b) Katika kikoa kipya lengwa, vekta hii ya kusahihisha inaongezwa kwenye modeli iliyoboreshwa kwa lebo-bandia ili kutoa ASR iliyosahihishwa inayolingana vyema na utendakazi wa lebo halisi. Semantiki za rangi: kijani = maarifa ya kikoa chanzi (ukweli wa msingi), machungwa = kelele ya lebo-bandia, na zambarau = maarifa ya kikoa lengwa.

Katika kazi hii, tunauliza: Je, tunawezaje kupunguza mifumo ya makosa ya kimfumo katika uwekaji lebo-bandia wa ASR wakati hakuna ufafanuzi wa ukweli wa msingi unaopatikana katika kikoa lengwa? Juhudi za awali zinashughulikia changamoto hii kwa njia isiyo ya moja kwa moja. Kujifundisha kwa mwanafunzi-mwalimu kunaboreshwa kwa uchujaji wa kujiamini na ukaguzi wa upatanifu (Flynn na Ragni, 2024; Kim na Lee, 2025), hata hivyo mikakati hii inakandamiza kelele bila kusahihisha upendeleo uliopangwa kutoka kwa mwalimu. Ratiba za kurudia kama vile Noisy Student (Chen et al., 2023) na masasisho ya mwalimu wa wastani wa kusonga (Zhang et al., 2024) huboresha lebo-bandia lakini zinahitaji upitaji mara nyingi na usanidi makini, na bado zinaeneza makosa ya mara kwa mara ya mwalimu.

Tunapendekeza Pseudo2Real, marekebisho ya nafasi ya vigezo ambayo hufanya kazi bila lebo lengwa, kama inavyoonyeshwa kwenye Kielelezo 1. Katika vikoa chanzi vinavyotoa unukuzi halisi na lebo-bandia, tunaboresha modeli mbili kutoka kwenye uti wa mgongo mmoja na kuunda vekta ya marekebisho kama tofauti yao. Vekta hii inakamata tofauti za kimfumo zinazoletwa na uwekaji lebo-bandia. Wakati wa kuzoea kikoa kipya lengwa, modeli iliyoboreshwa kwenye sauti yenye lebo-bandia hurekebishwa kwa kuongeza toleo lililopimwa la vekta hii, na kutoa mfumo wa ASR uliosahihishwa ambao unalingana vyema na utendaji wa lebo halisi. Majaribio yetu ya kina kwenye seti ya data ya AfriSpeech-200 yanaonyesha kuwa Pseudo2Real inafikia mafanikio thabiti katika lafudhi kumi za Kiafrika na ukubwa mbalimbali wa modeli ya Whisper, ikijumuisha hadi punguzo la 35% la WER linganifu kwenye Whisper TINY. Michango yetu mikuu inajumuisha:

1. Tunatanguliza Pseudo2Real, marekebisho bora ya nafasi ya vigezo ambayo inapunguza makosa ya kimfumo ya lebo-bandia.

Tunaipanua hadi Pseudo2Real-SC, ambayo hutumia upangaji makundi wa wasemaji kukokotoa vekta za marekebisho mahususi kwa kikundi kidogo, hivyo kuimarisha zaidi uthabiti.

3. Tunathibitisha uboreshaji mkubwa wa utendaji katika lafudhi na ukubwa wa modeli, tunachambua athari za vipengele vya ukubwa na idadi ya makundi, na tunatoa ufahamu kuhusu jinsi upendeleo uliopangika wa lebo-bandia unavyoweza kurekebishwa moja kwa moja katika nafasi ya vigezo.

## 2 Kazi Zinazohusiana

## 2.1 Uwekaji lebo-bandia kwa ajili ya urekebishaji wa kikoa usiosimamiwa wa ASR

Kazi katika ASR inatumia kwa upana kujifundisha kwa mwalimu–mwanafunzi ili kutumia sauti lengwa isiyo na lebo (Flynn na Ragni, 2024). Mstari wa kwanza wa utafiti hutumia mwalimu imara kuzalisha lebo-bandia, kisha hufundisha mwanafunzi kwenye lebo hizi. Ubora wa lebo-bandia unaweza kuboreshwa kupitia mbinu za kujifundisha za kurudia kama vile Noisy Student (Park et al., 2020; Singh et al., 2023; Ahmad et al., 2024), ambapo mwalimu anasasishwa mara kwa mara kwenye lebo-bandia zake mwenyewe kwa kuingiza kelele na uongezaji, na kusababisha mafanikio makubwa kiulinganifu ya WER katika urekebishaji wa ASR. Mstari wa pili unazingatia udhibiti wa ubora wa lebo. Uchujaji wa kujiamini na ukaguzi wa upatanifu kati ya modeli hutumika kupunguza uzito au kutupa sehemu zisizotegemewa kabla ya mafunzo ya mwanafunzi, jambo linalozuia ukuzaji wa makosa katika kikoa lengwa (Kim na Lee, 2025; Zhu et al., 2023; Likhomanenko et al., 2023). Mstari wa tatu unaboresha mwalimu mwenyewe wakati wa urekebishaji (Rao et al., 2023). Kwa mfano, KAIZEN inasasisha mwalimu kama wastani wa kusonga wa kipeo wa mwanafunzi, ikitoa lebo-bandia zenye nguvu zaidi na urekebishaji usio na usimamizi ulioboreshwa (Manohar et al., 2021).

Kazi yetu inatofautiana katika madhumuni na utaratibu. Badala ya kuchuja tu au kurudia kwenye lebo-bandia zenye kelele, tunajifunza marekebisho yanayoweza kutumika tena katika nafasi ya vigezo. Tunaunda vekta inayonasa tofauti kati ya modeli zilizofundishwa kwenye usemi sintetiki na halisi katika vikoa saidizi, kisha tunaongeza vekta hii kwa modeli iliyorekebishwa kwa lebo-bandia katika kikoa kipya ili kupunguza mifumo ya makosa ya kimfumo bila lebo zozote za lengwa. Hii inakamilisha mifumo ya awali ya lebo-bandia na inaweza kuunganishwa na uchujaji wa uhakika au kujifundisha kwa mizunguko.

## 2.2 Hesabu ya kazi katika usemi

Kazi za hivi karibuni zimechunguza vekta za kazi (hesabu ya kazi) (Ilharco et al., 2023) kama njia ya kuhamisha uwezo kati ya modeli (Li et al., 2025; Lin et al., 2025a; Huang et al., 2024; Ritter-Gutierrez et al., 2025a,b). Katika ASR, Aljebra ya Vekta ya Kazi inaonyesha kuwa vekta za tofauti kati ya modeli zilizofunzwa kwenye mipangilio inayohusiana zinaweza kuwezesha urekebishaji wa kikoa wa zero-shot na mlinganisho wa kazi kwa hali zenye rasilimali chache (Ramesh et al., 2024). Wakipanua wazo hili, Kang et al. (2024) wanaonyesha kuwa ASR ya lugha nyingi inaweza kudhibitiwa au kutengenezwa kati ya lugha kupitia uongezaji rahisi wa vekta au ukanushi, huku Nagasawa et al. (2025) wakionyesha kuwa kuchanganya vekta za kazi kutoka lugha zenye rasilimali nyingi zinazohusiana huboresha ASR yenye rasilimali chache kupitia uhamishaji kati ya lugha. LoRS-Merging (Zhao et al., 2025) huunganisha delta mahususi za lugha au kazi kwa kutumia utengano wa daraja la chini na uchache ili kuimarisha ASR ya lugha nyingi bila kufunza upya. Wakijenga juu ya dhana hii, SYN2REAL (Su et al., 2024) inafafanua vekta kati ya modeli za ASR zilizorekebishwa kwa undani kwenye usemi halisi dhidi ya usemi sintetiki na kuitumia kuziba pengo katika usambazaji wa ishara za akustika.

Kazi yetu inachukua hesabu ya kazi lakini inalenga tatizo tofauti: kupunguza makosa ya kimfumo ya lebo-bandia katika urekebishaji wa kikoa wa ASR usio na usimamizi, badala ya kuhamisha uwezo wa jumla kati ya lugha, modi, au vikoa vya maandishi. Mbinu ya awali iliyo karibu zaidi ni SYN2REAL (Su et al., 2024): inaunda vekta ya kazi kati ya modeli za ASR zilizofunzwa kwenye sauti halisi dhidi ya sintetiki ili kuziba pengo la akustika kati ya usemi unaozalishwa na TTS na usemi wa binadamu, ambayo kwa kawaida hutumika kurekebisha vikoa vipya vya maandishi. Kinyume chake, Pseudo2Real inaunda vekta ya kurekebisha kati ya modeli zilizofunzwa kwenye lebo halisi dhidi ya lebo-bandia za sauti halisi ileile ili kupunguza upendeleo wa kimfumo wa kelele za lebo, na kuitumia kwenye vikoa vipya vya akustika kama vile usemi wenye lafudhi. Zaidi ya hayo, wakati SYN2REAL inategemea lebo za kikoa kuunganisha vekta za kazi katika vikoa vingi vya maandishi, toleo letu la Pseudo2Real-SC linatumia upangaji makundi wa kiotomatiki wa wasemaji kuunda vekta nyingi za kurekebisha, bila kuhitaji lebo za kikoa katika data chanzi.

## 3 Mbinu

## 3.1 Uundaji wa Tatizo

Tunachunguza urekebishaji wa kikoa cha akustika kwa ASR, tukilenga lafudhi kama mhimili mkuu wa tofauti za kikoa. Acha kikoa chanzi D<sub>s</sub> kiwe na sauti na maandishi yaliyooanishwa (S<sub>s</sub>, T<sub>s</sub>), na acha kikoa lengwa D<sub>t</sub> kitoe tu sauti isiyo na lebo S<sub>t</sub>. Unukuzi wa ukweli halisi T<sub>t</sub> haupatikani kutokana na gharama ya ufafanuzi. Mkakati wa kawaida ni kufunza modeli ya mwalimu ya ASR kwenye D<sub>s</sub>, kuzalisha lebo-bandia T̂<sub>t</sub> kwa S<sub>t</sub>, na kisha kufunza modeli ya mwanafunzi ya ASR kwenye (S<sub>t</sub>, T̂<sub>t</sub>).

Mbinu hii ni fanisi lakini inakabiliwa na uenezaji wa makosa ya kimfumo: ikiwa mwalimu anatambua vibaya mara kwa mara maneno adimu au mifumo mahususi ya lafudhi, upendeleo huu hurithiwa na mwanafunzi. Uchujaji wa kiwango cha uhakika au upimaji upya wa lebo-bandia unaweza kupunguza kelele, lakini hauwezi kusahihisha mifumo ya makosa iliyopangika inayotokana na upendeleo wa modeli ya mwalimu. Lengo letu kwa hiyo ni kutambua na kupunguza kiotomatiki makosa ya kimfumo ya lebo-bandia bila ufafanuzi wa ukweli halisi katika D<sub>t</sub>.

## 3.2 Pseudo2Real

Tunajenga juu ya hesabu ya kazi ili kubuni marekebisho ya nafasi ya vigezo yanayoweza kuhamishwa kati ya vikoa. Uchunguzi muhimu unaowezesha ni muunganisho wa modi ya mstari (Frankle et al., 2020; Neyshabur et al., 2020): modeli zilizoboreshwa kutoka kwenye uanzishaji uleule uliofunzwa awali huelekea kubaki ndani ya eneo la pamoja la hasara ndogo la nafasi ya vigezo, ili tofauti zao za uzani ziweze kufasiriwa kama mielekeo yenye maana badala ya kelele holela. Ufasiri huu unategemeza mfumo wa vekta ya kazi (Ilharco et al., 2023) na umeshasaidiwa zaidi na uchambuzi wa kinadharia unaoonyesha kwamba uboreshaji huzalisha mielekeo iliyotenganishwa kwa uzani katika nafasi ya vigezo, kila moja ikitawala eneo lililojanibishwa la nafasi ya utendakazi (Ortiz-Jimenez et al., 2023). Uchunguzi wetu muhimu ni kwamba, katika kikoa chanzi ambapo lebo halisi na lebo-bandia zote zinapatikana, mtu anaweza kujifunza mwelekeo kama huo kati ya modeli zilizofunzwa kwa aina hizo mbili za lebo; mwelekeo huu unanasa upendeleo wa kimfumo unaosababishwa na lebo-bandia katika kikoa hicho. Kuongeza toleo lililopimwa kwa kiwango chake kwenye modeli ya kikoa lengwa iliyofunzwa kwa lebo-bandia huhamisha vigezo kando ya mhimili wa bandia-hadi-halisi uliotambuliwa katika chanzo. Zaidi ya hayo, kwa kuwa kila mwelekeo kama huo unafafanuliwa kati ya ncha zilizoboreshwa kutoka kwenye uanzishaji uleule, hesabu ya kazi inaonyesha kwamba mielekeo mingi inaweza kuunganishwa kwa mstari ili kutunga athari zao (Ilharco et al., 2023), ikichochea mkusanyiko wa vekta za marekebisho katika vikundi vidogo vya wazungumzaji. Sifa hizi zinachochea vibadala viwili vya mbinu yetu vilivyoletwa hapa chini.

p03-01.png

Kielelezo 2: Kujifunza na kutumia vekta za kusahihisha katika nafasi ya vigezo. a) Vekta ya kazi hupatikana kwa kuchukua tofauti kati ya modeli iliyofunzwa awali θ<sup>pre</sup> na toleo lake lililoboreshwa θ<sub>s</sub><sup>real</sup> (au θ<sub>s</sub><sup>pseudo</sup>). b) Katika kikoa chanzi, modeli mbili zinaboreshwa kutoka kwenye uanzishaji uleule uliofunzwa awali θ<sup>pre</sup>: moja ikiwa na unukuzi halisi (θ<sub>s</sub><sup>real</sup>) na nyingine ikiwa na lebo-bandia (θ<sub>s</sub><sup>pseudo</sup>). Tofauti yao inafafanua vekta ya kusahihisha τ. Katika kikoa kipya lengwa, kwanza tunapata θ<sub>t</sub><sup>pseudo</sup> kwa kuboresha kwenye lebo-bandia, kisha tunatumia vekta ya kusahihisha ili kutoa modeli ya mwisho θ<sub>t</sub><sup>corrected</sup>.

Pseudo2Real: Vekta moja ya marekebisho. Kuanzia kwenye uti wa mgongo uleule uliofunzwa awali θ<sup>pre</sup>, tunaboresha modeli mbili za mwanafunzi za ASR kwenye kikoa chanzi: θ<sub>s</sub><sup>real</sup>, iliyofunzwa kwenye (S<sub>s</sub>, T<sub>s</sub>), na θ<sub>s</sub><sup>pseudo</sup>, iliyofunzwa kwenye (S<sub>s</sub>, T̂<sub>s</sub>) ambapo T̂<sub>s</sub> ni lebo-bandia zilizozalishwa na mwalimu kwa ajili ya S<sub>s</sub>. Tofauti kati ya modeli hizi mbili za mwanafunzi inafafanua vekta ya kusahihisha:

p03-02.png

Ili kuzoea kikoa lengwa, tunaboresha modeli ya mwanafunzi kwenye (S<sub>t</sub>, T̂<sub>t</sub>) ili kupata θ<sub>t</sub><sup>pseudo</sup>, na kisha kutumia vekta ya kusahihisha:

p04-01.png

ambapo λ ni kipengele cha kuzidisha kinachodhibiti nguvu ya kusahihisha. Njia hii inatumia vekta moja ya kusahihisha inayotokana na kikoa chanzi moja kwa moja kwenye modeli lengwa.

Pseudo2Real-SC: Vekta za Kusahihisha za Vikundi Vidogo. Toleo la pili linapanua wazo hili kwa kutambua kwamba makosa ya kimfumo ya uwekaji lebo-bandia huenda yasiwe sawa miongoni mwa wasemaji wote katika kikoa chanzi. Kivitendo, ubora wa uwekaji lebo-bandia unaweza kutofautiana kwa kiasi kikubwa kutokana na lafudhi, mtindo wa matamshi, au hali za kurekodi. Kwa mfano, modeli mwalimu inaweza kubadilisha konsonanti fulani kimfumo kwa wasemaji wenye lafudhi mahususi, huku ikitoa unukuzi sahihi kiasi kwa wasemaji kutoka kikundi kingine kidogo. Iwapo wasemaji wote wataunganishwa pamoja wakati wa kuunda vekta ya kusahihisha, upendeleo huu wa kina unaweza kutozingatiwa, na hivyo kudhoofisha ishara ya kusahihisha.

Ili kushughulikia hili, tunapendekeza kugawanya kikoa chanzi katika vikundi vidogo vya wasemaji vilivyoshikamana zaidi na kukokotoa vekta za kusahihisha mahususi kwa kila kikundi kidogo. Tukichochewa na Lin et al. (2025b), tunaboresha usahihishaji kwa kutumia utofauti wa wasemaji ndani ya kikoa chanzi. Tunatumia upachikaji wa ECAPA-TDNN (Desplanques et al., 2020) kutoa uwakilishi wa msemaji kwa kila tamko, na kutumia upangaji makundi wa k-means (MacQueen, 1967) kugawanya data chanzi katika vikundi vidogo vya wasemaji. Kwa kila kikundi kidogo c, tunaboresha modeli mbili kutoka θ<sup>pre</sup>: θ<sub>s,c</sub><sup>real</sup>, iliyofunzwa kwa unukuzi halisi wa kikundi kidogo, na θ<sub>s,c</sub><sup>pseudo</sup>, iliyofunzwa kwa lebo-bandia za kikundi kidogo. Kisha tunahesabu vekta ya marekebisho maalum kwa kikundi kidogo:

p04-02.png

Marekebisho ya mwisho yanapatikana kwa kukokotoa wastani katika makundi yote C na kuyatumia kwa modeli lengwa:

p04-03.png

Vekta hii iliyojumlishwa inanasa upendeleo wa kimfumo wa lebo-bandia unaoshirikiwa na wasemaji wote huku ikihifadhi marekebisho mahususi ya lafudhi au kikundi kidogo.

## 3.3 Misingi ya Ulinganisho

Tunalinganisha Pseudo2Real dhidi ya misingi sita na kiwango cha juu. Kama marejeleo ya kutobadilika, θ<sup>pre</sup> hutumia Whisper iliyofunzwa awali moja kwa moja kwenye kikoa lengwa, na θ<sub>s</sub><sup>real</sup> huboresha mwanafunzi kwenye lebo za ukweli-msingi za kikoa-chanzo; kwa pamoja zinaonyesha ni umbali gani modeli inaweza kufika bila usimamizi wa kikoa lengwa. Kama msingi wa uwekaji lebo-bandia, θ<sub>t</sub><sup>pseudo</sup> huboresha mwanafunzi kwenye lebo-bandia za kikoa lengwa; huu ndio msingi wa moja kwa moja ambao Pseudo2Real inalenga kuuboresha. Mbinu zilizotangulia za kelele ya lebo-bandia zinaangukia katika vikundi viwili. Mbinu za nafasi ya lebo hutenda kwenye lebo-bandia: Uchujaji wa kujiamini (Conf.) huhifadhi lebo-bandia ambazo wastani wa uwezekano wa logi wa kiwango cha neno unazidi kizingiti cha seti ya maendeleo, na Marekebisho ya Makosa (EC) hutumia modeli ya T5 iliyofunzwa kwenye jozi za kikoa-chanzo (dhahania, ukweli-msingi) kuandika upya lebo-bandia za kikoa lengwa kabla ya uboreshaji wa mwanafunzi. Mbinu za nafasi-uzani hurekebisha vigezo vya mwanafunzi: Wastani wa Mwendo wa Kipeo (EMA) hudumisha wastani unaoendelea wa uzani wa mwanafunzi wakati wa mafunzo na kuutumia wakati wa tathmini. Pseudo2Real pia ni mbinu ya nafasi-uzani, lakini hutumia vekta ya kurekebisha inayotokana na chanzo badala ya wastani wa mwelekeo wa mafunzo. Hatimaye, kiwango cha juu kinaboresha mwanafunzi kwenye lebo za ukweli-msingi za kikoa-lengwa kama rejeleo la kikomo cha juu. Maelezo ya utekelezaji wa EC na EMA yako katika Kiambatisho F.

## 4 Mpangilio wa Majaribio

Seti ya Data Tunatathmini mbinu yetu kwenye benchmark ya Afrocentric AFRISPEECH-200 (Olatunji et al., 2023), korasi ya saa 200 ya usemi wa Kiingereza ulionukuliwa kutoka kwa wasemaji wanaowakilisha lafudhi 120 za Kiafrika, ikiwa na ufafanuzi dhahiri wa lafudhi. Usemi wenye lafudhi unasalia kuwa changamoto endelevu kwa mifumo ya ASR kwa sababu tofauti kali za lafudhi mara nyingi huwa nje ya usambazaji wa korasi za mafunzo ya awali za kiwango kikubwa. AFRISPEECH-200 kwa hiyo hutoa uwanja wa majaribio madhubuti kwa mbinu za urekebishaji wa kikoa. Kwa majaribio yetu, tunachuja korasi kwa lafudhi na kuchagua lafudhi kumi zenye idadi kubwa zaidi ya sampuli. Sio lafudhi zote zinajumuisha migawanyo kamili ya mafunzo, maendeleo, na majaribio, kwa hivyo tunapunguza uteuzi wetu kwa lafudhi ambapo migawanyo yote mitatu inapatikana na tunahifadhi mgawanyo rasmi ili kuepuka uvujaji wa data. Matamko yote katika vikundi hivi vidogo ni usemi wa Kiingereza; kila lebo ya lafudhi inarejelea asili ya lugha asilia ya wazungumzaji badala ya lugha ya nakala (kwa mfano, "Igbo" inaashiria Kiingereza chenye lafudhi ya Kiigbo kinachozungumzwa na wazungumzaji asilia wa Kiigbo, si nakala katika lugha ya Kiigbo).

Uthibitishaji wa Mikunjo Mtambuka. Ili kutathmini uwezo wa ujumlishaji wa mbinu yetu katika lafudhi mbalimbali, tunaunda mpangilio wa uthibitishaji wa mikunjo mtambuka kulingana na lafudhi kumi zilizowakilishwa zaidi katika AFRISPEECH-200. Tunapanga lafudhi hizi katika mikunjo miwili yenye idadi linganifu ya matamko na wazungumzaji, ili kwamba hakuna mwelekeo wa urekebishaji unaonufaika kutokana na data zoezi nyingi zaidi: mkunjo 1 unajumuisha {Igbo, Swahili, Hausa, Zulu, Twi}, na mkunjo 2 unajumuisha {Yoruba, Ijaw, Afrikaans, Idoma, Setswana}. Ingawa lafudhi zote kumi zinatoka katika maeneo ya Kiafrika, zinahusisha familia nyingi za lugha na kwa kiasi kikubwa zisizohusiana (Niger–Congo, Afro-Asiatic, na Indo-European), na zinatofautiana kwa kiasi kikubwa katika mifumo ya toni, miundo ya silabi, orodha za konsonanti, na mofolojia; kwa hivyo urekebishaji wa lafudhi mtambuka katika familia hizi si jambo dogo hata kidogo. Tunaorodhesha familia ya kila lafudhi katika Kiambatisho D. Katika kila jaribio, mkunjo mmoja hutumika kama kikoa chanzi na mwingine kama lengwa. Mkunjo chanzi hutoa usemi na nakala zilizooanishwa ambazo hutumika kupata vekta za kurekebisha, wakati mkunjo lengwa hutoa usemi pekee kwa ajili ya uwekaji lebo bandia. Kisha tunabadilishana majukumu ya mikunjo ili kuunda duru ya pili ya uthibitishaji. Muundo huu unahakikisha kwamba tathmini inashughulikia lafudhi zenye sifa tofauti za kifonolojia na kiimbo.

Modeli. Tunatumia familia ya modeli za Whisper (Radford et al., 2023), ambayo inashughulikia anuwai pana ya uwezo. Hasa, tunafanya majaribio na Whisper TINY, BASE, SMALL, MEDIUM, na LARGE-V2. Modeli hizi zinashiriki usanifu sawa wa Transformer wa encoder–decoder lakini zinatofautiana kwa kiwango, kuanzia vigezo 39M hadi 1.55B, vilivyoelezwa kwa kina katika Jedwali 6. Modeli zote zimefunzwa awali kwa takriban saa 680k za usemi uliosimamiwa kwa uangalifu hafifu na zinakubalika sana katika utafiti na matumizi ya ulimwengu halisi (Yang et al., 2024; Wu et al., 2024; Luo et al., 2025; Lin et al., 2024). Licha ya kiwango chake na ufunikaji wa lugha nyingi, kazi za awali zimeonyesha kuwa utendakazi wake bado unashuka kwa kiasi kikubwa unapokabiliwa na tofauti kubwa ya lafudhi au mabadiliko mahususi ya kikoa (Graham and Roll, 2024). Kutathmini katika mfululizo mzima wa modeli kunaturuhusu kutathmini ufanisi wa mbinu yetu ya kusahihisha chini ya mifumo ya uwezo mdogo na uwezo mkubwa.

Mafunzo. Katika majaribio yetu, tunaboresha kikamilifu modeli za Whisper SMALL na TINY kama modeli za mwanafunzi kwa kutumia kiboreshaji cha AdamW (Loshchilov na Hutter, 2019) kwa kiwango cha ujifunzaji cha 3 × 10<sup>−5</sup> na uozo wa uzani wa 0.1. Mafunzo hufanywa kwa hadi hatua 40K za kusasisha na upashaji joto la mstari la hatua 500. Kila modeli inafunzwa kwa ukubwa wa kundi wa 16, kwa kutumia usahihi mchanganyiko (FP16) ili kupunguza matumizi ya kumbukumbu. Tathmini hufanywa kila baada ya hatua 50 kwa kutumia kipimo cha kiwango cha makosa ya maneno (WER) kwa usimbuaji wa pupa. Kwa hesabu ya kazi, tunatumia kigezo kizima cha modeli kukokotoa vekta ya kusahihisha. Kipengele cha kuzidisha λ huchaguliwa kwa kutumia seti za maendeleo za kikoa chanzi: tunafanya utafutaji rahisi wa gridi juu ya λ ∈ {0.1, 0.2, 0.3, ..., 1.0} na kuchagua thamani inayopunguza WER kwenye seti ya maendeleo ya chanzi iliyotengwa. Majaribio yote yanafanywa kwenye GPU moja ya NVIDIA V100, yakijumlisha takriban saa 500 za GPU.

## 5 Matokeo

## 5.1 Je, Pseudo2Real inaweza kuboresha utendaji wa ASR?

Tunaanza kwa kuchunguza iwapo matumizi ya Pseudo2Real yanaweza kuboresha utendaji wa ASR katika mazingira ya uthibitishaji mtambuka, ikilinganishwa na misingi iliyoletwa katika §3.3.

Katika majaribio yetu makuu, tunatathmini hali ambapo modeli ya mwalimu na modeli ya mwanafunzi zinafanana. Matokeo katika Jedwali 1 yanaonyesha kuwa mbinu zote mbili za msingi hazifanyi vizuri kwa kiasi kikubwa katika vikoa vyote vya lafudhi. Modeli zilizofunzwa awali θ<sup>pre</sup> hazifanyi vizuri, hasa kwenye lafudhi zenye rasilimali chache kama vile Hausa, Ijaw, na Idoma, zikiwa na WER wastani wa 106.5 na 54.9 kwa Whisper TINY na SMALL, mtawalia. Uboreshaji kwenye data yenye lebo bandia θ<sub>t</sub><sup>pseudo</sup> unatoa mafanikio yanayoonekana, ukipunguza WER wastani kwa pointi 17.2 kwa TINY na pointi 7.7 kwa SMALL, lakini viwango vya makosa vikubwa vinaendelea kuwepo kutokana na upendeleo wa kimfumo katika lebo bandia.

Kinyume chake, Pseudo2Real inafikia maboresho makubwa katika lafudhi zote, ikionyesha ufanisi wa marekebisho ya nafasi ya vigezo. Kwa Whisper TINY, Pseudo2Real inapunguza WER wastani kutoka 89.3 hadi 57.7, ikiwakilisha uboreshaji wa kiulinganifu wa 35% juu ya uboreshaji wa lebo bandia. Kwa Whisper SMALL, WER wastani inapungua kutoka 47.2 hadi 45.0, ikileta utendaji karibu zaidi na kilele kilichofunzwa kwenye data lengwa yenye lebo.

p06-01.png

Jedwali 1: WER (%) kwenye vikoa kumi vya lengo la Kiingereza chenye lafudhi. Matokeo yanaonyeshwa kwa Whisper TINY na Whisper SMALL chini ya mipangilio minane ya urekebishaji. Chini ni bora. Utendaji bora zaidi umetiwa herufi nzito.

Pseudo2Real inaonyesha mafanikio makubwa hasa kwenye lafudhi zenye changamoto kama vile Ijaw, Idoma, na Yoruba, ambapo WER inapunguzwa hadi pointi 50 ikilinganishwa na uboreshaji wa lebo-bandia. Maboresho haya yanaonyesha kuwa vekta ya kusahihisha inanasa kwa ufanisi mifumo ya matamshi mahususi ya lafudhi na inapunguza makosa ya kimfumo ya uwekaji lebo-bandia ambayo uboreshaji wa kawaida unashindwa kushughulikia.

Kwa kuvutia, Pseudo2Real mara kwa mara inazidi utendaji wa kilele uliofunzwa kwenye data ya lengo iliyo na lebo. Kwa mfano, Whisper TINY inazidi kilele kwenye Igbo, Twi, na Idoma, huku Whisper SMALL ikifanya hivyo kwenye Igbo. Tabia hii inapendekeza kuwa kusahihisha nafasi ya parameta sio tu kunafidia kelele ya lebo-bandia bali pia kunahamisha kanuni za manufaa zilizojifunza kutoka vikoa vingine, kama vile usawazishaji bora wa akustika na uthabiti wa matamshi. Katika hali hizi, vekta ya kusahihisha inatumika kama aina ya udhibiti wa vikoa mtambuka, kuwezesha modeli iliyorekebishwa kujumlisha kwa ufanisi zaidi kuliko modeli zilizofunzwa pekee kwenye data ndogo ya lengo iliyo na lebo.

Kwa nini Pseudo2Real wakati mwingine inashinda kilele? Tunalinganisha aina za makosa kwenye lafudhi mbili ambapo Pseudo2Real inashinda kilele katika mpangilio wa tiny→tiny, Twi na Igbo (Jedwali 3). Kwenye lafudhi zote mbili, Pseudo2Real inafanya makosa machache ya kuingiza kuliko kilele (cha kushangaza zaidi, 262 dhidi ya 670 kwenye Twi), wakati ubadilishaji na ufutaji vinalingana. Kwa kuwa uingizaji ni mifumo ya kawaida ya halusinesheni ambayo ni nadra kwamba uboreshaji wa kikoa lengwa mdogo hukandamiza kikamilifu, upunguzaji huu unapendekeza kwamba vekta ya kurekebisha inahamisha udhibiti wa ziada wa kupambana na halusinesheni kutoka kikoa chanzi.

## 5.2 Je, Pseudo2Real inafanyaje kazi kwa ukubwa tofauti wa modeli za mwalimu?

Swali muhimu ni kama Pseudo2Real inaweza kujumlisha kwa ukubwa tofauti wa modeli za ASR badala ya kufungamana na uti wa mgongo maalum. Ili kuchunguza hili, tunazingatia mipangilio ambapo mwanafunzi na mwalimu wanaweza kutofautiana katika uwezo. Katika Jedwali 2, tunaripoti matokeo kwenye lafudhi tano katika mkunjo 1.

Kwa mwanafunzi wa Whisper TINY, wastani wa faida kubwa zaidi hutokea kwa walimu wa BASE na LARGE, wakitoa maboresho ya kiulinganifu ya +21.7% na +21.6%, mtawalia. Mwalimu BASE huzalisha upunguzaji thabiti katika lafudhi zote, ikiwemo Igbo (+29.0%) na Twi (+31.3%), huku mwalimu LARGE akifikia ongezeko kubwa zaidi la lafudhi moja kwa Kihausa (+45.8%). Kutumia walimu SMALL au MEDIUM husababisha ongezeko dogo la wastani (+8.4% na +4.4%), pamoja na matokeo mchanganyiko kama vile kuzorota kwa Igbo kwa mwalimu MEDIUM (-11.5%) lakini uboreshaji mkubwa kwa Kizulu kwa mwalimu SMALL (+26.3%).

Kwa mwanafunzi wa Whisper SMALL, maboresho ni ya kawaida zaidi kwa jumla. Kuoanisha na mwalimu MEDIUM huleta uboreshaji wa wastani wa +5.2%, pamoja na ongezeko thabiti kwa karibu lafudhi zote. Mwalimu LARGE hutoa utendaji unaokaribia kufanana na msingi kwa wastani (karibu +0.1%), akionyesha matokeo mchanganyiko katika lafudhi zote. Inaboresha kwa Igbo (+14.0%) na Setswana (+5.6%) lakini inazorota kwa kiasi kikubwa kwa Kihausa (-18.8%).

Kwa jumla, Pseudo2Real ni bora katika anuwai ya ukubwa wa walimu, lakini ukubwa wa uboreshaji unategemea uoanishaji wa mwalimu na mwanafunzi na lafudhi lengwa.

p07-01.png

Jedwali la 2: WER (%) kwenye vikoa vitano vya Kiingereza chenye lafudhi kutoka AFRISPEECH-200, chini ya ukubwa tofauti wa modeli ya mwalimu. Kila safu ya Maboresho inaripoti uboreshaji kiulinganifu (%) wa mbinu yetu ya Pseudo2Real juu ya uboreshaji wenye lebo bandia. Kijani kinaonyesha ongezeko (WER ya chini); nyekundu inaonyesha kuzorota.

p07-02.png

Jedwali 3: Uchanganuzi wa makosa (badilisho, uingizaji, ufutaji) kwa mpangilio wa tiny→tiny kwenye lafudhi mbili ambapo Pseudo2Real inazidi kiwango cha juu. Pseudo2Real inapunguza makosa ya uingizaji kwa uthabiti, wakati idadi ya badilisho na ufutaji zinalingana.

## 5.3 Ni nini athari ya kipengele cha kuzidisha λ?

Ifuatayo tunachunguza jinsi kipengele cha kuzidisha λ kinavyoathiri ukubwa wa vekta ya marekebisho inayotumika. Kama ilivyoelezwa katika § 3.2, λ inadhibiti jinsi vekta ya Pseudo2Real inavyoathiri vigezo vya modeli lengwa kwa nguvu. Kielelezo 3 kinawasilisha uhusiano kati ya WER na λ kwa mipangilio mitano ya uhamishaji inayohusisha michanganyiko tofauti ya mwalimu–mwanafunzi, huku λ ikianzia 0.0 (hakuna marekebisho) hadi 0.5 (marekebisho makali). Thamani za WER zilizoripotiwa zinakokotolewa wastani kwa kutumia lafudhi zilezile tano zilizotumika katika Jedwali 2.

Katika mipangilio yote ya uhamishaji, tunaona mwelekeo wa umbo la U. Kadiri λ inavyoongezeka kutoka 0, WER kwanza inapungua, ikifikia kiwango chake cha chini karibu na λ = 0.2–0.3, na kisha inapanda kwa kasi kwa thamani kubwa zaidi za λ. Mtindo huu unapendekeza kuwa vipengele vidogo vya kuongeza ukubwa hutoa uwiano bora kati ya nguvu ya kusahihisha na uthabiti, ilhali thamani kubwa mno za λ zinaweza kusababisha kusahihisha kupita kiasi na usahihi ulioharibika. Kwa mfano, TINY→TINY na TINY→SMALL hufanya vizuri zaidi kwenye λ = 0.3, huku uongezaji ukubwa wa kupita kiasi zaidi ya hatua hii ukisababisha uharibifu wa utendakazi. Tabia sawa inazingatiwa katika mipangilio ya BASE→TINY na MEDIUM→TINY. Hata hivyo, kisa cha LARGE→TINY kinaonyesha ukosefu wa uthabiti mkubwa kwenye λ ya juu, yumkini kwa sababu ishara kali ya kusahihisha kutoka kwa mwalimu mkubwa ni ngumu kwa mwanafunzi mdogo kuinyonya.

Muhimu zaidi, hata vipengele vidogo vya kuongeza ukubwa (λ = 0.1–0.2) huboresha utendakazi kwa uthabiti ikilinganishwa na kisa kisichosahihishwa (λ = 0.0). Hii inaonyesha kuwa kutumia kusahihisha kwa upole kwa nafasi ya parameta kwa ujumla kuna manufaa na ni thabiti katika usanidi tofauti wa modeli. Kwa ujumla, matokeo yanathibitisha kuwa kipengele cha kuongeza ukubwa λ kina jukumu muhimu katika kusawazisha nguvu ya kusahihisha na uthabiti wa modeli.

p08-01.png

Jedwali 4: Ulinganisho kati ya Pseudo2Real na kibadala chake cha upangaji makundi (SC). Safu ya Uboreshaji inaripoti mabadiliko ya kiulinganifu (%) ya +SC juu ya Pseudo2Real. Kijani kinaonyesha mafanikio (WER ya chini), nyekundu inaonyesha uharibifu. Chini ni bora.

p08-02.png

Kielelezo 3: WER dhidi ya kipengele cha kuzidisha (λ). Kila mstari unalingana na jozi tofauti ya mwalimu na mwanafunzi. Hapa, mshale (→) unaashiria kwamba lebo-bandia hutolewa na modeli ya ASR ya mwalimu upande wa kushoto na kutumika kuboresha modeli ya mwanafunzi upande wa kulia (kwa mfano, LARGE→TINY inamaanisha lebo-bandia hutolewa na mwalimu LARGE, na vigezo vya mwanafunzi TINY hurekebishwa kwa kutumia vekta ya marekebisho ya Pseudo2Real). Thamani za WER zimekadiriwa wastani kwa lafudhi tano za fold-1 (Igbo, Swahili, Hausa, Zulu, Twi). WER ya chini inaonyesha utendaji bora.

## 6 Pseudo2Real-SC

## 6.1 Je, Pseudo2Real-SC inalinganishwaje na vekta sahili ya kusahihisha?

Sasa tunachunguza ikiwa ujumlishaji wa vekta nyingi za kusahihisha unaleta maboresho zaidi kuliko vekta moja ya kusahihisha. Tunatathmini saizi mbili za mwalimu wa Whisper (LARGE, MEDIUM) zilizooanishwa na mwanafunzi wa Whisper SMALL, tukilinganisha Pseudo2Real na kibadala chake cha ujumlishaji katika Jedwali 4. Tunazingatia jozi hizi kwa sababu mwanafunzi ananufaika kwa kiasi kidogo tu kutokana na vekta moja ya kusahihisha anapooanishwa na walimu wenye uwezo wa juu (+5.2% kwa MEDIUM na +0.1% kwa LARGE kwa wastani; Jedwali 2), pamoja na tofauti kubwa baina ya lafudhi. Hii inapendekeza kwamba upendeleo wa lebo-bandia katika mazingira haya ni tofauti zaidi baina ya wazungumzaji, na kuzifanya kuwa visa vya kuelimisha zaidi kwa ajili ya kupima ikiwa upangaji makundi wa vikundi vidogo unaongeza manufaa zaidi. Tunatumia makundi 8 kwa ajili ya k-means.

Matokeo yanaonyesha kuwa Pseudo2Real-SC kwa ujumla hudumisha au kuboresha utendaji ikilinganishwa na vekta moja ya kusahihisha, huku ukubwa wa mafanikio ukitegemea ukubwa wa mwalimu na lafudhi lengwa. Kwa mwalimu wa MEDIUM, Pseudo2Real-SC inafanikisha uboreshaji wa wastani wa 4.0%, ukichochewa hasa na mafanikio makubwa kwenye Hausa (+21.8%), huku lafudhi nyingine zikibaki imara. Kwa mwalimu wa LARGE, kibadala cha mjumuisho kinazalisha mafanikio ya wastani yenye nguvu zaidi ya 6.1%, yakijumuisha maboresho muhimu kwenye Hausa (+17.5%) na Swahili (+9.9%). Matokeo haya yanaashiria kuwa kukokotoa wastani wa vekta za kusahihisha mahususi kwa kikundi kunaweza kuimarisha uthabiti kwa kunasa mifumo ya kusahihisha inayosaidiana kutoka kwa vikundi mbalimbali vya wazungumzaji.

Hata hivyo, maboresho si ya kote. Igbo inaonyesha uharibifu mdogo kwa walimu wote wa LARGE na MEDIUM, ikionyesha kuwa ukokotoaji wastani wa kupindukia unaweza kudhoofisha masahihisho mahususi ya lafudhi. Kwa ujumla, Pseudo2Real-SC kwa kawaida huboresha vekta moja ya kusahihisha, hasa wakati mwalimu anapokuwa na uwezo wa kutosha wa kuiga tofauti za wazungumzaji zisizo sawa.

## 6.2 Uondoaji vipengele kuhusu idadi ya makundi

Tunachanganua zaidi jinsi idadi ya makundi ya k-means inayotumiwa katika Pseudo2Real-SC inavyoathiri utendakazi wa urekebishaji. Kielelezo cha 4 kinawasilisha matokeo ya mpangilio wa uhamishaji LARGE→SMALL, ambapo idadi ya makundi k inatofautiana kutoka 1 (bila upangaji makundi) hadi 8. Thamani za WER zinakokotolewa wastani katika lafudhi zile zile tano zilizotumiwa katika majaribio ya awali.

Kadiri idadi ya makundi inavyoongezeka, WER inapungua. Kutumia kundi moja kunalingana na mpangilio wa kawaida wa Pseudo2Real, na kutoa WER ya 45.36. Kadiri k inavyoongezeka hadi 2 na 4, WER inapungua polepole hadi 44.34 na 43.68, mtawalia, na kufikia thamani ya chini kabisa ya 41.94 wakati k = 8. Mwelekeo huu unapendekeza kwamba upangaji makundi wenye undani zaidi huwezesha modeli kunasa mifumo ya urekebishaji iliyojanibishwa zaidi kwa mzungumzaji au lafudhi, na kusababisha ujumlishaji bora kwa usemi wa kikoa lengwa.

p09-01.png

Kielelezo cha 4: WER dhidi ya idadi ya makundi ya K-means kwa mpangilio wa LARGE→SMALL. Thamani za WER zinakokotolewa wastani katika lafudhi tano za fold-1 (Igbo, Swahili, Hausa, Zulu, Twi). Kuongeza idadi ya makundi kunaboresha ubora wa urekebishaji (WER ya chini).

p09-02.png

Jedwali la 5: Mifano ya kimaelezo inayoonyesha jinsi Pseudo2Real inavyosahihisha makosa ya kimfumo ya lebo-bandia. Makosa ya mwalimu (juu) yanaenea kwa mwanafunzi aliyefunzwa kwa lebo-bandia, huku Pseudo2Real ikikandamiza kwa ufanisi mifumo hii na kurejesha maana iliyokusudiwa. Nyekundu = kosa; kijani = kipashio msingi kilichosahihishwa.

Hata hivyo, kuongeza idadi ya makundi huongeza gharama ya kimahesabu, kwa kuwa modeli mbili za ASR (halisi na bandia) lazima zifunzwe kwa kila kundi. Kivitendo, thamani za wastani kama vile k = 4–8 hutoa uwiano mzuri kati ya utendaji na ufanisi. Kwa ujumla, uondoaji vipengele unaonyesha kwamba kutumia utofauti wa wazungumzaji kupitia upangaji makundi huongeza ufanisi wa usahihishaji wa nafasi ya vigezo katika Pseudo2Real.

## 7 Uchunguzi wa kesi

Ili kuelewa vyema jinsi Pseudo2Real inavyosahihisha makosa ya kimfumo ya uwekaji lebo-bandia, tunawasilisha mfano wa kielelezo katika Jedwali la 5 unaolinganisha unukuzi kutoka kwa modeli za mwalimu, mwanafunzi, na zilizosahihishwa dhidi ya ukweli halisi. Uchunguzi kifani zaidi unaweza kupatikana katika Jedwali la 8.

Mwalimu hutoa matokeo yasiyo na maana ("as a vif"), na mwanafunzi aliyeboreshwa hurithi sehemu ya mkanganyiko huu wa msamiati ("is a vice"). Pseudo2Real inachukua nafasi ya kipashio msingi kisicho sahihi kwa kitenzi sahihi "survives," ikirejesha maana iliyokusudiwa huku ikiacha sehemu nyingine ya sentensi ikiwa kamili. Hii inaonyesha kwamba vekta ya kusahihisha inarekebisha uwakilishi wa ndani wa modeli ili kupunguza makosa ya kimfumo ya ubadilishaji yanayopatikana kwa kawaida katika uwekaji lebo bandia.

## 8 Hitimisho

Kazi hii ilipendekeza Pseudo2Real, mbinu ya kusahihisha nafasi ya parameta ambayo inapunguza makosa ya kimfumo ya lebo bandia katika urekebishaji wa kikoa cha ASR bila kuhitaji lebo za kikoa lengwa. Majaribio kwenye AFRISPEECH-200 katika lafudhi kumi za Kiafrika na saizi nyingi za Whisper yanaonyesha mafanikio thabiti, yakifikia hadi punguzo la 35% la WER linganifu kwenye Whisper TINY na mara kwa mara kuzipita modeli za kiwango cha juu zilizofunzwa kwa lebo halisi. Pia tulianzisha Pseudo2Real-SC, ambayo inaleta maboresho ya ziada katika mipangilio kadhaa ya mwalimu na mwanafunzi. Kazi ya baadaye inajumuisha kupanua Pseudo2Real kwa mipangilio ya lugha nyingi na usemi usiopangwa, kuchunguza urekebishaji unaobadilika wa nguvu ya kusahihisha, kuchambua ufasirikaji wa vekta za kusahihisha zilizojifunza, kutengeneza vekta za kusahihisha zenye masharti ya makundi ambazo zinaweza kuchaguliwa au kuchanganywa kwa njia ya kurekebisha wakati wa makisio kulingana na sifa za mzungumzaji, na kupanua Pseudo2Real-SC kwa idadi kubwa zaidi ya makundi (k > 8) ili kuchunguza ikiwa ugawaji wa vikundi vidogo vya kina zaidi unaleta mafanikio zaidi.

## 9 Mapungufu

## Usimamizi wa kikoa chanzi

Mbinu yetu inadhania upatikanaji wa angalau kikoa kimoja chanzi chenye usemi uliooanishwa na unukuzi wa ukweli halisi ili kuunda vekta za kusahihisha. Iwapo usimamizi wa chanzo unaopatikana ni mdogo sana, si wakilishi, au umekusanywa chini ya hali tofauti kabisa, vekta iliyokadiriwa inaweza kutoshea vibaya au kusimba upendeleo usiolingana, jambo ambalo linaweza kuzuia uhamishaji hadi lafudhi lengwa.

## Dhana ya lebo-bandia

Mbinu hiyo inategemea dhana isiyo dhahiri ya uthabiti: upendeleo wa kimfumo unaojitokeza katika lebo-bandia za kikoa cha chanzo unadhaniwa kujirudia katika kikoa lengwa. Wakati makosa ya mwalimu yanahusiana sana na lafudhi mahususi au yanasukumwa na hali za chaneli na kurekodi ambazo haziingiliani na chanzo, marekebisho yanaweza kuwa dhaifu au hata kuwa na athari hasi. Kwa kuhusiana, tuliona kwamba kipengele cha kuzidisha λ lazima kirekebishwe, na kuzidisha kupita kiasi kunaweza kuharibu WER. Ingawa tunarekebisha λ tu kwenye data ya maendeleo ya chanzo iliyotengwa, hii bado inaleta vigezo vya juu ambavyo huenda visihamishike kikamilifu kwenye matumizi mapya.

Muundo wa chanzo. Majaribio yetu yanategemea mgawanyo thabiti wa mikunjo miwili, kwa hivyo uthabiti kwa miundo mbadala ya kikoa cha chanzo (k.m., mikunjo zaidi, mchanganyiko tofauti wa lafudhi au familia za lugha) haujabainishwa moja kwa moja. Hili kwa kiasi fulani linazuiliwa na upatikanaji wa data: korasi nyingi za umma za ASR (kwa mfano, Common Voice) hazina ufafanuzi thabiti au wa kuaminika wa lafudhi, jambo linalofanya majaribio yaliyodhibitiwa ya lafudhi mbalimbali kuwa magumu. AFRISPEECH-200 ni mojawapo ya seti chache za data zinazotoa lebo za lafudhi zilizoratibiwa zenye migawanyo kamili ya mafunzo/uthibitishaji/majaribio, jambo ambalo liliongoza uteuzi wetu. Kuchunguza unyeti wa vekta ya kurekebisha kwa muundo wa mkunjo-chanzi, na kupanua itifaki kwa migawanyo zaidi ya chanzi, ni mwelekeo muhimu kwa kazi ya baadaye.

## Lugha

Majaribio yetu yanalenga lafudhi za Kiingereza ndani ya AFRISPEECH-200. Ujumlishaji kwa lugha nyingine na vikoa zaidi ya usomaji au usemi wa mazungumzo haujathibitishwa hapa na unasalia kuwa kazi ya baadaye.

## Uwakilishi wa Lafudhi

Majaribio yetu yanalenga lafudhi za Kiingereza ndani ya AFRISPEECH-200. Tulichuja kwa lafudhi zinazotoa migawanyo kamili ya mafunzo, maendeleo, na majaribio ili kuhakikisha itifaki ya haki, lakini chaguo hili linaweza kuelekeza upendeleo wa tathmini kwenye lafudhi zilizowakilishwa vyema na halijumuishi aina zisizowakilishwa vya kutosha au hali za mchanganyiko wa msimbo. Ujumlishaji kwa lugha nyingine, vikoa zaidi ya usomaji au usemi wa mazungumzo, au hali za uga wa mbali haujathibitishwa hapa na unasalia kuwa kazi ya baadaye.

## 10 Masuala ya Kimaadili

Kazi hii inalenga katika kuboresha uthabiti wa ASR kwa njia ya marekebisho ya nafasi ya vigezo ya makosa ya lebo-bandia. Utafiti huu kimsingi ni wa kimbinu na hauhusishi ukusanyaji wa data mpya ya usemi au usambazaji wa mifumo ya ulimwengu halisi. Hata hivyo, hatari kadhaa zinazowezekana na mazingatio ya kimaadili yanastahili kujadiliwa.

Upendeleo na usawa katika akili unde. Mifumo ya ASR mara nyingi huonyesha tofauti katika usahihi kati ya lafudhi, lahaja, na vikundi vya kidemografia (Jahan et al., 2025; Ngueajio na Washington, 2022; Fuckner et al., 2023). Ingawa mbinu yetu inalenga kupunguza tofauti hizo kwa kuboresha ugeuzaji kwa lafudhi zisizowakilishwa vya kutosha, inaweza pia kukuza upendeleo uliopo katika modeli za walimu au data ya kikoa chanzi. Tunawahimiza watendaji kutathmini uadilifu wa modeli kwa uangalifu katika vikundi vidogo vya kilugha na kidemografia wanapotumia mbinu hii, na kuambatanisha ugeuzaji na seti za data za uthibitishaji zenye uwakilishi.

Faragha na matumizi ya data. Majaribio yetu yanategemea korasi zilizotolewa kwa umma zenye rekodi za sauti zilizoidhinishwa. Hakuna taarifa za kibinafsi zinazotambulika au data binafsi inayotumika. Hata hivyo, mbinu za urekebishaji kwa ujumla zinaweza kutumiwa vibaya kwa data za sauti zilizokusanywa bila idhini. Watafiti na watendaji wanapaswa kuhakikisha uzingatiaji wa kanuni za ulinzi wa data na kupata ruhusa stahiki kabla ya kutumia urekebishaji wa kikoa kwa sauti nyeti.

Matumizi mawili na matumizi mabaya. Marekebisho yanayopendekezwa ya nafasi ya vigezo yanaweza, kimsingi, kutumiwa kuboresha mifumo ya ASR inayotumika katika mazingira ya ufuatiliaji au uangalizi. Nia yetu ni kusaidia teknolojia za usemi zenye rasilimali chache na zinazolenga ufikiaji, badala ya kuwezesha programu za kivamizi.

## Shukrani

Kazi hii ilipokea msaada kutoka kwa Wizara ya Elimu (MOE) ya Taiwan chini ya mradi wa Taiwan Centers of Excellence in Artificial Intelligence, kupitia NTU Artificial Intelligence Center of Research Excellence (NTU AI-CoRE). Pia tunashukuru Kituo cha Kitaifa cha Kompyuta ya Utendaji wa Juu (NCHC) cha Maabara ya Kitaifa ya Utafiti wa Matumizi (NARLabs) nchini Taiwan kwa kutoa rasilimali za kikompyuta na uhifadhi. Tunawashukuru kwa dhati Dianna Yee, Colin Lea, na Ting-Yao Hu kwa maoni yao muhimu na mapendekezo yenye busara juu ya kazi hii.

## Maelezo

* Waandishi hawa walichangia kwa usawa.

1 https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb

2 https://huggingface.co/datasets/intronhealth/afrispeech-200

## Marejeo

Rehan Ahmad, Muhammad Umar Farooq, and Thomas Hain. 2024. Progressive unsupervised domain adaptation for asr using ensemble models and multi-stage training. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 11466–11470.

Tom Bäckström. 2025. Privacy in speech technology. Preprint, arXiv:2305.05227.

Yu Chen, Wen Ding, and Junjie Lai. 2023. Improving noisy student training on non-target domain data for automatic speech recognition. In ICASSP 2023 - 2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Dimitrios Damianos, Georgios Paraskevopoulos, and Alexandros Potamianos. 2025. MSDA: Combining Pseudo-labeling and Self-Supervision for Unsupervised Domain Adaptation in ASR. In Interspeech 2025, pages 3863–3867.

Brecht Desplanques, Jenthe Thienpondt, and Kris Demuynck. 2020. Ecapa-tdnn: Emphasized channel attention, propagation and aggregation in tdnn based speaker verification. In Interspeech 2020, pages 3830–3834.

Robert Flynn and Anton Ragni. 2024. Self-Train Before You Transcribe. In Interspeech 2024, pages 2840-2844.

Jonathan Frankle, Gintare Karolina Dziugaite, Daniel M. Roy, and Michael Carbin. 2020. Linear mode connectivity and the lottery ticket hypothesis. In Proceedings of the 37th International Conference on Machine Learning, ICML'20. JMLR.org.

Marcio Fuckner, Sophie Horsman, Pascal Wiggers, and Iskaj Janssen. 2023. Uncovering bias in asr systems: Evaluating wav2vec2 and whisper for dutch speakers. In 2023 International Conference on Speech Technology and Human-Computer Dialogue (SpeD), pages 146–151.

Calbert Graham and Nathan Roll. 2024. Evaluating openai's whisper asr: Performance analysis across diverse accents and speaker traits. JASA Express Letters, 4(2):025206.

Yosuke Higuchi, Niko Moritz, Jonathan Le Roux, and Takaaki Hori. 2022. Momentum pseudo-labeling: Semi-supervised asr with continuously improving pseudo-labels. IEEE Journal of Selected Topics in Signal Processing, 16(6):1424–1438.

Brandon Huang, Chancharik Mitra, Leonid Karlinsky, Assaf Arbelle, Trevor Darrell, and Roei Herzig. 2024. Multimodal task vectors enable many-shot multimodal in-context learning. In The Thirty-eighth Annual Conference on Neural Information Processing Systems.

Gabriel Ilharco, Marco Tulio Ribeiro, Mitchell Wortsman, Ludwig Schmidt, Hannaneh Hajishirzi, and Ali Farhadi. 2023. Editing models with task arithmetic. In The Eleventh International Conference on Learning Representations.

Maliha Jahan, Priyam Mazumdar, Thomas Thebaud, Mark Hasegawa-Johnson, Jesús Villalba, Najim Dehak, and Laureano Moro-Velazquez. 2025. Unveiling performance bias in asr systems: A study on gender, age, accent, and more. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Ji-Hun Kang, Jae-Hong Lee, Mun-Hak Lee, and JoonHyuk Chang. 2024. Whisper Multilingual Downstream Task Tuning Using Task Vectors. In Interspeech 2024, pages 2385–2389.

Eungbeom Kim and Kyogu Lee. 2025. Uncertaintyaware self-training for ctc-based automatic speech recognition. Proceedings of the AAAI Conference on Artificial Intelligence, 39(23):24330–24338.

Hongkang Li, Yihua Zhang, Shuai Zhang, Pin-Yu Chen, Sijia Liu, and Meng Wang. 2025. When is task vector provably effective for model editing? a generalization analysis of nonlinear transformers. In The Thirteenth International Conference on Learning Representations.

Tatiana Likhomanenko, Ronan Collobert, Navdeep Jaitly, and Samy Bengio. 2023. Continuous soft pseudo-labeling in asr. In Proceedings on "I Can't Believe It's Not Better! - Understanding Deep Learning Through Empirical Falsification" at NeurIPS 2022 Workshops, volume 187 of Proceedings of Machine Learning Research, pages 66–84. PMLR.

Tzu-Quan Lin, Wei-Ping Huang, Hao Tang, and Hung yi Lee. 2025a. Speech-ft: Merging pre-trained and fine-tuned speech representation models for cross-task generalization. Preprint, arXiv:2502.12672.

Yi-Cheng Lin, Huang-Cheng Chou, and Hung yi Lee. 2025b. Mitigating Subgroup Disparities in Multi-Label Speech Emotion Recognition: A Pseudo-Labeling and Unsupervised Learning Approach. In Interspeech 2025, pages 2053–2057.

Yi-Cheng Lin, Tzu-Quan Lin, Chih-Kai Yang, Ke-Han Lu, Wei-Chih Chen, Chun-Yi Kuan, and Hung-Yi Lee. 2024. Listen and speak fairly: a study on semantic gender bias in speech integrated large language models. In 2024 IEEE Spoken Language Technology Workshop (SLT), pages 439–446.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Yu-Xiang Luo, Yi-Cheng Lin, Ming-To Chuang, JiaHung Chen, I-Ning Tsai, Pei Xing Kiew, Yueh-Hsuan Huang, Chien-Feng Liu, Yu-Chen Chen, Bo-Han Feng, Wenze Ren, and Hung yi Lee. 2025. ToxicTone: A Mandarin Audio Dataset Annotated for Toxicity and Toxic Utterance Tonality. In Interspeech 2025, pages 4008–4012.

J MacQueen. 1967. Multivariate observations. In Proceedings ofthe 5th Berkeley Symposium on Mathematical Statisticsand Probability, volume 1, pages 281–297.

Long Mai and Julie Carson-Berndsen. 2022. Unsupervised domain adaptation for speech recognition with unsupervised error correction. In Interspeech 2022, pages 5120–5124.

Vimal Manohar, Tatiana Likhomanenko, Qiantong Xu, Wei-Ning Hsu, Ronan Collobert, Yatharth Saraf, Geoffrey Zweig, and Abdelrahman Mohamed. 2021. Kaizen: Continuously improving teacher using exponential moving average for semi-supervised speech recognition. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 518–525.

Niko Moritz, Takaaki Hori, and Jonathan Le Roux. 2021. Semi-supervised speech recognition via graph-based temporal classification. In ICASSP 2021 - 2021 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 6548–6552.

Haruki Nagasawa, Shinta Otake, and Shinji Iwata. 2025. Task vector arithmetic for low-resource asr. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Behnam Neyshabur, Hanie Sedghi, and Chiyuan Zhang. 2020. What is being transferred in transfer learning? In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Mikel K. Ngueajio and Gloria Washington. 2022. Hey asr system! why aren't you more inclusive? In HCI International 2022 – Late Breaking Papers: Interacting with eXtended Reality and Artificial Intelligence, pages 421–440, Cham. Springer Nature Switzerland.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Guillermo Ortiz-Jimenez, Alessandro Favero, and Pascal Frossard. 2023. Task arithmetic in the tangent space: Improved editing of pre-trained models. In Thirty-seventh Conference on Neural Information Processing Systems.

Daniel S. Park, Yu Zhang, Ye Jia, Wei Han, Chung-Cheng Chiu, Bo Li, Yonghui Wu, and Quoc V. Le. 2020. Improved noisy student training for automatic speech recognition. In Interspeech 2020, pages 2817–2821.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. J. Mach. Learn. Res., 12(null):2825–2830.

Jeena Prakash, Blessingh Kumar, Kadri Hacioglu, Bidisha Sharma, Sindhuja Gopalan, Malolan Chetlur, Shankar Venkatesan, and Andreas Stolcke. 2025. Better pseudo-labeling with multi-asr fusion and error correction by speechllm. Preprint, arXiv:2506.11089.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine Mcleavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In Proceedings of the 40th International Conference on Machine Learning, volume 202 of Proceedings of Machine Learning Research, pages 28492–28518. PMLR.

Gowtham Ramesh, Kartik Audhkhasi, and Bhuvana Ramabhadran. 2024. Task vector algebra for asr models. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 12256–12260.

Milind Rao, Gopinath Chennupati, Gautam Tiwari, Anit Kumar Sahu, Anirudh Raju, Ariya Rastrow, and Jasha Droppo. 2023. Federated self-learning with weak supervision for speech recognition. In ICASSP 2023 - 2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Fabian Ritter-Gutierrez, Yi-Cheng Lin, Jui-Chiang Wei, Jeremy H.M Wong, Eng Siong Chng, Nancy F. Chen, and Hung yi Lee. 2025a. Distilling a speech and music encoder with task arithmetic. In Interspeech 2025, pages 3858–3862.

Fabian Ritter-Gutierrez, Yi-Cheng Lin, Jeremy H. M Wong, Hung yi Lee, Eng Siong Chng, and Nancy F. Chen. 2025b. A correlation-permutation approach for speech-music encoders model merging. Preprint, arXiv:2506.11403.

Michael Shoemate, Kevin Jett, Ethan Cowan, Sean Colbath, James Honaker, and Prasanna Muthukumar. 2022. Sotto voce: Federated speech recognition with differential privacy guarantees. arXiv preprint arXiv:2207.07816.

Satwinder Singh, Feng Hou, and Ruili Wang. 2023. A novel self-training approach for low-resource speech recognition. In Interspeech 2023, pages 1588–1592.

Hsuan Su, Hua Farn, Fan-Yun Sun, Shang-Tse Chen, and Hung-yi Lee. 2024. Task arithmetic can mitigate synthetic-to-real gap in automatic speech recognition. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 8905–8915, Miami, Florida, USA. Association for Computational Linguistics.

Haibin Wu, Ho-Lam Chung, Yi-Cheng Lin, Yuan-Kuei Wu, Xuanjun Chen, Yu-Chi Pai, Hsiu-Hsuan Wang, Kai-Wei Chang, Alexander Liu, and Hung-yi Lee. 2024. Codec-SUPERB: An in-depth analysis of sound codec models. In Findings of the Association for Computational Linguistics: ACL 2024, pages 10330–10348, Bangkok, Thailand. Association for Computational Linguistics.

Chih-Kai Yang, Yu-Kuan Fu, Chen-An Li, Yi-Cheng Lin, Yu-Xiang Lin, Wei-Chih Chen, Ho Lam Chung, Chun-Yi Kuan, Wei-Ping Huang, Ke-Han Lu, Tzu-Quan Lin, Hsiu-Hsuan Wang, En-Pei Hu, Chan-Jan Hsu, Liang-Hsuan Tseng, I-Hsiang Chiu, Ulin Sanga, Xuanjun Chen, Po chun Hsu, and 2 others. 2024. Building a taiwanese mandarin spoken language model: A first attempt. Preprint, arXiv:2411.07111.

Jun Zhang, Jingyue Wu, Yiyi Qiu, Aiguo Song, Weifeng Li, Xin Li, and Yecheng Liu. 2023. Intelligent speech technologies for transcription, disease diagnosis, and medical equipment interactive control in smart hospitals: A review. Computers in Biology and Medicine, 153:106517.

Kevin Zhang, Luka Chkhetiani, Francis McCann Ramirez, Yash Khare, Andrea Vanzo, Michael Liang, Sergio Ramirez Martin, Gabriel Oexle, Ruben Bousbib, Taufiquzzaman Peyash, Michael Nguyen, Dillon Pulliam, and Domenic Donato. 2024. Conformer-1: Robust asr via large-scale semisupervised bootstrapping. Preprint, arXiv:2404.07341.

Qiuming Zhao, Guangzhi Sun, and Chao Zhang. 2025. Low-rank and sparse model merging for multilingual speech recognition and translation. Preprint, arXiv:2502.17380.

Han Zhu, Dongji Gao, Gaofeng Cheng, Daniel Povey, Pengyuan Zhang, and Yonghong Yan. 2023. Alternative pseudo-labeling for semi-supervised automatic speech recognition. IEEE/ACM Trans. Audio, Speech and Lang. Proc., 31:3320–3330.

## Sifa ya modeli

Jedwali la 6 linafupisha sifa muhimu za modeli za Whisper zilizotumika katika majaribio yetu. Hesabu za parameta ni makadirio yaliyoripotiwa na toleo rasmi.

p13-01.png

Jedwali la 6: Modeli za Whisper zilizotumika katika majaribio yetu. Modeli zote zinashiriki usanifu sawa wa Transformer wa kisimbuzi-kifumbuzi lakini zinatofautiana kwa kiwango. Hesabu za parameta zinaripotiwa kwa mamilioni. Kisimbuzi na Kifumbuzi ni idadi ya tabaka za Transformer katika kisimbuzi na kifumbuzi, mtawalia.

## B Data, Vitu vya Kutengenezwa, na Utoaji Leseni

## Takwimu za seti ya data

Jedwali la 7 linafupisha idadi ya sampuli kwa kila lugha katika migawanyo ya mafunzo, maendeleo, na majaribio.

Leseni na masharti ya matumizi. Seti zote za data na modeli zilizofunzwa awali zilizotumika katika kazi hii zinapatikana kwa umma kwa madhumuni ya utafiti chini ya leseni huria. Tunatumia korasi ya AFRISPEECH-200 (Olatunji et al., 2023), ambayo inasambazwa chini ya leseni ya Creative Commons Attribution NonCommercial ShareAlike v4.0 (CC BY-NC-SA 4.0). Modeli za Whisper (Radford et al., 2023) zimetolewa na OpenAI chini ya leseni ya MIT. Matumizi yetu ya rasilimali hizi yanazingatia kikamilifu masharti yao yaliyotajwa na matumizi yaliyokusudiwa kwa ajili ya utafiti wa kitaaluma usio wa kibiashara. Hakuna ukwanguaji wa data wa ziada au ukusanyaji wa data wa kibinafsi uliofanywa. Vizalia vyote vinavyohusiana na kazi hii, vikiwemo msimbo wa chanzo, vekta za marekebisho zilizofunzwa, vituo vya ukaguzi vya modeli zilizoboreshwa, na nyaraka, vitatolewa chini ya leseni ya CC BY-NC-SA 4.0 baada ya kukubalika.

Matumizi yaliyokusudiwa na upatanifu. Vizalia vyote vinatumika ndani ya upeo wa madhumuni yao ya awali ya utafiti, ambayo ni utambuzi wa usemi na tafiti za ugeuzaji wa kikoa. Hatutumi au kuboresha modeli yoyote kwa matumizi ya kibiashara, ufuatiliaji, au utambuzi. Modeli na matokeo yanayotokana yamekusudiwa kwa ajili ya uchambuzi wa kitaaluma na ulinganishaji wa viwango pekee. Vizalia vyovyote vinavyotokana ambavyo tutatoa vitajumuisha nyaraka wazi za matumizi yaliyokusudiwa na masharti ya leseni ili kuzuia matumizi mabaya nje ya miktadha ya utafiti.

p14-01.png

Jedwali la 7: Idadi ya sampuli kwa kila mgawanyiko kwa kila lafudhi ambayo tulitumia kwa jaribio letu.

Kuondoa utambulisho na ulinzi wa faragha. Seti ya data ya AFRISPEECH-200 ina rekodi za sauti zisizotambulisha zilizokusanywa kwa idhini ya washiriki. Hakuna taarifa binafsi zinazotambulika (PII) au metadata inayoweza kufichua utambulisho wa mzungumzaji inayotumika au kutolewa. Tulifanya ukaguzi wa sampuli kwa mikono na kuthibitisha kuwa hakuna faili za sauti au nakala za maandishi zenye taarifa nyeti, za kukera, au za kibinafsi. Modeli zote zilifunzwa na kutathminiwa ndani kwenye data isiyotambulisha, bila muunganisho wowote kwa data za nje za watumiaji au API.

## C Matumizi ya wasaidizi wa AI

Muswada huu uliboreshwa kwa usaidizi wa modeli kubwa za lugha, ambazo zilitumika kuboresha uwazi, sarufi, na usomekaji wa maandishi. Maendeleo yote ya dhana, muundo wa majaribio, uchambuzi wa data, na tafsiri vilifanywa kabisa na waandishi. Wasaidizi wa AI hawakuhusishwa katika kuzalisha mawazo ya utafiti au kuandika maudhui halisi ya kisayansi.

## D Familia za lugha za lafudhi kumi

Ingawa lafudhi zote kumi zilizotumika katika majaribio yetu zinatoka katika maeneo ya Kiafrika, zinahusishwa na familia za lugha tofauti na mara nyingi zisizohusiana, kila moja ikiwa na sifa tofauti za kifonolojia na kiimbo. Jedwali la 9 linaorodhesha kila lafudhi pamoja na familia yake ya lugha na familia ndogo/tawi. Vikundi hivi vinatofautiana kwa kiasi kikubwa katika mifumo ya toni, miundo ya silabi, orodha za konsonanti, na mofolojia. Kwa hiyo, ingawa lafudhi hizo ni za Kiafrika kijiografia, hazina ulinganifu wa kilugha, na urekebishaji katika familia hizi bado si jambo dogo.

## E Utekelezaji wa K-Means

Kwa utaratibu wa upangaji makundi wa wasemaji uliotumika katika kibadala cha Pseudo2Real-SC, tunatumia algoriti ya kawaida ya K-means kutoka maktaba ya scikit-learn (Pedregosa et al., 2011) kwa usanidi chaguo-msingi. Mbinu ya uanzishaji imewekwa kuwa k-means++ ili kuboresha kasi ya muunganiko na uthabiti. Idadi ya juu zaidi ya marudio kwa kila utekelezaji imewekwa kuwa 300, na uvumilivu wa muunganiko umewekwa kuwa 10<sup>−4</sup>. Algoriti ya kawaida ya Lloyd inatumika kama mbinu ya upangaji makundi.

## F Maelezo ya Utekelezaji wa Baseline

Kusahihisha makosa (EC). Tunaboresha modeli ya T5-base ili kufanya marekebisho ya baadae ya dhana za ASR. Ili kuhifadhi mpangilio wa urekebishaji wa kikoa usiosimamiwa (UDA), ambapo hakuna lebo za ukweli-msingi za kikoa lengwa zinazopatikana, usimamizi wote wa T5 unachukuliwa pekee kutoka kikoa chanzi. Kwa uthabiti, tunaunda jozi za mafunzo (dhana, ukweli-msingi) kwa kuendesha mwalimu wa Whisper kwenye usemi wa kikoa chanzi (lafudhi tano za chanzi za kila mgawanyiko wa mkunjo mtambuka) na kuoanisha dhana zinazotokana na unukuzi wa kibinadamu unaolingana. Modeli ya T5 hivyo hufunzwa kuweka ramani ya dhana potofu zenye kelele, zilizozalishwa na mwalimu, kurudi kwenye unukuzi wao wa kumbukumbu; kwa kiwango ambacho mwalimu hufanya makosa sawa kwenye usemi wa chanzo na lengwa, uchoraji ramani uliojifunza huhamishwa hadi kusafisha lebo-bandia za kikoa lengwa wakati wa makisio. Mfululizo wa ingizo na lengo hukatwa au kujazwa hadi vipashio msingi 256. Tunatumia ukubwa wa kundi kwa kila kifaa wa 4 pamoja na mkusanyiko wa mwinuko wa hatua 4 (ukubwa wa kundi halisi 16), kiwango cha ujifunzaji cha 3 × 10<sup>−4</sup>, na hatua 500 za upashaji joto. Modeli hufunzwa kwa hadi hatua 20,000 za uboreshaji na tathmini kila hatua 1,000 kwa kutumia hasara ya msalaba-entropi juu ya vipashio msingi lengwa, na kituo cha ukaguzi chenye hasara ya chini kabisa ya uthibitishaji huchaguliwa.

Wakati wa makisio, modeli ya T5 iliyofunzwa hutumiwa kwenye lebo-bandia zilizozalishwa na mwalimu kwenye usemi wa kikoa lengwa, ikizalisha seti ya lebo-bandia iliyosahihishwa. Mwanafunzi wa Whisper kisha hurekebishwa kwa kina kwenye data ya kikoa lengwa iliyosahihishwa (usemi lengwa, lebo-bandia iliyosahihishwa na T5), akifuata kichocheo sawa na θ<sub>t</sub><sup>pseudo</sup> lakini kwa lebo-bandia ghafi kubadilishwa na zile mbadala zilizosahihishwa na T5. EC kwa hivyo hutenga athari ya usafishaji wa lebo-bandia katika kiwango cha maandishi, na kwa kuwa T5 hufunzwa tu kwenye usimamizi wa kikoa chanzo na kutumika kwa lebo-bandia za kikoa lengwa bila ufikiaji wa ukweli wowote wa msingi wa lengwa, msingi huu unabaki ndani ya mpangilio wa UDA.

p15-patch01.png

Jedwali 8: Mifano inayoonyesha jinsi Pseudo2Real inavyosahihisha makosa ya kimfumo ya lebo-bandia, ikiwa ni pamoja na mkanganyiko unaosababishwa na lafudhi (Mfano 1) na vipashio msingi vya halusinesheni (Mfano 2). Nyekundu = kosa; kijani = kipashio msingi sahihi.

p15-01.png

Jedwali la 9: Familia ya lugha na familia ndogo/tawi kwa kila moja ya lafudhi kumi zilizotumika katika majaribio yetu. Lafudhi hizo kumi zinahusisha familia kuu tatu za lugha (Niger–Congo, Afro-Asiatic, Indo-European) na familia ndogo nyingi, ikionyesha kwamba tathmini haina ulinganifu kiisimu licha ya asili ya kijiografia iliyo pamoja.

Wastani wa Kusonga Kipeo (EMA). EMA inatumika juu ya msingi wa θ<sub>t</sub><sup>pseudo</sup>, ambao unaboresha mwanafunzi wa Whisper kwenye lebo-bandia za kikoa lengwa. Acha θ<sup>(k)</sup> iashirie vigezo vya mwanafunzi katika hatua ya mafunzo k na θ̂<sup>(k)</sup> vigezo vya EMA, vilivyoanzishwa kama θ̂<sup>(0)</sup> = θ<sup>(0)</sup>. Baada ya kila sasisho la kiboreshaji, uzani wa EMA unasasishwa kama

p15-02.png

kwa kipengele cha uozo β = 0.999, ambacho kilitoa utendaji bora wa wastani wa uthibitishaji kati ya thamani tulizojaribu. Vigezo vya EMA hudumishwa tofauti na uzito wa mafunzo na havishiriki katika hesabu ya mwinuko. Wakati wa tathmini na uhifadhi wa kituo cha ukaguzi, uzani wa mafunzo hubadilishwa kwa muda na uzani wa EMA na kurejeshwa mara moja baadaye ili kuendelea na uboreshaji. Maelezo mengine yote ya mafunzo yanafanana na msingi wa θ<sub>t</sub><sup>pseudo</sup>; hasa, hakuna lebo za kweli za kikoa lengwa zinazotumika, ikihifadhi mpangilio wa UDA.

## G Uchunguzi kifani wa ziada

Ili kuonyesha zaidi jinsi Pseudo2Real inavyopunguza makosa ya kimfumo ya lebo-bandia, tunatoa mifano zaidi ya kiwango katika Jedwali la 8. Visa hivi vinaangazia aina mbili za kawaida za makosa katika lebo-bandia zinazozalishwa na mwalimu na kuonyesha jinsi Pseudo2Real inavyozishughulikia kwa ufanisi.

Mfano wa 1 unaonyesha mkanganyiko wa msamiati unaosababishwa na lafudhi. Hapa, modeli ya mwalimu inasikia vibaya "said" kama "side" kutokana na tofauti kubwa ya lafudhi katika data za mafunzo, ikizalisha lebo-bandia zisizo na ulinganifu wa kisemantiki. Kosa hili linaenea hadi kwa modeli ya mwanafunzi, ambayo inazalisha tena "side" yenye makosa katika mfano wa majaribio, na kusababisha unukuzi usio sahihi. Pseudo2Real inafanikiwa kusahihisha kosa hili linalosababishwa na lafudhi kwa kurejesha kipashio msingi kilichokusudiwa "said," ikilinganisha unukuzi na ukweli halisi.

Mfano wa 2 unaonyesha kuwa modeli ya mwalimu inaleta kipashio msingi cha ziada ("full stop") ambacho hakipo katika unukuzi wa ukweli halisi. Vipashio msingi hivyo vya halusinesheni mara nyingi hutokana na tabia ya uundaji lugha yenye kujiamini kupita kiasi na vinaweza kuenea hadi kwenye modeli ya mwanafunzi inayofunzwa kwa lebo-bandia hizi. Wakati aina hiyo hiyo ya hitilafu inapojitokeza katika mfano wa majaribio, modeli ya mwanafunzi inazalisha tena muundo huu, ikiongeza tena "full stop" ya uwongo mwishoni.

Kinyume chake, Pseudo2Real inaondoa kabisa muundo wa "full stop" wa halusinesheni, ikionyesha kwamba mfuatano wa vipashio msingi wenye hitilafu hautokei tena kwenye matokeo. Aidha, inarejesha maudhui sahihi ya msamiati ("May Day") ambayo yanalingana na unukuzi wa ukweli halisi. Hii inaonyesha kwamba marekebisho ya nafasi ya vigezo katika Pseudo2Real sio tu yanakandamiza halusinesheni zilizorithiwa bali pia yanaimarisha upatanishi wa maana kati ya sauti na maandishi, na kusababisha unukuzi mwaminifu zaidi na sahihi kimaana kuliko uboreshaji wa moja kwa moja wa lebo-bandia.
