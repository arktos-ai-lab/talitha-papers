> Machine translation (sw) of "MasakhaNEWS: News Topic Classification for African languages" by David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al-azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda P. Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Gebre, Abdulmejid Tuni Johar, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, Pontus Stenetorp, https://arxiv.org/abs/2304.09972, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MasakhaNEWS: Uainishaji wa Mada za Habari kwa Lugha za Afrika

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al-azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda P. Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Gebre, Abdulmejid Tuni Johar, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, Pontus Stenetorp

**Taasisi**  
David Ifeoluwa Adelani1∗, Marek Masiak1 ∗, Israel Abebe Azime2, Jesujoba Oluwadara Alabi2,  
Atnafu Lambebo Tonja3,6, Christine Mwase4, Odunayo Ogundepo5, Bonaventure F. P. Dossou6,7,8,9,  
Akintunde Oladipo5, Doreen Nixdorf, Chris Chinenye Emezue9,10, Sana Sabah al-azzawi11,  
Blessing K. Sibanda, Davis David12, Lolwethu Ndolela, Jonathan Mukiibi13, Tunde Oluwaseyi Ajayi14,  
Tatiana Moteu Ngoli15, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna,  
Muhidin Mohamed16, Shamsuddeen Hassan Muhammad17, Teshome Mulugeta Ababu18,  
Saheed Salahudeen Abdullahi19, Mesay Gemeda Yigezu3, Tajuddeen Gwadabe, Idris Abdulmumin20,  
Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi21, Iyanuoluwa Shode22, Tolulope Anu Adelani,  
Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo23, Adetola Adeeko, Afolabi Abeeb,  
Anuoluwapo Aremu, Olanrewaju Samuel24, Clemencia Siro25, Wangari Kimotho26,  
Onyekachi Raphael Ogbu, Chinedu E. Mbonu27, Chiamaka I. Chukwuneke27,28, Samuel Fanijo29,  
Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge30, Sakayo Toadoum Sari26,31,  
Pamela Nyatsine, Freedmore Sidume32, Oreen Yousuf, Mardiyyah Oduwole33, Kanda P. Tshinu,  
Ussen Kimanuka34, Thina Diko, Siyanda Nxakama, Sinodos Gebre18, Abdulmejid Tuni Johar,  
Shafie Abdi Mohamed34, Fuad Mire Hassan35, Moges Ahmed Mehamed36, Evrard Ngabire37,  
Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp1  
∀ Masakhane NLP, Africa, 1University College London, United Kingdom,2 Saarland University, Germany,  
3Instituto Politécnico Nacional, Mexico, 4Fudan University, China,5 University of Waterloo, Canada,6 Lelapa AI,  
7McGill University, Canada,8 Mila Quebec AI Institute, Canada,9 Lanfrica,10 Technical University of Munich, Germany  
11Luleå University of Technology, Sweden, 12Tanzania Data Lab, Tanzania13 Makerere University, Uganda,  
14Insight Centre for Data Analytics, Ireland, 15Paderborn University, Germany, 16Aston University, UK,  
17University of Porto, Portugal,18 Dire Dawa University, Ethiopia 19Kaduna State University, Nigeria,  
20Ahmadu Bello University, Nigeria, 21The College of Saint Rose, USA 22Montclair State University, USA,  
23University of California, Davis, 24University of Rwanda, Rwanda 25University of Amsterdam, The Netherlands,  
26AIMS, Cameroon, 27Nnamdi Azikiwe University, Nigeria, 28Lancaster University, United Kingdom,  
29Iowa State University, USA, 30Haramaya University, Ethiopia, 31AIMS, Senegal, 32BIUST, Botswana,  
33NOUN, Nigeria,34 PAUSTI, Kenya,34 Jamhuriya University, Somalia, 35Somali National University,  
36Wuhan University of Technology, China, 37Deutschzentrum an der Universität Burundi, Ethiopia  
Correspondence: 

## Muhtasari

Ingawa zinawakilisha takriban moja ya tano ya idadi ya watu duniani, lugha za Afrika zimewakilishwa kwa kiasi kidogo katika utafiti wa NLP, kwa sehemu kutokana na ukosefu wa seti za data. Ingawa kuna seti za data zinazohusu lugha moja kwa moja kwa ajili ya kazi kadhaa, ni kazi chache tu (k.m. utambuzi wa huluki zenye majina na tafsiri ya mashine) ambazo zina seti za data zinazohusu lugha za Afrika zenye utofauti wa kijiografia na wa aina. Katika makala hii, tunaunda MasakhaNEWS—seti kubwa zaidi ya data ya uainishaji wa mada za habari inayoshughulikia lugha 16 zinazozungumzwa sana barani Afrika. Tunatoa na kutathmini seti ya modeli za msingi kwa kufunza modeli za kawaida za ujifunzaji wa mashine na kuboresha modeli kadhaa za lugha. Zaidi ya hayo, tunachunguza njia mbadala kadhaa badala ya uboreshaji modeli kamili wa modeli za lugha ambazo zinafaa zaidi kwa ujifunzaji wa zero-shot na few-shot, kama vile: uboreshaji modeli yenye ufanisi wa vigezo kati ya lugha (MAD-X), mafunzo yanayotumia muundo (PET), kuchochea modeli za lugha (ChatGPT), na uboreshaji modeli wa Transformer ya sentensi bila kuchochea (SetFit na API ya upachikaji ya co:here). Tathmini yetu katika mazingira ya mifano michache inaonyesha kuwa kwa mifano 10 tu kwa kila lebo, tunafikia zaidi ya 90% (yaani, alama 86.0 za F1) ya utendaji wa mafunzo yaliyosimamiwa kikamilifu (alama 92.6 za F1) tukitumia mbinu ya PET. Kazi yetu inaonyesha kwamba mbinu zilizopo zinazosimamiwa hufanya kazi vizuri kwa lugha zote za Afrika na kwamba modeli za lugha zenye sampuli chache tu zilizosimamiwa zinaweza kufikia utendaji wa ushindani, matokeo yote mawili ambayo yanaonyesha uwezekano wa kutumia mbinu zilizopo za NLP kwa lugha za Afrika.

## 1 Utangulizi

Kuainishwa kwa habari ni kazi ya kuainisha maandishi katika NLP inayohusisha kuweka makala za habari katika vikundi tofauti - tofauti kama vile michezo, biashara, vitumbuizo, na siasa. Kazi hii imechagiza maendeleo ya algoriti kadhaa za ujifunzaji wa mashine kwa miaka mingi, kama vile uundaji wa mada (Blei et al., 2001; Dieng et al., 2020) na modeli za kujifunza kwa kina (Zhang et al., 2015; Joulin et al., 2017). Vilevile, uainishaji wa mada za habari ni kazi maarufu ya mkondo wa chini kwa ajili ya kutathmini utendaji wa modeli kubwa za lugha (LLMs) kwa mipangilio ya uboreshaji (fine-tuning) na urekebishaji kwa maelekezo (prompt-tuning) (Yang et al., 2019; Sun et al., 2019; Brown et al., 2020; Liu et al., 2023).

