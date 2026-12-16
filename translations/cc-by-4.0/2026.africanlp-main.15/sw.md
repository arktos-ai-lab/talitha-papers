> Machine translation (sw) of "Evaluating Native-Speaker Preferences on Machine Translation and Post-Edits for Five African Languages" by Hiba El Oirghi, Tajuddeen Gwadabe, Marine Carpuat, https://aclanthology.org/2026.africanlp-main.15/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tathmini ya Mapendeleo ya Wazungumzaji Asilia kuhusu Tafsiri ya Mashine na Matoleo ya Baada ya Kuhariri kwa Lugha Tano za Afrika

Hiba El Oirghi, Tajuddeen Gwadabe, Marine Carpuat

**Taasisi**  
Hiba El Oirghi1  
Tajuddeen Gwadabe2  
Marine Carpuat1  
1University of Maryland, College Park  
2Masakhane Research Foundation  


## Muhtasari

Wahariri wa Wikipedia hufanya kazi ya kuhariri matokeo ya tafsiri ya mashine (MT) katika lugha mbalimbali ili kusambaza maarifa ya lugha nyingi kutoka Kiingereza. Lakini je, wahariri wanafanya zaidi ya tu kutafsiri au kurekebisha matokeo ya MT? Ili kujibu swali hili pana, tuliunda seti ya data ya jozi 4,335 sambamba zenye ufafanuzi wa kina wa tafsiri za MT na tafsiri za mwanadamu baada ya kuhariri (HE) kwa lugha tano za Afrika zenye rasilimali chache: Kihausa, Kiigbo, Kiswahili, Kiyoruba, na Kizulu. Tunaripoti juu ya mbinu zetu za uteuzi wa data na ufafanuzi pamoja na matokeo kutoka kwenye seti ya data iliyofafanuliwa, ambapo jambo la kushangaza zaidi ni kwamba wafafanuzi walipendelea zaidi tafsiri za MT kuliko zile za HE kwa lugha tatu kati ya tano. Sisi huchambua asili ya marekebisho haya ya "kuvuruga ufasaha" na kutoa mapendekezo kwa ajili ya mtiririko wa kazi za baada ya uhariri wa MT katika uwanja wa Wikipedia na zaidi.

## 1 Utangulizi

Upanuzi wa haraka wa maudhui ya Wikipedia katika lugha za Afrika zenye rasilimali chache na zisizohudumiwa ipasavyo unategemea sana usahihi wa ContentTranslation, chombo cha Wikipedia cha kutafsiri maudhui nje ya Kiingereza. Hata hivyo, ubora wa tafsiri unabaki kuwa si thabiti, hasa kwa lugha zenye rasilimali chache ambapo MT haiwezeshi vya kutosha utofauti wa lugha na ufaafu wa kitamaduni (Orife et al., 2020).

Ingawa vipimo vya kawaida vya tathmini ya Tafsiri ya Mashine (MT) kama vile COMET (Rei et al., 2020), AfriCOMET (Wang et al., 2024), na xCOMET (Guerreiro et al., 2024) kwa kawaida hudhani kuwa marekebisho ya baadaye ya binadamu (HE) ni bora kuliko matokeo ya awali ya MT, mazingira ya uhariri wa Wikipedia yanapinga dhana hii. Wahariri mara nyingi hufanya kazi chini ya shinikizo la muda, na viwango tofauti vya ujuzi wa lugha mbili, na wanaweza kuipa kipaumbele muundo wa kamusi elezo kuliko uaminifu wa tafsiri.

Makala hii inachunguza jinsi tafsiri za MT na HE zinavyotofautiana katika kiwango cha jumla cha sehemu na pia katika kiwango cha tofauti za kina kati ya jozi. Tunawasilisha michango ifuatayo:

Seti ya data iliyoratibiwa kwa makini yenye vipande sambamba 4,335 vya chanzo cha Kiingereza, matokeo ya MT, na matokeo ya HE, vilivyofafanuliwa kikamilifu kwa aina za mapendeleo na makosa;

Ushahidi wa kitaalamu kwamba wazungumzaji asilia mara nyingi hupendelea MT kuliko uhariri wa binadamu, ukichochewa kwa kiasi kikubwa na tabia ya "kuvunja ufasaha" katika mchakato wa baada ya kuhariri;

Mapendekezo yanayoweza kutekelezeka kwa jamii za lugha za Wikipedia na watafiti wa MT.

