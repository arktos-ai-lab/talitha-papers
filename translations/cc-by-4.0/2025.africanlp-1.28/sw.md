> Machine translation (sw) of "Beyond Generalization :Evaluating Multilingual LLMs for Yorùbá Animal Health Translation" by Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara, Olubayo Adekanmbi, https://aclanthology.org/2025.africanlp-1.28/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Zaidi ya Ujumuishaji: Kutathmini LLMs za Lugha Nyingi kwa Tafsiri ya Afya ya Wanyama ya Yorùbá

Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara, Olubayo Adekanmbi

**Taasisi**  
Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara,Olubayo Adekanmbi  
Research & Innovation Department  
Data Science Nigeria  
Lagos, Nigeria  


## Muhtasari

Tafsiri ya mashine (MT) imeendelea kwa kiasi kikubwa kwa lugha zenye rasilimali nyingi, lakini tafsiri ya uwanja maalum bado ni changamoto kwa lugha zenye rasilimali chache. Utafiti huu unatathmini uwezo wa mifano ya kisasa ya lugha nyingi kutafsiri ripoti za afya ya wanyama kutoka Kiingereza hadi Kiyorùbá, kazi muhimu kwa mawasiliano ya tiba ya mifugo katika maeneo yenye huduma duni. Tulikusanya seti ya data ya sentensi 1,468 sambamba na kulinganisha mifano kadhaa ya MT katika mipangilio ya zero-shot na iliyofanyiwa uboreshaji maalum. Matokeo yetu yanaonyesha vikwazo vikubwa katika uwezo wao wa kujumlisha kwa tafsiri ya kikoa maalum, huku makosa ya kawaida yakichipuka kutokana na kutolingana kwa msamiati, uhaba wa data zoezi, na uchangamano wa kimofolojia. Uboreshaji huboresha utendaji, hasa kwa mfano wa NLLB 3.3B, lakini changamoto zinabaki katika kuhifadhi usahihi wa kiufundi. Matokeo haya yanasisitiza haja ya mbinu zilizolenga zaidi katika LLMs za lugha nyingi na zinazozingatia utamaduni kwa lugha za Afrika.

## 1 Utangulizi

Tafsiri ya mashine (MT) ina uwezo wa kuboresha mawasiliano katika lugha za Kiafrika, lakini mifano mingi ya hali ya sasa hufanya kazi vibaya katika nyanja maalum. Jamii zinazozungumza Yorùbá zinategemea tafsiri sahihi za veterina kwa ajili ya ufuatiliaji wa magonjwa na afya ya mifugo. Hata hivyo, mifano ya MT ya jumla inakabiliwa na changamoto za istilahi za kiufundi na utata wa toni. Utafiti huu unatathmini mifano ya MT kwa tafsiri maalum ya kikoa, ukionyesha changamoto na maboresho kupitia uboreshaji.

## 2 Kazi Zinazohusiana

Maendeleo ya hivi karibuni katika tafsiri ya mashine (MT) yameboresha kwa kiasi kikubwa tafsiri ya lugha yenye rasilimali chache kupitia kuhamisha mafunzo na mbinu za MT zisizo na usimamizi. Kwa lugha za Afrika, hasa Yorùbá, mifano ya lugha nyingi iliyofunzwa kabla kama vile mT5 na mBART (Lee et al., 2022) imeonyesha matokeo yenye matumaini wakati imeboreshwa kwa data ya Yorùbá (Adelani et al., 2022). Hata hivyo, changamoto zinaendelea katika maombi maalum ya uwanja, hasa katika maeneo maalum kama vile afya ya wanyama, ambapo istilahi za kiwango mara nyingi hazipo au hazijaendelezwa (Abenet). Mifumo ya MT iliyopo kama NLLB na Google Translate mara nyingi hutoa tafsiri potofu za istilahi za kiufundi, ikionyesha hitaji la kurekebisha kwa usahihi kwa uwanja maalum (Adebara na Abdul-Mageed, 2022). Ili kutatua ukosefu wa data katika mifumo ya MT yenye rasilimali ndogo, watafiti wamechunguza mbinu mbalimbali za kuongeza data. Tafsiri ya kurudi nyuma imeonyesha ahadi kwa kuunda data sambamba sintetiki kutoka kwa maudhui ya lugha moja ya lugha lengwa (Jauregi Unanue na Piccardi, 2020), ingawa ufanisi wake katika kuhifadhi usahihi wa kiufundi bado haujulikani kwa tafsiri maalum za kikoa (Baruah na Singh, 2022). Mbinu za uzalishaji wa data sintetiki zimechunguzwa kwa ajili ya MT ya neva (Tonja et al., 2023), wakati mikakati ya mwanadamu uzioni inayojumuisha wataalamu wa uwanja (Nunes Vieira, 2019) imeibuka kama mbinu muhimu za kuboresha ubora wa tafsiri, hasa katika maeneo maalum (Yang et al., 2023). Tathmini ya mifumo ya MT katika maeneo maalumu inahitaji mbinu kamili ya tathmini ambayo huenda zaidi ya vipimo vya jadi. Ingawa vipimo kama BLEU, AfriComet na chrF hutoa ufahamu kuhusu pande tofauti za ubora wa tafsiri, (Zappatore na Ruggieri, 2023) wanasema kuwa uwanja maalum kama MT ya kibaiomediki unahitaji mikakati maalum ya tathmini inayozingatia usahihi wa istilahi na matumizi ya vitendo. Kwa tafsiri ya afya ya wanyama ya Kiyorùbá, vipimo hivi kwa pamoja hutoa mfumo wa tathmini wenye nyuso nyingi: BLEU hupima mwingiliano wa n-gramu, AfriComet hushughulikia usahihi wa semantiki katika lugha za Afrika, na chrF hunasa ushabaha wa kiwango cha herufi, ambao ni muhimu hasa kwa lugha zenye umbo nyingi kama Kiyorùbá.

