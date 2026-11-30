> Machine translation (fr) of "Siswati Part of Speech Tagger: A Quantitative Evaluation" by Muzi Matfunjwa, https://upjournals.up.ac.za/index.php/dhasa/article/view/6749, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Étiqueteur de parties du discours en siswati : une évaluation quantitative

Muzi Matfunjwa

**Affiliations**  
Muzi Matfunjwa  
South African Centre for Digital Language Resources, North-West University  


## Résumé

Cet article évalue la performance de l'outil d'annotation de texte Siswati étiqueteur de parties du discours (STAT POS) en utilisant les métriques de rappel, de précision et de score F1. Une conception de recherche quantitative a été adoptée pour l'analyse, et les données ont été collectées par échantillonnage intentionnel. Python 3 a été utilisé pour calculer le rappel et la précision des sorties de l'étiqueteur morphosyntaxique STAT. Les résultats montrent que le rappel pour les noms était de 0,761, la précision de 0,417, avec un score F1 de 0,54; pour les verbes, le rappel était de 0,756, la précision de 0,798 et le score F1 de 0,54; pour les adverbes, le rappel était de 0,571, la précision de 0,8 et le score F1 de 0,67; pour les possessifs, le rappel était de 0,963, la précision de 0,813 et le score F1 de 0,88. Pour les relatifs (REL), le rappel était de 0,706, la précision de 0,523, et le score F1 de 0,60 ; pour les démonstratifs indicateurs de classe, le rappel était de 0,333, la précision de 0,25, et le score F1 de 0,29 ; et pour les copulatifs (COP), le rappel était de 0,75, la précision de 0,75, et le score F1 de 0,75. Pour les conjonctions, le rappel était de 0,85, la précision était de 0,68, et le score F1 était de 0,76; pour les pronoms, le rappel était de 0,563, la précision était de 1,0 et le score F1 était de 0,72; pour les adjectifs, le rappel était de 0,75, la précision était de 0,75 et le score F1 était de 0,75. Cependant, les mots interrogatifs, les interjections et les idéophones ont obtenu 0,0, ce qui souligne la nécessité d'affiner l'étiqueteur morphosyntaxique STAT.

## Mots-clés

Siswati, Étiqueteur de parties du discours,

Rappel, précision, score F1

## 1 Introduction

Le siswati est l'une des langues sous-dotées en Afrique du Sud, en particulier en ce qui concerne les outils de technologie du langage humain (TLH) (Mlambo et Matfunjwa 2025). Bien que le HLT existe en Afrique du Sud depuis les deux dernières décennies, le Siswati ne reçoit toujours pas suffisamment d’attention dans ce domaine par rapport aux autres langues Nguni telles que l’isiZulu et l’isiXhosa. Ces dernières années, des progrès notables ont été réalisés dans le développement des technologies du langage humain pour le siswati, notamment la traduction automatique, les analyseurs et décomposeurs morphologiques, les lemmatiseurs et les étiqueteurs de catégories grammaticales créés par diverses entités telles que le Centre for Text Technology (CTexT) de l'Université du Nord-Ouest. Typiquement, la précision et l'efficacité de ces outils sont inférieures à celles des langues bien dotées en ressources car elles sont développées à l'aide de données inadéquates, principalement issues de documents gouvernementaux (Bosch, Pretorius & Fleisch 2008; Grover et al. 2011; Heeringa, De Wet et Van Huyssteen 2015; Koehn & Knowles 2017; Mlambo et Matfunjwa 2024). Il est donc impératif d’évaluer les outils HLT pour déterminer la qualité de leurs résultats en utilisant un corpus différent. Par conséquent, cet article évalue la performance de l'étiqueteur de parties du discours (POS) Siswati Text Annotation en utilisant le rappel, la précision et le score F1.

## 2 Travaux connexes

