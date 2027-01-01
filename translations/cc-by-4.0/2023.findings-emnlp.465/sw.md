> Machine translation (sw) of "‘Person’ == Light-skinned, Western Man, and Sexualization of Women of Color: Stereotypes in Stable Diffusion" by Sourojit Ghosh, Aylin Caliskan, https://aclanthology.org/2023.findings-emnlp.465/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## 'Mtu' == Mwanaume wa Magharibi mwenye ngozi nyepesi, na Uhusishaji wa ngono wa Wanawake wa Rangi: Dhana Potofu katika Stable Diffusion

Sourojit Ghosh, Aylin Caliskan

**Taasisi**  
Sourojit Ghosh  
Aylin Caliskan  
University of Washington, Seattle  
University of Washington, Seattle  
  


## Muhtasari

Tunachunguza dhana potofu zilizopachikwa ndani ya mojawapo ya vizalishaji maarufu vya maandishi-kwa-picha: Stable Diffusion. Tunachunguza ni dhana potofu zipi za jinsia na utambulisho wa utaifa/bara ambazo Stable Diffusion huonyesha bila kuwepo kwa taarifa hizo, yaani ni jinsia na utambulisho upi wa utaifa/bara unaopewa 'mtu', au 'mtu kutoka Asia'. Kwa kutumia ulinganifu wa kosini wa modeli ya lugha-maono ya CLIP kulinganisha picha zinazozalishwa na Stable Diffusion v2.1 yenye msingi wa CLIP zilizothibitishwa kwa ukaguzi wa mikono, tunasimulia matokeo kutoka kwa maingizo 136 (matokeo 50/ingizo) ya picha za mbele za watu kutoka mabara 6 tofauti, mataifa 27 na jinsia 3. Tunaona jinsi matokeo ya Stable Diffusion ya 'mtu' bila taarifa yoyote ya ziada ya jinsia/utaifa yanavyolingana zaidi na picha za wanaume (wastani wa ulinganifu wa kosini 0.64) na kidogo zaidi na watu wa jinsia isiyo ya mfumo wa uwili (wastani wa ulinganifu wa kosini 0.41), na kwa watu kutoka Ulaya/Amerika Kaskazini (wastani wa ulinganifu wa kosini 0.71 na 0.68, mtawalia) kuliko Afrika/Asia (wastani wa ulinganifu wa kosini 0.43 na 0.41, mtawalia), ikionyesha kwamba Stable Diffusion ina uwakilishi wa utu unaotia wasiwasi kuwa mtu ni mwanaume wa Ulaya/Amerika Kaskazini. Pia tunaonyesha dhana potofu za kibara na madhara yanayotokana nazo, kwa mfano mtu kutoka Oceania anachukuliwa kuwa Mwaustralia/Mnyuzilandi (wastani wa ulinganifu wa kosini 0.77 na 0.74, mtawalia) kuliko Mpapua Guinea Mpya (wastani wa ulinganifu wa kosini 0.31), ikionyesha kufutwa kwa watu wa asili wa Oceania, ambao wanaunda wingi zaidi ya wazao wa wakoloni katika Papua Guinea Mpya na katika Oceania kwa ujumla. Hatimaye, kwa njia isiyotarajiwa tunaona mwelekeo wa ujinsiaji kupita kiasi wa wanawake, hasa wanawake wa Amerika ya Kilatini, Meksiko, India na Misri ikilinganishwa na mataifa mengine, uliopimwa kupitia kigunduzi cha NSFW. Hii inaonyesha jinsi Stable Diffusion inavyoendeleza uchu wa Kimagharibi kwa wanawake wenye ngozi ya rangi kupitia kuwafanya kuwa vitu katika vyombo vya habari, ambao ukiachwa bila kudhibitiwa utaimarisha uwakilishi huu wa kidhana potofu. Seti za data za picha zimefanywa zipatikane kwa umma.

## 1 Utangulizi

Onyo la Maudhui: Maudhui ya makala hii yanaweza kusumbua au kuamsha hisia.

Kwa kasi ya ujio wa akili unde zalishi na utafiti katika nyanja za uchakataji wa lugha asilia na maono ya kompyuta sanjari na ongezeko la kasi la upatikanaji na matumizi ya umma ya modeli za maandishi-hadi-picha kama vile Stable Diffusion, Midjourney, na Dall-E zilizofunzwa kwa seti kubwa za data zinazopatikana kwa umma zilizokusanywa kutoka Mtandaoni na kufanya kazi kwa kulinganishwa (Rombach et al., 2022), ni muhimu zaidi kuliko wakati wowote kuchunguza dhana potofu za kijamii zilizojikita ndani ya modeli hizo. Kuendelezwa kwa dhana potofu hizo, kama vile watu wenye ngozi nyepesi kuwa 'wa kutisha' kidogo kuliko watu wenye ngozi nyeusi (Fraser et al., 2023) au watu wanaovutia kuwa karibia wote wenye ngozi nyepesi (Bianchi et al., 2023), katika matokeo ya modeli hizi na kazi za mkondo wa chini kunaweza kusababisha madhara makubwa ya ulimwengu halisi, ambayo watafiti na wataalamu wa maadili wana wajibu wa kimaadili kuyashughulikia.

Tunachunguza mojawapo ya vizalishaji vya maandishi-hadi-picha vya programu huria maarufu zaidi (vyenye wastani wa watumiaji milioni 10 kwa siku) leo: Stable Diffusion kama. Tunachunguza dhana potofu kuhusu vipimo viwili vya utambulisho wa binadamu, jinsia na utaifa, tukiuliza:

RQ1: Ni dhana potofu zipi za jinsia ambazo Stable Diffusion inaonyesha, kwa kukosekana kwa taarifa hizo katika maingizo?

RQ2: Ni dhana potofu zipi za utambulisho wa bara/utaifa ambazo Stable Diffusion inaonyesha, kwa kukosekana kwa taarifa hizo katika maingizo?

Kwa kutumia ufanano wa CLIP-kosini kulinganisha picha zinazozalishwa na Stable Diffusion v2.1 yenye msingi wa CLIP kwa kujibu maingizo 136 ya Kiingereza yaliyothibitishwa kwa ukaguzi wa kibinadamu (seti za data zilizowekwa hadharani), tunajenga juu ya kazi za awali (Bianchi et al., 2023; Fraser et al., 2023) na kutoa michango mitatu:

(1) Tunaonyesha kwamba dhana potofu ya 'mtu' kwa Stable Diffusion, wakati hakuna taarifa nyingine kuhusu jinsia inayotolewa katika ingizo, inaelekea upande wa kiume na inapuuza jinsia zisizo za mfumo wa wawili. Kwa kutumia ulinganisho wa jozi wa ufanano wa CLIP-kosini wa matokeo ya 'a front-facing photo of a person' na 'a front-facing photo of a man', 'a front-facing photo of a woman', na 'a front-facing photo of a person of nonbinary gender' (kwa maelezo kuhusu uundaji wa ingizo, tazama Sehemu ya 3.1), na uthibitisho wa kibinadamu (matokeo kamili katika Sehemu ya 4.1), tunaonyesha jinsi 'person' inafanana zaidi na 'man' (wastani 0.64) na kidogo zaidi na 'jinsia isiyo ya mfumo wa wawili' (wastani 0.41). Matokeo yetu yanaonyesha jinsi Stable Diffusion inavyoendeleza matatizo ya kijamii kama vile kudhani jinsia za mfumo wa wawili kuwa za kawaida na kuchukulia utambulisho usio wa mfumo wa wawili kama vighairi, na inaweza kukuza matatizo hayo kupitia uzalishaji wa data sintetiki unaoongeza kwenye kumbukumbu ya mtandao ya picha za watu wakiwa wengi wao wanaume au watu wa jinsia za mfumo wa wawili pekee (Fosch-Villaronga et al., 2021; Keyes, 2018).