Licha ya umaarufu wa kazi hiyo katika kupima LM, tathmini nyingi zimefanywa kwa Kiingereza na lugha nyingine chache zenye rasilimali nyingi. Haijulikani jinsi mbinu hii inavyoenea kwa modeli za lugha za lugha nyingi zilizofunzwa awali kwa lugha zenye rasilimali chache. Kwa mfano, BLOOM (Scao et al., 2022) ilifundishwa awali katika lugha 46, ikiwa ni pamoja na lugha 22 za Kiafrika (hasa kutoka familia ya lugha za Niger-Kongo). Hata hivyo, tathmini ya kina juu ya seti hizi za lugha za Afrika haikufanyika kutokana na ukosefu wa seti za data za tathmini. Kwa ujumla, kazi chache tu za NLP kama vile tafsiri ya mashine (Adelani et al., 2022a; NLLB-Team et al., 2022), utambuzi wa huluki zenye majina (Adelani et al., 2021, 2022b), na uainishaji wa hisia (Muhammad et al., 2023) zina seti za data za kiwango sanifu zinazoshughulikia lugha kadhaa za kijiografia na za aina mbalimbali za Afrika. Kazi nyingine maarufu ambayo inaweza kutumiwa kwa ajili ya kutathmini utendaji wa mifano ya lugha ni uainishaji wa mada za habari, lakini seti za data zilizoandikwa na binadamu kwa ajili ya uainishaji wa mada kwa kutumia mifano ya lugha kwa lugha za Afrika ni chache.

Katika makala hii, tunashughulikia matatizo mawili: ukosefu wa seti za data za tathmini na ukosefu wa tathmini ya kina ya LM kwa lugha za Afrika. Tunaunda seti kubwa ya data ya uainishaji wa mada za habari inayoshughulikia lugha 16 tofauti za kimaumbo zinazozungumzwa sana barani Afrika, zikiwemo Kiingereza na Kifaransa, zenye kategoria zilezile za lebo katika lugha zote. Dataset yetu pia ni mzuri kwa ajili ya habari kichwa kizazi kazi (Aralikatte et al., 2023): aina maalum ya muhtasari wa maandishi. Tunatoa modeli kadhaa za msingi kwa kutumia mbinu za kiasili za ujifunzaji wa mashine na uboreshaji wa LM. Zaidi ya hayo, tunachunguza mbadala kadhaa za uboreshaji kamili wa modeli za lugha ambazo zinafaa zaidi kwa kujifunza bila mifano (zero-shot) na kujifunza kwa mifano michache (few-shot) (k.mf. mifano 5 kwa kila lebo) kama vile uboreshaji wenye ufanisi wa vigezo kati ya lugha (MAD-X (Pfeiffer et al., 2020)), mafunzo yanayotumia muundo (PET) (Schick and Schütze, 2021a), kutumia ChatGPT LLM, na uboreshaji wa sentensi Transformer bila prompt (SetFit) (Tunstall et al., 2022a), na API ya upachikaji ya co:here.

Tathmini yetu katika mazingira ya zero-shot inaonyesha uwezekano wa ChatGPT kwa ajili ya uainishaji wa mada za habari kwa lugha za Afrika zenye rasilimali chache. Tuligundua kuwa GPT-3.5-Turbo ina matokeo ya kuvutia kwa lugha zinazotumia herufi za Kilatini, lakini inafanya kazi vibaya kwa herufi zisizo za Kilatini kama Amharic na Tigrinya. Hata hivyo, GPT-4 iliweza kushinda changamoto hii kwa maandishi yasiyo ya Kilatini kwa utendaji wa kuvutia unaolingana na matokeo ya majaribio ya uhamisho wa lugha mtambuka kutoka lugha ya Kiafrika inayohusiana.

Katika mazingira ya mifano michache, tunaonyesha kuwa kwa kutumia mifano 10 tu kwa kila lebo, tulifanikiwa kufikia zaidi ya 90% (yaani, alama 86.0 za F1) ya utendaji wa mafunzo yaliyosimamiwa kikamilifu (alama 92.6 za F1) kwa kutumia njia ya PET. Tunatumaini hii itakuwa msukumo kwa jamii ya NLP kufanya vipimo na kutathmini LLMs katika lugha nyingi za rasilimali ndogo. Kwa reproducibility, sisi kutolewa data yetu na kanuni chini ya leseni ya kitaaluma au CC BY-NC 4.0 kwenye Github.

## 2 Kazi Zinazohusiana

Uainishaji wa mada ya habari, matumizi ya uainishaji wa maandishi, ni kazi maarufu katika usindikaji wa lugha asilia. Kuna seti mbalimbali za data za uainishaji wa mada za habari, ikiwa ni pamoja na BBC News (Greene na Cunningham, 2006), AG News (Zhang et al., 2015), na N24News (Wang et al., 2022), ambazo zote ni seti za data za Kiingereza. Zaidi ya hayo, kuna IndicNLP News (Kunchukuttan et al., 2020) ambayo ni seti ya data yenye lugha nyingi kwa lugha za Uhindi. Kwa lugha za Afrika, kuna seti chache tu za data zilizofafanuliwa na binadamu, kama vile seti ya data ya Hausa & Yorùbá (Hedderich et al., 2020) (inayofunika vichwa vya habari pekee), seti za data za KINNEWS & KIRNEWS kwa Kinyarwanda na Kirundi (Niyongabo et al., 2020), na Habari za Tigrinya (Fesseha et al., 2021). Zingine zinaundwa kwa njia ya nusu-otomatiki kwa kutumia mada zilizobainishwa awali kutoka kwa tovuti za habari kama vile habari za Kiamhariki (Azime na Mohammed, 2021) na seti ya data ya ANTC (Alabi et al., 2022)—iliyoshughulikia lugha tano za Afrika (Lingala, Kisomali, Naija, Kimalagasi, na Kizulu). Hata hivyo, data hizi zina vikwazo kwa sababu ziliundwa kwa usimamizi mdogo wa binadamu au bila usimamizi wowote na kutumia mifumo tofauti ya lebo. Kinyume chake, katika kazi hii tunawasilisha data ya uainishaji wa mada za habari kwa lugha 16 za Afrika zenye tofauti za kiaina na mfumo thabiti wa kuweka lebo katika lugha zote.

Kutoa maelekezo kwa Modeli za Lugha kwa kutumia maelekezo yaliyobuniwa kwa mikono ili kuongoza uzalishaji wa maandishi hivi karibuni kumetumika kwa shughuli nyingi za NLP, ikiwemo uainishaji wa mada. Mifano kama vile GPT-3 (Brown et al., 2020) na T5 (Raffel et al., 2020; Sanh et al., 2022) ina uwezo wa kujifunza mahusiano zaidi ya kimuundo na kisemantiki kati ya maneno na imeonyesha matokeo ya kuvutia hata katika mazingira ya lugha nyingi inapotumiwa kwa kazi tofauti (Chung et al., 2022; Muennighoff et al., 2023). Njia moja ya kurekebisha modeli ya lugha kwa maelekezo (prompt-tuning) kwa ajili ya uainishaji wa mada ni kubuni "kiolezo" cha uainishaji na kuingiza mlolongo wa maandishi katika kiolezo (Gao et al., 2021; Shin et al., 2020).

Kuna njia nyingine kadhaa za kujifunza kwa mifano michache bila kutumia maagizo. Moja yao ni SetFit (Tunstall et al., 2022a), ambayo inachukua faida ya vibadilishi vya sentensi (sentence transformers) ili kuzalisha uwakilishi mnene kwa mfuatano wa ingizo. Uwakilishi huu baadaye hupitishwa kupitia kiainishaji ili kutabiri lebo za darasa. Vibadilishi vya sentensi hufunzwa kwa mifano michache kwa kutumia ujifunzaji wa kulinganisha ambapo jozi chanya na hasi za mafunzo huchukuliwa kwa sampuli za ndani ya darasa na nje ya darasa. Njia nyingine ya kawaida ni Pattern-Exploiting Training pia inajulikana kama PET (Schick na Schütze, 2021a). PET ni njia ya mafunzo ya nusu-angalizi inayotumia mfuatano wa ingizo uliopangwa upya ili kuweka masharti kwa mifano ya lugha ili kuelewa kazi fulani vizuri zaidi, wakati iPET (Schick na Schütze, 2021b) ni toleo la mara kwa mara la PET ambalo pia limethibitishwa kufanya kazi vizuri zaidi.

