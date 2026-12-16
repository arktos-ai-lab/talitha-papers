> Machine translation (sw) of "The Token Tax: Systematic Bias in Multilingual Tokenization" by Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, Cody Carroll, https://aclanthology.org/2026.africanlp-main.10/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kodi ya Kipashio Msingi: Upendeleo wa Kimfumo katika Ugawaji Vipashio Msingi vya Lugha Nyingi

Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, Cody Carroll

**Taasisi**  
Jessica M. Lundin1, Ada Zhang2, Nihal Karim2, Hamza Louzan2,  
Victor Wei2, David Ifeoluwa Adelani3, Cody Carroll2,4  
1Institute for Disease Modeling, Gates Foundation,  
2Data Institute, University of San Francisco,  
3Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair,  
4Department of Mathematics and Statistics, University of San Francisco  
Correspondence: 

## Muhtasari

Ukosefu wa ufanisi wa ugawaji wa tokeni unahusishwa na hasara za kimuundo kwa lugha zenye muundo tata wa kimofolojia na zenye rasilimali chache, hali inayovimba rasilimali za kikokotozi na kupunguza usahihi. Tunatathmini modeli 10 kubwa za lugha (LLMs) kwenye AfriMMLU (masomo 5; lugha 16 za Afrika) na kuonyesha kuwa uzazi wa vipashio msingi unatabiri usahihi kwa uaminifu. Uzazi wa juu unatabiri usahihi wa chini kwa uthabiti katika mifano yote na masomo yote. Pia tunaona kwamba mifano ya kufikiri (mfano, DeepSeek, o1) mara kwa mara hufanya vyema kuliko wenzake wasiofikiri katika lugha za rasilimali za juu na za chini katika seti ya data ya AfriMMLU, ikipunguza pengo la usahihi lililoonekana katika vizazi vya awali. Kwa upande wa uchumi, kuongezeka maradufu kwa vipashio msingi husababisha kuongezeka mara nne kwa gharama ya mafunzo na muda, na kuashiria "kodi ya kipashio msingi" inayokabiliwa na lugha nyingi. Matokeo haya yanahimiza utokenishaji unaozingatia mofolojia, bei ya haki, na benchmark za lugha nyingi kwa ajili ya uchakataji wa lugha asilia (NLP) wenye usawa.

## 1 Utangulizi

Uchanganuzi wa vipande hutumika kama safu ya msingi ya mifumo ya kisasa ya NLP, lakini unahusishwa na kutokuwa na usawa wa kimfumo unaoathiri kwa kiasi kikubwa lugha zenye muundo changamano wa kimofolojia na zenye rasilimali chache. Kazi iliyotangulia inathibitisha kwa uthabiti ugawaji vipashio msingi kama chanzo cha ukosefu wa usawa wa kikompyuta na kiuchumi (Ahia et al., 2023), ikiwa na athari zilizokadiriwa kuanzia hesabu za vipashio msingi zilizovimbiwa hadi uharibifu mkubwa wa utendaji kwa nukta za BLEU (Petrov et al., 2023; Ali et al., 2024). Kwa sababu umakini wa Transformer unapanuka kwa kipeo cha pili kwa urefu wa mlolongo, hata ongezeko dogo katika idadi ya vipashio msingi linaweza kuongeza mahitaji ya hesabu kwa kiasi kikubwa na kupunguza uwezo wa muktadha wa ufanisi (Keles et al., 2022). Kwa matokeo hayo, lugha zenye utata wa kimofolojia na viwango vya juu vya uzalishaji wa aina za maneno hukumbwa na hasara mchanganyiko ambazo ni vigumu kuzishinda kikamilifu ndani ya miundo ya Transformer inayotumika kwa upana (Sreedhar et al., 2023). Kazi ya hivi karibuni juu ya mikakati ya ugawaji vipande inayobadilika na kunyumbulika (k.m., MAGNET; FlexiTokens) inapendekeza mielekeo yenye matumaini ya kukabiliana na upungufu huu wa ufanisi, lakini mbinu hizi bado si za kawaida katika mafunzo ya LLM ya lugha nyingi kwa kiwango kikubwa na bado kwa kiasi kikubwa hazijatathminiwa kwenye lugha za Afrika zenye rasilimali chache (Ahia et al., 2024; Owodunni et al., 2025).

