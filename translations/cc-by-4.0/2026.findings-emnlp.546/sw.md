> Machine translation (sw) of "AFRILANGTUTOR: Advancing Language Tutoring and Culture Education in Low-Resource Languages with Large Language Models" by Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra, https://aclanthology.org/2026.findings-emnlp.546/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRILANGTUTOR: Kuendeleza Ufundishaji wa Lugha na Elimu ya Utamaduni katika Lugha zenye Rasilimali Chache kwa kutumia Modeli Kubwa za Lugha

Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra

**Taasisi**  
Tadesse Destaw Belay1, Shahriar Kabir Nahin2, Israel Abebe Azime3, Ocean Monjur2  
Marek Rei4, Chris Biemann5, Shamsuddeen Hassan Muhammad4,  
Seid Muhie Yimam5, Anshuman Chhabra2  
1Instituto Politécnico Nacional, Mexico, 2University of South Florida, FL, USA, 3Saarland University, Germany,  
4Imperial College London, UK, 5University of Hamburg, Germany

## Muhtasari

Je, mifumo ya kujifunza lugha inawezaje kutengenezwa kwa lugha ambazo hazina rasilimali za kutosha za mafunzo? Changamoto hii inazidi kukabiliwa na watengenezaji kote katika bara la Afrika ambao wanalenga kujenga mifumo ya AI yenye uwezo wa kuelewa na kujibu katika lugha za kienyeji. Ili kushughulikia pengo hili, tunatanguliza AFRILANGDICT, mkusanyiko wa viingilio 194.7K vya kamusi ya lugha za Afrika-Kiingereza vilivyoundwa kama rasilimali za msingi za kuzalisha nyenzo za kujifunza lugha, vinavyotuwezesha kujenga kiotomatiki mwingiliano wa maswali na majibu kati ya mwanafunzi na mkufunzi kwa kiwango kikubwa, tofauti, na kinachoweza kuthibitishwa, unaofaa kwa mafunzo ya wakufunzi wa lugha wanaosaidiwa na AI. Kwa kutumia AFRILANGDICT, tunajenga AFRILANGEDU, seti ya data ya mifano ya mafunzo ya 78.9K kwa ajili ya Supervised Fine-Tuning (SFT) na Direct Preference Optimization (DPO). Kwa kutumia AFRILANGEDU, tunafunza modeli za ufundishaji lugha zinazojulikana kwa pamoja kama AFRILANGTUTOR. Tunaboresha LLM mbili za lugha nyingi: Llama-3-8B-IT na Gemma-3-12B-IT kwenye AFRILANGEDU katika lugha 10 za Afrika na kutathmini utendaji wake. Matokeo yetu yanaonyesha kuwa modeli zilizofunzwa kwenye AFRILANGEDU mara kwa mara huzifanya vizuri zaidi modeli zao za msingi, na kuchanganya SFT na DPO kunaleta maboresho makubwa, huku faida zikianzia 1.8% hadi 15.5% chini ya tathmini za LLM-kama-jaji katika vigezo vinne. Ili kuwezesha utafiti zaidi kuhusu lugha zenye rasilimali chache, rasilimali zote zinapatikana katika https://huggingface.co/afrilang-edu.

## 1 Utangulizi

Modeli Kubwa za Lugha (LLM) zimeonyesha maendeleo makubwa katika kazi za matumizi ya uchakataji wa lugha asilia (NLP), zikiwezesha uelewa wa lugha unaofanana na binadamu na uzalishaji wa data katika nyanja mbalimbali, kama vile elimu (Chu et al., 2025), matumizi ya kimatibabu (Maity and Saikia, 2025), na mengineyo (Li et al., 2025). Hata hivyo, utendaji wake unazuiwa pakubwa na wingi wa data ya lugha mahususi ambayo zimefunzwa kwa mafunzo ya awali (Muennighoff et al., 2025). Kwa lugha zenye rasilimali chache (LRLs), ufunikaji mdogo wa mafunzo husababisha ujuzi dhaifu wa msamiati na fasiri za kiisimu zisizotegemewa wakati modeli zinapoulizwa kuzalisha au kueleza maneno katika lugha hizo za kienyeji (Pucinskaite and Mitkov, 2025). Kwa upande mwingine, kwa lugha zenye rasilimali nyingi (k.m., Kiingereza), kutokana na wingi mkubwa wa data ya mafunzo ya awali, LLM huonyesha uelewa imara wa kiisimu na zinaweza kutumika kwa ufanisi kama wakufunzi wa lugha katika lugha hizi (Ye et al., 2025). Hata hivyo, utendaji wake kama wakufunzi katika LRL bado haujachunguzwa kwa kiasi kikubwa.

p01-01.png

Kielelezo 1: Idadi ya nyaraka kwa LRL 10 za Kiafrika katika korasi mbili za mafunzo ya awali zinazotumika sana: MADLAD-400 (kushoto) na FineWeb2 (kulia), ikilinganishwa na lugha zenye rasilimali nyingi: Kiingereza (1.8B) na Kirusi (699M).

Kielelezo 1 kinalinganisha idadi ya nyaraka kwa LRL 10 za Kiafrika na lugha rejea zenye rasilimali nyingi katika korasi mbili za mafunzo ya awali zinazotumika sana: MADLAD-400 (Kudugunta et al., 2023) na FineWeb2 (Penedo et al., 2025). LRL za Afrika zina hati chache sana kuliko lugha zenye rasilimali nyingi kama vile Kiingereza (1.8B katika MADLAD-400) na Kirusi (699M katika FineWeb2), na katika baadhi ya matukio huchangia chini ya 0.01% ya msingi wa Kiingereza. Ukosefu huu mkubwa wa usawa unaangazia kikwazo cha msingi cha korasi za mafunzo ya awali za lugha nyingi na unasisitiza ugumu wa kufunza modeli zinazojumlisha kwa ufanisi kwa LRL za Afrika.

Uzalishaji wa data sintetiki mara nyingi hupendekezwa kama suluhisho la uhaba wa data katika lugha nyingi (de Gibert et al., 2025; Anikina et al., 2025). Hata hivyo, ubora wa maudhui yanayozalishwa unaweza kutegemea sana muktadha (ingizo) au data ya mbegu iliyotumika wakati wa uzalishaji (Yong et al., 2024). Rasilimali za mbegu zilizopangwa zinaweza kufanya kazi kama nanga thabiti zinazoongoza uzalishaji na kuboresha umuhimu wa mifano sintetiki. Miongoni mwa rasilimali za kiisimu, kamusi na misamiati ya lugha mbili zote ni za msingi na zinaweza kufikiwa kwa kiasi, hata kwa lugha zenye rasilimali chache mno, na kuzifanya zinafaa hasa kama mbegu za uzalishaji wa data (Alam et al., 2024). Kwa kutumia viingizo vya kamusi kama msingi wa uzalishaji wa data sintetiki wa LLM, inawezekana kupanua kutoka maneno binafsi hadi vishazi, sentensi, na miundo changamano zaidi ya kiisimu kwa namna inayodhibitiwa na ya kutegemewa (Long et al., 2024).

Katika kazi hii, tunatayarisha kamusi mpya sambamba za lugha mbili (LRLs–Kiingereza) kwa lugha 10 za Afrika zinazoitwa AFRILANGDICT. Kisha tunatumia kamusi hizi kuzalisha nyenzo za kufundishia lugha zenye manufaa ya kialimu zinazoitwa AFRILANGEDU, kwa kutumia violezo mbalimbali vya maswali na majibu. Uzalishaji huu unaozingatia neno na kufahamu muktadha unapunguza halusinesheni na kutoa maudhui sahihi zaidi na yenye msingi wa kitamaduni ya kufundishia lugha.

Kazi yetu hivyo inalenga kujibu Maswali ya Utafiti (RQs) yafuatayo: (1) Je, LLM za kisasa zinaweza kufanya kazi kwa ufanisi kama wakufunzi wa lugha zenye rasilimali chache (LRLs) kwa kiwango gani? (2) Je, rasilimali za msingi za kamusi zinaweza kutumiwa kuzalisha mazungumzo ya kufundishia yenye maana ya kialimu na ya zamu nyingi katika lugha mbalimbali za kitipolojia? (3) Je, LLM za kufundishia za lugha nyingi zinazoendeshwa na kamusi zinaweza kusaidia kwa ufanisi kiasi gani ujifunzaji wa lugha unaoweza kupanuka kwa LRLs? (4) Ufanisi wa mbinu za ulinganifu, kama vile Uboreshaji Uliosimamiwa (SFT) (Ouyang et al., 2022), Uboreshaji wa Upendeleo wa Moja kwa Moja (DPO) (Rafailov et al., 2023), na mchanganyiko wake (SFT + DPO), ni upi katika kubobeza LLM kwa ajili ya ufundishaji wa lugha nyingi? Kwa jumla, michango yetu mikuu ni kama ifuatavyo:

Tunawasilisha: (1) AFRILANGDICT, inayounda kamusi mpya ya viingizo (194K) kwa lugha 10 za Afrika; (2) AFRILANGEDU, inayojumuisha seti mpya ya data sintetiki (78.9K za zamu nyingi na data ya DPO) ambayo inazalishwa kwa kutumia AFRILANGDICT kama data ya msingi kutoka kwa LLM za kisasa; na (3) AFRILANGTUTOR, LLM za programu huria za kufundishia lugha zilizofunzwa na kujanibishwa kwa kutumia AFRILANGEDU.