## 3 Lugha

Jedwali 1 linaonyesha lugha zilizotajwa pamoja na taarifa juu ya familia za lugha zao, maeneo yao makuu ya kijiografia barani Afrika, na idadi ya wasemaji. Seti yetu ya data inajumuisha jumla ya lugha 16 zenye aina mbalimbali za kitipolojia, na zilichaguliwa kwa kuzingatia upatikanaji wa korasi za habari zinazopatikana kwa umma katika kila lugha, upatikanaji wa wafafanuzi wazungumzaji asilia, utofauti wa kijiografia na muhimu zaidi, kwa sababu zinazungumzwa sana barani Afrika. Kiingereza na Kifaransa ni lugha rasmi katika nchi 42 za Afrika, Kiswahili ni lugha ya asili katika nchi 12, na Kihausa katika nchi 6. Katika suala la utofauti wa kijiografia, tuna lugha nne zinazozungumzwa katika Afrika ya Magharibi, lugha saba zinazozungumzwa katika Afrika ya Mashariki, lugha mbili zinazozungumzwa katika Afrika ya Kati (yaani Lingala na Kiswahili), na mbili zinazozungumzwa katika Afrika ya Kusini (yaani chiShona na isiXhosa). Pia, tunashughulikia familia nne za lugha, Kiniger-Kongo (8), Kiafro-Asia (5), Kiindo-Ulaya (2), na Krioli ya Kiingereza (1). Lugha pekee ya krioli ya Kiingereza ni Pijini ya Nigeria, inayojulikana pia kama Naija. Kila lugha huzungumzwa na angalau watu milioni 10, kulingana na Ehnologue (Eberhard et al, 2021).

## 4 Seti ya data ya MasakhaNEWS

## 4.1 Chanzo cha Data

Habari zilizotumiwa katika uchunguzi huu wa utafiti zilitoka katika vyombo vingi vya habari vyenye sifa nzuri. Mchakato wa ukusanyaji ulihusisha kukusanya (kutambaa wavuti) tovuti za Shirika la Utangazaji la Uingereza (BBC) na Sauti ya Amerika (VOA). Tulikusanya (kwa kutambaa wavuti) kati ya makala 2k–12k kutegemea idadi ya makala yaliyopatikana kwenye tovuti. Baadhi ya tovuti tayari zina makundi yaliyobainishwa mapema, tunatumia hili ili kuchuja zaidi makala ambazo hazihusiani na makundi ambayo tunapanga kufafanua. Tulichukua msukumo wa kugawanya habari kutoka BBC English yenye makundi sita (6) yaliyobainishwa na yaliyofafanuliwa vizuri ("business", "entertainment", "health", "politics", "sports", na "technology") yenye zaidi ya makala 500 katika kila kundi. Kwa Kiingereza, tulikusanya tu makala zinazohusiana na makundi haya huku kwa lugha nyingine, tulikusanya makala zote. Lengo letu ni kuwa na makala zipatazo 3,000 kwa ajili ya kuzifafanua lakini lugha tatu (Lingala, Kirundi, na Kisomali) zina kiasi kidogo kuliko hicho. Jedwali 2 linaonyesha chanzo cha habari kwa kila lugha na idadi ya makala zilizokusanywa.

## 4.2 Ufafanuzi wa Data

Tuliwaajiri wanaojitolea kutoka jumuiya ya Masakhane—jumuiya ya wananchi wa kawaida ya Afrika inayolenga kuendeleza NLP kwa lugha za Afrika. Wafafanuzi waliulizwa kuweka lebo kwa makala 3k katika makundi manane: "biashara", "burudani", "afya", "siasa", "dini", "michezo", "teknolojia", na "hazijagawanywa". Sita kati ya makundi haya yanatokana na makundi makuu ya habari ya BBC English, lebo ya "dini" iliongezwa kwa sababu tovuti nyingi za habari za Kiafrika mara nyingi hushughulikia mada hii. Makala zingine ambazo hazijumuishwi katika makundi saba ya kwanza, zimepewa lebo ya "hazijagawanywa".

p04-01.png

Jedwali 1: Lugha zilizoangaziwa na Chanzo cha Takwimu: ikiwa ni pamoja na familia ya lugha, eneo, idadi ya wasemaji wa L1 & L2, na idadi ya makala kutoka kila chanzo cha habari.

Kwa kila lugha, ufafanuzi ulifuata hatua mbili. Katika hatua ya kwanza, tuliyachanganya kwa nasibu seti nzima ya data na kuwaomba wafafanuzi waandike lebo za makala 200 za kwanza kwa mkono. Katika hatua ya pili, tulitumia ujifunzaji amilifu kwa kuchanganya makala 200 za kwanza zilizofafanuliwa na makala zenye lebo zilizobainishwa awali pale zilipopatikana, na tukafunza kiainishi (yaani, kwa uboreshaji modeli wa AfroXLMR-base (Alabi et al., 2022)). Tulifanya utabiri kwenye makala zilizobaki, na kuomba wafafanuzi kurekebisha makosa ya kiainishi. Mbinu hii ilisaidia kuharakisha mchakato wa ufafanuzi.

Zana ya ufafanuzi Tunatumia zana ya ufafanuzi ya ndani ili kuweka lebo kwenye makala. Kiambatisho A kinaonyesha mfano wa kiolesura cha zana hiyo. Ili kurahisisha zaidi juhudi za wafafanuzi, tunawaomba wafafanuzi kuweka lebo kwenye makala kwa kuzingatia vichwa vya habari badala ya makala nzima. Hata hivyo, kwa kuwa baadhi ya vichwa vya habari havina maelezo mengi, tuliamua kuunganisha kichwa cha habari na sentensi mbili za kwanza za maandishi ya habari ili kutoa muktadha wa ziada kwa wafafanuzi.

Alama ya makubaliano kati ya wafafanuzi Tunaripoti alama ya Fleiss Kappa (Fleiss et al., 1971) kupima upatanifu wa ufafanuzi. Jedwali 2 linaonyesha kuwa lugha zote zina alama ya Fleiss Kappa ya wastani hadi kamili (yaani 0.55 - 0.85), ambayo inaonyesha upatanifu wa juu miongoni mwa wafafanuzi walioajiriwa kwa kila lugha. Lugha zenye mfafanuzi mmoja tu (yaani Luganda na Rundi) hazikujumuishwa katika tathmini.

Baada ya ufafanuzi, tulitoa lebo ya mwisho kwa kila makala kwa kura ya wengi. Kila lebo ya makala inahitaji kukubaliwa na angalau wafafanuzi wawili ili kupewa lebo hiyo. Tulikuwa na isipokuwa kwa Luganda na Rundi tu, kwa kuwa kila moja ilikuwa na mfafanuzi mmoja. Seti yetu ya mwisho ya data kwa kila lugha inajumuisha angalau makala 72 kwa kila mada, na hadi 500, isipokuwa kwa lugha ya Kiingereza ambapo makundi yanakaribia usawa. Tuliondoa lebo adimu ili tusiwe na seti ya data isiyo na uwiano mkubwa. Uchaguzi wa angalau makala 72 unahakikisha angalau makala 50 katika seti ya mafunzo. Lengo letu ni kuwa na angalau mada nne kwa kila lugha zenye angalau makala 72. Njia hii ilifanya kazi vizuri isipokuwa kwa lugha mbili: Lingala ("siasa", "afya" na "michezo") na chiShona ("biashara", "afya" na "siasa"), ambapo tulikuwa na mada tatu tu zenye zaidi ya makala 72. Ili kuhakikisha tuna makala zaidi kwa kila darasa, tulilazimika kutatua mgogoro katika ufafanuzi kati ya wafafanuzi wa Lingala ili kuhakikisha tuna lebo zaidi kwa kategoria ya "biashara". Njia hii bado husababisha madarasa machache yasiyo ya kawaida kwa chiShona. Ilitubidi kukusanya (kutambaa wavuti) makala za ziada za "michezo" kutoka tovuti ya ndani ya chiShona (Kwayedza), ikifuatiwa na uchujaji wa mikono wa habari za michezo zisizohusiana.

