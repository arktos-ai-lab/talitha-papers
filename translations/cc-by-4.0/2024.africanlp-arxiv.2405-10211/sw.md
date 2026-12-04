> Machine translation (sw) of "Building a Luganda Text-to-Speech Model From Crowdsourced Data" by Sulaiman Kagumire, Andrew Katumba, Joyce Nakatumba-Nabende, John Quinn, https://arxiv.org/abs/2405.10211, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kujenga Modeli ya Usanisi wa Usemi wa Luganda Kutoka kwa Data Iliyokusanywa kwa Umati

Sulaiman Kagumire, Andrew Katumba, Joyce Nakatumba-Nabende, John Quinn

**Taasisi**  
Sulaiman Kagumire & Andrew Katumba  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  
,   
Joyce Nakatumba-Nabende  
Department of Computer Science  
Makerere University  
Kampala, Uganda  
  
John Quinn  
Sunbird AI  
Kampala, Uganda  


## Muhtasari

Maendeleo ya usanisi wa usemi kutoka maandishi (TTS) kwa lugha za Afrika kama Luganda bado ni ya kikomo, hasa kutokana na upungufu wa rekodi za ubora wa hali ya juu za mzungumzaji mmoja zinazohitajika kwa mafunzo ya modeli za TTS. Kazi ya awali ililenga kutumia rekodi za Common Voice za Luganda zilizokusanywa kutoka kwa umati wa wazungumzaji wengi wa kike wenye umri kati ya miaka 20-49. Ingawa usemi uliozalishwa unaweza kueleweka, bado una ubora wa chini ikilinganishwa na modeli yao iliyofunzwa kwenye rekodi za kiwango cha studio. Hii ni kutokana na njia zisizotosha za usindikaji wa awali wa data zilizotumika kuboresha ubora wa rekodi za Common Voice. Zaidi ya hayo, muunganiko wa usemi ni vigumu zaidi kufikiwa kutokana na viimbo tofautitofauti kutoka kwa wasemaji wengi, pamoja na kelele za chinichini katika sampuli za mafunzo. Katika makala hii, tunaonyesha kuwa ubora wa TTS ya Luganda kutoka kwa Common Voice unaweza kuboreshwa kwa kufunza kwa kutumia wasemaji wengi wenye kiimbo cha karibu pamoja na usindikaji zaidi wa data ya mafunzo. Hasa, tulichagua wasemaji sita wa kike wenye kiimbo cha karibu kilichobainishwa kwa kusikiliza na kulinganisha rekodi za sauti zao kwa njia ya kibinafsi. Mbali na kukata sehemu zisizo na sauti kuanzia mwanzo hadi mwisho wa rekodi, tulitumia modeli ya kuboresha sauti iliyofunzwa awali ili kupunguza kelele za nyuma na kuboresha ubora wa sauti. Tulitumia pia modeli iliyofunzwa awali, isiyoingilia, ya kujifunza bila usimamizi wa lebo ya kukadiria Alama ya Maoni ya Wastani (MOS) ili kuchuja rekodi zenye MOS iliyokadiriwa juu ya 3.5, ikionyesha ubora wa juu unaohisiwa. Tathmini za kibinafsi za MOS kutoka kwa wazungumzaji tisa asilia wa Luganda zinaonyesha kuwa modeli yetu ya TTS inafikia MOS bora zaidi ya 3.55 ikilinganishwa na MOS ya 2.5 iliyoripotiwa ya modeli iliyopo. Zaidi ya hayo, kwa ulinganisho wa haki, modeli yetu iliyofunzwa kwa wazungumzaji sita inashinda modeli zilizofunzwa kwa mzungumzaji mmoja (MOS 3.13) au wazungumzaji wawili (MOS 3.22). Hii inaonyesha ufanisi wa kufidia ukosefu wa data kutoka kwa mzungumzaji mmoja kwa data kutoka kwa wazungumzaji wengi wenye kiimbo cha karibu ili kuboresha ubora wa TTS.

## Maneno Muhimu

Usanisi wa Usemi kutoka Maandishi, Iliyokusanywa kwa Mchango wa Watu Wengi, Luganda, Usemi, Maandishi, Wazungumzaji Wengi

## 1 Utangulizi

