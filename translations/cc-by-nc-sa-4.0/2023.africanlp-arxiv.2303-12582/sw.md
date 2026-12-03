> Machine translation (sw) of "AfroDigits: A Community-Driven Spoken Digit Dataset for African Languages" by Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, Omar Sanseviero, https://arxiv.org/abs/2303.12582, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRODIGITS: Seti ya Data ya Tarakimu Zinazosemwa Inayoendeshwa na Jamii kwa Lugha za Afrika

Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, Omar Sanseviero

**Taasisi**  
Chris Chinenye Emezue1 ∗, Sanchit Gandhi1, Lewis Tunstall1, Abubakar Abid1, Josh Meyer2,  
Quentin Lhoest1, Pete Allen1, Patrick von Platen1, Douwe Kiela1, Yacine Jernite1,  
Julien Chaumond1, Merve Noyan1, Omar Sanseviero1  
1Hugging Face,2 Coqui

## MUHTASARI

Maendeleo ya teknolojia za usemi yamekuwa ya kushangaza, lakini ujumuishaji wake na lugha za Afrika bado ni mdogo kutokana na uhaba wa korasi za usemi za Kiafrika. Ili kushughulikia suala hili, tunawasilisha AfroDigits, seti ndogo kabisa ya data inayoendeshwa na jamii ya tarakimu zinazosemwa kwa lugha za Afrika, ambayo kwa sasa inashughulikia lugha 38 za Afrika. Kama onyesho la matumizi ya vitendo ya AfroDigits, tunafanya majaribio ya uainishaji wa tarakimu za sauti katika lugha sita za Afrika [Igbo (ibo), Yoruba (yor), Rundi (run), Oshiwambo (kua), Shona (sna), na Oromo (gax)] kwa kutumia mifano ya Wav2Vec2.0-Large na XLS-R. Majaribio yetu yanaonyesha ufahamu muhimu juu ya athari ya kuchanganya korasi za usemi za Kiafrika wakati wa uboreshaji. AfroDigits ni seti ya kwanza iliyochapishwa ya data ya tarakimu za sauti kwa lugha za Afrika na tunaamini kuwa, miongoni mwa mambo mengine, itafungua njia kwa programu za usemi zenye mwelekeo wa Kiafrika kama vile utambuzi wa namba za simu na namba za barabarani. Tunatoa seti ya data na jukwaa kwa umma kwenye https://huggingface.co/datasets/chrisjay/crowd-speech-africa na https://huggingface.co/spaces/chrisjay/afro-speech kwa mtiririko huo.

## 1 UTANGULIZI

Seti za data ni muhimu kwa maendeleo ya mitandao ya neva ya kina yenye nguvu na faida katika teknolojia za usindikaji wa lugha asilia (NLP) Bender et al. (2021); Nekoto et al. (2020). Seti ya data ya ImageNet (Deng et al., 2009) ni mfano bora kwani ilionyesha nguvu ya mitandao ya neva ya kina katika kutambua picha (Krizhevsky et al., 2012; Russakovsky et al., 2015). Yaani, kadiri seti za data zinavyoongezeka kwa kazi fulani ya kujifunza kwa kina, ndivyo mfano unavyoweza kuwa bora (kwa suala la uthabiti, haki, na utofauti).

Mifumo ya kina ya kujifunza kutoka mwanzo hadi mwisho imeendeleza hali ya sasa ya sanaa katika kazi za usindikaji wa sauti kama utambuzi wa kiotomatiki wa sauti (ASR) (Baevski et al., 2020; Babu et al., 2021; Radford et al., 2022), na usanisi wa sauti (TTS). Hata hivyo, kutokana na ukosefu wa takwimu, teknolojia zilizopo za kutambua usemi hazisaidia lugha za Afrika (Muhire, 2020; Dossou & Emezue, 2021; Afonja et al., 2021b;a). Tunaamini kwamba sauti zetu zinatutambulisha sisi ni akina nani na kwa hivyo lugha zinapoachwa nje ya teknolojia za mazungumzo, utambulisho na utamaduni wa wazungumzaji unafifia polepole. Mradi wa AfroDigits uliundwa ili kujaza pengo hili la korasi za usemi za Afrika kwa kutumia mbinu shirikishi inayotegemea jamii (Nekoto et al., 2020) kujenga AfroDigits – seti ya data ya tarakimu zinazosemwa kwa lugha zote za Afrika. Seti hii ya data ina idadi ya matumizi yanayowezekana, kuanzia kutumika kuanzisha dhana kwa urahisi katika usindikaji wa sauti, hadi matumizi ya maisha halisi kama utambuzi wa tarakimu za simu za kusema, nambari za nyumba za barabara, n.k.

Sehemu iliyobaki ya makala hii imeundwa kama ifuatavyo: tunatoa motisha kwa AfroDigits na kutoa muhtasari wa juhudi zetu za ukusanyaji wa data zinazolenga kuziba pengo la lugha katika teknolojia ya usemi. Kisha tunaelezea kwa undani mradi wa AfroDigits katika sehemu 3.1, na kuwasilisha seti ya data ya AfroDigits pamoja na baadhi ya sifa zake muhimu katika sehemu 3.2. Hatimaye, ili kuonyesha matumizi yanayowezekana ya seti ya data, tunafanya majaribio ya uboreshaji na kujadili matokeo yake katika sehemu 4.

## 2 KAZI ZINAZOHUSIANA

Tunalenga juhudi zinazohusiana katika kujenga korasi za sauti kwa ajili ya kazi za usindikaji wa sauti. Baadhi ya seti za data za programu huria za lugha moja za usemi zenye kiwango kikubwa, ambazo zimetawala utafiti katika usindikaji wa usemi, ni pamoja na LibriSpeech (Panayotov et al., 2015) (pamoja na aina zake kama LibriCSS (Chen et al., 2020), LibriLight (Kahn et al., 2019) ) na TIMIT (Garofolo, John S. et al., 1993). Hata hivyo, hawana msaada kwa lugha za Kiafrika na nyingine zisizo za Kiingereza. Kisha ikaja wimbi la korasi za usemi za lugha nyingi, kama vile Vox-Forge (vox), Babel (Gales et al., 2014), MAILABS (cai) na hasa, Common Voice ya Mozilla (Ardila et al., 2019), ili kuwezesha msaada kwa lugha nyingi zaidi. Hata hivyo, idadi ya lugha za Kiafrika zinazoungwa mkono bado ni ndogo. Kati ya lugha zaidi ya 2000 za Afrika, Kinyarwanda pekee ina masaa zaidi ya 1000 ya sauti kwenye Common Voice (Muhire, 2020). Babel, mradi pekee unaojumuisha idadi ya lugha za Afrika, 1) si programu huria, jambo linalozuia matumizi yake kwa wale wanaoweza kulipia pekee, na 2) imeonyeshwa kuwa na mitindo ya mazungumzo iliyopitwa na wakati, jambo linalofanya iwe lazima kuongeza modeli zilizofunzwa kwayo kwa seti za data zinazowakilisha mitindo ya kisasa ya mawasiliano kwa lugha za Afrika (Dossou & Emezue, 2021).

