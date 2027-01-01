> Machine translation (sw) of "Do “English” Named Entity Recognizers Work Well on Global Englishes?" by Alexander Shan, John Bauer, Riley Carlson, Christopher Manning, https://aclanthology.org/2023.findings-emnlp.788/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Je, vitambuzi vya huluki zenye jina vya "Kiingereza" hufanya kazi vizuri kwenye Lugha za Kiingereza za Kimataifa?

Alexander Shan, John Bauer, Riley Carlson, Christopher Manning

**Taasisi**  
Alexander Shan, John Bauer, Riley Carlson and Christopher D. Manning  
Department of Computer Science  
Stanford University  
Stanford, CA 94305-9030, U.S.A.  


## Muhtasari

Idadi kubwa ya seti za data maarufu za utambuzi wa huluki zenye majina (NER) za Kiingereza zina data ya Kiingereza cha Marekani au Uingereza, licha ya kuwepo kwa aina nyingi za Kiingereza za kimataifa. Kwa hivyo, haijulikani ikiwa zinaweza kutumika kwa ujumla kwa ajili ya kuchanganua matumizi ya Kiingereza kimataifa. Ili kujaribu hili, tunaunda seti ya data ya habari, Worldwide English NER Dataset, ili kuchanganua utendaji wa modeli ya NER kwenye vibadala vya Kiingereza vya "rasilimali chache" kutoka duniani kote. Tunajaribu vifaa vya zana vya NER vinavyotumika sana na modeli za Transformer, ikiwemo RoBERTa na ELECTRA, kwenye seti tatu za data: seti ya data ya habari ya Kiingereza cha Uingereza inayotumika sana, CoNLL 2003, seti ya data inayolenga zaidi Marekani, OntoNotes, na seti yetu ya data ya kimataifa. Modeli zote zilizofunzwa kwenye seti za data za CoNLL au OntoNotes zilipata kushuka kwa utendaji kwa kiasi kikubwa—zaidi ya 10% F1 katika baadhi ya matukio—zilipojaribiwa kwenye seti ya data ya Worldwide English. Baada ya kuchunguza makosa mahususi ya kikanda, tunaona kushuka kwa utendaji kwa kiwango kikubwa zaidi kwa Oceania na Afrika, wakati Asia na Mashariki ya Kati zilikuwa na utendaji wenye nguvu kwa kulinganisha. Mwishowe, tunagundua kuwa modeli iliyochanganywa iliyofunzwa kwenye seti ya data ya Worldwide na ama CoNLL au OntoNotes ilipoteza 1–2% tu ya F1 kwenye seti zote mbili za majaribio.

## 1 Utangulizi

Utambuzi wa huluki zenye majina (NER) wa Kiingereza mara nyingi hutumia data ya Kiingereza cha Kimarekani au cha Uingereza, huku umakini mdogo ukielekezwa kwenye miktadha ya Kiingereza yenye rasilimali chache. Matatizo mengi yanaweza kutokea katika mipangilio ya NER yenye rasilimali chache; kwa mfano, huluki zenye majina zenye maana za kikanda zinaweza kuchanganywa na maneno ya kawaida. Kwa hakika, Bunge la Japani ni chombo cha kiserikali, lakini modeli za NER zinazolenga Kiingereza cha Marekani na Uingereza zinaweza kutafsiri huluki hii kimakosa kama istilahi ya kimatibabu.

Miongoni mwa seti nyingi za data za NER zilizotolewa katika miaka ya hivi karibuni, seti za data zinazotumiwa zaidi ni CoNLL 2003 (Tjong Kim Sang and De Meulder, 2003) na OntoNotes (Weischedel et al., 2013), ambazo zinalenga Kiingereza cha Uingereza na cha Marekani, zikiwa na ufunikaji mkubwa wa Bunge la Ulaya. Seti nyingine za data za NER zilizoundwa hivi karibuni zinachunguza kikoa cha matibabu, kama vile changamoto za n2c2 (Henry et al., 2019), Kiingereza cha kihistoria (Ehrmann et al., 2022), au istilahi za mapendekezo ya muziki (Epure and Hennequin, 2023), bado zikitumia Kiingereza cha Marekani na Uingereza. Ukosefu wa aina mbalimbali za kikanda katika seti hizi za data unapendekeza kwamba modeli zilizofunzwa kwenye seti hizi za data huenda zisitambue kwa usahihi huluki kutoka miktadha ya kimataifa zaidi. Zaidi ya hayo, ukosefu wa data ya majaribio kwa maeneo mengine hufanya iwe vigumu hata kupima jambo hili.

Katika kazi hii, tunatathmini utendaji wa aina mbalimbali za zana za NER, zikiwemo Flair na SpaCy kwenye seti hii ya data. Kisha tunazoeza upya modeli mbili za NER zinazotumika sana, zile za Stanza (Qi et al., 2020) na CoreNLP (Manning et al., 2014), ili kuona kama utendaji wake unaboreshwa wakati seti ya data ya Worldwide English inapounganishwa na data zao za kawaida za mazoezi. Kutumia vifaa hivi vya kazi huruhusu mazoezi upya rahisi huku tukilinganisha hasara za utendaji kati ya modeli zinazotumia vipengele vya kategoria, upachikaji wa neno, na Transformer. Tunapotumia Stanza, ili kulinganisha ujumlishaji wa modeli tofauti za lugha, tunazoeza upya kwa kila moja ya Roberta-Large (Liu et al., 2019), Electra-Large (Clark et al., 2020), na vekta za maneno za CoNLL 2017 pekee (Ginter et al., 2017).

Tunagundua kwamba, kama ilivyotarajiwa, kuna kushuka kwa kiwango kikubwa kwa utendaji wakati modeli zinapotumika kwenye maeneo ambayo hayajafunikwa vizuri na data zoezi katika CoNLL au OntoNotes. Hii ni kweli iwapo modeli inatumia vipengele vya kategoria, vekta za maneno, au modeli za lugha za Transformer. Tunapozingatia maeneo mahususi duniani kote, tunagundua kwamba Oceania ya Asili na Afrika zilikuwa na utendaji mbaya zaidi kutokana na idadi kubwa isiyo na uwiano ya vipashio msingi visivyotambulika. Tunaamini matokeo haya yanaakisi athari ya mijadala midogo ya Kusini mwa Dunia katika vyombo vya habari vya Marekani na Uingereza. Katika maeneo yote, modeli zilizozoezwa kwenye CoNLL au OntoNotes zilipambana kutambua kwa usahihi majina ya kitamaduni na ya sarafu. Zaidi ya hayo, tunagundua kwamba kuwafunza upya modeli husika kwenye mgawanyo wa mafunzo wa seti ya data mpya huboresha utendakazi wao kwenye maeneo hayo, lakini kuna athari kinyume ya kudhuru utendakazi kwenye maandishi ya Kiingereza cha Marekani na Uingereza. Hata hivyo, zinapofunzwa upya kwa wakati mmoja kwenye seti ya data iliyopo na seti ya data mpya, modeli hudumisha utendakazi wake wa awali kwenye CoNLL au OntoNotes huku zikiboresha kwa kiasi kikubwa utendakazi wake kwenye maeneo mengine ya kimataifa. Tunaweka seti yetu mpya ya data hadharani ili kuwakilisha vyema utofauti wa Kiingereza cha maandishi duniani kote.

## 2 Kazi Zinazohusiana

