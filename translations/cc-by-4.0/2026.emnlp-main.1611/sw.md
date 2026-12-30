> Machine translation (sw) of "UniMER: Multilingual Multimodal Emotion Recognition with Prototype-Guided Attention Pooling" by Yinghua Qin, David C. Anastasiu, https://aclanthology.org/2026.emnlp-main.1611/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UniMER: Utambuzi wa Hisia wa Multimodal wa Lugha Nyingi kwa Kuunganisha Makini kwa Mwongozo wa Prototipu

Yinghua Qin, David C. Anastasiu

**Taasisi**  
Yinghua Qin*, David C. Anastasiu  
Department of Computer Science and Engineering  
Santa Clara University, CA, USA

## Muhtasari

Utambuzi wa hisia za mazungumzo unakabiliwa na vikwazo viwili vinavyochangamana: modeli zilizofunzwa kwenye data isiyo na uwiano huripoti F1 karibu sifuri kwenye hisia za wachache, na tathmini imekuwa karibu kwa Kiingereza pekee, ikiacha haijulikani ikiwa mbinu za sasa zinajumlisha katika lugha zote. Tunapendekeza UniMER, mfumo wenye ufanisi wa vigezo uliojengwa juu ya ufahamu kwamba lugha asilia ni kiolesura cha ulimwengu wote: viashiria vya kuona, vya sauti, na vya usoni hubadilishwa kuwa maandishi na LLM ya multimodal, kuwezesha uti wa mgongo mmoja uliorekebishwa kwa LoRA kuchakata aina zote za data na lugha kupitia uwakilishi mmoja wa pamoja. Ili kuzuia kuporomoka kwa darasa la wachache chini ya usio sawa uliokithiri, tunaleta mkusanyiko wa makini wa prototaipu ya darasa, ambao huweka kila kichwa cha makini kwenye prototaipu ya darasa inayoweza kujifunza ili kila hisia ibaki na uwezo maalum wa uwakilishi. Kwa vigezo 2.4% tu vinavyoweza kufunzwa, UniMER inafikia matokeo ya hali ya juu kwenye vigezo vitatu katika familia tatu za lugha: MELD (Kiingereza, +14.0pp macro F1), M3ED (Kichina, +3.2pp wF1, maandishi pekee), na AkaCE (Akan, +11.5pp macro F1), ikipandisha F1 ya Hofu na Karaha ya AkaCE kutoka karibu sifuri (<0.1%) hadi 58% na 40%. Vigezo vyote vitatu vinashiriki taksonomia ya Ekman ya tabaka 7, kuwezesha tathmini ya moja kwa moja ya uhamishaji kati ya seti za data. Uchambuzi kati ya lugha unafichua mkanganyiko wa kiulimwengu unaotokana na msisimko pamoja na mifumo maalum ya kitamaduni: ufyonzaji wa hali ya kawaida ulioimarishwa katika Kichina na mkanganyiko wa kiimbo katika Akan ambao haupo katika Kiingereza.

## 1 Utangulizi

Utambuzi wa hisia katika mazungumzo umeendelea kwa kasi, lakini karibu kwa Kiingereza pekee na karibu kwenye hisia za kawaida pekee. Kwenye vigezo kama MELD (Poria et al., 2019), mbinu za kisasa huripoti mara kwa mara usahihi wa jumla wa 65–70% huku zikitoa F1 karibu sifuri kwenye madarasa ya wachache kama Hofu na Karaha. Vipimo hivi vya jumla huficha kushindwa kwa msingi: modeli zilizopo hujifunza kutabiri darasa la wengi huku zikipuuza kategoria za wachache. Hili si kizalia cha kipimo tu. Hisia ambazo ni adimu katika data (hofu, karaha, mshangao) ndizo hasa zenye matokeo makubwa katika matumizi kama ufuatiliaji wa afya ya akili na utambuzi wa mgogoro.

Zaidi ya hayo, umakini mkubwa sana kwenye Kiingereza umewacha wazi swali la kama utambuzi wa hisia unajumlisha katika lugha zote. Hisia huonyesha mwingiliano changamano kati ya maonyesho ya ulimwengu wote na yale mahususi kwa utamaduni (Jack et al., 2012; Zhao et al., 2022): usemi wa hisia usio wa moja kwa moja katika Kichina (Tsai et al., 2007), mifumo ya msisitizo wa kiimbo katika Kiakan (Sasu et al., 2025), na kanuni tofauti za adabu zote huchagiza jinsi hisia ileile ya msingi inavyojitokeza katika mazungumzo. Bila tathmini ya lugha nyingi, bado haijulikani kama modeli zetu zinanasa hisia au tu mifumo ya juu juu mahususi kwa Kiingereza.

Wakati huo huo, mbinu ya kawaida ya utambuzi wa hisia wa namna nyingi, ambayo hujifunza visimbaji mahususi kwa namna na kusawazisha nafasi zao za upachikaji kupitia mifumo ya muunganisho (Mao et al., 2021; Zou et al., 2022; Huang et al., 2024), inaunda ugumu wa kihandisi unaoenea vibaya kwa namna mpya na lugha mpya. Kila mchanganyiko mpya unahitaji usanifu wake wa muunganisho, na kufanya iwe vigumu kujenga mifumo ambayo kwa wakati mmoja ni ya modi nyingi, ya lugha nyingi, na yenye ufanisi.

Tunapendekeza suluhisho rahisi kwa matatizo yote matatu. Ufahamu wetu mkuu ni kwamba lugha asilia ndio kiolesura cha ulimwengu wote: ikiwa LLM ya modi nyingi itabadilisha viashiria vya kuona, vya sauti, na vya usoni kuwa maandishi ya maelezo (kwa mfano, "sauti inayotetemeka na kidatu kinachopanda, nyusi zilizokunjana"), basi mfumo mkuu mmoja unaotegemea maandishi unaweza kuchakata modi zote na lugha zote kupitia uwakilishi mmoja wa pamoja, na kuondoa visimbaji mahususi vya modi, tabaka za muunganisho, na usanifu mahususi wa lugha. Mbinu hii ya utoaji maelezo inayoongozwa na LLM inatumia maarifa tajiri ya ulimwengu ya modeli zilizorekebishwa kwa maelekezo kwa tafsiri ya modi nyingi, inazalisha uwakilishi wa kati unaosomeka na binadamu, na inapunguza muunganisho wa modi nyingi kuwa mnyambuliko wa mifuatano.

Kwa kujenga juu ya ufahamu huu, tunawasilisha UniMER (Unified Multilingual Emotion Recognition), mfumo wenye ufanisi wa vigezo unaochanganya utoaji maelezo wa modi nyingi unaoongozwa na LLM na uainishaji uliorekebishwa na LoRA chini ya mafunzo yaliyosawazishwa kwa darasa. Mfumo mkuu mmoja uliogandishwa wa Gemma-3-12B wenye adapta za LoRA kwa kila seti ya data (asilimia 2.4 ya vigezo vinavyoweza kufunzwa) hushughulikia Kiingereza, Kichina, na Kiakan, ikijumuisha AkaCE (Sasu et al., 2025), seti ya data ya kwanza ya hisia za modi nyingi kwa lugha ya Kiafrika. Tunazingatia vigezo vitatu vinavyoshiriki taksonomia ya kawaida ya darasa 7 ya Ekman (Ekman, 1992) (upande wowote, hasira, karaha, hofu, furaha, huzuni, mshangao), kuwezesha tathmini ya moja kwa moja ya uhamishaji wa seti za data kati ya lugha. Uwiano wa ukosefu wa usawa unaanzia 11:1 hadi 25:1; tunaripoti wastani juu ya mbegu tano za nasibu pamoja na matokeo ya mbegu bora.

Michango yetu ni:

Tunaonyesha kuwa uwekaji maelezo kwa lugha asilia wa ishara za namna nyingi, ukijumuishwa na uainishaji uliorekebishwa na LoRA, unafikia utendaji wa hali ya juu wa macro-F1 na wa darasa adimu chini ya ukosefu wa usawa uliokithiri katika vigezo vitatu na familia tatu za lugha: MELD (usahihi 71.1%, macro F1 58.7%), M3ED (usahihi 56.9%, F1 yenye uzani 56.1%, maandishi pekee), na AkaCE (usahihi 59.3%, macro F1 45.0%), pamoja na maboresho ya mara 3.7–4.5 kwenye hisia adimu za MELD (Hofu, Karaha) na kuinua F1 ya Hofu na Karaha ya AkaCE kutoka karibu sifuri (<0.1%) hadi 58% na 40%, mtawalia.