## 3 Seti ya Data na Mbinu

Tunawasilisha VetYorùbá, korasi iliyoratibiwa ya sentensi 1,468 sambamba za Kiingereza-Yorùbá, zilizotolewa kutoka ripoti za afya ya mifugo. Usindikaji wa data ulijumuisha usawazishaji ili kushughulikia tahajia toni ya Kiyorùbá. Tulitathmini mifano mingi ya MT, ikijumuisha NLLB 3.3B (Team et al., 2022), AfriTeVa (Jude Ogundepo et al., 2022), na mT0, chini ya hali za kutafsiri bila mafunzo ya awali na zilizoboreshwa kwa mafunzo maalum. Vipimo kama vile BLEU, chrF, na AfriComet vilivyotumika kupima ubora wa tafsiri.Tulikusanya data zetu kutoka kwa vyanzo vitatu vikuu: ripoti za Shirika la Dunia la Afya ya Wanyama (WOAH) zinazolenga magonjwa saba muhimu ya epidemiolojia katika eneo hilo: Rabies, Avian Influenza, Newcastle Disease, Foot-and-Mouth Disease (FMD), African Swine Fever (ASF), Bovine Tuberculosis, na Peste des Petits Ruminants (PPR). Nyaraka za Shirika la Chakula na Kilimo (FAO) zinazofunika mazoea ya afya ya wanyama, hatua za kinga, na itifaki za usimamizi wa milipuko, zilizochaguliwa ili kuongeza upana wa istilahi za korasi. Takwimu halisi za kiepidemiolojia zilizokusanywa kwa kutumia PADI-Web (Valentin et al., 2020), chombo cha ufuatiliaji kinachotegemea tukio ambacho hukusanya taarifa kutoka kwa vyanzo vilivyo na muundo (ripoti rasmi) na visivyo na muundo (makala za habari, mitandao ya kijamii)(Oladipo et al., 2023). Tumejikita katika kudumisha uwakilishi wa uwiano katika muktadha tofauti wa magonjwa na vikundi vya wanyama. Madaktari wa mifugo waliwezesha ukusanyaji wa data, wakati wasemaji wa asili wa Yorùbá walitafsiri sentensi. Tafsiri hizo zilithibitishwa na madaktari wa wanyama wenye ujuzi wa lugha ya Yorùbá.

p02-01.png

Jedwali 1: Mgawanyo wa seti ya data na Uwiano wa Aina-Tokeni (TTR) kwa sentensi za Kiingereza na Kiyoruba

## 4 Matokeo na Mjadala

Tafsiri ya moja kwa moja bila mafunzo ya awali ilitoa matokeo duni katika mifano yote, huku NLLB 3.3B ikipata alama ya BLEU ya 2.9. Utendaji uliboreshwa kwa kiasi kikubwa baada ya uboreshaji, ukipandisha BLEU hadi 45.89 kwa NLLB 3.3B na kuongeza alama za chrF na AfriComet. Hata hivyo, makosa ya tafsiri yaliendelea, hasa katika istilahi tata za mifugo na mabadiliko ya toni. Matokeo haya yanaangazia vikwazo vya LLM za kusudi la jumla katika kushughulikia lugha mahususi za kikoa, zenye rasilimali chache.

p02-02.png

Kielelezo 1: Utendaji wa MT Model katika Tafsiri ya Afya ya Wanyama kwa Kiyoruba

