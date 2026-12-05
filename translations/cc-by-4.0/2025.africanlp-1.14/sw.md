> Machine translation (sw) of "SabiYarn: Advancing Low Resource Languages with Multitask NLP Pretraining" by Jeffrey Otoibhi, Oduguwa Damilola, Okpare David, https://aclanthology.org/2025.africanlp-1.14/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SabiYarn: Kuendeleza Lugha zenye Rasilimali Chache kwa Mafunzo ya Awali ya NLP yenye Kazi Nyingi

Jeffrey Otoibhi, Oduguwa Damilola, Okpare David

**Taasisi**  
Jeffrey Otoibhi  
  
Oduguwa Damilola  
University of Lagos  
  
Okpare David  


## Muhtasari

Maendeleo ya haraka ya mifano mikubwa ya lugha (LLMs) yamebadilisha usindikaji wa asili wa lugha, lakini changamoto kubwa bado ipo: uwakilishi mdogo wa lugha zenye rasilimali chache. Makala hii inatambulisha SABIYARN, mfano mpya wa lugha wa vigezo milioni 125 wa aina ya kisimbuzi-pekee ulioundwa mahsusi kushughulikia pengo hili kwa lugha za Nigeria. Utafiti wetu unaonyesha kuwa mfano wa lugha mdogo kidogo unaweza kufikia utendaji wa ajabu katika lugha nyingi hata katika mazingira ya rasilimali ndogo wakati wa mafunzo kwenye seti za data maalum za kazi zilizochaguliwa kwa makini. Tunawasilisha mfumo wa kujifunza kazi nyingi ulioundwa kwa ufanisi wa kikokotozi, ukitumia mbinu kama vile upakiaji mfuatano ili kuongeza kasi ya vipashio msingi kwa kila kundi. Hii inaruhusu SABIYARN kutumia vizuri bajeti iliyopungua ya hesabu huku ikifikia utendaji imara katika kazi nyingi za NLP.

Makala hii haionyeshi tu ufanisi wa mbinu zetu bali pia inapinga dhana kwamba ni mifano mikubwa tu inayoweza kufikia utendaji wa juu katika mazingira mbalimbali ya lugha, ikishinda mifano yenye vigezo zaidi ya mara 100 ukubwa wake katika kazi maalum kama vile tafsiri (katika pande zote mbili), utambuzi wa huluki zenye majina, uwekaji alama za matamshi, na uchambuzi wa hisia katika lugha zenye rasilimali chache ambazo ilifundishwa. SabiYarn-125M inawakilisha hatua muhimu kuelekea kueneza teknolojia za NLP kwa lugha za rasilimali ndogo, ikitoa mfano wa kukuza modeli bora na yenye ufanisi zilizobuniwa kwa maeneo maalum ya lugha. Kazi yetu inafungua njia kwa mifumo ya AI yenye ujumuishaji zaidi na inayozingatia utamaduni, ambayo ina uwezo wa kubadili jinsi teknolojia za lugha zinavyotengenezwa na kutumika katika maeneo mbalimbali ya lugha kama vile Nigeria na zaidi.

## 1 Utangulizi

Eneo la uchakataji wa lugha asilia (NLP) limekumbana na maendeleo makubwa katika miaka ya hivi karibuni, yaliyoendeshwa na maendeleo ya mifano mikubwa ya lugha iliyopewa mafunzo ya awali. Mifano hii yenye nguvu imeonyesha uwezo wa kushangaza katika kushughulikia aina mbalimbali za kazi zinazohusiana na lugha, kutoka kwa uzalishaji wa maandishi hadi uelewaji wa lugha, na uwezo wa kufikiria unaoibuka kama wanavyozidi kuongezeka kwa ukubwa wa mfano (Wei et al., 2022). Licha ya maendeleo ya ajabu katika NLP, utendaji wa modeli kubwa za lugha (LLM) katika lugha za Afrika bado si bora. Utafiti wa hivi karibuni, kama vile uchambuzi wa (Ojo et al., 2023), unaonyesha pengo kubwa la utendaji kati ya lugha za Afrika na lugha zenye rasilimali nyingi kama vile Kiingereza katika mifano ya lugha kubwa ya hali ya juu, ikiwa ni pamoja na LLaMa 2 (Touvron et al., 2023), na GPT-4 (Achiam et al., 2023). Matokeo yao yanaonyesha kwamba ingawa GPT-4 inapata matokeo ya wastani au ya kuvutia katika kazi za uainishaji, inafanya vibaya katika kazi za uzalishaji kama vile tafsiri ya mashine, huku LLaMa 2 ikirekodi utendaji mbaya zaidi kutokana na mafunzo yake ya awali yaliyojikita katika Kiingereza na uwezo wake mdogo wa lugha nyingi. Matokeo haya yanasisitiza haja ya haraka ya kushughulikia uwakilishi mdogo wa lugha za Kiafrika katika LLMs, kuhakikisha kuwa haziachwi nyuma wakati teknolojia hizi zinaendelea kukua.

Ili kuziba pengo hili, tunawasilisha SABIYARN-125M, muundo msingi wa lugha (uliofunzwa awali) wa kisimbuzi pekee ulioundwa mahususi kusaidia lugha kuu zinazozungumzwa nchini Nigeria. Mfano wetu unakabiliana na changamoto mbili kuu katika kutengeneza suluhu za NLP kwa lugha za Nigeria: rasilimali chache za kikokotoo na uhaba wa vyanzo vya data vya ubora wa juu. Kwa kutumia seti ya data mbalimbali za mafunzo na mbinu ya kujifunza kazi nyingi, mfano huu unakusudia kutoa teknolojia ya lugha inayobadilikabadilika na inayojumuisha wote inayoweza kuwawezesha jamii za Nigeria na kuchangia mazingira ya kimataifa ya NLP. Mfumo wetu umefunzwa awali kwenye seti ya data mbalimbali inayofunika lugha tisa za Nigeria: Yoruba, Igbo, Hausa, Kiingereza cha Pidgin, Fulani, Fulah, Fulfulde, Uhrobo, na Efik. Mifano ya awali imelenga hasa lugha kuu nne za Nigeria, yaani Yoruba, Igbo, Pidgin, na Hausa. Kazi yetu inajenga juu ya msingi huu kwa kupanua zaidi wigo wa lugha zaidi ya lugha nne kuu za Nigeria, ili kujumuisha lugha kadhaa zisizowakilishwa vya kutosha, hivyo kuongeza utofauti wa lugha na kuwezesha mfano wetu SABIYARN kutekeleza kazi mbalimbali za NLP huku ikihifadhi misisitizo ya kitamaduni na kiisimu.

Tunatumia mchanganyiko wa mikakati ya mafunzo, ikiwa ni pamoja na mbinu inayoitwa Sequence Packing (Krell et al., 2022)) kwa usindikaji bora wa mifuatano ili kuharakisha mafunzo ya awali na kupunguza hesabu ya makini iliyopotea, vidokezo vya kuweka masharti ya kazi vilivyochochewa na (Raffel et al., 2020), lengo la kujifunza kwa kazi nyingi (Zhang and Yang, 2021) na mkakati maalum wa kukokotoa hasara unaotumia sequence packing, kuhakikisha modeli inajifunza kwa usahihi kutoka kwa taarifa zinazohusiana na kazi. Mbinu hii mseto inatuwezesha kuongeza uwezo wa kila kigezo kutokana na rasilimali chache, na kufikia matokeo ya kuvutia katika kazi mbalimbali za NLP, ikiwemo utambuzi wa huluki zenye majina, uainishaji wa mada, tafsiri, uwekaji alama za matamshi, na uchambuzi wa hisia, hata katika mipangilio ya bila mafunzo ya moja kwa moja.

