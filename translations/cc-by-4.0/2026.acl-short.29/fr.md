> Machine translation (fr) of "Translation or Recitation? Calibrating Evaluation Scores for Machine Translation of Extremely Low-Resource Languages" by Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi, https://aclanthology.org/2026.acl-short.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Traduction ou récitation? Calibration des scores d'évaluation pour la traduction automatique de langues à très faibles ressources

Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi

**Affiliations**  
Danlu Chen1, Ka Sing He1, Jiahe Tian2, Chenghao Xiao3, Zhaofeng Wu4,  
Taylor Berg-Kirkpatrick1, Freda Shi5,6  
UC San Diego1, New York University2, Durham University3,  
MIT4, University of Waterloo5, Vector Institute6  


## Résumé

Le paysage de la traduction automatique (TA) à très faibles ressources est caractérisé par une variabilité déconcertante des performances rapportées, rendant souvent les résultats à travers différentes paires de langues difficiles à contextualiser. Pour les chercheurs axés sur des groupes de langues spécifiques — comme les langues anciennes — il est presque impossible de déterminer si les percées rapportées dans d'autres contextes (par exemple, les langues africaines ou américaines natives) résultent de méthodologies supérieures ou ne sont que des artefacts de la collecte de bancs d'essai. Pour résoudre ce problème, nous introduisons les métriques de difficulté FRED, qui incluent le ratio de fertilité (F), le proxy de récupération (R), l'exposition au pré-entraînement (E) et la diversité du corpus (D) et servent de métriques intrinsèques aux ensembles de données pour contextualiser les scores rapportés. Ces métriques révèlent qu'une part importante de la variabilité des résultats s'explique par le chevauchement train-test et l'exposition au pré-entraînement plutôt que par la capacité du modèle. En outre, nous identifions que certaines langues – en particulier les langues autochtones éteintes et non latines – souffrent d’une faible couverture de la tokenisation (fertilité élevée des tokens), soulignant une limitation fondamentale du transfert de modèles à partir de langues à ressources élevées qui manquent de vocabulaire commun. En fournissant ces indices en plus des scores de performance, nous permettons une évaluation plus transparente du transfert interlingue et fournissons une base plus fiable pour la communauté TA XLR.

## 1 Introduction

Les modèles multilingues pré-entraînés ont considérablement fait progresser la traduction automatique pour les langues peu dotées grâce à l'apprentissage par transfert interlingue (NLLB Team et al., 2024). Cependant, les performances dans les environnements à très faibles ressources présentent un degré de variation stupéfiant. Des études récentes (Haddow et al., 2022) montrent que si certaines langues africaines et anciennes peuvent atteindre des scores BLEU dépassant 40, certaines langues autochtones américaines ou sud-asiatiques peinent à atteindre 5 BLEU dans des conditions similaires, c'est-à-dire en traduisant vers une langue bien dotée avec une quantité similaire de données d'entraînement.

p01-01.png

Figure 1 : Répartition des performances des langues à ressources extrêmement faibles (XLR) en traduction automatique, représentée par des valeurs aberrantes dispersées. La ligne verte représente les performances moyennes de mBART lorsqu’il est affiné sur des tailles variables de données d’entraînement provenant de cinq langues à ressources élevées (voir le tableau 5 et le paragraphe 2.1 pour plus de détails). La zone ombrée indique un écart-type de ±1.

Cette disparité crée un obstacle important pour la communauté TA (Silva et al., 2024). Sans une méthode standardisée pour fournir un contexte à ces résultats, il est difficile de déterminer si un score BLEU élevé indique un modèle efficace ou un banc d'essai avec une complexité anormalement faible. La question va au-delà des choix métriques: bien que BLEU ne soit pas assez adapté aux langues morphologiquement riches, nous identifions une tendance similaire avec ChrF. Ces observations soulèvent une question fondamentale : la variabilité de la performance de la TA est-elle due à des propriétés linguistiques inhérentes, ou est-ce un artefact de la façon dont les jeux de données de banc d'essai ont été collectés ?

Pour répondre à cette question, nous considérons une catégorie spécifique: les langues extrêmement faibles en ressources (XLR). Nous caractérisons les langues XLR comme celles qui existent dans le "point aveugle" des modèles multilingues actuels—manquant à la fois des données monolingues nécessaires à un pré-entraînement efficace et du chevauchement lexical (sous-mot) requis pour un apprentissage par transfert efficace (Haddow et al., 2022). Pour établir une référence de performance, nous limitons les ensembles de données linguistiques à ressources élevées à des tailles de ressources extrêmement faibles (allant de 10³ à 10⁶ phrases). Comme illustré dans la Figure 1, nous traçons la performance de mBART (Tang et al., 2020) sur cinq langues bien dotées typologiquement diverses en tant que région de référence.

Nous constatons que les performances de nombreuses langues XLR agissent comme des valeurs aberrantes significatives : certaines surperforment par rapport à leur taille, tandis que d'autres obtiennent des scores bien inférieurs à la référence. Nous émettons l'hypothèse que les relations entre les données d'entraînement et de test, et non seulement la taille de l'entraînement ou l'architecture, expliquent ces disparités. Pour vérifier l'hypothèse, nous proposons des métriques de difficulté – Ratio de fertilité (F), Proxy de récupération (R), Exposition au pré-entraînement (E) et Diversité du corpus (D) – pour contextualiser les bancs d'essai de TA et identifier quand des scores élevés sont corrélés avec une faible diversité ou une contamination.