Teknolojia ya usanisi wa usemi imeendelea kwa kiasi kikubwa katika miaka ya hivi karibuni kwa kutumia modeli za kina za mtandao wa neva, ikiruhusu matumizi yaliyofanikiwa kama vile wasaidizi pepe wanaotegemea usemi. Ingawa maendeleo haya yanaonekana katika lugha maarufu kama vile Kiingereza, Kifaransa, na Kihispania, lugha nyingi za Afrika zenye rasilimali chache bado ziko nyuma sana. Hasa, majukwaa makuu ya TTS kama Polly ya Amazon, NaturalReader, Voice Dream Reader, Speechify, na Utambuzi wa Usemi na Usanisi wa Google, bado hayajajumuisha usaidizi kwa lugha mbalimbali za Afrika. Tofauti hiyo inatokana na ukweli kwamba modeli za TTS zinazotumika katika majukwaa kama hayo zinahitaji idadi kubwa kiasi ya rekodi za ubora wa juu pamoja na unukuzi wa maandishi kutoka kwa mzungumzaji mmoja wa kitaalamu ili kuzalisha sauti inayosikika kama ya asili Ogayo et al. (2022). Kwa lugha nyingi za Afrika zenye rasilimali chache kama Luganda, aina hii ya data si rahisi kukusanya tu bali pia zile zilizopo mara nyingi ni za kibinafsi, ambayo inazuia upatikanaji wake kwa maendeleo ya TTS. Luganda ni lugha ya Kibantu inayozungumzwa na watu zaidi ya milioni 20 duniani kote na zaidi ya 16.7% ya idadi ya watu wa Uganda Babirye et al. (2022). Ijapokuwa ina idadi kubwa ya wasemaji, lugha hii inaweza kusemwa kupuuzwa katika uundaji wa mifumo ya sasa ya TTS kutokana na ukosefu wa korasi za TTS za mzungumzaji mmoja zenye ubora wa juu.

Ili kupunguza utegemezi wa seti za data za mzungumzaji mmoja katika mazingira yenye rasilimali chache, tafiti zilizopita Latorre et al. (2019); Luong et al. (2019) zimeonyesha kuwa kufunza modeli za TTS kwenye mchanganyiko wa wasemaji wengi wanaopatikana kunaweza kuzalisha usemi sintetiki wenye ubora na uthabiti bora kuliko ule unaotegemea mzungumzaji mmoja. Kazi ya hivi karibuni ya Owomugisha et al. (2023) imeunda modeli ya TTS ya Luganda[1] kutoka kwa rekodi za Common Voice Luganda zilizochangwa na umma za wazungumzaji wengi wa kike wenye umri wa miaka 20-49. Licha ya uelewekaji unaokubalika wa modeli yao, ina ubora wa chini ikilinganishwa na modeli yao iliyozoezwa kwenye rekodi za studio za mzungumzaji mmoja[2]. Zaidi ya hayo, muunganiko wa usemi ulikuwa mgumu zaidi kupata kwa Common Voice kutokana na viimbo tofauti kutoka kwa wasemaji wengi, pamoja na uwepo wa kelele za chinichini katika data ya mafunzo kwa sababu Common Voice inakusanywa hasa kwa ajili ya Utambuzi wa Usemi wa Kiotomatiki (ASR), badala ya uzalishaji wa usemi Ardila et al. (2019). Kwa hiyo, kuna haja ya kuboresha modeli za TTS zilizofundishwa kwenye seti ya data ya Common Voice Luganda iliyokusanywa kwa umati.

Katika makala hii, tunawasilisha modeli bora ya TTS ya Luganda iliyofunzwa kwenye rekodi za Common Voice za wasemaji sita wa kike wenye kiimbo cha karibu ambacho kinatambuliwa kupitia kusikiliza na kulinganisha sauti. Njia hii inaboresha muunganiko wa usemi wakati wa usanisi, ikitoa uboreshaji unaoonekana juu ya modeli iliyopo ambapo sauti za mafunzo ya mtu binafsi ni tofauti kabisa. Zaidi ya kupunguza sehemu zisizo na sauti mwanzoni na mwishoni mwa kila rekodi, mbinu iliyotumiwa na modeli iliyopo, tunaelezea hatua za ziada za usindikaji wa awali wa data ili kuboresha ubora wa data ya mafunzo ya hotuba na maandishi. Hatua hizi haziboreshi tu ubora wa data ya usemi inayotumika kufunza bali pia huboresha ubora wa usemi unaotokezwa. Kwa kuboresha modeli ya Kiingereza iliyozoezwa awali na ya mwisho-hadi-mwisho ya TTS kwenye rekodi za Common Voice zilizokusanywa kwa umati, modeli yetu inafikia kiwango cha uasilia wa usemi kinachopita kile cha modeli iliyopo. Zaidi ya hayo, tunalinganisha pia utendaji wa modeli iliyofunzwa kwenye wasemaji sita wa kike na modeli zilizofunzwa kwenye mzungumzaji mmoja au wazungumzaji wawili. Matokeo ya tathmini yanaonyesha kuwa mafunzo kwenye seti ya data yenye upana na utofauti zaidi yanasikika kuwa ya asili zaidi kuliko yale yaliyofunzwa kwa mzungumzaji mmoja au wazungumzaji wachache.

