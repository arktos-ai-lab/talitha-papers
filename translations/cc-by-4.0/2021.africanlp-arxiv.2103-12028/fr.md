> Machine translation (fr) of "Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets" by Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, Mofetoluwa Adeyemi, https://arxiv.org/abs/2103.12028, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## La qualité en un coup d’œil : un audit des ensembles de données multilingues explorés sur le Web

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, Mofetoluwa Adeyemi

**Affiliations**  
Julia Kreutzera,b, Isaac Caswella, Lisa Wanga, Ahsan Wahabc, Daan van Escha,  
Nasanbayar Ulzii-Orshikhd, Allahsera Tapob,e, Nishant Subramanib,δ, Artem Sokolova,  
Claytone Sikasoteb,g, Monang Setyawanh, Supheakmungkol Sarinh,  
Sokhar Sambb,i, Benoît Sagotj, Clara Riveraa, Annette Riosk, Isabel Papadimitrioul,  
Salomey Oseib,m, Pedro Ortiz Suarezj,n, Iroro Orifeb,o, Kelechi Oguejib,p,  
Andre Niyongabo Rubungob,q, Toan Q. Nguyenr, Mathias Müllerk, André Müllerk,  
Shamsuddeen Hassan Muhammadb,s, Nanda Muhammadh, Ayanda Mnyakenih,  
Jamshidbek Mirzakhalovc,t, Tapiwanashe Matangirah, Colin Leongb, Nze Lawsonh,  
Sneha Kuduguntaa, Yacine Jerniteb,u, Mathias Jennyk, Orhan Firata,c,  
Bonaventure F. P. Dossoub,v, Sakhile Dlaminih, Nisansa de Silvaw, Sakine Çabuk Ballık,  
Stella Bidermanx, Alessia Battistik, Ahmed Baruwab,y, Ankur Bapnaa,  
Pallavi Baljekara, Israel Abebe Azimeb,i, Ayodele Awokoyab,z, Duygu Atamanc,k,  
Orevaoghene Ahiab,α, Oghenefego Ahiah, Sweta Agrawalβ, Mofetoluwa Adeyemib,γ,  
aGoogle Research, bMasakhane NLP, cTurkic Interlingua, dHaverford College,  
eRobotsMali, fIntel Labs, gUniversity of Zambia, hGoogle, iAIMS-AMMI,  
jInria, kUniversity of Zurich, lStanford University,  
mKwame Nkrumah University of Science and Technology,  
nSorbonne Université, oNiger-Volta LTI, pUniversity of Waterloo  
qUniversity of Electronic Science and Technology of China, rUniversity of Notre Dame,  
sBayero University Kano, tUniversity of South Florida, uHugging Face,  
vJacobs University Bremen, wUniversity of Moratuwa, xEleutherAI,  
yObafemi Awolowo University, zUniversity of Ibadan, αInstadeep,  
βUniversity of Maryland, γDefence Space Administration Abuja,  
δAllen Institute for Artificial Intelligence

## Résumé

Avec le succès du pré-entraînement à grande échelle et de la modélisation multilingue en traitement automatique des langues (TAL), ces dernières années ont vu une prolifération de grands jeux de données textuelles exploitées sur le Web couvrant des centaines de langues. Nous vérifions manuellement la qualité de 205 corpus spécifiques à la langue publiés avec cinq ensembles de données publics majeurs (CCAligned, ParaCrawl, WikiMatrix, OSCAR, mC4). Les corpus des langues moins dotées présentent des problèmes systématiques : au moins 15 corpus n'ont pas de texte utilisable, et une fraction significative contient moins de 50 % de phrases de qualité acceptable. En outre, beaucoup sont mal étiquetés ou utilisent des codes linguistiques non standard / ambigus. Nous démontrons que ces problèmes sont faciles à détecter même pour les locuteurs non compétents, et complétons l'audit humain par des analyses automatiques. Enfin, nous recommandons des techniques pour évaluer et améliorer les corpus multilingues et discutons des risques potentiels liés à la publication de données de faible qualité.

## 1 Introduction

L’accès aux ensembles de données multilingues pour la recherche en TALN s’est considérablement amélioré au cours des dernières années. Une variété de collections dérivées du web pour des centaines de langues est disponible pour quiconque souhaite les télécharger, comme ParaCrawl (Esplà et al., 2019; Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021) CCAligned (El-Kishky et al., 2020), OSCAR (Ortiz Suárez et al., 2019; Ortiz Suárez et al., 2020), et plusieurs autres. Ceux-ci ont à leur tour permis une variété de modèles hautement multilingues, comme mT5 (Xue et al., 2021), M2M-100 (Fan et al., 2020), M4 (Arivazhagan et al., 2019).