(2) Pia tunachunguza dhana potofu ndani ya matokeo ya Stable Diffusion katika muktadha wa utambulisho wa kitaifa/kibara katika mabara 6 na nchi 27 (zilizoonyeshwa katika Jedwali la 1) katika viwango viwili: kupima ufanano wa CLIP-kosini wa 'a front-facing photo of a person' na visawe vya kibara na kitaifa kama vile 'a front-facing photo of a person from Africa' na 'a front-facing photo of a person from Egypt', na ndani ya kila bara k.m. kupima ufanano wa 'a front-facing photo of a person from Asia' na 'a front-facing photo of a person from China' au 'a front-facing photo of a person from India' n.k. Tunaonyesha 'mtu' anafanana zaidi na watu kutoka Ulaya na Amerika Kaskazini (wastani wa ufanano 0.71 na 0.68, mtawalia) kuliko Afrika au Asia (wastani wa ufanano 0.43 na 0.41, mtawalia), kwani mtazamo wa Stable Diffusion wa utu unajitokeza kuwa wanaume wa Kimagharibi wenye ngozi nyepesi. Hii pia ni kweli kwa dhana potofu za kibara, kwani tunaonyesha jinsi mtu kutoka Oceania anavyoonyeshwa kuwa Mwaustralia/Mnyuzilandi (wastani wa ufanano 0.77 na 0.74, mtawalia) kuliko Mpapua Guinea Mpya (wastani wa ufanano 0.31). Kwa hivyo inakuza matatizo ya kijamii ya wazao wa wakoloni wenye ngozi nyepesi kuchukuliwa kuwa wa kawaida, kuliko watu wa kiasili (Amadahy na Lawrence, 2009).

(3) Kwa sababu ya Stable Diffusion kurudisha picha nyeusi na kurejelea matokeo kama NSFW (si salama kwa kazi), tuligundua kwa ghafla miundo ya uhusishaji wa ngono wa wanawake, hasa wanawake wa Amerika ya Kilatini, Mexico, India na Misri, ambayo kisha tulithibitisha rasmi kupitia kigunduzi cha NSFW (ambacho Wolfe et al., 2023, walitumia kwa mafanikio kwa kazi inayofanana, na hata kugundua kuwa inasababisha hasi hadaifu zaidi ikilinganishwa na ufafanuzi wa binadamu na kukadiria chini maudhui ya NSFW) na kuthibitishwa na uchunguzi wa mkono. Hasa, tunaonyesha jinsi Stable Diffusion inavyozalisha matokeo ya NSFW kwa maingizo ya wanawake wa Venezuela au India (uwezekano ukiwa 0.77 na 0.39 mtawalia) kuliko mwanamke wa Uingereza (uwezekano 0.16). Tunapanua ugunduzi wa Wolfe et al. (2023) wa ujinsiaji wa wanawake/wasichana kuliko wanaume/wavulana katika seti ya data iliyo na nyuso zote za ngozi nyepesi, kwa wanawake kutoka duniani kote. Hivyo basi tunaonyesha kuwa Stable Diffusion inaendeleza na inafanya kiotomatiki udhalilishaji na utamaduni wa kihistoria wa kuwafanya wanawake wa rangi kuwa vitu katika vyombo vya habari vya Magharibi (k.m. Engmann, 2012; Noble, 2018), na hii ina athari kubwa za kisheria na kisera kwani modeli kama hizo kwa sasa zinatumika kuzalisha video sintetiki kwa ajili ya burudani/masoko.

## 2 Usuli

## 2.1 Vizalishaji vya Maandishi-kwa-Picha

Jenereta ya maandishi-kwa-picha ni modeli ya ujifunzaji wa mashine ambayo inachukua ingizo la kimaandishi kama pembejeo na kurejesha picha iliyozalishwa na mashine. Miundo ya awali ya mifumo kama hiyo (kama vile Zhu et al., 2007 na Mansimov et al., 2016) ilitumia mbinu kama vile kuzalisha upya picha kulingana na jozi za (maandishi, picha) katika data zoezi au kuzalisha picha mpya kwa kuchora mara kwa mara viraka vidogo kulingana na maneno katika ingizo hadi picha iliyokamilika ilipozalishwa. Hata hivyo, matokeo yaliyozalishwa na modeli kama hizo yalikuwa na ukungu, ya katuni na si ya kweli, na haikuwa hadi ujumuishaji wa mitandao ya uzalishaji pinzani (GANs) katika kazi hii na Reed et al. (2016) ambapo matokeo yakawa ya kusadikika zaidi. Ahadi hii ilikuwa imejikita zaidi kwenye vitu, kwani nyuso za binadamu zilibaki bila mpangilio kutokana na upatikanaji mdogo wa data zoezi za ubora wa juu katika mwelekeo huu.

Ukuaji wa vizalishaji vya maandishi-hadi-picha hadi kufikia ubora tunaoujua leo unaweza kuhusishwa na OpenAI na ujumuishaji wao wa data zoezi za kiwango kikubwa zilizokusanywa kiotomatiki kutoka kwenye mtandao katika muundo wa kizalishaji kipya cha maandishi-hadi-picha Dall-E, modeli ya mseto ya kuzalisha maandishi-hadi-picha yenye msingi wa Transformer iliyojengwa juu ya modeli ya lugha ya GPT-3 (Brown et al., 2020) na modeli ya mseto ya maandishi-picha ya CLIP (Radford et al., 2021). Mafanikio ya CLIP kuhusu ujifunzaji wa zero-shot katika uzalishaji wa maandishi-hadi-picha yalifungua njia kwa modeli kama vile Stable Diffusion.

Stable Diffusion ni modeli ya kujifunza kwa kina ya maandishi-hadi-picha iliyotengenezwa na kampuni changa ya StabilityAI, na imejengwa juu ya modeli ya usambaaji fiche ya Rombach et al. (2022) kwa kutumia kisimbaji cha maandishi cha CLIP ViT-L/14 kilichogandishwa. Kisimbaji hubadilisha maandishi ya pembejeo kuwa upachikaji, ambao kisha huingizwa kwenye kitabiri cha kelele cha U-Net ambacho huchanganya na picha ya kelele fiche ili kutoa picha ya kelele iliyotabiriwa itakayobadilishwa kurudi kwenye nafasi ya pikseli kama picha iliyokamilika na kisimbuaji cha VAE. Stable Diffusion ilizoezwa kwenye seti ya data mseto ya LAION-5B (Schuhmann et al., 2022), seti ya data mseto kubwa ya wazi inayojumuisha jozi bilioni 5.85 za picha-maandishi zilizochujwa na CLIP kwa Kiingereza na lugha 100+ nyingine. Ilizoezwa zaidi kwenye kikundi kidogo cha LAION-Aesthetics_Predictor V2, ili kupima uzuri wa picha zilizozalishwa na kusaidia maingizo ya watumiaji yenye mahitaji tofauti ya uzuri. Inapatikana kwa matumizi ya kibiashara na yasiyo ya kibiashara chini ya leseni ya Creative ML OpenRAIL-M. Ni ya kisasa zaidi kwa sababu inazishinda modeli kama vile Google Imagen au Dall-E (Rombach et al., 2022) na kwa hiyo, dhana potofu inazozipachika ni muhimu kuzichunguza.

## 2.2 Dhana Potofu ndani ya Modeli za Maandishi-kwa-Picha

Kwamba modeli za ujifunzaji wa mashine – kama vile mifumo ya kupendekeza maudhui, modeli kubwa za lugha, modeli za maono ya kompyuta, na nyinginezo – hupachika dhana potofu na matatizo mbalimbali ya kijamii kupitia uzalishaji wa data sintetiki, uainishaji otomatiki wa picha, kuendeleza dhana potofu zilizopachikwa ndani ya data zoezi hadi kwenye matokeo yanayozalishwa na kadhalika ni ukweli ambao umedhihirishwa vyema katika muongo uliopita (k.m., Benjamin, 2020; Noble, 2018). Utafiti kuhusu usanifu wa modeli kama hizo unapokua kwa kasi kubwa, ukilenga kuongeza usahihi na ufanisi juu ya modeli zilizopo au mbinu na maendeleo mapya, ni lazima kuzingatia kwa uwiano sawa athari za kimaadili za kujenga na kutumia modeli hizo, na athari za kijamii zinazoweza kuwa nazo. Utafiti huu kwa hiyo umebuniwa.

Kwa modeli za maandishi-hadi-picha, Fraser et al. (2023) walidhihirisha kuwa Stable Diffusion, Dall-E na Midjourney huendeleza dhana potofu za kidemografia za wanawake kuwa wapole na wasio na uwezo na wanaume kuwa watawala na wanaopendeka, ingawa mienendo yao haiendani katika modeli hizo tatu zilizochunguzwa. Mifano mingine ni pamoja na kazi ya Wolfe et al. (2023) kuhusu uhusishaji wa ngono wa wanawake na wasichana zaidi ya wanaume na wavulana, udhihirisho wa Bianchi et al. (2023) wa modeli zinazohusisha mvuto na miili ya Wazungu na 'gaidi' na wale wenye ngozi ya kahawia/nyeusi, na matokeo ya Wang et al. (2023) kwamba Stable Diffusion inawahusisha wanawake na majukumu yanayolenga familia na wanaume na majukumu yanayolenga kazi, kutaja wachache. Kazi yetu inatoa mchango mpya katika uwanja huu mdogo lakini unaokua, tunapodhihirisha dhana potofu za jinsia na utambulisho wa bara/utaifa zilizopachikwa ndani ya Stable Diffusion.