Des chercheurs ont développé et évalué divers étiqueteurs morphosyntaxiques pour les langues officielles d'Afrique du Sud en utilisant différentes métriques. Eiselen et Puttkammer (2014) ont développé et évalué des étiqueteurs morphosyntaxiques pour dix langues sud-africaines, à l'exclusion de l'anglais, dans le cadre du projet du National Centre for Human Language Technology. Les étiqueteurs ont été évalués, révélant une performance supérieure pour l'afrikaans, le xitsonga, le tshivenda, le sesotho sa leboa, le setswana et le sesotho, qui utilisent des systèmes d'écriture disjonctifs, contrairement aux langues nguni qui emploient un système d'écriture agglutinant. Cela a été attribué à la complexité morphologique des langues Nguni et au besoin de plus de données pour atténuer cela. En revanche, en utilisant des corpus annotés, Du Toit et Puttkammer (2021) ont développé quatre outils d'annotation de texte pour les langues nguni : l'isiNdebele, le Siswati, l'isiXhosa et l'isiZulu. Ces outils comprenaient des étiqueteurs morpho-syntaxiques, des lemmatiseurs, des analyseurs morphologiques ainsi que des décomposeurs morphologiques. Des outils précédemment créés dans le cadre du projet NCHLT ont été améliorés par celui-ci.

Heid, Prinsloo, Faaß et Taljard (2009) ont créé un étiqueteur morphosyntaxique de noms pour le sotho du Nord, également appelé sesotho sa leboa. L'étiqueteur a été testé, produisant des résultats qui indiquaient un taux d'exactitude de 90 % dans la reconnaissance des noms ainsi que de leurs numéros de classe nominale correspondants. Mathe et Eiselen (2021) ont ensuite évalué la performance de deux étiqueteurs morphosyntaxiques du sesotho sa leboa créés par NCHLT et CTexT. Les auteurs ont déterminé que l'étiqueteur NCHLT présentait des difficultés à étiqueter correctement les classes nominales, en particulier en ne parvenant pas à différencier les noms de la classe 9 de ceux de la classe 10, ce qui a donné une exactitude de 88,40 %. L'étiqueteur CTexT a atteint une exactitude de 94,18 %, indiquant des erreurs minimes dans l'étiquetage des classes nominales. Les erreurs identifiées dans l'étiqueteur CTexT étaient liées aux mots étrangers et aux noms propres, qui étaient catégorisés soit comme des noms de Classe 9, soit comme des mots étrangers.

Malema, Okgetheng et Motlhanka (2017) ont créé et évalué un étiqueteur morphosyntaxique du setswana pour l'identification des relatives. Un ensemble de dix pages de texte en Setswana, comprenant 77 relatifs, a été analysé. L'étiqueteur a identifié avec succès 65 de ces relatifs, résultant en un taux de performance global de 84 %. Il a été déterminé que l'orthographe disjonctive de la langue rendait difficile la réalisation d'un étiquetage morphosyntaxique automatique précis et la tokenisation des relatives. Dibitso, Owolawi et Ojo (2019) ont employé des corpus annotés comprenant 65 784 tokens issus de documents gouvernementaux pour créer et entraîner un étiqueteur morphosyntaxique du setswana. Le corpus a été annoté avec des ensembles d'étiquettes développés selon les directives EAGLES et les ensembles d'étiquettes proposés par Taljard, Faaß, Heid et Prinsloo (2008). Les jeux d'étiquettes utilisés comprenaient 128 étiquettes formulées pour satisfaire les besoins morphosyntaxiques du texte setswana. L'étiqueteur de parties du discours développé a subi une évaluation de précision, révélant que sa précision augmentait avec l'augmentation du nombre de mots d'entraînement.

Matfunjwa (2025) a évalué et comparé l'étiqueteur morphosyntaxique CTexT NCHLT Web Service avec l'étiqueteur morphosyntaxique Text Annotation Tools pour le siswati sur la base de l'exactitude en utilisant des données provenant d'un roman intitulé Tinyembeti. L'auteur a constaté que l'exactitude globale de l'étiqueteur morphosyntaxique de Text Annotation Tools était supérieure à celle de l'étiqueteur morphosyntaxique CTexT NCHLT Web Service dans toutes les catégories de mots étiquetées. Il a également été déterminé que ces étiqueteurs peinaient à identifier les interjections, les idéophones et les noms de classe 1a.

D'après les travaux consultés, il est évident qu'aucune étude n'a évalué la performance de l'étiqueteur morphosyntaxique Siswati Text Annotation Tools sur la base des métriques : rappel, précision et score F1.

## 3 Méthodologie