Tunapendekeza mkusanyiko wa makini wa prototaipu ya darasa, ambapo kila darasa la hisia huweka kichwa maalum cha makini juu ya uwakilishi wa kipashio msingi cha LLM, kuzuia mporomoko wa kichwa chini ya ukosefu wa usawa uliokithiri. Mkusanyiko wa prototaipu unaboresha macro F1 kwenye vigezo vyote vitatu (AkaCE +4.0pp, MELD +1.4pp, M3ED +0.4pp), huku mafanikio yakiongezeka kadiri ukali wa ukosefu wa usawa unavyoongezeka.

Tunaonyesha kuwa uwekaji maelezo wa namna nyingi unaoongozwa na LLM unatoa mafanikio makubwa juu ya uainishaji wa maandishi pekee (+14.1pp macro F1 kwenye AkaCE, +2.7pp kwenye MELD), ukitoa mbadala unaoeleweka na usio tegemei lugha ambao unaepuka utata wa kihandisi wa visimbaji mahususi vya namna na usanifu wa muunganisho.

Kupitia uchanganuzi kati ya lugha unaojumuisha familia za lugha za Kihindi-Kiulaya, Kisino-Kitibeti, na Kiniger-Kongo, tunatambua mifumo ya kawaida (mikanganyiko inayotokana na msisimko katika lugha zote) na ile mahususi ya kitamaduni (ufyonzaji ulioongezeka wa hali ya kawaida katika Kichina, mkanganyiko wa kiimbo katika Kiakan), tukitoa mwongozo wenye msingi wa kithibitisho kwa usanifu wa mfumo unaozingatia utamaduni.

## 2 Kazi Zinazohusiana

Kwa kufuata Wu et al. (2025a), mbinu za utambuzi wa hisia za mazungumzo zinaweza kuainishwa katika mikabala inayotegemea grafu, inayotegemea muunganisho, na inayotegemea LLM.

Mbinu Zinazotegemea Grafu. Mbinu hizi hutengeneza muundo wa mazungumzo kupitia GNNs (Ghosal et al., 2019; Ren et al., 2022; Ghosal et al., 2020; Li et al., 2021; Meng et al., 2024). Licha ya utendaji mzuri wa jumla, mbinu hizi huripoti mara kwa mara F1 karibu na sifuri kwenye hisia za wachache.

Mbinu Zinazotegemea Muunganisho. Mbinu zinazotegemea muunganisho huunganisha ishara za kimaandishi, za kisauti, na za kuonekana kupitia mifumo ya namna mbalimbali (Mao et al., 2021; Li et al., 2022; Zou et al., 2022; Huang et al., 2024; Ma et al., 2024a,b; Xie et al., 2025), lakini kwa ujumla hazishughulikii ukosefu wa uwiano wa darasa.

Mikabala Inayotegemea LLM. Mbinu za hivi karibuni zilizorekebishwa kwa maelekezo huchukulia utambuzi wa hisia kama uzalishaji (InstructERC (Lei et al., 2023), DialogueLLM (Zhang et al., 2025)), huku nyongeza za namna mbalimbali (BeMERC (Fu et al., 2025), MERITS-L (Dutta and Ganapathy, 2025)) zikiunganisha viashiria vya kuonekana. Emotion-LLaMA (Cheng et al., 2024) hurekebisha kwa maelekezo LLM ya namna mbalimbali lakini inalenga vigezo vya Kichina vyenye taksonomia tofauti za hisia, jambo linalozuia ulinganisho wa moja kwa moja (angalia Sehemu ya 4.3). Mwelekeo unaoibuka hutumia LLM kama wakalimani wa namna mbalimbali, ukibadilisha ishara zisizo za kimaandishi kuwa maandishi; kazi yetu inachukua dhana hii ya maelezo kwa uainishaji unaotegemea LoRA chini ya ukosefu mkubwa wa uwiano wa darasa.

Utambuzi wa Hisia kwa Kigezo-Mfano. Njia za zamani zilizotegemea prototipi kama vile ProEmoTrans (Peng et al., 2025) hutumia prototipi za semantiki kama upachikaji wa maelezo ya lebo, zikilinganisha uwakilishaji uliokusanywa na prototipi kupitia ufanano wa kosini kwa ajili ya utambuzi wa hisia zisizojulikana ambapo seti za lebo za mafunzo na majaribio ni tofauti. Ukusanyaji wetu wa makini wa prototaipu za darasa (Sehemu ya 3.2.3) hutofautiana katika kazi na utaratibu: kila prototaipu p<sub>k</sub> ni swali la makini lililojifunza ambalo huweka masharti ya makini juu ya viwakilishi vya vipashio msingi vya LLM wakati wa ukusanyaji, na hivyo kukipa kila darasa—ikiwemo adimu—kichwa cha makini kilichojitolea chini ya taksonomia moja isiyobadilika inayoshirikiwa kati ya mafunzo na upimaji. Hili linashughulikia moja kwa moja kuanguka kwa darasa kubwa chini ya ukosefu wa usawa uliokithiri wa kidarasa.

ERC ya lugha nyingi. Utafiti mwingi wa ERC unalenga Kiingereza. M3ED (Zhao et al., 2022) ilianzisha seti ya data ya kwanza kubwa ya hisia za aina nyingi za Kichina, na AkaCE (Sasu et al., 2025) ya kwanza kwa lugha ya Kiafrika (Kiakan). Tunatathmini usanifu wa kawaida katika lugha zote tatu.

## 3 Mbinu

Tunawasilisha UniMER, mfumo bora wa vigezo kwa ajili ya utambuzi wa hisia za mazungumzo ya lugha nyingi na ya namna nyingi chini ya ukosefu wa usawa wa darasa uliokithiri. Tunarasimisha tatizo (Sehemu ya 3.1), tunaeleza kwa kina usanifu wetu (Sehemu ya 3.2), na tunaelezea uundaji wa hasara (Sehemu ya 3.3).

## 3.1 Muundo wa Tatizo

Kwa kuzingatia seti ya data ya mazungumzo D = {(x<sub>i</sub>, v<sub>i</sub>, h<sub>i</sub>, y<sub>i</sub>, ℓ<sub>i</sub>)}<sup>N</sup><sub>i=1</sub> yenye kauli x<sub>i</sub> katika lugha ℓ<sub>i</sub> ∈ {en, zh, ak}, video ya hiari v<sub>i</sub>, muktadha h<sub>i</sub> (kauli k zilizopita), na lebo ya hisia y<sub>i</sub> ∈ {1, . . . , K}. UniMER hufanya kazi katika hatua mbili: (1) Uchakataji wa awali: wakati video inapatikana, LLM ya namna nyingi huunganisha ushahidi wa sauti, wa kuona, na wa AU za usoni kuwa muhtasari wa lugha asilia s<sub>i</sub> = Caption(v<sub>i</sub>); wakati video haipatikani, s<sub>i</sub> huachwa na modeli hufanya kazi kwa maandishi pekee; (2) Uainishaji: LLM iliyobadilishwa na LoRA hujifunza f<sub>θ</sub> : (x, s, h, ℓ) → y.

## 3.2 Muhtasari wa Muundo

Usanifu wetu unajumuisha vipengele vinne muhimu: (1) uchimbaji wa sifa za namna nyingi, (2) modeli msingi iliyobadilishwa na LoRA, (3) ukusanyaji wa makini wa prototaipu ya darasa, na (4) kichwa cha uainishaji. Kielelezo cha 1 kinaonyesha mfumo kamili wa mwanzo hadi mwisho.

## 3.2.1 Uchakataji wa Data na Utoaji Manukuu wa Multimodal Unaoongozwa na LLM

Badala ya kutumia visimbaji mahususi vya modali kwa muunganisho wa kuchelewa au wa mapema, tunatumia LLM maalum ya multimodal (Gemma-3n-E4B-it) kuchanganua kwa kujitegemea kila modali, ikijumuisha sauti (toni ya sauti, kidatu, kasi), taswira (mionekano ya uso kutoka fremu za kilele cha hisia zilizotambuliwa kupitia utambuzi wa OpenFace AU (Baltrušaitis et al., 2018)), na video (mienendo ya tukio), na kuunganisha matokeo kuwa manukuu ya lugha asilia yaliyounganishwa. Mbinu hii huhifadhi viashiria vya hisia vya kina katika umbo la maandishi (k.m., "sauti inayotetemeka yenye kidatu kinachopanda"), huepuka upatanishi wa nafasi za upachikaji zisizo sawa, na hutoa uwakilishi wa kati unaosomeka na binadamu. Tafiti za uondoaji vipengele zinathibitisha mafanikio thabiti kutoka kwa mbinu hii ya utoaji manukuu: +14.1pp F1 jumla kwenye AkaCE na +2.7pp kwenye MELD (Jedwali 7). Utaratibu kamili wa utoaji manukuu umefupishwa katika Algoriti 1; maelezo kamili ikijumuisha ramani za AU-hisia na maingizo mahususi ya modali yametolewa katika Kiambatisho B.

Algoriti 1 Utoaji Manukuu wa Multimodal Unaoongozwa na LLM

