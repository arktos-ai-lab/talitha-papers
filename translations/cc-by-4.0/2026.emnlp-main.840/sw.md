> Machine translation (sw) of "Where Do Multilingual Vision-Language Encoders Fail on Low-Resource Languages?" by Donghoon Han, SungHyun Moon, Aidyn Zhakatayev, Junghun Cha, SeungJae Lee, https://aclanthology.org/2026.emnlp-main.840/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Je, Visimbaji vya Maono-Lugha vya Lugha Nyingi Hushindwa Wapi kwenye Lugha zenye Rasilimali Chache?

Donghoon Han, SungHyun Moon, Aidyn Zhakatayev, Junghun Cha, SeungJae Lee

**Taasisi**  
Donghoon Han† SungHyun Moon† Aidyn Zhakatayev Junghun Cha SeungJae Lee  
Dnotitia Inc.  


## Muhtasari

Visimbaji vya hivi karibuni vya maono-lugha vya lugha nyingi hufunika mamia ya lugha katika modeli moja, lakini kwenye mifano miwili ya hali ya juu, urejeshaji kwenye lugha zenye rasilimali chache (LRL; k.m. Kiswahili) uko nyuma ya zile zenye rasilimali nyingi (HRL; k.m. Kiingereza) kwa zaidi ya pointi 30. Tunauliza wapi katika kisimbaji kilichofundishwa pengo hili lipo. Kazi za awali za pengo la modi na nafasi ndogo kati ya lugha zinapendekeza kuwa mwelekeo wa lugha wa mstari kwenye matokeo hufunika jiometri inayohusiana na upatanishi. Tunathibitisha hili kuwa si kweli: LEACE inaendesha kiainishaji cha lugha cha mstari kutoka > 99% hadi karibu na bahati nasibu na INLP iliyorudiwa hadi 37–50% wakati urejeshaji wa LRL unasonga ndani ya ±1.5 pp na wastani wote wa daraja ndani ya 2.2 pp, ukifuatilia vidhibiti vya nasibu. Upendeleo wa mstari ni dalili, sio sababu. Badala yake, kipengele cha sababu ya upatanishi kiko kwenye njia ya mbele ya kisimbaji: mapito ya hali fiche ya EOS (mwisho wa mfuatano) kwa kila lugha hutofautiana kadiri ya kina. Kubadilisha EOS na thamani yake sambamba ya Kiingereza vitalu vitatu kabla ya projekta kunainua Kiswahili kutoka 22.1% hadi 69.1% kwenye kisimbaji kimoja (na kuzalisha tena kwenye kingine); vidhibiti vitatu vinaondoa tautolojia ya nafasi iliyounganishwa na umaalumu wa Kiingereza. Shina la safu ya mbele linalovuta makadirio ya kila lugha kuelekea kituo cha maudhui sambamba linathibitisha utambuzi wakati wa mafunzo, likirejesha +9.6 / +17.1 pp kwenye urejeshaji wa LRL XM3600 (kikundi kidogo cha picha 1,000), kukiwa na mafanikio thabiti katika vigezo vitatu zaidi huku kikihifadhi utendaji wa HRL.

## 1 Utangulizi

Modeli za usimbaji-mbili za lugha nyingi hupachika picha na maandishi katika nafasi ya upachikaji ya pamoja kwa ajili ya urejeshaji, uainishaji, na mifumo ya kazi za baadaye ya aina nyingi katika makumi hadi mamia ya lugha (Conneau et al., 2020a; Xue et al., 2021). Matoleo ya hivi karibuni ya kisimbaji-kimoja—SigLIP-2 (Tschannen et al., 2025) yenye uangalifu wa pande mbili na MetaCLIP-2 (Chuang et al., 2025) yenye uangalifu wa kisababishi—yanapanua ufunikaji huu, lakini urejeshaji wa kawaida wa picha-maandishi bado unaonyesha pengo la zaidi ya pp 30 la Kumbuko Tambuzi@1(R@1) kati ya lugha zenye rasilimali nyingi (HRL; k.m. Kiingereza, Kifaransa, Kijerumani) na lugha zenye rasilimali chache (LRL; k.m. Kibengali, Kiswahili, Kitelugu) kwenye MetaCLIP-2 na SigLIP-2, lililozalishwa tena kwenye XM3600 (Thapliyal et al., 2022), Flickr30k-200 na XTD-200 (Visheratin, 2023), na Babel-ImageNet (Geigle et al., 2024). Hii inapendekeza kwamba suala la laana-ya-lugha-nyingi (Conneau et al., 2020a) linaendelea kuwepo kwenye safu ya aina nyingi na linaweza kuathiri kazi za baadaye za lugha nyingi za aina nyingi; uchambuzi wa kiwango cha kigezo, hata hivyo, hauelezi ni wapi au kwa nini uwakilishi hutofautiana kwenye njia ya mbele ya kisimbaji. Tunabainisha eneo la pengo hili, kujaribu maelezo ya upendeleo wa mstari, na kutathmini mbadala kupitia uingiliaji uliodhibitiwa.

Hatua ya kuanzia ya asili. Kwenye upachikaji wa matokeo ya maandishi, utambulisho wa lugha unaweza kutolewa kwa njia ya mstari (> 99% usahihi wa kiainishaji kwenye visimbaji vyote viwili). Tukichochewa na uchambuzi wa pengo la modali (Liang et al., 2022) na kazi ya nafasi ndogo kati ya lugha (Conneau et al., 2020a; Xue et al., 2021), tunajaribu kama mwelekeo huu unahamisha jiometri inayohusiana na upatanishi na kama kuufuta kunaboresha urejeshaji. Kwa kutumia LEACE (Belrose et al., 2023) na INLP (Ravfogel et al., 2020) (Sehemu ya 4), LEACE inapunguza usahihi wa kiainishi hadi karibu na bahati nasibu na INLP inaupunguza hadi 37–50% katika cheo cha 128, lakini urejeshaji wa LRL unabaki ndani ya ±1.5 pp na unalingana na vidhibiti vya nasibu vya cheo sawa. Ishara ni rahisi kufutwa lakini inaonekana ni dalili badala ya kuwa kisababishi cha upatanishi.

Ambapo kisababishi kipo. Tunachunguza njia ya mbele kwa kutumia viraka vya uamilishaji vya EOS (mwisho wa mfuatano) (Vig et al., 2020; Meng et al., 2022): katika tabaka ℓ, tunaandika juu hali fiche ya EOS ya maelezo lengwa kwa thamani yake sambamba ya Kiingereza, tunaendesha nusu ya nyuma iliyogandishwa, na kupata alama dhidi ya ghala ya picha (Sehemu ya 5). Vitalu vitatu kabla ya projekta, hii inaokoa urejeshaji wa LRL hadi karibu na rejeleo la Kiingereza la chanzo kimoja kwenye visimbaji vyote viwili; viraka vya katikati ya tokeni, EOS nasibu ya Kiingereza, na vidhibiti vya ujumlishaji wa lugha chanzo vinaondoa tautolojia ya nafasi iliyounganishwa na umaalumu wa Kiingereza. Kisababishi kinaelezewa vyema kama mapito ya njia ya mbele kwa kila lugha ya hali fiche ya EOS: thamani za LRL zinatofautiana na Kiingereza katika kitalu cha kwanza kilichopimwa na kubaki mbali zaidi kadri kina kinavyoongezeka, na tofauti hii—sio mwelekeo wa upendeleo wa matokeo—inadhibiti urejeshaji.

Urekebishaji wa shina kama jaribio la wakati wa mafunzo la utambuzi. Kwa sababu uwekaji viraka unahitaji ubadilishaji wa maudhui sambamba wa oracle, tunaboresha vitalu vya kwanza vya M vya kisimbaji maandishi—shina la tabaka la mbele—kama jaribio la pembejeo la jumla: makadirio ya kila lugha yanasonga kuelekea nanga ya maudhui sambamba wakati nusu ya nyuma, kichwa cha makadirio, na mnara wa maono vikibaki vimegandishwa (Sehemu ya 6). Kwa kupatana na maelezo ya mapito, shina hubadilisha jiometri ya kila tabaka (Sehemu ya 8) na kurejesha sehemu kubwa ya urejeshaji wa LRL kwenye XM3600 na vigezo vingine vitatu vya tathmini huku ikihifadhi utendaji wa HRL (Sehemu ya 7). Tunachukulia hii kama ushahidi unaounganika kwa maelezo ya mapito, siyo ukokotoaji upya wa viraka: kiraka cha safu moja chenye kina sawa hurejesha kiasi kidogo sana kuliko shina, huku kiraka cha tabaka la kina kikifikia rejeleo la Kiingereza la chanzo kimoja ambalo shina halifikii, na kitovu cha HRL nyingi kinazidi hata hicho (Sehemu ya 5.2).

Eneo la madai ya kisababishi. Tunachothibitisha ni ujanibishaji wa kiingiliaji ndani ya visimbaji vilivyofunzwa: katika kisimbaji kisichobadilika kilichotolewa, hitilafu inayohusiana na upatanishi inaweza kupatikana kwenye, na kurekebishwa kupitia, mapito ya njia ya mbele ya hali fiche ya EOS. Hatudai maelezo kamili ya kisababishi kwa nini tofauti hiyo hutokea wakati wa mafunzo ya awali; uwepo wa data, utokenishaji, utaratibu wa umakini na mienendo ya uboreshaji bado ni sababu zinazowezekana za awali (Sehemu 9).

## Michango.

Kukataa uhamishaji wa upendeleo wa mstari. LEACE inafuta mwelekeo wa kutambua lugha na INLP inaupunguza kwa nguvu, hata hivyo urejeshaji wa LRL unasalia ndani ya ±1.5 pp ya msingi na hakuna wastani wa daraja unaosonga kwa zaidi ya 2.2 pp.

Ujanibishaji wa kiutaratibu. Uwekaji viraka vya uamilishaji wa nafasi ya EOS kwa vidhibiti vitatu unabainisha kigezo cha kisababishi cha upatanishi kwenye mapito ya njia ya mbele ya hali fiche ya EOS na kuokoa urejeshaji wa LRL hadi kiwango cha rejeleo la Kiingereza kwenye visimbaji vya kisababishi na vya pande mbili.

Uthibitishaji wa wakati wa mafunzo. Shina la tabaka la mbele linatoa mafanikio makubwa ya LRL katika vigezo vinne na kubadilisha ufanano wa kati ya lugha kwa kila tabaka kama ilivyotabiriwa, likilenga kitu cha kiwango cha mapito sawa na viraka bila kugeuka kuwa kwake.

Wigo. Tunachunguza kisimbaji cha maandishi katika modeli za picha-maandishi zenye visimbaji viwili. Visimbaji viwili vya karatasi kuu vinashughulikia vibadala vikuu vya usanifu wa familia (kisababishi MetaCLIP-2; cha pande mbili SigLIP-2), na visimbaji vitatu vya ziada (AltCLIP, NLLB-CLIP-L, mSigLIP; Kiambatisho J) vinajaribu ujumlishaji wa familia mbalimbali. VLM zalishaji na mienendo ya wakati wa mafunzo viko nje ya wigo.

## 2 Kazi Zinazohusiana

## Jiometri ya uwakilishi na ufutaji wa dhana.

Pengo la modali ya maandishi–picha lilibainishwa na Liang et al. (2022). Uchanganuzi wa uwakilishi kati ya lugha kwa kutumia uchunguzi wa mstari (Conneau et al., 2020b; Pires et al., 2019) na CKA (Kornblith et al., 2019) unapendekeza muundo wa nafasi ndogo ya ulimwengu (Chang et al., 2022; Huh et al., 2024). LEACE (Belrose et al., 2023), pamoja na INLP ya awali (Ravfogel et al., 2020) na all-but-the-top (Mu et al., 2017), hutoa ufutaji wa dhana ya mstari wa fomu funge; matokeo yanayohusiana ya uondoaji uegemezi yanaonyesha kuwa dhana inayoweza kutolewa kwa mstari si lazima iwe ya kisababishi. Ikisukumwa na kazi ya awali ya jiometri, Sehemu ya 4 inatumia ufutaji huo kwa upachikaji wa kisimbaji cha lugha nyingi cha maono-lugha hadi cheo cha 128 na haipati ushahidi kwamba mwelekeo wa kutambua lugha unabeba mzigo.

Uwekaji viraka vya uamilishaji na distillation ya kisimbaji-sehemu. Ubadilishaji wa uamilishaji wa nafasi ya EOS ni kisa maalum cha uwekaji viraka wa ufasiri-kiutaratibu (Vig et al., 2020; Meng et al., 2022; Wang et al., 2023), unaohusiana na "upasuaji wa lugha" katika tabaka za kati za LLM za lugha nyingi (Lopo et al., 2025). Sehemu ya 5.1 inarekebisha uwekaji viraka kwa urejeshaji wa kisimbaji-mbili kwa vidhibiti vya maudhui-sambamba na maudhui-nasibu, ikitenganisha uokoaji wa kimsingi kutoka kwa tautolojia ya nafasi-iliyounganishwa. Shina la Sehemu ya 6 linarekebisha distillation ya upachikaji wa sentensi ya lugha nyingi (Reimers na Gurevych, 2020) kwa mazingira ya kisimbaji-sehemu (front-M-only, InfoNCE pamoja na centroid-anchored cosine badala ya MSE); kipengele chake kipya ni kwamba kinalenga eneo la mapito lililotambuliwa na viraka. Ongezeko la wastani wa HRL katika Sehemu ya 4.1 linapatana na upunguzaji wa tofauti wa upachikaji-meta (Coates na Bollegala, 2018).

Vyanzo vya data. XM3600 (Thapliyal et al., 2022) hubeba urejeshaji mkuu na uchunguzi wote wa kila-tabaka/nusu-nyuma; Flickr30k-200 na XTD-200 (Visheratin, 2023), na Babel-ImageNet (Geigle et al., 2024) hutoa urudiaji wa vigezo mbalimbali (Kiambatisho D); FLORES-200 devtest (NLLB Team et al., 2022) pamoja na COMET-22 (Rei et al., 2022) hutumika tu kama korasi sambamba rejea na kipimo cha ukaguzi wa ubora wa mtafsiri wa GLM-5.1 unaochagua dimbwi la mafunzo la shina la lugha 11 (Kiambatisho C).

## 3 Mpangilio na Notisheni

Modeli na hali. Tunatumia visimbaji viwili: MetaCLIP-2 Worldwide-Huge (Chuang et al., 2025), mnara wa maandishi wa umakini-sababishi wa vitalu 24 wenye EOS badilifu katika kitambulisho-tokeni 2 na muktadha wa tokeni 77, na SigLIP-2 SO400M (Tschannen et al., 2025), mnara wa maandishi wa umakini-wa-pande-mbili wa vitalu 27 wenye EOS nata katika nafasi -1 na muktadha wa tokeni 64. Kila moja inatathminiwa ikiwa imegandishwa (uzani uliotolewa) na kwa shina lililorekebishwa (vitalu vya kwanza vya M vya kisimbaji-maandishi vimebadilishwa na shina lililowianishwa kwa tafsiri; M=4 kwa MetaCLIP-2 na M=3 kwa SigLIP-2; Sehemu ya 6).

Notisheni. Acha E : X → R<sup>D</sup> iwe kisimbaji maandishi, kikichanganuliwa kama E = π∘φ<sub>N−1</sub>∘···∘φ<sub>0</sub>, huku vitalu N vikihesabiwa kuanzia 0 na π ikiwa kichwa cha makadirio kikijumuisha LayerNorm ya mwisho. Kwa manukuu yaliyogawanywa tokeni x<sup>L</sup> katika lugha L, acha H<sub>k</sub>(x<sup>L</sup>) ∈ R<sup>n<sub>L</sub>×d</sup> iwe matriki ya hali-fiche baada ya vitalu k, h<sub>k</sub>(x<sup>L</sup>) ∈ R<sup>d</sup> iwe safu yake iliyojumlishwa (EOS), na t<sub>L</sub>(x) := E(x<sup>L</sup>) iwe upachikaji wa matokeo wa maandishi. Kitalu ℓ hutoa H<sub>ℓ+1</sub>, kwa hivyo ℓ = N−1 ni ingizo la projekta na ℓ = N−4 huacha vitalu vitatu. Urekebishaji wa shina (Sehemu ya 6) hubadilisha φ<sub>0</sub>, . . . , φ<sub>M−1</sub>, kwa hivyo hali yake ya kina-M ni H<sub>M</sub>, safu mlalo iliyounganishwa h<sub>M</sub>.

Mapito na tofauti yake. Mapito ya njia ya mbele ya maelezo ni mfuatano wa hali fiche za safu mlalo iliyounganishwa (h<sub>1</sub>(x<sup>L</sup>), . . . , h<sub>N</sub> (x<sup>L</sup>)) unaozalishwa, na tunapima umbali wa mapito ya lugha L kutoka kwa mwenzake sambamba wa Kiingereza kwa

p03-02.png

huku x ikipitia vikundi vya maelezo sambamba. Mlinganyo wa 1 haubadiliki kwa mzunguko na kwa kiwango cha kila tabaka cha hℓ+1; mabaki r(L) ya Sehemu ya 6 ni mwenzake wa ℓ<sub>2</sub> asiyerekebishwa katika kina kimoja M, ambapo umbali kamili unahitajika.

Lugha na data. Kundi la lugha lina lugha 11: HRL-6 (Kiingereza [en], Kifaransa [fr], Kijerumani [de], Kihispania [es], Kichina [zh], Kikorea [ko]) na LRL-5 (Kibengali [bn], Kifilipino [fil], Kihindi [hi], Kiswahili [sw], Kitelugu [te]). LRL-5 ni kikundi kidogo cha mafunzo cha lugha saba zenye rasilimali chache kilichoteuliwa na Wang et al. (2026) kwa kuzingatia kiwango cha kuenea kwenye WebLI-100B (0.001–0.267%, kisichotegemea urejeshaji); Kiebrania na Kimaori hazijajumuishwa kwa sababu Kiebrania haina ufunikaji katika itifaki yetu ya XM3600/Flickr30k-200/XTD-200, na Kimaori inashindwa kufikia kiwango cha ubora wa mtafsiri cha COMET-22 ≥ 0.82 chini ya GLM-5.1 na GPT-5.2 (Kiambatisho C). Lugha zingine zote za kundi huonekana katika migawanyo ya kawaida ya majaribio ya XM3600 (Thapliyal et al., 2022), na Flickr30k-200 na XTD-200 (Visheratin, 2023) (Kiambatisho D). Majaribio ya kiutaratibu ya picha–maandishi hutumia kikundi kidogo cha urejeshaji cha picha 1,000 cha XM3600, hivyo jozi za kati ya lugha hushiriki maudhui na msingi wa kuona.

## 4 Mwelekeo wa Lugha wa Mistari

Tunathibitisha mambo mawili kuhusu t<sub>L</sub>(x): utambulisho wa lugha unaweza kutolewa kwa njia ya mistari, na wastani wa kati ya lugha huongeza urejeshaji hata kwenye kundi la HRL. Maelezo ya asili ni kwamba wastani hufuta mwelekeo huu na kwamba mwelekeo huo huo hudhibiti urejeshaji wa LRL; LEACE hujaribu kiungo hiki na haikithibitishi, ikipendekeza dalili badala ya sababu ya kisababishi cha upatanishi.

## 4.1 Utambulisho wa Lugha wa Upachikaji wa Makadirio

Tunazoeza viainishaji kwenye maelezo yaliyotafsiriwa ya COCO na kufanya majaribio kwenye XM3600 tenganifu ili kuepuka ruwaza za uso mahususi za korasi. GPT-5.2 ilizalisha tafsiri katika lugha 13 za uchunguzi; faili hizi zitatolewa pamoja na msingi wa msimbo, hivyo uchunguzi unaweza kurudiwa bila ufikiaji wa mtafsiri (Kiambatisho G.2). Kiainishaji cha rejeshi ya logistiki ya njia 13 kwenye t<sub>L</sub>(x) ∈ RD hutambua lugha chanzo kwa usahihi wa 99.8% kwenye MetaCLIP-2 na 99.7% kwenye SigLIP-2 (bahati nasibu 1/13 ≈ 7.7%); SVM ya mstari na MLP ya safu moja iliyofichwa hufikia 96–98%, hivyo ishara hiyo si mahususi kwa kiainishaji. Uchunguzi wa kila safu unaonyesha ishara kutoka ℓ=0, si tu baada ya kichwa cha makadirio: MetaCLIP-2 inabaki kati ya 96–99%, huku SigLIP-2 ikibaki kati ya 71–83% kwa sababu uangalifu wa pande mbili hueneza ishara katika nafasi zote (mikunjo kamili iko katika Kiambatisho G.2).

p04-01.png

Jedwali la 1: Uondoaji vipengele wa LEACE kwenye XM3600 (picha 1,000, lugha 11 zilizofunzwa). Maingizo ni i2t R@1 katika % kwa upachikaji asilia, upachikaji uliokadiriwa na LEACE, na uondoaji vipengele wa nasibu wa othogonali wa cheo sawa (I −V V ⊤). LEACE hupunguza usahihi wa kiainishaji hadi bahati nasibu (∼ 99.8% → 3–5%, bahati nasibu 1/13 ≈ 7.7%), huku urejeshaji ukibadilika kwa ≤ 1.5 pp na kulingana na rand-remove-12. Vituo vya ukaguzi vya INLP vilivyoripotiwa {12, 64,128} vinarudia hili; zoezi kamili linajumuisha pia cheo cha 32 (Kiambatisho G.3).