Cette étude est quantitative et utilise des données obtenues à partir du livre de théâtre siswati intitulé Hawu Babe écrit par Malindzisa (2005). Un échantillon de 389 jetons, incluant des mots, de la ponctuation et des nombres, a été collecté de manière intentionnelle au format PDF à partir du livre et converti en un document texte. Ces mots ont été choisis parce qu'ils représentent le POS trouvé en Siswati. Ces données ont ensuite été nettoyées manuellement pour enlever les chiffres, les mots anglais et la ponctuation, ce qui a donné un corpus propre de 345 mots Siswati. Cela a ensuite été téléversé dans l'étiqueteur Siswati Text Annotation Tool (désormais, STAT POS) pour un étiquetage automatique, comme présenté dans la Figure 1. Cet étiqueteur POS de la figure 1 a été obtenu du site Web du Centre sud-africain pour les ressources numériques à l’adresse https://repo.sadilar.org/handle/20.500.12185/548. Les résultats reçus de l'étiqueteur morphosyntaxique STAT ont ensuite été exportés vers une feuille de calcul Excel et stockés sous forme de fichier CSV. Un étalon-or a été créé, attribuant des étiquettes précises à chaque mot par rapport aux étiquettes POS prédites par l'étiqueteur. Les jeux d'étiquettes utilisés dans l'étiqueteur morphosyntaxique sont présentés dans le Tableau 1. Cela a résulté en trois colonnes : pos, qui contenait les mots, prediction, qui consistait en l'étiquetage par l'étiqueteur, et truth, qui était la norme de référence en cours de création. Par la suite, le fichier CSV a été chargé dans Jupyter Notebook puis importé dans Python 3 en utilisant le package Pandas. Le rappel et la précision ont été calculés en utilisant Python 3. Les formules pour le rappel = TP / (TP + FN) et pour la précision = TP / (TP + FP) ont été utilisées. Ensuite, les scores F1 pour les POS ont été calculés à l'aide de la formule score F1 = 2 × précision × rappel / (précision + rappel).

p03-01.png

Figure 1 : Étiqueteur morphosyntaxique d'annotation de texte siswati

p03-02.png

Tableau 1 : Jeux d'étiquettes utilisés dans l'étiqueteur morphosyntaxique STAT

## 4 Résultats

## 4.1 Rappel

Le Tableau 2 montre les résultats du rappel calculé pour chaque POS en utilisant Python 3.

p03-03.png

Tableau 2 : Rappel pour tous les POS dans les données

Dans le tableau 2, le rappel pour N (noms) est de 0,761, V (verbes) de 0,571, ADV (adverbes) de 0,571, POSS (possessifs) de 0,963, REL (relatifs) de 0,706, CDEM (démonstratif indicatif de classe) de 0,5, COP (copulatifs) de 0,75, CONJ (conjonctions) de 0,85, PRO (pronoms) de 0,563, ADJ (adjectifs) de 0,75, INTER (mots de question) de 0,0, INT (interjections) de 0,0 et IDEO (idéophone) de 0,0.

## 4.2 Précision

Le tableau 3 montre les résultats pour la précision calculée pour chaque POS en utilisant Python 3.

p04-01.png

Tableau 3 : Précision pour tous les POS dans les données

Dans le tableau 3, la précision pour N est 0,417, V 0,798, ADV 0,80, POSS 0,813, REL 0,523, CDEM 0,25, COP 0,75, NPP 0,0, CONJ 0,68, PRO 1,0, ADJ 0,75, INTER 0,0, INT 0,0 et IDEO 0,0.

## 4.2 Score de F1

Le tableau 4 montre les résultats des scores F1 calculés pour chaque étiquette grammaticale (POS).

p04-02.png

Tableau 4 : Score F1 pour les POS

Dans le Tableau 4, le score F1 calculé pour N est de 0,54, V 0,78, ADV 0,67, POSS 0,88, REL 0,60, CDEM 0,29, COP 0,75, CONJ 0,76, PRO 0,72, ADJ 0,75, INTER 0,0, INT 0,0 et IDEO 0,0.

## 5 Discussion

## 5.1 Noms

Le rappel de 0,761 pour les noms signifie que, parmi tous les vrais noms dans les données, l'étiqueteur morphosyntaxique STAT a correctement étiqueté 76,1 % d'entre eux, montrant qu'il a identifié la plupart des noms dans les données.

