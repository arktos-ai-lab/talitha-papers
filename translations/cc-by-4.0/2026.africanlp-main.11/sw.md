> Machine translation (sw) of "EduNaija AI Tutor: A Multi-Agent Retrieval-Augmented Generation System for Nigerian Curriculum Education" by Israel Olanrewaju Odeajo, Edifon Emmanuel Jimmy, https://aclanthology.org/2026.africanlp-main.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## EduNaija AI Tutor: Mfumo wa Kizazi cha Utafutaji-Upanuzi wa Multi-Agent kwa Elimu ya Mtaala wa Nigeria

Israel Olanrewaju Odeajo, Edifon Emmanuel Jimmy

**Taasisi**  
Israel Odeajo  
Edifon Jimmy  
WorldQuant University  
University of Benin  
  


## Muhtasari

Upatikanaji wa usawa wa elimu bora bado ni changamoto muhimu nchini Nigeria, ambapo mamilioni ya wanafunzi hujiandaa kila mwaka kwa ajili ya mitihani ya kawaida (WAEC, NECO, JAMB) na upatikanaji mdogo wa mafunzo ya kibinafsi. Utafiti huu unawasilisha Mwalimu wa AI wa EduNaija, mfumo wa RAG wenye wakala wengi uliobuniwa kuleta usawa katika msaada wa elimu unaolingana na mitaala ya Nigeria. Mfumo huu unaunganisha AI ya mazungumzo na kujibu maswali yanayotokana na nyaraka, uzalishaji wa tathmini ya kiotomatiki, na msaada wa lugha nyingi kwa Kiingereza, Yoruba, Hausa, na Igbo. Kwa kutumia LangChain kwa usimamizi wa wakala na FAISS kwa urejeshaji wa vekta, mfumo huu unawawezesha wanafunzi kuingiliana na maudhui ya elimu kupitia maswali ya lugha asili huku wakidumisha umuhimu wa kitamaduni. Tathmini ya awali inaonyesha uwezo wa mfumo wa kutoa maelezo yanayolingana na mtaala na kuzalisha tathmini za mazoezi.

## 1 Utangulizi

Ingawa idadi ya wanafunzi inayojiandikisha katika elimu ya sekondari na ya juu inaongezeka, upatikanaji wa msaada wa elimu bora nchini Nigeria bado ni usio sawa kwa kiasi kikubwa. Kila mwaka, zaidi ya wagombea milioni mbili hujiandikisha kwa ajili ya mitihani ya JAMB (Joint Admissions and Matriculation Board, 2023; West African Examinations Council, 2022). Hata hivyo, ufundishaji ulio na muundo unakusanyika kwa kiasi kikubwa katika miji na majiji (UNESCO, 2023).

Ufundishaji binafsi kwa kawaida hugharimu kati ya ¤5,000 na ¤50,000 kwa mwezi, jambo ambalo ni kikwazo kikubwa cha kifedha (Benki ya Dunia, 2022). Ingawa modeli kubwa za lugha (LLMs) hutoa suluhisho zinazoweza kupanuka, mifano ya kawaida mara nyingi haina utii mkali kwa mitaala ya ndani (Adelani et al., 2022). Tunazindua EduNaija AI Tutor, mfumo uliobinafsishwa kienyeji uliobuniwa kutatua ukosefu wa mafunzo ya lugha nyingi yanayolingana na mtaala kwa ajili ya mitihani ya kitaifa ya Nigeria.

## 2 Usuli na Kazi Zinazohusiana

## 2.1 AI katika Elimu

Mifumo ya ufundishaji wa busara (ITS) imebadilika kutoka mifumo inayotegemea sheria hadi mifumo ya ufundishaji inayoendeshwa na LLM (Woolf, 2010). Ingawa zana kama Khanmigo (Khan Academy, 2023) hutumia LLM, zimeundwa hasa kwa ajili ya masomo ya Magharibi, na kuacha pengo katika mifumo inayolingana na miundo ya mitihani ya Afrika kama WAEC.

## 2.2 Uzalishaji Jalizi kwa Upekuzi (RAG)

LLM mara nyingi hukumbwa na halusinesheni. RAG inashughulikia hili kwa kuweka majibu katika nyaraka za mamlaka (Lewis et al., 2020). Ingawa imetumika katika nyanja za kisayansi (Liu et al., 2025), matumizi yake katika mitaala ya kitaifa ya Afrika bado hayajachunguzwa.

## 3 Mbinu