Nos contributions sont les suivantes :

Nous fournissons une analyse systématique des facteurs de qualité des données qui influencent la variabilité des résultats en TA XLR, faisant progresser la compréhension des moments et des raisons pour lesquels l'apprentissage par transfert à partir de langues bien dotées échoue.

Nous établissons des références à ressources élevées en contraignant les données aux tailles XLR (10³-10⁶ phrases), fournissant des références de performance contrôlées.

Nous présentons les métriques de difficulté FRED qui quantifient la complexité des tâches indépendamment de la performance du modèle, améliorant ainsi la transparence des gains déclarés.

Nous identifions que les valeurs aberrantes sous-performantes souffrent d'un faible chevauchement de lexique avec les modèles pré-entraînés, soulignant les limites structurelles de l'apprentissage par transfert pour les langues non numérisées.

## 2 Méthodes

Les langues XLR présentent une variabilité extrême des performances (BLEU 5–40+) sans contexte interprétable, rendant impossible la distinction entre la capacité réelle de traduction et les artefacts du banc d'essai. Nous abordons ce problème par deux approches complémentaires: (1) l'établissement de lignes de base de référence contrôlées, et (2) l'introduction de mesures de difficulté qui quantifient les caractéristiques des ensembles de données.

p02-01.png

Tableau 1 : Résumé des quatre mesures de base (F, R, E, D) quantifiant la difficulté intrinsèque de la tâche.

## 2.1 Établissement de références pour les langues à ressources élevées

