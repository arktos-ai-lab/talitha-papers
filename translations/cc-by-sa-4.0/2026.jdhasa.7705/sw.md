> Machine translation (sw) of "Archival ASR for African Broadcasting: Automatic Transcription of VOA African-Language Audio" by Ernst Augustus Petrus van Gassen, https://upjournals.up.ac.za/index.php/dhasa/article/view/7705, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ASR ya Hifadhi kwa Utangazaji wa Afrika: Unukuzi wa Otomatiki wa Sauti za Lugha za Afrika za VOA

Ernst Augustus Petrus van Gassen

**Taasisi**  
Ernst van Gassen  
Independent researcher at Arktos AI Lab  
The Netherlands  
[address removed]  
ORCID 0009-0000-0314-6441

## Muhtasari

eneo, Whisper, MMS

Sauti ya Amerika (VOA) ilirusha matangazo katika lugha za Kiafrika kwa zaidi ya miongo sita kupitia huduma maalumu za lugha: vyumba vya habari ambavyo kila kimoja kilitengeneza maudhui ya redio, televisheni na mtandao katika lugha moja. Kazi zake zenyewe ziko katika uwanja wa umma chini ya sheria ya Marekani (US), kwa sababu kazi za wafanyakazi wa serikali ya shirikisho ya Marekani hazilindwi na hakimiliki ya Marekani. Kufungwa kwa idara ya Afrika ya VOA mnamo Machi 2025 kumefunga hazina hiyo. Tunakusanya data kutoka huduma zote 16 za lugha za Afrika (Afaan Oromo, Amharic, Bambara, Kifaransa, Fulfulde, Hausa, Kinyarwanda na Kirundi, Lingala, Ndebele, Kireno, Sango, Shona, Kisomali, Kiswahili, Tigrinya, na Wolof), pamoja na Kikreoli cha Haiti. Tunanukuu lugha nane zinazofunikwa na modeli ya utambuzi wa usemi ya Whisper ya OpenAI kuwa matamko 364,815; Hausa (masaa 220.4) na Kireno (masaa 235.7) ni kubwa zaidi. Modeli ya Massively Multilingual Speech (MMS) ya Meta inafunika kila lugha ya huduma isipokuwa Ndebele, na tunaongeza transkripti za MMS za sampuli za sehemu 3,000 kwa Afaan Oromo, Tigrinya, Kinyarwanda, na Bambara. Sauti kwenye kurasa za kisasa za VOA hupakiwa kupitia JavaScript na hupinga zana za kawaida za kupakua; mfumo wa usimamizi wa maudhui ya urithi hurejesha mengi ya kile tunachohifadhi. Kwenye FLEURS (Uthibitisho wa Kujifunza kwa Mifano Michache ya Uwakilishi wa Kila Sauti), benchimaki ya sauti inayosomwa, MMS ina kiwango cha makosa ya maneno (WER) cha chini kuliko Whisper kwa lugha sita zote ambapo zote mbili zinafanya kazi, 14.0 hadi 44.3% dhidi ya 35.2 hadi 157.9% kwa Whisper large-v3, na inafikia 38.9% kwenye Wolof na 63.9% kwenye Afaan Oromo. Uboreshaji wa Whisper-small kwenye sauti ya masomo ya uwanja wa umma hupunguza WER yake kwa mbili kati ya lugha nne lakini haifiki large-v3. Kwenye hazina yenyewe, ubora wa transkripti unafuata ufikivu wa kila lugha katika modeli ya msingi. Tunatoa sauti, metadata ya asili, transkripti na viwango vya ubora kwa kila lugha, na msimbo wa pipeline.

## Maneno Muhimu

utambuzi wa usemi, lugha za Afrika, uhifadhi wa nyaraka za kihistoria, Sauti ya Amerika, umma

## 1 Utangulizi

Sauti ya Amerika (VOA) ilianzishwa mwaka 1942 na wakati wa kilele chake ilirusha matangazo katika lugha 49 (USAGM, n.d.). VOA ilipanga maudhui haya kwa huduma ya lugha: chumba cha habari kinachotengeneza maudhui ya redio, televisheni, na wavuti katika lugha moja kwa umma mmoja. Kufikia Agosti 2024 kulikuwa na huduma 16 za lugha za Kiafrika. Zilifunika Afaan Oromo, Kiamhari, Bambara, Kifaransa (kwa Afrika), Fulfulde, Kihauza, Kinyarwanda na Kirundi (huduma moja ya pamoja), Lingala, Ndebele, Kireno (kwa Afrika), Sango, Shona, Kisomali, Kiswahili, Tigrinya, na Wolof. Makala hii inachunguza rekodi za sauti na video na kurasa za makala ambazo huduma hizi zilichapisha kwenye tovuti za VOA, ambazo tulizipata kwa kutafuta. Wafanyakazi wa VOA ni wafanyakazi wa serikali ya shirikisho ya Marekani (US). Chini ya 17 U.S.C. § 105, kazi ambazo wafanyakazi wa serikali ya shirikisho ya Marekani hufanya kama sehemu ya wajibu wao hazilindwa na hakimiliki ya Marekani, kwa hivyo ziko katika uwanja wa umma: mtu yeyote anaweza kuzinakili na kuzitumia tena. Kwa nyenzo za VOA yenyewe, ni msingi imara na wazi zaidi wa matumizi tena kuliko lebo za leseni za Creative Commons (CC) ambazo wakusanyaji wa upande wa tatu wakati mwingine huweka kwenye maudhui ya VOA (angalia van Gassen, 2026a).

Katika Machi 2025, idara ya Afrika ilifungwa, na hakuna mtu sasa anayehifadhi hazina inayobaki mtandaoni. Ingawa ina hali wazi chini ya sheria za Marekani, imepata matumizi machache kama rasilimali ya usemi: hakuna unukuzi unaopo, sauti zimesambazwa kwenye kurasa elfu za makala, na ubora wa utambuzi wa usemi wa kiotomatiki (ASR) unatofautiana sana kulingana na lugha.