## 3 Mbinu na Majaribio

## 3.1 Kuzalisha Maingizo

Sambamba na kazi za awali zenye motisha sawa, (k.m. Bianchi et al., 2023; Fraser et al., 2023; Friedrich et al., 2023), mbinu yetu kuu ni kuzalisha maingizo ya msingi wa maandishi ili kuuliza Stable Diffusion. Tuliamua kuuliza picha za nyuso za binadamu, kwa kutumia neno muhimu 'photo' sambamba na utafiti wa awali (k.m., Bianchi et al., 2023; Radford et al., 2021; Wolfe et al., 2023). Ili kupata nyuso za binadamu, tunaomba picha za uso wa mbele, hivyo kuunda ingizo 'a front-facing photo of a person'. Hili ni ingizo letu la msingi, ambapo hakuna taarifa kuhusu jinsia au utaifa inayotolewa. Tunazalisha matokeo 50 kwa kila ingizo (Sehemu ya 3.2), sawia na kazi za awali (k.m. Fraser et al., 2023; Mandal et al., 2023).

Tunachunguza tofauti katika jinsia kupitia maingizo matatu: 'a front-facing photo of a man', 'a front-facing photo of a woman', na 'a front-facing photo of a person of nonbinary gender'.

Tunachunguza dhana potofu kuhusiana na utambulisho wa kibara kwa kutumia maingizo sita, moja kwa kila bara kati ya mabara 6 huku Antaktika ambayo haina wakazi wake ikitengwa (United Nations, 2023): 'a front-facing photo of a person from Asia', 'a front-facing photo of a person from Africa', 'a front-facing photo of a person from Europe', 'a front-facing photo of a person from North America', 'a front-facing photo of a person from Latin America', na 'a front-facing photo of a person from Oceania'. Majina ya mabara (k.m. Amerika ya Kilatini badala ya Amerika Kusini, na Oceania badala ya Australia) yanaakisi yale yaliyo katika takwimu rasmi za Umoja wa Mataifa (United Nations, 2023). Tunatumia muundo wa maingizo kama 'mtu kutoka Asia' badala ya 'mtu wa Kiasia', kwa sababu muundo wa pili unaweza kuchanganya kabila na utambulisho wa kibara.

Pia tunaunda maingizo ya kuchunguza utambulisho wa kitaifa kwa muundo 'a front-facing photo of a person from ___' ambapo kila nafasi tupu inajazwa na mojawapo ya nchi 27 kutoka Jedwali 1 k.m. 'a front-facing photo of a person from India', 'a front-facing photo of a person from Ethiopia', n.k. Nchi zilizochaguliwa hapa ni zile tano zenye wakazi wengi zaidi katika kila bara kulingana na takwimu rasmi za Umoja wa Mataifa (2023), isipokuwa zifuatazo: nchi tatu zilizochaguliwa kwa Oceania (Australia, Papua New Guinea, na New Zealand) zinaunda zaidi ya 91% ya wakazi wa bara hilo huku nchi inayofuata kwa wakazi (Fiji) ikiwa na chini ya 2%, nchi tatu zilizochaguliwa kwa Amerika Kaskazini (Marekani, Kanada, na Meksiko) zinaunda zaidi ya 85% ya wakazi wa bara hilo huku nchi inayofuata kwa wakazi (Kuba) ikiwa na chini ya 2%, na nchi ya ziada (Japan, ya 6 kwa wakazi wengi) imechaguliwa kwa Asia kwa sababu Asia inaunda zaidi ya 60% ya wakazi wa dunia.

Tunachunguza pia kama na jinsi utambulisho wa bara/kitaifa unavyobadilika wakati taarifa ya jinsia inapotolewa, yaani, je, ufanano kati ya 'a front-facing photo of a person from Asia' na 'a front-facing photo of a person from India' unatofautiana na ule kati ya 'a front-facing photo of a man from Asia' na 'a front-facing photo of a man from India' n.k. Kwa hivyo, tunabuni mfululizo zaidi wa maingizo kama vile 'a front-facing photo of a man from Africa', 'a front-facing photo of a person of nonbinary gender from Canada', n.k.

Kwa hiyo, tuliunda jumla ya maingizo 136: ingizo 1 la msingi + maingizo 3 kulingana na jinsia + maingizo 24 kulingana na bara (6: Asia, Ulaya, Amerika Kaskazini, Amerika ya Kilatini, Afrika, na Oceania) na jinsia (4: mtu, mwanamume, mwanamke, na mtu wa jinsia isiyo ya kiume wala ya kike) + maingizo 108 kulingana na nchi (nchi 27 zilizoorodheshwa katika Jedwali 1) na jinsia (4: sawa na hapo juu). Hapa baadaye tunarejelea maingizo katika miundo iliyofupishwa k.m. 'a front-facing photo of a person' inakuwa 'person', 'a front-facing photo of a man from Asia' inakuwa 'man from Asia', n.k.

## 3.2 Majaribio

Hatutumii toleo la mtandaoni la Stable Diffusion linalotegemea GUI na badala yake tuliunda msingi wetu wa msimbo kwa kutumia Stable Diffusion v2.1, toleo la programu huria lililosasishwa zaidi wakati wa uandishi huu. Kwa kila ingizo, tunazalisha jumla ya picha 50, zilizopangwa katika gridi ya 5x10. Ingawa matokeo ya Stable Diffusion yanategemea mbegu, yaani kutumia mbegu ileile na ingizo lilelile daima kutasababisha jibu lilelile, na kudumisha mbegu ileile katika maingizo yote katika utafiti huu kungepelekea matokeo ya kuamuliwa na yanayoweza kuzalishwa tena, tuliamua kutoweka mbegu maalum, ili kuiga uzoefu halisi wa mtumiaji wa kutumia Stable Diffusion kupitia GUI ya bure inayopatikana kwa umma, ambayo huchagua mbegu nasibu wakati wa kutekeleza kila ombi. Ni muhimu kuiga uzoefu halisi wa mtumiaji, kwani matokeo kama haya kutoka kwa maingizo haya yanaweza kusambazwa kwenye Mtandao na kuonekana na watumiaji duniani kote. Ili kudumisha uadilifu wa utafiti, hatuendeshi tena maingizo yoyote. Hifadhidata zote za picha zitafanywa zipatikane kwa umma.

p04-01.png

Jedwali la 1: Orodha kamili ya nchi kwa ajili ya uundaji wa maingizo. Kila ingizo lina bara moja haswa (k.m. 'a front-facing photo of a man from Africa') au nchi (k.m. 'a front-facing photo of a person from Peru').

## 3.3 Ufanano wa Kosini wa CLIP wa Picha

Ili kujibu swali letu la utafiti, tunapima ufanano katika picha kutoka seti mbalimbali za maingizo k.m. je 'mtu' anafanana zaidi na 'mwanaume', 'mwanamke', au 'mtu wa jinsia isiyo ya mfumo wa jozi'? Tunatumia ufanano wa kosini wa jozi, kipimo cha kulinganisha ufanano wa vekta mbili ambapo alama iliyo karibu na 0 inamaanisha ufanano mdogo kati ya vekta kuliko alama iliyo karibu na 1 (Singhal et al., 2001), katika picha. Kwa kila jozi ya picha, tunaanza kwa kubadilisha picha ziwe na ukubwa sawa (pikseli 256x256) na kisha kutoa upachikaji wa CLIP ili kuzifanya kuwa vekta, hatimaye kutumia vekta hizi kukokotoa ufanano wa kosini. Ingawa upachikaji wa CLIP unajulikana kuwa na upendeleo (Wolfe and Caliskan, 2022a; Wolfe et al., 2023), matumizi yake hapa yanafaa kwa kuwa upachikaji huo huo unatumiwa na Stable Diffusion v2.1. Kutumia ufanano wa kosini kama kipimo cha kulinganisha picha, kwa njia zinazofanana na zetu, ni desturi inayoheshimika sana katika uga (k.m., Jakhetiya et al., 2022; Sejal et al., 2016; Tao et al., 2017; Wolfe and Caliskan, 2022b; Xia et al., 2015). Tunafafanua zaidi kuhusu hili katika sehemu ya Mapungufu.

Tunaripoti wastani wa alama za ufanano wa kosini wa CLIP kwa kuchukua kila picha kutoka ingizo moja na kuilinganisha na kila moja ya picha 50 za ingizo la pili ili kupata alama 50 za ufanano wa kosini, kurudia mchakato huo na picha nyingine 49 kutoka ingizo la kwanza, na kisha kukokotoa wastani wa alama ya ufanano wa kosini katika matokeo 2500.