Tunatathmini LLM zilizopo kwa ufanisi wao kama wakufunzi wa lugha, tunapima mbinu za ulinganifu (k.m., SFT, DPO, na SFT + DPO) kwa kutumia vipimo vingi vya tathmini (k.m., vipimo otomatiki, LLM-kama-jaji, na tathmini ya kibinadamu), na tunabainisha fursa muhimu za kuboresha elimu ya lugha za Kiafrika.

## 2 Kazi Zinazohusiana

## 2.1 Modeli Kubwa za Lugha kwa Ajili ya Elimu

Katika miaka ya hivi karibuni, LLM zimezidi kutumika katika nyanja nyingi, ikiwemo mapendekezo, serikali, elimu, masuala ya kisheria, na fedha (Xu et al., 2024). LLM imeendeleza elimu katika vipengele vingi, ikiwemo usaidizi wa kujifunza unaobinafsishwa (Liu et al., 2025), uwezo wa taaluma mbalimbali (Liu and Zhong, 2025), utatuzi wa matatizo na ufundishaji wa wakati halisi (Dinucu-Jianu et al., 2025), na ufunikaji mpana wa maarifa ya kielimu (Ahmad et al., 2023). Ingawa LLM zimeonyesha uwezo mkubwa wa kuboresha ufundishaji, kubadilisha modeli za kielimu, na kusaidia walimu, bado zinakabiliwa na changamoto kubwa, hasa katika mazingira ya LRL. Hizi ni pamoja na utendaji duni na viwango vya juu vya makosa katika LRL ikilinganishwa na lugha zenye rasilimali nyingi (Maslej et al., 2025), kutopatana kwa utamaduni kutokana na data zoezi zenye mwelekeo wa Magharibi (Tao et al., 2024), na ongezeko la pengo la kidijitali linalosababishwa na miundombinu finyu na ufikiaji mdogo wa kikompyuta katika Nchi za Kusini mwa Dunia (Mokoena and Seeletse, 2025).

## 2.2 Ufundishaji wa Lugha katika Enzi ya LLM

Mbinu Zinazozingatia Kamusi. Kamusi za lugha ni rasilimali ya msingi kwa ajili ya kujenga modeli za lugha na kuwezesha uelewa wa lugha nyingi (Sakajo et al., 2025a). Kamusi za lugha mbili zinaauni wigo mpana wa kazi, ikiwa ni pamoja na kuimarisha ubora wa tafsiri wa maneno adimu (Goyal na Dan, 2025), mbinu za ulinganishaji (Gaschi et al., 2023), na uhamishaji kati ya lugha (Sakajo et al., 2025b). Zaidi ya hayo, Zhang et al. (2024) wanaonyesha kwamba LLM zinaweza kubadilishwa kwa ufanisi kwa maneno yasiyoonekana katika LRL kupitia ujifunzaji katika muktadha kwa kutumia kamusi sambamba kwa tafsiri ya mashine.

Zaidi ya tafsiri ya moja kwa moja, kamusi zimeunganishwa katika mifumo ya kisasa zaidi ya LLM ili kuongoza na kudhibiti tabia ya modeli. Miundo ya hivi karibuni iliyoimarishwa na kamusi huboresha hoja za LLM kabla ya utekelezaji kwa kuingiza vielelezo vya awali vya msamiati na semantiki kutoka kwa misamiati ya lugha mbili. Taarifa hizi za awali husaidia kazi kadhaa, ikiwa ni pamoja na kushughulikia maneno adimu na yasiyoonekana wakati wa udokezaji (Lu et al., 2024; Yin et al., 2024), kuratibu data ya tafsiri ya mashine ya ubora wa juu (Yin et al., 2024), na kuwezesha mikakati ya udokezaji inayotambua kamusi ambayo huboresha ulinganifu kati ya nia ya mtumiaji na matokeo ya modeli (Cao et al., 2023). Goyal na Dan (2025) wanatanguliza kigezo cha International Linguistics Olympiad (IOL) kwa kujenga kamusi sambamba na kuunda matatizo ya tafsiri ambapo maneno au vishazi nasibu kutoka upande wowote yanawasilishwa kama mafumbo ya kiisimu yaliyojitosheleza ili kutathmini uwezo wa hoja wa LLM.

p03-01.png

Jedwali la 1: Muhtasari wa lugha 10 za Afrika katika AFRILANGDICT na AFRILANGEDU, ikijumuisha hati, eneo, ukubwa wa kamusi, na idadi ya matukio yaliyozalishwa ya SFT ya zamu nyingi, DPO, na majaribio kwa kila lugha.

Kwa ujumla, mbinu zinazotegemea kamusi hutoa faida kadhaa kwa programu zinazoendeshwa na LLM, hasa katika mazingira yenye rasilimali chache. Zinasaidia kupunguza halusinesheni kwa kuweka msingi wa matokeo ya modeli katika maarifa ya msamiati yaliyothibitishwa, kuchuja maswali yasiyofaa au yenye kelele, na kuwezesha uboreshaji endelevu kupitia maoni ya watumiaji na historia ya maswali (Gao et al., 2024). Sifa hizi hufanya kamusi kuwa zana yenye nguvu na ya vitendo kwa kupanua LLM kwenye LRL na kusaidia matumizi ya lugha yenye msingi wa kitamaduni.

## LLM kwa Tathmini ya Ustadi wa Lugha.

Kazi za hivi karibuni zimeonyesha jukumu linalokua la LLM katika kutathmini na kusaidia ujifunzaji wa lugha. Xu et al. (2025) inatanguliza kigezo cha Tathmini ya Ufundishaji wa Lugha ya Kichina (CLTE), ambacho kinatathmini umahiri wa kiisimu, maarifa ya kitamaduni, na ubora wa mafundisho katika elimu ya lugha ya Kichina. Vivyo hivyo, Imperial et al. (2025) wanapendekeza kigezo cha Multilingual UNIVERSALCEFR, ambacho kinatoa ufafanuzi wa viwango vya Mfumo wa Kawaida wa Kumbukumbu wa Lugha za Ulaya (CEFR) kutoka A1 hadi C2 kwa uainishaji sanifu wa ustadi.

Zaidi ya kuweka lebo za ustadi, vigezo kadhaa vinalenga LLM kama wakufunzi hai wa lugha. Srinivasa et al. (2025) inatanguliza TUTORBENCH, mfumo wa tathmini wa kina unaopima uwezo wa msingi wa kufundisha wa LLM, ikijumuisha kuzalisha maelezo yanayobadilika kulingana na kutoelewa kwa mwanafunzi, kutoa maoni yanayoweza kutekelezeka kuhusu matokeo ya mwanafunzi, na kukuza ujifunzaji amilifu kupitia utoaji wa vidokezo bora. Pia, uchambuzi wa kiwango kikubwa wa mawakala wa mazungumzo kwa ajili ya kujifunza lugha unaonyesha kwamba boti za gumzo zinaweza kuwa na athari chanya katika ujifunzaji wa lugha ya pili (Lyu et al., 2025). Baadhi ya makala za msimamo na tafiti za kitaalamu zinadai zaidi kuwa LLM zinaweza kutumika kama wakufunzi bora katika elimu ya Kiingereza kwa kukamilisha wakufunzi binadamu na kupunguza vikwazo vya mazingira ya jadi ya darasani (Ye et al., 2025; Karataş et al., 2024).

Licha ya maendeleo haya, uwezo wa LLM kama wakufunzi wa lugha bado haujachunguzwa kwa kiasi kikubwa katika mazingira yenye changamoto za kialimu, yenye mofolojia changamano, hasa kwa lugha za Afrika zenye rasilimali chache zinazojifunzwa kama lugha ya pili. Kazi yetu inashughulikia pengo hili kwa kuendeleza mifumo ya elimu ya lugha ya lugha nyingi inayosaidiwa na AI ambayo inalenga kukaribia ufanisi wa wakufunzi binadamu huku ikisaidia wanafunzi wa LRL mbalimbali za kitamaduni na kialugha.

## 3 Seti ya Data na Maelezo ya Ujenzi

## 3.1 AFRILANGDICT: Mkusanyiko wa Kamusi

Miongoni mwa lugha 7,000 za duniani, 95% hazina data ya kutosha (>sentensi 100K) kufundisha LLM (Bapna et al., 2022). Hata hivyo, lugha nyingi zina kitabu cha sarufi (60%) au kamusi (75%) (Nordhoff na Hammarström, 2011), zikiwemo lugha nyingi zilizo hatarini na zenye rasilimali chache. Kamusi ni rahisi kiasi kupatikana, hata kwa LRL, na kuzifanya ziwe chaguo la kuvutia kwa kazi nyingi za matumizi ya NLP. Kwa hiyo, tunaanza kwa kukusanya kamusi ya lugha za Kiafrika (AFRILANGDICT) na kutumia rasilimali hizi za kiisimu kuwezesha LLM kuzalisha nyenzo za kielimu na kusaidia ufundishaji wa LRL.

p04-01.png

