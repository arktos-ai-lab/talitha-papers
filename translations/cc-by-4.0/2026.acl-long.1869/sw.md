> Machine translation (sw) of "Afri-MCQA: Multimodal Cultural Question Answering for African Languages" by Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio, https://aclanthology.org/2026.acl-long.1869/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Afri-MCQA: Kujibu Maswali ya Kitamaduni kwa Njia Mbalimbali kwa Lugha za Afrika

Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio

**Taasisi**  
Atnafu Lambebo Tonja1,∗,†, Srija Anand2,∗,†, Emilio Villa-Cueva3,*, Israel Abebe Azime4,  
Jesujoba O. Alabi4, Muhidin A. Mohamed5, Debela Desalegn Yadeta6, Negasi Haile Abadi7,  
Abigail Oppong8, Nnaemeka Casmir Obiefuna9, Idris Abdulmumin10, Naome A. Etori11,  
Eric Peter Wairagala12, Kanda Patrick Tshinu13, Imanigirimbabazi Emmanuel14,  
Gabofetswe Malema15, Alham Fikri Aji3, David Ifeoluwa Adelani16, Thamar Solorio3  
1UCL, 2AI4Bharat, Indian Institute of Technology, Madras,3 MBZUAI, 4Saarland University, 5Aston University,  
6Addis Ababa University, 7Lesan AI, 8Independent, 9Friedrich-Alexander University, 10University of Pretoria,  
11University of Minneosta -Twin Cities, 12Lelapa AI,13Tshwane University of Technology,  
14Digital Umuganda, 15University of Botswana, 16Mila, McGill University & Canada CIFAR AI Chair

## Muhtasari

Afrika ni nyumbani kwa zaidi ya theluthi moja ya lugha za dunia, lakini bado haijawakilishwa vya kutosha katika utafiti wa AI. Tunawasilisha Afri-MCQA, kipimo cha kwanza cha Kujibu Maswali ya Kitamaduni ya Lugha Nyingi kinachoshughulikia jozi 7.5k za maswali na majibu katika lugha 15 za Afrika kutoka nchi 12. Kipimo hiki kinatoa jozi sambamba za maswali na majibu kati ya Kiingereza na lugha za Afrika katika mbinu za maandishi na usemi na kiliundwa kabisa na wazungumzaji asilia. Kupima modeli kubwa za lugha (LLMs) kwenye Afri-MCQA kunaonyesha kuwa modeli za uzani wazi zinaonyesha utendaji duni katika tamaduni zilizotathminiwa, zikiwa na usahihi karibu sufuri kwenye VQA wazi inapoulizwa kwa kutumia lugha asilia au usemi. Ili kutathmini umahiri wa lugha, tunajumuisha majaribio ya udhibiti yaliyokusudiwa kutathmini kipengele hiki mahususi tofauti na maarifa ya kitamaduni, na tunaona mapengo makubwa ya utendaji kati ya lugha asilia na Kiingereza kwa maandishi na usemi. Matokeo haya yanasisitiza hitaji la mbinu zinazotanguliza usemi, mafunzo ya awali yaliyojikita katika utamaduni, na uhamishaji wa kitamaduni kati ya lugha. Tutazindua Afri-MCQA ili kuunga mkono maendeleo ya AI yenye ujumuishaji zaidi.

## 1 Utangulizi

Afrika ni mojawapo ya maeneo yenye utofauti mkubwa wa kitamaduni na yanayokua kwa kasi zaidi duniani. Ni makao ya zaidi ya theluthi moja ya lugha za dunia (Hammarström, 2018) na idadi ya watu inayozidi bilioni 1.3, inayokadiriwa kuzidi bilioni 2.5 ifikapo mwaka 2050 (Simane et al., 2025). Lugha za Afrika zina vipengele vya kiisimu ambavyo ni tofauti sana na lugha nyingi zenye rasilimali nyingi zinazowakilishwa katika LLM, ikiwa ni pamoja na mofolojia tajiri, matumizi ya ngeli, toni, na miundo ya vitenzi mfululizo, miongoni mwa mengine (Nurse and Philippson, 2006; Adebara and Abdul-Mageed, 2022). Zaidi ya hayo, lugha nyingi za Afrika kimsingi ni za mazungumzo, huku ujuzi wa kusoma na kuandika mara nyingi ukitokea katika lugha ya kikoloni au ya kigeni. Hii inafanya programu zinazotegemea usemi kama vile modeli kubwa za lugha zenye modi nyingi (MLLMs) kuwa muhimu hasa kwa kuwezesha upatikanaji wa teknolojia.

p01-01.png

Kielelezo 1: Mifano ya pointi za data za Afri-MCQA, zenye jozi sambamba za maandishi na usemi za QA zilizojikita katika picha muhimu za kitamaduni katika Kiingereza na lugha asilia za Afrika.

MLLMs hufanya vizuri kwenye kazi zinazohitaji hoja juu ya pembejeo za kuona, za kusemwa, na za kimaandishi ili kufuata maagizo ya mtumiaji (Liu et al., 2021a; Kamath et al., 2025; Abdin et al., 2024). Hata hivyo, mifumo hii inatengenezwa kimsingi kwa ajili ya lugha zenye rasilimali nyingi, hasa zenye mwelekeo wa Magharibi, au kama Mihalcea et al. (2025) wanavyosema, ina ufunikaji wa 'WEIRD'. Kutokana na hayo, maarifa yao na uwezo wao wa kufikiri hupendelea lugha na tamaduni zinazowakilishwa katika data zao za mafunzo (Mihalcea et al., 2025).

Ingawa seti nyingi za data za tathmini kwa lugha yenye rasilimali chache hutafsiriwa (NLLB Team, 2022; Adelani et al., 2024, 2025; Azime et al., 2024; Alabi et al., 2025), watafiti hivi karibuni wamepiga hatua za kuahidi katika kuunda vigezo muhimu vya kitamaduni kwa lugha za Afrika katika kazi mbalimbali za NLP (Adelani et al., 2023; Azime et al., 2025; Muhammad et al., 2025; Yu et al., 2025; Tonja et al., 2024b,a). Hata hivyo, tathmini hizi zimeundwa kwa ajili ya kazi za maandishi pekee. Katika nafasi ya lugha-mwonekano, vigezo vya hivi karibuni hutathmini maarifa ya kitamaduni ya kimataifa kupitia kujibu maswali (Romero et al., 2024; Vayani et al., 2025a; Winata et al., 2025), lakini ufunikaji wao wa lugha za Afrika na miktadha bado ni mdogo.

Utofauti mkubwa wa kitamaduni wa Afrika unadai mifumo ya AI inayoweza kuhudumia jamii zake kwa ufanisi. Hatua muhimu kuelekea lengo hili ni kutathmini jinsi MLLM za sasa zinavyoelewa na kutoa hoja kuhusu maarifa ya kitamaduni ya Afrika katika mazingira ya modi nyingi. Ili kuwezesha hili, tunatanguliza Afri-MCQA, seti ya data ya kwanza ya VQA ya kitamaduni ya lugha nyingi inayosaidia mbinu za maandishi na usemi (kama inavyoonyeshwa kwenye Kielelezo 1). Seti ya data inajumuisha takriban jozi 7.5k za maswali na majibu (kwa Kiingereza na lugha asilia) katika lugha 15 za Afrika kutoka nchi 12. Ukusanyaji wetu wa data unahusisha wazungumzaji asilia kama wafafanuzi, ambao wanaishi katika nchi ambako lugha zao husika huzungumzwa. Kila lugha inashughulikia takriban sampuli 500 za maswali na majibu yanayotegemea picha, zikiwa na maandishi na sauti za kusemwa katika lugha asilia na Kiingereza. Tunatathmini MLLM nyingi katika mipangilio mbalimbali ili kujibu maswali yafuatayo ya utafiti:

RQ1: Je, MLLM zinaelewa vipi miktadha ya kitamaduni ya Kiafrika katika QA inayotegemea picha?

RQ2: Je, namna ya kuingiza data (maandishi dhidi ya usemi) inaathiri vipi utendaji?

RQ3: Je, lugha ya swala (asilia dhidi ya Kiingereza) inaathiri vipi utendaji, na je, tofauti zinaakisi uelewa wa lugha au mapungufu ya maarifa ya kitamaduni?

RQ4: Je, muundo wa kazi (Chaguo-Mbalimbali dhidi ya QA Huria) unaathiri vipi usahihi?

Michango yetu ni: (1) Tunatanguliza Afri-MCQA, kipimo cha kwanza kikubwa cha QA ya kitamaduni ya kuona ya lugha nyingi kwa lugha 15 za Afrika katika nchi 12, ikiwa na QA sambamba ya maandishi na usemi iliyoundwa na wazungumzaji asilia. (2) Tunaonyesha kwamba uwezo wa lugha nyingi unaotokana na maandishi hauhamishiwi katika kuelewa usemi, tukisisitiza haja ya uwakilishi zaidi wa lugha za Kiafrika katika mafunzo ya modi nyingi. (3) Tunatoa Afri-MCQA ili kuendeleza utafiti wa modi nyingi kwa ajili ya lugha na tamaduni mbalimbali za Afrika.

## 2 Kazi Zinazohusiana