## 3.1 Muundo wa Mfumo

Mfumo huu hutumia usanifu wa ngazi mbalimbali wa mawakala wanaoshirikiana. Mratibu mkuu hufanya kazi kama kitovu cha kati, akibainisha nia ya mtumiaji na kuelekeza maswali kwa mawakala maalum.

## 3.2 Mfumo wa Usindikaji wa Data

Ili kuhakikisha umuhimu, mfumo unaruhusu watumiaji kupakia vifaa maalum vya masomo. Maandishi yanatolewa kupitia PyMuPDF na kugawanywa kwa kutumia RecursiveCharacterTextSplitter (size=1024, overlap=100). Vipande vinapachikwa kwa kutumia text-embedding-ada-002 ya OpenAI na kuhifadhiwa katika FAISS.

## 4 Tathmini na Matokeo

## 4.1 Mpangilio wa Tathmini

Tuliwaajiri N = 50 wakaguzi wa kitaalamu kutoka idara tatu ili kutathmini mfumo (Jedwali 1).

p02-01.png

Kielelezo 1: Usanifu wa Wakala-Wengi wa EduNaija unaoelekeza dhamira kwenye zana maalum.

p02-02.png

Jedwali 1: Demografia ya wakaguzi 50 katika idara kuu za kitaaluma.

## 4.2 Utendaji wa lugha nyingi

Jedwali 2 linafupisha alama za jumla zilizotokana na usahihi wa lugha na mlinganyo na mtaala.

p02-03.png

Jedwali 2: Muhtasari wa tathmini ya wataalamu unaonyesha utendaji katika lugha mbalimbali.

## 5 Hitimisho

EduNaija inaonyesha kwamba mifumo ya Multi-Agent RAG inaweza kwa ufanisi kuziba pengo la elimu nchini Nigeria. Kazi ya baadaye italenga katika uboreshaji wa mifano ya programu huria kwenye korasi za kielimu za asili za Kiafrika ili kupunguza utegemezi wa tafsiri.

## Mapungufu

Kizuizi kuu ni kutegemea tafsiri. Vijembe vya kina vya maana katika Kiyoruba au Kiigbo vinaweza kupotea wakati wa kutafsiri kwa Kiingereza kwa ajili ya hoja.

## Masuala ya Kimaadili

Kuna hatari kwamba wanafunzi wanaweza kutegemea AI pekee. Tunabainisha wazi kwamba chombo hiki ni nyongeza, si mbadala wa shule.

## Marejeo

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Hassan Muhammad, Peter Nabende, and Cheikh M. B. Dione. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4488-4508.

Joint Admissions and Matriculation Board. 2023. Annual registration statistics and examination report. Technical report, JAMB, Abuja, Nigeria.

Khan Academy. 2023. Khanmigo: AI-powered teaching assistant and tutor. Online resource.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems (NeurIPS), volume 33, pages 9459-9474.

S. Liu and 1 others. 2025. Improving large language model applications in biomedicine with retrieval-augmented generation: A systematic review, metaanalysis, and clinical development guidelines. Journal of the American Medical Informatics Association (JAMIA).

UNESCO. 2023. Global education monitoring report: Technology in education. Technical report, UNESCO, Paris, France.

West African Examinations Council. 2022. Waec syllabus and regulations for west african senior school certificate examination. Technical report, WAEC, Lagos, Nigeria.

Beverly Park Woolf. 2010. Building Intelligent Interactive Tutors. Morgan Kaufmann.

World Bank. 2022. Nigeria poverty assessment 2022: A better future for all nigerians. Technical report, The World Bank Group.

## Kiolesura cha Mfumo

Kiolesura cha EduNaija kimeundwa kwa ajili ya upatikanaji katika vifaa mbalimbali. Kama ilivyooneshwa katika Picha 2, wanafunzi wanaweza kuingiliana kupitia kioleshu kinachotegemea mazungumzo ambacho kinawezesha kupakia nyaraka na kuchagua lugha.

p03-01.png

Picha 2: Kioleshu kikuu cha mazungumzo kinachoonyesha uteuzi wa lugha na paneli ya kupakia hati.

## B Uwezo wa Kurudia Matokeo

Ili kurahisisha utafiti wa baadaye, tumefanya kazi yetu kuwa ya chanzo wazi. Msimbo kamili wa chanzo na vitabu vya utekelezaji vinapatikana kwenye: https://github.com/Eddy-Emmanuel/EduNaija-LLM.
