> Machine translation (sw) of "Enhancing Transformer Models for Igbo Language Processing: A Critical Comparative Study" by Anthony Soronnadi, Olubayo Adekanmbi, Chinazo Anebelundu, David Ifeoluwa Adelani, https://openreview.net/forum?id=OmCAN790Qj, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KUBORESHA MIUNDO YA TRANSFORMER KWA UCHAKATAJI WA LUGHA YA KIIGBO: UTAFITI MUHIMU WA KULINGANISHA

Anthony Soronnadi, Olubayo Adekanmbi, Chinazo Anebelundu, David Ifeoluwa Adelani

**Taasisi**  
Anthony Soronnadi, Olubayo Adekanmbi & Chinazo Anebelundu  
Data Scientists Network  
  
David Ifeoluwa Adelani  
University College London  


## MUHTASARI

Makala hii inaripoti juu ya uchunguzi unaoendelea unaolenga kutathmini na kuboresha mifano ya Transformer kwa ajili ya kuchakata lugha ya Kiafrika ya Igbo, ambayo ina rasilimali chache. Kuunda mfano wa lugha yenye ufanisi ni muhimu kwa kuboresha matumizi ya NLP katika mazingira haya, kutokana na changamoto maalum zilizowekwa na muundo tajiri wa mofolojia wa Igbo, mfumo wa toni, na upatikanaji mdogo wa rasilimali za dijiti. Ili kuchunguza urekebishaji na uboreshaji wa mifano ya Transformer na kuboresha mifano ya usindikaji wa lugha ya Igbo, kazi hii inachukua mbinu muhimu ya kulinganisha. Juhudi za kwanza zimelenga katika kuendeleza modeli ya RoBERTa iliyofunzwa awali kwenye korasi safi ya maandishi ya Igbo, na kutathmini utendaji wake katika kazi za mkondo wa chini kama vile utambuzi wa huluki zenye majina, uainishaji wa maandishi, na uchambuzi wa hisia. Katika tathmini zetu katika kazi za NLP zilizotajwa hapo juu, IgboBERTa inaonyesha ushindani au utendaji bora ikilinganishwa na mifano mikubwa kama vile XLM-R-large, XLM-R-base, AfriBERTa, na AfroXLMR-base, hasa wakati wa kuzingatia ufanisi wake kutokana na ukubwa wake mdogo wa vigezo 83.4M tu. Ufanisi huu unafanya IgboBERTa kuwa na mvuto hasa kwa mazingira yenye rasilimali chache ambayo ni ya kawaida katika matumizi ya NLP ya Kiafrika.

Utangulizi Maendeleo makubwa yamefanyika katika usindikaji wa lugha asilia (NLP) katika miaka ya hivi karibuni, hasa kutokana na maendeleo na utekelezaji wa mifano ya Transformer, ambayo imebadilisha jinsi mashine zinavyoelewa na kuzalisha lugha za binadamu (Vaswani et al., 2017). Lakini si kila mtu amefaidika sawa kutokana na maendeleo haya ya kiteknolojia, na lugha zenye utajiri wa rasilimali za kidijitali zinaona maendeleo makubwa zaidi. Ikizungumzwa na mamilioni ya watu nchini Nigeria na nje yake, lugha ya Igbo inasimama kwa tofauti kubwa kama moja yenye rasilimali chache na ambayo haijapata faida kamili kutoka kwa maendeleo ya hivi karibuni zaidi katika NLP (Warstadt et al., 2020). Kuunda mifano ya lugha yenye ufanisi inatoa changamoto maalum kwa sababu Igbo ni lugha ngumu na kuna rasilimali chache za kidijitali zinazopatikana. Tofauti hii inaonyesha haja ya teknolojia ya NLP kubadilishwa ili kukidhi mahitaji ya kipekee na sifa za lugha zenye rasilimali chache.

Mipango kama hiyo imefanyika ili kuboresha rasilimali za NLP kwa lugha ya Igbo, lugha ambayo ina mali ndogo ya kidijitali. Kwa mfano, utafiti wa Chukwuneke et al. (2022) unaonyesha maendeleo ya seti ya data ya utambuzi wa huluki zenye majina (NER) ya Kiigbo na majaribio na mifano ya IgboNER. Inabainika kuwa haitoi mifano inayopatikana kwa umma kwa tathmini ya jamii Chukwuneke et al. (2022). Kazi yetu inakamilisha juhudi hizi kwa kuelezea kwa undani maendeleo ya mfano wa lugha ya Igbo na pia kuhakikisha upatikanaji wa mifano yetu na seti za data kwa umma kwenye Hugging Face na GitHub. Njia hii inasisitiza umuhimu wa uwazi na uwezekano wa kurudia katika utafiti, kuruhusu mchango mpana kwa NLP ya Igbo na maendeleo ya teknolojia kwa lugha zisizo na rasilimali.

p02-01.png

Jedwali 1: Muhtasari wa Seti za Data na Kazi zake

