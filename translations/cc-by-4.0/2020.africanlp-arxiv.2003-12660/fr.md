> Machine translation (fr) of "Towards Supervised and Unsupervised Neural Machine Translation Baselines for Nigerian Pidgin" by Orevaoghene Ahia, Kelechi Ogueji, https://arxiv.org/abs/2003.12660, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## VERS DES RÉFÉRENCES DE TRADUCTION AUTOMATIQUE NEURONALE SUPERVISÉE ET NON SUPERVISÉE POUR LE PIDGIN NIGÉRIAN

Orevaoghene Ahia, Kelechi Ogueji

**Affiliations**  
Orevaoghene Ahia∗  
Kelechi Ogueji∗  
InstaDeep  
InstaDeep  
  


## RÉSUMÉ

Le pidgin nigérian est sans doute la langue la plus parlée au Nigeria. Des variantes de cette langue sont également parlées en Afrique occidentale et centrale, ce qui en fait une langue très importante. Ce travail vise à établir des références de traduction automatique neuronale (NMT) supervisée et non supervisée entre l'anglais et le pidgin nigérian. Nous mettons en œuvre et comparons les modèles NMT avec différentes méthodes de tokenisation, créant ainsi une base solide pour les travaux futurs.

## 1 INTRODUCTION

Plus de 500 langues sont parlées au Nigeria, mais le pidgin nigérian est la langue unificatrice du pays. Entre trois et cinq millions de personnes sont estimées utiliser cette langue comme première langue dans leurs activités quotidiennes. Le nigérian pidgin est également considéré comme une deuxième langue pour jusqu'à 75 millions de personnes au Nigeria, représentant environ la moitié de la population du pays selon la BBC (2017).

La langue est considérée comme une lingua franca informelle et offre plusieurs avantages au pays. En 2020, 65 % de la population du Nigeria est estimée avoir accès à Internet selon Statista (2019). Cependant, plus de 58,4 % du contenu d'Internet est en anglais, tandis que les langues nigérianes, telles que l'Igbo, le Yoruba et le Hausa, représentent moins de 0,1 % du contenu d'Internet selon W3Techs (2020). Pour que les Nigérians puissent vraiment tirer parti des avantages qu'offre Internet, il est impératif que le contenu en anglais puisse être traduit en langues nigérianes, et vice versa.

Ce travail est une première tentative d'utiliser des techniques de traduction automatique neuronale (NMT) contemporaines pour effectuer une traduction automatique pour le pidgin nigérian, établissant des bases solides qui faciliteront et stimuleront les travaux futurs. Nous évaluons les performances des modèles de traduction automatique neuronale supervisée et non supervisée en utilisant la tokenisation au niveau des mots et des sous-mots de Sennrich et al. (2015).

## 2 TRAVAUX CONNEXES

Certains travaux ont été réalisés sur le développement de bases de traduction automatique neuronale pour les langues africaines. Abbott & Martinus (2018) ont mis en œuvre un modèle Transformer qui a significativement surpassé les architectures existantes de traduction automatique statistique de l'anglais vers le setswana sud-africain. En outre, Martinus & Abbott (2019) sont allés plus loin, pour entraîner des modèles de traduction automatique neuronale de l'anglais vers cinq langues sud-africaines en utilisant deux architectures différentes — séquence à séquence convolutionnelle et Transformer. Leurs résultats ont montré que les modèles de traduction automatique neuronale sont très prometteurs pour les langues africaines.

Le seul travail connu de traitement du langage naturel effectué sur n'importe quelle variante de l'anglais pidgin est par Ogueji & Ahia (2019). Les auteurs ont fourni le plus grand corpus connu de pidgin anglais nigérian et ont entraîné les premiers modèles de traduction entre les deux langues via la traduction automatique neuronale non supervisée en raison de l'absence de données d'entraînement parallèles à l'époque.

## 3 MÉTHODOLOGIE

