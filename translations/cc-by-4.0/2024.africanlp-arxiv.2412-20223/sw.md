> Machine translation (sw) of "AfriHG: News headline generation for African Languages" by Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, David Ifeoluwa Adelani, https://arxiv.org/abs/2412.20223, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRIHG: UZALISHAJI WA VICHWA VYA HABARI KWA LUGHA ZA AFRIKA

Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, David Ifeoluwa Adelani

**Taasisi**  
Toyib Ogunremi 1, Serah Akojenu 1, Anthony Soronnadi 1, Olubayo Adekanmbi 1,  
David Ifeoluwa Adelani2  
1Data Scientists Network  
2University College London  
, 

## MUHTASARI

Makala hii inatanguliza AfriHG—seti ya data ya uzalishaji wa vichwa vya habari iliyoundwa kwa kuchanganya seti za data za XLSum na MasakhaNEWS inayolenga lugha 16 zinazozungumzwa sana barani Afrika. Tulifanya majaribio na modeli mbili za seq2seq (mT5-base na AfriTeVa V2), na LLM ya Aya-101. Matokeo yetu yanaonyesha kuwa modeli za seq2seq zinazolenga Afrika kama AfriTeVa V2 zinafanya vizuri zaidi kuliko modeli ya mT5-base yenye lugha nyingi sana. Hatimaye, tunaonyesha kuwa utendaji wa uboreshaji wa AfriTeVa V2 yenye vigezo 313M unashindana na udokezaji wa Aya-101 LLM yenye vigezo zaidi ya 13B.

## 1 UTANGULIZI

Ufupishaji ni kazi iliyothibitishwa ya uzalishaji wa maandishi katika NLP, hii inahusisha kutoa sehemu au vipande muhimu zaidi vinavyoweza kuelezea sehemu muhimu au ya jumla ya hati nzima. Kuna aina mbili maarufu za ufupishaji wa maandishi (Dalal & Malik, 2013): (1) ufupishaji wa kudondoa na (2) ufupishaji wa kubunia. Ufupishaji wa kudondoa unalenga kuunganisha dondoo au sehemu za hati kama muhtasari, huku ufupishaji wa kubunia ukilenga kufafanua upya au kurekebisha na kubana habari ambazo hunasa mambo makuu muhimu katika hati. Muhtasari wa kubunia ni maarufu siku hizi kwa sababu ya uwezo wake wa kuzalisha muhtasari mbalimbali na unaoungana wa hati inayofupishwa kwa kutumia miundo ya mtandao wa neva (Shukla et al., 2023). Katika makala hii, tunazingatia uzalishaji wa vichwa vya habari—ambavyo vinaweza kuchukuliwa kama aina maalum ya muhtasari wa kubunia kwa sababu huhusisha kuchonga taarifa inayoweza kutumika kama kichwa cha habari au muhtasari wa mstari mmoja. Tulitengeneza AFRIHG—seti mpya ya data yenye jozi za makala ya habari na kichwa kilichopatikana kutoka kwa makala maarufu ya habari kama BBC, VOA, na Isolezwe zinazofunika lugha 16 zinazozungumzwa sana barani Afrika. Tulitathmini utendaji wa kazi hii ya uzalishaji wa vichwa vya habari kwenye modeli mbili za T5 za lugha nyingi: mT5 (Xue et al., 2021) na AfriTeVa V2 (Oladipo et al., 2023). Tathmini yetu inaonyesha utendaji mzuri sana sawa na ufupishaji wa maandishi, na modeli ya AfriTeVa V2 ikifanya vizuri zaidi kuliko mT5 kwa kuwa imefunzwa awali kwenye lugha nyingi zaidi za Afrika. Hata hivyo, lugha zenye herufi zisizo za Kilatini zina alama ya chini sana (< 4.0 Rouge (Lin, 2004) score 1) katika utengenezaji wa vichwa vya habari, tofauti na kazi ya ufupishaji wa habari ambapo zilipata matokeo mazuri sana (> 20.0 Rouge score 1). Hatimaye, tulitathmini Aya LLM (Üstün et al., 2024)—mfano wa mT5-XXL ulioboreshwa kwa maagizo kwenye kazi kadhaa zikiwemo ufupishaji na uzalishaji wa vichwa vya habari vya XL-SUM (Hasan et al., 2021). Matokeo yetu yanaonyesha kuwa AfriTeVa V2 yenye 313M inashindana na Aya yenye vigezo vya 13B. Kwa ajili ya uwezekano wa kurudia, tunatoa msimbo na data kwenye GitHub.

## 2 DATA NA LUGHA ZINAZOFAHAMIWA

