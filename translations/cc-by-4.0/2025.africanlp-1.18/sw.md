> Machine translation (sw) of "Challenges and Limitations in Gathering Resources for Low-Resource Languages: The Case of Medumba" by Tatiana Moteu Ngoli, Mbuh Christabel, Njeunga Yopa, https://aclanthology.org/2025.africanlp-1.18/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Changamoto na vikwazo katika kukusanya rasilimali kwa lugha zenye rasilimali chache: kesi ya Medumba

Tatiana Moteu Ngoli, Mbuh Christabel, Njeunga Yopa

**Taasisi**  
Tatiana Moteu Ngoli1,2, MBUH Christabel1, NJEUNGA YOPA1  
1Metchoup 2Data Science Group, Heinz Nixdorf Institute, Paderborn University,  


## Muhtasari

Lugha zenye rasilimali chache zinakabiliwa na changamoto kubwa katika uchakataji wa lugha asilia kutokana na uhaba wa data zilizofafanuliwa, rasilimali za lugha, na ukosefu wa usanifishaji wa lugha, ambao husababisha tofauti katika sarufi, msamiati, na mifumo ya kuandika. Tatizo hili linazingatiwa hasa katika lugha nyingi za Afrika, ambazo hupunguza sana uwezo wao wa kutumika. Ili kuziba kizuizi hiki, gazeti hili linachunguza changamoto na mipaka ya kukusanya data kwa ajili ya lugha ya Medomba, lugha ya Grassfields Bantu inayozungumzwa nchini Cameroon, katika mukhtadha wa mchakato wa lugha ya asili. Tunalenga hasa utambulisho wa lugha hii, ikiwa ni pamoja na muundo wake wa kisarufi na kiistilahi. Matokeo yetu yanaangazia vizuizi muhimu, vikiwemo (1) changamoto za kuchapa na kusimba maandishi ya Kilatini, (2) kukosekana kwa tafsiri sanifu za istilahi za kiufundi na za kisayansi, na (3) changamoto ya uhaba wa rasilimali za kidijitali na vikwazo vya kifedha, hivyo kukazia haja ya kuboresha mikakati ya data na ushirikiano ili kuendeleza utafiti wa kikokotozi kuhusu lugha za Afrika. Tunatumai kwamba utafiti wetu utatoa maelezo kwa maendeleo ya zana na sera bora ili kufanya mifumo ya maarifa iwe na ufikiaji zaidi kwa wasemaji wa lugha zenye rasilimali chini sana. Tunajadili pia uwakilishi wa lugha, ukusanyaji wa data, na maendeleo ya korasi sambamba.

## 1 Utangulizi

Eneo la uchakataji wa lugha asilia (NLP) limetengeneza maendeleo makubwa katika kuboresha lugha zenye rasilimali chache katika miaka ya hivi karibuni. Hata hivyo, lugha nyingi bado hazijawakilishwa kwa kiasi kinachotosha katika lingustiki ya kompyuta. Hivyo ndivyo ilivyo kwa Medumba, lugha ya Kameruni inayozungumzwa na watu 200.000 hivi magharibi mwa nchi hiyo. Utafiti umefanywa kuhusu lugha hii maalum lakini utafiti huu unarudi nyuma hadi miaka ya 90, na unalenga hasa vipengele vyake vya sarufi, muundo, na kifonolojia (Nganmou, 1991, Tchiegang, 1978, Kachin, 1990). Zaidi ya hayo, watafiti wa NLP wameunda seti za data za vigezo na korasi sambamba zinazoshughulikia familia maalum za lugha, kama vile MasakhaNER (Adelani et al., 2021), korasi ya Sawa (De Pauw et al., 2009), MasakhaNEWS (Adelani et al., 2023), WebCrawl African (Vegi et al., 2022) lakini, bila kujumuisha baadhi ya lugha zenye rasilimali chache sana kama vile Medumba.