Un défi clé dans l'évaluation de la performance XLR est l'absence de lignes de base contrôlées. Pour remédier à ce problème, nous établissons des lignes de base de référence en limitant artificiellement les systèmes de TA à ressources élevées à des tailles de ressources extrêmement faibles (données d'entraînement allant de 10³ à 10⁶ phrases), fournissant une "norme d'or" pour le comportement attendu dans des conditions de contraintes de données.

Nous sélectionnons cinq langues typologiquement différentes – le finnois (fi), le chinois (zh), l’arabe (ar), le japonais (ja) et l’hindi (hi) – dont les détails sont présentés dans le tableau 5 de l’annexe, et nous ajustons mBART sur ces langues. Ces langues représentent des familles de langues et des systèmes d'écriture distincts (alphabétique, logographique, abjad, moraïque et abugida), garantissant que les références tiennent compte des différents défis morphologiques et orthographiques indépendamment de la disponibilité des données.

## 2.2 Définition de la métrique de difficulté FRED

La performance des systèmes de TA est fortement influencée par la distribution sous-jacente des données et les caractéristiques du banc d'essai. Pour aller au-delà des scores de performance bruts, nous proposons quatre mesures de difficulté qui quantifient la complexité des ensembles de données (tableau 1).

Nous décrivons toutes les métriques ci-dessous, et nous renvoyons à l'annexe E pour une mise en œuvre détaillée. De par leur conception, ces mesures sont efficaces sur le plan du calcul et non paramétriques, la charge de calcul étant indiquée à l'annexe G.

La fertilité des tokens (F), définie comme le ratio des tokens aux caractères (N<sub>token</sub>/N<sub>char</sub>), qui capture l'efficacité de la tokenisation. Nous calculons le score F à la fois sur les côtés source et cible et rapportons le plus grand. Notez que ce n'est pas une métrique de fertilité couramment vue dans la littérature, mais nous trouvons qu'il s'agit d'un bon indicateur de la qualité de la tokenisation. Par exemple, pour les langues éteintes, il n'y a aucun point de code Unicode qui chevauche les données de pré-entraînement modernes.

Proxy de récupération (R). Le score R simule la performance d'un système basé sur la récupération parfaite, établissant un plafond sur ce qui peut être réalisé par la mémorisation seule. Pour chaque phrase de test, nous identifions sa plus proche voisine dans l'ensemble d'entraînement et mesurons la similarité cible :

p03-01.png

où j* = arg max<sub>j:(xⱼ,yⱼ)∈Dtr</sub> f(x<sub>i</sub>, x<sub>j</sub>), et f désigne une métrique de base telle que BLEU. Des scores R plus élevés indiquent qu'une simple récupération du plus proche voisin sans compréhension interlinguale peut atteindre des résultats compétitifs, signalant une faible difficulté inhérente à la tâche. Nous adoptons le score R plutôt que d'entraîner un pipeline SMT basé sur des segments (PBSMT) car il est considérablement plus efficace en termes de calcul et nécessite beaucoup moins d'hyperparamètres, tout en restant par conception similaire aux performances SMT, comme nous le montrons dans la Section 3.5.

Exposition au pré-entraînement (E), qui quantifie le chevauchement entre les données d'évaluation et le corpus de pré-entraînement du modèle. Soit G<sub>te</sub> l'ensemble des n-grammes uniques dans les phrases cibles de l'ensemble de test, et count(g, D<sub>pt</sub>) soit la fréquence de 4-gramme g dans le corpus de pré-entraînement D<sub>pt</sub>, calculée à l'aide d'infini-gram (Liu et al., 2025):

p03-02.png

Un score E élevé indique que les données de test contiennent des phrases fréquemment vues lors du pré-entraînement, suggérant que le modèle peut s'appuyer sur la mémorisation plutôt que sur le transfert interlingue.

La diversité des corpus (D). Cette métrique évalue la diversité lexicale en mesurant la similarité entre les instances d'entraînement et de test, de manière similaire à self-BLEU (Zhu et al., 2018). Nous calculons la similarité moyenne par paire entre toutes les instances d'entraînement et de test :

p03-03.png

Un score D élevé indique un vocabulaire et des schémas syntagmatiques similaires entre les ensembles d'entraînement et de test (faible diversité lexicale), ce qui est un phénomène courant dans les corpus restreints par domaine.

p03-04.png

Tableau 2 : Aperçu des métriques de difficulté FRED pour mesurer la qualité des données de différentes langues (traduction dans la direction des langues bien dotées). La colonne des scores rapportés du groupe des langues bien dotées est présentée ici à titre de référence et a été entraînée par nous, et les paires de langues peu dotées de différents groupes linguistiques sont extraites des articles correspondants (les citations sont listées dans le tableau). Le score E est calculé du côté cible. ∗ Pour le groupe des Amériques, nous avons également rapporté le score chrF++ entre parenthèses sous le score BLEU. Pour des données complètes, veuillez vous référer à l'annexe (Tableau 6).

## 3 Expériences et Analyse

## 3.1 Collecte et analyse des ensembles de données

Nous avons passé en revue les ateliers et les articles sur les langues peu dotées en ressources lors des conférences *ACL au cours des trois dernières années. Comme le montre le Tableau 4 de l'Appendice, les langues XLR se répartissent en trois groupes : (1) les langues sous-représentées avec un nombre important de locuteurs mais une présence numérique limitée (par exemple, les langues africaines et indiennes) ; (2) les langues en voie de disparition avec de petites communautés de locuteurs (par exemple, les langues formosanes et les langues autochtones des Amériques) ; et (3) les langues anciennes (éteintes) avec des corpus fixes (par exemple, l'égyptien ancien et l'akkadien).

Pour une comparaison équitable, nous rapportons les chiffres sans données d'entraînement supplémentaires, principalement en utilisant des modèles pré-entraînés. Le tableau 2 présente les mesures pour la traduction dans la direction des ressources élevées; la direction inverse se trouve dans le tableau 6 de l'annexe.

## 3.2 Interprétation des métriques par rapport aux références

Le groupe à ressources élevées est un cadre synthétique où nous plafonnons l'entraînement à 10k phrases parallèles pour approximer un faible volume de données. Cette base de référence ne peut pas reproduire la diversité complète des conditions authentiques de faibles ressources, par exemple les pratiques orthographiques et de transcription, le changement de domaine et les écosystèmes de données de petites communautés, mais elle isole le comportement des paires de langues par ailleurs riches en ressources lorsque le seul goulot d’étranglement est constitué de données d’apprentissage supervisé limitées.

Les niveaux de référence des ressources élevées établissent les fourchettes attendues. Elle présente une moyenne de D-BLEU de 1,37 et de R-BLEU de 3,24, indiquant une diversité de phrases relativement élevée et un faible chevauchement train-test. Le score E moyen de 96,9 indique une exposition modérée au pré-entraînement. Ces valeurs fournissent des points de référence : les langues XLR qui s'écartent significativement de ces fourchettes ont probablement des problèmes de qualité des données plutôt que des difficultés linguistiques inhérentes.

Toutes les langues XLR ne peuvent pas égaler la diversité de référence. Pour les langues anciennes comme l'akkadien (akk) et l'égyptien ancien (egy), les scores R de 32,10 et 23,43 dépassent de loin la plage de référence (3,24). Il ne s'agit pas d'une erreur mais d'une contrainte réelle : avec des corpus fixes et limités, il est impossible d'atteindre une faible similarité entre les ensembles d'entraînement et de test. Le contexte peu doté n'est pas réalistement corrigeable pour les langues éteintes, puisque aucun nouveau texte natif ne peut être produit et les corpus ne peuvent pas dépasser ce qui a été attesté. Cependant, ces scores R élevés expliquent leurs scores BLEU étonnamment élevés (44,41 et 34,45) – la tâche est véritablement plus facile grâce aux opportunités de mémorisation.

## 3.3 Analyse de corrélation métrique

p04-01.png

Tableau 3 : R² individuel pour le modèle de régression hybride (BLEU/ChrF/chrF++).

Nous avons mené une analyse de corrélation de régression entre les métriques proposées, la taille de l'entraînement et la performance du modèle (les détails peuvent être trouvés en Annexe A). Le score R s'impose comme le prédicteur dominant (R² = 0,582), expliquant plus de 58 % de la variance des performances. Cela confirme notre hypothèse selon laquelle les relations entraînement-test comptent plus que la taille de l'entraînement dans la TA XLR. De plus, nous avons constaté que le score E présente une corrélation très faible par rapport aux autres facteurs, ce qui suggère que dans la TA XLR, la contamination des données de pré-entraînement n'est pas le problème le plus important.

## 3.4 Constatations particulières pour les groupes linguistiques

Haute performance expliquée par de hauts R-scores. Les langues anciennes comme l'akkadien et l'égyptien ancien obtiennent des scores BLEU dépassant 40—bien au-dessus de la référence à ressources élevées (Figure 1). Nos mesures en révèlent la raison : leurs scores R (32,10 et 23,43) sont 6-10 fois plus élevés que la référence (3,24), ce qui indique que même une récupération parfaite permettrait d'obtenir de bonnes performances. Ces langues représentent les tâches de traduction XLR les plus faciles en raison de la diversité limitée du corpus.

La fertilité des tokens révèle des limites structurelles. Les langues formosanes et anciennes présentent une fertilité proche de 1,0, ce qui signifie que presque chaque caractère devient un token séparé, indiquant un échec de la tokenisation : le modèle pré-entraîné manque de sous-mots pour une représentation efficace. Par rapport aux langues des Amériques avec une meilleure tokenisation (fertilité 0,40), ces langues montrent une amélioration marginale par rapport aux valeurs de référence du score R. Les modèles neuronaux formosans ont une moyenne BLEU de 8,14, bien en dessous du score R de 13,81, ce qui suggère que ces modèles ne peuvent pas apprendre à partir de données mal représentées.

Les modèles neuronaux devraient surpasser les lignes de base de récupération. Le score R représente une limite inférieure triviale, c'est-à-dire ce que l'appariement du plus proche voisin permet d'obtenir sans aucun apprentissage. Pourtant, de nombreux systèmes de TA XLR ne parviennent pas à le surpasser. Par exemple, le score R du zoulou atteint BLEU 32.85, dépassant le meilleur modèle neuronal (21.2). De même, certaines langues des Amériques, comme le Wayuunaiki (guc), culminent à ChrF++ 12,58, bien en dessous de leur score R (23,89). Cela suggère un sous-ajustement systématique ou un mauvais réglage hyperparamétrique (Sennrich et Zhang, 2019), car les modèles neuronaux efficaces et significatifs devraient surpasser la simple récupération.

Les lacunes du pré-entraînement expliquent la sous-performance des Amériques. Malgré des scores D et R comparables à ceux des références à ressources élevées, les langues des Amériques obtiennent des scores ChrF inférieurs. Leurs scores E (0,24-0,65) sont inférieurs de 100 fois à ceux des langues bien dotées (86-114). Sans couverture de pré-entraînement, ces langues dépendent du transfert interlingue à partir de données parallèles limitées, validant les observations antérieures sur l'importance des données monolingues (Mager et al., 2023).

## 3.5 Corrélation R-score et SMT

Nous traçons également des cartes de corrélation entre PBSMT (Koehn et al., 2003; Voita et al., 2019) et R-score (Figure 3). R-score est un moyen plus efficace d'obtenir des signaux alignés sur PBSMT : il est sans paramètre et ne nécessite pas l'entraînement ou l'ajustement d'un système SMT, tout en suivant de près le PBSMT en pratique. La Figure 3 montre PBSMT versus R-BLEU à travers les langues : les deux se suivent de près, avec un coefficient de Pearson r = 0,592, et le retrait de quatre valeurs aberrantes des corpus africains et anciens élève le coefficient à 0,917. Ensemble, ces schémas indiquent un fort accord entre PBSMT et R-BLEU.

p05-01.png

Figure 2 : Scores de PBSMT versus R-BLEU par groupes linguistiques.

## 4 Conclusion

Nous avons étudié la variabilité des performances de la traduction automatique XLR, établissant qu'une grande partie découle des caractéristiques de l'ensemble de données plutôt que des propriétés linguistiques ou des capacités du modèle. Notre analyse révèle des schémas clairs : les valeurs aberrantes surperformantes bénéficient d'une grande similarité entraînement-test ou d'une exposition au pré-entraînement, tandis que les valeurs aberrantes sous-performantes souffrent d'une mauvaise tokenisation et d'une représentation minimale lors du pré-entraînement. Ces résultats mettent en évidence des limites fondamentales: les modèles multilingues pré-entraînés ne peuvent pas être efficacement transférés à des langues en dehors de leur espace de représentation.

Nous encourageons vivement les futures recherches en TA XLR à rapporter les métriques de difficulté FRED proposées aux côtés des métriques standard (BLEU, chrF, et autres), permettant des comparaisons fiables entre études et aidant à distinguer les avancées méthodologiques réelles des artefacts de banc d'essai.

## Limites

Bien que les scores BLEU ou chrF (et leurs variantes) fournissent une métrique d'évaluation commune, leur comparabilité entre différentes langues reste un défi. Les métriques de difficulté FRED automatiques que nous proposons constituent une étape vers une meilleure évaluation des langues extrêmement peu dotées, mais il y a place pour l'amélioration, en particulier dans la mesure du chevauchement du lexique ou de la fertilité des tokens.

Les performances de mBART sur les cinq langues riches en ressources, bien qu'informatives, pourraient être améliorées avec des approximations plus fines. Les travaux futurs pourraient bénéficier d'analyses plus détaillées pour mieux distinguer les valeurs aberrantes dans les langues XLR dans la traduction automatique.

Nous souhaitons avoir plus de temps pour étudier la corrélation entre les données monolingues et la performance des modèles, auxquelles nous pourrions également appliquer un score E similaire.

## Déclaration éthique

Ce travail met en lumière les défis auxquels sont confrontées les langues extrêmement peu dotées, que nous définissons comme celles disposant de moins de 1M d'exemples d'entraînement et sans ressources supplémentaires non étiquetées. En insistant sur cette définition, nous visons à souligner la nécessité de développer des approches d'apprentissage par transfert interlingue plus efficaces, capables de fonctionner dans des scénarios de pénurie de données.

Nous nous sommes efforcés de faire en sorte que les données que nous avons examinées dans le présent document représentent des langues de diverses régions du monde, ce qui favorise l'inclusion et l'exhaustivité de notre analyse.

## Remerciements

## Notes

1 https://github.com/taineleau/FRED-loresMT/

2 Pour les langues non latines, le nombre de caractères est compté par len(str.split()) en Python.

3 Toute taille de n-gramme peut être utilisée, 4 est choisi par règle empirique.

4 https://github.com/facebookresearch/fairseq/blob/nllb/examples/nllb/data/download_parallel_corpora.py

## Références

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation.

Danlu Chen, Freda Shi, Aditi Agarwal, Jacobo Myerston, and Taylor Berg-Krikpatrick. 2024. Logogramnlp: Comparing visual and textual representations of ancient logographic writing systems for nlp. ACL.

Mattia De Cao, Nicola De Cao, Angelo Colonna, and Alessandro Lenci. 2024. Deep learning meets egyptology: a hieroglyphic transformer for translating Ancient Egyptian. In Proceedings of the 1st Workshop on Machine Learning for Ancient Languages (ML4AL 2024), pages 71–86, Hybrid in Bangkok, Thailand and online. Association for Computational Linguistics.

Ona De Gibert, Robert Pugh, Ali Marashian, Raul Vazquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno, Angel Lino, Rolando Coto-Solano, Aldo Alvarez, Marvin AgüeroTorales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, Shruti Rijhwani, Katharina Von Der Wense, and Manuel Mager. 2025. Findings of the AmericasNLP 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the Americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 134–152, Albuquerque, New Mexico. Association for Computational Linguistics.

Abteen Ebrahimi, Ona de Gibert, Raul Vazquez, Rolando Coto-Solano, Pavel Denisov, Robert Pugh, Manuel Mager, Arturo Oncevay, Luis Chiruzzo, Katharina von der Wense, and Shruti Rijhwani. 2024. Findings of the AmericasNLP 2024 shared task on machine translation into indigenous languages. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 236–246, Mexico City, Mexico. Association for Computational Linguistics.

Gideon George, Olubayo Adekanmbi, and Anthony Soronnadi. 2024. Tangalenlp: Building po tangle to english parallel corpora and machine translation of the tangle (tangale) language. In 5th Workshop on African Natural Language Processing.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673–732.

Tom Kocmi, Eleftherios Avramidis, Rachel Bawden, Ondřej Bojar, Anton Dvorkovich, Christian Federmann, Mark Fishel, Markus Freitag, Thamme Gowda, Roman Grundkiewicz, Barry Haddow, Philipp Koehn, Benjamin Marie, Christof Monz, Makoto Morishita, Kenton Murray, Makoto Nagata, Toshiaki Nakazawa, Martin Popel, Maja Popović, and Mariya Shmatova. 2023. Findings of the 2023 conference on machine translation (WMT23): LLMs are here but not quite there yet. In Proceedings of the Eighth Conference on Machine Translation, pages 1–42, Singapore. Association for Computational Linguistics.

Philipp Koehn, Franz Josef Och, and Daniel Marcu. 2003. Statistical phrase-based translation. In Proceedings of the 2003 human language technology conference of the north american chapter of the association for computational linguistics, pages 127–133.

Guillaume Lample, Myle Ott, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. 2018. Phrase-based neural unsupervised machine translation.

Jiacheng Liu, Sewon Min, Luke Zettlemoyer, Yejin Choi, and Hannaneh Hajishirzi. 2025. Infini-gram: Scaling unbounded n-gram language models to a trillion tokens.

Manuel Mager, Rajat Bhatnagar, Graham Neubig, Ngoc Thang Vu, and Katharina Kann. 2023. Neural machine translation for the indigenous languages of the Americas: An introduction. In Proceedings of the Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP), pages 109–133, Toronto, Canada. Association for Computational Linguistics.