Kwa kujumuisha data ya usemi kutoka kwa wasemaji wengi wenye kiimbo cha karibu, modeli yetu imekuwa imara zaidi kwa changamoto za kawaida za usanisi wa usemi kama vile mitindo tofauti ya matamshi na sentensi zilizoandikwa vibaya. Modeli ilinasa anuwai pana zaidi ya tofauti ndogondogo za usemi, kama vile mabadiliko madogo ya kidatu, toni, na hisia, ambazo ni sifa za usemi asilia. Aidha, kwa kuipa modeli mifumo mbalimbali ya kifonetiki na kiprosodi ndani ya wigo wa kiimbo uliodhibitiwa, uwezo wake wa kujumlisha na kuzalisha kwa usahihi sauti za mazungumzo kwa maandishi yasiyoonekana uliboreshwa kwa kiasi kikubwa.

Katika Sehemu ya 2 tunajadili kazi zinazohusiana zinazotumia data iliyokusanywa kutoka kwa umma kwa ajili ya TTS ya Luganda. Sehemu 3 inaelezea mbinu, ikiwa ni pamoja na data na mbinu za usindikaji wa awali. Sehemu ya 4 inawasilisha Majaribio na matokeo ya tathmini ya kibinafsi ya modeli yetu. Sehemu ya 5 inahitimisha makala hii.

## 2 Kazi Zinazohusiana

Kuna juhudi za awali za kujenga modeli za TTS kwa kutumia data ya ASR iliyokusanywa kwa umati kama mbadala wa seti za data za ubora wa studio. Kwa kutumia seti ya data ya Common Voice ya Kiingereza, mfano wa GlowTTS wenye wasemaji wengi Ogun et al. (2023) ulifunzwa kwenye rekodi zilizochaguliwa kiotomatiki kwa kutumia kikadiriaji kisichoingilia cha wastani wa maoni (MOS), WVMOS[3]. Njia yao inaboresha ubora wa jumla wa matamshi yaliyozalishwa kwa pointi 1.26 za MOS kuhusiana na mafunzo kwenye sampuli zote na kwa pointi 0.35 za MOS kuhusiana na mafunzo kwenye seti ya data ya LibriTTS[4].

Katika kazi yao ya hivi karibuni Owomugisha et al. (2023), Sunbird AI[5] waliwasilisha mfano unaotegemea Tacotron2 uliofanyiwa uboreshaji kwenye rekodi 15,000 za Luganda za Common Voice kutoka kwa wasemaji wa kike wenye umri kati ya 20 na 49. Walitumia utambuzi wa shughuli za sauti[6] kukata sehemu zisizo na sauti kutoka mwanzo na mwisho wa kila rekodi ya hotuba. Ingawa modeli yao ya kuzalisha hotuba inaeleweka vya kutosha kutumika katika baadhi ya matumizi ya vitendo, ni ya ubora wa chini kutokana na kuwepo kwa kelele za nyuma katika data ya mafunzo. Modeli ilijifunza kuwa kelele ni sehemu ya asili ya ishara za sauti ambazo inahitaji kuzalisha. Kutokana na hayo, matokeo ya modeli hii ni pamoja na kelele sawa, na kupungua kwa ubora wa jumla wa hotuba iliyozalishwa.

## 3 Mbinu

## 3.1 Data

Katika kazi hii, tulitumia data ya sauti ya lugha moja ya Luganda (toleo 12.0) iliyotolewa bure na umati kutoka kwenye jukwaa la Mozilla Common Voice[7]. Data hiyo ina rekodi za sauti za mp3 ambazo hupigiwa kura ya juu au ya chini na wanaojitolea kulingana na orodha ya vigezo[8]. Matamshi yaliyo na zaidi ya kura mbili chanya yanatambuliwa kama halali, vinginevyo yanatambuliwa kama yasiyo halali. Data inakuja na faili CSV ambayo ina maelezo muhimu kuhusu faili za sauti ikiwa ni pamoja na unukuzi wa maandishi ya usemi wa kila msemaji, jina/njia ya usemi, jinsia na umri wa msemaji. Katika majaribio yote, tulizingatia tu matamshi yaliyothibitishwa kutoka kwa wasemaji wa kike.