## 2 Data na Ufafanuzi

## 2.1 Chanzo cha Data na Takwimu za Kimataifa

Tunachota sehemu za chanzo sambamba cha Kiingereza, matokeo ya tafsiri ya mashine (MT), na matokeo ya urekebishaji wa baadaye na binadamu (HE) kutoka kwenye dampu za data za Wikipedia za tarehe 06/13/2025 kwa jozi tano zifuatazo za lugha zenye Kiingereza kama lugha chanzi (LPs): Kihausa (eng-hau), Kiigbo (eng-ibo), Kiswahili (eng-swa), Kiyoruba (eng-yor), na Kizulu (eng-zul).

Jedwali 1 hutoa muhtasari wa takwimu za seti hii ya awali ya data. Wakati Kihausa na Kiigbo zinawakilisha korasi kubwa zaidi, kipimo kinachoelezea zaidi ni umbali wa uhariri wa kiwango cha herufi wa Levenshtein (Levenshtein, 1965) kati ya jozi zao za MT na HE. Zaidi ya yote, lugha zote tano zina tofauti ya wastani ya kiwango cha sehemu iliyo sifuri au karibu na sifuri kati ya alama za Makadirio ya Ubora wa AfriCOMET (Wang et al., 2024) za jozi zao za MT na HE. Uchunguzi huu wa kushangaza—kwamba metriki ya kukadiria ubora inatambua tofauti ndogo sana au kutokuwepo kabisa kwa tofauti za ubora baada ya uhariri wa binadamu—ndio msukumo mkuu wa uchambuzi wetu wa kina zaidi.

contenttranslation/

p02-01.png

Jedwali 1: Takwimu za kimataifa zinazolinganisha sehemu za Wikipedia zilizotafsiriwa kwa mashine (MT) na zilizohaririwa na binadamu (HE) katika lugha tano za Afrika. n inawakilisha idadi ya sehemu sambamba zilizopatikana katika dampu ya Wikipedia ya 06/13/2025. Tofauti ya Global AfriCOMET (Wang et al., 2024) inahusu tofauti kati ya alama za HE na MT za AfriCOMET. Global Edit Distance inawakilisha umbali wa uhariri wa Levenshtein (Levenshtein, 1965) kati ya jozi za MT na HE. Tofauti ya Global Token inahusu tofauti ya hesabu ya maneno kati ya jozi za MT na HE.

p02-02.png

Picha 1: Usambazaji wa injini za MT zinazotumika kwa tafsiri ya mashine kutoka Kiingereza kwenda lugha nyingine katika sehemu 5,000 zilizochaguliwa kwa lugha zote tano za Afrika.

## 2.2 Uchaguzi wa Seti ya Data ya Ufafanuzi

Kutoka kwa korasi kubwa zilizoelezwa katika §2.1, tulikusanya kikundi kidogo cha tripleti 1,000 za chanzo-MT-HE zinazowakilisha kwa kila lugha kwa ajili ya ufafanuzi na uchambuzi. Ili kuhakikisha sehemu zilizochaguliwa zilikuwa na habari na zinastahili kwa kulinganisha kwa kina, tulitumia vigezo vya kuchujia vifuatavyo:

Tofauti ya Ubora Iliyozuiwa: Tofauti za alama za ubora kati ya HE na MT lazima ziwe kati ya -0.5 na 0.5, kama inavyopimwa na AfriCOMET QE. Tunaondoa sehemu zenye tofauti sifuri ili kuepuka jozi zenye mabadiliko madogo sana.

Umbali wa Uhariri Wenye Maana: Umbali wa Levenshtein wa kiwango cha herufi lazima uwe kati ya 5 na 40 ili kuchuja kesi zote mbili zenye mabadiliko yasiyo na maana (k.m., marekebisho ya alama ya uakifishaji) na tafsiri kamili ambazo ni ngumu kulinganisha moja kwa moja.

Urefu wa Kutosha wa Chanzo: Vipande vya chanzo vya Kiingereza lazima viwe na angalau maneno 20 ili kuhakikisha kuwa vipande ni vya kutosha kufanyiwa ufafanuzi.

Ubora Kamili wa Juu: Alama ya AfriCOMET QE kwa HE na MT lazima iwe kubwa kuliko 0.5 ili kuelekeza uchambuzi kwenye tafsiri zenye ubora wa juu.

