> Machine translation (sw) of "Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation" by Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov, https://aclanthology.org/2026.africanlp-main.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

| English | Kiswahili |
|---|---|
| **Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation** | **Mfumo wa Uzalishaji wa Data ya Uigizaji kwa Uchambuzi wa Hisia wa Kiswahili cha Rasilimali Ndogo: Uamuzi wa LLM Nyingi na Uthibitisho wa Binadamu** |
| Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov | Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov |
| **Affiliations**<br>Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1<br>Richard H. Schreiber1, Vadim Borisov1<br>1tabularis.ai<br>2Hanyang University<br> | **Taasisi**<br>Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1<br>Richard H. Schreiber1, Vadim Borisov1<br>1tabularis.ai<br>2Hanyang University<br> |
| **Abstract** | **Muhtasari** |
| Despite serving over 100 million speakers as a vital African lingua franca, Swahili remains critically under-resourced for Natural Language Processing, hindering technological progress across East Africa. We present a scalable solution: a controllable synthetic data generation pipeline that produces culturally grounded Swahili text for sentiment analysis, validated through automated LLM judges. To ensure reliability, we conduct targeted human evaluation with a native Swahili speaker on a stratified sample, achieving 80.95% agreement between generated sentiment labels and human ground truth, with strong agreement on judge quality assessments. This demonstrates that LLM-based generation and quality assessment can transfer effectively to low-resource languages. We release a dataset and provide a reproducible pipeline in tandem, providing ample knowledge and working material for NLP researchers in low-resource contexts. Our dataset and the full reproducible generation pipeline are publicly available in the Swahili Sentiment Dataset repository and the GitHub repository. | Licha ya kuwa na wasemaji zaidi ya milioni 100 kama lugha muhimu ya Afrika, Kiswahili bado hakina rasilimali za kutosha kwa ajili ya usindikaji wa lugha asilia, jambo ambalo linazuia maendeleo ya kiteknolojia katika Afrika Mashariki. Sisi tunawasilisha suluhisho linaloweza kuboreshwa: mtiririko wa kuzalisha data unaoweza kudhibitiwa ambao unazalisha maandishi ya Kiswahili yanayotokana na utamaduni kwa ajili ya uchambuzi wa hisia, yaliyothibitishwa kupitia majaji wa LLM wa kiotomatiki. Ili kuhakikisha uaminifu, tunafanya tathmini ya kibinadamu iliyolengwa na msemaji asilia wa Kiswahili kwenye sampuli iliyotengenezwa kwa njia ya stratified, tukifikia makubaliano ya 80.95% kati ya lebo za hisia zilizozalishwa na ukweli wa msingi wa kibinadamu, pamoja na makubaliano makali juu ya tathmini za ubora wa hakimu. Hii inaonyesha kuwa uzalishaji na tathmini ya ubora zinazotegemea LLM zinaweza kuhamishwa kwa ufanisi hadi katika lugha zenye rasilimali chache. Tunatoa seti ya data na kutoa mchakato unaoweza kurudishwa kwa pamoja, na kutoa maarifa na nyenzo za kazi kwa watafiti wa NLP katika mazingira yenye rasilimali chache. Seti yetu ya data na mchakato wote wa uzalishaji unaoweza kurudishwa vinapatikana kwa umma katika hazina ya Seti ya Data ya Hisia ya Kiswahili na hazina ya GitHub. |
| **1 Introduction** | **1 Utangulizi** |
| Advances in Natural Language Processing (NLP) have not been distributed evenly across the world's languages, leaving many "low-resource" languages without sufficient data for modern model development (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Swahili (Kiswahili), a major lingua franca of East and Central Africa and an official African Union language, remains one of these under-served languages despite its more than 100 million speakers (Orife et al., 2020; Ndimbo et al., 2025). Data scarcity limits the development of high-quality NLP tools for Swahili and risks widening the digital divide. The language's agglutinative morphology and complex noun-class system further amplify the challenge, since such linguistic structures are often underrepresented in corpora dominated by English and other high-resource languages (Gutman and Avanzati, 2013; Arnett and Bergen, 2024). | Maendeleo katika Uchakataji wa Lugha Asilia (NLP) hayajagawanyika sawasawa katika lugha za dunia, na kuacha lugha nyingi "zenye rasilimali chache" bila data ya kutosha kwa maendeleo ya mifumo ya kisasa (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Kiswahili, lugha kuu ya mawasiliano ya Afrika Mashariki na ya Kati na lugha rasmi ya Umoja wa Afrika, bado ni moja ya lugha hizi zinazopata huduma chini licha ya kuwa na wasemaji zaidi ya milioni 100 (Orife et al., 2020; Ndimbo et al., 2025). Ukosefu wa takwimu unazuia maendeleo ya zana za NLP zenye ubora wa juu kwa Kiswahili na kuna hatari ya kupanua pengo la kidijitali. Mofolojia ya lugha hiyo ya kuambatanisha na mfumo wake tata wa ngeli huongeza changamoto zaidi, kwa kuwa miundo hiyo ya kiisimu mara nyingi haiwakilishwi vya kutosha katika korasi zinazotawaliwa na Kiingereza na lugha nyingine zenye rasilimali nyingi (Gutman and Avanzati, 2013; Arnett and Bergen, 2024). |
| Synthetic data (sometimes artificial data (Borisov and Schreiber, 2024)) generation using foundation models, particularly Large Language Models (LLMs) (Bommasani et al., 2022), offers a scalable alternative to manual annotation (Liu et al., 2024; Nadas et al., 2025). However, producing high-quality, diverse, and culturally grounded synthetic text for low-resource languages requires careful control to ensure linguistic fidelity (Kirk et al., 2024; Li et al., 2023). | Uzalishaji wa data sintetiki (wakati mwingine data bandia (Borisov na Schreiber, 2024)) kwa kutumia modeli msingi, hasa modeli kubwa za lugha (LLMs) (Bommasani et al., 2022), unatoa mbadala unaoweza kupanuka badala ya ufafanuzi wa kibinadamu (Liu et al., 2024; Nadas et al., 2025). Hata hivyo, kuzalisha maandishi sintetiki ya ubora wa juu, yenye utofauti, na yaliyokita mizizi kiutamaduni kwa lugha zenye rasilimali chache kunahitaji udhibiti makini ili kuhakikisha uaminifu wa kiisimu (Kirk et al., 2024; Li et al., 2023). |
| This work introduces a controllable synthetic data pipeline for Swahili that prompts LLMs to generate culturally grounded text, employs LLM-as-a-judge (Zheng et al., 2023) for multi-dimensional quality scoring, and filters aggressively to retain only high-quality samples. We validate this approach through rigorous human evaluation, achieving 80.95% agreement between generated sentiment labels and native speaker ground truth. On the AfriSenti benchmark (Muhammad et al., 2023), models fine-tuned with our synthetic data show consistent macro-F1 gains over zero-shot baselines, demonstrating that judged synthetic supervision can reliably transfer sentiment capability to a low-resource setting. | Kazi hii inatoa mtiririko wa data unaoweza kudhibitiwa kwa lugha ya Kiswahili unaowezesha LLMs kuzalisha maandishi yanayozingatia utamaduni, hutumia LLM kama mwamuzi (Zheng et al., 2023) kwa ajili ya kupima ubora kwa vigezo mbalimbali, na huchuja kwa nguvu ili kuhifadhi sampuli zenye ubora wa juu tu. Tunathibitisha njia hii kupitia tathmini ya kibinadamu yenye nguvu, tukifikia makubaliano ya 80.95% kati ya lebo za hisia zilizozalishwa na ukweli wa msingi wa mzungumzaji asilia. Kwenye benchimaki ya AfriSenti (Muhammad et al., 2023), mifano iliyofanywa kwa ubora na data yetu ya sintetiki inaonyesha faida thabiti za macro-F1 juu ya misingi ya sifuri-shot, ikionyesha kuwa usimamizi wa sintetiki uliohakimishwa unaweza kuhamisha uwezo wa hisia kwa uaminifu katika mazingira yenye rasilimali ndogo. |
| Our main contributions are as follows: | Michango yetu kuu ni kama ifuatavyo: |
| 1. A controllable generation pipeline for Swahili that incorporates sentiment, domain, aspect, tone, and cultural relevance constraints. | 1. Mfumo wa utengenezaji unaoweza kudhibitiwa kwa Kiswahili unaochanganya vikwazo vya hisia, eneo, kipengele, toni, na umuhimu wa kitamaduni. |
| 2. An automated LLM-based judging mechanism validated against human ground truth. | 2. Utaratibu wa kuhukumu unaotegemea LLM uliothibitishwa dhidi ya ukweli msingi wa binadamu. |
| 3. Empirical evidence that judged synthetic data improves Swahili sentiment classification performance on AfriSenti. | 3. Ushahidi wa kimajaribio unaonyesha kuwa data ya sintetiki iliyotathmini inaboresha utendaji wa uainishaji wa hisia za Kiswahili kwenye AfriSenti. |
| **2 Related Work** | **2 Kazi Zinazohusiana** |
| Prior work on low-resource languages addresses data scarcity through transfer learning, cross-lingual and semi-supervised methods, and distantly supervised labeling, often trading scalability for noise (Hedderich et al., 2021). Recent work increasingly favors data augmentation, including back-translation and LLM-based synthetic data generation, as scalable alternatives to manual annotation. | Kazi za awali kuhusu lugha zenye rasilimali chache zinashughulikia upungufu wa data kupitia Ujifunzaji hamishi, mbinu kati ya lugha na nusu-kusimamiwa, na lebo za usimamizi mbali, mara nyingi zikibadilisha uwezo wa kupanua kwa kelele (Hedderich et al., 2021). Kazi ya hivi karibuni inazidi kuunga mkono upanuzi wa data, ikiwa ni pamoja na tafsiri ya nyuma na uzalishaji wa data ya sintetiki inayotokana na LLM, kama mbadala wa annotasheni ya mikono. |
| Traditional Data Augmentation. Early approaches relied on rule-based transformations such as synonym replacement and token-level perturbations (Feng et al., 2021), which are easy to implement but offer limited diversity and can introduce grammatical errors (Wei and Zou, 2019). Related work has also explored simpler augmentation techniques, such as contextual augmentation for low-resource English-Swahili MT, yielding moderate gains (Gitau and Marivate, 2023). | Kuongezeka kwa data ya kitamaduni. Njia za awali zilitegemea mabadiliko yaliyotegemea kanuni kama vile kubadilisha manano na mabadiliko ya kiwango cha tokeni (Feng et al., 2021), ambayo ni rahisi kutumia lakini hutoa anuwai inayokidhi na inaweza kuleta makosa ya sarufi (Wei and Zou, 2019). Kazi zinazohusiana pia zimechunguza mbinu rahisi za kuongeza data, kama vile kuongeza data kwa muktadha kwa ajili ya MT ya Kiingereza-Kiswahili yenye rasilimali chache, ikitoa faida za wastani (Gitau na Marivate, 2023). |
| Sentiment Analysis in Low-Resource Settings. Sentiment analysis is a widely studied NLP task for modeling opinions expressed in text (Medhat et al., 2014; Wankhade et al., 2022), but approaches developed for resource rich languages often transfer poorly to LRLs (Joshi et al., 2020). | Uchambuzi wa Hisia katika Mazingira ya Rasilimali Ndogo. Uchambuzi wa hisia ni kazi ya NLP inayochunguzwa kwa upana kwa ajili ya kutengeneza mifano ya maoni yaliyoonyeshwa katika maandishi (Medhat et al., 2014; Wankhade et al., 2022), lakini mbinu zilizobuniwa kwa lugha zenye rasilimali nyingi mara nyingi hazihamasishwi vizuri kwa LRLs (Joshi et al., 2020). |
| For Swahili, the scarcity of large, high-quality labeled corpora comparable to English benchmarks, such as IMDb or Yelp, remains a primary bottleneck (Tunga and David, 2025). This challenge is compounded by the language's agglutinative morphology, which embeds sentiment-bearing morphemes within complex verb forms and complicates standard tokenization and feature extraction (Arnett and Bergen, 2024; Mathayo and Kondoro, 2025), as well as by cultural nuances expressed through idioms, proverbs, and context-dependent phrasing that multilingual models trained on Western-centric data often fail to capture (Muhammad et al., 2023). In response, recent efforts have introduced dedicated benchmarks such as AfriSenti (Muhammad et al., 2023) and explored synthetic data generation to alleviate labeled data scarcity (Sundarreson and Kumarapathirage, 2024), a direction this work further advances. | Kwa Kiswahili, uhaba wa korasi kubwa zenye ubora wa juu zilizo na lebo zinazolinganishwa na vigezo vya Kiingereza, kama vile IMDb au Yelp, bado ni kikwazo kikuu (Tunga na David, 2025). Changamoto hii inachangiwa na muundo wa lugha, ambao hujumuisha mofimu zinazobeba hisia ndani ya aina za kitenzi tata na hufanya kuwa vigumu kutofautisha alama na vipengele (Arnett na Bergen, 2024; Mathayo na Kondoro, 2025), vilevile na tofauti za kitamaduni zinazoonyeshwa kwa njia ya misemo, methali, na misemo inayotegemea muktadha ambayo mifano ya lugha nyingi iliyofundishwa kwa data ya Kimagharibi mara nyingi hushindwa kukamata (Muhammad et al., 2023). Katika kujibu, juhudi za hivi karibuni zimeanzisha vigezo maalum kama vile AfriSenti (Muhammad et al., 2023) na kuchunguza uzalishaji wa takwimu bandia ili kupunguza uhaba wa takwimu zilizo na lebo (Sundarreson na Kumarapathirage, 2024), mwelekeo ambao kazi hii inazidi kusonga mbele. |
| Generative AI Models for Synthetic Data. Earlier generative approaches such as GANs and VAEs were explored for text generation (Goodfellow et al., 2014; Kingma and Welling, 2022), but they offered limited controllability for task-specific data synthesis (Liu et al., 2024). | Mifano ya AI Inayotengeneza kwa Ajili ya Data ya Uzalishaji. Njia za zamani za kutengeneza kama vile GANs na VAEs zilichunguzwa kwa ajili ya uzalishaji wa maandishi (Goodfellow et al., 2014; Kingma and Welling, 2022), lakini zilitoa udhibiti mdogo kwa ajili ya usanidi wa data maalum kwa kazi (Liu et al., 2024). |
| The emergence of large language models has substantially advanced synthetic data generation (Nadas et al., 2025; Davidson et al., 2025; Sundarreson and Kumarapathirage, 2024), enabling fluent and contextually grounded text generation through prompting (Brown et al., 2020). Prior work leverages LLMs for synthetic data creation across tasks such as text classification, instruction following, question answering, and information extraction (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), using techniques including zero- and few-shot prompting, self-instruction pipelines (Wang et al., 2023), and retrieval-augmented generation (Lewis et al., 2020). Recent studies further show that fine-tuned teacher LLMs can generate large synthetic corpora for training smaller student models, a paradigm that is particularly effective in low-resource settings (Kaddour and Liu, 2024). | Utoaji wa mifumo mikubwa ya lugha umesaidia kwa kiasi kikubwa uzalishaji wa data ya sintetiki (Nadas et al., 2025; Davidson et al., 2025; Sundarreson and Kumarapathirage, 2024), na kuruhusu uzalishaji wa maandishi yenye mtindo na muktadha thabiti kupitia uagizaji (Brown et al., 2020). Kazi za awali hutumia LLM kwa uundaji wa data sintetiki katika kazi mbalimbali kama vile uainishaji wa maandishi, ufuataji wa maagizo, kujibu maswali, na utoaji wa taarifa (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), kwa kutumia mbinu zikiwemo udokezaji wa sifuri na kwa mifano, mifumo ya kujielekeza (Wang et al., 2023), na uzalishaji jalizi kwa upekuzi (Lewis et al., 2020). Tafiti za hivi karibuni zinaonyesha zaidi kwamba LLM za mwalimu zilizoboreshwa zinaweza kuzalisha korasi sintetiki kubwa kwa ajili ya mafunzo ya mifano ya wanafunzi wadogo, dhana ambayo ni yenye ufanisi hasa katika mazingira ya rasilimali chache (Kaddour na Liu, 2024). |
| Synthetic Data for Low-Resource Languages. Although high-quality human-annotated datasets exist for some low-resource languages, including Swahili (Tunga and David, 2025; Zawuya et al., 2025), they are often limited in scale, making synthetic data generation a central strategy for resource expansion (Doshi and Bhattacharyya, 2024). Back-translation remains a foundational approach in low-resource neural machine translation (Li et al., 2020; Bojar et al., 2016), while more recent work explores LLMs for synthetic data generation. However, LLM performance frequently declines in LRL settings due to pre-training data imbalance (Wang et al., 2024; Qin et al., 2025), motivating adaptation strategies such as multilingual fine-tuning (Moskvoretskii et al., 2024), cross-lingual transfer (Latouche et al., 2024), and specialized prompting (Deshpande et al., 2024). Related studies also investigate machine translation-based synthetic data (translationese) for language-model pre-training in Indic languages (Doshi et al., 2024). For Swahili specifically, retrieval-augmented generation has been applied to conversational AI, demonstrating the potential of combining LLMs with external knowledge sources in this low-resource context (Ndimbo et al., 2025). | Data ya Uzalishaji kwa Lugha za Rasilimali Ndogo. Ingawa kuna seti za data zenye ubora wa juu zilizoandikwa na binadamu kwa baadhi ya lugha zenye rasilimali chache, ikiwa ni pamoja na Kiswahili (Tunga na David, 2025; Zawuya et al., 2025), mara nyingi huwa na kiwango kidogo, na kufanya uzalishaji wa data bandia kuwa mkakati mkuu wa upanuzi wa rasilimali (Doshi na Bhattacharyya, 2024). Tafsiri ya mashine ya neva ya rasilimali ndogo bado inatumia mbinu ya msingi ya kutafsiri tena (Li et al., 2020; Bojar et al., 2016), huku utafiti wa hivi karibuni ukichunguza matumizi ya LLM katika uzalishaji wa data ya sintetiki. Hata hivyo, utendaji wa LLM mara nyingi hupungua katika mazingira ya LRL kutokana na kutokuwa na usawa wa data za mafunzo ya awali (Wang et al., 2024; Qin et al., 2025), hali inayohamasisha mikakati ya kubadilika kama vile uboreshaji wa lugha nyingi (Moskvoretskii et al., 2024), uhamisho kati ya lugha (Latouche et al., 2024), na udokezaji maalum (Deshpande et al., 2024). Utafiti unaohusiana pia huchunguza data ya bandia inayotokana na tafsiri ya mashine (translationese) kwa ajili ya mafunzo ya awali ya mfano wa lugha katika lugha za Kihindi (Doshi et al., 2024). Kwa Kiswahili hasa, kizazi cha retrieval-augmented kimetumika kwa AI ya mazungumzo, ikionyesha uwezo wa kuunganisha LLMs na vyanzo vya nje vya maarifa katika muktadha huu wa rasilimali ndogo (Ndimbo et al., 2025). |
| Handling Morphological Complexity. Morphologically rich, agglutinative languages such as Swahili pose well-known challenges for NLP due to dense sequences of inflectional and derivational morphemes. Standard subword tokenization methods, like byte-pair encoding (BPE), frequently misalign with morpheme boundaries of such languages, introducing sparsity and obscuring grammatical structure (Arnett and Bergen, 2024). Prior work demonstrates that morphology-aware approaches to subword segmentation, such as deploying the Prefix-Root-Postfix-Encoding (PRPE) algorithm for machine translation (Chen and Fazio, 2021), can substantially benefit low-resource settings. | Kushughulikia utata wa mofolojia. Lugha zenye umbofasi mkubwa na za kuunganisha, kama Kiswahili, zinaleta changamoto zinazojulikana kwa NLP kutokana na mfuatano msongamano wa morfeme za uigizaji na utoleaji. Mbinu za kawaida za kuwakilisha maneno ya chini, kama vile byte-pair encoding (BPE), mara nyingi huenda kinyume na mipaka ya mofimu za lugha hizo, na kuanzisha upungufu na kuficha muundo wa sarufi (Arnett na Bergen, 2024). Kazi za awali zinaonyesha kuwa njia zinazotambua umbo la maneno (morphology-aware) za ugawaji wa sehemu za maneno, kama vile kutumia algoriti ya Prefix-Root-Postfix-Encoding (PRPE) kwa tafsiri ya mashine (Chen na Fazio, 2021), zinaweza kufaidisha kwa kiasi kikubwa mazingira yenye rasilimali chache. |
| Linguistic and computational studies of Swahili highlight a highly structured, multi-slot verbal morphology that contributes to segmentation errors in neural models (Wahome et al., 2023; Mathayo and Kondoro, 2025), motivating rule-based approaches such as SwaRegex, a finite-state lexical transducer that achieves high-accuracy in verb segmentation (Muthee et al., 2022). Recent work further shows that Swahili morphology is highly productive in digital contexts, with novel derivations and reduplication patterns emerging under code-mixing and social media use (Makulilo, 2025; Gabriel et al., 2018). Although our approach does not perform explicit morphological segmentation, these findings motivate the evaluation of the morphological plausibility of generated Swahili text. | Utafiti wa lugha na kompyuta wa Kiswahili unaangazia umbo la kitenzi lenye muundo mkubwa na nafasi nyingi ambalo husababisha makosa ya mgawanyiko katika mifano ya neva (Wahome et al., 2023; Mathayo and Kondoro, 2025), jambo linaloongeza msingi wa mbinzo za kisheria kama SwaRegex, transduza ya leksikal ya hali finyu inayofikia usahihi wa juu katika mgawanyiko wa tenzi (Muthee et al., 2022). Kazi ya hivi karibuni inaonyesha zaidi kuwa umbo la Kiswahili lina tija kubwa katika mazingira ya kidijitali, na muundo mpya wa utolezi na mifumo ya kurudia kurudia inayoibuka chini ya mchanganyiko wa lugha na matumizi ya mitandao ya kijamii (Makulilo, 2025; Gabriel et al., 2018). Ingawa mbinu yetu haifanyi uteuzi wa mofolojia kwa uwazi, matokeo haya yanahamasisha tathmini ya uwezekano wa mofolojia wa matini ya Kiswahili iliyozalishwa. |
| Quality Control and Evaluation. A critical aspect of synthetic data generation is assessing its quality and utility. Automated metrics like BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), and METEOR (Banerjee and Lavie, 2005) are widely used but often show limited correlation with human judgment (Schmidtová et al., 2024; Pillutla et al., 2021). Evaluating downstream task performance remains the gold standard (Guo et al., 2024). Recent work explores using LLMs themselves as evaluators or "judges" (Zheng et al., 2023), similar to the approach adopted in our pipeline. Ensuring diversity and avoiding distribution shift are also key concerns (Nadas et al., 2025). The subjectivity of tasks can also impact the effectiveness of synthetic data (Li et al., 2023). | Udhibiti wa ubora na tathmini. Kiini muhimu cha uzalishaji wa data ya sintetiki ni kutathmini ubora wake na faida yake. Vipimo vya otomatiki kama BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), na METEOR (Banerjee na Lavie, 2005) hutumika sana lakini mara nyingi huonyesha uhusiano mdogo na hukumu za binadamu (Schmidtová et al., 2024; Pillutla et al., 2021). Kutathmini utendaji wa kazi za mbele bado ni kiwango cha dhahabu (Guo et al., 2024). Kazi ya hivi karibuni inachunguza kutumia LLM zenyewe kama watathmini au "mahakimu" (Zheng et al., 2023), sawa na mbinu iliyopitishwa katika mkondo wetu wa uchakataji. Kuhakikisha utofauti na kuepuka mabadiliko ya usambazaji pia ni masuala muhimu (Nadas et al., 2025). Kufanya kazi mbalimbali kwaweza pia kuathiri ubora wa data za sanisia (Li et al, 2023). |
| Our work builds upon these insights by employing a conditional LLM prompting strategy specifically designed for Swahili, incorporating culturally relevant prompts, and utilizing a multi-faceted LLM-based judging mechanism for quality control, and then evaluating the efficacy of this pipeline on sentiment classification tasks. We contribute a large-scale dataset generated using this pipeline and evaluate its quality based on automated judgments, providing insights into the effectiveness of and challenges facing this approach for Swahili. | Kazi yetu inajenga kwenye ufahamu huu kwa kutumia mkakati wa kuagiza LLM changamani uliobuniwa hasa kwa Kiswahili, ukijumuisha maagizo yanayohusiana na utamaduni, na kutumia mifumo mingi ya utambuzi wa ubora inayotegemea LLM, na kisha kutathmini ufanisi wa mchakato huu katika kazi za uainishaji wa hisia. Tunachangia seti kubwa ya data iliyotengenezwa kwa kutumia njia hii na kutathmini ubora wake kulingana na hukumu za kiotomatiki, kutoa ufahamu juu ya ufanisi wa na changamoto zinazokabili njia hii kwa Kiswahili. |
| **3 Synthetic Data Generation Pipeline** | **3 Mkondo wa Uchakataji wa Uzalishaji wa Data Sintetiki** |
| In this section, we present our synthetic data generation pipeline, which consists of five steps. | Katika sehemu hii, tunataja mchakato wetu wa kuzalisha data ya usanifu, ambao unajumuisha hatua tano. |
| **3.1 Step 1: Criteria Definition** | **3.1 Hatua ya 1: Ufafanuzi wa Vigezo** |
| To ensure diversity without relying on seed samples, we define a comprehensive set of controllable generation parameters spanning sentiment, structure, quality, and semantic context. Sentiment is modeled on a 5-point scale with intermediate values (e.g., 1.5, 4.5) to capture nuance, with a higher sampling weight assigned to neutral to reflect natural distributions. Target Length ranges from micro (10-25 words) to extensive (250-300 words), acknowledging that LLMs do not always adhere strictly to word-count constraints. To mimic real-world noise, we introduce a Desired Quality parameter ranging from abysmal to exceptional, explicitly prompting for imperfections such as typos. Semantic variation is controlled through curated sets of Domains, Aspects, and Tones: domains cover over 160 categories relevant to East African digital experiences (e.g., mobile money, politics, hospitality, technology), aspects span over 180 evaluation dimensions (e.g., quality, customer service, cultural relevance), and tones include more than 50 nuanced emotional states such as sarcastic or disappointed but hopeful. This fine-grained control enables the generation of highly structured and diverse synthetic data for robust downstream fine-tuning; the full list of criteria is provided in Appendix E. | Ili kuhakikisha utofauti bila kutegemea sampuli za mbegu, tunaelezea seti kamili ya vigezo vya kizazi vinavyoweza kudhibitiwa vinavyohusisha hisia, muundo, ubora, na muktadha wa semantiki. Hisia zinaigwa kwa kipimo cha alama 5 chenye thamani za kati (k.m., 1.5, 4.5) ili kunasa tofauti ndogondogo, huku uzito wa juu wa sampuli ukipewa hisia zisizoegemea upande wowote ili kuakisi mgawanyo wa kiasili. Urefu wa Lengo unatoka kwa mfupi (maneno 10-25) hadi mpana (maneno 250-300), ukikubali kuwa LLM hazifuati daima kikwazo cha idadi ya maneno kwa ukali. Ili kuiga kelele za ulimwengu halisi, tunaanzisha kigezo cha Ubora Unaotarajiwa kuanzia duni kabisa hadi bora kabisa, kikielekeza waziwazi kutokamilika kama vile makosa ya uchapaji. Tofauti za semantiki zinadhibitiwa kupitia seti zilizochaguliwa za Domains, Aspects, na Tones: domains zinajumuisha makundi zaidi ya 160 yanayohusiana na uzoefu wa kidijitali wa Afrika Mashariki (mfano, fedha za simu, siasa, ukarimu, teknolojia), aspects zinajumuisha vipimo zaidi ya 180 vya tathmini (mfano, ubora, huduma kwa wateja, umuhimu wa kitamaduni), na tones zinajumuisha hali zaidi ya 50 za hisia kama vile dharau au kukata tamaa lakini wenye matumaini. Udhibiti huu wa kina unawezesha uzalishaji wa data ya sintetiki iliyopangwa kwa muundo mkubwa na tofauti kwa uboreshaji imara wa kazi za mkondo wa chini; orodha kamili ya vigezo inatolewa katika Kiambatisho E. |
| **3.2 Step 2: Prompt Construction** | **3.2 Hatua ya 2: Uundaji wa Ingizo** |
| Our pipeline utilized two distinct prompt templates: one for generating samples and another for evaluating these samples. These were provided to the generator models and the judge models, respectively, and were dynamically filled with randomized criteria during the generation process. We explicitly evaluated the use of a generator prompt written in the target language to promote closer stylistic adherence. Additional details regarding the prompt design and structure are provided in Appendix B. | Mfumo wetu ulitumia violezo viwili tofauti vya ingizo: kimoja kwa kuzalisha sampuli na kingine kwa kutathmini sampuli hizo. Hizi zilitolewa kwa mifano ya jenereta na mifano ya hakimu, kwa mtiririko huo, na zilijazwa kwa nguvu na vigezo vya randomized wakati wa mchakato wa kizazi. Tulitathmini kwa uwazi matumizi ya ingizo la jenereta lililoandikwa katika lugha lengwa ili kukuza ufuasi wa karibu zaidi wa kimtindo. Maelezo ya ziada kuhusu muundo na muundo wa ombi yanatolewa katika Kiambatisho B. |
| **3.3 Step 3: Synthetic Text Generation** | **3.3 Hatua ya 3: Uzalishaji wa Maandishi ya Uigizaji** |
| To increase linguistic and stylistic diversity in the generated data, we employ two distinct generator models: Llama 3 70B (AI@Meta, 2024) and Gemini Flash 2.0 (Google DeepMind). The models are used in an interleaved manner, allowing complementary generation behaviors to surface across domains, tones, and sentiment configurations. Both models were selected based on evidence of strong multilingual capabilities and the likelihood of exposure to substantial Swahili data during pre-training, as suggested by model scale, provider documentation, and reported multilingual performance. The pipeline itself is agnostic to the total number of generated samples and can be scaled to arbitrarily large datasets as computational resources permit. | Ili kuongeza utofauti wa lugha na mtindo katika data zinazozalishwa, tunatumia mifano miwili tofauti ya jenereta: Llama 3 70B (AI@Meta, 2024) na Gemini Flash 2.0 (Google DeepMind). Miundo hiyo hutumika kwa namna ya kupishana, ikiruhusu tabia za uzalishaji zinazokamilishana kujitokeza katika vikoa, toni, na mipangilio ya hisia. Mifano yote miwili ilichaguliwa kulingana na ushahidi wa uwezo mkubwa wa lugha nyingi na uwezekano wa kugundua data nyingi za Kiswahili wakati wa mafunzo ya awali, kama ilivyopendekezwa na ukubwa wa mfano, nyaraka za mtumaji, na utendaji wa lugha nyingi ulioripotiwa. Mfumo wenyewe hauna upendeleo kuhusu idadi ya jumla ya sampuli zilizozalishwa na unaweza kupanuliwa hadi kwenye data kubwa bila kikomo kadiri rasilimali za kompyuta zinavyoruhusu. |
| p04-01.png | p04-01.png |
| Figure 1: The proposed pipeline for robust synthetic data generation. | Picha 1: Mfumo uliopendekezwa wa utengenezaji thabiti wa data ya usindikaji. |
| **3.4 Step 4: Automated Judging with Multi-Model Ensemble** | **3.4 Hatua ya 4: Uamuzi wa Kiotomatiki kwa Kutumia Muungano wa Vifaa Vingi** |
| After generating all 50,000 synthetic Swahili samples using our two generator models, we implemented a comprehensive automated evaluation strategy to assess sample quality and determine the most reliable judge for large-scale filtering. | Baada ya kuzalisha sampuli zote 50,000 za Kiswahili bandia kwa kutumia mifano yetu miwili ya kuzalisha, tulitekeleza mkakati kamili wa tathmini ya kielektroniki ili kutathmini ubora wa sampuli na kuamua mwamuzi wa kuaminika zaidi kwa ajili ya kuchuja kwa kiwango kikubwa. |
| Judge Model Selection. We evaluated three distinct LLM judges to score the generated samples: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025), and Grok 4.1 Fast (xAI, 2025). These models were selected based on their performance on public leaderboards, cost-effectiveness for large-scale evaluation, and recent state-of-the-art releases. Each judge evaluated samples across five dimensions: Language Correctness (0-5), Cultural Relevance (0-5), Sentiment Alignment (0-5), Instruction Following (0-5), and Overall Quality (0-10). | Uchaguzi wa mtindo wa kuhukumu. Tulitathmini waamuzi watatu tofauti wa LLM ili kutoa alama kwa sampuli zilizotengenezwa: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025), na Grok 4.1 Fast (xAI, 2025). Mifano hii ilichaguliwa kulingana na utendaji wao kwenye viwango vya umma, ufanisi wa gharama kwa tathmini ya kiwango kikubwa, na kutolewa hivi karibuni kwa hali ya sanaa. Kila mwamuzi alipima sampuli katika vipimo vitano: usahihi wa lugha (0-5), umuhimu wa kitamaduni (0-5), usawa wa hisia (0-5), kufuata maagizo (0-5), na ubora wa jumla (0-10). |
| Ensemble Evaluation. All three judges independently scored the complete set of 50,000 generated samples. We then conducted ensemble experiments, averaging scores across the three judges and comparing ensemble performance against individual judge performance. We observed strong Pearson correlations between judges, particularly between GPT-4o mini and the ensemble average. | Tathmini ya Pamoja. Hakimu wote watatu walipima kikamilifu seti ya sampuli 50,000 zilizozalishwa kwa kujitegemea. Kisha tulifanya majaribio ya pamoja, tukichukua wastani wa alama kati ya hakimu watatu na kulinganisha utendaji wa pamoja dhidi ya utendaji wa kila hakimu binafsi. Tuliona uwiano imara wa Pearson kati ya waamuzi, hasa kati ya GPT-4o mini na wastani wa mjumuisho. |
| Human Validation Study. To validate the reliability of our automated judges, we conducted targeted human evaluation on a stratified random subset of 126 samples. A native Swahili speaker with expertise in East African linguistics reviewed each sample, providing ground-truth sentiment labels and independent quality judgments across the same five evaluation dimensions used by the automated judges. Comparing human annotations against automated judge scores revealed strong agreement across all judges, with performance metrics detailed in Appendix C. | Uchunguzi wa uthibitisho wa binadamu. Ili kuthibitisha uaminifu wa waamuzi wetu wa kiotomatiki, tulifanya tathmini ya binadamu iliyolenga kwenye seti ndogo ya sampuli 126. Msemaji asili wa Kiswahili mwenye uzoefu katika lugha za Afrika Mashariki alipitia kila sampuli, akitoa maelezo ya kweli ya hisia na maamuzi huru ya ubora katika vipimo vitano vya tathmini vilivyotumiwa na waamuzi wa kiotomatiki. Kulinganisha alama za binadamu dhidi ya alama za hakimu wa kiotomatiki kulisema makubaliano makali katika hakimu wote, na vipimo vya utendaji vilivyoelezwa kwa undani katika Kiambatisho C. |
| Final Judge Selection. Based on these validation results, we selected GPT-4o mini (OpenAI, 2024) as the sole judge for our final filtering pipeline. This decision prioritizes cost-effectiveness and reproducibility: by demonstrating that a single, affordable model can serve as a reliable evaluator when properly validated, we provide a practical blueprint for researchers in low-resource settings who may lack budgets for expensive multi-model ensembles. GPT-4o mini's performance was nearly identical to the full ensemble while offering significantly lower inference costs, making it the optimal choice for scaling to our complete dataset. | Uchaguzi wa mwisho wa hakimu. Kulingana na matokeo haya ya uthibitishaji, tulichagua GPT-4o mini (OpenAI, 2024) kama hakimu pekee kwa mnyororo wetu wa mwisho wa uchujaji. Uamuzi huu unaweka kipaumbele ufanisi wa gharama na uwezo wa kurudishwa: kwa kuonyesha kuwa mfumo mmoja wa bei nafuu unaweza kutumika kama mtihani wa kuaminika wakati unapotathminiwa kwa usahihi, tunatoa ramani ya vitendo kwa watafiti katika mazingira yenye rasilimali chini ambao wanaweza kukosa bajeti za vikundi vya mifumo mingi yenye bei kubwa. Utendaji wa GPT-4o mini ulikuwa karibu sawa na ule wa kikundi kamili huku ikitoa gharama za inferensi chini kwa kiasi kikubwa, ikifanya iwe chaguo bora kwa kueneza hadi seti yetu ya data kamili. |
| **3.5 Step 5: Automated Filtering and Dataset Finalization** | **3.5 Hatua ya 5: Uchujaji wa Kiotomatiki na Uthibitishaji wa Seti ya Data** |
| Using GPT-4o mini as the selected judge, we filtered the complete dataset of 50,000 generated samples based on their Overall Quality scores. We applied a threshold of Overall Quality ≥ 5 (out of 10), automatically removing any sample that fell below this standard. This threshold was chosen to balance dataset scale with quality assurance, retaining samples that met minimum acceptable standards while removing only egregiously poor outputs. | Kwa kutumia GPT-4o mini kama mwamuzi aliyechaguliwa, tulichuja dataset kamili ya sampuli 50,000 zilizozalishwa kulingana na alama zao za jumla za ubora. Tulitumia kizingiti cha Ubora wa Jumla ≥ 5 (kati ya 10), tukiondoa moja kwa moja sampuli yoyote iliyoangukia chini ya kiwango hiki. Kizingiti hiki kilichaguliwa ili kusawazisha ukubwa wa seti ya data na uhakika wa ubora, tukihifadhi sampuli zilizoendelea viwango vya chini vinavyokubalika huku tukiondoa tu matokeo duni sana. |
| This filtering process retained 47,980 samples. As a final preprocessing step, we cleaned the retained samples by removing any formatting artifacts (such as brackets or placeholders used to guide generation), ensuring the text was production-ready for downstream training. | Hatua hii ya kuchuja ilidumisha sampuli 47,980. Kama hatua ya mwisho ya uchakataji wa awali, tulisafisha sampuli zilizobaki kwa kuondoa vizalia vyovyote vya uumbizaji (kama vile mabano au vishikilia nafasi vilivyotumika kuongoza uzalishaji), tukihakikisha kuwa maandishi yalikuwa tayari kwa matumizi halisi kwa ajili ya mafunzo ya kazi zinazofuata. |
| **4 Analysis of Synthetic Data** | **4 Uchambuzi wa Data ya Uzalishaji** |
| **4.1 Intrinsic Quality and Generation Analysis** | **4.1 Uchambuzi wa Ubora wa Ndani na Uzalishaji** |
| From an initial set of 50,000 generated samples, 47,980 were retained after filtering for an Overall Quality score ≥ 5 (out of 10), as assigned by the GPT-4o mini judge. | Kutoka kwenye seti ya awali ya sampuli 50,000 zilizozalishwa, 47,980 zilibaki baada ya kuchujwa kwa alama ya Ubora wa Jumla ≥ 5 (kati ya 10), kama ilivyotolewa na hakimu wa GPT-4o mini. |
| p05-01.png | p05-01.png |
| Figure 2: Pearson correlation heatmap between the five judgment metrics: Language Correctness (LC), Cultural Relevance (CR), Sentiment Alignment (SA), Instruction Following (IF), Overall Quality (OQ). | Picha 2: Ramani ya joto ya uhusiano wa Pearson kati ya vipimo vitano vya uhakiki: Usahihi wa Lugha (LC), Uhusiano wa Kitamaduni (CR), Mlinganyo wa Hisia (SA), Ufuatiliaji wa Maagizo (IF), Ubora wa Jumla (OQ). |
| Judge Score Distributions: The selected judge, GPT-4o mini, assigned scores across five dimensions. The distribution of these scores for the initial 50,000 samples is shown in Table 1. The heatmap in Figure 2 indicates positive correlations between all judgment metrics, with Overall Quality strongly correlating with Instruction Following (r=0.85) and moderately with Language Correctness (r=0.69) and Sentiment Alignment (r=0.68). | Usambazaji wa Alama za Hakimu: Hakimu aliyechaguliwa, GPT-4o mini, alitoa alama katika vipimo vitano. Usambazaji wa alama hizi kwa sampuli ya awali 50,000 umeonyeshwa katika Jedwali 1. Ramani ya joto kwenye Picha 2 inaonyesha uhusiano chanya kati ya vipimo vyote vya uhakimu, na Ubora wa Jumla ukihusiana kwa nguvu na Ufuatiliaji wa Maagizo (r=0.85) na kwa kiasi na Usahihi wa Lugha (r=0.69) na Ulinganifu wa Hisia (r=0.68). |
| Generator Comparison: Gemini Flash 2.0 generally outperformed Llama3-70B in judged quality, receiving higher average scores across all dimensions (Table 1). Notably, Gemini Flash 2.0 achieved an average Overall Quality of 7.81 compared to 6.55 for Llama3-70B. These differences are consistent across all evaluation dimensions. | Ulinganisho wa Vigunduzi: Gemini Flash 2.0 kwa ujumla ilifanya vizuri zaidi kuliko Llama3-70B katika ubora uliokadiriwa, ikipata alama za wastani za juu zaidi katika vipimo vyote (Jedwali 1). Kwa kipekee, Gemini Flash 2.0 ilifanikiwa kupata wastani wa Ubora wa Jumla wa 7.81 ikilinganishwa na 6.55 kwa Llama3-70B. Tofauti hizi ni thabiti katika vipimo vyote vya tathmini. |
| **4.2 Human Verification and Morphological Analysis** | **4.2 Uthibitisho wa Binadamu na Uchambuzi wa Umbo la Neno** |
| To validate the reliability of our automated generation and judging pipeline, we conducted targeted human evaluation on a stratified random subset of 126 generated samples (described in Section 3.4). A native Swahili speaker with expertise in East African linguistics reviewed each sample, providing ground-truth sentiment labels and independent quality judgments. | Ili kuthibitisha uaminifu wa mchakato wetu wa kiotomatiki wa uzalishaji na uhakiki, tulifanya tathmini ya kibinadamu iliyolengwa kwenye sehemu nasibu iliyotengenezwa kwa njia ya stratified ya sampuli 126 zilizozalishwa (zilizoelezwa katika Sehemu 3.4). Msemaji asili wa Kiswahili mwenye uzoefu katika lugha za Afrika Mashariki alipitia kila sampuli, akitoa maelezo ya kweli ya hisia na maamuzi huru ya ubora. |
| Generator Sentiment Accuracy: As illustrated in Figure 3a, we observed 80.95% accuracy (Cohen's Kappa of 0.706) between the sentiment labels assigned by our generator LLMs (Llama 3 70B and Gemini Flash 2.0) and human ground-truth sentiment. The confusion matrix shows that the vast majority of samples were correctly tagged, with only 2 false negative instances and 3 false positive instances, confirming that our generators reliably produce sentiment-aligned text. | Usahihi wa Hisia wa Kizalishaji: Kama ilivyochorwa katika Mchoro 3a, tuligundua usahihi wa 80.95% (Cohen's Kappa ya 0.706) kati ya lebo za hisia zilizowasilishwa na LLM zetu za kizalishaji (Llama 3 70B na Gemini Flash 2.0) na hisia za msingi za binadamu. Matriksi ya kuchanganyikiwa inaonyesha kuwa wingi mkubwa wa sampuli ulipigwa lebo kwa usahihi, na kuwa na matukio 2 tu ya hasi batili na matukio 3 ya chanya batili, ukithibitisha kuwa vizalishaji vyetu hutoa maandishi yanayolingana na hisia kwa uaminifu. |
| p05-02.png | p05-02.png |
| p05-03.png | p05-03.png |
| Figure 3: Human validation results showing strong sentiment agreement and the impact of morphological complexity on error rates. (a) Confusion Matrix: Human vs. LLM sentiment tagging (b) Error Rate by Morphological Complexity | Picha 3: Matokeo ya uthibitishaji wa binadamu yanayoonyesha makubaliano makubwa ya hisia na athari ya utata wa kimorfolojia kwenye viwango vya makosa. (a) Matriksi ya Uchanganuzi: Uchanganuzi wa hisia wa binadamu dhidi ya LLM (b) Kiwango cha Makosa kwa Utata wa Kimorfolojia |
| Morphological Complexity Analysis: Swahili is an agglutinative language in which sentiment cues are often encoded within complex verbal morphology (e.g., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, "I will not love you"). To examine whether morphological complexity influences error patterns, each sample was assigned a Morphological Complexity Score (1-5) based on the number of realized suffix slots within verbs (subject agreement, tense/aspect, negation, object marking, verbal extensions). Scores were assigned through manual inspection by the native speaker following consistent slot-based criteria. | Uchambuzi wa Utata wa Kimofolojia: Kiswahili ni lugha ambatizi ambapo viashiria vya hisia mara nyingi husimbwa ndani ya mofolojia changamano ya vitenzi (k.m., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, "Sitakupenda"). Ili kuchunguza iwapo utata wa mofolojia unaathiri mifano ya makosa, kila sampuli ilipewa alama ya utata wa mofolojia (1-5) kulingana na idadi ya nafasi zilizogunduliwa za kiambishi ndani ya kitenzi (mkataba wa somo, wakati/aspect, kukanusha, alama ya kitu, upanuzi wa kitenzi). Alama ziliagizwa kupitia ukaguzi wa mkono na msemaji asilia kufuatia vigezo vinavyolingana vya nafasi. |
| p06-01.png | p06-01.png |
| Table 1: Average judged scores and their standard deviation by generator model (Pre-filtering, N=50,000). The Gemini model show superior performance on all criteria. | Jedwali 1: Alama za wastani zilizopimwa na mkengeuko wao wa kawaida kwa mfano wa kizalishaji (Kuchujwa mapema, N=50,000). Mfano wa Gemini unaonyesha utendaji bora zaidi katika vigezo vyote. |
| As shown in Figure 3b, the highest error rate (approximately 39%) occurred at moderate complexity levels (score 2), while samples with highly complex morphology (score 5) showed no sentiment errors in this subset. Qualitative analysis indicates that misclassifications arise less from morphological form itself and more from pragmatic factors such as hedging, politeness markers, and evaluative ambiguity. Highly inflected but structurally canonical verb forms align more closely with training data patterns, yielding more stable sentiment judgments. These results suggest that conversational-level morphology combined with pragmatic nuance poses greater challenges than morphologically dense but structurally regular constructions, while confirming the pipeline's robustness to Swahili's morphological richness. | Kama ilivyoonyeshwa katika Kielelezo 3b, kiwango cha juu cha makosa (takriban 39%) kilitokea katika viwango vya utata wa wastani (score 2), wakati sampuli zenye mofolojia ngumu sana (score 5) hazikuonyesha makosa ya hisia katika sehemu hii. Uchambuzi wa ubora unaonyesha kwamba uainishaji wa makosa hutokana kidogo na muundo wa kimaumbile wenyewe na zaidi kutokana na vipengele vya vitendo kama vile kukinga, alama za heshima, na kutokuwa na uhakika wa tathmini. Umbo la kitenzi lenye mabadiliko mengi lakini lenye muundo wa kawaida linalingana zaidi na mifumo ya data ya mafunzo, na kutoa hitimisho thabiti zaidi za hisia. Matokeo haya yanaashiria kuwa mofolojia ya kiwango cha mazungumzo inayojumuishwa na mienendo ya kimahusiano inaweka changamoto kubwa kuliko miundo yenye mofolojia nyingi lakini yenye utaratibu wa kimuundo, huku ikithibitisha uthabiti wa mchakato huo dhidi ya utajiri wa mofolojia ya Kiswahili. |
| **5 Experimental Validation of Synthetic Data Pipeline** | **5 Uhakiki wa Majaribio wa Mnyororo wa Data ya Uzalishaji** |
| In addition to evaluating three pre-trained multilingual sentiment models, we trained and evaluated a simple DistilBERT base model (Sanh et al., 2019) on our generated data. Their performance was assessed on the Swahili test set ('swa') of the AfriSenti benchmark (Muhammad et al., 2023), comparing their zero-shot performance against performance after fine-tuning solely on our generated data. The metric of choice was macro F1 as a way to better handle class imbalances, as well as providing a fair assessment of performance. fine-tuning used the following hyperparameters: learning rate of 5 × 10<sup>−5</sup>, 5 epochs, AdamW optimizer (Loshchilov and Hutter, 2019)) with the HuggingFace Transformers library (Wolf et al., 2020), the rest of the hyperparameters are default to the model or selected package. | Mbali na kutathmini mifano mitatu ya hisia za lugha nyingi iliyofunzwa kabla, tulifundisha na kutathmini mfano rahisi wa msingi wa DistilBERT (Sanh et al., 2019) kwenye data yetu iliyozalishwa. Utendaji wao ulithibitishwa kwenye seti ya majaribio ya Kiswahili ('swa') ya kiwango cha AfriSenti (Muhammad et al., 2023), ukilinganisha utendaji wao wa sifuri-shoti dhidi ya utendaji baada ya uboreshaji modeli kwa kutumia data zetu zilizotengenezwa pekee. Kipimo kilichochaguliwa kilikuwa macro F1 kama njia ya kushughulikia vyema kutokuwa na usawa wa darasa, pamoja na kutoa tathmini ya haki ya utendaji. uboreshaji ulitumia vigezo vya juu vifuatavyo: kiwango cha kujifunza cha 5 × 10<sup>−5</sup>, epoki 5, kiboreshaji cha AdamW (Loshchilov na Hutter, 2019)) pamoja na maktaba ya HuggingFace Transformers (Wolf et al., 2020), vigezo vya juu vilivyobaki ni chaguo-msingi kwa modeli au paketi iliyochaguliwa. |
| p06-02.png | p06-02.png |
| Figure 4: Macro F1 scores on AfriSenti-Swahili: Zero-Shot vs. Fine-tuned on Synthetic Data. | Kielelezo 4: Alama za Macro F1 kwenye AfriSenti-Swahili: Zero-Shot dhidi ya Iliyorekebishwa kwa Data Sintetiki. |
| **5.1 Results** | **5.1 Matokeo** |
| Fine-tuning on our synthetic dataset substantially improved the performance of all three multilingual sentiment classification models, as well as the trained distilbert-base-uncased model on the AfriSenti-Swahili test set compared to their zero-shot capabilities (Figure 4, Table 2). All models benefited from fine-tuning with our synthetic data. Even smaller models like our Tabularis multilingual-sentiment-analysis model and the distilbert base model singularly trained for swahili sentiment analysis show competitive performance with much larger models. Models like the nlptown/bert-base-multilingual-uncased-sentiment trained on a massive corpus of data still benefited from training. | Uboreshaji wa seti yetu ya data ya bandia uliboresha sana utendaji wa mifano yote mitatu ya uainishaji wa hisia za lugha nyingi, pamoja na mfano wa distilbert-base-uncased uliofundishwa kwenye seti ya mtihani wa AfriSenti-Swahili ikilinganishwa na uwezo wao wa zero-shot (Picha 4, Jedwali 2). Miundo yote ilinufaika kutokana na uboreshaji kwa kutumia data yetu sintetiki. Hata mifano midogo kama mfano wetu wa Tabularis wa uchambuzi wa hisia wa lugha nyingi na mfano wa msingi wa distilbert uliofunzwa pekee kwa uchambuzi wa hisia za Kiswahili inaonyesha utendaji bora ukilinganishwa na mifano mikubwa sana. Mifano kama vile nlptown/bert-base-multilingual-uncased-sentiment iliyofundishwa kwa kutumia korasi kubwa ya data bado ilipata manufaa kutokana na mafunzo. |
| **6 Discussion and Future Work** | **6 Majadiliano na Kazi ya Baadaye** |
| Our synthetic data generation pipeline demonstrates a viable strategy for augmenting data for Swahili. The notable improvement in sentiment analysis performance post-fine-tuning on this LLM-generated data underscores its value for adapting existing multilingual models. According to automated judgments, Gemini Flash 2.0 was a more effective generator than Llama3-70B for this task. | Mfumo wetu wa utengenezaji wa data sintetiki unaonyesha mkakati unaofaa wa kuongeza data kwa Kiswahili. Uboreshaji mkubwa katika utendaji wa uchambuzi wa hisia baada ya uboreshaji kwenye data hii iliyozalishwa na LLM unasisitiza thamani yake kwa kurekebisha mifano iliyopo ya lugha nyingi. Kulingana na hukumu za kiotomatiki, Gemini Flash 2.0 ilikuwa jenereta yenye ufanisi zaidi kuliko Llama3-70B kwa kazi hii. |
| p07-01.png | p07-01.png |
| Table 2: Sentiment Model Performance (Macro F1) on AfriSenti-Swahili Test Set | Jedwali 2: Utendaji wa Mfano wa Hisia (Macro F1) kwenye Seti ya Majaribio ya AfriSenti-Swahili |
| p07-02.png | p07-02.png |
| Figure 5: Confusion matrices for models fine-tuned with synthetic data, evaluated on the AfriSenti-Swahili test set. | Picha 5: Matrix ya kuchanganyikiwa kwa mifano iliyoboreshwa na data ya bandia, iliyotathminiwa kwenye seti ya majaribio ya AfriSenti-Swahili. |
| A recurring failure mode in low-resource language data augmentation is the proliferation of "translationese," text that is grammatically correct but culturally hollow. By explicitly prompting for and judging Cultural Relevance, such as the use of methali (proverbs) and local entities, our pipeline moves beyond mere translation. The high agreement between the human evaluator and the LLM judge confirms that modern models, when prompted correctly, can distinguish between generic translation and culturally resonant text. The performance gains on AfriSenti, a benchmark known for difficult and colloquial samples, suggest that cultural grounding is a critical factor in transfer learning success for African languages. | Hali ya kushindwa inayorudiwa katika ujalizaji data wa lugha yenye rasilimali chache ni kuenea kwa "translationese," yaani maandishi ambayo ni sahihi kisarufi lakini yamepoteza maana ya kitamaduni. Kwa kuuliza na kutathmini umuhimu wa kitamaduni, kama vile matumizi ya methali (maneno ya hekima) na mashirika ya ndani, mchakato wetu unakwenda zaidi ya kutafsiri tu. Upatanifu wa juu kati ya mtathmini wa binadamu na jaji wa LLM unathibitisha kwamba mifano ya kisasa, inapoulizwa kwa usahihi, inaweza kutofautisha kati ya tafsiri ya kawaida na maandishi yenye mwangwi wa kiutamaduni. Mafanikio ya utendaji katika AfriSenti, kipimo kinachojulikana kwa sampuli ngumu na za mazungumzo, yanaonyesha kwamba msingi wa kitamaduni ni kigezo muhimu katika kuhamisha mafanikio ya kujifunza kwa lugha za Kiafrika. |
| Limitations include the inherent differences between synthetic and real-world data, contradictions in generated samples (sometimes asking for contradictory tones and sentiments as a result of randomized criteria insertion), and the intrinsic challenges of the AfriSenti benchmark. Additionally, while we validated our automated judge against a human baseline, we utilized the raw judgment scores for filtering. As noted by recent statistical frameworks for LLM evaluations (Lee et al., 2025), naive estimates from imperfect judges can introduce bias, potentially overestimating performance at low accuracy levels or underestimating it at high levels. Future iterations of this pipeline would benefit from applying bias-adjusted estimators and constructing confidence intervals that explicitly account for the judge's sensitivity and specificity. | Mapungufu yanajumuisha tofauti za asili kati ya data ya sintetiki na ya ulimwengu halisi, makinzani katika sampuli zilizozalishwa (wakati mwingine zikiomba toni na hisia zinazokinzana kama matokeo ya uingizaji wa vigezo vilivyochaguliwa kwa nasibu), na changamoto za ndani za benchimaki ya AfriSenti. Zaidi ya hayo, ingawa tulithibitisha hakimu wetu wa kiotomatiki dhidi ya msingi wa binadamu, tulitumia alama mbichi za uamuzi kwa ajili ya kuchuja. Kama ilivyobainishwa na mifumo ya hivi karibuni ya takwimu kwa ajili ya tathmini za LLM (Lee et al., 2025), makadirio ghafi kutoka kwa waamuzi wasiokamilika yanaweza kuanzisha upendeleo, uwezekano wa kukadiria utendaji juu zaidi katika viwango vya chini vya usahihi au kukadiria chini zaidi katika viwango vya juu. Mizunguko ya baadaye ya mchakato huu ingepata faida kutokana na kutumia makadirio yaliyorekebishwa kwa upendeleo na kujenga vipindi vya ujasiri vinavyozingatia waziwazi unyeti na umaalumu wa hakimu. |
| The meaning of the term "low resource language" is not unanimously agreed upon among researchers of language technologies (Cieri et al., 2016). Differences in available information and the goals of such research inevitably lead to some obscurity in what can be understood from the term: low density, less commonly taught, under-resourced, less computerized, and less privileged are all among possible connotations (Singh, 2008). We interpret a low-resource language as one that is unable to directly benefit from state-of-the-art statistical methods directly due to its scarcity of structured data. | Maana ya neno "lugha yenye rasilimali chache" haijathibitishwa kwa makubaliano kamili kati ya watafiti wa teknolojia za lugha (Cieri et al., 2016). Tofauti katika taarifa zinazopatikana na malengo ya utafiti kama huo husababisha bila kuepukika utata fulani katika kile kinachoweza kueleweka kutoka kwa neno: msongamano mdogo wa data, lugha zisizofundishwa sana, uhaba wa rasilimali, utumiaji mdogo wa kompyuta, na upendeleo mdogo ni miongoni mwa maana dokezi zinazowezekana (Singh, 2008). Tunatafsiri lugha yenye rasilimali chache kama ile isiyo na uwezo wa kufaidika moja kwa moja kutoka kwa mbinu za takwimu za hali ya sasa kwa sababu ya upungufu wake wa data iliyopangwa. |
| Although an understudied language in NLP tasks, Swahili enjoys the privileges of official language status in several countries, a written literary tradition, and well documented dialects (Miachina, 1981). We recognize that the methods described in this paper presume state-of-the-art LLMs'ability to readily generate text in the target language and might not be reproducible for the vast majority of the world's languages. | Ingawa ni lugha isiyofanyiwa utafiti wa kutosha katika kazi za NLP, Kiswahili kinafurahia sifa ya kuwa lugha rasmi katika nchi kadhaa, utamaduni wa fasihi iliyoandikwa, na lahaja zilizoandikwa vizuri (Miachina, 1981). Tunatambua kuwa mbinu zilizoelezwa katika makala hii zinadhani uwezo wa LLM za kisasa kuzalisha maandishi kwa urahisi katika lugha lengwa na huenda zisiweze kuzalishwa tena kwa idadi kubwa sana ya lugha za dunia. |
| Future work should prioritize expanded human evaluation of synthetic data, specifically addressing semantic cohesion. Our native speaker expert noted that instances with generated proverbs, while linguistically accurate, were incongruent with the context in which they appeared. This misalignment likely arises from the stochastic combination of disparate generation criteria (e.g., requesting a proverb within a technical error report). Further investigation is warranted to refine prompt constraints, ensuring that cultural markers are applied only where they are contextually appropriate. | Kazi ya baadaye inapaswa kutoa kipaumbele kwa tathmini ya binadamu iliyopanuliwa ya data ya sintetiki, hasa kushughulikia mshikamano wa semantiki. Mtaalamu wetu wa lugha asilia alibainisha kwamba mifano iliyokuwa na methali zilizotengenezwa, ingawa ilikuwa sahihi kisarufi, haikulingana na mazingira ambayo yalionekana. Upotofu huu huenda unatokana na mchanganyiko wa kistokastiki wa vigezo tofauti vya uzalishaji (kwa mfano, kuomba methali ndani ya ripoti ya hitilafu ya kiufundi). Uchunguzi zaidi unahitajika ili kuboresha vikwazo vya ingizo, kuhakikisha kuwa alama za kitamaduni zinatumika tu pale zinapofaa kwa muktadha. |
| **7 Conclusion** | **7 Hitimisho** |
| This work demonstrates that carefully controlled synthetic data generation, when paired with automated LLM-based quality assessment and targeted human verification, provides a viable and scalable pathway for advancing sentiment analysis in morphologically complex, low-resource languages such as Swahili. By integrating fine-grained generation constraints with multi-dimensional judging and aggressive filtering, our pipeline produces linguistically coherent and culturally grounded synthetic text that transfers effectively to downstream sentiment classification tasks. Empirical validation shows strong agreement between automated judges and native-speaker annotations, supporting the reliability of LLM-as-a-judge approaches beyond high-resource settings. Fine-tuning multilingual models on the resulting dataset yields consistent macro F1 improvements over zero-shot baselines on the AfriSenti-Swahili benchmark, confirming that high-quality synthetic supervision can meaningfully bridge labeled data gaps. Beyond Swahili, our findings suggest that combining controllable generation, automated evaluation, and selective human oversight offers a reproducible blueprint for building NLP resources in under-resourced languages where manual annotation is costly or in-feasible. | Kazi hii inaonyesha kwamba uzalishaji wa data sintetiki unaodhibitiwa kwa makini, unapounganishwa na tathmini ya ubora ya kiotomatiki inayotegemea LLM na uthibitishaji wa binadamu unaolenga, hutoa njia inayofaa na inayoweza kupanuliwa kwa ajili ya kuendeleza uchambuzi wa hisia katika lugha zenye muundo changamano wa kimofolojia, lugha zenye rasilimali chache kama vile Kiswahili. Kwa kuunganisha vikwazo vya uzalishaji vya kina na uhakimu wa vipengele vingi na uchujaji mkali, mchakato wetu hutoa maandishi ya sintetiki yenye mshikamano wa lugha na msingi wa kitamaduni ambayo huhamishika kwa ufanisi kwenye shughuli za uainishaji wa hisia za baadaye. Uthibitisho wa kimajaribio unaonyesha makubaliano makali kati ya wahakimu wa kiotomatiki na alama za wasemaji asilia, kusaidia uaminifu wa mbinu za LLM-kama-hakimu zaidi ya mazingira yenye rasilimali nyingi. Uboreshaji wa mifano ya lugha nyingi kwenye seti ya data inayotokana hutoa maboresho thabiti ya F1 jumla kuu juu ya viwango vya msingi vya zero-shot kwenye kigezo cha AfriSenti-Swahili, ikithibitisha kwamba usimamizi sintetiki wa ubora wa juu unaweza kuziba kwa maana mapengo ya data yenye lebo. Mbali na Kiswahili, matokeo yetu yanapendekeza kwamba kuchanganya uzalishaji unaoweza kudhibitiwa, tathmini ya kiotomatiki, na usimamizi wa kibinadamu unaochaguliwa hutoa mwongozo unaoweza kuzalishwa tena kwa ajili ya kujenga rasilimali za NLP katika lugha zenye uhaba wa rasilimali ambapo ufafanuzi wa kibinadamu ni ghali au hauwezekani. |
| **Notes** | **Maelezo** |
| 1 tabularisai/multilingual-sentiment-analysis (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, and nlptown/bert-base-multilingual-uncased-sentiment | 1 tabularisai/multilingual-sentiment-analysis (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, na nlptown/bert-base-multilingual-uncased-sentiment |
| 2 distilbert/distilbert-base-cased | 2 distilbert/distilbert-base-cased |
| **References** | **Marejeo** |
| AI@Meta. 2024. Llama 3 model card. | AI@Meta. 2024. Llama 3 model card. |
| Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15. | Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15. |
| Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages? | Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages? |
| Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics. | Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics. |
| Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics. | Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics. |
| Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258. | Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258. |
| Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371. | Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371. |
| Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc. | Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc. |
| William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas. | William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas. |
| Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA). | Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA). |
| Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025. | Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025. |
| Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512. | Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512. |
| Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay. | Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay. |
| Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics. | Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics. |
| Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075. | Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075. |
| B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40. | B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40. |
| Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili. | Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili. |
| Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661. | Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661. |
| Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/. | Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/. |
| Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics. | Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics. |
| Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper. | Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper. |
| Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics. | Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics. |
| IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository. | IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository. |
| Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics. | Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics. |
| Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119. | Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119. |
| Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114. | Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114. |
| Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM. | Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM. |
| Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics. | Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics. |
| Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140. | Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140. |
| Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474. | Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474. |
| Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041. | Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041. |
| Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics. | Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics. |
| Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics. | Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics. |
| Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503. | Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503. |
| Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations. | Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations. |
| Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media. | Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media. |
| Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery. | Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery. |
| Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113. | Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113. |
| E.N. Miachina. 1981. The swahili language: a descriptive grammar. | E.N. Miachina. 1981. The swahili language: a descriptive grammar. |
| Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics. | Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics. |
| Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics. | Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics. |
| Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences. | Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences. |
| Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code. | Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code. |
| Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524. | Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524. |
| Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics. | Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics. |
| OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276. | OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276. |
| Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020. | Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020. |
| Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics. | Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics. |
| Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc. | Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc. |
| Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118. | Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118. |
| Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop. | Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop. |
| Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169. | Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169. |
| Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages. | Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages. |
| Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis. | Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis. |
| Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics. | Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics. |
| Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation. | Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation. |
| Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies. | Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies. |
| Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission. | Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission. |
| Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics. | Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics. |
| Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780. | Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780. |
| Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics. | Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics. |
| Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19. | Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19. |
| Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery. | Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery. |
| Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685. | Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685. |
| **A Judge Model Selection Rationale** | **Sababu za Uchaguzi wa Mfano wa Hakimu** |
| The selection of the "Judge" models for the initial ensemble experiments (described in Section 3.4) was based on a combination of performance capability, cost, and availability at the time of the study. | Uchaguzi wa mifano ya "Hakimu" kwa majaribio ya awali ya kundi (yaliyoelezwa katika Sehemu 3.4) ulitokana na mchanganyiko wa uwezo wa utendaji, gharama, na upatikanaji wakati wa utafiti. |
| 1. GPT-4o mini: This model was selected primarily due to its availability, speed, and cost-effectiveness. As a model from OpenAI (OpenAI, 2024), we hypothesized it had been trained on a massive and diverse corpus of internet data, likely including a non-trivial amount of Swahili text, making it a strong candidate for linguistic validation. Its performance in our initial pilot showed high correlation with larger, more expensive models, making it the ideal choice for scaling the judging process to the full dataset. | 1. GPT-4o mini: Mfano huu ulichaguliwa hasa kutokana na upatikanaji wake, kasi, na ufanisi wa gharama. Kama mfano kutoka OpenAI (OpenAI, 2024), tulidhani kuwa ulizoezeshwa kwenye korasi kubwa na mbalimbali ya data ya intaneti, ikiwa na uwezekano wa kujumuisha kiasi kikubwa kinachostahili cha maandishi ya Kiswahili, na hivyo kuifanya iwe mgombea imara kwa uthibitishaji wa lugha. Utendaji wake katika jaribio letu la awali ulionyesha uhusiano mkubwa na miundo mikubwa na ghali zaidi, na hivyo kuifanya iwe chaguo bora kwa kueneza mchakato wa uhakimu hadi kwenye seti kamili ya data. |
| 2. Grok 4.1 Fast: This model (xAI, 2025) was included in our initial ensemble based on its high ranking on OpenRouter and competitive pricing. We aimed to diversify the "judge panel" by including a model from xAI to mitigate potential biases inherent in using only one provider's model architecture. | 2. Grok 4.1 Fast: Mfano huu (xAI, 2025) ulijumuishwa katika mkusanyiko wetu wa awali kwa kuzingatia nafasi yake ya juu kwenye OpenRouter na bei yake ya ushindani. Tulilenga kuongeza utofauti katika "paneli ya waamuzi" kwa kujumuisha mfano kutoka xAI ili kupunguza upendeleo unaoweza kuwepo ulio asili ya kutumia usanifu wa mfano wa mtoa huduma mmoja tu. |
| 3. Claude 4.5 Haiku: Chosen as a representative of the Anthropic model family (Anthropic, 2025), Claude 4.5 Haiku was selected due to its recent release as a state-of-the-art (SOTA) lightweight model. It offered a compelling balance of high-quality instruction following and lower inference costs compared to the larger Opus or Sonnet models. | 3. Claude 4.5 Haiku: Ilichaguliwa kama mwakilishi wa familia ya mfano wa Anthropic (Anthropic, 2025), Claude 4.5 Haiku ilichaguliwa kutokana na kutolewa kwake hivi karibuni kama mfano wa hali ya juu (SOTA). Iliipa usawa unaovutia wa kufuata maagizo ya ubora wa juu na gharama za chini za makisio ikilinganishwa na mifano mikubwa ya Opus au Sonnet. |
| **B Prompting** | **B Uundaji wa Vidokezo** |
| This section details the prompt templates used for generating Swahili text with specific characteristics and for subsequently evaluating the generated text. These templates were designed to guide the language models effectively. | Sehemu hii inafafanua violezo vya ingizo vinavyotumika kuzalisha maandishi ya Kiswahili yenye sifa maalum na kwa ajili ya tathmini ya baadaye ya maandishi yaliyozalishwa. Violezo hivi vilibuniwa ili kuongoza mifano ya lugha kwa ufanisi. |
| **B.1 Generation Prompt Template** | **B.1 Kiolezo cha Ingizo la Uzalishaji** |
| The following template was used to instruct the generator language model (e.g., Llama3-70B, Gemini-Flash) to produce Swahili text. The placeholders (e.g., criteria['sentiment']) are dynamically filled based on the specific criteria for each desired sample. | Muundo ufuatao ulitumika kuelekeza mfano wa lugha ya jenereta (mfano, Llama3-70B, Gemini-Flash) kuzalisha maandishi ya Kiswahili. Vishikilia nafasi (k.m., criteria['sentiment']) hujazwa kiotomatiki wakati wa utekelezaji kulingana na vigezo mahususi kwa kila sampuli inayotakikana. |
| **Swahili Text Generation Prompt Template** | **Kiolezo cha Ingizo la Uzalishaji wa Maandishi ya Kiswahili** |
| Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa: | Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa: |
| 1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']} | 1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']} |
| 2. Kikoa/Mada (Domain): {criteria['domain']} | 2. Kikoa/Mada (Domain): {criteria['domain']} |
| 3. Kipengele Maalum (Aspect): {criteria['aspect']} | 3. Kipengele Maalum (Aspect): {criteria['aspect']} |
| 4. Mtindo wa Lugha (Tone): {criteria['tone']} | 4. Mtindo wa Lugha (Tone): {criteria['tone']} |
| 5. Urefu Unaolengwa (Target Length): {criteria['target_length']} | 5. Urefu Unaolengwa (Target Length): {criteria['target_length']} |
| 6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']} | 6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']} |
| **Maagizo Muhimu Zaidi:** | **Maagizo Muhimu Zaidi:** |
| Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka. | Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka. |
| Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa. | Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa. |
| Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii). | Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii). |
| Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora). | Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora). |
| Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe. | Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe. |
| Weka maandishi yote ndani ya mabano ya mraba '[ ]'. | Weka maandishi yote ndani ya mabano ya mraba '[ ]'. |
| **Mfano wa muundo unaotarajiwa:** | **Mfano wa muundo unaotarajiwa:** |
| [<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>] | [<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>] |
| **B.2 Judging Prompt Template** | **B.2 Kiolezo cha Ingizo cha Kutathmini** |
| To evaluate the generated Swahili text, the following prompt template was provided to the judging model. The {criteria_str} placeholder is replaced with a JSON string detailing the original generation criteria, {text} is replaced with the Swahili text to be evaluated, and {criteria['sentiment']} is replaced with the target sentiment for specific alignment checking. | Ili kutathmini maandishi ya Kiswahili yaliyozalishwa, template ifuatayo ilitolewa kwa mfano wa kuhukumu. Mahali la badilisho {criteria_str} hubadilishwa na mnyororo wa JSON unaofafanua vigezo vya awali vya uzalishaji, {text} hubadilishwa na maandishi ya Kiswahili yatakayotathminiwa, na {criteria['sentiment']} hubadilishwa na hisia lengwa kwa ajili ya ukaguzi maalum wa usawa. |
| p13-01.png | p13-01.png |
| **C Ensemble Experiments** | **C Majaribio ya Pamoja** |
| In this section, we present the quantitative results of our inter-judge ensemble experiments. These visualizations illustrate the level of agreement between the selected LLM judges and their individual vs. collective performance when compared to human-annotated ground truth. | Katika sehemu hii, tunawasilisha matokeo ya kiasi ya majaribio yetu ya mkusanyiko wa waamuzi. Michoro hii inaonyesha kiwango cha upatanifu kati ya waamuzi waliochaguliwa wa LLM na utendaji wao binafsi dhidi ya wa pamoja wakilinganishwa na ukweli wa msingi uliofafanuliwa na binadamu. |
| p15-01.png | p15-01.png |
| Figure 6: Correlation Heatmap of Judgment Scores: This matrix shows the Pearson correlation between the different evaluation dimensions across the judge ensemble. | Kielelezo 6: Ramani ya Joto ya Uwiano wa Alama za Uamuzi: Matriksi hii inaonyesha uwiano wa Pearson kati ya vipimo tofauti vya tathmini katika kundi la waamuzi. |
| p15-02.png | p15-02.png |
| Figure 7: Judge Performance Metrics: Comparison of individual judge models and the final ensemble against human ground truth for Pearson Correlation (left) and Mean Absolute Error (right). | Picha 7: Vipimo vya Utendaji wa Hakimu: Ulinganisho wa mifano ya hakimu binafsi na pamoja ya mwisho dhidi ya ukweli wa binadamu kwa Uhusiano wa Pearson (kushoto) na Hitilafu ya Wastani Kabisa (kulia). |
| **D Generated Samples** | **D Sampuli Zilizozalishwa** |
| This section presents illustrative examples of synthetic data generated during our experiments. We showcase samples that received low overall quality scores, highlighting common failure modes, followed by samples that were judged to be of high quality, demonstrating successful generation according to the specified criteria. | Sehemu hii inatoa mifano ya kielelezo ya data sintetiki iliyotengenezwa wakati wa majaribio yetu. Twaonyesha sampuli zilizopata alama za chini za ubora kwa ujumla, tukiangazia aina za kawaida za kushindwa, zikifuatiwa na sampuli zilizohukumiwa kuwa za ubora wa juu, zikionyesha uzalishaji wenye mafanikio kulingana na vigezo vilivyobainishwa. |
| **D.1 Examples of Low-Quality Samples (Overall_Quality < 5)** | **D.1 Mifano ya Sampuli za Ubora wa Chini (Ubora_Wote < 5)** |
| The following samples were rated with an Overall_Quality score below 5, indicating significant deviations from the desired output or failures in adhering to instructions. | Sampuli zifuatazo zilikadiriwa kuwa na alama ya ujumla ya_Quality chini ya 5, ikionyesha mageuzo ya maana kutokana na utokezwaji unaotakikana au kushindwa kufuata maagizo. |
| p16-patch01.png | p16-patch01.png |
| p17-patch01.png | p17-patch01.png |
| p18-01.png | p18-01.png |
| p18-patch02.png | p18-patch02.png |
| **D.2 Examples of High-Quality Samples (Overall_Quality ≥ 5)** | **D.2 Mifano ya Sampuli za Ubora wa Juu (Ubora_Wote ≥ 5)** |
| In contrast, the following samples were rated with an Overall_Quality score of 5 or higher, indicating successful adherence to the specified criteria and good generation quality. Out of the total generated samples, 47980 were classified as good (Overall_Quality ≥ 5). We display five representative examples below. | Kinyume chake, sampuli zifuatazo zilikadiriwa kwa alama ya Overall_Quality ya 5 au zaidi, ikionyesha ufuasi wenye mafanikio wa vigezo vilivyobainishwa na ubora mzuri wa uzalishaji. Kati ya sampuli zote zilizozalishwa, 47980 ziligawiwa kama nzuri (Overall_Quality ≥ 5). Tunaonyesha mifano mitano inayowakilisha hapa chini. |
| p18-patch01.png | p18-patch01.png |
| p19-patch02.png | p19-patch02.png |
| p19-patch01.png | p19-patch01.png |
| p20-patch03.png | p20-patch03.png |
| p20-patch02.png | p20-patch02.png |
| p20-patch01.png | p20-patch01.png |
| p21-patch01.png | p21-patch01.png |
| **E Complete Generation Criteria** | **E Vigezo Kamili za Uzalishaji** |
| This section provides the complete set of values used for each generation criterion in our synthetic data pipeline. During generation, one value from each category was randomly sampled to create diverse, controlled outputs. | Sehemu hii inatoa seti kamili ya thamani zilizotumika kwa kila vigezo vya kuzalisha katika mchakato wetu wa data ya sintetiki. Wakati wa uzalishaji, thamani moja kutoka kila katika kategoria ilichaguliwa kwa nasibu ili kuunda matokeo mbalimbali na yaliyodhibitiwa. |
| **E.1 Sentiment Values** | **E.1 Thamani za Hisia** |
| The sentiment scale includes 8 values with weighted sampling (neutral sampled more frequently): | Kipimo cha hisia kinajumuisha thamani 8 kwa sampuli zilizopimwa (sauti ya wastani inachaguliwa mara nyingi zaidi): |
| 1 - Extremely Negative | 1 - Mbaya sana |
| 1.5 - Very Negative | 1.5 - Hasi Sana |
| 2 - Negative | 2 - Hasi |
| 3 - Neutral (2x weight) | 3 - Neutral (2x uzito) |
| 4 - Positive | 4 - chanya |
| 4.5 - Very Positive | 4.5 - chanya sana |
| 5 - Extremely Positive | 5 - chanya sana |
| **E.2 Target Length Values** | **E.2 Thamani za Urefu wa Lengo** |
| Length specifications include approximate word counts: | Vipimo vya urefu ni pamoja na hesabu ya maneno: |
| Micro (10-25 words) | Micro (10-25 maneno) |
| Very short (25-50 words) | Mfupi sana (maneno 25-50) |
| Short (50-100 words) | Muda mfupi (maneno 50-100) |
| Medium-short (75-125 words) | Kati-mfupi (75-125 maneno) |
| Medium (100-150 words) | Kati (100-150 maneno) |
| Medium-long (125-175 words) | Kati-mrefu (125-175 maneno) |
| Long (150-200 words) | Mrefu (150-200 maneno) |
| Very long (200-250 words) | Mrefu sana (200-250 maneno) |
| Extensive (250-300 words) | Upana (250-300 maneno) |
| **E.3 Desired Quality Values** | **E.3 Thamani za Ubora Zinazotaka** |
| Quality levels range from poor to exceptional, including intentional noise: | Viwango vya ubora vinatoka kwa duni hadi bora sana, ikiwa ni pamoja na kelele zilizokusudiwa: |
| Abysmal | Mbaya sana † |
| Very Poor | maskini sana |
| Poor | Dhaifu † |
| Below Average | Chini ya wastani |
| Fair | sawa † |
| Average | wastani |
| Above Average | Zaidi ya wastani |
| Good | Nzuri |
| Very Good | Mzuri sana |
| Excellent | Zuri sana † |
| Outstanding | Bora sana † |
| Exceptional | Maalum |
| With typos | Na makosa ya kisarufi |
| Subpar | Chini † |
| Mediocre | Mediocre |
| Decent | Decent |
| Satisfactory | ya kuridhisha |
| Emotional | hisia |
| **E.4 Tone Values (50+ categories)** | **E.4 Tone Maadili (50 + makundi)** |
| Tones span simple emotions to complex affective states: | Mizani ya sauti inafanya kazi kutoka hisia rahisi hadi hali changamano za kihisia: |
| Emotional | hisia |
| Rational | Uchambuzi † |
| Sarcastic (2x) | Sarcastic (2x) |
| Enthusiastic | Mwenye shauku |
| Formal | Rasmi |
| Casual | Kawaida |
| Humorous | Vichekesho |
| Serious | Mzito |
| Optimistic | Mwenye matumaini |
| Pessimistic | Mwenye wasiwasi |
| Analytical | Uchambuzi |
| Sympathetic | Mwenye huruma |
| Critical | Critical |
| Appreciative | Kuthamini † |
| Indifferent | Tofauti † |
| Passionate | Mwenye shauku |
| Contemplative | Kutafakari |
| Angry | Hasira |
| Joyful | Wakifurahi. † |
| Melancholic | Melancholic |
| Anxious | Wasiwasi † |
| Confident | Kujiamini |
| Confused | Imechanganyikiwa |
| Curious | Mwenye shauku |
| Disappointed | Kukatishwa tamaa |
| Ecstatic | Ecstatic |
| Frustrated | Imechoswa |
| Grateful | Mwenye kushukuru. |
| Nostalgic | Nostalgic |
| Objective | Lengo |
| Playful | Kucheza |
| Reflective | Kutafakari † |
| Skeptical | Mwenye Mashaka |
| Surprised | Imeshangaza |
| Tentative | Tentative |
| Whimsical | Whimisical |
| Persuasive | Ushawishi |
| Disappointed but hopeful | Imehuzunisha lakini ina matumaini |
| Diplomatic | Diplomatic |
| Tense | Tembe † |
| Relieved | Kuondolewa † |
| Motivational | Motivational |
| Defensive | Ulinzi |
| Apologetic | Apologetic |
| Detached | Imetengwa |
| Authoritative | Mwenye mamlaka |
| Encouraging | Kuwahamasisha |
| Inquisitive | Mwenye shauku ya kujua |
| Uncertain | haijulikani |
| Directive | Mwongozo |
| Candid | Candid |
| **E.5 Domain Values (160+ categories)** | **E.5 Domain Maadili (160 + makundi)** |
| Domains cover diverse review and feedback contexts relevant to East African users: | Uwanja huo unajumuisha muktadha mbalimbali wa ukaguzi na maoni yanayohusisha watumiaji wa Afrika Mashariki: |
| Product Review | Tathmini ya Bidhaa |
| Restaurant Review | Tathmini ya Restoranti |
| Movie Review | Tathmini ya Filamu |
| Book Review | Kitabu Review |
| Travel Experience | Uzoefu wa Kusafiri |
| Tech Gadget Evaluation | Teknolojia Gadget Tathmini |
| Hotel Stay | Hoteli kukaa |
| Concert Experience | Uzoefu wa tamasha |
| Video Game Critique | Uchambuzi wa Mchezo wa Video |
| Fitness Equipment Assessment | Tathmini ya Vifaa vya Mazoezi |
| Online Course Feedback | Maoni ya Kozi Mtandaoni |
| Streaming Service Review | Streaming Mapitio ya Huduma |
| Software Review | Ukaguzi wa Programu |
| Podcast Evaluation | Tathmini ya Podcast |
| Social Media Platform Review | Jamii Media Jukwaa Tathmini |
| E-commerce Feedback | E-biashara Maoni |
| Mobile App Evaluation | Tathmini ya Programu ya Simu |
| Subscription Box Review | Ukaguzi wa Sanduku la Usajili |
| Smart Home Device Review | Smart Nyumbani Kifaa Tathmini |
| Fashion Product Review | Fashion Mapitio ya Bidhaa |
| Health and Wellness Service | Afya na Wellness Huduma |
| Car Rental Experience | Uzoefu wa kukodisha gari |
| Home Appliance Evaluation | Tathmini ya Vifaa vya Nyumbani |
| Beauty Product Review | Uzuri Bidhaa tathmini |
| Food Delivery Service | Huduma ya Upelekaji Chakula |
| Banking Service Evaluation | Tathmini ya Huduma za Benki |
| Insurance Service Feedback | Maoni ya Huduma ya Bima |
| Educational Platform Review | Tathmini ya Mtandao wa Elimu |
| Gym or Fitness Center Review | Gym au Fitness Kituo cha Mapitio |
| Event Venue Review | Matukio Venue Tathmini |
| Public Transport Feedback | Maoni ya Usafiri wa Umma |
| Airline Experience Review | Ukaguzi wa Uzoefu wa Kampuni ya Ndege |
| Hospital/Medical Service | Huduma za Kihospitali/Medical Service |
| Personal Care Product | Bidhaa za Huduma Binafsi |
| Streaming Content Review | Streaming Maudhui Tathmini |
| Career Coaching Feedback | Maoni ya Mafunzo ya Kazi |
| Language Learning Tool | Zana ya Kujifunza Lugha |
| Online Therapy Service | Huduma ya matibabu ya mtandaoni |
| Financial Product Review | Tathmini ya Bidhaa za Fedha |
| Crypto Exchange Feedback | Crypto kubadilishana Maoni |
| Telecommunications Service | Huduma ya Mawasiliano |
| Real Estate Platform | Jukwaa la Mali ya Eneo |
| Charity/Non-Profit Service | Charity/Non-Frofit Service |
| Pet Care Product Review | Pet Huduma ya Bidhaa Review |
| Furniture Review | Vifaa vya nyumbani Tathmini |
| Sports Equipment | Vifaa vya michezo |
| Legal Service Review | Ukaguzi wa Huduma za Kisheria |
| Meal Kit Delivery Service | Huduma ya Kupeleka Chakula |
| Dating App Review | Dating App mapitio |
| Gaming Hardware Review | Ukaguzi wa Vifaa vya Michezo |
| Investment Platform Review | Uwekezaji Jukwaa Review |
| Digital Art Tool Evaluation | Tathmini ya Zana za Sanaa ya Kidijitali |
| Music Streaming Service | Muziki Streaming Huduma |
| Home Renovation Service | Huduma ya Urekebishaji wa Nyumba |
| Medical Device Review | Ukaguzi wa Vifaa vya Matibabu |
| Fitness Wearable Review | Fitness Wearable mapitio |
| Ride-Hailing Service | Ride-Hailing Huduma |
| Electric Scooter Rental | Umeme Scooter Kodi |
| Grocery Delivery Service | Grocery Utoaji wa Huduma |
| Event Ticket Booking | Matukio ya tiketi Booking |
| Healthcare App Review | Tathmini ya Programu ya Afya |
| Car Maintenance Service | Huduma ya matengenezo ya gari |
| Private Tutor Evaluation | Tathmini ya Mwalimu Binafsi |
| Childcare Service Review | Ukaguzi wa Huduma ya Utunzaji wa Watoto |
| Subscription News Service | Huduma ya Habari za Usajili |
| Second-Hand Marketplace | Soko la Bidhaa za Pili |
| DIY Tool Review | Tathmini ya Zana za DIY |
| Local Business Feedback | Maoni ya Biashara za Ndani |
| Pet Grooming Service | Pet Grooming Huduma |
| Wedding Venue Review | Tathmini ya Mahali pa Harusi |
| Energy Provider Feedback | Maoni ya Mtoa Nishati |
| Renewable Energy Service | Renewable Nishati ya Huduma |
| Recycling Service Feedback | Recycling Huduma Maoni |
| Cloud Storage Service | Huduma ya Hifadhi ya Wingu |
| Job Recruitment Platform | Kazi Uajiri jukwaa |
| Freelancer Hiring Feedback | Freelancer Kuajiri Maoni |
| Time Management App | Programu ya Usimamizi wa Muda |
| Password Management Tool | Nenosiri Usimamizi Tool |
| Educational Workshop | Warsha ya Elimu |
| Freemium Tool Evaluation | Freemium Tool Evaluation |
| Luxury Travel Experience | Uzoefu wa Usafiri wa Kifahari |
| Adventure Gear Feedback | Maoni ya Adventure Gear |
| Fitness Class Review | Fitness darasa Mapitio |
| Streaming Original Content | Streaming Yaliyomo Asili |
| Meal Prep Service | Chakula Prep Huduma |
| Hybrid Car Review | Mapitio ya Hybrid Car |
| Urban Planning Feedback | Maoni ya Mipango Miji |
| Noise-Canceling Headphones | Usumbufu-kukanusha Headphones |
| Budget Hotel Review | Tathmini ya Hoteli ya Bajeti |
| Luxury Spa Experience | Uzoefu wa kifahari wa Spa |
| Park and Recreation Area | Hifadhi na eneo la burudani |
| Real Estate Agent | Mwakilishi wa mali isiyohamishika |
| Custom Jewelry | Vifaa vya Kipekee † |
| Tailored Suit Service | Tailored Suit Huduma |
| Local Festival Feedback | Maoni ya Tamasha la Kikanda |
| Community Event Review | Tathmini ya Matukio ya Jamii |
| Shared Office Space | Nafasi ya Ofisi ya Pamoja |
| Medical Insurance Plan | Mpango wa Bima ya Afya |
| Home Warranty Service | Huduma ya Dhamana ya Nyumba |
| Satellite TV Review | Satellite TV Mapitio |
| Gardening Subscription Box | Upandaji wa bustani Subscription Box |
| Seasonal Product | Bidhaa ya msimu |
| Language Certification | Uthibitisho wa lugha |
| Test Prep Course | Mtihani Prep kozi |
| Online Shopping Experience | Uzoefu wa Ununuzi Mtandaoni |
| Local Government Service | Huduma ya Serikali ya Mitaa |
| Public Utility Review | Ukaguzi wa Huduma za Umma |
| Mental Health Support App | Programu ya Msaada wa Afya ya Akili |
| Personal Trainer | Mwalimu wa Binafsi |
| Self-Help Book Review | Uchambuzi wa Kitabu cha Kujisaidia |
| Cooking Class Feedback | Kupika Darasa Maoni |
| Art Class Review | Tathmini ya Darasa la Sanaa |
| Wine Tasting Event | Mvinyo Tasting Tukio |
| Local Coffee Shop Review | Tathmini ya Duka la Kahawa la Mahali |
| Specialty Food Store | Duka la Chakula Maalum |
| Luxury Brand Review | Kifahari Brand Tathmini |
| Budget Product Comparison | Ulinganisho wa Bidhaa za Bajeti |
| Mobile Data Plan | Mpango wa Data ya Simu ya Mkononi |
| Artisan Craft Product | Artisan Craft Bidhaa |
| Delivery Driver Service | Utoaji Driver Huduma |
| Customer Loyalty Program | Programu ya Uaminifu wa Wateja |
| Smartwatch App | Programu ya Smartwatch |
| Streaming Platform UX | Streaming jukwaa UX |
| Small Business E-commerce | Biashara ndogo ndogo E-biashara |
| Public Library Feedback | Maoni ya Maktaba ya Umma |
| Museum Experience | Uzoefu wa Makumbusho |
| Online Art Gallery | Maonyesho ya Sanaa Kwenye Intaneti |
| Fitness Challenge App | Mazoezi Challenge App |
| Meal Recipe Kit | Recipe Kit |
| Home Cleaning Service | Huduma ya Usafishaji wa Nyumba |
| Child Safety Product | Bidhaa za Usalama wa Mtoto |
| Camping Accessory | Vifaa vya Kampi |
| Shared Workspace Equipment | Vifaa vya Kituo cha Kazi cha Pamoja |
| Startup Tool Evaluation | Tathmini ya Zana za Kuanzisha |
| Food Subscription Service | Huduma ya Usajili wa Chakula |
| Home Decor Platform | Jukwaa la Mapambo ya Nyumba |
| Tech Repair Service | Tech Ukarabati Huduma |
| Budget Airline Review | Makadirio ya Airline Review |
| Local Restaurant Chain | Mnyororo wa Mikahawa ya Ndani |
| Customized Gift Platform | Customized zawadi jukwaa |
| Eco-Friendly Packaging | Eco-kirafiki Ufungashaji |
| Mobile Game Review | Tathmini ya Mchezo wa Simu |
| Travel Insurance | Bima ya Usafiri |
| Startup Accelerator | Mwanzo Accelerator |
| Team Collaboration Platform | Jukwaa la Ushirikiano wa Timu |
| Workflow Automation Tool | Workflow Automation chombo |
| Twitter | Twitter |
| Facebook | Facebook |
| Netflix | Netflix |
| Amazon | Amazon |
| Instagram | Instagram |
| Google | Google |
| OpenAI | OpenAI |
| Politics | Siasa |
| Personalized Gift Service | Huduma ya Zawadi Maalum |
| Custom Pet Food Subscription | Custom Pet Chakula usajili |
| Money | Fedha |
| Stocks | Hisa |
| Memes | Meme |
| General (8x) | Umumia (8x) |
| **E.6 Aspect Values (190+ categories)** | **E.6 Aspect Maadili (190 + makundi)** |
| Aspects define specific evaluation dimensions: | Vipengele hufafanua vipimo maalum vya tathmini: |
| Overall Experience (4x) | Uzoefu kwa ujumla (4x) |
| Quality (5x) | Ubora (5x) |
| Value for Money | Thamani kwa Pesa |
| Customer Service | Huduma kwa wateja |
| Atmosphere | Anga |
| User Interface | Kiolesura cha mtumiaji |
| Taste and Flavor | Ladha na ladha |
| Plot and Storytelling | Mchoro na Ushairi wa Hadithi |
| Writing Style | Mtindo wa Kuandika |
| Performance | Utendaji |
| Functionality | Utendaji |
| Design and Aesthetics | Ubunifu na Aesthetics |
| Comfort | faraja |
| Durability (2x) | kudumu (2x) |
| Sound Quality | Ubora wa Sauti |
| Battery Life | Maisha ya betri |
| Ease of Use | Urahisi wa Matumizi |
| Features | Vipengele |
| Speed | Mwendo † |
| Reliability | Uaminifu |
| Packaging | Ufungashaji |
| Brand Reputation | Brand sifa |
| Convenience | urahisi |
| Sustainability (2x) | Maendeleo endelevu (2x) |
| Privacy and Security | Faragha na Usalama |
| Personalization | Ubinafsishaji † |
| Customer Support | Msaada wa Wateja |
| Accessibility | Ufikiaji |
| Responsiveness | Uwezo wa kujibu |
| Scalability (3x) | Scalability (3x) |
| Learning Curve | Kujifunza Curve |
| Ease of Setup | Urahisi wa Setup |
| Maintenance Requirements | Mahitaji ya matengenezo |
| Safety | Usalama |
| Return on Investment | Kurudi kwenye Uwekezaji |
| Pricing Transparency (2x) | Uwazi wa Bei (2x) |
| Cleanliness | Usafi † |
| Location | Mahali |
| Timeliness | Usahihi wa Wakati |
| User Engagement | Ushirikishwaji wa Watumiaji |
| Compatibility | Utangamano † |
| Innovativeness | ubunifu |
| Environmental Impact | Athari za Mazingira |
| Community Support (2x) | Msaada wa Jamii (2x) |
| Subscription Model | Mfumo wa Usajili |
| Availability (2x) | Avaibility (2x) |
| Credibility | Uaminifu |
| User Satisfaction (2x) | Ufasaha wa Mtumiaji (2x) |
| Problem-Solving Efficiency | Ufanisi wa Kutatua Matatizo |
| Data Privacy | Usalama wa Data |
| Efficiency | ufanisi |
| Trustworthiness | Uaminifu |
| Content Relevance | Uhusiano wa Maudhui |
| Professionalism | Utaalamu |
| Customization Options | Chaguzi za Ubinafsishaji |
| Warranty and Support | Dhamana na Msaada |
| Delivery Speed | Kasi ya Uwasilishaji |
| Ethical Standards (2x) | Viwango vya Maadili (2x) |
| Aesthetic Appeal | Aesthetic rufaa |
| Upgrade Options | Chaguzi za Kuboresha |
| Interactivity | Ushirikiano |
| Accuracy | Accuracy |
| Technical Support | Msaada wa kiufundi |
| Ease of Integration | Urahisi wa Ujumuishaji |
| Customer Retention | Uhifadhi wa Wateja |
| Loyalty Programs | Programu za Uaminifu |
| Transparency (2x) | Transparency (2x) |
| User Documentation | Hati za Mtumiaji |
| Visual Appeal | Maombi ya Visual |
| Error Handling | Usimamizi wa makosa |
| Upgradability | Uwezo wa kuboresha |
| Consistency | Utangamano † |
| Novelty | Ujuzi mpya |
| Cultural Relevance (2x) | Uhusiano wa kitamaduni (2x) |
| Social Responsibility | Jukumu la Jamii |
| Team Collaboration | Ushirikiano wa Timu |
| Knowledge Transfer | Uhamisho wa maarifa |
| Versatility | Uwezo † |
| Return Policy | Sera ya Kurudi |
| Innovation Pipeline | Kutoboa Pipeline |
| Market Adaptability | Uwezeshaji wa soko |
| Future-Proofing | Ushahidi wa baadaye |
| Risk Management | Usimamizi wa Hatari |
| Energy Efficiency | Ufanisi wa Nishati |
| Resource Optimization | Uboreshaji wa Rasilimali |
| Supply Chain Transparency | Uwazi wa Mnyororo wa Ugavi † |
| Community Engagement (2x) | Ushirikishwaji wa Jamii (2x) |
| Data Analytics | Uchambuzi wa Data |
| Remote Accessibility | Upatikanaji wa mbali |
| Cross-Platform Support | Msalaba jukwaa msaada |
| Time Management | Usimamizi wa Muda |
| Conflict Resolution | Ufumbuzi wa Migogoro |
| Emotional Impact | Athari ya kihisia |
| Social Connectivity | Ushirikiano wa Jamii |
| Network Stability | Uthabiti wa Mtandao |
| Cost Effectiveness | ufanisi wa gharama |
| Integration with Third-Party Tools | Ushirikiano na Third-Party Tools |
| Onboarding Process | Mchakato wa Onboarding |
| Real-Time Performance | Utendaji wa wakati halisi |
| Precision | Ushabaha |
| Task Automation | Kazi Automation |
| Multilingual Support | Msaada wa Lugha Nyingi |
| Gamification Elements | Vipengele vya Gamification |
| Team Productivity | Timu ya Uzalishaji |
| AI Integration | Ujumuishaji wa AI |
| Intuitiveness | Intuitiveness |
| Knowledge Base Availability | Upatikanaji wa Knowledge Base |
| In-App Guidance | Mwongozo wa ndani ya programu |
| Search Functionality | Uwezo wa Kutafuta |
| Cloud Syncing | Urambazaji wa wingu |
| Mobile Responsiveness | Simu ya Mkononi Responsiveness |
| Refund Policy | Sera ya Kurudisha Fedha |
| Crisis Management (2x) | Usimamizi wa Mgogoro (2x) |
| Error-Free Operation | Uendeshaji Usio na Makosa † |
| Technical Depth | Kiufundi Urefu † |
| Customer Insights | Uchambuzi wa Wateja |
| Remote Support Availability | Remote Msaada Upatikanaji |
| Cultural Appropriateness | Maadili ya Utamaduni |
| User-Generated Content | Maudhui yaliyotengenezwa na mtumiaji |
| Adaptability to User Needs | Adaptability kwa mahitaji ya mtumiaji |
| Real-World Applications | Maombi halisi ya Dunia |
| Cohesion | Ushikamano † |
| Operational Complexity | Ugumu wa Utendaji |
| Heat Management | Usimamizi wa joto |
| Physical Ergonomics | Ergonomics ya kimwili |
| Carbon Footprint | Ufuatiliaji wa kaboni |
| Eco-Friendliness | Urafiki wa mazingira |
| Repairability | Urekebishaji |
| Noise Levels | Viwango vya kelele |
| Intellectual Stimulation | Kuchochea akili |
| Attention to Detail | Tahadhari kwa Maelezo |
| Story Immersion | Uingizwaji wa Hadithi |
| Inclusiveness | Ujumuishaji |
| Cultural Sensitivity | Usikivu wa kitamaduni |
| Fairness | Haki † |
| Predictive Analytics | Uchambuzi wa utabiri |
| Real-Time Updates | Real-Time Updates |
| Latency | Ucheleweshaji |
| Resource Intensity | Uzito wa Rasilimali |
| Product Roadmap | Mwongozo wa Bidhaa |
| Third-Party Reviews | Tathmini za washirika wa tatu |
| Localization Options | Chaguzi za Uwekaji Mahali |
| Hardware Compatibility | Ulinganifu wa Vifaa |
| Modular Design | kubuni Modular |
| Subscription Management | Usimamizi wa Usajili |
| Customer Feedback Loop | Mzunguko wa Maoni ya Wateja |
| Attention-Grabbing Features | Sifa zinazovutia Makini |
| Visual Hierarchy | Visual Hierrarchy |
| Adoption Rate | Kiwango cha Utumiaji |
| Social Proof | Ushahidi wa kijamii |
| Adaptability to Emerging Trends | Uwezo wa Kufanana na Mienendo Inayotokea |
| Benchmark Scores | Matokeo ya Benchmark |
| Industry Standards Compliance | Kufuata Vigezo vya Viwanda |
| Security Protocols | Itifaki za Usalama |
| Multi-Device Synchronization | Multi-Kifaa Synchronization |
| Visual Continuity | Visual Continueity |
| Comprehensiveness | Ukamilifu |
| Engagement Metrics | Ushirikiano Metrics |
| Ease of Replication | Urahisi wa Replication |
| Crisis Adaptability | Uwezo wa Kubadilika Katika Mgogoro |
| Legal Compliance | Utekelezaji wa kisheria |
| Long-Term Usability | Matumizi ya muda mrefu |
| Training Resources | Rasilimali za Mafunzo |
| Ease of Troubleshooting | Urahisi wa Troubleshooting |
| Depth of Customization | Urefu wa Customization |
| Early Access Benefits | Faida za Upatikanaji wa Mapema |
| Depth of Analytics | Urefu wa Analytics |
| Interactive Feedback | Maoni ya kuingiliana |
| Live Support Options | Chaguzi za Msaada wa Moja kwa Moja |
| Proactive Solutions | Suluhisho za Proaktivi |
| Shared Resource Support | Msaada wa Rasilimali Shirikishi |
| **E.7 Specificity Values** | **E.7 Thamani za Umaalumu** |
| Specificity controls the level of detail and focus: | Umaalumu hudhibiti kiwango cha maelezo na makini: |
| Extremely vague | Ni dhahiri kabisa |
| Very general | Kwa ujumla sana |
| General | Kwa ujumla |
| Somewhat general | Kwa ujumla kidogo |
| Balanced | Usawaziko † |
| Somewhat specific | Baadhi maalum |
| Specific | Maalum |
| Very specific | maalum sana |
| Highly detailed | Imeelekezwa kwa kina sana |
| Comprehensive | Kamilifu |
| Broad | Panafuniko † |
| Focused | Imeangaziwa † |
| Narrow | nyembamba |
| Precise | Sahihi † |
| Abstract | Abstract |
| Concrete | Concrete |
| Nuanced | Nuanced |
| Superficial | Ya uso † |
| In-depth | Kwa kina |
| Thorough | Kwa kina |
| Cursory | Custory † |
| Elaborate | Eleza kwa undani † |
| Succinct | Succinict |
| Meticulous | Kwa makini † |
| Overview | Maelezo ya jumla |
| Bird's-eye view | Mtazamo wa jicho la ndege |
| Microscopic | Mikroskopiki |
| Holistic | Jumlishi |
| Broad but focused | Panukani lakini lenye lengo |
| Granular | Granular |
| Slightly ambiguous | Ina utata kidogo |
| Highly technical | sana kiufundi |
| Contextualized | Zilizobainishwa kwa muktadha |
| Situational | Hali ilivyokuwa † |

† The selection step marked this sentence as low confidence; read it against the original.