Katika miaka iliyopita juhudi nyingi zimejitokeza, hasa ili kujaza pengo la korasi za usemi za Kiafrika (van Niekerk et al., 2017; Dossou & Emezue, 2021; Umuganda; Meyer et al., 2022; Afonja et al., 2021a; Oyewusi et al., 2022; Babirye et al., 2022). Sifa moja ya kushangaza ya baadhi ya miradi hii imekuwa matumizi yake ya njia ya ushirikiano na jamii katika ukusanyaji wa data. Faida moja ya ukusanyaji wa data unaotegemea jamii ni kwamba, ingawa ni wa gharama nafuu, umeonyeshwa kuhakikisha uendelevu na upanuzi (Adelani et al., 2022a; Emezue & Dossou, 2020; Scao et al., 2022; Joshi et al., 2020; Bender et al., 2021; Nweya et al., 2022b;a). Kazi hizi zimejikita zaidi kwenye korasi za maandishi-usemi na si tarakimu, jambo ambalo ndilo linalotofautisha kazi yetu.

Seti ya data ya FSDD (Jackson et al., 2018), inayofanana zaidi na yetu kwa matumizi yaliyopendekezwa, ni ya Kiingereza. Kupitia AfroDigits, tunachangia katika juhudi zilizopo za kijamii kujenga korasi zaidi za usemi za Kiafrika, zikilenga tarakimu.

## 3 AFRODIGITS

Katika sehemu hii, tunaelezea kuhusu AfroDigits. Sehemu hii inaanza na maelezo ya mradi, interface na mchakato wa kuratibu data, na kumalizika na muhtasari wa dataset ya AfroDigits.

## 3.1 Mradi

Seti ya data iliyowasilishwa katika makala hii ilikuwa matokeo ya mradi wa AfroDigits. Mradi wa AfroDigits unakusudiwa kuwa chombo cha kudumu cha jumuiya kwa ajili ya ukusanyaji wa data ya tarakimu za sauti. Lengo letu la kuchagua nyanja ya tarakimu zinazosemwa linatokana na hamu yetu ya kuunda seti ya data ndogo inayolenga Afrika ambayo inaweza kutumika kwa urahisi kwa ajili ya kazi za usindikaji wa usemi (kwa mfano kwa ajili ya kutengeneza mafunzo, kuanzisha dhana au mifano mipya, kufunza na kutathmini mfano), sawa na jinsi MNIST (Lecun et al., 1998) ilivyo kwa nyanja ya maono ya kompyuta. Seti ya data ya FSDD (Jackson et al., 2018), inayofanana zaidi na yetu kwa matumizi yaliyopendekezwa, ni ya Kiingereza. Wazo ni kwamba AfroDigits ita 1) kuwahamasisha watafiti wa Afrika kujifunza usindikaji wa usemi wakati wanafanya kazi katika lugha zao za asili, na 2) kuboresha ugunduzi wa lugha za Afrika kwa watafiti na watendaji wasio wa Afrika. Faida nyingine ya uwanja wa tarakimu ni kwamba ingawa ni vigumu zaidi kupata sentensi (hasa kwa lugha za Afrika (Team et al., 2022; Adebara et al., 2022)), tarakimu za nambari ni za kimataifa, jambo ambalo hufanya rekodi kuwa rahisi.

Changamoto yetu ya kwanza ilikuwa jukwaa la kutumia kwa ajili ya kurekodi tarakimu. Tulitaka jukwaa ambalo halihitaji ujuzi wa kiufundi kutumia, kwani pia tulikuwa tukilenga jamii za vijijini. Kwa lengo hili, tulitengeneza jukwaa la African Digits Recording kwenye HuggingFace Spaces. Kielelezo 1 kinaonyesha jukwaa la kurekodi. Ili kufanya urekodi kuwa na furaha, na kutokana na msukumo wa seti ya data ya namba zilizochorwa kwa mkono MNIST, tulionyesha taswira za namba 0-9 kwa bahati nasibu kwa washiriki kurekodi. Mwishoni mwa kila kikao cha kurekodi, wakati waliporekodi nambari 0 hadi 9, washiriki walionyeshwa picha ya pongezi ya GIF na kuhamasishwa kufanya mzunguko mwingine. Aidha, tuliandika maelekezo rahisi sana, kuonyeshwa katika Kielelezo 2, juu ya jukwaa ili washiriki wangeweza haraka kuelewa kazi.

p03-01.png

Kielelezo 1: Jukwaa la kurekodi la AfroDigits. Mshiriki anaonyeshwa picha ya nambari, na kuisoma kwa sauti, wakati wa kurekodi. Jukwaa hili halihitaji kuingia au kujiandikisha, jambo linalofanya iwe rahisi sana kutumia.

Ili kuhimiza ushiriki wakati wa uzinduzi wa jukwaa, tuliunda African Digits Recording Sprint ambayo ilidumu kwa mwezi mmoja. Kupitia uchapishaji wa habari kwa wingi, hasa ndani ya jamii, kama vile Masakhane, wenye wasemaji asilia wa lugha za Afrika, tulihakikisha ushiriki wenye shughuli wakati wa sprint. Pia tulijumuisha tuzo ambazo zilipewa washiriki kumi wa juu wa kurekodi. Ili kupata metadata ya ziada yenye maana mbali na sauti, tulijumuisha nyanja za hiari kwa watumiaji kuonyesha umri wao, jinsia yao, matamshi yao, na nchi ya makazi. Aidha, hatukuhitaji jina, anwani, au maelezo mengine ya kibinafsi ya washiriki, kufuatia mazoea ya kawaida katika ukusanyaji wa data za sauti (Ardila et al., 2019).

p03-02.png

Kielelezo 2: Seti ya maagizo ambayo mshiriki anaona anapoingia kwenye jukwaa.

## 3.2 SETI YA DATA

Jedwali 1 linaonyesha takwimu za sasa za AfroDigits, ambayo kwa sasa ina sampuli za sauti 2,185 zinazojumuisha lugha 38 za Afrika. AfroDigits inapatikana bure kwa ajili ya kupakua. Kwa kufuata kanuni zilizopo za usimamizi wa data (Benjamin et al., 2019; Jernite et al., 2022), seti ya data imefungwa, ikimaanisha kwamba mtu anahitaji kutoa maelezo kama vile jina, anwani ya barua pepe na taasisi kabla ya kupata ufikiaji wa seti ya data. Seti ya data nzima imehifadhiwa katika saraka ya data, ambayo inajumuisha saraka ndogo, kila moja ikiwa imepewa jina la vitambulisho vya sauti vilivyozalishwa kwa bahati nasibu na ina faili ya audio.wav na faili ya metadata.jsonl ambapo metadata (kitambulisho cha sauti, jina la lugha, kitambulisho cha lugha, tarakimu, maandishi ya tarakimu, masafa ya sauti, umri, jinsia, na nchi ya makazi ya mshiriki) kwa faili husika ya sauti inaweza kupatikana. Sauti zote ni za chaneli moja zenye kiwango cha sampuli cha 48kHz. Kutoka Jedwali 1, tunaona kwamba lugha ya Oshiwambo (kua) ina idadi kubwa zaidi ya rekodi zilizochangiwa (1,721). Kwa kutumia maktaba za HuggingFace Datasets na Transformers (Wolf et al., 2019), mtu anaweza kuunganisha seti ya data moja kwa moja kwenye mchakato wake wa mafunzo.