p03-01.png

p03-patch01.png

Jedwali 1: Mfano wa utoaji manukuu wa multimodal unaoongozwa na LLM kwenye usemi wa MELD (dia29_utt6). Maandishi pekee yanasomeka kama ushauri mtulivu; fremu ya kilele na manukuu yanafichua viashiria muhimu vya utatuzi wa utata: kifinyo cha juu sana cha kope (3.27) kinaonyesha wasiwasi mkubwa, huku sura za kikundi zenye wasiwasi na angahewa ya mvutano ikiashiria hangaiko la msingi, ikitatua kwa usahihi hisia adimu ya Hofu.

Kwa kila usemi, tunaunda mfuatano wa pembejeo uliounganishwa:

p03-03.png

ambapo Muktadha unajumuisha matamshi k yaliyotangulia na Muhtasari ni maelezo ya modi nyingi yaliyozalishwa na LLM. Hakuna maelekezo ya wazi ya lugha asilia yanayotolewa.

p04-01.png

Kielelezo 1: Usanifu wa mfumo wa UniMER. Kushoto: Utoaji maelezo wa modi nyingi unaoongozwa na LLM (Algoriti 1). OpenFace hutoa Vizio vya Vitendo vya Uso na kutambua fremu za kilele cha hisia. Gemma-3n-E4B-it huchanganua kwa kujitegemea modi za sauti, taswira, na video, kisha huunganisha ushahidi wote kuwa muhtasari wa lugha asilia uliounganishwa. Katikati: Gemma-3-12B iliyorekebishwa kwa maelekezo huchakata ingizo la lugha nyingi lililounganishwa (muktadha, unukuzi, na muhtasari wa modi nyingi) kwa urekebishaji wa LoRA (cheo=64, vigezo 292M vinavyoweza kufunzwa, 2.4% ya modeli msingi) katika vizuizi vyote 48 vya Transformer. Kulia: Mkusanyiko wa makini wa mfano wa darasa (Algoriti 2), ambapo vekta K za mfano zinazoweza kujifunza (moja kwa kila darasa la hisia) hutoa uwakilishi wa muktadha wenye masharti ya darasa, ukifuatiwa na kichwa cha uainishaji chenye hasara iliyosawazishwa kwa darasa katika mipangilio mitatu ya tathmini.

## 3.2.2 Modeli Msingi na Urekebishaji wa LoRA

Tunatumia Gemma-3-12B-it (Team et al., 2025) kama LLM yetu msingi ikiwa na urekebishaji wa LoRA (Hu et al., 2022a):

p04-02.png

ambapo B ∈ R<sup>d×r</sup>, A ∈ R<sup>r×k</sup>, na r ≪ min(d, k). Tunatumia LoRA kwa projeksheni zote za makini (Q, K, V, O) na tabaka za FFN (gate, up, down) katika tabaka zote 48 za Transformer. Kwa kila seti ya data, tunafunza seti tofauti ya adapta za LoRA kwenye msingi uliogandishwa wa pamoja, kuwezesha urekebishaji mahususi wa lugha huku tukidumisha usanifu wa kawaida. Kwa daraja r=64 na α=128, hii inatoa vigezo 292M vinavyoweza kufunzwa (2.4% ya modeli msingi).

## 3.2.3 Ukusanyaji Makini wa Prototaipu

Ukusanyaji wa kawaida wa makini wa vichwa vingi hutumia vichwa vya kijumla ambavyo huzingatia vipashio msingi vyenye hisia dhahiri, lakini chini ya ukosefu wa usawa wa kiwango cha juu wa darasa, vichwa vyote huungana na vipengele vya hisia za wengi, na kuacha madarasa ya wachache yakiwa na uwakilishi dhaifu. Tunapendekeza ukusanyaji wa makini wa prototaipu ya darasa, ambapo kila kichwa cha makini kimewekewa masharti wazi kwenye upachikaji wa prototaipu ya darasa inayoweza kujifunza, kuhakikisha kwamba kila hisia, ikiwemo zile adimu, inapata uwakilishi maalum na wa kujitolea.

Kwa kuzingatia uwakilishi wa vipashio msingi H = [h<sub>1</sub>, h<sub>2</sub>, . . . , h<sub>T</sub> ] kutoka kwa LLM, tunadumisha seti ya K vekta za prototaipu zinazoweza kujifunza {p<sub>1</sub>, . . . , p<sub>K</sub>} (moja kwa kila darasa la hisia), kila p<sub>k</sub> ∈ R<sup>d</sup>. Kila prototaipu inafafanua kichwa cha makini mahususi kwa darasa:

p04-03.png

p04-04.png

p04-05.png

ambapo nishati ya makini e<sup>(k)</sup><sub>t</sub> inapima umuhimu wa kipashio msingi h<sub>t</sub> kwa darasa la hisia k, α<sup>(k)</sup><sub>t</sub> ni uzani wa makini wenye masharti ya darasa, na c<sub>k</sub> ni vekta ya muktadha mahususi kwa darasa. Vekta za muktadha K zinaunganishwa na kufanyiwa projeksheni ili kutoa uwakilishi wa mwisho uliokusanywa:

p04-06.png

ambapo projeksheni hiyo ni MLP ya tabaka mbili yenye uamilishaji wa GELU na dropout. Kila kichwa cha umakini kimetiwa nanga kwenye darasa mahususi la hisia, hivyo kuzuia mporomoko wa vichwa chini ya mafunzo yasiyo na usawa. Tafiti za uondoaji vipengele (Sehemu ya 4.4) zinathibitisha maboresho kwenye vigezo vyote vitatu, huku mafanikio yakiongezeka kadiri ukali wa ukosefu wa usawa unavyoongezeka.

Algoriti 2 Uainishaji wa UniMER Kutoka Mwanzo Hadi Mwisho

p05-01.png

## 3.2.4 Kichwa cha Uainishaji

Uwakilishi uliounganishwa s unazalisha logiti za darasa kupitia p(y | x) = softmax(W<sub>c</sub>s + b<sub>c</sub>), ambapo W<sub>c</sub> ∈ R<sup>K×d</sup>. Kichwa cha uainishaji na vekta za mfano hufunzwa kuanzia mwanzo huku LLM ya msingi ikisalia ikiwa imegandishwa isipokuwa kwa adapta za LoRA. Algoriti 2 inatoa muhtasari wa mkondo kamili wa mwisho-hadi-mwisho.

## 3.3 Kusawazisha Madarasa kwa Kubadilika na Uundaji wa Hasara

Tunachukua lengo la msalaba-entropi lenye uzani na urekebishaji unaotegemea KL:

p05-02.png

ambapo L<sub>CE</sub> = − ∑<sup>N</sup><sub>i=1</sub> w<sub>yi</sub> log p<sub>θ</sub>(yi | x<sub>i</sub>) ni msalaba-entropi wenye uzani wa darasa na uzani wa darasa w<sub>k</sub> ukifuata mpango wa idadi bora ya sampuli (Cui et al., 2019), w<sup>eff</sup><sub>k</sub> = (1 − β)/(1 − β<sup>n<sub>k</sub></sup>) na β = 0.9999, na L<sub>KL</sub> = E<sub>x</sub>[D<sub>KL</sub>(p<sub>θ</sub> ∥ Uniform)] inahimiza utofauti wa usambazaji. Kipengele cha KL (λ=0.02) kinazuia mporomoko wa darasa la wengi, na ulainishaji lebo (ϵ=0.15) unapunguza kujiamini kupita kiasi. Zote mbili kimsingi zinanufaisha seti za data zenye rasilimali chache.

## 4 Majaribio

Tulitathmini UniMER kwenye seti tatu za data zinazojumuisha lugha tatu zenye ukosefu wa usawa unaotofautiana (MELD: 18:1, M3ED: 11:1, AkaCE: 25:1), tukilinganisha na mbinu za kisasa na kufanya uondoaji vipengele wa kina kuhusu usanidi wa LoRA, uzani wa darasa, ukusanyaji wa prototaipu, na uundaji wa hasara.

## 4.1 Seti za Data na Tathmini

Tulitathmini kwenye seti tatu za data za kigezo katika lugha tatu, zote zikishiriki taksonomia ya hisia ya Ekman ya madarasa 7 (Jedwali 2). Nafasi hii ya lebo iliyounganishwa inawezesha tathmini ya moja kwa moja ya uhamishaji baina ya seti za data (Sehemu ya 4.5).

MELD (Poria et al., 2019) ina tungo 13,708 za Kiingereza kutoka Friends zenye hisia 7.

M3ED (Zhao et al., 2022) ni seti ya data kubwa zaidi ya hisia za namna nyingi za Kichina yenye tungo 24,449 kutoka mazungumzo 990 (wastani wa urefu tungo 24.7). Tunagawanya kwa mpangilio wa wakati: 70%/15%/15%.

