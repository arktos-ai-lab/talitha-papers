> Machine translation (fr) of "Unsupervised Pidgin Text Generation By Pivoting English Data and Self-Training" by Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg, https://arxiv.org/abs/2003.08272, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## GÉNÉRATION DE TEXTE PIDGIN NON SUPERVISÉE PAR PIVOTAGE DE DONNÉES ANGLAISES ET AUTO-APPRENTISSAGE

Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg

**Affiliations**  
Ernie Chang1, David Ifeoluwa Adelani2, Xiaoyu Shen2 & Vera Demberg1  
1Department of Language Science and Technology, Saarland University, Germany  
2Spoken Language Systems (LSV), Saarland Informatics Campus, Germany  


## RÉSUMÉ

L'anglais pidgin ouest-africain est une langue qui est parlée de manière significative en Afrique de l'Ouest, composée d'au moins 75 millions de locuteurs. Néanmoins, les systèmes de traduction automatique appropriés et les jeux de données pertinents de traitement automatique du langage naturel pour le pidgin anglais sont pratiquement absents. Dans ce travail, nous développons des techniques visant à combler le fossé entre le pidgin anglais et l'anglais dans le contexte de la génération de langage naturel. En nous appuyant sur le texte monolingue en pidgin anglais précédemment publié et le corpus parallèle de données en texte anglais, nous espérons construire un système capable de générer automatiquement des descriptions en pidgin anglais à partir de données structurées. Nous entraînons d'abord un système de génération de texte anglais à partir de données, avant d'employer des techniques de traduction automatique neuronale non supervisée et d'auto-entraînement pour établir l'alignement interlingue pidgin-anglais. L'évaluation humaine effectuée sur les textes en pidgin générés montre que, bien que encore loin d'être pratiquement utilisable, la technique de pivotement + auto-apprentissage améliore à la fois la fluidité et la pertinence des textes en pidgin.

## 1 INTRODUCTION

L’anglais pidgin est l’une des langues les plus parlées en Afrique de l’Ouest avec environ 75 millions de locuteurs estimés au Nigeria; et plus de 5 millions de locuteurs estimés au Ghana (Ogueji & Ahia, 2019). Bien qu'il y ait eu des efforts récents pour populariser le pidgin english monolingue, comme on le voit dans le BBC Pidgin, il reste une langue peu dotée en termes de corpus parallèle disponible pour la traduction automatique. De même, ce scénario de langue peu dotée s'étend à d'autres domaines de la génération de langage naturel (NLG) tels que le résumé automatique, la génération de texte à partir de données et autres (Lebret et al., 2016; Hong et al., 2019; de Souza et al., 2018; Chang et al., 2021b;a) −où la génération en pidgin anglais est largement inexplorée. La rareté est encore aggravée lorsque le système de génération de langage en pipeline inclut d'autres sous-modules qui calculent la similarité textuelle sémantique (Zhuang & Chang, 2017), qui n'existe que dans la langue anglaise.

Les travaux antérieurs sur la traduction automatique neuronale non supervisée pour l'anglais pidgin ont construit un corpus monolingue (Ogueji & Ahia, 2019), et ont obtenu un score BLEU de 5,18 de l'anglais vers le pidgin. Cependant, il existe un problème de décalage de domaine entre les tâches de NLG en aval et le système de traduction automatique entraîné. Cela crée une mise en garde où les systèmes de MT anglais-Pidgin résultants (entraînés sur le domaine des nouvelles et de la Bible) ne peuvent pas être directement utilisés pour traduire des textes anglais hors domaine en Pidgin. Un exemple de texte en anglais/pidgin dans le domaine des restaurants (Novikova et coll., 2017) est présenté dans le tableau 1.