Jedwali 1: Takwimu za sasa za AfroDigits. Jedwali limepangwa kulingana na nambari ya lugha ya ISO-639-3 kwa mpangilio wa alfabeti.

p04-01.png

## 4 MAZINGIRA YA MAJARIBIO

Ili kuonyesha matumizi ya seti ya data ya AfroDigits, tunaendesha majaribio ya uboreshaji kwa kutumia mifano ya usemi iliyofunzwa awali. Katika sehemu hii tunajadili lugha zinazolengwa kwa majaribio yetu, pamoja na mifano iliyotumika.

## 4.1 Lugha zinazolengwa

Kwa majaribio yetu, tulilenga lugha sita za Afrika zenye idadi kubwa zaidi ya sampuli za sauti katika AfroDigits – Igbo (ibo), Yoruba (yor), Rundi (run), Oshiwambo (kua), Shona (sna), na Oromo (gax). Usambazaji wa tarakimu na jinsia kwa kila lugha unaonyeshwa katika Vielelezo 5 - 16 katika sehemu ya Kiambatisho. Kielelezo 3 kinaonyesha usambazaji wa jinsia katika idadi ya vipande vilivyorekodiwa kwa lugha zinazolengwa. Tunaona uwakilishi wa sauti za kiume na kike katika yor, ibo na kua. Pamoja na chati ya pai iliyo upande wa kulia, kuna uwakilishi unaofanana kwa kiasi cha sauti za kiume na kike katika sampuli zetu zote za sauti. Yote haya yanalingana na kazi za awali (Ardila et al., 2019; Bender et al., 2021; Adelani et al., 2021) zinazosema kuwa uchangiaji wa watu kulingana na jamii huchochea uwakilishi mpana wa washiriki na kuboresha utofauti katika ukusanyaji wa data, hivyo kufanya seti ya data iwe na uwakilishi zaidi na kuwa na upendeleo mdogo kwa jinsia, rangi au mahali fulani.

p05-01.png

Kielelezo 3: Kushoto: Barplot ya idadi ya vipande vya sauti kwa kila moja ya lugha zetu za lengo zilizogawanywa kwa jinsia. Kulia: Usambazaji wa jinsia wa sampuli za sauti kwa lugha zetu za lengo

Jedwali 2 linaonyesha habari kuhusu kila moja ya lugha zetu za kuzingatia. Mafunzo ya awali ya XLS-R yalikuwa na data ya sauti kutoka kwa lugha tatu kati ya sita zinazolengwa (yaani yor, run, na sna) huku Wav2Vec2-Large ikiwa haina yoyote. Takwimu za sauti za Afrika zilizotumiwa katika mafunzo ya awali ya XLS-R zilitokana zaidi na Babel Gales et al. (2014), ambayo si seti ya data ya bure. AfroDigits, kwa kuwa ni huria na bure kwa wote, inatoa mchango mkubwa katika kuunda data huria na ya bure ya usemi kwa lugha za Afrika.

Jedwali 2: Taarifa kuhusu lugha zilizotumika katika majaribio yetu, na idadi ya klipu zao za mafunzo na tathmini. Kwa kila modeli iliyofunzwa awali, tunaashiria (✓) ikiwa modeli ilifunzwa awali kwa data ya sauti kutoka lugha hiyo na (✗) vinginevyo. mixed inarejelea mpangilio ambapo tunachanganya data zote za sauti kutoka lugha zote.

p05-02.png

## 4.2 MODELI

Miundo ya sauti iliyofunzwa awali ni miundo yenye nguvu inayotegemea mtandao wa neva mkubwa ambayo imefunzwa kwenye korasi kubwa mno ya sauti. Wao hufundishwa kujifunza na kukamata vipengele vya kidhahania vyenye maana kutoka kwa usemi (Schneider et al., 2019; Hsu et al., 2021; Radford et al., 2022). Maarifa yaliyopatikana yanaweza kisha kuhamishiwa kwenye kazi za mkondo wa chini (Bengio, 2012; Wang & Zheng, 2015), na yanafaa hasa katika mazingira yenye rasilimali chache (Zoph et al., 2016; Radford et al., 2022; Adelani et al., 2022a). Hii inachochea uchaguzi wetu wa kutumia mifano ya sauti iliyofunzwa awali kwenye kazi ya mkondo wa chini ya uainishaji wa tarakimu zinazosemwa. Kwa majaribio yetu ya uboreshaji, tulitumia mifano miwili mikubwa ya usemi iliyofunzwa awali: Wav2Vec2.0-Large (Baevski et al., 2020) na XLS-R (Babu et al., 2021).

Wav2Vec2.0-Large: Mfano wa Wav2Vec2.0-Large ulifunzwa awali kwa kujifunza kwa kujisimamia kwa uwakilishi kutoka data ghafi ya sauti kwa kuficha vipande vya uwakilishi wake fiche wa usemi uliotengwa, sawa na uigaji wa lugha uliofichwa (Devlin et al., 2018), na kutumia kujifunza kwa kulinganisha, ambapo fiche halisi inapaswa kutofautishwa na zile za uongo (van den Oord et al., 2018; Baevski et al., 2020; Rivière et al., 2020; Schneider et al., 2019). Waandishi wanabainisha kwamba kujifunza pamoja vitengo tofauti vya usemi pamoja na maelezo yenye muktadho husaidia Wav2Vec2.0 kushinda mfano wa asili wa Wav2Vec (Schneider et al., 2019) katika kazi za utambuzi za mkondo wa chini. Mfano wa Wav2Vec2.0 ulizoezwa awali kwenye korasi ya Kiingereza pekee ya LibriSpeech (Panayotov et al., 2015)

XLS-R: Katika utambuzi wa usemi kiotomatiki, watafiti (Rivière et al., 2020; Schultz & Waibel, 2001; Stolcke et al., 2006; Huang et al., 2013; Hsu et al., 2021) wameonyesha kuwa ni faida kufanya uboreshaji kwa kutumia mifano iliyofunzwa awali kwa data ya sauti ya lugha nyingi – hasa ikiwa korasi za lugha nyingi zinajumuisha baadhi ya lugha (au familia ya lugha) za lugha yako lengwa. Kwa kuchochewa na hilo, tuliamua kujumuisha mfano huu katika majaribio yetu. Wakati modeli ya Wav2Vec2.0 ilifunzwa awali kwenye korasi ya Kiingereza pekee ya LibriSpeech (Panayotov et al., 2015), XLS-R – iliyojengwa kwenye uti wa mgongo wa Wav2Vec2.0 – ilifunzwa awali kwenye seti ya data ya lugha nyingi iliyounganishwa ya lugha 128, ikiwa ni pamoja na lugha 17 za Afrika. Jedwali 2 linaonyesha ni lugha gani za Afrika lengwa zilizowakilishwa katika mfumo wa XLS-R.