Usafishaji wa Data: Tunaondoa visehemu vilivyorudiwa na visehemu vyenye herufi maalum nyingi kupita kiasi (k.m. !]>*), ambavyo mara nyingi huashiria visehemu vya ubora wa chini.

Tunaona mchanganyiko mbalimbali wa injini za MT katika data ya chanzo (ikiwa ni pamoja na Google Translate, NLLB, na labda nyingine), kama inavyoonyeshwa katika Picha 1.

## 2.3 Itifaki ya Ufafanuzi

Tulitumia toleo lililobinafsishwa la zana ya Appraise (Federmann, 2018; Kocmi et al., 2024) ili kutumia itifaki yetu ya ufafanuzi. Tuliwaajiri wazungumzaji asilia watatu kwa kila lugha kupitia Masakhane kufafanua sehemu hizo hizo. Muhimu zaidi, utambulisho wa tafsiri zinazoshindanishwa (MT dhidi ya HE) ulifichwa kwenye kiolesura cha ufafanuzi. Wafafanuzi waliulizwa kuchagua tafsiri bora na kuhalalisha chaguo lao kwa kutumia ramani ya kina ya kiwango cha kipande ikijumuisha lebo za Fluency, Adequacy, na Explicitation. Kiambatisho A kinaonyesha mkusanyiko wa picha za skrini za kiolesura chetu cha ufafanuzi.

Makubaliano ya Kati ya Wafafanuzi Jedwali 2 linaelezea kwa kina alama za juu za jumla za upatanifu wa kati ya wafafanuzi wa Fleiss'κ (IAA) kwa kazi ya mapendeleo ya jumla. IAA ni kubwa kwa Hausa (0.83), Igbo (0.72), na Zulu (0.70) na wastani kwa Yoruba (0.57). Hata hivyo, IAA ni ya chini kwa Kiswahili (0.37), ikionyesha kwamba kuamua ubora wa jumla wa tafsiri ilikuwa kazi ya kibinafsi zaidi katika muktadha wa lugha hii.

p03-01.png

Jedwali 2: Alama za upatanifu baina ya wafafanuzi za Fleiss' κ (Fleiss, 1971) kwa upendeleo wa jumla wa HE dhidi ya MT katika lugha mbalimbali, ikizingatiwa sehemu zenye wafafanuzi watatu tu.

## 3 Matokeo

Uchambuzi wetu wa data iliyofafanuliwa unaonyesha uhusiano tata na mara nyingi usioendana na matarajio kati ya MT na HE, ukipinga dhana kwamba uhariri wa maudhui ya Wikipedia unalenga kuboresha dhidi ya MT asilia (angalia Picha 2). Kwa mfano, kwa Kizulu, MT ilipendelewa katika 86% ya kesi, na kwa Kigbo, 62%. Katika Kiyoruba, MT hupendelewa 27% ya wakati na katika asilimia inayozidi kidogo tu 4% ya kesi katika Kihausa. Tofauti hii inapendekeza kwamba dhana ya kwamba matokeo baada ya kuhariri daima ni bora zaidi haishikilii kwa kikoa cha uhariri wa baada ya tafsiri ya Wikipedia. Picha 3 na 4 zinatoa muhtasari wa usambazaji wa vigezo vilivyotajwa kwa ajili ya ubora na uduni wa tafsiri, kwa mtiririko huo, katika lugha zote tano katika utafiti wetu. Kiambatisho B kina ufafanuzi wa kina wa faida na hasara zilizochaguliwa na wafafanuzi. Tunatoa muhtasari wa matokeo na athari za yale yaliyo hapa chini.

Mielekeo ya upendeleo iliyoelezwa hapo juu inabaki thabiti tunapoweka mipaka uchambuzi wetu kwa mifano yenye upendeleo wa wazi wa wengi kwa kuchuja sehemu ambazo angalau wafafanuzi wawili kati ya watatu hawakuona tofauti kati ya tafsiri zinazoshindaniwa (walichagua "NoDiff" ikimaanisha hakuna tofauti halisi katika ufasaha au maana kati ya tafsiri zinazoshindaniwa kama ilivyoelezwa kwa kina katika Kiambatisho B). Kama ilivyonyeshwa katika Picha 6, uchujaji huu ulikuwa na athari kubwa kwenye idadi ya sehemu zilizobaki, ambapo idadi kubwa ya hariri za baadaye zimehukumiwa kuwa hazina athari kwenye ubora.

