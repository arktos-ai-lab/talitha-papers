> Machine translation (fr) of "Towards Including South African Hansard Papers in the ParlaMint schema" by Maciej Ogrodniczuk, https://upjournals.up.ac.za/index.php/dhasa/article/view/5025, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Vers l’inclusion des documents du hansard sud-africain dans le schéma ParlaMint

Maciej Ogrodniczuk

**Affiliations**  
Ogrodniczuk, Maciej  
Institute of Computer Science  
Polish Academy of Sciences  


## Résumé

Le projet ParlaMint, une initiative phare de CLARIN, vise à standardiser la représentation des données parlementaires à travers diverses langues et régions. La version 3.0 de ParlaMint comprend des corpus de 26 pays européens et régions autonomes, disponibles en téléchargement et en recherche sous la licence CC-BY. Ces corpus respectent un schéma d'encodage XML commun, assurant l'interopérabilité. Cette étude évalue la faisabilité de l'application du schéma ParlaMint aux procès-verbaux du Parlement de la République d'Afrique du Sud. Grâce à la conversion d'une session parlementaire choisie au hasard, nous examinons comment divers éléments sont modélisés, en décrivant les étapes requises pour lancer un effort de codage complet.

L'expérience commence par la récupération de données en téléchargeant les enregistrements du Hansard sur le site Web du Parlement sud-africain. Une session en anglais a été choisie pour simplifier le traitement pour les chercheurs non sud-africains. Le format original était constitué d'en-têtes de session, de métadonnées, de messages introductifs et de comptes rendus de débats. Les discours étaient identifiés par des en-têtes en majuscules et segmentés en paragraphes.

La conversion des transcriptions consistait à extraire les données du PDF, à éliminer les éléments techniques et à assurer la continuité des énoncés. Les noms et fonctions des intervenants ont été identifiés, et la session a été transformée en format TEI XML conforme à ParlaMint. Les méta-commentaires, y compris les applaudissements, les rires et les interruptions, ont été classés en fonction de phrases typiques.

Les citations, marquées d'une indentation dans la transcription originale, ont été codées manuellement en tant qu'éléments TEI. Les fragments en langue étrangère ont été traités comme des lacunes, avec des traductions en anglais fournies. Les énoncés étrangers multi-paragraphes ont été codés paragraphe par paragraphe.

Les métadonnées des intervenants étaient stockées dans des fichiers XML séparés, listant les organisations et les intervenants individuels. Les noms et les rôles des orateurs ont été convertis en identifiants XML, et les pages Web ont été liées pour obtenir des informations supplémentaires. Le type d'intervenant a été désigné en fonction des métadonnées, distinguant entre les présidents de séance, les invités et les intervenants réguliers.

La session encodée comprenait 95 énoncés, avec des distributions variables parmi les locuteurs. Le processus de conversion proposé sert de point de départ à l'effort plus vaste d'encodage des données parlementaires sud-africaines dans le schéma de ParlaMint. Bien que non exhaustive, cette étude pose les bases pour l'extension du jeu de données ParlaMint afin d'inclure les archives parlementaires africaines.

## Mots-clés

débats parlementaires, documents parlementaires, corpus parlementaires, ParlaMint

## 1 Introduction

Les débats parlementaires possèdent un contenu, une structure et un langage uniques, ce qui en fait des sujets d'étude importants dans des domaines tels que la science politique, la sociologie, l'histoire, l'analyse du discours, la sociolinguistique et les technologies de l'information. L'infrastructure de recherche CLARIN a joué un rôle de longue date dans l'organisation du travail autour des données parlementaires. L’élaboration des recommandations précédentes a orienté le développement de ParlaMint (Erjavec et al., 2023), un projet phare de CLARIN visant à harmoniser la représentation des données parlementaires dans toutes les langues. ParlaMint dans sa version actuelle (Erjavec et al. 2023a,b, Kuzman et al. 2023) contient des corpus pour 26 pays européens et régions autonomes, disponibles ouvertement sous la licence CC-BY pour téléchargement et recherche.

