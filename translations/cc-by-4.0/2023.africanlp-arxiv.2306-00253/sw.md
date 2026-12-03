> Machine translation (sw) of "AfriNames: Most ASR models "butcher" African Names" by Tobi Olatunji, Tejumade Afonja, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, Sahib Singh, https://arxiv.org/abs/2306.00253, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriNames: Mifumo mingi ya ASR "huchinja" Majina ya Kiafrika

Tobi Olatunji, Tejumade Afonja, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, Sahib Singh

**Taasisi**  
Tobi Olatunji†1,2,∗, Tejumade Afonja†3,4,∗, Bonaventure F. P. Dossou 5,6,7,8,∗, Atnafu Lambebo  
Tonja9,∗, Chris Chinenye Emezue6,8,10,∗, Amina Mardiyyah Rufai11,∗, Sahib Singh12,∗  
1Intron Health Inc2 Georgia Institute of Technology3 AI Saturdays Lagos4 CISPA Helmholtz Center for Information Security5  
McGill University6 Mila Quebec AI Institute7 Lelapa AI8 Lanfrica9 Instituto Politécnico Nacional10 Technical University of  
Munich11 Idiap Research Institute12 Ford Motor Company ∗Masakhane NLP  
, , ,  
, , ,  


## Muhtasari

Mawakala wa mazungumzo wenye manufaa lazima wafafanue kwa usahihi huluki zenye majina ili kupunguza makosa kwa kazi zinazofuata, kwa mfano, kuomba msaidizi wa sauti kucheza wimbo kutoka kwa msanii fulani, kuanzisha uelekezaji kwenda mahali fulani maalum, au kuandika matokeo ya maabara kwa mgonjwa. Hata hivyo, pale ambapo huluki zenye majina kama vile "Ukachukwu" (Kiigbo), "Lakicia" (Kiswahili), au "Ingabire" (Kinyarwanda) zinapotamkwa, utendaji wa mifano ya utambuzi wa usemi wa kiotomatiki (ASR) hupungua kwa kiasi kikubwa, na kusambaza makosa kwa mifumo inayofuata. Tunachambua tatizo hili kama mabadiliko ya usambazaji na tunaonyesha kuwa upendeleo huo wa mfano unaweza kupunguzwa kupitia mafunzo ya awali ya lugha nyingi, mikakati ya akili ya ujalizaji data ili kuongeza uwakilishi wa huluki zenye majina za Kiafrika, na uboreshaji wa mifano ya ASR ya lugha nyingi kwenye lafudhi nyingi za Kiafrika. Mifano iliyoboreshwa inayotokana inaonyesha uboreshaji wa WER wa asilimia 81.5 ikilinganishwa na msingi kwenye sampuli zenye huluki zenye majina za Kiafrika.

## Maneno Muhimu

Utambuzi wa usemi, utambuzi wa huluki zenye majina, mabadiliko ya usambazaji, usemi wenye lafudhi

## 1. Utangulizi na Motisha

Utambuzi wa Usemi wa Kiotomatiki (ASR) huwezesha wasaidizi wa sauti, ambao hutumia ujifunzaji wa mashine na mbinu zingine za akili unde kutafsiri na kuelewa kiotomatiki lugha zilizosemwa kwa madhumuni ya mazungumzo. Kwa kuzuka kwa mapinduzi kama vile Alexa ya Amazon, na Siri ya Apple, n.k., teknolojia ya msaada wa sauti imekuwa zaidi na zaidi teknolojia ya kawaida yenye matumizi mbalimbali [1]. Hata hivyo, kadiri vifaa hivi vinavyopata matumizi zaidi ya demografia ya data zao zoezi, kuna hitaji la wakala wa AI wenye ujumuishaji na nguvu zaidi wenye uwezo bora wa kuelewa lugha ya kusema (SLU) na kutambua lafudhi [2, 3].

Mawakala wa mazungumzo wenye manufaa lazima wafafanue kwa usahihi huluki zenye majina ili kupunguza makosa kwa kazi zinazofuata. Kwa mfano, katika amri, "Play Billie Jean by Micheal Jackson", mawakala wa mazungumzo wanahitaji kuwa bora katika kazi kuu 3: Utambuzi wa Usemi, Utambuzi wa Huluki Zenye Majina, na Kuunganisha Huluki, ili kujibu amri ipasavyo. Sehemu ya ASR ya mfumo lazima inakili kwa usahihi hotuba, ikiweka msingi mzuri kwa utambuzi wa huluki zenye majina (NER) [4], ambao, kwa upande wake, ni muhimu kwa ufanisi wa Uunganishaji wa Huluki.

Hata hivyo, katika amri "Play 'Trouble Sleep Yanga Wake Am' na Fela Anikulapo Kuti" iliyosemwa na Mnigeria mwenye lafudhi nzito ya Yoruba, tofauti ya fonetiki na lugha ya lafudhi nzito inaleta mkanganyiko wa mara mbili kwa mifumo kama hiyo. Kwanza, lafudhi nzito na toni inaweza kuwa vigumu kwa mfumo kutambua, na pili, matumizi ya maneno yasiyo katika msamiati yanaweza kuchanganya modeli, na kufanya iwe karibu haiwezekani kwa mfumo kutoa jibu sahihi. Siri anajibu "Sikuweza kupata 'trouble sleep younger we' ya Fela na Kolapo Coochie katika maktaba yako", kwa ufanisi "akichinja" jina, akiashiria kushindwa kwa mawakala kama hao kwenye huluki zenye majina zilizo nje ya usambazaji. Mifano zaidi katika Jedwali 1.