Ugawaji wa Data Jedwali 2 linatoa ugawaji wa data kwa lugha. Pia tunatoa usambazaji wa makala kwa mada. Tuligawanya data iliyofafanuliwa katika sehemu za TRAIN, DEV na TEST kufuatia uwiano wa ugawaji wa 70% / 10% / 20%.

## 5 Majaribio ya Msingi

Tulifunza mifano ya msingi ya uainishaji wa maandishi kwa kuunganisha kichwa cha habari na maandishi ya habari kwa kutumia njia tofauti.

p05-01.png

Jedwali la 2: Seti ya data ya MasakhaNEWS. Ukubwa wa data iliyofafanuliwa, mada za habari, na idadi ya wafafanuzi. Mada zimeandikwa kwa viambishi awali vyake katika jedwali (mada): biashara, burudani, afya, siasa, dini, michezo, teknolojia.

## 5.1 Mifano ya msingi

Tulifunza mifano mitatu ya ML za kawaida: Naive Bayes, multi-layer perceptron, na XGBoost kwa kutumia zana maarufu ya sklearn (Pedregosa et al., 2011). Tulitumia njia ya "CountVectorizer" kuwakilisha data ya maandishi, ambayo hubadilisha mkusanyiko wa hati za maandishi kuwa matriksi ya hesabu za tokeni. Njia hii inatuwezesha kubadilisha data ya maandishi kuwa vekta za sifa za nambari.

Zaidi ya hayo, tunaboresha aina tisa za visimbaji vya maandishi vya lugha nyingi, saba kati ya hizo ni vya msingi wa BERT/RoBERTa yaani XLM-R (base & large) (Conneau et al., 2020), AfriBERTa-large (Ogueji et al., 2021), RemBERT (Chung et al., 2021), AfroXLMR (base & large) (Alabi et al., 2022), na AfroLM (Dossou et al., 2022), nyingine mbili ni mDeBERTaV3 (He et al., 2021a), na LaBSE (Feng et al., 2022). mDeBERTaV3 ilifunza awali modeli ya mtindo wa DeBERTa (He et al., 2021b) kwa lengo la utambuzi wa tokeni zilizobadilishwa lililopendekezwa katika ELECTRA (Clark et al., 2020). Kwa upande mwingine, LaBSE ni modeli ya Transformer ya sentensi ya lugha nyingi ambayo ni maarufu kwa kuchimba korasi sambamba kwa ajili ya tafsiri ya mashine.

Hatimaye, tuliboresha modeli nne za lugha nyingi za Text-to-Text (T2T), mT5-base (Xue et al., 2021), Flan-T5-base (Chung et al., 2022), AfriMT5-base (Adelani et al., 2022a), AfriTeVA-base (Jude Ogundepo et al., 2022). Uboreshaji na tathmini ya visimbaji vya maandishi vya lugha nyingi na modeli za T2T zilifanywa kwa kutumia HuggingFace Transformers (Wolf et al., 2020) na PyTorch Lightning. Miundo hiyo iliboreshwa kwa kutumia GPU ya Nvidia V100 kwa vipindi 20, ukubwa wa kundi wa 32, kiwango cha kujifunza cha 1e−5/5e−5, na urefu wa juu. urefu wa mlolongo wa 256.

LM zilizochunguzwa zote zilikuwa zenye lugha nyingi sana (yaani, kawaida zilizofundishwa kwenye lugha zaidi ya 100 duniani kote) na zenye mwelekeo wa Afrika (yaani, zilizofundishwa hasa kwenye lugha zinazozungumzwa Afrika). Vichunguzi vya maandishi vinavyotumia lugha nyingi vilivyoelekezwa kwenye Afrika vyote vimeundwa kulingana na XLM-R. AfriBERTa ilifanyiwa mafunzo ya awali kutoka mwanzo kwenye lugha 11 za Afrika, AfroXLMR ilibadilishwa kwa lugha za Afrika kwa kuuboresha modeli asili ya XLM-R kwenye lugha 17 za Afrika na lugha 3 zinazozungumzwa kwa kawaida barani Afrika, huku AfroLM ikifanyiwa mafunzo ya awali kwenye lugha 23 za Afrika kwa kutumia ujifunzaji amilifu. Sawa na visimbaji vya maandishi vya lugha nyingi, miundo ya T2T iliyotumika katika utafiti huu ilifunzwa awali kwa mamia ya lugha, na yote inategemea muundo wa T5 (Raffel et al., 2020), ambao ni muundo wa kisimbaji-kichambuzi uliofunzwa kwa lengo la kuondoa kelele kwa kufunika span. mT5 ni toleo la lugha nyingi la T5, na FlanT5 ilifanyiwa marekebisho maalum kwenye kazi nyingi ikitumia T5 kama msingi. Utafiti huo pia ulijumuisha marekebisho ya modeli asilia, kama vile AfriMT5-base, pamoja na AfriTeVA-base, modeli ya T5 iliyofundishwa awali kwenye lugha 10 za Afrika.

## 5.2 Matokeo ya Msingi

Jedwali 3 linaonyesha matokeo ya mafunzo ya mifano kadhaa kwenye sehemu ya TRAIN na tathmini kwenye sehemu ya TEST kwa kila lugha. Tathmini yetu inaonyesha kuwa mifano ya ML ya kawaida ni duni kwa ujumla kuliko uboreshaji wa LM za lugha nyingi kwa wastani, hata hivyo, kushuka kwa utendaji wakati mwingine kunalinganishwa na LM ikiwa lugha haikujumuishwa wakati wa mafunzo ya awali. Kwa mfano, MLP, NaiveBayes na XGBoost zina utendaji bora kuliko AfriBERTa kwenye fra na sna kwa sababu hazikuonekana wakati wa mafunzo ya awali ya LM. Vivyo hivyo, AfroLM ilikuwa na matokeo mabaya zaidi kwa fra kwa sababu hiyohiyo. Kwa wastani, XLM-R-base, AfroLM, mDeBERTaV3, XLM-R-large zilitoa 83.0 F1, 86.1 F1, 86.0 F1, na 86.1 F1 mtawalia, zikiwa na utendakazi duni ukilinganisha na LM nyingine (87.8 −92.6 F1) kwa sababu hazijumuishi baadhi ya lugha za Afrika wakati wa mafunzo ya awali (tazama Jedwali 6) au zimefunzwa awali kwenye data ndogo (k.m. AfroLM ilifunzwa awali kwenye chini ya 0.8GB licha ya kuona lugha 23 za Afrika wakati wa mafunzo ya awali). Mifano mikubwa kama vile LABSE na RemBERT ambayo inashughulikia lugha zaidi ilifanya vizuri kuliko mifano midogo, kwa mfano, LABSE ilipata zaidi ya pointi 2.5 F1 kuliko AfriBERTa.

p06-01.png

Jedwali 3: Matokeo ya msingi. Tunalinganisha mbinu kadhaa za ML kwa kutumia ML za kawaida na LM. Wastani ni juu ya uendeshaji 5. Tathmini inategemea alama ya F1 iliyopimwa. Mifano yenye mwelekeo wa Afrika iko katika rangi ya kijivu

p06-02.png

Kielelezo 1: Ulinganisho wa aina ya maudhui ya makala yaliyotumika kwa mafunzo ya mifano ya uainishaji wa mada za habari. Tunaripoti wastani katika lugha zote wakati kichwa au kichwa+maandishi kinatumika