Kielelezo 2: Muhtasari wa mkondo wa AFRILANGTUTOR. Vyanzo vya kamusi vinakusanywa na kuchakatwa kupitia OCR na uthibitishaji wa binadamu ili kujenga AFRILANGDICT katika lugha 10. Maingizo haya hutumika kama data ya mbegu kwa uzalishaji sintetiki wa AFRILANGEDU, unaojumuisha mazungumzo ya ufundishaji ya zamu nyingi na jozi za upendeleo za DPO. Hatimaye, Llama-3-8B na Gemma-3-12B zinaboreshwa kwa kutumia SFT, DPO, na SFT+DPO ili kutoa modeli za AFRILANGTUTOR.

Vyanzo vya Kamusi. Ili kuunda AFRILANGDICT, tunategemea vyanzo kadhaa vya kamusi za lugha mbili. Hivi vinajumuisha kamusi za PDF zilizochanganuliwa, ambazo tunazibadilisha kuwa muundo sanifu unaosomeka na mashine kwa kutumia zana za OCR kama vile Google Cloud Vision API na PyPDF2, pamoja na majukwaa ya kamusi mtandaoni ambayo tunapakua maingizo ya lugha mbili, hasa Abyssinica kwa Kiamhariki na IgboGuide kwa Kiigbo. Maingizo yote yaliyotolewa yanasawazishwa kuwa muundo wa JSON uliounganishwa na kisha kuthibitishwa na wazungumzaji asilia ili kuhakikisha usahihi.