Tofauti hizi zinaathiri hasa lugha zenye mofolojia tajiri, ambapo mofolojia ungamanishi na ungamanishi-unganishi husababisha ukosefu wa ufanisi wa kimfumo wa utokenishaji. Tofauti za kiufundi hutafsiri moja kwa moja katika kutengwa kiuchumi kupitia kile tunachokiita "kodi ya kipashio msingi", gharama za juu mno za mafunzo na makisio zinazopimwa kwa dola na tani za CO<sub>2</sub>, na uwakilishi mdogo wa kimfumo katika uwezo wa mfano unaoathiri mabilioni ya wasemaji duniani kote.

Gharama inayokubalika ya kufunza mfano mdogo-wastani au mfano mkubwa wa kisasa inaweza kufikia kwa urahisi $1M (mwezi 1) hadi $100M (∼miezi 3) kwa kutumia hasa vipashio msingi vya Kiingereza (angalia Kiambatisho C kwa utoaji wa makadirio kutoka mahitaji ya petaFLOP-day yaliyoripotiwa hadharani na bei sanifu ya kompyuta ya wingu). Ikiwa badala yake tutafunza kwa lugha yenye vipashio msingi mara 2× au 5× zaidi kwa maudhui yale yale, gharama za kikokotoo za kiduara cha O(n2 ) cha Transformer husababisha ongezeko la mara 4× au 25× katika matumizi ya nishati, gharama ya dola, muda wa mafunzo, na utoaji wa CO<sub>2</sub> ikilinganishwa na Kiingereza. Katika mfano huu, gharama inakuwa $4-25M (miezi 4-miaka 2) au $400M-2.5B (miaka 1-6), mtawalia.

Mchango wetu hapa ni kama ifuatavyo:

Tunapanua uchambuzi uliopita wa uzazi na usahihi hadi kwenye mifano 10 na lugha 16, tukithibitisha uzazi kama kiashiria kinachotegemewa cha usahihi wa MCQA.

Tunafanya ulinganisho wa kwanza wa kiwango kikubwa wa athari za utokenishaji kwa LLM zinazotumia hoja dhidi ya zile zisizotumia hoja kwenye AfriMMLU, tukionyesha kuwa uwezo wa hoja unapunguza kwa kiasi kikubwa lakini hauondoi upendeleo wa utokenishaji.

Tunakadiria athari za kiuchumi za uzembe wa utokenishaji, tukionyesha jinsi "kodi ya kipashio msingi" inavyotengeneza vizuizi kwa maendeleo ya NLP ya lugha nyingi.

Tunatoa seti za data za umma zinazojumuisha: (i) matokeo ya modeli kutoka kwenye kigezo cha AfriMMLU ikijumuisha modeli za hoja, (ii) vipimo kamili vya utenganishaji wa tokeni.

## 2 Kazi Zinazohusiana

Athari ya utenganishaji wa alama kwenye utendaji wa mifano ya lugha nyingi imepata makini zaidi. Petrov et al. (2023) walionyesha kuwa vigawanyaji vya ishara vinaweka lugha zisizo za Kiingereza katika hali duni, huku urefu wa maandishi ukizidi mara 15 kwa baadhi ya jozi za lugha. Rust et al. (2021) walionyesha kuwa ubora wa kitenganishi cha alama unaathiri sana utendaji wa hatua zinazofuata, wakigundua kuwa lugha zenye muundo mgumu wa neno zinakumbwa na upungufu wa uwakilishi wa msamiati na mikakati duni ya ugawaji. Ali et al. (2024) walifanya majaribio mengi ya kufuta sehemu ya mfano yakionyesha kuwa chaguo la kitenganishi cha alama kunaweza kuathiri utendaji wa hatua zinazofuata na kuongeza gharama za mafunzo kwa asilimia 68. Uchambuzi wao ni kwa lugha za Ulaya ambazo zina usambazaji tofauti wa uzazi kuliko lugha za Afrika, lengo la kazi hii.

Joshi et al. (2020) waligawanya lugha katika viwango sita vya rasilimali, wakionyesha kuwa 88% ya lugha za dunia zinaangukia katika kategoria ya chini kabisa. Ukosefu huu wa usawa wa kimfumo unahusiana kwa nguvu na ufanisi wa tokenization, ikipendekeza kuwa kushughulikia tokenization kunaweza kuboresha kwa kiasi kikubwa usawa katika teknolojia ya lugha.