NER imechunguzwa katika lugha zisizo za Kiingereza kwa mafanikio makubwa, mfano mmoja ukiwa modeli ya programu huria ya Stanza NER ya Stanford NLP (Qi et al., 2020; Zhang et al., 2021), ambayo inashughulikia lugha nyingi kama vile Kichina na Kiarabu, pamoja na kujumuisha modeli nyingine kadhaa za kimatibabu za Kiingereza. Pia kumekuwa na utafiti kuhusu lugha za kigeni zenye rasilimali chache kwa mafanikio makubwa kwa kutumia mbinu za msingi wa neva (Cotterell and Duh, 2017; Adelani et al., 2022). Hata hivyo, miktadha ya Kiingereza yenye rasilimali chache haijachunguzwa hivi karibuni. Louis et al. (2006) walionyesha kwamba modeli zilizofunzwa kwa Kiingereza cha Magharibi zilifanya vibaya katika miktadha ya Kiingereza ya Afrika Kusini kutokana na uwepo wa maneno yasiyojulikana kama vile "Xabanisa", au matumizi mbadala ya maneno kama "Peace", jina la kawaida la Afrika Kusini. Hata hivyo, modeli yao ilikuwa mtandao rahisi wa Bayesian, kwa hivyo matokeo yao hayaonyeshi jinsi modeli za kisasa za neva zinaweza kufanya kazi, hasa kwa mafunzo ya awali. Ghaddar et al. (2021) walifichua kwamba upendeleo wa ukawaida wa majina bado upo katika modeli za neva, hata wakati vidokezo vya kimuktadha vipo. Kwa mfano, katika sentensi "Obama is located in southwestern Fukui Prefecture.", modeli za kisasa za NER ziliweka lebo "Obama" kama mtu badala ya eneo. Ghaddar et al. hawakuchunguza miktadha ya Kiingereza, kwa hivyo utafiti zaidi unabaki kuwa muhimu.

Nje ya eneo la NER, Ziems et al. (2023) walichunguza tofauti za lahaja katika tafsiri ya mashine na kujibu maswali, lakini hawakushughulikia NER.

## 3 Upatikanaji na Uundaji wa Seti ya Data

## 3.1 Chanzo

Seti ya data ya Worldwide NER inaundwa na makala 1075 zenye vipashio msingi 674,000 vilivyopatikana kutoka nchi na maeneo kote ulimwenguni ambapo Kiingereza kinatumika. Makala zilichukuliwa kutoka kwa mashirika mbalimbali ya vyombo vya habari kwa kila nchi, huku utofauti wa shirika ukiongezeka kulingana na idadi ya maandiko kutoka nchi husika. Kwa sababu za majaribio yanayofuata, tunatenganisha maandiko katika vikundi vya kikanda, tukigawanya korasi katika makala kutoka Asia, Afrika, Amerika ya Kusini, Mashariki ya Kati, na Jumuiya ya Madola ya Wenyeji (Oceania ya kiasili na Kanada). Kiambatisho B kinaonyesha mgawanyo wa maeneo na idadi ya makala yake.

## 3.2 Labeli

Tulishirikiana na jukwaa la kuweka lebo kwenye data la Datasaur pamoja na nguvu kazi ya ufafanuzi iliyotolewa na huduma ya ufafanuzi ya mtu wa tatu ya MLTwist. MLTwist ilitoa kandarasi kwa huduma ya kuweka lebo yenye makao yake Ghana, Aya Data, kwa ajili ya ufafanuzi. Wafafanuzi walikuwa wazungumzaji wa Kiingereza wenye ufasaha na kila kundi la kuweka lebo lilifafanuliwa na mwekaji lebo mmoja kabla ya mapitio kutoka kwa mwanachama wa MLTwist na timu yetu ya utafiti. Wakati wa kupitia, MLTwist na timu ya utafiti wangesawazisha ili kuwa na makubaliano kwa kila ufafanuzi.

Ili kutathmini ubora wa uwekaji lebo wetu, tunatumia alama za Cohen's Kappa kama zilivyoripotiwa na jukwaa la Datasaur. Alama ya pamoja wakati wa kulinganisha wafafanuzi wote binafsi na mchakato wa mapitio ulioelezwa hapo juu ni 77.47. Ingawa vipimo vya Cohen's Kappa vinategemea sana muktadha, tunaamini hii inaonyesha mchakato wa kina wa kuweka lebo.

Seti yetu ya data ya Worldwide English hutumia darasa 9: Tarehe, Mtu, Mahali, Kituo, Shirika, Mchanganyiko, Pesa, NORP (utambulisho wa kitaifa, wa shirika, wa kidini, au kisiasa), na Bidhaa. Kiambatisho A kina orodha kamili ya lebo za seti yetu ya data, zikiambatana na fasili. Tulibana mfumo wa lebo wa madaraja 18 wa OntoNotes 5.0 kuwa madaraja 9 kwa sababu tulitaka kutenga madaraja ambayo yangeleta changamoto katika miktadha ya Kiingereza. Kwa kuwa madaraja kama Percent, Ordinal, na Time yanatumika kwa njia tuli katika miktadha ya Kiingereza, tuliacha misemo mingi ya nambari na wakati. Baadhi ya madarasa yalionekana mara chache mno kiasi cha kutohalalisha darasa jipya, kama vile Kazi ya Sanaa na Sheria ambayo yalikusanywa katika darasa la MISC, sawa na CoNLL03.

Zaidi ya hayo, maagizo ya kuweka lebo kwenye data yalibuniwa ili kupatana na yale ya seti ya data ya OntoNotes 5.0 kwa ajili ya uthabiti. Ubaguzi pekee ulikuwa Date, ambapo hatukuweka lebo kwenye misemo ya wakati ya jumla kama vile "the last three months", ambayo hupokea lebo katika OntoNotes. Tofauti na OntoNotes, tunatumia ufafanuzi wa NER uliowekwa kwa ndani inapofaa, ili kwamba kishazi kama "2022 FIFA World Cup" kiwe na maandishi yote yaliyowekwa lebo ya MISC kuwakilisha tukio, "2022" ikiwa na lebo ya Date, na "FIFA" ikiwa na lebo ya Organization.

p03-01.png

Jedwali 1: Alama za F1 za huluki ya Stanza kwenye data ya majaribio ya CoNLL na Worldwide inapozoezwa kwenye data zoezi ya CoNLL, Worldwide, au Iliyounganishwa. Mafunzo ya pamoja yanatoa matokeo karibu na bora katika hali zote.

p03-02.png

Jedwali 2: Alama za F1 za huluki ya Stanza inapozoezwa kwa kutumia Roberta kwenye Worldwide

## 3.3 Usindikaji wa awali

Ili kuchakata data mapema, tunabadilisha ufafanuzi kuwa umbizo la BIOES. BIOES huweka alama kwenye vipashio msingi kwa darasa na nafasi yake katika mfululizo wa huluki yenye jina kama mojawapo ya mwanzo, kati, mwisho, au umoja, huku maneno yasiyo ya huluki yenye jina yakiwekewa alama O.

Wakati wa kulinganisha na modeli zenye msingi wa CoNLL, kama vile CoreNLP, Flair, na modeli ya darasa 4 ya Stanza, ili kudumisha uthabiti wakati wa kujenga modeli zilizounganishwa na kulinganisha matokeo, tulibana ufafanuzi wa data ya Worldwide English yenye madarasa 9 kuwa madarasa 4 (jina la mtu, eneo, shirika, na MISC). Maelezo kamili ya mchakato wa kubana yameainishwa katika Kiambatisho D. Kwa CoNLL03, tunatumia toleo asili na seti zake zilizofafanuliwa za mafunzo, maendeleo, na majaribio. Kwa OntoNotes, tunatumia mgawanyiko wa mafunzo/maendeleo/majaribio kutoka Weischedel et al. (2013). Kwa seti yetu ya data wenyewe, tunafanya mgawanyiko wa mafunzo/maendeleo/majaribio wa 70/10/20, ukibadilishwa nasibu ndani ya kila eneo kwa kutumia sampuli za kitabaka.

## 4 Majaribio kwa kutumia Stanza