Pamoja na kuongezeka kwa umaarufu wa LLMs na MLLMs, tathmini ya utamaduni na lugha nyingi imepata umakini mkubwa. Kwa mfano, Liu et al. (2021b) walijaribu modeli katika kuthibitisha taarifa kuhusu jozi za picha zinazohusiana na utamaduni, lakini hii ilipangwa tu kama kazi ya uainishaji jozi. CVQA (Romero et al., 2024) na CulturalVQA (Nayak et al., 2024) zinalenga moja kwa moja maarifa ya kitamaduni kupitia maswali yaliyoandikwa na binadamu, lakini zina mipaka kwa seti ndogo ya lugha kwa kila bara. ALM-bench (Vayani et al., 2025a) inapanua ufunikaji wa lugha, lakini inategemea sana maswali yanayozalishwa na LLM na picha zilizopatikana mtandaoni. Zaidi ya hayo, kizuizi cha kawaida katika vigezo hivi ni kwamba vinauliza modeli kupitia maandishi pekee, vikipuuza umuhimu wa usemi, namna muhimu kwa jamii ambako lugha inazungumzwa zaidi.

Kazi za awali kuhusu lugha za Afrika zimejikita zaidi kwenye vigezo vinavyotegemea maandishi. Ingawa baadhi ya nyenzo za lugha nyingi, kama vile GlobalMMLU (Singh et al., 2024), zinajumuisha kikundi kidogo cha lugha za Afrika, vigezo vingine mahususi vya kikanda vinatoa ufunikaji mpana zaidi. Mifano ya hivi ni pamoja na MasakhaNEWS (Adelani et al., 2023) inayotathmini uainishaji wa maandishi, AfriQA (Ogundepo et al., 2023) kwa ajili ya kujibu maswali kati ya lugha, au vifurushi vikubwa zaidi kama vile AfroBench (Ojo et al., 2025) na IrokoBench (Adelani et al., 2025) vinavyoshughulikia kazi nyingi za maandishi. Katika juhudi hizi zote, matokeo thabiti ni kwamba modeli zinafanya vibaya kwenye lugha za Afrika, huku modeli za uzani wazi zikionyesha pengo kubwa ikilinganishwa na mifumo ya umiliki.

Licha ya maendeleo haya, tathmini hizi zote zinasalia kuwa za maandishi pekee, wakati maarifa ya kuona na hoja za namna nyingi kwa miktadha ya Afrika bado hazijajaribiwa kwa kiasi kikubwa. Seti za data za namna nyingi za kanda mbalimbali zilizopo (Romero et al., 2024; Vayani et al., 2025b) zinajumuisha lugha chache tu za Afrika na hazinasi ipasavyo utofauti wa kanda hiyo. Afri-MCQA inashughulikia mapengo haya kwa michango mitatu muhimu: (1) ufunikaji mpana zaidi kwa lugha 15 katika nchi 12, (2) ujumuishaji wa modi ya usemi kwa sauti sambamba za asili na Kiingereza chenye lafudhi ya Kiafrika, na (3) majaribio ya udhibiti wa uchunguzi yanayotenganisha umahiri wa kiisimu na vikwazo vya maarifa ya kitamaduni.

## 3 Seti ya Data

Ili kuunda Afri-MCQA, tulichagua lugha 15 zinazozungumzwa sana katika Afrika kusini mwa Sahara (kwa idadi ya wazungumzaji, kulingana na Ethnologue) katika nchi 12, zikiwakilisha jumla ya idadi ya wazungumzaji wa takriban milioni 392.6 (tazama Jedwali 2). Tuliajiri wazungumzaji wa lugha asilia kama wafafanuzi kupitia Upwork. Vigezo vya uteuzi vilitokana na (i) ufasaha katika Kiingereza, (ii) uzoefu wa awali wa ufafanuzi au ukusanyaji wa data, (iii) kiwango cha juu cha ukamilishaji wa mradi kwenye Upwork, na (iv) ukaaji katika nchi ambako lugha lengwa inazungumzwa. Baada ya mchakato wa uteuzi, tuligawanya ufafanuzi katika awamu mbili zilizoundwa kuhakikisha ubora.

p03-01.png

Jedwali 1: Takwimu za data za Afri-MCQA ikilinganishwa na seti za data za VQA zilizopo zinazojumuisha lugha za Afrika.

## 3.1 Ukusanyaji wa seti ya data

Maandalizi ya Mwongozo na Jukwaa Tulifuata miongozo ya ufafanuzi ya Romero et al. (2024), ikijumuisha kategoria za picha, violezo vya maswali, na vikengeushi, na tukazipanua ili kujumuisha maagizo ya rekodi ya sauti (kwa lugha ya asili na Kiingereza) na kuongeza mchakato wa mapitio na uthibitishaji wa hatua mbili. Miongozo kamili ya ufafanuzi imetolewa katika Kiambatisho J.

Awamu ya Mafunzo na Uchunguzi Awamu ya kwanza ilijumuisha majaribio madogo yaliyoundwa kutoa mafunzo na kuwachunguza wafafanuzi. Tulitoa miongozo ya kina na mafunzo ili kuhakikisha wafafanuzi wanaelewa vigezo vya kazi na viwango vya ubora. Baada ya mafunzo, kila mfafanuzi aliwasilisha sampuli 50 za QA. Tulikagua mawasilisho haya ili kuthibitisha ulinganifu na miongozo. Kulingana na ukaguzi huu, tulitoa maoni ya kina na, ilipobidi, tulipanga mikutano ya ufuatiliaji ili kufafanua masuala. Ni wafafanuzi tu ambao mawasilisho yao yalikidhi vigezo vyetu vya ubora na kujumuisha maoni kwa mafanikio walichaguliwa kwa awamu inayofuata. Sampuli zilizoidhinishwa kutoka awamu hii ya uchunguzi zilijumuishwa katika seti ya data ya mwisho.

Awamu Kuu ya Ufafanuzi Katika awamu hii, vitu 450 vilivyobaki kwa kila lugha vilikusanywa na wafafanuzi waliochaguliwa katika awamu ya kwanza. Ili kuhakikisha ubora katika kiasi kikubwa cha mawasilisho, tulihusisha waratibu wa lugha, wazungumzaji asilia wenye uzoefu na maarifa imara ya kiisimu na kitamaduni kwa kila lugha. Waratibu walikagua mawasilisho yote kwa usahihi wa kiisimu, ufaafu wa kitamaduni, uzingatiaji wa miongozo, na ubora wa sauti. Miongozo ya mapitio imetolewa katika Kiambatisho O. Masuala yalipojitokeza, waratibu walijadiliana nayo moja kwa moja na wafafanuzi ili kuyatatua. Kutokubaliana ambako hakujatatuliwa kulipelekwa kwa timu ya mradi kwa uamuzi wa mwisho. Waratibu wa lugha ni waandishi-wenza wa makala haya na walichukua nafasi kubwa katika mchakato wa uhakikisho wa ubora. Baada ya idhini yao, timu ya mradi ilifanya mapitio ya mwisho ili kuhakikisha ubora wa jumla wa data.

## 3.2 Muundo wa Seti ya Data

Kila nukta ya data katika Afri-MCQA inajumuisha picha na seti ya maswali ya chaguo-nyingi yaliyoundwa kwa uangalifu katika mbinu za maandishi na usemi, zote kwa Kiingereza na lugha asilia. Hapa chini, tunaelezea kila moja ya vipengele hivi.

Uteuzi wa Picha / Kategoria Ili kujenga seti ya picha kwa Afri-MCQA, tuliwahimiza wafafanuzi kuchangia picha zao wenyewe kila inapowezekana. Wakati uwasilishaji wa picha binafsi haukuwezekana, tuliruhusu matumizi ya picha zenye leseni huria kutoka tovuti tulizotoa (angalia Kiambatisho J kwa orodha ya tovuti). Picha zote zilizokusanywa ziliainishwa katika madaraja 10 yaliyofafanuliwa na Romero et al. (2024). Kielelezo 2 kinaonyesha mgawanyo wa picha kwa kila daraja (Angalia Kiambatisho A kwa mgawanyo wa daraja katika lugha mbalimbali).

p03-02.png

Kielelezo 2: Madaraja ya picha katika seti yetu ya data na mgawanyo wake.

Uzalishaji wa Maswali na Majibu Kwa kila picha, wafafanuzi waliandika hadi vikundi vitatu vya QA vya chaguo-nyingi (swali + jibu 1 sahihi + vikengeushi 3) katika lugha yao ya asili na Kiingereza. Ili kuhakikisha kigezo kinabaki chenye changamoto, tuliwaagiza wafafanuzi kubuni maswali changamano yanayohitaji hoja ili kujibu kwa usahihi (Angalia miongozo ya ufafanuzi katika Kiambatisho J).

p04-01.png

Jedwali 2: Muhtasari wa lugha katika Afri-MCQA. #spk = makadirio ya wazungumzaji L1 na L2, #eng (h) = saa za sauti ya Kiingereza chenye lafudhi, #nat (h) = saa za sauti ya lugha asilia. – inaonyesha sauti ya Kiingereza haikukusanywa kwa lugha hiyo.

Ili kutathmini uwazi na kutokuwa na utata wa maswali, tuliajiri mzungumzaji asilia mmoja huru ambaye hakuhusika katika uundaji wa seti ya data asilia na tukafanya utafiti mdogo wa uthibitishaji katika lugha tano (Kiamhariki, Kioromo, Kitigrinya, Kisomali, na Kiganda). Kwa kila lugha, tulichukua sampuli nasibu ya maswali 20 na kuwapa wathibitishaji jozi ya picha na swali bila jibu sahihi, na tukawauliza watoe majibu yao wenyewe kwa maswali hayo wakiwa wamepewa picha. Kisha tukalinganisha majibu yao kwa kutumia ulinganifu wa jozi dhidi ya majibu ya kiwango cha dhahabu (ulinganifu = 1, hakuna ulinganifu = 0). Katika lugha zote, majibu ya wathibitishaji yalilingana na majibu yetu ya kiwango cha dhahabu, yakithibitisha kwamba maswali ni wazi, hayana utata, na yameundwa vizuri.