Vigezo vya hivi karibuni vimeanza kushughulikia pengo la tathmini kwa lugha za Afrika (Adelani et al., 2025; Singh et al., 2025; Alhanai et al., 2024; Adebara et al., 2025; Beyene et al., 2025; Team et al., 2022). Ingawa viwango hivi vinatathmini vipengele mbalimbali vya utendaji wa lugha nyingi, kuanzia maswali ya maarifa yanayohusiana na utamaduni hadi kazi za usemi, kwa ujumla vinalenga kuandika kumbukumbu za pengo la utendaji bila kuchunguza kwa utaratibu tofauti za msingi za tokenization. Kazi yetu inakamilisha juhudi hizi kwa kuunganisha waziwazi ufanisi wa tokenization na kushuka kwa utendaji, ikifichua kuwa sehemu kubwa ya pengo la utendaji linaloonekana linaweza kuhusishwa na upendeleo wa kimfumo wa tokenization badala ya vikwazo vya uwezo wa mfano.

Ingawa ugumu wa kikokotozi wa Transformer umethibitishwa vyema (Vaswani et al., 2017), athari za kiuchumi za uzembe wa utokenishaji bado hazijachunguzwa kwa kina. Kazi yetu inaziba pengo hili kwa kukadiria kwa idadi upungufu wa utendaji na gharama za kifedha, ikionyesha jinsi chaguo za kiufundi zinavyotengeneza vizuizi vya kiuchumi kwa maendeleo sawa ya NLP.

## 3 Mpangilio wa Majaribio

## 3.1 Seti ya Data na Lugha

AfriMMLU (Adelani et al., 2025) inajumuisha maswali 9,000 ya chaguzi nyingi katika masomo 5: hesabu za msingi, ukweli wa kimataifa, jiografia ya shule ya upili, uchumi wa jumla wa shule ya upili, na sheria za kimataifa. Kigezo hiki kinajumuisha lugha 16 za Kiafrika ambazo zinajumuisha familia nyingi za lugha ikiwa ni pamoja na Niger-Congo (mfano, Kiswahili, Yoruba, Zulu), Afro-Asiatic (mfano, Amharic, Hausa), na Nilo-Saharan, ikitoa utofauti mkubwa wa aina. Kila somo lina maswali kati ya 1,500 na 2,000, yaliyotafsiriwa kitaalamu na wazungumzaji asilia na uthibitisho wa ubora.

## 3.2 Uchaguzi wa Mfano

Tunatathmini mifano 10 inayojumuisha makundi matatu ili kuwezesha ulinganishaji, ikijumuisha LLM za jumla (Llama 3.1 405B, Gemini 1.5 Pro, Claude Sonnet 3.5, DeepSeek V3, GPT-4o, Qwen 2.5 32B) na zile zinazolenga lugha nyingi (Aya 23 35B, Pixtral 12B). Pia tunajumuisha mifano ya hoja (DeepSeek R1, OpenAI o1) ili kujaribu ikiwa uwezo wa hoja ulioboreshwa unapunguza kushuka kwa utendaji unaohusiana na ugawaji vipande. Ikiwa miundo ya hoja inaonyesha mapengo yaliyopungua licha ya uzembe sawa wa uchanganuzi wa vipande, hii ingedokeza kuwa maendeleo ya kiusanifu yanaweza kupunguza kwa kiasi vikwazo vya kichanganua vipande.

## 3.3 Vipimo na Uchambuzi

Kipimo chetu kikuu ni Uzazi (F = T / W), idadi wastani ya vipashio msingi kwa kila neno, kinachopima ufanisi wa ugawaji vipashio msingi. Uzazi mdogo unaonyesha ugawaji wa ishara bora zaidi kwa lugha husika. Uchambuzi wetu pia unajumuisha usahihi wa bila-mfano wa kazi za MCQA kwa kutumia kiolezo cha ingizo kilichoelezwa katika Kiambatisho.

Tofauti za utendaji huhesabiwa kama tofauti kati ya usahihi wa Kiingereza na Kifaransa na usahihi wa wastani katika lugha zote 16 za Afrika kwa kila mchanganyiko wa mfano na somo. Kiingereza na Kifaransa hapa hutoa msingi karibu na ufanisi bora wa utenganishaji wa tokeni. Msingi wa "Random" wa 25% unawakilisha uwezekano wa kubahatisha jibu sahihi kwa nasibu kwa maswali ya chaguzi nyingi yenye chaguo 4.

## 3.4 Mbinu za Takwimu

Mfumo wa uchambuzi ni kama ifuatavyo:

p03-01.png

