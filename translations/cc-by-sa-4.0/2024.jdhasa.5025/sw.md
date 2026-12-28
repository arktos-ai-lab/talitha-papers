> Machine translation (sw) of "Towards Including South African Hansard Papers in the ParlaMint schema" by Maciej Ogrodniczuk, https://upjournals.up.ac.za/index.php/dhasa/article/view/5025, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuelekea kujumuisha nyaraka za Hansard za Afrika Kusini katika mfumo wa ParlaMint

Maciej Ogrodniczuk

**Taasisi**  
Ogrodniczuk, Maciej  
Institute of Computer Science  
Polish Academy of Sciences  


## Muhtasari

Mradi wa ParlaMint, ambao ni mpango mkuu wa CLARIN, unatafuta kuweka viwango vya uwakilishi wa data ya bunge katika lugha na maeneo mbalimbali. Toleo 3.0 la ParlaMint linajumuisha korasi kutoka nchi 26 za Ulaya na mikoa huru, zinazopatikana kwa ajili ya kupakua na kutafuta chini ya leseni ya CC-BY. Korasi hizi zinafuata mfano wa pamoja wa uandishi wa XML, kuhakikisha uwezo wa kufanya kazi pamoja. Utafiti huu unapima uwezekano wa kutumia mpango wa ParlaMint kwa shughuli za Bunge la Jamhuri ya Afrika Kusini. Kupitia ubadilishaji wa kikao cha bunge kilichochaguliwa kwa nasibu, tunaangalia kwa makini jinsi vipengele mbalimbali vinavyowakilishwa, tukielezea hatua zinazohitajika kuanzisha juhudi kamili za usimbaji.

Majaribio huanza na utafutaji wa data kwa kupakua rekodi za Hansard kutoka tovuti ya Bunge la Afrika Kusini. Kipindi cha Kiingereza kilichaguliwa ili kurahisisha usindikaji kwa watafiti wasio wa Afrika Kusini. Muundo wa awali ulikuwa na vichwa vya vikao, metadata, ujumbe wa utangulizi, na rekodi za mijadala. Hotuba zilitambuliwa kwa kutumia vichwa vya herufi kubwa na kugawanywa katika vipande.

Ubadilishaji wa nakala ulihusisha kutoa data kutoka kwa PDF, kuondoa vipengele vya kiufundi, na kuhakikisha uendelevu wa matamshi. Majina ya wasemaji na kazi zao zilitambuliwa, na kikao kilibadilishwa kuwa umbo la TEI XML linalofaa na viwango vya ParlaMint. Meta-maoni, ikiwa ni pamoja na vifijo, kucheka, na kukatisha, yaligawanywa kulingana na misemo ya kawaida.

Maneno yaliyonukuliwa, yaliyobainishwa kwa kusogezwa ndani kutoka pambizoni katika nakala ya awali, yalisimbwa kwa mikono kama elementi za TEI. Vipande vya lugha za kigeni vilionwa kuwa mapengo, na tafsiri za Kiingereza zikatolewa. Kauli za kigeni zenye mafungu mengi zilisimbwa fungu kwa fungu.

Metadata ya wasemaji ilihifadhiwa kwenye faili tofauti za XML, zikiorodhesha mashirika na wasemaji binafsi. Majina ya wasemaji na majukumu yalibadilishwa kuwa vitambulisho vya XML, na kurasa za wavuti ziliunganishwa kwa habari zaidi. Aina ya msemaji ilibainishwa kulingana na metadata, kutofautisha kati ya wenyeviti, wageni, na wasemaji wa kawaida.

Kikao kilichosimbwa kilikuwa na kauli 95, ikiwa na usambazaji tofauti miongoni mwa wasemaji. Mchakato wa ubadilishaji uliopendekezwa hutumika kama sehemu ya kuanzisha juhudi kubwa zaidi za kusimba data ya bunge la Afrika Kusini katika mfumo wa ParlaMint. Ingawa si kamili, utafiti huu unaweka msingi wa kupanua dataset ya ParlaMint ili kujumuisha rekodi za bunge la Afrika.

## Maneno Muhimu

majadiliano ya bunge, rekodi za bunge, korasi za bunge, ParlaMint

## 1 Utangulizi