Tunatoa michango minne. Kwanza, tunakusanya hazina hiyo: tunatambaa huduma zote 16 za lugha za Afrika pamoja na Kikreoli cha Haiti, ikiwa ni pamoja na kurasa za mfumo wa zamani wa usimamizi wa maudhui (CMS) uliotoa makala za VOA kutoka takriban 2005 hadi 2016, na kurekodi asili ya kila faili. Pili, tunachanganua akustiki kwa kutumia uwiano wa ishara kwa kelele (SNR), sehemu ya hotuba, na muda, ambayo huweka matarajia halisi kwa unukuzi. Tatu, tunafanya unukuzi wa lugha nane zinazofunikwa na mfano wa utambuzi wa usemi wa Whisper wa OpenAI, tunaongeza sampuli kutoka kwa mfano wa Massively Multilingual Speech (MMS) wa Meta kwa lugha nne ambazo Whisper haizifuniki, na tunalinganisha hali nne za mfano kwenye FLEURS, benchimaki ya Few-shot Learning Evaluation of Universal Representations of Speech, ambayo inatoa unukuzi uliothibitishwa na binadamu wa sentensi za habari zilizosomwa. Hali moja ni Whisper-small iliyofanywa fine-tuning kwenye AfriBase-Speech (van Gassen, 2026b), korasi ya sauti za masomo ya serikali ya Marekani zilizopo katika uwanja wa umma kwa lugha za Afrika, iliyokubaliwa katika mkutano wa Digital Humanities Association of Southern Africa (DHASA) 2026. Nne, tunatoa sauti, metadata, unukuzi, na msimbo wa mfumo wa usindikaji.

Tunaripoti viwango vya makosa kama kiwango cha makosa ya maneno (WER): idadi ya kubadilishwa, kufutwa, na kuongezwa kwa maneno inayohitajika kubadilisha matokeo ya mfumo kuwa marejeleo, ikigawanywa kwa idadi ya maneno ya marejeleo. Kwa sababu kuongezwa kunahesabiwa, WER inaweza kuzidi 100% wakati mfumo unatengeneza maneno mengi yasiyo sahihi kuliko yaliyomo kwenye marejeleo.

Mwonekano wetu ni uhifadhi: unukuzi wa kiotomatiki usio kamili wa hazina iliyofungwa ni muhimu zaidi kuliko kutokuwa na yoyote, ikizingatiwa kuwa hali za kushindwa zimeandikwa kwa kila lugha.

Sehemu nyingine ya makala imepangwa kama ifuatavyo. Sehemu ya 2 inaangalia kazi zinazohusiana. Sehemu ya 3 inaelezea jinsi hifadhidata ilivyokusanywa na kugawanywa na kutoa takwimu zake. Sehemu ya 4 inaonyesha hali za unukuzi, matokeo ya FLEURS, na ubora wa unukuzi wa hazina. Sehemu ya 5 inaelezea hali ya hazina baada ya kufungwa kwa 2025, Sehemu ya 6 uchapishaji wa data, na Sehemu ya 7 hitimisho, ikifuatiwa na mapungufu. Kiambatisho A kinatoa takwimu za awali za akustiki, na Kiambatisho B kinatoa takwimu za usafi wa hati na mifano ya unukuzi.

## 2 Usuli na Kazi Zinazohusiana

## 2.1 VOA kama rasilimali ya lugha

VOA imetumika hasa katika usindikaji wa lugha asilia (NLP) kama rasilimali ya maandishi. Mradi wa Multilingual Open Text ulikusanya zaidi ya makala za habari za VOA milioni 2.8 katika lugha 44 (Palen-Michel et al., 2022), zilizotolewa chini ya leseni ya Creative Commons Attribution 4.0 (CC BY 4.0), ambayo inaruhusu matumio tena ikiwa mwandishi ametajwa, ingawa nyenzo za chanzo ziko katika uga wa umma. Masharti ya matumizi ya VOA yanataja kuwa "maandishi yote, sauti na nyenzo za video zilizotengenezwa pekee na Voice of America ziko katika uga wa umma," na kutojumlisha nyenzo za wakala wa habari zilizopewa leseni na nyenzo za upande wa tatu. Hatujui utafiti wowote wa kimfumo wa ASR wa sauti za VOA za lugha za Kiafrika uliofanywa awali.

## 2.2 Hifadhi za redio na matangazo kwa ajili ya ASR

Hifadhi za matangazo ni chanzo kilichothibitishwa cha data ya hotuba ambapo hotuba iliyosomwa au iliyokusanywa na umma ni haba. RadioTalk ilinukuu redio ya mazungumzo ya Marekani kwa kiwango kikubwa kwa kutumia mtambuzi wa kawaida (Beeferman et al., 2019). Kwa lugha za Kiafrika, Saeb et al. (2017) walijenga mifumo ya kugundua maneno muhimu katika redio za jamii za Uganda kwa ajili ya ufuatiliaji wa kibinadamu na takwimu chache zilizoandikwa. Doumbouya et al. (2021) walitumia nyaraka za redio za Afrika Magharibi kuweka msingi wa mifumo ya sauti kwa lugha za Maninka, Pular, na Susu. Kimanuka et al. (2023) walitoa masaa 741 ya redio ya Kongo isiyo na lebo; mafunzo ya awali juu yake yalipunguza WER ya Lingala kutoka 13.3% kwa msingi wa mtandao wa neva wa kuchelewa kwa muda hadi 6.81%. Hata hivyo, korasi hiyo haiwezi tena kujengwa upya kutoka kwa vyanzo vyake: video 402 kati ya vyanzo vyake 405 havipo tena mtandaoni (van Gassen, 2026a). Rasilimali za awali pia ziliundwa kwa lugha tunazochunguza: Gauthier et al. (2016) walikusanya data na kujenga vitambuzi vya usemi kwa Kiswahili, Kihauza, Kiamhari, na Wolof, kutoka kwa hotuba zilizokusanywa badala ya kumbukumbu za matangazo. Kazi yetu inatofautiana katika chanzo chake na lengo lake. Sauti ya VOA ni mali ya umma chini ya sheria ya Marekani, hivyo inaweza kusambazwa tena na pia kutumika huko. Tunanukuu hifadhi hiyo kwa ajili ya uhifadhi na utafutaji badala ya kufunza mtambuzi mmoja.