Les corpus sont destinés à être interopérables en les codant selon un schéma ParlaMint commun. L'article suivant vise à tester l'applicabilité du schéma ParlaMint aux comptes rendus du Parlement de la République d'Afrique du Sud. Au cours de la conversion d'une session parlementaire choisie au hasard, nous analysons comment divers phénomènes sont modélisés et proposons les étapes à suivre pour lancer un projet d'encodage à grande échelle.

## 2 Méthodologie

Sur la base de travaux antérieurs dans ParlaMint, la méthodologie détaillée d'ajout de nouveaux corpus à l'ensemble de données a été compilée. La plupart des parties du processus sont effectuées localement, c’est-à-dire par un partenaire de projet intéressé à ajouter ses données à l’infrastructure ParlaMint. Les étapes d'intégration sont réalisées par les gestionnaires techniques de ParlaMint.

1. Premièrement, les données et métadonnées parlementaires sont acquises par la partie intéressée (probablement un organisme de recherche intéressé par la création du corpus). Cela peut impliquer diverses méthodes, selon la disponibilité et le format des données originales, par exemple, le moissonnage des sites web parlementaires, l'obtention via une API parlementaire ou tierce, ou même la récupération à partir d'un corpus parlementaire déjà maintenu.

2. Ensuite, les données sont converties dans le schéma ParlaMint. Il peut être effectué de plusieurs façons, également en fonction du format, par exemple du HTML au TEI XML de base (TEI Consortium 2017) puis au format ParlaMint, via des feuilles de style XSLT ou en écrivant ses propres scripts avec des heuristiques pour les parties difficiles.

3. La validation des données (formelle et qualitative) s'effectue à différents niveaux. Tout d'abord, la validation des échantillons de corpus avec les scripts ParlaMint est effectuée localement. Deuxièmement, les échantillons sont incorporés dans le dépôt ParlaMint GitHub où les scripts de validation externes sont exécutés. Ce n'est qu'alors que le corpus complet peut être traité et soumis. La procédure de validation implique à la fois une compatibilité TEI de base et des contraintes détaillées dépendantes de ParlaMint

appliqué en utilisant des schémas RelaxNG spécialisés et des scripts XSLT.

4. Le traitement linguistique est effectué en interne (par chaque partenaire, le plus souvent en utilisant leurs propres outils dépendants de la langue) ou en appliquant une annotation morphosyntaxique basée sur les dépendances universelles (Marneffe et al. 2021) avec des entités nommées de plusieurs catégories (noms de personnes, lieux, organisations, autres).

5. La traduction automatique du corpus en anglais est effectuée en externe, par les responsables techniques de ParlaMint. Elle vise à permettre aux chercheurs de rechercher dans tous les corpus ParlaMint disponibles, dans toutes les langues. À cette fin, les modèles OPUS-MT pré-entraînés (Tiedemann & Thottingal 2020) sont utilisés avec des corrections supplémentaires des noms propres.

6. Le corpus est disponible pour téléchargement via le dépôt CLARIN.SI et pour recherche à travers les concordanciers noSketch Engine (Kilgarriff et al. 2014) et KonText (Machálek 2020). Sa version traduite est également montée sur les concordanceurs comme un corpus parallèle.

7. La documentation du corpus est créée à l'aide du modèle commun à tous les corpus ParlaMint, avec des sections décrivant des informations générales sur le corpus, des informations sur les sources de données, le processus d'acquisition des données et la méthode utilisée pour l'annotation linguistique.

## 3 Récupération des données

Le Parlement d'Afrique du Sud est bicaméral et comprend une Assemblée nationale (400 sièges) et un Conseil national des provinces (90 sièges). Le hansard des séances des deux chambres (« un compte rendu essentiellement in extenso — les répétitions et les redondances étant omises et les erreurs évidentes corrigées — des délibérations parlementaires » (Parlement de la République d’Afrique du Sud 2023e)) est disponible en ligne et peut être utilisé pour « consulter, copier, télécharger sur un lecteur local, imprimer et distribuer le contenu de ce site Web, ou toute partie de celui-ci, à des fins d’information ou de référence uniquement et à des fins non commerciales » (Parlement de la République d’Afrique du Sud 2023c).