Mijadala ya bunge ina maudhui ya kipekee, muundo, na lugha, na kuifanya kuwa somo muhimu la utafiti katika nyanja kama vile sayansi ya siasa, sosholojia, historia, uchambuzi wa hotuba, sosholojia ya lugha, na teknolojia ya habari. Miundombinu ya utafiti ya CLARIN imecheza jukumu la muda mrefu katika kupanga kazi zinazozunguka data za bunge. Maendeleo ya mapendekezo ya awali yalielekeza maendeleo ya ParlaMint (Erjavec et al. 2023) — mradi mkuu wa CLARIN uliojitolea kuleta usawa katika uwakilishi wa data za bunge katika lugha mbalimbali. ParlaMint katika toleo lake la sasa (Erjavec et al. 2023a,b, Kuzman et al. 2023) ina korasi za nchi 26 za Ulaya na mikoa huru, zinazopatikana wazi chini ya leseni ya CC-BY kwa ajili ya kupakua na kutafuta.

Korasi zinaundwa kuwa na uwezo wa kufanya kazi pamoja kwa kuzisimba kulingana na mfumo wa ParlaMint wa pamoja. Makala ifuatayo inakusudia kupima uwezekano wa kutumia schema ya ParlaMint kwa shughuli za Bunge la Jamhuri ya Afrika Kusini. Wakati wa ubadilishaji wa kikao kimoja cha bunge kilichochaguliwa kwa bahati nasibu, tunachambua jinsi matukio mbalimbali yanavyowakilishwa na kupendekeza hatua ambazo zinahitajika kuchukuliwa ili kuanza mradi kamili wa usimbaji.

## 2 Mbinu

Kulingana na kazi iliyotangulia katika ParlaMint, mbinu ya kina ya kuongeza korasi mpya kwenye seti ya data iliandaliwa. Sehemu nyingi za mchakato hufanywa na mshirika mwenyewe, yaani na mshirika wa mradi anayependa kuongeza data zake kwenye miundombinu ya ParlaMint. Hatua za ujumuishaji hufanywa na wasimamizi wa kiufundi wa ParlaMint.

1. Kwanza, data za bunge na metadata zinapatikana na upande unaohusika (kwa uwezekano mkubwa, shirika la utafiti lililo na nia ya kuunda korasi). Inaweza kuhusisha njia mbalimbali, kulingana na upatikanaji na muundo wa data asilia, kwa mfano, kuzichota kutoka kwenye tovuti za bunge, kupata kupitia API ya bunge au ya mtu wa tatu au hata kuzipata kutoka kwenye korasi ya bunge ambayo tayari inashughulikiwa.

2. Kisha, data hubadilishwa kuwa schema ya ParlaMint. Inaweza kufanywa kwa njia nyingi, pia kulingana na muundo, kwa mfano kutoka HTML hadi TEI XML ya msingi (TEI Consortium 2017) na kisha kwa muundo wa ParlaMint, kupitia laha za mtindo za XSLT au kwa kuandika skripti zako mwenyewe na kanuni za kukisia kwa sehemu ngumu.

3. Uthibitishaji wa data (rasmi na ubora) hufanywa katika viwango mbalimbali. Kwanza, uthibitishaji wa sampuli za korasi kwa kutumia skripti za ParlaMint hufanywa kwenye kompyuta za mshirika mwenyewe. Pili, sampuli huingizwa katika hazina ya ParlaMint GitHub ambapo skripti za uthibitishaji wa nje hufanywa. Tu baada ya hapo korasi kamili inaweza kuchakatwa na kutumwa. Mchakato wa uthibitishaji unahusisha upatanifu wa msingi wa TEI na vikwazo vya kina vinavyotegemea ParlaMint.

zimetumika kwa kutumia schemata maalum za RelaxNG na skripti za XSLT.

4. Uchakataji wa lugha hufanywa ndani ya taasisi (na kila mshirika, mara nyingi kwa kutumia zana zao wenyewe zinazotegemea lugha) au kwa kutumia ufafanuzi wa kimorfosintaksisi unaotegemea Universal Dependencies (Marneffe et al. 2021) pamoja na huluki zenye majina za makundi kadhaa (majina ya watu, maeneo, mashirika, mengine).

5. Tafsiri ya mashine ya korasi kwa Kiingereza hufanywa nje, na mameneja wa kiufundi wa ParlaMint. Lengo ni kuwapa watafiti fursa ya kutafuta katika korasi zote zinazopatikana za ParlaMint, katika lugha zote. Kwa madhumuni haya, mifano ya OPUS-MT iliyofunzwa kabla (Tiedemann & Thottingal 2020) hutumiwa pamoja na marekebisho ya ziada ya majina maalum.