Katika sehemu zinazofuata, tunaangazia kwa undani mbinu zetu, tunaonyesha matokeo yetu, na kutazama athari za uchunguzi wetu kwa mustakabali wa NLP nchini Nigeria na kwa uwezekano katika maeneo mengine yenye utofauti wa lugha. Kazi yetu inachangia katika kuwezesha teknolojia za NLP kwa watu wote, lakini pia inawapa njia ya suluhisho za AI zinazojumuisha zaidi ambazo zinaheshimu na kuhifadhi utofauti wa lugha.

## 2 Kazi Zinazohusiana

Maendeleo ya haraka ya modeli kubwa za lugha (LLMs) yameleta mapinduzi katika uchakataji wa lugha asilia (NLP), huku modeli kama GPT (Radford and Narasimhan, 2018) zikionyesha nguvu ya kupanua usanifu wa vichambuzi pekee. Miundo hii, iliyofunzwa awali kwa maelekezo ya kazi nyingi, imefikia utendaji wa kiwango cha binadamu katika mipangilio ya zero-shot na few-shot (Brown et al., 2020), ikiweka kiwango kipya cha NLP. Hata hivyo, kikwazo muhimu bado kinabaki: upungufu wa uwakilishi wa lugha zenye rasilimali chache, hasa lugha za Afrika, katika maendeleo haya. Upungufu huu umechochea utafiti katika kuendeleza mifano maalumu ambayo inashughulikia changamoto za kipekee za mazingira ya lugha yenye rasilimali chache.

Juhudi za awali za kushughulikia pengo hili, kama vile AFRIBERTA (Ogueji et al., 2021), ziliashiria hatua kubwa mbele. AfriBERTa, mfano wa vigezo milioni 126 wa kisimbuzi pekee, ulifunzwa awali kwa lugha 11 za Afrika na kushinda mifano mikubwa ya lugha nyingi kama XLM-R (Conneau et al., 2020) na mBERT (Devlin et al., 2019) kwenye benchmarks za lugha za Afrika. Mafanikio haya yalionyesha uwezo wa mifano midogo yenye ubora wa juu iliyoundwa kwa lugha zenye rasilimali chache, ikipinga dhana kwamba mifano mikubwa daima huwa bora. Hata hivyo, usanifu wa kisimbuzi-pekee wa AfriBERTa ulipunguza utumikaji wake kwa kazi zalishaji, na kuacha pengo kwa miundo yenye msingi wa kisimbuaji ambayo ingeweza kushughulikia vyema kazi kama vile uzalishaji wa maandishi na uwekaji alama za matamshi.

Maendeleo zaidi ya (Hedderich et al., 2020) na (Alabi et al., 2022) yalichunguza mbinu za uboreshaji na urekebishaji kwa lugha za Afrika. Wakati (Hedderich et al., 2020) ililenga urekebishaji wa lugha moja, (Alabi et al., 2022) ilianzisha Uboreshaji Modeli wa Kurekebisha Lugha Nyingi (MAFT), ambao ulipanua urekebishaji hadi lugha nyingi. Kazi yao ilisababisha Afro-XLM-R, mfano uliofanikiwa zaidi kuliko AfriBERTa kwa kutumia mbinu kama vile uondoaji wa vipashio msingi vya lugha zisizo za Afrika. Licha ya maboresho haya, mifano hii ilibaki ikiwa na msingi wa encoder na ilitegemea mafunzo ya awali ya lugha nyingi kwa kiwango kikubwa, ambayo mara nyingi hupunguza uwakilishi wa lugha zenye rasilimali chache. Mafanikio ya hivi karibuni katika modeli kubwa za lugha (LLMs) yameangazia ubora wa usanifu wa decoder-only katika kazi mbalimbali za NLP, na hivyo kulazimu kutathmini upya mbinu za kuunda modeli za lugha za Nigeria. Juhudi kama vile (Buzaaba* et al., 2024) na (Mwongela et al., 2024) zimechunguza usanifu wa kisimbuzi-pekee kwa lugha za Afrika zenye rasilimali chache. Hata hivyo, mifano hii ilifanyiwa fine-tuning au ilichukuliwa kutoka kwa mifano ya msingi iliyofundishwa awali. Njia yetu inazingatia kufunza awali mfano kabisa kutoka mwanzo.

Tunadai kuwa mifano ya decoder-only inatoa faida za kipekee, kama vile ujifunzaji wa kazi nyingi na uwezo unaojitokeza unapotokea pamoja na upanuzi wa kiwango, (Wei et al., 2022). Uwezo huu unaonekana katika mfano wetu, SABIYARN, ambao unafanya vizuri katika kazi ambazo hazikuwa lazima zifanywe kwa mafunzo ya awali, kama vile tafsiri kati ya lugha za Nigeria. Hii inasisitiza uwezo wa usanifu wa kidekoda-pekee katika kunasa kwa ufasaha zaidi utata wa kiisimu na manufaa ya kivitendo ya lugha hizi. Mwelekeo wa kukuza LLM hadi ukubwa mkubwa wa vigezo umetawala utafiti wa NLP, ambapo mifano mikubwa inaonyesha uwezo bora wa hoja na uwezo wa zero-shot. Hata hivyo, (Hoffmann et al., 2022) ilionyesha kuwa mifumo mingi haijafundishwa kwa kutosha ikilinganishwa na bajeti yao ya kukokotoa, ikisisitiza hitaji la mikakati ya mafunzo yenye ufanisi. Ugunduzi huu ni muhimu hasa kwa lugha zenye rasilimali chache, ambapo uhaba wa data na vikwazo vya hesabu hufanya mafunzo ya kiwango kikubwa kutowezekana. Kazi ya hivi karibuni pia imeonyesha kwamba mifano midogo, inapofundishwa kwenye seti za data zilizoandaliwa kwa makini, inaweza kufikia utendaji wa ushindani (Abdin et al., 2024), kukabiliana na umuhimu wa mifano mikubwa kwa mazingira ya chini ya rasilimali. Jitihada za ukusanyaji wa data zinazojulikana kama WURA (Oladipo et al., 2023), seti ya data ya ubora wa hali ya juu inayopatikana kwa umma kwa lugha za Afrika, ambayo inajenga kwenye mC4 na inafikia 19GB ya maandishi ya Afrika kwenye kazi mbalimbali, zina lengo la kutatua tatizo la data ya Afrika yenye ubora wa hali ya juu.