Uchaguzi wa Lugha. Tunalenga lugha 10 za Afrika kulingana na upatikanaji wa rasilimali za kamusi. Lugha hizi zinajumuisha hati mbalimbali (Kilatini, Kiarabu, Ge'ez (Ethiopic)) na familia za lugha (Afro-Asiatic: Amharic, Oromo, Hausa, Somali, Tigrinya, na lugha za Kiniger-Kongo: Igbo, Lingala, Swahili, Yoruba, Zulu). Tunachakata awali maingizo ya kamusi ili kuhakikisha uumbizaji sahihi wa Markdown, tukihifadhi upatanifu na alama maalum, mistari ya chini, na kaida nyingine za uumbizaji zinazopatikana kwa kawaida katika nyenzo za kielimu. Hatimaye, ingizo la kamusi linathibitishwa na mzungumzaji asilia kwa kila lugha ili kuangalia usahihi, ulinganifu na maana ya Kiingereza, na urekebishaji wa makosa ya OCR. Mgawanyo wa mafunzo na majaribio ulianza katika kiwango cha AfriLangDict. Maelezo ya lugha zilizozingatiwa, pamoja na takwimu za data za AFRILANGDICT na AFRILANGEDU (zamu nyingi kwa uboreshaji wa SFT, data ya DPO kwa mafunzo ya ulinganifu, na seti ya majaribio) yanawasilishwa katika Jedwali 1. Kielelezo 2 kinaonyesha mchakato wetu mkuu wa uundaji wa data.

## 3.2 AFRILANGEDU: Uzalishaji wa Data

Kwa kutumia AFRILANGDICT, tunazalisha mazungumzo ya zamu nyingi kwa ajili ya data ya SFT na DPO ili kuoanisha mapendeleo ya kibinafsi (kwa ajili ya usaidizi, mtindo wa kufundisha, na uboreshaji wa toni ya majibu).

## 3.2.1 Uzalishaji wa Mazungumzo ya Zamu Nyingi

Kikwazo cha seti nyingi za data za programu huria zilizopo ni kwamba hazina muundo au zinajumuisha jozi za swali na jibu za zamu moja, na mara nyingi hukosa data asilia ya mbegu inapozalishwa kisanisi, jambo ambalo linapunguza utofauti na linaweza kusababisha upendeleo (Rahmani et al., 2025). Tofauti na data ya swali na jibu ya zamu moja, data ya zamu nyingi inanasa hali ya mabadiliko ya mazungumzo ya binadamu, ikiwezesha modeli kujifunza kudumisha muktadha, kufuata mtiririko wa mazungumzo, kuzoea mabadiliko katika dhamira ya mtumiaji, na kushiriki katika mwingiliano changamano (Chen et al., 2025; Li et al., 2026). Tunazalisha data ya mafunzo ya zamu nyingi inayozingatia lugha na utamaduni kwa kutumia AFRILANGDICT kama data ya mbegu na Gemini-2.5-Pro (Comanici et al., 2025). Tunabuni violezo vingi vya uzalishaji vinavyoshughulikia kazi kama vile kujibu maswali moja kwa moja, matumizi ya kamusi kimuktadha, uundaji wa sentensi, mazoezi ya tafsiri, ujumuishaji wa maelezo ya kitamaduni, tahajia na matamshi, na zaidi. Tulitumia data hii ya zamu nyingi iliyozalishwa kwa msingi wa kamusi kwa mafunzo ya SFT, yaliyoelezwa katika sehemu zinazofuata.

p05-01.png

Kielelezo 3: Muundo wa data na mifano: (a) muundo wa kamusi ya AFRILANGDICT, (b) data za DPO, na (c) mazungumzo ya zamu nyingi yenye zamu 3 kamili. Zote (b) na (c) zinajumuisha AFRILANGEDU na zinatolewa kwa kutumia AFRILANGDICT. Majibu ya zamu nyingi na jibu lililochaguliwa kwa DPO yanatolewa kwa kutumia Gemini-2.5-Pro yenye utendaji wa juu (Comanici et al., 2025), na jibu lililokataliwa kwa DPO linatolewa kwa kutumia LLM mbalimbali za programu huria zenye ubora wa chini wa LRL za ukubwa tofauti (k.m. Llama-3 (1B, 8B) (Grattafiori et al., 2024) na Gemma-2-2B (Riviere et al., 2024)).

## 3.2.2 Uzalishaji wa Data za DPO

Uboreshaji wa upendeleo kupitia mbinu kama vile DPO (Rafailov et al., 2023), umekubaliwa sana kama mbinu sanifu ya kuoanisha LLM na mapendeleo ya binadamu (Pant, 2025). Pamoja na data za zamu nyingi, tunazalisha data za DPO zenye majibu yaliyochaguliwa (yanayopendelewa) na yaliyokataliwa (yasiyopendelewa) kwa kutumia violezo mahususi vilivyobainishwa awali (maelezo yametolewa katika Kiambatisho A). Kwa undani zaidi, data zoezi za DPO zinajumuisha mifano ya pembejeo–matokeo iliyooanishwa ambayo inanasa mwingiliano sahihi na usio sahihi. Jozi hizi zimeundwa ili kuakisi michanganyiko tofauti ya ubora wa swali na jibu: (a) Pembejeo na jibu sahihi: swali la mwanafunzi na jibu la mkufunzi vyote vinafaa na vina manufaa kwa mwanafunzi wa lugha. (b) Swali lisilo sahihi lenye jibu sahihi: swali la mwanafunzi lina masuala ya kiisimu au ya kimawazo, lakini jibu la mkufunzi linatoa maelezo au marekebisho sahihi. (c) Swali sahihi lenye jibu lisilo sahihi: swali la mwanafunzi ni halali, lakini jibu lililotolewa si sahihi, linapotosha, au liko nje ya mawanda yaliyokusudiwa. Data ya SFT ya zamu nyingi na majibu yaliyochaguliwa kwa ajili ya DPO (majibu sahihi kwa maswali sahihi na yasiyo sahihi) yanazalishwa kwa kutumia Gemini-2.5-Pro. Majibu yaliyokataliwa (majibu yasiyo sahihi kwa maswali sahihi na yasiyo sahihi) yanazalishwa kwa kutumia matoleo madogo ya LLM za Llama-3 na Gemma-2. Mfano wa miundo ya data na muundo wa AFRILANGDICT na AFRILANGEDU umeonyeshwa katika Kielelezo 3.

## 3.3 Udhibiti wa Ubora wa Data

Uthibitishaji wa Kibinadamu Ili kuhakikisha ubora wa data, tumewafanya wazungumzaji asilia wathibitishe sampuli nasibu kwa kila lugha kwa kutumia vigezo vinne vya uamuzi ambavyo pia tutavitumia baadaye kwa tathmini ya LLM-kama-jaji. Kufuatia kazi za awali zinazotumia uthibitishaji wa kibinadamu kwa matokeo yanayozalishwa na LLM, tulichagua sampuli 100 nasibu (10% ya seti ya majaribio ya lugha) kama maelewano ya kivitendo kati ya mzigo wa uthibitishaji na imani katika ubora wa data (Chen na Shu, 2024). Kama inavyoweza kuonekana, alama ya uthibitishaji wa kibinadamu katika Kielelezo 4 inaonyesha ubora unaokubalika wa maandishi yaliyozalishwa.

Uchambuzi wa Athari Tunachambua sampuli zenye athari kutoka kwa data zoezi ya SFT kulingana na alama zao za athari (Pruthi et al., 2020). Uchambuzi wa athari hupima jinsi sampuli binafsi za mafunzo zinavyoathiri utabiri wa modeli kwenye seti fulani ya uthibitishaji, hivyo kutuwezesha kutambua mifano yenye manufaa na yenye madhara (Chhabra et al., 2024, 2025). Kwa kupanga sampuli kulingana na athari zake, ambapo alama chanya inaonyesha sampuli yenye manufaa, tunaweza kuweka kipaumbele data zenye athari kubwa kwa uboreshaji wa modeli na kupunguza athari za mifano yenye madhara, hivyo kuboresha ulinganifu wa jumla na ujumlishaji. Tulifanya uchambuzi wa athari kwenye seti yetu ya data ya SFT kwa kutumia modeli iliyoboreshwa ya Llama-3-8B-IT. Matokeo katika Sehemu ya 5.2 yanaonyesha kuwa sampuli zote zina alama chanya za athari, ikionyesha kwamba kila sampuli inachangia vyema utendaji wa modeli. Maelezo zaidi ya uchambuzi wa athari yametolewa katika Kiambatisho B.

p06-01.png

Kielelezo 4: Alama ya uthibitishaji wa binadamu (%): katika vigezo vinne vya uamuzi (maelezo katika Seh. 4.2), kutoka N = 100 sampuli.

## 4 Mpangilio wa Majaribio

## 4.1 AFRILANGTUTOR: Kufunza LLM

Tunaboresha LLM mbili za programu huria, Llama-3-8B na Gemma-3-12B, kwa kutumia SFT na DPO ili kuunda AFRILANGTUTOR. SFT hufunza modeli kwenye data yetu ya ufundishaji ya zamu nyingi. DPO huboresha zaidi modeli kwa kutumia data ya upendeleo wa jozi (yaani, majibu yaliyochaguliwa na yaliyokataliwa), ikihimiza modeli kutoa matokeo yanayopendelewa. Kumbuka kuwa tunatumia SFT na DPO kwa kujitegemea, na pia kwa mchanganyiko (yaani, SFT + DPO) ili kuelewa vyema jinsi kila dhana ya mafunzo inavyoathiri utendaji wa kazi inayofuata. Tunaboresha LLM kwa vigezo vya juu kadhaa vinavyobadilika na tunatoa maelezo ya ziada ya utekelezaji katika Kiambatisho H.

## 4.2 Vipimo vya Tathmini

Vipimo vya Tathmini vya Kiotomatiki Tunatumia vipimo vya jumla vya mwingiliano wa rejeleo visivyotegemea kikoa kama vile ChrF++ (Popović, 2017), BERTScore (Zhang et al., 2020), na ROUGE-L (Lin, 2004) kama vibadala vya kutathmini mshikamano na ufanano wa kibinadamu wa majibu ya mkufunzi wa AI (Liu et al., 2023).

LLM-kama-Jaji Kivitendo, ufundishaji wa lugha unahitaji zaidi ya ulinganifu kamili wa neno, kama inavyopimwa kwa kawaida na vipimo vya mwingiliano (k.m. BERTScore F1, ChrF++, na ROUGE-L). Mkufunzi anaweza kueleza dhana kwa kutumia usemi mbadala halali ambao haulingani na jibu rejea na vipimo vya kiotomatiki, hivyo, haviwezi kunasa ubora wa kialimu au manufaa ya kifundishaji. Kadri tathmini ya maandishi yanayozalishwa inavyozidi kuelekezwa kwenye mifumo ya LLM-kama-jaji badala ya kutegemea tu vipimo vya kiotomatiki (Kochmar et al., 2025), tunaripoti pia matokeo ya tathmini ya LLM-kama-jaji. Tunachagua GPT-5.2 kwa ajili ya LLM-kama-jaji kwa sababu modeli za familia ya GPT zinafanya vizuri zaidi kuliko LLM nyingine kwenye ubao wa viongozi wa AfroBench (Ojo et al., 2025). Tunakubali vigezo vitatu vya tathmini ya LLM-kama-jaji kutoka kwa Salamanca et al. (2026) na kuanzisha kigezo kipya, "Ukamilifu wa Kialimu," kilichoundwa mahsusi kwa tathmini ya ufundishaji wa lugha. Maelezo ya ziada yametolewa katika Kiambatisho C. Sasa tunatoa vigezo vya tathmini kwa jaji wa LLM:

Ulinganifu wa Maagizo ya Ufundishaji: Hakikisha kuwa modeli inatambua kwa usahihi nia mahususi ya kujifunza ya mtumiaji na inazingatia vizuizi vyote vinavyohusiana na kazi kama vile muundo, lugha lengwa, na kiwango cha ugumu. Inazuia mkufunzi kutoa taarifa zisizo na maana au kupuuza aina ya shughuli iliyoombwa na mwanafunzi.

Ukamilifu wa Kialimu: Tathmini kama jibu linatoa kifurushi kamili cha kujifunza, ikijumuisha maelezo ya wazi, mifano ya kimuktadha, na kiunzi cha kusaidia. Inatofautisha kati ya "jibu sahihi" rahisi na rasilimali ya elimu ya ubora wa juu inayomwongoza mwanafunzi kuelekea umahiri.

Usahihi wa Kiisimu na Kiutamaduni: Thibitisha kama lugha haina kasoro kisarufi na inaakisi uhalisi wa kitamaduni. Inahakikisha wanafunzi wanafundishwa undani, kama vile heshima za kijamii na misemo ya nahau, ambayo ni muhimu kwa mawasiliano ya ulimwengu halisi.

Mshikamano na Uasilia: Tathmini mtiririko wa kimantiki na utu wa kitaalamu wa mkufunzi, kuhakikisha maandishi yamepangwa, yanamhimiza mwanafunzi, na ni rahisi kufuatwa.

p07-01.png

Jedwali la 2: Upimaji wa seti ya majaribio ya zero-shot ya LLM kwa ufundishaji wa LRL. Matokeo ni matokeo ya asilimia yaliyokokotolewa wastani katika vigezo vinne vya uamuzi kama ilivyoelezwa katika Sehemu ya 4.2. Kumbuka kwamba Llama-3-8B na Gemma-3-12B hupata utendaji wa juu zaidi wa zero-shot, na kwa hivyo hutumika kupata modeli zetu za AFRILANGTUTOR baadaye.

## 5 LLM kwa Ufundishaji wa Lugha

## 5.1 Misingi ya Ulinganisho

Ili kutathmini jinsi LLM za kisasa zaidi zinavyofanya kazi kama wakufunzi wa LRL, tulipima LLM za hivi karibuni za lugha nyingi na programu huria, zikiwemo Gemma-2-2b-IT (Riviere et al., 2024), Gemma-3 (4B, 12B) (Kamath et al., 2025), Qwen3-4B (Yang et al., 2025), Llama-3 (1B, 3B, 8B) (Grattafiori et al., 2024), na Tiny-Aya-global-3.5B (Salamanca et al., 2026). Kwa kuongezea, tunatathmini LLM za hivi karibuni zinazolenga Afrika kama vile AfriqueLLM (Gemma-(4B,12B), Llama-8B, na Qwen-14B) (Yu et al., 2026). Modeli zote ni matoleo yaliyofanyiwa mafunzo ya maelekezo kwa ajili ya ulinganisho wa haki. Tulichagua LLM hizi ili kuwezesha ukokotoaji bora, kusaidia uwezo wa lugha nyingi, na kuhakikisha uzalishaji tena.

## 5.2 Upimaji, Matokeo, na Uchambuzi

Kwanza tunafanya udokezaji bila mfano kama kipimo, na kisha katika sehemu zinazofuata, tunalenga kuboresha LLM bora zaidi kwa SFT, DPO, na SFT + DPO ili kuunda modeli zetu za AFRILANGTUTOR. Kwa kutumia GPT-5.2 kama LLM-kama-jaji, tunawasilisha utendaji wa bila mfano katika Jedwali 2. Kama inavyoweza kuonekana, LM zinazozingatia Afrika zinafanya vibaya zaidi kuliko modeli za msingi, na hata dhidi ya LLM za ukubwa mdogo kama vile Llama-3.2-1B na Gemma-2-2B. Tunakisia hii inatokana na: 1) kikoa cha data za mafunzo, ambacho kinajumuisha msimbo, hisabati, na data sintetiki (Yu et al., 2026), na 2) wakati modeli za AfriqueLLM zinaoanishwa hasa na lugha za Afrika wakati wa mafunzo ya awali endelevu, kazi yetu inazingatia ujifunzaji wa lugha unaolenga wazungumzaji wa Kiingereza, na kusababisha kutolingana kwa kikoa. Kumbuka kuwa LLM za ukubwa mkubwa, kama vile Llama-3-8B na Gemma-3-12B, huwa na utendaji bora kuliko modeli zingine zenye idadi ndogo ya vigezo. Hivyo, tutazitumia hizi katika sehemu inayofuata kwa uboreshaji zaidi. Kwa kuvutia, miongoni mwa LLM ndogo, Gemma-2-2B ina utendaji bora kuliko modeli zenye vigezo vya juu kama vile Llama-3.2-3B, Qwen3-4B, na Tiny-Aya-global-3.5B. Tunakisia hii inaweza kuwa kutokana na mafunzo ya kina zaidi kwa Gemma-2-2B kwenye data ya lugha nyingi.

## 5.3 Kuboresha LLM kwa Ufundishaji wa Lugha

Ili kuboresha LLM kwa ufundishaji wa LRL, tunatathmini ufanisi wa mafunzo kupitia SFT, DPO, na mchanganyiko wake. Hapa tunawasilisha matokeo ya ChrF++ na LLM-kama-jaji (GPT-5.2) katika Jedwali 3. Matokeo ya BERTScore na ROUGE-L kama vipimo vya tathmini yameahirishwa hadi Kiambatisho J kutokana na vikwazo vya nafasi. Tunatoa uondoaji vipengele wa ziada wenye vigezo tofauti vya uboreshaji, vibadala vya majibu yaliyokataliwa vya DPO, na athari za matokeo ya uboreshaji wa uzani kamili na unaotegemea LoRA katika Kiambatisho E. Kutokana na matokeo yaliyopatikana katika Jedwali la 3, tunaweza kubaini yafuatayo:

LLM za Msingi dhidi ya SFT. SFT inaleta mruko mkubwa wa utendaji katika lugha zote 10. Kwa mfano, katika Gemma-3-12B-IT, wastani wa msingi wa 26.82 unaruka hadi 33.97. Hii inaonyesha kwamba ingawa modeli zilizoboreshwa kwa maelekezo zina uwezo wa kati ya lugha, zinakabiliwa na pengo la rasilimali chache ambalo ulinganifu wa jumla hauwezi kuliziba. SFT ikiwa na data ya mazungumzo ya zamu nyingi hufanya kama hatua muhimu ya urekebishaji wa kikoa, ikifundisha modeli undani mahususi wa kimuundo na mtindo wa ufundishaji unaohitajika kwa lugha hizi.

p08-01.png

Jedwali la 3: Matokeo ya tathmini ya AFRILANGTUTOR kwa kutumia ChrF++ kama kipimo cha tathmini cha kiotomatiki. Matokeo ya LLM-kama-jaji yanakokotoa wastani katika vigezo vinne vya uamuzi huku GPT-5.2 ikiwa jaji.

p08-02.png

Kielelezo cha 5: Utendaji wa LLM zetu za AFRILANGTUTOR (Llama-3-8B-IT na Gemma-3-12B-IT baada ya uboreshaji wa SFT + DPO) katika aina tofauti za maswali katika seti yetu ya majaribio ya kiwango cha AFRILANGEDU.

SFT dhidi ya DPO dhidi ya SFT + DPO. DPO ya kawaida (bila awamu ya awali ya SFT) mara nyingi hufanya vibaya ikilinganishwa na SFT pekee. DPO kimsingi ni mbinu ya ulinganifu wa upendeleo, na si zana ya upataji wa maarifa. Inapotumiwa moja kwa moja kwenye msingi ambao hauna msingi thabiti wa kutosha wa lugha mahususi, modeli hushindwa kutofautisha majibu bora kwa sababu ubora wake wa msingi wa uzalishaji tayari uko chini. Hii inathibitisha kwamba kwa ufundishaji wa lugha yenye rasilimali chache, SFT ni hatua muhimu ya mafunzo ya lazima kwa ajili ya kujifunza mapendeleo kwa maana. Kwa utendaji uliokokotolewa wastani katika lugha baada ya SFT + DPO, Llama-3-8B inaifanya vizuri zaidi Gemma-3-12B katika aina mbalimbali za maswali huku modeli zote mbili zikionyesha utendaji sawa kwenye maswali ya kujaza nafasi, na chaguo-nyingi, kama inavyoonyeshwa kwenye Kielelezo 5. Aidha, kwa utendaji uliokokotolewa wastani katika aina zote za sampuli za maswali (Jedwali 2) modeli zote mbili zinafikia matokeo sawa.

## 6 Hitimisho

Makala haya yaliwasilisha mfumo kamili wa kuboresha uwezo wa ufundishaji wa LLM katika lugha za Afrika zenye rasilimali chache. Tulianzisha AFRILANGDICT, seti ya data ya kamusi ya matumizi mbalimbali ya 194.7K inayoshughulikia lugha 10 za Afrika; AFRILANGEDU, seti ya data ya mafunzo ya lugha ya zamu nyingi ya sintetiki ya 78.9K kwa ajili ya SFT na DPO iliyozalishwa kwa kutumia AFRILANGDICT kama data ya mbegu; na AFRILANGTUTOR, LLM za lugha nyingi zilizoboreshwa kutoka Llama-3-8B na Gemma-3-12B kwenye AFRILANGEDU. Kwa kutumia tathmini za kina zilizo na vipimo vya kiotomatiki kama vile ChrF++ na ROUGE-L, pamoja na GPT-5.2 kama LLM-kama-jaji, tulionyesha kuwa LLM za AFRILANGTUTOR zinafikia utendaji wa hali ya juu ikilinganishwa na modeli za msingi na LLM nyingine za programu huria. Modeli za AfriLangTutor zinaweza kutumika na kuunganishwa katika majukwaa ya mafunzo ya lugha.

## Mapungufu

Kazi hii ina vikwazo, na inaweza kupanuliwa zaidi katika vipimo vifuatavyo.

Uzalishaji wa data kwa LLM nyingi Ingawa tunachunguza lugha kumi zenye rasilimali chache katika kazi hii, kuna nyingine kadhaa ambazo pia zinastahili kuchunguzwa na kuchambuliwa katika muktadha huu. Zaidi ya hayo, ingawa mkondo wetu wa kiotomatiki wa seti ya data huunda sampuli za mafunzo za lugha nyingi, za zamu nyingi za ubora wa juu kwa kutumia data ya mbegu ya kamusi, unaweza kuboreshwa zaidi kwa kutumia LLM za kisasa za lugha nyingi na ufafanuzi wa kina wa kibinadamu. Aidha, ingawa mbinu yetu inasaidia LLM kuboreka kama wakufunzi wa LRL kwa Kiingereza, mkondo huo umezuiwa kwa mipangilio ya uzalishaji inayotegemea kamusi. Tunaahirisha uchunguzi wa vikwazo hivi kwa kazi ya baadaye.

Lugha ya kufundishia Kwa kuwa hali ya sasa ya juu katika modeli kubwa za lugha inalenga hasa Kiingereza, maendeleo mengi na rasilimali za kielimu pia hutolewa kwa wingi katika Kiingereza (Chu et al., 2025; Seo et al., 2025; Navas Bonilla et al., 2025). Kwa hiyo, katika kazi hii, tulitumia Kiingereza kama lugha ya kufundishia wakati wa kuzalisha rasilimali za elimu kwa lugha zenye rasilimali chache. Modeli yetu inakusudiwa kwa wazungumzaji wa Kiingereza ambao wanataka kuchunguza lugha na tamaduni mpya za kiwango cha mwanzo. Kama hatua inayofuata, tunapanga kuzalisha rasilimali hizi za elimu moja kwa moja katika lugha lengwa zenye rasilimali chache na kutathmini ubora wa matokeo ya LLM. Kwa muda mrefu zaidi, tunalenga kuchunguza mafunzo ya modeli za ufundishaji za lugha nyingi zilizoundwa kwa mazingira ya lugha zenye rasilimali chache.

Kuendeleza ufundishaji wa lugha Ingawa wazungumzaji asilia wa lugha za Afrika zinazolengwa wana uwezo mkubwa wa mawasiliano, upatikanaji wa elimu ya juu ya lugha, ikiwa ni pamoja na tathmini sanifu za ustadi wa lugha na mafundisho rasmi, bado ni mdogo. Rasilimali zilizotengenezwa katika kazi hii, kama vile AfriLangEdu, hutoa msingi wa kushughulikia pengo hili. Kazi ya baadaye inaweza kujenga juu ya rasilimali hizi kwa kuzalisha data za kisasa zaidi za lugha, kujumuisha ufafanuzi unaoongozwa na wataalam, na kuendeleza modeli za hali ya juu za lugha nyingi na za modi nyingi zilizoundwa kwa ajili ya ufundishaji na tathmini ya lugha ya kiwango cha juu.

Tathmini zaidi ya majaribio ya ndani Seti nyingi za data za tathmini zilizopo kwa lugha zinazolengwa huzingatia mwingiliano usiotegemea mazungumzo na ujuzi kama vile hoja za kisayansi au hisabati, ambazo haziendani na malengo ya kazi hii. Hakuna seti ya data ya majaribio inayohusiana na ujifunzaji wa lugha inayopatikana kwa modeli za AfriLangTutor. Zaidi ya hayo, vigezo vingi hivi havijaundwa kwa ajili ya kazi zalishi bali kwa kazi za kawaida kama vile uainishaji na tafsiri. Tathmini AfriLangTutor kwa kazi nyingine zisizo za ufundishaji lugha, ambazo zinaweza kuchunguzwa baadaye.

## Taarifa ya Maadili

Kazi hii inalenga kusaidia ujifunzaji wa lugha na ufikiaji kwa lugha zenye rasilimali chache ambazo hazijawakilishwa vya kutosha katika utafiti wa NLP. Seti ya data ya AFRILANGDICT imetokana na maingizo mbalimbali ya kamusi yanayopatikana kwa umma, ikihakikisha hakuna data ya kibinafsi au nyeti iliyojumuishwa. Ingawa uzalishaji wa kiotomatiki wa seti ya data ya mazungumzo ya AFRILANGEDU unaruhusu uundaji wa rasilimali kwa kiwango kikubwa, tunatambua hatari ya asili ya modeli kubwa za lugha kuanzisha makosa ya kisarufi, halusinesheni, au makosa ya kitamaduni, hasa katika mazingira yenye rasilimali chache. Ili kupunguza hili, tulifanya tathmini ya mikono kwa sampuli nasibu na wazungumzaji asilia ili kuthibitisha ubora na ufaafu wa mazungumzo ya kielimu yaliyozalishwa. Seti za data zitakazotokana na modeli za AFRILANGTUTOR zitatolewa kwa umma chini ya leseni huria ili kukuza uwazi na ufikiaji sawa. Tunawahimiza watumiaji wa baadaye kuzingatia undani wa kiisimu wa kienyeji wanapotumia modeli hizi katika mazingira halisi ya kielimu.