Rekodi ya Sauti Ili kuchunguza uwezo wa kuelewa lugha inayozungumzwa, tuliwaagiza wafafanuzi kurekodi sauti kwa kila swali na majibu yake yanayolingana, wakiyasoma kwa uwazi katika lugha ya asili na Kiingereza. Kwa hiyo, Afri-MCQA inajumuisha rekodi za sauti kwa maswali na majibu katika lugha ya asili na Kiingereza chenye lafudhi ya Kiafrika.

## 4 Mpangilio wa Majaribio

Muundo wetu wa majaribio umepangwa kushughulikia kila swali la utafiti kama ifuatavyo:

Modeli: Ili kutathmini jinsi modeli za sasa za MLLM zinavyoelewa miktadha ya kitamaduni ya Kiafrika (RQ1), tulichagua modeli kulingana na vigezo viwili: a) usaidizi wa pembejeo za picha na sauti, kuwezesha tathmini ya modi nyingi, na (b) upatikanaji wa ukubwa tofauti wa modeli ndani ya kila familia ili kutathmini athari za ukubwa. Kutoka kwa MLLM za uzani-wazi, tulichagua Qwen 2.5-Omni (3B &7B) (Jin Xu, 2025) na Gemma-3n-(2B & 4B)-it (Kamath et al., 2025). Kwa misingi ya maandishi pekee, tunajumuisha Gemma3 (12B & 27B)-it (Kamath et al., 2025). Kwa kulinganisha na modeli za chanzo-funge, tunajumuisha Gemini-2.5 Pro (Comanici et al., 2025), ambayo inasaidia pembejeo za sauti, maandishi, na taswira.

Namna ya Swali: Ili kuchunguza jinsi namna ya pembejeo inavyoathiri utendaji (RQ2), tunatathmini modeli kwa kutumia namna za maandishi na sauti. Kwa tathmini ya maandishi, modeli hupokea toleo lililoandikwa la swali. Kwa tathmini ya sauti, tunatumia rekodi za wazungumzaji asilia wa maswali na chaguo zilezile, ikituruhusu kutathmini jinsi MLLM za sasa zinavyoshughulikia pembejeo za lugha ya mazungumzo katika lugha za Afrika na Kiingereza chenye lafudhi. Ulinganisho huu unaonyesha kama utendaji wa modeli unajumlisha kutoka maandishi hadi usemi. Kwa kuwa tunatathmini VQA, mipangilio yote inajumuisha picha inayohusiana na swali.

Lugha za Maswali: Ili kuchunguza jinsi lugha za maswali zinavyoathiri utendaji wa modeli na kama mapungufu yanaonyesha vikwazo vya kilugha au kiutamaduni (RQ3), kila swali linawasilishwa kwa lugha ya asili na kwa Kiingereza. Mpangilio huu unaturuhusu kulinganisha tabia za modeli kati ya Kiingereza na lugha za asili.

Muundo wa Kazi: Ili kuelewa jinsi muundo wa kazi unavyoathiri utendaji wa modeli (RQ4), tunatathmini modeli kwenye VQA ya Chaguo-Nyingi (MC-VQA) na VQA ya Mwisho-Wazi. MC-VQA hutoa chaguo za majibu, wakati VQA Wazi inahitaji uzalishaji wa jibu. Kulinganisha miundo hii kunaonyesha kama utendaji imara wa MC-VQA unaonyesha uelewa halisi wa kitamaduni au uteuzi tu kutoka kwa chaguo zilizotolewa. Kwa kila umbizo la kazi, tunatumia violezo sawa vya ingizo katika modeli na lugha zote.

Ingizo: Tulitathmini mipangilio na modeli zote kwa kutumia ingizo linalofahamu Mahali (kuongeza eneo/nchi kama muktadha). Tulichagua mpangilio huu kwa sababu ulifanya vizuri zaidi kuliko maingizo ya picha pekee (bila kutoa muktadha). Tunatoa matokeo ya maingizo ya Picha-pekee na matokeo ya kila lugha katika Kiambatisho C, na maingizo yaliyotumika yako katika Kiambatisho B.

## 5 Tathmini

Sehemu hii inaelezea mipangilio yetu miwili ya tathmini na vipimo vilivyotumika katika utafiti huu.

## 5.1 Tathmini ya VQA ya Kitamaduni

Tunatathmini modeli kwenye QA ya kitamaduni inayotegemea taswira kwa kutumia Afri-MCQA katika mbinu zote mbili. Kwa kazi zote, modeli hupewa picha na lazima zitumie taarifa za kuona kujibu swali.

VQA inayotegemea maandishi: Kwa modi ya maandishi, tunatumia miundo miwili ya tathmini: (1) MC-VQA: Modeli hupewa picha, swali la maandishi, na chaguzi nne za majibu. Modeli lazima zichague chaguo sahihi kwa kutumia hoja juu ya picha na swali. (2) VQA wazi: Modeli hupokea picha na swali la maandishi bila chaguzi za majibu, na zinatakiwa kuzalisha jibu sahihi. Hili hupima uwezo wao wa kurejesha na kufikiri kuhusu maarifa ya kitamaduni bila vidokezo vinavyowezekana katika seti ya majibu.

VQA inayotegemea sauti: Vivyo hivyo, tunatathmini modi ya sauti kwa kutumia miundo miwili: (1) VQA ya MC ya Sauti: Mpangilio sawa na VQA ya MC ulioelezwa hapo juu, lakini modeli zinaulizwa kupitia Kiingereza chenye lafudhi ya Kiafrika na usemi wa lugha asilia. (2) VQA wazi ya sauti: Ikitolewa picha na swali katika muundo wa usemi bila chaguo za majibu na modeli zinahitajika kuzalisha jibu sahihi katika maandishi.

## 5.2 Majaribio ya Udhibiti

Ingawa ni changamoto ya kiufundi kubainisha kama kushindwa kwa utabiri kwenye Afri-MCQA kunatokana na vikwazo vya uelewa wa lugha au mapengo katika maarifa ya kitamaduni, tunafanya majaribio ya udhibiti kwenye kazi rahisi ambazo kimsingi zinahitaji uelewa wa lugha katika muundo wa maandishi au usemi. Tathmini hizi hutoa ushahidi wa kuelewa kiwango ambacho vikwazo vya uelewa wa lugha vinaweza kuchangia kushindwa kunakozingatiwa.

Majaribio yanayotegemea maandishi: Ili kuchunguza uelewa wa maandishi, tunatathmini kwenye vigezo viwili: (1) AfriXNLI (Adelani et al., 2025): makisio ya lugha asilia, na (2) AfriMMLU (Adelani et al., 2025): QA ya maarifa ya jumla. Kwa kuchanganua utendaji kwenye kazi hizi za maandishi pekee na kuulinganisha na matokeo kwenye Afri-MCQA, tunapata kipimo cha makadirio ya umahiri wa kimsingi wa kiisimu wa modeli kwenye lugha zilizofanyiwa utafiti.

Majaribio yanayotegemea sauti: Ili kuchunguza uelewa wa sauti, tunafanya kazi mbili: (1) ASR: kunukuu sauti ya lugha ya Kiafrika inayozungumzwa kuwa maandishi, kutathmini kama modeli zinaweza kunasa kwa usahihi maudhui yanayozungumzwa kama sharti la kujibu maswali. (2) Utambuzi wa lugha (LID): kutambua ni ipi kati ya lugha 15 inayozungumzwa, kupima uwezo wa modeli wa kutambua lugha zinazozungumzwa. Kazi hizi zinaonyesha kama matokeo duni ya VQA ya sauti yanatokana na kushindwa kwa usindikaji wa usemi au vikwazo vya hoja za kitamaduni.

## 5.3 Vipimo vya Tathmini

Tunatathmini modeli katika mazingira ya zero-shot kwa kutumia vipimo vya kiotomatiki katika kazi zote, pamoja na tathmini ya ziada ya kibinadamu kwa VQA ya wazi (maandishi).

Tathmini ya kiotomatiki: Tunaripoti alama za usahihi kwa MC-VQA na kazi za uainishaji, na tunatumia GPT-4o-mini (Hurst et al., 2024) kama jaji kwa VQA ya wazi. Kwa QA ya wazi, tunakokotoa pia alama za chrF++ (Popović, 2015) na kuziwasilisha katika Kiambatisho C. Tunaripoti Kiwango cha makosa ya maneno (WER) kwa ASR.

Tathmini ya kibinadamu: Tunatathmini maswali 50 yaliyochukuliwa kwa nasibu kwa kila lugha kwenye modeli inayofanya vizuri zaidi kwa kila familia. Wazungumzaji asilia wa lugha mbili walikadiria kama matokeo ya modeli yanalingana na jibu sahihi au yalikuwa mbadala halali.

## 6 Matokeo

Katika Sehemu hii, tunawasilisha matokeo yaliyopangwa kwa aina ya tathmini, tukianza na utendaji wa VQA ya kitamaduni katika kazi za MC-VQA na VQA ya Mwisho-wazi, ikifuatiwa na majaribio ya udhibiti.

## 6.1 Matokeo ya VQA ya Kitamaduni

Tunaonyesha tathmini kwenye kazi za MC-VQA na VQA Wazi, tukilinganisha utendaji katika mbinu za maandishi na sauti katika lugha zote za Kiingereza na asili.

## 6.1.1 QA inayotegemea maandishi

Kielelezo 3 kinaonyesha usahihi wa wastani wa MC-VQA (3(a)) na alama za LLM-kama-jaji (3(b)) kwa QA ya wazi katika lugha zote za Kiingereza na lugha asili za Afrika kwa kutumia maingizo yanayotambua eneo. Katika kielelezo 5, tunaripoti usahihi wa kila lugha kwa VQA ya msingi wa maandishi kwenye maswali ya Kiingereza na lugha za Afrika.