## 3.1 Kwa nini tafsiri ni bora?

Uchambuzi wetu unaonyesha kuwa ufasaha ndio kichocheo kikuu kabisa cha mapendeleo ya wafafanuzi.

p03-02.png

Picha 2: Asilimia za mapendeleo ya wafafanuzi binadamu kati ya MT na HE. Kwa lugha za Kiigbo, Kiswahili, na Kizulu, wafafanuzi wengi wanapendelea MT.

Katika lugha zote, sababu zinazotajwa mara nyingi zaidi za kupendelea tafsiri moja ni "Fluency_Natural" na "Fluency_Grammar_Spelling." Kwa kushangaza, matokeo ya tafsiri ya mashine (MT) mara nyingi hushinda matokeo ya binadamu baada ya kuhariri kwa misingi ya ufasaha katika lugha za Zulu, Kiswahili, na Igbo. Kwa upande mwingine, matokeo yaliyobadilishwa na binadamu yanaelekea kuzidi MT katika Yoruba na Hausa kwa ufasaha.

p03-03.png

Picha 3: Usambazaji wa sababu za tafsiri iliyopendelewa. Ufasaha unatawala mchakato wa kufanya maamuzi.

Utoshelevu unacheza jukumu changamano. Kinyume na dhana za kawaida, MT pia mara nyingi imetajwa kuwa sahihi zaidi kuliko masahihisho ya binadamu—katika lugha zote isipokuwa Kihausa. Hii inapendekeza kwamba katika baadhi ya kesi, uingiliaji wa binadamu unaleta makosa au kupuuza habari muhimu ambayo MT inahifadhi. Ufafanuzi (kuongeza muktadha wa manufaa au ufafanuzi) hujitokeza kama sababu muhimu, hasa katika lugha za Hausa, Kiswahili, na Yoruba. Hatimaye, sehemu zenye "NoDiff" (hakuna tofauti halisi katika ufasaha au maana kati ya chaguo mbadala kama ilivyoelezwa kwa undani katika Kiambatisho B) zinaunda kundi kubwa katika lugha nyingi, isipokuwa Igbo, ambapo tofauti mara nyingi hutambuliwa.

Mifumo hii, iliyoonyeshwa katika Picha 3, inasisitiza kwamba mikakati maalum ya lugha inaweza kuwa muhimu ili kuboresha mtiririko wa kazi za tafsiri. Wanapendekeza pia kwamba baadhi ya masahihisho ya tafsiri yanaweza kuwa ya kijuujuu au hata yenye kudhuru ubora wa tafsiri, hasa wakati wahariri wanapofanya mabadiliko yanayopunguza ufasaha au utoshelevu.

p04-01.png

Picha 4: Usambazaji wa sababu zilizotajwa na wafafanuzi kwa nini tafsiri inahukumiwa kuwa mbaya kuliko ile inayolingana nayo. Marekebisho baada ya tafsiri mara nyingi hukumbwa na taarifa zilizoachwa au nyongeza mbaya.

## 3.2 Kwa nini tafsiri ni mbaya zaidi?

Wafafanuzi wanapobainisha kwa nini tafsiri ni duni, wasifu tofauti wa makosa unaotegemea lugha hujitokeza (Picha 4). Wahariri wa binadamu mara nyingi hutambuliwa kama kuacha habari zilizopo katika chanzo, mtindo ambao ni wa kushangaza katika Igbo, Kiswahili, na Zulu. Pamoja na uondoshaji, wahariri wa binadamu pia wakati mwingine huongeza au kufafanua habari ambayo haipo katika maandishi ya chanzo.

Kinyume chake, udhaifu mkuu wa tafsiri za MT mara nyingi hauhusiani na makosa ya utoshelevu; mara nyingi zaidi, wafafanuzi hutaja masuala ya ubora wa jumla ("Other" au "NoDiff"). Hii inaonyesha kwamba, ingawa MT kwa kawaida huwa karibu zaidi na maudhui ya awali, matokeo yake wakati mwingine hayana marekebisho au marekebisho ya muktadha yaliyofanywa na wahariri wa binadamu, ingawa marekebisho kama hayo yanaweza sio daima kuboresha uaminifu.

