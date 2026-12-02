> Machine translation (fr) of "Towards a parallel corpus of Portuguese and the Bantu language Emakhuwa of Mozambique" by Felermino D. M. A. Ali, Andrew Caines, Jaimito L. A. Malavi, https://arxiv.org/abs/2104.05753, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Vers un corpus parallèle du portugais et de la langue bantoue Emakhuwa du Mozambique

Felermino D. M. A. Ali, Andrew Caines, Jaimito L. A. Malavi

**Affiliations**  
Felermino D. M. A. Ali1, Andrew Caines2, Jaimito L. A. Malavi1  
1Department of Computer Engineering, Lurio University, Mozambique  
2Computer Laboratory, University of Cambridge, United Kingdom  
,  


## Résumé

Une avancée majeure dans les performances des modèles de traduction automatique a été rendue possible en partie grâce à la disponibilité de grands corpus parallèles. Mais pour la plupart des langues du monde, l'existence de tels corpus est rare. L'Emakhuwa, une langue parlée au Mozambique, est comme la plupart des langues africaines une langue peu dotée en ressources en termes de TALN. Elle manque à la fois de ressources informatiques et linguistiques et, à notre connaissance, peu de corpus parallèles incluant l'Emakhuwa existent déjà. Dans cet article, nous décrivons la création du corpus parallèle Emakhuwa-Portugais, qui est une collection de textes du site web des Témoins de Jéhovah et de diverses autres sources, y compris le site web African Story Book, la Déclaration universelle des droits de l'homme et des documents juridiques mozambicains. Le jeu de données contient 47 415 paires de phrases, représentant 699 976 jetons de mots en Emakhuwa et 877 595 jetons de mots en portugais. Après des processus de normalisation qui restent à compléter, le corpus sera mis à disposition gratuitement pour un usage de recherche.

## 1 Introduction

La traduction automatique (TA) est le processus par lequel des modèles informatiques sont entraînés pour transformer un texte dans une langue source en un texte dans une langue cible, et est une technologie qui a connu ces dernières années de grandes améliorations en termes de performance grâce au développement de la traduction automatique par réseaux de neurones (NMT) (Kalchbrenner et Blunsom, 2013; Sutskever et al., 2014; Bahdanau et al., 2015). NMT dépend généralement de l'apprentissage automatique supervisé à partir de grands corpus parallèles de textes dans la paire de langues source et cible. La création de tels corpus dépend généralement d'une motivation extrinsèque pour l'existence de textes parallèles abondants : par exemple, l'activité gouvernementale dans des contextes multilingues tels que les Parlements européen et canadien. Dans le contexte de la NMT, ce fait a conduit à une situation dichotomique entre paires de langues bien dotées et paires de langues peu dotées. Pour la communauté académique, l'anglais-allemand ou l'anglais-français sont des paires de langues de traduction à hautes ressources prototypiques, tandis que la plupart des autres paires de langues sont à faibles ressources en comparaison.

Nous présentons un corpus pour une paire de langues à faibles ressources: le portugais et l'emakhuwa (ou 'Makhuwa' ou 'Makua'), les langues officielles et les plus parlées du Mozambique, respectivement. L'emakhuwa est parlé dans toutes les provinces du nord du Mozambique, à savoir Niassa, Cabo Delgado et Nampula et également dans Zambezia dans le centre-nord du Mozambique. On estime qu'environ 25% de la population du pays, qui compte 30 millions d'habitants, utilise quotidiennement la langue comme alternative au portugais (de Paula et Duarte, 2016). L'emakhuwa est également parlé dans certains pays voisins au nord du Mozambique – à savoir la Tanzanie et le Malawi (Ngunga, 2012) – mais les populations de locuteurs dans ces pays sont relativement faibles.

Il existe 8 variantes d'Emakhuwa (Ngunga et Faquir, 2012): Elomwe (code ISO-639: ngl), Esankaci, Esaaka (code ISO-639: xsq), Echirima (code ISO-639: mhm), Emareveni (code ISO-639: xmc), Emeeto (code ISO-639: mgh), Enahara et Central (code ISO-639: ISO-639). Les variantes sont réparties dans différents districts du nord et du centre du Mozambique (voir la figure 1) et diffèrent légèrement en termes d’accents et de lexiques.

Comme de nombreuses langues parlées sur le continent africain, l'Emakhuwa dispose de ressources limitées pour la linguistique informatique par rapport à l'anglais, au français, au portugais, etc. Nous collectons donc un jeu de données pour le TA où des textes en portugais sont appariés avec des traductions en Emakhuwa. Les 47 415 paires de phrases que nous avons collectées contiennent 699 976 jetons de mots en Emakhuwa et 877 595 jetons de mots en portugais. Le corpus sera mis à disposition pour un usage de recherche lorsque la normalisation finale et la collecte de données seront terminées. En outre, nous chercherons de nouvelles sources de données et continuerons à élargir le corpus.