## 3.2 Uchaguzi wa Msemaji

Miongoni mwa wazungumzaji wanawake 20 waliochangia zaidi, tulitambua sauti sita za wazungumzaji zenye kiimbo kinachofanana sana (kupanda na kushuka kwa sauti wakati wa kuzungumza). Tulibaini wazungumzaji waliofanana kwa karibu kwa kusikiliza na kulinganisha kiimbo cha rekodi zao za kila mmoja. Ulinganifu huu ulikuwa muhimu kwa kuhakikisha kwamba hotuba iliyotengenezwa ina sauti ya asili na yenye mshikamano, kwa sababu inapunguza tofauti zinazojitokeza wakati wa kuunganisha data ya hotuba kutoka kwa wasemaji wengi.

Ili kutathmini athari ya kutumia wasemaji wengi kuliko msemaji mmoja au kikundi kidogo cha wasemaji, tulifundisha mfano kwa kutumia data kutoka kwa mwanamke anayechangia zaidi na kisha kwa kujitegemea na data kutoka kwa wanawake wawili wanaochangia zaidi kati ya wasemaji sita waliochaguliwa. Jedwali 1 linatoa maelezo ya takwimu kwa wasemaji sita, pamoja na mzungumzaji mmoja na wazungumzaji wawili.

Jedwali 1: Takwimu za wasemaji sita, msemaji mmoja na wasemaji wawili

p03-01.png

## 3.3 Usindikaji wa Awali wa Data

## 3.3.1 Kuongeza ubora wa sauti

Tatizo kubwa katika data ya usemi ya Common Voice ni kuwapo kwa sampuli za sauti zilizopotoshwa au zenye kelele. Uwepo wa mbofyo wa kipanya, kelele za masafa ya chini, sauti za wazungumzaji wengine nyuma na muziki, miongoni mwa mengine, unaweza kuonekana. Zaidi ya hayo, vipindi vya kimya mwanzoni na mwishoni mwa kauli kadhaa zilizorekodiwa vinaweza kuonekana, jambo linalosababisha kutokuwiana kati ya maandishi na sauti ambalo linapunguza ubora wa TTS.

Ili kuondoa kimya mwanzoni na mwishoni mwa rekodi, tulitumia WebRTC Voice Activity Detection (VAD)[9] iliyotumika katika kazi ya awali na Sunbird AI. Kwanza, kila faili ya wav inasomwa, na maudhui yake ya sauti huchakatwa katika fremu za muda wa milisekunde 30 kwa kutumia algoriti ya VAD inayotolewa na maktaba ya webrtcvad[10]. Algoriti ya VAD hutambua sehemu za sauti zenye usemi. Mara sehemu za usemi zigunduliwapo, hizo hukusanywa na kuunganishwa ili kufanyiza sehemu za usemi zenye kuendelea. Sehemu hizi za usemi kisha huhifadhiwa kama faili mpya za WAV katika saraka iliyotengwa. Aidha, sehemu yoyote ya hotuba fupi kuliko sekunde 1 huchukuliwa kuwa na matatizo na kuwekwa alama kwa uchunguzi zaidi. Utaratibu huu huchuja kwa ufanisi sehemu za kimya za faili za sauti, ukibaki tu sehemu zenye usemi.

Zaidi ya hayo, ili kuboresha ubora wa sauti zilizopunguzwa, tulitumia mfano wa kuboresha sauti uliofunzwa awali[11] ambao hufanya kazi moja kwa moja kwenye data ghafi ya sauti ili kuondoa kelele na kuboresha ubora wa sauti. Modeli hiyo inategemea usanifu wa kisimbuzi-kifumbuzi chenye miunganisho ya kuruka Defossez et al. (2020). Inaboreshwa katika vikoa vya wakati na masafa, kwa kutumia kazi nyingi za hasara kama vile kazi ya hasara ya urejeshaji (hasara ya L1), ikiongezewa na hasara ya kikoa cha spektrogramu Yamamoto et al. (2020; 2019). Ushahidi wa kimajaribio unaonyesha kuwa ina uwezo wa kuondoa aina mbalimbali za kelele za nyuma ikiwa ni pamoja na kelele zisizobadilika na zinazobadilika, pamoja na mwangwi wa chumba Defossez et al. (2020).