Kwa pamoja, matokeo haya yanaashiria kuwa MT kwa ujumla ni mwaminifu zaidi kwa chanzo, wakati binadamu wana uwezekano mkubwa wa kufanya makosa makubwa kulingana na makundi ya MQM yaliyothibitishwa, hasa kuacha maneno au nyongeza zenye matatizo. Hii inazalisha maswali muhimu: Je, wahariri wa binadamu wakati mwingine wanalenga malengo zaidi ya tafsiri sahihi, kama vile ujanibishaji, ufupishaji, au kuandika upya? Kama ni hivyo, je, marekebisho kama hayo yatofautishwe katika mtiririko wa kazi wa Wikipedia (k.m., kwa alama tofauti na alama ya kawaida ya "HE"), na ni jinsi gani mifumo ya chini inapaswa kutambua na kusaidia tofauti hizi?

## 4 Mapendekezo na Athari

Uchambuzi wetu unapendekeza kwa nguvu kwamba kazi ya "kurekebisha baada ya kutafsiri" ya maudhui ya MT kwenye Wikipedia si kazi moja tu ya kurekebisha makosa. Wahariri mara nyingi hujihusisha na shughuli ngumu zaidi ambazo huenda zaidi ya tafsiri ya uaminifu, kama vile kuongeza au kuondoa maudhui.

Ingawa marekebisho haya yanaweza kuwa na thamani, uchambuzi wetu unaonyesha kwamba pia ni hatari kwa sababu yanaweza kupunguza ufasaha. Tunatoa maoni yafuatayo ya vitendo kwa Wikipedia na jamii za NLP za Afrika:

Kutofautisha Majukumu ya Uhariri: Mitiririko ya kazi ya kuhariri baada ya tafsiri inaweza kunufaika kwa kutofautisha kati ya aina mbalimbali za marekebisho yanayofanywa baada ya tafsiri. Mtiririko wa kazi unaweza kuboreshwa kwa kuruhusu wahariri kutaja nia zao, kwa mfano, kutofautisha "Urekebishaji wa Kiaminifu" kutoka kwa "Kubadilishwa kwa Utamaduni". Tofauti hii ni muhimu kwa udhibiti wa ubora; vinginevyo, urekebishaji wenye thamani unaweza kushikiliwa vibaya kama makosa ya tafsiri, na nia halisi nyuma ya kazi ya mhariri inapotea.

Tengeneza Mikakati Mahususi ya Lugha: Tofauti zilizo wazi katika mifumo ya uhariri na matokeo ya ufasaha kati ya lugha (kama inavyoonyeshwa katika Picha 7 na 8) zinapendekeza kwamba mbinu ya udhibiti wa ubora inayofaa wote ni pungufu. Mifumo ya kazi inahitaji kubadilishwa ili kufanana na mahitaji maalum ya kila jamii ya lugha.

Tekeleza Ukaguzi wa Ufasaha: Utafiti huu unaonyesha kuwa marekebisho ya binadamu yanaweza, kwa kinyume cha kawaida, kupunguza ufasaha wa maandishi yaliyotafsiriwa na mashine, tatizo linaloonekana hasa katika Kiigbo, Kiswahili, na Kizulu. Ili kukabiliana na hili, mtiririko wa kazi unaweza kuunganisha ukaguzi wa kiotomatiki mwepesi unaobainisha sentensi zinazoweza kuwa zisizo na ufasaha au zisizo sahihi kisarufi katika maudhui yaliyorekebishwa baadaye.

## 5 Hitimisho

Makala yetu ilichunguza upendeleo wa mzungumzaji asilia kati ya tafsiri ya mashine na uhariri wa baadaye wa binadamu katika kikoa cha Wikipedia kwa lugha tano za Afrika: Kihausa, Kiigbo, Kiswahili, Kiyoruba, na Kizulu. Tuligundua kwamba mapendeleo ya wazungumzaji asilia huchochewa hasa na ufasaha unaotambulika, na uhariri wa binadamu unaweza kuwa na athari tofauti kwenye ufasaha wa matokeo ya MT. Matokeo haya yanaangazia hitaji la mafunzo bora ya wahariri na vipimo vya kiotomatiki vinavyozingatia zaidi kikoa husika na kuendana na mapendeleo ya binadamu ili kusaidia uundaji wa makala katika Wikipedia za lugha zenye rasilimali chache.

## Mapungufu