Tunafanya uchanganuzi wa urejeshaji mstari kwa kila mchanganyiko wa modeli na somo, tukichukulia uzazi kama kigezo cha kutabiri na usahihi kama kigezo cha matokeo. Kwa kila regresheni, tunaripoti kipimo huru, mteremko (athari ya uzazi kwenye usahihi), kosa sanifu, takwimu ya t, na thamani ya p. Tunakokotoa vizigezo vya uhusiano wa Pearson (ρ) ili kukadiria nguvu na mwelekeo wa uhusiano wa mstari, na vizigezo vya uamuzi (R2) kupima sehemu ya tofauti katika usahihi inayoelezewa na uzazi. Viwango vya R2 vilivyorekebishwa hurekebisha ukubwa wa sampuli na idadi ya vitabiri. Umuhimu wa takwimu unatathminiwa kwa p < 0.05 na marekebisho ya Benjamini-Hochberg ya Kiwango cha Ugunduzi wa Uongo (FDR) ili kuzingatia ulinganishaji mwingi kwenye jozi 50 za modeli na somo. Tunazingatia R2 ≥ 0.25 kama athari kubwa na |ρ| ≥ 0.50 kama uhusiano imara kufuata miongozo ya kawaida.

## 4 Matokeo

## 4.1 Mapungufu ya Utendaji Katika Lugha

Picha 1 inaonyesha tofauti kubwa za utendaji kati ya lugha. Lugha za Afrika zinafuatia Kiingereza kwa pointi za asilimia 30 na Kifaransa kwa pointi za asilimia 24 kwa wastani katika matokeo ya mfano. Tofauti hii inatofautiana kulingana na somo, ambapo Jiografia na Uchumi zinaonyesha tofauti kubwa zaidi, na Hesabu ya Msingi na Ukweli wa Kimataifa zinaonyesha pengo dogo zaidi.

Mifano ya kufikiri DeepSeek R1 na o1 inapunguza mapengo ya utendaji katika masomo mbalimbali. Mifano hii hufanya vizuri kuliko mifano isiyo na uwezo wa hoja huku ikihifadhi utendaji mzuri wa Kiingereza, ikipendekeza kwamba uwezo ulioboreshwa wa hoja hutoa manufaa maalum kwa mazingira ya rasilimali ya chini.

## 4.2 Utokenishaji kama Kitabiri cha Utendaji

Kielelezo 2 kinaonyesha uhusiano mkali hasi kati ya uzazi na usahihi kwa Llama 3.1 405B kama mfano wa modeli (matokeo kwa modeli zote yanaonyeshwa katika Kielelezo 3). Katika modeli zote 10 na masomo mitano, uwezo wa kuzalisha wa juu daima unatabiri usahihi wa chini. Uchambuzi wa regresheni hupima uhusiano huu kwa miteremko inayotoka -0.08 hadi -0.18, ikimaanisha kila token ya ziada kwa neno hupunguza usahihi kwa pointi 8 hadi 18 za asilimia wastani.

Tunabaini kuwa uzaaji wa vipande si huru na kiwango cha rasilimali za lugha, yaani lugha ambazo hazijawakilishwa vya kutosha katika korasi za mafunzo huwa na uzaaji wa juu zaidi kutokana na miunganisho michache ya vipande vya maneno wakati wa mafunzo ya kigawanyaji maneno. Uhusiano ulioonekati kati ya uzazi na usahihi una uwezekano wa kuakisi athari za moja kwa moja za utokanishaji na athari zisizo za moja kwa moja zinazopitishwa kupitia upatikanaji wa data zoezi.

Jedwali 1 linaelezea matokeo ya urejeshi kwa undani. Athari kadhaa ni kubwa na zina umuhimu wa takwimu baada ya marekebisho ya FDR, ikiwa ni pamoja na Llama-3.1-405B kwenye Uchumi Mdogo (mteremko = -0.185, p = 0.002) na Qwen-2.5-32B kwenye Jiografia (mteremko = -0.155, p = 0.006). Kati ya asilimia 20 hadi 50 ya tofauti katika usahihi huelezwa na utofauti katika uzazi, kukiwa na athari zenye nguvu hasa katika masomo ya kiufundi yanayohitaji istilahi sahihi.

## 5 Uchambuzi

## 5.1 Athari ya Kiuchumi ya Mfumuko wa Idadi ya Vipashio Msingi