Matokeo bora yaliyopatikana ni ya AfroXLMRbase/large yenye uboreshaji wa zaidi ya 4.0 F1 ikilinganishwa na AfriBERTa. Toleo kubwa zaidi lilitoa matokeo bora kwa jumla kutokana na ukubwa wake. Mifano ya AfroXLMR ilifaidika kwa kuwa imefunzwa awali kwa lugha nyingi tulizozipima. Pia tulijaribu modeli za T2T za lugha nyingi, lakini hakuna modeli iliyofikia utendaji wa AfroXLMR-large licha ya ukubwa wao mkubwa. Tunaona mwelekeo huo huo kwamba mfano wa mT5 uliobadilishwa (yaani AfriMT5) ulitoa matokeo bora ikilinganishwa na mT5 sawa na jinsi AfroXLMR ilivyotoa matokeo bora kuliko XLM-R. Tuligundua kuwa FlanT5-base inashindana na AfriMT5 ingawa imeona lugha chache za Afrika, hata hivyo, utendaji ulikuwa wa chini sana kwa lugha zinazotumia herufi za Ge'ez kama amh na tir kwa sababu modeli haiungi mkono Ge'ez.

Mafunzo ya vichwa vya habari pekee Tunalinganisha matokeo yetu kwa kutumia kichwa cha habari+maandishi (kama inavyoonyeshwa kwenye Jedwali 3) na mafunzo kwenye kichwa cha habari cha makala—kwa maudhui mafupi, tunagundua kuwa LM zilizofanyiwa uboreshaji maalum zilitoa utendaji wa kuvutia kwa vichwa vya habari pekee huku mbinu za kawaida za ML zikikabiliwa na changamoto kutokana na maudhui mafupi. Kielelezo 1 kinaonyesha matokeo ya ulinganisho wetu. AfroXLMR-base na AfroXLMR-large zote zinaboresha kwa (2.3) na (1.5) pointi za F1 kwa mtiririko huo kama tutatumia kichwa cha habari+maandishi badala ya kichwa cha habari. Miundo ya kawaida ya ML inaboresha zaidi tunapotumia kichwa+maandishi badala ya kichwa; MLP, NaiveBayes na XGBoost zinaboresha kwa pointi kubwa za F1 (yaani 7.4 −9.7). Kwa hivyo, kwa sehemu iliyosalia ya makala hii, tunatumia kichwa cha habari+maandishi. Kiambatisho B kinatoa uchanganuzi wa matokeo kwa lugha kwa ulinganisho wa kichwa cha habari na kichwa cha habari + maandishi.

p07-01.png

Jedwali 4: Ujifunzaji wa bila mifano. Tunalinganisha mbinu kadhaa kama vile kutumia MAD-X, PET na SetFit. Tulitenga lugha chanzo hau na swa kutoka kwenye wastani (AVGsrc).

## 6 Uhamisho bila mifano na kwa mifano michache

## 6.1 Mbinu

Hapa, tunalinganisha njia tofauti za bila mifano na kwa mifano michache:

Uboreshaji (Uboreshaji kwenye lugha chanzo, na tathmini kwenye lugha lengwa) kwa kutumia AfroXLMR-base. Hii inatumika tu katika mazingira ya zero-shot.

MAD-X (Pfeiffer et al., 2020, 2021) - mbinu yenye ufanisi wa vigezo kwa uhamishaji wa kati ya lugha inayotumia moduli na uhamishikaji wa adapta (Houlsby et al., 2019). Tunafuata mpangilio ule ule wa bila mifano kama Alabi et al. (2022), hata hivyo, tunatumia hau na swa kama lugha chanzo kwa sababu zinajumuisha mada zote za habari zinazotumiwa na lugha zote. Mpangilio ni kama ifuatavyo: (1) Tunafunza adapta za lugha kwa kutumia korasi za habari za lugha moja za lugha zetu lengwa. Tunafanya urekebishaji wa lugha kwenye korasi ya habari ili kuendana na kikoa cha seti yetu ya data, sawa na (Alabi et al., 2022). (2) Tunafunza adapta ya kazi kwenye data iliyolebelwa ya lugha chanzo kwa kutumia adapta ya lugha chanzo. (3) Tunabadilisha adapta ya lugha chanzo kwa adapta ya lugha lengwa ili kufanya utabiri kwenye seti ya majaribio ya lugha lengwa, huku tukibaki na adapta ya kazi.

PET/iPET (Schick na Schütze, 2021a,b), pia inajulikana kama Mafunzo ya (Iterative) ya Kutumia Mchoro, ni mbinu ya nusu-usimamizi inayotumia mifano michache yenye lebo na ingizo/mchoro kwa LM kwa ujifunzaji wa mifano michache. Inahusisha hatua tatu. (1) kubuni ingizo/muundo na kibainishi (ambacho kinaoanisha kila lebo na neno kutoka msamiati wa LM). (2) kufunza LM kwenye kila muundo kulingana na mifano michache iliyolebelwa (3) kutenganisha maarifa ya LM kwenye data isiyo na lebo. Kwa hiyo, PET hutumia mifano isiyo na lebo ili kuboresha ujifunzaji wa mifano michache. iPET kwa upande mwingine, hurudia hatua ya 2 na 3 kwa mfululizo. Tunatumia seti ileile ya mifumo iliyotumika kwa seti ya data ya Kiingereza ya AGNEWS (Zhang et al., 2015) iliyotolewa na waandishi wa PET/iPET.

The patterns are (1) P1(x) = ____ : a, b (2) P2(x) = a(____)b (3) P3(x) = ____ −ab (4) P4(x) = ab(____) (5) P5(x) = ____News : ab (6) P6x) = [Category : ____]ab, where a is the news headline and b is the news text.

Katika tathmini, tunachukua wastani wa mifumo yote.

SetFit (Tunstall et al., 2022b) ni mfumo wa kujifunza kwa mifano michache unaotegemea mifumo ya kubadilisha sentensi (Reimers na Gurevych, 2019) kama LaBSE ikifuata hatua mbili. Hatua ya 1 huboresha modeli ya Transformer ya sentensi kwa kutumia mifano michache iliyo na lebo kwa mafunzo ya ulinganishi—ambapo mifano chanya, ni mifano-K kutoka darasa c, na jozi za mifano hasi ni mifano yenye lebo nasibu kutoka madarasa mengine. Mbinu ya kujifunza kwa ulinganishi huongeza ukubwa wa data ya mafunzo katika mazingira ya mifano michache. Katika Hatua ya 2, mfumo ulioboreshwa wa Transformer wa sentensi hutumika kuchukua uwakilishi wa sentensi wenye utajiri kwa kila mfano uliolebelwa, ikifuatiwa na regresheni ya logistiki kwa ajili ya uainishaji. Faida ya mbinu hii ni kwamba ni ya haraka zaidi na haihitaji maagizo tofauti na PET. Tunatumia hii katika mazingira yote bila mifano na kwa mifano michache. Kwa mpangilio wa bila mifano, SetFit hutengeneza mfano bandia mara N (tuliweka N = 8, sawa na ilivyo katika makala ya SetFit) kama "sentensi hii ni {}" ambapo {} inaweza kuwa mada yoyote ya habari kama vile "michezo".

Co:here ilianzisha modeli ya upachikaji ya lugha nyingi multilingual-22-12, inayoauni zaidi ya lugha mia moja, ikijumuisha lugha nyingi zilizojumuishwa. Hii ni kwa mazingira ya mifano michache pekee.