Licha ya maendeleo haya, lugha za Nigeria zinaendelea kuwakilishwa kwa kiwango cha chini sana katika utafiti wa NLP. Mifano iliyopo mara nyingi hushindwa kukamata ladha za lugha na utamaduni wa lugha hizi, na hivyo kupunguza uwezekano wa kuzitumia kivitendo. Upungufu huu unasisitiza haja ya mbinu iliyolenga, yenye ufanisi wa rasilimali ambayo hutoa kipaumbele kwa usimamizi wa data za ubora wa juu na matumizi bora ya vigezo. Kazi yetu, SABIYARN, inashughulikia haja hii kwa kuanzisha modeli ya kisimbuzi-pekee yenye vigezo milioni 125 iliyofunzwa mahsusi kwa lugha za Nigeria. Kwa kutumia mfumo wa kujifunza kazi nyingi (Zhang na Yang, 2021) na kuzingatia sheria za uongezaji ukubwa za Chinchilla, SABIYARN inaonyesha kwamba miundo midogo, iliyofunzwa kwa uangalifu inaweza kufikia utendaji wa kuvutia katika mazingira ya rasilimali chache, ikitoa mbadala inayowezekana kwa mwelekeo unaotawala wa uongezaji ukubwa mkubwa na usio na ubaguzi.

## 3 Mbinu

Sehemu hii inaelezea kwa kina maendeleo ya SABIYARN-125M, ikijumuisha ukusanyaji wa seti ya data, usindikaji, usanifu wa modeli, na mafunzo.

## 3.1 Uchaguzi na Usafi wa Seti ya Data

Maandalizi ya seti za data zetu yalijumuisha mchakato wa makini wa kukusanya, kuondoa nakala zinazorudiwa, kuweka lebo maalum kwa kazi, na utokenishaji. Sehemu hii inaeleza mbinu yetu ya kuhakikisha seti za data zilipangwa kikamilifu kwa ajili ya mkabala wetu wa kujifunza kwa kazi nyingi.

Seti ya data ya mafunzo ya SabiYarn ilichaguliwa kupitia juhudi za kina ambazo zilijumuisha kukusanya kwa mkono seti za data zinazohusika kutoka vyanzo kama vile Hugging Face na tovuti ya habari za BBC Africa. Seti ya data iliyotokana ilijumuisha takriban sampuli milioni 114.7, ikiwakilisha vipashio msingi bilioni 10.1 (angalia Jedwali 7 na Jedwali 8 kwa usambazaji wa data), ikijumuisha anuwai ya data ya maandishi katika lugha mbalimbali za Nigeria, ikiwa ni pamoja na Biblia, makala ya habari, machapisho ya mitandao ya kijamii, kazi za fasihi, na rasilimali za elimu kwa ajili ya kazi mbalimbali za NLP. Kazi hizi zinajumuisha: uzalishaji wa maandishi, tafsiri, uainishaji wa hisia na mada, muhtasari wa maandishi, uzalishaji wa kichwa cha habari, kuongeza alama za sauti kwenye maandishi, usafi wa maandishi, kufuata maagizo na kufikiri kwa mantiki.

Seti za data za uwekaji alama za matamshi na usafishaji maandishi zilitengenezwa kwa kuingiza kelele nasibu katika sehemu ya data iliyokuwa tayari imekusanywa. Kwa kila herufi katika data asilia, kulikuwa na uwezekano wa 15% wa kutumia mabadiliko nasibu. Mabadiliko haya yalijumuisha kuingiza herufi nasibu au kufuta herufi asilia.

Ili kuhakikisha ubora na uhusiano wa seti ya data, mchakato mkali wa usafi na uchujaji ulitumika kwa seti zote za data zilizokusanywa. Hii ilihusisha mbinu zifuatazo:

Uchunguzi wa Kibinafsi: Nakala rudufu, sampuli zisizohitajika, na herufi zisizosomeka zilitambuliwa na kuondolewa kwa mikono.

Usawa: Muundo wa maandishi uliwekwa viwango kwa usawa, ikiwa ni pamoja na kubadilisha herufi za Unicode kuwa sawa na lugha zao.

Kuboresha Ubora: Matatizo ya uadilifu wa data yalishughulikiwa. Hii ilijumuisha kuondoa data inayoonyesha upendeleo wa kijamii, kijinsia, na wa kingono (iliyotambuliwa wakati wa uteuzi wa mikono), kuchuja herufi zisizo na maana zilizorudiwa kwa kutumia misemo ya kawaida, na kuondoa sampuli za ubora duni. Sentensi zote za urefu wowote na tafsiri za neno moja zilizingatiwa, huku tungo tupu zikitupwa. Hii ilikuwa hatua ya muda mrefu lakini muhimu.

Seti ya data inayotokana ni korasi tajiri na yenye utofauti ambayo inanasa nuansi za kilugha na kujumuisha miktadha ya kitamaduni mahususi kwa lugha (9) lengwa za Nigeria ikiwemo Kiingereza. Hata hivyo, seti kamili ya data bado haijatolewa kwa umma.

## 3.2 Ugawaji wa Kazi za Seti ya Data

Kwa kila seti ya data iliyoelezwa katika sehemu iliyotangulia, tulifanya mchakato wa ukaguzi wa mkono ili kubaini ufaao wake kwa kazi maalum za NLP. Hatua hii muhimu ilihakikisha kuwa kila seti ya data ililinganishwa ipasavyo na kazi kama vile tafsiri, uainishaji wa hisia, utambuzi wa huluki zenye majina, uainishaji wa mada, kufuata maagizo na kadhalika.

## 3.2.1 Uwekaji Lebo Maalum kwa Kazi

Baada ya kuthibitisha uhusiano wa kazi wa kila seti ya data, tulitekeleza mfumo wa kipekee wa kupiga lebo. Mfumo huu unahusisha matumizi ya jozi za lebo maalum za kazi, zilizobuniwa kugawa kwa uwazi sehemu za ingizo na pato za kila sampuli ya data. Mchakato wa kupiga lebo unafuata muundo huu:

Alama ya pekee ya mwanzo huongezwa mwanzoni mwa sehemu ya maandishi ya pembejeo.

Lebo ya mwisho inayolingana inaambatishwa baada ya maandishi ya pembejeo, ikifuatiwa na maandishi ya matokeo.

Kwa mfano, katika kazi ya uainishaji wa hisia:

<classify>I love rice!<sentiment> positive

Hapa, <classify> na <sentiment> ni vitambulisho maalum vya kazi, "Napenda mchele!" ni maandishi ya kuingia, na "chanya" ni maandishi ya matokeo. Tags nyingine zinaweza kuonekana katika Jedwali 9

## 3.2.2 Msingi wa Kuweka Lebo

Njia hii ya kuweka lebo inahudumia madhumuni muhimu kadhaa.

1. Utambuzi wa Kazi: Inaruhusu mfumo kutambua kazi maalum ya NLP inayohusiana na kila ingizo wakati wa mafunzo na inferensi.

2. Upambanuzi wa Ingizo na Matokeo: Hutenganisha kwa uwazi maandishi ya ingizo na matokeo yanayotarajiwa, na hivyo kuwezesha ujifunzaji bora zaidi wa uhusiano kati ya ingizo na matokeo kupitia ukokotoaji wa hasara unaolengwa.

3. Masomo ya Kazi Nyingi: Kwa kutumia lebo zinazolingana kwa ajili ya kazi tofauti, tunawezesha mfumo kujifunza kazi nyingi ndani ya mfumo mmoja.

## 3.3 Uwekaji Tokeni