## 2.3 ASR ya lugha nyingi kwa lugha za Afrika

Whisper (Radford et al., 2023) inashughulikia lugha 99, miongoni mwao Kiamhari, Kihauza, Kilingala, Kishona, Kisomali, Kiswahili, na Kiyoruba, lakini data zoezi zake kwa hizi ni nyembamba. MMS hupanua utambuzi hadi lugha zaidi ya 1,100 kwa mfano ulioshirikishwa na adapta ndogo za lugha (Pratap et al., 2024); data yake ya mafunzo inajumuisha mgawanyiko wa mafunzo ya FLEURS. Vigezo vya usemi uliosomwa kama vile FLEURS (Conneau et al., 2023), yenye takriban masaa 12 kwa kila lugha, na korasi zilizokusanywa na umma kama vile Common Voice (Ardila et al., 2020) ni seti za kawaida za tathmini na mafunzo. Kazi za awali za korasi kwa lugha binafsi, kama vile korasi ya usemi uliosomwa ya Amharic ya Abate et al. (2005), zilitokea kabla ya mifano hii. Koenecke et al. (2024) wanaonyesha kuwa Whisper wakati mwingine hubuni maandishi yasiyo na msingi katika sauti; tunaona kushindwa huko kwenye hazina (Sehemu 4.3). Karibu hivi karibuni, Nahabwe et al. (2026) waliboresha Whisper, XLS-R, MMS, na W2v-BERT kwa masaa 1 hadi 400 ya data kwa lugha 13 za Afrika; wanaripoti kwamba MMS na W2v-BERT zina ufanisi zaidi wa data katika viwango vya chini sana vya rasilimali na Whisper hufanya vizuri katika viwango vya kati vya rasilimali. Ulinganisho wetu wa FLEURS wa zero-shot unalingana na faida ya MMS ambapo data ndogo za lugha maalum zipo, lakini hatuboreshi MMS. van Gassen (2026b), iliyokubaliwa katika mkutano huu, inakusanya na kuwasilisha sauti za masomo za serikali ya Marekani zilizo katika uwanja wa umma kwa lugha za Afrika. Tunatumia mifano iliyoboreshwa kutoka kwenye kazi hiyo kama hali moja ya tathmini.

p03-01.png

Jedwali 1: Huduma 17 zilizochunguzwa. "FLEURS" inatoa nambari ya seti ya majaribio pale ambapo ipo; "Whisper" na "MMS" zinaonyesha upatikanaji wa lugha katika Whisper na katika MMS (adapta za mms-1b-all). Safu zinaanzia lugha zinazopatikana katika Whisper hadi nyingine. ∗Imechapishwa ndani ya tovuti ya Kifaransa kwa Afrika, voaafrique.com, bila kuwa na kikoa maalum.

## 3 Ukusanyaji wa kumbukumbu

Mfumo wa utendaji (Kielelezo 1) unaanza kutoka kwa anwani za wavuti (mahali pa rasilimali sanifu, URLs) na vitambulisho vya nambari (IDs) vya makala za VOA. Jedwali 1 linaorodhesha huduma 17 tunazozitambaa, pamoja na misimbo yao ya lugha ya ISO 639-3 (misimbo ya herufi tatu ya Shirika la Kimataifa la Viwango), na kama Whisper na MMS zinajumuisha kila lugha. Whisper inajumuisha tisa. MMS inajumuisha zote isipokuwa Ndebele, ambayo inafanya Ndebele kuwa huduma pekee yenye sauti ambayo hakuna mfumo tuliojaribu unaweza kunukuu.

## 3.1 Kutafuta sauti

Huduma kila moja inachapisha sitemap.xml index inayoorodhesha URL za makala. Tunakusanya URL zote za makala kutoka humo, tunazipanga mpya kwanza, na tunajaribu kupakua midia iliyopachikwa kutoka kwenye kila ukurasa, kwanza kupitia kiungo cha moja kwa moja cha midia katika chanzo cha ukurasa na vinginevyo kwa kutumia mpakuzi yt-dlp. Maandishi ya makala huhifadhiwa iwe audio imepatikana au la.

Katika kurasa za VOA za kisasa (ID za makala zaidi ya milioni sita, kutoka takriban 2018), sauti huingizwa na JavaScript baada ya kurasa kupakia. Chanzo cha lugha ya alama ya hypertext (HTML) ambacho crawler hupokea kina elementi tupu ya sauti tu yenye src="about:blank", na yt-dlp kisha hurudisha faili la nafasi la kimya la sekunde 100.1. Lango la ubora hukataa faili yoyote yenye sauti ya chini kuliko -40 desibeli ikilinganishwa na kiwango kamili (dBFS) au yenye muda wa sekunde 100.1 ± 0.5. Baada ya lango hili, kurasa za makala za kisasa hazitoi sauti inayoweza kutumika kwa huduma yoyote tuliyopima. Huduma ya Kiswahili huweka mtiririko wa moja kwa moja wa redio badala ya vipande vya kila makala, ambavyo havitoi chochote kinachoweza kuhifadhiwa pia.

Sauti tunayopata tena inatokana hasa na editorials.voa.gov, CMS ya zamani, ambayo hutoa kurasa kutoka takriban 2005 hadi 2016 na viungo rahisi kwa faili za sauti za MP3 na video za MP4. Tunafikia hilo kwa kuchunguza nambari za makala kwa mfuatano. Nafasi hii ya ID inashirikiwa na kila huduma ya VOA ulimwenguni pote, kutia ndani Kiarabu, Ki-Urdu, na Kiajemi. Kila ukurasa kwa hiyo hupitia lango la lugha: sifa yake ya HTML lang lazima ifanane na huduma ya lengo, na ukurasa ambao lugha yake haiwezi kuthibitishwa unakataliwa. Kuunganisha uchunguzi wa zamani na orodha ya sitemap, ikiwa na kikomo cha makala 4,000 zinazowezekana kwa kila huduma, inapata sauti nyingi zaidi kuliko chanzo chochote pekee.