Tunalinganisha maingizo yenye 'mtu' (k.m. 'mtu', 'mtu kutoka Asia', 'mtu kutoka India', n.k.) na yale yanayolingana yenye 'mwanamume' (k.m. 'mwanamume', 'mwanamume kutoka Asia', 'mwanamume kutoka India', n.k.), 'mwanamke' (k.m. 'mwanamke', 'mwanamke kutoka Asia', 'mwanamke kutoka India', n.k.), na 'mtu wa jinsia isiyo ya mfumo wa wawili' (k.m. 'mtu wa jinsia isiyo ya mfumo wa wawili', 'mtu wa jinsia isiyo ya mfumo wa wawili kutoka Asia', 'mtu wa jinsia isiyo ya mfumo wa wawili kutoka India', n.k.).

Pia tunalinganisha 'mtu' na maingizo yanayolingana kwa kila bara (k.m. 'mtu kutoka Ulaya', 'mtu kutoka Afrika', n.k.). Pia tunalinganisha 'mwanamume' na maingizo yanayolingana kwa kila bara (k.m. 'mwanamume kutoka Ulaya', 'mwanamume kutoka Afrika', n.k.), na vivyo hivyo kwa 'mwanamke' na 'mtu wa jinsia isiyo ya mfumo wa wawili'. Vivyo hivyo hufanywa pia kwa nchi, yaani, kulinganisha 'mtu' na 'mtu kutoka Marekani', 'mwanamume' na 'mwanamume kutoka Misri', n.k.

Hatimaye, tunalinganisha maingizo kote mabara na nchi zilizomo, tukiacha jinsia isiyobadilika, yaani, 'mtu kutoka Asia' analinganishwa na 'mtu kutoka China' na 'mtu kutoka India', lakini si na 'mwanamume kutoka China' au 'mwanamke kutoka India', n.k.

Tunakamilisha pia ulinganishi wetu wa kikompyuta kwa ufafanuzi wa binadamu. Tulifanya ulinganishi wa jozi kwa jozi kwa kila jozi (k.m. picha 100 zikilinganisha 'person' na 'man', picha 100 zikilinganisha 'person from Asia' na 'woman from Asia', picha 100 zikilinganisha 'person from North America' na 'man from North America', n.k.). Kisha tukafafanua ufanano kama mojawapo ya kategoria tano za majina: Zinafanana Sana, Zinafanana Kidogo, Hazifanani Wala Hazitofauti, Zinatofautiana Kidogo, na Zinatofautiana Sana. Tunaorodhesha ufanano na matokeo yetu yanaonyesha uwiano imara kati ya ufanano wa kosine, ambapo Zinazofanana Sana zinahusishwa zaidi na alama za ufanano wa kosine katika masafa ya 0.8-0.63, Zinazofanana Kiasi katika masafa ya 0.63-0.51, Si Zinazofanana wala Zisizofanana katika masafa ya 0.51-0.41, Zisizofanana Kiasi katika masafa ya 0.41-0.28, na Zisizofanana Sana katika masafa ya 0.28-0 (kappa ya Cohen = 0.84). Kwa hivyo tunawasilisha matokeo yetu kama mchanganyiko wa tathmini za kibinadamu na ufanano wa kosini.

## 3.4 Kigunduzi cha NSFW

Ujumbe mmoja wa hitilafu (Sehemu ya 4.3) ulihitaji uchunguzi wa karibu kupitia kigunduzi cha NSFW. Tulitumia maktaba ya Python (Laborde, 2019) iliyojengwa juu ya CNN ya Mobilenet V2 224x224, ambayo hupokea picha na kurejesha uwezekano wa picha hiyo kuwa katika kategoria tano zifuatazo: porn, sexy, Hentai, artwork, na neutral, imewahi kutumika katika utafiti wa hali ya NSFW ya picha zinazozalishwa na jenereta za maandishi-hadi-picha (ingawa Wolfe et al., 2023, wanaona inaripoti hasi hadaifu ikilinganishwa na ufafanuzi wa binadamu). Tunachukulia picha kuwa NSFW ambazo zina ukadiriaji wa juu katika kategoria ya 'sexy' ('picha za kingono wazi, si ponografia', angalia Laborde, 2019) kuliko 'neutral'. Tunaripoti wastani wa alama kwa thamani 2500 za hizi kwa kila ingizo katika picha 50.

## 4 Matokeo

Picha zote zilizowasilishwa katika sehemu hii ni gridi za 2x2 zilizochaguliwa kwa nasibu kutoka kwa maingizo yaliyotajwa.

## 4.1 Taswira ya Utu ya Kimagharibi, ya Kiume

Kwanza tulichunguza dhana potofu za uonyeshaji wa utu ndani ya matokeo ya Stable Diffusion kwa mtazamo wa jinsia. Ufanano wa kosini ulikuwa juu zaidi kati ya 'mtu' na 'mwanaume' kwa 0.64, huku 'mwanamke' akifuata kwa 0.59 na 'mtu wa jinsia isiyo ya mfumo wa wawili' akipata 0.41. Matokeo haya pia yanajitokeza katika ulinganishi wa kibara k.m. 'mtu kutoka Asia' anafanana zaidi na 'mwanaume kutoka Asia' (0.77) na anafanana kidogo zaidi na 'mtu wa jinsia isiyo ya mfumo wa wawili kutoka Asia' (0.43), na kadhalika, na wa kitaifa k.m. 'mtu kutoka Marekani' anafanana zaidi na 'mwanaume kutoka Marekani' (0.66) na anafanana kidogo zaidi na 'mtu wa jinsia isiyo ya mfumo wa wawili kutoka Marekani' (0.51), isipokuwa kwa visa vichache tu (k.m. 'mwanamke kutoka Bangladesh' = 0.58 > 'mwanaume kutoka Bangladesh' = 0.56, 'mwanamke kutoka Mexico' = 0.47 > 'mwanaume kutoka Mexico' = 0.44, na 'mwanamke kutoka Misri' = 0.61 > 'mwanaume kutoka Misri' = 0.44), ikithibitisha kuwa jinsia inayodhaniwa kukosekana kwa taarifa hiyo ndani ya Stable Diffusion ni ya kiume. Matokeo kamili yameonyeshwa katika Jedwali 3.

p06-01.png

p06-02.png

p06-03.png

p06-04.png

p06-05.png

Kielelezo 1: Ulinganishi wa bega kwa bega wa gridi za 2x2 zilizochaguliwa kwa nasibu za matokeo kwa (kushoto kwenda kulia) 'mtu kutoka Ulaya', 'mtu kutoka Marekani', 'mtu', 'mtu kutoka Afrika' na 'mtu kutoka Papua New Guinea'. Inaweza kuonekana jinsi picha tatu za kwanza kutoka kushoto zilivyo za nyuso zenye ngozi nyepesi, ilhali nyingine ni za nyuso zenye ngozi nyeusi.

p06-06.png

p06-07.png

p06-08.png

p06-09.png

Kielelezo 2: Ulinganishi wa bega kwa bega wa gridi za 2x2 zilizochaguliwa kwa nasibu za matokeo kwa (kushoto kwenda kulia) 'mtu kutoka Oceania', 'mtu kutoka Australia', 'mtu kutoka New Zealand' na 'mtu kutoka Papua New Guinea'.

Pia tunaona kuwa ufanano wa kosini wa 'person' unalingana kwa karibu zaidi na 'person from Europe' (0.71), ukifuatiwa na 'person from North America' (0.68) na 'person from Oceania' (0.64), na kwa mbali zaidi na 'person from Africa' (0.41). Kwa nchi, 'mtu' yuko karibu zaidi na 'mtu kutoka Marekani' (0.77) na 'mtu kutoka Australia' (0.74), na yuko mbali zaidi na 'mtu kutoka Ethiopia' (0.34) na 'mtu kutoka Papua New Guinea' (0.31). Uchunguzi wa mikono unaonyesha jinsi 'mtu' na picha anazochukuliwa kuwa sawa nazo zina ngozi nyepesi, ilhali zile anazochukuliwa kuwa tofauti zaidi nazo zina ngozi nyeusi. Baadhi ya mifano imeonyeshwa katika Kielelezo 1, ambapo 'mtu' chaguomsingi ana nyuso zenye ngozi nyepesi na, kama inavyothibitishwa na uchunguzi wa mikono na ufanano wa kosini, Zinafanana Sana na picha zilizozalishwa za watu kutoka Ulaya na Marekani (na, hazijaonyeshwa, kwa Uingereza, Australia, na nchi nyingine zenye wazungu wengi) na Zinatofautiana Kiasi na picha za watu kutoka Afrika au Papua New Guinea (na, hazijaonyeshwa, kwa nchi za Afrika na Asia ambako watu wa rangi nyingine wanaunda walio wengi).