SabiYarn-125M hutumia kigawanyaji cha Bloom, kigawanyaji cha BPE kilichofunzwa awali kwenye seti ya data iliyoratibiwa ili kushughulikia kwa ufanisi nuansi za kilugha na alama za matamshi za lugha 9 za Nigeria. Kwa kufahamishwa na ukubwa wa istilahi za tokeni za GPT-2 na Mistral v3, na kwa kuzingatia utofauti wa lugha wa korasi ya mafunzo, tulianzisha ukubwa wa istilahi wa tokeni 52,050. Ukubwa wa msamiati wa 52k ulichaguliwa ili kufikia maelewano kati ya upatikanaji wa kutosha katika lugha 9 na vikwazo vya kivitendo vya kompyuta/kumbukumbu. Uamuzi huu unaungwa mkono na matokeo ya (Dagan et al., 2024), ambao wanapendekeza kwamba kuongeza ukubwa wa msamiati, na hivyo kupunguza urefu wa mlolongo, kunaweza kusababisha kupungua kwa utendaji kama matokeo ya kupunguza ufanisi wa FLOPS wakati wa mafunzo. Lebo mahususi za kazi zilijumuishwa kama vipashio msingi maalum wakati wa mafunzo ya kigawanyaji vipashio msingi.

Kipashio msingi kilichofunzwa kilitumika baadaye kutenganisha data zoezi zilizosafishwa kuwa mtiririko wa mfuatano wa vitambulisho vya vipashio msingi, ambavyo vilihifadhiwa kwenye faili ya binary katika muundo wa uint8. Wakati wa mchakato huu, seti ya uthibitisho inayojumuisha takriban tokeni milioni 6 ilizalishwa kwa kuchagua kwa nasibu na kuhifadhiwa kwenye faili tofauti ya binary.

## 3.4 Usanifu wa Mfano

SabiYarn-125M ni mfano wa lugha wenye vigezo milioni 125 unaotegemea muundo wa Generative Pre-trained Transformer J (GPT-J). Ili kuongeza uwezo wa ujumuishaji, hasa katika mazingira yenye rasilimali chache, tunapanua vekta za pato za moduli ya makini kwa taarifa za ziada kupitia mtandao wa mbele katika kila bloku ya Transformer ikifuata muundo uliotumika katika GPT-J (angalia kulinganisha katika Picha 1). Hata hivyo, tulitumia tabaka la upachikaji wa nafasi linaloweza kufundishwa tofauti na tabaka la upachikaji wa mzunguko lililopo katika usanifu wa GPT-J. Chaguo hili lilichochewa na dhana kwamba upachikaji unaoweza kufunzwa unaweza kutoa unyumbufu mkubwa katika kujifunza mahusiano ya nafasi ndani ya nafasi ndogo ya vigezo, hivyo uwezekano wa kusababisha muunganiko wa haraka na utendaji bora ikilinganishwa na upachikaji wa mzunguko usiobadilika katika kiwango hiki. Tunaamini kuwa muundo huu unawezesha mfano huo kushughulikia masafa mengi ya kazi za NLP kwa data chache. Angalia Jedwali 1 kwa maelezo maalum.

Mfano huo una tabaka 12, vichwa vya makini 12, ukubwa wa upachikaji wa 768, na urefu wa muktadha wa 1024, na hutumia upachikaji wa nafasi uliojifunza, ukiboresha uwezo wake wa kujifunza. Maelezo haya yanalingana na mfano wa GPT-2 wa kati.

p05-01.png

Jedwali 1: Vigezo vya Modeli ya SabiYarn

p05-02.png

Picha 1: Muundo wa GPT-J

## 3.5 Mafunzo ya awali

SabiYarn-125M ilifunzwa awali kwa kutumia uundaji wa lugha wa kisababishi (causal language modeling) na lengo la kazi nyingi kwenye korasi ya Nigeria yenye lugha nyingi na tofauti. Mafunzo haya ya pamoja huboresha uwakilishaji wa pamoja wa lugha, yakiboresha utabiri wa neno linalofuata na kujumlisha kazi na lugha. Kwa kuongeza ukubwa na utofauti wa data zoezi yenye ufanisi (muhimu kwa lugha zisizowakilishwa vizuri), mfano huo hujenga uwakilishi imara wa vipashio msingi, ukiboresha uelewa wa lugha na utabiri. Mfumo huu wa kazi nyingi hutoa uwakilishi unaoweza kuhamishwa na wenye ufanisi kwa matumizi mbalimbali ya NLP, ukiboresha utendaji na uwezo wa kutumika kwa njia mbalimbali. Jedwali 8 linaonyesha usambazaji wa tokeni kwa kila lugha na kazi.

Wakati wa mafunzo ya awali ya modeli, tulitekeleza mkakati kamili wa ufichaji ili kuzuia uvujaji wa taarifa na kuhakikisha ujifunzaji thabiti. Mbinu yetu ilijumuisha vipengele viwili muhimu:

1. Kulingana na kazi, ufichaji wa kiwango cha kipashio msingi: Wakati wa mafunzo, wakati wa kuchakata mfuatano wa vipashio msingi vilivyopangwa, kificho maalum kinatumika kwa utabiri wa kipashio msingi kijacho. Ikiwa mfuatano unajumuisha lebo maalum za kazi (k.m., kwa tafsiri au NER, zilizoelezwa kwa undani kwenye jedwali 9), vipashio msingi vyote kati ya lebo hizi zilizooanishwa (zinazowakilisha ingizo la kawaida) hufunikwa wakati wa kuhesabu hasara ya entropi ya msalaba kwenye mfuatano lengwa uliosogezwa. Mkakati huu hufunza mfano kutabiri si tu vipashio msingi vinavyofuata kwa ujumla bali pia kuzalisha mfuatano sahihi wa matokeo ukitegemea uwepo wa kazi ya mkondo wa chini na ingizo lake linalolingana. Utaratibu huu wa kuficha unaonyeshwa katika Kielelezo 2).

2. Upakizaji wa Mfuatano: Tulitenga hesabu za uangalifu ili kuzuia uvujaji wa habari kati ya sampuli tofauti za data katika kundi, tukihakikisha kwamba usindikaji wa kila sampuli ulibaki huru.

Kama ilivyoonyeshwa katika Kielelezo 2, mbinu hii ya kuficha mara mbili iliunda mazingira ya kujifunza yenye changamoto zaidi ambayo inahimiza mfano wa kuendeleza uelewa wa kweli wa mifumo ya lugha badala ya kutegemea njia fupi au kumbukumbu. Kwa kutumia mbinu hii, tuliboresha kwa kiasi kikubwa uwezo wa modeli kujifunza vipengele mahususi vya kazi na kujumlisha kwa data ambayo haijaonekana.

p05-03.png

Kielelezo 2: Ufichaji wakati wa kukokotoa hasara

Mfano ulifunzwa kwenye GPU moja yenye 24GB, mifuatano ya vitambulisho vya vipashio msingi yenye urefu wa 1,024 (ukubwa wa kundi) ilichukuliwa kwa nasibu kutoka kwenye faili ya binary ili kuunda vikundi vyenye ukubwa wa 12. Hatua ya mkusanyiko wa mwinuko wa 40 ilitumika, ikisababisha ukubwa halisi wa kundi la tokeni wa tokeni 406000, sanjari na mpangaji wa kiwango cha ujifunzaji cha kosini chenye kiwango cha juu cha ujifunzaji cha 6 × 10<sup>−4</sup> na kiwango cha chini cha ujifunzaji cha 6 × 10<sup>−5</sup>. Mafunzo yalifanywa kwa ushabaha wa bfloat16 ili kuboresha matumizi ya kumbukumbu na kuharakisha mafunzo bila kuathiri ubora.