Toshiaki Nakazawa, Kazutaka Kinugawa, Hideya Mino, Isao Goto, Raj Dabre, Shohei Higashiyama, Shantipriya Parida, Makoto Morishita, Ondřej Bojar, Akiko Eriguchi, Yusuke Oda, Chenhui Chu, and Sadao Kurohashi. 2023. Overview of the 10th workshop on Asian translation. In Proceedings of the 10th Workshop on Asian Translation, pages 1–28, Macau SAR, China. Asia-Pacific Association for Machine Translation.

NLLB Team et al. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841.

Atul Kr. Ojha, Chao-hong Liu, Ekaterina Vylomova, Flammie Pirinen, Jade Abbott, Jonathan Washington, Nathaniel Oco, Valentin Malykh, Varvara Logacheva, and Xiaobing Zhao, editors. 2023. Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023). Association for Computational Linguistics, Dubrovnik, Croatia.

Santanu Pal, Partha Pakray, Sahinur Rahman Laskar, Lenin Laitonjam, Vanlalmuansangi Khenglawt, Sunita Warjri, Pankaj Kundan Dadure, and Sandeep Kumar Dash. 2023. Findings of the WMT 2023 shared task on low-resource Indic language translation. In Proceedings of the Eighth Conference on Machine Translation, pages 682–694, Singapore. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting bleu scores.