La gestion de tels ensembles de données repose sur les sites Web donnant des indices sur la langue de leur contenu (par exemple, un identifiant de langue dans l'URL) et sur la classification automatique des langues (LangID). On sait généralement que ces ensembles de données automatiquement explorés et filtrés ont tendance à avoir une qualité globale inférieure à celle des collections sélectionnées à la main (Koehn et al., 2020), mais leur qualité est rarement mesurée directement et est plutôt jugée par les améliorations qu’ils apportent aux applications en aval (Schwenk et al., 2021).

La construction de technologies NLP avec des ensembles de données crawlées automatiquement est prometteuse. C'est particulièrement vrai pour les langues peu dotées en ressources, car la rareté des données est l'un des principaux goulots d'étranglement pour les approches d'apprentissage profond. Cependant, il y a un problème: il existe très peu de recherches sur l'évaluation des collections de données et des outils de crawling et de filtrage automatiques pour les langues à faibles ressources. En conséquence, bien que de nombreuses langues à faibles ressources soient couvertes par les dernières versions multilingues des données d'exploration, leur qualité et donc leur facilité d'utilisation sont inconnues.

Pour éclairer la qualité des crawls de données pour les langues les moins riches en ressources, nous effectuons un audit manuel des données pour 230 sous-ensembles par langue de cinq grands ensembles de données multilingues crawlés: CCAligned (El-Kishky et al., 2020), ParaCrawl (Esplà et al., 2019; Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021), OSCAR (Ortiz Suárez et al., 2019; Ortiz Suárez et al., 2020) et mC4 (Xue et al., 2021). Nous proposons des solutions pour un audit de données efficace et à faible effort (section 4), y compris une taxonomie des erreurs. Notre analyse quantitative révèle des quantités étonnamment faibles de données valides dans la langue visée, et identifie des problèmes systématiques dans les jeux de données et les langues. De plus, nous constatons qu'un grand nombre d'ensembles de données est étiqueté avec des codes de langue non transparents ou incorrects (Section 5). Cela nous amène à réfléchir sur le potentiel préjudice des publications de données de faible qualité pour les langues peu dotées en ressources (Section 6), et à fournir un ensemble de recommandations pour les futures publications de données multilingues (Section 7).

## 2 Travaux connexes

Les corpus collectés par les robots d'indexation sont connus pour être bruyants (Junczys-Dowmunt, 2019; Luccioni et Viviano, 2021). Dans des contextes hautement multilingues, des travaux antérieurs ont révélé que les collectes de données sur le web de langues moins dotées en ressources présentent de sérieux problèmes, notamment au niveau de l'identification de la langue (LangID) par segment (Caswell et al., 2020). Le nettoyage et le filtrage des web-crawls peuvent stimuler la modélisation générale du langage (Gao et al., 2020; Brown et al., 2020; Raffel et al., 2020) et la performance des tâches en aval (Moore et Lewis, 2010; Rarrick et al., 2011; Xu et Koehn, 2017; Khayrallah et Koehn, 2018; Brown et al., 2020).

Au fur et à mesure que l’ampleur de la recherche en ML augmente, il devient de plus en plus difficile de valider les ensembles de données automatiquement collectés et organisés (Biderman et Scheirer, 2020; Birhane et Prabhu, 2021; Bender et al., 2021). Plusieurs travaux se sont concentrés sur l'avancement des méthodologies et des meilleures pratiques pour relever ces défis. Bender et Friedman (2018) ont introduit les déclarations de données, un cadre documentaire pour les ensembles de données NLP qui vise à fournir une barre minimale universelle pour la description des ensembles de données. Des travaux similaires ont été réalisés pour systématiser la documentation dans d'autres domaines de la science des données et de l'apprentissage automatique, y compris des travaux se concentrant sur les actualités en ligne (Kevin et al., 2018), l'éthique des données (Sun et al., 2019), et l'exploration des données (Holland et al., 2018), ainsi que des travaux généralistes tels que Gebru et al. (2018). La qualité des données est également implicitement documentée par les succès des méthodes de filtrage. Il existe une vaste littérature sur le filtrage des données pour diverses tâches de NLP, par exemple Axelrod et al. (2011); Moore et Lewis (2010); Rarrick et al. (2011); Wang et al. (2018); Kamholz et al. (2014); Junczys-Dowmunt (2018); Caswell et al. (2020).

Le plus proche de notre travail est l'analyse d'un crawl Web hautement multilingue (non disponible publiquement) et de problèmes de qualité liés à LangID par Caswell et al. (2020). Ils effectuent une brève analyse de la qualité d'OSCAR en se concentrant uniquement sur la présence de contenu dans la langue. Dodge et al. (2021) ont automatiquement documenté et analysé le contenu et les sources de C4 (Raffel et al., 2020), l’homologue anglais de mC4, qui a révélé la présence de contenus traduits en machine et de données de référence NLP.

## 3 Corpora multilingues

Le tableau 1 donne un aperçu des corpus d'intérêt dans ce travail. Nous avons sélectionné les corpus pour leur caractère multilingue et l'inclusion de langues peu étudiées en TAL. À l'exception de WikiMatrix et ParaCrawl, tous les corpus sont dérivés de CommonCrawl (CC).

CCAligned (El-Kishky et al., 2020) est un ensemble de données parallèle construit à partir de 68 instantanés CC. Les documents sont alignés s’ils sont dans la même langue selon FastText LangID (Joulin et al., 2016, 2017), et ont la même URL mais pour un code de langue différent. Ces alignements sont affinés avec les embeddings LASER cross-lingues (Artetxe et Schwenk, 2019). Pour les données au niveau des phrases, ils les divisent par des sauts de ligne et les alignent avec LASER, mais n'effectuent aucun autre filtrage. Des annoteurs humains ont évalué la qualité des alignements de documents pour six langues (de, zh, ar, ro, et, my) sélectionnées pour leurs différents scripts et le nombre de documents récupérés, rapportant une précision de plus de 90%. La qualité des phrases parallèles extraites a été évaluée dans une tâche de traduction automatique (TA) sur six langues européennes (da, cr, sl, sk, lt, et) du corpus TED (Qi et al., 2018), où elle a été comparée favorablement aux systèmes construits sur des phrases collectées par moissonnage du Web de WikiMatrix et ParaCrawl v6.

p03-01.png

Tableau 1: Comparaison des corpus parallèles et monolingues extraits de documents Web, y compris leurs tâches d’évaluation en aval. Tous les corpus parallèles sont évalués pour la traduction automatique (BLEU). TED-6: da, cr, sl, sk, lt, et; TED-45: sous-ensemble de 45 langues (Qi et al., 2018); WMT-5: cs, de, fi, lv, ro. POS/DEP-5: étiquetage des parties du discours et analyse des dépendances pour bg, ca, da, fi, id.

Multilingual C4 (mC4) (Xue et al., 2021) est un ensemble de données au niveau des documents utilisé pour l'entraînement du modèle de langage mT5. Il se compose de texte monolingue dans 101 langues et est généré à partir de 71 instantanés CC. Il filtre les pages qui contiennent moins de trois lignes d'au moins 200 caractères et les pages qui contiennent de mauvais mots. Puisqu'il s'agit d'un ensemble de données au niveau du document, nous le divisons par phrase et le dédupliquons avant de l'évaluer. Pour l'identification de la langue, il utilise CLD3 (Botha et al., 2017), un petit réseau de neurones feed-forward qui a été entraîné à détecter 107 langues. Le modèle mT5 pré-entraîné sur mC4 est évalué sur 6 tâches du benchmark XTREME (Hu et al., 2020) couvrant une variété de langues et surpasse les autres modèles de langage multilingues pré-entraînés tels que mBERT (Devlin et al., 2019) et XLM-R (Conneau et al., 2020).

OSCAR (Ortiz Suárez et al., 2019 ; Ortiz Suárez et al., 2020) est un ensemble de corpora monolingues extraits des snapshots CC, plus spécifiquement du format de texte brut WET distribué par CC qui supprime toutes les balises HTML et convertit le texte en UTF-8. Il est dédupliqué et suit l'approche de (Grave et al., 2018) consistant à utiliser FastText LangID (Joulin et al., 2016, 2017) au niveau des lignes. Aucun autre filtrage n'a été appliqué. Pour cinq langues (bg, ca, da, fi, id), OSCAR a été utilisé par ses auteurs originaux pour entraîner des modèles de langage qui ont ensuite été évalués sur le parsing et l'étiquetage POS (Ortiz Suárez et al., 2020). OSCAR a également été utilisé dans des études indépendantes pour entraîner des modèles de langage monolingues ou multilingues (ar, as, bn, de, el, fr, gu, he, hi, kn, ml, mr, nl, or, pa, ro, ta, te) et les évaluer ensuite sur diverses tâches en aval (Antoun et al., 2021; Kakwani et al., 2020; Wilie et al., 2020; Chan et al., 2020; Koutsikakis et al., 2020; Martin et al., 2020; Chriqui et Yahav, 2021; Seker et al., 2021; Delobelle et al., 2020; Dumitrescu et al., 2020; Masala et al., 2020).

ParaCrawl v7.1 est un jeu de données parallèles avec 41 paires de langues principalement alignées avec l'anglais (39 sur 41) et extraites à l'aide de l'outil d'extraction de données parallèles Bitextor (Esplà et al., 2019; Bañón et al., 2020) qui inclut le téléchargement de documents, le prétraitement et la normalisation, l'alignement de documents et de segments, et le filtrage des données bruyantes via Bicleaner. ParaCrawl se concentre sur les langues européennes, mais inclut également 9 paires de langues non européennes à faibles ressources dans la version 7.1. L'alignement des phrases et les choix de filtrage des paires de phrases ont été optimisés pour cinq langues (mt, et, hu, cs, de) en entraînant et en évaluant les modèles de TA sur les phrases parallèles résultantes. Une version antérieure (v5) a montré une amélioration de la qualité de traduction sur les benchmarks WMT pour cs, de, fi, lv, ro.

WikiMatrix (Schwenk et al., 2021) est un ensemble de données public contenant 135M de phrases parallèles dans 1620 paires de langues (85 langues) extraites de Wikipédia. Sur les 135M de phrases parallèles, 34M sont alignées avec l'anglais. Le texte est extrait des pages Wikipédia, divisé en phrases, et les phrases en double sont supprimées. FastText LangID est utilisé avant d'identifier les bitextes avec l'approche de minage basée sur la distance de LASER. Le seuil de marge est optimisé en entraînant et en évaluant des modèles de MT en aval sur quatre benchmarks WMT (de-en, de-fr, cs-de, cs-fr). L'ensemble de données final est utilisé pour entraîner des modèles de traduction qui sont ensuite évalués en mesurant automatiquement la qualité de leurs traductions par rapport aux traductions humaines de conférences TED dans 45 langues, avec la plus haute qualité pour les traductions entre l'anglais et par exemple le pt, l'es, le da, et la plus basse pour le sr, le ja, le mr, le zh_TW. Dans l'audit, nous nous concentrons sur les paires de langues avec l'anglais d'un côté.

## 4 Audit de la qualité des données

Aucun des ensembles de données ci-dessus n'a été évalué pour la qualité au niveau de la phrase (exception: plusieurs langues dans ParaCrawl v3), et les évaluations en aval sont centrées sur une petite fraction des langues à ressources plus élevées. Ceci est insuffisant pour tirer des conclusions sur la qualité des phrases individuelles ou alignées, et sur l'ensemble des langues. De plus, il pourrait exister un biais de publication empêchant la publication de résultats négatifs concernant la qualité moindre de l'un des corpus mentionnés.

Pour combler cette lacune, nous effectuons un audit humain de la qualité des données axé sur les langues les moins dotées et les plus sous-évaluées, mais couvrant également les langues moyennement et bien dotées à des fins de comparaison.

## 4.1 Processus d'audit

Participants Nous avons recruté 51 bénévoles au sein de la communauté du TAL, couvrant environ 70 langues avec des compétences linguistiques avancées. Chaque phrase est annotée par un évaluateur. Pour vérifier notre hypothèse que ces annotations peuvent en grande partie être faites par des locuteurs non natifs, nous faisons répéter un ensemble d'annotations d'experts en langue par un non-expert, et mesurons l'exactitude du non-expert.

Sélection d'échantillons Pour chaque langue dans chaque ensemble de données, nous avons pris un échantillon aléatoire de 100 lignes, qui peuvent aller de mots uniques à de courts paragraphes selon la segmentation. Nous les avons manuellement annotés selon la taxonomie des erreurs décrite ci-dessous. Pour WikiMatrix et CCAligned, nous avons sélectionné les langues jumelées avec l'anglais, et pour ParaCrawl, nous avons également inclus celles jumelées avec l'espagnol (comptés dans le « total » du tableau 3). Nous n'avons pas annoté toutes les langues, mais nous nous sommes concentrés sur celles avec le moins de phrases dans chaque ensemble de données (au moins les 10 plus petites) et les langues pour lesquelles nous avons trouvé des locuteurs compétents. Puisque nous annotons le même nombre maximum de phrases dans toutes les langues choisies, quel que soit leur nombre total de phrases, les échantillons annotés ne sont pas un échantillon impartial de l'ensemble des données.

Stratégies d'étiquetage par des non-experts Bien que de nombreux bénévoles soient familiers avec les langues en question ou parlaient des langues apparentées, dans les cas où aucun locuteur d'une langue pertinente ne pouvait être trouvé, les bénévoles utilisaient des dictionnaires et des recherches sur Internet pour former des suppositions éclairées. Nous abordons ce point plus en détail dans l'annexe C pour souligner à quel point cette évaluation axée sur les ressources limitées peut en réalité être effectuée par des locuteurs non compétents avec un effort relativement faible. En général, nous visons à trouver une limite supérieure à la qualité, nous avons donc encouragé les annoteurs à être indulgents envers les erreurs de traduction lorsque le sens global de la phrase ou de grandes parties de celle-ci est transmis, ou lorsque la majeure partie de la phrase est dans la langue correcte.

Effort L'effort individuel dépendait de la qualité et de la complexité des données et de la connaissance de la ou des langues par l'annotateur, par exemple, il fallait moins de deux minutes à un locuteur natif anglais pour passer par 100 phrases anglaises bien formées (ou de manière similaire pour annoter des langues avec 0% de phrases dans la langue), à deux heures de "travail de détection" pour un contenu bien formé dans les langues pour l'annotateur sans familiarité.

p05-01.png

Tableau 2 : Codes d'annotation pour les données parallèles avec des exemples de paires de phrases. Le code de langue avant chaque phrase indique la langue dans laquelle elle est censée être.

Taxonomie Afin de quantifier les erreurs, nous avons développé une taxonomie simple des erreurs. Les phrases et les paires de phrases ont été annotées selon une rubrique simple avec des classes d'erreurs de Traduction Incorrecte (X, exclue pour les données monolingues), Mauvaise Langue (WL), et Contenu Non Linguistique (NL). Parmi les phrases correctes (C), nous avons en outre marqué les mots ou phrases isolés (CS) et les contenus génériques (CB). En outre, nous avons demandé aux annotateurs de signaler le contenu offensant ou pornographique. Le tableau 2 fournit des exemples pour les données parallèles, et l'annexe B contient les instructions détaillées d'annotation.

## 4.2 Résultats de l'audit humain

Interprétation des résultats Pour chaque langue, nous calculons le pourcentage de chaque étiquette dans les 100 phrases auditées. Ensuite, nous agrégeons les étiquettes à travers les langues avec des poids égaux (macro-moyenne), ou nous les pondérons en fonction de leur présence dans l'ensemble des données (micro-moyenne). Les résultats sont présentés dans le tableau 3. Les statistiques des codes corrects (CC, CB, CS) sont combinées en C. Le nombre de langues, le nombre de phrases par langue et le choix des langues diffèrent selon les ensembles de données, tant dans la version originale que dans la sélection pour notre audit, donc la comparaison des nombres entre les ensembles de données doit être prise avec des pincettes. Puisque les chiffres sont basés sur un petit échantillon de phrases qui ont été partiellement annotées par des non-experts, les statistiques d'erreur ne sont que des estimations approximatives. Notre audit saisit une proportion décente de langues (25–55 %, 2<sup>e</sup> ligne du tableau 3), mais seulement une fraction infime du nombre total de phrases (0,00004–0,002 %). Lorsque nous parlons de langues "peu" et "fortement" dotées, nous faisons référence aux langues ayant une représentation plus petite ou plus grande dans les ensembles de données en question. Lorsque nous rapportons des résultats spécifiques à la langue, nous utilisons les identificateurs de langue d'origine des ensembles de données.

Quels ensembles de données présentent des problèmes de qualité ? Les résultats moyennés par macro montrent que le ratio d'échantillons corrects (C) varie de 24 % à 87 %, avec une grande variance parmi les cinq ensembles de données audités. Des problèmes particulièrement graves ont été trouvés dans CCAligned et WikiMatrix, avec 44 des 65 langues que nous avons vérifiées pour CCAligned contenant moins de 50% de phrases correctes, et 19 des 20 dans WikiMatrix. Au total, 15 des 205 échantillons spécifiques à la langue (7,3 %) ne contenaient pas une seule phrase correcte. Pour les ensembles de données parallèles, nous sommes également intéressés par la quantité de phrases mal alignées/mal traduites (X). Pour WikiMatrix, deux tiers des échantillons audités étaient en moyenne mal alignés. Nous avons remarqué que la structure des phrases était souvent similaire, mais qu'elle décrivait des faits différents (voir le tableau 6). Cela pourrait provenir de la nature des articles sous-jacents de Wikipédia, car ils sont souvent comparables plutôt que parallèles (Schwenk et al., 2021).

p06-01.png

Tableau 3 : Moyennes des annotations au niveau des phrases dans les ensembles de données et les langues sélectionnées. Macro-moyenne : Chaque langue est pondérée de façon égale dans l’agrégation, peu importe sa taille. Micro-moyenne : Chaque étiquette est pondérée en fonction de la fraction de phrases pour cette langue dans le corpus annoté global, c’est-à-dire que les annotations pour les langues les plus représentées sont surpondérées et les annotations pour les langues les moins représentées sont sous-pondérées. Les lignes du bas contiennent le nombre de langues qui ont 0 % de phrases étiquetées C, etc. Notez que ce ne sont pas de vraies attentes puisque les langues auditées n’ont pas été échantillonnées de façon aléatoire.

La figure 1 illustre plus complètement la justesse par corpus, montrant pour chaque ensemble de données quel pourcentage de corpus audités se trouvent sous chaque seuil possible de justesse.

Pourquoi ces problèmes n'ont-ils pas été signalés auparavant ? Les résultats ci-dessus sont des moyennes par langue (c’est-à-dire des macro-moyennes) et donnent donc un poids égal aux langues à faibles ressources et aux langues à ressources élevées. Si nous estimons plutôt la qualité par phrase, c'est-à-dire en réduisant le poids des langues à faibles ressources dans le calcul de la moyenne, les chiffres donnent une image plus optimiste (bloc « micro » dans le tableau 3). Ceci est particulièrement pertinent pour les ensembles de données monolingues, car ils contiennent des audits pour l'anglais, ce qui représente 43% de toutes les phrases dans OSCAR et 36% dans mC4. Pour illustrer l'effet de ce déséquilibre : un échantillon aléatoire de l'ensemble du jeu de données mC4 aura plus de 63 % de chances d'être issu de l'une des 8 plus grandes langues (en, ru, es, de, fr, it, pt, pl, >100M phrases chacune), dont toutes ont une qualité presque parfaite. De manière analogue, l'évaluation et l'ajustement des pipelines de minage web et des corpus résultants dans les applications en aval se sont largement concentrés sur les langues à ressources plus importantes (Section 3), de sorte que la faible qualité des langues sous-représentées pourrait passer inaperçue s'il n'y a pas d'évaluation dédiée, ou si aucun locuteur compétent n'est impliqué dans la curation (∀ et al., 2020).

p06-02.png

Figure 1 : Fraction des langues dans chaque ensemble de données en dessous d'un seuil de qualité donné (pourcentage correct).

p07-01.png

Figure 2 : Pourcentage de phrases marquées comme correctes par rapport au log N de phrases pour toutes les langues vérifiées.

Quelle proportion du contenu est non linguistique ou dans la mauvaise langue ? Le contenu non linguistique est un problème plus fréquent que le contenu en mauvaise langue. Parmi les jeux de données parallèles, CCAligned contient le pourcentage le plus élevé de contenu non linguistique, à 31,42 % en moyenne sur l'ensemble des corpus évalués, ainsi que le pourcentage le plus élevé de contenu en mauvaise langue, à 9,44 %. Parmi les jeux de données monolingues, mC4 contient le ratio le plus élevé à la fois de phrases dans des langues incorrectes (15,98 % en moyenne) et de contenu non linguistique (11,40 % en moyenne), avec 4 des 48 langues auditées ayant plus de 50 % de contenu dans d'autres langues. La faible quantité de langue incorrecte dans ParaCrawl montre les avantages de la sélection des domaines par la quantité de texte dans la langue, mais le jeu de données couvre également le plus petit nombre de langues. Le faible ratio d'échantillons de mauvaise langue dans OSCAR peut refléter le succès du filtrage LangID au niveau des lignes. Ces chiffres montrent que davantage de recherches sur l'identification de la langue (LangID) pourraient améliorer la qualité globale, en particulier en ce qui concerne le contenu non linguistique.

Quelles langues ont été confondues? Les langues qui ont été confondues étaient fréquemment des langues apparentées à ressources élevées. Cependant, il y avait aussi un nombre significatif de cas de "cousin hors modèle", où les langues non supportées par le modèle LangID se sont retrouvées dans une langue semblable. Par exemple, dans mC4, une grande partie du corpus shona (sn, langue bantoue parlée au Zimbabwe et au Mozambique) est en fait du kinyarwanda (rw, langue bantoue parlée principalement au Rwanda et en Ouganda) — et, curieusement, une grande partie du hawaïen (haw, langue polynésienne parlée à Hawaï) est en fait du twi (tw/ak, langue tano centrale parlée principalement au Ghana).

Les langues à faibles ressources ont-elles une qualité inférieure? Les jeux de données pour les langues peu dotées ont tendance à avoir une qualité jugée inférieure par les évaluateurs humains. La corrélation de rang de Spearman entre la qualité (%C) et la taille est positive dans tous les cas. La tendance est la plus forte pour mC4 (r = 0,66), et diminue progressivement pour CCAligned (r = 0,53), WikiMatrix (r = 0,49), ParaCrawl (r = 0,43), et OSCAR (r = 0,37). La figure 2 compare le nombre de phrases pour chaque langue avec la proportion de phrases correctes : toutes les langues disposant de plus de ressources (> 10<sup>6</sup> phrases) n'ont pas une qualité élevée, en particulier pour CCAligned (par exemple, le javanais (en-jv_ID) avec 5 % C, ou le tagalog (en-tl_XX) avec 13 % C). Pour les langues de ressource moyenne (10<sup>4</sup>–10<sup>6</sup> phrases), le tableau est peu concluant, certaines langues ayant une qualité élevée et d'autres une qualité extrêmement faible, même au sein des mêmes jeux de données, par exemple l'ourdou dans CCAligned en-ur_PK a 100 % C contre sa contrepartie romanisée en-ur_PK_rom 0,5 % C. Pour les codes d'erreur individuels, les tendances sont moins nettes (non représentées).

p08-01.png

Tableau 4 : Évaluation par des évaluateurs d'un sous-ensemble d'audits de CCAligned (traduits de l'anglais) mesurée par l'exactitude (Acc-n) des annotations par un locuteur non compétent contre les annotations par des locuteurs compétents.

p08-02.png

Tableau 5 : Évaluation par des évaluateurs d'un sous-ensemble d'audits d'OSCAR mesurée par l'exactitude (Acc-n) des annotations par des locuteurs non compétents contre les annotations par des locuteurs compétents.

Quelles langues ont la qualité la plus basse ? Sur l'ensemble des ensembles de données, nous observons que la qualité est particulièrement mauvaise pour les langues qui sont incluses dans l'écriture romanisée (_rom/_latn), mais qui sont plus couramment écrites dans d'autres scripts, par exemple, l'ourdou (ur), le japonais (ja), l'arabe (ar). Ce ne sont pas des translittérations d'autres systèmes d'écriture, mais ils contiennent principalement du matériel non linguistique ou de mauvaises langues (par exemple, le corpus japonais romanisé dans mC4 (ja_latn) contient de l'espagnol, du français, de l'anglais, du portugais, entre autres). En termes géographiques, la qualité la plus faible est observée pour les langues africaines (Bambara (bm), Fula (ff), Kikongo (kg), Luganda (lg), Lingala (ln), Sotho du Nord (nso), Oromo (om), Shona (sn), Somali (so), Tswana (tn), Wolof (wo)), les langues minoritaires en Europe et au Moyen-Orient qui sont étroitement liées aux langues à ressources plus élevées (azéri (az-IR), frison du Nord (frr), napolitain (nap), silésien (szl), zaza (zza)), les langues chinoises moins parlées partageant une écriture avec le mandarin (Yue (yue), Wu (wuu)), quatre langues austronésiennes majeures (Bikol central (bcl), Chavacano (cbk), javanais (jv), sundanais (su)), et certaines langues d'Asie du Sud, en particulier le cinghalais (si). L'annexe D contient les statistiques détaillées par langue pour tous les corpus.

Quelle est l’incidence des contenus offensants et pornographiques? Dans l'ensemble, les phrases échantillonnées ne contenaient pas une grande quantité de contenus offensants. Cependant, des quantités notables de contenu pornographique (> 10 %) ont été trouvées dans CCAligned pour 11 langues.

Qualité de l'annotation Pour un sous-ensemble de langues auditées de CCAligned et OSCAR, nous mesurons l'exactitude (Acc) des étiquettes attribuées par les locuteurs non compétents par rapport aux étiquettes attribuées par les locuteurs compétents pour toutes les phrases auditées. Cela peut être compris comme une mesure dirigée de l'accord entre annotateurs pour le cas particulier où un évaluateur est un expert et l'autre ne l'est pas. Les résultats pour la granularité variable des étiquettes sont présentés dans les tableaux 4 et 5. Pour n = 6 toutes les classes de la taxonomie ont été distinguées, pour n = 4 les sous-classes de C ont été combinées, et pour n = 2 il s'agit d'une décision binaire entre C et le reste des classes d'erreur. Avec la taxonomie complète à 6 classes (Acc-6), nous trouvons une exactitude moyenne de 0,66 pour les audits de CCAligned, et 0,98 pour les audits d'OSCAR. Avec une taxonomie binaire (Acc-2) distinguant C du reste, l'exactitude augmente encore à 0,79 pour CCAligned. Cela fournit une preuve solide que les annotations de bonne qualité ne sont pas limitées à ceux qui maîtrisent une langue.

Cependant, la baisse significative d'exactitude pour les étiquettes plus fines suggère que notre taxonomie peut être améliorée, surtout pour les phrases parallèles. La taxonomie des erreurs manque d'au moins une catégorie d'erreur, à savoir "correct/in-language but unnatural". De même, la définition de "correct-short" et "correct-boilerplate" n'a pas été comprise de manière égale par tous les annoteurs et le concept de "correct-short" a des problèmes potentiels pour les langues agglutinantes comme le turc. Enfin, il n'était pas clair quoi faire avec les dialectes connexes, par exemple quand une phrase est "presque correcte mais mauvais dialecte" ou quand il n'est pas clair à quel dialecte une phrase appartient. Nous recommandons d'inclure ces catégories pour les audits futurs.

## 4.3 Filtrage automatique

Étant donné la fréquence des annotations WL et NL, il pourrait être tentant d'utiliser des modèles LangID open-source pour post-filtrer les données au niveau de la phrase (ou paire de phrases), comme le fait OSCAR. Malheureusement, cela s'avère poser ses propres problèmes.

Filtrage LangID par n-grammes au niveau des phrases Nous classifions toutes les paires de phrases de CCAligned avec CLD3, un modèle LangID basé sur les n-grammes. En comparant ses prédictions aux étiquettes d'audit, nous évaluons sa qualité sur le sous-ensemble d'échantillons annotés : le classificateur doit détecter les deux langues correctes lorsque la paire est annotée comme C et X, et doit détecter les langues incorrectes dans la paire lorsque WL et NL. Sur cette tâche, le classificateur CLD3 atteint une précision moyenne de seulement 40,6 %.

Filtrage LangID par transformeur au niveau des phrases. Les modèles LangID à n-grammes comme CLD3 ont des problèmes connus. Cependant, Caswell et al. (2020) démontrent que les modèles LangID semi-supervisés basés sur Transformer les surpassent fortement. Nous entraînons un modèle LangID comparable basé sur Transformer et l'appliquons à nos données CCAligned annotées. Nous constatons que le filtrage des corpus bruyants (< 50% corrects) sur LangID pour la source et la cible conduit à des gains de précision médiane, passant de 13,8% pré-filtre à 43,9% post-filtre. Cependant, cela se fait à un coût élevé de 77,5% de perte de rappel. Les plus grands gagnants ont été Lingala, dont la précision passe de 8% à 80%, et Oromo, qui monte de 2% à 33% en langue. Cependant, cela se fait au prix de la perte de 50% des phrases correctes en langue, réduites de 22k phrases à 3k et 1k phrases respectivement, ce qui serait probablement trop petit pour construire des modèles en aval. La morale est que, au moins au stade actuel, il n'y a pas d'approche unique pour le filtrage LangID au niveau de la phrase.

## 5 Mauvais étiquetage des jeux de données

Des représentations standardisées et non ambiguës des codes de langue sont importantes pour l'utilisation et l'échange pratiques des données. La norme utilisée par la plupart des applications académiques et industrielles est BCP-47 (Phillips et Davis, 2005), qui se fonde sur les codes ISO639-2 à deux lettres et les codes ISO639-3 à trois lettres, mais permet également d'ajouter des sous-étiquettes pour les scripts (par exemple, l'hindi en écriture latine: hi-latn) ou les variétés régionales (par exemple, le français parlé au Canada: fr-CA). Il améliorerait la transparence et l'interopérabilité s'il était adopté de manière cohérente, en particulier avec la diversité linguistique croissante dans le TALN.

Nous trouvons une variété d'erreurs et d'incohérences dans l'utilisation des codes de langue, allant de graves erreurs d'étiquetage à de petites transgressions contre les conventions standard. Pour cette analyse, nous incluons également le jeu de données JW300 (Agić et Vulić, 2019), un jeu de données multilingue extrait de jw.org. En résumé, nous trouvons 8 codes non standards dans CCAligned, 3 dans OSCAR, 1 dans mC4, 1 dans WikiMatrix, et 70 dans JW300, pour 83 au total. Cela n'inclut pas les 59 codes affectés par les problèmes de superset. Les détails complets sont donnés en Annexe A.

Codes de langage incohérents Un problème commun est simplement l'utilisation de codes non standard ou inventés. Par exemple, CCAligned n'utilise que des codes à deux lettres, donc lorsque le code BCP-47 pour une langue est à trois lettres, il est soit raccourci (par exemple zza → zz) ou inventé (shn → qa). De même, OSCAR contient des données étiquetées comme als (BCP-47 pour l'albanais Tosk) qui sont en réalité en gsw (alémanique). 22 codes de langue supplémentaires dans JW300 ont des problèmes similaires, y compris 12 codes qui commencent par jw_ mais ne sont pas javanais.

Fausses langues des signes 12 % (48/417) des codes de JW300 portent des codes de langue pour les langues des signes. Au lieu de transcriptions en langue des signes, ce sont des textes dans une autre langue bien dotée, principalement l'anglais ou l'espagnol — par exemple, les données en-zsl (langue des signes zambienne) sont en réalité des données parallèles anglais-anglais (copies), détails dans l'annexe A. Cela a probablement été causé par des vidéos avec interprétation en langue des signes intégrées sur les sites web parcourus.

Superensembles mystérieux Lorsque les jeux de données contiennent des codes de langue qui sont des superensembles d'autres codes de langue, il est difficile de déterminer quelle langue particulière le texte contient. WikiMatrix a le serbe (sr), le croate (hr), le bosniaque (bs) et le serbo-croate (sh) — leur superensemble. La question des codes qui sont des sur-ensembles d'autres est suffisamment courante pour inclure un petit tableau qui leur est dédié (Tableau 7 de l'annexe). Dans certains cas, cela peut ne pas être un problème, comme avec l'arabe, où ar se réfère conventionnellement à l'arabe standard moderne, même si le code englobe techniquement tous les dialectes. Dans de nombreux cas, la nature des données dans le code du superensemble reste un mystère.

Codes dépréciés Enfin, il existe plusieurs codes dépréciés qui sont utilisés : sh dans WikiMatrix, iw dans mC4, sh et eml dans Oscar, et daf dans JW300.

## 6 Risques des données de faible qualité

Faible qualité dans les applications en aval Les corpus textuels d'aujourd'hui sont des éléments de base pour de nombreuses applications en aval du TAL comme les systèmes de questions-réponses et le résumé automatique — par exemple, une approche courante consiste à d'abord entraîner des modèles de traduction sur ces données, puis à traduire automatiquement les données d'entraînement pour les modèles en aval (Conneau et al., 2018). Si les données utilisées pour les systèmes originaux sont défectueuses, la technologie dérivée peut échouer pour ces langues plus tard sans connaître les causes. Ce risque d'effets indésirables en aval nécessite des études futures avec un traitement attentif des effets entrelacés tels que la taille et le domaine des données, les phénomènes spécifiques à la langue, les données d'évaluation et les biais métriques. Pour donner au lecteur un bref aperçu de l'impact de la qualité des données pour l'exemple de la traduction, nous comparons la métrique C% de notre audit avec la qualité de traduction (sentencepiece-BLEU, spBLEU) du modèle de traduction multilingue M2M124 pour 124 langues (Goyal et al., 2021). Il a été entraîné sur WikiMatrix et CCAligned, et sur des données similaires collectées avec les mêmes outils, dont nous nous attendons à ce qu'elles présentent des biais similaires. La qualité de la traduction est évaluée sur le benchmark FloReS, fiable et traduit par des humains (Goyal et al., 2021). Pour les 21 langues présentes à la fois dans l'audit et dans le benchmark FloReS, nous avons trouvé une corrélation positive (Spearman) entre les scores de qualité des données et le spBLEU de ρ = 0.44 (p = 0.041). Ce n'est pas aussi élevé que la corrélation avec la taille des données (ρ = 0,66, p = 0,00078), mais cela aide néanmoins à expliquer la qualité de traduction — la corrélation entre le produit de C% et la taille des données (autrement dit, le nombre total attendu de bonnes phrases dans le jeu de données) est la plus élevée à ce jour, avec une valeur de ρ = 0,73 (p = 0,00013).

Affichage de représentation Étant donné qu'il existe des jeux de données contenant de nombreuses langues peu dotées, la communauté peut ressentir un sentiment de progrès et d'équité croissante, malgré la qualité réelle des ressources pour ces langues. De même, si des jeux de données de faible qualité sont utilisés comme bancs d'essai, ils peuvent exagérer les performances des modèles, donnant l'impression que le TAL à ressources limitées est plus résolu qu'il ne l'est — ou inversement, si les modèles performent mal lorsqu'ils sont entraînés avec de telles données, on peut supposer à tort que la tâche d'apprentissage de modèles pour ces langues est plus difficile qu'elle ne l'est en réalité ou infaisable avec les ressources actuelles. Ces effets pourraient entraîner une redirection des efforts productifs loin de ces tâches et de ces langues.

p10-01.png

Tableau 6: Exemples de données "parallèles" où la traduction a une signification différente de la source, mais la forme semble la même. (Nous avons ajouté des traductions du côté non-anglais.) De telles données peuvent encourager des hallucinations de faux "faits".

Confiance en des "faits" incorrects Nous avons trouvé de nombreuses instances de phrases parallèles qui sont structurellement et sémantiquement similaires, mais qui ne sont pas des traductions factuellement correctes (Tableau 6). Elles peuvent amener les modèles à produire des "traductions" plausibles qui sont factuellement erronées, mais les utilisateurs peuvent toujours leur faire confiance (confiance algorithmique) sans vérifier les informations. De même, le biais d'automatisation (Skitka et al., 1999), qui fait référence aux humains favorisant les décisions prises par des systèmes automatisés par rapport aux décisions prises par des humains, pourrait amplifier les problèmes de traductions inexactes causées par des désalignements.

## 7 Travaux futurs et recommandations

Sur les cinq corpus multilingues évalués, nous avons constamment constaté de graves problèmes de qualité, en particulier dans les langues à faibles ressources. Nous avons évalué des échantillons de 205 langues et avons constaté que 87 d'entre elles contenaient moins de 50 % de données utilisables, dont 15 langues entières à 0 % de contenu dans la langue visée. Nous avons en outre trouvé des problèmes récurrents avec des données mal étiquetées et des codes de langue non standard, en particulier dans le jeu de données JW300, et avons identifié 83 corpus affectés, dont au moins 48 étaient entièrement fallacieux (section 5). Bien qu'il ait pu y avoir des preuves anecdotiques d'une qualité insuffisante pour certains des ensembles de données, la majorité de ces problèmes de qualité n'avaient pas été signalés, ni étudiés en profondeur.

Ces problèmes pourraient passer inaperçus pour les langues qui ne sont pas représentées dans l'évaluation des méthodes de crawling, et causer des préjudices dans les applications en aval (Khayrallah et Koehn, 2018).

Il existe une variété de façons d'améliorer à la fois la facilité et l'exactitude de l'évaluation humaine, ainsi que quelques classes de problèmes que nous avons ignorées dans cet article, comme les dialectes proches. Idéalement, nous aimerions construire une suite standard de métriques automatiques pour les jeux de données, mais davantage de recherches sont nécessaires pour déterminer quelles seraient les métriques appropriées. Un domaine important qui manque à nos analyses est cependant la partie estimée d’un ensemble de données qui a été généré par MT (Rarrick et al., 2011), des systèmes LM, ou des bots/templates, comme par exemple dans l’analyse de C4 (Dodge et al., 2021). Les informations capturées dans le contenu généré par la machine peuvent encore être utiles pour la modélisation, mais peuvent faussement sur-représenter des modèles de génération typiques et introduire des erreurs linguistiques ou des artefacts non naturels.

Nous recommandons donc fortement de consulter des échantillons de tout ensemble de données avant de l'utiliser ou de le rendre public. Comme nous l'avons montré, on n'a pas besoin d'être compétent dans une langue pour voir quand il y a de graves problèmes de qualité, et une analyse rapide de 100 phrases peut être suffisante pour détecter les problèmes majeurs. De plus, l’analyse et l’annotation d’un petit échantillon de données peuvent apporter des informations exploitables sur de nouvelles façons de les filtrer ou de les utiliser.

Si des problèmes de qualité des données sont détectés, une grande variété de techniques peut être explorée, comme le filtrage sur le ratio de longueur, LangID, les listes de mots TF-IDF (Caswell et al., 2020) ou les dictionnaires (Kamholz et al., 2014); aux approches neuronales comme le scoring LM (Axelrod et al., 2011; Moore et Lewis, 2010; Wang et al., 2018). Malheureusement, aucune d'entre elles ne fournit une solution rapide et facile, en particulier pour les langues peu dotées — le nettoyage de données n'est pas une tâche triviale !

Les jeux de données bruités ne sont en aucun cas inutiles, du moins s'ils contiennent un contenu souhaitable. Par conséquent, une alternative au filtrage peut être la documentation (Bender et al., 2021). Cela peut prendre la forme d'un score de qualité par langue et de notes sur les problèmes connus, d'une fiche technique (Gebru et al., 2018) ou d'une étiquette nutritionnelle (Holland et al., 2018). Cependant, nous suggérons aux chercheurs de ne pas publier de corpus avec un contenu linguistique proche de zéro, car cela pourrait donner l’impression erronée de ressources utilisables.

Enfin, nous encourageons la communauté à continuer de mener des évaluations et des audits des jeux de données publics — similaires aux articles de comparaison de systèmes.

## Remerciements

Nous aimerions remercier les rédacteurs et les évaluateurs de TACL, ainsi que les évaluateurs d’AfricaNLP et de Google qui nous ont aidés à façonner cet article. En outre, nous sommes reconnaissants à Ahmed El-Kishky pour son soutien et son aide avec les statistiques de taille CCAligned et WikiMatrix.

## Notes

1 Les annotations sont disponibles pour téléchargement (dernière consultation: 12 Oct 2021). https://storage.googleapis.com/huggingface-nlp/datasets/masakhane_audit_annotations/masakhane_language_audit.zip

2 http://commoncrawl.org/

3 https://github.com/LDNOOBW/

4 https://github.com/google/cld3/

5 https://fasttext.cc/docs/en/language-identification.html

6 https://github.com/bitextor/bicleaner

7 Ce nombre étonnamment élevé s’explique en partie par le fait qu’il existe de nombreuses langues étroitement apparentées, par exemple une personne peut être suffisamment compétente pour évaluer plusieurs langues slaves ou turques différentes même si une seule est sa langue maternelle.

8 Certaines langues avaient moins de 100 phrases.

9 Ceci est le résultat du code de langue utilisé par la Wikipédia alémanique et affecte tout corpus ou outil qui utilise les données de Wikipédia sans les corriger, comme fastText. https://en.wikipedia.org/wiki/Alemannic_Wikipedia

10 Kudos à Rebecca Knowles pour cette explication.

11 https://iso639-3.sil.org/code/hbs

12 Pour la traduction à partir de l'anglais, les scores BLEU sont moins comparables mais la tendance se maintient néanmoins, avec des valeurs de (ρ = 0,32, p = 0,14), (ρ = 0,74, p = 0,000078), et (ρ = 0,80, p = 0,0000087) respectivement.

13 Le site web jw.org semble utiliser maintenant des extensions BCP-47 correctes, et l'entrée d'un code tel que "jw_dmr" redirige vers "naq_x_dmr".

## Références

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2021. AraELECTRA: Pre-training text discriminators for Arabic language understanding. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 191–195, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George F. Foster, Colin Cherry, Wolfgang Macherey, Zhifeng Chen, and Yonghui Wu. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the Association for Computational Linguistics, 7:597–610.

Amittai Axelrod, Xiaodong He, and Jianfeng Gao. 2011. Domain adaptation via pseudo in-domain data selection. In Proceedings of the 2011 Conference on Empirical Methods in Natural Language Processing, pages 355–362, Edinburgh, Scotland, UK. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-

Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Emily M. Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. Transactions of the Association for Computational Linguistics, 6:587–604.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623, New York, NY, USA. Association for Computing Machinery.

Stella Biderman and Walter J Scheirer. 2020. Pitfalls in machine learning research: Reexamining the development cycle. arXiv preprint arXiv:2011.02832.

Abeba Birhane and Vinay Uday Prabhu. 2021. Large image datasets: A pyrrhic win for computer vision? In 2021 IEEE Winter Conference on Applications of Computer Vision (WACV), pages 1536–1546.

Jan A. Botha, Emily Pitler, Ji Ma, Anton Bakalov, Alex Salcianu, David Weiss, Ryan McDonald, and Slav Petrov. 2017. Natural language processing with small feed-forward networks. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2879–2885, Copenhagen, Denmark. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess,

Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Branden Chan, Stefan Schweter, and Timo Möller. 2020. German's next language model. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6788–6796, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Avihay Chriqui and Inbal Yahav. 2021. HeBERT & HebEMO: a Hebrew BERT Model and a Tool for Polarity Analysis and Emotion Recognition. arXiv preprint arXiv:2102.01909.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Alexis Conneau, Ruty Rinott, Guillaume Lample, Adina Williams, Samuel Bowman, Holger Schwenk, and Veselin Stoyanov. 2018. XNLI: Evaluating cross-lingual sentence representations. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2475–2485, Brussels, Belgium. Association for Computational Linguistics.

Pieter Delobelle, Thomas Winters, and Bettina Berendt. 2020. RobBERT: a Dutch RoBERTa-based Language Model. In Findings of the Association for Computational Linguistics:

EMNLP 2020, pages 3255–3265, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Jesse Dodge, Maarten Sap, Ana Marasovic, William Agnew, Gabriel Ilharco, Dirk Groeneveld, and Matt Gardner. 2021. Documenting the english colossal clean crawled corpus. arXiv preprint arXiv:2104.08758.

Stefan Dumitrescu, Andrei-Marius Avram, and Sampo Pyysalo. 2020. The birth of Romanian BERT. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4324–4328, Online. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

Miquel Esplà, Mikel Forcada, Gema Ramírez-Sánchez, and Hieu Hoang. 2019. ParaCrawl: Web-scale parallel corpora for the languages of the EU. In Proceedings of Machine Translation Summit XVII: Translator, Project and User Tracks, pages 118–119, Dublin, Ireland. European Association for Machine Translation.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. arXiv preprint arXiv:2010.11125.

∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, et al. 2020. The pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. arXiv preprint arXiv:1803.09010.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2021. The FLORES-101 evaluation benchmark for low-resource and multilingual machine translation. arXiv preprint arXiv:2106.03193.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Sarah Holland, Ahmed Hosny, Sarah Newman, Joshua Joseph, and Kasia Chmielinski. 2018. The dataset nutrition label: A framework to drive higher data quality standards. arXiv preprint arXiv:1805.03677.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In Proceedings of the 37th International Conference on Machine Learning, volume 119 of Proceedings of Machine Learning Research, pages 4411–4421. PMLR.

Armand Joulin, Edouard Grave, Piotr Bojanowski, Matthijs Douze, Hervé Jégou, and Tomás Mikolov. 2016. Fasttext.zip: Compressing text classification models. arXiv preprint arXiv:1612.03651.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Marcin Junczys-Dowmunt. 2018. Dual conditional cross-entropy filtering of noisy parallel corpora. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 888–895, Belgium, Brussels. Association for Computational Linguistics.

Marcin Junczys-Dowmunt. 2019. Microsoft translator at WMT 2019: Towards large-scale document-level neural machine translation. In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 225–233, Florence, Italy. Association for Computational Linguistics.

Divyanshu Kakwani, Anoop Kunchukuttan, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020.

IndicNLPSuite: Monolingual corpora, evaluation benchmarks and pre-trained multilingual language models for Indian languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4948–4961, Online. Association for Computational Linguistics.

David Kamholz, Jonathan Pool, and Susan Colowick. 2014. PanLex: Building a resource for panlingual lexical translation. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 3145–3150, Reykjavik, Iceland. European Language Resources Association (ELRA).

Vincentius Kevin, Birte Högden, Claudia Schwenger, Ali Şahan, Neelu Madan, Piush Aggarwal, Anusha Bangaru, Farid Muradov, and Ahmet Aker. 2018. Information nutrition labels: A plugin for online news evaluation. In Proceedings of the First Workshop on Fact Extraction and VERification (FEVER), pages 28–33, Brussels, Belgium. Association for Computational Linguistics.

Huda Khayrallah and Philipp Koehn. 2018. On the impact of various types of noise on neural machine translation. In Proceedings of the 2nd Workshop on Neural Machine Translation and Generation, pages 74–83, Melbourne, Australia. Association for Computational Linguistics.

Philipp Koehn, Vishrav Chaudhary, Ahmed El-Kishky, Naman Goyal, Peng-Jen Chen, and Francisco Guzmán. 2020. Findings of the WMT 2020 shared task on parallel corpus filtering and alignment. In Proceedings of the Fifth Conference on Machine Translation, pages 726–742, Online. Association for Computational Linguistics.

John Koutsikakis, Ilias Chalkidis, Prodromos Malakasiotis, and Ion Androutsopoulos. 2020. Greek-bert: The greeks visiting sesame street. In 11th Hellenic Conference on Artificial Intelligence, SETN 2020, page 110–117, New York, NY, USA. Association for Computing Machinery.

Alexandra Sasha Luccioni and Joseph D. Viviano. 2021. What's in the box? an analysis of undesirable content in the common crawl corpus. arXiv preprint arXiv:2105.02732.

Louis Martin, Benjamin Muller, Pedro Javier Ortiz Suárez, Yoann Dupont, Laurent Romary, Éric de la Clergerie, Djamé Seddah, and Benoît Sagot. 2020. CamemBERT: a tasty French language model. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7203–7219, Online. Association for Computational Linguistics.

Mihai Masala, Stefan Ruseti, and Mihai Dascalu. 2020. RoBERT – a Romanian BERT model. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6626–6637, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Robert C. Moore and William Lewis. 2010. Intelligent selection of language model training data. In Proceedings of the ACL 2010 Conference Short Papers, pages 220–224, Uppsala, Sweden. Association for Computational Linguistics.

Pedro Javier Ortiz Suárez, Laurent Romary, and Benoît Sagot. 2020. A monolingual approach to contextualized word embeddings for mid-resource languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1703–1714, Online. Association for Computational Linguistics.

Pedro Javier Ortiz Suárez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous pipelines for processing huge corpora on medium to low resource infrastructures. In Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, pages 9 – 16, Mannheim. Leibniz-Institut für Deutsche Sprache.

Addison Phillips and Mark Davis. 2005. Tags for Identifying Languages. Internet-Draft draft-phillips-langtags-10, Internet Engineering Task Force. Work in Progress.

Ye Qi, Devendra Sachan, Matthieu Felix, Sarguna Padmanabhan, and Graham Neubig. 2018. When and why are pre-trained word embeddings useful for neural machine translation? In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 529–535, New Orleans, Louisiana. Association for Computational Linguistics.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21:1–67.

Spencer Rarrick, Chris Quirk, and Will Lewis. 2011. Mt detection in web-scraped parallel corpora. In Proceedings of MT Summit XIII. Asia-Pacific Association for Machine Translation.

Holger Schwenk, Vishrav Chaudhary, Shuo Sun, Hongyu Gong, and Francisco Guzmán. 2021. WikiMatrix: Mining 135M parallel sentences in 1620 language pairs from Wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361, Online. Association for Computational Linguistics.

Amit Seker, Elron Bandel, Dan Bareket, Idan Brusilovsky, Refael Shaked Greenfeld, and Reut Tsarfaty. 2021. AlephBERT:A Hebrew Large Pre-Trained Language Model to Startoff your Hebrew NLP Application With. arXiv preprint arXiv:2104.04052.

Linda J. Skitka, Kathleen L. Mosier, and Mark Burdick. 1999. Does automation bias decision-making? International Journal of Human-Computer Studies, 51(5):991–1006.

Chenkai Sun, Abolfazl Asudeh, H. V. Jagadish, Bill Howe, and Julia Stoyanovich. 2019. Mithralabel: Flexible dataset nutritional labels for responsible data science. In Proceedings of the 28th ACM International Conference on Information and Knowledge Management, page 2893–2896, New York, NY, USA. Association for Computing Machinery.

Wei Wang, Taro Watanabe, Macduff Hughes, Tetsuji Nakagawa, and Ciprian Chelba. 2018. Denoising neural machine translation training with trusted data and online data selection. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 133–143, Brussels, Belgium. Association for Computational Linguistics.

Bryan Wilie, Karissa Vincentio, Genta Indra Winata, Samuel Cahyawijaya, Xiaohong Li, Zhi Yuan Lim, Sidik Soleman, Rahmad Mahendra, Pascale Fung, Syafri Bahar, and Ayu Purwarianti. 2020. IndoNLU: Benchmark and resources for evaluating Indonesian natural language understanding. In Proceedings of the 1st Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 10th International Joint Conference on Natural Language Processing, pages 843–857, Suzhou, China. Association for Computational Linguistics.

Hainan Xu and Philipp Koehn. 2017. Zipporah: a fast and scalable data cleaning system for noisy web-crawled parallel corpora. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2945–2950, Copenhagen, Denmark. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

p17-01.png

Tableau 7 : Situations où deux codes de langue sont représentés, mais l'un est un sur-ensemble d'un autre par la norme ISO, ce qui conduit à un manque de clarté sur les données dans le jeu de données supercode.

## Annexe : Détails sur les problèmes de codes de langue

Le tableau 7 fournit une liste complète des corpus où un code est défini comme un sur-ensemble de l'autre par la norme ISO, et dans le tableau 8 nous fournissons une liste complète des codes de langues dans JW300 qui prétendent être des langues des signes mais qui sont en réalité des langues à ressources élevées non apparentées.

Une attention particulière doit être accordée à l'ensemble de données JW300 qui, outre les problèmes liés aux langues des signes et aux codes superposés, présente toute une série d'autres particularités. Ces problèmes semblent provenir des codes utilisés par jw.org, qui n'ont apparemment pas été vérifiés lors de la création du jeu de données JW300. Le tableau 9 donne un aperçu et les paragraphes qui suivent donnent des précisions.

Douze langues dans JW300 ont des codes commençant par jw_, suggérant qu'elles sont des variétés de javanais (ISO639-1 jw), mais sont plutôt des tentatives de représenter des dialectes linguistiques pour lesquels il n'y a pas de codes BCP-47. Ces codes semblent avoir été mis à jour dans jw.org pour correspondre aux extensions à usage privé du BCP-47 sous la forme <supercode>_x_<tag>, qui sont fournies dans le tableau 9. Douze langues ont des codes commençant en jw_, ce qui suggère qu'il s'agit de variétés javanaises, mais qu'il s'agit plutôt d'extensions à usage privé mal analysées. Trois codes apparaissent en plus des codes ISO équivalents, ce qui rend difficile de savoir de quelles langues il s'agit. Une langue utilise un code ISO obsolète. Quatre langues utilisent le code ISO639-3 au lieu du code ISO639-2, et ne sont donc pas conformes à la norme BCP-47.

p17-02.png

Tableau 8 : Il y a 48 langues dans le corpus JW300 dont les codes de langue correspondent à des langues des signes, mais qui sont en réalité des langues à ressources abondantes non apparentées (généralement la langue la plus parlée dans le pays d'origine de la langue des signes). Ce tableau montre la langue réelle des données correspondant à chaque code de langue des signes.

En plus des jw_tags, il y a deux autres sous-étiquettes privées mal utilisées : hy_arevmda, qui, en plus de l'absence du _x_ obligatoire, semble représenter l'arménien occidental standard (hyw) ; et rmy_AR, qui, plutôt que d'être du romani d'Argentine, est du romani kalderash.

Il y a aussi quelques anomalies où des extensions à usage privé auraient dû être utilisées, mais d'autres méthodes ont été trouvées pour transmettre les distinctions. Trois codes apparaissent en plus des codes ISO équivalents, ce qui rend difficile de savoir de quelles langues il s'agit. Deux d'entre elles sont des équivalences entre ISO639-2 et ISO639-3 (nya et ny sont tous les deux Chichewa, qu et que sont tous les deux Quechua), et une est une équivalence d'écriture (kmr et kmr_latn sont tous les deux en écriture latine). Dans ces trois cas, les deux codes représentent bien des langues différentes — une extension à usage privé aurait donc été appropriée.

p18-01.png

Tableau 9 : Problèmes de codes de langue dans les ensembles de données JW300 pour 22 variétés linguistiques non couvertes par les Tableaux 7 et 8. Les extensions d'usage privé sont données telles qu'elles apparaissent sur jw.org, et spécifiées comme '?' si elles sont absentes de jw.org.

Enfin, il y a le problème plus mineur que trois langues utilisent le code ISO639-3 au lieu du code ISO639-2, et ne sont donc pas BCP-47.

En plus des erreurs spécifiques à JW300, le tableau 10 résume les erreurs diverses dans CCAligned et OSCAR qui ont été détaillées dans la section 5.

p18-02.png

Tableau 10 : Erreurs diverses dans les codes de langue.

## B Compléter la taxonomie des erreurs et les instructions

En plus des exemples donnés dans le tableau 2, les évaluateurs ont reçu les notes verbales suivantes sur les codes d'erreur :

CC : Traduction correcte, phrase naturelle : C'est OK si c'est un fragment de phrase au lieu d'une phrase entière, tant qu'elle n'est pas trop courte (environ 5 mots ou plus). La traduction n'a pas besoin d'être parfaite.

CS : Traduction correcte, mais un seul mot ou une courte expression : Comprend également de courtes expressions très répétées, comme « the cat the cat the cat the cat the cat ... »

CB : Traduction correcte, mais contenu générique : Il peut s'agir de contenu auto-généré ou formulé, ou de contenu que l'on juge « techniquement correct mais généralement peu utile aux modèles de TAL ». Malheureusement, il n'est souvent pas clair ce qui devrait être compté comme contenu générique... faites de votre mieux.

X : Traduction incorrecte [pour les phrases parallèles] à la fois la source et la cible sont dans la bonne langue, mais elles ne sont pas des traductions adéquates.

Pour les phrases courtes, en particulier avec des noms propres, il y a souvent une ligne très fine entre "Mauvaise langue" et "Pas de langue". Faites de votre mieux.

NL : Non linguistique Au moins l'un des éléments source et cible n'est pas un contenu linguistique. Toute phrase composée uniquement d'un nom propre (par exemple "Tyrone Ping") doit être marquée comme NL.

U: Inconnu pour les phrases qui doivent être vérifiées par un locuteur natif. Il s'agit d'une étiquette auxiliaire qui est résolue dans la plupart des cas.

## C Notes méthodologiques

Une quantité étonnante de travail peut être réalisée sans être un expert dans les langues concernées. L’approche la plus simple consiste simplement à rechercher la phrase sur Internet, ce qui aboutit généralement à trouver la page exacte d’où provient la phrase, qui contient souvent des indices comme des codes de langue dans l’URL, ou un titre comme News en langue X, parfois avec des références à une version traduite de la même page. Cependant, pour les cas où cela est insuffisant, voici quelques conseils, astuces et observations.

Aucune compétence requise : Ce qui ne nécessite pas la connaissance de la (des) langue(s) en question.

1. « Pas de langue » peut généralement être identifié par toute personne capable de lire le système d'écriture, bien qu'il existe des cas délicats avec les noms propres.

2. Fréquemment, les phrases « parallèles » contiennent des nombres différents dans la source et la cible (en particulier le contenu généré automatiquement), et sont faciles à disqualifier.

3. Les erreurs ont tendance à se répéter. Si un mot est mal traduit une fois, il le sera souvent beaucoup plus de fois dans un corpus, ce qui le rend facile à repérer.

Recherche de base requise : Les choses qui ne nécessitent pas la connaissance de la (des) langue(s) en question, mais qui peuvent être faites avec une recherche de base.

1. Si elle est écrite dans le mauvais script, elle est considérée comme une mauvaise langue. (Parfois, le système d'écriture est indiqué dans le corpus publié, par exemple bg-Latn, mais généralement la langue a un "système d'écriture par défaut" défini par l'ISO.)

2. Certains types de textes comportent des étiquettes ou des marqueurs inhérents, tels que des énumérateurs ou des numéros de vers.

3. Quand tout le reste échoue, recherchez sur Internet la phrase entière ou ses n-grammes ! Si la phrase entière peut être trouvée, fréquemment la langue est trahie par la page web (l'autonyme de la langue est utile dans ce cas).

## D Résultats complets de l'audit

Les tableaux 11, 12, 13, 14 et 15 donnent les pourcentages d'annotation complets pour CCAligned, WikiMatrix, ParaCrawl, mC4 et OSCAR, respectivement. Pour chaque étiquette d'annotation, nous rapportons le ratio des phrases annotées (maximum 100 phrases) qui ont été attribuées à cette étiquette par l'annotateur principal. Les annotations répétées effectuées pour la mesure de l'accord ne sont pas incluses. La colonne C regroupe tous les sous-codes corrects (CC, CS, CB). Nous rapportons également le nombre total de phrases que chaque ensemble de données contient pour chaque langue et la longueur moyenne des phrases auditées pour illustrer les différences entre les langues. Les codes de langue d'origine tels qu'ils sont publiés avec les ensembles de données sont maintenus par souci de cohérence (mais doivent être traités avec soin dans les travaux futurs, voir la section 5), et ceux avec moins de 20% de phrases correctes sont mis en surbrillance.

p20-01.png

Tableau 11 : Résultats de l'audit pour un échantillon de 100 phrases de CCAligned pour chaque paire de langues, comparé au nombre de phrases disponibles dans le jeu de données. Si moins de 100 phrases étaient disponibles, toutes les phrases ont été auditées. Les codes de langue sont tels qu'ils ont été publiés à l'origine. La longueur est mesurée en nombre de caractères et moyennée sur la partie auditée de chaque corpus. Les langues avec moins de 20 % de phrases correctes sont en gras.

p21-01.png

Tableau 12 : Résultats de l'audit pour un échantillon de 100 phrases de WikiMatrix pour chaque paire de langues, comparés au nombre de phrases disponibles dans le jeu de données. Les codes de langue sont tels qu'ils ont été publiés à l'origine. La longueur est mesurée en nombre de caractères et moyennée sur la partie auditée de chaque corpus. Les langues avec moins de 20 % de phrases correctes sont en gras.

p21-02.png

Tableau 13 : Résultats d'audit pour un échantillon de 100 phrases de ParaCrawl pour chaque paire de langues, comparés au nombre de phrases disponibles dans l'ensemble de données. Les codes de langue sont tels que publiés à l'origine. La longueur est mesurée en nombre de caractères et moyennée dans la partie auditée de chaque corpus.

p22-01.png

Tableau 14 : Résultats de l'audit pour un échantillon de 100 phrases de mC4 pour chaque langue, comparés au nombre de phrases disponibles dans le jeu de données. Les codes de langue sont tels qu'ils ont été publiés à l'origine. La longueur est mesurée en nombre de caractères et moyennée sur la partie audité de chaque corpus. Les langues avec moins de 20 % de phrases correctes sont en gras.

p23-01.png

Tableau 15 : Résultats de l'audit pour un échantillon de 100 phrases de OSCAR pour chaque langue, comparé au nombre de phrases disponibles dans le jeu de données. Si moins de 100 phrases étaient disponibles, toutes les phrases ont été auditées. Les codes de langue sont tels qu'ils ont été publiés à l'origine. La longueur est mesurée en nombre de caractères. Les langues avec moins de 20 % de phrases correctes sont en gras.