Makala hii hutumia makala za habari na vichwa vya habari vyake kama ilivyochapishwa na BBC News, kitengo cha British Broadcasting Corporation (BBC). Ilianzishwa tarehe 14 Novemba 1922, BBC News imebadilika na kuwa shirika kubwa zaidi duniani la utangazaji wa habari, maarufu kwa usambazaji wake wa kimataifa na uadilifu wa uandishi wa habari. Inatoa mchanganyiko wa matangazo ya redio, intaneti, na televisheni, na kuifanya iwe chanzo kinachofaa cha habari za namna mbalimbali na za hali ya juu. Hasa, BBC News inaeneza ufikiaji wake zaidi ya lugha zenye rasilimali nyingi kama Kiingereza, Kifaransa na Kiarabu, ikitoa maudhui katika lugha 10 za Afrika ambazo ni: Kiamhari, Kihausa, Igbo, Kirundi, Kipidgin cha Nigeria, Kioromo, Kisomali, Kiswahili, Kitigrinya na Yorùbá. Vyanzo vingine vya habari ni Isolezwe kwa lugha ya isiXhosa na isiZulu, na VOA kwa lugha ya Shona.

Data ya kipimo cha ulinganifu Tulikusanya data ya muhtasari kutoka XL-Sum (Hasan et al., 2021)—seti ya data iliyo na jozi milioni 1 za makala na muhtasari wa habari katika lugha 44 zilizokusanywa kutoka kwenye habari za BBC, ni seti ya data ya kwanza ya muhtasari wa kubunia inayopatikana kwa umma. Seti hii ya data pia ilijumuisha habari za kichwa cha habari kwa kila makala. Tuliunganisha data hii na korasi iliyotumika kuunda korasi ya MasakhaNEWS (Adelani et al., 2023)—seti ya data ya uainishaji wa mada ya habari inayoshughulikia lugha 16 zinazozungumzwa sana barani Afrika. Tulichanganya seti hizi mbili za data pamoja na kutoa nakala zinazofanana. Tulihifadhi mgawanyo wa uthibitishaji na wa majaribio wa seti ya data asili ya XL-SUM kwa ulinganisho wa haki kati ya kazi za ufupishaji wa habari na uzalishaji wa vichwa vya habari huku pia tukidumisha mgawanyo wa 80%-10%-10% TRAINDEV-TEST kwa lugha ambazo hazikushughulikiwa na BBC/XL-SUM yaani chiShona, isiXhosa, na isiZulu. Baada ya kuchanganya seti za data, tulichuja makala fupi sana ambazo ni chini ya herufi 10.

Seti ya data ya AfriHG Tunaitaja seti yetu mpya ya data kama AfriHG—inafunika lugha 16 zinazozungumzwa Afrika, 13 ni kutoka tovuti za BBC, zikiwemo lugha 10 za Afrika, Kiarabu, Kiingereza, na Kifaransa. Lugha zilizobaki zilizofunikwa ni kutoka korasi ya MasakhaNEWS: Shona (iliyopatikana kutoka Sauti ya Amerika), isiXhosa na isiZulu. Mbili za mwisho ni kutoka tovuti ya Isolezwe.

## 3 MODELI ZA MSINGI

Tunaboresha modeli mbili za T5 (Raffel et al., 2020) za mfuatano-kwa-mfuatano kwenye kazi ya uzalishaji wa vichwa vya habari: mT5-base Xue et al. (2021) na AfriTeVa V2-base (Oladipo et al., 2023). Tunaboresha modeli kwa kutumia ukubwa wa kundi wa 4, idadi ya epoka 3, na kiwango cha kujifunza chaguo-msingi cha 5e−5. Modeli zote zimeboreshwa kwa kutumia GPU moja ya Nvidia A10 kwa kutumia mfumo wa HuggingFace (Wolf et al., 2020). Tunatoa taarifa za kina kuhusu modeli za T5 hapa chini:

mt5-base ni modeli ya T5 ya lugha nyingi yenye vigezo 580M. Iliandaliwa awali kwenye korasi ya mC4 yenye tokeni trilioni 6.63 inayofunika lugha 101 ambayo inajumuisha lugha 17 zinazozungumzwa Afrika: Kiafrikana, Kiamhari, Kiarabu, Chichewa, Kiingereza, Kifaransa, Kihausa, Igbo, Kimalagasi, Kishona, Kisinhala, Kisomali, Kisotho, Kiswahili, isiXhosa, Yorùbá, isiZulu.

Afriteva V2 base ni upanuzi wa modeli ya AfriTeVa (Ogundepo et al., 2022) kutoka lugha 10 za Afrika hadi lugha 20 zinazozungumzwa sana barani Afrika. Modeli ya msingi ina takriban vigezo 313M. Kama mT5-base, una tabaka 12, vichwa 12 vya makini na urefu wa mfuatano wa tokeni 512. Iliandaliwa kwa kutumia seti ya data ya WURA—toleo lililosafishwa la korasi ya mC4 lenye GB 29.3 za data. AfriTeVa V2 inajumuisha lugha zote zilizo katika seti ya data ya AfriHG.

Aya Aya ni modeli iliyoboreshwa kwa maagizo yenye lugha nyingi sana (Üstün et al., 2024) inayopatikana kwa lugha 101. Ni modeli kubwa ya lugha yenye vigezo 13B iliyojengwa kwa kuboresha modeli ya XXL-T5 iliyoboreshwa kwenye Seti ya Data ya Aya (Singh et al., 2024) inayojumuisha lugha 25 za Afrika. Aya inashughulikia lugha 12 zilizotathminiwa katika seti ya data ya AfriHG.