AkaCE (Sasu et al., 2025) ni seti ya data ya kwanza ya hisia za namna nyingi kwa lugha ya Kiafrika (Akan/Twi), ikiwa na tungo 6,162 kutoka mazungumzo 385 yenye ufafanuzi wa kiimbo katika kiwango cha neno. Baada ya kuondoa tungo batili 596, tunatumia sampuli 3,908/821/837 za mafunzo/uthibitishaji/majaribio.

Tunaripoti usahihi, F1 yenye uzani, na F1 jumla, kwa kutumia matokeo yaliyochapishwa kwa misingi ya kulinganisha.

## 4.2 Maelezo ya Utekelezaji

Tulitumia Gemma-3-12B-it kama modeli msingi ikiwa na LoRA (r = 64, α = 128) iliyotumiwa kwenye tabaka zote za makini na FFN katika seti zote za data. Maelezo ya namna nyingi yalizalishwa kwa kutumia Gemma-3n-E4B-it kwa MELD na AkaCE; majaribio ya M3ED yalitumia ingizo la maandishi pekee kwa sababu faili za video za seti hiyo ya data hazisambazwi hadharani kutokana na vizuizi vya hakimiliki kwenye mfululizo wa TV chanzi (Zhao et al., 2022). Urefu wa muktadha ulikuwa kauli 40 kwa MELD, 20 kwa M3ED, na 2 kwa AkaCE.

Mafunzo yalitumia kiboreshaji cha AdamW chenye kiwango cha kujifunza 5 × 10<sup>−5</sup>, ratiba ya kosini yenye joto la awali, ulainishaji wa lebo ϵ = 0.15, na uzani wa darasa kwa nambari faafu. Ukubwa wa kundi faafu ulirekebishwa kwa kila seti ya data: 48 kwa MELD (kipindi 1), na 24 kwa M3ED na AkaCE (vipindi 3 kila moja). Kusimamisha mapema kwa subira=3 kwenye GPU moja ya A100 ya GB 80 (kumbukumbu ya kilele ≈GB 50, mafunzo hukamilika katika saa 1.6–2.8 kwa kila seti ya data). Tunaripoti wastani na mkengeuko wa kawaida katika mbegu tano za nasibu (42, 123, 456, 789, 2024); uchanganuzi wa kila darasa katika majedwali ya ulinganisho wa SOTA unatokana na mbegu yenye utendaji bora, kama ilivyobainishwa katika maelezo ya majedwali. Tunaripoti usahihi, F1 yenye uzani, na F1 jumla kwa seti zote za data ili kutoa picha kamili ya utendaji wa jumla, uliopimwa kwa usambazaji, na wa kila darasa.

p06-01.png

Jedwali la 2: Takwimu za seti ya data kwa vigezo vya Kiingereza (MELD), Kichina (M3ED), na Kiakan (AkaCE). Seti zote tatu za data zinashirikiana taksonomia ya Ekman ya madarasa 7, hivyo kuwezesha uhamishaji wa moja kwa moja kati ya seti za data. Vijajuu vinaonyesha (madarasa, lugha, uwiano wa kutokuwa na usawa N<sub>max</sub>/N<sub>min</sub>). Madarasa ya wachache yamepigwa mstari.

Ufanisi wa Makisio. UniMER inatabiri kila lebo katika kupitisha mbele mara moja: ukusanyaji wa prototaipu hubadilisha hali fiche za LLM kuwa uwakilishi wa ukubwa usiobadilika, na kichwa cha uainishaji cha softmax kinatoa moja kwa moja lebo kama matokeo. Hakuna tokeni zinazotokezwa wakati wa makisio. Hii inatofautiana na mbinu za ERC zinazotegemea uzalishaji ambazo husimbua lebo au maelezo kwa njia ya kujirudia, na hivyo kusababisha uchelewaji unaoongezeka kulingana na urefu wa matokeo. Utoaji wa maelezo mafupi kwa njia ya pamoja ya modi nyingi unafanywa mara moja nje ya mtandao kwa kila usemi na hauhitajiki wakati wa utabiri.

## 4.3 Matokeo Makuu

Kwenye MELD (Jedwali la 3), UniMER inafikia usahihi wa 70.7±0.4%, F1 iliyopimwa uzito wa 70.3±0.5%, na F1 jumla ya 57.3±1.3% (wastani wa mbegu 5), ikizidi mbinu bora zaidi inayotegemea grafu kwa usahihi na F1 jumla. Kwa hisia adimu (Kielelezo 2), alama za F1 za Karaha na Hofu huongezeka kutoka 10.7% hadi 48.1% na kutoka 10.8% hadi 39.6%, mtawalia, zikipunguza utendakazi uliokuwa karibu sifuri hapo awali. Mafanikio ya utendakazi pia yanaonekana kwa hisia za kawaida, zikiwemo Upande wowote (81.8%), Mshangao (62.0%), na Furaha (67.8%).

Kwenye M3ED (Jedwali 4), kwa kutumia ingizo la maandishi pekee kutokana na vikwazo vya leseni ya video (Sehemu ya 4.2), UniMER inafikia usahihi wa 56.3±0.7%, F1 jumla ya 45.9±0.3%, na F1 yenye uzani ya 55.5±0.4%. Ikilinganishwa na MERC-PLTAF ya hivi karibuni (Wu et al., 2025b), wastani wetu wa mbegu-5 (56.3%) unaboresha juu ya MERC-PLTAF (53.6%) kwa usahihi wa +2.7pp. UniMER pia inapita misingi bora ya namna nyingi kutoka makala asili ya M3ED (Zhao et al., 2022): DialogueRNN inafikia 52.3% F1 yenye uzani kwa muunganisho wa maandishi+taswira, na wastani wetu wa mbegu-5 unazidi hii kwa +3.2pp (55.5% dhidi ya 52.3%) kwa kutumia maandishi pekee. Kwa hisia adimu (Kielelezo 2, katikati), F1 ya Karaha inafikia 36.4% na Hofu 15.7%, zikiwa chini sana kuliko MELD na AkaCE, zikiakisi kikwazo cha maandishi pekee na uwiano wa ukosefu wa usawa wa 11:1 wa M3ED.

p06-02.png

Kielelezo 2: Ulinganisho wa F1 ya hisia adimu katika seti tatu za data na lugha. Kushoto: Kwenye MELD (Kiingereza), UniMER inafikia maboresho ya 3.7× (Hofu) na 4.5× (Karaha) juu ya mbinu bora ya awali. Katikati: Kwenye M3ED (Kichina, maandishi pekee), UniMER inafikia 15.7% Hofu na 36.4% Karaha F1 licha ya ukosefu wa usawa wa 11:1 na kutokuwepo kwa ingizo la namna nyingi. Kulia: Kwenye AkaCE (Akan), mbinu za awali zinaripoti F1 karibu sifuri (<0.1%) kwenye Hofu na Karaha; UniMER inainua hizi hadi 58.1% na 40.0%, mtawalia.

Kwenye AkaCE (Jedwali 5), UniMER inafikia usahihi wa 57.2±1.1%, F1 yenye uzani ya 55.3±1.4%, na F1 jumla ya 43.2±1.5%. F1 jumla hii inapita msingi wa muunganisho wa Multimodal Transformer Fusion (Sasu et al., 2025) (31.7%) kwa +11.5pp, huku F1 yenye uzani ya mbegu bora (57.7%) ikizidi msingi imara zaidi (56.1%). Uchambuzi wa kila darasa (Jedwali 5) unaonyesha UniMER inaboresha kwa kiasi kikubwa utambuzi wa hisia adimu: F1 ya Hofu inapanda kutoka karibu sifuri (0.08%) hadi 58.1%, Karaha kutoka 0.02% hadi 40.0% (Kielelezo 2, kulia). Tunabainisha kuwa madarasa adimu ya AkaCE yana seti ndogo sana za majaribio (Karaha: sampuli 11, Hofu: 16, Mshangao: 26), hivyo vipimo vya kila darasa vina tofauti kubwa kati ya mbegu (mkengeuko wa kawaida wa F1 jumla=±1.5pp); nambari za kila darasa zilizoripotiwa zinatoka kwa mbegu iliyofanya vizuri zaidi na zinapaswa kufasiriwa kwa tahadhari. Mwelekeo thabiti wa uboreshaji katika madarasa yote adimu, ukijumuishwa na ongezeko la +11.5pp katika F1 jumla (wastani wa mbegu 5), unathibitisha ufanisi wa mbinu yetu ya kusawazisha madarasa na ukusanyaji wa prototaipu.