Tunadhani kwamba uwakilishi mdogo (na wakati mwingine ukosefu kamili wa) majina ya Afrika katika data zao za mafunzo unaweza kuelezea kwa sehemu ubaguzi wa mfano na hatimaye "kuchinja" majina ya Afrika na wasaidizi wengi wa sauti na mawakala wa mazungumzo.

Mchango wetu ni kama ifuatavyo:

1. Tunachunguza utendaji wa mifano ya ASR ya hali ya sasa (SOTA) kwenye huluki zenye majina za Kiafrika. Ili kufanya hivyo, tunabuni mkakati madhubuti wa kutathmini modeli za ASR kwenye seti za data za usemi zisizo na ufafanuzi wa awali wa NER. Utafiti wetu unaonyesha kufeli kwa mifumo iliyopo ya SOTA na ASR ya kibiashara katika sampuli zenye majina ya Afrika

2. Tunaendeleza mkakati wa ujalizaji data ili kuongeza uwakilishi wa huluki zenye majina za Kiafrika, kuunda korasi mpya ya usemi yenye utajiri wa huluki zenye majina za Kiafrika, na kuonyesha kwamba kwa kuboresha modeli zilizofunzwa mapema kwenye data yenye lafudhi iliyoongezwa, tunaboresha kwa kiasi kikubwa uwezo wa modeli zilizofunzwa mapema kutambua huluki zenye majina za Kiafrika. Tunatoa seti ya data na modeli zilizoboreshwa kwa chanzo huria.

## 2. Kazi Zinazohusiana

Kuendeleza mifumo ya ASR kwa lugha zenye rasilimali chache bado ni changamoto kutokana na uhaba wa data za mafunzo na rasilimali. Kwa matokeo hayo, modeli zilizofunzwa kwa lugha zenye rasilimali nyingi, kama vile Kiingereza, hazifanyi vizuri kwenye lugha zenye rasilimali chache [5]. Ili kukabiliana na hili, watafiti wamependekeza suluhisho kadhaa kama vile uwakilishi kati ya lugha ambapo mfumo hujifunza uwakilishi wa pamoja kwa lugha nyingi [6], mbinu za ujalizaji data [7], na uboreshaji wa mfano wa ASR uliofunzwa kwa lugha zenye rasilimali nyingi kwa lugha zenye rasilimali chache [8]. Mifano ya hivi karibuni ya ASR ya lugha nyingi ya SOTA kama vile Whisper [9] – iliyofundishwa kwa zaidi ya saa 680K za sampuli za hotuba zilizo na lebo, ikiwa ni pamoja na korasi za hotuba za lugha nyingi kama vile Common Voice [10] – imeboresha sana mazingira ya ASR, ikishinda wenzao wa lugha moja kama vile HuBERT [11], wavLM [12], na wav2vec2 [13] katika kazi mbalimbali za mwisho. licha ya mafanikio haya, mifumo yote ya ASR ya programu huria na ya kibiashara bado inaonyesha upendeleo wa rangi [14], makosa mengi zaidi kwenye sauti zenye lafudhi [15], na unukuzi usio sahihi wa huluki zenye majina. Utafiti uliopita umegusia changamoto za utambuzi wa huluki zenye majina (NER) kwa ASR na kufanya uchunguzi wa njia mbalimbali za kuboresha utendaji wa NER. Kwa mfano, watafiti wa Kifaransa [16] walielezea hatua za kutathmini NER katika maandishi ya Kifaransa ya matangazo ya redio, huku [17] wakitathmini ASR ya lafudhi ya Kichina kwenye huduma ya swali la mazungumzo ya moja kwa moja (AVQS), ikionyesha vikwazo vikali vya mifumo hiyo kwa watumiaji wa Kimandarin wenye lafudhi nyingi. Hivi karibuni zaidi, [18, 19] walijaribu kutoa taarifa za semantiki moja kwa moja kutoka kwa ishara za sauti kwa kutumia mfumo mmoja wa mwisho hadi mwisho unaojifunza kazi za ASR na NER pamoja. Hata hivyo, hakuna kati ya kazi hizi inayolenga huluki zenye majina katika seti za data za Afrika, jambo linalowasilisha eneo jipya la utafiti na changamoto zake za kipekee.

Jedwali 1: Mifano ya tabia ya modeli kwenye huluki zenye majina asilia za Kiafrika

p02-01.png

## 3. Mbinu

p02-02.png

Kielelezo 1: Mchakato wa kuongeza seti ya data ya AfriNames.

## 3.1. Mchakato wa Kuongeza Huluki Zenye Majina za Kiafrika

Majina ya Kimagharibi dhidi ya majina ya Kiafrika: Tunatumia neno "majina ya Kimagharibi" kutaja majina yanayotumika sana katika tamaduni na lugha za Magharibi, kama vile Laura na Buenos Aires, na ambayo huenda hayana tafsiri ya moja kwa moja katika lugha za Kiafrika. Kinyume chake, tunatumia neno "huluki zenye majina za Afrika" kuashiria majina, maeneo, na marejeleo ya kitamaduni yanayotokana na lugha na tamaduni za Afrika, na ambayo huenda yasipotumika au kutambuliwa kwa kawaida nje ya miktadha hiyo.