La précision de 0,417 révèle que sur tous les mots que l'étiqueteur a étiquetés comme des noms, seulement 41,7% étaient de vrais noms, ce qui démontre que l'étiqueteur étiquette aussi beaucoup de mots qui ne sont pas des noms comme des noms. Le score F1 de 0,54 montre que le tagger a atteint une performance globale modérée, même s'il existe une disparité entre son rappel et sa précision.

## 5.2 Verbes

Le rappel de 0,756 pour les verbes révèle que sur tous les verbes réels dans les données, l'étiqueteur a correctement identifié 75,6% d'entre eux, les 38,5% restants étant de faux négatifs, qui sont les vrais verbes manqués ou mal classés par l'étiqueteur. La précision de 0,798 signifie que parmi tous les mots que l'étiqueteur a étiquetés comme des verbes, 79,8% étaient effectivement des verbes, les 20,2% restants étant de faux positifs, c'est-à-dire des mots que l'étiqueteur a incorrectement étiquetés comme des verbes alors qu'ils étaient d'autres POS. Le score F1 de 0,78 indique que l'étiqueteur a atteint une performance solide et équilibrée, en attribuant les étiquettes de verbe avec une exactitude élevée.

## 5.3 Adverbes

Le rappel de 0,571 pour les adverbes signifie que, parmi tous les adverbes présents dans le jeu de données, l'étiqueteur morphosyntaxique en a correctement identifié 57,1 % comme adverbes, les 42,9 % restants étant des faux négatifs, c'est-à-dire les véritables adverbes que l'étiqueteur a manqués ou classés dans une autre catégorie morphosyntaxique. La précision de 0,80 montre que de tous les mots étiquetés comme adverbes, 80% étaient effectivement des adverbes, les 20% restants étant de faux positifs, c'est-à-dire des mots que l'étiqueteur a incorrectement étiquetés comme des adverbes alors qu'ils étaient autre chose. Le score F1 de 0,67 montre une performance globale modérée du tagger, avec une prédiction assez précise des adverbes, mais manquant beaucoup d'entre eux. Ce score de F1 révèle un déséquilibre entre le faible rappel et la haute précision.

## 5.4 Possessifs

Le rappel de 0,963 signifie que, parmi tous les possessifs réels dans le jeu de données, 96,3 % ont été correctement identifiés par l'étiqueteur morphosyntaxique, les 3,7 % restants étant des faux négatifs, c'est-à-dire de véritables possessifs manqués par l'étiqueteur. La précision de 0,813 révèle que parmi tous les mots que le tagger a étiquetés comme possessifs, 81,3% étaient de vrais possessifs, et les 18,7% restants étaient des mots qu'il a étiquetés comme possessifs mais qui ne l'étaient pas. Le score F1 de 0,88 indique une performance globale forte et très bonne de l'étiqueteur, avec une exactitude élevée et bien équilibrée.

## 5.5 Relatifs

Le rappel de 0,706 pour les relatifs signifie que, parmi tous les relatifs présents dans les données, l'étiqueteur morphosyntaxique en a correctement étiqueté 70,6 %. La précision de 0,523 signifie que, parmi tous les mots que l'étiqueteur a étiquetés comme relatifs, seulement 52,3 % étaient corrects, démontrant que l'étiqueteur produit beaucoup de faux positifs, c'est-à-dire que de nombreux mots qu'il marque comme relatifs ne sont pas des relatifs. Le score F1 de 0,60 indique que l'étiqueteur morphosyntaxique a une performance modérée, identifiant avec succès de nombreux relatifs corrects mais avec de fréquentes erreurs d'étiquetage. Cela révèle un déséquilibre car le tagger a un fort rappel au détriment de la précision.

## 5.6 Démonstratifs indiquant une classe

Le rappel de 0,333 pour les démonstratifs signifie que, parmi tous les démonstratifs réels dans les données, l'étiqueteur morphosyntaxique en a correctement identifié 33,3 % et en a manqué 66,7 %, ce qui signifie que de nombreux démonstratifs ont été étiquetés comme autre chose. La précision de 0,25 montre que sur tous les mots que l'étiqueteur a étiquetés comme démonstratifs, seulement 25% étaient de vrais démonstratifs. Les 75 % étaient des faux positifs ; des mots incorrectement étiquetés comme démonstratifs. Le score F1 de 0,29 indique une mauvaise performance de l'étiqueteur, montrant un échec dans l'étiquetage constant et précis des démonstratifs.

## 5.7 Copulatives