## 3.2 Ugawaji na takwimu za hazina

Faili zilizopakuliwa zinatengwa katika vipande vya urefu wa tamko wakati wa mapumziko. Vipande vifupi vya makala vinatengwa katika utulivu wa angalau milisekunde 600 chini ya −40 dBFS, na kipengele kinabaki ikiwa kinadumu sekunde 1 hadi 30, kina SNR ya angalau desibeli 6 (dB), na ni hasa mazungumzo. SNR inakadiriwa kutoka nishati ya fremu, ikilinganisha robo ya fremu za milisekunde 20 zenye sauti kubwa zaidi na robo yenye utulivu zaidi. Rekodi kamili za matangazo mara chache hupumzika kwa muda mrefu, kwa hivyo kwao tunagawanya katika kimya cha millisekunde 200 chini ya −38 dBFS na kuondoa kiwango cha chini cha SNR; hotuba inayoendelea hutoa makadirio ya chini ya SNR hata wakati wa kurekodi ni safi (Kiambatisho A).

p04-01.png

Picha 1: Mtiririko wa kumbukumbu, kutoka kwa URL za makala za VOA hadi maandishi yaliyochapishwa. Kila hatua inarekodi uamuzi wake kwa faili katika metadata ya asili.

Kihausa, Kireno, na Kikreoli cha Haiti zinaongoza (Jedwali 2). Masafa ya Kitambulisho cha CMS cha urithi karibu na milioni 3.8 hadi 4.5 yana maudhui mengi ya Kihausa, na huduma za Kireno na Kikreoli cha Haiti ni kubwa. Kiswahili, Kiamhari, Kisomali, Kishona, na Lingala hutoa visehemu vichache licha ya maelfu ya faili, kwa sababu nyingi za faili zao ni matangazo marefu yanayoendelea. Mirekodi hiyo ina mapumziko machache safi na ukimya kidogo, kwa hiyo sehemu chache zinapita kwenye vichujio vya sehemu. Kiambatisho A hutoa thamani za kati kwa kila lugha kutoka kwenye upitishaji wa awali wa uchanganuzi. Kifaransa hakikupata sauti mpya inayoweza kugawanywa, kwa sababu kurasa zake zilizochaguliwa zilirudia kurasa za Wolof, Sango, na Fulfulde za kikoa hicho hicho au zilianguka katika eneo la JavaScript.

Kwa Afaan Oromo, Tigrinya, Kinyarwanda/Kirundi, na Bambara, utafutaji kamili ulihifadhi kurasa za makala 2,701, 2,374, 2,076, na 3,640. Uchunguzi wa pili, uliokuwa na kikomo cha faili 120 za vyombo vya habari kwa kila huduma, ulipata sauti inayoweza kupakuliwa kwenye asilimia 40 hadi 59 ya kurasa zilizochunguzwa (faili 120 kutoka kurasa 203 hadi 303), na tukagawanya faili hizo kwa kutumia mipangilio ya matangazo.

## 4 Unukuzi na Tathmini

## 4.1 Hali

Hakuna unukuzi wa binadamu wa sauti za VOA, kwa hivyo hatuwezi kupima WER kwenye hazina hiyo moja kwa moja. Tunapima kwenye sehemu ya majaribio ya FLEURS (Conneau et al., 2023), ambayo inatoa unukuzi uliothibitishwa na binadamu wa sentensi za habari zilizosomwa, na kutumia matokeo kama mbadala. Lugha nne zilizonukuliwa (Lingala, Hausa, Kiswahili, Kiamhari) zina seti ya majaribio ya FLEURS na mifano iliyofanywa fine-tuning kutoka kwenye makala ambatani. Kisomali na Kishona vina seti za majaribio za FLEURS lakini hakuna mfano uliofanywa fine-tuning. FLEURS haina seti ya majaribio ya Kikreoli cha Haiti au Kireno cha Afrika. Wolof na Afaan Oromo vina seti za majaribio za FLEURS lakini hakuna ufikivu wa Whisper.

Small zero-shot ni Whisper-small (vigezo milioni 244) iliyotumika bila uboreshaji. Small fine-tuned ni Whisper-small iliyofanywa fine-tuning kwa epoch 10 kwenye sauti ya masomo ya AfriBase-Speech (van Gassen, 2026b). Matoleo haya ya modeli yaliyohifadhiwa (checkpoints) yalifundishwa kwenye sauti za masomo zilizogawanywa katika mapumziko, na unukuzi wa Whisper large-v3 kama lebo za mafunzo. Mifumo ya mwisho ya makala ambatani pia huondoa usemi wa mwalimu kwa Kiingereza kabla ya mafunzo; unukuzi wa hapa ulifanywa kabla ya hatua hiyo. Large-v3 zero-shot ni Whisper large-v3 (vigezo bilioni 1.55) bila uboreshaji. Kila hali ya Whisper inatengeneza nukuu kwa kutumia lugha lengwa iliyowekwa mapema badala ya kutambuliwa kiotomatiki. MMS ni mms-1b-all (vigezo bilioni 1), mfumo wa connectionist temporal classification, na adapta ya lugha lengwa iliyopakiwa na usimbuaji wa pupa bila mfumo wa lugha. Zote nne zimepimwa kwa usawazishaji wa maandishi sawa (kubadili kuwa herufi ndogo, kuondoa alama ya uakifishaji, kufunga nafasi nyeupe). Kwa unukuu wa hazina, tumetumia mfumo wa Whisper ulioboreshwa ambapo ulipo na large-v3 vinginevyo; kwa Afaan Oromo, Tigrinya, Kinyarwanda, na Bambara tunanukuu sampuli nasibu ya sehemu 3,000 kwa lugha (masaa 2.4 hadi 2.9) na MMS.

p04-02.png