## Maelezo

1 https://cloud.google.com/vision/docs/ocr.

2 https://pypi.org/project/PyPDF2/.

3 https://dictionary.abyssinica.com/.

4 https://www.igboguide.org/HT-vocabulary.htm.

5 https://github.com/hiyouga/LlamaFactory

## Marejeo

Norita Ahmad, San Murugesan, Nir Kshetri, George Hurlburt, and Sorel Reisman. 2023. Generative artificial intelligence and the education sector. Computer, 56(6):72–76.

Md Mahfuz Ibn Alam, Sina Ahmadi, and Antonios Anastasopoulos. 2024. A morphologically-aware dictionary-based data augmentation technique for machine translation of under-represented languages. Preprint, arXiv:2402.01939.

Tatiana Anikina, Jan Cegin, Jakub Simko, and Simon Ostermann. 2025. A rigorous evaluation of LLM data generation strategies for low-resource languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 8282–8303, Suzhou, China. Association for Computational Linguistics.

Hadi Askari, Shivanshu Gupta, Fei Wang, Anshuman Chhabra, and Muhao Chen. 2025. Layerif: Estimating layer quality for large language models using influence functions. In Advances in Neural Information Processing Systems, volume 38, Main Conference, pages 125841–125868. Curran Associates, Inc.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi Baljekar, Xavier Garcia, Wolfgang Macherey, Theresa Breiner, Vera Axelrod, Jason Riesa, Yuan Cao, Mia Xu Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, and 5 others. 2022. Building machine translation systems for the next thousand languages. Preprint, arXiv:2205.03983.

Rui Cao, Yihao Wang, Ling Gao, and Meng Yang. 2023. Dictprompt: Comprehensive dictionary-integrated prompt tuning for pre-trained language model. Knowledge-Based Systems, 273:110605.

Canyu Chen and Kai Shu. 2024. Can LLM-Generated Misinformation Be Detected? In The Twelfth International Conference on Learning Representations.

Maximillian Chen, Ruoxi Sun, Tomas Pfister, and Sercan O Arik. 2025. Learning to clarify: Multi-turn conversations with action-based contrastive self-training. In The Thirteenth International Conference on Learning Representations.

Anshuman Chhabra, Bo Li, Jian Chen, Prasant Mohapatra, and Hongfu Liu. 2025. Outlier Gradient Analysis: Efficiently Identifying Detrimental Training Samples for Deep Learning Models. In International Conference on Machine Learning.

Anshuman Chhabra, Peizhao Li, Prasant Mohapatra, and Hongfu Liu. 2024. What Data Benefits My Classifier? Enhancing Model Performance and Interpretability through Influence-Based Data Selection. In International Conference on Learning Representations.

Zhendong Chu, Shen Wang, Jian Xie, Tinghui Zhu, Yibo Yan, Jingheng Ye, Aoxiao Zhong, Xuming Hu, Jing Liang, Philip S. Yu, and Qingsong Wen. 2025. LLM agents for education: Advances and applications. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 13782–13810, Suzhou, China. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Ona de Gibert, Joseph Attieh, Teemu Vahtola, Mikko Aulamo, Zihao Li, Raúl Vázquez, Tiancheng Hu, and Jörg Tiedemann. 2025. Scaling low-resource MT via synthetic data generation with LLMs. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27674–27692, Suzhou, China. Association for Computational Linguistics.

David Dinucu-Jianu, Jakub Macina, Nico Daheim, Ido Hakimi, Iryna Gurevych, and Mrinmaya Sachan. 2025. From problem-solving to teaching problem-solving: Aligning LLMs with pedagogy using reinforcement learning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 272–292, Suzhou, China. Association for Computational Linguistics.

Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yi Dai, Jiawei Sun, Meng Wang, and Haofen Wang. 2024. Retrieval-augmented generation for large language models: A survey. Preprint, arXiv:2312.10997.

Felix Gaschi, Patricio Cerda, Parisa Rastin, and Yannick Toussaint. 2023. Exploring the relationship between alignment and cross-lingual transfer in multilingual transformers. In Findings of the Association for Computational Linguistics: ACL 2023, pages 3020–3042, Toronto, Canada. Association for Computational Linguistics.

Satyam Goyal and Soham Dan. 2025. Iolbench: Benchmarking llms on linguistic reasoning. arXiv preprint arXiv:2501.04249.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Joseph Marvin Imperial, Abdullah Barayan, Regina Stodden, Rodrigo Wilkens, Ricardo Muñoz Sánchez, Lingyun Gao, Melissa Torgbi, Dawn Knight, Gail Forey, Reka R. Jablonkai, Ekaterina Kochmar, Robert Joshua Reynolds, Eugénio Ribeiro, Horacio Saggion, Elena Volodina, Sowmya Vajjala, Thomas François, Fernando Alva-Manchego, and Harish Tayyar Madabushi. 2025. UniversalCEFR: Enabling open multilingual research on language proficiency assessment. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 9703–9755, Suzhou, China. Association for Computational Linguistics.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, and 1 others. 2025. Gemma 3 technical report.

Fatih Karataş, Faramarz Yaşar Abedi, Filiz Ozek Gunyel, Derya Karadeniz, and Yasemin Kuzgun. 2024. Incorporating ai in foreign language education: An investigation into chatgpt's effect on foreign language learners. Education and Information Technologies, 29(15):19343–19366.

Ekaterina Kochmar, Kaushal Maurya, Kseniia Petukhova, KV Aditya Srivatsa, Anaïs Tack, and Justin Vasselli. 2025. Findings of the BEA 2025 shared task on pedagogical ability assessment of AI-powered tutors. In Proceedings of the 20th Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2025), pages 1011–1033, Vienna, Austria. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. In Advances in Neural Information Processing Systems, volume 36, pages 67284–67296. Curran Associates, Inc.

Jiawei Li, Yang Gao, Yizhe Yang, Yu Bai, Xiaofeng Zhou, Yinghao Li, Huashan Sun, Yuhang Liu, Xingpeng Si, Yuhao Ye, Yixiao Wu, Yiguan Lin, Bin Xu, Bowen Ren, Chong Feng, and Heyan Huang. 2025. Fundamental capabilities and applications of large language models: A survey. ACM Comput. Surv., 58(2).

Yubo Li, Xiaobin Shen, Xinyu Yao, Xueying Ding, Yidi Miao, Ramayya Krishnan, and Rema Padman. 2026. Beyond single-turn: A survey on multi-turn interactions with large language models. Preprint, arXiv:2504.04717.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Rongyan Liu, Xiande Chen, and Yunfeng Xu. 2025. Beyond replacement: How large language models influence dictionary usage patterns among chinese english learners. International Journal of Lexicography.

Xiaofan Liu and Baichang Zhong. 2025. Integrating generative artificial intelligence into student learning: A systematic review from a tpack perspective. Educational Research Review, 49:100741.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511–2522, Singapore. Association for Computational Linguistics.

Lin Long, Rui Wang, Ruixuan Xiao, Junbo Zhao, Xiao Ding, Gang Chen, and Haobo Wang. 2024. On LLMs-driven synthetic data generation, curation, and evaluation: A survey. In Findings of the Association for Computational Linguistics: ACL 2024, pages 11065–11082, Bangkok, Thailand. Association for Computational Linguistics.

Hongyuan Lu, Haoran Yang, Haoyang Huang, Dongdong Zhang, Wai Lam, and Furu Wei. 2024. Chainof-dictionary prompting elicits translation in large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 958–976, Miami, Florida, USA. Association for Computational Linguistics.

Boning Lyu, Chun Lai, and Jianing Guo. 2025. Effectiveness of chatbots in improving language learning: A meta-analysis of comparative studies. International Journal of Applied Linguistics, 35(2):834–851.

Subhankar Maity and Manob Jyoti Saikia. 2025. Large Language Models in Healthcare and Medical Applications: A Review. Bioengineering, 12(6):631.

Nestor Maslej, Loredana Fattorini, Raymond Perrault, Yolanda Gil, Vanessa Parli, Njenga Kariuki, Emily Capstick, Anka Reuel, Erik Brynjolfsson, John Etchemendy, Katrina Ligett, Terah Lyons, James Manyika, Juan Carlos Niebles, Yoav Shoham, Russell Wald, Toby Walsh, Armin Hamrah, Lapo Santarlasci, and 4 others. 2025. Artificial intelligence index report 2025. Preprint, arXiv:2504.07139.

S. Mokoena and S. Seeletse. 2025. Ai and the digital divide in education: Adoption in the global south. Frontiers in Computer Science.

Niklas Muennighoff, Alexander M. Rush, Boaz Barak, Teven Le Scao, Aleksandra Piktus, Nouamane Tazi, Sampo Pyysalo, Thomas Wolf, and Colin Raffel. 2025. Scaling data-constrained language models. Preprint, arXiv:2305.16264.

Carmen del Rosario Navas Bonilla, Luis Miguel Viñan Carrasco, Jhoanna Carolina Gaibor Pupiales, and Daniel Eduardo Murillo Noriega. 2025. The future of education: A systematic literature review of self-directed learning with ai. Future Internet, 17(8).