Jonne Sälevä and Constantine Lignos. 2024. Language model priors and data augmentation strategies for low-resource machine translation: A case study using Finnish to Northern Sámi. In Findings of the Association for Computational Linguistics ACL 2024, pages 12949–12956, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019. Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221.

Ana Silva, Nikit Srivastava, Tatiana Moteu Ngoli, Michael Röder, Diego Moussallem, and Axel-Cyrille Ngonga Ngomo. 2024. Benchmarking low-resource machine translation systems. In Proceedings of the Seventh Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2024), pages 175–185, Bangkok, Thailand. Association for Computational Linguistics.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Elena Voita, Rico Senrich, Fedor Ratnikov, and Standa Kuřík. 2019. Moseskit: Train moses phrase-based machine translation without the pain of configuring it. https://github.com/yandexdataschool/moseskit.

Mahshar Yahan and Dr. Mohammad Islam. 2025. Leveraging large language models for Spanish-indigenous language machine translation at AmericasNLP 2025. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 126–133, Albuquerque, New Mexico. Association for Computational Linguistics.

Francis Zheng, Edison Marrese-Taylor, and Yutaka Matsuo. 2024. Improving low-resource machine translation for formosan languages using bilingual lexical resources. In Findings of the Association for Computational Linguistics ACL 2024, pages 11248–11259, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Zebiao Zhou, Hui Li, Xiangxun Zhu, and Kangzhen Liu. 2025. TranssionMT's submission to the Indic MT shared task in WMT 2025. In Proceedings of the Tenth Conference on Machine Translation, pages 1271–1275, Suzhou, China. Association for Computational Linguistics.