Ongezeko la wastani wa HRL. Kukokotoa wastani wa vipachikaji sita vya HRL vya maelezo sambamba huongeza urejeshaji wa MetaCLIP-2 kwa +17.4 pp kwenye XM3600 (78.1 → 95.5 kwenye HRL-6; Kiambatisho G.7). Hili linajumlisha kwa ujumla: wastani wa kundi la HRL hutoa +5.6 hadi +38.5 pp katika visimbaji vitano vya maono-lugha ya lugha nyingi (MetaCLIP-2, SigLIP-2, AltCLIP, NLLB-CLIP-L, mSigLIP) kwenye XM3600 na Flickr30k-200 (Visheratin, 2023), na wastani wa kundi la LRL ni chanya katika kila seli ya (kisimbaji, kipimo), ikiwa na ≥ +10 pp kwenye kundi la LRL pekee (Kiambatisho G.8); jiometria ya kituo cha wastani nyuma ya ongezeko hilo — mtawanyiko wa kundi, nomi za kabla ya usawazishaji, ufanani wa kituo cha wastani–picha — iko katika Kiambatisho G.10. Ikiwa ongezeko hilo linatokana na kufuta mwelekeo wa utambulisho wa lugha katika Sehemu ya 4.1, kufuta mwelekeo huo kunapaswa kutoa ongezeko sawa; tunajaribu hili kwa LEACE.

## 4.2 LEACE: Kufuta Mwelekeo wa Lugha wa Mstari

LEACE (Belrose et al., 2023) inarudisha projekta ya umbo funge yenye msukosuko mdogo zaidi P<sub>lang</sub> ambayo chini yake hakuna kiainishi cha mstari kinachozidi bahati nasibu kwenye matokeo ya kifutio. Inashusha usahihi wa kiainishi kutoka ≥ 99% hadi bahati nasibu, lakini urejeshaji wa picha-kwa-maandishi hubadilika kwa ≤ 1.5 pp na inalingana na uondoaji vipengele wa othogonali nasibu wa cheo sawa (rand-remove-12, I −V V ⊤; Jedwali 1). Makadirio ya Nafasi Tupu ya Kurudiwa ya cheo cha juu (INLP, Ravfogel et al., 2020) yanatoa muundo sawa: katika vyeo {12, 64,128}, ufutaji wa cheo-128 unashusha kiainishi hadi 37–50%, lakini urejeshaji wa LRL bado hubadilika kwa ≤ 1.5 pp na hakuna wastani wa daraja unaobadilika kwa zaidi ya 2.2 pp (Kiambatisho G.3). Hivyo, mwelekeo wa lugha unaweza kurejeshwa, lakini kuuondoa hakuonekani kuathiri urejeshaji kwa njia ya kisababishi hadi daraja la 128.

Kupatanisha nyongeza ya wastani na matokeo batili ya LEACE. Urudufu wa maudhui unaotumiwa na wastani na mwelekeo wa utambulisho wa lugha unaofutwa na LEACE unaonekana kuchukua nafasi ndogo tofauti (Kiambatisho G.7). Uhamishaji wa upendeleo wa mstari hauthibitishwi hadi cheo cha 128, wakati utaratibu usio wa mstari unabaki bila hitimisho chini ya kifutio cha MLP pinzani (Kiambatisho I.6); upendeleo unaogundulika kwa hivyo unasomwa vyema kama usimbaji wa utambulisho wa lugha, siyo sababu ya pengo la urejeshaji.

## 5 Kubainisha Kiini kwenye Mapito ya Njia ya Mbele

Sehemu ya 4 ilionyesha kuwa kufuta mwelekeo wa lugha ya mstari katika upachikaji wa matokeo ya maandishi huacha urejeshaji wa LRL ndani ya ±1.5 pp, hivyo mwelekeo huo hauna uwezekano mkubwa kuwa kigezo pekee cha kisababishi cha upatanishi; kwa hivyo tunakagua mapito ya njia ya mbele ya kisimbaji kwa kutumia viraka vya uamilishaji wa safu moja (Vig et al., 2020; Meng et al., 2022).

## 5.1 Itifaki

Kwa lugha lengwa T na lugha chanzo A,

p04-02.png

ambapo ˜Hℓ+1 ni Hℓ+1(xT) ikiwa na safu yake iliyounganishwa imebadilishwa na hℓ+1(xA) na safu zingine zote zimehifadhiwa; vitalu vya baadaye havijabadilishwa, kwa hivyo hii ni uingiliaji wa mkondo-mabaki wa safu moja.

Kwa kila safu ya picha-maelezo ya XM3600 (n=1,000), tunahifadhi hℓ+1(xen) kutoka kwa maelezo sambamba ya Kiingereza katika kila kitalu; kwa kila T ̸= en na safu ya viraka ya hatua-2 ℓ, tunabadilisha tu safu ya EOS lengwa na kutathmini dhidi ya ghala la upachikaji wa picha lililowekwa. Nanga ya Kiingereza sambamba ni rejeleo la EN-swap, na ubadilishaji wa nasibu wa Gaussian unaolingana na nomi ni kidhibiti cha msingi.

## 5.2 Mikondo ya Uokoaji

Mikondo ya uokoaji. Kielelezo 1 kinaonyesha uchunguzi wa viraka vya MetaCLIP-2. Tunaangazia ℓ = N−4, ambayo hupitia vitalu vitatu vya nusu-nyuma visivyobadilishwa: kwa wastani katika kundi la LRL-5, urejeshaji hupanda kutoka 44.1% hadi 73.4% (+29.3 pp), Kiswahili kutoka 22.1% hadi 69.1% na Kifilipino kutoka 39.9% hadi 73.5%. Tabaka bora moja huongeza kidogo (Kiswahili 71.0% kwa ℓ = 22). Bootstrap ya nguzo (B=1,000 sampuli za safu mlalo, ulinganishaji umehifadhiwa) inatoa CI za 95% za [+45.5, +52.2] kwa Kiswahili na [+30.1, +37.1] kwa Kifilipino katika tabaka zao bora (22, 20; Kiambatisho I.4). Udhibiti wa nasibu wa Kigausi unaolingana na nomi huangusha urejeshaji (HRL ∼ 80 → 8.5%, LRL → 1.6%), kwa hivyo uokoaji huo ni mahususi kwa ishara badala ya kuendeshwa na nomi; SigLIP-2 inaonyesha muundo sawa na delta kubwa zaidi kwa sababu misingi yake ya LRL ni ya chini. Tofauti na kilele kinachofungamana na tabaka kawaida ya kazi za awali za kuweka viraka (Wang et al., 2023), mkondo unaboreka kuelekea eneo la karibu-mwisho na huelekea kupungua wakati vitalu zaidi vya nusu-nyuma vya lugha lengwa vinafuata kiraka; kwa sababu ℓ = N−1 kwa sehemu ni tautolojia ya ukusanyaji (tazama hapa chini), kituo muhimu cha kukagua kisicho na tautolojia ni ℓ = N−4. Jedwali 2 linaripoti uokoaji wa kiwango cha daraja katika ℓ = N−4 na kushindwa kwa udhibiti wa nasibu kwa visimbaji vyote viwili.

p05-01.png

Kielelezo 1: Wastani wa daraja wa XM3600 picha-hadi-maandishi R@1 (picha 1,000) katika tabaka za viraka vya EOS ℓ kwa MetaCLIP-2 iliyogandishwa; mstari wa vitone: rejeleo la Kiingereza cha chanzo kimoja (69.4%).

p05-02.png

Jedwali la 2: XM3600 i2t R@1 (%), msingi hadi kiraka ℓ=N−4, wastani ndani ya shabaha zisizo za Kiingereza za HRL na LRL (n=5 kila moja). Safu bora ℓ⋆ huongeza ≤ +4.2 pp zaidi ya ℓ=N−4 (kilele cha LRL 74.3/70.8). EN ref.: rejeleo la Kiingereza la chanzo kimoja; kidhibiti nasibu: Gaussian EOS inayolingana na nomi katika ℓ⋆. CI: Kiambatisho I.4.

Kutenganisha tautolojia ya nafasi iliyounganishwa kutoka kwa uokoaji wa kimsingi. Katika ℓ = N−1, safu ya EOS ni ingizo lililounganishwa la projekta, na kufanya ubadilishaji kuwa rejeleo la juu karibu-tautolojia. Vidhibiti vitatu hutenganisha kituo hiki cha mwisho kutoka kwa uokoaji wa kimsingi: (a) kiraka kisicho cha EOS katikati ya sentensi katika ℓ = N−1 huacha urejeshaji wa LRL bila kubadilika kimsingi; (b) kiraka cha EOS katika ℓ = N−4 hupitia vitalu vitatu vya nusu-nyuma visivyobadilishwa na bado huokoa Kiswahili 22.1 → 69.1% na Kifilipino 39.9 → 73.5% kwenye MetaCLIP-2; na (c) EOS nasibu ya Kiingereza katika ℓ = N−4 huangusha urejeshaji chini ya msingi (MetaCLIP-2 LRL 44.1 → 7.7; SigLIP-2 21.7 → 5.2). Hivyo, uokoaji hutegemea muundo wa Kiingereza wa maudhui sambamba, si tu vekta iliyosambazwa kwa Kiingereza. Nambari kamili za kila lugha na kila safu ziko katika Kiambatisho I.

Ujumlishaji zaidi ya Kiingereza. Uokoaji huo si mahususi kwa Kiingereza: katika ℓ = N−4, EOS sambamba ya Kifaransa inainua Kiswahili hadi 78.7% (dhidi ya 69.1% kutoka Kiingereza kwenye kina kilekile), na wastani wa hali sita za EOS za HRL unakiinua hadi 88.0%, juu ya rejeleo la Kiingereza cha chanzo kimoja. Hii inalingana na maelezo ya mapito: ikiwa ulinganifu unategemea eneo la hali fiche ya EOS kando ya koni ya maudhui sambamba, kitovu cha HRL nyingi kinaweza kukaa karibu zaidi na ndani ya koni kuliko EOS yoyote moja na kufanya kazi kama chanzo kilichopunguzwa utofauti, sambamba na wastani wa matokeo ya projekta (Sehemu ya 4.1). Kiwango cha Kiingereza cha chanzo kimoja kwa hiyo ni rejeleo la ubadilishaji wa EN-EOS, si kikomo kigumu cha juu: katika ℓ = N−4, kiraka cha Kiingereza-EOS kinaileta Kiswahili kimsingi kwenye rejeleo la EN (69.1 dhidi ya 69.4; −0.3 pp), huku 71.0% ikiwa kilele tofauti cha safu bora ya Kiingereza-EOS katika ℓ = 22. Nambari kamili ziko katika Kiambatisho I.5.

## 6 Urekebishaji wa Shina: Uingiliaji wa Kudhibitiwa

Sehemu za 4–5 zinatupilia mbali maelezo ya upendeleo wa mstari wa matokeo na badala yake zinaelekeza kwenye mapito ya njia ya mbele kwa kila lugha ya hali fiche ya EOS. Urekebishaji wa shina unajaribu hili kwa kurekebisha upya vitalu vya kwanza vya M ili matokeo yao ya kina-M, baada ya nusu ya nyuma iliyogandishwa, yaelekee kwenye lengo la pamoja la maudhui sambamba. Tunachagua kina M kama hatua ya kwanza inayoweza kufuatiliwa kwenye mapito haya: vitalu vya mbele vinaweza kufunzwa na nusu ya nyuma imegandishwa. Tunauliza ikiwa kuunda hali hiyo kunaleta mwinuko wa urejeshaji katika kiwango cha idadi ya watu; ukubwa wake hauhitaji kulingana na viraka vya safu mlalo moja, ambavyo hutumia maudhui sambamba ya oracle wakati wa makisio na hutenda kwa kina zaidi kwenye mapito (Kiambatisho I.1).

Muundo na lengo. Acha M iwe kina cha safu ya mbele (M=4 kwa MetaCLIP-2, M=3 kwa SigLIP-2; uchunguzi katika Kiambatisho F). Kisimbaji cha maandishi kilichorekebishwa kwa shina hubadilisha vitalu {φ<sub>0</sub>, . . . , φ<sub>M−1</sub>} na nakala zinazoweza kufunzwa {φ′<sub>0</sub>, . . . , φ′<sub>M−1</sub>} zilizoanzishwa kutoka kwa uzani uliogandishwa (boresha laini; uondoaji vipengele wa kuanzisha upya kwa ukali katika Kiambatisho G.6), huku nusu ya nyuma φ<sub>M</sub>, . . . , φ<sub>N−1</sub>, projekta π, na mnara wa kuona vikibaki vimegandishwa. Hasara iko kwenye matokeo yaliyokadiriwa yaliyorekebishwa, si moja kwa moja kwenye kina M:

p06-01.png

Hapa z<sup>L</sup><sub>g</sub> := E<sub>cal</sub>(x<sup>L</sup><sub>g</sub>) ni upachikaji uliorekebishwa uliokadiriwa wa maelezo mafupi ya lugha-L katika kundi sambamba g, na a<sub>g</sub> ni nanga ya kisimbaji kilichogandishwa kwa kundi hilo: wastani uliosanifishwa upya wa upachikaji uliosanifishwa uliogandishwa juu ya seti ya nanga A (imeandikwa katika Kiambatisho B). Upachikaji umesanifishwa kwa ℓ<sub>2</sub>, kwa hivyo zao la ndani ni kosini. Kikanuni A ni lugha zote 11 zilizofunzwa; tunaichagua kwa kigezo cha pamoja — kosini iliyooanishwa wakati wa mafunzo yenye nguvu zaidi na upatanishi wa katikati katika urejeshaji wa LRL ulioshikiliwa nje ulio karibu bora — na tunaondoa vipengele vya mbadala wa HRL-6-pekee na Kiingereza-pekee katika Kiambatisho F. Kwa sababu gradienti hupitia nusu ya nyuma iliyogandishwa, shina linaweza tu kuunda upya hali ya kina-M; uchunguzi wa unyeti hapa chini unatoa bahasha ya uhakiki.

Data zoezi na vigezo vya juu. Mafunzo hutumia vikundi vya tafsiri sambamba vya maandishi pekee katika dimbwi la lugha 11: maelezo ya Kiingereza kutoka kwa kikundi kidogo cha maelezo milioni 1 cha CC12M (Changpinyo et al., 2021) yanatafsiriwa na GLM-5.1, toleo dogo katika familia ya GLM-5 (GLM-5 Team et al., 2026). Tunafunza kwa vikundi 128 vya maelezo kwa hatua 20,000 za AdamW, lr 1.2×10<sup>−4</sup> (MetaCLIP-2) / 2.4×10<sup>−4</sup> (SigLIP-2), na vigezo vinavyoweza kufunzwa ∼ 50M / ∼ 40M. Kichocheo kamili na msimbo bandia viko katika Kiambatisho B.

Ukaguzi wa uthabiti wa ubora wa tafsiri. Kwenye dimbwi lililofunzwa, GLM-5.1 hufikia ubora wa COMET-22 kwa kila lugha 0.816–0.905; Kihindi ni kisa cha mpaka chini ya GLM-5.1 (0.816) na huvuka kiwango cha ≥ 0.82 chini ya GPT-5.2, huku lugha nyingine kumi za dimbwi lililofunzwa zikivuka chini ya zote mbili (Kiambatisho C). Tathmini ya kazi inayofuata hutumia XM3600 ya asili ya lugha nyingi na vigezo vingine vilivyotafsiriwa kitaalamu (Kiambatisho D), hivyo data za tafsiri sambamba huingia tu kupitia lengo la mafunzo.

Daraja la Lipschitz kutoka kwa hasara ya nafasi iliyokadiriwa hadi uingiliaji wa kina-M. Hasara inakokotolewa kwenye matokeo yaliyokadiriwa, lakini ni vitalu vya kwanza vya M pekee vinavyoweza kufunzwa; nusu ya nyuma ψ := π∘φ<sub>N−1</sub>∘···∘φ<sub>M</sub> ni ramani isiyobadilika kutoka kwa matriki za hali-fiche za kina-M hadi kwenye upachikaji uliokadiriwa, unaochunguzwa kwenye safu mlalo iliyounganishwa huku safu mlalo nyingine zikiwa zisizobadilika. Fafanua mabaki ya kina-M kwa kila lugha

p06-03.png

kuchukua viambajengo vyote viwili katika hali ile ile, ili r(en) = 0. Lengo la shina linalenga a<sub>g</sub>, nanga iliyokadiriwa ya lugha 11 ya Mlinganyo wa 5. Andika E<sup>L←en</sup><sub>cal</sub>(x) := ψ(H̃<sub>M</sub>(x<sup>L</sup>; en)) kwa dhahania ya safu mlalo iliyounganishwa, ambapo matriki ya kina-M iliyosawazishwa ya x<sup>L</sup> huhifadhi kila safu mlalo isiyounganishwa na kuchukua safu mlalo iliyounganishwa ya Kiingereza iliyosawazishwa. Ikiwa ψ ni K-Lipschitz kwenye kiratibu hicho kwenye hali zinazozalishwa na shina na dhahania zao za safu mlalo iliyounganishwa, basi kwa matarajio

p06-04.png

Pembejeo mbili zinatofautiana tu katika safu mlalo iliyounganishwa, na kwa usahihi kwa mabaki ya Mlinganyo wa 3. Kwa hivyo inahusu tu kipengele cha safu mlalo iliyounganishwa: haifungi tofauti kamili ya lugha hadi Kiingereza, kwa sababu safu mlalo zisizounganishwa pia zinatofautiana. Tunaisoma kama bahasha ya uhakiki, si uthibitisho wa utambulisho; kinyume chake hakifuati kutokana na K-Lipschitzness na kingehitaji dhana ya uwili au kinyume cha Lipschitz ambayo hatuithibitishi. Kwa sababu ni vitalu vya mbele pekee vinavyoweza kufunzwa, hasara inaweza tu kutenda kupitia usambazaji wa kina-M. Uwiano wa unyeti uliochukuliwa sampuli una wastani wa 0.27–0.46 kwenye visimbaji vyote viwili na hali, na mtawanyiko wa kila lugha wa ρ̄L · r(L) dhidi ya urekebishaji-shina ∆R@1 ni wa wastani (Pearson 0.55–0.69; Kiambatisho H). Ndani ya bahasha hii, uboreshaji kwenye projekta ni kiutendaji uingiliaji wa kina-M—hatua ya mwanzo inayoweza kufunzwa kwenye mapito yaliyotambuliwa na Sehemu 4–5.

## 7 Urejeshaji kama Ushahidi wa Utambuzi

Utambuzi wa mapito ya njia ya mbele (Sehemu ya 5) unatabiri kwamba urejeshaji unapaswa kupona ikiwa urekebishaji wa shina utavuta hali iliyofichwa ya kina-M ya kila lugha kuelekea nanga ya maudhui sambamba. Tunajaribu utabiri huu kupitia urejeshaji wa kila lugha wa XM3600, urudiaji wa vigezo vingi vya utendakazi, na urudiaji wa kisimbaji cha ziada, kwa kutumia ukubwa wa mwinuko, ufunikaji wa lugha, na uenezaji kupitia nusu ya nyuma iliyogandishwa kama ushahidi.

p07-01.png

Jedwali la 3: Picha-kwa-maandishi R@1 (%) kwa kila lugha kwenye kikundi kidogo cha picha 1,000 cha XM3600, kilichogandishwa dhidi ya kilichorekebishwa kwa shina. Alama nzito inaashiria mwinuko wa kilichorekebishwa-dhidi-ya-kilichogandishwa ≥ +5 pp.

Urejeshaji wa XM3600 kwa kila lugha. Urekebishaji unatoa faida za tarakimu mbili za LRL katika jozi 6 kati ya 10 za lugha–modeli: mbili kwenye MetaCLIP-2 (sw +20.0, fil +12.8) na nne kwenye SigLIP-2 (bn +12.5, fil +18.1, sw +23.3, te +26.7), huku HRL R@1 ikihifadhiwa au kuboreshwa kidogo (Jedwali 3); de-SigLIP-2 pia inapanda +10.1 pp kutoka msingi dhaifu wa HRL (33.7 → 43.8).

Urudiaji wa vigezo mbalimbali. Urekebishaji wa shina hauonekani kuzoea kupita kiasi XM3600: ∆ ni chanya kwenye Flickr30k-200, XTD-200, XM3600, na Babel-ImageNet kwa visimbaji vyote viwili (Jedwali 4). Katika vigezo vinne vya majaribio, kundi la LRL-5 linapanda kwa +7.8 pp kwenye MetaCLIP-2 na +14.9 pp kwenye SigLIP-2, huku HRL-6 ikipanda kidogo (+1.7 / +3.0 pp). Uchanganuzi wa kila lugha uko katika Kiambatisho E; CVQA (mtindo wa QA) iko katika Kiambatisho D.

Urudiaji kwenye visimbaji vya ziada vya maono-lugha. Utambuzi na mbinu ya shina pia huhamishwa hadi AltCLIP, NLLB-CLIP-L, na mSigLIP (Kiambatisho J), ambazo hutofautiana na jozi kuu katika ukusanyaji, kiwango cha mnara wa maandishi, na lengo la mafunzo ya awali. Viraka vya safu-mlalo ya kikusanya kwenye ℓ=N−2 huokoa kwa kiasi kikubwa urejeshaji wa LRL, na shina lilelile la tabaka la mbele hurejesha +10 hadi +37 pp kwenye LRL XM3600 na +9 hadi +51 pp kwenye LRL Flickr30k-200. Matokeo haya yanapendekeza kuwa jambo hilo na uingiliaji kati sio mahususi kwa jozi ya MetaCLIP-2/SigLIP-2.