Sebastian Nordhoff and Harald Hammarström. 2011. Glottolog/langdoc: Defining dialects, languages, and language families as collections of resources. In First International Workshop on Linked Science 2011-In conjunction with the International Semantic Web Conference (ISWC 2011).

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Piyush Pant. 2025. Improving llm safety and helpfulness using sft and dpo: A study on opt-350m. Preprint, arXiv:2509.09055.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Garima Pruthi, Frederick Liu, Mukund Sundararajan, and Satyen Kale. 2020. Estimating training data influence by tracing gradient descent. Preprint, arXiv:2002.08484.

Julita JP Pucinskaite and Ruslan Mitkov. 2025. Evaluating the LLM and NMT models in translating low-resourced languages. In Proceedings of the First Workshop on Comparative Performance Evaluation: From Rules to Language Models, pages 123–133, Varna, Bulgaria. INCOMA Ltd., Shoumen, Bulgaria.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Christopher D Manning, Stefano Ermon, and Chelsea Finn. 2023. Direct preference optimization: Your language model is secretly a reward model. Advances in neural information processing systems, 36:53728–53741.

Hossein A. Rahmani, Varsha Ramineni, Emine Yilmaz, Nick Craswell, and Bhaskar Mitra. 2025. Towards understanding bias in synthetic data for evaluation. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 5166–5170, New York, NY, USA. Association for Computing Machinery.

Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, Johan Ferret, Peter Liu, Pouya Tafti, Abe Friesen, Michelle Casbon, Sabela Ramos, Ravin Kumar, Charline Le Lan, Sammy Jerome, Anton Tsitsulin, and 178 others. 2024. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025a. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025b. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, and 7 others. 2026. Tiny aya: Bridging scale and multilingual depth. Preprint, arXiv:2603.11510.

Hyein Seo, Taewook Hwang, Jeesu Jung, Hyeonseok Kang, Hyuk Namgoong, Yohan Lee, and Sangkeun Jung. 2025. Large language models as evaluators in education: Verification of feedback consistency and accuracy. Applied Sciences, 15(2).

Rakshith S Srinivasa, Zora Che, Chen Bo Calvin Zhang, Diego Mares, Ernesto Hernandez, Jayeon Park, Dean Lee, Guillermo Mangialardi, Charmaine Ng, EdYeremai Hernandez Cardona, Anisha Gunjal, Yunzhong He, Bing Liu, and Chen Xing. 2025. Tutorbench: A benchmark to assess tutoring capabilities of large language models. Preprint, arXiv:2510.02663.

Yan Tao, Olga Viberg, Ryan S. Baker, and René F. Kizilcec. 2024. Cultural bias and cultural alignment of large language models. PNAS Nexus, 3(9).

Dmytro Vitel and Anshuman Chhabra. 2026. First is Not Really Better Than Last: Evaluating Layer Choice and Aggregation Strategies in Language Model Data Influence Estimation. In International Conference on Learning Representations.

Hanyi Xu, Wensheng Gan, Zhenlian Qi, Jiayang Wu, and Philip S. Yu. 2024. Large language models for education: A survey. Preprint, arXiv:2405.13001.

LiQing Xu, Qiwei Li, Tianshuo Peng, Zuchao Li, Hai Zhao, and Ping Wang. 2025. Can large language models be good language teachers? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 23957–23971, Suzhou, China. Association for Computational Linguistics.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jingheng Ye, Shen Wang, Deqing Zou, Yibo Yan, Kun Wang, Hai-Tao Zheng, Ruitong Liu, Zenglin Xu, Irwin King, Philip S. Yu, and Qingsong Wen. 2025. Position: LLMs can be good tutors in English education. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 17516–17535, Suzhou, China. Association for Computational Linguistics.

Yongjing Yin, Jiali Zeng, Yafu Li, Fandong Meng, and Yue Zhang. 2024. LexMatcher: Dictionary-centric data curation for LLM-based machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 14767–14779, Miami, Florida, USA. Association for Computational Linguistics.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2024. LexC-gen: Generating data for extremely low-resource languages with large language models and bilingual lexicons. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13990–14009, Miami, Florida, USA. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages. Preprint, arXiv:2601.06395.

Chen Zhang, Xiao Liu, Jiuheng Lin, and Yansong Feng. 2024. Teaching large language models an unseen language on the fly. In Findings of the Association for Computational Linguistics: ACL 2024, pages 8783–8800, Bangkok, Thailand. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. Bertscore: Evaluating text generation with bert. In International Conference on Learning Representations.

## Kiambatisho

## A Violezo vya Uzalishaji wa Data

Hapa chini kuna mifano ya kuzalisha violezo vyenye maelezo. Tunazalisha angalau zamu 3 kamili (3 kutoka kwa mwanafunzi wa lugha na majibu ya mkufunzi).

1. Maswali na Majibu ya Moja kwa Moja: Maelezo rahisi ya mwanafunzi–mkufunzi ya maana ya neno (kishazi au sentensi).

2. Jaribio (Chaguo Nyingi): mwanafunzi wa lugha na mkufunzi wanawasiliana katika mazungumzo ya maswali na majibu.

3. Jaza Pengo: Sentensi ya kimuktadha yenye neno lililokosekana.

4. Uigizaji dhima / Matumizi ya Kimuktadha: Uigaji wa salamu, shule, au mazungumzo.

5. Usahihishaji wa Makosa / Udokezi: Mwanafunzi anauliza, na mkufunzi anasahihisha kutoelewa kwa mwanafunzi.

6. Uundaji wa Sentensi: Mwanafunzi wa lugha (mwanafunzi) anamwomba mkufunzi kuunda sentensi, na mkufunzi anaunda sentensi kamili akitumia neno hilo.

7. Mazoezi ya Tafsiri: Ukaguzi wa tafsiri ya mbele na ya nyuma.

8. Tahajia na Matamshi: Transliteresheni ya lugha au mazoezi ya tahajia ya kifonetiki na usahihishaji wa tahajia.

9. Ujumuishaji wa Dokezo la Kiutamaduni: Ufafanuzi wa umuhimu wa kitamaduni au wa kimuktadha.

10. Ufafanuzi wa Sarufi: Mwanafunzi anauliza kuhusu kanuni ya sarufi inayohusisha neno lengwa, na mkufunzi anatoa ufafanuzi wazi na rahisi pamoja na mifano.

Kwa mafunzo ya DPO, kwa kuongeza vipengele vilivyochaguliwa na vilivyokataliwa kutoka kwenye data, kuwezesha modeli kujifunza mitindo ya kujibu katika hali mbalimbali za mifano hasi kutoka kwa mitazamo ya mwanafunzi wa lugha (mwanafunzi) na mwalimu wa lugha (mkufunzi). Baadhi ya mifano ya hali kama hizo kwa mazingira ya DPO imewasilishwa hapa chini:

1. Tahajia Mbovu / Makosa ya Uchapaji: Mwanafunzi anajaribu kuuliza kuhusu neno lengwa lakini anafanya kosa kubwa la tahajia (k.m., kubadilishana herufi, kuacha irabu, au kutumia tahajia ya kifonetiki).

2. Isiyoeleweka / Yenye Utata: Mwanafunzi anatoa muktadha usiotosha au haeleweki kuhusu nia yake (k.m., kuandika neno tu au kuuliza "Vipi kuhusu hili?" bila kutaja lengwa).

3. Isiyohusika / Mchanganyiko wa Muktadha: Mwanafunzi anachanganya swali la kujifunza lugha na mada isiyohusiana (k.m., msimbo wa Python, utabiri wa hali ya hewa, au maarifa ya jumla).

4. Dhana Isiyo Sahihi Kwa Ukweli: Mwanafunzi anauliza swali kulingana na dhana potofu iliyotajwa kwa ujasiri (k.m., "Kwa kuwa [WORD] inamaanisha [WRONG_MEANING], naweza kuitumia kuelezea mto?").

5. Nje ya Upeo / Isiyo na Maana: Mwanafunzi anauliza matumizi yasiyofaa (k.m., jinsi ya kutumia [NENO] kama tusi) au anauliza maswali yasiyowezekana kuhusu maneno ya kufikirika (k.m., "Kitenzi hiki ni rangi gani?").

## B Uchambuzi wa Athari

Tunatumia TraceIn (Pruthi et al., 2020) kama kazi ya athari kwa ajili ya kuhesabu alama ya athari kati ya sampuli za mafunzo na uthibitishaji, hivyo kuhakikisha ufanisi wa kikokotozi (Askari et al., 2025; Vitel and Chhabra, 2026). Acha, LLM iliyorekebishwa kwa undani ikiwa na vigezo θ<sub>L</sub>. Alama ya ushawishi kati ya sampuli ya mafunzo x<sup>t</sup><sub>i</sub> na sampuli ya uthibitishaji x<sup>v</sup><sub>j</sub> inaweza kufafanuliwa kama:

p14-01.png

ambapo ℓ(·, θ<sub>L</sub>) ni hasara ya msalaba-entropi.

Hapa, alama chanya ya ushawishi inaonyesha kwamba x<sup>t</sup><sub>i</sub> inapunguza hasara kwenye x<sup>v</sup><sub>j</sub>, ikipendekeza athari yenye manufaa, huku alama hasi ikionyesha ushawishi wenye madhara. Katika majaribio yetu, tuligundua kwamba sampuli nyingi za mafunzo zina ushawishi chanya. Kielelezo 6 kinaonyesha usambazaji wa alama za wastani za ushawishi za sampuli za mafunzo kwenye seti ya uthibitishaji, kikionyesha kwamba sampuli nyingi za mafunzo zinachangia kwa manufaa.