Aidha, ili kuhakikisha ujumuishaji wa sampuli za mafunzo ya sauti zenye ubora mzuri tu, tulizingatia kipimo kamili cha kipimo cha ubora wa usemi kinachotegemea utabiri wa moja kwa moja wa alama ya MOS na mfano uliorekebishwa kwa undani wa wave2vec2.0 (WV-MOS) Andreev et al. (2022). WV-MOS imeripotiwa kuwa na uhusiano bora wa kiwango cha mfumo na vipimo vya ubora wa kibinafsi kuliko vipimo vingine vya lengo kama vile Tathmini ya Ubora wa Usemi Unaotambulika (PESQ) Rix et al. (2001) na Kipimo cha Muda Mfupi cha Lengo cha Uelewekaji (STOI) Taal et al. (2010). Tulichagua rekodi zilizoondolewa kelele zenye alama ya MOS iliyokadiriwa juu ya 3.5 kwa WV-MOS[12].

## 3.3.2 Usindikaji wa Awali wa Maandishi

Tuliondoa transkripti zote zilizo na maneno chini ya matatu, pamoja na sampuli zao za sauti zinazolingana. Pia tulibadilisha herufi maalum kwa kutumia uwakilishi wa kawaida unaopatana na ingizo la TTS. Kwa mfano, herufi ŋ katika Luganda ilibadilishwa na herufi ng kama ilivyoelezwa kwenye Jedwali 2. Vilevile, alama zilizoandikwa vibaya zilibadilishwa na alama za kawaida. Kwa mfano: nukta mbili au tatu zilipatikana katikati au mwisho wa sentensi, na hizi zilibadilishwa na nukta moja.

Jedwali 2: Mfano wa sentensi iliyochakatwa awali ambapo herufi ŋ katika sentensi asilia imebadilishwa na herufi ng katika sentensi mpya

p04-01.png

## 3.4 Modeli

Kwa kazi hii, tuliiboresha modeli ya TTS ya Variational Autoencoder with Adversarial Learning (VITS) Kim et al. (2021) iliyofunzwa awali kwenye LJ Speech, seti ya data ya Kiingereza ya mzungumzaji mmoja Ito & Johnson (2017). VITS ni modeli ya usanisi wa usemi ya mwanzo hadi mwisho ambayo hutabiri umbo la wimbi la usemi kwa kuzingatia mlolongo wa maandishi ya ingizo. Ni kisimbuzi kiotomatiki chenye mabadiliko na masharti (VAE) Kingma & Welling (2013) kinachoundwa na kisimbuzi cha nyuma, kifumbuzi, na kisimbuzi cha awali chenye masharti.

VITS inafundishwa mwanzo hadi mwisho kwa kutumia mchanganyiko wa hasara zilizotokana na kikomo cha chini cha kiambatanisho na mafunzo ya kishindani. Ili kuboresha uwezo wa kujieleza wa modeli, mbinu za mtiririko wa kuhalalisha zinatumika kwenye usambazaji wa awali wa masharti. Wakati wa makisio, usimbaji wa maandishi unapandishwa kiwango cha sampuli kulingana na moduli ya utabiri wa muda na kisha kupangwa kuwa mawimbi kwa kutumia mfululizo wa moduli ya mtiririko na kifumbuzi cha HiFi-GAN. Mbinu ya mwisho-hadi-mwisho ya VITS inachanganya kisimbuzi cha GlowTTS Kim et al. (2020) na vokoda ya HiFiGAN Kong et al. (2020), ambayo imerahisisha mkondo wetu wa mafunzo ya TTS, na kuufanya uwe laini zaidi na rahisi kutekeleza.

## 3.5 Tathmini

Ili kutathmini utendaji wa mfumo wetu uliofunzwa kwa wasemaji sita, tulifanya majaribio ya alama ya maoni ya wastani (MOS). Vipimo hivi vilihusisha kusanisi sampuli za sauti kwa kutumia kila modeli na baadaye kutathmini asili yao iliyoonekana kwenye kipimo cha pointi 5. Tulitengeneza sampuli 100 za sauti kutoka kwa modeli na kuziwasilisha kwa wazungumzaji 10 wa asili wa Luganda, ambao walipewa kazi ya kutathmini uasilia wa hotuba iliyotengenezwa.