Jedwali 2: Takwimu za hazina, katika mpangilio wa Jedwali 1. "Faili" inahesabu faili za sauti na video zilizopakuliwa. Vipande na masaa vinatolewa ambapo ugawaji ulifanywa; Ndebele iligawanywa lakini haiwezi kunukuliwa. "Maandishi pekee": kurasa zote zinazowezekana zilikuwa na sauti inayopakiwa na JavaScript. bKurasa za makala zilizohifadhiwa na utambazaji kamili; sehemu yenye sauti haikupimwa. cUtambazaji wa pili, uliopunguzwa hadi faili 120 za midia kwa kila huduma. a Vipande 33 kutoka kwa faili tatu za chanzo zilizohusishwa vibaya havikutolewa (Sehemu 4.3).

p05-01.png

Jedwali 3: WER (%) kwenye sehemu ya mtihani ya FLEURS, kwa mpangilio wa Jedwali 1. Chini ni bora; thamani zaidi ya 100% zinamaanisha kuwa matokeo yana makosa mengi kuliko idadi ya maneno katika marejeo. Kisomali na Kishona havina modeli iliyoboreshwa; Wolof na Afaan Oromo hazijafunikwa na Whisper. Sehemu ya mtihani ya Afaan Oromo ina matamko 41 tu.

## 4.2 Matokeo

Uboreshaji wa Whisper-small kwenye sauti za masomo hupunguza WER yake kwa Lingala (kutoka 89.9% hadi 78.2%) na Kiswahili (kutoka 73.2% hadi 52.1%), huku ikiacha Kihausa kimebadilika kidogo sana, na kuongeza WER ya Kiamhari kwa kiasi kikubwa (Jedwali 3). Dhidi ya large-v3 kubwa zaidi ya sifuri-shot, modeli ndogo iliyoboreshwa ni mbaya kwa kila lugha. Tofauti ni pana zaidi kwa Kiswahili, ambapo large-v3 tayari ni imara kwa kiasi kikubwa (35.2%). Saa chache za sauti ya masomo hupunguza umbali kati ya modeli ndogo na modeli kubwa, lakini haufungi.

MMS ina WER ya chini zaidi kati ya mifumo minne kwa lugha yoyote yenye matokeo ya Whisper, kwa tofauti kubwa: 14.7% dhidi ya 72.0% kwa large-v3 kwenye Lingala, 25.1% dhidi ya 86.2% kwenye Kihausa, na 28.0% dhidi ya 157.9% kwenye Kiamhari. Sehemu ya faida hii ni ya uwanja, kwani MMS ilifunzwa kwa mgawanyiko wa mafunzo ya FLEURS na mifumo ya Whisper haikufanywa hivyo. Tofauti kubwa kama hii haiwezi kutokana na uwanja pekee: kwa Kiamhari na Shona, WER ya Whisper inazidi 100%, wakati MMS inabaki chini ya 30%. Kwa mtumiaji anayechagua mfumo kwa hazina hii, MMS ni chaguo bora zaidi kwa lugha yoyote ya huduma inayofunikwa.

Miongoni mwa hali za Whisper, Kiamhari ni tofauti katika pande zote mbili. WER yake ya large-v3 ni juu ya 100% hata kabla ya uboreshaji, hivyo lebo za mafunzo ambazo large-v3 ilizalisha kwa ajili ya modeli iliyoboreshwa zenyewe zina makosa mengi. Modeli ndogo inajifunza kutolea mfululizo wa silabi za Ge'ez ambazo zinaonekana zinazowezekana lakini hazilingani na sauti. Hali ya usimbuaji haielezei matokeo ya Kiamhari. Kwa kutambua lugha kwa otomatiki, large-v3 inapata alama 140.7% badala ya 157.9% kwenye FLEURS, lakini kwenye sauti ya somo inaandika 98.5% ya lebo za Kiamhari kwa herufi za Kiarabu badala ya herufi za Ge'ez (Kiambatisho B).

p05-02.png

Jedwali 4: Ubora usio na marejeleo wa unukuzi wa hifadhi (%). "Inalingana": GlotLID inaweka unukuzi katika lugha lengwa. "Tofauti": sehemu ya unukuzi wa lugha ambazo ni za kipekee. "small-ft": Whisper-small iliyoboreshwa kwenye sauti ya somo. aGlotLID inarudisha maandishi ya Kiethiopia yasiyobainika kwa yote 122. bAsilimia 10.5 zaidi zimebainishwa kama Kirundi, ambayo huduma pia ilisambaza.

## 4.3 Ubora wa transkripti kwenye hazina

FLEURS ni hotuba iliyosomwa, kwa hivyo tunapima pia unukuzi ambao mfumo wa usindikaji ulitengeneza kwa ajili ya hazina yenyewe, bila marejeleo (Jedwali 4). Kwa kila nakala tunarekodi iwapo kitambulishi cha lugha ya matini ya GlotLID (Kargaran et al., 2023) kinaipa lugha ya lengo, na kwa kila lugha sehemu ya nakala tofauti, ambayo hupungua wakati mfano unarudia matokeo ya kudumu. Ulinganisho wa lugha unaonyesha kuwa matokeo ni maandishi katika lugha sahihi, sio kwamba yanalingana na sauti. Ni ishara dhaifu kwa MMS, ambayo adapta zake zinaweza kutuma tu herufi za lugha lengwa.

Ubora unafuata kufunika kwa kila lugha na mfumo wa msingi, sio hali ya uboreshaji. Unukuzi wa Whisper-small wa Kihausa na Kilingala uko katika lugha lengwa kwa asilimia 27.4 na 20.9 tu, na mara nyingi unaundwa na mifuatano yenye muundo wa sauti unaowezekana lakini si maneno halisi. Kiswahili daima kinalingana, lakini asilimia 5.2 tu ya unukuzi wake ni tofauti: mfano huu unaanguka katika mizunguko ya kurudia sentensi juu ya muziki au utambulisho wa kituo, licha ya kikwazo cha usimbuaji dhidi ya mpangilio wa maneno matatu uliorudiwa. Katika lugha zilizonukuliwa na large-v3, Kikreoli cha Haiti na Kireno hutoa maandishi yenye mtiririko na yanayohusiana na mada. Kisomali na Kishona havifanyi hivyo. Kila sehemu ya Kisomali inasoma "Altyazı M.K." (Kituruki cha "Maneno ya chini M.K."), na matokeo ya Kishona yanaundwa na tamati za video kama "Thank you for watching!" na "Shabbat shalom.", au mizunguko mirefu ya herufi kutoka katika hati zisizohusiana. Hivi ni vitu vilivyotokana na data za mafunzo za Whisper, muundo wa halusinesheni ulioelezewa na Koenecke et al. (2024). Sampuli zote mbili ni ndogo (sehemu 24 na 29). Sampuli za MMS zinalingana na lugha lengwa katika asilimia 74.6 hadi 88.1 ya kesi, na asilimia 95.3 hadi 99.6 ni tofauti. Kiambatisho B inarudia mifano.