Njia: Tunashughulikia tatizo la ujumuishaji kama mabadiliko ya nyanja, kama ilivyoonyeshwa katika Kielelezo 1. Seti yetu ya data ya awali, inayoitwa D<sub>1</sub>, ina sampuli za sauti za Kimagharibi X<sup>E1</sup> na nakala zake zinazolingana Y<sup>E1</sup>. Tunatumia mfano uliofunzwa awali wa utambuzi wa huluki zenye majina (NER) R<sub>1</sub> ili kutoa huluki zenye majina (NEs) kutoka Y<sup>E1</sup>, na kusababisha orodha ya huluki zenye majina yenye utawala wa Magharibi E<sub>1</sub>. Ili kuingiza huluki zenye majina za Kiafrika, tunaficha tokeni katika sampuli zilizochaguliwa kwa bahati nasibu kutoka Y<sup>E1</sup> ambazo zinalingana na huluki katika E<sub>1</sub>. Mchakato huu huzalisha seti ya data iliyobadilishwa D′<sub>1</sub> yenye nakala zilizobadilishwa Y′<sup>E1</sup>. Kisha tunaingiza vipashio msingi kwa nasibu kutoka kwenye orodha iliyoteuliwa ya huluki zenye jina za Kiafrika E<sub>2</sub> ili kuchukua nafasi ya vipashio msingi vilivyofunikwa katika Y′<sup>E1</sup>, na kuunda seti ya data iliyoboreshwa D<sub>2</sub> yenye nakala zilizobadilishwa Y<sup>E2</sup>. Nakala hizi hutumwa kwa wafanyakazi wa Afrika wanaotokana na umati kwa ajili ya kurekodi, matokeo yake ni korasi mpya inayoitwa D′<sub>2</sub> yenye jozi zilizoongezwa {(X<sup>E2</sup>, Y<sup>E2</sup>)}. Seti hii mpya ya data inajumuisha sampuli za sauti zenye lafudhi na jozi za matini zilizoongezwa, ikichanganya usambazaji kutoka D<sub>1</sub> na D<sub>2</sub> na huluki zilizopewa majina zenye mwelekeo wa Kiingereza E<sub>1</sub> na huluki zilizopewa majina za Kiafrika E<sub>2</sub>. Kisha, tunatumia mfano maalum wa NER R<sub>2</sub> ili kuandika huluki zote zenye majina za Magharibi na Afrika (zinazoitwa E<sub>3</sub>) zilizopo katika D<sub>2</sub>. Kwa kutumia ufafanuzi huu wa NER, tunachagua sehemu ndogo ya D<sub>2</sub> yenye NEs. Sehemu ndogo hii ya NE D<sub>3</sub> (inayoitwa AfriNER) ina usemi wenye lafudhi X<sup>E3</sup> na maandishi yanayolingana Y<sup>E3</sup> yenye majina yaliyotolewa kutoka Y<sup>E1</sup> na Y<sup>E2</sup>. Aidha, kwa kutumia orodha iliyoratibiwa ya NE za Afrika E<sub>2</sub>, pia tunachuja Y<sup>E3</sup> ili kuunda D<sub>4</sub> iliyothibitishwa kuwa na NE za Afrika (inayoitwa AfriVal).

## 3.2. Seti za Data

Katika utafiti huu, tunachunguza hasa seti ya data ya AfriSpeech-200, korasi mpya ya hotuba ya Kiingereza yenye lafudhi ya saa 200.91 yenye huluki zenye majina za Kiafrika, iliyoandaliwa kwa ASR ya eneo la kliniki na la jumla kwa kutumia mchakato wa kuongeza ulioelezewa hapo juu. Maelezo 67,577 yalirekodiwa na wasemaji 2,463 wa Kiafrika waliochangia kupitia mtandao kutoka nchi 13 zinazozungumza Kiingereza katika Afrika Kusini mwa Sahara na Marekani. Muda wa wastani wa sauti ulikuwa sekunde 10.7 (Jedwali 2).

## 3.3. AfroAug: Ongezeko la Huluki Zenye Majina za Kiafrika

Ili kuongeza uwakilishi wa huluki zenye majina za Kiafrika, tunaanza na korasi D<sub>1</sub> kwa kutumia korasi kubwa za programu huria ambazo kwa kiasi kikubwa ni za Magharibi: Wikitext-103 [20] na kuchambua tovuti za burudani na habari za Afrika ili kuongeza uwakilishi wa maudhui ya Afrika. Tunaongeza seti hii ya data kwa kutumia mikakati miwili mikuu. Tunatengeneza orodha E<sub>2</sub> ya takriban majina 100k ya Afrika kwa kutumia hifadhidata ya majina 90,000 ya Afrika kutoka [21], majina 965 ya Nigeria Igbo kutoka [22], na majina 1,000 ya Afrika yaliyopatikana kutoka vitabu vya masomo vilivyopatikana bure, tovuti za majina ya watoto mtandaoni, mahojiano za mdomoni, makala zilizochapishwa, na majukwaa ya mtandaoni kama Instagram na Twitter; na orodha ya miji ya Afrika kutoka Wikipedia. Tunaongeza D′1 katika hatua tatu muhimu:

Jedwali 2: Takwimu za Seti ya Data ya AfriSpeech-200

p03-01.png

Uchimbaji wa Huluki Zenye Majina kwa kutumia Modeli za NER: Tunatumia modeli za NER zilizofunzwa awali na zinazopatikana moja kwa moja [23] na kuashiria huluki zote zenye majina katika korasi Y E1 ili kutoa orodha E<sub>1</sub>, vipashio msingi vilivyowekwa alama za [PER], [LOC], au [ORG]. Tunafunika tokeni hizi e<sub>i</sub> ∈ E<sub>1</sub> kwa kikundi kidogo cha nakala zilizochukuliwa kwa nasibu.

2. Uteuzi wa Kiolezo: Tunapitia kwa mikono, kuchagua na kuthibitisha sentensi 140 kati ya hizi ambapo ubadilishaji wa vipashio msingi vilivyofichwa na huluki zenye majina za Kiafrika unasikika kuwa wa asili na kuhifadhi maana katika muktadha. Sentensi hizi zilizoratibiwa zenye vipashio msingi vilivyofunikwa huchaguliwa kuwa violezo vya mwisho.

3. Ubadilishaji wa Huluki Yenye Jina: Sisi hubadilisha nasibu (kwa usawa) tagi zote za [LOC] na miji ya Afrika kutoka E<sub>2</sub>, na tagi zote za [PER] na [ORG] na majina ya Afrika kutoka E<sub>2</sub>. Tunarudia mchakato huu mara 200 ili kuunda korasi ya maandishi Y<sup>E2</sup> inayojumuisha nakala 28,000 mpya zilizoboreshwa pamoja na nakala kutoka Y<sup>E1</sup> (sentensi 100,000+). Y<sup>E2</sup> inarekodiwa na wafanyakazi wa umati. Tunachukua sampuli ya kikundi kidogo cha watumiaji kutoka kwenye mgawanyo wa mafunzo/uthibitishaji/majaribio kwa kazi hii.

Mfano halisi wa D<sup>E1</sup> ni LibriSpeech [24], seti ya data ya saa 1,000 ya usemi-maandishi kutoka vitabu vya sauti vya Kiingereza pekee. Kwa hiyo, mfano wa ASR M<sub>1</sub><sup>E1</sup> uliotokana, kama vile Wav2vec2 [13], haujumlishi vizuri kwa huluki za Kiafrika zilizopewa majina E<sub>2</sub> (Jedwali 1). Mfano wa ASR uliofunzwa awali M<sub>1</sub><sup>E1</sup> kwa hivyo unarekebishwa kwa seti mpya ya data ya mafunzo iliyoongezwa D′<sub>2</sub>, na hujifunza ramani mpya f : X<sup>E2</sup> −→ Y<sup>E2</sup> inayosababisha mfano thabiti zaidi M<sub>1</sub><sup>E2</sup>, uliobadilishwa kwa usambazaji lengwa D<sup>E2</sup>.

## 4. Majaribio

## 4.1. Viwango vya Marejeleo

Tunalinganisha mifano ya ASR ya SOTA iliyofunzwa awali na programu huria: Whisper [9], Wav2vec2 [13], XLSR [25], Hubert [11], na WavLM [12], na mifumo ya ASR ya kibiashara. Tunawaelekeza wasomaji kwenye makala husika kwa maelezo kuhusu korasi za mafunzo ya awali, usanifu wa modeli, na vigezo vya juu. Tunalinganisha makundi 4 ya modeli: (1) Modeli za Lugha Moja zilizofunzwa awali au kurekebishwa kikamilifu kwa kutumia tu nakala za maandishi za kimagharibi, hotuba ya Kiingereza cha kimagharibi, na huluki zenye majina za kimagharibi (2) Modeli za Lugha Nyingi zilizofunzwa awali kwa kutumia nakala za maandishi kutoka nyanja mbalimbali, hotuba ya kimagharibi na yenye lafudhi, lakini kwa viwango vidogo sana vya huluki zenye majina za Kiafrika (3) API za ASR za kibiashara (4) Zetu zilizorekebishwa kikamilifu kwa kutumia huluki zenye majina za kimagharibi na Kiafrika zilizounganishwa na sauti za Kiingereza cha Kiafrika chenye lafudhi.

## 4.2. Uboreshaji

Tunachagua modeli mbili bora za programu huria kutoka sehemu ya 4.1 na kuziboresha kwenye korasi ya hotuba yenye lafudhi iliyojaa huluki zenye majina za Kiafrika na za magharibi ili kufikia uthabiti dhidi ya huluki zenye majina za magharibi na za Kiafrika. Tunalinganisha utendaji wa mifano iliyofunzwa awali na vituo vya ukaguzi vilivyorekebishwa. Miundo ya mifano iliyochaguliwa inajumuisha:

wav2vec2-large-xlsr-53 [25]: usanifu wa kisimbaji-kisimbuzi wenye kichujio cha sifa kinachotegemea CNN, kitabu cha misimbo, na kisimbaji kinachotegemea transformer, vigezo 378.9M; kiwango cha kujifunza cha 1e-4.

whisper-medium [9]: usanifu wa kazi nyingi wenye kisimbuzi pekee, vigezo 789.9M; kiwango cha ujifunzaji cha 2.5e-4. (Hatufanyi uboreshaji wa whisper-large kwa sababu ya vikwazo vya rasilimali za kikokotozi)