Utafiti wetu unalenga lugha tano za Afrika; matokeo hayawezi kutumika kwa jumla kwa lugha zingine zenye rasilimali chache na jamii tofauti za uhariri. Zaidi ya hayo, uchambuzi wetu unategemea maamuzi ya wafafanuzi watatu kwa kila lugha. Ingawa tulichuja kwa makubaliano ya wengi, mapendeleo ya kibinafsi kuhusu "asili" yanaweza kutofautiana kulingana na lahaja na eneo. Hatimaye, hatukufafanua wazi dhamira ya wahariri (kwa mfano, kutofautisha kati ya uharibifu, uhariri wa sehemu, na masahihisho ya kweli), jambo ambalo huongeza kelele kwa kategoria ya "Human Edit".

## Masuala ya Kimaadili

Wafafanuzi tulioajiri wote ni wazungumzaji asilia wa lugha tano husika za Afrika. Tunawazia mbinu shirikishi ya tathmini ya MT na tunalenga kazi yetu kusaidia kupanua shauku na uelewa wa uwanja huu kuhusu MT kwa lugha zenye rasilimali chache, kwa matumaini ya mwisho kwamba hii itanufaisha jamii za lugha za lugha tano zilizochunguzwa katika kazi hii: Kihausa, Kiigbo, Kiswahili, Kiyoruba, na Kizulu.

## Shukrani

Waandishi wanamshukuru Eleftheria Briakou kwa mchango wake, na pia Vilém Zouhar na Tom Kocmi waliojibu maswali yetu kuhusu msimbo huria wa Appraise.

## Maelezo

1 https://en.wikipedia.org/wiki/Wikipedia: Content_translation_tool

2 https://github.com/hibaeloirghi/Wiki-Data

3 https://dumps.wikimedia.org/other/

4 https://github.com/AppraiseDev/Appraise

5 https://github.com/hibaeloirghi/ Appraise-wiki

6 https://www.masakhane.io/

## Marejeo

Christian Federmann. 2018. Appraise evaluation framework for machine translation. In Proceedings of the 27th International Conference on Computational Linguistics: System Demonstrations, pages 86-88, Santa Fe, New Mexico. Association for Computational Linguistics.

Joseph L. Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76:378-382.

Nuno M. Guerreiro, Ricardo Rei, Daan van Stigt, Luisa Coheur, Pierre Colombo, and André F. T. Martins. 2024. xCOMET: Transparent machine translation evaluation through fine-grained error detection. Transactions of the Association for Computational Linguistics, 12:979-995.

Tom Kocmi, Vilém Zouhar, Eleftherios Avramidis, Roman Grundkiewicz, Marzena Karpinska, Maja Popović, Mrinmaya Sachan, and Mariya Shmatova. 2024. Error span annotation: A balanced approach for human evaluation of machine translation. In Proceedings of the Ninth Conference on Machine Translation, pages 1440-1453, Miami, Florida, USA. Association for Computational Linguistics.

Vladimir I. Levenshtein. 1965. Binary codes capable of correcting deletions, insertions, and reversals. Soviet physics. Doklady, 10:707-710.

Arle Lommel, Aljoscha Burchardt, Maja Popović, Kim Harris, Eleftherios Avramidis, and Hans Uszkoreit. 2014. Using a new analytic measure for the annotation and analysis of MT errors on real data. In Proceedings of the 17th Annual Conference of the European Association for Machine Translation, pages 165-172, Dubrovnik, Croatia. European Association for Machine Translation.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane - machine translation for africa. Preprint, arXiv:2003.11529.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685-2702, Online. Association for Computational Linguistics.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Hassan Ayinde, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Njoroge Kiragu, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Ochieng', Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Mexico City, Mexico. Association for Computational Linguistics.

## A Kiambatisho: Picha za Skrini za Ufafanuzi

## B Kiambatisho: Aina za Ufafanuzi wa Ramani

## B.1 Uchoraji wa Ufafanuzi wa Jumla

Kwa nini tafsiri iliyochaguliwa ni bora? (angalia yote yanayohusika)

Fluency_Natural: Inasomeka kwa asili zaidi katika lugha lengwa, bila kujali uhifadhi wa maana.

Fluency_Grammar_Spelling: Ina makosa machache ya kisarufi au ya tahajia (makosa ya uandishi, makosa ya alama ya uakifishaji, n.k.), bila kujali uhifadhi wa maana.