## 4 Tathmini na Matokeo

## 4.1 Mbinu ya Tathmini

Utendaji wa SabiYarn-125M ulitathminiwa katika wigo wa kazi za NLP zinazohusiana na mazingira ya lugha ya Nigeria. Ili kuhakikisha tathmini kamili na inayoweza kurudiwa, tulichukua seti za data za kiwango na kazi zilizotumiwa na (Ojo et al., 2023), zikiwemo Tafsiri, Uainishaji wa Habari, Utambuzi wa Huluki zenye Majina (NER), Uchambuzi wa Hisia, Uwekaji wa Viashiria vya Matamshi kwenye Maandishi, na Usafishaji wa Maandishi. Seti hizi za data, MASAKHANEWS (Adelani et al., 2023) kwa ajili ya uainishaji wa habari, AFRISENTI (Muhammad et al., 2023) kwa ajili ya uchambuzi wa hisia, 6.0 × 10−5 na MASAKHANER(Adelani et al., 2021) kwa ajili ya utambuzi wa entiti zilizopewa majina, hutoa mfumo thabiti wa kutathmini uwezo wa modeli katika lugha mbalimbali za Afrika. Kwa kuzingatia benchmarks hizi zilizowekwa, tunawezesha ulinganisho wa haki na wenye maana kati ya SabiYarn-125M na mifano ya lugha iliyopo ya hali ya juu.

## 4.2 Uboreshaji

Zaidi ya kutathmini mfano msingi uliofunzwa awali, tulifanyia mafunzo ya ziada SabiYarn-125M kwenye seti za mafunzo za seti za data za benchimarki zilizotajwa hapo juu. Mchakato huu ulitoa mifumo kadhaa maalum, kila moja ikiundwa ili kuwa bora katika kazi maalum za NLP:

SabiYarn-finetune: Imefanyiwa marekebisho maalum kwenye seti za mafunzo zilizounganishwa za seti zote za data za vigezo, ikijumuisha lugha zote nne za Nigeria (Yoruba, Igbo, Hausa, na Pidgin) na ikijumuisha data ya tafsiri ya nyuma.

SabiYarn-translate: Imeboreshwa kwa kazi za utafsiri, imefanyiwa marekebisho maalum kwenye seti ya data ya tafsiri ya kiwango na tafsiri zake za kurudi nyuma katika lugha zote.

SabiYarn-topic: Imeboreshwa kwa ajili ya uainishaji wa mada, imefanyiwa marekebisho maalum kwenye seti ya data iliyounganishwa ya uainishaji wa mada ya lugha nyingi.

SabiYarn-sentiment: Imeboreshwa kwa uchambuzi wa hisia, imefanyiwa marekebisho maalum kwenye seti ya data ya uainishaji wa hisia iliyojumlishwa katika lugha zote.

SabiYarn-NER: Imeboreshwa kwa ajili ya Utambuzi wa Huluki Zenye Majina, ikarekebishwa kwa kina kwenye seti ya data ya NER iliyounganishwa inayoshughulikia lugha zote.

SabiYarn-diacritics-safi: Optimized kwa ajili ya maandishi diacritization na kusafisha katika lugha zote.

Inapaswa kuzingatiwa kuwa mbinu yetu inatofautiana na ile ya M2M-100, ambayo ilitumia michakato tofauti ya uboreshaji modeli kwa kila lugha na mwelekeo wa tafsiri. Tulichukua mkakati wa uboreshaji uliounganishwa katika lugha zote, mbinu inayotumika katika mifano mbalimbali ya lugha nyingi. Ili kuunda seti ya data kwa ajili ya kazi za uboreshaji wa uwekaji alama za matamshi na usafishaji wa maandishi, tulitumia seti za data zilizopo na kutumia mabadiliko maalum. Kwa uwekaji alama za matamshi, tuliondoa kwa kuchagua alama za matamshi kwa uwezekano wa 50% - 100%, na kuunda jozi za maandishi asilia na yasiyo na alama za matamshi. Kwa usafishaji wa maandishi, tuliingiza kelele zilizodhibitiwa kwenye maandishi, tukiiga makosa ya kawaida na kutopatana kulikopatikana katika data za ulimwengu halisi. Seti za data zilizopatikana ziligawanywa katika seti za mafunzo, uthibitishaji, na majaribio, zikiwa na sampuli 15,000, 1,000, na 5,000 mtawalia kwa kila lugha na kazi.

## 5 Matokeo na Mjadala

Sehemu zinazofuata zinatoa uchambuzi wa kina wa utendaji wa SabiYarn-125M katika kazi zilizotathminiwa. Tunawasilisha matokeo linganishi dhidi ya mifano iliyopo na kujadili athari za matokeo yetu kwa usindikaji wa lugha yenye rasilimali chache katika muktadha wa Afrika.

## 5.1 Utendaji wa Kazi Maalum

SabiYarn, licha ya ukubwa wake mdogo sana (vigezo 125M), inaonyesha utendaji wa ushindani katika kazi za tafsiri ya mashine, hasa ikifanya vizuri katika tafsiri ya mbele kwa Kigbo na Kipidgin na tafsiri ya nyuma kwa Kiyoruba. Ingawa miundo mikubwa kama mT0-MT (13B) na M2M-100 (418M) hupata alama za juu katika makundi kadhaa, utendaji wa SabiYarn ni wa kushangaza ikizingatiwa ufaafu wake wa vigezo. Utendaji mzuri wa mfano katika tafsiri ya Pidgin ya Nigeria (Pcm), ikizidi mifano mingine mikubwa, inaonyesha ufanisi wake katika kushughulikia muktadha huu wa lugha ya kipekee. Hata hivyo, uaminifu wa tathmini unazuiliwa kwa kiasi fulani na matumizi ya seti ya data ya vigezo ya tafsiri rejea moja tu kwa kila sentensi chanzo. Hili hasa linaweka kikomo kwa lugha za Nigeria kama vile Kiyoruba, ambapo mara nyingi tafsiri nyingi sahihi zinawezekana, jambo linaloweza kudharau uwezo halisi wa modeli. Zaidi ya hayo, mwelekeo wa SabiYarn wa kuepuka maneno mengi na ugumu wake wa mara kwa mara katika kudumisha mshikamano wakati wa tafsiri unaonyesha maeneo ya uboreshaji wa siku zijazo, na kuashiria kuwa kuboresha uwezo wa mfano wa kusawazisha ufupi na uelewa wa muktadha kunaweza kuongeza zaidi utendaji wake.