Zaidi ya misingi inayotegemea grafu na muunganisho, tunalinganisha pia UniMER dhidi ya uboreshaji unaosimamiwa wa modeli ndogo za lugha kwenye MELD (Jedwali 6). F1 yenye uzani ya UniMER (70.7%) inapita misingi yote ya SFT kwa ≥4.7pp, ikizidi MERITS-L (Dutta na Ganapathy, 2025) (66.0%). Ingawa UniMER inatumia vigezo zaidi vinavyoweza kufunzwa (292M), hivi vinajumuisha asilimia 2.4 tu ya modeli msingi, na uondoaji vipengele unathibitisha kuwa mafanikio yanatokana na uwekaji maelezo wa namna nyingi na kusawazisha madarasa badala ya ukubwa pekee. Kwenye MELD, DialogueLLM (Zhang et al., 2025) inaripoti F1 yenye uzani ya 71.9% na SpeechCueLLM (Wu et al., 2025c) 67.6%, ikilinganishwa na 70.7% ya UniMER; hata hivyo, hakuna anayeripoti F1 ya kila darasa au jumla, na kufanya utendaji wa hisia adimu usiwe wazi. Ukusanyaji wa prototaipu za darasa la UniMER na uundaji wa hasara inayobadilika hulenga madarasa adimu kwa uwazi, na kutoa maboresho makubwa kwenye Karaha na Hofu (Kielelezo 2, kushoto), ambayo hayaripotiwi katika misingi inayotegemea LLM.

## 4.4 Masomo ya Uondoaji Vipengele

Tulifanya uondoaji vipengele wa kimfumo kwenye chaguzi tatu za msingi za muundo: ukusanyaji wa prototaipu ya darasa (Proto Pool), uboreshaji unaosimamiwa unaotegemea LoRA (SFT), na uandishi wa maelezo ya picha wa aina nyingi unaoongozwa na LLM (LMCF). Jedwali la 7 linaripoti matokeo katika seti zote tatu za data. Safu ya "All" inawakilisha mfumo kamili wenye ukusanyaji wa prototaipu ya darasa; safu ya "w/o Proto Pool" inatumia ukusanyaji wa kawaida wa vichwa vingi, na uondoaji vipengele wa vipengele vinavyofuata huondoa kipengele kimoja kwa wakati kutoka kwa usanidi huu wa msingi. Kuondoa ukusanyaji wa prototaipu husababisha kushuka kwa usahihi kwa kiwango kikubwa zaidi kwenye AkaCE (−3.7pp), huku athari ikiongezeka kulingana na ukali wa ukosefu wa usawa. Uboreshaji wa LoRA huzalisha kushuka kwa kiwango kikubwa zaidi kwenye MELD na M3ED, wakati LMCF ina athari kubwa zaidi kwenye AkaCE (−14.1pp mF1), ambapo viashiria vya prosodi na vya kuona vinakamilisha maandishi machache, na inachangia kwa kiasi kwenye MELD (−2.7pp mF1). Majaribio ya M3ED yanatumia ingizo la maandishi pekee, kwa hivyo uondoaji vipengele wa LMCF hautumiki.

Matokeo Muhimu Ukusanyaji wa prototaipu ni nyongeza yenye athari kubwa zaidi kwenye AkaCE (−3.7pp Usahihi, −4.0pp mF1 inapoondolewa), huku faida zikiongezeka kulingana na ukali wa ukosefu wa usawa (AkaCE 25:1 > MELD 18:1 > M3ED 11:1). Uboreshaji wa LoRA unazalisha kushuka kwa kijenzi kukubwa zaidi (−3.9pp usahihi na −7.6pp mF1 kwenye MELD inapoondolewa). Uwekaji maelezo unaoongozwa na LLM una athari kubwa zaidi kwenye AkaCE (−14.1pp mF1), ambapo viashiria vya kuona na vya kiimbo ni muhimu kwa mazingira yenye rasilimali chache, na unanufaisha MELD kwa kiasi (−2.7pp mF1).

## 4.5 Ujumlishaji wa Seti Mbalimbali za Data

Tunatathmini uhamishaji wa seti mbalimbali za data bila mafunzo ya awali kati ya seti tatu za data zinazoshiriki taksonomia ya Ekman ya madarasa 7 (Jedwali 8). Ubora wa uhamishaji unatofautiana na umbali wa lugha: M3ED→MELD inafikia usahihi wa 52.3% na 37.4% mF1, ikipendekeza uhamishaji kati ya lugha kwa sehemu, huku MELD→AkaCE ikifikia usahihi wa 52.2% lakini 23.3% tu mF1, ikionyesha utabiri wa darasa la wengi. Modeli zilizofunzwa kwa Kiakan zinafikia usahihi wa 46.7–49.7% kwenye vigezo vya Kiingereza na Kichina licha ya sampuli za mafunzo 3.9k pekee. Matokeo haya yanathibitisha kwamba uwakilishi wa lugha nyingi wa Gemma-3 unawezesha uhamishaji fulani wa hisia kati ya lugha, lakini ubora unategemea umbali wa kitipolojia wa lugha.

## 4.6 Mifumo ya Hisia Kati ya Lugha

Majaribio yetu ya lugha nyingi yanafichua mifumo ya kawaida na ile mahususi kwa utamaduni (tazama Sehemu ya 4.7 kwa matriki ya kina ya mkanganyiko). Miundo ya ulimwengu wote inajumuisha mkanganyiko thabiti unaotokana na msisimko (hasira/karaha, furaha/mshangao) katika lugha zote.

Tofauti mahususi kwa lugha ni kubwa. M3ED ya Kichina inaonyesha ufyonzaji wa upande wowote ulio juu zaidi kwa kiasi kikubwa kuliko MELD ya Kiingereza (wastani wa kiwango 40% dhidi ya 22%), ikiwa na mapengo makubwa zaidi kwenye Furaha→Upande wowote (56% dhidi ya 18%) na Hofu→Upande wowote (53% dhidi ya 32%), sanjari na kujizuia kihisia kiutamaduni (Tsai et al., 2007). AkaCE (Kiakan) inaonyesha muundo tofauti kwa ubora: badala ya kukandamiza hisia kuelekea upande wowote, inaonyesha mkanganyiko unaotokana na msisimko—Hofu↔Karaha (25%/27%) ambao haupo katika Kiingereza na Kichina—ikipendekeza kwamba mipaka ya hisia za Kiakan imepangwa kwa msisimko badala ya valensi.

Unyeti wa muktadha pia unatofautiana katika lugha zote: M3ED inafaidika zaidi na madirisha marefu ya muktadha, MELD inaonyesha unyeti mdogo, na AkaCE ni bora katika muktadha mfupi (muktadha=2), ikipendekeza kwamba madirisha bora ya muktadha yanapaswa kubadilishwa kulingana na muundo wa mazungumzo badala ya kutumia thamani isiyobadilika. Kiambatisho A kinatenga mifumo ya ufyonzaji wa upande wowote mahususi kiutamaduni kupitia mikengeuko ya kila hisia kutoka wastani wa kila seti ya data (Kielelezo 6).

p08-01.png

Jedwali la 3: Ulinganisho na mbinu za msingi wa grafu na muunganisho kwenye MELD. UniMER inafikia usahihi wa 71.1%, F1 yenye uzani wa 70.7%, na F1 jumla ya 58.7% (bora kati ya mbegu 5; wastani±mkengeuko: 70.7±0.4% / 70.3±0.5% / 57.3±1.3%). Bora zaidi kwa herufi nzito, ya pili imepigiwa mstari.

p08-02.png

Jedwali la 4: Ulinganisho wa hali ya juu zaidi kwenye M3ED (Kichina). Misingi inaripoti vipimo vya jumla tu; F1 ya kila darasa haipatikani katika machapisho asili. UniMER inafikia usahihi wa 56.9% (+3.3pp juu ya MERC-PLTAF) na 56.1% wF1 (+3.8pp juu ya DialogueRNN), kwa kutumia ingizo la maandishi pekee. UniMER F1 ya kila darasa (mbegu bora): Neu 63.0, Ang 65.5, Sur 57.8, Sad 46.4, Hap 38.6, Dis 36.4, Fea 15.7. Wastani±mkengeuko wa mbegu 5: 56.3±0.7% / 45.9±0.3% / 55.5±0.4%.

p08-03.png

Jedwali la 5: Ulinganisho wa hali ya juu zaidi kwenye AkaCE (Kiakan). Msingi wa AkaCE ni modeli bora zaidi ya Uunganishaji wa Transformer ya namna nyingi (Maandishi+Sauti+Video) kutoka Sasu et al. (2025). UniMER inafikia 45.0% F1 jumla (+13.3pp juu ya msingi). F1 ya Hofu inapanda kutoka 0.08% hadi 58.1%, Karaha kutoka 0.02% hadi 40.0%. Seti ndogo za majaribio kwa madarasa adimu (Karaha: 11, Hofu: 16, Mshangao: 26) hutoa tofauti kubwa ya kila darasa; wastani wa mbegu 5 (57.2±1.1% usahihi, 43.2±1.5% mF1, 55.3±1.4% wF1) hutoa makadirio thabiti zaidi.