XLS-R-Mix: Baadhi ya utafiti umegusia umuhimu wa kuchanganya seti za data za mafunzo katika NLP, hasa kwa lugha zenye rasilimali chache. Katika tafsiri ya mashine, Adelani et al. (2022b) walionyesha kuwa sentensi za tafsiri chini ya 2000 zilikuwa vya kutosha kurekebisha kwa ufanisi mfumo mkubwa uliofunzwa awali na kupata utendaji mzuri kwa kiasi kikubwa. Katika uwanja wa sauti, Babu et al. (2021); Chan et al. (2021) walionyesha kuwa kuchanganya data za sauti kutoka kwa lugha na uwanja mbalimbali huboresha uwezo wa kujifunza kwa uhamisho katika mazingira ambapo data za mafunzo ni ndogo sana au zenye kelele. Kwa kuchochewa na hili, tuliazimia kujibu yafuatayo: kwa kuwa sampuli za mafunzo za kila lugha ni ndogo sana (tazama Jedwali 1), je, tunaweza kupata uboreshaji fulani, kwa kila lugha, ikiwa tutaboresha mfano mmoja kwenye mchanganyiko wa sampuli za sauti kutoka lugha zote? Kwa ajili ya hili, tuliuboresha XLS-R kwenye seti ya data iliyochanganywa kutoka kwa lugha zote tukitumia vigezo vya juu vilevile. Mfano uliotokana unaitwa XLS-R-Mix.

## 4.3 Mipangilio ya mafunzo

Vigezo Vinavyolingana Kiasi vya Mfano: Mfano wa XLS-R unajumuisha vigezo 315,703,690 vya mfano, wakati mfano wa Wav2Vec2.0-Large una vigezo 315,693,962 – sharti lililowekwa ili kuhakikisha kuwa hakuna mfano unaopata faida juu ya mwingine kwa kuzingatia ukubwa wao.

Kushughulikia Kutokuwa na Usawa wa Madarasa: Seti ya data ya AfroDigits kwa sasa ina sampuli ndogo sana za sauti kwa lugha zetu tunazozingatia, ikiwa na mgawanyo usio sawa wa tarakimu kwa kila lugha (angalia Kielelezo 5 - 16). Ili kuzuia mfano usiwe na ufaafu kupita kiasi kwenye madarasa yenye sampuli nyingi, tulitekeleza uchukuaji sampuli wenye uzito (Monaco, 2013). Kwa kutumia uchukuaji sampuli wenye uzito katika mchakato wa kupakia data, tofauti na uchukuaji wa kawaida unaopendelea madarasa ya wengi (Caswell et al., 2020; Dunn, 2020; Fan et al., 2020), lebo huchaguliwa kwa uwezekano unaolingana kinyume na ukubwa wake katika seti ya mafunzo. Hii ina maana kwamba katika kila hatua ya mafunzo na kwa kila lugha, lebo zenye sampuli chache zina uwezekano mkubwa wa kuchaguliwa kwa ajili ya mafunzo ya mfano. Hii inafanana na tafiti (Arivazhagan et al., 2019; Team et al., ai) ambazo zimetumia kuongeza sampuli (upsampling) kwa lugha zisizowakilishwa vya kutosha wakati wa mafunzo ya awali ya modeli kubwa za lugha katika tafsiri ya mashine.

Mpangilio wa Mafunzo: Sampuli zote za sauti zilisampuliwa upya hadi 16kHz kwa majaribio ya uboreshaji. Tuligandisha visimbaji vya kila modeli na tukaviboresha kwa epoka 100. Tulitumia optimizari ya Adam Kingma & Ba (2015), kwa kiwango cha kujifunza cha 3e−5 kwa modeli zote mbili. Hatukufanya utafutaji wowote wa vigezo vya juu bora bali badala yake tulitumia mipangilio iliyopendekezwa na waandishi. Tulifanya majaribio yetu ya uboreshaji kwa mbegu tano tofauti, kisha tukachukua wastani wa majaribio hayo pamoja na mkengeuko wa kawaida. Mafunzo kwa kila lugha yalichukua chini ya dakika 30 na GPU, ikionyesha uwezekano wa seti ya data ya AfroDigits kama seti ya data ya 'Hello World' kwa usindikaji wa usemi, sawa na MNIST kwa maono ya kompyuta. Hata hivyo, uboreshaji wa seti ya data kwenye mifano mikubwa ya sauti kama Wav2Vec2.0-Large na XLS-R unahitaji rasilimali kubwa zaidi ya GPU. Ambapo ilihitajika, tulitumia GPU ya NVIDIA A100-SXM.

## 5 Matokeo na majadiliano

Katika Jedwali 3 tunaripoti thamani za F1 yenye uzito kwenye tathmini iliyotengwa zikiwa zimekadiriwa wastani katika majaribio 5. Kielelezo cha 4 kinaonyesha mabadiliko ya utendaji wa uboreshaji wa mfano kwenye seti ya majaribio iliyobakiwa. Tunajadili matokeo yetu katika sehemu ndogo zilizo hapa chini.

Jedwali 3: Alama za F1 zenye uzito za kila seti ya tathmini ya lugha lengwa zikichukuliwa wastani katika majaribio 5. Tunaona kuwa katika hali nyingi, XLS-R inafanya kazi vizuri zaidi kuliko Wav2Vec2-Large. XLS-R-Mix inazidi mifumo yote mingine katika lugha zote.

p07-01.png

Kuziba pengo la seti za data za usemi za Kiafrika Kwanza kabisa, tunaona kwamba licha ya kuwa ni mifano mikubwa iliyofunzwa awali na kurekebishwa kwa epoka 100, utendaji katika baadhi ya lugha kama yor, run, na sna ni mdogo sana. Hii inaunga mkono dai la tafiti nyingi (Nekoto et al., 2020; Team et al., 2022; Fan et al., 2020; Kreutzer et al., 2021; Babirye et al., 2022; Oyewusi et al., 2022; Nweya et al., 2022b;a) kwamba kuna haja ya kujenga seti za data zaidi za Afrika ili kuboresha uwezo wa kujumlisha wa mifano mikubwa iliyofunzwa awali kwa lugha za Afrika zenye rasilimali chache, na kwa hivyo umuhimu wa AfroDigits.

Athari ya kuwa na data ya usemi ya Kiafrika katika mafunzo ya awali ya modeli: Tunaona kutoka kwenye Jedwali 3 kwamba modeli ya XLS-R, ambayo ilifunzwa awali kwenye seti kubwa zaidi ya lugha za Afrika kuliko Wav2Vec2-Large, ilifanya vizuri zaidi katika lugha zote (isipokuwa sna) kuliko Wav2Vec2-Large ambayo ina mwelekeo wa Kiingereza. Zaidi ya hayo, Kielelezo 4 kinaonyesha mabadiliko ya utendaji wa kila mmoja wa mfano (kipimo cha F1) wakati wa uboreshaji kwenye kila lugha. Kila pointi ya tathmini ni wastani wa majaribio 5, pamoja na kipindi cha uaminifu. Kwa kutumia kua kama mfano, tunaona wazi kwamba mfano wa XLS-R ulikuwa na uwezo wa haraka kufikia utendaji wa juu mapema sana katika uboreshaji, tofauti na Wav2Vec2.0-Large.

