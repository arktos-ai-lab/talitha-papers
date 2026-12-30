> Machine translation (sw) of "A Dataset of Wolof Ajami Manuscripts for HTR and OCR" by Oreen Yousuf, Elhadji Djibril Diagne, Christian Høgel, Beata Megyesi, Joakim Nivre, https://aclanthology.org/2026.lrec-1.253/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Seti ya Data ya Manuskripti ya Wolof Ajami kwa HTR na OCR

Oreen Yousuf, Elhadji Djibril Diagne, Christian Høgel, Beata Megyesi, Joakim Nivre

**Taasisi**  
Oreen Yousuf1, Elhadji Djibril Diagne2, Christian Høgel4  
Beáta Megyesi3, Joakim Nivre1  
1Uppsala University, Uppsala, Sweden  
2Murid Islamic Community in America, Inc. (MICA, Inc.), New York, USA  
3Stockholm University, Stockholm, Sweden  
4Lund University, Lund, Sweden  


## Muhtasari

Tunawasilisha seti ya data ya kwanza kabisa ya miswada ya Ajami iliyogawanywa na kunukuliwa kwa mkono iliyoandikwa kwa lugha ya Wolof. Neno Ajami linarejelea othografia zilizorekebishwa za hati ya Kiarabu zinazotumiwa kunukuu lugha za Afrika. Modeli za kutambua maandishi ya kwa mkono (HTR) na kutambua herufi za optiki (OCR) kwa lugha za hati ya Kiarabu zinafanya vibaya kwenye lugha za Afrika zilizoandikwa kwa othografia za Ajami kwa sababu lugha hizi hazijawakilishwa katika data ya mafunzo ya awali ya modeli hizo. Hii inasababisha modeli za utambuzi kushindwa kutoa herufi za kipekee za hati ya Kiarabu na alama za matamshi zinazopatikana kila mahali zinazotumiwa katika lugha za Afrika, na kuhangaika kuzoea mitindo mbalimbali ya kaligrafia inayotumiwa kote Afrika. Tunatoa yafuatayo kama seti ya data ya programu huria: uumbizaji wa ALTO wa picha za ubora wa juu za miswada ya Wolof ya karne ya 20 iliyoandikwa kwa mkono na iliyochapishwa; ugawaji wa kwa mkono (eneo na mstari); na unukuzi wa kwa mkono. Tunapanua mchango wetu kwa kutathmini modeli kadhaa za utambuzi wa hati ya Kiarabu zilizokusudiwa kwa miswada ya kihistoria na tunapata kwamba zinazalisha viwango vya makosa ya herufi (CER) vya 61–81%. Unukuzi uliozalishwa na modeli za utambuzi zilizotathminiwa, pamoja na kibodi ya kunukuu miswada ya Wolof Ajami, zinatolewa pia. Maandishi yaliyonakiliwa kidijitali katika seti ya data yanaweza pia kutumika kwa kazi mbalimbali za uchakataji wa lugha asilia (NLP) na isimu ya kihistoria.

## Maneno Muhimu

utambuzi wa maandishi ya mwandiko, utambuzi wa herufi za macho, seti ya data ya upimaji, Ajami, Wolof

## 1. Utangulizi

Wolof (ISO 639-3: wol) ni lugha yenye rasilimali chache inayozungumzwa na takriban watu milioni 18 nchini Senegal, Gambia, na Mauritania. Katika miaka ya hivi karibuni Wolof imezidi kujumuishwa katika kazi mbalimbali za uchakataji wa lugha asilia (NLP) (Adelani et al., 2022a,b; Dossou et al., 2022; Ogundepo et al., 2023; Dione et al., 2023). Utambuzi wa maandishi ya mwandiko (HTR) na utambuzi wa herufi za macho (OCR) ni tawi la maono ya kompyuta na utambuzi wa ruwaza linalolenga kutoa maandishi kutoka kwa picha kiotomatiki na kwa usahihi. Maandishi yaliyobadilishwa kuwa ya kidijitali yanaweza basi kuwa rasilimali muhimu kwa kazi mbalimbali za NLP (Boroş et al., 2020; Ignat et al., 2022; Lopresti, 2008; Van Strien et al., 2020). Kutengeneza seti za data za HTR/OCR za ugawaji na unukuzi wa kiwango bora ni muhimu ili kufanya utambuzi sahihi kwa lugha yoyote. Modeli zilizofunzwa kwa kazi kadhaa za NLP na uchanganuzi wa hati zinafanya vibaya kwenye lugha zenye rasilimali chache, zikiwemo lugha nyingi za Afrika (Adebara et al., 2025; Costa-Jussà et al., 2022), kwa sehemu kutokana na ukosefu wa data zoezi za ubora wa juu kwa mahitaji maalumu – ikiwemo HTR/OCR (Belay et al., 2020; Oni and Asahiah, 2020).