Yaoming Zhu, Sidi Lu, Lei Zheng, Jiaxian Guo, Weinan Zhang, Jun Wang, and Yong Yu. 2018. Texygen: A benchmarking platform for text generation models. The 41st International ACM SIGIR Conference on Research & Development in Information Retrieval.

## Annexe

## A Analyse de corrélation de régression

Nous avons effectué une analyse de corrélation de régression sur X et Y pour les paires de langues énumérées dans le tableau 2.

X : N<sub>train</sub>, N<sub>token</sub>, F-score, R-score, E-score, D-score

Y : performances des modèles neuronaux en BLEU (à l'exception des langues natives des Amériques, nous utilisons ChrF++ au lieu de BLEU, les scores RED correspondants utilisent également ChrF++)

## B Tableaux

## B.1 Enquête sur la traduction automatique à faibles ressources

Le tableau 4 présente notre enquête sur les conférences et les publications consacrées aux langues XLR au cours des trois dernières années.

## B.2 Statistiques de TA à ressources élevées

Le tableau 5 présente les références de base pour les langues à ressources abondantes (xx→en). Les scores BLEU / chrF avec des données d'entraînement limitées (nombre de phrases d'entraînement). Les langues sont sélectionnées à partir de familles de langues et de systèmes d'écriture variés pour représenter divers défis morphologiques et orthographiques.

## C Aperçu complet des métriques automatiques

Le tableau 6 présente un aperçu des métriques automatiques pour mesurer la qualité des données de différentes langues, dans les deux sens de transfert : des langues à faibles ressources vers les langues à fortes ressources, et des langues à fortes ressources vers les langues à faibles ressources.

## D Tableaux détaillés pour les différents bancs d'essai de TA

## D.1 Détails des métriques

Pour les résultats des tableaux 7, 8, 9, 10, 11 et 12, nous rapportons N<sub>train</sub> en comptant directement le nombre de paires de lignes d'entraînement dans les ensembles de données. Les scores D, R sont calculés sur la traduction dans la direction des ressources élevées. Les scores E sont calculés en comptant sur le côté à ressources élevées des paires de langues.

## E Détails de mise en œuvre des métriques

## E.1 Détails de mise en œuvre sur l'exposition au pré-entraînement (E)

Dans notre implémentation, nous utilisons le moteur infini-gram (Liu et al., 2025) pour indexer le jeu de données de pré-entraînement afin de permettre une récupération rapide des comptages de 4-grammes. Les détails de la mise en œuvre sont les suivants:

1. Récupération du jeu de données : Nous avons récupéré un sous-ensemble de bitextes publics qui fait partie du jeu de données de pré-entraînement de NLLB à partir du dépôt GitHub officiel de NLLB.

2. Indexation : Nous avons utilisé le moteur infini-gram pour indexer tous les bitextes récupérés, en utilisant le tokeniseur mBART-50 (Tang et al., 2020) pour la séparation des grammes.

3. Comptage : Pour un corpus de test cible, nous avons tokenisé toutes les phrases en langue cible dans le corpus de test en utilisant le même tokeniseur mBART-50, divisées en tous les 4-grammes possibles, et utilisé le moteur d'indexation infini-gram pour récupérer le nombre de chaque 4-gramme dans le jeu de données de pré-entraînement.

4. Rapport : Prenez la valeur moyenne pour tous les 4-grammes possibles et rapportez-la comme résultat.

## E.2 Politique de tokenisation sur l'entraînement PBSMT et le calcul du BLEU

Pour s'adapter à la variabilité de la nature des différentes langues, nous définissons les politiques suivantes dans notre calcul des scores BLEU :

Tous les scores BLEU sont des scores BLEU moyens calculés à l’aide de l’implémentation sentence_bleu de SacreBLEU (Post, 2018). Pour garantir une évaluation cohérente, nous utilisons le paramétrage par défaut interne de la méthode sentence_bleu avec un lissage exponentiel, sauf que le tokeniseur utilisé pour calculer le BLEU dépend de la nature des différentes langues.

Pour la plupart des langues séparées par des espaces, nous utilisons le tokeniseur par défaut 13a intégré, adapté par sacreBLEU, qui est également le tokeniseur standard de WMT et adapté aux langues séparées par des espaces.

Pour les langues chinoises à la fois dans le groupe des langues bien dotées et dans le groupe du mandarin formosan, nous utilisons le tokeniseur zh intégré adapté par sacreBLEU, qui effectue une séparation par caractère sur les caractères chinois mais préserve les structures de mots sur les autres langues séparées par des espaces.

p09-01.png

Tableau 4 : Enquête sur les lieux et les publications consacrés aux langues XLR au cours des trois dernières années.

p09-02.png

Tableau 5 : Niveaux de référence à ressources élevées (xx→en). Scores BLEU / ChrF avec des données d'entraînement limitées (nombre de phrases d'entraînement). Les langues sont sélectionnées parmi diverses familles de langues et systèmes d'écriture pour représenter divers défis morphologiques et orthographiques.

Pour le japonais dans les langues à ressources élevées, nous utilisons un tokeniseur ja-mecab intégré adapté par sacreBLEU.

Pour la langue antique akkadienne, nous utilisons le tokenizer char intégré adapté par sacreBLEU qui effectue la séparation par caractère.

Nous avons également défini la politique de tokenisation lors de l'entraînement des systèmes de traduction basés sur des segments :

Nous avons utilisé un projet open source alimenté par Docker appelé Moseskit (Voita et al., 2019) pour exécuter Moses PBSMT (Lample et al., 2018). Nous conservons les configurations réglables par défaut pour garantir une évaluation cohérente, y compris l'utilisation d'un modèle de langage 5-grammes et d'un tokeniseur par défaut qui effectue une séparation par espaces. Pour maintenir la cohérence de l'évaluation, nous utilisons un tokeniseur 13a dans SacreBLEU pour calculer le BLEU moyen entre la prédiction PBSMT et les vérités terrain de l'ensemble de données de test.

Pour les langues non séparées par des espaces comme le chinois, nous utilisons le tokeniseur MBart (Tang et al., 2020) pour séparer les mots pour l'entraînement PBSMT. Nous avons mené des expériences pour tester les performances de la PBSMT selon que nous utilisons MBart uniquement du côté de la langue non séparée par des espaces, ou des deux côtés des langues source et cible dans le corpus de langues formosanes, le tableau 13 montre que la PBSMT fonctionne généralement mieux si l'on applique MBart d'un seul côté. Nous utilisons le tokeniseur zh pour le chinois, le tokeniseur ja-mecab pour le japonais, et le tokeniseur char pour l'akkadien dans l'évaluation du BLEU par phrase pour assurer la cohérence.

L'argument par défaut kndiscount pour l'application du lissage Kneser-Ney sur PBSMT peut échouer lorsque la longueur du jeu de données ou la diversité lexicale (nombre de caractères ou de mots uniques) est trop petite. Dans ce cas, nous basculons vers wbdiscount pour utiliser le lissage de Witten-Bell et réduisons la taille de l'ensemble de réglage à 50 si le jeu de données d'entraînement est petit et ne contient que quelques centaines d'échantillons.

## F Corrélation entre PBSMT et R-Score

Nous traçons également une carte de corrélation entre PBSMT et R-score, présentée dans la Figure 3 et la Figure 4.

## G Coût de calcul