p07-02.png

Jedwali la 4: ∆ ya urekebishaji-shina katika utendaji wa wastani wa daraja (pp), kwa kigezo, kwa visimbaji vyote viwili (nanga sanifu ya lugha 11). Kipimo ni i2t R@1 kwa Flickr30k-200, XTD-200, na XM3600, na usahihi wa juu-1 kwa Babel-ImageNet. Safu ya XM3600 ni seti kamili ya tathmini ya picha 3,600, siyo seti ndogo ya picha 1,000 ya Jedwali la 3. Jedwali kamili likijumuisha CVQA katika Kiambatisho D; maelezo kwa kila lugha katika Kiambatisho E.

## 8 Uchambuzi wa Kijiometri Kupitia Urekebishaji wa Shina

Viraka (Sehemu ya 5.1) vilibainisha kigezo cha kisababishi cha upatanishi kwenye njia ya mbele, na shina (Sehemu ya 6) hujaribu utambuzi huo huo wakati wa mafunzo. Tunatumia hali iliyorekebishwa kama ulinganisho uliodhibitiwa ili kubainisha jinsi urekebishaji wa shina unavyobadilisha jiometri ya kila tabaka. Hasa, tunakokotoa CKA kati ya lugha (Kornblith et al., 2019), ulinganifu usioathiriwa na mzunguko, katika kila kitalu cha kisimbaji-maandishi kwenye maelezo mafupi 1,000 ya XM3600 yaliyopangiliwa picha. Tunafuatilia ulinganifu wa HRL↔HRL na HRL↔LRL, ukiwa umewekwa wastani juu ya jozi husika zisizopangwa; pengo lao hutumika kama mwenza wa kijiometri wa pengo la daraja la urejeshaji. Uthibitisho wa Jaccard wa K-Juu na pengo la modali kwenye seti ileile ya maelezo ya XM3600 yanaripotiwa katika Kiambatisho G.

Jiometri iliyogandishwa. Katika hali iliyogandishwa, CKA za ndani ya HRL na HRL–LRL kwa ujumla huongezeka kadiri kina kinavyoongezeka, lakini mkondo wa ndani ya HRL unabaki juu zaidi. Katika kitalu cha mwisho cha maandishi, CKA ya ndani ya HRL/HRL–LRL ni 0.575/0.458 kwenye MetaCLIP-2 na 0.388/0.302 kwenye SigLIP-2; karibu na ingizo la projekta, mkondo wa ndani ya HRL kwa uthabiti uko ≈ 0.10–0.12 juu ya mkondo wa HRL–LRL. Hii inaakisi pengo la daraja la urejeshaji: katika kitalu cha mwisho, maelezo ya LRL yanabaki mbali zaidi na sambamba lake la HRL kuliko jinsi sambamba mbili za HRL zilivyo mbali kutoka kwa kila moja.

Urekebishaji wa shina hubadilisha nini. Urekebishaji wa shina huinua CKA ya HRL–LRL kwenye ingizo la projekta na hupunguza pengo kuelekea mkondo wa ndani ya HRL. Kwenye MetaCLIP-2, CKA ya HRL–LRL huongezeka kutoka 0.458 hadi 0.556 katika ℓ=23 (+0.10); kwenye SigLIP-2, huongezeka kutoka 0.302 hadi 0.451 katika ℓ=26 (+0.15). Ingawa ni vitalu vya kwanza vya M pekee ndivyo vinavyofunzwa, mwinuko unaonekana kwenye kitalu cha mwisho, jambo linalounga mkono utaratibu wa shina: kuunda upya nusu ya mbele kunaweza kuhamisha hali za kina-M hadi eneo ambalo nusu ya nyuma iliyogandishwa inachora kwa ufanano wa juu zaidi kati ya lugha. Hili linapatana na maelezo ya mapito (Sehemu ya 5): kuhamisha uwakilishi wa kina-M kunaweza kutosha wakati nusu ya nyuma iliyogandishwa inabaki na uwezo kwenye eneo lililohamishwa.

p08-01.png

Kielelezo cha 2: CKA kati ya lugha kwa kila tabaka kwenye maelezo mafupi 1,000 ya XM3600 yaliyopangiliwa picha na lugha 11 zilizofunzwa. Mstari thabiti: iliyogandishwa; mstari wa vistari: iliyorekebishwa kwa shina. Eneo lenye kivuli linaashiria vitalu vya mbele vilivyofunzwa kwa shina (ℓ < M; M=4 kwenye MetaCLIP-2, M=3 kwenye SigLIP-2). Mikunjo inaonyesha wastani wa ndani ya kundi la HRL–HRL na kati ya makundi ya HRL–LRL. Katika hali iliyogandishwa, HRL–LRL iko chini ya HRL–HRL; baada ya urekebishaji, HRL–LRL hupanda kwenye pembejeo ya projekta kwenye visimbaji vyote viwili (namba katika maandishi ya §8).

Jinsi urekebishaji unavyofikia vitalu vya baadaye. Ni vitalu vya kwanza vya M pekee ndivyo vinavyofunzwa, kwa hivyo athari kwenye vitalu vya N −M vinavyofuata ndicho shina linapaswa kueleza. Vipimo vinne vinaungana: CKA kati ya lugha hupanda kwenye pembejeo ya projekta (hapo juu), mabaki ya kina-M r(L) na bahasha ya safu mlalo iliyounganishwa ya Mlinganyo wa 4 yanachangia kwa sehemu (Kiambatisho H), nusu ya nyuma iliyogandishwa huitikia kidogo mabadiliko ya safu mlalo iliyounganishwa inaporekebishwa, na mkengeuko dℓ(L) wa Mlinganyo wa 1 hushuka kwa kila kina huku pengo la daraja likipungua kutoka 0.119 hadi 0.022 kwenye MetaCLIP-2 na 0.143 hadi 0.045 kwenye SigLIP-2. Kiambatisho G.11 kinakusanya haya kwa kielelezo cha dℓ(L) cha iliyogandishwa dhidi ya iliyorekebishwa, na kinataja pointi za marejeleo: urekebishaji unarejesha kwa kiasi hali ya kushindwa iliyowekwa viraka kwenye pembejeo ya jumla, huku kiraka kirefu na kitovu cha HRL nyingi za kina sawa vikiwa na nguvu zaidi.

Mkengeuko na kiwango cha kuenea kwa mafunzo ya awali. Tofauti inayofuatiliwa na sehemu hii pia ni kiasi kinacholingana na kiasi cha data ya mafunzo ya awali: katika lugha kumi zisizo za Kiingereza zilizofunzwa, proksi ya kiwango cha kuenea cha WebLI-100B inahusiana kwa hasi na mabaki ya kina-M yaliyogandishwa (Spearman −0.88 kwenye MetaCLIP-2, −0.64 kwenye SigLIP-2; Kiambatisho G.9). Tunasoma hii kama muktadha unaothibitisha badala ya kuwa matokeo ya pili: n=10, na kiwango cha kuenea kinatofautiana pamoja na ubora wa korasi na ufunikaji wa kitokenishaji, kwa hivyo haiwezi kutenganisha maelezo hayo (Sehemu ya 9).

Upeo na tahadhari. CKA hupima ufanano wa kimaandishi kati ya lugha katika kila tabaka, si upatanishi wa picha–maandishi moja kwa moja. Kwa hivyo tunaitumia kama kiasi cha kijiometri ambacho kupitia hicho maelezo ya mapito yanatabiri urejeshaji wa upatanishi, si kama kipimo cha upatanishi cha kujitegemea. Kipimo cha Jaccard cha K-Juu na kiwango cha pengo la modali kwenye maelezo mafupi yale yale ya XM3600 yaliyopangiliwa picha yanaripotiwa katika Kiambatisho G.

## 9 Mjadala

Kwa nini aina mbili za uingiliaji, sio moja. Uwekaji viraka (Sehemu ya 5.1) unatoa jaribio la kisababishi lililo safi zaidi—ubadilishaji wa safu mlalo moja unaleta urejeshaji kamili na kelele inauharibu—lakini unahitaji maelezo mafupi sambamba ya Kiingereza kwa kila ulizo; urekebishaji (Sehemu ya 6) hauhitaji yoyote, na si aina yake iliyo na vigezo: katika kina cha urekebishaji, kiraka cha safu mlalo moja kinasogeza LRL kwa +1.4 / -0.1 pp pekee, dhidi ya +9.6 / +17.1 ya urekebishaji (Kiambatisho I.1). Dimbwi lililofunzwa tayari hufanya utofauti huo kuwa halisi: katika ℓ=N−4, kiraka huinua LRL ya MetaCLIP-2 hadi 73.4% ambapo shina linafikia 53.7%, kwa sababu kiraka hupewa maudhui sambamba wakati wa makisio huku shina likilazimika kujumlisha kutoka kwa usimamizi wa tafsiri, na Mlinganyo 4 unashughulikia tu sehemu yake ya safu mlalo iliyounganishwa (Kiambatisho H).

Upendeleo wa mstari ni nini. Mwelekeo wa mstari wa kutambua lugha hujifunzwa (> 99% usahihi wa kiainishaji), lakini kuufuta huacha urejeshaji wa LRL ndani ya ±1.5 pp hadi cheo cha 128, kwa hivyo unaweza kutenganishwa kisababishi na muundo unaohusiana na urejeshaji. Kipengele cha kisababishi cha upatanishi kinaelezewa vyema zaidi kama mapito yasiyo ya mstari, yanayotegemea kina ya hali fiche ya EOS: upendeleo na upatanishi hukaa pamoja kwa mstari, na kushindwa ni kwa kimuundo badala ya kuhamishwa.

Mkengeuko wa mapito kama mpaka wa usambazaji wa nusu-nyuma. Mitazamo ya mapito na usambazaji wa nusu-nyuma inaelezea uchunguzi uleule: njia za kila lugha huondoka kwenye eneo la hali fiche la HRL ambalo nusu-nyuma ina uwezo nalo. Hii inaelezea uingiliaji kati wote wawili: hali fiche ya usambazaji wa HRL kwenye kitalu kirefu hurejesha uwezo wa nusu-nyuma chini ya uwekaji viraka, huku shina likivuta hali za nusu-mbele kurudi kuelekea eneo hilo. Tunatumia mtazamo wa mapito kwa sababu mkengeuko ni wa kila lugha na umewekwa ndani ya njia ya mbele; tofauti ni hasa msisitizo wa masimulizi.

Visababishi mbadala vya awali. Uingiliaji wetu unabainisha mahali ambapo hitilafu inajidhihirisha katika kisimbaji kilichofunzwa, si kilichosababisha, na wagombea watatu wanaendelea kuwa hai. Uwekaji-tokeni: uwiano wa hesabu ya tokeni juu ya Kiingereza ni 1.19–1.44 kwa LRL zilizofunzwa kwenye MetaCLIP-2 lakini 1.59–2.83 kwenye SigLIP-2, hivyo maelezo mafupi ya LRL hutumia sehemu kubwa ya muktadha usiobadilika; hata hivyo Kijerumani ndiyo HRL dhaifu zaidi ya SigLIP-2 ikiwa na uwiano wa 1.31, na urekebishaji unaiinua +10.1 pp bila kugusa kiweka-tokeni. Utaratibu wa umakini: kitalu cha mbele kilichoanzishwa upya kinafyonzwa kwa kiasi na MetaCLIP-2 ya kisababishi lakini kinaporomoa SigLIP-2 ya pande mbili kwa kila kina (Kiambatisho G.6), hivyo utaratibu unatawala umbali ambao uhariri wa nusu ya mbele unaenea—ingawa mpangilio wa viwango unajirudia katika kila utaratibu wa ukusanyaji tunaoujaribu (Kiambatisho J). Dinamiki za uboreshaji na kiasi cha data: kuenea kwa mafunzo ya awali kunahusiana hasi na tofauti ya nusu ya mbele (Sehemu ya 8), jambo linalolingana na ishara ya gradient ya LRL nyepesi inayowacha njia ya mbele isirekebishwe, lakini kuenea kunabadilika pamoja na ubora wa korasi na ufunikaji wa kitokenishaji katika hazina yetu. Kutenganisha maelezo haya kunahitaji uendeshaji wa mafunzo ya awali yaliyodhibitiwa, jambo ambalo liko nje ya upeo hapa: dai la makala hii ni ubainishaji wa kiingiliaji, si maelezo.

Itifaki ya uchunguzi kwa matoleo mapya ya kisimbaji cha maono–lugha ya lugha nyingi. Vipimo hivi vinaunda orodha ya uhakiki isiyohitaji mafunzo upya kwa visimbaji vipya vya maono–lugha ya lugha nyingi: CKA ya kati ya lugha kwa kila tabaka (Sehemu ya 8) inachunguza mapito ya njia ya mbele; LEACE kwenye upachikaji wa matokeo ya maandishi (Sehemu ya 4) inajaribu dhana ya uhamishaji wa upendeleo wa mstari; uchunguzi wa kiraka cha EOS katika ℓ ∈ {N−4, N−1} ikiwa na vidhibiti vya sambamba-KI / nasibu-KI / tokeni ya kati (Sehemu ya 5.1) hutenganisha uokoaji halisi kutoka kwa tautolojia ya nafasi iliyounganishwa; na unyeti wa nusu ya nyuma kwa kila lugha (Kiambatisho H) unabainisha mwitikio wake wa ndani wa safu mlalo iliyounganishwa. Tunathibitisha orodha hakiki kwenye MetaCLIP-2 na SigLIP-2 na kuirudia kwenye AltCLIP (XLM-R-Large CLS, 24L), NLLB-CLIP-L (M2M100 language-code, 24L), na mSigLIP (SigLIP-base sticky-EOS, 12L), ambazo zinahusisha taratibu tofauti za ukusanyaji na viwango vya mnara wa maandishi; Kiambatisho J. Upanuzi kwa visimbaji vya maandishi vya VLM zalishaji kama vile BLIP-2 na EVA-CLIP-multilingual unasalia kuwa kazi ya baadaye.

## 10 Hitimisho

Utambulisho wa lugha unaoweza kutolewa kwa njia ya mstari kwenye matokeo na utaratibu wa kisababishi wa upatanishi ni matukio tofauti. Ufutaji wa dhana huondoa mwelekeo wa utambulisho kwa mabadiliko madogo kwenye urejeshaji; kipengele cha kisababishi kinaonekana kuwa mapito ya njia ya mbele kwa kila lugha ya hali iliyofichwa iliyojumlishwa. Ubadilishaji wa safu mlalo moja kutoka kwa nanga ya maudhui sambamba vitalu vitatu kabla ya projekta hurejesha urejeshaji wa LRL kwenye visimbaji vya kisababishi na vya pande mbili, huku shina la safu ya mbele likithibitisha utambuzi na kuunda upya jiometri kama ilivyotabiriwa.

Kwa muundo wa kisimbaji pacha wa lugha nyingi, hii inapendekeza kuingilia mapito badala ya upachikaji wa matokeo: mchepuko wa kila lugha unaonyeshwa katika hali ya EOS ya kina-M, na kufanya vitalu vya mbele kuwa eneo la kusahihisha huku nusu ya nyuma ikisalia imegandishwa. Matokeo yanatoa maelezo ya mapito ya njia-mbele ya tofauti kati ya lugha katika vibadala vilivyojaribiwa—kisababishi, pande-mbili, CLS-pooled, na language-code-pooled—na tutachapisha itifaki ya EOS-swap, uchunguzi wa unyeti kwa kila lugha, na shina kama vipimo visivyotegemea benchmark.

Hatua mbili zimesalia: kutambua ni lini mapito yanakengeuka wakati wa mafunzo ya awali na ni ishara zipi za uboreshaji zinazouunda, na kupima kama muundo huo unaonekana katika visimbaji vya lugha nyingi vya maandishi pekee. Jambo la kuchukua ni kwamba kipengele kinachoonekana kwa njia ya mstari si, chenyewe, ushahidi wa kipengele cha kisababishi.

## Mapungufu

Ufunikaji wa modeli: visimbaji maandishi viwili vilivyofunzwa awali katika makala kuu; viendelezi vya kiambatisho kwa AltCLIP, NLLB-CLIP-L, na mSigLIP (Kiambatisho J) vinahusisha usanifu nne na familia tatu za visimbaji maandishi, lakini ujumlishaji kwa BLIP-2, EVA-CLIP-multilingual, n.k. ni swali la kijarabati lililo wazi.

Mnara wa maono: unachukuliwa kama rejeleo thabiti; mchango wa upendeleo wa upande wa maono kwa kigawanyi cha pengo la modali haujashughulikiwa.

Ukataji wa urefu wa tokeni: kikomo cha tokeni 64 cha SigLIP-2 kinaweza kukata maelezo mafupi marefu ya XM3600 katika LRL zenye hati zisizo za Kilatini, lakini viwango vya ukataji vilivyopimwa kwa kila lugha kwenye kikundi kidogo cha urejeshaji wa picha 1,000 hubaki ≤ 0.3% katika kila seli ya (modeli, lugha), hivyo uchunguzi wa Sehemu za 8 na 6 haujachafuliwa.

Kosini ndogo kabisa: urejeshaji huendeshwa na mpangilio linganishi, si ukubwa wa upatanishi; delta za urekebishaji-shina/viraka zapaswa kusomwa kwa kuzingatia hilo.

Urekebishaji wa shina hupunguza lakini hauzibi pengo: CKA ya HRL–LRL inapanda na pengo la daraja linapungua (Sehemu za 8, 7), lakini urejeshaji wa LRL haufikii usawa wa HRL. Wachangiaji wawili wanaowezekana: (i) lengo linalenga uwakilishi wa nafasi ya projekta iliyopangiliwa katikati lakini halisawazishi kikamilifu usambazaji wa kina-M katika lugha zote; (ii) data zoezi ni kikundi kidogo cha maelezo mafupi 1M cha CC12M kilichotafsiriwa katika dimbwi la lugha 11, kikiwakilisha kwa kiwango duni maumbo halisi ya uso ya LRL ikilinganishwa na korasi zenye lugha nyingi asilia. Malengo tajiri zaidi, mafunzo marefu zaidi, na data zenye lugha nyingi asilia ni hatua za asili zinazofuata.

Maana ya rasilimali chache: tunatumia neno hili kiutendaji, kwa maana ya kuenea kidogo katika data ya mafunzo ya awali ya maono–lugha ya kiwango cha wavuti, badala ya uhaba wa rasilimali za kiisimu kwa ujumla.

Eneo, siyo sababu pekee: uingiliaji wetu unabainisha eneo linaloweza kurekebishwa kwenye njia ya kisimbaji-maandishi; kichwa kilichogandishwa cha makadirio na mnara wa maono vinaweza pia kuchangia pengo linaloonekana.

Mahitaji ya usimamizi: urekebishaji wa shina unahitaji usimamizi wa kutosha wa maandishi sambamba na unaonyeshwa kwa lugha tano zinazopita kichujio chetu cha ubora wa MT, hivyo lugha zilizo chini ya kizingiti hicho zinaweza kuonyesha njia za ziada za kushindwa, na ujumlishaji zaidi ya LRL-5 iliyofunzwa unabaki wazi.

Upeo wa daraja la Lipschitz: Mlinganyo wa 4 unabana tu kipengele cha safu-mlalo iliyounganishwa cha tofauti iliyorekebishwa kati ya lugha, chini ya thabiti ya masharti ya Lipschitz iliyodhaniwa; urekebishaji wa shina pia husogeza safu-mlalo zisizounganishwa kwenye kina M, na hatupimi salio hilo.

Makadirio ya unyeti ni ya uchunguzi: uwiano wa Kiambatisho H ni migawo ya tofauti-kikomo katika sehemu zilizochukuliwa sampuli, hivyo wala wastani wao wala upeo wao hauthibitishi thabiti ya Lipschitz — upeo uliochukuliwa sampuli ni kikomo cha chini cha supremamu, na kikomo cha juu pekee tunachokokotoa, zao la spektra ya kivipande, ni pana sana kuwa na taarifa.

Ufutaji zaidi ya mstari: ukanushaji unashughulikia ufutaji wa mstari hadi cheo cha 128; kifutaji cha MLP pinzani hakifikii ufutaji usio wa mstari unaolingana (Kiambatisho I.6), hivyo kama usimbaji wa lugha usio wa mstari unasababisha upatanishi unabaki wazi.

Utofauti kati ya utekelezaji: haturipoti utofauti wa mbegu kwa utekelezaji wa urekebishaji; vipindi vya bootstrap tunavyoripoti huchukua sampuli tena za safu-mlalo za tathmini badala ya utekelezaji wa mafunzo, na huchukuliwa kwenye safu bora ya kiraka cha kila seli badala ya kwenye nanga ya ℓ=N−4 ya Jedwali la 2. Kwa hivyo, vipindi hivi vinakadiria kutokuwa na uhakika kwa sampuli za safu-mlalo kwa kutegemea kituo cha ukaguzi uliofunzwa na safu iliyochaguliwa, badala ya utofauti wa mchakato mzima wa mafunzo-na-uteuzi.