Upungufu wa ufanisi wa uanishaji ulioandikwa hapo juu husababisha moja kwa moja vikwazo vya kiuchumi. Kwa sababu gharama ya mafunzo ya Transformer inakua kwa kiwango cha pili kulingana na urefu wa mfuatano, ongezeko la mara 2 la uzazi wa tokeni husababisha ongezeko la mara 4 la muda na gharama ya mafunzo. Jedwali 2 linapima athari hizi kwa familia ya modeli ya Llama.

Gharama za istidlal zinaonyesha mifumo inayofanana. Kuzalisha vipashio msingi 1M vinavyolingana na Kiingereza kunagharimu $5-20 kwa GPT-4o, lakini $10-40 kwa lugha yenye uzazi wa vipashio msingi mara mbili. Muda wa kusubiri unaongezeka mara mbili ipasavyo, na hivyo kusababisha kuzorota kwa uzoefu wa mtumiaji pamoja na mfumuko wa bei.

p04-01.png

Picha 1: Utendaji wa msingi unaonyesha usahihi wa Kiingereza (a) na Kifaransa (b) (katika pointi za asilimia). Usahihi wa wastani katika lugha zote 16 za Afrika unaonyeshwa katika chati za kati za (a) na (b). Chati za chini za (a) na (b) zinaonyesha mapengo ya utendaji kati ya lugha za Afrika na lugha za rasilimali za juu, ingawa mifano inayolenga hoja inapunguza pengo hili. (a) Ujumlishaji wa Usahihi (Kiingereza) (b) Ujumlishaji wa Usahihi (Kifaransa)

p04-02.png

Kielelezo 2: Uzazi na usahihi kwa Llama 3.1 405B katika masomo mbalimbali. Uhusiano hasi wenye nguvu (ρ) unaonyesha kushuka kwa utendaji kwa utaratibu kunakohusiana na uzembe wa ugawaji wa tokeni. Uzazi hautengani na uwakilishi wa data zoezi; uzazi hunasa uzembe wa ugawaji wa tokeni unaobadilika pamoja na utendaji, lakini hautenganishi athari za kisababishi zinazojitegemea kutoka kwa upatikanaji au ubora wa data za mafunzo ya awali.

p05-01.png

Jedwali 1: Uzazi na Usahihi kwa Kila Mfano na Somo. Matokeo kutoka kwa mifano ya mstari inayorejesha usahihi dhidi ya uzazi katika lugha 16 kwa kila mchanganyiko wa mfano-somo. Jedwali linaripoti vipimo huru, miteremko (thamani hasi zinaonyesha kuwa uzazi wa juu unahusiana na usahihi wa chini), makosa sanifu, takwimu za t, na thamani za p kwa kila urejeshaji. Vigawo vya uwiano vya Pearson (ρ) vinapima ukubwa wa uhusiano wa mstari. Thamani za R2 zinaonyesha uwiano wa tofauti katika usahihi unaoelezewa na uzazi, na thamani za R2 zilizorekebishwa hurekebisha kwa ukubwa wa sampuli. Thamani za p zilizokoozwa zinaonyesha umuhimu wa takwimu (p < 0.05). Nyota (*) zinaonyesha matokeo yanayobaki muhimu baada ya marekebisho ya Benjamini-Hochberg FDR (FDR < 0.05). Thamani za ρ zilizokoozwa zinaonyesha uwiano wenye nguvu (|ρ| ≥ 0.50), na thamani za R2 zilizokoozwa zinaonyesha athari kubwa (R2 ≥ 0.25). Urejeshaji wa o1 haujajumuishwa kwa sababu OpenAI haijatoa maelezo kuhusu kitokenishaji cha mfano huu.

Makadirio haya ya gharama yanadhani malengo sawa ya mafunzo katika lugha zote. Katika mazoezi, uhusiano kati ya uzazi na gharama unaingiliana na upatikanaji wa data: lugha zenye uzazi mkubwa hazina data zoezi za kufikia gharama za kinadharia za mafunzo, jambo ambalo ni kikwazo cha ziada na kilichojikita kwa maendeleo.

## 5.2 Vipengele vya Lugha Vinavyoongoza Uzazi wa Tokeni