Scores D et R : Ces métriques fonctionnent dans un temps d'exécution comparable puisqu'elles itèrent toutes les paires de train-test possibles. Pour un jeu de données avec environ 1000 échantillons de test et 15000 échantillons d'entraînement, où chaque échantillon a en moyenne 25 tokens, le processus s'exécute pendant environ 2 minutes avec 32 threads, ce qui équivaut à 0,9 heure CPU sur deux processeurs AMD EPYC 7282 16-Core.

p10-01.png

Figure 3: La corrélation entre PBSMT-BLEU et R-BLEU de différentes langues. Une relation proportionnelle claire entre PBSMT-BLEU et R-BLEU peut être observée avec un coefficient de corrélation de Pearson de 0,592. Si 4 des valeurs aberrantes du corpus africain et antique sont supprimées, le score de corrélation de Pearson augmente à 0,917. Cela montre la forte corrélation entre PBSMT-BLEU et R-BLEU.

PBSMT : Dans notre expérience, le processus d'entraînement de Moses PBSMT a été configuré pour s'exécuter sur 24 threads CPU sur un processeur AMD Ryzen Threadripper 3960X 24-Core. Un corpus d'entraînement avec environ 5000 phrases parallèles et environ 100k tokens s'exécute en environ 2 heures.

E-score: En utilisant le moteur infinigram (Liu et al., 2025), le processus d'indexation sur un jeu de données de pré-entraînement bitexte d'environ 30 Go prend environ 3 heures. Le processus d'indexation est configuré pour utiliser 16 threads de deux processeurs 16 cœurs AMD EPYC 7282, 32 Go de mémoire et une limite de fichiers ouverts de 524 288, avec le tokenizer MBart personnalisé avec un type de données de jeton entier 32 bits non signé. Le dossier d'index final occupe environ 60 Go d'espace de stockage. Le calcul de l'E-score pour un jeu de données de test de 3000 lignes avec environ 15000 4 grammes uniques prend environ 30 secondes.

p10-02.png

Figure 4 : La corrélation entre R-BLEU et R-ChrF de différents corpus. Une relation proportionnelle claire entre R-BLEU et R-ChrF peut être observée avec un coefficient de corrélation de Pearson de 0,641. En retirant toutes les données des langues formosanes, on obtient un coefficient de corrélation de Pearson de 0,939, les langues formosanes elles-mêmes donnent un coefficient de 0,969. Cela montre la forte corrélation entre R-BLEU et R-chrF.

p11-01.png

Tableau 6 : Aperçu des métriques automatiques pour mesurer la qualité des données de différentes langues dans les deux directions, des langues peu dotées vers les langues bien dotées et des langues bien dotées vers les langues peu dotées. Les langues bien dotées (ja, hi, fi, zh, ar) sont présentées ici à titre de référence. N<sub>token</sub>, N<sub>char</sub> et N<sub>token</sub>/N<sub>char</sub> sont calculés sur le jeu de données de test du côté source, TTR est calculé sur le jeu de données d'entraînement du côté cible, et le E-score est calculé sur le jeu de données de test du côté cible. Pour les langues des Amériques, les scores ChrF++ sont rapportés à la place de ChrF dans la colonne Modèle.

p12-01.png

Tableau 7 : Mesures des performances de traduction pour les paires de langues à ressources élevées – chrF comme fonction de similarité.

p12-02.png

Tableau 8 : Métriques de performance de traduction – chrF et chrF++ pour les paires de langues anciennes.

p12-03.png

Tableau 9 : Métriques de performance de traduction pour les paires de langues formosanes-chinoises (mandarin). Les scores d'exposition sont calculés en comptant sur le côté à ressources élevées des paires de langues. Les scores BLEU et chrF sont tirés de Zheng et al. (2024).

p13-01.png

Tableau 10 : Métriques de performance de traduction pour les paires de langues autochtones des Amériques - espagnol des tâches partagées de 2025. Nous utilisons l'ensemble de développement comme ensemble de test pour l'évaluation de ce corpus puisque l'ensemble de test du jeu de données de cette année n'est pas publié publiquement. Les scores d'exposition sont calculés en comptant du côté des ressources élevées des paires de langues. Les scores BLEU et chrF++ sont tirés de la performance de l'équipe Syntax Squad dans la compétition de 2025 (Yahan et Islam, 2025).

p13-02.png

Tableau 11 : Métriques de performance de traduction pour les paires de langues africaines. Les scores d'exposition sont calculés en comptant sur le côté à ressources élevées des paires de langues. Les scores BLEU et chrF sont issus des meilleurs scores BLEU possibles de mBART/mT5/T5 du tableau 4 de l'article (Adelani et al., 2022b).

p14-01.png

Tableau 12 : Métriques de performance de traduction pour les paires de langues indiennes. Les scores d'exposition sont calculés en comptant sur le côté à ressources élevées des paires de langues. Les scores BLEU et chrF sont issus de la meilleure performance dans la tâche partagée de WMT 2023 (Pal et al., 2023).

p14-02.png

Tableau 13 : Scores de PBSMT pour les paires de langues formosanes : traduction vers la direction à ressources élevées (zh). Les deux colonnes montrent la différence de performance entre l'utilisation de MBart comme tokeniseur uniquement du côté chinois et l'utilisation de MBart des deux côtés.