Kikundi kidogo cha tathmini cha pamoja: vipimo vya viraka, CKA, mabaki na unyeti hutumia safu mlalo 1,000 za picha-maelezo za XM3600, kwa hivyo havijitegemei kitakwimu. Upatanifu kati yao kwa hivyo ni ushahidi muunganiko ndani ya sampuli moja, si urudiaji huru. Mkusanyiko wa vipimo vya mtambuka hutoa ushahidi wa urejeshaji uliosampuliwa kwa kujitegemea, lakini haurudii uchunguzi wa kiutaratibu au kupima kama mahusiano yao yanazaliana tena katika seti za data.

## Shukrani

Utafiti huu uliungwa mkono na 'Mpango wa Usaidizi wa Matumizi ya Kina ya GPU' unaofadhiliwa na Serikali ya Jamhuri ya Korea (Wizara ya Sayansi na ICT).

Michango ya Waandishi. Donghoon Han aliongoza mbinu, utekelezaji, majaribio, uchambuzi, taswira, na rasimu ya awali. SungHyun Moon aliongoza uwekaji dhana, mwelekeo wa kimbinu, uundaji wa utafiti, na marekebisho ya kimsingi ya muswada na majibu ya kukanusha. Kwa pamoja, walishughulikia majibu ya kukanusha na majadiliano ya mwandishi-mkaguzi, uwasilishaji upya, na muswada ulio tayari kwa kamera, na kwa pamoja waliunda utafiti huo tangu kuanzishwa hadi kukamilika. Aidyn Zhakatayev na Junghun Cha walichangia katika mijadala ya wazo la msingi na uthibitishaji wa kimajaribio. SeungJae Lee alipitia muswada wa mwisho.

## Maelezo

† Waandishi hawa walichangia kwa usawa.

1 GPT-5.2-2025-12-11.

2 Usahihi wa baada ya kufutwa chini ya uwezekano unaweza kutokea kwa sababu kifutaji kimefunzwa kwenye uamilishaji wa COCO na kiainishaji kimefunzwa upya OOD kwenye XM3600; uwezekano ni sare 1/13.

3 Msimbo, vituo vya ukaguzi, na vichunguzi vya utambuzi vitatolewa kwenye https://github.com/dnotitia/geometric-bottleneck.

4 Imepimwa kwenye FLORES-200 devtest (sentensi 1,012 sambamba kwa kila lugha) kama jumla ya idadi ya vipashio msingi kwa lugha L ikigawanywa kwa jumla ya Kiingereza, chini ya kitokenishaji cha kila kisimbaji.

5 GPT-5.2-2025-12-11.

## Marejeo

Pranav Aggarwal and Ajinkya Kale. 2020. Towards zero-shot cross-lingual image retrieval. arXiv preprint arXiv:2012.05107.

Nora Belrose, David Schneider-Joseph, Shauli Ravfogel, Ryan Cotterell, Edward Raff, and Stella Biderman. 2023. Leace: Perfect linear concept erasure in closed form. Advances in Neural Information Processing Systems, 36:66044–66063.

Tyler A Chang, Zhuowen Tu, and Benjamin K Bergen. 2022. The geometry of multilingual language model representations. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 119–136.

Soravit Changpinyo, Piyush Sharma, Nan Ding, and Radu Soricut. 2021. Conceptual 12m: Pushing web-scale image-text pre-training to recognize long-tail visual concepts. In 2021 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pages 3557–3567. IEEE.

Zhongzhi Chen, Guang Liu, Bo-Wen Zhang, Qinghong Yang, and Ledell Wu. 2023. Altclip: Altering the language encoder in clip for extended language capabilities. In Findings of the Association for Computational Linguistics: ACL 2023, pages 8666–8682.

Yung-Sung Chuang, Yang Li, Dong Wang, Ching-Feng Yeh, Kehan Lyu, Ramya Raghavendra, Jim Glass, Lifei Huang, Jason Weston, Luke Zettlemoyer, Xinlei Chen, Zhuang Liu, Saining Xie, Scott Yih, Shang-Wen Li, and Hu Xu. 2025. Meta clip 2: A worldwide scaling recipe. In Advances in Neural Information Processing Systems, volume 38, Main Conference, pages 48009–48036. Curran Associates, Inc.

Joshua Coates and Danushka Bollegala. 2018. Frustratingly easy meta-embedding–computing metaembeddings by averaging source word embeddings. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 194–198.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020a. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 8440–8451.

Alexis Conneau, Shijie Wu, Haoran Li, Luke Zettlemoyer, and Veselin Stoyanov. 2020b. Emerging cross-lingual structure in pretrained language models. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 6022–6034.

Gregor Geigle, Radu Timofte, and Goran Glavaš. 2024. Babel-imagenet: Massively multilingual evaluation of vision-and-language representations. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5064–5084.

Mor Geva, Roei Schuster, Jonathan Berant, and Omer Levy. 2021. Transformer feed-forward layers are key-value memories. In Proceedings of the 2021 conference on empirical methods in natural language processing, pages 5484–5495.

GLM-5 Team, Aohan Zeng, Xin Lv, Zhenyu Hou, Zhengxiao Du, Qinkai Zheng, Bin Chen, Da Yin, Chendi Ge, Chenghua Huang, Chengxing Xie, Chenzheng Zhu, Congfeng Yin, Cunxiang Wang, Gengzheng Pan, Hao Zeng, Haoke Zhang, Haoran Wang, Huilong Chen, and 167 others. 2026. Glm-5: from vibe coding to agentic engineering. arXiv preprint arXiv:2602.15763.

Minyoung Huh, Brian Cheung, Tongzhou Wang, and Phillip Isola. 2024. Position: The platonic representation hypothesis. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 20617–20642. PMLR.

Aashi Jain, Mandy Guo, Krishna Srinivasan, Ting Chen, Sneha Kudugunta, Chao Jia, Yinfei Yang, and Jason Baldridge. 2021. Mural: Multimodal, multitask representations across languages. In Findings of the Association for computational Linguistics: EMNLP 2021, pages 3449–3463.

Simon Kornblith, Mohammad Norouzi, Honglak Lee, and Geoffrey Hinton. 2019. Similarity of neural network representations revisited. In International conference on machine learning, pages 3519–3529. PMLR.

Victor Weixin Liang, Yuhui Zhang, Yongchan Kwon, Serena Yeung, and James Y Zou. 2022. Mind the gap: Understanding the modality gap in multi-modal contrastive representation learning. Advances in neural information processing systems, 35:17612–17625.

Joanito Agili Lopo, Muhammad Ravi Shulthan Habibi, Tack Hwa Wong, Muhammad Ilham Ghozali, Fajri Koto, Genta Indra Winata, Peerat Limkonchotiwat, Alham Fikri Aji, and Samuel Cahyawijaya. 2025. Language surgery in multilingual large language models. In Proceedings of the 5th Workshop on Multilingual Representation Learning (MRL 2025), pages 438–467.

Kevin Meng, David Bau, Alex Andonian, and Yonatan Belinkov. 2022. Locating and editing factual associations in gpt. Advances in neural information processing systems, 35:17359–17372.

Jiaqi Mu, Suma Bhat, and Pramod Viswanath. 2017. All-but-the-top: Simple and effective postprocessing for word representations. arXiv preprint arXiv:1702.01417.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual bert? In Proceedings of the 57th annual meeting of the association for computational linguistics, pages 4996–5001.

Shauli Ravfogel, Yanai Elazar, Hila Gonen, Michael Twiton, and Yoav Goldberg. 2020. Null it out: Guarding protected attributes by iterative nullspace projection. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 7237–7256.

Ricardo Rei, José GC De Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André FT Martins. 2022. Comet-22: Unbabel-ist 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585.

Nils Reimers and Iryna Gurevych. 2020. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 conference on empirical methods in natural language processing (EMNLP), pages 4512–4525.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, and 57 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. In Advances in Neural Information Processing Systems, volume 37, pages 11479–11505. Curran Associates, Inc.

Ashish V Thapliyal, Jordi Pont Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 715–729.

Michael Tschannen, Alexey Gritsenko, Xiao Wang, Muhammad Ferjad Naeem, Ibrahim Alabdulmohsin, Nikhil Parthasarathy, Talfan Evans, Lucas Beyer, Ye Xia, Basil Mustafa, Olivier Hénaff, Jeremiah Harmsen, Andreas Steiner, and Xiaohua Zhai. 2025. Siglip 2: Multilingual vision-language encoders with improved semantic understanding, localization, and dense features. arXiv preprint arXiv:2502.14786.

Jesse Vig, Sebastian Gehrmann, Yonatan Belinkov, Sharon Qian, Daniel Nevo, Yaron Singer, and Stuart Shieber. 2020. Investigating gender bias in language models using causal mediation analysis. In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Alexander Visheratin. 2023. Nllb-clip–train performant multilingual image retrieval model on a budget. arXiv preprint arXiv:2309.01859.

Kevin Ro Wang, Alexandre Variengien, Arthur Conmy, Buck Shlegeris, and Jacob Steinhardt. 2023. Interpretability in the wild: a circuit for indirect object identification in GPT-2 small. In The Eleventh International Conference on Learning Representations.

Xiao Wang, Ibrahim Alabdulmohsin, Daniel Salz, Zhe Li, Keran Rong, and Xiaohua Zhai. 2026. Scaling pre-training to one hundred billion data for vision language models. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings, pages 6185–6196.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 conference of the North American chapter of the association for computational linguistics: Human language technologies, pages 483–498.

## Ramani ya Viambatisho

Viambatisho vimepangwa katika sehemu nne. (i) Ushahidi wa madai ya maandishi makuu: viraka kwa kila lugha (Kiambatisho A), msimbo bandia (Kiambatisho B), na uchunguzi wa mafunzo ya shina ukichagua usanidi sanifu (Kiambatisho F). (ii) Tathmini pana zaidi: mijumuisho ya viwango vya vigezo vitano (Kiambatisho D) na matokeo kwa kila lugha (Kiambatisho E). (iii) Uchunguzi wa uthabiti: ubora wa tafsiri, upangaji makundi ndani ya lugha (Kiambatisho C), na uondoaji vipengele zaidi (Kiambatisho G). (iv) Vipimo saidizi: unyeti wa nusu ya nyuma uliosampuliwa kwa Mlinganyo 4 (Kiambatisho H) na vidhibiti vya ziada vya viraka (Kiambatisho I).

## Kiambatisho A: Uchunguzi wa Viraka kwa Kila Lugha, Seli Zote

Jedwali 5 linakamilisha wastani wa viwango vya ℓ = N−4 vya Jedwali 2 katika seli zote nne za (modeli, hali) kwenye XM3600 (picha 1,000), likiripoti msingi wa R@1 bila viraka, kilele cha R@1 chenye viraka vya safu bora pamoja na faharasa yake ya safu, na delta; vilele katika ℓ = N−1 ni marejeleo ya mkusanyiko badala ya uokoaji usio wa tautolojia. Rejeleo la Kiingereza la chanzo kimoja ("EN ref.") ni R@1 ya moja kwa moja ya maelezo ya Kiingereza kwenye seti ileile ya picha; safu zinazolingana nalo hurejea kwenye rejeleo hilo chini ya ubadilishaji wa EOS.

## Kiambatisho B: Urekebishaji: Mapishi ya Kina na Msimbo-bandia

Kiambatisho hiki kinatoa mapishi ya mafunzo na msimbo bandia kwa ajili ya urekebishaji wa shina (Sehemu ya 6). Hasara inakokotolewa kwenye matokeo yaliyokadiriwa ya kisimbaji, baada ya nusu-nyuma iliyogandishwa na kichwa cha makadirio, si katika hali fiche ya kina-M; gradienti hupitia nusu-nyuma iliyogandishwa hadi kwenye vitalu vya mbele vinavyoweza kufunzwa, ikitengeneza usambazaji wa kina-M kupitia daraja la Lipschitz la Sehemu ya 6.

Mapishi ya mafunzo. Kisimbaji: MetaCLIP-2 Worldwide-Huge (N=24, fiche 1024) au SigLIP-2 SO400M (N=27, fiche 1152). Inayoweza kufunzwa: vitalu vya kwanza vya M vya kisimbaji-maandishi (M=4 / 3), vilivyoanzishwa kutoka kwa uzani zilizogandishwa (boresha laini); iliyogandishwa: vitalu vya nusu-nyuma φ<sub>M</sub>, . . . , φ<sub>N−1</sub>, kichwa cha makadirio π, mnara wa kuona, na LayerNorms zote nje ya masafa yanayoweza kufunzwa. Vigezo vinavyoweza kufunzwa ni ∼ 50M / ∼ 40M. Kiboreshaji: AdamW (β<sub>1</sub>=0.9, β<sub>2</sub>=0.999, uozo wa uzani 0.01), upunguzaji wa gradienti katika nomi 1.0, hakuna ratiba ya LR. Kiwango cha ujifunzaji ni 1.2×10<sup>−4</sup> kwenye MetaCLIP-2 na 2.4×10<sup>−4</sup> kwenye SigLIP-2; λ<sub>align</sub>=2 / 1 ni thamani sanifu kutoka Kiambatisho F. Mafunzo yanatumia vikundi 128 vya maelezo kwa hatua 20,000 (∼ saa 5 za GPU kwa kila kisimbaji kwenye H100 moja), zilizotolewa kutoka kwa kikundi kidogo cha CC12M chenye maelezo milioni 1 ambapo maelezo yake ya Kiingereza yanatafsiriwa katika lugha nyingine 10 za dimbwi la mafunzo na GLM-5.1; picha hazitumiwi kamwe wakati wa mafunzo ya shina. Nanga sanifu ni kitovu cha kila safu cha matokeo yaliyokadiriwa ya kisimbaji kilichogandishwa katika kundi zima la mafunzo la lugha 11, ikilingana na Sehemu ya 6 na Kiambatisho D; nanga za HRL-6 pekee na Kiingereza pekee zinaondolewa katika Kiambatisho F. Manukuu hutumia kiweka-tokeni asili cha kisimbaji na kikomo cha mfuatano (77 / 64). Uwekaji namba wa vitalu unafuata utekelezaji, kukiwa na H<sub>k+1</sub> = φ<sub>k</sub>(H<sub>k</sub>) na E = π(H<sub>N</sub> ) kwa ajili ya matriki ya hali-fiche ya Sehemu ya 3: vitalu vinavyoweza kufunzwa ni text_model.encoder.layers[0:M], vikilingana na φ<sub>0</sub>, . . . , φ<sub>M−1</sub> za Sehemu ya 3, na kiraka au usomaji wa mapito kwenye kitalu ℓ hunasa matokeo ya layers[ℓ]. Msimbo na vituo vya ukaguzi vitatolewa katika https://github.com/dnotitia/geometric-bottleneck.

Kipengele cha nanga na kipengele cha upatanishi. Kwa kundi sambamba g lenye manukuu {x<sup>L</sup><sub>g</sub>}<sub>L∈L</sub>, nanga ya Mlinganyo wa 2 ni

p13-01.png

yaani, sanifisha kila upachikaji uliogandishwa na kukadiriwa, chukua wastani juu ya seti ya nanga A, kisha sanifisha tena; A = L kwa toleo sanifu. Tukiandika kipengele cha upatanishi kwa makundi G ya bechi,

p13-02.png

ambayo ni mstari wa L_align wa msimbo-bandia hapa chini: hasara ya kosini ya sampuli kati ya upachikaji uliorekebishwa wa kila lugha na nanga ya kundi lake lenyewe, siyo umbali kati ya vituo vya kati vya kila lugha. Kipengele cha InfoNCE kinatumia a<sub>g</sub> sawa kama chanya kwa lugha zote |L| za kundi g, huku nanga za makundi mengine kwenye bechi zikiwa hasi.

Msimbo-bandia. Upitishaji wa maandishi pekee unarudisha upachikaji wa maandishi uliokadiriwa (text_proj); kwa MetaCLIP-2 na SigLIP-2, hii ni matokeo ya get_text_features yaliyosawazishwa kwa L2 katika nafasi ya pamoja ya picha na maandishi.

p14-01.png

Jedwali la 5: R@1 (%) ya picha-kwa-maandishi kwa kila lugha kwenye XM3600 (picha 1,000): msingi usio na viraka, kilele chenye viraka vya safu bora chenye faharasa ya safu, na delta (pp), kwa kila seli ya (modeli, hali). Rejea ya Kiingereza ya chanzo kimoja (EN ref.) inaonekana juu ya kila kundi; safu mlalo zinazolingana nayo hurejea kwenye rejea hiyo chini ya ubadilishaji wa EOS. Viingizo vya ∆ nzito ni ≥ +50 pp.

p14-02.png

p14-patch01.png

Miundo miwili hii inashiriki mzunguko wa mafunzo na inatofautiana tu katika upakiaji wa kisimbaji na kiweka-tokeni. Jotoridi τ imewekwa kuwa 0.02 kote.

## Kiambatisho C: Ukaguzi wa Usahihi wa Ubora wa Tafsiri na Upangaji Makundi wa Ndani ya Lugha

Kiambatisho hiki kinaripoti uchunguzi mbili: ukaguzi wa usahihi wa COMET-22 kwa mfumo wa tafsiri uliotumika katika mafunzo ya shina (Kiambatisho C.1), na muundo wa kosini wa ndani ya lugha kwa kila lugha (Kiambatisho C.2), ambao Sehemu ya 4.2 inautaja kuwa tofauti na mwelekeo wa LEACE.

Shina linafunzwa kwa maelezo mafupi sambamba yaliyotafsiriwa na GLM-5.1 (Sehemu ya 6). COMET-22 inayotegemea rejeleo kwenye jaribio la maendeleo la FLORES-200 (Rei et al., 2022) inaweka tafsiri za GLM-5.1 katika masafa finyu ya ubora wa kutosha katika kundi la mafunzo la lugha 11 (HRL-6 + LRL-5): 0.816 (Kihindi) hadi 0.905 (Kikorea), huku Kihindi kikiwa chini kidogo tu ya kikomo cha kawaida cha 0.82 kwa ushabaha wa desimali tatu. Mfumo wa pili wa rejeleo, GPT-5.2, unatoa alama zinazokaribia kufanana kabisa (±0.01) na unaweka lugha zote za kundi la mafunzo katika au juu ya 0.825. Kundi hili lilichaguliwa kwa kutumia kichujio hiki cha ubora cha mtafsiri wa LLM; lugha pendekezwa zilizo chini ya kiwango ziliachwa nje ya mafunzo ya shina. Hatudai uwiano kati ya ubora wa tafsiri na vipimo vya kazi zinazofuata, kwa kuwa masafa ya COMET ya kundi la mafunzo ni finyu (≤ 0.09).

p15-01.png

Jedwali la 6: Ubora wa tafsiri unaotegemea rejeleo wa COMET-22 kwenye jaribio la maendeleo la FLORES-200, kwa kutumia GLM-5.1 na GPT-5.2 kama mifumo ya tafsiri. Alama ziko karibu au juu ya kizingiti cha uteuzi cha 0.82 kwa lugha zote za kundi la mafunzo; Kihindi ni kisa cha mpaka chini ya GLM-5.1 na kinavuka kizingiti chini ya GPT-5.2.

## C.2 Upangaji Makundi wa Ndani ya Lugha kwenye MetaCLIP-2

Matokeo ya LEACE ya Sehemu ya 4.2 yanaondoa mwelekeo wa utambulisho wa lugha kama kigezo cha kisababishi cha upatanishi, lakini upachikaji wa maandishi bado una muundo wa kijiometri wa kila lugha. Fafanua

p15-02.png

wastani wa umbali wa kosini wa jozi kati ya maelezo mafupi tofauti ya lugha ileile; α(L) ndogo inamaanisha koni nyembamba ya lugha ileile katika RD. Kwenye MetaCLIP-2 iliyogandishwa kwenye safu ya mwisho ya makadirio (manukuu 3,600 ya XM3600 kwa kila lugha; jozi 10,000 za ndani ya lugha), α(L) inaonyesha muundo wa viwango: HRL inaanzia 0.56–0.71 (en 0.58, fr 0.68, de 0.71, es 0.66, zh 0.56, ko 0.61), huku LRL iliyofunzwa mara nyingi ikiwa finyu zaidi (0.38–0.65: sw 0.38, fil 0.43, te 0.54, hi 0.62, bn 0.65). Urejeshaji dhaifu unahusishwa na upangaji makundi finyu zaidi ndani ya lugha.

Mporomoko huu wa ndani ya lugha ni tofauti na mwelekeo wa mstari wa utambulisho wa lugha uliojaribiwa katika Sehemu ya 4.2: LEACE huondoa mwelekeo wa utengano wa kati ya lugha wa cheo cha chini, ilhali mporomoko ni muundo wa kinusukipenyo wa kila lugha unaobana maudhui ndani ya koni nyembamba. Kuondoa mwelekeo wa utambulisho kwa hiyo hakuondoi mporomoko, ikieleza kwa nini LEACE huacha urejeshaji bila kubadilika (Sehemu ya 4.2) huku ukadiriaji wa wastani wa HRL (Sehemu ya 4.1) ukiinua kwa kuchanganya maudhui kati ya lugha. Mporomoko ni dalili tofauti ya uwakilishaji wa lugha yenye rasilimali chache, na urekebishaji hupunguza kwa kiasi kwa kuunda upya usambazaji wa mbele ya kisimbaji.