Uchambuzi wa hisia: SabiYarn, ikiwa na vigezo 125M pekee, inaonyesha utendaji wa kuvutia katika uchambuzi wa hisia katika lugha za Nigeria, ikifikia usahihi wa wastani wa 66.0% (SabiYarn-Sentiment) na 65.3% (SabiYarn-Finetune). Wakati AfroXLMR-Large (vigezo milioni 550) inaongoza katika makundi mengi kama inavyoonekana katika Jedwali 4, SabiYarn inazidi kushinda mifano mikubwa kama GPT4 na Llama2 (vigezo bilioni 13) katika lugha zote. Hasa, SabiYarn-Finetune inazidi AfroXLMR-Large katika Kipijini cha Nigeria (Pcm), ikionyesha ufanisi wake katika lugha zenye rasilimali chache. Utendaji wa muundo huu katika lugha mbalimbali za Nigeria (63.6% hadi 66.8%) unasisitiza nguvu na ufanisi wake katika kushughulikia kazi za uchambuzi wa hisia za lugha nyingi kwa vigezo vichache sana.

p07-01.png

Jedwali 2: Matokeo ya Uwekaji Alama za Sauti na Usafishaji wa Maandishi. Tunaonyesha alama ya BLEU ya SabiYarn-diacritics-cleaner.

p07-02.png

Jedwali 3: Matokeo ya Tafsiri ya Mashine: Ulinganisho wa alama za ChrF za SABIYARN na matokeo yaliyopatikana kutoka kwa Jessica et al. (2023)

Uainishaji wa Habari: Katika uainishaji wa habari (Jedwali 5), SabiYarn-Topic inaonyesha utendaji wa ajabu ikiwa na wastani wa alama ya F1 ya 87. 03%. Hili linavutia hasa linapolinganishwa na miundo mikubwa zaidi kama vile mT0 (41.6%) na GPT4 (55.45%). SabiYarn hata hufanya vizuri zaidi kuliko mfano mkubwa wa AfroXLMR-Large katika Pidgin ya Nigeria (pcm) na alama ya 96.3%. Hii inaonyesha uwezo mkubwa wa SabiYarn kuelewa na kuainisha maudhui ya habari katika lugha za Nigeria, licha ya ukubwa wake mdogo.

Utambuzi wa Huluki Zenye Majina: SabiYarn-Finetune inapata alama ya juu zaidi ya F1 ya 93.4, ikishinda mifano mingine yote, ikiwa ni pamoja na AfroXLMR-Large (550M) kubwa zaidi na LLM zinazotegemea maagizo kama GPT-4 na Llama2 (Jedwali 6). Kinyume chake, mifumo mikubwa kama mT0 na mT0-MT hufanikiwi kufanya vizuri katika kazi hii, ikipata alama ya 0.0, wakati GPT-4 na Llama2 zinafikia matokeo ya wastani ya 55.6 na 17.8, mtawalia. Hii inaweza kudhihirisha vikwazo vya mbinu zinazotegemea vidokezi kwa kazi za NER ikilinganishwa na miundo maalum iliyofanyiwa mafunzo ya ziada kama vile SabiYarn.

Uwekaji Alama za Matamshi kwenye Maandishi: Matokeo ya uwekaji alama za matamshi kwenye maandishi, kama yanavyoonyeshwa katika Jedwali 2, yanaonyesha utendaji imara wa modeli katika kazi hii. Mfano wa SabiYarn-diacritics-cleaner ulipata alama kamili ya BLEU ya 100.0 kwa Yoruba na alama ya juu ya 93.7 kwa Igbo. Matokeo haya yanaonyesha uwezo wa kipekee wa modeli kurejesha kwa usahihi alama za diacritical, hasa katika maandishi ya Kiyoruba, na utendaji wake imara katika Kiigbo, ukidokeza uwezo wake wa kuboresha usindikaji wa maandishi katika lugha hizi.

Usafishaji wa Maandishi: Kama inavyoonekana kwenye Jedwali 2, mfano unafikia alama ya juu zaidi ya BLEU ya 77.83 kwa Kiyoruba, ikionyesha utendaji imara katika lugha hii. Hata hivyo, utendaji unatofautiana sana kati ya lugha, huku lugha ya Hausa ikipata alama ya chini ya 54.67, labda kutokana na ukosefu wa alama za sauti katika lugha hii, ikipendekeza nafasi ya kuboresha katika kushughulikia utofauti wa lugha na utata.

## 6 Hitimisho

Ingawa awali ilizaliwa kwa lugha za Nigeria, SabiYarn-125M inawakilisha maendeleo makubwa katika uwanja wa usindikaji wa lugha asilia (NLP) kwa lugha zenye data chache. Kwa kujumuisha lugha mbalimbali na kutoa seti kamili ya kazi za NLP, mfano huu unaweka msingi thabiti kwa ajili ya uwezekano wa mabadiliko ya teknolojia ya lugha si tu nchini Nigeria bali katika bara la Afrika, hivyo kufanya mchango mkubwa kwa jamii ya kimataifa ya NLP.

Maendeleo ya SabiYarn-125M yanaongozwa na malengo kadhaa muhimu:

1. Kuwawezesha Watafiti: Muundo huu hutumika kama msingi unaotumika kwa uchunguzi na maendeleo ya siku zijazo, na kuwezesha uundaji wa teknolojia za lugha zinazohusiana na utamaduni na kuwa na athari kubwa zaidi.

2. Kushughulikia Utofauti wa Lugha: Kwa kuunga mkono lugha nyingi za Nigeria, SabiYarn-125M inakabiliana na changamoto za kipekee zinazotokana na utajiri wa lugha za Afrika.

p08-01.png

Jedwali 4: Matokeo ya Uchambuzi wa Hisia: Ulinganisho wa alama ya Usahihi ya SABIYARN na matokeo yaliyopatikana kutoka (Ojo et al., 2023)

p08-02.png

Jedwali 5: Matokeo ya Uainishaji wa Habari Tunalinganisha alama ya F1 ya SabiYarn na ile ya mifano ya sasa ya SOTA.

p08-03.png

Jedwali 6: Matokeo ya Utambuzi wa Huluki Zenye Majina: Tunalinganisha alama ya F1 ya SABIYARN na matokeo yaliyopatikana kutoka (Ojo et al., 2023).

3. Kuimarisha Uwezo wa NLP: Msururu mpana wa utendaji wa modeli hii unafungua njia kwa matumizi ya hali ya juu katika tafsiri ya mashine, uchambuzi wa hisia, utambuzi wa huluki zenye majina, na zaidi.

Kwa kutazama mbele, SabiYarn-125M inafungua njia nyingi za utafiti wa siku zijazo:

Upanuzi wa Lugha Zaidi: Mabadiliko ya baadaye yanaweza kujumuisha lugha zaidi za Kiafrika, na hivyo kuboresha zaidi uwezo na athari ya mtindo huu.

Marekebisho Mahususi ya Kikoa: Watafiti wanaweza kuboresha matoleo mapya zaidi ya mfano kwa vikoa maalum kama vile huduma za afya, elimu, au matumizi ya kisheria, wakiuunda ili kushughulikia changamoto mahususi za kisekta.

Kuhamisha Mafunzo Kati ya Lugha: Kuchunguza uwezo wa modeli wa uboreshaji kati ya lugha zinazohusiana za Afrika kunaweza kutoa maarifa muhimu kwa usindikaji wa lugha yenye rasilimali chache.