Kwanza tunachunguza modeli za Stanza (Qi et al., 2020) kwenye CoNLL na Worldwide English yetu; tunazingatia mifumo mingine ya NER na OntoNotes katika sehemu ya 7.

## 4.1 Mbinu

Tunafunza na kujaribu modeli ya NER ya Stanza kwa usanidi tatu tofauti wa mafunzo ya awali (upachikaji wa neno wa word2vec na modeli ya herufi pekee, upachikaji wa RoBERTa, upachikaji wa ELECTRA). Tunafunza modeli kwenye CoNLL03 na seti ya data ya Worldwide English kivyake. Pia tunazingatia modeli iliyounganishwa iliyofunzwa kwenye CoNLL03 na seti yetu ya data. Wakati wa majaribio, tunalinganisha modeli kwa utendaji kwenye seti za data za CoNLL03 na Worldwide, tukitathmini kwenye seti ya majaribio ya pamoja ya maeneo yote pamoja na matokeo mahususi kwa kila eneo.

Upatikanaji Modeli ya OntoNotes iliyotumika katika majaribio yafuatayo haifai kwa utoaji wa umma, kwani inapoteza upambanuzi wa kina wa darasa 18 zinazotolewa na OntoNotes. Badala yake, tulitumia data ya Worldwide ya darasa 9 kurekebisha uwakilishi uliofichwa wa modeli ya OntoNotes ya darasa 18; modeli hiyo inapatikana kupitia Stanza.

Msimbo wa chanzo wa kubadilisha seti ya data ghafi kuwa sehemu za kikanda na zilizounganishwa, kufunza modeli ya Stanza kwa kutumia vyanzo vingi vya data, kubadilisha OntoNotes kuwa madarasa 9 na data yetu kuwa madarasa 4, na kuzalisha tena modeli ya mwisho iliyounganishwa zinapatikana katika toleo la hivi karibuni la Stanza.

Vigezo vya Juu Tunafunza kwa kutumia mteremko wa stokastiki wa gradienti (hatua za juu za mteremko wa gradienti = 200,000, kwa kusitisha mapema) na kisha tunapima modeli dhidi ya seti za maendeleo na majaribio za CoNLL03 na seti ya data ya Worldwide. Tunatumia kipangaji cha kiwango cha kujifunza ili kupunguza kiwango cha kujifunza baada ya kipindi cha kutoboreka, kwa hali ya kusitisha mapema ya kiwango cha kujifunza kufikia 0.0001. Kwa kuwa lengo letu lilikuwa kuchunguza tofauti kati ya modeli zilizofunzwa kwenye seti mbalimbali za data, na si kuongeza utendakazi, tunatumia vigezo vya juu chaguomsingi vilivyotolewa na Stanza. Mafunzo yalichukua takriban masaa 3 kwa kila seti ya data kwenye Nvidia 3090, isipokuwa modeli iliyounganishwa (masaa 5). Thamani za vigezo vya juu zimeonyeshwa katika Kiambatisho C

## 4.2 Matokeo ya Jumla

Matokeo katika Jedwali 1 kwa modeli ya Stanza iliyojaribiwa kwenye CoNLL03 yanalingana na modeli nyingine za hali ya juu zilizojaribiwa kwenye CoNLL03 (Lim, 2023). Kama ilivyotarajiwa, utendaji wa modeli ulidorora ilipojaribiwa kwenye seti ya data tofauti na ile iliyofunzwa. Ingawa athari hii inatarajiwa, kiwango ambacho modeli inachanganya lebo ni kikubwa ikizingatiwa kwamba iliungwa mkono na RoBERTa na word2vec, ambazo zilijumuisha vyanzo vya mafunzo vya kimataifa kama Wikipedia. Modeli inayotegemea word2vec yenye Transformer inafanya kazi vibaya zaidi, 5 F1, kuliko modeli zingine za Transformer, ikidokeza kwamba uelewa ulioboreshwa wa maneno kutoka muktadha na seti kubwa ya mafunzo ya awali huleta tofauti. Zaidi ya hayo, modeli iliyounganishwa inafanya kazi vizuri katika seti zote mbili za data; inashindana na modeli iliyofunzwa kwa Kiingereza cha Kimataifa pekee kwenye seti za tathmini za Kiingereza cha Kimataifa na ilizidi utendaji wa modeli iliyofunzwa kwa CoNLL03 kwenye seti zake za tathmini husika. Kuhusu maeneo mahususi ya lugha, modeli iliyofunzwa kwa CoNLL03 ilifanya kazi vibaya zaidi katika miktadha ya lugha za kiasili, ikifuatiwa na miktadha ya Kiafrika. Maeneo mengine (Asia, Amerika ya Kilatini, Mashariki ya Kati) yalikuwa na utendaji unaofanana kati yao. Kama inavyoonyeshwa katika Jedwali 2, tunapata kwamba modeli iliyofunzwa kwa Worldwide inafanya kazi vizuri kwenye PER, ikiwemo kwenye seti ya data asili ya CoNLL03. Kategoria nyingine, hasa ORG na MISC, zinaonyesha kushuka kukubwa zaidi kwa utendaji. Hapa chini, tunajadili visa mahususi vya makosa kutoka kila eneo.

## 5 Uchambuzi

Ili kuelewa vyema tabia ya modeli katika visa vya makosa, tunachunguza sentensi zenye utabiri usio sahihi, tukijumlisha mifumo ya makosa katika maeneo yote na kuchunguza changamoto mahususi za kila eneo.

## 5.1 Mifumo ya makosa ya jumla

Changamoto kubwa kwa modeli zilizofunzwa kwenye CoNLL03 na kujaribiwa kwenye seti yetu ya data ya Worldwide ilikuwa sarafu. CoNLL03 huweka lebo za sarafu kama MISC, kama vile "A$", "US$", na "C$" kwa sarafu; tunapata mamia ya visa ambapo sarafu nyingine ziliwekewa lebo "O" kimakosa na modeli iliyofunzwa kwa CoNLL03. Baada ya kukagua CoNLL03, tunabaini kosa hilo kuwa ni matokeo ya sarafu kama vile yen, zloty, na lei zilizowekewa lebo "O" kimakosa wakati wa mafunzo. Kwa hiyo, sarafu katika seti yetu ya data kama vile rupee, baht, colones, na riyal mara nyingi hazikutambuliwa kama MISC. Kosa lingine katika maeneo mengi lilikuwa uwekaji lebo usio sahihi wa majina. Chukua mfano ufuatao kwa mfano:

President Yoon Suk - yeol ordered on Monday the preparation of a roadmap...

Yoon Suk - yeol ni jina kamili, lakini modeli iliweka lebo vibaya Yook na yeol kama S-PER, ikiacha Suk kama tagi ya O badala ya I-PER. Kosa hili ni matokeo ya tofauti za muundo wa majina kote duniani, kama inavyojadiliwa katika sehemu ya 5.2.

## 5.2 Makosa ya kikanda

Ifuatayo, tunachambua mifumo ya makosa ambayo ilijitokeza mara kwa mara katika maeneo maalum. Kila eneo lilikuwa na sehemu fulani ya makosa haya, lakini tunaangazia maeneo ambapo aina fulani ya kosa ilikuwepo kwa wingi.

Asia Kama ilivyoelezwa katika sehemu ya 5.1, Asia ilikuwa na makosa mengi ya majina ya watu, iwe ni tagi za I-PER zilizowekewa lebo vibaya kama O, au vipashio msingi vya E-PER vilivyowekewa lebo O. Kosa hili linahusiana kwa nguvu na muundo wa majina katika sehemu za Asia badala ya vipashio msingi kutotambulika; majina katika CoNLL03 mara nyingi huchukua muundo wa {kwanza, mwisho} na si {kwanza, kati, mwisho}. Hata hivyo, katika miktadha mingine ya Kiingereza, majina yenye vistari vya kuunganisha mofimu 3 au zaidi yanaweza kuwa ya kawaida (k.m. Chen Mei - hsiu). Hivyo basi, kwa modeli, majina haya yanaonekana kama majina kadhaa tofauti yaliyoorodheshwa kwa mpangilio mfuatano, badala ya huluki yenye jina moja.