## Kiambatisho D: Faida za Urekebishaji wa Vigezo Vingi

Jedwali la 7 linaripoti faida za urekebishaji dhidi ya kugandishwa kwa shina sanifu (nanga ya kituo cha lugha 11; M=4 kwa MetaCLIP-2 na M=3 kwa SigLIP-2; Sehemu ya 6). Nanga za HRL-6 na EN-pekee zimeondolewa katika Jedwali la 25 (Kiambatisho F). Kila seli ni badiliko la wastani wa utendaji kwenye kundi la lugha la kigezo. Katika kiambatisho hiki chote na Jedwali 4, HRL ni wastani wa HRL-6 ikijumuisha Kiingereza na LRL ni wastani wa LRL-5, zote zikifuata Sehemu ya 3; majedwali ya viraka (Jedwali 2, Kiambatisho I) badala yake yanakokotoa wastani wa lugha tano za HRL zisizo za Kiingereza, kwa sababu Kiingereza ndicho chanzo cha kiraka hapo. Tunatathmini vifurushi vitano vya lugha nyingi: Flickr30k-200, XTD-200 (Visheratin, 2023), XM3600 (Thapliyal et al., 2022), Babel-ImageNet (Geigle et al., 2024), na mgawanyo wa maandishi asilia wa CVQA (Romero et al., 2024). Mgawanyo wa tathmini-tafsiri wa CVQA una delta ndogo na zenye kelele zaidi.

p15-03.png

Jedwali 7: Mafanikio ya urekebishaji wa shina katika utendaji wa wastani wa ngazi (pp) juu ya msingi uliogandishwa. Vipimo ni i2t R@1 kwa Flickr30k-200, XTD-200, na XM3600; usahihi wa juu-1 kwa Babel-ImageNet; na usahihi wa chaguo-nyingi kwa CVQA. Ngazi zinafuata Sehemu ya 3. Safu ya chini inakokotoa wastani wa vigezo vinne visivyo vya CVQA; CVQA ni ya mtindo wa QA na imetengwa.

Kwa ujumla, uingiliaji kati wa shina wa Sehemu ya 6 unatoa mafanikio yanayopimika ya LRL kwenye vigezo vyote vinne visivyo vya CVQA kwa visimbaji vyote viwili, ukiwa na wastani wa +7.8 pp kwenye MetaCLIP-2 na +14.9 pp kwenye SigLIP-2 katika kundi la LRL la lugha tano. Mafanikio makubwa ya SigLIP-2 yanaakisi msingi wake wa chini wa LRL uliogandishwa na nafasi kubwa ya kurejea kuelekea rejeleo la Kiingereza la chanzo kimoja. HRL R@1 inahifadhiwa au kuboreshwa kidogo kwenye vigezo vya urejeshaji; isipokuwa ni CVQA, ambapo SigLIP-2 inarudi nyuma kwenye HRL (-3.4 pp) na ni tambarare kwenye LRL, ikiendana na kiwango cha juu cha kelele cha kigezo hicho kwenye SO400M. Uondoaji vipengele wa nanga wa HRL-6-pekee na EN-pekee (Jedwali 25) uko ndani ya ±1–2 pp ya nanga sanifu ya lugha 11 kwenye wastani wa LRL uliofunzwa, kwa hivyo hitimisho la urudiaji si mahususi kwa nanga.

## Kiambatisho E: Utendaji kwa Kila Lugha kwenye Vigezo Vyote vya Upimaji

Ufunikaji wa Benchmark. Kiambatisho hiki kinaripoti R@1 ya picha-kwa-maandishi kwa kila lugha (au usahihi kwa vigezo vya upimaji vya mtindo wa uainishaji) kwa hali zilizogandishwa na zilizosawazishwa kwenye shina katika vifurushi sita vya lugha nyingi. Flickr30k-200 inapanua maelezo mafupi ya Flickr30k hadi lugha 200 kwa tafsiri ya kitaalamu, ikiwa na mgawanyo wa picha 1,000 na i2t R@1. XTD-200 (Visheratin, 2023) ni kifurushi cha urejeshaji chenye lugha 200 kinachotegemea COCO (picha 1,000, i2t R@1). XM3600 (Thapliyal et al., 2022) ni kifurushi cha urejeshaji cha lugha 36 asilia ya lugha nyingi; tunaripoti kifurushi kamili cha tathmini, tofauti na kifurushi kidogo cha picha 1,000 cha makala kuu (Jedwali 3). Babel-ImageNet (Geigle et al., 2024) ni uainishaji wa ImageNet wa lugha nyingi bila-mfano juu ya aina 1,000. CVQA (Romero et al., 2024) ni kigezo cha VQA cha chaguo-4 chenye msingi wa kitamaduni kinachopimwa kwa ufanano wa kosini wa picha–chaguo–maandishi. XTD-10 (Aggarwal and Kale, 2020) ni mkusanyiko asili wa urejeshaji wa XTD wa lugha 10; lugha nne (en, es, zh, ko) zinaingiliana na dimbwi letu lililofunzwa. Tathmini zote ni za bila-mfano: shina hufunzwa mara moja kwa kila kisimbaji kwenye korasi ya tafsiri-sambamba katika Sehemu ya 6 na hairekebishwi tena kwa kila kigezo au lugha. Nambari zote za urejeshaji katika vifungu vidogo vya kila kigezo hapa chini ni i2t; Kiambatisho E.1 kinaripoti kwa ziada i2t na t2i kivyake, kwa visimbaji vyote viwili na hali zote mbili, kwenye kikundi kidogo cha picha 1,000 cha XM3600 na Flickr30k-200.

Hali iliyosawazishwa. Safu ya cal inatumia nanga ya kituo cha lugha 11 ya kikanuni (Sehemu ya 6) kwa seli zote (kisimbaji, benchmark, lugha). Nanga ilichaguliwa kwenye mgawanyo wa maendeleo wa XM3600 wa picha 200 uliotengwa (paneli ya vibadala vya nanga ya Kiambatisho F.2, Jedwali 24), si kwenye vigezo vya majaribio hapa chini. Nanga za HRL-6-pekee na EN-pekee zimeondolewa katika Jedwali 25 (Kiambatisho F); zote zinatua ndani ya ±1–2 pp ya nanga sanifu kwenye urejeshaji wa LRL kwa visimbaji vyote viwili.

## E.1 Matokeo ya kila mwelekeo (i2t na t2i)

Urejeshaji mahali pengine katika makala hii unaripotiwa katika mwelekeo wa picha-kwa-maandishi (i2t). Kifungu hiki kinaripoti i2t na maandishi-kwa-picha (t2i) R@1 kivyake, kwa visimbaji vyote viwili na hali zote mbili, kwenye kikundi kidogo cha picha 1,000 cha XM3600 cha Jedwali 3 na kwenye mgawanyo wa picha 1,000 wa Flickr30k-200. Jedwali 8 linatoa wastani wa ngazi; Majedwali 9 na 10 yanatoa maelezo ya kila lugha. Safu wima za i2t zinalingana na Jedwali 3 (XM3600) na Jedwali 11 (Flickr30k-200). Mafanikio ya urekebishaji si athari ya mwelekeo ulioripotiwa: wastani wa ngazi ya LRL-5 pia unaongezeka katika t2i katika seli zote nne (kisimbaji, kigezo) — +9.7 / +9.0 pp kwenye MetaCLIP-2 na +21.2 / +25.9 pp kwenye SigLIP-2 kwa XM3600 / Flickr30k-200, kulinganishwa na mwinuko wa i2t — wakati wastani wa HRL-6 t2i unakaa ndani ya takriban nukta moja ya kugandishwa; delta hasi pekee ya wastani wa ngazi katika mwelekeo wowote ni Flickr30k-200 MetaCLIP-2 HRL-6 t2i (−0.7 pp).

p16-01.png

Jedwali 8: Wastani wa ngazi R@1 (%) kwa mwelekeo wa urejeshaji, uliogandishwa dhidi ya uliorekebishwa kwa shina (nanga sanifu ya lugha 11), kwenye kikundi kidogo cha picha 1,000 cha XM3600 na Flickr30k-200. Wastani wa ngazi hukokotoa wastani wa safu za kila lugha za Majedwali 9 na 10 (HRL-6 inajumuisha Kiingereza).

## E.2 Flickr30k-200 (i2t R@1)

Tunaripoti i2t R@1 kwenye mgawanyo wa kawaida wa picha 1,000 kwa hali zote mbili za kisimbaji katika lugha 11 zilizofunzwa; matokeo ya kila mwelekeo (i2t na t2i) yako katika Kiambatisho E.1.

## E.3 XTD-200 (R@1)

Tunaripoti picha-kwa-maandishi R@1 kwenye mgawanyo wa kawaida wa picha 1,000 kwa lugha 11 zilizofunzwa.

## E.4 XM3600 (R@1, mtindo wa urejeshaji)

Jedwali la 3 linaripoti kikundi kidogo cha picha 1,000 cha makala kuu; hapa chini tunatumia kifurushi kamili cha tathmini ya XM3600.

p17-01.png

Jedwali la 9: i2t na t2i R@1 kwa kila lugha (%) kwenye kikundi kidogo cha picha 1,000 cha XM3600, iliyogandishwa dhidi ya iliyorekebishwa kwa shina. Safu wima za i2t zinalingana na Jedwali la 3.

p17-02.png

Jedwali la 10: i2t na t2i R@1 kwa kila lugha (%) kwenye mgawanyo wa picha 1,000 wa Flickr30k-200, iliyogandishwa dhidi ya iliyorekebishwa kwa shina. Safu wima za i2t zinalingana na Jedwali la 11.

## E.5 Babel-ImageNet (usahihi wa uainishaji wa juu-1)

Tunaripoti usahihi wa juu-1 kwenye aina 1,000 za ImageNet kwa kila lugha iliyofunzwa; kipimo cha uainishaji hakilinganishwi moja kwa moja na urejeshaji R@1.

## E.6 CVQA (mgawanyo asilia, usahihi)

CVQA inashughulikia es, zh, ko, bn, fil, hi, sw, na te kutoka kundi la makala hii; en, fr, na de ziko nje ya mgawanyo asilia.

## E.7 XTD-10 (R@1)

XTD-10 inashughulikia tu en, es, zh, na ko kutoka kundi letu, zote ni HRL; hakuna wastani wa LRL unaoripotiwa. Safu ya cal inatumia nanga sanifu ya lugha 11 (Sehemu ya 6).

Kusoma majedwali haya. Vitalu vya HRL vinaonyesha mabadiliko madogo ya urekebishaji (kwa kawaida ±5 pp, mengi chanya, huku kukiwa na kurudi nyuma kidogo mara kwa mara), sanjari na mwendo usiolengwa kuelekea kitovu cha lugha 11. Vitalu vya LRL vinaonyesha mafanikio thabiti ya tarakimu mbili kwenye urejeshaji na mafanikio makubwa kwenye Babel-ImageNet. CVQA ina kelele zaidi kwa sababu kila kipengele hupimwa kwa ufanano wa jamaa kati ya maandishi manne ya wagombea badala ya upatanishi kamili wa picha na maandishi. Seli zilizogandishwa za tarakimu moja za SigLIP-2 LRL (te kwenye Flickr30k-200, XTD-200, na Babel-ImageNet) zinaweza kuakisi kwa sehemu vikwazo vya ugawaji vipande na urefu wa mfuatano, ambavyo hatuvitenganishi kwenye vipimo hivi; urekebishaji unavirejesha kwa kiasi kikubwa licha ya kufanya kazi katika tabaka la kati lililowekwa.

p18-01.png

Jedwali 11: Flickr30k-200 i2t R@1 kwa kila lugha (t2i katika Jedwali 10).

p18-02.png

Jedwali 12: XTD-200 R@1 kwa kila lugha.

## Kiambatisho F: Vigezo vya Juu vya Mafunzo ya Shina na Uondoaji Vipengele vya Muundo

Kiambatisho hiki kinaripoti uchunguzi uliotumika kuchagua usanidi sanifu uliorekebishwa. Wagombea waliorodheshwa kwa kosini iliyooanishwa wakati wa mafunzo (en↔nyingine kwenye dimbwi la lugha 11, HRL-6 + LRL-5) na urejeshaji uliotengwa kwenye kikundi kidogo cha picha 200 cha XM3600. Nambari kamili za R@1 kwa hiyo zinatofautiana na matokeo ya tathmini kamili (Jedwali 3, Kiambatisho D), kwa kuwa kundi hili dogo la uthibitishaji linatumika tu kwa uteuzi wa modeli. Tulichukua sampuli za majaribio 23 ya MetaCLIP-2 na 30 ya SigLIP-2 kwenye mihimili iliyo hapa chini; "LRL pc" inaashiria kosine iliyooanishwa wakati wa mafunzo ikikokotolewa wastani kwa lugha tano za LRL.

## F.1 Uchunguzi wa MetaCLIP-2 Worldwide-Huge

Tunabadilisha mihimili minne kwenye MetaCLIP-2—kina kinachoweza kufunzwa M, uzito wa hasara ya upatanishi λ<sub>align</sub>, kiwango cha ujifunzaji, na uanzishaji upya mgumu dhidi ya uboreshaji laini—tukidumisha mihimili mingine katika kila paneli.

p18-03.png

Jedwali 13: XM3600 R@1 kwa kila lugha kwenye kifurushi kamili cha tathmini.

p18-04.png

Jedwali 14: Usahihi wa uainishaji wa juu-1 wa Babel-ImageNet kwa kila lugha.

Kina kinachoweza kufunzwa M. Vitalu vya mbele vya Transformer vinafanywa kuwa vinavyoweza kufunzwa; vilivyobaki vimegandishwa. λalign=1, lr = 6×10<sup>−5</sup>, laini.

Uzito wa hasara ya upatanishi λ<sub>align</sub>. M=4 isiyobadilika, laini. Viwango viwili vya ujifunzaji vinaonyesha uso wa pamoja.

Kiwango cha ujifunzaji. M=4 isiyobadilika, λalign=1, laini.

Uanzishaji upya mgumu dhidi ya uboreshaji laini. Uanzishaji upya mgumu unashusha HRL kwa ≈ pp 13 na LRL kwa ≈ pp 20 katika kiwango cha ujifunzaji kinacholingana; uboreshaji laini, ukianzishwa kutoka kwa uzani zilizogandishwa, unahitajika ili lengo la shina liungane.

Usanidi uliochaguliwa. Hali sanifu iliyosawazishwa ya MetaCLIP-2 hutumia M=4, λ<sub>align</sub>=2, lr = 1.2×10<sup>−4</sup>, boresha laini, na nanga ya sentroidi ya lugha 11—kilele cha kuongeza LRL R@1 kwenye usawa wa HRL katika uchunguzi.

## F.2 Uchunguzi wa SigLIP-2 SO400M

Tunachunguza mihimili ileile kwenye SigLIP-2 na kuongeza paneli ya vibadala vya nanga, ikionyesha mwingiliano mkuu uliotazamwa kwenye MetaCLIP-2. Kiwango bora cha SigLIP-2 kinatumia kiwango cha juu cha ujifunzaji, sanjari na ukubwa tofauti wa gradienti chini ya uangalifu wa pande mbili dhidi ya ule wa kisababishi.

p19-01.png

Jedwali 15: Usahihi wa chaguo-nyingi wa mgawanyo asilia wa CVQA kwa kila lugha. CVQA inapimwa kwa ufanano wa kosine kati ya upachikaji wa picha na wa maandishi ya chaguo; si VQA ya kizalishaji. Lugha zilizo nje ya seti asilia (en, fr, de) hazijumuishwi.

p19-02.png

Jedwali 16: XTD-10 R@1 kwa kila lugha. Inashughulikia lugha nne tu za HRL katika dimbwi la makala hii.

Kina kinachoweza kufunzwa M. λalign=1, lr = 1×10<sup>−5</sup>, laini.

Uzito wa hasara ya upatanishi λalign. Iliyowekwa M=3, lr = 6×10<sup>−5</sup>, laini.

Kiwango cha ujifunzaji. Iliyowekwa M=3, λalign=1, laini.

SigLIP-2 LRL R@1 hupanda hadi 2.4×10<sup>−4</sup>; viwango vya juu vilikuwa si thabiti katika majaribio ya awali, vikianguka karibu na lr ≥ 5×10<sup>−4</sup> chini ya uangalifu wa pande mbili.

Uanzishaji upya mgumu. Hakuna majaribio ya uanzishaji upya mgumu ya SigLIP-2 yanayosalia katika faili la uchunguzi. Majaribio ya awali katika msimbo msingi uliotangulia yaliangusha urejeshaji hadi tarakimu moja kwa kila M iliyojaribiwa, ikipendekeza kwamba vitalu vya mbele vilivyoanzishwa upya vinatoa hali za nje ya usambazaji ambazo nusu ya nyuma isiyobadilika ya pande mbili haiwezi kurejesha, tofauti na MetaCLIP-2 ya kisababishi ambapo vipashio msingi vya mwisho vinaweza kuzingatia kwa sehemu karibu na usumbufu. Kwa hivyo tunatumia uboreshaji laini kwa usawazishaji wa SigLIP-2.

Kibadala cha nanga. M=3 isiyobadilika, λalign=1, lr = 2.4×10<sup>−4</sup>, laini.

Nanga ya kitovu cha lugha 11 inafikia kosine iliyooanishwa ya wakati wa mafunzo ya juu zaidi na upatanishi wa kitovu pamoja na LRL R@1 karibu bora. Ijapokuwa HRL pekee inaongoza kidogo kwenye LRL R@1, kosine yake iliyooanishwa ya LRL ya chini inaunga mkono kitovu cha lugha 11 kama lengo sanifu.

p19-03.png

Jedwali 17: Uchunguzi wa MetaCLIP-2: kina kinachoweza kufunzwa M.

p19-04.png

Jedwali 18: Uchunguzi wa MetaCLIP-2: uzito wa hasara ya upatanishi λ<sub>align</sub> katika viwango viwili vya ujifunzaji.

Usanidi uliochaguliwa. Hali sanifu ya SigLIP-2 iliyosawazishwa inatumia M=3, λ<sub>align</sub>=1, lr = 2.4×10<sup>−4</sup>, uboreshaji laini, na nanga ya kitovu cha lugha 11.

Muhtasari. Katika visimbaji vyote viwili, M hufikia tambarare kati ya 2 na 8, λ<sub>align</sub>=2 husaidia kwa kiasi katika viwango vya juu vya ujifunzaji, na mwingiliano mkuu ni kiwango cha ujifunzaji na chaguo la nanga. MetaCLIP-2 hufikia kilele karibu na lr 1.2×10<sup>−4</sup> ikiwa na λ<sub>align</sub>=2 na nanga ya lugha 11, ilhali SigLIP-2 inahitaji takriban mara 2 ya kiwango hicho. Uanzishaji upya mgumu hauwezekani kwa njia ya pande mbili na unatawaliwa na uboreshaji laini kwa njia ya kisababishi, na hivyo kufanya uboreshaji laini kuwa sanifu kwa Mlinganyo wa 4.

## F.3 Uondoaji Vipengele vya Kibadala cha Nanga kwenye Vigezo Vyote

Ili kuhakikisha kwamba kitovu cha lugha 11 kilichochaguliwa kwa uchunguzi si kasoro ya seti ndogo, tunatathmini vibadala vitatu vya nanga (lugha 11 sanifu, kitovu cha HRL-6, EN-pekee) kwenye vigezo vya lugha tano zilizofunzwa vya Kiambatisho D. Kila kibadala huweka (M, λ<sub>align</sub>, lr) katika mpangilio sanifu na hubadilisha nanga pekee; mashina ya HRL-6 na EN-pekee hufunzwa upya kutoka mwanzo. Jedwali la 25 linaripoti wastani wa kidimbwi cha LRL-5 cha i2t R@1 kwa kila seli.

Nanga ya lugha 11 inashinda katika wastani wa vigezo mtambuka kwa visimbaji vyote viwili, ikilingana na uchunguzi wa wakati wa mafunzo. Tofauti za kila seli ni ndogo (≤ pp 2 kwenye MetaCLIP-2, ≤ pp 6 kwenye SigLIP-2 Babel-ImageNet) ikilinganishwa na mabadiliko makuu ya viraka/usawazishaji, kwa hivyo hitimisho la Sehemu za 7–8 si mahususi kwa nanga.

p20-01.png

Jedwali 19: Uchunguzi wa MetaCLIP-2: kiwango cha ujifunzaji kwa M=4, λalign=1.

p20-02.png

Jedwali 20: Uchunguzi wa MetaCLIP-2: uanzishaji upya mgumu dhidi ya uboreshaji laini wa vizuizi M vya mbele.

## Kiambatisho G: Uondoaji Vipengele wa Ziada na Vichunguzi vya Kina vya Kijiometri

Kiambatisho hiki kinakusanya uondoaji vipengele na vichunguzi vya kina vya kijiometri ambavyo viko nje ya uchunguzi mkuu wa Kiambatisho F.

## G.1 Maelezo ya kina ya CKA: Ufafanuzi

Kielelezo 2 katika Sehemu ya 8 kinaonyesha mikunjo mikuu. Ufafanuzi wa CKA (Kornblith et al., 2019): kwa matriki mawili ya hali-fiche ya safu-ℓ H<sup>A</sup><sub>ℓ</sub>, H<sup>B</sup><sub>ℓ</sub> ∈ R<sup>N×d</sup> ya pembejeo N sambamba katika lugha A, B (safu mlalo zilizowekwa katikati ya wastani),