Tofauti za uzazi zinahusiana kwa nguvu na taipolojia ya kimofolojia. Lugha za kiambishi-aglutinativu katika seti yetu ya data (Kiswahili: F = 2.8, Kizulu: F = 2.6) zinaonyesha mara kwa mara uzazi wa juu kuliko lugha za uchanganuzi zaidi. Lugha za mchanganyiko kama Kiamhari zinashika nafasi za kati. Muundo huu unapendekeza kuwa vigawanyaji vya sasa vinavyotegemea BPE, ambavyo vimefundishwa hasa kwa maandishi ya Kiingereza na lugha za Ulaya, hushindwa kimfumo kunasa michakato ya kimofolojia. Miundo ya viambishi ambayo ingekuwa vitengo vya semantiki moja hugawanywa katika vipashio msingi, hivyo kuvunja maana na kuongeza urefu wa mfuatano.

Kwa mfano, maumbo ya vitenzi vya Kiswahili yanayoweka kiima, njeo, yambwa, na hali katika neno moja mara nyingi hugawanywa katika vipashio msingi vingi, wakati miundo sawa ya Kiingereza inayotumia vitenzi visaidizi na viwakilishi inaweza kutumia vipashio msingi vichache licha ya kuwa na maneno mengi zaidi. Tofauti hii ya kimsingi kati ya data zoezi ya kigawanyaji vipashio na mofolojia ya lugha lengwa husababisha upungufu wa ufanisi unaoonekana.

## 6 Hitimisho

Utafiti huu unaonyesha kwamba ukosefu wa ufanisi wa utokenishaji unatabiri hasara za kimfumo kwa lugha tata za kimofolojia. Katika modeli 10 kubwa za lugha na lugha 16 za Afrika, uzazi unaeleza hadi asilimia 50 ya tofauti katika usahihi wa modeli. Katika visa vikali zaidi, kila kipashio msingi cha ziada kwa neno kinahusishwa na kushuka kwa usahihi hadi pointi za asilimia 18.

Ingawa mifano ya kufikiri kama DeepSeek na o1 inapunguza mapengo ya usahihi—ikiboresha utendaji wa lugha za Afrika kwa wastani wa pointi 8 hadi 12—tofauti kubwa bado zipo. Madhara ya kiuchumi ni makubwa: kuongeza kiwango cha uzazi mara mbili huongeza gharama za mafunzo mara nne, na kuunda "kodi ya vipashio msingi" inayogeuza utofauti wa lugha kuwa mzigo wa kikokotozi.

Kukabiliana na ukosefu huu wa usawa kunahitaji uingiliaji ulioratibiwa: maendeleo ya kiufundi katika utokenishaji unaozingatia mofolojia, mageuzi ya kiuchumi kwa miundo ya bei, na upanuzi wa miundombinu ya tathmini ya lugha nyingi. Bila juhudi kama hizo, mabilioni ya wasemaji wataendelea kutengwa na manufaa ya teknolojia ya lugha, na kudumisha mgawanyiko wa kidijitali katika mipaka ya lugha.

## 7 Mapungufu

Uchambuzi wetu unaonyesha uhusiano kati ya uzazi na usahihi lakini hauwezi kuthibitisha sababu. Uzazi wa kipashio msingi unahusiana na upatikanaji wa data zoezi, ambapo lugha zenye uwakilishi mdogo katika korasi za mafunzo ya awali hupokea miunganisho michache ya vipashio vidogo wakati wa mafunzo ya kigawanyaji vipashio msingi, na hivyo kuwa na uzazi wa juu zaidi. Kushuka kwa utendaji kunakotazamwa kunaweza kuakisi ukosefu wa ufanisi wa kitokenishaji, data haba, au athari ya mseto. Pia, ingawa tunaripoti utendaji wa jumla kwa mifano kama hiyo pale inapowezekana, uchambuzi wa kina wa uzazi hauwezi kufanywa bila uwazi wa kitokenishaji.