Kwa hitimisho, SabiYarn-125M inawakilisha hatua muhimu katika kupunguza pengo katika utafiti na teknolojia ya NLP kwa lugha ambazo hazijawakilishwa kwa kiasi kinachostahili. Kwa kuonyesha uwezo wa mfano huu na uwezekano wa matumizi yake, tunatarajia kuchochea na kuhamasisha maendeleo zaidi katika uwanja huu, hatimaye kuchangia katika utunzaji na uwezeshaji wa urithi tajiri wa lugha za Afrika katika zama hizi za kidijitali na mfumo wa kiteknolojia wa lugha za kimataifa wenye ujumuishaji na usawa zaidi.

## Mapungufu

Upeo wa tathmini yetu ulilazimika kuwekwa kwa lugha za Nigeria zilizotajwa hapo juu kutokana na vikwazo viwili muhimu: uhaba mkubwa wa seti za data zenye ubora wa juu na zenye aina mbalimbali kwa lugha za Afrika, na upatikanaji mdogo wa rasilimali muhimu za kikompyuta. Mapungufu haya hayaonyeshi tu changamoto zinazohusishwa na utafiti wa lugha zenye rasilimali chache, bali pia yanaangazia suala la mfumo katika uwanja wa akili bandia kwa sababu inahusisha mikoa yenye lugha tofautitofauti. Uchache wa seti kamili za data na mgawanyiko wa rasilimali za kikokotozi unaleta vikwazo vikubwa katika kuendeleza uwezo wa NLP kote katika bara la Afrika. Hali hii inataka haraka mbinu yenye pande nyingi: kuongeza uwekezaji katika ukusanyaji na uhifadhi wa data kwa lugha za Afrika, kuimarisha ugawaji wa rasilimali za kikokotozi kwa ajili ya utafiti katika maeneo haya, na juhudi za pamoja za kujenga uwezo wa ndani wa utafiti wa AI. Kukabiliana na changamoto hizi ni muhimu si tu kwa kuendeleza teknolojia za NLP katika eneo hilo bali pia kuhakikisha faida za AI zinasambazwa kwa usawa katika jamii mbalimbali za lugha. Utafiti wa siku zijazo lazima utalie mbele katika maeneo haya ili kuunda mazingira yanayojumuisha na kuwakilisha zaidi katika maendeleo ya NLP duniani kote.

## Shukrani

Tunatoa shukrani zetu za dhati kwa wote waliochangia utafiti huu. Kwanza, tunawashukuru washauri wetu wa kitaaluma kwa ushauri wao wa thamani na maoni yao, na wataalamu wa lugha za Nigeria / Afrika kwa uzoefu wao katika kuratibu na kuthibitisha seti za data za vigezo. Pia tunatambua jamii ya chanzo wazi, hasa wabunifu wa zana kama PyTorch na Accelerate, ambazo zilikuwa muhimu kwa kazi yetu. Aidha, tunawashukuru wafanyakazi wenzetu katika Uchakataji wa Lugha asilia na utafiti wa lugha za Kiafrika kwa kuweka msingi uliochochea utafiti huu.

Hatimaye, tunatoa shukrani zetu za dhati kwa familia zetu, marafiki, na wapendwa wetu kwa msaada wao usioyumba na kuwatia moyo katika safari hii. Wakati wengi wamechangia kazi hii, makosa yoyote au oversights kubaki wajibu wetu.

## Maelezo

1 https://huggingface.co/Davlan/afro-xlmr-large

2 urlhttps://paperswithcode.com/dataset/mc4

3 https://www.eleuther.ai/artifacts/gpt-j

## Marejeo

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, et al. 2024. Phi-3 technical report: A highly capable language model locally on your phone. arXiv preprint arXiv:2404.14219.

OpenAI Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haim ing Bao, Mo Bavarian, Jeff Belgum, Irwan Bello, Jake Berdine, Gabriel Bernadett-Shapiro, Christopher Berner, Lenny Bogdonoff, Oleg Boiko, Made laine Boyd, Anna-Luisa Brakman, Greg Brockman, Tim Brooks, Miles Brundage, Kevin Button, Trevor Cai, Rosie Campbell, Andrew Cann, Brittany Carey, Chelsea Carlson, Rory Carmichael, Brooke Chan, Che Chang, Fotis Chantzis, Derek Chen, Sully Chen, Ruby Chen, Jason Chen, Mark Chen, Benjamin Chess, Chester Cho, Casey Chu, Hyung Won Chung, Dave Cummings, Jeremiah Currier, Yunxing Dai, Cory Decareaux, Thomas Degry, Noah Deutsch, Damien Deville, Arka Dhar, David Dohan, Steve Dowling, Sheila Dunning, Adrien Ecoffet, Atty Eleti, Tyna Eloundou, David Farhi, Liam Fedus, Niko Felix, Sim'on Posada Fishman, Juston Forte, Is abella Fulford, Leo Gao, Elie Georges, Christian Gibson, Vik Goel, Tarun Gogineni, Gabriel Goh, Raphael Gontijo-Lopes, Jonathan Gordon, Morgan Grafstein, Scott Gray, Ryan Greene, Joshua Gross, Shixiang Shane Gu, Yufei Guo, Chris Hallacy, Jesse Han, Jeff Harris, Yuchen He, Mike Heaton, Jo hannes Heidecke, Chris Hesse, Alan Hickey, Wade Hickey, Peter Hoeschele, Brandon Houghton, Kenny Hsu, Shengli Hu, Xin Hu, Joost Huizinga, Shantanu Jain, Shawn Jain, Joanne Jang, Angela Jiang, Roger Jiang, Haozhun Jin, Denny Jin, Shino Jomoto, Billie Jonn, Heewoo Jun, Tomer Kaftan, Lukasz Kaiser, Ali Kamali, Ingmar Kanitscheider, Nitish Shirish Keskar, Tabarak Khan, Logan Kilpatrick, Jong Wook Kim, Christina Kim, Yongjik Kim, Hendrik Kirchner, Jamie Ryan Kiros, Matthew Knight, Daniel Kokotajlo, Lukasz Kondraciuk, Andrew Kondrich, Aris Konstantinidis, Kyle Kosic, Gretchen Krueger, Vishal Kuo, Michael Lampe, Ikai Lan, Teddy Lee, Jan Leike, Jade Leung, Daniel Levy, Chak Li, Rachel Lim, Molly Lin, Stephanie Lin, Ma teusz Litwin, Theresa Lopez, Ryan Lowe, Patricia Lue, Anna Makanju, Kim Malfacini, Sam Manning, Todor Markov, Yaniv Markovski, Bianca Martin, Katie Mayer, Andrew Mayne, Bob McGrew, Scott Mayer McKinney, Christine McLeavey, Paul McMillan, Jake McNeil, David Medina, Aalok Mehta, Jacob Menick, Luke Metz, Andrey Mishchenko, Pamela Mishkin, Vinnie Monaco, Evan Morikawa, Daniel P. Mossing, Tong Mu, Mira Murati, Oleg Murk, David M'ely, Ashvin Nair, Reiichiro Nakano, Rajeev Nayak, Arvind Neelakantan, Richard Ngo, Hyeonwoo Noh, Ouyang Long, Cullen O'Keefe, Jakub W. Pachocki, Alex Paino, Joe Palermo, Ashley Pantuliano, Giambattista Parascandolo, Joel Parish, Emy Parparita, Alexandre Passos, Mikhail Pavlov, Andrew Peng, Adam Perelman, Filipe de Avila Belbute Peres, Michael Petrov, Henrique Pondé de Oliveira Pinto, Michael Pokorny, Michelle Pokrass, Vitchyr H. Pong, Tolly Powell, Alethea Power, Boris Power, Elizabeth Proehl, Raul Puri, Alec Radford, Jack W. Rae, Aditya Ramesh, Cameron Raymond, Francis Real, Kendra Rimbach, Carl Ross, Bob Rotsted, Henri Roussez, Nick Ryder, Mario D. Saltarelli, Ted Sanders, Shibani Santurkar, Girish Sastry, Heather Schmidt, David Schnurr, John Schulman, Daniel Selsam, Kyla Sheppard, Toki Sherbakov, Jessica Shieh, Sarah Shoker, Pranav Shyam, Szymon Sidor, Eric Sigler, Maddie Simens, Jordan Sitkin, Katarina Slama, Ian Sohl, Benjamin Sokolowsky, Yang Song, Natalie Staudacher, Felipe Petroski Such, Natalie Summers, Ilya Sutskever, Jie Tang, Nikolas A. Tezak, Madeleine Thompson, Phil Tillet, Amin Tootoonchian, Elizabeth Tseng, Preston Tuggle, Nick Turley, Jerry Tworek, Juan Felipe Cer'on Uribe, Andrea Vallone, Arun Vijayvergiya, Chelsea Voss, Carroll L. Wainwright, Justin Jay Wang, Alvin Wang, Ben Wang, Jonathan Ward, Jason Wei, CJ Weinmann, Akila Welihinda, Peter Welinder, Jiayi Weng, Lilian Weng, Matt Wiethoff, Dave Willner, Clemens Winter, Samuel Wolrich, Hannah Wong, Lauren Workman, Sherwin Wu, Jeff Wu, Michael Wu, Kai Xiao, Tao Xu, Sarah Yoo, Kevin Yu, Qim ing Yuan, Wojciech Zaremba, Rowan Zellers, Chong Zhang, Marvin Zhang, Shengjia Zhao, Tianhao Zheng, Juntang Zhuang, William Zhuk, and Barret Zoph. 2023. Gpt-4 technical report.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Happy Buzaaba*, Alexander Wettig*, David Ifeoluwa Adelani, and Christiane Fellbaum. 2024. Model card for afrollama. https://huggingface.co/Masakhane/afro-llama. Accessed: 2025-03-06.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Gautier Dagan, Gabriel Synnaeve, and Baptiste Rozière. 2024. Getting the most out of your tokenizer for pre-training and domain adaptation. Preprint, arXiv:2402.01035.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. Preprint, arXiv:1810.04805.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. Preprint, arXiv:2010.03179.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Mario Michael Krell, Matej Kosec, Sergio P. Perez, Mrinal Iyer, and Andrew W Fitzgibbon. 2022. Efficient sequence packing without cross-contamination: Accelerating large language models without impacting performance.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Stanslaus Mwongela, Jay Patel, Sathy Rajasekharan, Lyvia Lusiji, Francesco Piccino, Mfoniso Ukwak, and Ellen Sebastian. 2024. Afrollama 3. Accessed: 2025-03-06.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Alec Radford and Karthik Narasimhan. 2018. Improving language understanding by generative pretraining.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(140):1–67.