Utafiti wetu unalenga kutathmini na kuboresha mifano ya Transformer kwa usindikaji wa lugha ya Igbo ili kuziba pengo hili. Matumizi ya mifano ya Transformer, kama vile RoBERTa (Liu et al., 2019), yanahamasishwa na uwezo wao wa hali ya juu katika aina mbalimbali za kazi za usindikaji wa lugha asilia kwa lugha zenye rasilimali nzuri. Utafiti huu unatumia mbinu ya ulinganishaji tathmini ili kuchunguza mikakati ya uboreshaji kwa mifano hii pamoja na kutathmini jinsi inavyozoea utamaduni wa Igbo. Ili kuwawezesha watu wanaozungumza lugha ya Igbo kidigitali, tunataka kuziba pengo la kiteknolojia kwa kujenga mfano imara wa lugha ya Igbo ambayo inaweza kuwezesha aina mbalimbali za maombi ya NLP.

Tumelenga juhudi zetu za awali katika kutathmini uwezo wa kubadilika na utendaji wa mfano wa RoBERTa katika kazi muhimu za NLP, kama vile utambuzi wa huluki zenye majina, uainishaji wa maandishi, na tafsiri mahususi ya Kiigbo. Matokeo ya awali yanaonyesha uboreshaji mkubwa katika utendaji wa mfano. Utafiti huu unaelezea mbinu iliyotumika kufanya mabadiliko haya, matatizo yaliyojitokeza katika kupata na kuandaa seti za data za lugha ya Igbo, na athari za matokeo yetu kwa matumizi ya NLP katika hali za lugha zenye utajiri mdogo wa rasilimali katika siku zijazo.

Seti ya Data Iliyofunzwa Awali Mchakato wetu wa ukusanyaji wa data uliunganisha uvunaji wa data mtandaoni wa kiotomatiki na ukaguzi wa nasibu wa mkono na uteuzi. Ili kuhakikisha ubora na utofauti wa seti ya data, uchujaji wa ubora unaotegemea heuristiki na uondoaji nakala rudufu kwa ukakamavu Zhao et al. (2023) ulitumika, hivyo kutuwezesha kujumuisha maandishi ya ubora wa juu pekee. Mchakato huu mkali unategemeza nyenzo bora za kujifunza kwa ajili ya modeli, ukihakikisha msingi unaoakisi utajiri wa lugha ya Igbo.

Urekebishaji wa kitokenishaji maalum cha Byte-Pair Encoding (BPE), kilichoundwa hasa kwa ajili ya korasi yetu ya Kiigbo chenye ukubwa wa msamiati wa 52000, ulikuwa muhimu katika kushughulikia muundo wa kipekee wa lugha hiyo wa kuambatanisha na kina chake cha kimofolojia. Tokenizer hii ina jukumu muhimu katika kupunguza tokeni za nje ya msamiati (OOV), na kuhakikisha uwakilishi bora zaidi wenye maelezo ya kina ya sifa za lugha ya Igbo kwa ajili ya kazi za NLP.

Korasi yetu ya mafunzo ya awali, yenye jumla ya vipashio msingi milioni 252, ilikusanywa kwa makini kutoka vyanzo mbalimbali, ikiwa ni pamoja na makala za BBC za Kiigbo zilizochakatwa mtandaoni, machapisho ya Mashahidi wa Yehova, vitabu vya elimu, na korasi ya tafsiri ya mashine ya NLLB (NLLB-Team et al., 2022). Mkakati huu wa ukusanyaji unahakikisha uwakilishi kamili wa lugha, ukijumuisha mada mbalimbali na mitindo inayoanzia rasmi hadi lugha ya mazungumzo ya Igbo.

Usanifu wa Mafunzo ya Awali Modeli ya RoBERTa, iliyofunzwa awali kwa lengo la uundaji wa modeli ya lugha iliyofichwa (Masked Language Modeling) na kuficha 15% ya seti ya data, iliboreshwa kwa lugha ya Igbo. Ina usanifu wenye matabaka 6 ya Transformer, vichwa 12 vya uangalifu kwa kila tabaka, msamiati wa ukubwa wa 52,000 wenye upachikaji wa juu wa nafasi 514, na vigezo milioni 83. Mpangilio huu unawezesha usindikaji wa ufanisi na ujifunzaji wa kina wa nuances za lugha ya Igbo, kuhakikisha uelewa sahihi wa lugha.

Kazi za Mkondo wa Chini na Seti za Data Kwa kazi za NLP za mkondo wa chini, tulitumia MasakhanaNER 2.0 (Adelani et al., 2022) kwa utambuzi wa huluki zenye majina, MasakhaNEWS (Adelani et al., 2023) kwa uainishaji wa maandishi, na AfriSenti (Muhammad et al., 2023) kwa uchambuzi wa hisia, kama ilivyoonyeshwa katika Jedwali 1, ili kuhakikisha tathmini kamili katika matumizi mbalimbali ya NLP.