Le rappel de 0,75 pour les copulatifs signifie que sur tous les copulatifs réels dans l'ensemble de données, le POS tagger a correctement identifié 75% d'entre eux. Cela implique qu'il a manqué environ 25 % des copulatives, et qu'il s'agissait de faux négatifs. La précision de 0,75 montre que sur tous les mots que le tagger a prédit comme copulatifs, 75% étaient démonstratifs, ce qui implique que 25% de ses prédictions copulatives sont de faux positifs (mots incorrectement marqués comme copulatifs). Le score F1 de 0,75 indique une performance globale équilibrée et forte du tagger.

## 5.8 Conjonctions

Le rappel de 0,85 pour les conjonctions signifie que sur toutes les conjonctions réelles dans l'ensemble de données, l'étiqueteur a trouvé 85% d'entre elles, manquant environ 15% des conjonctions (faux négatifs). La précision de 0,68 signifie que sur tous les mots que le tagger a étiquetés comme des conjonctions, seulement 68% étaient de vraies conjonctions, ce qui suggère que 32% des prédictions de 'conjonctions' du tagger sont fausses (faux positifs). Le score F1 de 0,76 indique que l'étiqueteur a une bonne performance globale, identifiant avec précision la plupart des conjonctions, malgré un nombre considérable d'erreurs d'étiquetage.

## 5.9 Pronoms

Le rappel de 0,563 sur les pronoms signifie que sur tous les pronoms réels dans les données, l'étiqueteur a correctement identifié seulement 56,3% d'entre eux. La précision de 1.0 signifie que sur tous les mots que le tagger a prédit comme pronoms, chacun était correct. Cela montre qu'il n'y avait pas de faux positifs, et il n'a jamais étiqueté un non-pronom comme un pronom. Le score F1 de 0,72 indique que l'étiqueteur a de bonnes performances mais manque d'exhaustivité, ce qui se traduit par une précision parfaite mais un rappel moyen.

## 5.9.1 Adjectifs

Le rappel de 0,75 pour les adjectifs signifie que sur tous les adjectifs réels dans l'ensemble de données, le POS tagger a correctement identifié 75% d'entre eux. La précision de 0,75 montre que sur tous les mots que le tagger a prédits comme adjectifs, 75% étaient de vrais adjectifs, ce qui implique que 25% de ses prédictions d'adjectifs étaient de faux positifs. Le score F1 de 0,75 indique une performance globale équilibrée et forte du tagger.

## 5.9.2 Mots interrogatifs, interjections et idéophones

Le rappel de 0,0 pour les mots interrogatifs (INTER), les interjections (INT) et les idéophones (IDEO) signifie que l'étiqueteur morphosyntaxique n'a réussi à identifier correctement aucune de ces catégories morphosyntaxiques dans le jeu de données. La précision de 0,0 signifie également que aucune des mots que l'étiqueteur a étiquetés comme INTER, INT et IDEO ne faisaient partie de ces catégories de mots. Le score F1 de 0,0 montre donc que l'étiqueteur morphosyntaxique STAT a été peu performant pour l'étiquetage des INTER, INT et IDEO.

## 6 Conclusion

Les résultats montrent que le rappel pour les noms était de 0,761, la précision de 0,417, avec un score F1 de 0,54; pour les verbes, le rappel était de 0,756, la précision de 0,798 et le score F1 de 0,54; pour les adverbes, le rappel était de 0,571, la précision de 0,8 et le score F1 de 0,67; pour les possessifs, le rappel était de 0,963, la précision de 0,813 et le score F1 de 0,88. Pour les relatifs, le Rappel était de 0,706, la Précision de 0,523, et le score F1 de 0,60 ; pour les démonstratifs indicateurs de classe, le Rappel était de 0,333, la Précision de 0,25, et le score F1 de 0,29 ; et pour les copulatifs, le Rappel était de 0,75, la Précision de 0,75, et le score F1 de 0,75. Pour les conjonctions, le rappel était de 0,85, la précision était de 0,68, et le score F1 était de 0,76; pour les pronoms, le rappel était de 0,563, la précision était de 1,0 et le score F1 était de 0,72; pour les adjectifs, le rappel était de 0,75, la précision était de 0,75 et le score F1 était de 0,75. Pendant ce temps, les scores de rappel, de précision et de F1 pour les mots interrogatifs, les interjections et les idéophones étaient de 0,0. Ces résultats montrent que le STAT POS a mieux performé dans l'étiquetage des possessifs, verbes, conjonctions, copulatifs, adjectifs, relatifs, et noms. Cependant, il a obtenu de mauvais résultats sur les démonstratifs, les mots interrogatifs, les interjections et les idéophones, soulignant la nécessité d'affiner l'étiqueteur morphosyntaxique STAT pour améliorer son étiquetage, en particulier lorsque des données provenant d'un domaine non gouvernemental sont utilisées.