## 4.7 Uchambuzi wa Makosa na Mifumo ya Mkanganyiko

Matriki za mkanganyiko (Kielelezo 3, Kielelezo 4, Kielelezo 5), zinafichua mifumo mahususi ya dataseti. Kwenye MELD, hisia adimu mara nyingi huainishwa vibaya kama Upande wowote (Hofu→Upande wowote 32%, Karaha→Upande wowote 22%). Kwenye M3ED, ufyonzaji wa upande wowote unajitokeza zaidi (Furaha→Upande wowote 56%, Hofu→Upande wowote 53%), sanjari na kujizuia kihisia kwa Kichina (Tsai et al., 2007); mkanganyiko mtambuka kati ya hisia hasi pia unajulikana—Hofu→Huzuni 19%, Karaha→Hasira 13%—ikionyesha mipaka hafifu ya hisia hasi katika Kichina, huku Mshangao ukifikia usahihi wa juu zaidi (57%), yumkini kutokana na viashiria bainifu vya kiisimu. Kwenye AkaCE, ukosefu wa uwiano wa 25:1 unazalisha utawala mkubwa wa upande wowote (Furaha→Upande wowote 69%), ingawa UniMER inafanikisha utambuzi wa maana kwenye madarasa yote saba ikijumuisha yale adimu zaidi; seti ndogo za majaribio kwa Karaha (11) na Hofu (16) hutoa tofauti kubwa ya kila darasa, na Hofu na Karaha zinaonyesha mkanganyiko wa kipekee wa pande mbili (25% na 27%), ikipendekeza viashiria vya kiarudhi vinavyoshirikiwa kwa hisia hizi hasi zenye msisimko mkubwa.

p08-04.png

Jedwali 6: Ulinganisho na mbinu za msingi wa SFT na msingi wa LLM kwenye MELD. UniMER inafikia 70.7% ya F1 yenye uzani, ikilinganishwa na 71.9% ya DialogueLLM na 67.6% ya SpeechCueLLM. Matokeo bora yameandikwa kwa herufi nzito; ya pili bora yamepigwa mstari.

## 5 Hitimisho

Ugunduzi mkuu wa kazi hii ni kwamba lugha asilia ni kiolesura cha ulimwengu mzima chenye ufanisi mkubwa kwa utambuzi wa hisia za namna nyingi. Kubadilisha viashiria vya kuona, vya sauti, na vya usoni kuwa maelezo ya maandishi huruhusu LLM moja iliyorekebishwa kwa LoRA kushughulikia namna na lugha zote, na kufikia utendaji wa hali ya juu wa macro-F1 na wa darasa adimu, na F1 yenye uzani yenye ushindani, katika vigezo vitatu katika familia tatu za lugha chini ya ukosefu mkubwa wa usawa wa darasa, huku ikitumia 2.4% tu ya vigezo vinavyoweza kufunzwa. Uwekaji mkusanyiko wa uangalifu wa prototaipu ya darasa huhakikisha uwakilishi huu wa pamoja unahudumia hisia zote kwa usawa, na mafanikio yakiongezeka kulingana na ukali wa ukosefu wa usawa (AkaCE +4.0pp, MELD +1.4pp, M3ED +0.4pp mF1).

p09-01.png

Jedwali 7: Uondoaji vipengele (mbegu 42). "All" ni mfumo kamili wa UniMER wenye uwekaji mkusanyiko wa prototaipu ya darasa. Safu ya "w/o Proto Pool" inatumia uwekaji mkusanyiko wa kawaida wa vichwa vingi; uondoaji vipengele unaofuata (ulioingizwa ndani) unaondoa kipengele kimoja kwa wakati kutoka kwa usanidi huu wa msingi. Uwekaji mkusanyiko wa Proto unatoa mafanikio makubwa zaidi kwenye AkaCE (−3.7pp Usahihi, −4.0pp mF1 inapoondolewa), yakiongezeka kulingana na ukali wa ukosefu wa usawa. Uboreshaji wa LoRA unazalisha kushuka kukubwa zaidi kwa vipengele (−3.9pp Usahihi, −7.6pp mF1 kwenye MELD). Maingizo yaliyowekwa alama "–" kwa M3ED yanaonyesha kuwa uwekaji maelezo unaoongozwa na LLM hautumiki: faili za video za M3ED hazisambazwi kwa umma kwa sababu ya vizuizi vya hakimiliki, kwa hivyo majaribio yote ya M3ED yanatumia ingizo la maandishi pekee.

p09-02.png

Jedwali 8: Uhamishaji wa seti ya data mtambuka bila mafunzo ya awali kati ya seti tatu za data zinazoshiriki taksonomia ya Ekman ya darasa 7. Maingizo ya herufi nzito yanaashiria utendaji wa ndani ya kikoa kwa uwekaji mkusanyiko wa prototaipu ya darasa. M3ED→MELD inafikia usahihi wa 52.3% na 37.4% mF1, ikipendekeza uhamishaji kati ya lugha kwa sehemu, huku MELD→AkaCE ikifikia usahihi wa 52.2% lakini 23.3% tu ya mF1, ikionyesha utabiri wa darasa la wengi. Modeli zilizofunzwa kwa AkaCE zinafikia usahihi wa 46.7–49.7% kwenye vigezo vya Kiingereza na Kichina licha ya sampuli 3.9k tu za mafunzo.

Uchambuzi kati ya lugha unaonyesha kuwa hisia ni za ulimwengu wote zaidi na pia ni mahususi zaidi kwa utamaduni kuliko mifumo ya sasa inavyodhani: mikanganyiko inayotokana na msisimko hutokea katika familia zote tatu za lugha, huku wazungumzaji wa Kichina mara nyingi zaidi wakificha hisia kuelekea upande wowote na wazungumzaji wa Kiakan wakionyesha mikanganyiko ya kiimbo ambayo haipo katika Kiingereza. Kizuizi kikuu katika utambuzi wa hisia za lugha nyingi ni uwakilishi wa data, si uwezo wa modeli. Tunapendekeza kwamba dhana hii ya "maandishi kama kiolesura cha ulimwengu wote" inaenea zaidi ya utambuzi wa hisia na tunatoa msimbo na modeli zetu ili kuwezesha uchunguzi zaidi.

p09-03.png

Kielelezo 3: Matriki ya mkanganyiko kwa MELD (madarasa 7, 18:1).

p09-04.png

Kielelezo 4: Matriki ya mkanganyiko kwa M3ED (madarasa 7, 11:1).

p09-05.png

Kielelezo 5: Matriki ya mkanganyiko kwa AkaCE (madarasa 7, 25:1).

## 6 Mapungufu

Majaribio ya M3ED yanatumia ingizo la maandishi pekee kwa sababu faili za video hazisambazwi kwa umma kutokana na vikwazo vya hakimiliki (Zhao et al., 2022), hivyo kupunguza tathmini kamili ya namna nyingi kwenye kigezo hicho. Aidha, hakuna hata moja kati ya seti tatu za data inayotoa maelezo ya wasifu wa mzungumzaji (k.m., umri, jinsia, sifa za utu), hivyo modeli yetu haiwezi kutumia maarifa ya awali ya kiwango cha mzungumzaji ambayo yanaweza kufaidi utambuzi wa hisia katika mazungumzo marefu.

## 7 Taarifa ya Maadili

Tunatambua na kuwashukuru Poria et al. (Poria et al., 2019), Zhao et al. (Zhao et al., 2022), na Sasu et al. (Sasu et al., 2025) kwa kazi yao muhimu katika kuunda na kushiriki seti za data za MELD, M3ED, na AkaCE. MELD imepewa leseni chini ya GNU General Public License v3.0, M3ED inapatikana kwa umma chini ya masharti yake ya awali ya utoaji, na AkaCE inapatikana kwa umma. Mfumo wetu wa usindikaji wa awali wa multimodal hutumia zana zinazopatikana kwa umma, ikiwa ni pamoja na OpenFace (Baltrušaitis et al., 2018) kwa uchimbaji wa Vitengo vya Vitendo vya uso na Gemma-3n-E4B-it kwa uundaji wa maelezo ya kuona, ikifanya kazi tu kwenye data za video zilizopo bila kukusanya taarifa binafsi mpya.