p20-03.png

Uthibitisho wa vipimo mbalimbali. CKA haibadiliki kwa mzunguko; Jaccard ya uamilishaji chanya ya Top-K=64 (Geva et al., 2021) inaongeza tafsiri ya “nyuroni tofauti huwaka”, ikiwa na daraja sawa ya ngazi kwenye kitalu cha mwisho (MetaCLIP-2 iliyogandishwa 0.229/0.160 kwa HRL–HRL/LRL; SigLIP-2 0.212/0.158). Pengo la modali ya maandishi–picha la Liang et al. (2022) linatoa kipimo asilia: mapengo ya lugha ya kiwango cha ngazi yanakua kimonotoni (MetaCLIP-2 30.4/36.7% kwa HRL–HRL/LRL, SigLIP-2 18.1/25.0%, CI za bootstrap zisizopishana).

## G.2 Kiainishaji cha Utambuzi wa Lugha kwa Kila Tabaka

Kielelezo 3 kinapanua uchunguzi mkuu wa kiainishaji lugha wa Sehemu ya 4.1 kutoka kwenye upachikaji wa mwisho uliokadiriwa hadi kwa kila kitalu cha kati cha Transformer, kikionyesha jinsi ishara ya lugha ya mstari inavyoendelea kwenye njia ya mbele kwenye visimbaji vyote viwili na hali zote mbili. Familia tatu za kiainishaji (rejeshi logistiki, SVM ya mstari, MLP yenye tabaka moja lililofichwa) zinaripotiwa ili kuthibitisha kuwa ishara ni ya mstari badala ya kuwa kasoro isiyo ya mstari ya uchunguzi wowote.

p20-04.png

Jedwali la 21: Uchunguzi wa SigLIP-2: kina M kinachoweza kufunzwa.

p20-05.png

Jedwali la 22: Uchunguzi wa SigLIP-2: uzani wa hasara ya upatanishi λalign.

## G.3 Ufutaji wa Mstari wa Cheo cha Juu: Uchunguzi wa Kurudia wa INLP

INLP (Ravfogel et al., 2020) ilirudia hadi vyeo {12, 32, 64, 128} kwenye upachikaji wa maandishi uliokadiriwa, pamoja na vidhibiti vya nafasi ndogo za othogonali za nasibu zenye vyeo sawa. Katika visimbaji vyote viwili na hali zote mbili, usahihi wa kiainishaji hushuka kutoka ≥ 90% hadi 37–50% katika cheo cha 128, huku urejeshaji ukibaki kwa ujumla karibu na kidhibiti nasibu cha cheo sawa, ukiwa na mkengeuko wa hadi pp 2.9 katika seli zilizoripotiwa (MetaCLIP-2 iliyogandishwa LRL katika cheo cha 128: 43.8 dhidi ya 40.9). Ukanushaji wa uhamishaji wa upendeleo wa Sehemu ya 4 kwa hivyo ni thabiti kutoka cheo cha 12 hadi cheo cha 128 kwenye aina zote mbili za usanifu.

## G.4 Pengo la Modali dhidi ya Lugha, Jedwali Kamili

Pengo la modali ya maandishi–picha la Liang et al. (2022) linatoa kipimo asilia ambacho dhidi yake pengo la kati ya lugha la Sehemu ya 8 linaweza kusomwa. Jedwali la 27 linaripoti pengo la modali ∆<sub>mod</sub> na mapengo ya lugha yaliyokokotolewa wastani ndani ya HRL na kati ya viwango (HRL–LRL) kama sehemu za ∆<sub>mod</sub> kwa visimbaji vyote viwili.

## G.5 Muundo wa mkusanyiko wa mafunzo ya shina: shina la HRL pekee linadhuru LRL

Hali sanifu iliyorekebishwa hufunza shina la safu ya mbele kwenye mkusanyiko wa lugha 11 (HRL-6 + LRL-5) huku kitovu cha lugha 11 kikiwa kama nanga. Njia mbadala ya kiasili ni kutumia lugha 6 za HRL pekee kwa usimamizi na nanga—inaweza kusemekana ni nafuu kupata, na ni uchunguzi wa kuvutia iwapo faida za urejeshaji wa LRL zinatoka kwa mfichuo wa LRL au tu kwa mvuto wa kituo cha HRL.

p21-01.png

Kielelezo 3: Usahihi wa kiainishaji-lugha kwa kila tabaka kwenye mafunzo ya COCO-translated / jaribio la XM3600 (OOD, lugha 13, bahati 7.7%). Mikondo ya Logistic, linear SVM, na MLP yenye tabaka moja iliyofichwa inafuatilia ndani ya ≤ 3 pp kwenye visimbaji vyote viwili katika hali zote mbili—ishara ya lugha ni mwelekeo wazi wa mstari. MetaCLIP-2: iliyogandishwa 96–99%, iliyosawazishwa inashuka hadi ∼ 65–69% katika ℓ=23. SigLIP-2: iliyogandishwa 71–83%, iliyosawazishwa 64–86% (∼ 63–70% katika ℓ=26).

p21-02.png

Jedwali 23: Uchunguzi wa SigLIP-2: kiwango cha ujifunzaji katika M=3, λalign=1.

p21-03.png

Jedwali 24: Uchunguzi wa SigLIP-2: kibadala cha nanga katika M=3, λalign=1, lr 2.4×10<sup>−4</sup>.

Kuanguka kwa LRL kwa shina la HRL pekee kunakataa usomaji wa "vuta tu kila kitu kuelekea Kiingereza": kupunguza mabaki ya LRL na kuboresha urejeshaji wa LRL kunahitaji data sambamba ya LRL wakati wa mafunzo. Mlinganyo 4 unabainisha kijenzi cha safu-iliyounganishwa mara hali inapozalishwa; uondoaji vipengele unaonyesha kwamba kuzalisha hali ya LRL iliyorekebishwa kunahitaji usimamizi wa LRL, kwa kuwa marekebisho yaliyojifunza hayahamishiwi kiotomatiki kwa mgawanyo ambao shina halikufunzwa kuunda.

p21-04.png

Jedwali 25: Uondoaji vipengele wa kibadala cha nanga: wastani wa dimbwi la iliyofunzwa-LRL-5 i2t R@1 (%) kwa kila kibadala cha nanga kwenye kila kipimo, visimbaji vyote viwili (EN = EN-only). Kibadala sanifu cha lugha 11 kinashinda kwa wastani wa vipimo mbalimbali kwa visimbaji vyote viwili kwa pp 1–2; HRL-6 inashinda kwenye seli binafsi (Flickr30k-200 SigLIP-2, XM3600 SigLIP-2) lakini inapoteza kwa wastani; EN-only inatawaliwa kila mahali. Mchakato wa tathmini sawa na Kiambatisho D.

## G.6 Janga la uanzishaji upya mgumu wa usanifu mtambuka

Uanzishaji upya mgumu—kuchota vitalu vya mbele M kutoka kwa uanzishaji mpya wa nasibu badala ya uzani uliofunzwa awali—hufanya kazi vibaya zaidi kuliko uboreshaji laini kwa pointi 13–20 kwenye MetaCLIP-2 (Sehemu 6, Kiambatisho F). Kwenye visimbaji vya usikivu wa pande mbili pengo ni kubwa zaidi.

## G.7 Urudufu wa mabaki kati ya lugha hudumu katika urekebishaji wa shina

Sehemu ya 4.1 inaripoti kwamba kukokotoa wastani wa vipachikaji sita vya HRL vya sentensi sambamba kunainua MetaCLIP-2 HRL R@1 kutoka 78.1% hadi 95.5% kwenye XM3600. Swali la kawaida ni kama faida hii ya wastani inatoweka baada ya urekebishaji—yaani, kama kazi ya shina ni kuondoa urudufu wa maudhui kati ya lugha ambao wastani unautumia.

p22-01.png

Jedwali la 26: Uchunguzi wa cheo cha INLP kwenye upachikaji wa maandishi uliokadiriwa.

p22-02.png

Jedwali la 27: Pengo la modali (umbali wa kosini) na mapengo ya lugha yaliyokokotolewa wastani ndani ya HRL / ngazi mtambuka HRL–LRL kama sehemu za pengo la modali kwenye picha 500 za XM3600. Mabano yanatoa CI za bootstrap za 95% kutoka kwa sampuli tena 1,000 za mkusanyiko wa picha. Mpangilio wa ngazi HRL–HRL < HRL–LRL unahifadhiwa na CI zisizopishana katika aina zote mbili za usanifu. Imefupishwa katika Kiambatisho G.1.

Kutobadilika karibu kwa faida ya wastani chini ya urekebishaji ni uchunguzi uleule unaotazamwa kutoka pembe tofauti kama matokeo ya LEACE: muundo wa mstari kati ya lugha upo katika upachikaji uliokadiriwa, sio unaobeba upatanishi, na shina haliboreshi ili kuuondoa. Uingiliaji wa shina wa Sehemu ya 6 hufanya kazi kwenye muundo unaohusiana na upatanishaji, ukiacha urudufu wa maudhui unaohusiana na wastani ukiwa karibu sawa.

## G.8 Wastani kati ya lugha katika usanifu na vigezo mbalimbali

Ongezeko la wastani la HRL si mahususi kwa MetaCLIP-2 au XM3600. Jedwali la 31 linapanua uchunguzi kwa visimbaji vitano vya lugha nyingi vya maono-lugha vilivyogandishwa—MetaCLIP-2, SigLIP-2, AltCLIP, NLLB-CLIP-L, mSigLIP (Kiambatisho J)—kwenye XM3600 na Flickr30k-200, likilinganisha wastani wa kila lugha dhidi ya kitovu cha kundi (HRL-6 au LRL-5). Upachikaji husanifishwa kwa L2 kabla ya kukokotoa wastani na kitovu husanifishwa upya kabla ya urejeshaji; ghala ni kikundi kidogo cha kawaida cha picha 1,000.

p22-03.png

Jedwali la 28: Uondoaji vipengele wa kundi la mafunzo la shina kwenye SigLIP-2 SO400M. Kufunza shina kwa lugha sita za HRL pekee huhifadhi urejeshaji wa HRL lakini huharibu urejeshaji wa LRL chini ya msingi uliogandishwa (0.381 → 0.16). Kundi la lugha 11—ambalo huweka shina wazi kwa usimamizi wa LRL—ni muhimu kwa mafanikio ya LRL. Urejeshaji wa LRL kwa hiyo si athari ya upatanishaji wa kitovu cha HRL pekee; unahitaji shina la safu ya mbele kusimba muundo wa tafsiri sambamba kwa lugha zote zilizofunzwa.

p22-04.png

Jedwali la 29: Matokeo ya uanzishaji upya mgumu dhidi ya laini katika mifumo ya uangalifu (R@1). MetaCLIP-2 ya uangalifu wa kisababishi huvumilia uanzishaji upya mgumu kwa uharibifu wa sehemu; SigLIP-2 ya uangalifu wa pande mbili (msingi na SO400M) huanguka hadi urejeshaji karibu sufuri bila kujali M. Usomaji: chini ya uangalifu wa pande mbili sehemu ya mbele iliyoanzishwa upya hutoa hali fiche zilizo nje ya usambazaji ambazo nusu ya nyuma iliyowekwa haiwezi kurejesha; chini ya uangalifu wa kisababishi tokeni za mwisho (ikiwemo EOS iliyounganishwa) kwa sehemu hupita kuzunguka usumbufu. Uboreshaji laini kwa hiyo ndio mfumo pekee unaowezekana kwenye SigLIP-2.

Kitovu cha kundi la LRL ndio matokeo ya kushangaza zaidi: kukokotoa wastani wa upachikaji tano dhaifu wa LRL mmoja mmoja huinua urejeshaji wa LRL kwa ≥ +10 pp katika kila seli ya (kisimbaji, kigezo), na juu ya 55% kwenye XM3600 LRL kwa visimbaji vinne kati ya vitano (MetaCLIP-2 77.8, SigLIP-2 55.0, NLLB-CLIP-L 73.1, mSigLIP 62.0; AltCLIP iko nyuma kwa 18.5, ikilingana na msingi wake dhaifu uliogandishwa). Hii inakanusha kusoma wastani wa HRL kama "changanya lugha imara hadi urejeshaji upone": kukokotoa wastani ndani ya daraja dhaifu pia kunatoa maudhui muhimu yanayohusiana na upatanishi, kwa hivyo urudufu wa kati ya lugha ni mpana zaidi kuliko HRL-dhidi-LRL.

## G.9 Kuenea kwa data dhidi ya mkengeuko wa nusu ya mbele

Jedwali la 32 linaoanisha kuenea kwa mafunzo ya awali ya kila lugha iliyofunzwa, kama ilivyoripotiwa katika Jedwali la 12 la Wang et al. (2026), na mabaki yake yaliyogandishwa ya kina-M r(L) (Mlinganyo wa 3, thamani za kila lugha katika Jedwali la 36). Uwiano wa vyeo ni hasi kwenye visimbaji vyote viwili: Spearman −0.88 (p=0.002) kwenye MetaCLIP-2 na −0.64 (p=0.054) kwenye SigLIP-2 kwa lugha kumi zisizo za Kiingereza, kwa kutumia majaribio kamili ya mipangilio ya pande mbili juu ya mipangilio yote ya lebo 10!. Mkengeuko wa mapito ya kitalu cha mwisho d<sub>N−1</sub>(L) unatoa alama sawa (−0.88 / −0.79).

Huu ni muktadha wa kuthibitisha, siyo matokeo ya pili. Kwa n=10, uhusiano wa kiwango unahusisha kutokuwa na uhakika mkubwa; ugawaji unabadilika pamoja na ubora wa korasi, ufunikaji wa kitengeneza sehemu za lugha na maandishi katika korasi hii; na tofauti na mienendo ya Sehemu 4–5, hakuna kitakachobadilishwa hapa, hivyo hakiwezi kuruhusu tafsiri ya sababu na athari ya data ya mafunzo ya awali juu ya tofauti.

p23-01.png

Jedwali la 30: MetaCLIP-2 kwenye maelezo ya XM3600: wastani wa R@1 kwa kila lugha wa HRL-6 na R@1 inayolingana ya wastani wa HRL, kabla na baada ya urekebishaji. Safu zote mbili zinatoka kwa mchakato uleule wa kukokotoa wastani, ambao hali yake iliyorekebishwa ni ndugu wa M=4 wa shina sanifu, kwa hivyo hizo mbili zinalinganishwa moja kwa moja. Faida ya wastani ya +17 pp kimsingi haijabadilishwa na urekebishaji. Urekebishaji unaacha pengo kati ya pau hizo mbili kimsingi bila kubadilika badala ya kuziangusha moja juu ya nyingine, licha ya thamani kamili zilizo chini kidogo katika mchakato huu wa ndugu: urudufu wa maudhui kati ya lugha ambao wastani unautumia hauondolewi na urekebishaji bali unahifadhiwa pamoja na ishara inayohusiana na upatanishi, sanjari na utengano wa ufutaji–urejeshaji wa Sehemu ya 4.

## G.10 Jiometri ya nyongeza ya wastani kati ya lugha

Viambatisho G.7 na G.8 vinathibitisha kwamba wastani wa kundi huongeza urejeshaji na kwamba nyongeza hiyo inadumu baada ya urekebishaji. Jedwali la 33 linaripoti jiometri nyuma yake: nomi kabla ya usanifishaji ya upachikaji binafsi uliokadiriwa, nomi ya kitovu cha kundi cha upachikaji uliosanifishwa kwa L2 (kipimo cha mtawanyiko — 1 ingemaanisha kuwa kundi lina mwelekeo mmoja), na mabadiliko katika kosine ya maandishi–picha kutoka upachikaji kwa kila lugha hadi kitovu kilichosanifishwa upya.

Vipimo viwili vinaelezea nyongeza hiyo. Katika hali iliyogandishwa ∥c∥ ni 0.77–0.88: lugha zilizokusanywa hazikubaliani vya kutosha hivi kwamba wastani unafuta vipengele mahususi vya lugha huku ukihifadhi maudhui ya pamoja. Na kosine ya kitovu kwa picha inazidi wastani wa kosine kwa kila lugha katika kila seli — +0.063 (HRL) na +0.059 (LRL) kwenye MetaCLIP-2 iliyogandishwa, +0.027 na +0.010 kwenye SigLIP-2 iliyogandishwa — ambayo ni umbo la kijiometri la nyongeza ya urejeshaji. Baada ya urekebishaji ∥c∥ inapanda (0.796 → 0.877 kwenye MetaCLIP-2 HRL, 0.812 → 0.916 kwenye SigLIP-2 HRL), yaani kundi limejikita zaidi, na faida ya kitovu inapungua sawia (+0.063 → +0.036; +0.027 → +0.011) huku ufanano kamili kwa kila lugha ukipanda. Urekebishaji unasogeza lugha kuelekeana badala ya kuondoa urudufu unaotumiwa na wastani.

## G.11 Jinsi urekebishaji wa safu ya mbele unavyobadilisha mapito ya baadaye

Sehemu ya 8 inaelekeza hapa kwa swali ambalo shina linakusudiwa kujibu: ni vitalu vya kwanza vya M pekee ndivyo vinafunzwa, kwa hivyo nini kinatokea kwa vitalu vya N −M vinavyofuata? Vipimo vinne vilivyo tayari katika makala hii vinajibu kutoka pande tofauti, na Kielelezo cha 4 kinaongeza kipimo chenyewe cha mkengeuko.

(i) Ufanano wa kila safu. CKA kati ya lugha hupanda kwenye ingizo la projekta, vitalu ishirini kupita eneo lililofunzwa (Kielelezo cha 2): 0.458 → 0.556 kwenye MetaCLIP-2, 0.302 → 0.451 kwenye SigLIP-2. (ii) Mabaki ya nusu ya mbele. r(L) inaonyesha kile shina hufanya kwenye kina chake chenyewe (Jedwali la 36); nomi ya hali iliyofichwa takriban inaongezeka maradufu chini ya urekebishaji, kwa hivyo kiasi chenye taarifa ni ρ̄L · r(L) badala ya r(L) pekee. (iii) Unyeti wa nusu ya nyuma. Sehemu ya nyuma iliyogandishwa huitikia kwa kutofautiana katika manifoldi iliyogandishwa (uwiano uliochukuliwa sampuli hadi 0.81 kwa MetaCLIP-2 sw) lakini kwa usawa kwenye ile iliyosawazishwa ([0.27, 0.33] kwa lugha zote kumi na moja, Jedwali 35) — shina husogeza hali hadi eneo ambalo sehemu ya nyuma iliyogandishwa hushughulikia kwa uthabiti zaidi. (iv) Mkengeuko. Kielelezo 4 kinapanga dℓ(L) (Mlinganyo 1) katika kila kitalu. Katika hali iliyogandishwa, mkondo wa LRL uko juu ya mkondo wa HRL katika kila kina kwenye visimbaji vyote viwili, na pengo la daraja la kitalu cha mwisho la 0.119 (MetaCLIP-2) na 0.143 (SigLIP-2); baada ya urekebishaji, mkengeuko wa LRL unashuka kutoka 0.515 hadi 0.261 na kutoka 0.700 hadi 0.343, na pengo la daraja hadi 0.022 na 0.045. Kwa kila lugha, kila lugha iliyofunzwa inaishia ndani ya [0.22, 0.29] kwenye MetaCLIP-2 na [0.25, 0.37] kwenye SigLIP-2, dhidi ya usambaaji uliogandishwa wa [0.36, 0.62] na [0.48, 0.77].

Kwa pamoja haya yanasema kwamba shina halisogezi tu matokeo yake yenyewe: linasogeza hali za kina-M hadi eneo ambalo taswira yake chini ya sehemu ya nyuma iliyogandishwa imelinganishwa zaidi kati ya lugha. Urejeshaji ni wa sehemu, na makala iko wazi kuhusu pointi za marejeleo. Usawazishaji unarejesha +9.6 / +17.1 pp kwenye LRL (Jedwali 3) ambapo kiraka kirefu cha safu mlalo moja kinafikia 73.4% kutoka msingi wa 44.1% kwenye MetaCLIP-2 LRL, na kitovu cha HRL nyingi katika kina kile kile kinazidi hata marejeleo ya Kiingereza ya chanzo kimoja (Kiambatisho I.5). Kiraka cha safu-moja chenye kina kilekile katika ℓ=M, kinyume chake, hurejesha pungufu sana kuliko shina (Kiambatisho I.1). Urekebishaji na uwekaji-viraka wa EOS-swap kwa hiyo hutenda juu ya kitu kilekile cha kiwango cha mapito na kuzalisha mabadiliko ya kijiometri yanayokutana, urekebishaji kwenye ingizo la jumla badala ya maelezo mafupi sambamba ya kiorakeli. Haya mawili yanasalia kuwa maingilio tofauti—kiraka cha kina-kilekile ni dhaifu zaidi, kiraka kirefu kina nguvu zaidi—badala ya moja kuwa umbo lenye vigezo la, au kikomo kilichothibitishwa cha, kingine.

p24-01.png