Utendaji wa mifano ya tafsiri ya mashine iliyotathminiwa ulipimwa kwa kutumia vipimo vya BLEU (Papineni et al., 2002), chrF (Popović, 2015), na AfriComet (Wang et al., 2024) chini ya hali zote mbili za bila mafunzo ya awali na za baada ya kurekebishwa. Kwa ujumla, uboreshaji modeli kwenye seti yetu ya data mahususi ya kikoa ya jozi 1,468 za sentensi za Kiingereza–Yorùbá ulisababisha maboresho makubwa katika vigezo vyote. Katika mazingira ya zero-shot, mifano kwa ujumla ilionyesha utendaji wa chini, na wengi wakijitahidi kuzalisha tafsiri zinazoeleweka katika uwanja maalum wa afya ya wanyama. mT0 ilifanikiwa kupata alama ya BLEU ya 11.57, wakati mifano mingine kama Afri-mT5 na AfriTeVa_v2 ilirekodi alama za BLEU karibu na sifuri (0.0003 na 0.005, mtawalia). Uboreshaji wa mifano kwenye seti ya data ya veterineri iliyochaguliwa uliboresha kwa kiasi kikubwa ubora wa tafsiri. Kiwango cha BLEU cha mfano wa mT0 kiliboreshwa hadi 15.9, wakati NLLB 3.3B ilionyesha faida kubwa zaidi, ikiongezeka kutoka 2.9 hadi 45.89. Uboreshaji huu ulionekana katika alama za chrF, na NLLB 3.3B ikiongezeka kutoka 19.47 hadi 66.85. Metriki ya AfriComet iliunga mkono zaidi maboresho haya, hasa kwa NLLB 3.3B na msingi wa AfriTeVa, ambazo alama zao za uboreshaji modeli za 62 na 35, kwa mtiririko huo, zilimaanisha ulinganifu bora wa semantiki na usahihi wa kimuktadha katika tafsiri. Maboresho makubwa yaliyoonekana katika mifano muhimu, hasa NLLB 3.3B, yanathibitisha kwamba uboreshaji modeli unaweza kupunguza vikwazo vya tafsiri ya zero-shot (Alabi et al., 2022) na kusababisha tafsiri sahihi zaidi na za kuaminika za maudhui ya kiufundi katika Yorùbá.

## 5 Hitimisho na Kazi za Baadaye

Utafiti huu unaangazia changamoto za kutumia LLMs zenye lugha nyingi kwenye kazi maalum za tafsiri katika lugha za Afrika. Ingawa uboreshaji modeli huboresha utendaji, vikwazo muhimu bado vinabaki, ikisisitiza haja ya mbinu zilizotengenezwa maalumu zinazounganisha vipengele vya lugha kama vile toni na mofolojia.

Utafiti wa siku zijazo utalenga kupanua korasi maalum za kikoa na kukuza mifano yenye mwelekeo wa Kiafrika kwa ajili ya kazi za tafsiri ya kiufundi katika afya ya wanyama.

## Marejeo

T. A. Abenet. Bridging the gap: Legal and medical translation in African indigenous languages. In Proceedings of ...

I. Adebara and M. Abdul-Mageed. 2022. Towards afro-centric nlp for african languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

D. I. Adelani, J. O. Alabi, A. Fan, J. Kreutzer, X. Shen, M. Reid, D. Ruiter, D. Klakow, P. Nabende, E. Chang, et al. 2022. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the North American Chapter of the Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rupjyoti Baruah and Anil Kumar Singh. 2022. A Clinical Practice by Machine Translation on Low Resource Languages. CRC Press eBooks.

I. Jauregi Unanue and M. Piccardi. 2020. Pretrained language models and backtranslation for English-Basque biomedical neural machine translation. In Proceedings of the Fifth Conference on Machine Translation, pages 826–832, Online. Association for Computational Linguistics.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

En-Shiun Annie Lee, Sarubi Thillainathan, Shravan Nayak, Surangika Ranathunga, David Ifeoluwa Adelani, Ruisi Su, and Arya D. McCarthy. 2022. Pretrained multilingual sequence-to-sequence models: A hope for low-resource language translation? In Findings of the Association for Computational Linguistics: ACL 2022, pages 58–67, Dublin, Ireland. Association for Computational Linguistics.

Lucas Nunes Vieira. 2019. Post-Editing of Machine Translation, pages 319–335.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

K. Papineni, S. Roukos, T. Ward, and W.-J. Zhu. 2002. BLEU: A method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, and Angela Fan. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

A. L. Tonja, O. Kolesnikova, A. Gelbukh, and G. Sidorov. 2023. Low-resource neural machine translation improvement using source-side monolingual data. Applied Sciences, 13(1201).

Sarah Valentin, Elena Arsevska, Sylvain Falala, Jocelyn de Goër, Renaud Lancelot, Alizé Mercier, Julien Rabatel, and Mathieu Roche. 2020. Padi-web: A multilingual event-based surveillance system for monitoring animal infectious diseases. Computers and Electronics in Agriculture, 169:105163.

Jiayi Wang, David Ifeoluwa Adelani, and Agrawal. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. Preprint, arXiv:2311.09828.

Xinyi Yang, Runzhe Zhan, Derek F. Wong, Junchao Wu, and Lidia S. Chao. 2023. Human-in-the-loop machine translation with large language model. In Proceedings of Machine Translation Summit XIX, Vol. 2: Users Track, pages 88–98, Macau SAR, China. Asia-Pacific Association for Machine Translation.

M. Zappatore and G. Ruggieri. 2023. Adopting machine translation in the healthcare sector: A methodological multi-criteria review. Computer Speech & Language, page 101582.