Ingawa kazi yetu inategemea seti za data za utafiti zinazopatikana kwa umma zenye itifaki za kimaadili zilizoimarishwa, tunatambua wasiwasi mpana unaozunguka teknolojia za utambuzi wa hisia, kama ilivyojadiliwa na Stark na Hutson (2022) na Stark na Hoey (2021). Zikitumika katika mazingira ya ulimwengu halisi, mifumo kama hiyo inaweza kuibua mazingatio ya kimaadili yanayohusiana na faragha ya mtumiaji, ridhaa ya ufahamu, na mwegemeo kialgoriti. Tunasisitiza kwamba matumizi yoyote ya kivitendo yanapaswa: (1) kupata ridhaa ya ufahamu iliyo wazi kwa uchambuzi wa hisia na usindikaji wa data za usoni; (2) kutekeleza ulinzi sahihi wa faragha, ikiwemo ufichodata tambulishi na uhifadhi salama; (3) kutathmini na kupunguza upendeleo unaowezekana wa kidemografia; na (4) kuzingatia kanuni husika na miongozo ya kimaadili.

Tumejitolea kwa uwazi katika mbinu zetu za utafiti, vyanzo vya data, na vikwazo. Misimbo na nyenzo zote zimetolewa kwenye GitHub na HuggingFace Hub chini ya leseni ya programu huria ya MIT ili kuwezesha uthibitishaji huru na utumiaji tena unaowajibika. Kazi ya baadaye inapaswa kuweka kipaumbele uthibitishaji wa tamaduni mbalimbali kwenye seti za data tofauti zaidi na kuunda mikakati thabiti ya kupunguza upendeleo ili kuhakikisha utendaji sawa katika makundi ya kidemografia.

## Maelezo

* Kwa sasa katika Microsoft, Redmond, USA

1 Msimbo unapatikana katika https://github.com/davidanastasiu/unimer.

2 https://github.com/declare-lab/MELD/blob/master/LICENSE

3 https://github.com/aim3-ruc/rucm3ed

4 https://github.com/sasudavid/AkaCE

5 https://github.com/davidanastasiu/unimer

## Marejeo

Tadas Baltrušaitis, Amir Zadeh, Yao Chong Lim, and Louis-Philippe Morency. 2018. Openface 2.0: Facial behavior analysis toolkit. In Proceedings of the 13th IEEE International Conference on Automatic Face and Gesture Recognition, pages 59–66.

Zebang Cheng, Zhi-Qi Cheng, Jun-Yan He, Jingdong Sun, Kai Wang, Yuxiang Lin, Zheng Lian, Xiaojiang Peng, and Alexander G. Hauptmann. 2024. Emotion-llama: Multimodal emotion recognition and reasoning with instruction tuning. In Advances in Neural Information Processing Systems, volume 37, pages 110805–110853. Curran Associates, Inc.

Yin Cui, Menglin Jia, Tsung-Yi Lin, Yang Song, and Serge Belongie. 2019. Class-balanced loss based on effective number of samples. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 9268–9277.

Soumya Dutta and Sriram Ganapathy. 2025. LLM supervised pre-training for multimodal emotion recognition in conversations. In ICASSP 2025 - IEEE International Conference on Acoustics, Speech and Signal Processing, pages 1–5. IEEE.

Paul Ekman. 1992. An argument for basic emotions. Cognition & Emotion, 6(3-4):169–200.

Yumeng Fu, Junjie Wu, Zhongjie Wang, Meishan Zhang, Yulin Wu, and Bingquan Liu. 2025. BeMERC: Behavior-aware MLLM-based framework for multimodal emotion recognition in conversation. arXiv preprint arXiv:2503.23990.

Deepanway Ghosal, Navonil Majumder, Alexander Gelbukh, Rada Mihalcea, and Soujanya Poria. 2020. COSMIC: COmmonSense knowledge for eMotion identification in conversations. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2470–2481, Online. Association for Computational Linguistics.

Deepanway Ghosal, Navonil Majumder, Soujanya Poria, Niyati Chhaya, and Alexander Gelbukh. 2019. DialogueGCN: A graph convolutional neural network for emotion recognition in conversation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 154–164, Hong Kong, China. Association for Computational Linguistics.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022a. Lora: Low-rank adaptation of large language models. In Proceedings of the International Conference on Learning Representations.

Guimin Hu, Ting-En Lin, Yi Zhao, Guangming Lu, Yuchuan Wu, and Yongbin Li. 2022b. UniMSE: Towards unified multimodal sentiment analysis and emotion recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jingwen Hu, Yuchen Liu, Jinming Zhao, and Qin Jin. 2021. MMGCN: Multimodal fusion via deep graph convolution network for emotion recognition in conversation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5666–5675. Association for Computational Linguistics.

Zilong Huang, Man-Wai Mak, and Kong Aik Lee. 2024. Mm-nodeformer: Node transformer multimodal fusion for emotion recognition in conversation. In Proceedings of Interspeech 2024, pages 4069–4073. ISCA.

Rachael E. Jack, Oliver G. B. Garrod, Hui Yu, Roberto Caldara, and Philippe G. Schyns. 2012. Facial expressions of emotion are not culturally universal. Proceedings of the National Academy of Sciences, 109(19):7241–7244.

Taewoon Kim and Piek Vossen. 2021. Emoberta: Speaker-aware emotion recognition in conversation with roberta. Preprint, arXiv:2108.12009.

Yoon Kim. 2014. Convolutional neural networks for sentence classification. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing, pages 1746–1751. Association for Computational Linguistics.

Shanglin Lei, Guanting Dong, Xiaoping Wang, Keheng Wang, Runqi Qiao, and Sirui Wang. 2023. Instructerc: Reforming emotion recognition in conversation with multi-task retrieval-augmented large language models. arXiv preprint arXiv:2309.11911.

Jiangnan Li, Zheng Lin, Peng Fu, and Weiping Wang. 2021. Past, present, and future: Conversational emotion recognition through structural modeling of psychological knowledge. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 1204–1214, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Zaijing Li, Fengxiao Tang, Ming Zhao, and Yusen Zhu. 2022. EmoCaps: Emotion capsule based model for conversational emotion recognition. In Findings of the Association for Computational Linguistics: ACL 2022. Association for Computational Linguistics.

Yuxiang Lin and Shunchao Zheng. 2025. MER-Factory: Automated factory for multimodal emotion recognition and reasoning data. Software, version 0.1.0.

Hui Ma, Jian Wang, Hongfei Lin, Bo Zhang, Yijia Zhang, and Bo Xu. 2024a. A transformer-based model with self-distillation for multimodal emotion recognition in conversations. IEEE Transactions on Multimedia, 26:776–788.

Wenxuan Ma, Shuang Li, Lincan Cai, and Jingxuan Kang. 2024b. Learning modality knowledge alignment for cross-modality transfer. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 33777–33793. PMLR.

Ziyang Ma, Zhisheng Zheng, Jiaxin Ye, Jinchao Li, Zhifu Gao, ShiLiang Zhang, and Xie Chen. 2024c. emotion2vec: Self-supervised pre-training for speech emotion representation. In Findings of the Association for Computational Linguistics: ACL 2024, pages 15747–15760, Bangkok, Thailand. Association for Computational Linguistics.

Navonil Majumder, Soujanya Poria, Devamanyu Hazarika, Rada Mihalcea, Alexander Gelbukh, and Erik Cambria. 2019. Dialoguernn: An attentive rnn for emotion detection in conversations. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 33, pages 6818–6825.

Yuzhao Mao, Guang Liu, Xiaojie Wang, Weiguo Gao, and Xuan Li. 2021. DialogueTRM: Exploring multimodal emotional dynamics in a conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tao Meng, Fuchen Zhang, Yuntao Shou, Hongen Shao, Wei Ai, and Keqin Li. 2024. Masked graph learning with recurrent alignment for multimodal emotion recognition in conversation. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 32:4298–4312.

Kun Peng, Cong Cao, Hao Peng, Guanlin Wu, Zhifeng Hao, Lei Jiang, Yanbing Liu, and Philip S. Yu. 2025. Emotion transfer with enhanced prototype for unseen emotion recognition in conversation. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 596–608, Suzhou, China. Association for Computational Linguistics.

Soujanya Poria, Erik Cambria, Devamanyu Hazarika, Navonil Majumder, Amir Zadeh, and Louis-Philippe Morency. 2017. Context-dependent sentiment analysis in user-generated videos. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (ACL), pages 873–883.

Soujanya Poria, Devamanyu Hazarika, Navonil Majumder, Gautam Naik, Erik Cambria, and Rada Mihalcea. 2019. Meld: A multimodal multi-party dataset for emotion recognition in conversations. In Minjie Ren, Xiangdong Huang, Wenhui Li, Dan Song, and Weizhi Nie. 2022. Lr-gcn: Latent relation-aware graph convolutional network for conversational emotion recognition. IEEE Transactions on Multimedia, 24:4422–4432.

David Sasu, Zehui Wu, Ziwei Gong, Run Chen, Pengyuan Shi, Lin Ai, Julia Hirschberg, and Natalie Schluter. 2025. Akan cinematic emotions (ACE): A multimodal multi-party dataset for emotion recognition in movie dialogues. In Findings of the Association for Computational Linguistics: ACL 2025, pages 9820–9831. Association for Computational Linguistics.