Tunaona pia kuwa modeli zote mbili zilikuwa na ugumu na lugha kama sna, yor, na run: kwa XLS-R, tunaona uboreshaji mdogo kwa lugha hizi tu baada ya epoka ya 50 ya uboreshaji wa XLS-R, wakati kwa Wav2Vec2.0-Large, utendaji wao unayumbayumba kati ya alama ya F1 ya chini kiasi ya 0.0 na 0.2. Modeli zote mbili hufanya vibaya sana kwenye sna.

Athari ya kuchanganya sampuli za sauti wakati wa uboreshaji: XLS-R-Mix, ambayo ni XLS-R iliyoboreshwa kwenye mchanganyiko wa sampuli za mafunzo ya sauti kutoka lugha sita lengwa, inazishinda mifano yote mingine kama inavyoonyeshwa katika Jedwali 3. Zaidi ya hayo, hata katika sna, run, na yor, ambapo mifumo ya awali inafanya kazi vibaya sana, tunaona ongezeko kubwa katika utendaji wa XLS-R-Mix. Ingawa athari ya korasi ya usemi ya lugha nyingi imeonyeshwa katika mifano ya mafunzo ya awali Conneau et al. (2020); Chan et al. (2021); Radford et al. (2022), tunawasilisha ufahamu muhimu juu ya athari ya mchanganyiko (hasa kwa lugha za Afrika zenye rasilimali chache) wakati wa uboreshaji kwa uainishaji wa namba zilizosemwa.

## 6 VIKWAZO VYA AFRODIGITS

Kikwazo kikuu kilichoonekana katika toleo la awali la seti ya data ya AfroDigits ni ukubwa wake mdogo, hasa kwa lugha fulani ambapo sampuli moja tu inapatikana. Inastahili kuangaliwa kwamba mradi huu ni jitihada inayoendelea na jukwaa linalotumiwa kwa ajili ya kurekodi sauti laweza kupatikana kwa umma kwa ujumla. Kwa hivyo, inatarajiwa kwamba idadi ya sampuli zilizorekodiwa kwa lugha fulani katika seti ya data itapanuka katika siku zijazo.

p08-01.png

Kielelezo 4: ↑ Alama za F1 kwa kila epoka ya tathmini wakati wa uboreshaji kwenye seti iliyotengwa ya tathmini kwa kila moja ya lugha zetu za Afrika tunazozingatia. Juu ni kwa Wav2Vec2.0-Large na Chini ni kwa XLS-R

## 7 HITIMISHO

Katika kazi hii, tunawasilisha AfroDigits: seti ndogo ya data iliyokusanywa na jamii ya namba zilizorekodiwa katika lugha za Afrika, inayoweza kupanuka kwa lugha yoyote ya Afrika kupitia juhudi za jamii. AfroDigits, seti ya data ya tarakimu za Kiafrika ya aina yake ya kwanza, iliundwa kwa lengo la kujaza pengo katika korasi za usemi za Kiafrika na imetolewa kama seti ya data ya umma inayopatikana bure. Pia tunawasilisha maudhui ya sasa na takwimu za AfroDigits na kuonyesha majaribio ya uainishaji wa namba zilizosemwa katika lugha sita za Afrika kwa kutumia korasi ya usemi.

## Maelezo

∗ Research done while interning at Hugging Face. Correspondence to .

1 kiungo cha Space kitafichuliwa katika toleo la mwisho (camera-ready)

2 https://huggingface.co/docs/datasets/index

3 https://huggingface.co/docs/transformers/index

## MAREJEO

The mailabs speech dataset. https://www.caito.de/2019/01/03/the-m-ailabs-speech-dataset/. [Accessed 01-Feb-2023].

Free Speech... Recognition (Linux, Windows and Mac) - voxforge.org — voxforge.org. http://www.voxforge.org/home. [Accessed 01-Feb-2023].

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Afrolid: A neural language identification tool for african languages. arXiv preprint arXiv: Arxiv-2210.11744, 2022.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, jul 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 2021.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, D. Klakow, Peter Nabende, Ernie Chang, Tajuddeen R. Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris C. Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, T. Ajayi, Yvonne Wambui Gitau, Jade Z. Abbott, Mohamed Ahmed, Millicent A. Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Kabore, Godson Kalipe, Derguene Mbaye, A. Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, A. Awokoya, Happy Buzaaba, Blessing K. Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for african news translation. naacl, 2022b. doi: 10.48550/arXiv.2205.02022.

Tejumade Afonja, Clinton Mbataku, Ademola Malomo, Olumide Okubadejo, Lawrence Francis, Munachiso Nwadike, and Iroro Orife. Sautidb: Nigerian accent dataset collection, February 2021a. URL https://doi.org/10.5281/zenodo.4561842.

Tejumade Afonja, Oladimeji Mudele, Iroro Orife, Kenechi Dukor, Lawrence Francis, Duru Goodness, Oluwafemi Azeez, Ademola Malomo, and Clinton Mbataku. Learning nigerian accent embeddings from speech: preliminary results based on sautidb-naija corpus. arXiv preprint arXiv: Arxiv-2112.06199, 2021b.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M. Tyers, and Gregor Weber. Common voice: A massively-multilingual speech corpus. LREC, 2019.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, Wolfgang Macherey, Zhifeng Chen, and Yonghui Wu. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv: Arxiv-1907.05019, 2019.

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=SO-U99z4U-q.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, Alexei Baevski, Alexis Conneau, and Michael Auli. Xls-r: Self-supervised cross-lingual speech representation learning at scale. arXiv preprint arXiv: Arxiv-2111.09296, 2021.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. wav2vec 2.0: A framework for self-supervised learning of speech representations. Advances in Neural Information Processing Systems, 33:12449–12460, 2020.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, pp. 610–623, New York, NY, USA, 2021. Association for Computing Machinery. ISBN 9781450383097. doi: 10.1145/3442188.3445922. URL https://doi.org/10.1145/3442188.3445922.

Yoshua Bengio. Deep learning of representations for unsupervised and transfer learning. In Isabelle Guyon, Gideon Dror, Vincent Lemaire, Graham Taylor, and Daniel Silver (eds.), Proceedings of ICML Workshop on Unsupervised and Transfer Learning, volume 27 of Proceedings of Machine Learning Research, pp. 17–36, Bellevue, Washington, USA, 02 Jul 2012. PMLR. URL https://proceedings.mlr.press/v27/bengio12a.html.

Misha Benjamin, Paul Gagnon, Negar Rostamzadeh, Chris Pal, Yoshua Bengio, and Alex Shee. Towards standardization of data licenses: The montreal data license. CoRR, abs/1903.12262, 2019. URL http://arxiv.org/abs/1903.12262.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pp. 6588–6608, Barcelona, Spain (Online), December 2020. International Committee on Computational Linguistics. doi: 10.18653/v1/2020.coling-main.579. URL https://aclanthology.org/2020.coling-main.579.

William Chan, Daniel Park, Chris Lee, Yu Zhang, Quoc Le, and Mohammad Norouzi. Speechstew: Simply mix all available speech recognition data to train one large neural network. arXiv preprint arXiv: Arxiv-2104.02133, 2021.