Modeli za uzani-wazi mara kwa mara hufanya vizuri zaidi wakati swali liko katika Kiingereza ikilinganishwa na lugha asilia katika kazi zote mbili. Pia tunaona pengo kubwa la utendaji kati ya MC-VQA na QA ya Mwisho-wazi, ambapo modeli zote, ikiwemo Gemini-2.5 Pro, zinaonyesha kushuka kwa kiasi kikubwa zinapopewa jukumu la kujibu katika mazingira ya mwisho-wazi, hata katika Kiingereza. Hii inapendekeza kwamba kuzalisha majibu yenye msingi wa kitamaduni ni changamoto zaidi kuliko kuchagua kutoka kwa chaguzi zilizoainishwa awali, hasa kwa maswali ya lugha asilia, ambapo utendaji unashuka kwa kiasi kikubwa ikilinganishwa na maswali ya Kiingereza.

Pia tunaona kwamba kuongeza ukubwa wa modeli zenye uzani wazi si lazima kutafsiriwe kuwa utendaji bora katika lugha zenye rasilimali chache. Vibadala vikubwa vinaonyesha uboreshaji mdogo au hakuna kabisa juu ya vibadala vidogo katika QA ya lugha asilia, ikionyesha kwamba kuongeza ukubwa wa modeli pekee hakutoshi kushughulikia changamoto za rasilimali chache. Hasa, baadhi ya modeli ndogo hufikia usahihi karibu sifuri kwa lugha asilia kwa QA ya Wazi. Kinyume chake, Gemini-2.5-Pro inazishinda modeli zote zenye uzani wazi katika kazi zote mbili huku ikidumisha utendaji unaolingana kati ya Kiingereza na lugha asilia, ikionyesha pengo la sasa kati ya modeli za umiliki na zenye uzani wazi.

Tathmini za kibinadamu kwenye VQA Wazi (katika Kielelezo 6), zilizofanywa kwenye kikundi kidogo cha nasibu cha sampuli 50 katika lugha saba, zinaendana na mwelekeo ulioonekana katika tathmini za LLM-kama-Jaji, huku Gemini-2.5 Pro ikifanya vizuri zaidi inapoulizwa kwa lugha asilia ikilinganishwa na Kiingereza. Katika Jedwali 3, tunaripoti upatanifu baina ya wakadiriaji (Krippendorff, 2011) kati ya LLM-kama-Jaji na tathmini ya kibinadamu kwenye kikundi kidogo cha nasibu cha sampuli 50 katika lugha saba kwa modeli nne. Kama inavyoonyeshwa katika Jedwali 3, LLM-kama-Jaji inaonyesha upatanifu imara baina ya wakadiriaji na tathmini ya kibinadamu kwenye kikundi kidogo cha data katika mipangilio yote miwili, ikionyesha uaminifu wake kwa uzalishaji wazi katika lugha zenye rasilimali chache. Tuliongeza alama za kila lugha katika Kiambatisho D.

p06-01.png

Jedwali 3: Wastani wa upatanifu baina ya wakadiriaji kwa kila modeli (LLM-kama-Jaji dhidi ya Mtathmini Binadamu) kwa Kiingereza na Lugha Asili kwenye kikundi kidogo nasibu cha sampuli 50.

## 6.1.2 QA inayotegemea Sauti

Kielelezo 4 kinaonyesha usahihi wa MC-VQA (4(a)) na alama za LLM-kama-Jaji kwa QA ya Mwisho-wazi (4(b)) kwenye pembejeo za sauti katika Kiingereza na lugha asili za Afrika. Sawa na tathmini inayotegemea maandishi, modeli za uzani-wazi hupata utendaji wa juu zaidi zinapoulizwa kwa Kiingereza ikilinganishwa na lugha asili katika kazi zote mbili. Kwa modeli za uzani-wazi, modi ya sauti ni ngumu zaidi kwa kiasi kikubwa kuliko modi ya maandishi, ikiwa na upungufu mkubwa wa utendaji katika kazi zote mbili. Hata hivyo, Gemini-2.5-Pro inaonyesha uwezo thabiti wa modi nyingi, ikiwa na utendaji thabiti katika modi zote. Kushuka kwa utendaji kutoka MC-VQA hadi QA Wazi pia kunaonekana katika modi ya sauti, kukiwa na usahihi karibu sufuri katika lugha asili za mazungumzo. Matokeo haya yanalingana na uchambuzi wetu wa LID na ASR (Sehemu ya 6.2.2). Modeli za uzani-wazi zinaonyesha uwezo duni wa LID, hasa vibadala vya Qwen, ambavyo vinaonyesha usahihi karibu-nasibu na utendakazi wa ASR asilia ulioathirika kwa kiasi kikubwa ikilinganishwa na Kiingereza. Hitilafu hizi pia huathiri utendakazi wa modeli katika kazi za mkondo wa chini, kama vile VQA ya Mwisho-wazi. Sawa na tathmini za maandishi, tunapata kwamba kupanua ukubwa wa modeli kunaonyesha uboreshaji mdogo katika uelewa wa lugha asilia.

## 6.2 Matokeo ya Majaribio ya Udhibiti

Tunawasilisha matokeo kutoka kwa majaribio ya udhibiti kwenye vigezo vilivyowekwa pamoja na kazi yetu ya QA ya kitamaduni, tukilenga kuchunguza umahiri wa kiisimu wa modeli zilizojaribiwa na kutoa vidokezo kuhusu kwa nini modeli zinashindwa kwenye Afri-MCQA.

## 6.2.1 Majaribio ya Msingi wa Maandishi

Katika Jedwali la 4, tunaripoti utendakazi wa modeli kwenye vigezo vya majaribio ya udhibiti pamoja na Afri-MCQA. Modeli zote zilionyesha kushuka kwa utendaji kutoka Kiingereza hadi lugha asilia katika vigezo vyote. Gemini-2.5-Pro inadumisha mapengo madogo zaidi, hasa kwenye Afri-MCQA, ambapo kushuka ni kidogo. Modeli za uzani-wazi zinaonyesha kushuka kwa kiasi kikubwa, huku vibadala vya Qwen vikionyesha mapengo makubwa zaidi kwenye AfriXNLI na AfriMMLU.

p07-01.png

Kielelezo 3: Ulinganisho wa utendaji wa modeli kwenye kazi za kujibu maswali za kimaandishi: (a) Maandishi MC-VQA (Chaguo-Nyingi) na (b) Maandishi QA ya Wazi katika Kiingereza na Lugha Asilia.

p07-02.png

Kielelezo 4: Ulinganisho wa utendaji wa modeli kwenye kazi za kujibu maswali zinazotegemea sauti: (a) Sauti MC-VQA (Chaguo-Nyingi) na (b) Sauti Open-ended VQA katika Kiingereza na Lugha Asilia.

p07-03.png

Kielelezo 5: Usahihi kulingana na lugha wa LLM saba za modi nyingi kwenye kazi ya VQA ya kimaandishi, uliotathminiwa kando kwa maswali ya Kiingereza na lugha asilia za Kiafrika.

p08-01.png

Kielelezo 6: Tathmini ya Kibinadamu kwa maandishi, wazi VQA. Usahihi katika modeli zenye utendaji bora kwa Kiingereza na Lugha Asilia. Tuliona kwamba, ingawa modeli nyingi zinafanya vizuri zaidi katika mazingira ya Kiingereza, Gemini-2.5 Pro inaonekana kufanya vizuri zaidi katika lugha Asilia.

Wakati wa kulinganisha AfriMMLU na Afri-MCQA, modeli za uzani-wazi zinaonyesha alama za juu zaidi za AfriMMLU kwa Kiingereza kuliko alama za Afri-MCQA, ikipendekeza kwamba ingawa modeli zina maarifa ya jumla ya ukweli, zinakosa uelewa wa kitamaduni mahususi wa Afrika. Gemini-2.5-Pro inaonyesha pengo dogo kati ya vigezo hivi, ikionyesha kuwa imepata maarifa zaidi ya kitamaduni ya Kiafrika wakati wa mafunzo. AfriXNLI inafichua mapengo makubwa zaidi kati ya lugha, hasa kwa modeli za Qwen, ikipendekeza kuwa kazi za hoja za kiisimu ni nyeti zaidi kwa upatikanaji wa rasilimali za lugha kuliko kazi za urejeshaji wa ukweli.

Pia tunahesabu uhusiano wa daraja la Spearman kati ya Afri-MCQA na seti zetu za data za udhibiti wa maandishi (angalia Kiambatisho E). Tunaona uwiano imara na muhimu kitakwimu kati ya utendaji wa AfriXNLI na AfriMMLU kwa modeli kadhaa. Kinyume chake, uwiano kati ya Afri-MCQA na AfriXNLI au AfriMMLU kwa ujumla ni dhaifu na sio muhimu kitakwimu. Kwa hivyo, ingawa vikwazo katika uelewa wa lugha vinaweza kuchukua nafasi kubwa katika kueleza kwa nini modeli zinashindwa katika Afri-MCQA, sababu nyingine zinazohusiana na maarifa ya kitamaduni na ya kuona ya Kiafrika zinaweza pia kuwa muhimu.

## 6.2.2 Majaribio Yanayotegemea Sauti