Kwa sababu hizi, ni muhimu kuunda seti za data za HTR kwa nyaraka za kisasa na za kihistoria zilizoandikwa katika lugha za Afrika. Kazi ya hivi karibuni imefanywa ili kukusanya seti za data za kihistoria kwa miswada maalum ya lugha za Afrika Mashariki na Magharibi (Belay et al., 2024; Yousuf et al., 2025).

Kabla ya ukoloni wa Ulaya, lugha kadhaa za Afrika Magharibi ziliandikwa kwa Ajami (Ngom, 2016; Ngom et al., 2023), orthografia zilizorekebishwa za hati ya Kiarabu, ambazo zilitofautiana na alfabeti "sanifu" ya Kiarabu kwa kujumuisha baadhi ya herufi na alama za matamshi za kipekee. Tashkīl ni alama za matamshi za hati ya Kiarabu zinazotumika kwa uwekaji irabu, ukosefu wa uwekaji irabu, au urudufishaji wa konsonanti. Zinapatikana kila mahali katika miswada kadhaa ya lugha za Afrika na ni muhimu kusoma maandishi. Kinyume chake, tashkīl huandikwa kwa hiari katika lugha maarufu zaidi za hati ya Kiarabu barani Asia (kwa mfano, Kiarabu, Kiajemi, Kiurdu). Hili linaonekana moja kwa moja katika ukosefu wa alama za matamshi katika data ya mafunzo ya awali kwa modeli za utambuzi, jambo linalosababisha viwango vya juu vya makosa ya herufi (CER) kwa utambuzi wa maandishi ya Ajami (Yousuf et al., 2025).

## 2. Seti ya Data na Ukusanyaji

Tumekusanya miswada 19 ya Wolof Ajami ya karne ya 20 inayojumuisha jumla ya mistari 4,743 na kurasa 313. Muswada mrefu zaidi katika seti ya data una mistari 1,151 (kurasa 76), wakati mfupi zaidi una mistari 31 (kurasa 3). Seti ya data ina wastani wa mistari 249.6 na kurasa 16.5 kwa kila hati. Ingawa miswada ya kihistoria ya Afrika Magharibi ilishughulikia mada nyingi (kwa mfano, maandiko ya kisheria na kisayansi, historia, fasihi, n.k.) (Ngom, 2017), seti yetu ya data ina miswada 9 ya nathari na miswada 10 ya ushairi. Asili ya miswada yote ni Touba, Senegal.

Kuna miswada 8 iliyoandikwa kwa mkono na miswada 11 iliyochapishwa, yote ikiwa katika mtindo wa kaligrafia wa Maghrebi. Tumepata miswada yetu kutoka kwenye mkusanyiko wa Ajami wa Chuo Kikuu cha Boston, hasa kutoka kwenye hazina za "The Four Languages" na "African Ajami Library". Seti ya data imeelezwa kwa kina katika Jedwali la 1.

p02-01.png

Jedwali 1: Maelezo ya seti ya data ya miswada ya Wolof Ajami.

Tunatoa seti yetu ya data (Yousuf et al., 2026) katika muundo wa ALTO (Analyzed Layout and Text Object). Seti hii ya data yenye muundo wa ALTO ina na inaunganisha picha za muswada za ubora wa juu, viwianishi vya poligoni (yaani, visanduku vya mipaka) kwa ajili ya ugawaji wa kanda na mistari kwa mikono, mpangilio wa mistari, na unukuzi wa mikono.