MOS huhesabiwa kama:

p05-01.png

Ambapo:

MOS: Alama ya Maoni ya Wastani.

∑ alama: Jumla ya alama binafsi zinazotolewa na wakadiriaji wote.

N: Jumla ya idadi ya alama za kibinafsi zilizotolewa na wakadiriaji wote.

## 4 Majaribio na Matokeo

Majaribio ya mafunzo ya modeli yalifanywa kwa kutumia Maktaba ya Coqui TTS[13]. Kwa majaribio yote, tulifanya uboreshaji wa modeli ya VITS ya Kiingereza iliyotolewa na Coqui. Modeli zote zilifundishwa kwenye GPU moja ya NVIDIA GeForce GTX 1080 Ti kwa hatua 1,000,000 kwa kiwango cha kujifunza cha 0.001 na ukubwa wa kundi wa 16. Kiboreshaji cha AdamW kilitumika kusasisha vigezo vya modeli kwa kushuka kwa uzito wa 0.01. Seti ya data iligawanywa na seti ya mafunzo ya 90% na seti ya uthibitisho wa 10%. Mipangilio bora ya vigezo vya mafunzo ambayo yaligunduliwa kutoa utendaji bora zaidi wa usanisi kwenye data ya Common Voice yanaonyeshwa kwenye Jedwali 3. Hizi zilipitia ukaguzi kadhaa wa ubora ikiwa ni pamoja na kuchunguza kiwango cha kelele cha vipande vya sauti kwa kuangalia spektrogramu pamoja na kutafuta vigezo vinavyofaa vya usindikaji wa sauti. Pia tumepunguza kiwango cha sampuli hadi 22.05 kHz ili kuharakisha upakiaji wa data na hivyo kuharakisha mafunzo ya mfano.

Jedwali 3: Vigezo vya juu vilivyorekebishwa ili kurekebisha modeli ya VITS iliyofunzwa awali kwa Common Voice

p05-03.png

Matokeo ya tathmini ya MOS ya modeli yetu na wasemaji kumi wa Luganda asilia yanaonyeshwa kwenye Jedwali 4. Tunalinganisha matokeo yetu na matokeo ya MOS ya modeli iliyopo kama ilivyoripotiwa katika makala yao Owomugisha et al. (2023). Walifanya uboreshaji wa modeli ya Tacotron2 kwenye Luganda Common Voice ya wasemaji wa kike ndani ya masafa ya umri wa 20-49. Ijapokuwa modeli iliyopo ilifunzwa kwa wigo mpana zaidi wa wazungumzaji, modeli yetu ilifikia alama ya ubora wa juu zaidi. Matokeo yetu yanaangazia umuhimu wa si kiasi tu bali pia uteuzi wa wazungumzaji wenye kiimbo cha karibu. Njia yetu ililenga kuchagua wasemaji wenye viimbo vilivyolingana kwa karibu, jambo ambalo lilionekana kuwa na ufanisi zaidi kwa kudumisha sauti ya usanisi iliyothabiti zaidi kuliko uteuzi mpana wa kuzingatia umri uliotumika katika modeli ya Tacotron2. Zaidi ya hayo, ubora wa mfumo wetu unathiriwa na hatua za usindikaji wa data kabla ya mafunzo zilizochukuliwa kusafisha rekodi za sauti za mafunzo. Kwa kupunguza kelele za chinichini na kuchagua rekodi zenye MOS iliyokadiriwa kuwa juu ya 3.5, tunahakikisha kuwa modeli inajifunza kutoka kwa sampuli za sauti zenye ubora wa juu kuliko kukata sehemu za kimya pekee, jambo linaloruhusu sampuli zilizopotoka kuwepo katika data ya mafunzo. Njia hii inaruhusu modeli yetu kujikita kwa ufanisi zaidi katika kujifunza sifa za usemi wenyewe, na kusababisha usemi uliosanisiwa unaosikika kwa uasilia zaidi.

Jedwali 4: Ulinganisho wa MOS wa modeli yetu ya VITS iliyofundishwa kwa wazungumzaji sita wa kike wa Luganda dhidi ya modeli ya Tacotron2 iliyopo

p06-01.png

## 4.1 Ulinganisho kwa idadi ya wasemaji