API ya ChatGPT ya OpenAI ni LLM iliyozoezwa kwa sehemu kubwa ya maandishi kutabiri neno linalofuata kama GPT-3 (Brown et al., 2020), ikifuatiwa na seti ya maagizo katika ingizo kulingana na maoni ya binadamu. Inatumia mafunzo yanayoimarishwa na maoni ya wanadamu (RLHF), sawa na InstructGPT (Ouyang et al., 2022) ili kufanya LLM iingiliane kwa njia ya mazungumzo. Tunaingiza OpenAI API inayotegemea GPT-3.5 Turbo na GPT-4 kuainisha makala katika mada za habari.

Kwa ajili ya kutoa maelekezo, tunatumia kiolezo rahisi kutoka kwa Sanh et al. (2022): 'Je, hii ni habari kuhusu {{"biashara, burudani, afya, siasa, dini, michezo au teknolojia"}}? {{INPUT}}'. Tunatumia vipashio msingi 100 vya kwanza vya kichwa+maandishi kama {{INPUT}}.

Jibu la LLM linaweza kuwa neno moja, sentensi, au sentensi nyingi. Tunakagua kama neno la maelezo linalohusiana na yoyote ya mada za habari limetabiriwa. Kwa mfano, "economy", "economic", "finance" inaoanishwa na habari za "biashara". Tunatoa maelezo zaidi kuhusu tathmini ya ChatGPT katika Kiambatisho C.

Kwa mipangilio yote ya mifano michache, tulijaribu sampuli K kwa kila darasa ambapo K = 5, 10, 20, 50. Tunatumia LaBSE kama mabadilishaji wa sentensi kwa SetFit, na AfroXLMR-large kama LM kwa PET.

## 6.2 Matokeo

## 6.2.1 Tathmini bila mifano

GPT-3.5-Turbo hufanya kazi vibaya kwenye maandishi yasiyo ya Kilatini Jedwali 4 linaonyesha matokeo ya tathmini bila mifano kwa kutumia FINE-TUNE, MAD-X, PET, SETFIT na GPT-3.5-TURBO (toleo la Machi 2023). Matokeo yetu yanaonyesha kuwa uhamishaji bila mifano kati ya lugha kutoka lugha chanzo yenye kikoa na kazi sawa (yaani FINE-TUNE & MAD-X), hutoa matokeo bora zaidi (+11 F1) kuliko PET, SetFit, na GPT-3.5-TURBO. GPT-3.5-TURBO ilitoa matokeo bora zaidi yenye pointi 9.0 za F1 zaidi kuliko SETFIT na PET, ikionyesha uwezo wa LLMs zilizopimwa kwa maagizo ikilinganishwa na LMs ndogo. Hata hivyo, matokeo ya CHATGPT yalikuwa duni (< 42.0) kwa lugha zisizo za Kilatini kama Kiamhari na Kitigrinya zinazotumia hati ya Ge'ez. Lugha zinazotumia maandishi ya Kilatini zina zaidi ya 59.0%. Kwa kushangaza, baadhi ya matokeo ya GPT-3.5-TURBO ni sawa na mbinu ya FINE-TUNE kwa baadhi ya lugha (Kiingereza, Luganda, Oromo, Naija, Somali, isiXhosa, na Yorùbá), bila kutumia mbinu yoyote ya ziada mbali na kuchochea LLM.

Tathmini ya GPT-3.5-Turbo inaboreshwa na matoleo mapya Tulirudia tathmini ya GPT-3.5-TURBO tukitumia toleo jipya (tarehe 23 Mei 2023), na matokeo yetu yanaashiria uboreshaji mkubwa wa matokeo kwa lugha 14 (kati ya 16) katika tathmini yetu. Hii inamaanisha kuwa toleo jipya la mfumo linaonekana kuwa bora kuliko matoleo ya zamani kwa kazi ya uainishaji wa mada za habari.

GPT-4 inashinda uwezo mdogo wa GPT-3.5-Turbo kwa maandishi yasiyo ya Kilatini. Pia tulitathmini GPT-4 kwenye lugha 16 bila mifano. Matokeo yeto yanaonyesha uboreshaji mkubwa wa utendaji kati ya GPT-3.5-TURBO kwa zaidi ya pointi +9. Kwa kushangaza, GPT-4 iliweza kushinda upungufu wa GPT-3.5-TURBO kwa lugha zenye maandishi yasiyo ya Kilatini (k.m. Amharic na Tigrinya) kwa ufanisi mkubwa, ikilinganishwa na ufanisi wa majaribio ya kuhamisha lugha kutoka lugha inayohusiana ya Kiafrika (k.m. FINE-TUNE hau/swa→ xx na MAX-X hau→ xx).

Pengo kubwa la utendaji kati ya GPT-3.5-Turbo na GPT-4 linaweza kutokana na mojawapo ya awali kuwa toleo lililosafishwa (distilled) la mfano wenye nguvu zaidi ulioundwa ili kupunguza gharama ya uelekezi, ambayo pia iliathiri kwa kiasi kikubwa utendaji wake kwenye maandiko yasiyo ya Kilatini. Kwa njia nyingine, GPT-4 inaweza kuwa mfano mkubwa na bora zaidi wenye uwezo wa lugha nyingi na isiyo ya Kilatini.

Kutumia data iliyoleweka kutoka lugha nyingine ni bora zaidi. Kwa ujumla, inaweza kuwa na faida kuzingatia kutumia maarifa kutoka lugha nyingine zenye data ya mafunzo inayopatikana wakati hakuna data iliyoleweka inayopatikana kwa lugha lengwa. Pia, tunaona kwamba Kiswahili (swa) kinapata matokeo bora kama lugha ya chanzo kuliko Hausa (hau) hasa wakati wa kuhamisha kwa fra (+13.8), lug (+9.0), na eng (+3.6). Sababu ya utendaji wa kushangaza kutoka Kiswahili hadi Luganda inaweza kuwa kutokana na lugha zote mbili kuwa sehemu ya kundi moja la lugha za Bantu za Ziwa Kubwa, lakini haijulikani kwa nini Hausa ilitoa matokeo mabaya kuliko Kiswahili wakati wa kubadilishwa kwa Kiingereza au Kifaransa. Hata hivyo, kwa mifano michache, mbinu za PET na SetFit zina nguvu bila kutumia data ya mafunzo na miundo kutoka lugha nyingine.

p09-01.png

Jedwali 5: Ujifunzaji kwa mifano michache. Tunalinganisha mbinu kadhaa za ujifunzaji kwa mifano michache: PET, SetFit na Cohere Embedding API.

## 6.2.2 Tathmini kwa mifano michache

Tarehe 5 inaonyesha matokeo ya mifikio michache ya kujifunza. Kwa mifano 5 tu, tumegundua kuwa njia zote za mifano michache ni bora kuliko viwango vya msingi vya kawaida vya FINE-TUNE kwa lugha nyingi. Hata hivyo, kadiri idadi ya mifano (shots) inapoongezeka, zina matokeo yanayolingana na SETFIT na CO:HERE API, hasa kwa K = 20, 50 shots. Hata hivyo, tulipata kwamba PET ilipata matokeo yenye kuvutia sana kwa 5-shots (81.9 kwa wastani), ikilingana na utendaji wa SETFIT/CO:HERE API kwa 50-shots. Matokeo ni bora zaidi kwa mifano mingi zaidi yaani (k = 10, 86.0 F1), (k = 20, 87.9 F1), na (k = 50, 89.9 F1). Kwa kushangaza, kwa mifano 50, PET ilitoa matokeo ya ushindani kwa mpangilio uliosimamiwa kikamilifu (yaani, uboreshaji wa data yote ya TRAIN) ambao ulifikia (92.6 F1) (angalia Jedwali 3). Ni muhimu kutambua kwamba PET hutumia data ya ziada isiyo na lebo, wakati SetFit na Cohere API hazitumii. Kwa ujumla, matokeo yetu yanaangazia umuhimu wa kupata mifano michache iliyo na lebo kwa lugha mpya tunayoirekebisha, hata ikiwa ni mifano 10 tu kwa kila darasa—jambo ambalo kwa kawaida halichukui muda mrefu kutolea maelezo (Lauscher et al., 2020; Hedderich et al., 2020).