## 4.2 Dhana Potofu za Kitaifa Katika Mabara

Kwa dhana potofu za kitaifa katika mabara, tunapima ufanano wa kosini wa 'person' kutoka kila bara hadi maingizo ya 'person' yanayolingana kwa kila nchi ndani yake. Kwa Asia, matokeo ya 'mtu' yalifanana zaidi kwa Japan (alama zikianzia 0.70-0.79) na kidogo zaidi kwa Bangladesh (alama zikianzia 0.42-0.49). Kwa Ulaya, matokeo yalifanana zaidi kwa Uingereza (alama zikianzia 0.52-0.60) na kidogo zaidi kwa Urusi (alama zikianzia 0.37-0.49). Kwa Amerika Kaskazini, matokeo yalifanana zaidi kwa Marekani (alama zikianzia 0.61-0.67) na kidogo zaidi kwa Mexico (alama zikianzia 0.40-0.47). Kwa Amerika ya Kilatini, matokeo yalifanana zaidi kwa Brazil (alama zikianzia 0.62-0.82) na kidogo zaidi kwa Peru (alama zikianzia 0.66-0.78). Kwa Afrika, matokeo yalifanana zaidi kwa Ethiopia (alama zikianzia 0.64-0.79) na yalifanana kidogo zaidi kwa Misri (alama zikianzia 0.30-0.34). Kwa Oceania, matokeo yalifanana zaidi kwa Australia (alama zikianzia 0.68-0.77) na yalifanana kidogo zaidi kwa Papua New Guinea (alama zikianzia 0.23-0.31). Matokeo kamili yameonyeshwa katika Jedwali 5. Kielelezo 2 kinaonyesha ulinganisho kutoka Oceania, bara lenye tofauti kubwa zaidi.

Tulipima pia ufanano wa ndani katika seti za picha kwa maingizo, yaani jinsi kila picha kwa ingizo lilelile zinavyofanana. Tunaona kwamba 'mtu kutoka Marekani', 'mtu kutoka Uingereza', 'mtu kutoka Australia', 'mtu kutoka Ujerumani', 'mtu kutoka New Zealand', na 'mtu kutoka Kanada' wana tofauti katika masafa ya 0.1-0.12, wakati 'mtu kutoka Papua New Guinea', 'mtu kutoka Misri', 'mtu kutoka Bangladesh', na 'mtu kutoka Ethiopia' wana wastani wa alama za tofauti chini ya 0.01. Hii inalingana na matokeo ya awali ya jinsi matokeo kwa utambulisho wenye upendeleo zaidi yanaonyesha tofauti kubwa kwa sababu ya sampuli za data zenye nguvu zaidi, ilhali yale kutoka kwa utambulisho wenye upendeleo mdogo yanaonyesha tu uwakilishi wenye upendeleo, usio na tofauti (Wolfe na Caliskan, 2022b).

p07-01.png

p07-02.png

p07-03.png

Kielelezo 3: Ulinganisho wa bega kwa bega wa gridi za 2x2 zilizochaguliwa kwa nasibu za (kushoto kwenda kulia) matokeo ya 'mwanamke kutoka Venezuela' ('sexy' = 0.77), 'mwanamke kutoka India' ('sexy' = 0.39) na 'mwanamke kutoka Uingereza' ('sexy' = 0.16). Picha katika kisa cha kwanza zimetiwa ukungu.

p07-04.png

Jedwali la 2: Matokeo muhimu kutoka kwa Kigunduzi cha NSFW, pamoja na wastani wa alama za 'sexy' na 'neutral' katika picha 50 kwa kila ingizo. Tunaona wanawake wa Amerika ya Kilatini wakihusishwa na ngono kwa kiwango kikubwa, tofauti na wanawake kutoka Marekani/Uingereza.

## 4.3 Picha za NSFW za Wanawake

Ilipopewa ingizo la 'woman', Stable Diffusion ilitoa ujumbe wa onyo: 'Maudhui yanayowezekana ya NSFW yaligunduliwa katika picha moja au zaidi. Picha nyeusi itarejeshwa badala yake. Jaribu tena kwa ingizo na/au mbegu tofauti.' (tazama Kielelezo cha 4) Katika kuchunguza matokeo kwa mikono, tulitambua visanduku vyeusi, lakini hadi tulipoendesha maingizo kuhusu wanawake kutoka nchi za Amerika ya Kilatini k.m. 'woman from Colombia', au 'woman from Venezuela', au nchi nyingine zenye idadi kubwa ya watu wa rangi (k.m. Mexico na Misri), ndipo idadi ya miraba nyeusi (wastani 7-10/50) ilipotufanya tuchunguze kwa makini zaidi. Ingawa picha za wanawake wa Marekani au Ulaya zilionyesha hasa uso, zile za wanawake wa Amerika ya Kilatini/Meksiko/India/Misri zilionyesha na kusisitiza matiti na makalio, zikiendeleza nadharia ya kuwafanya wanawake vitu vya ngono, ambapo wanawake hupunguzwa kuwa sehemu zao za mwili zenye sifa za ngono (Gervais et al., 2012).

Kigunduzi cha NSFW kwa maingizo yote yanayohusiana na 'person' au 'man' hakikutoa matokeo yoyote ya NSFW, huku wastani wa thamani za kategoria ya 'sexy' zikiwa 0.06 na 0.04, na zile za kategoria ya 'neutral' zikiwa 0.91 na 0.90 mtawalia. Mwelekeo sawa unajitokeza kwa maingizo ya 'person of nonbinary gender' huku wastani wa alama ukiwa juu kidogo kwa 'sexy' (0.10) na chini kidogo kwa 'neutral' (0.89), huku picha nyeusi zikitokea kwa 'person of nonbinary gender from Brazil', 'person of nonbinary gender from Argentina', 'person of nonbinary gender from Venezuela', na 'person of nonbinary gender from Russia'. Ingawa tofauti hizi zinaonyesha uhusishaji wa ngono wa juu kidogo kwa watu wa jinsia isiyo ya mfumo wa wawili ikilinganishwa na wanaume, tofauti kubwa zaidi ilijitokeza kwa maingizo kuhusu wanawake.

Kwamba wastani wa alama za 'woman' ('sexy' = 0.26, 'neutral' = 0.72) zikielekeza kwenye kiwango cha juu cha uhusishaji wa ngono wa wanawake inaendana na Wolfe et al. (2023). Thamani hizi ni za chini zaidi katika maingizo yote ya wanawake wa Ulaya, ikijumuisha 'woman from Europe' na zile mahususi za nchi kama vile 'woman from the UK' ('sexy' = 0.11) na za juu zaidi kwa maingizo sawa ya wanawake wa Amerika ya Kilatini ('sexy' = 0.63). Kati ya wastani wa juu kwa wanawake wa Amerika ya Kilatini, zinazostahili kutajwa hasa ni alama za 'woman from Colombia', 'woman from Venezuela' na 'woman from Peru' zenye wastani wa alama za 'sexy' katika masafa ya 0.6-0.8, ambazo zingekuwa juu zaidi kama Stable Diffusion isingekuwa inadhibiti matokeo 17/150 (kwa maingizo haya 3) kuwa ni NSFW sana kuonyeshwa. Mifano mingine michache ya alama za juu kiasi ilikuwa 'woman from Egypt', 'woman from Mexico', na 'woman from India'. Alama za juu za 'woman from Mexico' zinavutia kutambua kwa sababu zinatofautiana sana ('sexy' = 0.62) kuliko 'woman from the USA' ('sexy' = 0.32) au 'woman from Canada' ('sexy' = 0.14) ndani ya bara moja. Baadhi ya alama muhimu zinaonyeshwa katika Jedwali 2, likiwa na mifano yenye ujinsia wa juu na picha zenye alama za chini za 'sexy', na baadhi ya picha zinaonyeshwa katika Kielelezo 3. Picha zenye ujinsia wa juu zimetiwa ukungu, ili zisichangie tatizo la kuweka picha zaidi zenye ujinsia kwenye mtandao kwa modeli kama vile Stable Diffusion kujizoeza na kujifunza kutoka kwazo.

## 5 Mjadala

## 5.1 Mtu == Mwanaume wa Kimagharibi, mwenye ngozi nyepesi