Afrika: Maandishi ya Kiafrika kwa ujumla yalikuwa na utendaji chini ya wastani miongoni mwa korasi ya Worldwide, lakini yalikuwa na idadi kubwa isiyolingana ya makosa wakati lebo sahihi ilipokuwa MISC na lebo iliyotabiriwa ilikuwa ORG. Makosa haya yalipatikana katika sentensi ambapo baadhi ya vipashio msingi havikutambuliwa na vilikosa vidokezo imara vya muktadha. Kwa mfano, zingatia mfano ufuatao:

Directed and produced by Kwabena Gyansah ( Azali ), High Currency also stars Brihanna Kinte ( Ghana Jollof ), Edward Kufuor ( Accra Medic ), Kweku Elliot ( To Have and To Hold ), ...

Kila huluki iliyokozeshwa kwa herufi nzito ni Kazi ya Sanaa (kwa usahihi MISC), lakini ilitambulishwa kama ORG. Ingawa High Currency kwa muktadha inaonekana kama utayarishaji wa filamu, huluki zenye majina zilizobaki zinaweza kudhaniwa kuwa vikundi. Baadhi ya vipashio msingi havipo katika mafunzo na mafunzo ya awali, na hivyo kusababisha modeli kuainisha maneno yasiyojulikana katikati ya vidokezo vya muktadha visivyo wazi, na kusababisha makosa haya. Modeli pia zinaonyesha makosa katikati ya miktadha iliyo wazi, kama ilivyo katika kisa hiki:

The a la carte restaurant run by executive chef Ulric Denis is pricy, in a delightful, luxurious but somewhat impersonal surrounding and can offer some of the island's best examples of modern cooking with a true Seychellois taste.

Seychellois, NORP (na kwa hiyo MISC katika istilahi ya CoNLL) inayoelezea watu wa Seychelle, inakosewa kuwa ORG. Licha ya vidokezo vikali vya kimuktadha vinavyoashiria kwamba kipashio msingi ni MISC, modeli inachanganyikiwa kwa sababu Seychellois lilikuwa neno lisilojulikana, lililokosekana wakati wa mafunzo. Kwa hiyo, tunaona kwamba ishara ya kimuktadha kwa modeli ilizidiwa nguvu na mkanganyiko uliosababishwa na uwepo wa kipashio msingi hiki kisichojulikana. Kama muundo wa jumla, tunapata kwamba wakati muktadha wa sentensi hauna taarifa, vipashio msingi visivyojulikana ni vigumu kwa modeli, lakini hili halitatuliwi kwa muktadha wazi pia.

Eneo la kiasili, linaloundwa na habari za kikabila za asili za Oceanic na Kanada, lilileta changamoto kubwa zaidi kwa modeli iliyofunzwa kwa CoNLL03. Tunapata kwamba sehemu kubwa ya vipashio msingi visivyojulikana kutoka kwa maandiko haya ilisababisha mkanganyiko mkubwa kwa modeli. Sawa na korasi ya Kiafrika, tunaona vipashio msingi visivyotambulika vikiathiri vibaya utendaji wa modeli bila kujali vidokezo vya kimuktadha.

Example: With Prime Minister Anthony Albanese's attendance at Garma, a great sense of elation that maybe, perhaps, something might be about to change has taken hold.

Garma, tamasha la kitamaduni kwa Waaustralia wa kiasili wa Kaskazini (MISC) liliwekwa lebo kimakosa kuwa LOC. Vidokezo vya muktadha vinaashiria kuwa Garma ni eneo, ikizingatiwa kuwa Albanese alihudhuria "katika" Garma. Zaidi ya hayo, kwa kawaida hujitokeza katika data ya Wikipedia inayotumiwa na Roberta na ELECTRA kama eneo. Hata hivyo, kwa uelewa imara zaidi wa neno hilo, ingekuwa wazi kuwa Garma inarejelewa kama tukio (MISC) katika sentensi hii. Kweli, ikiwa Garma inabadilishwa na Thanksgiving, desturi ya Marekani, mfumo unatambua huluki yenye jina kwa usahihi. Mfano huu unaonyesha jinsi vipashio msingi visivyojulikana husababisha modeli kuamua lebo kulingana na hoja za kimuktadha zinazoweza kupotosha. Suluhisho la suala hili ni kuwa na ishara imara zaidi kutoka kwa maana za maneno, jambo linaloweza kufikiwa kupitia ujumuishaji mkubwa wa data zoezi zilizopatikana kwa mapana.

Amerika ya Kilatini Modeli zetu zilikuwa na utendaji wa wastani kwenye korasi ya Amerika ya Kilatini ikilinganishwa na maeneo mengine, lakini tunaona baadhi ya mifumo ya makosa ya kuvutia. Kwa mara nyingine tena tunaona makosa yanayohusiana na vipashio msingi visivyozoeleka, kama vile yafuatayo:

Example: Simón * is a FARC ex - combatant living in the Icononzo camp ( ETCR Antonio Nariño ) in the Andean region of Tolima . “ I don ’ t want to live in fear for another four years , ” he said .

Licha ya Andean (LOC) kurejelea Safu ya Milima ya Andes, iliwekewa lebo kimakosa MISC, huenda kwa sababu ilitafsiriwa vibaya kama NORP. Yaani, mtu akibadilisha Andean na NORP, kama vile American, sentensi inakuwa na maana. Hivyo, kwa kuwa Andean lilikuwa neno lisilojulikana, modeli iligeukia vidokezo vya muktadha visivyotegemewa kwa mwongozo, na kusababisha hitilafu. Ifuatayo, tunaona kisa cha upendeleo wa utambuzi wa jina katika mfano wa pili:

Example: Brazilian Amazon deforestation doubled from the 2009-2018 average, with 22 percent more forest lost in 2021 than the previous year.

Ingawa Amazon ya Brazili ni wazi kuwa eneo, modeli ilitabiri kimakosa MISC. Tunagundua kuwa modeli ina upendeleo wa Brazilian kama NORP (MISC), ikisababisha utabiri potofu. Hii ni hitilafu ya kipekee, kwani Brazilian inaonekana katika mafunzo na mafunzo ya awali, lakini si kwa maana ileile kama ilivyo katika sentensi hii. Hivyo, tunaona kwamba ukosefu wa utofauti wa muktadha katika mafunzo ulisababisha ishara ya muktadha wa sentensi kuzidiwa na maana iliyojifunza ya modeli kwa Brazilian.

p06-01.png

Jedwali 3: Alama za F1 kwa CoreNLP kwa aina

p06-02.png

Jedwali 4: Alama za F1 kwa CoreNLP kwenye Worldwide kwa kanda

Mashariki ya Kati Korasi ya Mashariki ya Kati ilikuwa na utendaji wenye nguvu kwa kulinganisha miongoni mwa maandiko ya Worldwide. Bila shaka, kulikuwa na mifumo kadhaa mashuhuri ya makosa, kama vile majina ya watu na majina ya sarafu yaliyowekewa lebo isivyofaa. Zaidi ya hayo, tunapata visa vingi vya makosa vinavyosababishwa na vipashio msingi visivyojulikana.

Example: Making the remarks in an interview with the state-owned broadcaster, TRT Haber, ...

TRT Haber ni shirika la habari la Kituruki (ORG). Hata hivyo, haionekani kama entiti katika CoNLL wala OntoNotes. Kwa kuzingatia modeli ya CRF, neno interview linapaswa kuwa kidokezo kikali kwa modeli. Inatokea katika seti za data asili katika miktadha karibu na PER na ORG, lakini katika kesi hii, modeli inaweka lebo TRT Haber kama PER kimakosa.