Jedwali 31: Wastani wa ngazi kwa ngazi wa i2t R@1 kwenye XM3600 / Flickr30k-200 kwa msingi wa kila lugha ("wastani") dhidi ya upachikaji wa kitovu cha kundi ("kitovu"), katika chaguo zote za kundi (HRL-6 na LRL-5). Visimbaji vyote vitano vimegandishwa. Uwastani wa HRL huinua urejeshaji +5.7 hadi +38.5 pp katika kila seli; uwastani wa LRL pia ni chanya katika kila seli (seli mbili zinavuka +33 pp), kwa hivyo urudufu wa maudhui kati ya lugha sio wa kipekee kwa kundi la HRL. Mwinuko mdogo wa kitovu cha LRL wa AltCLIP unaakisi msingi wake dhaifu uliogandishwa wa LRL (6.6 / 9.1). Safu ya MetaCLIP-2 inatoka kwa urudiaji huru wa kisimbaji-mtambuka uliotumika kwa jedwali hili; tofauti yake ya 0.2 pp kutoka Jedwali 30 inaakisi athari hiyo tofauti ya tathmini.

p24-02.png

Jedwali 32: Kiwango cha kuenea kwa mafunzo ya awali (asilimia ya kurasa katika WebLI-100B, Jedwali 12 la Wang et al., 2026) dhidi ya mabaki yaliyogandishwa ya kina-M r(L); safu zimepangwa kwa kiwango cha kuenea. Jedwali hilo linaainisha lugha saba zenye rasilimali chache zinazoanzia 0.001–0.267% (Sehemu ya 3), tano kati ya hizo ziko katika kundi letu lililofunzwa; linaainisha Kikorea kama chenye rasilimali nyingi. Kiingereza ni rejeleo la r(L) na kimetengwa kwenye uwiano (n=10).

p24-03.png

Jedwali 33: Jiometri ya uwastani wa kundi kwenye kikundi kidogo cha picha 1,000 cha XM3600. ∥t<sub>L</sub>∥ ghafi: wastani ± mkengeuko wa kawaida wa sampuli katika lugha za kundi wa nomi ya wastani ya kila lugha kabla ya usanifishaji. ∥c∥: nomi ya wastani ya kituo cha kundi cha kila safu cha upachikaji uliosanifishwa kwa L2. cos(ĉ, v): kosine kati ya kituo kilichosanifishwa upya na upachikaji wa picha uliooanishwa. ∆: kosine hiyo kasoro wastani wa kosine ya maandishi–picha ya kila lugha.

## Kiambatisho H: Unyeti Uliosampuliwa wa Nusu-Nyuma iliyogandishwa

Bahasha ya Mlinganyo 4 ni muhimu tu ikiwa mwitikio wa nusu-nyuma kwa mabadiliko katika kina M ni mdogo kiidadi. Kiambatisho hiki kinaripoti vipimo viwili kwa kila seli ya (modeli, hali) kwenye maelezo ya XM3600, kwa kutumia kundi lilelile la maelezo 1,000 yaliyolinganishwa na picha kama majaribio ya urejeshaji wa vichwa vya habari mkuu: kikomo cha juu cha spektra cha usanifu pekee, na uchunguzi wa unyeti uliochukuliwa sampuli kando ya kuratibu iliyounganishwa. Ile ya kwanza pekee ndiyo kikomo; ile ya pili ni uchunguzi, kwa sababu zilizotolewa mwishoni mwa kiambatisho hiki.

Kikomo cha juu cha nomi ya spektra kwa kitalu. Kila kitalu cha Transformer katika ψ kinachanganya makadirio ya {q, k, v, out, fc1, fc2} na LayerNorms na miunganisho ya mabaki. Tunakikomo kila kitalu kwa mazao ya nomi za spektra, kisha tunazidisha katika nusu ya nyuma. Tunaripoti zao rahisi la "zote-sita" na kibadala cha kikomo cha mabaki kinachobadilisha kila zao la kitalu na 1 + prod<sub>attn</sub> + prod<sub>mlp</sub>; Jedwali la 34 linatoa nambari zinazotokana.

p25-01.png

Kielelezo cha 4: Mkengeuko wa njia ya mbele kwa kila tabaka dℓ(L) (Mlinganyo wa 1) katika nafasi ya EOS, kwenye maelezo 1,000 ya XM3600 yaliyolinganishwa na picha na lugha 11 zilizofunzwa. Mstari mzito: uliogandishwa; mstari wa vistari: uliosawazishwa kwa shina. Mikunjo ni wastani wa daraja juu ya HRL zisizo za Kiingereza (n=5) na LRL-5. Eneo lenye kivuli: vitalu vya mbele vilivyofunzwa kwa shina (M=4 kwenye MetaCLIP-2, M=3 kwenye SigLIP-2). Mihimili na vivuli vinalingana na Kielelezo cha 2 kwa usomaji wa bega kwa bega; hakuna mafunzo upya yanayohusika, ni tu upitishaji wa mbele wa visimbaji vilivyogandishwa na vilivyosawazishwa.

Unyeti wa safu mlalo iliyounganishwa uliochukuliwa sampuli. Kwa kila hali ya modeli, maelezo 1,000 ya Kiingereza ya XM3600 yanatoa h<sub>M</sub>(x<sup>en</sup><sub>i</sub>) ∈ R<sup>d</sup> kwa i = 1..1000. Kila h<sub>M</sub> inasumbuliwa na kelele ya Gaussian inayodhibitiwa kwa nomi δ<sub>i,k</sub> ∼ N(0, σ<sup>2</sup><sub>k</sub>I) katika mizani sita σ<sub>k</sub> kutoka 0.001 hadi 0.5 mara ∥h<sub>M</sub>(x<sup>en</sup><sub>i</sub>)∥, kwa droo tatu kwa kila mizani. Kwa sababu usumbufu unasogeza tu safu iliyounganishwa, tunachukua uwiano kupitia ramani ya masharti

p25-02.png

ambayo inashikilia safu zisizounganishwa H<sub>M,¬p</sub> zikiwa thabiti, na kukokotoa

p25-03.png

na kujumlisha katika jozi 1,000·18 = 18,000 za uchunguzi kama wastani, p95, na kiwango cha juu. Kama usumbufu wa matriki kamili hii inategemezwa kwenye safu iliyounganishwa pekee—∆<sub>i,k</sub>[j, :] = δ<sub>i,k</sub> kwa j = p na 0 vinginevyo, hivyo ∥∆<sub>i,k</sub>∥F = ∥δ<sub>i,k</sub>∥. Mabadiliko ya safu iliyounganishwa pekee ndiyo hasa uingiliaji kati ambao Sehemu ya 5.1 inafanya, hivyo hiki ndicho kichunguzi kinacholingana kwa matokeo ya viraka; urekebishaji wa shina unasogeza pia safu zisizounganishwa, ndiyo maana Mlinganyo wa 4 ni bahasha kwenye kuratibu iliyounganishwa badala ya mabadiliko kamili ya kina-M.

Yale yanayothibitishwa na yasiyothibitishwa na uwiano uliochukuliwa sampuli. Mlinganyo wa 9 ni mgawo wa tofauti wa msukosuko wenye kikomo katika pointi zilizochukuliwa sampuli, kwa hivyo wala wastani wake wala upeo wake hauwekei kikomo cha juu

p25-05.png

thabiti ambayo Mlinganyo wa 4 huchukulia, huku S ikiwa hali zinazozalishwa na shina na dhahania zao za safu mlalo zilizounganishwa: upeo uliochukuliwa sampuli ni mpaka wa chini wa supremum hiyo, na vichunguzi vya Gaussian katika mizani sita ya kawaida hufunika tu kipande chembamba cha S. Zao la spektra hapa chini ndilo kiasi pekee hapa ambacho ni mpaka halisi wa juu wa Mlinganyo wa 10, na ni pana mno kutumika. Kwa hivyo tunasoma Jedwali la 34 na Jedwali la 35 kama ushahidi kuhusu jinsi nusu-nyuma inavyofanya katika eneo ambalo shina linazalisha kweli—na kama ulinganisho wa jamaa kati ya hali zilizogandishwa na zilizorekebishwa—si kama cheti kwamba Mlinganyo wa 4 unashikilia huku K ikiwa katika thamani iliyoorodheshwa.

p25-04.png

Jedwali la 34: Uwiano wa unyeti wa safu mlalo zilizounganishwa zilizochukuliwa sampuli ρ (Mlinganyo wa 9) wa nusu-nyuma kwa kila (modeli, hali): wastani na upeo zaidi ya jozi 18,000 za vichunguzi vya Gaussian katika mizani inayodhibitiwa na nomi kwenye maelezo ya Kiingereza ya XM3600. Mpaka wa juu wa nomi ya spektra (usanifu pekee): 3.6×10⁵⁰ (MetaCLIP-2), 1.6×10⁶⁵ (SigLIP-2)—sahihi lakini hauna taarifa. Wastani uliozingatiwa unabaki katika [0.27, 0.46] katika seli zote; chini ya urekebishaji uwiano wa juu uliozingatiwa unashuka kwa 6.0× kwenye MetaCLIP-2 na 2.6× kwenye SigLIP-2. Hizi ni uwiano zilizochukuliwa sampuli, si mipaka (tazama hapa chini).

Kwa nini zao la spektra halina taarifa. Mpaka rahisi unachukulia kila makadirio kama ya juu kivyake, ukipuuza kufutana katika matawi ya mabaki, tegemeo la hM lenye vipimo vya chini, na urekebishaji upya wa LayerNorm kati ya vitalu. Kichunguzi kilichochukuliwa sampuli badala yake kinapima mwitikio wa ψ kwenye sampuli za usambazaji-ndani za h<sub>M</sub>, ambayo ndiyo mfumo ambao Mlinganyo wa 4 unatumika.

Kwa nini uwiano zilizochukuliwa sampuli zinapungua chini ya urekebishaji. Pembejeo za h<sub>M</sub> kwa ψ hutofautiana kulingana na hali: seli zilizogandishwa hutumia uamilishaji wa tabaka la kati lililofunzwa awali, ilhali seli zilizorekebishwa hutumia matokeo ya shina yaliyoundwa na lengo la kitovu kilichokadiriwa. Hali za baada ya shina kwa hiyo huchukua eneo dogo lililobana ambapo ψ huitikia kidogo mabadiliko ya safu mlalo iliyounganishwa. Uwiano wa wastani uliotazamwa hushuka kwa 39% kwenye MetaCLIP-2 na 32% kwenye SigLIP-2, na uwiano wa juu uliotazamwa hushuka kwa 6.0× na 2.6× mtawalia; pande zote mbili zinaonyesha kubana huku na kusaidia kueleza kwa nini urekebishaji unatoa mafanikio thabiti ya urejeshaji badala ya kukuza misukosuko ya nusu ya mbele.

Unyeti mahususi wa lugha. Uchunguzi wa Kiingereza pekee wa Jedwali 34 huficha tofauti za lugha katika usinyaaji wa nusu ya nyuma. Kurudia uchunguzi unaotegemea sampuli kwa h<sub>M</sub> iliyochukuliwa kutoka kila moja ya lugha 11 zilizofunzwa (manukuu 1,000 ya XM3600/kwa lugha × jozi 18 za msukosuko) kunatoa Jedwali 35.

p26-01.png

Jedwali 35: Uwiano wa wastani wa unyeti uliosampuliwa wa nusu ya nyuma, uliochunguzwa katika maeneo mahususi ya lugha ya h<sub>M</sub> (manukuu 1,000 ya XM3600/kwa lugha, jozi 18,000 za msukosuko wa Gaussian/kwa seli). Nzito > 0.75. MetaCLIP-2 iliyogandishwa ina masharti ya daraja (HRL 0.45–0.60; LRL iliyofunzwa inafikia 0.77 fil, 0.81 sw); SigLIP-2 iliyogandishwa ni bapa zaidi (0.37–0.48, uangalifu wa pande mbili hulainisha mwitikio). Urekebishaji huvuta kila lugha iliyochunguzwa ndani ya [0.27, 0.33], eneo finyu na lenye mwitikio mdogo wa uendeshaji.

Nusu ya nyuma iliyogandishwa haitikii kwa usawa katika anuwai ya h<sub>M</sub>: LRL zilizofunzwa kwenye MetaCLIP-2, hasa fil na sw, hufikia uwiano ≈ 0.8, kwa hiyo kuchukua thamani ya EN pekee ≈ 0.5 kama K katika lugha zote kungepunguza bahasha ya Mlinganyo 4. Urekebishaji huvuta lugha zote 11 zilizofunzwa kwenye eneo moja la kusinyaa: kila seli iliyorekebishwa iko katika [0.27, 0.33], takriban mkazo wa mara 2 kwenye seli mbaya zaidi za LRL zilizogandishwa.

Mabaki ya nusu ya mbele r(L) kwa kila lugha. Kiasi cha ziada katika kikomo cha Mlinganyo 4 ni r(L) := E<sub>x</sub>∥h<sub>M</sub>(x<sup>L</sup>) − h<sub>M</sub>(x<sup>en</sup>)∥, umbali kutoka hali ya mkusanyiko ya safu ya kati ya kila lugha hadi hali ya mkusanyiko ya Kiingereza sambamba ya hali ileile ya kisimbaji. Jedwali 36 linaripoti r(L) kwenye visimbaji na hali zote mbili, zilizokokotolewa kwenye maelezo mafupi ya XM3600 yaliyopangiliwa kwa ufunguo wa picha.

p26-02.png

Jedwali 36: Mabaki ya nusu ya mbele r(L) = E<sub>x</sub>∥hM (xL) - hM (xen )∥, kila hali ikipimwa dhidi ya rejeleo lake la Kiingereza ili r(en) = 0, kwenye visimbaji vyote viwili (M=4 kwa MetaCLIP-2, M=3 kwa SigLIP-2; maelezo mafupi 1,000 ya XM3600 yaliyopangiliwa kwa picha/kwa lugha). r(L) iliyogandishwa inakaa katika ∼ 7-10 kwa MetaCLIP-2, ∼ 7-10.5 kwa SigLIP-2; chini ya urekebishaji nomi ya hali fiche ∥h<sub>M</sub> ∥ inaongezeka kiwango (∼ 10 → 21 kwenye MetaCLIP-2, ∼ 14 → 32 kwenye SigLIP-2), hivyo kiwango muhimu ni zao ρ̄L · r(L) badala ya r(L) pekee (Jedwali 35 kwa ρ̄L).

Baada ya muunganiko, mwitikio wa nusu ya nyuma uliotazamwa ρ̄L kwenye tegemeo la pato la shina na mabaki ya jamaa r(L)/∥h<sub>M</sub> ∥ yote yanakaa ndani ya masafa finyu katika kundi la lugha 11, hivyo ρ̄L · r(L) iliyorekebishwa inakaa katika [2.2, 3.7] kwenye MetaCLIP-2 na [2.8, 6.0] kwenye SigLIP-2. Hapa ndipo ambapo bahasha ya Mlinganyo 4 inatoa habari kama kipimo cha unyeti wa masharti uliozingatiwa badala ya kikomo kilichothibitishwa.

Utabirifu wa ρ̄L ·r(L) kwa uitikiaji wa shina. Mlinganyo wa 4 unahusisha mabaki ya upachikaji uliokadiriwa na kipimo cha safu-mlalo iliyounganishwa kwenye matokeo ya hM yaliyosawazishwa ya shina; hapa chini tunabadilisha uwiano wa wastani uliotazamwa ρ̄L (Jedwali 35) kwa ajili ya kipengele kisichobadilika kilichodhaniwa K. Kielelezo cha 5 kinalinganisha kiasi hiki na mwinuko wa usawazishaji wa kila lugha ∆ := R@1<sub>cal</sub> -R@1frozen katika lugha 11 zilizofunzwa kwenye visimbaji vyote viwili (n=22 zimeunganishwa). Pearson ni wastani (MetaCLIP-2 ρ=0.55, SigLIP-2 ρ=0.69, iliyounganishwa ρ=0.70), huku Spearman akiwa imara (MetaCLIP-2 0.79, SigLIP-2 0.91, iliyounganishwa 0.75). Alama chanya hasa inaakisi ugumu wa msingi: lugha zenye msingi dhaifu zina tofauti kubwa zaidi ya nusu ya mbele iliyogandishwa na ziada zaidi kwa ajili ya usawazishaji. Hivyo, kipimo cha unyeti wa masharti kilichotazamwa kinaorodhesha LRL zilizofunzwa juu ya HRL katika uitikiaji, lakini hakitabiri kwa ukali mwinuko wa kila lugha.

## Kiambatisho I: Vidhibiti vya Ziada vya Kuweka Viraka na Kujiamini kwa Bootstrap

Kiambatisho hiki kinaripoti vidhibiti sita kwa tafsiri ya kisababishi ya Sehemu ya 5.1, Sehemu ya 6, na Sehemu ya 4: (a) uwekaji viraka wa safu-moja kwenye ℓ = M ili kutofautisha usawazishaji kutoka kwa kiraka cha kina cha shina; (b) uwekaji viraka usio wa EOS ili kutenganisha tautolojia ya ukusanyaji kutoka kwa uokoaji wa kimsingi; (c) vidhibiti vya maelezo ya nasibu ya Kiingereza, ikijumuisha lahaja isiyo ya tautolojia ya ℓ = N−4; (d) vipindi vya imani vya bootstrap; (e) uwekaji viraka wa chanzo cha Kifaransa na wa HRL nyingi ili kupima umaalumu wa Kiingereza; na (f) kifutio cha kinzani kisicho cha mstari kikichunguza ikiwa matokeo ya uothogonali wa mstari wa LEACE yanaenea zaidi ya ufutaji wa mstari.

Kile ambacho kiraka kinabadilisha. Tukiandika p<sub>L</sub> kwa nafasi iliyounganishwa (EOS) ya maelezo mafupi ya lugha-L, p<sub>T</sub> kwa lugha lengwa na p<sub>A</sub> kwa chanzo, matriki yenye-kiraka ya Sehemu ya 5.1 ni, safu kwa safu,

p27-01.png

hivyo basi safu mlalo moja hasa hubadilika na kila hali nyingine ya tokeni hubaki katika thamani yake ya lugha lengwa. Kwa sababu visimbaji viwili huunganisha kwa namna tofauti (MetaCLIP-2 katika tokeni ya EOS inayobadilika, SigLIP-2 katika nafasi ya mwisho inayonata; Sehemu ya 3), p<sub>A</sub> na p<sub>T</sub> kwa ujumla hutofautiana. Udhibiti (b) hapa chini huweka kiraka kwenye safu ya j ̸= p<sub>T</sub> badala yake, ukitenga mchango wa safu iliyounganishwa.

## I.1 Kiraka katika ℓ = M: urekebishaji wa shina ̸= kiraka cha safu moja katika kina cha shina

Kama urekebishaji ungekuwa tu aina ya kigezo cha kiraka<sub>M, en→L</sub>, kuweka kiraka kwenye kisimbaji kilichogandishwa kwenye kina M kunapaswa kuzalisha faida zake. Haifanyi hivyo (Jedwali 37): ℓ = M husogeza LRL kwa −0.1 hadi +2.5 pp pekee katika seli nne, na safu bora katika {M−1, . . . , M+4} hufikia kilele cha +3.5 pp, chini sana ya +9.6–17.1 pp za kalibreshon. Kwa hiyo, urekebishaji unaonekana kuunda upya nusu ya mbele katika tabaka M zilizofunzwa badala ya kuiga kiraka cha safu moja chenye kina kilekile.

p27-02.png

Jedwali la 37: Uwekaji viraka kwenye safu ya EOS katika kina cha urekebishaji M unatoa hadi +2.5 pp kwenye LRL, chini sana ya +29.3 pp ya uwekaji viraka wa tabaka la kina katika ℓ = N−4 (Jedwali la 2); tabaka bora hufikia +30.2 pp na kikomo cha karibu tautolojia cha ℓ = N−1 +25.3 pp. Tabaka bora katika {M−1, . . . , M+4} hufikia +3.5 pp pekee, hivyo urekebishaji si kiraka cha wakati wa makisio cha safu moja katika kina kilekile.

## I.2 Uwekaji viraka kwenye nafasi isiyo ya EOS: tautolojia ya ukusanyaji dhidi ya uokoaji wa tabaka la kina

Kwa sababu hali ya EOS ya kitalu cha mwisho ni ingizo la projekta, kiraka cha safu ya EOS katika ℓ = N−1 kinaandika moja kwa moja juu ya uwakilishi uliounganishwa. Vipimo vitatu vya MetaCLIP-2 vilivyogandishwa hutenganisha tautolojia hii kutoka kwa uokoaji wa kimsingi (Jedwali 38).

## I.3 Kiraka cha maelezo ya nasibu ya Kiingereza: matoleo ya tautolojia dhidi ya yasiyo ya tautolojia

Udhibiti huu unabadilisha safu ya EOS na hali fiche ya EOS ya maelezo tofauti ya Kiingereza yaliyochukuliwa kwa nasibu kutoka seti ileile ya picha (Jedwali 39). Toleo la ℓ = N−1 kwa kiasi fulani ni tautolojia kwa sababu ubadilishaji ni ingizo la projekta kwa maelezo mengine ya Kiingereza. Toleo la ℓ = N−4 linaacha vitalu vitatu vya nusu-nyuma kabla ya makadirio; random-EN bado inavunja urejeshaji, ilhali parallel-EN inakaribia rejeleo la Kiingereza cha chanzo kimoja. Hivyo uokoaji unaonekana kuwa mahususi kwa maudhui, ukihitaji EOS ya Kiingereza yenye maudhui sambamba badala ya vekta iliyosambazwa kwa Kiingereza; urudiaji wa SigLIP-2 unaonyesha kwamba muundo huo si mahususi kwa umakini wa kisababishi.