Néanmoins, nous soutenons que ce problème de décalage de domaine peut être atténué en utilisant le texte anglais dans le domaine cible comme langue pivot (Guo et al., 2019). À cette fin, nous explorons cette idée sur la tâche de génération neuronale de données-texte qui a fait l'objet de nombreuses recherches récentes. La génération neuronale de données en pidgin est essentielle sur le continent africain, d'autant plus que de nombreux systèmes de données-à-texte existants sont basés sur l'anglais, par exemple les systèmes de bulletins météorologiques (Sripada et al., 2002; Belz, 2008). Ce travail vise à combler le fossé entre beaucoup de ces systèmes basés sur l'anglais et Pidgin en entraînant un système de TA anglais-pidgin dans le domaine d'une manière non supervisée. De cette façon, les systèmes NLG basés sur l'anglais peuvent être adaptés localement en traduisant le texte anglais de sortie en pidgin anglais. Nous utilisons le corpus parallèle de données-texte E2E (Novikova et al., 2017) composé de données tabulaires et de descriptions en anglais dans le domaine des restaurants. L'entraînement du système de MT dans le domaine se fait en deux étapes: (1) Nous utilisons les textes anglais côté cible comme pivot, et entraînons une NMT non supervisée (modèle <sub>unsup</sub>) directement entre le texte anglais dans le domaine et le corpus Pidgin monolingue disponible. (2) Ensuite, nous employons l'auto-apprentissage (He et al., 2019) pour créer des paires parallèles augmentées afin de continuer à mettre à jour le système (modèle<sub>self</sub> ).

p02-patch01.png

Tableau 1 : Exemple de texte parallèle anglais-pidgin du domaine de la restauration.

p02-01.png

Tableau 2 : PidginUNMT est entraîné sur des textes anglais et pidgin non parallèles et hors domaine. model<sub>unsup</sub> fait référence à un NMT non supervisé entraîné sur des textes anglais en domaine et des textes pidgin hors domaine. model<sub>self</sub> augmente en outre model<sub>unsup</sub> avec des paires pseudo-parallèles obtenues par auto-apprentissage.

## 2 APPROCHE

La première phase de l’approche nécessite l’entraînement d’un système de NMT non supervisé similaire à Ogueji & Ahia (2019) (PidginUNMT). Similaire à Ogueji & Ahia (2019), nous entraînons le modèle interlingue en utilisant FastText Bojanowski et al. (2017) sur le corpus combiné Pidgin-Anglais. Ensuite, nous entraînons une NMT non supervisée similaire à Lample et al. (2017); Artetxe et al. (2017); Ogueji & Ahia (2019) entre eux pour obtenir le modèle <sub>unsup</sub>. Ensuite, nous utilisons le modèle <sub>unsup</sub> pour construire un corpus pseudo-parallèle en prédisant le texte Pidgin cible à partir de l'entrée en anglais. Nous ajoutons cet ensemble de données au corpus monolingue existant. L'étape d'auto-apprentissage consiste à mettre à jour le modèle <sub>unsup</sub> sur le corpus pseudo-parallèle et le corpus monolingue non-parallèle pour obtenir le modèle <sub>self</sub>.

## 3 EXPÉRIENCES ET RÉSULTATS

Nous menons des expériences sur le corpus E2E (Novikova et al., 2017) qui comprend environ 42k échantillons dans l'ensemble d'entraînement. Le corpus Pidgin monolingue contient 56 695 phrases et 32 925 mots uniques. L'évaluation humaine a été effectuée sur l'ensemble de test (630 instances de données pour E2E) en faisant la moyenne des scores de 2 locuteurs natifs de Pidgin sur la pertinence (0 ou 1 pour indiquer la pertinence ou non) et la fluidité (0, 1 ou 2 pour indiquer la lisibilité). Le tableau 2 montre que le modèle <sub>self</sub> surpasse la traduction directe (PidginUNMT) et le modèle d'apprentissage non supervisé <sub>unsup</sub> en termes de pertinence et qu'il est à égalité avec PidginUNMT en termes de fluidité. Nous affichons également des résultats d'échantillonnage pertinents dans le tableau 3 à tous les niveaux de fluidité.

p02-02.png

Tableau 3 : Échantillon de résultats pertinents (score de 1) de Pidgin issus du modèle<sub>self</sub> avec divers scores de fluidité.

## 4 CONCLUSION