Kwa kila mfano, tulifanya uboreshaji wa kina kwa kutumia FP16 [26], AdamW [27], ukubwa wa kundi wa 16, kwa epoka 10, na kupungua kwa kiwango cha kujifunza kwa mstari hadi sifuri baada ya kuanza polepole katika asilimia 10 ya awali ya marudio. XLSR ilifundishwa kwenye GPU moja ya Tesla T4 na kumbukumbu ya GPU ya 16GB wakati Whisper ilifundishwa kwenye GPU ya RTX8000 na kumbukumbu ya GPU ya 48GB. Uboreshaji wa kina ulichukua masaa 24-48.

## 4.3. Tathmini

Kiwango cha makosa ya maneno (WER) na kiwango cha makosa ya herufi (CER) ni vipimo vya kawaida vya kutathmini mifano ya ASR. WER hupima makosa ya maneno, CER hupima makosa ya herufi. Thamani ndogo ni bora kwa zote mbili.

## 4.3.1. AfriNER: Tathmini ya Huluki Zenye Jina

Ili kutathmini utendaji wa ASR kwenye huluki zenye majina (NEs), tunahitaji njia inayotegemeka ya kutambua sampuli katika Y<sub>2</sub> zenye NEs. Transkripti za ukweli wa msingi Y<sub>2</sub> zina huluki za E<sub>1</sub> na E<sub>2</sub>, zinazoitwa kwa pamoja E<sub>3</sub>. Ili kutoa sampuli zote katika Y<sub>2</sub> zenye NEs katika E<sub>3</sub>, tunafanya makisio ya NER kwenye sampuli zote za majaribio katika Y<sub>2</sub> tukitumia mfano maalum wa NER wenye ufanisi R<sub>2</sub> kutoka [31] ambao unatabiri seti ya huluki zenye majina za Kiafrika na za kimagharibi E<sub>3</sub> kwa pamoja. Tunachagua sentensi za mtihani ambapo huluki inagunduliwa ikiwa na uhakika (score) kubwa kuliko 0.8. Hii ilionekana kuwa kizingiti cha busara kulingana na uchambuzi wa ad-hoc. R2 pia ina uwezo wa kutambua huluki zenye majina za Kiafrika zisizojulikana katika Y2 ambazo hazijachukuliwa kutoka E<sub>2</sub> (lakini zipo katika Y<sub>1</sub>). Tunabainisha kikundi hiki kidogo Y<sub>3</sub> (Afri-NER). Kwa kila mfumo, tunahesabu WER kwenye utabiri wa mfumo unaolingana Z<sub>3</sub>.

## 4.3.2. Uthibitishaji wa AfriValidation wa Kiwango cha Sentensi: Uthibitishaji wa Huluki Zenye Majina za Kiafrika

Lengo letu kuu ni kutathmini M<sub>1</sub><sup>E1</sup> na M<sub>1</sub><sup>E2</sup> kwenye nakala zenye NE za "Kiafrika." Ili kutenga sampuli zenye NE za Kiafrika, tunatoa sehemu ya Y<sub>2</sub> kutoka kwenye mgawanyiko wa majaribio yenye NE yoyote kutoka E<sub>2</sub> ili kuunda sehemu ya AfriVal. Kwa sababu sentensi hizi zinajulikana kuwa na NE za Kiafrika, zimethibitishwa na Afri-Validated, na zinahakikisha kwamba tunaweza kupima kwa uhakika mifano ya ASR kwenye nakala zilizotabiriwa na NE za Kiafrika. Kwa kila modeli, tunakokotoa WER kwenye utabiri wa modeli husika.

## 4.3.3. AfriValidation katika ngazi ya herufi

Tangu WER ya kiwango cha sentensi inathiriwa na tokeni zisizo za NE, tunahesabu CER kwenye tokeni za NE kwa kutenganisha kama ifuatavyo: 1) Tunafanya R<sub>2</sub> kwenye transkripti iliyotabiriwa na mfano Z<sub>2</sub> na Z<sub>3</sub> ili kupata tokeni za NE zilizotabiriwa na alama ya ujasiri > 0.8. Ili kupunguza athari ya makosa ya NER kutoka kwa R<sub>2</sub>, kwa kila sentensi ya ukweli halisi na iliyotabiriwa, tunaunganisha tokeni zote za NER e<sub>i</sub> ∈ E<sub>3</sub> kutoka Y<sub>3</sub> na zote z<sub>i</sub> ∈ Z<sub>3</sub> tukiondoa nafasi zote na kukokotoa CER. Kwa miundo teule ya ASR iliyofunzwa awali na ya kibiashara M<sub>1</sub><sup>E1</sup>, pamoja na miundo iliyorekebishwa kwa uhamishaji M<sub>1</sub><sup>E2</sup>, tunatathmini WER na CER kwenye sampuli zenye huluki moja au zaidi zenye majina na kuwasilisha matokeo ya kukimbia mara moja katika Jedwali 3.