p02-01.png

Figure 1 : Distribution géographique des variantes de l'Emakhuwa au Mozambique (Ngunga et Faquir, 2012).

## 2 Travaux connexes

En général, les langues africaines ont été relativement peu explorées par la communauté de recherche en TALN. Cependant, récemment, cette situation semble s'améliorer alors que davantage de données sont mises à disposition pour un usage de recherche, y compris pour le travail de traduction. OPUS (Tiedemann, 2012), le corpus 1000Langs extrait des corpus bibliques (Asgari et Schütze, 2017), et le projet JW300 (Agić et Vulić, 2019) sont des exemples de cette tendance, car ils ont mis à disposition des corpus parallèles de plus de 300 langues, y compris l'Emakhuwa-Portugais. Le projet Crúbadán a également utilisé les ressources des Témoins de Jéhovah pour créer un corpus d'Emakhuwa. Cependant, le corpus est monolingue et relativement petit, avec environ 44 071 jetons extraits de 4 documents.

Le projet Masakhane travaille principalement sur la TA à faibles ressources pour les langues africaines, et est une excellente source de corpus parallèles de langues africaines (Nekoto et al., 2020). Actuellement, ils ont une communauté en ligne en croissance de chercheurs qui collaborent, contribuent et partagent les avancées en TAL pour les langues africaines. Ils disposent d'un dépôt ouvert pour partager des données ainsi que du code et des outils pour construire et faciliter la recherche en TAL pour les langues africaines. Néanmoins, la langue Emakhuwa n’a pas encore été explorée par la communauté.

## 3 Données

L'ensemble de données contient des phrases parallèles portugais-Emakhuwa, collectées à partir de l'exploration du site Web des Témoins de Jéhovah (JW) et du site Web African Story Book. African Story Book contient 17 courtes histoires en Emakhuwa avec des traductions portugaises. Le site web des Témoins de Jéhovah contient le périodique La Tour de Garde — édition d'étude ainsi que La Tour de Garde et Awaque ! de 2016 à 2021. Contient également 27 livres du Nouveau Testament de la Bible.

Le corpus contient également du texte provenant de diverses sources institutionnelles. Ceux-ci ont été numérisés en effectuant la reconnaissance optique de caractères (OCR) sur un ensemble de fichiers PDF du Centro Catequético Paulo VI (Centre catéchétique Paul VI), de la Déclaration universelle des droits de l'homme et du droit foncier mozambicain. La majorité des textes proviennent du Centro Catequético Paulo VI qui a publié une série de trois livres de catéchisme: Yesu Mopoli Ahu - Jesus Nosso Salvador ('Jésus notre Sauveur'). Ces livres, en plus d'être religieux, abordent également une grande variété de sujets.

p03-01.png

Tableau 1: Exemples du corpus parallèle portugais-Emakhuwa, avec traduction en anglais.

L'ensemble de données contient uniquement des textes écrits dans la variante centrale de l'emakhuwa, car cette variante a relativement plus de ressources que les autres. Les phrases proviennent de 125 paires de documents au total, et s’élèvent à 699 976 jetons de mots d’Emakhuwa. Le tableau 1 montre des exemples tirés de l'ensemble de données, avec des phrases parallèles en portugais et en Emakhuwa et des gloses en anglais.

Le traitement de l'OCR obtenu à partir de ces documents impliquait la suppression de certaines incohérences. Par exemple, la lettre "" a été reconnue à tort comme "T", et la lettre "" a été reconnue comme "6", pour ne donner que deux exemples d'erreurs OCR. Le traitement impliquait également de diviser les phrases plus longues en phrases plus courtes et concises ainsi que de rejeter les phrases mal reconnues. Puis a suivi l'alignement des phrases portugaises et Emakhuwa qui a été effectué manuellement. Un traitement supplémentaire doit être effectué, car il apparaît que les normes d'orthographe varient entre les sources de données. Par exemple, il existe certains conflits lexicaux dans le corpus, en particulier concernant l'utilisation des lettres "j" et "c" ainsi que du suffixe ou infixe "erya". Les textes JW ont tendance à utiliser la lettre "cerya", tandis que d'autres utilisent "jerya". Ainsi, par exemple, le mot anglais « begin » serait écrit comme « opacerya » dans les textes JW, alors que dans d'autres ressources, il serait écrit comme « opajerya ». Un autre exemple est le mot anglais "kiss" : sa traduction en Emakhuwa dans African Story Book est "epeeco", tandis que dans d'autres ressources il est traduit par "epexo".

p03-02.png