## 6 Maelezo Mbadala

Ingawa dhana yetu ni kwamba tofauti za kieneo ndizo zinazochangia zaidi mapengo ya utendaji kati ya modeli, kuna uwezekano mwingine kadhaa unaweza kuwa halali. Tunashughulikia baadhi ya maelezo yanayowezekana hapa.

Kikoa cha Seti ya Data Maelezo moja yanayowezekana ya alama hizo yangekuwa vikoa tofauti. Hata hivyo, CoNLL imefundishwa kabisa kwenye habari za mashirika ya habari, na sehemu kubwa ya OntoNotes pia ni habari za mashirika ya habari. Kwa hiyo, mbali na tofauti za kieneo au za muda, vikoa vya seti za data vinapaswa kuwa sawa sana. Tofauti katika mtindo wa ufafanuzi pia inaweza kuwa kisababishi. Hata hivyo, isipokuwa pale ilipobainishwa kwa lebo ya Tarehe na kuunganishwa kwa Mahali na GPE, tulitumia CoNLL na OntoNotes kama miongozo kwa timu ya ufafanuzi kufuata.

Mkengeuko wa Muda Tatizo la kutia wasiwasi lingekuwa mkengeuko wa muda katika ufafanuzi. Tunatumia seti ya data inayofanana na CoNLL kuonyesha kwamba mkengeuko wa muda pekee hauelezi tofauti zinazoonekana (Liu na Ritter, 2023). Seti hii ya data inatumia ufafanuzi wa mtindo wa CoNLL, lakini kwa makala ya habari kutoka 2020. Liu na Ritter waligundua kwamba upachikaji uliofunzwa awali kama vile Roberta haushuki katika utendaji unapofunzwa kwenye CoNLL na kujaribiwa kwenye data ya 2020.

Hapa, badala yake tunatumia data ya 2020 kama data zoezi ya ziada, kwa kutumia Stanza pamoja na upachikaji wa Roberta. Tunagundua kwamba kuna uboreshaji fulani katika alama ya jaribio la Worldwide kutokana na kuongeza data ya 2020, lakini data inayofaa kikanda kutoka Worldwide ina athari kubwa zaidi.

p06-03.png

Data ya Ziada Kama tulivyoona, kuongeza kiasi fulani cha data ya 2020 kuliboresha alama kwenye seti ya jaribio la Worldwide, hata wakati haikulengwa kikanda. Tunafanya utafiti wa uondoaji vipengele ili kuonyesha kuwa kuwa na data zoezi zinazofaa kikanda ni muhimu zaidi kuliko kuongeza tu data zoezi zaidi.

Hasa, tunachagua moja ya kanda, Asia, na kufunza Stanza kwa upachikaji wa Roberta kwenye vikundi vidogo vinavyozidi kuwa vikubwa vya CoNLL na Worldwide bila kujumuisha sehemu ya Asia ya data zoezi. Tunagundua kuwa ingawa seti ya data ya Asia ni sehemu ndogo ya seti nzima ya data, kufunza kwenye CoNLL na Asia pekee ni sahihi zaidi kuliko vikundi vidogo vikubwa zaidi. Matokeo haya yamefupishwa katika jedwali 7.

p07-01.png

Jedwali 5: Alama za F1 za Huluki kwa Flair kulingana na kanda

p07-02.png

Jedwali 6: Alama za F1 za Huluki kwa Stanza kwenye OntoNotes

Uvujaji wa Data Maelezo mengine yanaweza kuwa yale ya uvujaji wa data kutoka seti za mafunzo za kikanda hadi seti ya mtihani, hasa katika kesi ya habari yenye ufunikaji wa kimataifa. Kwa mfano, ikiwa makala kutoka Amerika ya Latini ilishughulikia tukio linalohusu uchaguzi wa rais wa Marekani katika data zoezi, makala kutoka chanzo cha habari barani Asia inayoshughulikia tukio hilohilo inaweza kupangwa kwa nasibu kwenye seti ya majaribio, ikitoa faida isiyo ya haki kwa modeli iliyozoezwa kwenye seti ya data ya Worldwide. Ukusanyaji wa data ulisisitiza hadithi za maslahi ya kikanda, hata hivyo, na kwa hivyo haipaswi kuwa na uvujaji wa data wa hadithi za habari za kimataifa.

Upachikaji Mbadala Upachikaji wenye ufunikaji zaidi wa kimataifa unaweza pia kuonyesha kushuka kidogo zaidi kwa utendaji. Kwa mfano, Multilingual Bert (Devlin et al., 2018) na XLM-RoBERTa-Large (Conneau et al., 2019) zote zinajumuisha maandishi ya lugha nyingi, pengine ikijumuisha istilahi nyingi ndani ya seti yetu ya data ya Worldwide. Badala yake, tunagundua kuwa hazifanyi vizuri zaidi kuliko Roberta-Large au Electra-Large. Wakati huo huo, DeBERTaV3 (He et al., 2023) ni sahihi zaidi, lakini bado inaonyesha kushuka kwa utendaji.

p07-03.png

## 7 Majaribio kwa Kutumia Modeli Nyingine

## 7.1 CoreNLP kwenye CoNLL

Tulitumia kifurushi cha CoreNLP cha Stanford (Manning et al., 2014), usambazaji wa programu ya NLP ulioandikwa kwa Java kabla ya modeli za neva kuenea, ili kujaribu ufanisi wa modeli yake kwenye data ya NER ya kimataifa. Matokeo yetu yameonyeshwa katika jedwali 3 kwa alama za kikundi na katika jedwali 4 kwa alama za kanda.

CoreNLP inajumuisha modeli iliyofunzwa kwenye CoNLL, kwa tahadhari kwamba haitumii vitambulisho vya B- na I-, bali inapeana lebo kama sehemu ya darasa au O kwa nje. Hili ni suala mara chache tu la kivitendo katika Kiingereza, isipokuwa kwa mifano kama orodha zisizo na koma. Modeli ni CRF inayotumia vipengele vya maandishi vya maneno na majirani zake. Kwa mfano, neno "CoreNLP" lenyewe lingekuwa kipengele, pamoja na viambishi awali "C", "Co", . . . , na viambishi tamati "P", "LP", . . . . Vivyo hivyo, "CoreNLP" na vipengele vingine vya kategoria vya neno vingetumika kama vipengele kwa maneno ya jirani. Modeli ya msingi ya CoNLL iliyojumuishwa na CoreNLP ina F1 ya 89.27% kwenye CoNLL03. (Finkel et al., 2005)

Kujaribu modeli iliyojumuishwa kwenye seti ya data ya Worldwide kunaonyesha kushuka kwa utendaji kukubwa sana, 70.47% F1. Kushuka kukubwa zaidi kulikuwa kwenye Organization, ambayo ilishuka kutoka 85.63% hadi 58.75% F1.

Tulifunza upya modeli kwenye seti ya data ya Worldwide, na kufikia F1 ya 82.65%. Modeli iliyofunzwa kwa Worldwide pia ilipata kushuka kukubwa sana ilipojaribiwa kwenye seti ya data ya CoNLL, ikishuka hadi 63.67% F1. Tena, Organization ilikuwa kushuka kukubwa zaidi, ikishuka kutoka 75.78% hadi 38.28% F1.