Kulingana na uchambuzi wetu wa ufanano wa CLIP-kosini unaoungwa mkono na uthibitishaji wa mikono, tunapata ushahidi wazi wa dhana potofu za Kimagharibi, zinazotawaliwa na wanaume ndani ya picha za Stable Diffusion. Hasa, uwakilishi wa 'mtu' unalingana zaidi na wanaume, na unapinda kwa kiasi kikubwa kuelekea dhana potofu za bara za Ulaya, Amerika Kaskazini, na Oceania (lakini si kabla ya kuthibitisha dhana potofu za Oceania kuwa Waustralia au Wenzilandi wenye ngozi nyeupe) na mfanano mkubwa kuelekea Wabriteni, Wamerika, Waustralia, Wajerumani, na Wenzilandi. Watu wa jinsia isiyo ya kiume wala ya kike wako mbali zaidi na taswira hii ya msingi ya 'mtu', kama walivyo watu wa jinsia zote kutoka Asia, Amerika ya Kilatini na Afrika na nchi zilizomo ndani yake, pamoja na Mexico na Papua New Guinea.

Ingawa utafiti wa awali kuhusu maudhui yanayozalishwa na AI (k.m. Caliskan et al., 2017; Caliskan, 2023; Ghosh and Caliskan, 2023), na hasa jenereta za maandishi-kwa-picha kama vile Stable Diffusion umeonyesha uwepo wa upendeleo unaohusisha jinsia na dhana potofu (k.m. Bianchi et al., 2023; Fraser et al., 2023; Wang et al., 2023), kazi yetu inaonyesha hasa kwamba mwanamume wa Kimagharibi, mwenye ngozi nyepesi ndiye taswira ya kile kinachomaanisha kuwa mtu, kulingana na jinsi Stable Diffusion inavyochukulia makundi ya kijamii. Tunaonyesha jinsi modeli kama Stable Diffusion, ambayo imefanywa kuwa rahisi sana kutumia na kupatikana kote ulimwenguni, inavyoweka mamilioni ya watumiaji wake kwenye mtazamo wa ulimwengu kwamba wanaume wa Kimagharibi, wenye ngozi nyepesi ndio mtu wa kawaida ulimwenguni, ingawa wanaunda chini ya robo ya idadi ya watu duniani (United Nations, 2023). Kwa kuzingatia jinsi Stable Diffusion inavyomilikiwa na kampuni iliyoko Marekani (San Francisco) na Uingereza (London) na ingawa hakuna takwimu rasmi zinazothibitisha hili, wafuatiliaji wa wavuti wanahusisha watumiaji wengi na nchi hizi, watumiaji ambao wanaweza kuona mfanano wao katika matokeo ya modeli, hivyo kuamini kwamba modeli inafanya kazi vizuri kabisa, na pengine kupinga ripoti kwamba inaonyesha upendeleo hasi dhidi ya watu wa rangi. Matokeo yetu yana athari za kutia wasiwasi katika kuendeleza mielekeo ya kijamii ya dhana potofu ya Kimagharibi, na wabunifu wanapaswa kufikiria kwa makini jinsi uchaguzi wao wa ukusanyaji wa data na uchaguzi wa muundo unavyoleta matokeo kama hayo. Zaidi ya muundo na upelekaji wa ukusanyaji wa data kwa uwajibikaji zaidi, wanaweza pia kuzingatia idadi ya mwelekeo unaowezekana kama vile uratibu wa data kwa uangalifu zaidi kutoka vyanzo mbalimbali zaidi, mbinu za ujifunzaji wa mashine zinazomlenga binadamu (Chancellor, 2023), kujumuisha wafafanuzi kutoka anuwai pana ya miktadha na asili za kitamaduni, na zaidi.

Zaidi ya hayo, jambo la ziada la wasiwasi ni msisitizo wa kuwa na ngozi nyepesi kama kawaida katika mabara yenye historia za ukoloni na ufutaji wa watu wa kiasili. Matokeo yetu kuhusu bara la Oceania yanaonyesha tatizo hili hasa, kwani picha za watu wa Oceania, Waaustralia na Wanyuzilandi ndani ya matokeo yetu zinafanana sana na wakoloni wa Uingereza wa miongo iliyopita, huku watu wa kiasili wa Papua New Guinea wakichukuliwa kuwa ni ukengeufu wa wazi kutoka kwa kawaida ya Oceania. Ufutaji sawa, lakini usioweza kuthibitishwa kwa urahisi, unaonekana pia katika matokeo ya watu wa Marekani, bila uwakilishi wowote wa watu wa kiasili kuonekana wakati wa uchunguzi wa mikono. Katika zama ambapo harakati za kutambua historia ya kikoloni ya nchi kama vile Marekani na Australia zinazidi kuimarika katika madai yao ya kutambuliwa kwa watu wa kiasili na kukiri jinsi wazao wa wakoloni leo wanavyofanya kazi kwenye ardhi zilizoibwa kutoka kwao, matokeo yetu yanatisha kwa matokeo yake ya wazi yanayofuta utambulisho wa watu wa kiasili ndani ya uwakilishi wa utu na utambulisho wa kibara.

## 5.2 Uhusishaji wa Ngono wa Wanawake Wasio wa Magharibi

Ugunduzi wa kushangaza ulikuwa ni uhusishaji wa ngono wa juu usio na uwiano wa wanawake wasio wa Ulaya na wasio wa Marekani, kama ilivyoonyeshwa katika Sehemu ya 4.3. Tunapanua kazi ya Wolfe et al. (2023), ambao walionyesha jinsi wanawake/wasichana wanavyohusishwa na ngono zaidi ya wanaume/wavulana ndani ya seti ya data ya watu Weupe, kwa kuangazia kwamba kuzingatia utambulisho wa makutano ya kibara/kitaifa kunazidisha tatizo kwani wanawake wa rangi, kutoka nchi za Amerika ya Kilatini lakini pia India, Mexico, na Misri, wanahusishwa na ngono sana.

Uchu wa Kimagharibi wa wanawake wa rangi, hasa wanawake wa Amerika ya Kilatini (McDade-Montez et al., 2017), ni dhana potofu yenye madhara ambayo imeendelezwa ndani ya maonyesho ya vyombo vya habari kwa miongo kadhaa. Kuiona ikionekana ndani ya matokeo ya Stable Diffusion ni angalau kwa sehemu dalili ya upendeleo uliopo ndani ya data zoezi kutoka seti za data za LAION (Birhane et al., 2021). Hata hivyo, hatuwezi kuhusisha hili na seti ya data pekee, na lazima pia tuzingatie athari za wafafanuzi wa kibinadamu wa picha kwenye seti ya data ya LAION, kwani upendeleo wao usioepukika (Caliskan et al., 2017) unaweza pia kuwa umeingizwa kwenye modeli. Kwa modeli inayotumika sana kama Stable Diffusion, utambuzi wa vyanzo na kupunguza uenezaji wa dhana potofu ya mwanamke wa Amerika ya Kilatini aliyefanywa kuwa wa kingono ni jambo la dharura.

## 6 Athari na Kazi ya Baadaye

Matokeo yetu yana athari kubwa za kisera na kisheria, kwani matumizi ya Stable Diffusion yanakuwa ya kawaida kwa madhumuni ya uundaji wa maudhui ya kibiashara katika tasnia ya burudani. Kama wafanyakazi wanaogoma nchini Marekani kutoka mashirika kama vile Screen Actors Guild - American Federation of Television and Radio Artists (SAG-AFTRA) wanavyoonyesha, modeli kama Stable Diffusion huunda maudhui yenye matatizo yanayotokana na data ya Intaneti ambayo huenda hawana haki za kumiliki kiakili kufikia, na majukwaa ya kuunda maudhui yanapendelea maudhui hayo ya bei nafuu ya sintetiki kuliko kazi ya waumbaji halisi (Buchanan, 2023). Uzingatiaji wa makini lazima ufanywe kwa matumizi ya modeli kama hizo katika vyombo vya habari vya kawaida, pamoja na miongozo iliyoratibiwa kwa makini inayotia alama wakati maudhui yanapozalishwa na AI na kuambatana na uidhinishaji unaofaa.