Adequacy_Inaccuracy: Huhifadhi taarifa za kweli kwa usahihi (tarehe, nambari, nomino za kipekee, n.k.) ikilinganishwa na tafsiri isiyochaguliwa.

Ufafanuzi: Tafsiri iliyochaguliwa inaongeza muktadha au ufafanuzi unaosaidia zaidi ya yale yaliyopo katika maandishi ya chanzo. Tafsiri isiyochaguliwa haifanyi hivyo.

NoDiff: Hakuna tofauti halisi katika ufasaha au maana.

Other: Other (tafadhali taja)

Ni matatizo gani tafsiri isiyochaguliwa ina? (angalia yote yanayohusika)

Adequacy_Bad_Addition: Inaongeza maneno/vishazi visivyo sahihi ambavyo havipo katika maandishi ya chanzo.

Adequacy_Omission: Inaacha taarifa zilizopo katika maandishi ya chanzo.

NoDiff: Hakuna tofauti halisi katika ufasaha au maana.

Other: Other (tafadhali taja)

Ni ipi kati ya tafsiri mbili zinazopendekezwa inayotosha kuwa ingizo la Wikipedia, hata kama si tafsiri kamili? (angalia yote yanayohusika)

Wiki_Style_selected: Tafsiri iliyochaguliwa.

Wiki_Style_non_selected: Tafsiri isiyo chaguliwa.

Hata moja.

## B.2 Uchoraji wa Ufafanuzi wa Sehemu

Kwa nini ulichagua sehemu hii ya maandishi? Tafadhali chagua chaguo moja au zaidi hapa chini ili kuelezea uchaguzi wako na kushiriki mawazo yoyote ya ziada.

Fluency_natural: Sehemu iliyochaguliwa inasomwa kwa asili zaidi katika lugha lengwa.

Fluency_grammar_spelling: Sehemu iliyochaguliwa ina makosa machache ya kisarufi au ya tahajia (makosa ya uandishi, makosa ya alama ya uakifishaji, n.k.).

Adequacy_inaccuracy: Sehemu iliyochaguliwa inahifadhi habari za ukweli kwa usahihi (tarehe, nambari, nomino, n.k.) ikilinganishwa na sehemu isiyo chaguliwa.

Adequacy_untranslated: Sehemu isiyochaguliwa haijatafsiriwa kwa sehemu au kikamilifu.

Ufafanuzi: Sehemu iliyochaguliwa inaongeza muktadha au ufafanuzi unaosaidia zaidi ya yale yaliyopo katika maandishi ya chanzo. Sehemu isiyo chaguliwa haitendi hivyo.

NoDiff: Hakuna tofauti halisi katika ufasaha au maana.

Other: Other (tafadhali taja)

## C Kiambatisho: Seti ya Data Iliyochujwa

p07-01.png

Picha 5: Picha za skrini kutoka ukurasa mmoja wa sampuli ya sehemu ya Kiyoruba ya kiolesura cha ufafanuzi. Picha ya skrini (a) inaonyesha. Picha ya skrini (b) inaonyesha maswali mawili yaliyorahisishwa ya mtindo wa MQM (Lommel et al., 2014) kuhusu faida na hasara za tafsiri zinazoshindaniwa katika (a). Picha ya skrini (c) inaonyesha ufafanuzi uliorahisishwa wa mtindo wa MQM wa kiwango cha tofauti za jozi.

(c) Ufafanuzi wa kiwango cha sehemu

p08-01.png

Picha 6: Asilimia za mapendeleo ya wafafanuzi binadamu kati ya MT na HE. Kwa lugha za Kiigbo, Kiswahili, na Kizulu, wafafanuzi wengi hupendelea MT. Vipande ambavyo angalau wawili kati ya jumla ya wafafanuzi watatu walibainisha kuwa hawaoni tofauti yoyote kati ya tafsiri mbili teule zilizojumlishwa huondolewa.

p08-02.png

Picha 7: Usambazaji wa sababu za tafsiri inayopendelewa kwa kila lugha. Ufasaha unatawala mchakato wa kufanya maamuzi.

p08-03.png

Picha 8: Usambazaji wa sababu zilizotajwa na wafafanuzi kwa nini tafsiri imehukumiwa kuwa mbaya zaidi kuliko mwenzake kwa kila lugha. Matoleo yaliyohaririwa mara nyingi hukumbwa na mapungufu au nyongeza mbaya.