Tous les modèles de référence ont été entraînés en utilisant l'architecture Transformer de Vaswani et al. (2017). Nous expérimentons à la fois les méthodes de tokenisation au niveau des mots et au niveau des sous-mots par encodage de paires d'octets (BPE) pour les modèles supervisés. Nous avons appris 4000 jetons de codage de paires d’octets, suivant les résultats de Martinus & Abbott (2019). Pour le modèle non supervisé, nous expérimentons uniquement la tokenisation au niveau des mots.

## 3.1 JEU DE DONNÉES

L’ensemble de données utilisé pour la supervision a été obtenu à partir du corpus parallèle à grande échelle JW300 pour la traduction automatique (TA) par Agić & Vulić (2019). L'ensemble d'entraînement contenait 20214 paires de phrases, tandis que la validation contenait 1000 paires de phrases. Les modèles supervisés et non supervisés ont été évalués sur un ensemble test de 2101 phrases prétraitées par le groupe Masakhane. Le modèle avec le score BLEU le plus élevé au test est sélectionné comme le meilleur.

## 3.2 MODÈLES

L'apprentissage de modèle non supervisé a suivi Ogueji & Ahia (2019) qui ont utilisé un Transformer de 4 couches encodeur et 4 couches décodeur avec 10 têtes d'attention. La dimension de plongement a été définie sur 300.

L'apprentissage supervisé du modèle a été effectué avec l'outil de traduction automatique open-source JoeyNMT par Kreutzer et al. (2019). Pour l'encodage par paires d'octets, la dimension de plongement était fixée à 256, tandis que la dimension de plongement était fixée à 300 pour la tokenisation au niveau du mot. Le Transformer utilisé pour le modèle de codage par paires d'octets avait 6 couches d'encodeur et 6 couches de décodeur, avec 4 têtes d'attention. Pour le niveau des mots, l'encodeur et le décodeur avaient chacun 4 couches avec 10 têtes d'attention pour une comparaison équitable avec le modèle non supervisé. Les modèles ont chacun été entraînés pendant 200 époques sur une instance Amazon EC2 p3.2xlarge.

## 4 RÉSULTATS

## 4.1 QUANTITATIVE

## Anglais à Pidgin:

Tableau 1 : Scores BLEU (Anglais vers Pidgin)

p02-01.png

Tableau 2 : Scores BLEU (Pidgin vers Anglais)

p02-02.png

Pour les modèles de tokenisation au niveau des mots de l'anglais vers le pidgin, le modèle supervisé surpasse le modèle non supervisé, atteignant un score BLEU de 17,73 en comparaison du score BLEU de 5,18 atteint par le modèle non supervisé. Le modèle supervisé entraîné avec la tokenisation par codage des paires d'octets surpasse les deux modèles de tokenisation au niveau des mots, atteignant un score BLEU de 24,29.

## Pidgin vers anglais :

En examinant les résultats de la tokenisation au niveau des mots des modèles Pidgin vers Anglais, le modèle supervisé surpasse le modèle non supervisé, atteignant un score BLEU de 24,67 en comparaison avec le score BLEU de 7,93 atteint par le modèle non supervisé. Le modèle supervisé entraîné avec la tokenisation par codage de paires d'octets a obtenu un score BLEU de 13,00. Une chose digne de note est que les méthodes de tokenisation au niveau des mots semblent mieux performer sur les modèles de traduction Pidgin vers Anglais, en comparaison avec les modèles de traduction Anglais vers Pidgin.

## 4.2 QUALITATIVE

Lorsque analysées par des locuteurs natifs L1, les qualités de traduction ont été très bien notées. En particulier, le modèle non supervisé fait beaucoup de traductions qui ne correspondaient pas exactement à la traduction de référence, mais transmettaient le même sens. Plus d'analyses et d'exemples de traductions se trouvent en Annexe.

## 5 CONCLUSION