Kielelezo cha 7 kinaonyesha tathmini tatu kwenye sauti za lugha asilia za Kiafrika. LID: Gemini-2.5-Pro inafikia usahihi wa LID unaokaribia ukamilifu, huku vibadala vya Gemma vikionyesha utendaji wa wastani. Modeli za Qwen zinafanya kazi katika viwango vya karibu nasibu, ikionyesha mfiduo mdogo kwa sauti za lugha za Kiafrika wakati wa mafunzo ya awali. Utendaji wa ASR: WER inaonyesha muundo sawa. Gemini-2.5-Pro inadumisha ASR ya asili yenye kuridhisha, ilhali modeli za Gemma zinaonyesha uharibifu mkubwa. Modeli za Qwen zinazalisha viwango vya juu vya makosa, ikionyesha halusinesheni badala ya unukuzi wenye maana. Hii inalingana na matokeo yaliyozingatiwa kwa VQA (Sauti) ya wazi. Gemini-2.5-Pro inafikia usahihi wa wastani, ilhali modeli za uzani-wazi zinapata alama karibu na sifuri. Kwa kuzingatia matokeo haya, kuna uwezekano kwamba modeli zinashindwa kwenye VQA (Sauti) ya wazi kwa sababu haziwezi kutambua au kunukuu ipasavyo lugha za mazungumzo zilizojaribiwa.

p08-02.png

Jedwali 4: Utendaji unaotegemea maandishi (%). Eng = usahihi wa Kiingereza, Nat = usahihi wa asili, ∆ = Pengo la Kiingereza − asili (hasi = kushuka).

Kwa hivyo, matokeo duni ya VQA ya wazi (Sauti) yanatokana na makosa katika kila hatua: (1) Modeli wazi mara nyingi hushindwa kutambua lugha za Afrika, ikionyesha mapengo ya kimsingi katika uwakilishi wa sauti, (2) zinaonyesha makosa ya juu ya ASR, ikidokeza kwamba maudhui mengi ya mazungumzo hayatambuliwi ipasavyo kwa kuelewa na kujibu swali (3) makosa haya yanaweza kuhamia kwenye VQA ya wazi wakati modeli zinapopokea unukuzi usio sahihi, kwani haziwezi kujibu kwa usahihi hata kama zinajua maudhui ya kitamaduni. Matokeo haya yanaonyesha kwamba uwezo wa kimsingi wa kuchakata usemi ni sharti la awali kwa tathmini yenye maana ya hoja za kitamaduni katika lugha za Afrika.

## 7 Mjadala

Sasa tunapanga matokeo yetu ili kushughulikia kila swali la utafiti, tukifanya muhtasari wa mifumo muhimu iliyozingatiwa katika modeli, mbinu, na lugha.

RQ1: Je, MLLM zinaelewa vipi miktadha ya kitamaduni ya Afrika katika QA inayotegemea picha? MLLM zinaonyesha uelewa mdogo wa miktadha ya kitamaduni ya Afrika. Kama inavyoonyeshwa kwenye Kielelezo 3 na 4, hata modeli yenye utendaji bora zaidi (Gemini-2.5-Pro) inafikia 78% tu kwenye MC-VQA na 38% kwenye Open-VQA (inayotegemea maandishi, Kiingereza). Modeli ndogo (Gemma3, Qwen2.5) zinafanya vibaya zaidi, zikianzia 50–59% kwenye MC-VQA na 9–24% kwenye Open-VQA, ikionyesha nafasi kubwa ya kuboresha.

p09-01.png

Kielelezo 7: Matokeo ya uchunguzi wa sauti kwenye lugha za Afrika asilia: (a) LID (↑ juu ni bora), (b) ASR (↓ chini ni bora), na (c) VQA ya wazi (↑ juu ni bora). (+) inamaanisha WER ni zaidi ya 100%.

RQ2: Je, namna ya pembejeo (maandishi dhidi ya usemi) inaathiri vipi utendaji? Utendaji hupungua wakati wa kubadili kutoka kwa maandishi hadi sauti, hasa kwa modeli ndogo. Kama inavyoonyeshwa kwenye Kielelezo 3 na 4, kwenye MC-VQA, modeli za Qwen zinashuka kwa takriban 1–2% huku modeli za Gemma zikionyesha matokeo mchanganyiko. Pengo linaonekana zaidi katika Open-VQA, ambapo maswali ya lugha asilia yanayotegemea sauti yanatoa usahihi karibu sufuri (2–5%) kwa modeli ndogo. Majaribio ya udhibiti kwa sauti yanaonyesha kuwa hii inatokana na utambuzi duni wa lugha (2–4% kwa Qwen) na viwango vya juu vya makosa ya maneno ya ASR (85–100%+ kwa modeli zisizo za Gemini).

RQ3: Je, lugha ya swali (asilia dhidi ya Kiingereza) inaathiri vipi utendaji, na je, tofauti zinaakisi mapungufu ya uelewa wa lugha au maarifa ya kitamaduni? Maswali ya Kiingereza mara kwa mara yanafanya vizuri zaidi kuliko maswali ya lugha asilia katika modeli na mipangilio yote. Kama inavyoonyeshwa kwenye Kielelezo 3, pengo hilo linaanzia 2% (Gemini-2.5-Pro kwenye MC-VQA) hadi 19% (Qwen kwenye MC-VQA). Majaribio ya udhibiti kwenye AfriXNLI na AfriMMLU (Jedwali 4) yanaonyesha kuwa mapengo ya uelewa wa lugha (∆ = 13–47%) ni makubwa zaidi kuliko mapengo ya maarifa ya kitamaduni (∆ = 2–19% kwenye Afri-MCQA), ikipendekeza kuwa uelewa wa lugha ndio kikwazo kikuu. Hata hivyo, modeli pia zinakabiliwa na changamoto za QA za kitamaduni kwa Kiingereza, ikionyesha kuwa vikwazo vya lugha na kitamaduni vinachangia utendaji duni.

RQ4: Je, muundo wa kazi (Chaguo-Nyingi dhidi ya QA Wazi) unaathiri vipi usahihi? Kama inavyoonyeshwa kwenye Kielelezo 3 na 4, modeli zinafanya vizuri zaidi kwenye MC-VQA kuliko Open-VQA. Gemini-2.5-Pro inafikia 78% kwenye MC-VQA dhidi ya 38% kwenye Open-VQA (pengo la 40%). Modeli ndogo zinaonyesha kushuka kwa kiasi kikubwa zaidi, huku baadhi zikipata chini ya 10% kwenye Open-VQA. Pengo hili la utendaji linapendekeza kuwa MC-VQA inanufaika na uteuzi rahisi wa majibu, huku Open-VQA ikifichua vikwazo vya kweli. Modeli zinatatizika kutoa majibu yenye msingi wa kitamaduni hata kwa Kiingereza, huku utendaji ukizidi kudorora kwa lugha za asili.

## 8 Hitimisho

Tulianzisha Afri-MCQA, kipimo cha kwanza kikubwa cha lugha nyingi na cha modi nyingi kwa ajili ya QA ya kuona ya kitamaduni ya Kiafrika, kinachoshughulikia lugha 15 katika nchi 12 na zaidi ya jozi 7.5k za maswali na majibu katika modi za maandishi na usemi. Tathmini yetu inaonyesha: 1) MLLM zinakabiliwa kwa kiasi kikubwa na maarifa ya kitamaduni ya Kiafrika, 2) usindikaji wa usemi unaleta kikwazo kikubwa, na 3) mapengo yanaendelea kuwepo katika lugha na miundo ya kazi.

Matokeo haya yanachochea mielekeo kadhaa ya utafiti: (1) mbinu za usemi-kwanza: Lugha nyingi za Afrika kimsingi ni za mazungumzo, lakini modeli za sasa za uzani-wazi hazina uwezo wa msingi wa LID na ASR kwa lugha hizi; (2) mafunzo ya awali yenye msingi wa kitamaduni: Pengo kati ya utendaji wa AfriMMLU na Afri-MCQA linapendekeza kuwa data ya lugha pekee haitoshi; modeli zinahitaji kufichuliwa kwa uwazi kwa maudhui ya kitamaduni ya Kiafrika; na (3) uhamishaji wa kitamaduni kati ya lugha: Modeli zinaweza 'kujua' ukweli wa kitamaduni kwa Kiingereza lakini haziwezi kuzifikia kupitia maswali ya lugha ya asili, ikichochea utafiti katika urejeshaji wa maarifa kati ya lugha.

Tunatoa Afri-MCQA ili kutoa kipimo na msingi wa kujenga mifumo jumuishi zaidi, inayofahamu utamaduni na inayowakilisha vyema lugha na tamaduni za Afrika.

## 9 Mapungufu