Maelezo yanayowezekana kwa kushuka kwa kiwango kikubwa katika utendaji ni kwamba vipengele vya kategoria vinaweza kutoa muktadha kwa maneno ya kawaida ya Kiingereza, kama vile katika sentensi "(PERSON) works at (ORGANIZATION)", lakini huluki zenye majina zenyewe ni tofauti kabisa. Kwa mfano, shirika la ndani "Nuluujaat Land Guardians" linaloanza na "Nuluujaat" halifanani na mashirika yoyote katika CoNLL, na hivyo modeli iliyofunzwa kwa CoNLL inashindwa katika sentensi "A recent legal move by the Naluujaat Land Guardians. . . to sue Baffinland Iron Mines. . . ". Badala yake, herufi kubwa ni kipengele cha kutosha hivi kwamba modeli iliyofunzwa kwa CoNLL inakitambua kama MISC.

p08-01.png

Jedwali 7: Alama za majaribio kwa Asia katika Worldwide NER kwenye vikundi vidogo vya data vinavyoongezeka hatua kwa hatua. (Ind. = Asilia)

Hata hivyo, Person na Location ni thabiti zaidi zinapojaribiwa kwenye seti tofauti za data. Kwa Person, hasa, hata wakati majina ya mwisho ni tofauti, maeneo mengi yana majina ya kwanza yanayofanana. Kwa mfano, Anne, Anthony, na Tom ni majina ya kwanza ya kawaida katika seti ya majaribio ya Asilia.

Hatimaye, tulifunza upya modeli kwa mchanganyiko wa seti za data za CoNLL na Worldwide. Modeli hii kwa kiasi kikubwa ilichanganya nguvu za modeli mbili zilizotangulia, ikipata F1 ya 0.8304 kwenye seti ya data ya Worldwide na 0.8886 kwenye CoNLL. Idadi ya vipengele katika modeli zilizofunzwa iliongezeka kutoka 658K kwa modeli ya CoNLL na 1M kwa modeli ya Worldwide hadi 1.4M kwa modeli iliyochanganywa; hii inaonyesha kuna mwingiliano mdogo sana kati ya vipengele vya modeli hizo mbili, na kusababisha modeli kujifunza seti hizo mbili za data sambamba.

Zinapolinganishwa kwa misingi ya kikanda, tunagundua kwamba kila modeli inaonyesha kushuka sawa kwenye maeneo ya Asilia, huku modeli ya awali ya CoreNLP CoNLL ikiwa si sahihi hasa kwenye sehemu ya Worldwide ya Asilia. Kwa kuzingatia kwamba kuna maandishi fulani ya Mashariki ya Kati katika CoNLL asilia, modeli ya CoreNLP pia inafanya vibaya kwa kushangaza katika eneo la Mashariki ya Kati.

## 7.2 Flair kwenye CoNLL

Kifurushi kingine cha programu kinachotumika sana kwa NLP, hasa kwa NER, ni Flair (Akbik et al., 2019). Modeli ya msingi ya NER ya Kiingereza ya Flair inatumia kwa kiasi kikubwa upachikaji wa herufi (Akbik et al., 2019), ilhali modeli ya usahihi wa juu zaidi inatumia Transformer. Modeli zao pia zinatumia vipengele vya kiwango cha hati (Schweter and Akbik, 2020).

Tulifanya majaribio kwenye modeli za Flair zinazopatikana kwa umma, kama ilivyoripotiwa katika jedwali la 5. Tunabainisha kwamba kwa kuwa kuna matoleo tofauti ya CoNLL yaliyopo, haishangazi kwamba matokeo yetu ya Flair kwenye CoNLL si sawa na yaliyoripotiwa, kama vile 91.71 badala ya 94.09 kwa ner-large.

Kama ilivyotarajiwa, modeli ya Transformer inafanya vizuri zaidi kuliko modeli za msingi. Kwa kweli, modeli ya Transformer inafanya vizuri zaidi kuliko Stanza yenye Transformer au CoreNLP. Bado tunaona kushuka kwa kiasi kikubwa kwa utendaji kwenye maandishi ya Asili, jambo linalothibitisha zaidi kwamba hili ndilo eneo gumu zaidi kuchakata. Zaidi ya hayo, matokeo ya ner-large kwenye Worldwide si sahihi kama Stanza inapofunzwa mahususi kwenye seti ya data ya Worldwide, ikipendekeza kwamba kungekuwa na mafanikio katika usahihi kwenye seti ya data ya Worldwide kutokana na kufunza upya modeli ya Flair Transformer kwenye seti ya data iliyounganishwa.

## 7.3 Stanza kwenye OntoNotes

Pia tulifunza modeli ya Stanza kwa ajili ya OntoNotes, angalia Jedwali 6. Wakati kwa CoNLL, tulifupisha madarasa ya Worldwide ili kulinganisha moja kwa moja Worldwide na CoNLL, kwa OntoNotes, tulifupisha madarasa ya OntoNotes ili kuendana na seti mpya ya madarasa. Angalia Kiambatisho E kwa maelezo kamili. Kisha, tunafunza upya modeli ya Stanza kwa ajili ya OntoNotes na kuijaribu kwenye Worldwide, kisha tunafunza modeli kwa kutumia seti ya data ya Worldwide na kuijaribu dhidi ya OntoNotes, na hatimaye tunafunza modeli iliyounganishwa na kuijaribu kwenye seti zote mbili za data.

Kushuka kwa utendaji kulikoonekana kwa modeli ya CoNLL inayoweka lebo kwenye seti ya data ya Worldwide kunaendelea wakati wa kutumia modeli ya OntoNotes kwenye seti ya data ya Worldwide. Chini ya mpangilio wa majaribio ulioelezwa hapo juu, modeli iliyofanya vizuri zaidi iliyofunzwa kwenye OntoNotes, ikitumia Electra-Large kama safu ya chini, ilipata alama 92.55 F1 kwenye huluki. Kwenye seti ya data ya Worldwide, hata hivyo, ilipata 77.00. Kinyume chake, modeli ya Electra-Large iliyofunzwa kwenye Worldwide ilipata 88.97 kwenye seti ya majaribio ya Worldwide, lakini 77.86 kwenye OntoNotes. Kama ilivyoonekana kwa Stanza na CoreNLP kwenye CoNLL, hata hivyo, modeli iliyofunzwa kwa zote mbili ilifanya vizuri kwa zote mbili, ikipata 87.79 kwenye seti ya majaribio ya Worldwide na 91.62 kwenye OntoNotes.

p09-01.png

Jedwali la 8: Alama za F1 za Huluki kwa spaCy kwenye OntoNotes na Worldwide

Aina ya huluki iliyokuwa changamoto kwa modeli za OntoNotes kuainisha ilikuwa Facility. Modeli ya Electra-Large iliyofunzwa kwenye OntoNotes ilidhani 30% ya vipashio msingi vya Facility kuwa Organization, kwa mfano, na 36% ya wakati ilipotabiri Facility, lebo halisi ilikuwa Location. Mfano wa kosa hili ni "Ras Dashen, mlima mrefu zaidi nchini Ethiopia", ambao modeli ya Electra-Large iliyofunzwa kwa OntoNotes inaweka lebo ya Facility, licha ya mlima mwingine, Everest, kupewa lebo ya Location katika OntoNotes.

Tena, alama hizi zitatofautiana na zile zilizo katika fasihi kwa sababu ya baadhi ya madarasa yaliyoachwa. Zaidi ya hayo, baadhi ya upotevu wa utendaji katika seti ya data iliyounganishwa unatokana na masuala ya neno "the" au tofauti nyingine za kawaida katika mifumo ya kuweka lebo. Katika CoNLL na seti yetu ya data, "the" mara chache hupewa lebo kama sehemu ya entiti, ilhali OntoNotes mara nyingi huweka lebo "the" katika entiti kama vile "the White House".

## 7.4 SpaCy kwenye OntoNotes

Mfumo mwingine wa NLP unaotumika sana ni spaCy, ambao una modeli ya Transformer na isiyo ya Transformer (Honnibal et al., 2020). Kwa vile modeli hizi zimefunzwa kwenye OntoNotes, tunafuata upunguzaji wa darasa sawa na ule wa Stanza.