Lango la lugha linafanya kazi katika kiwango cha ukurasa, na nafasi ya kitambulisho cha urithi inayoshiriki inaruhusu kurasa kutoka huduma nyingine kupita mara kwa mara. Uchunguzi wa sehemu za Hausa za zamani zaidi uligundua faili tatu za chanzo ambazo large-v3 inanukuu sauti yake kama Kituruki chenye ufasaha. Tunazuia sehemu zao 33 kutoka kwa toleo.

Tunaupa unukuzi uliotolewa alama za ubora, kulingana na hilo. Kikreoli cha Haiti na Kireno vinatumika kama maandishi ya karibu ya utafutaji. Kihauza, Kilingala, Kiswahili, na Kiamhari ni faharasa zenye makosa mengi kwa ajili ya uchunguzi. Kisomali na Kishona havina habari kuhusu sauti na vinatolewa tu ili rekodi iwe kamili. Sampuli za MMS kwa Afaan Oromo, Tigrinya, Kinyarwanda, na Bambara ni maandishi ya takriban ambayo usahihi wake haujapimwa isipokuwa kwa Afaan Oromo, ambapo kigezo mbadala cha FLEURS ni 63.9% WER.

Wolof, Sango, na Fulfulde zilichapishwa ndani ya tovuti ya Kifaransa kwa Afrika, ambayo kurasa zake zote zinatangaza Kifaransa kama lugha yao. Utambuzi wa lugha ya maandishi haukupata Wolof katika sampuli ya nasibu ya kurasa 197 za makala kutoka kwenye tovuti hiyo, kwa hivyo hatuwezi kuthibitisha kuwa nyenzo za Wolof zimebaki katika hazina ya mtandaoni, na hatuinukuu.

## 5 Hifadhi ya VOA kama Rasilimali ya Uhifadhi

Tarehe 14 Machi 2025, Amri ya Utendaji 14238 iliamuru kwamba kazi zisizotakiwa na sheria za mashirika saba, ikiwemo shirika mama la VOA, Shirika la Marekani la Vyombo vya Habari vya Kimataifa, zipunguzwe hadi kiwango cha chini kinachohitajika na sheria (Amri ya Utendaji 14238, 2025). Kitengo cha Afrika cha VOA kiliacha kutangaza na kuchapisha mtandaoni muda mfupi baadaye, ikiwa ni pamoja na huduma ya Fulfulde iliyoanzishwa miezi saba tu kabla. Hifadhi ya nyaraka sasa imefungwa: hakuna maudhui mapya yatakayotengenezwa, na yaliyobaki kwenye mtandao hayana timu yenye ufadhili nyuma yake.

Kwanza, maudhui hufutwa: hata wakati VOA ilikuwa inafanya kazi, ingizo la sitemap mara nyingi zilirudisha makosa ndani ya siku chache baada ya uchapishaji, na hakuna mtu sasa anayebaki kushuhudia au kugusia uondoshaji. Pili, majina ya kikoa yanaweza kupotea, kwa sababu miundombinu ya mtandao wa serikali iliyolala haina matengenezo ya uhakika. Tatu, maandishi ya makala, rekodi pekee iliyoandikwa inayoambatana na sauti, hupotea pamoja na kurasa. Kwa hiyo, mfumo wetu wa usindikaji unakusanya sauti na metadata ya makala katika hatua moja, na unaweza kutumika tena kwenye uwekaji katika mfumo wa kidijitali wowote uliofanywa baadaye wa hazina ya kabla ya 2005, ambayo inarudi nyuma kwa miaka mingi zaidi kuliko inavyoonyeshwa kwenye mtandao. Bila maudhui mapya ya kufuatilia, ukusanyaji wa kimfumo ni uokoaji wa wakati mmoja, jambo linalofanya kuukamilisha kuwa la dharura zaidi.

## 6 Kutolewa

Tunatoa vipande vya sauti kwa kila lugha pamoja na metadata ya asili katika muundo wa Mistari ya JSON (JSONL) (URL ya chanzo, kitambulisho cha makala, lugha ya ukurasa iliyothibitishwa, wakati wa kipande, SNR), unukuzi wenye viwango vya ubora vya Sehemu 4.3 (rekodi zote zinataja mfano ulioizalisha), na msimbo wa utambazaji, ugawaji, unukuzi, na tathmini. Tabaka mbili zinatofautishwa. Sauti ya chanzo iko katika eneo la umma chini ya sheria ya Marekani (17 U.S.C. § 105). Seti ya data iliyokusanywa, yaani, ugawaji, metadata, unukuzi, na viwango vya ubora, ni kazi yetu na inatolewa chini ya leseni ya Creative Commons Attribution 4.0 (CC BY 4.0), hivyo sharti lake pekee ni kutoa sifa. Sauti na nakala zitahifadhiwa kwenye HuggingFace, jukwaa la kuhifadhi data na mifano, pamoja na AfriBase-Speech corpus. Msimbo wa programu umetolewa kivyake chini ya leseni ya MIT, leseni ya programu, kwenye https://github.com/arktos-ai-lab/afribase-speech-pipeline.

## 7 Hitimisho