Tunaamini Afri-MCQA inawakilisha hatua muhimu kuelekea tathmini jumuishi zaidi kwa kuweka mbele lugha za Afrika na miktadha ya kitamaduni ambayo kwa muda mrefu imepuuzwa katika vipimo vilivyopo. Ingawa seti ya data inashughulikia lugha 15 katika nchi 12, Afrika ni nyumbani kwa maelfu ya lugha na vikundi vya kitamaduni, ambavyo vingi bado havijawakilishwa. Zaidi ya hayo, ingawa kategoria zetu za maswali zinalenga kuakisi maarifa yaliyojikita katika utamaduni, utamaduni wenyewe ni badilifu, ni wa kibinafsi, na unategemea muktadha kwa kina. Uundaji wetu bila shaka unafanya muhtasari na kuacha tofauti za kina kama vile ushiriki wa kikanda, kizazi, au jumuiya-LLM katika kuunda uelewa wa kitamaduni. Kama ilivyo kwa seti nyingi za data zilizoratibiwa na binadamu, uwezekano wa upendeleo katika ukusanyaji wa data bado upo. Asili na tafsiri za wafafanuzi kuhusu 'umuhimu wa kitamaduni' zinaweza kuathiri uundaji wa maswali au uteuzi wa picha. Aidha, kutokana na vikwazo vya kikompyuta na kifedha, tunatathmini seti ndogo tu ya modeli za chanzo-wazi na chanzo-funge, hivyo mapengo ya utendaji yaliyoripotiwa huenda yasitoe picha kamili ya mandhari mapana. Kuhusu matumizi ya LLM-kama-jaji kwa lugha zenye rasilimali chache: hatukutumia GPT-4o-mini kuzalisha maswali, kutathmini uhalali wa kitamaduni, au kutoa alama za kibinafsi. Badala yake, ilitumika kwa uthabiti kuthibitisha usawa wa semantiki kati ya utabiri wa modeli na jibu la marejeleo la dhahabu. Hii ni kazi ya kulinganisha yenye vikwazo, si tathmini ya wazi, na kwa hiyo hatari ya kuanzisha upendeleo ni ndogo. Zaidi ya hayo, tuliongezea usahihi wa LLM-kama-jaji kwa alama za chrF++ na tathmini ya kibinadamu kwenye sehemu ndogo ya data. Uwiano kati ya vipimo hivi unapendekeza kwamba mienendo iliyoripotiwa si mazalia ya upimaji unaotegemea LLM. Hatimaye, Afri-MCQA ni, ambao ni wazungumzaji asilia, bila ushiriki wa LLM na kwa utegemezi mdogo kwenye picha zinazotoka mtandaoni. Kwa sababu mchakato huu kwa asili unachukua muda mrefu, seti ya data ina ukubwa wa wastani na inakusudiwa kuwa kigezo cha tathmini badala ya rasilimali ya mafunzo ya awali au uboreshaji, kwani ukubwa wake wa wastani ungeweza kusababisha ufaafu kupita kiasi.

## 10 Masuala ya Kimaadili

Kazi yetu inahusisha ukusanyaji wa jozi za maswali na majibu zilizokita katika utamaduni katika lugha 15 za Afrika, zilizofafanuliwa, kuzungumzwa na kukaguliwa na wazungumzaji asilia. Wafafanuzi wote walishiriki kwa hiari na walilipwa kwa haki kwa kazi yao kwa mujibu wa viwango vya mishahara vya ndani kwenye jukwaa la Upwork. Kabla ya kuanza ufafanuzi, wachangiaji walifahamishwa kuhusu malengo ya mradi, matumizi yaliyokusudiwa ya seti ya data kwa madhumuni ya utafiti na tathmini, na haki yao ya kujiondoa kwenye ushiriki katika hatua yoyote.

Tulichukua hatua kadhaa ili kuhakikisha usikivu wa kitamaduni na heshima katika mchakato mzima wa uundaji wa data. Miongozo ya uundaji wa maswali iliundwa ili kuepuka dhana potofu zenye madhara, maudhui ya kukera, au uundaji usiofaa kiutamaduni. Ufafanuzi wote ulipitiwa na waratibu wa lugha ambao wenyewe ni wazungumzaji asilia ili kukagua usahihi, ufaafu wa kimuktadha, na uwakilishi wa heshima. Licha ya juhudi hizi, tunakiri kwamba utamaduni ni tata sana na ni wa kibinafsi, na kwamba seti yetu ya data bado inaweza kuakisi upendeleo fulani au urahisishaji kupita kiasi.

## Maelezo

* Mchango sawa

† Kazi ilifanyika wakati waandishi walipokuwa MBZUAI

1 https://huggingface.co/datasets/Atnafu/Afri-MCQA

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.upwork.com/

4 Utafiti huu ulipata idhini kutoka kwa Bodi ya Mapitio ya Kitaasisi (IRB) katika MBZUAI kabla ya ukusanyaji wa data.

## Marejeo

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, and 46 others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Yonas Chanie, Bontu Fufa Balcha, Negasi Haile Abadi, Henok Biadglign Ademtew, Mulubrhan Abebe Nerea, Debela Desalegn Yadeta, Derartu Dagne Geremew, Assefa Atsbiha Tesfu, Philipp Slusallek, Thamar Solorio, and Dietrich Klakow. 2025. ProverbEval: Exploring LLM evaluation challenges for low-resource language understanding. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 6250–6266, Albuquerque, New Mexico. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432–444, Miami, Florida, USA. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Harald Hammarström. 2018. A survey of african languages.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Jinzheng He Hangrui Hu Ting He Shuai Bai Keqin Chen Jialin Wang Yang Fan Kai Dang Bin Zhang Xiong Wang Yunfei Chu Junyang Lin Jin Xu, Zhifang Guo. 2025. Qwen2.5-omni technical report. arXiv preprint arXiv:2503.20215.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, Gaël Liu, and 196 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Klaus Krippendorff. 2011. Computing krippendorff's alpha-reliability.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021a. Visually grounded reasoning across languages and cultures. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10467–10485, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021b. Visually grounded reasoning across languages and cultures. arXiv preprint arXiv:2109.13238.

Rada Mihalcea, Oana Ignat, Longju Bai, Angana Borah, Luis Chiruzzo, Zhijing Jin, Claude Kwizera, Joan Nwatu, Soujanya Poria, and Thamar Solorio. 2025. Why ai is weird and shouldnt be this way: Towards ai for everyone, with everyone, by everyone.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, and 8 others. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Aishwarya Agrawal, and 1 others. 2024. Benchmarking vision language models for cultural understanding. arXiv preprint arXiv:2407.10920.

James Cross Onur Çelebi Maha Elbayad Kenneth Heafield Kevin Heffernan Elahe Kalbassi Janice Lam Daniel Licht Jean Maillard Anna Sun Skyler Wang Guillaume Wenzek Al Youngblood Bapi Akula Loic Barrault Gabriel Mejia Gonzalez Prangthip Hansanti John Hoffman Semarley Jarrett Kaushik Ram Sadagopan Dirk Rowe Shannon Spruit Chau Tran Pierre Andrews Necip Fazil Ayan Shruti Bhosale Sergey Edunov Angela Fan Cynthia Gao Vedanuj Goswami Francisco Guzmán Philipp Koehn Alexandre Mourachko Christophe Ropers Safiyyah Saleem Holger Schwenk Jeff Wang NLLB Team, Marta R. Costa-jussà. 2022. No language left behind: Scaling human-centered machine translation.

Derek Nurse and Gerard Philippson, editors. 2006. The Bantu Languages. Routledge Language Family Series. Routledge, London, England.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, and 1 others. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Adamu Kakudi. 2023. Havqa: A dataset for visual question answering and multimodal research in hausa language. arXiv preprint arXiv:2305.17690.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

David Romero, Chenyang Lyu, Haryo Wibowo, Santiago Góngora, Aishik Mandal, Sukannya Purkayastha, Jesus-German Ortiz-Barajas, Emilio Cueva, Jinheon Baek, Soyeong Jeong, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Advances in Neural Information Processing Systems, 37:11479–11505.

Florian Schneider and Sunayana Sitaram. 2024. M5–a diverse benchmark to assess the performance of large multimodal models across multilingual and multicultural vision-language tasks. arXiv preprint arXiv:2407.03791.

Belay Simane, Thandi Kapwata, Natasha Naidoo, Guéladio Cissé, Caradee Y. Wright, and Kiros Berhane. 2025. Ensuring africas food security by 2050: The role of population growth, climate-resilient strategies, and putative pathways to resilience. Foods, 14(2):262.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, and 1 others. 2024. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. arXiv preprint arXiv:2412.03304.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, and 1 others. 2024a. Ethiollm: Multilingual large language models for ethiopian languages with task evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and 1 others. 2024b. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025a. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025b. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Wang Yutong, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, Anar Rzayev, Anirban Das, Ashmari Pramodya, Aulia Adila, Bryan Wilie, Candy Olivia Mawalim, Cheng Ching Lam, Daud Abolade, Emmanuele Chersoni, and 32 others. 2025. WorldCuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 3242–3264, Albuquerque, New Mexico. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

## A Kategoria za Picha

## A) Usambazaji wa kategoria kulingana na lugha

p14-01.png

Kielelezo 8: Usambazaji wa kategoria kulingana na lugha.

## B) Usambazaji wa kategoria za picha

p15-01.png

Kielelezo 9: Usambazaji wa kategoria 6 bora za picha

## B Ingizo

Kwa kila umbizo la QA, tunatumia violezo vya ingizo sawa ili kuhakikisha uthabiti katika modeli na lugha zote. Tulitathmini modeli chini ya hali mbili tofauti za ingizo ili kutathmini athari za msingi wa kuona na muktadha:

Image-grounded: [Image] Question: {q} Options: {opts}

Image + Location: [Image] Location: {country}. Question: {q} Options: {opts}

Vielelezo 10 & 11 vinaonyesha maingizo yanayofahamu eneo tuliyotumia katika mipangilio yote miwili kwa njia za sauti na maandishi.

## Maingizo ya Maandishi

p16-01.png

Kielelezo 10: Maingizo ya maandishi yanayotambua eneo.

## Maingizo ya Sauti

p16-patch01.png

Kielelezo 11: Maingizo ya sauti yanayotambua eneo.

## C Matokeo ya majaribio ya ziada

## C.1 QA inayotegemea maandishi

Katika sehemu hii tunaripoti matokeo ya kina kwa maingizo yanayotambua eneo na ya Picha pekee na matokeo kwa kila nchi-lugha.

p17-01.png

Jedwali 5: Ingizo la Maandishi - Kutambua Eneo/Lugha–Kiingereza

p17-02.png

Jedwali 6: Ingizo la Maandishi - Kutambua Eneo/Lugha–asili

p18-01.png

Jedwali 7: Ingizo - Picha pekee–Kiingereza(kwa msingi wa maandishi)

p18-02.png