À l'avenir, le chercheur utilisera des données de Wikipédia et d'autres sources qui démontrent une utilisation multiforme du siswati pour évaluer la performance de l'étiqueteur morphosyntaxique STAT à l'aide des métriques exactitude, rappel, précision et score F1. Pour améliorer la performance du STAT POS tagger, cette étude recommande que la collaboration entre les développeurs de Siswati POS tagger, les locuteurs de la langue, et les linguistes est essentielle pour améliorer l'efficacité du tagger. Les locuteurs de la langue sont tenus de fournir des corpus étendus qui peuvent être dérivés de la littérature Siswati et de Wikipédia. Les corpus incluraient tous les POS, y compris les idéophones et les interjections, utilisés dans divers contextes au sein de cette langue pour l'entraînement, l'affinage et le test de l'étiqueteur morphosyntaxique.

## 7 Limites de l’étude

Cette étude a utilisé un corpus limité provenant d'un seul genre pour évaluer la performance de l'étiqueteur morphosyntaxique STAT.

## Références

Sonja Bosch, Laurette Pretorius and Axel Fleisch. 2008. Experimental bootstrapping of morphological analysers for Nguni languages. Nordic Journal of African Studies, 17(2), 66–88.

Jakobus S. Du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(12), 520. https://doi.org/10.3390/info12120520.

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation, pages 3698-3703, Reykjavik, Iceland. European Language Resources Association.

Aditi Sharma Grover, Gerhard B. Van Huyssteen, and Marthinus W. Pretorius. 2011. The South African human language technology audit. Language Resources and Evaluation 45(3): 271–288. https://doi.org/10.1007/s10579-011-9151-2.

Wilbert Heeringa, Febe De Wet, and Gerhard B. Van Huyssteen.2015. Afrikaans and Dutch as closely related languages: A comparison to West Germanic languages and Dutch dialects. Stellenbosch Papers in Linguistics Plus 47: 1–18. https://doi.org/10.5842/47-0-649.

Ulrich Heid, Danie J. Prinsloo, Gertrud Faaß, and Elsabé Taljard. 2009. Designing a noun guesser for part of speech tagging in Northern Sotho. South African Journal of African Languages, 29(1): 1–19.

Philipp Koehn and Rebecca Knowles. 2017. Six challenges for neural machine translation. arXiv preprint arXiv:1706.03872.

Gabofetswe Malema, Boago Okgetheng, and Moffat Motlhanka. 2017. Setswana part of speech tagging. International Journal of Natural Language Computing, 6(6): 15–20.

Gubudla Aaron Malindzisa. 2005. Hawu babe! Shuter & Shooter, Pietermaritzburg.

Dimakatso S. Mathe and Roald Eiselen. 2021. Quantitative analysis of Sesotho sa Leboa part of speech tagger. South African. Journal of African Languages, 41(3): 259-269 https://doi.org/10.1080/02572117.2021.2010921.

Muzi Matfunjwa (2025). The efficacy of a Siswati part-of-speech tagger. In H. Ekkehard Wolff and Justus C. Roux, editors, Contextualising African Language Dynamics of Change, pages 251-268. African Sun Media, Stellenbosch, https://doi:10.52779/9781991260581.

Respect Mlambo and Muzi Matfunjwa. 2025. Human language technology tools for indigenous South African languages and their potential use. Literator 46(1), a2049. https://doi.org/10.4102/lit.v46i1.2049. Respect Mlambo and Muzi Matfunjwa. 2024. The use of technology to preserve indigenous languages of South Africa. Literator 45(1), a2007. https://doi.org/10.4102/lit. v45i1.2007 Siswati Text Annotation Tools Part of Speech Tagger. Available: https://repo.sadilar.org/handle/20.500.12185/548. Accessed on 5 August 2025.