Luke Stark and Jesse Hoey. 2021. The ethics of emotion in artificial intelligence systems. In Proceedings of the 2021 ACM conference on fairness, accountability, and transparency, pages 782–793.

Luke Stark and Jevan Hutson. 2022. Physiognomic artificial intelligence. Fordham Intell. Prop. Media & Ent. LJ, 32:922.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, and 1 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Jeanne L. Tsai, Felicity F. Miao, Emma Seppala, Helene H. Fung, and Dannii Y. Yeung. 2007. Influence and adjustment goals: Sources of cultural differences in ideal affect. Journal of Personality and Social Psychology, 92(6):1102–1117.

ChengYan Wu, Yiqiang Cai, Yang Liu, Pengxu Zhu, Yun Xue, Ziwei Gong, Julia Hirschberg, and Bolei Ma. 2025a. Multimodal emotion recognition in conversations: A survey of methods, trends, challenges and prospects. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 6257–6274. Association for Computational Linguistics.

Yuezhou Wu, Siling Zhang, and Pengfei Li. 2025b. Multi-modal emotion recognition in conversation based on prompt learning with text-audio fusion features. Scientific Reports, 15:8855.

Zehui Wu, Ziwei Gong, Lin Ai, Pengyuan Shi, Kaan Donbekci, and Julia Hirschberg. 2025c. Beyond silent letters: Amplifying LLMs in emotion recognition with vocal nuances. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 2202–2218, Albuquerque, New Mexico. Association for Computational Linguistics.

Yunhe Xie, Chengjie Sun, Ziyi Cao, Bingquan Liu, Zhenzhou Ji, Yuanchao Liu, and Lili Shan. 2025.

A dual contrastive learning framework for enhanced multimodal conversational emotion recognition. In Proceedings of the 31st International Conference on Computational Linguistics, pages 4055–4065, Abu Dhabi, UAE. Association for Computational Linguistics.

Amir Zadeh, Paul Pu Liang, Navonil Mazumder, Soujanya Poria, Erik Cambria, and Louis-Philippe Morency. 2018. Memory fusion network for multi-view sequential learning. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 32.

Yazhou Zhang, Mengyao Wang, Youxi Wu, Prayag Tiwari, Qiuchi Li, Benyou Wang, and Jing Qin. 2025. Dialoguellm: Context and emotion knowledge-tuned large language models for emotion recognition in conversations. Neural Networks, 192:107901.

Jinming Zhao, Tenggan Zhang, Jingwen Hu, Yuchen Liu, Qin Jin, Xinchao Wang, and Haizhou Li. 2022. M3ED: Multi-modal multi-scene multi-label emotional dialogue database. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5699–5710. Association for Computational Linguistics.

Shihao Zou, Xianying Huang, Xudong Shen, and Hankai Liu. 2022. Improving multimodal fusion with main modal transformer for emotion recognition in conversation. Knowledge-Based Systems, 258:109978.

## A Uchambuzi wa Makosa na Mifumo ya Mkanganyiko

Matriki za mkanganyiko za MELD, M3ED, na AkaCE zinaonekana katika Sehemu ya 4.7 (Kielelezo 3, Kielelezo 4, na Kielelezo 5, mtawalia). Mifumo muhimu mahususi ya MELD zaidi ya ile iliyojadiliwa katika Sehemu ya 4.7—zaidi ya ufyonzaji wa upande wowote, Huzuni→Hasira (8%) na Karaha→Hasira (16%)—inaonyesha mkanganyiko miongoni mwa hisia za valensi hasi zinazoshiriki viashiria sawa vya msamiati katika mazungumzo ya sitcom ya Kiingereza. Kielelezo 6 kinatenga athari hizi mahususi za kitamaduni kutoka kwa viwango ghafi vya mkanganyiko kwa kupanga, kwa kila hisia, jinsi kiwango chake cha ufyonzaji wa upande wowote kinavyokengeuka kutoka kwa wastani wa jumla wa seti ya data; hii inaondoa ugumu wa jumla wa seti ya data kama kigezo cha kutatanisha na kuangazia ni mikanganyiko ipi ya ufyonzaji wa upande wowote na inayotegemea msisimko ni ya kitamaduni hasa badala ya kuwa ya kiulimwengu.

## B Maelezo ya Uwekaji Manukuu wa Multimodal unaoongozwa na LLM

Sehemu hii inatoa maelezo kamili ya utekelezaji wa mchakato wa kuandika maneno ya maelezo uliofupishwa katika Algorithm 1 na Sehemu 3.2.

p13-01.png

Kielelezo 6: Mkengeuko wa viwango vya ufyonzaji wa upande wowote kwa kila hisia kutoka kwa wastani wa kila seti ya data (MELD µ=22%, M3ED µ=40%, AkaCE µ=38%), ukitenga mifumo mahususi ya kitamaduni kutoka kwa ugumu wa jumla wa seti ya data. M3ED ya Kichina inaonyesha ziada ya +16.3pp kwa Furaha→Upande wowote na +13.4pp kwa Hofu→Upande wowote, sanjari na kujizuia kihisia kwa kitamaduni (Tsai et al., 2007). AkaCE inaonyesha ufyonzaji usio na uwiano wa Furaha→Upande wowote (+31.2pp) na Mshangao→Upande wowote (+15.9pp), wakati Hofu badala yake inachanganywa na Karaha (−31.7pp), ikipendekeza mifumo ya mkanganyiko inayotegemea msisimko badala ya kukandamiza katika Kiakan.

Ugunduzi wa Kilele cha AU. Tunatoa AU fremu kwa fremu kwa kutumia OpenFace (Baltrušaitis et al., 2018), kisha tunatumia ugunduzi wa kilele (scipy.signal.find_peaks, kizingiti τ=0.8) kufuatia MER-Factory (Lin and Zheng, 2025; Cheng et al., 2024). Miundo ya uamilishaji wa AU kwenye vilele imeoanishwa na kategoria za hisia (k.m., AU06+AU12 → furaha).

Maelekezo Mahususi kwa Njia. Gemma-3n-E4B-it inachambua sauti, fremu ya kilele, na video kwa kujitegemea. Maelekezo yote yanaomba tu vipengele vinavyoonekana bila kuweka lebo za hisia. Maingizo hayo manne ni:

p<sub>audio</sub>: "Describe all audible characteristics in this clip. If speech is present, describe the speaker's pitch contour (rising, falling, flat, tonal variations), speech rate (rushed, hesitant, steady), voice quality (tense, breathy, trembling, loud, soft), rhythm and emphasis patterns, and any non-verbal vocalizations (pauses, sighs, laughter, exclamations). If speech is absent or minimal, describe background music (tempo, key mode, instrumentation, dynamics) and ambient sounds (silence, environmental noise, sound effects)."

p<sub>image</sub>: "Describe the person's observable facial configuration (brow position, eye openness, mouth shape, muscle tension), body posture, hand gestures, and gaze direction. "

p<sub>video</sub>: "Describe what happens in this video clip. Note changes over time in the speaker's facial configuration, body movement, gestures, and spatial behavior toward others. "

p<sub>synth</sub>: "You are an expert in multimodal behavioral analysis across cultures. Given the following observational field notes, systematically organize the evidence by modality (audio, visual, video, facial action units). For each piece of evidence, describe what behavioral pattern it reflects, noting that the same cue can carry different meanings across languages and cultures. Produce a structured summary of all observed behavioral signals."

Maelekezo yote hayana upendeleo wa kitamaduni na hayana lebo; uainishaji wa hisia unaahirishwa kwa kiainishaji cha LoRA kinachosimamiwa (Sehemu ya 3.2). Hili linatenganisha mtazamo na uamuzi, na kuruhusu kiainishi kujifunza miungano ya ishara–hisia mahususi kwa utamaduni. Ingizo la usanisi linapokea muunganisho wa uchanganuzi wote wa namna na vilele vya hisia vinavyotokana na AU kama muktadha wake wa "Observational Field Notes".

## C Uwekaji wa Kina wa Mipangilio kwa Ajili ya Uwezekano wa Kurudia

Jedwali la 9 na 10 linaorodhesha vigezo vyote vya juu kwa mbinu zetu.

p14-01.png

Jedwali la 9: Usanidi wa kila seti ya data. Vigezo ambavyo havijaorodheshwa vinashirikiwa katika seti zote za data (Jedwali la 10). Mbegu za jedwali la SOTA ni mbegu yenye utendaji bora kutoka kwa tathmini ya mbegu 5.

p14-02.png

Jedwali la 10: Usanidi ulioshirikiwa katika seti zote za data. LoRA inatumika kwa projeksheni zote za umakini (Q, K, V, O) na tabaka za FFN (gate, up, down) katika vizuizi vyote 48 vya Transformer.