6. Korasi inapatikana kwa ajili ya kupakua kupitia hazina ya CLARIN.SI na kwa ajili ya kutafuta kupitia vifaa vya concordance vya noSketch Engine (Kilgarriff et al. 2014) na KonText (Machálek 2020). Toleo lake lililotafsiriwa limewekwa kwa namna ile ile kwenye vifaa hivyo vya concordance kama korasi sambamba.

7. Hati za korasi zinatengenezwa kwa kutumia mfano wa kawaida kwa korasi zote za ParlaMint, ikiwa na sehemu zinazoelezea taarifa za jumla za korasi, taarifa kuhusu vyanzo vya data, mchakato wa kupata data na njia iliyotumika kwa ufafanuzi wa lugha.

## 3 Upatikanaji wa data

Bunge la Afrika Kusini lina vyumba viwili na linajumuisha Bunge la Kitaifa (viti 400) na Baraza la Kitaifa la Mikoa (viti 90). Hansard ya mikutano ya vyumba vyote viwili ("ripoti ya maneno kwa maneno kwa kiasi kikubwa — ikiondoa kurudia na maneno yasiyohitajika na kurekebisha makosa ya wazi - ya shughuli za bunge" (Bunge la Jamhuri ya Afrika Kusini 2023e) inapatikana mtandaoni na inaweza kutumika ku "angalia, nakili, pakua kwenye diski ya ndani, chapisha na usambaze maudhui ya tovuti hii, au sehemu yoyote yake kwa madhumuni ya habari au marejeleo tu na kwa madhumuni yasiyo ya biashara" (Bunge la Jamhuri ya Afrika Kusini 2023c).

Rekodi za Hansard za Afrika Kusini zinaweza kupakuliwa kutoka sehemu ya nyaraka za Hansard (Parliament of The Republic of South Africa 2023d) ya tovuti ya Bunge la Afrika Kusini. Kipindi cha sampuli kilichaguliwa kwa kutazama kile kilichotokezwa karibuni zaidi wakati wa jaribio hilo (Agosti 8, 2023). Ingawa mikutano inachapishwa katika lugha rasmi mbalimbali za Afrika Kusini: Ndebele, Pedi, Sotho, Swati, Tsonga, Tswana, Venda, Xhosa, Zulu, na Kiingereza (rekodi nyingi na zote baada ya 2015), data ya kipindi kilichochaguliwa ilikuwa katika Kiingereza ambayo ilirahisisha usindikaji zaidi na mtafiti asiye wa Afrika Kusini. Wakati huo huo, angalio la haraka la ripoti nyingine za Hansard za lugha nyingine lilionyesha muundo uleule wa Kiingereza ambayo inafanya jaribio la sasa liwe la kutumika kwa data nyingine ya mikutano.

Faili iliyochaguliwa (HAN-MPS-BV14-2019-07-16. pdf) iliwakilisha kikao cha tarehe 16 Julai, 2019, na ilipatikana katika muundo wa PDF wa kurasa 95.

Vyanzo vingine vya kikao hicho hicho pia vilichunguzwa: moja na Kikundi cha Ufuatiliaji wa Bunge (Kikundi cha Ufuatiliaji wa Bunge 2023) na nyingine na tovuti ya Bunge la Watu (Parliament of The Republic of South Africa 2023a) lakini vilitokana na chanzo hicho.

## 4 Muundo wa awali

Kila ukurasa wa faili ulikuwa na kichwa chenye kitambulisho cha kikao, tarehe, nambari ya ukurasa na jumla ya idadi ya kurasa katika faili: MPS-BV14 16 JULY 2019 Page: 1 of 95.

Faili ilikuwa na baadhi ya metadata na ujumbe wa utangulizi (angalia Fig. 1) ambao ulifuatiwa na rekodi ya mjadala kama mfululizo wa hotuba. Baada ya maneno ya kumaliza kuhusu kusitisha kikao, kiungo cha "Announcements, Tablings and Committee Reports" kwa siku hiyo kilijumuishwa.

Kila hotuba ina umbo la kichwa kinachowakilisha msemaji (jina, kazi au vyote viwili), matokeo huandikwa kwa herufi kubwa, k.m. The HOUSE CHAIRPERSON (Mr M L D Ntombela) ambayo imetenganishwa na maudhui kwa nukta mbili. Maandishi ya hotuba yamegawanywa katika vipande.

p03-01.png

Kielelezo 1: Ukurasa wa kwanza wa nakala iliyopatikana.

Maoni ya meta yanatolewa ndani ya mabano mraba. Yanaweza kufanana na matukio ya kinesic kama vile [Applause.] lakini pia maoni ya kawaida kama vile [Time expired.].

Maandishi hayo yanaweza pia kuwa na vipande vya lugha za kigeni, ambavyo vimetamkwa bila taarifa, kama sehemu ya hotuba. Wakati kipande kirefu kinapozungumzwa kwa lugha tofauti na lugha kuu ya hati, huwekewa alama ndani ya mabano, kwa mfano "Translation of isiZulu paragraph follows.)". Tafsiri inatolewa kwa mabano ya mraba.

Huenda vipande vifupi visitiwe alama hata kidogo, kama ilivyo katika Mamelani. [Listen.]

## 5 Ubadilishaji wa transkripti

Data ilitolewa kwanza kutoka kwenye faili ya PDF na kuhifadhiwa katika muundo wa maandishi ya kawaida. Maelezo ya kiufundi ya utangulizi na vichwa vya kurasa viliondolewa na kwa kuwa vinaweza kuonekana katikati ya usemi, mbinu rahisi ilitumika: wakati usemi wa kwanza kwenye ukurasa ulianza kwa herufi ndogo, uliunganishwa na usemi uliotangulia kutoka ukurasa uliotangulia, na kuunda aya moja inayoendelea.

Kwa kuwa majina ya wasemaji au kazi zao hutolewa kwa herufi kubwa, kikao kiligawanywa katika zamu kwa kutazama angalau vipande viwili vya herufi kubwa vilivyofuatana na nukta mbili. Aya binafsi zinazounda zamu moja zilikusanywa na kutolewa kwenye XML ya lengo katika muundo wa ParlaMint — kauli zilizowakilishwa kama vipengele vya <u> vyenye sehemu tofauti za <seg> zenye wasemaji walioainishwa katika sifa ya who:

p04-01.png

Maneno ya meta (pamoja na vipande vya kipekee vya maandishi, visivyotajwa kwa uwazi kama maneno ya meta) vilibadilishwa kuwa vipengele vya Parla-CLARIN kulingana na kazi yake, kwa kutumia kanuni rahisi, zilizotegemea hasa maneno ya kawaida yanayotumika katika maandishi (angalia Jedwali 2).

Tatizo moja la kutaja hapa ni tofauti kati ya maelezo kuhusu wakati mkutano ulipoanza na kuahirishwa na taarifa kuhusu mwisho wa muda. Awali, habari hiyo ya mwisho ilikuwa imewakilishwa kama maelezo ya wakati, lakini hatimaye uamuzi ulifanywa kuiwakilisha kama mikatizo ya sauti. Hii ilikuwa inasababishwa na uwepo wa maneno yenye maana hiyo katika lugha nyingine isipokuwa Kiingereza ya sentensi "Time expired" ambayo inaweza kuashiria kwamba ilitamkwa na mwenyekiti badala ya kuongezwa kama maoni na mwandishi wa kumbukumbu za bunge.

Mbali na kuondolewa huku, maandishi hayakubadilishwa kwa njia nyingine yoyote (ikiwa ni pamoja na alama za uakifishaji) ambayo inaweza kusaidia kuzalisha tena kumbukumbu za kikao za awali kutoka kwa XML inayofuata viwango vya ParlaMint.

## 6 Manukuu

Manukuu yaliwekewa alama kwa kusogezwa ndani kutoka pambizoni katika transkripti ya asili, jambo lililokuwa gumu kutambua kiotomatiki. Kwa kuwa mfumo wa ParlaMint hauruhusu kipengele cha TEI <quote> kuonekana katika <seg>ments, manukuu mawili yaliyopo katika transkripti ya kikao yalisimbwa kwa mikono kama <note>s na aina isiyo ya kawaida ya quote:

p04-02.png

## 7 Vipande vingine vya lugha

Vipande katika lugha nyingine vimewekewa alama kama mapengo, na tafsiri ya Kiingereza inapatikana kama maudhui kuu. Hii inalingana na mwongozo wa ParlaMint (Erjavec et al. 2023) ambao unatoa sababu za uamuzi huu kwa njia ifuatayo:

Wakati mwingine sehemu ya unukuzi iko katika lugha ya kigeni, na, hasa kwa sababu korasi inapaswa kuwekewa ufafanuzi wa lugha, sehemu hiyo ni bora kuachwa nje ya unukuzi halisi. Hii inaweza kufikiwa kwa kuisimba kama pengo lenye sababu foreign katika unukuzi, wakati <desc> inapaswa kuwa na maandishi yaliyoachwa.

Hivyo ndivyo maudhui:

Sifisa ukuncoma nokuwubonga uMnyango ngalolu hlelo oluhle abalwenzela izwe lakithi eNingizimu Afrika.

Jedwali 1: Kanuni za kukisia zilizotumika kubadilisha meta-maoni kuwa aina za vipengele vya Parla-CLARIN

p05-01.png

(Translation of isiZulu paragraph follows.) [We wish to applaud and thank the department for this programme that they have put in place for our country, South Africa.] inawakilishwa kama: <gap reason="foreign"> <desc xml:lang="zu">Sifisa ukuncoma nokuwubonga uMnyango ngalolu hlelo oluhle abalwenzela izwe lakithi eNingizimu Afrika.</desc> </gap> <seg xml:id="seg224">We wish to applaud and thank the department for this programme that they have put in place for our country, South Africa.</seg>

Wakati matamko ya kigeni ya mafungu mengi yanapopatikana, yanawakilishwa aya moja moja.

Kitu kisicho cha kawaida ni kwamba maoni ya meta yanayohusiana na kuisha kwa muda, mara baada ya kipande kirefu cha lugha ya kigeni, yanaweza pia kutolewa katika lugha nyingine isipokuwa Kiingereza, kwa mfano "Kwaphela isikhathi." ("Wakati umekwisha" kwa lugha ya Kizulu). Matukio kama hayo yalichorwa kwa njia ya kawaida, na maandishi asilia ya Kizulu yakibaki kwa marejeleo:

p05-02.png

Maelezo ya muda wa kumalizika yamewekwa baada ya vipande vyote viwili, katika lugha ya awali na Kiingereza.

## 8 Metadata ya wasemaji

Kufuatia mfano wa ParlaMint, taarifa za wazungumzaji (wabunge na wageni) zilihifadhiwa katika faili tofauti (ParlaMint-ZA-listOrg.xml), orodha ya mashirika yaliyohusika katika mchakato. Katika majaribio yetu, mashirika mawili tu yalihusika: Serikali ya Afrika Kusini (iliyowakilishwa na Waziri wa Elimu ya Msingi na naibu wake) na Baraza la Taifa la Bunge la 27 la Afrika Kusini:

p05-03.png

p06-01.png

Taarifa kuhusu wasemaji binafsi zilihifadhiwa kwenye faili la ParlaMint-ZA-listPerson.xml. Kulikuwa na mifuatano 24 tofauti ya herufi inayotambulisha wasemaji katika kikao cha sampuli. Mmoja wao alielezewa kama "An HON MEMBER" (tahajia ya awali) ambayo ililingana na msemaji asiyejulikana na hotuba yake ilisimbwa kama ujumbe wa sauti wa mbunge fulani wa kawaida:

p06-02.png

Jina moja (Patamedi Ronald Moroatshehla) lilikuwa limeandikwa vibaya mara mbili kama Moroatsehla, hivyo hatimaye, wasemaji 22 walirekodiwa kwenye faili la watu.

Majina na majukumu ya wasemaji waliotumika katika nakala yalibadilishwa kuwa vitambulisho vya XML kwa kubadilisha nafasi kwa alama za chini, kufuta majina ya heshima (Mr, Ms, Mrs, Dr nk.) na kuondoa mabano ili kudumisha uzingatiaji wa mfano wa aina ya xml:id, k.m. The HOUSE CHAIRPERSON (Mr M L D Ntombela) akawa The HOUSE CHAIRPERSON M L D Ntombela.

Majina ya familia na herufi za mwanzo za majina ya kwanza ya wabunge yalitumika kulinganisha na kurasa zinazohusiana kwenye tovuti ya bunge (Parliament of The Republic of South Africa 2023b). Hata hivyo aina mbalimbali za taarifa zilikuwepo kwenye tovuti za wabunge kama vile mawasiliano yao na maelezo ya mitandao ya kijamii, chama cha kisiasa na uanachama wa kamati, uanachama wa bunge na historia ya uanachama wa kamati, historia ya uongozi wa kisiasa, elimu, maslahi na malengo. Hali ya ndoa pia iliweza kupatikana; ingawa ni Ms pekee iliyotumika katika nakala, tovuti ina viashiria vya "Ms" na "Mrs". Taarifa hizo hazilingani kwa wabunge wote — angalia kwa mfano taarifa zinazopatikana kwa mwenyekiti Madala Louis David Ntombela (data ya msingi tu) na Nomsa Innocencia Tarabella Marchesi (maelezo ya kina sana) hivyo hazikujumuishwa katika majaribio ya sasa.

Hatimaye, rekodi ya kila mzungumzaji ilichukua umbo:

p06-03.png

Kwa wabunge watatu (Semakaleng Patricia Kopane, Désirée van der Walt na Lulama Maxwell Ntshayisa) ambao hawakuwa na tovuti zao rasmi kwenye tovuti ya bunge, taarifa zao zilipatikana kutoka Wikipedia na kurasa zao za Wikipedia ziliunganishwa badala ya kurasa za tovuti ya bunge. Kuhusu Lulama Ntshayisa, sababu ilikuwa inawezekana zaidi kifo chake kutokana na COVID mwaka 2021 ambacho pia kilirekodiwa kwenye rekodi ya mtu huyo.

Wakati majukumu tu ya msemaji yalitolewa katika maandishi badala ya majina ya watu (Waziri wa Elimu ya Msingi na Naibu Waziri wa Elimu ya Msingi), majina halisi yalipaswa kupatikana kwa mikono kutoka chanzo kingine (Wikipedia). Kwa kuwa wao pia walikuwa na rekodi zao zilizopo kwenye tovuti ya bunge, viungo vya kurasa zao pia vilijumuishwa. Wakati jukumu na jina halisi vilipojumuishwa, kwa mfano The HOUSE CHAIRPERSON (Mr M L D Ntombela), maneno yote mawili yalitumika.

Taarifa ya usemi pia ilibadilishwa kulingana na metadata ya msemaji kwa kuweka aina ya msemaji kuwa:

mwenyekiti kwa kauli zote zilizowekwa alama kama #The HOUSE CHAIRPERSON Mr M L D Ntombela

mgeni kwa matamshi yote ya Waziri wa Elimu ya Msingi na Naibu wake

regular ilibaki kwa kauli zingine zote.

## 9 Muhtasari na hitimisho

Kikao kilichosimbwa kilijumuisha kauli 95. 36 kati ya hizo zilitolewa na mwenyekiti, 16 na mmoja wa wabunge (Thlologelo Malatji), kisha tulikuwa na wazungumzaji wawili waliotoa kauli 7, mmoja aliyetoa kauli 5, wawili waliotoa kauli 3 na, watatu waliotoa kauli 2 na kumi na mbili waliotoa kauli moja tu. Jedwali 2 linaonyesha usambazaji wa miundo binafsi.

Mchakato wa kubadili uliopendekezwa ulikusudiwa kuonyesha tu jinsi maamuzi mbalimbali yanaweza kuchukuliwa katika mradi kamili wa kuingiza data za bunge la Afrika Kusini katika schema ya ParlaMint. Haitoi mfano wa mwisho na madhubuti wa kufanya maamuzi na itahitaji kurekebishwa wakati ujao. Tunajua kwamba huenda isifunike matukio yote yanayopatikana katika data ya ulimwengu halisi kwa sababu jaribio la usimbaji lilifunika kikao kimoja, chumba kimoja cha bunge na lugha kuu moja. Hata hivyo, tunaamini inaweza kuifungua njia ya kupanua data ya ParlaMint ya Ulaya na bara jipya.

## Shukrani

Kazi hii iliungwa mkono na Mpango wa Uendeshaji wa Maendeleo Mahiri 2014-2020, Kipaumbele IV: Kuongeza uwezo wa kisayansi na utafiti, Hatua 4.2: Maendeleo ya miundombinu ya kisasa ya utafiti wa sekta ya sayansi, No. POIR.04.02.00-00C002/19, "CLARIN - Common Language Resources and Technology Infrastructure" na Wizara ya Sayansi na Elimu ya Juu ya Poland, mkataba wa ruzuku 2022/WK/09.

Jedwali 2: Takwimu za vipengele vya ParlaMint katika kikao kilichosimbwa

p08-01.png

## Marejeo

Erjavec, T., Kopp, M., Ogrodniczuk, M., Osenova, P., Fišer, D., ... & Kryvenko, A. (2023a), 'Linguistically annotated multilingual comparable corpora of parliamentary debates ParlaMint.ana 3.0'. Slovenian language resource repository CLARIN.SI. URL: http://hdl.handle.net/11356/1488

Erjavec, T., Kopp, M., Ogrodniczuk, M., Osenova, P., Fišer, D., ... & Kryvenko, A. (2023b), 'Multilingual comparable corpora of parliamentary debates ParlaMint 3.0'. Slovenian language resource repository CLARIN.SI. URL: http://hdl.handle.net/11356/1486

Erjavec, T., Kopp, M. & Pančur, A. (2023), 'The structure and encoding of ParlaMint corpora'. URL: https://clarin-eric.github.io/ParlaMint/

Erjavec, T., Ogrodniczuk, M., Osenova, P., Ljubešić, N., Simov, K., Pančur, A., Rudolf, M., Kopp, M., Barkarson, S., Steingrímsson, S., Çöltekin Ç ., de Does, J., Depuydt, K., Agnoloni, T., Venturi, G., Pérez, M. C., de Macedo, L. D., Navarretta, C., Luxardo, G., Coole, M., Rayson, P., Morkevičius, V., Krilavičius, T., Darǵis, R., Ring, O., van Heusden, R., Marx, M. & Fišer, D. (2023), 'The ParlaMint corpora of parliamentary proceedings', Language Resources and Evaluation 58,415–448.

Kilgarriff, A., Baisa, V., Bušta, J., Jakubíček, M., Kovář, V., Michelfeit, J., Rychlý, P. & Suchomel, V. (2014), 'The Sketch Engine: ten years on', Lexicography 1, 7–36.

Kuzman, T., Ljubešić, N., Erjavec, T., Kopp, M., Ogrodniczuk, M., Osenova, P., Fišer, D. . & Kryvenko, A. (2023), 'Linguistically annotated multilingual comparable corpora of parliamentary debates in English ParlaMint-en.ana 3.0'. Slovenian language resource repository CLARIN.SI. URL: http://hdl.handle.net/11356/1810

Machálek, T. (2020), KonText: Advanced and flexible corpus query interface, in 'Proceedings of the 12th Language Resources and Evaluation Conference', European Language Resources Association, Marseille, France, pp. 7003–7008. URL: https://aclanthology.org/2020.lrec-1.865/

Marneffe, de, M.-C., Manning, C. D., Nivre, J. & Zeman, D. (2021), 'Universal Dependencies', Computational Linguistics 47(2), 255–308. URL: https://doi.org/10.1162/colia 00402

Parliament of The Republic of South Africa (2023a), 'Proceedings of mini plenary session, 16 July 2019. National Assembly, Appropriation Bill'. URL: https://www.pa.org.za/hansard/2019/july/16/proceedings-of-mini-plenary-session-national-ass-2/appropriation-bill Parliament of The Republic of South Africa (2023b), 'Website of the Parliament of The Republic of South Africa: All Members'.

URL: https://www.parliament.gov.za/group-details

Parliament of The Republic of South Africa (2023c), 'Website of the Parliament of The Republic of South Africa: Disclaimer'. URL: https://www.parliament.gov.za/disclaimer

Parliament of The Republic of South Africa (2023d), 'Website of the Parliament of The Republic of South Africa: Handard Papers'. URL: https://www.parliament.gov.za/hansard-papers

Parliament of The Republic of South Africa (2023e), 'Website of the Parliament of The Republic of South Africa: Latest Hansards'. URL: https://www.parliament.gov.za/hansard-

Parliamentary Monitoring Group (2023), 'Hansard: Na: Unrevised Hansard (EPC), House: National Assembly, Date of meeting: 16 Jul 2019'. URL: https://pmg.org.za/hansard/28893/

TEI Consortium, ed. (2017), TEI P5: Guidelines for Electronic Text Encoding and Interchange. URL: http://www.tei-c.org/Guidelines/P5/

Tiedemann, J. & Thottingal, S. (2020), OPUS-MT - building open translation services for the world, in 'Proceedings of the 22nd Annual Conference of the European Association for Machine Translation', Lisboa, Portugal, pp. 479–480. URL: https://aclanthology.org/2020.eamt-1.61/