Mpangilio na Mbinu ya Majaribio Kwa mpangilio wetu wa majaribio, tulitumia GPU 2 za NVIDIA A10, na tulifanya mafunzo ya awali ya modeli ya RoBERTa yenye vigezo milioni 84 kwenye lugha ya Igbo, tukitumia PyTorch na maktaba ya Transformers. Mafunzo hayo yalihusisha korasi maalum ya Igbo yenye usindikaji wa awali uliobinafsishwa na kiwango cha kujifunza kinachobadilika (1e-4). Modeli ya IgboBERTa iliyofunzwa awali inapatikana kwenye Hugging Face katika https://huggingface.co/DSNResearch/IgboBERTa. Kwa maelezo zaidi kuhusu uboreshaji modeli wa IgboBERTa, tafadhali tembelea hazina ya GitHub ya mradi huo katika https://github.com/DataScienceNigeria/IgboBERTa.

p03-01.png

Jedwali 2: Ulinganisho wa matokeo ya IgboBERTa na mifano ya awali ya lugha iliyofichwa. Tulipata matokeo ya msingi kutoka kwenye makala za MasakhaNER 2.0, MasakhaNEWS, na AfriSenti. Mifano yote isipokuwa XLM-R imekumbana na Igbo wakati wa mafunzo ya awali. Matokeo ya IgboBERTa yalizalishwa kwa wastani wa marudio 5 ya mafunzo kwa kila kazi, na kila marudio yalikuwa na mbegu tofauti.

Modeli ya IgboBERTa imeonyesha utendaji wa kipekee katika kazi zao husika, ikiwa na msisitizo maalum juu ya ufanisi wake inapotathminiwa kwa kutumia alama ya F1 kama kipimo. Kwa ajili ya uainishaji wa maandishi, IgboBERTa, ikiwa na ukubwa wa modeli wa vigezo 83M, ilipata alama ya F1 ya 89.3 kwenye seti ya data ya uainishaji wa mada ya MasakhaNEWS. Utendaji huu unazidi modeli kadhaa kubwa na maarufu kwenye seti ileile ya data ya uainishaji wa MasakhaNEWS, ikiwa ni pamoja na XLM-R-large (550M) yenye alama ya F1 ya 84.2, XLM-R-base (270M) yenye 82.5, na AfriBERTa (127M) yenye 87.3. Hata hivyo, imezidiwa kidogo na AfroXLMR-base (270M), ambayo ilipata alama 90.7. IgboBERTa pia ilishinda, AfriBERTa-large, XLM-R-base, AfroXLMR-base, na XLMR Large kwenye data ya MasakhaNEWS (angalia Jedwali 2).

Vilevile, modeli ya IgboBERTa imefanya vizuri katika kazi ya utambuzi wa huluki zenye majina, ukipata alama ya jumla ya F1 ya 86.5 kwenye seti ya data ya MasakhaNER 2.0, ambayo iko karibu sana na utendaji wa modeli kama AfroXLM-R-large (89.6 F1 alama) ikizingatiwa ukubwa wa modeli zote mbili. Kupitia kazi yetu, tunaimarisha kwamba data bora ni muhimu sana katika kufunza mifano ya AI. Ulinganisho huo unaashiria ufanisi na ufanisi wa IgboBERTa katika kuelewa lugha ya Igbo, ukionyesha ubora wake juu ya mifano yenye ukubwa mara mbili zaidi.

## SHUKRANI

Kazi hii iliungwa mkono kwa sehemu na mikopo ya Oracle Cloud na rasilimali zinazohusiana zilizotolewa na Oracle.

## Maelezo

1 https://huggingface.co/DSNResearch/IgboBERTa

2 https://github.com/DataScienceNigeria/IgboBERTa

## MAREJEO

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391, 2022.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, et al. Masakhanews: News topic classification for african languages. arXiv preprint arXiv:2304.09972, 2023.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Chiamaka Chukwuneke, Ignatius Ezeani, Paul Rayson, and Mahmoud El-Haj. Igbobert models: Building and training transformer models for the igbo language. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 5114–5122, 2022.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Dan Jurafsky, Joyce Chai, Natalie Schluter, and Joel Tetreault (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692, 2019.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. Afrisenti: A twitter sentiment analysis benchmark for african languages. arXiv preprint arXiv:2302.08956, 2023.

NLLB-Team, Marta Ruiz Costa-jussà, James Cross, Onur cCelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Alison Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon L. Spruit, C. Tran, Pierre Yves Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzm'an, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672, 2022. URL https://api.semanticscholar.org/CorpusID:250425961.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Duygu Ataman, Alexandra Birch, Alexis Conneau, Orhan Firat, Sebastian Ruder, and Gozde Gul Sahin (eds.), Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. Advances in neural information processing systems, 30, 2017.

Alex Warstadt, Yian Zhang, Haau-Sing Li, Haokun Liu, and Samuel R Bowman. Learning which features matter: Roberta acquires a preference for linguistic generalizations (eventually). arXiv preprint arXiv:2010.05358, 2020.

Wayne Xin Zhao, Kun Zhou, Junyi Li, Tianyi Tang, Xiaolei Wang, Yupeng Hou, Yingqian Min, Beichen Zhang, Junjie Zhang, Zican Dong, et al. A survey of large language models. arXiv preprint arXiv:2303.18223, 2023.