Kwa upande wa ufikiaji wa vipengele vya modeli, hatukuweza kuchanganua kigawanyaji cha modeli ya o1 ya OpenAI kwa sababu maelezo ya utekelezaji bado ni ya umiliki, jambo linalozuia uwezo wetu wa kubainisha kikamilifu mikakati ya ugawanyaji wa modeli za hoja. Uchambuzi wetu unalenga lugha za Afrika ambazo zinazuia ujumlisho kwa familia nyingine za lugha. Kuna uwezekano kwamba mifumo kama hiyo ingekuwepo kwa lugha zenye mchanganyiko wa mofolojia, lugha zenye rasilimali chache, lakini hii haijathibitishwa. Huku tukichanganua lugha 16 za Kiafrika, hii yawakilisha chini ya asilimia 1 ya lugha 2,000+ za Afrika. Matokeo yetu huenda yasijumuishe lugha zenye sifa tofauti za kimofolojia au maandishi yasiyo ya Kilatini. Tunatathmini tu kazi za kujibu maswali ya chaguzi nyingi, MCQA. Miundo ya kushuka kwa utendaji inaweza kutofautiana kwa kazi za kuzalisha ambapo mfumuko wa vipashio msingi huathiri ingizo na matokeo, na huenda ikiongeza athari tunazoziona, lakini hii bado ni dhana tu. Hesabu zetu za gharama hutumia bei zinazopatikana hadharani na huenda zisieleze viwango vilivyokubalianwa au uboreshaji wa baadaye wa vifaa. Tunalenga gharama za moja kwa moja za kikompyuta bila kuhesabu athari pana za kimazingira.

Kwa kukadiria mapengo ya utendaji, twahatarisha kuimarisha mitazamo kwamba baadhi ya lugha ni duni kwa matumizi ya NLP. Tunasisitiza kwamba tofauti hizi zinaelezea vikwazo vya kiufundi, sio sifa za asili za lugha. Kuandika "kodi ya vipashio msingi" kunaweza kukatisha tamaa uwekezaji katika teknolojia za lugha zenye rasilimali chache ikiwa wadau watazingatia gharama pekee badala ya usawa. Hati hii inakusudiwa kuhamasisha suluhisho. Ili kukabiliana na hatari hizi, tunapendekeza kuendeleza viwango jumuishi vya utokenishaji kupitia ushiriki wa jamii; kutetea rasilimali za kompyuta zinazofadhiliwa kwa ajili ya utafiti wa lugha yenye rasilimali chache; na kuunda vipimo vya tathmini ambavyo vinaadhibu waziwazi ukosefu wa ufanisi wa utokenishaji.

## Marejeo

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704-32731, Vienna, Austria. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Valentin Hofmann, Tomasz Limisiewicz, Yulia Tsvetkov, and Noah A Smith. 2024. Magnet: Improving the multilingual fairness of language models with adaptive gradient-based tokenization. Advances in Neural Information Processing Systems, 37:47790-47814.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904-9923, Singapore. Association for Computational Linguistics.

Tuka Alhanai, Adam Kasumovic, Mohammad Ghassemi, Aven Zitzelberger, Jessica Lundin, and Guillaume Chabot-Couture. 2024. Bridging the gap: Enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. Preprint, arXiv:2412.12417.

Mehdi Ali, Michael Fromm, Klaudia Thellmann, Richard Rutmann, Max Lübbering, Johannes Leveling, Katrin Klug, Jan Ebert, Niclas Doll, Jasper Buschhoff, Charvi Jain, Alexander Weber, Lena Jurkschat, Hammam Abdelwahab, Chelsea John, Pedro Ortiz Suarez, Malte Ostendorff, Samuel Weinbach, Rafet Sifa, and 2 others. 2024. Tokenizer choice for LLM training: Negligible or crucial? In Findings of the Association for Computational Linguistics: NAACL 2024, pages 3907-3924, Mexico City, Mexico. Association for Computational Linguistics.

Luel Hagos Beyene, Vivek Verma, Min Ma, Jesujoba O. Alabi, Fabian David Schmidt, Joyce NakatumbaNabende, and David Ifeoluwa Adelani. 2025. msteb: Massively multilingual evaluation of llms on speech and text tasks. Preprint, arXiv:2506.08400.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics.

Feyza Duman Keles, Pruthuvi Mahesakya Wijewardena, and Chinmay Hegde. 2022. On the computational complexity of self-attention. Preprint, arXiv:2209.04881.

Abraham Toluwase Owodunni, Orevaoghene Ahia, and Sachin Kumar. 2025. Flexitokens: Flexible tokenization for evolving language models. arXiv preprint arXiv:2507.12720.

Aleksandar Petrov, Emanuele La Malfa, Philip H. S. Torr, and Adel Bibi. 2023. Language model tokenizers introduce unfairness between languages. Preprint, arXiv:2305.15425.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118-3135, Online. Association for Computational Linguistics.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Sebastian Ruder, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, and 5 others. 2025. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. Preprint, arXiv:2412.03304.

Makesh Narsimhan Sreedhar, Xiangpeng Wan, Yu Cheng, and Junjie Hu. 2023. Local byte fusion for neural machine translation. Preprint, arXiv:2205.11490.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