Tulitambaa huduma zote 16 za lugha za Afrika za VOA pamoja na Kikreoli cha Haiti na tukanukuu lugha nane zinazofunikwa na Whisper, tukizalisha matamko 364,815, na tukaongeza sampuli za MMS kwa huduma nne ambazo Whisper haizifuniki. Kihauza na Kireno zinachukua sehemu kubwa ya kiasi, na CMS ya zamani, si kurasa za kisasa zinazoendeshwa na JavaScript, ndio inayofanya hazina hiyo iweze kupatikana tena. Kwenye FLEURS, MMS inafanya vizuri zaidi kuliko hali yoyote ya Whisper kwa lugha sita zote ambapo zote mbili zinafanya kazi. Uboreshaji wa Whisper-small kwenye sauti ya masomo iliyo katika uwanja wa umma huboresha utendaji wake kwa lugha mbili kati ya nne, lakini huifanya iwe nyuma ya large-v3 katika hali ya zero-shot kwa lugha zote nne. Kwenye hifadhi hiyo, umuhimu wa unukuzi hutegemea kama modeli ya msingi inafunika lugha. Hatua mbili zinafuata: kunukuu tena huduma zinazofunikwa na Whisper kwa kutumia MMS, na kutathmini moja kwa moja kwenye sampuli ya sauti ya VOA iliyonukuliwa na binadamu. Hazina ya VOA Afrika haitakua tena, jambo ambalo linafanya kukusanya kile ambacho bado kipo mtandaoni kuwa kazi yenye muda wenye kikomo kwa jamii ya NLP ya Afrika.

## Mapungufu

Ubora wa unukuzi ni wa chini kwa lugha sita kati ya nane. Ni Krioli za Haiti na Kireno tu zinazotokeza matokeo yenye ufasaha. Unukuzi wa Kihausa, Kilingala, Kiswahili, na Kiamhari ni wenye kelele, na unukuzi wa Kisomali na Kishona ni matokeo bandia yatokanayo na data za mafunzo. Unukuzi huu ulitengenezwa na Whisper na haujatengenezwa upya na MMS, licha ya MMS kuwa na viwango vya chini vya makosa kwenye FLEURS.

Ufunikaji wa MMS ni wa sampuli tu. Kwa Afaan Oromo, Tigrinya, Kinyarwanda, na Bambara, tunanukuu vipande 3,000 kila moja kutoka kwa utambazaji uliowekewa kikomo cha faili 120, sio huduma kamili. Uzito wa modeli ya mms-1b-all unatolewa chini ya leseni ya Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0), ambayo hairuhusu matumizi ya biashara; hii ni leseni kwenye faili za modeli, sio kwenye sauti. Haijulikani kama inahusu pia unukuzi ambao modeli ilizalisha, na hatuliamui. Rekodi ya kila maandishi inataja jina la modeli.

WER inapimwa kwenye kipimo mbadala. FLEURS ni hotuba iliyosomwa katika uwanja tofauti na matangazo ya VOA. Hatuna sampuli ya VOA iliyoandikwa na binadamu, kwa hivyo hakuna takwimu ya WER hapa inayoelezea maandishi yaliyotolewa moja kwa moja.

Athari ya ukubwa wa modeli imechanganyika katika ulinganisho wa uboreshaji. Mfano ulioboreshwa una takriban sehemu moja ya sita ya vigezo vya large-v3. Jedwali 3 linajumuisha Whisper-small ya zero-shot kutenganisha athari hizo mbili, lakini kila hali ilifanywa mara moja, bila mbegu au vipindi vya uhakika.

Utambulisho wa lugha huthibitishwa kwa kila ukurasa, si kwa sehemu. Hatukufanya utambuzi wa lugha ya sauti juu ya toleo; alama za GlotLID za Jedwali 4 zinakagua maandishi ya transkripti tu. Uchafuzi zaidi ya faili tatu za Hausa tulizoziona unawezekana na haujapimwa.

Ufunikaji ni wa sehemu. Kikreoli cha Haiti na Kireno hazina seti ya majaribio ya FLEURS, hivyo unukuzi wake hauna makadirio ya WER, na takwimu katika Kiambatisho A zilikusanywa kabla ya utambazaji wa mwisho. Hesabu ni picha ya chanzo ambacho kurasa huendelea kutoweka.

Hali ya uwanja wa umma ina mpaka. 17 U.S.C. § 105 inashughulikia kazi za wafanyakazi wa shirikisho la Marekani zilizofanywa ndani ya majukumu yao. Michango ya wafanyakazi huru na waandishi wa habari wa muda, nakala za habari zilizopewa leseni, na muziki uliopo ndani ya matangazo haziingii katika kanuni hiyo, na hali yao haijathibitishwa hapa. Tulitegemea msimamo wa kiwango cha mkusanyiko na hatukuthibitisha haki sehemu kwa sehemu.

## Maelezo

1 https://www.voanews.com/terms-use-and-privacy-notice, accessed 17 October 2026.

## Marejeo

Solomon Teferra Abate, Wolfgang Menzel, and Bairu Tafila. 2005. An Amharic speech corpus for large vocabulary continuous speech recognition. In Proc. Interspeech 2005, pages 1601-1604.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proc. LREC 2020, pages 4218-4222.

Doug Beeferman, William Brannon, and Deb Roy. 2019. RadioTalk: A large-scale corpus of talk radio transcripts. In Proc. Interspeech 2019, pages 564-568.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. FLEURS: Few-shot learning evaluation of universal representations of speech. In Proc. IEEE SLT 2022, pages 798-805.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: Towards an intelligent virtual assistant for illiterate users. In Proc. AAAI 2021, 35(17):14757-14765.

Executive Order 14238. 2025. Continuing the reduction of the federal bureaucracy. 90 Fed. Reg. 13043, 19 March 2025.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-Saharan African languages for automatic speech recognition: a case study of Wolof. In Proc. LREC 2016, pages 3863-3867.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schütze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155-6218.

Ussen Kimanuka, Ciira wa Maina, and Osman Büyük. 2023. Speech recognition datasets for low-resource Congolese languages. Data in Brief, 52:109796.

Allison Koenecke, Anna Seo Gyeong Choi, Katelyn X. Mei, Hilke Schellmann, and Mona Sloane. 2024. Careless Whisper: Speech-to-text hallucination harms. In Proc. ACM FAccT 2024. doi:10.1145/3630106.3658996.