Il y a un besoin croissant d'utiliser les techniques de traduction automatique neuronale pour les langues africaines. En raison de la nature peu dotée en ressources de ces langues, ces techniques peuvent aider à construire des modèles de traduction utiles qui pourraient, espérons-le, aider à la préservation et à la découverte de ces langues.

Les travaux futurs incluent l'établissement de métriques qualitatives et l'utilisation de modèles pré-entraînés pour renforcer ces modèles de traduction.

Code, données, modèles entraînés et traductions des résultats sont disponibles ici - https://github.com/orevaoghene/pidgin-baseline

## REMERCIEMENTS

Un merci spécial au groupe Masakhane pour avoir catalysé ce travail.

## Notes

∗ Contribution égale

1 https://github.com/masakhane-io/masakhane/tree/master/jw300_utils/test/

## RÉFÉRENCES

Jade Z Abbott and Laura Martinus. Towards neural machine translation for african languages. NeurIPS Workshop on Machine Learning for the Developing World, 2018.

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, Florence, Italy, 2019. doi: 10.18653/v1/P19-1310. URL https://www.aclweb.org/anthology/P19-1310.

BBC. Bbc starts pidgin digital service for west africa audiences. https://www.bbc.com/news/world-africa-40975399, 2017.

Julia Kreutzer, Joost Bastings, and Stefan Riezler. Joey NMT: A minimalist NMT toolkit for novices. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP): System Demonstrations, Hong Kong, China, 2019.

Laura Martinus and Jade Z Abbott. A focus on neural machine translation for african languages. ArviX Preprint, 2019.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english, 2019.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Neural machine translation of rare words with subword units. arXiv preprint arXiv:1508.07909, 2015.

Statista. Internet user penetration in nigeria from 2017 to 2023. https://www.statista.com/statistics/484918/internet-user-reach-nigeria/, 2019.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Advances in Neural Information Processing Systems, pp. 5998–6008, 2017.

W3Techs. Usage of content languages for websites. https://w3techs.com/technologies/overview/content_2020.

## A ANNEXE

## A.1 TRADUCTIONS DE L’ANGLAIS EN PIDGIN

## Non supervisé (au niveau des mots) :

p05-01.png

Tableau 3 : Résultats non supervisés (au niveau du mot) de l'anglais au pidgin nigérian

## Supervisé (niveau mot):

p05-02.png

Tableau 4: Résultats supervisés (au niveau des mots) de l'anglais vers le pidgin nigérian

## Supervisé (Byte Pair Encoding) :

p05-03.png

Tableau 5 : Résultats supervisés (Encodage par paires d'octets) de l'anglais au pidgin nigérian

Discussions : Les enseignements suivants peuvent être tirés des exemples de traductions présentés dans les tableaux ci-dessus :

1. Le modèle non supervisé a obtenu de mauvais résultats sur certains exemples de traduction simples, comme le premier exemple de traduction.

2. Pour tous les modèles de traduction, le modèle fait des hypothèses qui sont grammaticalement et qualitativement correctes, mais qui ne correspondent pas exactement à la traduction de référence, comme le deuxième exemple de traduction.

3. Étonnamment, le modèle non supervisé performe mieux sur certains exemples de traduction relativement simples que les deux modèles supervisés. Le troisième exemple est un cas typique de ce type.

4. Les modèles de traduction supervisés semblent mieux performer pour les traductions d'exemples plus longs que pour l'exemple non supervisé.

## A.2 TRADUCTIONS DU PIDGIN EN ANGLAIS

## Non supervisé (au niveau des mots) :

p06-01.png

Tableau 6 : Résultats non supervisés (au niveau des mots) de l'anglais vers le pidgin nigérian

## Supervisé (niveau mot):

p06-02.png

Tableau 7 : Résultats supervisés (au niveau des mots) de l'anglais vers le pidgin nigérian

## Supervisé (Byte Pair Encoding) :

p06-03.png

Tableau 8 : Résultats supervisés (Encodage par paires d'octets) de l'anglais au pidgin nigérian