Les comptes rendus sud-africains du Hansard peuvent être téléchargés à partir de la section des documents du Hansard (Parlement de la République d'Afrique du Sud 2023d) du site web du Parlement sud-africain. La session échantillon a été sélectionnée en recherchant la plus récemment produite au moment de l'expérience (8 août 2023). Bien que les actes soient publiés dans diverses langues officielles de l’Afrique du Sud: ndebele, pedi, sotho, swazi, tsonga, tswana, venda, xhosa, zoulou et anglais (la plupart des enregistrements et tous après 2015), les données de session sélectionnées étaient en anglais, ce qui a facilité le traitement ultérieur par un chercheur non sud-africain. En même temps, un rapide examen des autres rapports du Hansard dans différentes langues a montré la même structure que l'anglais, ce qui rend l'expérience actuelle applicable à d'autres données de session.

Le fichier sélectionné (HAN-MPS-BV14-2019-07-16. pdf) représentait une séance du 16 juillet 2019, et était disponible au format PDF de 95 pages.

D'autres sources de la même session ont également été consultées : l'une par le Groupe de suivi parlementaire (Parliamentary Monitoring Group 2023) et l'autre par le site Web de l'Assemblée du peuple (Parliament of The Republic of South Africa 2023a) mais elles se sont révélées dérivées.

## 4 Le format original

Chaque page du fichier contenait un en-tête avec l'identifiant de session, la date, le numéro de page et le nombre total de pages dans le fichier : MPS-BV14 16 JULY 2019 Page: 1 of 95.

Le fichier contenait des métadonnées et des messages d'introduction (voir fig. 1) qui étaient suivis de l'enregistrement du débat sous la forme d'une série d'interventions. Après les remarques de clôture sur l'ajournement de la séance, un lien vers les "Announcements, Tablings and Committee Reports" pour la journée était inclus.

Chaque parole a la forme d'un en-tête représentant l'orateur (nom, fonction ou les deux), affiché en majuscules, par exemple The HOUSE CHAIRPERSON (Mr M L D Ntombela), qui est séparé du contenu par deux-points. Le texte du discours est divisé en paragraphes.

p03-01.png

Figure 1 : La première page de la transcription récupérée.

Les méta-commentaires sont donnés entre crochets carrés. Ils peuvent correspondre à des événements kinésiques tels que [Applause.] mais aussi à des commentaires réguliers tels que [Time expired.].

Le texte peut également contenir des fragments en langue étrangère, prononcés sans préavis, dans le cadre du discours. Lorsqu'un fragment plus long est prononcé dans une langue différente de la langue principale du document, il est indiqué entre parenthèses, par exemple « Translation of isiZulu paragraph follows.) ». La traduction est donnée entre crochets.

Les fragments plus courts peuvent ne pas être marqués du tout, comme dans Mamelani. [Listen.]

## 5 Conversion de transcription

Les données ont d'abord été extraites du fichier PDF et enregistrées au format texte brut. Les notes techniques d'introduction et les en-têtes de page ont été supprimés et puisqu'ils pouvaient apparaître au milieu d'un énoncé, une heuristique simple a été utilisée: lorsque le premier énoncé d'une page commençait en minuscule, il était collé à l'énoncé précédent de la page précédente, formant un paragraphe continu.

Comme les noms ou fonctions des intervenants sont produits en majuscules, la session a été divisée en tours en recherchant au moins deux fragments en majuscules suivis d'un deux-points. Les paragraphes individuels formant un tour ont été extraits et sortis dans le XML cible au format ParlaMint — des énoncés modélisés comme des éléments <u> contenant des <seg>-ments séparés avec des orateurs identifiés dans l'attribut who:

p04-01.png

Les méta-commentaires (ainsi que certaines parties de texte distinctives, non marquées séparément en tant que méta-commentaires) ont été convertis en éléments Parla-CLARIN en fonction de leur fonction, en utilisant des heuristiques simples, basées principalement sur des phrases typiques utilisées dans le texte (voir tableau 2).

Une question à souligner ici est la distinction entre les notes sur l'heure à laquelle la réunion a commencé et s'est ajournée et l'information sur l'expiration du temps. Initialement, cette dernière information avait été modélisée comme des notes de temps, mais il a finalement été décidé de la modéliser comme des interruptions vocales. Elle a été motivée par la présence d'équivalents non anglais de l'expression « Time expired », ce qui pourrait laisser croire qu'elle a été prononcée par le président plutôt que d'être ajoutée à titre de commentaire par le sténographe.

En dehors de ces suppressions, le texte n'a été modifié d'aucune autre manière (y compris la ponctuation), ce qui peut aider à reproduire les minutes originales à partir du XML compatible avec ParlaMint.

## 6 Citations

Les citations ont été marquées dans la transcription originale avec une indentation qui était difficile à détecter automatiquement. Comme le schéma ParlaMint n'autorise pas l'élément TEI <quote> à apparaître dans des <seg>ments, les deux citations présentes dans la transcription de la séance ont été encodées manuellement sous forme de <note>s avec un type non standard quote:

p04-02.png

## 7 Autres fragments linguistiques

Les fragments dans d'autres langues sont marqués comme des lacunes, avec la traduction en anglais disponible comme contenu principal. Ceci est conforme aux lignes directrices de ParlaMint (Erjavec et al. 2023) qui motivent cette décision de la manière suivante:

Parfois, un passage de la transcription est dans une langue étrangère, et, surtout puisque le corpus doit être annoté linguistiquement, il est préférable de laisser ce passage en dehors de la transcription proprement dite. Cela peut être réalisé en l'encodant comme une lacune dans la transcription avec la raison « foreign », tandis que le <desc> devrait contenir le texte omis.

De cette façon, le contenu:

Sifisa ukuncoma nokuwubonga uMnyango ngalolu hlelo oluhle abalwenzela izwe lakithi eNingizimu Afrika.

Tableau 1 : Heuristiques utilisées pour convertir les méta-commentaires en types d'éléments Parla-CLARIN

p05-01.png

(Translation of isiZulu paragraph follows.) [We wish to applaud and thank the department for this programme that they have put in place for our country, South Africa.] est représenté comme suit : <gap reason="foreign"> <desc xml:lang="zu">Sifisa ukuncoma nokuwubonga uMnyango ngalolu hlelo oluhle abalwenzela izwe lakithi eNingizimu Afrika.</desc> </gap> <seg xml:id="seg224">We wish to applaud and thank the department for this programme that they have put in place for our country, South Africa.</seg>

Lorsque des énoncés étrangers multi-paragraphes sont rencontrés, ils sont modélisés un paragraphe à la fois.

Ce qui est inhabituel, c'est que les méta-commentaires liés à l'expiration du temps, immédiatement après le fragment plus long en langue étrangère, peuvent également être rendus dans une langue autre que l'anglais, par exemple "Kwaphela isikhathi." ("Temps écoulé" en zoulou). De tels cas ont été modélisés d'une manière standard, avec le texte original en zoulou conservé pour référence:

p05-02.png

La note d'expiration du temps est placée après les deux fragments, dans la langue originale et en anglais.

## 8 Métadonnées des intervenants

Suivant le modèle ParlaMint, les informations des intervenants (députés et invités) ont été stockées dans un fichier séparé (ParlaMint-ZA-listOrg.xml), listant les organisations impliquées dans le processus. Dans nos expériences, seules deux organisations ont été impliquées: le gouvernement sud-africain (représenté par la ministre de l'Éducation de base et son adjoint) et la Chambre de l'Assemblée nationale du 27e Parlement sud-africain:

p05-03.png

p06-01.png

Les informations sur les orateurs individuels ont été stockées dans le fichier ParlaMint-ZA-listPerson.xml. Il y avait 24 chaînes distinctives identifiant les locuteurs dans la session échantillon. L'une d'entre elles était décrite comme "An HON MEMBER" (orthographe originale) ce qui correspondait à un locuteur non identifié et sa parole était encodée comme un message vocal de certains députés ordinaires.

p06-02.png

Un nom (Patamedi Ronald Moroatshehla) a été orthographié deux fois incorrectement comme Moroatsehla, donc finalement, 22 locuteurs ont été encodés dans le fichier de personnes.

Les noms et rôles des intervenants utilisés dans la transcription ont été convertis en identifiants XML en remplaçant les espaces par des underscores, en supprimant les titres de civilité (M., Mme, Mlle, Dr, etc.) et en retirant les parenthèses pour maintenir la conformité avec le modèle de type xml:id, par exemple, The HOUSE CHAIRPERSON (Mr M L D Ntombela) devient The HOUSE CHAIRPERSON M L D Ntombela.

Les noms de famille et les initiales des prénoms des députés ont ensuite été utilisés pour établir une correspondance avec les pages Web pertinentes du site Web du Parlement (Parlement de la République d’Afrique du Sud 2023b). Même si divers types d'information étaient disponibles sur les sites Web des députés tels que leurs coordonnées et leurs coordonnées sur les médias sociaux, leur appartenance à un parti politique et à un comité, leur appartenance au Parlement et à un comité, leurs antécédents en matière de leadership politique, leur éducation, leurs intérêts et leurs ambitions. Le statut marital pouvait également être récupéré ; tandis que seul "Ms" était utilisé dans la transcription, le site web contient les désignations "Ms" et "Mrs". Ils ne sont pas cohérents pour tous les députés — cf. par exemple les informations disponibles pour le président Madala Louis David Ntombela (juste des données de base) et Nomsa Innocencia Tarabella Marchesi (description très détaillée) de sorte qu’ils n’ont pas été inclus dans la présente expérience.

Finalement, le compte rendu de chaque orateur a pris la forme suivante :

p06-03.png

Pour les trois députés (Semakaleng Patricia Kopane, Désirée van der Walt et Lulama Maxwell Ntshayisa) qui n'avaient pas leurs sites officiels sur le site du parlement, leurs informations ont été récupérées sur Wikipédia et leurs pages Wikipédia ont été liées à la place des pages Web du parlement. Pour Lulama Ntshayisa, la raison était très probablement son décès dû au COVID en 2021, ce qui a également été noté dans l'enregistrement de la personne.

Lorsque seuls les rôles des intervenants étaient indiqués dans le texte au lieu des noms des personnes (le Ministre de l'Éducation de Base et le Vice-Ministre de l'Éducation de Base), les noms réels devaient être récupérés manuellement à partir d'une autre source (Wikipedia). Comme ils avaient également leurs dossiers présents sur le site web du parlement, des liens vers leurs pages ont également été inclus. Lorsque le rôle et le nom réel étaient inclus, par exemple The HOUSE CHAIRPERSON (Mr M L D Ntombela), les deux expressions étaient utilisées.

Les informations sur l'énoncé ont été modifiées en outre en fonction des métadonnées du locuteur en définissant le type de locuteur à :

chair pour tous les énoncés marqués comme #The HOUSE CHAIRPERSON Mr M L D Ntombela

invité pour toutes les déclarations de la Ministre de l'éducation de base et de son adjoint

regular a été conservé pour tous les autres énoncés.

## 9 Résumé et conclusions

La session codée comprenait 95 énoncés. 36 d'entre eux étaient de la part du président, 16 de la part d'un des députés (Thlologelo Malatji), puis nous avions deux intervenants avec 7 énoncés, un avec 5 énoncés, deux avec 3 et trois avec 2, et douze avec un seul énoncé. Le tableau 2 montre la répartition des constructions individuelles.

Le processus de conversion proposé visait uniquement à illustrer comment diverses décisions pourraient être prises dans le cadre du projet à grande échelle d'encodage des données parlementaires sud-africaines dans le schéma ParlaMint. Il n'offre en aucun cas un modèle de prise de décision final et définitif et devra être ajusté à l'avenir. Nous sommes conscients qu'il pourrait ne pas couvrir tous les phénomènes rencontrés dans les données du monde réel, puisque l'expérience d'encodage n'a porté que sur une session, une chambre et une langue principale. Pourtant, nous pensons qu’il peut ouvrir la voie à l’élargissement des données européennes de ParlaMint avec un nouveau continent.

## Remerciements

Le travail a été soutenu par le Programme opérationnel de développement intelligent 2014-2020, Priorité IV: Augmentation du potentiel scientifique et de recherche, Mesure 4.2: Développement d’une infrastructure de recherche moderne du secteur scientifique, No. POIR.04.02.00-00C002/19, « CLARIN - Common Language Resources and Technology Infrastructure » et le ministère polonais de la Science et de l'Enseignement supérieur, accord de subvention 2022/WK/09.

Tableau 2: Statistiques des éléments ParlaMint dans la session codée

p08-01.png

## Références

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