Tableau 2 : Effectifs du jeu de données où : JW = Témoins de Jéhovah, CCA = Centro Catequético Paulo VI, ASB = African Book Story, LL = Loi foncière du Mozambique, HR = Déclaration universelle des droits de l'homme ; PT = portugais, VMW = Emakhuwa.

L’emprunt de mots est une autre question à prendre en compte, puisque l’emakhuwa emprunte beaucoup de mots au portugais, mais sans consensus sur les conventions d’orthographe. Par exemple, prenons le mot "bible" qui en portugais est "bíblia". En Emakhuwa il est parfois écrit comme "biblia" et d'autres fois écrit comme "biibiliya". Cette incohérence existe également au sein des ressources linguistiques de l'emakhuwa elles-mêmes, car les normes alphabétiques et orthographiques ont connu plusieurs révisions – la dernière en 2012 (Ngunga et Faquir, 2012). Par conséquent, un traitement futur est nécessaire pour normaliser les standards de mots dans l'ensemble de données. Le corpus sera disponible pour un usage de recherche, et des mises à jour pourront être obtenues à partir de notre site web de projet. Le tableau 2 résume le corpus en termes de phrases et le nombre de jetons provenant de chaque source de données.

p04-01.png

Tableau 3: scores BLEU pour les modèles Emakhuwa-Portugais et Portugais-Emakhuwa NMT.

## 4 Modèle de traduction de base

Nous entraînons un modèle NMT initial avec la configuration par défaut d'OpenNMT, qui consiste en une LSTM à 2 couches avec 500 unités cachées sur l'encodeur et le décodeur (Klein et al., 2017). Les phrases du corpus sont attribuées aléatoirement aux ensembles d'entraînement et de test selon un ratio de 9:1. Ces séparations de données seront publiées avec le corpus afin que d'autres puissent comparer les performances de leurs modèles par rapport à celui-ci. Nous évaluons avec BLEU (Papineni et al., 2002) comme indiqué dans le tableau 3. Cela présente un niveau de performance de base à améliorer dans les travaux futurs.

## 5 Conclusion

Dans cet article, nous décrivons la création d'un nouveau corpus parallèle d'Emakhuwa et de Portugais. La préparation du corpus est en cours car les textes nécessitent plus de traitement et de normalisation, mais il sera mis gratuitement à disposition pour la recherche, très probablement pour la traduction automatique. Actuellement, l'ensemble de données est composé principalement de contenu religieux et juridique, mais à l'avenir, notre objectif est de diversifier la gamme de sources et de sujets couverts. Cela est important afin que les modèles de traduction portugais-Emakhuwa fonctionnent bien dans divers domaines.

## Remerciements

Les auteurs tiennent à remercier le Centro Catequético Paulo VI pour leur avoir permis d’utiliser leur matériel à des fins de recherche. Le deuxième auteur est soutenu par Research England via le University of Cambridge Global Challenges Research Fund. Il souhaite remercier Paula Buttery, Tanya Hall, Carol Nightingale & Sara Serradas Duarte pour leur aide et leurs conseils.

## Notes

1 placeholder.com

2 http://crubadan.org/languages/vmw

3 https://github.com/masakhane-io/masakhane-mt

4 https://www.jw.org

5 https://www.africanstorybook.org

6 placeholder.com

7 https://github.com/OpenNMT/OpenNMT-py/blob/master/docs/source/quickstart.md

## Références

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Ehsaneddin Asgari and Hinrich Schütze. 2017. Past, present, future: A computational investigation of the typology of tense in 1000 languages. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In Proceedings of the International Conference on Learning Representations (ICLR).

Nal Kalchbrenner and Phil Blunsom. 2013. Recurrent continuous translation models. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing (EMNLP).

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander Rush. 2017. OpenNMT: Open-source toolkit for neural machine translation. In Proceedings of ACL 2017, System Demonstrations.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

Armindo Ngunga. 2012. Interferências de línguas moçambicanas em português falado em moçambique. Revista Científica Da Universidade Eduardo Mondlane, Série: Letras e Ciências Sociais, 1:7–20.

Armindo Ngunga and Osvaldo Faquir. 2012. Padronização da Ortografia de Línguas Moçambicanas: Relatório do III Seminário. Colecção As Nossas Línguas III. Maputo: CEA.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics.

Ronaldo Rodrigues de Paula and Fábio Bonfim Duarte. 2016. Diversidade linguística em moçambique. In Kadila: culturas e ambientes - Diálogos Brasil-Angola. São Paulo: Bluche.

Ilya Sutskever, Oriol Vinyals, and Quoc V. Le. 2014. Sequence to sequence learning with neural networks. In Proceedings of the 27th International Conference on Neural Information Processing Systems (NeurIPS).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in opus. In Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12).