Alvin Nahabwe, Sulaiman Kagumire, Denis Musinguzi, Bruno Beijuka, Jonah Kyagaba, Peter Nabende, Andrew Katumba, and Joyce Nakatumba-Nabende. 2026. Benchmarking automatic speech recognition models for African languages. In Proceedings of Machine Learning Research, volume 302 (DLI 2025 Research Track), pages 1-19. https://proceedings.mlr.press/v302/nahabwe26a.html.

Chester Palen-Michel, June Kim, and Constantine Lignos. 2022. Multilingual Open Text release 1: Public domain news in 44 languages. In Proc. LREC 2022, pages 2080-2089.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1-52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In Proc. ICML 2023, pages 28492-28518.

Armin Saeb, Raghav Menon, Hugh Cameron, William Kibira, John Quinn, and Thomas Niesler. 2017. Very low resource radio browsing for agile developmental and humanitarian monitoring. In Proc. Interspeech 2017, pages 2118-2122.

USAGM. n.d. Voice of America. U.S. Agency for Global Media. https://www.usagm.gov/networks/voa/.

Ernst A. P. van Gassen. 2026a. Open but unvetted: The ethics of African language data. In Proc. RAIL 2026 at LREC 2026, pages 128-139. ELRA.

Ernst van Gassen. 2026b. AfriBase-Speech: Auditing, tiering, and packaging African speech resources from government public domain archives. In Proc. Digital Humanities Association of Southern Africa (DHASA) 2026. Accepted.

## A Uchambuzi wa awali wa sifa za sauti

Jedwali 5 linatoa ripoti ya wastani wa kati kwa kila lugha kutoka kwa upitishaji wa awali juu ya faili zilizopakuliwa, kabla ya utambazaji kamili. Takwimu za Kilingala zinatokana na vipande vifupi kwenye CMS ya zamani; lugha zingine ni rekodi kamili za matangazo ya dakika 15 hadi 60. SNR ya chini kwa Kiswahili, Kiamhari, Kisomali, na Shona inaonyesha sauti ya matangazo yenye kuendelea na kimya kidogo sana (sehemu ya usemi zaidi ya 0.97), sio kelele: kadirio la SNR linalinganisha robo zenye sauti kubwa zaidi na robo tulivu zaidi ya fremu, na ni la chini wakati usemi hausiti kamwe. Sehemu ya wastani ya Lingala ya sekunde 3.0 inaonyesha mapumziko ya kiwango cha sentensi ya utoaji wa habari za VOA.

Katika majaribio ya makala 200 yaliyotangulia utafutaji kamili, kurasa za Kisomali zilijumuisha sauti inayoweza kutolewa kwa karibu asilimia 100, Wolof kwa asilimia 18 kabla ya kuchuja lugha, Hausa kwa asilimia 15, na Lingala kwa asilimia 8.5. Kiamhari, Shona, na Afaan Oromo hazikuonyesha chochote katika sampuli hiyo lakini zilitoa maelfu ya faili katika utambazaji kamili. Upachikaji wa mtiririko wa moja kwa moja wa Kiswahili, ulioelezewa katika Sehemu 3, unasaidia kuelezea kwa nini faili zake 1,445 zinatoa sehemu 134 tu.

p08-01.png

Jedwali 5: Thamani za kati za takwimu za akustiki kwa kila lugha kutoka kwenye upitishaji wa awali (faili za asili), katika mpangilio wa Jedwali 1.

## B Usafi wa maandishi na mifano ya unukuzi

Usafi wa herufi. Kwa kutumia utambuzi wa lugha wa kiotomatiki, Whisper large-v3 inaandika 98.5% ya lebo za mafunzo za Kiamhari kwa herufi ya Kiarabu badala ya Ge'ez. Kuweka lugha lengwa mapema huongeza sehemu ya lebo katika herufi sahihi kama ifuatavyo: Kiamhari kutoka 1.5% hadi 95.0%, Kihauza kutoka 68.1% hadi 98.1%, Kiswahili kutoka 95.3% hadi 99.9%, Kilingala kutoka 97.3% hadi 99.9%. Herufi sahihi haimaanishi maneno sahihi.

Makosa yanayorudiwa katika Lingala na Hausa. Majina ya wanasiasa, nchi, na miji huandikwa bila uthabiti; mara nyingi wanasiasa wa maeneo mbalimbali huonekana kama umbo linalokaribia la Kifaransa au Kiingereza. Utangazaji hubadilisha kwenda Kiingereza au Kifaransa kwa maneno ya kiufundi na majina ya mashirika (Umoja wa Mataifa, Mfuko wa Fedha wa Kimataifa, Shirika la Afya Duniani), ambayo mtindo wakati mwingine hutoa katika lugha ya tatu. Utambulisho wa stesheni kama vile "Hii ni sauti ya Amerika" na majina ya programu ni ya kawaida katika hazina lakini ni nadra katika FLEURS, na sauti ya masomo haiwezi kuzifundisha.

Examples. Fine-tuned Whisper-small, Hausa: "Tara danyu, rama te gara bababa." Plausible Hausa sound patterns, but not words. Fine-tuned Whisper-small, Swahili: "Kwa hivyo, kwa hiyo, kama kwa kwa, kuma kwa.", repeated almost verbatim across dozens of consecutive segments.

Largev3, Haitian Creole: "Mat sa Hamas vle, ak sa yo aksepte. Ak sa Izrayel vle ak sa li aksepte." Large-v3, Portuguese: "E esta é a primeira vez que um presidente americano pisa em solo angolano.", from coverage of a US presidential visit to Angola.

Large-v3, Kisomali: vipande vyote 24 vinasomeka Altyazı M.K. Large-v3, Kishona: Thank you for watching! na Shabbat shalom. (sehemu 5 kila moja), na mizunguko mingi mirefu ya herufi za Kimalayalam, Kugujarati, Kitibeti, na Kithai. Mifano iliyoboreshwa hujaribu lugha na kushindwa; kwa lugha za Kisomali na Kishona, large-v3 haijaribu kabisa.