## Kiambatisho

## Matokeo ya Regresheni kwa Mada

Jedwali 1 na Kielelezo 3 vinaonyesha matokeo ya urejeshaji wa usahihi-kwa-uzazi kwa mifano 10 juu ya masomo 5.

## B Uzazi

Uzazi hupima wastani wa idadi ya vipashio msingi vinavyohitajika kuwakilisha neno katika korasi:

p08-01.png

kwa T na W idadi ya tokeni na maneno. F kubwa huongeza urefu wa mfuatano, na kuathiri uwezo wa mfumo kujifunza utegemezi wa umbali mrefu na gharama za kukokotoa (Ali et al., 2024).

## C Makisio

## C.1 Ulinganisho wa Gharama za Mafunzo na Makisio: Kiingereza dhidi ya Lugha X

Hili ni zoezi la kufikiri katika gharama za mafunzo na makisio kwa LLM zinazotumika kwa Kiingereza na Lugha X. Uchambuzi unadhani usanifu sawa wa modeli na kigawanyaji vipande katika lugha, na tofauti za gharama kutokana na ukosefu wa ufanisi wa ugawanyaji vipande na ukuaji wa kiwango cha quadratic O(n2) wa mafunzo (Vaswani et al., 2017) wa mifano ya Transformer.

Tunadhani kuwa Lugha X ina ongezeko thabiti la mara 2× la vipashio msingi kwenye vigawanyaji vipashio vyote (ingawa kuna tofauti ambazo hazijajumuishwa hapa). Tunadhani Kiingereza kina vipashio msingi 1 000 000 (msingi) na Lugha X: takriban vipashio msingi 2 000 000 kwa maudhui sawa. Kuna ongezeko la 22 = 4x katika gharama ya mafunzo.

Mbali na gharama, mfumuko wa idadi ya vipashio msingi huathiri muda. Mifano ya Transformer inapanuka kwa kipeo cha pili katika urefu wa mfuatano. Kwa ongezeko la vipashio msingi mara 2×, Lugha X inahitaji nguvu za kukokotoa mara 4× zaidi. Hii inamaanisha kuwa mafunzo yanayochukua siku 90 kwa Kiingereza yangechukua takriban siku 360 kwa Lugha X kwenye vifaa vya kompyuta vilevile. Kwa muda wa makisio, usimbuaji unapanuka takriban kwa mstari na idadi ya vipashio msingi. Ukamilishaji wa ingizo ambao huchukua sekunde 2 katika Kiingereza huenda ukachukua sekunde 4 hivi katika Lugha X.

Vizidishi hivi vinatumika iwapo vipashio msingi vya ziada vinajitokeza katika ingizo (prompt) au matokeo (completion), na vinazidisha tofauti za gharama kwa lugha zenye rasilimali chache.

Kwa kutumia takwimu zilizochapishwa za siku za petaFLOP na kudhani gharama ya hesabu ya dola 240 kwa siku ya petaFLOP, Jedwali 3 linaonyesha makadirio ya kiwango cha hesabu na gharama kwa mafunzo, huku Jedwali 4 likionyesha makadirio ya kiwango kwa makisio.

## C.2 Ingizo

p08-02.png

## D Uzalishaji Upya: Msimbo na Data

Matokeo ghafi ya LLM, vipashio msingi, vipimo vya uzazi na usawa kwa kila mfano, na hati za kurudia uchambuzi wetu zinapatikana hapa:

p09-01.png

Jedwali 2: Gharama za mafunzo hupanda kwa kiwango cha mraba kadiri ya uzazi

p09-02.png

Jedwali 3: Kiasi cha kompyuta cha mafunzo na makadirio ya gharama kwa mifano ya LLaMA (USD).

p09-03.png

Jedwali 4: Gharama ya makisio kwa vipashio msingi milioni 1 sawa na Kiingereza (USD) ikijumuisha miundo ya hoja. Gharama zinaonyeshwa kwa ingizo/matokeo.

https://github.com/jessicalundin/multilingual_token_tax.

p10-01.png

Kielelezo 3: Uwiano kati ya uzazi na usahihi kwa modeli 10 katika masomo matano ya MMLU. Kumbuka kuwa mahusiano haya ni ya kiuhusiano: uzazi hunasa uzembe wa utokenishaji unaoambatana na utendaji, lakini hautenganishi athari za kisababishi zinazojitegemea na upatikanaji au ubora wa data ya mafunzo ya awali.