Tunafuata itifaki kali ya ufafanuzi ili kuunda seti hii ya data ya Wolof Ajami. Tunatumia eScriptorium (Kiessling et al., 2019) kwa majaribio yetu, ambayo ni mfumo wa kunakili kidijitali na kuunda zana za utambuzi kwa nyaraka za kihistoria. Jukwaa linaweza kutumika kuorodhesha miswada, kuunda data ya ugawaji na unukuzi kwa mikono au kiotomatiki, na kuingiza na kuboresha modeli za utambuzi. Kila muswada ulinakiliwa kwanza na mtaalamu wa filolojia mwenye utaalamu katika Wolof Ajami na kisha kupitiwa kwa kujitegemea kwa ajili ya kurekebisha makosa baadaye.

Kuunda unukuzi wa kidijitali wa nyenzo za kihistoria mara nyingi kunaweza kuhitaji mbinu maalum za kuingiza data, kwani othografia za kihistoria wakati mwingine hazipatikani kwa urahisi kwenye kibodi za kisasa za kompyuta. Kwa kuwa herufi za Kilatini zililazimishwa kwa wasemaji wa Wolof wakati wa utawala wa kikoloni, hakuna kibodi kinachopatikana cha kuandika katika tahajia ya kihistoria ya Wolof Ajami. Ingawa kunaweza kuwa na kibodi za mtandaoni za Ajami, mara nyingi kibodi hizi zimeundwa kwa ajili ya tahajia za kisasa za Ajami ambazo zilisawazishwa katika miongo michache iliyopita badala ya tahajia za kimapokeo. Ili kurekebisha hili, tumeunda kibodi ya Keyman yenye vipimo vinavyoakisi orodha ya herufi zinazohitajika kunakili miswada ya kihistoria ya Wolof. Keyman Developer ni jukwaa la kibodi la bure na programu huria linaloweza kutumika kuunda mbinu ya kuingiza data kwa lugha na mfumo wowote wa uandishi (Showalter, 2016; Santos and Harrigan, 2020). Pia tunatoa kibodi hii ya kihistoria ya Wolof Ajami ya maandishi kama programu huria (Yousuf, 2026).

p03-01.png

Jedwali la 2: Mkusanyiko wa modeli za utambuzi za OpenITI kwa lugha za kihistoria za hati ya Kiarabu.

## 3. Majaribio ya Msingi

Tunapanua kazi yetu kwa kutathmini modeli zilizopo za HTR/OCR za hati ya Kiarabu kwenye data ya Wolof Ajami. Tunachagua mkusanyiko wa modeli za utambuzi zilizofunzwa kwenye miswada ya kihistoria iliyoundwa na Open Islamicate Texts Initiative (OpenITI), kikundi cha utafiti cha taasisi nyingi kinachochunguza maandiko ya Kiislamu katika lugha tofauti (kwa mfano, Kiarabu, Kiajemi, Kiurdu, Kituruki cha Ottoman) (Miller et al., 2018; Romanov et al., 2019). Modeli hizi zimefafanuliwa kwa kina katika Jedwali 2. Kwa kuwa modeli hizi zimefunzwa kwenye lugha mbalimbali, ikiwemo Kiarabu sanifu, na mitindo mbalimbali ya kaligrafia katika mazingira yenye uhaba wa rasilimali (Kiessling et al., 2024), zinafaa kwa tafiti zetu. CER ilitumika kama kipimo chetu cha tathmini.

p03-02.png

Jedwali 3: Matokeo ya msingi ya modeli za utambuzi wa maandishi ya kihistoria ya Kiarabu kwa seti ya data ya miswada ya Wolof Ajami.

## 3.1. Matokeo na Uchambuzi