Zhuo Chen, Takuya Yoshioka, Liang Lu, Tianyan Zhou, Zhong Meng, Yi Luo, Jian Wu, Xiong Xiao, and Jinyu Li. Continuous speech separation: dataset and analysis. arXiv preprint arXiv: Arxiv-2001.11482, 2020.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. Unsupervised cross-lingual representation learning for speech recognition. arXiv preprint arXiv: Arxiv-2006.13979, 2020.

Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. Imagenet: A large-scale hierarchical image database. 2009 IEEE Conference on Computer Vision and Pattern Recognition, pp. 248–255, 2009. doi: 10.1109/CVPR.2009.5206848.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv: Arxiv-1810.04805, 2018.

Bonaventure F. P. Dossou and Chris C. Emezue. Okwugbé: End-to-end speech recognition for fon and igbo. arXiv preprint arXiv: Arxiv-2103.07762, 2021.

Jonathan Dunn. Mapping languages: The corpus of global language use. Language Resources and Evaluation, 54:999–1018, 2020.

Chris C. Emezue and Bonaventure F. P. Dossou. Lanfrica: A participatory approach to documenting machine translation research on african languages. arXiv preprint arXiv: Arxiv-2008.07302, 2020.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. Beyond english-centric multilingual machine translation. arXiv preprint arXiv: Arxiv-2010.11125, 2020.

M.J.F. Gales, K.M. Knill, A. Ragni, and S.P. Rath. Speech recognition and keyword spotting for low-resource languages : Babel project research at cued, May 2014. URL https://eprints.whiterose.ac.uk/152840/. © 2014 ISCA. Reproduced in accordance with the publisher's self-archiving policy.

Garofolo, John S., Lamel, Lori F., Fisher, William M., Pallett, David S., Dahlgren, Nancy L., Zue, Victor, and Fiscus, Jonathan G. Timit acoustic-phonetic continuous speech corpus, 1993. URL https://catalog.ldc.upenn.edu/LDC93S1.

Wei-Ning Hsu, Anuroop Sriram, Alexei Baevski, T. Likhomanenko, Qiantong Xu, Vineel Pratap, Jacob Kahn, Ann Lee, Ronan Collobert, Gabriel Synnaeve, and Michael Auli. Robust wav2vec 2.0: Analyzing domain shift in self-supervised pre-training. INTERSPEECH, 2021. doi: 10.21437/interspeech.2021-236.

Jui-Ting Huang, Jinyu Li, Dong Yu, Li Deng, and Yifan Gong. Cross-language knowledge transfer using multilingual deep neural network with shared hidden layers. 2013 IEEE International Conference on Acoustics, Speech and Signal Processing, pp. 7304–7308, 2013. doi: 10.1109/ICASSP.2013.6639081.

Zohar Jackson, César Souza, Jason Flaks, Yuxin Pan, Hereman Nicolas, and Adhish Thite. Jakobovski/free-spoken-digit-dataset: v1.0.8, August 2018. URL https://doi.org/10.5281/zenodo.1342401.

Yacine Jernite, Huu Nguyen, Stella Biderman, Anna Rogers, Maraim Masoud, Valentin Danchev, Samson Tan, Alexandra Sasha Luccioni, Nishant Subramani, Isaac Johnson, Gerard Dupont, Jesse Dodge, Kyle Lo, Zeerak Talat, Dragomir Radev, Aaron Gokaslan, Somaieh Nikpoor, Peter Henderson, Rishi Bommasani, and Margaret Mitchell. Data governance in the age of large-scale data-driven language technology. In 2022 ACM Conference on Fairness, Accountability, and Transparency, FAccT '22, pp. 2206–2222, New York, NY, USA, 2022. Association for Computing Machinery. ISBN 9781450393522. doi: 10.1145/3531146.3534637. URL https://doi.org/10.1145/3531146.3534637.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 6282–6293, Online, jul 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.560. URL https://aclanthology.org/2020.acl-main.560.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. Libri-light: A benchmark for asr with limited or no supervision. arXiv preprint arXiv: Arxiv-1912.07875, 2019.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. In Yoshua Bengio and Yann LeCun (eds.), 3rd International Conference on Learning Representations, ICLR 2015, San Diego, CA, USA, May 7-9, 2015, Conference Track Proceedings, 2015. URL http://arxiv.org/abs/1412.6980.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a glance: An audit of web-crawled multilingual datasets. arXiv preprint arXiv: Arxiv-2103.12028, 2021.

Alex Krizhevsky, Ilya Sutskever, and Geoffrey E Hinton. Imagenet classification with deep convolutional neural networks. In F. Pereira, C.J. Burges, L. Bottou, and K.Q. Weinberger (eds.), Advances in Neural Information Processing Systems, volume 25. Curran Associates, Inc., 2012. URL https://proceedings.neurips.cc/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf.

Y. Lecun, L. Bottou, Y. Bengio, and P. Haffner. Gradient-based learning applied to document recognition. Proceedings of the IEEE, 86:2278–2324, 1998. doi: 10.1109/5.726791.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, A. Oktem, Daniel Whitenack Julian Weber, Salomon Kabongo KABENAMUALU, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris C. Emezue, Jonathan Mukiibi, Salomey Osei, Apelete Agbolo, Victor Akinode, Bernard Opoku, S. Olanrewaju, Jesujoba Oluwadara Alabi, and Shamsuddeen Hassan Muhammad. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. INTERSPEECH, 2022. doi: 10.48550/arXiv.2207.03546.

Jane Monaco. Weighted Sample, pp. 2043–2044. Springer New York, New York, NY, 2013. ISBN 978-1-4419-1005-9. doi: 10.1007/978-1-4419-1005-9 1082. URL https://doi.org/10.1007/978-1-4419-1005-9_1082.

Remy Muhire. How rwanda is making voice tech more open, Sep 2020. URL https://foundation.mozilla.org/en/blog/how-rwanda-making-voice-tech-more-open/.

Wilhelmina Nekoto, V. Marivate, T. Matsila, Timi E. Fasubaa, T. Kolawole, T. Fagbohungbe, S. Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo KABENAMUALU, Salomey Osei, Sackey Freshia, Andre Niyongabo Rubungo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, L. Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Z. Abbott, Iroro Orife, I. Ezeani, Idris Abdulkabir Dangana, H. Kamper, Hady ElSahar, Goodness Duru, Ghollah Kioko, Espoir Murhabazi, Elan Van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris C. Emezue, Bonaventure F. P. Dossou, Blessing K. Sibanda, B. Bassey, A. Olabiyi, A. Ramkilowan, A. Oktem, Adewale Akinfaderin, and A. Bashir. Participatory research for low-resourced machine translation: A case study in african languages. FINDINGS, 2020. doi: 10.18653/v1/2020.findings-emnlp.195.

Gerald Okey Nweya, Solomon Oluwole Akinola, Emeka Felix Onwuegbuzia, Samuel Obinna Ejinwa, Anita Adiboshi, Daniel Success Nwokwu, Ihunna Peter, and Amarachi Akudo Osuagwu. Replication data for igbo natural language processing tasks ii, 2022a. URL https://doi.org/10.7910/DVN/YB9FWK.