Jedwali 3: Matokeo ya WER kwenye sampuli za majaribio za Afrispeech. All ni wastani wa WER kwenye sampuli zote za majaribio. No-NER ni wastani wa WER kwenye sampuli zisizo na huluki zenye majina zilizotabiriwa (NEs). AfriNER ni wastani wa WER kwenye sentensi zote zenye NEs zilizotabiriwa. AfriVal ni wastani wa WER kwenye sampuli za AfriValidated. char-AfriNER na char-AfriVal ni wastani wa CER kwenye AfriNER na AfriVal, mtawalia. char-AfriNER na char-AfriVal huunganisha NEs katika nakala zilizotabiriwa na za marejeleo.

p04-01.png

## 5. Matokeo na Mjadala

## 5.1. Huluki zenye majina za Kiafrika ni changamoto

Mfano wa msingi katika Jedwali 3 unaonyesha mwelekeo mkuu katika matokeo yetu. WER kwenye sampuli zote (safu ya 4, Zote) huboreshwa kwa 13.6% (kiasi linganishi) wakati sampuli zenye huluki zenye majina ZIMETENGWA (safu ya 5, Hakuna-NER), hudorora kwa 11.7% (kiasi linganishi) wakati sampuli zenye huluki zenye majina (za kimagharibi + za Kiafrika) zimetengwa (safu ya 6, AfriNER). Utendaji hushuka kwa asilimia 29.7 (kilinganishi) kwenye kikundi kidogo cha mifano ya Afrivalidated (safu ya 7, AfriVal)– sampuli zenye huluki zenye majina za Kiafrika kutoka E2. Muundo huu ni thabiti katika makundi yote ya mifano isipokuwa Yetu ambapo tulishuhudia uboreshaji wa WER wa 41.9% (whisper) na 10.2% (xlsr) kwenye sentensi za AfriVal.

## 5.2. Upendeleo wa data ya mafunzo

Kama inavyoonyeshwa katika Jedwali 3, mafunzo ya awali ya lugha nyingi/kazi nyingi yanafanya vizuri zaidi kuliko mafunzo ya awali/uboreshaji ya lugha moja. Miundo ya lugha nyingi/kazi nyingi [9, 25, 32] hujifunza uwasilishaji muhimu zaidi, ina utofauti zaidi wa kisarufi, ni imara, na inajumlisha vyema kwa hotuba yenye lafudhi ikilinganishwa na miundo ya lugha moja iliyorekebishwa kwenye seti za data (k.m. Librispeech [24] na Switchboard [33]) zenye NE za magharibi na lafudhi za magharibi kwa kiasi kikubwa. Baada ya uboreshaji kwenye AfriSpeech kwa kutumia NEs za Kiafrika na usemi wenye lafudhi, mfano wetu bora, whisper-medium unaboresha kiwango cha msingi kwa asilimia 81.5 ikilinganishwa na asilimia 16.4 kwa mfano uliofunzwa awali.

## 5.3. Mafunzo ya awali ya lugha nyingi hayatoshi

Licha ya mafunzo ya awali ya kina kwenye data za lugha nyingi za saa 680k (lugha 90), modeli iliyorekebishwa inazidi modeli iliyofunzwa awali kwa asilimia 77.9 (kwa uwiano). Matokeo yetu yanaonyesha kuwa mafunzo ya awali ya lugha nyingi/kazi nyingi hayatoshi kwani modeli hizi za SOTA hufanya makosa kadhaa na huluki zenye majina za Kiafrika. Matokeo ya kurekebisha yanaonyesha kuwa njia yetu ni yenye ufanisi katika kupunguza upendeleo katika mifano hii mikubwa.

## 5.4. Uchambuzi wa Kiwango cha Herufi

Wakati huluki zenye majina zinapotengwa kama ilivyoelezwa katika Sehemu ya 4.3.2, tunaona kwamba mfano wetu wa mnong'ono wa kiwango cha kati uliorekebishwa kwa mafunzo maalum unaharibika kwa asilimia 1.9 (kilinganishi) ikilinganishwa na mfano wa mnong'ono wa kiwango kikubwa ulioandaliwa mapema (safu ya 8, char-AfriNER). Hii inaweza kuwa kutokana na idadi kubwa zaidi ya vigezo katika whisper-large inayojitofautisha vizuri zaidi kwa baadhi ya huluki zenye majina. Hata hivyo, inapotathminiwa kwenye seti ya data iliyothibitishwa na Afri (safu ya 9, char-AfriVal), mfano wetu wa whisper-medium uliorekebishwa kwa undani unazifanya vizuri zaidi mifano ya whisper-large na medium iliyofunzwa awali (faida linganifu ya 17.7% na 22.9% mtawalia). Matokeo haya yanaunga mkono zaidi madai yetu kwamba uwepo wa huluki zenye majina ya Kiafrika ni muhimu kwa ajili ya kufikia utendaji bora katika mifano ya ASR.

## 5.5. Matumizi ya mifano ya lugha

Jedwali 1 linaonyesha baadhi ya changamoto za API za biashara ambapo mfano wa lugha (LM) hutumika kwa uwezekano wa kurejesha alama ya transkripti ya ASR asilia. Hili ni la uharibifu hasa kwa huluki zenye majina ya Kiafrika. Kwa sababu huluki hizi zenye majina (k.m. "Ifeadigo") hazipo katika data zoezi za LM, ambapo uwezekano wa mfuatano wenye NE za Kiafrika ni sifuri kwa ufanisi, na transkripti kama hizo zinashushwa cheo na algoriti kwa faida ya tokeni zinazowezekana zaidi kama "Diego" kama inavyoonekana kwenye mfano katika Jedwali 1. Viwango vya matokeo ya utabiri pia vinaweza kutumika katika mifumo hii ya kibiashara, ikizuia matokeo ya ASR ambapo imani ni ya chini na kusababisha matokeo yaliyokatwa kama ilivyoonyeshwa katika Jedwali 1.