p01-01.png

Picha 1: Uwakilishi wa lugha ya Medumba

Lugha inachukuliwa kuwa lugha yenye rasilimali chache kwa sababu ya rasilimali zake za lugha na data zilizopungua, na kusababisha changamoto katika NLP katika kujifunza mifumo imara ya lugha (Magueresse et al., 2020). Kwa upande mwingine, Joshi et al. (2021) hugawanya lugha katika madaraja sita kulingana na upatikanaji wa data iliyoandikwa na isiyoandikwa: (The Left-Behinds (0), (The Scraping-Bys (1), The Hopefuls (2), The Rising Stars (3), The Underdogs (4), na The Winners (5). Katika umbo lililorahisishwa, lugha za darasa 0 hazina data iliyolebelwa wala isiyo na lebo; lugha za darasa 1-4 zina data isiyo na lebo, lakini kiasi chao cha data iliyolebelwa kinatofautiana kutoka kuwepo kidogo sana hadi kubwa na, lugha za darasa 5 zina kiasi kikubwa cha data iliyolebelwa na isiyo na lebo. Hata hivyo, lugha ya Medumba inaweza kutoka katika darasa 0 au 1 kwa sababu ni vigumu sana kupata rasilimali zinazopatikana, hivyo kuonyesha hitaji la uchunguzi zaidi wa lugha hii mahususi.

Utafiti huu unachunguza mbinu za kujenga rasilimali za NLP kwa lugha ya Medumba, ikichangia katika lengo la pana la kuboresha teknolojia ya lugha kwa lugha za Kiafrika. Uchambuzi wetu ulilenga hasa kujibu swali la utafiti: Ni changamoto gani na vikwazo gani vya kukusanya na kuandika lugha yenye rasilimali chache sana? Ili kujibu swali hili, tulitengeneza korasi sambamba ya Kifaransa-Medumba yenye sentensi 2050 zilizotafsiriwa na mwanaisimu wa kitaalamu.

"Utafiti wetu unaonyesha pengo kubwa katika uainishaji kati ya lugha ya chanzo (Kifaransa) na lugha ya lengo (Medumba), na kuifanya iwe vigumu kupata maneno yanayolingana kwa sababu ya utata wa lugha. Twatoa muhtasari wa michango mikubwa ya gazeti hili kama ifuatavyo:

Tulikusanya sentensi za Kifaransa kutoka kwa vyanzo vya wazi vinavyohusiana na mazingira ya Afrika kutoka kwenye wavuti na kumuuliza mtaalamu wa lugha kutafsiri

Tunataja mazingira ya lugha na mbinu zilizotumika kutafsiri sentensi

Tunawasilisha matokeo ya baadhi ya mifano ya msingi na kujadili utendaji wao

Tunaangazia changamoto na vikwazo vilivyojitokeza wakati wa ukusanyaji wa data na kupendekeza suluhisho za kuzitatua

## 2 Kazi Zinazohusiana

Katika sehemu hii, tunatoa muhtasari wa masomo yanayohusiana na lugha zenye rasilimali chache sana, hasa Medumba.

Utafiti wa lugha za Kamerun hivi karibuni umeona mageuzi katika uwanja wa NLP. Echu (2004) alichunguza wingilugha na sera ya lugha tangu kipindi cha ukoloni wa Kamerun huku Olson na Meynadier (2015) wakitathmini utamkaji na fonolojia ya trili za bilabia na irabu katika Medumba. Zaidi ya hayo, sintaksi ya vitegemezi vya A´ katika Kibamileke Medumba imekuwa ikichunguzwa (Keupdjio, 2020), na hivi karibuni zaidi, Zimmermann na Kouankem (2024) wanajadili utekelezaji wa kimuundo wa mkazo wa kitofautishi katika lugha ya Kibantu ya Grassfields, Kibamileke Medumba, na Kouankem (2022) anachambua mwingiliano kati ya muundo wa kisintaksia na matokeo ya semantiki ya miundo ya vitenzi vya mfululizo katika Medumba. Ingawa tafiti hizi zinachunguza lugha ya Medumba, zinalenga zaidi muundo wa sintaksi na kipengele cha semantiki cha lugha, bila kuonyesha changamoto za kutafsiri maandishi katika lugha ya Medumba. Katika utafiti huu, tunachunguza changamoto za kukusanya rasilimali katika Medumba kwa kugundua mbinu, changamoto na baadhi ya mbinu zinazotumika kutafsiri sentensi kutoka kwa lugha ya chanzo hadi lugha ya Medumba.

p02-01.png

Kielelezo cha 2: Mti wa familia wa lugha ya Medumba.

## 3 Lugha ya Medumba

## 3.1 Usuli

Lugha ya Medumba (mèdu m̂bà) ni lugha ya Bamileke inayozungumzwa hasa nchini Kamerun katika idara ya Ndé, mkoa wa Magharibi, na makazi makuu ikiwa ni Bangangté, Bangoulap, Bakong, Bahouoc, Bagnoun, Bawouok, Tonga, Bamaha, Bagnoun. Pia inazungumzwa katika Kaskazini-Magharibi na Bahouoc katika wilaya ya Bali (maelezo zaidi yanaweza kupatikana katika Kielelezo 2). Kulingana na Ethnology, lugha hii inatoka familia ya lugha za Kiniger-Kongo, kundi la Mashariki la Grassfields, na kikundi cha kati cha Bamileke chenye wasemaji zaidi ya 210.000 (htt, 2018). Medumba ni ya eneo la 9 la lugha za Kusini mwa Grassfield, ikiwa na msimbo wa Alcam [997] (BIKOI, 2018). Lugha ya Medumba ina toleo la lahaja linaloitwa nsî ntun̄ linalozungumzwa Tonga, Bandounga, Bassamba na sehemu ya Bazou. Toleo la marejeleo sanifu linajulikana kama bangangte.

Lugha ya Medumba inatawaliwa na seti ya kanuni. Kwa upande wa mofolojia, Medumba ni ya silabi moja, yaani, mofimu za lugha hii awali huundwa kwa silabi moja. Tunaweza kuwa na mifano kama t´α/baba, m´α/mama, nkʉǹ/habari, f´α/kazi, nvəǹ/kiongozi, n.k. Pia tunapata maneno ya silabi mbili na silabi tatu kama: ngəl̀áη/ami au shangazi wa upande wa baba, mϵǹntʉǹ/mtu yeyote, ngàzìt́ə/mwanafunzi, n.k. Mofimu za lugha ya Medumba huwaanza kwa konsonanti na toni huashiri hasa kwenye irabu na konsonanti η. Irabu, kwa upande mwingine, daima huchukua nafasi ya kati na ya mwisho katika neno. Madarasa ya kisarufi ya lugha hii ni nomino, vihusishi, vielezi, vivumishi, viunganishi, vitenzi na viwakilishi. Kuna makundi 5 ya majina, ikiwa ni pamoja na makundi 3 ya pekee (makundi 1, 3 na 5) na makundi mawili ya wingi (makundi 4 na 6). Utaratibu wa uundaji wa maneno ya wingi hutofautiana kulingana na aina ya nomino husika. Kwa jumla, neno (ba) hutumiwa kama alama ya wingi. Majina ambatani huandikwa kama neno moja. Kisintaksia, sentensi katika Medumba kwa ujumla hufuata muundo wa SVO (Kiima-Kitenzi-Yambwa). Seti ya kanuni za tahajia inatawala lugha hii. Kanuni zifuatazo hutumika kama mifano:

Usiandike konsonanti ileile mara mbili katika neno. Hii ingemaanisha tu kwamba ikiwa wakati wa matamshi, twaona sauti mara mbili, twaweka badala ya ile ya kwanza sauti iliyo karibu na ya kwanza, isipokuwa sauti ya kwanza itenganishwe na ile ya pili na kituo cha kikoromeo. Mfano: bϵt̀tə itaandikwa bϵd̀tə , sà´

Irabu /O/ haijawekwa kamwe kabla ya /g/ na /η/ hata kama inasikika wakati wa kutamka neno. Mfano: lɔη itakuwa likoandikwa loη katika neno hili; alama ya o haikusomwa /ou/ kama inavyohitajika na herufi zake, bali inasomwa kama /ɔ/

Fonolojia ya Medumba inajengwa na herufi 32 ikiwa ni pamoja na irabu kumi (10), konsonanti 22 na toni tano (5). Irabu tofauti za lugha ya Medumba ni / a, e, ∂, ϵ, i, u, 0, α, o, O /. Kulingana na vigezo vya kuelezea, Jedwali 1 na Jedwali 2 hutoa muhtasari wa uainishaji wa vokali zake tofauti.

Irabu za lugha ya Medumba zinaweza kuwa funge, nusu-funge, nusu-wazi au wazi. Kati ya vokali hizi, tuna jozi mbili za vokali ambazo zinawakilishwa tofauti katika herufi, lakini zinasomwa kwa njia sawa. Hizi ni (i / e na u na o). Dhana ya upumuaji ni muhimu katika kutofautisha uandishi na usomaji. Konsonanti ni b, d, c, k, f, s, g, j, h, sh, gh, l, m, n, v, z, y, η, ny, ', w na ts. Zaidi ya hayo, Kouankem (2012) anafupisha herufi hizi kulingana na mahali pa kutamkia kama ifuatavyo, toni za kipunje zinazopatikana katika lugha ya Medumba ni toni ya juu, toni ya chini na toni ya kati. Toni zilizobadilishwa ni: toni inayoshuka na toni inayopanda. Katika maandishi ya lugha hii, toni ya juu na toni ya chini hazionyeshiwi.

p03-01.png

Jedwali 1: Irabu za Kimedumba

## 3.2 Ukusanyaji wa Data

Tulifanya kazi hasa kwenye tafsiri ya sentensi 2050 kutoka Kifaransa hadi Kimedumba zilizokusanywa mtandaoni. Sentensi zinatokana na makundi mbalimbali na zinatokana na muktadha wa Afrika (k.mf. Un seul projet est réalisé au Cameroun ou dans le cadre de la CEMAC un vaste programme de production d'engrais à la mesure des besoins de notre agriculture); Mifano zaidi inapatikana katika Picha 3. Utafiti huu uliwezesha kutambua vikwazo maalumu vilivyohusishwa na ukosefu wa maneno sawa na tofauti katika uainishaji wa lugha kati ya Kifaransa na Medumba. Ili kushinda changamoto hizi, tulichukua njia ya kimantiki ikiwa ni pamoja na:

Kushauriana na wasemaji asilia na nyaraka zilizopo kuhusu lexicon ya Medumba

Kutumia mbinu tafsiri kama vile maelezo na marekebisho

Uundaji wa maneno au neolojia huku ukizingatia kanuni za kisarufi za lugha lengwa

Uthibitishaji wa tafsiri na kamati ya maendeleo ya lugha ya Medumba

## 4 Mbinu

Tulifanya utafiti wa ubora uliotokana na uchambuzi wa majadiliano kutoka majukwaa ya mtandaoni na watengenezaji wa maudhui ya Afrika. Tulitoa uchunguzi ili kutambua matatizo na mahangaiko yatokeayo mara kwa mara yanayokabiliwa na wachangiaji. Ili kuiboresha tafsiri hiyo, tuliuliza wakati wowote tulipokabili neno tata ambalo tafsiri yake haikuwa wazi mara moja. Kwa hivyo, tulithibitisha kutokuwepo kwa neno hilo mwenyewe kabla ya kuendelea na kutumia mbinu maalum ya tafsiri. Kwa baadhi ya maneno, tulichukua msukumo kutoka kwa maelezo yao kwa Kifaransa ili kuyatafsiri. Zaidi ya hayo, tulichukua msukumo kutoka kwa kanuni ya kuunda kategoria ya kisarufi itakayotafsiriwa katika lugha lengwa ili kuunda neno jipya linaloashiria istilahi hiyo katika lugha chanzo.

p04-01.png

Jedwali 2: Konsonanti za Medumba

p04-02.png

Kielelezo 3: Sampuli ya sentensi zilizotafsiriwa.

## 4.1 Medumba Dataset

Seti ya data ya Medumba ni toleo lililotafsiriwa la sentensi za Kifaransa zilizokusanywa kutoka kwenye hazina za programu huria kama vile GitHub, zinazoshughulikia mada nyingi. Baada ya usindikaji wa awali, tunatumia vipashio msingi 31,679 kufunza mifano yetu ya msingi. Takwimu za seti ya data zinaonyeshwa kwenye Jedwali 3. Zaidi ya hayo, tuligawanya seti ya data katika mafunzo na majaribio ili kufunza mifano yetu ya msingi kama ilivyonyeshwa katika 4.

## 4.2 Utendaji wa Mifumo ya Msingi

Ili kufanya majaribio yetu, tulichagua kurekebisha kwa undani mifano maalum ya tafsiri ya mashine iliyofunzwa awali, kwani korasi yetu sambamba inajumuisha Medumba, lugha isiyosaidiwa na mifano mingi iliyopo. Njia hii inaruhusu mfano kujifunza mifumo ya tafsiri maalum kwa Medumba. Kwa mfano, tulifanya uboreshaji wa mifano kama vile opus-mt-fr-en, mbart50, na t5-small. Matokeo yanaripotiwa kwenye Jedwali 5.

Kama metrics, twatumia:

BLEU (Bilingual Evaluation Understudy): Metriki ambayo huhesabu usahihi wa n-gramu kwa urefu mbalimbali wa n-gramu (kwa kawaida 1 hadi 4) na huchanganya alama hizi kwa kutumia wastani wa kijiometria. Pia inatia ndani adhabu fupi ya kushughulikia suala la tafsiri fupi kupita kiasi.

COMET (Kipimo Kilichoboreshwa cha Kutathmini Tafsiri kati ya Lugha): Kipimo kinachotumia mifano ya ujifunzaji wa mashine kutathmini tafsiri. Tofauti na metriki za kawaida, haitegemei tu milinganisho ya maandishi ya kijuujuu. Inapima tafsiri kulingana na ufasaha, ukamilifu, na utunzaji wa maana.

TER (Translation Edit Rate): Kipimo kinachohesabu idadi ya chini ya marekebisho yanayohitajika kubadilisha tafsiri ya mashine kuwa moja ya tafsiri rejea. Alama inasawazishwa kwa jumla ya idadi ya maneno katika tafsiri ya marejeleo.

Matokeo yanaonyesha kuwa modeli ya T5-small pekee ndiyo inayopata alama kubwa ya BLEU, wakati modeli mbili nyingine zinaonyesha alama kubwa zaidi za COMET. Kwa kuwa COMET ni yenye ufanisi katika hali zinazohitaji uelewa wa kina wa ubora wa tafsiri, ni muhimu hasa kwa kutathmini tafsiri ambapo usahihi wa muktadha na semantiki ni muhimu zaidi kuliko ulinganifu halisi wa neno kwa neno—kigezo cha tathmini kinacholingana vizuri na sifa za seti yetu ya data ya Medumba. matokeo mengine yalitarajiwa, kutokana na ukubwa mdogo wa seti yetu ya data.

p05-01.png

Jedwali 3: Idadi ya vipashio msingi vya seti ya data

p05-02.png

Jedwali 4: Ugawaji wa seti za data

## 5 Changamoto na vikwazo

Tafsiri ya sentensi 2.050 kutoka Kifaransa hadi Kimedumba ilitatizwa hasa na ukosefu wa istilahi sawa zinazofaa katika lugha lengwa na tofauti za uainishaji kati ya lugha hizo mbili.

## 5.1 Changamoto zinazohusiana na viwango vya programu na usaidizi wa lugha

Lugha ya Medumba hutumia alfabeti ya Kilatini, ambayo huhitaji herufi tata zenye alama za matamshi, na kufanya upigaji chapa uwe mgumu. Mabadiliko ya jukwaa wakati mwingine huvuruga mbinu zilizopo za kuingia, na kusababisha kukata tamaa miongoni mwa washiriki. Aidha, tumekabiliwa na baadhi ya changamoto katika kutafsiri maneno ya kisayansi na kiteknolojia kutokana na kukosekana kwa makubaliano juu ya maneno yanayolingana katika lugha za mitaa. Kwa mfano, istilahi kama vile spammer robots au word processing zilipaswa kutafsiriwa kwa kutumia maelezo marefu katika Medumba, wakati nyinginezo, kama vile JavaScript na thermal power station, zimebaki kutotafsiriwa kutokana na ukosefu wa dhana zinazolingana. Ilikuwa pia haiwezekani kutafsiri dhana za kisayansi kutoka fizikia, kama vile kituo cha nishati ya joto na bwawa la umememaji, kwa sababu hakuna sawa au ukweli ambao unaweza kutoa msukumo kwa ajili ya marekebisho ya kuridhisha ya maneno haya. Baadhi ya istilahi au misemo ya kisheria, kama vile amri, demokrasia, utaratibu, Kamanda wa Nishani ya Taifa ya Thamani na Hali ya Wafanyakazi Wakuu, n.k., hazina visawe katika lugha ya Medumba na zimedumishwa kama ukopaji katika lugha lengwa. Kwa jumla, ukosefu wa vilinganisho vya moja kwa moja katika lugha ya Medumba umeongoza kwenye utumizi wa periphras na kukopa. Kwa upande mwingine, ukosefu wa usawa wa kuandika hufanya upatikanaji wa habari kuwa mgumu. Medumba ina utofauti mkubwa katika uandishi wa maneno na homofoni nyingi, jambo ambalo linazuia utendaji wa injini za utafutaji na marekebisho ya moja kwa moja. Zaidi ya hayo, tofauti katika uainishaji kati ya lugha ya Medumba na lugha ya Kifaransa pia imezuia utafsiri wa dhana maalum kama vile balozi na afisa mteule katika miktadha miwili tofauti sana, lakini lugha ya Medumba inaainisha zote mbili chini ya neno la jumla ngàntùm/envoye.

p05-03.png

Jedwali 5: Matokeo ya msingi. Viwango vilivyoandikwa kwa herufi nzito vinawakilisha alama za juu.

## 5.2 Vikwazo vya kifedha na vifaa

Ukosefu wa ufikiaji wa intaneti thabiti, maktaba za kidijitali na nyenzo za marejeleo umegandamiza kazi kwa kiasi kikubwa na kusababisha gharama kubwa. Zaidi ya hayo, kuna uhaba wa vyombo vya habari vya mtandaoni, kuna majukwaa mengi ya Kiafrika yaliyoundwa, lakini ni machache sana yanayoendeleza Medumba. Lugha ya Medumba ina redio inayoitwa Radio Medumba, hata hivyo inapatikana tu katika idara ya Ndé. Vyombo hivyo vya habari vinatumika kama njia ya kutangaza programu za kujifunza lugha ya Medumba kupitia michezo, hadithi na uenezaji wa maneno mapya yaliyobuniwa na kamati ya maendeleo ya lugha ya Medumba hasa katika eneo la Medumba. Hii inamaanisha kuwa ufikiaji wa redio hii ni mdogo. Kwa kuzingatia hali hii, kwa hivyo tunategemea sana kazi yetu ya ndani ya utafiti.

## 6 Hitimisho

Katika utafiti huu, tunachunguza changamoto na vikwazo vya kukusanya rasilimali kwa lugha yenye rasilimali chache sana: Medumba. Tunawasilisha asili ya lugha, mbinu zilizotumika kutafsiri sentensi kutoka Kifaransa hadi Medumba, na hasa kuonyesha changamoto zilizojitokeza wakati wa mchakato wa tafsiri. Matokeo yetu yanaonyesha kuwa tofauti za uainishaji kati ya lugha chanzi na lugha lengwa huchangia utata wa tafsiri. Ili kukabiliana na vikwazo hivi na kuendeleza hali ya sanaa katika lugha zenye rasilimali chache, utafiti wa baadaye unapaswa kuchunguza mbinu za ziada za kukusanya rasilimali na kuboresha uwezo wa kutafsiri kwa lugha zenye rasilimali chache sana.

## Shukrani

Tatiana Moteu Ngoli anafadhiliwa na Wizara ya Utamaduni na Sayansi ya North Rhine-Westphalia (MKW NRW) ndani ya mradi SAIL chini ya mkopo namba NW21-059D.

## Maelezo

1 https://www.ethnologue.com/language/byv/

2 https://github.com/

3 https://huggingface.co/Helsinki-NLP/opus-mt-fr-en

4 https://huggingface.co/sarubi/mbart-50

5 https://huggingface.co/google/flan-t5-small

6 https://www.languagesafrica.com

7 https://github.com/masakhane-io/lafand-mt

8 https://github.com/masakhane-io/masakhane-mt

## Marejeo

2018. Issue information. IPPR Progressive Review, 25(2):107–107.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Charles BIKOI. 2018. BINAM BIKOI Ch.- (dir.)- Atlas linguistique du Cameroun, 2012, Yaoundé, éd. Cerdotola, 399 p.

Guy De Pauw, Peter Waiganjo Wagacha, and Gilles-Maurice de Schryver. 2009. The SAWA corpus: A parallel corpus English - Swahili. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 9–16, Athens, Greece. Association for Computational Linguistics.

George Echu. 2004. The language question in cameroon. Linguistik online, 18.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2021. The state and fate of linguistic diversity and inclusion in the nlp world. Preprint, arXiv:2004.09095.

Brigitte Kachin. 1990. The phonological adaptation of English loan words in Medumba.

Hermann Sidoine Keupdjio. 2020. The syntax of A’-dependencies in Bamileke Medumba. Ph.D. thesis, Universitu of British Columbia.

Constantine Kouankem. 2012. The syntax of the medumba determiner phrase. Yaounde: University of Yaounde I dissertation.

Constantine Kouankem. 2022. Issues on serial verb constructions in medumba. Language in Africa.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Alise Nganmou. 1991. Modalités verbales: Temps, Aspect et Mode en Mdūmba. Ph.D. thesis, Université de Yaoundé I.

Kenneth Olson and Yohann Meynadier. 2015. On medumba bilabial trills and vowels.

Luc Tchiegang. 1978. Bangangté-deutschkonversationsbuch. Thesis, Saarbrücken: Universität des Saarlandes.

Pavanpankaj Vegi, Sivabhavani J, Biswajit Paul, Abhinav Mishra, Prashant Banjare, Prasanna K R, and Chitra Viswanathan. 2022. WebCrawl African : A multilingual parallel corpora for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 1076–1089, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Malte Zimmermann and Constantine Kouankem. 2024. Focus fronting in a language with in situ marking: The case of mdmbà. Languages, 9(4).