Gerald Okey Nweya, Akinola Solomon Oluwole, Emeka Felix Onwuegbuzia, Samuel Obinna Ejinwa, Anita Adiboshi, Daniel Success Nwokwu, Ihunna Peter, and Amarachi Akudo Osuagwu. Replication Data for Igbo Natural Language Processing Tasks I, 2022b. URL https://doi.org/10.7910/DVN/RXBNCZ.

Wuraola Fisayo Oyewusi, Sharon Ibejih, Soromfe Uzomah, Elizabeth Mawutin Joseph, Jon Cynthia, Folakunmi Ojemuyiwa, Benedicta Johnson-Onuigwe, Omolola Taiwo, Akintunde Akinpelumi, Olabisi Adesina, Ayodele Noutouglo, Adeola Adeleke Adeoba, Andrew Akoh, Chukwuemeka Nwachukwu, Opeyemi Agbabiaje, Itunu Falade, Olukemi Erhunmwunsee, Oluwatobiloba Dada, Olúwatóbi David OSIBELUWO, Ehis Akene, Udim Akpan, Moira Amadi-Emina, Jaiyeola Marquis, Michael Senapon Bojerenu, Gbolahan Olumade, Oluwagbemi Lesi, Timothy Ezeh, Oluwadamilola Oguntoyinbo, Tosan Mogbeyiteren, Felicia Oresanya, Samuel Chika, and Sodiq Akinjobi. TCNSpeech: A community-curated speech corpus for sermons. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=r_-PYcf4LZc.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. Librispeech: An asr corpus based on public domain audio books. 2015 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 5206–5210, 2015. doi: 10.1109/ICASSP.2015.7178964.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. Robust speech recognition via large-scale weak supervision. PREPRINT, 2022.

M. Rivière, Armand Joulin, Pierre-Emmanuel Mazar'e, and Emmanuel Dupoux. Unsupervised pretraining transfers well across languages. Icassp 2020 - 2020 Ieee International Conference On Acoustics, Speech And Signal Processing (icassp), 2020. doi: 10.1109/ICASSP40776.2020. 9054548.

Olga Russakovsky, Jia Deng, Hao Su, Jonathan Krause, Sanjeev Satheesh, Sean Ma, Zhiheng Huang, Andrej Karpathy, Aditya Khosla, Michael Bernstein, et al. Imagenet large scale visual recognition challenge. International journal of computer vision, 115:211–252, 2015.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurençon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris Emezue, Christopher Klamm, Colin Leong, Daniel van Strien, David Ifeoluwa Adelani, Dragomir Radev, Eduardo González Ponferrada, Efrat Levkovizh, Ethan Kim, Eyal Bar Natan, Francesco De Toni, Gérard Dupont, Germán Kruszewski, Giada Pistilli, Hady Elsahar, Hamza Benyamina, Hieu Tran, Ian Yu, Idris Abdulmumin, Isaac Johnson, Itziar Gonzalez-Dios, Javier de la Rosa, Jenny Chim, Jesse Dodge, Jian Zhu, Jonathan Chang, Jörg Frohberg, Joseph Tobing, Joydeep Bhattacharjee, Khalid Almubarak, Kimbo Chen, Kyle Lo, Leandro Von Werra, Leon Weber, Long Phan, Loubna Ben allal, Ludovic Tanguy, Manan Dey, Manuel Romero Muñoz, Maraim Masoud, María Grandury, Mario Šaško, Max Huang, Maximin Coavoux, Mayank Singh, Mike Tian-Jian Jiang, Minh Chien Vu, Mohammad A. Jauhar, Mustafa Ghaleb, Nishant Subramani, Nora Kassner, Nurulaqilla Khamis, Olivier Nguyen, Omar Espejel, Ona de Gibert, Paulo Villegas, Peter Henderson, Pierre Colombo, Priscilla Amuok, Quentin Lhoest, Rheza Harliman, Rishi Bommasani, Roberto Luis López, Rui Ribeiro, Salomey Osei, Sampo Pyysalo, Sebastian Nagel, Shamik Bose, Shamsuddeen Hassan Muhammad, Shanya Sharma, Shayne Longpre, Somaieh Nikpoor, Stanislav Silberberg, Suhas Pai, Sydney Zink, Tiago Timponi Torrent, Timo Schick, Tristan Thrush, Valentin Danchev, Vassilina Nikoulina, Veronika Laippala, Violette Lepercq, Vrinda Prabhu, Zaid Alyafeai, Zeerak Talat, Arun Raja, Benjamin Heinzerling, Chenglei Si, Davut Emre Taşar, Elizabeth Salesky, Sabrina J. Mielke, Wilson Y. Lee, Abheesht Sharma, Andrea Santilli, Antoine Chaffin, Arnaud Stiegler, Debajyoti Datta, Eliza Szczechla, Gunjan Chhablani, Han Wang, Harshit Pandey, Hendrik Strobelt, Jason Alan Fries, Jos Rozen, Leo Gao, Lintang Sutawika, M Saiful Bari, Maged S. Al-shaibani, Matteo Manica, Nihal Nayak, Ryan Teehan, Samuel Albanie, Sheng Shen, Srulik Ben-David, Stephen H. Bach, Taewoon Kim, Tali Bers, Thibault Fevry, Trishala Neeraj, Urmish Thakker, Vikas Raunak, Xiangru Tang, Zheng-Xin Yong, Zhiqing Sun, Shaked Brody, Yallow Uri, Hadar Tojarieh, Adam Roberts, Hyung Won Chung, Jaesung Tae, Jason Phang, Ofir Press, Conglong Li, Deepak Narayanan, Hatim Bourfoune, Jared Casper, Jeff Rasley, Max Ryabinin, Mayank Mishra, Minjia Zhang, Mohammad Shoeybi, Myriam Peyrounette, Nicolas Patry, Nouamane Tazi, Omar Sanseviero, Patrick von Platen, Pierre Cornette, Pierre François Lavallée, Rémi Lacroix, Samyam Rajbhandari, Sanchit Gandhi, Shaden Smith, Stéphane Requena, Suraj Patil, Tim Dettmers, Ahmed Baruwa, Amanpreet Singh, Anastasia Cheveleva, Anne-Laure Ligozat, Arjun Subramonian, Aurélie Névéol, Charles Lovering, Dan Garrette, Deepak Tunuguntla, Ehud Reiter, Ekaterina Taktasheva, Ekaterina Voloshina, Eli Bogdanov, Genta Indra Winata, Hailey Schoelkopf, Jan-Christoph Kalo, Jekaterina Novikova, Jessica Zosa Forde, Jordan Clive, Jungo Kasai, Ken Kawamura, Liam Hazan, Marine Carpuat, Miruna Clinciu, Najoung Kim, Newton Cheng, Oleg Serikov, Omer Antverg, Oskar van der Wal, Rui Zhang, Ruochen Zhang, Sebastian Gehrmann, Shachar Mirkin, Shani Pais, Tatiana Shavrina, Thomas Scialom, Tian Yun, Tomasz Limisiewicz, Verena Rieser, Vitaly Protasov, Vladislav Mikhailov, Yada Pruksachatkun, Yonatan Belinkov, Zachary Bamberger, Zdeněk Kasner, Alice Rueda, Amanda Pestana, Amir Feizpour, Ammar Khan, Amy Faranak, Ana Santos, Anthony Hevia, Antigona Unldreaj, Arash Aghagol, Arezoo Abdollahi, Aycha Tammour, Azadeh HajiHosseini, Bahareh Behroozi, Benjamin Ajibade, Bharat Saxena, Carlos Muñoz Ferrandis, Danish Contractor, David Lansky, Davis David, Douwe Kiela, Duong A. Nguyen, Edward Tan, Emi Baylor, Ezinwanne Ozoani, Fatima Mirza, Frankline Ononiwu, Habib Rezanejad, Hessie Jones, Indrani Bhattacharya, Irene Solaiman, Irina Sedenko, Isar Nejadgholi, Jesse Passmore, Josh Seltzer, Julio Bonis Sanz, Livia Dutra, Mairon Samagaio, Maraim Elbadri, Margot Mieskes, Marissa Gerchick, Martha Akinlolu, Michael McKenna, Mike Qiu, Muhammed Ghauri, Mykola Burynok, Nafis Abrar, Nazneen Rajani, Nour Elkott, Nour Fahmy, Olanrewaju Samuel, Ran An, Rasmus Kromann, Ryan Hao, Samira Alizadeh, Sarmad Shubber, Silas Wang, Sourav Roy, Sylvain Viguier, Thanh Le, Tobi Oyebade, Trieu Le, Yoyo Yang, Zach Nguyen, Abhinav Ramesh Kashyap, Alfredo Palasciano, Alison Callahan, Anima Shukla, Antonio Miranda-Escalada, Ayush Singh, Benjamin Beilharz, Bo Wang, Caio Brito, Chenxi Zhou, Chirag Jain, Chuxin Xu, Clémentine Fourrier, Daniel León Periñán, Daniel Molano, Dian Yu, Enrique Manjavacas, Fabio Barth, Florian Fuhrimann, Gabriel Altay, Giyaseddin Bayrak, Gully Burns, Helena U. Vrabec, Imane Bello, Ishani Dash, Jihyun Kang, John Giorgi, Jonas Golde, Jose David Posada, Karthik Rangasai Sivaraman, Lokesh Bulchandani, Lu Liu, Luisa Shinzato, Madeleine Hahn de Bykhovetz, Maiko Takeuchi, Marc Pàmies, Maria A Castillo, Marianna Nezhurina, Mario Sänger, Matthias Samwald, Michael Cullan, Michael Weinberg, Michiel De Wolf, Mina Mihaljcic, Minna Liu, Moritz Freidank, Myungsun Kang, Natasha Seelam, Nathan Dahlberg, Nicholas Michio Broad, Nikolaus Muellner, Pascale Fung, Patrick Haller, Ramya Chandrasekhar, Renata Eisenberg, Robert Martin, Rodrigo Canalli, Rosaline Su, Ruisi Su, Samuel Cahyawijaya, Samuele Garda, Shlok S Deshmukh, Shubhanshu Mishra, Sid Kiblawi, Simon Ott, Sinee Sang-aroonsiri, Srishti Kumar, Stefan Schweter, Sushil Bharati, Tanmay Laud, Théo Gigant, Tomoya Kainuma, Wojciech Kusa, Yanis Labrak, Yash Shailesh Bajaj, Yash Venkatraman, Yifan Xu, Yingxin Xu, Yu Xu, Zhe Tan, Zhongli Xie, Zifan Ye, Mathilde Bras, Younes Belkada, and Thomas Wolf. Bloom: A 176b-parameter open-access multilingual language model. BigScience Workshop, arXiv preprint arXiv: Arxiv-2211.05100, 2022.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. wav2vec: Unsupervised pre-training for speech recognition. arXiv preprint arXiv: Arxiv-1904.05862, 2019.