## 6. Hitimisho

Utambuzi wa usemi wa kiotomatiki (ASR) kwa huluki zenye majina za Kiafrika ni kazi ngumu kwa mifano mingi ya ASR ya hali ya juu (SOTA) ikiwa ni pamoja na ile iliyofunzwa kwa data ya lugha nyingi na malengo ya kazi nyingi. Tunathibitisha kuwa upendeleo huu unaweza kupunguzwa kwa kufanya uboreshaji wa modeli hizi kwenye korasi za sauti zenye lafudhi zenye wingi wa huluki zenye majina za Kiafrika, ikibadilisha usambazaji kwa uthabiti katika muktadha wa Afrika.

## Maelezo

† Mchango sawa.

1 https://techxplore.com/news/2022-09-effective-automatic-speech-recognition.html

2 Fela ni mmojawapo wa wasanii maarufu zaidi barani Afrika

3 "Kuchinja" jina maana yake ni kulitamka vibaya, na matokeo yake ni tofauti kubwa na matamshi sahihi.

4 https://huggingface.co/datasets/tobiolatunji/afrispeech-200

5 Kutokana na athari za ukoloni na utandawazi, majina mengi ya Kimagharibi yamekubaliwa katika tamaduni za Kiafrika. Kwa hiyo, ingawa majina haya hayawezi kuwa na tafsiri moja kwa moja katika lugha za Afrika, bado yanaweza kutumika na kutambuliwa katika muktadha wa Afrika. Kazi yetu inalenga hasa huluki zenye majina za Kiafrika zinazotokana na lugha za Afrika.

6 https://en.wikipedia.org/wiki/List_of_cities_in_Africa_by_population

7 https://huggingface.co/masakhane/afroxlmr-large-ner-masakhaner-1.0_2.0

## 7. Marejeo

[1] I. Siegert, "Speaker anonymization solution for public voice-assistant interactions–presentation of a work in progress development," in Proc. 2021 ISCA Symposium on Security and Privacy in Speech Communication, 2021.

[2] T. Desot, F. Portet, and M. Vacher, "Towards end-to-end spoken intent recognition in smart home," in 2019 International Conference on Speech Technology and Human-Computer Dialogue (SpeD). IEEE, 2019.

[3] D. I. Adelani, J. Abbott, G. Neubig, D. D'souza, J. Kreutzer, C. Lignos, C. Palen-Michel, H. Buzaaba, S. Rijhwani, S. Ruder et al., "Masakhaner: Named entity recognition for african languages," Transactions of the Association for Computational Linguistics, 2021.

[4] M. Nguyen and Z. Yu, "Improving named entity recognition in spoken dialog systems by context and speech pattern modeling," 2021.

[5] Ł. Lepak, K. Radzikowski, R. Nowak, and K. J. Piczak, "Generalisation gap of keyword spotters in a cross-speaker low-resource scenario," Sensors, 2021.

[6] G. Lample, A. Conneau, M. Ranzato, L. Denoyer, and H. Jégou, "Word translation without parallel data," in International Conference on Learning Representations, 2018.

[7] S. Y. Feng, V. Gangal, J. Wei, S. Chandar, S. Vosoughi, T. Mitamura, and E. Hovy, "A survey of data augmentation approaches for nlp," in Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, 2021.

[8] A. Anaby-Tavor, B. Carmeli, E. Goldbraich, A. Kantor, G. Kour, S. Shlomov, N. Tepper, and N. Zwerdling, "Do not have enough data? deep learning to the rescue!" in Proceedings of the AAAI Conference on Artificial Intelligence, 2020.

[9] A. Radford, J. W. Kim, T. Xu, G. Brockman, C. McLeavey, and I. Sutskever, "Robust speech recognition via large-scale weak supervision," arXiv preprint arXiv:2212.04356, 2022.

[10] R. Ardila, M. Branson, K. Davis, M. Kohler, J. Meyer, M. Henretty, R. Morais, L. Saunders, F. Tyers, and G. Weber, "Common voice: A massively-multilingual speech corpus," in Proceedings of the Twelfth Language Resources and Evaluation Conference. Marseille, France: European Language Resources Association, 2020.

[11] W.-N. Hsu, B. Bolte, Y.-H. H. Tsai, K. Lakhotia, R. Salakhutdinov, and A. Mohamed, "Hubert: Self-supervised speech representation learning by masked prediction of hidden units," IEEE/ACM Transactions on Audio, Speech, and Language Processing, 2021.

[12] S. Chen, C. Wang, Z. Chen, Y. Wu, S. Liu, Z. Chen, J. Li, N. Kanda, T. Yoshioka, X. Xiao et al., "Wavlm: Large-scale self-supervised pre-training for full stack speech processing," IEEE Journal of Selected Topics in Signal Processing, 2022.

[13] A. Baevski, Y. Zhou, A. Mohamed, and M. Auli, "wav2vec 2.0: A framework for self-supervised learning of speech representations," Advances in Neural Information Processing Systems, 2020.