## 4 MATOKEO

Jedwali 1 linaolinganisha matokeo ya muhtasari wa habari na uundaji wa kichwa cha habari. Kulinganisha mifano miwili ya T5 kwenye uzalishaji wa kichwa cha habari, katika lugha zote tulizopima, AfriTeVa V2-base ilikuwa bora zaidi kuliko mT5-base kwa wastani wa utendaji katika alama ya Rouge ya +2.8/+1.5/+2.6 (R1/R2/RL). Hii inaonyesha kuwa AfriTeVa V2 ni modeli bora ya lugha iliyofunzwa awali kwa lugha za Afrika kwa kuwa iliona data zaidi wakati wa mafunzo ya awali. Kwa maandiko yasiyo ya Kilatini kama vile Kiarabu, Kiamhari na Kitigrinya, tulipata alama za chini za rouge, tulipotumia kitokenishaji otomatiki chaguomsingi kilichotolewa na HuggingFace. Hata hivyo, kubadilisha kwenda kwenye kitokenishaji kinachotegemea lugha/hati kulipata alama zilizokuwa na uhalisia zaidi. Pengo katika utendaji bila kitokenishaji mahususi wa hati linaweza kuwa juu kama tofauti ya pointi −20 katika utendaji wa R1/RL. Twaacha hili kwa uchunguzi zaidi.

p03-01.png

Jedwali 1: Alama ya Rouge (R1/R2/RL) ikilinganisha ufupishaji wa habari na uzalishaji wa vichwa vya habari. Matokeo ya mfano wa ufupishaji wa msingi yalipatikana kutoka (Hasan et al., 2021). - / - / - inaonyesha thamani za tathmini ambazo hazipatikani katika XL-Sum

Hatimaye, tulitathmini kwenye Aya, na kuonyesha kuwa inashindana na AfriTeVa V2-base, ikifikia matokeo bora kwa lugha 9 kati ya 16. Hata hivyo, bado ina ugumu na hati zisizo za Kilatini. Ingawa Aya LLM ina vigezo zaidi ya mara 43 kuliko AfriTeVa V2, na imeona data ileile ya mafunzo, utendaji ni sawa sana. Hii inaonyesha kwamba bado kuna faida fulani katika kutumia dhana ya uboreshaji badala ya udokezaji wakati kuna wingi wa data zoezi katika enzi hii ya LLM.

## 5 HITIMISHO

Katika makala hii, tuliwasilisha AfriHG, korasi iliyopanuliwa ya kuzalisha vichwa vya habari vya Kiafrika iliyokusanywa kutoka seti ya data ya XL-SUM na korasi ya MasakhaNEWS. Tuliongeza korasi ya MasakhaNEWS ili kupanua ufikiaji wa lugha huku pia tukitoa kategoria zaidi za habari ambazo hazipatikani katika seti ya data ya XL-Sum kwa tathmini jumuishi zaidi. Tumefanya majaribio kwenye seti hii ya data kwa kutumia modeli za lugha za hali ya juu za lugha nyingi zilizofunzwa awali na kuonyesha uwezo wa modeli hizi za seq2seq katika kuzalisha vichwa vya habari kwa makala za habari katika lugha mbalimbali za Afrika. Kazi ya baadaye itaangazia kutathmini utendaji wa LLM nyingine kama vile aina za modeli za GPT-4, LlaMa na Gemma.

## Maelezo

1 https://github.com/dadelani/AfriHG

2 https://www.voashona.com/

3 https://www.isolezwelesixhosa.co.za/ and https://www.isolezwe.co.za/

4 https://huggingface.co/datasets/castorini/wura

5 https://huggingface.co/UBC-NLP/AraT5-base

6 https://huggingface.co/rasyosef/bert-amharic-tokenizer

7 https://huggingface.co/abrhaleitela/TigXLNet

## MAREJEO

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. Masakhanews: News topic classification for african languages, 2023.

Vipul Dalal and Latesh Malik. A survey of extractive and abstractive text summarization techniques. In 2013 6th International Conference on Emerging Trends in Engineering and Technology, pp. 109–110, 2013. doi: 10.1109/ICETET.2013.31.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pp. 4693–4703, Online, August 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.findings-acl.413.

Chin-Yew Lin. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pp. 74–81, Barcelona, Spain, July 2004. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W04-1013.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pp. 126–135, Hybrid, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.deeplo-1.14. URL https://aclanthology.org/2022.deeplo-1.14.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. Better quality pre-training data and t5 models for African languages. In Houda Bouamor, Juan Pino, and Kalika Bali (eds.), Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 158–168, Singapore, December 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.emnlp-main.11. URL https://aclanthology.org/2023.emnlp-main.11.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Karishma Shukla, Kartik Barange, Prajakta Shahabade, Akanksha Pandey, and Dnyaneshwar Bavkar. Abstractive text summarization using transformer based approach. 06 2023. doi: 10.55041/IJSREM22369.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. Aya dataset: An open-access collection for multilingual instruction tuning, 2024.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. Aya model: An instruction finetuned open-access multilingual language model, 2024.