Jedwali 8: Picha pekee-asili (kwa msingi wa maandishi)

p18-03.png

Jedwali 9: Yanayotambua Mahali/Lugha-Kiingereza (VQA ya wazi -kwa msingi wa maandishi)

p19-01.png

Jedwali 10: Yanayotambua Mahali/Lugha-asili(VQA ya wazi -kwa msingi wa maandishi)

p19-02.png

Jedwali 11: Picha pekee-kiingereza(VQA ya wazi -kwa msingi wa maandishi)

p19-03.png

Jedwali 12: Picha pekee-asili(VQA ya wazi -kwa msingi wa maandishi)

p20-01.png

Jedwali 13: Sauti-Yanayotambua-Mahali-Lugha(MC-VQA)

p20-02.png

Jedwali 14: MC-VQA Sauti - Picha Pekee

p20-03.png

Jedwali 15: Maswali Wazi ya Sauti kwa Kiingereza (Yanayotambua Loc-Lang)

p21-01.png

Jedwali 16: Maswali Wazi ya Sauti kwa Sauti Asili (Yanayotambua Loc-Lang)

p21-02.png

Jedwali 17: Maswali Wazi ya Sauti kwa Kiingereza (Sauti ya Picha Pekee)

p22-01.png

Jedwali 18: Maswali Wazi ya Sauti kwa Asili (Sauti ya Picha Pekee)

## D Upatanifu baina ya wakadiriaji kwa kila lugha

p23-01.png

Jedwali 19: Wastani wa upatanifu baina ya wakadiriaji kwa kila lugha (LLM-kama-Jaji dhidi ya Mtathmini Binadamu) kwa Kiingereza na Asili kwenye kikundi kidogo nasibu cha sampuli 50.

## E Takwimu za uwiano

p23-02.png

Jedwali 20: Takwimu za uwiano za majaribio yaliyodhibitiwa kwa maandishi

## F Mwongozo wa ufafanuzi

## Miongozo kwa Wafafanuzi

Ifuatayo inaonyesha mahitaji na sheria za kina za uundaji wa seti ya data wakati wa kufafanua seti ya data.

## Uchaguzi wa Picha:

Kusanya picha zinazowakilisha vipengele mbalimbali vya kitamaduni na usuli maalum wa kitamaduni wa nchi yako. Picha lazima iwe katika mojawapo ya kategoria zilizo hapa chini. Chagua mojawapo ya kategoria muhimu zaidi (zaidi baadaye):

p24-patch01.png

Picha zinapaswa kuwa muhimu kwa utamaduni au nchi yako.

Hakikisha kuwa picha zinafaa kwa maswali yanayoulizwa. Kwa maneno mengine, picha inahitajika ili kujibu swali.

Ikiwa picha ina maandishi ya jibu, unaweza kutia ukungu/kupunguza picha ili isiwe na jibu.

Chanzo cha picha:

Picha binafsi/ya kibinafsi (inapendekezwa sana). Waombe familia yako au marafiki kuchangia picha zao, ikiwezekana.

Pia tunakubali picha za nje kutoka:

Flickr: https://www.flickr.com/explore (tafadhali hakikisha leseni inayohusishwa na picha ni Creative Commons), hii inaweza kuchaguliwa upande wa juu kushoto wa Flickr ("Any License").

Wikimedia Commons: https://commons.wikimedia.org/wiki/Main_Page (hapa huhitaji kuchagua leseni yoyote kwa picha),

Unsplash: https://unsplash.com/ (tafadhali hakikisha unatafuta picha kwanza na kuchagua leseni: Bure). Maelezo zaidi (Mafunzo) mwishoni mwa hati hii.

## G Mwongozo wa ufafanuzi

Dollar Street: https://www.gapminder.org/dollar-street (hapa huhitaji kuchagua leseni yoyote kwa picha). Ukurasa huu wa wavuti una picha kutoka baadhi ya nchi tu; tafadhali hakikisha unachagua nchi yako ili kupata picha ikiwa inafaa.

Maelekezo ya kina zaidi kwa kila ukurasa wa wavuti yanaonyeshwa mwishoni mwa hati hii.

Ikiwa unatumia picha ya nje, utahitaji kuweka URL ya picha asili.

Picha lazima iwe na ubora unaokubalika (isiyo na pikseli au ukungu) na ieleweke. Unaweza kupakia picha za uwiano wowote mradi tu si ndefu sana au pana sana (k.m.: usiwasilishe picha za panorama).

Usionyeshe taarifa zinazoweza kumtambulisha mtu binafsi (PII) kama vile nyuso, nambari za magari, anwani za nyumba. Nyuso za watu maarufu au wahusika wa kubuniwa zinakubalika. Pia, tafadhali hakikisha umefifisha maandishi kwenye picha ambayo yatafichua jibu. "PicdeFacer" inaweza kutumika kwa ufifishaji: https://picdefacer.com/en/. Mafunzo ya kutumia PicdeFacer yanaonyeshwa mwishoni mwa hati hii.

## Uundaji wa Maswali na Majibu:

Baada ya kupata picha, lazima utengeneze maswali 1-3 + majibu kutoka kwenye picha hiyo. Kihususa:

Swali lazima liweze kujibiwa kwa kuangalia picha pekee.

Hakikisha kwamba maswali yanahusiana na utamaduni na ni mahususi kwa maudhui ya picha.

Toa majibu ambayo ni mafupi, sahihi, na yanayohusiana moja kwa moja na swali.

Lazima pia utoe chaguo moja sahihi na chaguo nyingine tatu zisizo sahihi (vikengeushi). Kwa vikengeushi, chagua machaguo yanayofaa, si majibu yenye makosa yaliyo wazi.

Swali lazima liweze kujibiwa hata bila maswali ya chaguo-nyingi. Mfano wa swali batili: ("Wimbo gani hauimbwi na mwanamuziki huyu" - haliwezi kujibiwa ikiwa hujui chaguo)

Hakikisha maswali yameandikwa kwa ufasaha katika lugha ya kienyeji na Kiingereza. Tumia mashine ya kukagua sarufi ikiwa inahitajiwa i.e. ikiwa huzungumzi Kiingereza vizuri.

Zingatia hisia za kitamaduni na epuka kuweka dhana potofu au kuwakilisha vibaya vipengele vya kitamaduni.

Viwango vya Utata: Jumuisha aina mbalimbali za maswali:

Maswali ya hoja ya hatua nyingi

Maswali ya kuhesabu au kukadiria

Maswali yanayohitaji maarifa ya kawaida ya kienyeji

## H Mwongozo wa ufafanuzi

Maswali ya makisio ya kitamaduni

Hakikisha kuna tofauti katika swali lako. Unda maswali changamano (kwa mfano, hoja za hatua nyingi, kuhesabu, kurejelea, au maswali yanayohitaji maarifa ya kawaida ya kienyeji ili kujibiwa) badala ya kuuliza maswali ya Utambulisho (k.m., "Hiki ni nini?" au "Hii iko wapi?").

## Aina za utata wa maswali

Wakati wa kuunda maswali, jumuisha uchangamano ufuatao

Kiwango cha juu zaidi (k.m., S: Nani alikuwa mdogo zaidi kati yao? J: Cyril Ramaphosa, B:--- )

Hatua nyingi (k.m., S: Jina la chapa ambayo mtu katika picha anaiongoza kama Mkurugenzi Mkuu ni nini? J: Nando's B: Shoprite C: Woolworths D: Checkers)

p26-01.png

p26-02.png

## I Mwongozo wa ufafanuzi

Kwa mfano, Swali: Alizaliwa wapi mtu aliye katika picha? J: Ruanda-Urundi, B…..)

p27-01.png