[14] A. Koenecke, A. Nam, E. Lake, J. Nudell, M. Quartey, Z. Mengesha, C. Toups, J. R. Rickford, D. Jurafsky, and S. Goel, "Racial disparities in automated speech recognition," Proceedings of the National Academy of Sciences, 2020.

[15] A. Hinsvark, N. Delworth, M. Del Rio, Q. McNamara, J. Dong, R. Westerman, M. Huang, J. Palakapilly, J. Drexler, I. Pirkin et al., "Accented speech recognition: A survey," arXiv preprint arXiv:2104.10747, 2021.

[16] S. Galliano, G. Gravier, and L. Chaubard, "The ester 2 evaluation campaign for the rich transcription of french radio broadcasts," in Tenth Annual Conference of the International Speech Communication Association, 2009.

[17] K. Xiao and Z. Qian, "Automatic voice query service for multi-accented mandarin speech," in 2021 IEEE International Conference on Systems, Man, and Cybernetics (SMC). IEEE, 2021.

[18] S. Mdhaffar, J. Duret, T. Parcollet, and Y. Estève, "End-to-end model for named entity recognition from speech without paired training data," in Interspeech 2022, 2022.

[19] A. Caubrière, S. Rosset, Y. Estève, A. Laurent, and E. Morin, "Where are we in named entity recognition from speech?" in Proceedings of the 12th Language Resources and Evaluation Conference, 2020.

[20] S. Merity, C. Xiong, J. Bradbury, and R. Socher, "Pointer sentinel mixture models," in International Conference on Learning Representations, 2017.

[21] R. Anderson, A. Borucki, D. D. Da Silva, D. Eltis, P. Lachance, P. Misevich, and O. Ojo, "Using african names to identify the origins of captives in the transatlantic slave trade: crowd-sourcing and the registers of liberated africans, 1808-1862," History in Africa, 2013.

[22] H. I. Okagbue, A. A. Opanuga, M. O. Adamu, P. O. Ugwoke, E. C. Obasi, and G. A. Eze, "Personal name in igbo culture: a dataset on randomly selected personal names and their statistical analysis," Data in brief, 2017.

[23] A. Conneau, K. Khandelwal, N. Goyal, V. Chaudhary, G. Wenzek, F. Guzmán, E. Grave, M. Ott, L. Zettlemoyer, and V. Stoyanov, "Unsupervised cross-lingual representation learning at scale," in Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics, 2020.

[24] V. Panayotov, G. Chen, D. Povey, and S. Khudanpur, "Librispeech: an asr corpus based on public domain audio books," in 2015 IEEE international conference on acoustics, speech and signal processing (ICASSP). IEEE, 2015.

[25] J. Grosman, "Fine-tuned XLSR-53 large model for speech recognition in English," https://huggingface.co/jonatasgrosman/wav2vec2-large-xlsr-53-english, 2021.

[26] P. Micikevicius, S. Narang, J. Alben, G. Diamos, E. Elsen, D. Garcia, B. Ginsburg, M. Houston, O. Kuchaiev, G. Venkatesh et al., "Mixed precision training," in International Conference on Learning Representations, 2018.

[27] I. Loshchilov and F. Hutter, "Decoupled weight decay regularization," in International Conference on Learning Representations, 2019.

[28] Microsoft, "Real-time speech-to-text," https://speech.microsoft.com/portal/speechtotexttool, 2023, [Online; accessed 1-December-2022].

[29] Google, "Speech-to-text," https://cloud.google.com/speech-to-text/, 2023, [Online; accessed 1-December-2022].

[30] Amazon, "Amazon transcribe," https://aws.amazon.com/transcribe/, 2023, [Online; accessed 1-December-2022].

[31] D. I. Adelani, G. Neubig, S. Ruder, S. Rijhwani, M. Beukman, C. Palen-Michel, C. Lignos, J. O. Alabi, S. H. Muhammad, P. Nabende, C. M. B. Dione, A. Bukula, R. Mabuya, B. F. P. Dossou, B. K. Sibanda, H. Buzaaba, J. Mukiibi, G. Kalipe, D. Mbaye, A. Taylor, F. Kabore, C. C. Emezue, A. Aremu, P. Ogayo, C. W. Gitau, E. Munkoh-Buabeng, V. M. Koagne, A. A. Tapo, T. Macucwa, V. Marivate, E. Mboning, T. R. Gwadabe, T. P. Adewumi, O. Ahia, J. Nakatumba-Nabende, N. L. Mokono, I. M. Ezeani, C. I. Chukwuneke, M. Adeyemi, G. Hacheme, I. Abdulmumin, O. Ogundepo, O. Yousuf, T. M. Ngoli, and D. Klakow, "Masakhaner 2.0: Africa-centric transfer learning for named entity recognition," ArXiv, 2022.

[32] A. Gulati, J. Qin, C.-C. Chiu, N. Parmar, Y. Zhang, J. Yu, W. Han, S. Wang, Z. Zhang, Y. Wu et al., "Conformer: Convolution-augmented transformer for speech recognition," 2020.

[33] J. J. Godfrey, E. C. Holliman, and J. McDaniel, "Switchboard: Telephone speech corpus for research and development," in Acoustics, Speech, and Signal Processing, IEEE International Conference on. IEEE Computer Society, 1992.