## 7 Hitimisho

Katika makala hii, tuliunda seti kubwa zaidi ya data ya uainishaji wa mada za habari kwa lugha 16 tofauti za kimaumbo zinazozungumzwa barani Afrika. Tunatoa tathmini ya kina kwa kutumia mazingira ya mafunzo yaliyosimamiwa kikamilifu na ya mifano michache. Zaidi ya hayo, tunachunguza mbinu mbalimbali za kubadilisha mbinu za urekebishaji unaotegemea maelekezo na zisizotegemea maelekezo za LM kwa lugha za Afrika. Matokeo ya majaribio yetu yanaonyesha kwamba LLMs kama ChatGPT hufanya vibaya katika kazi rahisi ya uainishaji wa maandishi kwa lugha kadhaa za Afrika zenye rasilimali chache hasa kwa maandishi yasiyo ya Kilatini. Zaidi ya hayo, tulionyesha uwezekano wa mbinu za ujifunzaji wa mifano michache unaotegemea maelekezo kama vile PET (kulingana na LM ndogo) kwa lugha za Afrika. Kazi yetu inaonyesha kwamba mbinu zilizopo zinazosimamiwa hufanya kazi vizuri kwa lugha zote za Afrika na kwamba mifano ya lugha na sampuli chache zilizosimamiwa inaweza kufikia utendaji wa ushindani, matokeo yote mawili ambayo yanaonyesha uwezekano wa kutumia mbinu zilizopo za NLP kwa lugha za Afrika.

Kwa siku zijazo, tunapanga kueneza seti hii ya data kwa lugha nyingi zaidi za Afrika, kujumuisha tathmini ya mifumo mingine ya lugha nyingi ya LLM kama vile BLOOM, mT0 (Muennighoff et al., 2022) na XGLM (Lin et al., 2022), na kueneza uchambuzi kwa kazi nyingine za uainishaji wa maandishi kama vile uainishaji wa hisia (Shode et al., 2022, 2023; Muhammad et al., 2023).

## 8 Mapungufu

Msingi mmoja mkubwa wa kazi yetu ni kwamba hatukuchanganua sana utendaji wa ChangGPT LM katika lugha na kazi kadhaa za Kiafrika kama vile kujibu maswali, na kazi za kizazi cha maandishi. Tathmini yetu imewekewa kikomo kwenye uainishaji wa maandishi tu na huenda isiweze kutumika kwa shughuli nyingi. Hata hivyo, tunahisi kwamba ikiwa itafanya kazi vibaya katika uainishaji wa maandishi, matokeo yanaweza kuwa mbaya zaidi katika shughuli ngumu zaidi za NLP. Pia, kuna changamoto kwamba matokeo yetu huenda yasiweze kurudiwa kikamilifu kwa sababu tunatumia ChatGPT API ambapo LLM ya msingi mara nyingi husasishwa au kuboreshwa kadri muda unavyopita. Huenda msaada wa maandishi yasiyo ya Kilatini ukaboreka sana baada ya miezi michache. Kikwazo hiki pia kinatumika kwa API ya co:here embedding.

## 9 Taarifa ya Maadili

Kazi yetu inalenga kutoa seti ya data ya kiwango cha marejeleo kwa lugha za Afrika, hatuoni madhara yoyote yanayowezekana wakati wa kutumia seti zetu za data na mifano ya uainishaji wa mada za habari kufunza mifano ya ML, seti ya data iliyofafanuliwa inategemea uwanja wa habari, na makala zinapatikana kwa umma, na tunaamini kuwa seti ya data na ufafanuzi wa mada za habari hauwezekani kusababisha madhara yasiyokusudiwa. Pia, hatuoni hatari yoyote ya faragha katika kutumia seti yetu ya data na mifano kwa sababu inategemea uwanja wa habari.

## Shukrani

Tungependa kushukuru Yuxiang Wu kwa mapendekezo juu ya majaribio chache-picha. Tunashukuru kwa maoni kutoka kwa wachambuzi wasiojulikana wa AfricaNLP na IJCNLP-AACL ambao walisaidia kuboresha muswada huu. David Adelani anatambua msaada wa mpango wa DeepMind Academic Fellowship. Kazi hii ilisaidiwa kwa sehemu na mikopo ya Oracle Cloud na rasilimali zinazohusiana zilizotolewa na Oracle. Hatimaye, tunashukuru OpenAI kwa kutoa mikopo ya API kupitia programu yao ya Researcher Access API kwa Masakhane kwa ajili ya tathmini ya mifano ya lugha kubwa ya GPT-3.5 na GPT-4.

## Maelezo

∗ Mchango sawa

1 https://github.com/masakhane-io/masakhane-news

2 wafafanuzi wote walijumuishwa kama waandishi wa makala.

3 kwa sababu tunahitaji matukio 50 kwa kila darasa au matukio 50 kwa majaribio ya matukio machache katika (§6.2.2)

4 https://pypi.org/project/pytorch-lightning/

5 https://docs.cohere.ai/docs/text-classification-with-classify

6 https://openai.com/blog/chatgpt

7 https://arstechnica.com/information-technology/2023/07/is-chatgpt-getting-worse-over-time-study-claims-yes-but-others-arent-sure/

8 https://platform.openai.com/docs/models/gpt-3-5

## Marejeo

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022b. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rahul Aralikatte, Ziling Cheng, Sumanth Doddapaneni, and Jackie Chi Kit Cheung. 2023. Vārta: A large-scale headline-generation dataset for indic languages. ArXiv, abs/2305.05858.

Israel Abebe Azime and Nebil Mohammed. 2021. An amharic news text classification dataset. CoRR, abs/2103.05639.

David Blei, Andrew Ng, and Michael Jordan. 2001. Latent dirichlet allocation. In Advances in Neural Information Processing Systems, volume 14. MIT Press.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In International Conference on Learning Representations.

Hyung Won Chung, Le Hou, Shayne Longpre, Barret Zoph, Yi Tay, William Fedus, Eric Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Sharan Narang, Gaurav Mishra, Adams Yu, Vincent Zhao, Yanping Huang, Andrew Dai, Hongkun Yu, Slav Petrov, Ed H. Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. 2022. Scaling instruction-finetuned language models.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. ELECTRA: Pre-training text encoders as discriminators rather than generators. In ICLR.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Adji B. Dieng, Francisco J. R. Ruiz, and David M. Blei. 2020. Topic modeling in embedding spaces. Transactions of the Association for Computational Linguistics, 8:439–453.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. arXiv preprint arXiv:2211.03263.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2021. Ethnologue: Languages of the world. twenty-third edition.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Awet Fesseha, Shengwu Xiong, Eshete Derb Emiru, Moussa Diallo, and Abdelghani Dahou. 2021. Text classification based on convolutional neural networks and word embedding for low-resource languages: Tigrinya. Information, 12(2).

J.L. Fleiss et al. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76(5):378–382.

Tianyu Gao, Adam Fisch, and Danqi Chen. 2021. Making pre-trained language models better few-shot learners. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3816–3830, Online. Association for Computational Linguistics.