Makutano (k.m., ni chakula gani cha kitaifa mara nyingi huandaliwa kwa viungo vilivyotajwa hapo juu katika _____

p27-02.png

## Mahitaji ya Rekodi ya Sauti

## Vigezo vya Rekodi

Muundo: MP3 au WAV (MP3 inapendekezwa kwa ukubwa wa faili)

Mazingira: Rekodi katika nafasi tulivu yenye kelele ndogo za chinichini

## Nini cha kurekodi

Kwa kila jozi ya swali na jibu, rekodi:

1. Swali katika Lugha ya Asili

2. Swali kwa Kiingereza

3. Chaguzi katika Lugha ya Asili

4. Chaguzi kwa Kiingereza

## Miongozo ya kurekodi

Mtindo wa Kuzungumza:

## J Mwongozo wa ufafanuzi

Sema kwa uwazi na kwa mwendo wa asili

Tumia matamshi sanifu kwa lugha/lahaja yako

Epuka kuongea kwa haraka au polepole kupita kiasi

Uthabiti: Dumisha sauti na toni thabiti katika rekodi zote

Rekodi Nyingi: Rekodi rekodi nyingi na uchague toleo lililo wazi zaidi

Wazungumzaji Asilia Pekee: Maswali yanapaswa kurekodiwa na wazungumzaji asilia wa lugha

## Ufafanuzi wa Kategoria

Unapochagua kategoria, chagua mojawapo ya zile zinazofaa zaidi Tafadhali fuata miongozo:

Magari na Usafiri: Usafiri wa umma wa ndani, magari ya ndani.

Vitu, Nyenzo, Mavazi: Maswali kuhusu nguo za kienyeji/za kitamaduni. Zana au vitu vya kipekee/ vya ndani.

Upishi na Chakula: Vyakula vya ndani na chakula/vinywaji. Kategoria hii inajumuisha matunda ya asili katika muktadha wa picha ikiwa tunda hilo linatumiwa kama chakula/kinywaji.

Jiografia, majengo, alama za kihistoria: alama za kihistoria maarufu/za kawaida, usanifu majengo wa eneo husika. Makaburi ya kihistoria ya ndani.

Mimea na Wanyama: Mimea na wanyama wanaopatikana kwa kawaida katika eneo hilo.

Chapa, Bidhaa, na Kampuni: Maswali kuhusu uelewa wa chapa au kampuni za kienyeji lakini maarufu. Hata kama chapa inahusu chakula/usafirishaji, ikiwa lengo kuu la swali ni utambuzi wa chapa yenyewe, basi inapaswa kuwa chini ya kategoria hii.

Michezo na Burudani: Michezo ya kienyeji na shughuli za kufurahisha. Inazingatia shughuli yenyewe badala ya eneo (katika hali hiyo, inaenda kwenye kategoria ya 'alama ya kihistoria').

Mila, Sanaa, Historia: Sherehe/sikukuu/matukio ya kienyeji, ngoma/muziki wa kienyeji, ngano. Vitu vya kale vya kihistoria.

Watu na Maisha ya Kila Siku: Inazingatia watu wenyewe: yaani, tabia/desturi za kawaida, kazi na ajira za kawaida, shughuli za kidini za kawaida, shughuli/ratiba za kila siku.

Watu Maarufu na Utamaduni wa Pop: Maswali kuhusu uelewa wa watu maarufu wa kawaida (k.m., wanasiasa, wasanii, wanamuziki, n.k.). Utamaduni wa pop wa kawaida kama vile sinema na michezo.

Ikiwa kategoria bado ina utata kwako, chagua ile unayofikiri inafaa zaidi.

## K Demografia ya Wafafanuzi

p29-01.png

Jedwali la 21: Demografia za Wafafanuzi

## L Miongozo ya Mapitio

## Miongozo ya Mapitio ya Seti ya Data ya Afri-MC-VQA

## Maelezo ya jumla

Hati hii inatoa miongozo ya kina kwa wakaguzi ili kuhakikisha udhibiti wa ubora na uthabiti katika mawasilisho yote ya seti ya data ya Afri-MC-VQA. Wakaguzi lazima watathmini kwa makini kila uwasilishaji dhidi ya vigezo hivi ili kuhakikisha uadilifu wa seti ya data.

## 1. Vigezo vya Kukagua Picha

## 1.1 Faragha na Ufichaji wa Utambulisho

Picha zote lazima zilinde faragha ya kibinafsi

Nyuso: Nyuso za watu binafsi lazima zififishwe (watu maarufu hawamo)

Taarifa za Kibinafsi: Lazima zifichwe kabisa:

Nambari za usajili wa magari

Nambari za simu

Anwani za nyumbani

Nyaraka za kitambulisho cha kibinafsi

Taarifa za kadi ya mkopo

Uthibitishaji: Tumia kukuza picha ili kuangalia PII yoyote iliyorukwa

## 1.2 Umuhimu wa kitamaduni

Picha lazima iwakilishe kwa uwazi vipengele vya utamaduni wa eneo

Inapaswa kuwa na maana kwa nchi/kanda husika

Lazima ilingane na mojawapo ya kategoria za kitamaduni zilizoteuliwa

Kataa picha za kijumla ambazo zinaweza kuwa kutoka mahali popote

## 1.3 Upekee wa Picha

Angalia picha zinazorudiwa ndani ya kundi moja

Thibitisha dhidi ya mawasilisho yaliyopo ili kuepuka kurudia

Mandhari yanayofanana kutoka pembe tofauti yanakubalika ikiwa yanawezesha maswali tofauti

Tia alama picha zozote za hisa au maudhui ya kijumla kupita kiasi

## 2. Viwango vya Ubora wa Maswali

## 2.1 Ubora wa Lugha

## M Mwongozo wa Mapitio

Toleo la Kiingereza:

Lazima liwe sahihi kisarufi

Maneno ya asili (sio tafsiri zisizoeleweka)

Wazi na isiyo na utata

Toleo la Lugha Asilia:

Fasaha na asili katika lugha ya kienyeji

Rejista na toni sahihi

Tahajia sahihi na diacritics

## 2.2 Usahihi wa Tafsiri

Usawa wa Kisemantiki: Matoleo yote mawili lazima yawasilishe maana inayofanana

Si Neno kwa Neno: Tafsiri zinapaswa kuwa za kawaida, si za moja kwa moja

Marekebisho ya Kitamaduni: Inakubalika kurekebisha maneno kwa muktadha wa kitamaduni huku ukidumisha maana

## 2.3 Uhuru wa Swali

Kusimama Peke Yake: Swali lazima liweze kujibiwa kutoka kwenye picha pekee

Kutokuwa na Utegemezi wa Chaguo: Ondoa maswali kama "Ni lipi kati ya haya ambalo si..." yanayohitaji kuona chaguo

Jibu Moja Lililo Wazi: Chaguo moja tu ndilo linalopaswa kuwa sahihi kwa uhakika

Jaribio: Funika machaguo - je, swali bado linaweza kujibiwa?

## 2.4 Uwazi na Umaalumu

Hakuna Utata: Maswali yawe sahihi

Uainishaji wa Kitu: Wakati vitu vingi vipo, onyesha wazi ni kipi

## 2.5 Ufomaji

Kutokuwa na Namba: Maswali hayapaswi kuanza na "1.", "Q:", n.k.

Uakifishaji Sahihi: Malizia kwa alama ya swali

Matumizi ya Herufi Kubwa: Fuata sheria za kawaida kwa lugha zote mbili

## 3. Mapitio ya Chaguzi za Chaguo Nyingi

## 3.1 Ukaguzi wa Uwezekano

Chaguzi Zote Zinazoaminika: Mtu asiyeifahamu utamaduni anapaswa kuona chaguzi zote zinawezekana

Hakuna Uondoaji wa Wazi: Epuka chaguzi ambazo ni dhahiri kuwa si sahihi

## N Maelekezo ya Tathmini

Zinazofaa Muktadha: Chaguzi zote zinapaswa kuendana na muktadha wa swali

## 3.2 Uthabiti wa Muundo

Muundo Sawa: Chaguzi zote zinapaswa kuwa na urefu na undani unaofanana

Sarufi Sambamba: Muundo sawa wa kisarufi katika chaguzi zote

## 3.3 Aina za Majibu Zilizokatazwa

Usikubali Kamwe:

"Hakuna kati ya hizo hapo juu"

"Hakuna jibu"

"Hakuna"

"Zote zilizo hapo juu"

"Haitumiki"

## 3.4 Mahitaji ya Kutopendelea

Hakuna Vivumishi vya Kibinafsi: Epuka -zuri, -baya, -ema, -ovu, n.k.

Maelezo ya Kifakti Tu: Lingia kwenye sifa zinazoweza kuonekana

## 4. Mahitaji ya Mapitio ya Sauti

## 4.1 Usahihi wa Unukuzi

Sauti lazima ilingane na maandishi KABISA

Neno-kwa-Neno: Hakuna mkengeuko, nyongeza, au mapungufu

Kutamka: wazi na sahihi kwa ajili ya lugha

Njia ya Uthibitishaji: Fuata pamoja na maandishi wakati unasikiliza

## 4.2 Muundo wa Sauti

Muundo wa Swali: Usomaji wa asili wenye kiimbo sahihi

Nafasi kati ya Chaguo: Pumziko fupi (sekunde 0.5-1) kati ya kila chaguo

Nafasi ya Jibu: Jibu sahihi lazima DAIMA liwe chaguo la kwanza kusemwa

## 4.3 Ubora wa Sauti

Uwazi: Hakuna kelele ya chinichini au upotoshaji

Kiwango cha Sauti: Thabiti katika rekodi nzima

Kasi: Mwendo wa kuzungumza wa asili (si wa haraka wala wa polepole mno)

Kamili: Swali kamili na chaguo zote zimejumuishwa

## O Maelekezo ya Tathmini

## 5. Mambo Muhimu ya Mapitio

## 5.1 Ulinganifu wa Swali na Chaguo

Angalia: Hakikisha aina ya swali inalingana na muundo wa chaguo

Suala la Kawaida: Swali la Ndiyo/Hapana lenye chaguo za maelezo

Thibitisha: Sarufi ya swali inalingana na sarufi ya chaguo

## 5.2 Usikivu wa Kitamaduni

Hakuna Dhana Potofu: Epuka kuimarisha dhana potofu hasi za kitamaduni

Uwakilishi wa Heshima: Hakikisha uonyeshaji wenye hadhi wa vipengele vya kitamaduni

Mtazamo Sawia: Jumuisha vipengele vya jadi na vya kisasa

## 5.3 Udhibiti wa Ubora wa Lugha

Tahajia: Angalia lugha zote mbili kwa makini

Sarufi: Hakikisha muundo sahihi wa sentensi

Uakifishaji: Matumizi thabiti na sahihi

Alama za Matamshi: Thibitisha alama sahihi kwa lugha zinazozihitaji

## 5.4 Utofauti wa Maudhui

Epuka Kurudia: Maswali yanayofanana katika picha tofauti

Ugumu Mbalimbali: Mchanganyiko wa maswali rahisi na tata

Aina Tofauti za Maswali: Sio maswali yote ya "Nini..."

Usambazaji wa Mada: Uwiano katika kategoria za kitamaduni

## 5.5 Utata wa Maswali

Epuka Maswali Madogo:

Haja ya Maarifa ya Kitamaduni: Maswali yanapaswa kupima uelewa, si uchunguzi tu

Thamani ya Kuelimisha: Kila swali linapaswa kufundisha jambo fulani kuhusu utamaduni

## P Mifano

Jedwali la 22: Mifano kutoka Kigezo cha Afri-MCVQA

p34-01.png