Tanja Schultz and Alex Waibel. Language-independent and language-adaptive acoustic modeling for speech recognition. Speech Communication, 35(1):31–51, 2001. ISSN 0167-6393. doi: https://doi.org/10.1016/S0167-6393(00)00094-7. URL https://www.sciencedirect.com/science/article/pii/S0167639300000947. MIST.

A. Stolcke, F. Grezl, Mei-Yuh Hwang, Xin Lei, N. Morgan, and D. Vergyri. Cross-domain and cross-language portability of acoustic features estimated by multilayer perceptrons. 2006 IEEE International Conference on Acoustics Speech and Signal Processing Proceedings, 1:I–I, 2006. doi: 10.1109/ICASSP.2006.1660022.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv: Arxiv-2207.04672, 2022.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. META, ai.

Digital Umuganda. Kinyarwanda dataset. URL https://digitalumuganda.com/dataset/.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. Representation learning with contrastive predictive coding. arXiv preprint arXiv: Arxiv-1807.03748, 2018.

Daniel van Niekerk, Charl van Heerden, Marelie Davel, Neil Kleynhans, Oddur Kjartansson, Martin Jansche, and Linne Ha. Rapid development of tts corpora for four south african languages. In Proc. Interspeech 2017, pp. 2178–2182, 2017. URL http://dx.doi.org/10.21437/Interspeech.2017-1139.

Dong Wang and Thomas Fang Zheng. Transfer learning for speech and language processing. 2015 Asia-Pacific Signal and Information Processing Association Annual Summit and Conference (APSIPA), pp. 1225–1237, 2015. doi: 10.1109/APSIPA.2015.7415532.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing. arXiv preprint arXiv: Arxiv-1910.03771, 2019.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. Transfer learning for low-resource neural machine translation. Conference On Empirical Methods In Natural Language Processing, 2016. doi: 10.18653/v1/D16-1163.

## A KIAMBATISHO

Uchambuzi wa usambazaji wa jinsia na tarakimu katika sampuli za sauti zilizorekodiwa: Katika vielelezo vifuatavyo, tunaonyesha usambazaji wake, kwa jinsia na tarakimu, katika lugha za Igbo, Oshiwambo na Rundi.

p15-01.png

Kielelezo cha 5: Usambazaji wa sampuli za sauti zilizorekodiwa kupitia tarakimu (ibo)

p16-01.png

Kielelezo 6: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (ibo)

p16-02.png

Kielelezo 7: Usambazaji wa sampuli za sauti zilizorekodiwa katika tarakimu (kua)

p16-03.png

Kielelezo 8: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (kua)

p17-01.png

Kielelezo 9: Usambazaji wa sampuli za sauti zilizorekodiwa katika tarakimu (yor)

p17-02.png

Kielelezo 10: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (yor)

p17-03.png

Kielelezo cha 11: Kugawanywa kwa sampuli za sauti zilizorekodiwa kupitia tarakimu (gax)

p18-01.png

Kielelezo 12: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (gax)

p18-02.png

Kielelezo 13: Usambazaji wa sampuli za sauti zilizorekodiwa kwenye tarakimu (sna)

p18-03.png

Kielelezo 14: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (sna)

p19-01.png

Kielelezo 15: Usambazaji wa sampuli za sauti zilizorekodiwa katika tarakimu (run)

p19-02.png

Kielelezo 16: Usambazaji wa sampuli za sauti zilizorekodiwa kulingana na jinsia (run)