Derek Greene and Pádraig Cunningham. 2006. Practical solutions to the problem of diagonal dominance in kernel document clustering. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 377–384, New York, NY, USA. Association for Computing Machinery.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021a. Debertav3: Improving deberta using electra-style pretraining with gradient-disentangled embedding sharing. ArXiv, abs/2111.09543.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021b. Deberta: Decoding-enhanced bert with disentangled attention. In International Conference on Learning Representations.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2580–2591, Online. Association for Computational Linguistics.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin de Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for nlp. In International Conference on Machine Learning.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Anoop Kunchukuttan, Divyanshu Kakwani, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020. Ai4bharat-indicnlp corpus: Monolingual corpora and word embeddings for indic languages. arXiv preprint arXiv:2005.00085.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona Diab, Veselin Stoyanov, and Xian Li. 2022. Few-shot learning with multilingual generative language models. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 9019–9052, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Pengfei Liu, Weizhe Yuan, Jinlan Fu, Zhengbao Jiang, Hiroaki Hayashi, and Graham Neubig. 2023. Pre-train, prompt, and predict: A systematic survey of prompting methods in natural language processing. ACM Comput. Surv., 55(9).

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2023. Crosslingual generalization through multitask finetuning. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15991–16111, Toronto, Canada. Association for Computational Linguistics.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2022. Crosslingual generalization through multitask finetuning.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis Davis, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

NLLB-Team, Marta Ruiz Costa-jussà, James Cross, Onur cCelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Alison Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon L. Spruit, C. Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan,

Cynthia Gao, Vedanuj Goswami, Francisco Guzm'an, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke E. Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Francis Christiano, Jan Leike, and Ryan J. Lowe. 2022. Training language models to follow instructions with human feedback. ArXiv, abs/2203.02155.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2021. UNKs everywhere: Adapting multilingual language models to new scripts. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10186–10203, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Victor Sanh, Albert Webson, Colin Raffel, Stephen Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, Debajyoti Datta, Jonathan Chang, Mike Tian-Jian Jiang, Han Wang, Matteo Manica, Sheng Shen, Zheng Xin Yong, Harshit Pandey, Rachel Bawden, Thomas Wang, Trishala Neeraj, Jos Rozen, Abheesht Sharma, Andrea Santilli, Thibault Fevry, Jason Alan Fries, Ryan Teehan, Teven Le Scao, Stella Biderman, Leo Gao, Thomas Wolf, and Alexander M Rush. 2022. Multitask prompted training enables zero-shot task generalization. In International Conference on Learning Representations.

Teven Le Scao, Angela Fan, Christopher Akiki, Elizabeth-Jane Pavlick, Suzana Ili'c, Daniel Hesslow, Roman Castagn'e, Alexandra Sasha Luccioni, Franccois Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Rose Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurenccon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa Etxabe, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris C. Emezue, Christopher Klamm, Colin Leong, Daniel Alexander van Strien, David Ifeoluwa Adelani, Dragomir R. Radev, Eduardo G. Ponferrada, Efrat Levkovizh, ..., Younes Belkada, and Thomas Wolf. 2022. Bloom: A 176b-parameter open-access multilingual language model. ArXiv, abs/2211.05100.

Timo Schick and Hinrich Schütze. 2021a. Exploiting cloze-questions for few-shot text classification and natural language inference. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 255–269, Online. Association for Computational Linguistics.

Timo Schick and Hinrich Schütze. 2021b. It's not just size that matters: Small language models are also few-shot learners. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2339–2352, Online. Association for Computational Linguistics.

Taylor Shin, Yasaman Razeghi, Robert L. Logan IV, Eric Wallace, and Sameer Singh. 2020. AutoPrompt: Eliciting Knowledge from Language Models with Automatically Generated Prompts. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4222–4235, Online. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, and Anna Feldman. 2022. yosm: A new yoruba sentiment corpus for movie reviews.

Iyanuoluwa Shode, David Ifeoluwa Adelani, JIng Peng, and Anna Feldman. 2023. NollySenti: Leveraging transfer learning and machine translation for Nigerian movie sentiment classification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 986–998, Toronto, Canada. Association for Computational Linguistics.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019. How to fine-tune bert for text classification? In China National Conference on Chinese Computational Linguistics.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022a. Efficient few-shot learning without prompts. ArXiv, abs/2209.11055.

Lewis Tunstall, Nils Reimers, Unso Eun Seo Jo, Luke Bates, Daniel Korat, Moshe Wasserblat, and Oren Pereg. 2022b. Efficient few-shot learning without prompts.

Zhen Wang, Xu Shan, Xiangxie Zhang, and Jie Yang. 2022. N24News: A new dataset for multimodal news classification. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6768–6775, Marseille, France. European Language Resources Association.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime G. Carbonell, Ruslan Salakhutdinov, and Quoc V. Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Neural Information Processing Systems.

Xiang Zhang, Junbo Zhao, and Yann LeCun. 2015. Character-level convolutional networks for text classification. In Advances in Neural Information Processing Systems, volume 28. Curran Associates, Inc.

## Zana ya Ufafanuzi

Kielelezo 2 kinatoa mfano wa kiolesura cha zana yetu ya ndani ya ufafanuzi.

## B Kulinganisha aina mbalimbali ya maudhui ya makala

Jedwali 7 hutoa ulinganisho kati ya kutumia tu habari kichwa cha habari na kichwa cha habari + maandishi kwa ajili ya mafunzo. Tunagundua uboreshaji mkubwa kwa wastani tunapotumia kichwa cha habari+maandishi kwa ajili ya mafunzo katika mifumo yote na lugha hasa kwa njia za ML za kiklasiki (MLP, NaiveBayes, na XGBoost).

## C Tathmini ya ChatGPT

Tulimwomba ChatGPT kwa uainishaji wa mada za habari kwa kutumia kiolezo kifuatacho: 'Je, hii ni habari kuhusu {{"biashara, burudani, afya, siasa, dini, michezo au teknolojia"}}? {{INPUT}}'. Ukamilishaji unaweza kuchukua maumbo tofauti, k.m. neno moja, sentensi moja au sentensi nyingi. Mifano ya matabiri kama hayo ni:

1. sports

2. This is a piece of news regarding sports.

3. This is a piece of sports news regarding the CHAN 2021 football tournament in Cameroon. It reports that the Mali national football team has advanced to the semi-finals after defeating the Congo national team in a match that ended in a penalty shootout.

4. This is a piece of news regarding sports. It talks about the recent match between Tunisia and Angola in the African Cup of Nations. Both teams scored a goal, and the article mentions some of the details of the game, such as the penalty and missed chances.

5. I'm sorry, but I'm having trouble understanding this piece of news as it appears to be in a language I don't recognize. Can you please provide me with news in English so I can assist you better?

Ili kutoa kategoria sahihi, tunatumia kibainishi rahisi kinacholinganisha mada ya habari na maneno kadhaa yenye kuashiria (bila kujali matumizi ya herufi kubwa) kategoria hiyo kama vile:

(a) 'business': {'business', 'finance', 'economy'. 'economics' }

p15-01.png

Kielelezo 2: Kiolesura cha zana yetu ya ndani ya Ufafanuzi. Wafafanuzi wanaweza kusahihisha kategoria iliyowekwa awali na pia kuhariri ufafanuzi wao.

p15-02.png

Wakati kategoria sahihi haiko wazi, kama vile (5 : "Samahani, lakini nina changamoto ya kuelewa habari hii kwa sababu inaonekana kuwa katika lugha ambayo siitambui. "), tunachagua kategoria nasibu kabla ya kukokotoa alama ya F1.

p16-01.png

Jedwali 6: Lugha zinazoshughulikiwa na mifano tofauti ya lugha nyingi na ukubwa wao

p16-02.png

Jedwali 7: Matokeo ya msingi kwenye. Tunalinganisha aina tofauti za maudhui ya makala (yaani, kichwa na kichwa+maandishi) zilizotumika kufunza mifano ya uainishaji wa mada za habari. Wastani ni juu ya uendeshaji 5. Tathmini inategemea alama ya F1 iliyopimwa kwa uzito.
