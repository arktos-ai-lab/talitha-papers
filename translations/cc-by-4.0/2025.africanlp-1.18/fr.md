> Machine translation (fr) of "Challenges and Limitations in Gathering Resources for Low-Resource Languages: The Case of Medumba" by Tatiana Moteu Ngoli, Mbuh Christabel, Njeunga Yopa, https://aclanthology.org/2025.africanlp-1.18/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Défis et limites dans la collecte de ressources pour les langues à faibles ressources: le cas de Medumba

Tatiana Moteu Ngoli, Mbuh Christabel, Njeunga Yopa

**Affiliations**  
Tatiana Moteu Ngoli1,2, MBUH Christabel1, NJEUNGA YOPA1  
1Metchoup 2Data Science Group, Heinz Nixdorf Institute, Paderborn University,  


## Résumé

Les langues à faibles ressources font face à des défis importants dans le traitement du langage naturel en raison de la rareté des données annotées, des ressources linguistiques et du manque de normalisation linguistique, ce qui entraîne des variations dans la grammaire, le vocabulaire et les systèmes d'écriture. Ce problème est particulièrement observé dans de nombreuses langues africaines, ce qui réduit considérablement leur utilisabilité. Pour surmonter cette barrière, cet article examine les défis et les limites de la collecte de jeux de données pour la langue Medumba, une langue bantoue des Grassfields parlée au Cameroun, dans le contexte du traitement automatique des langues extrêmement à ressources limitées. Nous nous concentrons principalement sur la spécificité de cette langue, y compris sa structure grammaticale et lexicale. Nos résultats mettent en évidence des obstacles clés, notamment (1) les défis de la saisie et du codage des scripts latins, (2) l'absence de traductions standardisées pour les termes techniques et scientifiques, et (3) le défi des ressources numériques limitées et des contraintes financières, soulignant la nécessité d'améliorer les stratégies de données et la collaboration pour faire progresser la recherche computationnelle sur les langues africaines. Nous espérons que notre étude éclairera le développement de meilleurs outils et politiques pour rendre les plateformes de connaissances plus accessibles aux locuteurs de langues à très faibles ressources. Nous discutons en outre de la représentation du langage, de la collecte de données, du développement de corpus parallèles.

## 1 Introduction

Le domaine du traitement du langage naturel (NLP) a fait d'énormes progrès dans l'amélioration des langues à faibles ressources au cours des dernières années. Cependant, de nombreuses langues restent sous-représentées en linguistique computationnelle. C'est le cas du medumba, une langue camerounaise parlée par environ 200.000 personnes dans la partie ouest du pays. Des études ont été menées sur cette langue particulière mais ces études remontent aux années 90, et se concentrent principalement sur ses aspects grammaticaux, structurels et phonologiques (Nganmou, 1991, Tchiegang, 1978, Kachin, 1990). De plus, les chercheurs en TAL ont développé des jeux de données de référence et des corpus parallèles couvrant des familles de langues spécifiques, tels que MasakhaNER (Adelani et al., 2021), le corpus Sawa (De Pauw et al., 2009), MasakhaNEWS (Adelani et al., 2023), WebCrawl African (Vegi et al., 2022), mais sans inclure certaines langues extrêmement peu dotées en ressources telles que le Medumba.

p01-01.png

Figure 1 : Représentation de la langue Medumba