Pia tulifunza modeli mbili kwa mzungumzaji mmoja na wazungumzaji wawili wenye hesabu ya juu zaidi ya sampuli kutoka kwa wazungumzaji sita. Kama inavyoonyeshwa katika Jedwali 5, tunalinganisha utendaji wao na modeli yetu iliyofunzwa kwa wazungumzaji wote sita, ambayo inafanya kazi vizuri zaidi. Pia tuligundua kwamba mfano uliofunzwa kwa wazungumzaji wawili wenye kiimbo kinachokaribiana pia ulifanya vizuri zaidi kuliko ule uliofunzwa kwa mzungumzaji mmoja. Matokeo yetu yanaangazia athari kubwa ya kutumia wasemaji wengi kuliko msemaji mmoja au wasemaji wachache. Uboreshaji unaoonekana katika uasilia kwa wasemaji wengi unaweza kuhusishwa na faida za mafunzo kwenye seti ya data pana zaidi na tofauti. Uboreshaji wa polepole katika MOS kutoka msemaji mmoja hadi wawili na kisha hadi sita unapendekeza kwamba ingawa hata ongezeko dogo la utofauti wa wasemaji linaweza kuimarisha ubora wa usemi, seti za data kubwa na tofauti zaidi hutoa maboresho makubwa zaidi. Kwa kujumuisha data ya sauti kutoka kwa wasemaji wengi wenye kiimbo cha karibu, modeli ilikuwa imara zaidi dhidi ya changamoto za kawaida za usanisi wa sauti kama vile mitindo tofauti ya matamshi na sentensi zilizowekewa lebo vibaya. Hii inamaanisha kuwa mafunzo kwa wazungumzaji wengi wenye kiimbo cha karibu hufidia ukosefu wa data kutoka kwa mzungumzaji mmoja, changamoto ya kawaida kwa lugha zisizowakilishwa vya kutosha katika utafiti wa usanisi wa sauti. Aina pana ya sampuli za usemi kutoka kwa wasemaji huipa modeli uelewa mpana wa tofauti ndogondogo za kifonetiki na kiprosodi za lugha, na kuiwezesha kujumlisha vizuri kwa pembejeo mpya na kudumisha ubora thabiti zaidi wa sauti wakati wa usanisi.

Jedwali 5: Ulinganisho wa MOS kwa idadi tofauti ya wasemaji

p06-02.png

## 5 Hitimisho na Kazi za Baadaye

Katika makala hii, tuliwasilisha modeli ya TTS ya Luganda iliyofunzwa kutoka kwa data ya Common Voice iliyokusanywa kwa umati kutoka kwa wasemaji wengi wenye kiimbo kinacholingana kwa karibu, kilichobainishwa kupitia kusikiliza na kulinganisha sauti zao. Aidha, tuliwasilisha mbinu za usindikaji wa awali zinazolenga kupunguza kelele kutoka kwa usemi na data za maandishi za Luganda Common Voice, muhimu kwa mafunzo bora ya TTS. Matokeo ya tathmini ya MOS yanaonyesha kuwa modeli yetu (MOS 3.55) iliyofunzwa kwa wasemaji sita wenye kiimbo kinachofanana inaweza kutoa ubora bora kuliko modeli iliyopo (MOS 2.50) ambayo ilifunzwa kwa wasemaji wengi kulingana na masafa ya umri. Matokeo yetu yanaonyesha kuwa kwa kuchagua kwa makini wasemaji wengi wenye kiimbo kinachokaribiana, modeli inaweza kuzalisha sauti thabiti zaidi na yenye ubora bora wakati wa usanisi kuliko mafunzo kwa wasemaji wenye viimbo tofauti ingawa wanatoka katika masafa fulani ya umri. Zaidi ya hayo, matokeo yetu yanaangazia umuhimu wa mafunzo kwenye seti ya data yenye anuwai na wasemaji wengi, kwani inazalisha matokeo yenye ubora bora mara kwa mara ikilinganishwa na modeli zilizofunzwa kwa msemaji mmoja au wasemaji wachache. Tunaonyesha kuwa hii ni kweli kwa modeli yetu iliyofunzwa kwa wasemaji sita na kwa modeli zilizofunzwa kwa msemaji mmoja na wasemaji wawili. Kazi ya baadaye italenga kutumia mbinu zetu kujenga modeli kutoka kwa data ya Common Voice ya lugha zingine za Afrika zenye rasilimali chache.

## Maelezo

1 https://huggingface.co/Sunbird/sunbird-lug-tts-commonvoice-female

2 https://huggingface.co/Sunbird/sunbird-lug-tts

3 https://github.com/AndreevP/wvmos