p28-01.png

Kielelezo 5: Kiwango cha unyeti-masharti kinachozingatiwa kwa kila lugha ρ̄L · r(L) (hali iliyorekebishwa, XM3600) dhidi ya kuinua shina ∆ := R@1<sub>cal</sub> - R@1frozen kwenye XM3600, lugha 11 zilizofunzwa kwa kila kisimbaji. Miduara ya bluu: HRL-6; miraba ya machungwa: LRL-5. Nukta ya Kiingereza inakaa kwenye ρ̄en · r(en) = 0 kwa ujenzi. Cheo cha Spearman ni imara kwa visimbaji vyote viwili, kikiongozwa na uhusiano na ugumu wa msingi badala ya nguvu huru ya utabiri.

p28-02.png

Jedwali 38: Udhibiti wa tautolojia ya ukusanyaji kwenye MetaCLIP-2 iliyogandishwa. Katika ℓ=23, uwekaji viraka wa EOS unachukua nafasi ya ingizo la projekta na uwekaji viraka wa tokeni ya kati hauna athari. Katika ℓ=20, vitalu vitatu vya nusu-nyuma vinasalia: kiraka cha EOS kinaokoa LRL 44.1 → 73.4%, ilhali kiraka cha tokeni ya kati kinatoa uokoaji mdogo wa +5.5 pp wa LRL, ikionyesha kwamba nafasi zisizokusanywa pia hubeba maudhui muhimu kwa upatanishi. Nambari kamili za kila lugha zitatolewa pamoja na msimbo.

## I.4 Vipindi vya kujiamini vya bootstrap kwa delta za viraka kwa kila lugha

Uokoaji wa LRL kwa kila lugha nyuma ya Jedwali 2 umethibitishwa kwa bootstrap kwa kutumia sampuli tena 1,000 za safu 1,000 za picha-maelezo ya XM3600. Vipindi vilivyo hapa chini vimechukuliwa katika safu bora ya kila seli ℓ⋆ , ambayo ni kisa cha kipindi kipana zaidi; Jedwali 2 lenyewe linaripoti nanga ya ℓ = N−4, ambayo thamani zake za LRL ni 0.9 (MetaCLIP-2) na 4.2 (SigLIP-2) pp chini. Safu huchukuliwa sampuli kwa kurudisha na uoanishaji wa picha na maelezo huhifadhiwa. Safu bora ℓ⋆ katika Jedwali 40 imewekwa kutoka kwa uchunguzi wa sampuli nzima badala ya kuchaguliwa upya kwa kila sampuli tena, hivyo CI hupima tofauti za urejeshaji katika safu hiyo, si kutokuwa na uhakika wa pamoja wa uteuzi wa safu. Kuchagua tena ℓ⋆ kungepanua CI kwa kiasi kwa takriban ±0.5–1.5 pp wakati safu za karibu zinalingana; hata hivyo Jedwali 40 linaonyesha makadirio ya pointi yakiwa ndani ya vipindi vyao na kuhifadhi mpangilio wa ngazi.

p28-03.png

Jedwali 39: R@1 ya wastani wa ngazi kwa kidhibiti cha EOS-patch random-EN. Jozi ya ℓ=N−1 MetaCLIP-2 iko ndani ya tautolojia ya ukusanyaji. Katika kina kisicho na tautolojia ℓ=N−4, parallel-EN huokoa urejeshaji karibu na rejeleo la Kiingereza cha chanzo kimoja cha kila kisimbaji, wakati random-EN inaporomoka chini ya msingi. Urudiaji wa SigLIP-2 unaunga mkono umaalumu wa maudhui zaidi ya umakini wa kisababishi.

## I.5 Ujumlishaji wa lugha chanzo: Chanzo cha Kifaransa na wastani wa HRL nyingi

Ili kujaribu umaalumu wa Kiingereza, tunarudia itifaki ya kubadilishana EOS kwenye MetaCLIP-2 iliyogandishwa kwa Kifaransa kama chanzo kimoja na kwa wastani wa hali fiche ya EOS katika lugha sita za HRL (en, fr, de, es, zh, ko). Zote mbili huweka viraka katika ℓ = N−4 = 20, kina kisicho na tautolojia cha uokoaji wa kimsingi cha Sehemu ya 5.2.

## I.6 Kifutio pinzani kisicho na mstari: ushahidi wa zaidi ya mstari bado haujakamilika

Matokeo ya LEACE (Sehemu ya 4) yanaonyesha kuwa makadirio ya mstari P<sub>lang</sub> yanaweza kupeleka usahihi wa kiainishi-lugha cha mstari kwenye bahati nasibu huku yakibakiza urejeshaji ndani ya ±1.5 pp ya msingi. Tunauliza ikiwa kifutio kisicho na mstari kinatoa hitimisho sawa. Kifutio cha MLP fθ : RD → RD kinafundishwa kwa kutumia upachikaji wa maandishi uliokadiriwa t kwa upotevu wa ujenzi ∥f(t) − t∥<sup>2</sup> na kipengele cha kinzani dhidi ya kiainishaji cha lugha cha MLP kinachosasishwa mara kwa mara; baada ya epoch 50, f(t) inatathminiwa kwa kutumia kiainishaji cha MLP kilichowekwa upya na mstari wa utafutaji wa picha-na-maandishi.

Usomaji tatu wa Jedwali 42 unabaki kuwa thabiti na data. (i) MLP pinzani inashindwa kufuta lugha kwa njia isiyo ya mstari: usahihi wa kiainishi baada ya kifutio unabaki ≥ 65%, hivyo upotevu wa urejeshaji unaweza kuwa ni udungaji wa kelele. Kupunguza utambulisho wa lugha zaidi ya LEACE kunaweza kuchangamana na upatanishi, hivyo kifutio cha kutosha kisicho na mstari kingeharibu urejeshaji. (iii) MLP inaweza kusababisha mabadiliko ya usambazaji katika f(t) (nomi, kipimo, anisotropi) ambayo kikadiria urejeshaji kinatambua bila kutegemea ufutaji. Kusoma (iii) kungehitaji kupima ∥f(t) - t∥/∥t∥ na cos(f(t), t) na kuangalia kama hasara ya urejeshaji inafuatilia upotoshaji au usahihi wa kiainishi baada ya kifutio; hili halijafanywa hapa. Hivyo, Jedwali 42 halitatui uothogonali usio na mstari, lakini haliungi mkono upanuzi mkubwa zaidi wa LEACE—kwamba utambulisho wa lugha ni wa kiuothogonali kisababishi kwa upatanishi katika kila kipimo.

Muhtasari wa vidhibiti vya raundi ya 1. Katika vidhibiti hivi, kiraka cha EOS cha kitalu cha mwisho hakipaswi kuwa kichwa kikuu pekee kwa sababu kwa sehemu ni tautolojia ya ukusanyaji. Dai la msingi ni kwamba viraka vya EOS katika ℓ ∈ [N−4, N−1] vinaokoa urejeshaji kupitia vitalu vilivyobaki na projekta, wakati nafasi zisizo za EOS katika kina kile kile zinachangia ishara ndogo inayohusiana na upatanishi. Urekebishaji si kiraka cha safu moja katika ℓ = M, bali ni uundaji upya wa sampuli nyingi wa nusu ya mbele, ambapo uwekaji viraka wa tabaka za kina hutoa rejeleo la kijarabati la oracle. Vipindi vya kujiamini vya Bootstrap kwenye uokoaji imara zaidi wa LRL ni finyu (±3 pp), na makadirio ya pointi ya makala kuu yamo ndani yake.

## Kiambatisho J: Ujumlishaji kwa Visimbaji Vingine vya Maono-Lugha ya Lugha Nyingi

Matokeo makuu katika Sehemu ya 7 yanatumia visimbaji viwili vya mtindo wa CLIP vilivyokusanywa kwa EOS, MetaCLIP-2 (uangalifu wa kisababishi) na SigLIP-2 (uangalifu wa pande mbili). Ili kujaribu kama hali hiyo na shina la safu ya mbele vinaenea zaidi ya mpangilio huu, tunarudia pengo lililoganda, viraka vya safu-mlalo ya kikusanyaji, na urekebishaji wa shina kwenye visimbaji vitatu vya maono-lugha ya lugha nyingi vinavyotofautiana kiusanifu:

AltCLIP (Chen et al., 2023): Mnara wa maandishi wa XLM-RoBERTa-Large (vitalu 24), uliokusanywa katika nafasi ya 0 (<s> CLS), ukiwa na tabaka la mstari wa mageuzi na pre_LN kabla ya nafasi ya makadirio ya picha-maandishi ya CLIP iliyoanzishwa kutoka OpenAI CLIP ViT-L/14 na kugandishwa.

NLLB-CLIP-large (Visheratin, 2023): Mnara wa maandishi wa kisimbaji cha NLLB-200 (M2M100) (tabaka 24), uliokusanywa na ClsPooler katika nafasi ya 0, tokeni dhahiri ya msimbo wa lugha (k.m. eng_Latn) iliyotangulizwa na kiweka-tokeni cha NLLB. Mnara wa maono ni SigLIP.

mSigLIP (google/siglip-base-patch16-256-multilingual): Mnara wa maandishi ya lugha nyingi wa msingi wa SigLIP (vitalu 12, fiche 768), mkusanyiko wa EOS-nata katika nafasi -1 kama ilivyo katika SigLIP-2, ukiwa na mafunzo ya awali ya picha-maandishi ya kulinganisha na mnara wa maono wa msingi wa SigLIP.

Kundi la lugha 11 (HRL-6: en, fr, de, es, zh, ko; LRL-5: bn, fil, hi, sw, te) na itifaki ya urejeshaji ya XM3600 ya picha 1,000 hazijabadilishwa. Kwa usawa wa ukokotozi, visimbaji hivi vinatumia nanga ya kituo cha HRL-6 badala ya kituo sanifu cha lugha 11 (Sehemu ya 6); kwenye MetaCLIP-2 na SigLIP-2, nanga hizo mbili zinatua ndani ya ±1–2 pp kwenye LRL (Kiambatisho F), kwa hivyo hitimisho za kimaudhui haziwezekani kuwa mahususi kwa nanga. Tunatumia "pooler-row patching" kwa uwekaji viraka wa nafasi-0 au EOS-nata na tunaweka kiraka kwenye ℓ = N−2 ili kuepuka tautolojia ya mwisho ya ingizo lililounganishwa. Shina linatumia kikundi kidogo kilekile cha tafsiri sambamba cha CC12M chenye maelezo mafupi milioni 1 kama vile majaribio makuu (Sehemu ya 6).

p30-01.png

Jedwali la 40: Vipindi vya kujiamini vya Bootstrap 95% (visampuli upya 1,000 × picha 1,000 za XM3600) kwa uokoaji mkuu wa kiraka cha EOS kwa kila lugha kwenye safu bora isiyobadilika ya kila seli ℓ⋆. Kumbuka kuwa SigLIP-2 te ina ℓ⋆ = 26 = N−1, kituo cha mwisho cha marejeleo ya uunganishaji, kwa hivyo safu hiyo si uokoaji usio wa kitautolojia; nanga ya ℓ=N−4 ya Jedwali la 2 inaepuka hili kwa ujenzi. Lugha zilizochaguliwa za LRL zimeonyeshwa; jedwali kamili litatolewa pamoja na msimbo.

p30-02.png

Jedwali la 41: Ujumlishaji wa lugha chanzo wa uwekaji viraka wa EOS kwenye MetaCLIP-2 iliyogandishwa kwenye ℓ=N−4=20 (picha 1,000 za XM3600). EN/FR @20: ubadilishaji sambamba wa EOS wa chanzo kimoja. avg-HRL @20: wastani wa hali sita fiche za EOS za HRL. avg-HRL inatawala kila safu, ikiinua LRL iliyofunzwa kupita 88%, juu ya marejeleo ya chanzo kimoja cha Kifaransa (84.4) na marejeleo ya Kiingereza (69.4). Uokoaji huo si mahususi kwa Kiingereza wala kwa chanzo; kukokotoa wastani wa vyanzo vilivyopangiliwa kunalingana na nyongeza ya ukokotoaji wastani wa HRL ya kiwango cha projekta ya Sehemu ya 4.1.

Pengo la daraja iliyogandishwa linajirudia. Pengo la urejeshaji la HRL/LRL iliyogandishwa linaonekana kwenye visimbaji vyote vitatu vya ziada (Jedwali la 43). Alama kamili hutofautiana kulingana na mafunzo ya awali: mnara wa maandishi wa MT wa NLLB-CLIP-L unatoa msingi wa juu zaidi wa LRL (38.5%) na pengo dogo zaidi (16.8 pp), huku AltCLIP ikiwa na msingi wa chini zaidi wa LRL (6.6%, ikijumuisha seli ya Kikorea iliyovunjika ya 3.9%). Bado, HRL > LRL inashikilia katika mifumo ya ukusanyaji (CLS / msimbo-lugha / sticky-EOS), mizani ya mnara (vitalu 12–27), na malengo ya mafunzo ya awali (CLIP / MLM / MT / utofautishaji).

Uwekaji viraka wa safu mlalo moja ya kiunganishi katika ℓ = N−2. Kuweka viraka kwenye safu mlalo iliyounganishwa (CLS kwa AltCLIP; tokeni ya msimbo-lugha kwa NLLB-CLIP; sticky-EOS kwa mSigLIP) katika ℓ = N−2 kunaokoa kwa kiasi kikubwa urejeshaji wa LRL kwenye visimbaji vyote vitatu. Vilele vya kila lugha (Jedwali 44) vinaakisi visimbaji vikuu: LRL dhaifu huelekea kwenye rejeleo la Kiingereza la chanzo kimoja, HRL huboreshwa kidogo kwa sababu misingi ni imara zaidi, na kidhibiti cha nasibu-Gaussian huharibu urejeshaji (imeachwa; inalingana na makala kuu).

Ukubwa na upatanishi dhahiri kama virekebishi. Ushahidi uliopo wa umma unapendekeza kuwa ukubwa wa data, usawazishaji wa lugha, na usimamizi wa jozi za tafsiri hupunguza ukubwa wa pengo la LRL bila kuliondoa katika visimbaji vya sasa. Upanuzi wa WebLI-100B na uongezaji sampuli wa LRL huboresha urejeshaji wa lugha zenye rasilimali chache (Wang et al., 2026), huku MetaCLIP-2 bado ikionyesha pengo kubwa la viwango licha ya uteuzi na upanuzi wa lugha nyingi duniani kote (Chuang et al., 2025). Usimamizi wa jozi za tafsiri katika MURAL (Jain et al., 2021) na mnara wa NLLB-CLIP-L uliofunzwa awali kwa tafsiri (Visheratin, 2023) hutoa ulinganishaji unaokamilisha: NLLB-CLIP-L ina pengo dogo zaidi kati ya visimbaji vitano hapa, lakini pengo la pp 16.8 linasalia (Jedwali 43). Urekebishaji wa shina hutumia usimamizi wa maandishi sambamba yanayohusiana katika eneo la uingiliaji wa baada ya hapo lililojanibishwa; si sawa na kuunganisha upatanishi kati ya lugha katika mafunzo ya awali ya uti wa mgongo.

Urekebishaji wa shina unazalishwa tena kwa mapishi sawa. Kichocheo cha Sehemu ya 6 kinahamishwa moja kwa moja: uboreshaji laini wa vitalu vya kwanza vya M, nanga ya kituo cha sambamba katika nafasi ya projekta iliyogandishwa (HRL-6 kwa usawa wa kikokotoo), upatanishi wa InfoNCE + λ=2, hatua 20,000 za AdamW, lr 1.2×10<sup>−4</sup>, na kikundi kidogo cha sambamba cha CC12M chenye maelezo ~ 1M. Tunachunguza M ∈ {2, 3, 4, 5} kwenye AltCLIP na NLLB-CLIP-L, na M ∈ {2, 3, 4} kwenye mSigLIP; M bora huchaguliwa kwa kosini iliyokadiriwa iliyotengwa kwenye jozi za CC12M zilizotafsiriwa. Jedwali 45 linaripoti delta za R@1 zilizo wastani kwa daraja katika M bora kwa kila seli ya (modeli, kigezo).

p31-01.png

Jedwali 42: Kifutio cha MLP cha kinzani kisicho cha mstari kwenye upachikaji wa maandishi uliokadiriwa. Kiainishaji cha MLP kilichorekebishwa tena kwenye f(t) bado kinarejesha usahihi wa lugha wa 65–98% (bahati ∼ 7.7%), kwa hivyo kifutio hakifikii ufutaji wa mtindo wa LEACE usio wa mstari; gharama yake ya urejeshaji (-2 hadi −27 pp) pia inatofautiana na matokeo ya uothogonali wa mstari wa LEACE. Usomaji tatu unaolingana unajadiliwa hapa chini.

p31-02.png

Jedwali 43: R@1 ya picha-kwa-maandishi iliyogandishwa iliyochukuliwa wastani ndani ya kila daraja kwenye XM3600 (kikundi kidogo cha picha 1,000). Pengo la HRL/LRL linazalishwa tena kwenye visimbaji vyote vitatu vya ziada. Pengo dogo la NLLB-CLIP linaonyesha mafunzo yake ya awali ya MT ya lugha 200: misingi ya LRL ni ya juu kuliko kwenye visimbaji vya familia ya CLIP, lakini pengo la pp 16.8 linaendelea. Msingi wa Kikorea wa AltCLIP umevunjika (3.9%); tunachukulia Kikorea kama LRL kwa AltCLIP pekee katika uchambuzi unaofuata wa kila lugha.

Urejeshaji kamili baada ya urekebishaji wa shina. Delta zilizo hapo juu hutafsiriwa kuwa nambari zifuatazo za urejeshaji zilizorekebishwa kwenye vikundi vidogo vya picha 1,000 vya XM3600 / Flickr30k-200:

Ufafanuzi. Pengo la ngazi iliyogandishwa, utambuzi wa viraka vya safu-kikusanyaji, na kichocheo cha urekebishaji wa shina huhamishiwa kwa visimbaji vinavyotofautiana katika mafunzo ya awali ya maandishi (MLM, MT, picha–maandishi ya utofautishaji), ukusanyaji (CLS / msimbo-lugha / sticky-EOS), kiwango cha maandishi (tabaka 24 / 24 / 12), na mnara wa kuona (CLIP ViT-L au SigLIP). Muinuko mdogo wa NLLB-CLIP-L unalingana na msingi wake imara uliofunzwa awali kwa MT, huku miinuko mikubwa ya AltCLIP ikionyesha msingi dhaifu wa LRL uliogandishwa. mSigLIP inaonyesha kichocheo hicho pia hufanya kazi kwenye mnara mdogo wa tabaka 12, ukiwa na M=4 bora (M/N ≈ 1/3), ikilingana na eneo lilelile la sehemu ya kina lililoonekana kwenye MetaCLIP-2.

p32-01.png

Jedwali la 44: i2t R@1 kwa kila lugha kwenye XM3600 (picha 1,000): msingi uliogandishwa na kilele bora cha viraka vya safu ya kikusanyaji katika ℓ = N−2 kwa kila kisimbaji cha ziada. Tabaka la tautolojia ya dari ya Kiingereza ℓ = N−1 halijajumuishwa. LRL zenye msingi dhaifu huinuka zaidi, zikilingana na muundo wa makala kuu.

p32-02.png

Jedwali la 45: ∆ R@1 ya urekebishaji wa shina (iliyorekebishwa − iliyogandishwa, wastani wa ngazi, pp) kwenye kikundi kidogo cha picha 1,000 cha XM3600 na mgawanyiko wa picha 1,000 wa Flickr30k-200, mkusanyiko wa lugha 11, ngazi zikiwa na wastani kama HRL-6 (Kiingereza kimejumuishwa) na LRL-5. Best-M huchaguliwa kwa kosini iliyokadiriwa iliyotengwa kwenye safu sambamba za CC12M. Visimbaji vitatu vya ziada hutumia nanga ya kituo cha HRL-6 katika M bora ya kila modeli kwa usawa wa kikokotoo; safu za MetaCLIP-2 na SigLIP-2 ni matokeo sanifu ya nanga ya lugha 11 yaliyorudiwa kwa rejeleo: safu yao ya XM3600 ni kikundi kidogo cha picha 1,000 cha Jedwali la 3 badala ya kifurushi kamili, na safu yao ya Flickr30k-200 inalingana na Jedwali la 4. Ngazi zote ni HRL-6 (Kiingereza kimejumuishwa) na LRL-5. Miinuko mikubwa ya AltCLIP inaonyesha msingi wake dhaifu wa LRL uliogandishwa (6.6 / 9.1); miinuko midogo ya NLLB-CLIP-L inaonyesha msingi wake wa juu uliofunzwa awali kwa MT (38.5).

p32-03.png

Jedwali la 46: R@1 iliyogandishwa dhidi ya iliyorekebishwa kwa shina ikiwa na wastani ndani ya kila ngazi kwenye XM3600 / Flickr30k-200 (picha 1,000 kila moja). Ufungaji wa pengo la ngazi (HRL–LRL, pp): AltCLIP 42.6 → 20.8 / 39.4 → 5.5; NLLB-CLIP-L 16.8 → 11.2 / 8.6 → 1.5; mSigLIP 41.1 → 26.2 / 38.4 → 15.3.