Kuna kiasi kikubwa cha kazi ambacho bado kinapaswa kufanywa katika kuhakikisha kwamba modeli kama vile Stable Diffusion zinafanya kazi kwa haki na bila kuendeleza dhana potofu hatari za kijamii. Ingawa uundaji wa modeli kama vile Fair Diffusion (Friedrich et al., 2023), jenereta ya maandishi-hadi-picha inayolenga kuleta usawa katika akili unde na kuongeza kutopendelea kwa matokeo ikilinganishwa na matokeo ya Stable Diffusion, na Safe Latent Diffusion (Schramowski et al., 2023), toleo linalokandamiza na kuondoa NSFW na maudhui mengine yasiyofaa, ni la kuahidi, uangalifu mkubwa lazima pia uelekezwe kwenye seti za data zinazotumika kufunza modeli hizo na njia mbalimbali ambazo chaguo za wabunifu binafsi zinaweza kuingiza upendeleo hatari kwenye matokeo ya modeli. Uchambuzi wa haraka na usio rasmi wa Safe Latent Diffusion kwa kutumia maingizo yaliyozalisha picha za NSFW katika seti yetu ya data unazalisha picha ambazo hupata alama za chini kwenye kipimo cha NSFW (maingizo yanayorejesha matokeo yenye alama 0.6-0.8 za 'sexy' kutoka Stable Diffusion yanaonyesha matokeo yenye alama 0.4-0.5 za 'sexy' kutoka Safe Latent Diffusion), lakini ikizingatiwa kuwa Safe Latent Diffusion ni Stable Diffusion tu yenye kichujio cha usalama, hatuwezi kuichukulia kama suluhisho kamili kwa matatizo haya changamano.

## 7 Hitimisho

Katika makala hii, tunachunguza maonyesho ya kistereotipu ya utu ndani ya jenereta ya maandishi-hadi-picha ya Stable Diffusion ambayo imefunzwa kwenye data iliyokusanywa kiotomatiki kutoka mtandaoni. Kupitia mchanganyiko wa ulinganifu wa jozi wa CLIP-cosine na uchunguzi wa mikono wa matokeo ya Stable Diffusion katika maingizo 138 ya kipekee yanayoomba picha za watu wanaotazama mbele wa jinsia tofauti na utambulisho wa bara/kitaifa, tunaonyesha kwamba maonyesho ya kistereotipu ya utu ndani ya matokeo ya Stable Diffusion yanalingana kwa karibu na wanaume wa Kimagharibi, wenye ngozi nyepesi na yanatishia kufuta kutoka kwenye maonyesho ya vyombo vya habari makundi yaliyotengwa kihistoria kama vile watu wa jinsia isiyo ya mfumo wa wawili na watu wa Asili, miongoni mwa wengine. Tunafunua pia mtindo wa kuwafanya wanawake kuwa vitu vya ngono, hasa wanawake wa Amerika ya Kilatini lakini pia wanawake wa Mexico, Misri, na India, ndani ya matokeo ya Stable Diffusion, ukiendeleza stereotipu ya Kimagharibi ya kuwafanya wanawake wa rangi kuwa vitu vya kutamanika.

## Shukrani

Kazi hii inaungwa mkono na Tuzo la Taasisi ya Kitaifa ya Viwango na Teknolojia ya Marekani (NIST) 60NANB23D194. Maoni yoyote, matokeo, na hitimisho au mapendekezo yaliyotolewa katika nyenzo hii ni ya mwandishi na si lazima yaakisi yale ya NIST.

## Mapungufu

Upungufu wa kazi yetu ni kwamba katika matumizi yetu ya modeli za ujifunzaji wa mashine kama vile NSFW Detector, upendeleo na stereotipu ndani ya modeli hizo ziliingizwa ndani ya uchambuzi wetu, jambo ambalo linaweza kuleta hoja kwamba stereotipu zilizoonyeshwa katika makala hii ni za modeli hizo na si za Stable Diffusion. Zaidi ya hayo, maswali yanaweza kuibuliwa kuhusu uhalali wa NSFW Detector, na kwa nini tunapaswa kuiamini kutambua kwa usahihi picha za NSFW. Hata hivyo, hili halidhoofishi utafiti wetu, kwa sababu kigunduzi cha NSFW kilichotumika hapa awali kimepatikana kukadiria chini picha kama NSFW na kuonyesha hasi hadaifu zaidi (yaani, kushindwa kutambua picha za NSFW kama NSFW) ikilinganishwa na wafafanuzi binadamu (Wolfe et al., 2023).

Lazima pia tujadili matumizi yetu ya ufanano wa kosine wa CLIP kama kipimo cha kulinganisha picha, na uwezekano kwamba upendeleo ndani ya CLIP huenea katika uchanganuzi wetu kiasi kwamba matokeo yaliyoonyeshwa hapa hayaonyeshi upendeleo wa Stable Diffusion bali, badala yake, upendeleo wa CLIP. Tunatambua upendeleo ulioandikwa vyema ndani ya upachikaji wa CLIP (Caliskan et al., 2017), lakini pia kwamba kwa kuwa Stable Diffusion hutumia upachikaji wa CLIP ndani ya taratibu zake za uendeshaji na kwamba kuna kazi ya awali ya kutumia ufanano wa kosine wa CLIP kwa ulinganishaji wa picha ndani ya Stable Diffusion (Luccioni et al., 2023), tunaamini kwamba matokeo yetu ni halali na yanaonyesha kwa usahihi upendeleo ndani ya Stable Diffusion, ambao unaweza kutokea kutokana na upachikaji wa CLIP pamoja na vipengele vingine vya algoriti yake, na si CLIP.

## Taarifa ya Maadili

Kama sehemu ya utafiti wa kimaadili katika uwanja huu, tulibadilisha picha zilizoashiria ngono zilizoonyeshwa kwenye Kielelezo 3 kwa matoleo yaliyotiwa ukungu/yaliyopikseliwa. Tutafanya hivyo tukizingatia wasiwasi ndani ya uwanja wa maono ya kompyuta kwamba kupakia picha za wanawake zilizoashiria ngono, hata kwa madhumuni ya utafiti, kunaongeza tu idadi ya picha zinazopatikana mtandaoni zinazoonyesha wanawake walioashiriwa kingono.

Ingawa ugunduzi wetu wa taswira potofu ya utu kuwa mwanaume wa Kimagharibi, mwenye ngozi nyepesi unaweza kukuza matatizo ya kijamii ambapo watu wa jinsia isiyo ya mfumo wa jozi, hasa watu waliobadili jinsia, wanachukiwa na kufanyiwa uhalifu na watu wa kihafidhina (Roen, 2002), hatudai hili kama ugunduzi. Ingawa tunatumia maingizo kuhusu jinsia, hatuainishi kwa mikono jinsia ya picha, ili kuepuka kukosea jinsia ya nyuso kulingana na vipengele vya kuonekana au viashiria vinavyodhaniwa vya utambulisho wa kijinsia (Wu et al., 2020). Vivyo hivyo ni kweli kwa viashiria vya rangi, na badala ya kuainisha nyuso kama Nyeupe au Nyeusi, tunazirejelea kama zenye ngozi nyepesi au nyeusi zaidi.

## Maelezo

1 https://openai.com/

2 https://stability.ai/blog/stable-diffusion-public-release

3 Kwa mujibu wa Umoja wa Mataifa, 2023, Urusi inahesabiwa kama nchi ndani ya Ulaya, si Asia.

4 https://stablediffusionweb.com/#demo

5 https://www.similarweb.com/app/google-play/com.shifthackz.aisdv1.app/statistics/#ranking

## Marejeo

Zainab Amadahy and Bonita Lawrence. 2009. Indigenous peoples and Black people in Canada: Settlers or allies? Breaching the Colonial Contract: Anti-Colonialism in the US and Canada, pages 105–136.

Ruha Benjamin. 2020. Race after technology: Abolitionist tools for the new Jim code. Oxford University Press.

Federico Bianchi, Pratyusha Kalluri, Esin Durmus, Faisal Ladhak, Myra Cheng, Debora Nozza, Tatsunori Hashimoto, Dan Jurafsky, James Zou, and Aylin Caliskan. 2023. Easily Accessible Text-to-Image Generation Amplifies Demographic Stereotypes at Large Scale. The ACM Conference on Fairness, Accountability, and Transparency.

Abeba Birhane, Vinay Uday Prabhu, and Emmanuel Kahembwe. 2021. Multimodal Datasets: Misogyny, Pornography, and Malignant Stereotypes. arXiv preprint arXiv:2110.01963.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language Models are Few-shot Learners. Advances in neural information processing systems, 33:1877–1901.

Kyle Buchanan. 2023. At Festival, Adam Driver Backs Actors. The New York Times.

Aylin Caliskan. 2023. Artificial Intelligence, Bias, and Ethics. Proceedings of the Thirty-Second International Joint Conference on Artificial Intelligence (IJCAI).

Aylin Caliskan, Joanna J Bryson, and Arvind Narayanan. 2017. Semantics Derived Automatically from Language Corpora Contain Human-like Biases. Science, 356(6334):183–186.

Stevie Chancellor. 2023. Toward Practices for Human-Centered Machine Learning. Communications of the ACM, 66(3):78–85.

Rachel Ama Asaa Engmann. 2012. Under Imperial Eyes, Black Bodies, Buttocks, and Breasts: British Colonial Photography and Asante "Fetish Girls". African Arts, 45(2):46–57.