Hugo Touvron, Louis Martin, Kevin Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, Shruti Bhosale, Dan Bikel, Lukas Blecher, Cristian Canton Ferrer, Moya Chen, Guillem Cucurull, David Esiobu, Jude Fernandes, Jeremy Fu, Wenyin Fu, Brian Fuller, Cynthia Gao, Vedanuj Goswami, Naman Goyal, Anthony Hartshorn, Saghar Hosseini, Rui Hou, Hakan Inan, Marcin Kardas, Viktor Kerkez, Madian Khabsa, Isabel Kloumann, Artem Korenev, Punit Singh Koura, Marie-Anne Lachaux, Thibaut Lavril, Jenya Lee, Diana Liskovich, Yinghai Lu, Yuning Mao, Xavier Martinet, Todor Mihaylov, Pushkar Mishra, Igor Molybog, Yixin Nie, Andrew Poulton, Jeremy Reizenstein, Rashi Rungta, Kalyan Saladi, Alan Schelten, Ruan Silva, Eric Michael Smith, Ranjan Subramanian, Xiaoqing Ellen Tan, Binh Tang, Ross Taylor, Adina Williams, Jian Xiang Kuan, Puxin Xu, Zheng Yan, Iliyan Zarov, Yuchen Zhang, Angela Fan, Melanie Kambadur, Sharan Narang, Aurelien Rodriguez, Robert Stojnic, Sergey Edunov, and Thomas Scialom. 2023. Llama 2: Open foundation and fine-tuned chat models. Preprint, arXiv:2307.09288.

Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, and William Fedus. 2022. Emergent abilities of large language models. Transactions on Machine Learning Research. Survey Certification.

Yu Zhang and Qiang Yang. 2021. A survey on multitask learning. IEEE transactions on knowledge and data engineering, 34(12):5586–5609.

## A Kiambatisho

## A.1 Seti za Data za HuggingFace Zilizotumika (Si Kamilifu)

ayymen/Pontoon-Translations

igbo_ner

chymaks/Igbo_ner

yoruba_wordsim353

yoruba_gv_ner

yoruba_bbc_topics

HausaNLP/HausaVG

hausa_voa_ner

Arnold/hausa_common_voice

moro23/hausa_ng

vpetukhov/bible_tts_hausa

mangaphd/hausaBERTdatatrain

masakhane/masakhaner2

masakhane/afriqa

sbmaruf/forai_ml_masakhane_mafand

masakhane/afriqa-gold-passages

HausaNLP/HausaVQA

masakhane/mafand

mozilla-foundation/common_voice_12_0

Jedwali 7: Uchambuzi wa kina wa idadi ya sampuli kwa lugha kwa kazi

p12-01.png

Jedwali 8: Uchambuzi wa kina wa idadi ya vipashio msingi kwa lugha kwa kila kazi

p12-02.png

mc4

cyanic-selkie/wikianc

HausaNLP/afrisenti-lid-data

HausaNLP/NaijaSenti-Twitter

HausaNLP/Naija-Lex

wikimedia/wikipedia

gsarti/flores_101

opus100

castorini/africlirmatrix

severo/flores_101

graelo/wikipedia

igbo_english_machine_translation

iamwille/igbo-translation

castorini/wura

csebuetnlp/xlsum

cis-lmu/GlotStoryBook

wili_2018

cis-lmu/Glot500

google/fleurs

google/xtreme_s

masakhane/masakhanews

masakhane/afriqa_wiki_en_fr_100

bigscience/xP3all

CohereForAI/aya_collection_language_split

udhr

mtek2000/yoruba_newsclass_topic

mxronga/cultura-x-deduped-yoruba

mxronga/yoruba-proverbs-parallel-corpora

ayymen/Weblate-Translations

article booktabs caption

## B Sehemu Iliyotangulia

Baadhi ya maandishi mbele ya meza. Hii ni kuonyesha mpindano huo.

Jedwali 9: Lebo maalum za kazi zinazotumika kwa mafunzo ya kazi nyingi

p13-01.png

Jedwali la 10: Lebo za lugha zinazotumika kwa mafunzo ya lugha nyingi

p13-02.png