Kama inavyoonekana katika Jedwali 3, tunaona CER za juu wakati modeli hizi zilizopo za utambuzi wa miswada ya kihistoria ya Kiarabu zinapojaribu kunakili miswada ya Wolof Ajami. Tunapata kuwa MS Mellon Print inafanya vizuri zaidi wakati wa kunakili maandishi ya Wolof, ikiwa na CER ya 0.625. Haishangazi kwamba modeli ya kipekee ya Kiurdu (Urdu Print) inafanya vibaya zaidi kwenye seti yetu ya data kwani Kiurdu, kinachozungumzwa hasa Pakistan, karibu kila mara huandikwa kwa mtindo wa kaligrafia wa Nasta'liq – ambao haupo katika tamaduni za miswada za Afrika Magharibi. Kinyume chake, modeli ya Generalized ndiyo modeli pekee iliyofunzwa kwa mtindo wa kaligrafia wa Maghrebi, ambao ndio mtindo pekee unaounda seti yetu ya data ya Wolof, lakini inafanya vibaya zaidi kuliko MS Mellon Print na MS Pretrained – zote mbili ambazo hazikuonyeshwa mtindo wa Maghrebi wakati wa mafunzo ya awali. Kuna kushuka kwa CER kwa takriban ~0.10 kati ya modeli ya Generalized na Ottoturk, ikigawanya kwa ufanisi modeli tatu za juu na nne za chini kiutendaji.

p04-01.png

Kielelezo 1: Ukweli halisi na unukuzi wa kiotomatiki wa mstari kutoka "Yeneen mbindum Serigne Mor Kayre".

p04-02.png

Kielelezo 2: Herufi za mwandiko wa Kiarabu zinazotumika katika Wolof, lakini hazitumiki katika lugha maarufu za Asia zenye mwandiko wa Kiarabu kama Kiarabu, Kiajemi, n.k.

Haishangazi, modeli zetu zilizotathminiwa zinashindwa kutambua alama nyingi za matamshi za mwandiko wa Kiarabu. Ingawa alama hizi za matamshi zipo katika lugha zilizojumuishwa katika mafunzo ya awali ya modeli hizi, hazitumiki sana katika mazoezi. Zaidi ya hayo, modeli pia hazina uwezo wa kutambua herufi na alama za matamshi za kipekee zilizopo katika tahajia ya Wolof Ajami (Kielelezo 2) na ambazo hazijawakilishwa katika data zoezi za modeli hizi. Mfano wa kiubora unaonyeshwa katika Kielelezo 1.

Tunaona kwa ubora katika mifano mingi kwamba modeli tatu za juu zinatambua vizuri zaidi muundo wa jumla wa mistari ya ukweli wa msingi. Ingawa unukuzi wa modeli za MS Mellon Print, MS Pretrained, na Generalized hazina alama za matamshi na haziwezi kutambua herufi za kipekee za Wolof, mara kwa mara zinazalisha maneno yenye urefu sawa na yale yanayopatikana katika mstari wa ukweli wa msingi. Kinyume chake, maneno marefu zaidi yanazalishwa na modeli za Mellon Ottoturk Print na Mellon Print.