Dans cet article, nous avons montré qu'il est possible d'améliorer la génération de texte Pidgin à faibles ressources dans un scénario à faibles ressources démontré. En utilisant du texte anglais non parallèle intra-domaine et du texte Pidgin extra-domaine ainsi qu'un algorithme d'auto-apprentissage, nous montrons que la fluidité et la pertinence peuvent être davantage améliorées. Ce travail sert de point de départ pour de futurs travaux sur Pidgin NLG en l'absence de données annotées. Pour les travaux futurs, nous utiliserons également la traduction automatique statistique basée sur des phrases pour améliorer encore le travail actuel.

## 5 REMERCIEMENTS

Cette recherche a été financée en partie par la SFB 248 "Foundations of Perspicuous Software Systems". Nous remercions sincèrement les évaluateurs anonymes pour leurs commentaires perspicaces qui nous ont aidés à améliorer cet article.

## Notes

1 Bien que les variantes de l'anglais pidgin abondent, la langue est assez uniforme à travers le continent. Dans ce travail, nous avons orienté notre recherche vers la variante la plus couramment parlée du pidgin-english ouest-africain − le pidgin-english nigérian.

2 https://www.bbc.com/pidgin

## RÉFÉRENCES

Mikel Artetxe, Gorka Labaka, Eneko Agirre, and Kyunghyun Cho. Unsupervised neural machine translation. arXiv preprint arXiv:1710.11041, 2017.

Anja Belz. Automatic generation of weather forecast texts using comprehensive probabilistic generation-space models. Natural Language Engineering, 14(4):431–455, 2008.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146, 2017. ISSN 2307-387X.

Ernie Chang, Vera Demberg, and Alex Marin. Jointly improving language understanding and generation with quality-weighted weak supervision of automatic labeling. Proceedings of EACL 2021, 2021a.

Ernie Chang, Xiaoyu Shen, Dawei Zhu, Vera Demberg, and Hui. Su. Neural data-to-text generation with lm-based text augmentation. Proceedings of EACL 2021, 2021b.

José GC de Souza, Michael Kozielski, Prashant Mathur, Ernie Chang, Marco Guerini, Matteo Negri, Marco Turchi, and Evgeny Matusov. Generating e-commerce product titles and predicting their quality. In Proceedings of the 11th International Conference on Natural Language Generation, pp. 233–243, 2018.

Yinpeng Guo, Yi Liao, Xin Jiang, Qing Zhang, Yibo Zhang, and Qun Liu. Zero-shot paraphrase generation with multilingual language models. arXiv preprint arXiv:1911.03597, 2019.

Junxian He, Jiatao Gu, Jiajun Shen, and Marc'Aurelio Ranzato. Revisiting self-training for neural sequence generation. arXiv preprint arXiv:1909.13788, 2019.

Xudong Hong, Ernie Chang, and Vera Demberg. Improving language generation from feature-rich tree-structured data with relational graph convolutional encoders. In Proceedings of the 2nd Workshop on Multilingual Surface Realisation (MSR 2019), pp. 75–80, 2019.

Guillaume Lample, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. Unsupervised machine translation using monolingual corpora only. arXiv preprint arXiv:1711.00043, 2017.

Rémi Lebret, David Grangier, and Michael Auli. Neural text generation from structured data with application to the biography domain. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 1203–1213, 2016.

Jekaterina Novikova, Ondřej Dušek, and Verena Rieser. The e2e dataset: New challenges for end-to-end generation. In Proceedings of the 18th Annual SIGdial Meeting on Discourse and Dialogue, pp. 201–206, 2017.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english. arXiv preprint arXiv:1912.03444, 2019.

Somayajulu Sripada, Ehud Reiter, Jim Hunter, and Jin Yu. Sumtime-meteo: Parallel corpus of naturally occurring forecast texts and weather data. Computing Science Department, University of Aberdeen, Aberdeen, Scotland, Tech. Rep. AUCS/TR0201, 2002.

WenLi Zhuang and Ernie Chang. Neobility at semeval-2017 task 1: An attention-based sentence similarity model. arXiv preprint arXiv:1703.05465, 2017.