Une langue est considérée comme une langue à faibles ressources par ses ressources linguistiques et ses données limitées, ce qui pose des défis au TALN dans l’apprentissage de modèles linguistiques robustes (Magueresse et al., 2020). En revanche, Joshi et al. (2021) classent les langues en six classes en fonction de la disponibilité de données étiquetées et non étiquetées: (The Left-Behinds (0), (The Scraping-Bys (1), The Hopefuls (2), The Rising Stars (3), The Underdogs (4) et The Winners (5). Sous une forme simplifiée, les langues de classe 0 n'ont ni données étiquetées ni non étiquetées ; les langues de classe 1 à 4 ont des données non étiquetées, mais la quantité de leurs données étiquetées varie de presque inexistante à élevée et, les langues de classe 5 ont à la fois des volumes élevés de données étiquetées et non étiquetées. Cependant, la langue Medumba pourrait appartenir soit à la classe 0, soit à la classe 1, car il est très difficile de trouver des ressources disponibles, soulignant ainsi la nécessité de mener davantage d'investigations sur cette langue en particulier.

Cette étude explore les méthodes de construction de ressources de TAL pour la langue Medumba, contribuant à l'objectif plus large d'améliorer la technologie linguistique pour les langues africaines. Nous avons conçu notre analyse pour répondre principalement à la question de recherche: Quels sont les défis et les limites de la collecte et de l'annotation d'une langue extrêmement faible en ressources?. Pour répondre à cette question, nous avons créé un corpus parallèle français-Medumba composé de 2050 phrases traduites par un linguiste professionnel.

"Notre étude révèle un écart important dans la catégorisation entre la langue source (français) et la langue cible (Medumba), ce qui rend difficile de trouver des équivalents adéquats en raison de la complexité de la langue. Nous résumons les principales contributions de ce document comme suit :

Nous avons recueilli des phrases françaises de référentiels open-source liés à des contextes africains sur le Web et avons demandé à un linguiste professionnel de les traduire

Nous présentons le contexte linguistique et les méthodologies utilisées pour traduire les phrases

Nous présentons quelques résultats de modèles de référence et discutons de leur performance

Nous soulignons les défis et les limites rencontrés lors de la collecte de données et proposons des solutions pour les surmonter

## 2 Travaux connexes

Dans cette section, nous fournissons un aperçu des études connexes sur les langues à très faibles ressources, en particulier Medumba.

La recherche sur les langues camerounaises a récemment connu une évolution dans le domaine du TALN. Echu (2004) enquête sur le multilinguisme et la politique linguistique depuis la période coloniale du Cameroun, tandis qu'Olson et Meynadier (2015) évaluent l'articulation et la phonologie des trilles bilabiales et des voyelles en Medumba. De plus, une syntaxe des dépendances A´ dans le Bamileke Medumba a été étudiée (Keupdjio, 2020), et plus récemment, Zimmermann et Kouankem (2024) discutent de la réalisation structurelle du focus contrastif dans la langue bantoue des Grassfields Bamileke Medumba, et Kouankem (2022) analyse l'interaction entre la structure syntaxique et le résultat sémantique des constructions à verbes sériels en Medumba. Bien que ces études étudient la langue Medumba, ils sont plus axés sur la syntaxe structurelle et l'aspect sémantique de la langue, sans mettre en évidence les défis de la traduction du texte en Medumba. Dans cette étude, nous étudions les défis de la collecte de ressources dans la medumba en mettant en évidence la méthodologie, les défis et certaines techniques utilisées pour traduire des phrases d'une langue source à la langue Medumba.

p02-01.png

Figure 2 : Arbre généalogique de la langue Medumba.

## 3 Langue Medumba

## 3.1 Contexte

La langue Medumba (mèdu m̂bà) est une langue Bamileke principalement parlée au Cameroun dans le département de Ndé, région Ouest, avec les principaux établissements étant Bangangté, Bangoulap, Bakong, Bahouoc, Bagnoun, Bawouok, Tonga, Bamaha, Bagnoun. Il est également parlé dans le nord-ouest par les Bahouoc dans le district de Bali (plus de détails peuvent être trouvés dans la figure 2). Selon l'Ethnologie, cette langue appartient à la famille des langues nigéro-congolaises, au groupe des Grassfields de l'Est, et au sous-groupe des Bamiléké centraux avec plus de 210.000 locuteurs (htt, 2018). Le Medumba appartient à la zone 9 des langues des Grassfields du Sud, avec le code Alcam [997] (BIKOI, 2018). La langue Medumba possède une variante dialectale appelée nsî ntun̄ parlée à Tonga, Bandounga, Bassamba et dans une partie de Bazou. La variante de référence standard est connue sous le nom de bangangte.

La langue Medumba est régie par un ensemble de règles. En termes de morphologie, le Medumba est monosyllabique, c'est-à-dire que les morphèmes de cette langue sont initialement formés d'une syllabe. Nous pouvons avoir des exemples comme t´α/père, m´α/mère, nkʉǹ/les nouvelles, f´α/travail, nvəǹ/le chef, etc. Nous trouvons également des mots disyllabiques et trisyllabiques tels que : ngəl̀áη/oncles paternels ou tantes, mϵǹntʉǹ/quelqu'un, ngàzìt́ə/l'apprenant, etc. Les morphèmes de la langue Medumba commencent toujours par des consonnes et les tons sont essentiellement marqués sur les voyelles et sur la consonne η. Les voyelles, en revanche, occupent toujours la position médiale et finale dans un mot. Les classes grammaticales de cette langue sont les noms, les prépositions, les adverbes, les adjectifs, les conjonctions, les verbes et les pronoms. Il y a 5 classes nominales, dont 3 classes singulières (classes 1, 3 et 5) et deux classes plurielles (classes 4 et 6). La formation du pluriel se fait selon la classe nominale concernée. En général, le mot (ba) est utilisé comme marqueur de pluriel. Les noms composés s'écrivent comme un seul mot. Syntaxiquement, la phrase en Medumba suit généralement la structure SVO (Sujet-Verbe-Objet). Un ensemble de principes orthographiques régit cette langue. Les principes suivants servent d'exemples :

N'écrivez pas deux fois la même consonne en un mot. Cela signifierait simplement que si au moment de la prononciation, nous percevons un son deux fois, nous remplaçons le premier par un son proche du premier, à moins que le premier son ne soit séparé du second par l'arrêt glottal. Exemple : bϵt̀tə sera écrit bϵd̀tə, sà´

La voyelle /O/ n'est jamais placée avant /g/ et /η/ même si elle est entendue lors de la prononciation d'un mot. Exemple: lɔη sera écrit loη dans ce mot; le graphème o n'est pas lu /ou/ comme son alphabet l'exige, mais il est lu comme /ɔ/

La phonologie du Medumba est composée de 32 lettres dont dix (10) voyelles, 22 consonnes et cinq (5) tons. Les différentes voyelles de la langue Medumba sont / a, e, ∂, ϵ, i, u, 0, α, o, O /. Selon les points d'articulation, le Tableau 1 et le Tableau 2 résument la classification de ses différentes voyelles.

Les voyelles de la langue Medumba peuvent être fermées, semi-fermées, semi-ouvertes ou ouvertes. Parmi ces voyelles, nous avons deux paires de voyelles qui sont représentées différemment dans l'orthographe, mais sont lues de la même manière. Ce sont (i/e et u et o). Le concept d'aspiration est crucial pour distinguer l'écriture de la lecture. Les consonnes sont b, d, c, k, f, s, g, j, h, sh, gh, l, m, n, v, z, y, η, ny, ', w et ts. De plus, Kouankem (2012) résume ces lettres selon leur lieu d'articulation comme suit, les tons ponctuels trouvés dans la langue Medumba sont le ton haut, le ton bas et le ton moyen. Les tons modulés sont : le ton descendant et le ton ascendant. Dans l'écriture de cette langue, le ton haut et le ton bas ne sont pas marqués.

p03-01.png

Tableau 1 : voyelles de Medumba

## 3.2 Collecte des données

Nous avons principalement travaillé sur la traduction de 2050 phrases du français vers le Medumba collectées sur le web. Les phrases proviennent de diverses catégories et sont basées sur des contextes africains (par exemple, Un seul projet est réalisé au Cameroun ou dans le cadre de la CEMAC un vaste programme de production d'engrais à la mesure des besoins de notre agriculture); Plus d'exemples peuvent être trouvés dans la figure 3. Cette étude a permis d'identifier les obstacles spécifiques liés à l'absence d'équivalents lexicaux et aux différences de catégorisation linguistique entre le français et le medumba. Pour surmonter ces défis, nous avons adopté une approche méthodique incluant:

Consultation de locuteurs natifs et de documents existants sur le lexique Medumba

Utilisant des techniques de traduction telles que l'explication et l'adaptation

Création lexicale ou néologisme tout en respectant les principes grammaticaux de la langue cible

Validation des traductions avec le comité de développement de la langue Medumba

## 4 Méthodologie

Nous avons mené une étude qualitative basée sur l'analyse des discussions de forums en ligne et de créateurs de contenu africains. Nous avons appliqué l'analyse pour identifier les problèmes et les préoccupations récurrents rencontrés par les contributeurs. Pour améliorer la traduction, nous avons demandé chaque fois que nous étions confrontés à un terme complexe dont la traduction n'était pas immédiatement apparente. Nous avons ainsi vérifié la non-existence du terme lui-même avant de passer à l'adoption d'une technique de traduction spécifique. Pour certains termes, nous nous sommes inspirés de leurs explications en français pour les traduire. En outre, nous nous sommes inspirés du principe consistant à former la catégorie grammaticale à traduire dans la langue cible pour créer un nouveau mot désignant le terme dans la langue source.

p04-01.png

Tableau 2: Medumba consonnes

p04-02.png

Figure 3: Exemples de phrases traduites.

## 4.1 Ensemble de données Medumba

Le jeu de données Medumba est une version traduite de phrases françaises collectées à partir de référentiels open source tels que GitHub, couvrant plusieurs sujets. Après prétraitement, nous utilisons 31 679 tokens pour entraîner nos modèles de référence. Les statistiques des ensembles de données sont présentées au tableau 3. De plus, nous avons divisé le jeu de données en ensembles d'entraînement et de test pour entraîner nos modèles de référence comme le montre la section 4.

## 4.2 Performance des lignes de base

Pour mener nos expériences, nous avons choisi d'affiner des modèles de traduction automatique pré-entraînés personnalisés, puisque notre corpus parallèle inclut le Medumba, une langue non prise en charge par la plupart des modèles existants. Cette approche permet au modèle d'apprendre des motifs de traduction spécifiques au Medumba. Par exemple, nous avons affiné des modèles tels que opus-mt-fr-en, mbart50 et t5-small. Les résultats sont présentés dans le tableau 5.

Comme métriques, nous utilisons:

BLEU (Bilingual Evaluation Understudy) : une métrique qui calcule la précision des n-grammes pour différentes longueurs de n-grammes (généralement de 1 à 4) et combine ces scores en utilisant une moyenne géométrique. Elle intègre également une pénalité de brièveté pour remédier au problème des traductions trop courtes.

COMET (Cross-lingual Optimized Metric for Evaluation of Translation) : Une métrique qui utilise des modèles d’apprentissage automatique pour évaluer les traductions. Contrairement aux métriques traditionnelles, elle ne repose pas uniquement sur des comparaisons de texte au niveau de la surface. Elle évalue les traductions en fonction de la fluidité, de l'adéquation et de la préservation du sens.

TER (Translation Edit Rate) : Une métrique qui calcule le nombre minimum de modifications nécessaires pour transformer une traduction automatique en une des traductions de référence. Le score est normalisé par le nombre total de mots dans la traduction de référence.

Les résultats révèlent que seul le modèle T5-small obtient un score BLEU élevé, tandis que les deux autres modèles affichent des scores COMET plus élevés. Puisque COMET est efficace dans les scénarios nécessitant une compréhension plus approfondie de la qualité de traduction, il est particulièrement utile pour évaluer les traductions où l'exactitude contextuelle et sémantique est plus importante que la correspondance littérale mot à mot — un critère d'évaluation bien aligné avec les caractéristiques de notre jeu de données Medumba. Les autres résultats étaient attendus, compte tenu de la taille limitée de notre ensemble de données.

p05-01.png

Tableau 3 : Nombre de tokens des jeux de données

p05-02.png

Tableau 4: Répartition des ensembles de données

## 5 Défis et Limites

La traduction des 2.050 phrases du français au medumba a été principalement entravée par le manque de termes équivalents adéquats dans la langue cible et les différences de catégorisation entre les deux langues.

## 5.1 Défis liés aux interfaces de plateforme et au support des langues

La langue Medumba utilise l'alphabet latin, qui nécessite des caractères diacritiques complexes, rendant la frappe fastidieuse. Les mises à jour de la plateforme perturbent parfois les méthodes de saisie existantes, causant de la frustration parmi les contributeurs. En outre, nous avons rencontré des difficultés dans la traduction des termes scientifiques et technologiques en raison de l'absence de consensus sur les équivalents en langues locales. Par exemple, des termes comme spammer robots ou traitement de texte ont dû être traduits en utilisant des périphrases en Medumba, tandis que d'autres, tels que JavaScript et centrale thermique, restent intraduisibles en raison de l'absence de concepts correspondants. Il était également impossible de traduire des concepts scientifiques de la physique, tels que les centrales thermiques et les barrages hydroélectriques, car il n'y a pas d'équivalents ou de réalités qui pourraient servir d'inspiration pour une adaptation satisfaisante de ces mots. Certains termes ou expressions juridiques, tels que décret, démocratie, ordre, Commandeur de l'Ordre de la Valeur et État-Major Général, etc., n'ont pas d'équivalents dans la langue medumba et ont été maintenus comme emprunts dans la langue cible. Dans l'ensemble, l'absence d'équivalents directs dans la langue Medumba a conduit à l'utilisation de périphrases et d'emprunts. D'autre part, le manque d'uniformité de l'orthographe complique l'accès à l'information. Le medumba présente une grande variabilité dans l'écriture des mots et de nombreux homophones, ce qui entrave les performances des moteurs de recherche et des correcteurs automatiques. De plus, la différence de catégorisation entre la langue medumba et la langue française a également entravé la traduction de certains concepts spécifiques tels qu'ambassadeur et charge de mission dans deux contextes très différents, mais la langue medumba classe les deux sous le terme générique ngàntùm/envoyé.

p05-03.png

Tableau 5 : Résultats de référence. Les valeurs en caractères gras représentent les notes les plus élevées.

## 5.2 Obstacles financiers et matériels

Le manque d'accès à un internet fiable, aux bibliothèques numériques et aux documents de référence a grandement entravé le travail et engendré des coûts significatifs. De plus, il y a une pénurie de médias en ligne, il y a beaucoup de plateformes africaines créées, mais très peu font la promotion de Medumba. La langue Medumba possède une radio appelée Radio Medumba, cependant elle n'est accessible qu'au niveau du département de Ndé. Ce média sert de canal pour la diffusion de programmes d'apprentissage de la langue Medumba à travers des jeux, des histoires et la popularisation de nouveaux mots créés par le comité de développement de la langue Medumba principalement dans la zone Medumba. Cela implique que l'accessibilité à cette radio est limitée. Compte tenu de cette réalité, nous nous appuyons donc fortement sur notre propre travail de recherche interne.

## 6 Conclusion

Dans cette étude, nous étudions les défis et les limites de la collecte de ressources pour une langue extrêmement faible en ressources: Medumba. Nous présentons le contexte linguistique, la méthodologie utilisée pour traduire des phrases du français au medumba, et mettons particulièrement en évidence les défis rencontrés lors du processus de traduction. Nos résultats révèlent que les différences de catégorisation entre les langues source et cible contribuent à la complexité de la traduction. Pour faire face à ces limitations et faire progresser l'état de l'art dans les langues à faibles ressources, les recherches futures devraient explorer des techniques supplémentaires de collecte de ressources et améliorer les capacités de traduction pour les langues à très faibles ressources.

## Remerciements

Tatiana Moteu Ngoli est financée par le Ministère de la Culture et de la Science de Rhénanie-du-Nord-Westphalie (MKW NRW) dans le cadre du projet SAIL sous le numéro de subvention NW21-059D.

## Notes

1 https://www.ethnologue.com/language/byv/

2 https://github.com/

3 https://huggingface.co/Helsinki-NLP/opus-mt-fr-en

4 https://huggingface.co/sarubi/mbart-50

5 https://huggingface.co/google/flan-t5-small

6 https://www.languagesafrica.com

7 https://github.com/masakhane-io/lafand-mt

8 https://github.com/masakhane-io/masakhane-mt

## Références

2018. Issue information. IPPR Progressive Review, 25(2):107–107.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages. Preprint, arXiv:2304.09972.

Charles BIKOI. 2018. BINAM BIKOI Ch.- (dir.)- Atlas linguistique du Cameroun, 2012, Yaoundé, éd. Cerdotola, 399 p.

Guy De Pauw, Peter Waiganjo Wagacha, and Gilles-Maurice de Schryver. 2009. The SAWA corpus: A parallel corpus English - Swahili. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 9–16, Athens, Greece. Association for Computational Linguistics.

George Echu. 2004. The language question in cameroon. Linguistik online, 18.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2021. The state and fate of linguistic diversity and inclusion in the nlp world. Preprint, arXiv:2004.09095.

Brigitte Kachin. 1990. The phonological adaptation of English loan words in Medumba.

Hermann Sidoine Keupdjio. 2020. The syntax of A’-dependencies in Bamileke Medumba. Ph.D. thesis, Universitu of British Columbia.

Constantine Kouankem. 2012. The syntax of the medumba determiner phrase. Yaounde: University of Yaounde I dissertation.

Constantine Kouankem. 2022. Issues on serial verb constructions in medumba. Language in Africa.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Alise Nganmou. 1991. Modalités verbales: Temps, Aspect et Mode en Mdūmba. Ph.D. thesis, Université de Yaoundé I.

Kenneth Olson and Yohann Meynadier. 2015. On medumba bilabial trills and vowels.

Luc Tchiegang. 1978. Bangangté-deutschkonversationsbuch. Thesis, Saarbrücken: Universität des Saarlandes.

Pavanpankaj Vegi, Sivabhavani J, Biswajit Paul, Abhinav Mishra, Prashant Banjare, Prasanna K R, and Chitra Viswanathan. 2022. WebCrawl African : A multilingual parallel corpora for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 1076–1089, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Malte Zimmermann and Constantine Kouankem. 2024. Focus fronting in a language with in situ marking: The case of mdmbà. Languages, 9(4).