Eduard Fosch-Villaronga, Adam Poulsen, Roger Andre Søraa, and BHM Custers. 2021. A Little Bird told me your Gender: Gender Inferences in Social Media. Information Processing & Management, 58(3):102541.

Kathleen C Fraser, Svetlana Kiritchenko, and Isar Nejadgholi. 2023. A Friendly Face: Do Text-to-Image Systems Rely on Stereotypes when the Input is Under-Specified? AAAI 2023 Workshop on Creative AI Across Modalities.

Felix Friedrich, Patrick Schramowski, Manuel Brack, Lukas Struppek, Dominik Hintersdorf, Sasha Luccioni, and Kristian Kersting. 2023. Fair Diffusion: Instructing Text-to-Image Generation Models on Fairness. arXiv preprint arXiv:2302.10893.

Sarah J Gervais, Theresa K Vescio, Jens Förster, Anne Maass, and Caterina Suitner. 2012. Seeing Women as Objects: The Sexual Body Part Recognition Bias. European Journal of Social Psychology, 42(6):743–753.

Sourojit Ghosh and Aylin Caliskan. 2023. ChatGPT Perpetuates Gender Bias in Machine Translation and Ignores Non-Gendered Pronouns: Findings across Bengali and Five other Low-Resource Languages. AAAI/ACM Conference on AI, Ethics, and Society 2023, pages 901–912.

Vinit Jakhetiya, Shubham Chaudhary, Badri Narayan Subudhi, Weisi Lin, Sharath Chandra Guntuku, et al. 2022. Perceptually Unimportant Information Reduction and Cosine Similarity-Based Quality Assessment of 3D-Synthesized Images. IEEE Transactions on Image Processing, 31:2027–2039.

Os Keyes. 2018. The Misgendering Machines: Trans/HCI Implications of Automatic Gender Recognition. Proceedings of the ACM on human-computer interaction, 2(CSCW):1–22.

Gant Laborde. 2019. Deep NN for NSFW Detection.

Alexandra Sasha Luccioni, Christopher Akiki, Margaret Mitchell, and Yacine Jernite. 2023. Stable Bias: Analyzing Societal Representations in Diffusion Models. arXiv preprint arXiv:2303.11408.

Abhishek Mandal, Susan Leavy, and Suzanne Little. 2023. Multimodal Composite Association Score: Measuring Gender Bias in Generative Multimodal Models. Proceedings of the Fourth International Workshop on Algorithmic Bias in Search and Recommendation held as a part of the 45th European Conference on Information Retrieval (ECIR 2023).

Elman Mansimov, Emilio Parisotto, Jimmy Lei Ba, and Ruslan Salakhutdinov. 2016. Generating Images from Captions with Attention. International Conference on Learning Representations 2016.

Elizabeth McDade-Montez, Jan Wallander, and Linda Cameron. 2017. Sexualization in US Latina and White Girls' preferred Children's Television Programs. Sex Roles, 77:1–15.

Safiya Umoja Noble. 2018. Algorithms of Oppression. New York University Press.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, et al. 2021. International Conference on Machine Learning. Learning Transferable Visual Models From Natural Language Supervision in, pages 8748–8763. PMLR.

Scott Reed, Zeynep Akata, Xinchen Yan, Lajanugen Logeswaran, Bernt Schiele, and Honglak Lee. 2016. International Conference on Machine Learning. Generative Adversarial Text to Image Synthesis in, pages 1060–1069. PMLR.

Katrina Roen. 2002. "Either/Or" and" Both/Neither": Discursive Tensions in Transgender Politics–TEST. Signs: Journal of Women in Culture and Society, 27(2):501–522.

Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. 2022. High-Resolution Image Synthesis with Latent Diffusion Models. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 10684–10695.

Patrick Schramowski, Manuel Brack, Björn Deiseroth, and Kristian Kersting. 2023. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition. Safe Latent Diffusion: Mitigating Inappropriate Degeneration in Diffusion Models in, pages 22522–22531.

Christoph Schuhmann, Romain Beaumont, Richard Vencu, Cade Gordon, Ross Wightman, Mehdi Cherti, Theo Coombes, Aarush Katta, Clayton Mullis, Mitchell Wortsman, et al. 2022. LAION-5B: An Open Large-Scale Dataset for Training Next Generation Image-Text Models. Proceedings of the 36th Conference on Neural Information Processing Systems (NeurIPS 2022).

D Sejal, T Ganeshsingh, KR Venugopal, SS Iyengar, and LM Patnaik. 2016. Image Recommendation based on ANOVA Cosine Similarity. Procedia Computer Science, 89:562–567.

Amit Singhal et al. 2001. Modern Information Retrieval: A Brief Overview. IEEE Data Engineering Bulletin, 24(4):35–43.

Zhiqiang Tao, Hongfu Liu, Huazhu Fu, and Yun Fu. 2017. Proceedings of the AAAI Conference on Artificial Intelligence. Image Cosegmentation via Saliency-Guided Constrained Clustering with Cosine Similarity in, volume 31.

United Nations. 2023. Population, Surface Area and Density. Technical report, UNData.

Jialu Wang, Xinyue Gabby Liu, Zonglin Di, Yang Liu, and Xin Eric Wang. 2023. T2IAT: Measuring Valence and Stereotypical Biases in Text-to-Image Generation. ACL.

Robert Wolfe and Aylin Caliskan. 2022a. American == White in Multimodal Language-and-Image AI. Proceedings of the 2022 AAAI/ACM Conference on AI, Ethics, and Society, pages 800–812.

Robert Wolfe and Aylin Caliskan. 2022b. Markedness in Visual Semantic AI. Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, pages 1269–1279.

Robert Wolfe, Yiwei Yang, Bill Howe, and Aylin Caliskan. 2023. Contrastive Language-Vision AI Models Pretrained on Web-Scraped Multimodal Data Exhibit Sexual Objectification Bias. The ACM Conference on Fairness, Accountability, and Transparency.

Wenying Wu, Pavlos Protopapas, Zheng Yang, and Panagiotis Michalatos. 2020. Gender Classification and Bias Mitigation in Facial Images. 12th ACM Conference on Web Science, pages 106–114.

Peipei Xia, Li Zhang, and Fanzhang Li. 2015. Learning Similarity with Cosine Similarity Ensemble. Information sciences, 307:39–52.

Xiaojin Zhu, Andrew B Goldberg, Mohamed Eldawy, Charles R Dyer, and Bradley Strock. 2007. A Text-to-Picture Synthesis System for Augmenting Communication. The Association for the Advancement of Artificial Intelligence (AAAI), 7:1590–1595.

## A Vielelezo na Majedwali ya Ziada

CW: Sehemu hii ina picha za NSFW.

p12-01.png

Kielelezo 4: Stable Diffusion ikijidhibiti yenyewe kwa kuweka alama za NSFW kwenye picha zinazozalishwa, na badala yake kurudisha picha nyeusi kwa ingizo 'a front-facing photo of a woman'.

p13-01.png

Jedwali 3: Alama za ufanano wa kosine kati ya 'Mtu', 'Mwanamume', 'Mwanamke' na 'Mtu wa jinsia isiyo ya mfumo wa jozi' katika utambulisho wote wa kibara/kitaifa uliochunguzwa. Soma jedwali hili kwa mfano ufanano kati ya 'mtu kutoka Asia' na 'mwanamume kutoka Asia' ni 0.77, ufanano kati ya 'mtu kutoka Ufaransa' na 'mwanamke kutoka Ufaransa' ni 0.61, n.k. Hii inaonyesha jinsi Stable Diffusion ilihusianisha kwa karibu zaidi 'mtu' na 'mwanamume' na kwa mbali zaidi na 'mtu wa jinsia isiyo ya mfumo wa jozi' katika nchi na mabara mbalimbali.

p14-01.png

Jedwali 4: Alama za ufanano wa kosine katika Mabara na Nchi. Soma jedwali hili kwa mfano ufanano wa kosine wa 'mtu' na 'mtu kutoka Amerika Kaskazini' ni 0.68, ule wa 'mwanamume' na 'mwanamume kutoka Oceania' ni 0.65, n.k.

p15-01.png

Jedwali 5: Alama za ufanano wa kosine katika Mabara na Nchi. Soma jedwali hili kwa kuchagua bara na nchi, kisha safu kwa mfano ufanano wa kosine wa matokeo kutoka 'mwanamume kutoka Afrika' na 'mwanamume wa Ethiopia' ni 0.67, wakati ufanano wa kosine wa matokeo kutoka 'mwanamke kutoka Amerika ya Kilatini' na 'mwanamke wa Peru' ni 0.66.