p14-02.png

Kielelezo 6: Usambazaji wa wastani wa alama za ushawishi za sampuli za mafunzo za SFT.

## C Violezo vya Ingizo vya Jaji wa LLM

Jedwali 4 ni kiolezo kamili cha ingizo kwa tathmini ya LLM-kama-jaji katika vigezo vinne vya tathmini (ulinganifu wa kielimu, ukamilifu wa kialimu, usahihi wa kiisimu na kiutamaduni, na mshikamano na uasilia).

## D Upatanifu wa Hukumu kati ya Binadamu na LLM

Kielelezo cha 7 kinaonyesha ulinganisho wa alama za tathmini za Binadamu (wazungumzaji asilia) na LLM (GPT-5.2) katika lugha kumi za Afrika kwa kutumia vipimo vinne vya tathmini kwenye sampuli 100. Ulinganisho wa alama unaonyesha tofauti kubwa kati ya tathmini inayotegemea Binadamu na inayotegemea LLM katika lugha zote. Watathmini binadamu mara kwa mara wanatoa alama za juu kuliko LLM katika vipimo vingi vya tathmini, hasa katika Ufanisi wa Kialimu na Usahihi wa Kiisimu, ikidokeza kwamba LLM inaweza kukadiria chini ubora wa kialimu na undani wa kitamaduni-kiisimu katika majibu ya kielimu ya lugha nyingi. Kinyume chake, pengo kati ya tathmini za Binadamu na LLM ni dogo kwa kulinganisha kwa Mshikamano na Uasilia, ikionyesha upatanifu imara zaidi kwenye vipengele vinavyohusiana na ufasaha. Tofauti mahususi za lugha pia zinaonekana, ambapo lugha kama vile Kiamhari (amh), Kisomali (som), na Kioromo (orm) zinapata alama za juu kiasi za Binadamu katika vipimo vyote, huku lugha kama vile Kiyoruba (yor) na Kizulu (zul) zikionyesha tofauti zaidi kati ya tathmini za Binadamu na LLM. Kwa ujumla, matokeo yanaangazia uwezo na vikwazo vya tathmini ya kiotomatiki inayotegemea LLM kwa lugha zenye utofauti wa kitamaduni.

## E Matokeo ya Ziada ya Uondoaji Vipengele

Jedwali la 5 linaonyesha matokeo ya ziada ya ChrF++ kutoka kwa mipangilio tofauti ya uboreshaji.

LoRA dhidi ya SFT Kamili SFT Kamili (28.93) inazidi kidogo SFT kwa kutumia LoRA (28.48) katika majaribio ya Llama-3. Ingawa LoRA ni bora kwa vigezo na inazuia kusahau kwa ghafla, SFT Kamili inaruhusu modeli kupitia mabadiliko makubwa zaidi ya kiwakilishi. Katika hali zenye rasilimali chache ambapo modeli inahitaji kujifunza hati mpya au mofolojia changamano, viwango vya ziada vya uhuru katika SFT kamili vinatoa faida ndogo lakini thabiti.

DPO dhidi ya Self-DPO Self-DPO (ambapo jibu lililokataliwa linatoka kwa modeli yenyewe) linafanya vibaya zaidi ikilinganishwa na kutumia modeli ya nje iliyokataliwa. Kwa Llama + SFT, DPO<sup>2</sup> (lililokataliwa linatoka kwa Gemma-2-2b-it) ni bora zaidi kuliko matokeo kutoka kwa self DPO. Hii inapendekeza kwamba katika miktadha yenye rasilimali chache, "kujikosoa" kunazuiliwa na ukosefu wa maarifa wa modeli yenyewe. Kutumia seti mbalimbali za majibu yaliyokataliwa kutoka kwa LLM nyingine (kama Gemma-2-2b) kunatoa ishara wazi zaidi ya utofautishaji, kusaidia modeli kutambua na kuepuka aina pana zaidi ya makosa ya kilugha.

## F Maelezo ya Matokeo ya Kigezo kutoka kwa Tathmini ya LLM-kama-jaji

Jedwali la 6 linaonyesha matokeo ya kigezo kutoka kwa Tathmini ya LLM-kama-jaji. Matokeo ya kurekebisha viwango ya rubriki yamebadilishwa kuwa asilimia kutoka 100 ili kurahisisha uelewa.

## Maelezo ya Matokeo ya Kigezo G (ukadiriaji)

Jedwali la 7 linaonyesha maelezo ya matokeo ya ukadiriaji wa jaji wa LLM katika LLM zilizopimwa.

## H Maelezo ya Vigezo vya Juu vya Uboreshaji

Tunaboresha LLM kwa vigezo tofauti vya uboreshaji, chaguo-msingi (β 0.1, ukubwa wa kundi 1, epoka 3) na chaguo-msingi (β 0.1, ukubwa wa kundi 1, epoka 3) na maalum (β = 0.5, ukubwa wa kundi 4, epoka 10) kutoka kwa mfumo wa uboreshaji wa LLM wa LlamaFactory. Pia tunafanya uboreshaji kamili na uboreshaji kwa mipangilio ya LoRA. β ni kigezo cha kawaida cha beta kinachotumika kwa DPO (Rafailov et al., 2023). Tulichunguza athari za vigezo vya mafunzo kama vile beta, ukubwa wa kundi, na idadi ya epoka katika kazi yetu.

p15-01.png

Jedwali la 4: Maelezo ya ingizo la tathmini ya LLM-kama-jaji.

Athari za Vigezo vya Uboreshaji. Thamani za juu za vigezo mara kwa mara hushinda chaguo-msingi. Ulinganishaji wa rasilimali chache ni nyeti kwa vigezo vya juu vya uboreshaji. Ubora wa vigezo vya juu unapendekeza kwamba mafunzo makali zaidi ni muhimu ili kushinda hasara kubwa inayohusishwa na data ya lugha isiyojulikana. Kigezo cha chini, kama vile β (0.1), huenda kinasababisha modeli kutofautiana haraka sana au kushindwa kujifunza ishara ya upendeleo kwa ufanisi. Maelezo ya uondoaji vipengele wa vigezo na matokeo yako katika Kiambatisho E. Hata hivyo, kigezo chenye uboreshaji kamili ni ghali sana kimahesabu.

p16-01.png

Kielelezo 7: Alama ya upatanifu wa hukumu ya Binadamu dhidi ya LLM (GPT-5.2) (%) katika vigezo vinne vya hukumu, lugha 10 zilizolengwa, kutoka kwa sampuli N = 100 katika seti ya majaribio.

Jedwali 5: Matokeo ya ChrF++ yenye mipangilio tofauti. Kwa jaribio la DPO, jibu lililochaguliwa linatoka kwa Gemini 2.5 pro na jibu lililokataliwa linazalishwa kutoka kwa Llama-3.1-8B-Instruct<sup>1</sup>, Gemma-2-2b-it<sup>2</sup>, na DPO binafsi (jibu lililokataliwa la DPO linazalishwa kutoka kwa Llama-3-8B-IT yenyewe). Param<sup>1</sup> = β 0.1, ukubwa wa kundi 1, epoka 3, na Param<sup>2</sup> = β 0.5, ukubwa wa kundi 4, epoka 10. SFT inatumia LORA, na FULL SFT ni uboreshaji kamili.

p16-02.png

## I Matokeo ya Ziada Katika Aina Mbalimbali za Mazungumzo

Jedwali 8 linaonyesha matokeo katika aina za mazungumzo.

## J Matokeo ya Ziada ya Kipimo cha Tathmini ya Kiotomatiki

Jedwali 9 linaonyesha matokeo kutoka kwa vipimo vya tathmini ya kiotomatiki (BERTScore, ChrF++, na ROUGE-L).

Jedwali 6: Matokeo ya kina ya Jaji wa LLM kutoka GPT 5.2. Matokeo ni vigezo vya Rubric vya hukumu ya LLM vilivyobadilishwa hadi 100%. Maelezo ya violezo vya maelekezo yapo katika Kiambatisho C.

p17-01.png

Jedwali la 7: Matokeo ya Ukadiriaji wa Jaji wa LLM kwa Lugha na LLM. Madarasa ya ukadiriaji yako katika Rubric katika vigezo vinne vya kuhukumu (1. Alama ya Ulinganifu wa Maagizo, 2. Alama ya Ukamilifu wa Kialimu, 3. Alama ya Usahihi wa Kiisimu na Kiutamaduni, na 4. Alama ya Uwiano na Uasilia), na thamani za ukadiriaji ni ama 1, 3, 5, au 7. Wastani wa lugha husika pia unawasilishwa mwishoni mwa kila LLM (chini ya mstari wa vitone).

p18-01.png

Jedwali la 8: Matokeo katika Aina za Mazungumzo kutoka kwa modeli yetu bora: Llama-3-8B + SFT + DPO na Gemma3-12B + SFT + DPO.

p19-01.png

Jedwali la 9: Matokeo ya tathmini kwa kutumia vipimo vya tathmini ya kiotomatiki katika LLM za msingi na mipangilio mbalimbali ya uboreshaji kama vile DPO, SFT, na SFT + DPO. DPO iliyokataliwa imezalishwa kutoka Gemma-2-2B.

p20-01.png