Herufi katika mwandiko wa Kiarabu mara nyingi huwa na nukta juu au chini ya grafimu msingi (inayojulikana kama i'jām). Hizi zinatofautiana na tashkīl kwa kuwa ni sehemu ya herufi yenyewe na ni lazima katika uandishi. Hata hivyo, tofauti ya kuonekana kati ya i'jām na tashkīl ni changamoto inayojulikana na maarufu katika utambuzi wa mwandiko wa Kiarabu (Faizullah et al., 2023; Kasem et al., 2023). Tunaona pia kwamba modeli za utambuzi zilizotathminiwa mara nyingi zinatambua kimakosa herufi ya Kiarabu isiyo na i'jām kama herufi sawa yenye i'jām. Hata hivyo, matumizi makubwa ya tashkīl kwenye herufi zisizo na i'jām yamepelekea zaidi modeli kuzalisha tu herufi zenye i'jām badala yake. Lutf et al. (2014) wamejikita katika changamoto hii ya alama za matamshi katika utambuzi wa maandishi ya Kiarabu kwa lugha ya Kiarabu. Matumizi yaliyoenea zaidi ya alama za matamshi katika othografia za Ajami yanahitaji kuendeleza utafiti huu katika kazi za baadaye.

## 4. Hitimisho

Katika makala hii tunatoa seti ya data ya kwanza kabisa ya utambuzi wa maandishi yaliyoandikwa kwa mkono na utambuzi wa herufi za macho kwa hati za Kiajami za Wolof. Seti yetu ya data ya programu huria ina picha za ubora wa juu za miswada 17, ugawaji wa mikono kwa kiwango cha eneo na mstari, na unukuzi wa kidiplomasia uliotolewa na wataalamu. Tunatoa pia kibodi maalumu ya Wolof Ajami kama nyenzo ya wazi kwa manufaa ya watafiti wa wakati ujao. Seti ya data haikomei tu kwa HTR/OCR kwani watafiti wanaweza kutumia maandishi yaliyobadilishwa kuwa ya kidijitali kwa kazi mbalimbali za uchakataji wa lugha asilia.

Tumepanua kazi yetu kwa kutathmini mkusanyiko wa modeli za utambuzi wa maandishi ya Kiarabu za OpenITI mahsusi kwa miswada ya kihistoria kwenye seti yetu ya data. Tunagundua kuwa modeli hizi zilizopo huzalisha viwango vya juu vya makosa ya herufi vya 61–81% wakati wa kujaribu kunakili maandishi ya Kiajami ya Wolof. Modeli hizi zinafanya vibaya kutokana na ukosefu wa data zoezi sahihi kwa tahajia ya Wolof Ajami. Matumizi makubwa ya alama za matamshi za hati ya Kiarabu na herufi za kipekee za hati ya Kiarabu katika Wolof, ambazo hazipo katika lugha za mafunzo ya awali za modeli hizo (yaani, Kiarabu, Kiajemi, Kiurdu, Kituruki cha Ottoman), huchangia utendaji duni wa modeli hizo.

Tunatumaini kwamba seti hii ya data itaboresha modeli za utambuzi kwa lugha mbalimbali na kuchochea uundaji wa seti zaidi za data za HTR/OCR kwa makumi ya lugha nyingine za Afrika zenye mila za maandishi ya Ajami (Mumin, 2014).

## 5. Shukrani

Tungependa kwa masikitiko kutambua kifo cha Elhadji Djibril Diagne. Ujuzi wake mkubwa wa isimu ya Wolof na maandishi ya kale ulikuwa muhimu sana kwa kazi hii, na atakumbukwa kwa upendo na wapendwa wake na wenzake katika fani hii.

Kazi hii imefadhiliwa kwa sehemu na The Swedish Graduate School of Digital Philology kupitia Swedish Research Council (ruzuku 2022-06343); na kwa Riksbankens Jubileumsfond, ruzuku M24-0028: Echoes of History: Analysis and Decipherment of Historical Writings (DESCRYPT).

## Maelezo

1 https://keyman.com/

2 https://keyman.com/developer/

3 https://openiti.org/

## 6. Marejeo

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating llm performance on african languages. arXiv preprint arXiv:2502.19582.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman,

Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. 2022b. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391.

Birhanu Belay, Tewodros Habtegebrial, Million Meshesha, Marcus Liwicki, Gebeyehu Belay, and Didier Stricker. 2020. Amharic ocr: an end-to-end learning. Applied Sciences, 10(3):1117.

Birhanu Hailu Belay, Isabelle Guyon, Tadele Mengiste, Bezawork Tilahun, Marcus Liwicki, Tesfa Tegegne, and Romain Egele. 2024. A historical handwritten dataset for ethiopic ocr with baseline models and human-level performance. In International Conference on Document Analysis and Recognition, pages 23–38. Springer.

Emanuela Boroş, Ahmed Hamdi, Elvys Linhares Pontes, Luis-Adrián Cabrera-Diego, Jose G Moreno, Nicolas Sidere, and Antoine Doucet. 2020. Alleviating digitization errors in named entity recognition for historical documents. In Proceedings of the 24th conference on computational natural language learning, pages 431–441.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Cheikh M Bamba Dione, David Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, et al. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. arXiv preprint arXiv:2305.13989.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. arXiv preprint arXiv:2211.03263.

Safiullah Faizullah, Muhammad Sohaib Ayub, Sajid Hussain, and Muhammad Asad Khan. 2023. A survey of ocr in arabic language: applications, techniques, and challenges. Applied Sciences, 13(7):4584.

Oana Ignat, Jean Maillard, Vishrav Chaudhary, and Francisco Guzmán. 2022. Ocr improves machine translation for low-resource languages. arXiv preprint arXiv:2202.13274.

Mahmoud SalahEldin Kasem, Mohamed Mahmoud, and Hyun-Soo Kang. 2023. Advancements and challenges in arabic optical character recognition: A comprehensive survey. ACM Computing Surveys.

Benjamin Kiessling, Gennady Kurin, Matthew Thomas Miller, and Kader Smail. 2024. Advances and limitations in open source arabic-script ocr: A case study. arXiv preprint arXiv:2402.10943.

Benjamin Kiessling, Robin Tissot, Peter Stokes, and Daniel Stökl Ben Ezra. 2019. escriptorium: an open source platform for historical document analysis. In 2019 international conference on document analysis and recognition workshops (icdarw), volume 2, pages 19–19. IEEE.

Daniel Lopresti. 2008. Optical character recognition errors and their effects on natural language processing. In Proceedings of the second workshop on Analytics for Noisy Unstructured Text Data, pages 9–16.

Mohammed Lutf, Xinge You, Yiu-ming Cheung, and CL Philip Chen. 2014. Arabic font recognition based on diacritics features. Pattern Recognition, 47(2):672–684.

Matthew Thomas Miller, Maxim G Romanov, and Sarah Bowen Savant. 2018. Digitizing the textual heritage of the premodern islamicate world: Principles and plans. International Journal of Middle East Studies, 50(1):103–109.

Meikal Mumin. 2014. The arabic script in africa: understudied literacy. In The Arabic Script in Africa, pages 41–76. Brill.

Fallou Ngom. 2016. Muslims beyond the Arab world: The odyssey of ajami and the Muridiyya. Oxford University Press.

Fallou Ngom. 2017. West african manuscripts in arabic and african languages and digital preservation. In Oxford research encyclopedia of African history.

Fallou Ngom, Daivi Rodima-Taylor, and David Robinson. 2023. ajamī literacies of africa: The hausa, fula, mandinka, and wolof traditions. Islamic Africa, 14(2):119–143.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, et al. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Olalekan Joseph Oni and Franklin Oladiipo Asahiah. 2020. Computational modelling of an optical character recognition system for yorùbá printed text images. Scientific African, 9:e00415.

Maxim Romanov, Matthew Thomas Miller, Sarah Bowen Savant, and Masoumeh Seydi. 2019. Open islamicate texts initiative: A machine-readable corpus of texts produced in the premodern islamicate world (poster). In Digital Humanities 2019 Conference Papers (9-12 July 2019). Utrecht University, 2019.

Eddie Antonio Santos and Atticus Harrigan. 2020. Design and evaluation of a smartphone keyboard for plains cree syllabics. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 88–96.

Esther H Showalter. 2016. Mobile device keyboard customization for a newly constructed orthography of a rural west african language. In Proceedings of the Eighth International Conference on Information and Communication Technologies and Development, pages 1–4.

Daniel Van Strien, Kaspar Beelen, Mariona Coll Ardanuy, Kasra Hosseini, Barbara McGillivray, and Giovanni Colavizza. 2020. Assessing the impact of ocr quality on downstream nlp tasks.

Oreen Yousuf, Abdulmalik Aminu, Musa Salih Muhammad, Bashir Usman, Mustapha Kurfi Hashim, Joakim Nivre, Beáta Megyesi, and Christian Høgel. 2025. A handwritten text recognition dataset for ajami manuscripts in fulfulde and hausa. In International Conference on Document Analysis and Recognition, pages 620–637. Springer.

## 7. Marejeo ya Rasilimali za Lugha

Yousuf, Oreen. 2026. Wolof Ajami Keyboard. Keyman keyboard to transcribe Wolof Ajami manuscripts. The keyboard is designed specifically to transcribe the Wolof Ajami manuscripts sourced from Boston University used in this paper: https://github.com/oyousuf/Ajami-Manuscript-Keyboards.

Yousuf, Oreen and Diagne, Elhadji Djibril and Nivre, Joakim and Megyesi, Beáta and Høgel, Christian. 2026. Wolof Ajami Handwritten Text Recognition Dataset. Handwritten and Printed Wolof Ajami manuscripts for HTR and OCR: https://doi.org/10.5281/zenodo.15691685.