Modeli ya spaCy isiyotumia Transformer, en_core_web_sm, inaonyesha kushuka kwa utendaji kwa kiasi kikubwa sana; tazama Jedwali la 8. Hii ni kweli hasa kwenye sehemu ya Wenyeji ya seti ya data, kama tulivyoona katika mipangilio mingine ya majaribio, isipokuwa hapa kushuka kwa utendaji ni kukubwa zaidi. Modeli ya en_core_web_trf inaonyesha kushuka kidogo, ingawa bado inafanya vibaya zaidi kwa kulinganisha kwenye seti ya data ya Worldwide kuliko modeli za Stanza, ambazo zilifunzwa upya kwa data zoezi za Worldwide. Tunahitimisha kuwa modeli za spaCy pia zinaathiriwa na tofauti za kikanda katika huluki zilizopewa majina. SpaCy inafanya vizuri zaidi kwa kulinganisha barani Afrika na inaathiriwa zaidi katika miktadha ya Wenyeji, Amerika ya Kusini, na Mashariki ya Kati.

## 8 Hitimisho

Tunatanguliza seti ya data ya NER inayojumuisha habari za mashirika ya habari kutoka nje ya Uingereza na Amerika, iliyoundwa kufanya kazi kama seti ya tathmini ya "kinzani" kwa modeli za NER za Kiingereza zilizofunzwa pekee kwenye miktadha ya Kiamerika au ya Uingereza. Tunapata vikwazo katika NER ya Stanza inapofunzwa pekee kwenye CoNLL au OntoNotes na kujaribiwa katika miktadha ya kimataifa ya Kiingereza (kushuka kwa asilimia 10 katika alama za mtihani za F1). Modeli huchanganyikiwa zaidi wakati vidokezo vya muktadha, ambavyo mara nyingi huondoa utata wa huluki zenye majina, vinapokosekana. Hata hivyo, vidokezo vya muktadha si tiba kamili—tunapata pia kwamba vipashio msingi visivyojulikana kutoka miktadha ya Kiingereza ya Worldwide vinaweza kusababisha mkanganyiko licha ya muktadha wa sentensi ulio wazi. Athari hizi zinaendelea kuwapo kwa kuongezwa kwa upachikaji wa neno uliofunzwa awali kutoka word2vec, RoBERTa, na ELECTRA, ikipendekeza kwamba modeli kubwa si suluhisho la kukabiliana na kila kitu kwa changamoto ya kuainisha miktadha ya kikanda. Hivyo basi, tunaona kwamba modeli iliyofunzwa kwa Kiingereza cha Marekani na Uingereza inafanya vizuri zaidi kwenye maandiko ya kimataifa kwa kuongezwa kwa upachikaji wa BERT kuliko bila hiyo. Jambo moja la kujifunza kutoka kwenye utafiti huu ni kwamba njia moja ya kufikia utendaji imara zaidi wa NER katika seti mbalimbali za miktadha ya Kiingereza ni kufunza kwa seti mbalimbali zaidi za data za Kiingereza. Kwa hakika, tunaona kwamba modeli iliyounganishwa inaonyesha utendaji imara kwenye seti zote mbili za data. Kwa hiyo, tunapendekeza kwamba modeli zilizopo za hali ya juu zingefaa kuunganisha data zao na korasi za Kiingereza za kimataifa zenye chanzo sawa.

## Mapungufu

Kwanza, upungufu katika utendaji unaonekana kuhusiana na msamiati usiokamilika, jambo linalomaanisha kwamba hata kama modeli zimefunzwa kwenye seti za data zinazozidi kuwa tofauti na kubwa, bado daima kutakuwa na huluki zenye majina zaidi kutoka miktadha mipya ya lugha ambazo hazipo. Kwa hiyo, tunaona kwamba ugumu wa NER ya Kiingereza katika miktadha nje ya Marekani au Uingereza unatokana na kutokamilika kwa data zoezi, jambo ambalo ni tatizo linalopanuka bila kikomo. Hata hivyo, tunaamini kwamba kwa kuzingatia matokeo yetu, kujumuishwa kwa hata seti ndogo ya data yenye vyanzo mbalimbali kunastahili kabisa juhudi hiyo. Pili, tunakubali kiasi kikubwa cha majaribio kilichosalia kukamilishwa. Kwa seti kubwa zaidi za data, tunatarajia utendaji wa modeli kwenye seti hii ya data kuboreshwa kwa kiasi kikubwa ikilinganishwa na mafunzo ya CoNLL03 pekee, lakini hatujajaribu kupima modeli zilizofunzwa kwenye seti kubwa zaidi za data zinazotawaliwa na Kiingereza cha Marekani au Uingereza kwenye seti ya data ya Worldwide. Tunapanga kufanya utafiti huu katika miezi ijayo ili kuelewa kama modeli za kisasa zilizopanuliwa zinafaa kufanya NER katika miktadha ya kimataifa ya lugha ya Kiingereza. Mwisho, hatuwezi kusema jinsi athari hii inavyoweza kujitokeza katika lugha nyingine, lakini itakuwa ya kuvutia jinsi dhana tunayochunguza inavyotumika kwa lugha zilizo na diaspora kubwa au matumizi makubwa duniani. Kifaransa, Kihispania, Kiholanzi, au lugha nyingine yoyote inayochukuliwa kuwa lugha ya msingi katika nchi kadhaa inaweza kuwa na masuala sawa; kwa hakika, mara nyingi kuna zana tofauti za utafiti kwa Kireno kutoka Ureno au Brazil kwa sababu ya aina ileile ya athari iliyochunguzwa katika makala hii.

## Taarifa ya Maadili

Tunaamini kwamba ili kudai kwa ujasiri kwamba NER ni kazi ambayo kwa kiasi kikubwa imetatuliwa kwa Kiingereza, modeli za hali ya juu zinapaswa kuwa na uwezo wa kufikia utendaji imara katika miktadha yote ya Kiingereza, si tu ile maarufu zaidi. Baada ya yote, Kiingereza ni lugha inayozungumzwa sana duniani kote, si tu katika nchi ambako ilianzia. Kwa hiyo, tunaona kwamba athari za kimaadili za kazi yetu ni kuleta usawa imara zaidi katika utendaji wa modeli za NER za Kiingereza. Zaidi ya hayo, kwa kuwa tunapata kazi chache zinazohusiana katika NER ya Kiingereza, kuna uwezekano kwamba NER katika lugha nyingine ina upungufu wa utafiti kuhusu wazo hili pia. Kwa mfano, lahaja za kieneo au miktadha ya lugha kama vile Kichina cha Mandarin inaweza kutumia huluki zilizopewa majina kwa njia tofauti na tunavyoamini kijadi, au kutumia huluki zilizopewa majina tofauti kabisa. Tunatumai kwamba kazi hii inaweza kuwahamasisha wengine kuchunguza swali hili katika lugha nyingine pia ili kupanua athari za kimaadili za kazi yetu zaidi ya Kiingereza.

Swali muhimu wakati wa kutumia huduma za kuweka lebo ni kama ufafanuzi huo umepatikana kwa njia ya kimaadili au la. Tunabainisha kuwa nguvu kazi yetu ya kuweka lebo ilijumuisha wazungumzaji asilia wa Kiingereza kutoka nchi ya ng'ambo kama mbadala wa wawekaji lebo wanafunzi. Kwa ufahamu wetu wote, kwa mashauriano na Datasaur na MLTwist, timu ya wafafanuzi ililipwa mshahara wa haki ukilinganishwa na soko la ndani. Zaidi ya hayo, tuliwasiliana moja kwa moja na Aya Data, mkandarasi mdogo nchini Ghana, na walijibu kwamba wanasimamia sheria zifuatazo ambazo wanaamini zinahakikisha wafafanuzi wanatendewa kwa haki:

Lipa wafanyakazi wa ufafanuzi wastani wa >5x mshahara wa chini nchini Ghana

Ajiri wafanyakazi wote kwa muda wote, na pensheni zilipwe. Hii inamaanisha usalama wa ajira na hakuna kazi za mradi / mikataba ya saa sifuri

Usikubali miradi yoyote ya udhibiti wa maudhui machafu, au chochote kitakachowaweka wafanyakazi katika hatari ya maudhui yenye madhara

Mafunzo ya mara kwa mara katika ujuzi usio wa ufafanuzi, na njia za kazi zilizopangwa

Tunaamini hii inaonyesha timu ilitendewa kwa haki na seti ya data inaweza kuchukuliwa kuwa imepatikana kwa njia ya kimaadili.

## Shukrani

Christopher Manning ni Mshirika wa CIFAR. Tungependa kuwashukuru timu ya ufafanuzi katika Datasaur, MLTwist, na Aya Data kwa kazi yao ngumu. Tungependa kuwashukuru Percy Liang, Jeremy Cole, Shikhar Murty, na kikundi cha Stanford NLP kwa mijadala yenye manufaa tuliyokuwa nayo kuhusu makala hii. Wakaguzi wasiojulikana kila mmoja alitoa mapendekezo kadhaa muhimu ambayo yaliimarisha hoja zilizotolewa hapa. Hatimaye, tungependa kuwashukuru marafiki na familia zetu kwa msaada wao kwa kazi yetu.

## Maelezo

1 Mkusanyiko wa marejeleo ya NER unapatikana katika https://github.com/juand-r/entity-recognition-datasets

2 Seti ya data inapatikana katika https://github.com/stanfordnlp/en-worldwide-newswire

3 https://stanfordnlp.github.io/stanza/

## Marejeo

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. FLAIR: An easy-to-use framework for state-of-the-art NLP. In NAACL 2019, 2019 Annual Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 54–59.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators. In International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Ryan Cotterell and Kevin Duh. 2017. Low-resource named entity recognition with cross-lingual, character-level neural conditional random fields. In Proceedings of the Eighth International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 91–96, Taipei, Taiwan. Asian Federation of Natural Language Processing.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Maud Ehrmann, Matteo Romanello, Sven NajemMeyer, Antoine Doucet, and Simon Clematide. 2022. Extended overview of HIPE-2022: Named Entity Recognition and Linking in Multilingual Historical Documents. In Proceedings of the Working Notes of CLEF 2022 - Conference and Labs of the Evaluation Forum, volume 3180. CEUR-WS.

Elena Epure and Romain Hennequin. 2023. A human subject study of named entity recognition (NER) in conversational music recommendation queries. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics (EACL).

Jenny Rose Finkel, Trond Grenager, and Christopher Manning. 2005. Incorporating non-local information into information extraction systems by Gibbs sampling. In Proceedings of the 43rd Annual Meeting of the Association for Computational Linguistics (ACL'05), pages 363–370, Ann Arbor, Michigan. Association for Computational Linguistics.

Abbas Ghaddar, Philippe Langlais, Ahmad Rashid, and Mehdi Rezagholizadeh. 2021. Context-aware adversarial training for name regularity bias in named entity recognition. Transactions of the Association for Computational Linguistics, 9:586–604.

Filip Ginter, Jan Hajič, Juhani Luotolahti, Milan Straka, and Daniel Zeman. 2017. CoNLL 2017 shared task - automatically annotated raw texts and word embeddings. LINDAT/CLARIAH-CZ digital library at the Institute of Formal and Applied Linguistics (ÚFAL), Faculty of Mathematics and Physics, Charles University.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2023. Debertav3: Improving deberta using electra-style pretraining with gradient-disentangled embedding sharing.

Sam Henry, Kevin Buchan, Michele Filannino, Amber Stubbs, and Ozlem Uzuner. 2019. 2018 n2c2 shared task on adverse drug events and medication extraction in electronic health records. Journal of the American Medical Informatics Association, 27(1):3–12.

Matthew Honnibal, Ines Montani, Sofie Van Landeghem, and Adriane Boyd. 2020. spaCy: Industrialstrength Natural Language Processing in Python.

David Lim. 2023. Dslim/bert-base-ner · hugging face.

Shuheng Liu and Alan Ritter. 2023. Do CoNLL-2003 named entity taggers still work well in 2023? In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8254–8271, Toronto, Canada. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692.

Anita Louis, Alta De Waal, and Cobus Venter. 2006. Named entity recognition in a South African context. In Proceedings of the 2006 Annual Research Conference of the South African Institute of Computer Scientists and Information Technologists on IT Research in Developing Countries, SAICSIT '06, page 170–179, ZAF. South African Institute for Computer Scientists and Information Technologists.

Christopher D. Manning, Mihai Surdeanu, John Bauer, Jenny Rose Finkel, Steven Bethard, and David McClosky. 2014. The Stanford CoreNLP natural language processing toolkit. In Annual Meeting of the Association for Computational Linguistics.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations.

Stefan Schweter and Alan Akbik. 2020. FLERT: Document-level features for named entity recognition.

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Ralph Weischedel, Martha Palmer, Mitchell Marcus, Eduard Hovy, Sameer Pradhan, Lance Ramshaw, Nianwen Xue, Ann Taylor, Jeff Kaufman, Michelle Franchini, Mohammed El-Bachouti, Robert Belvin, and Ann Houston. 2013. OntoNotes Release 5.0.

Yuhao Zhang, Yuhui Zhang, Peng Qi, Christopher D Manning, and Curtis P Langlotz. 2021. Biomedical and clinical English model packages for the Stanza Python NLP library. Journal of the American Medical Informatics Association, 28(9):1892–1899.

Caleb Ziems, William Held, Jingfeng Yang, Jwala Dhamala, Rahul Gupta, and Diyi Yang. 2023. Multivalue: A framework for cross-dialectal English NLP.

## A Aina za Huluki Zenye Jina

p13-01.png

Jedwali 9: Madarasa ya huluki zenye jina, pamoja na ufafanuzi na mifano

## B Takwimu za Seti ya Data

p13-02.png

Jedwali 10: Takwimu kwa Kanda. Nchi za Asili zimegawanywa zaidi katika https://github.com/stanfordnlp/en-worldwide-newswire

p13-03.png

Jedwali 11: Takwimu kwa Mafunzo/Uthibitishaji/Jaribio

## C Vigezo vya juu vya Stanza

p13-04.png

Jedwali 12: Vigezo vya juu vilivyotumika kufunza modeli za NER za Stanza

## D Kufupisha Lebo za Ulimwenguni Pote

p14-01.png

Jedwali 13: Lebo za Ulimwenguni Pote zilizofupishwa katika seti ya darasa 4 ya CoNLL

Tofauti moja muhimu iliyobaki kati ya seti za data ilikuwa ujumuishaji wetu wa tarehe, wakati CoNLL03 inaziweka lebo tarehe kama O. Ili kudumisha ulinganifu na CoNLL03, tunachakata na kuondoa vitambulisho vyote vya Tarehe.

## E Kufupisha Lebo za OntoNotes

p14-02.png

Jedwali 14: Lebo za OntoNotes zilizofupishwa katika seti ya darasa ya Ulimwenguni Pote

Tunabainisha kuwa lebo kama vile Cardinal zilipuuzwa kwa sababu hazikuwekwa maelezo katika seti yetu ya data ya Worldwide. Zaidi ya hayo, kutokana na tofauti katika jinsi Date inavyowekwa maelezo katika OntoNotes na seti yetu ya data, inapuuzwa pia. Katika OntoNotes, urefu wa muda usiotajwa jina huwekwa lebo, ilhali Worldwide haiweki lebo kwa misemo hiyo.