4 https://openslr.org/60/

5 https://sunbird.ai/

6 https://github.com/wiseman/py-webrtcvad/blob/master/example.py

7 https://commonvoice.mozilla.org/en

8 https://commonvoice.mozilla.org/en/guidelines

9 https://github.com/wiseman/py-webrtcvad/blob/master/example.py

10 https://github.com/wiseman/py-webrtcvad

11 https://github.com/facebookresearch/denoiser

12 https://github.com/AndreevP/wvmos

13 https://github.com/coqui-ai/TTS

## Marejeo

Pavel Andreev, Aibek Alanov, Oleg Ivanov, and Dmitry Vetrov. Hifi++: a unified framework for neural vocoding, bandwidth extension and speech enhancement. arXiv e-prints, pp. arXiv–2203, 2022.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M Tyers, and Gregor Weber. Common voice: A massively-multilingual speech corpus. arXiv preprint arXiv:1912.06670, 2019.

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. 2022.

Alexandre Defossez, Gabriel Synnaeve, and Yossi Adi. Real time speech enhancement in the waveform domain. arXiv preprint arXiv:2006.12847, 2020.

Keith Ito and Linda Johnson. The lj speech dataset. https://keithito.com/LJ-Speech-Dataset/, 2017.

Jaehyeon Kim, Sungwon Kim, Jungil Kong, and Sungroh Yoon. Glow-tts: A generative flow for text-to-speech via monotonic alignment search. Advances in Neural Information Processing Systems, 33:8067–8077, 2020.

Jaehyeon Kim, Jungil Kong, and Juhee Son. Conditional variational autoencoder with adversarial learning for end-to-end text-to-speech. In International Conference on Machine Learning, pp. 5530–5540. PMLR, 2021.

Diederik P Kingma and Max Welling. Auto-encoding variational bayes. arXiv preprint arXiv:1312.6114, 2013.

Jungil Kong, Jaehyeon Kim, and Jaekyoung Bae. Hifi-gan: Generative adversarial networks for efficient and high fidelity speech synthesis. Advances in Neural Information Processing Systems, 33:17022–17033, 2020.

Javier Latorre, Jakub Lachowicz, Jaime Lorenzo-Trueba, Thomas Merritt, Thomas Drugman, Srikanth Ronanki, and Viacheslav Klimkov. Effect of data reduction on sequence-to-sequence neural tts. In ICASSP 2019-2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 7075–7079. IEEE, 2019.

Hieu-Thi Luong, Xin Wang, Junichi Yamagishi, and Nobuyuki Nishizawa. Training multi-speaker neural text-to-speech systems using speaker-imbalanced speech corpora. arXiv preprint arXiv:1904.00771, 2019.

Perez Ogayo, Graham Neubig, and Alan W Black. Building TTS systems for low resource languages under resource constraints. In Proc. 1st Workshop on Speech for Social Good (S4SG), 2022.

Sewade Ogun, Vincent Colotte, and Emmanuel Vincent. Can we use common voice to train a multi-speaker tts system? In 2022 IEEE Spoken Language Technology Workshop (SLT), pp. 900–905. IEEE, 2023.

Isaac Owomugisha, Benjamin Akera, Ernest Tonny Mwebaze, and John Quinn. Multilingual model and data resources for text-to-speech in ugandan languages. In 4th Workshop on African Natural Language Processing, 2023.

Antony W Rix, John G Beerends, Michael P Hollier, and Andries P Hekstra. Perceptual evaluation of speech quality (pesq)-a new method for speech quality assessment of telephone networks and codecs. In 2001 IEEE international conference on acoustics, speech, and signal processing. Proceedings (Cat. No. 01CH37221), volume 2, pp. 749–752. IEEE, 2001.

Cees H Taal, Richard C Hendriks, Richard Heusdens, and Jesper Jensen. A short-time objective intelligibility measure for time-frequency weighted noisy speech. In 2010 IEEE international conference on acoustics, speech and signal processing, pp. 4214–4217. IEEE, 2010.

Ryuichi Yamamoto, Eunwoo Song, and Jae-Min Kim. Probability density distillation with generative adversarial networks for high-quality parallel waveform generation. arXiv preprint arXiv:1904.04472, 2019.

Ryuichi Yamamoto, Eunwoo Song, and Jae-Min Kim. Parallel wavegan: A fast waveform generation model based on generative adversarial networks with multi-resolution spectrogram. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 6199–6203. IEEE, 2020.
