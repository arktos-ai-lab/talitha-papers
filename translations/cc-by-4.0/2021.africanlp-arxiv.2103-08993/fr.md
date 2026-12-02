> Machine translation (fr) of "Fast Development of ASR in African Languages using Self Supervised Speech Representation Learning" by Jama Hussein Mohamud, Lloyd Acquaye Thompson, Aissatou Ndoye, Laurent Besacier, https://arxiv.org/abs/2103.08993, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Développement rapide de l'ASR dans les langues africaines en utilisant l'apprentissage auto-supervisé de la représentation vocale

Jama Hussein Mohamud, Lloyd Acquaye Thompson, Aissatou Ndoye, Laurent Besacier

**Affiliations**  
Jama Hussein Mohamud∗  
Lloyd Acquaye Thompson∗  
Aissatou Ndoye∗ and Laurent Besacier†  
, and   
∗ African Masters of Machine Intelligence, Rwanda  
† Naver Labs, Europe

## Résumé

Ce document est une collaboration informelle lancée lors du programme African Master of Machine Intelligence (AMMI) en juin 2020. Après une série de conférences et de laboratoires sur la collecte de données vocales à l'aide d'applications mobiles et sur l'apprentissage auto-supervisé de la représentation à partir de la parole, un petit groupe d'étudiants et le conférencier ont continué à travailler sur des projets de reconnaissance automatique de la parole (ASR) pour trois langues: le wolof, le ga et le somali. Cet article décrit le processus de collecte des données et les systèmes ASR développés avec une petite quantité (1h) de parole transcrite comme données d'entraînement. Dans ces conditions de faibles ressources, le pré-entraînement d'un modèle sur une grande quantité de parole brute est fondamental pour développer un système ASR efficace.

## 1 Introduction

L'apprentissage auto-supervisé utilisant des données non étiquetées étendues a été exploré avec des résultats prometteurs en traitement d'image (Chen et al., 2020a), et en traitement automatique du langage naturel (Devlin et al., 2018). Des travaux pionniers ont étudié la représentation auto-supervisée à partir de la parole (Baevski et al., 2019; Kawakami et al., 2020; Chung et Glass, 2020a). Ils ont réussi à améliorer les performances sur des tâches en aval en reconnaissance de la parole et dans des scénarios à faibles ressources. Dans cet article, nous étudions la possibilité de tirer parti de la parole non étiquetée pour la reconnaissance automatique de la parole (ASR) de bout en bout dans un contexte de ressources extrêmement faibles: seulement 1 heure de parole transcrite (rapidement collectée avec une application mobile (Besacier et al., 2019)) est disponible sous forme de données supervisées pour entraîner un système ASR.

Plus précisément, nous évaluons le Contrastive Predictive Coding (CPC) (Baevski et al., 2019) en tant que méthode de représentation de la parole non supervisée et l’appliquons à l’ASR dans 3 langues africaines : le wolof, le ga et le somali.

## 2 Travaux connexes

La plupart des méthodes d'apprentissage profond reposent fortement sur de grandes quantités de données d'entraînement étiquetées. En particulier, les modèles acoustiques actuels nécessitent des milliers d’heures de parole transcrite pour obtenir de bonnes performances, ce qui fait défaut à la majorité des près de 7 000 langues parlées dans le monde (Lewis et al., 2009). Pour surmonter cela, l'apprentissage auto-supervisé a récemment été proposé comme une alternative intéressante pour l'apprentissage de la représentation des données tout en nécessitant moins ou pas de données annotées. De telles représentations apprises ont connu un grand succès en vision par ordinateur (Bachman et al., 2019 ; Chen et al., 2020b ; He et al., 2020 ; Hénaff et al., 2020 ; Misra et van der Maaten, 2019) ainsi qu’en traitement du langage naturel (Devlin et al., 2019 ; Peters et al., 2018 ; Radford et al., 2018).

L’apprentissage auto-supervisé à partir de la parole consiste à résoudre des pseudo-tâches ne nécessitant pas d’annotations humaines comme pré-entraînement aux tâches réelles à résoudre. Ces pseudo-tâches visent à prédire les prochains échantillons ou à résoudre des problèmes d'ordre. Le codage prédictif autorégressif (APC) (Chung et al., 2019; Chung et Glass, 2020b) considère la structure séquentielle de la parole et prédit des informations concernant un futur cadre. Un objectif d’apprentissage plus facile est introduit dans le Contrastive Predictive Coding (CPC) qui consiste à distinguer une vraie trame audio future des négatifs (Baevski et al., 2019 ; Schneider et al., 2019 ; Kahn et al., 2019b). Chung et Glass (2020a) montrent que de telles représentations sont utiles pour améliorer plusieurs tâches liées à la parole tandis que Kawakami et al. (2020) étendent ces travaux en examinant la robustesse des représentations aux changements de domaine et de langue. Dans la même veine, Rivière et al. (2020) comparent l'apprentissage pré-entraîné auto-supervisé et supervisé pour la reconnaissance automatique de la parole et montrent que le pré-entraînement CPC extrait des caractéristiques qui se transfèrent bien à d'autres langues, étant à égalité ou même surpassant le pré-entraînement supervisé. Une autre voie prometteuse consiste à utiliser l'amélioration de la parole comme tâche pour l'apprentissage de la représentation des caractéristiques (Ravanelli et al., 2020; Engel et al., 2020). Enfin, plusieurs tâches auto-supervisées peuvent être abordées conjointement pour découvrir de meilleures représentations de la parole (Pascual et al., 2019).

## 3 Collecte de données rapide à l'aide d'une application mobile

## 3.1 Collecte des données

En utilisant des applications sur des appareils mobiles, il est désormais possible de collecter des enregistrements audio et vidéo auprès d'un grand nombre de locuteurs avec une supervision moindre de la part du chercheur. Les applications réduisent la pression de définir le meilleur processus de sélection d'échantillonnage, quels locuteurs, et quelles données collecter exactement. De plus, des méta-informations supplémentaires peuvent être collectées automatiquement à partir d'appareils mobiles (coordonnées géographiques, modèles de mouvement, images, codes temporels). Par exemple, des images (photos prises par potentiellement une centaine d'utilisateurs) peuvent être utilisées pour enrichir des bases de données lexicales ou, à l'inverse, ces images peuvent être utilisées pour susciter la parole.

Dans ce travail, des enregistrements de parole ont été obtenus à partir de texte en utilisant LIG-AIKUMA (Blachon et al., 2016; Besacier et al., 2019), qui est une version améliorée de l'application Android Aikuma initialement développée par Steven Bird et ses collègues (Bird et al., 2014). Des fonctionnalités ont été ajoutées à l'application pour faciliter la collecte de données de parole. Le résultat est une application Android gratuite fonctionnant sur divers téléphones mobiles et tablettes. Il propose une gamme de différents modes de collecte de la parole (enregistrement, reparler, traduction et élicitation) et offre la possibilité de partager des enregistrements entre les utilisateurs. Il peut être téléchargé à partir d'un site web dédié.

La collecte de données a eu lieu en juin 2020, lors du Master africain de Machine Intelligence. Un projet d'enregistrement de la parole a été mené en utilisant LIG-AIKUMA. Chaque étudiant (ou le duo d'étudiants) a enregistré 2 heures de parole dans leur langue maternelle en utilisant l'application mobile. Il en a résulté 30 dépôts couvrant 19 langues africaines au total.

## 3.2 Les trois langues

La langue wolof appartient à la famille des langues nigero-congolaises, qui appartient à la branche atlantique. Elle est parlée au Sénégal, en Gambie, en Mauritanie et est la langue maternelle du groupe ethnique des Wolof. Environ dix millions de personnes parlent le wolof. Il a 29 phonèmes consonnes et 9 phonèmes voyelles.

Environ deux millions de natifs à Accra parlent la langue Ga-Adangme. Elle fait partie de la branche Kwa de la famille de langues Niger-Congo. La langue Ga possède 31 phonèmes consonantiques, 7 voyelles orales, 5 voyelles nasales avec des longueurs de voyelles différentes. L'origine du texte transcrit a été extraite de sources publiques disparates via des matériaux en ligne et des copies papier. Le corpus comprend la littérature Ga, des contenus religieux du site web des Témoins de Jéhovah, des poèmes et des chansons composés en Ga.

Le somali est une langue afro-asiatique appartenant à la branche cushitique. C'est une langue officielle de la Somalie et du Somaliland, une langue nationale à Djibouti et une langue de travail dans la région somalienne de l'Éthiopie et du nord-est du Kenya. Il est écrit officiellement avec l'alphabet latin et il a 21 consonnes et 5 voyelles phonèmes. Le corpus de texte somali est une collection de poèmes obtenus auprès de (Hadraawi).

Dans cet article, nous nous sommes concentrés sur les trois ensembles de données de langues africaines (1h ou 2h chacun) collectés par les auteurs. Les énoncés totaux pour tous les ensembles de données collectés s'accumulent à 8359 comme indiqué dans le tableau 1. Nous divisons les données en train, dev et test pour chaque langue et entraînons nos systèmes ASR sur la partie train et les évaluons sur la partie test.

Nous avons également bénéficié d’un ensemble de données plus important (20h) en wolof collecté lors d’un projet précédent de Gauthier et al (2016).

p02-01.png

Tableau 1 : Nombre d’énoncés pour chaque petit ensemble de données recueillies à l’aide du LIG-AIKUMA

## 4 Apprentissage de représentation auto-supervisé avec codage prédictif contrastif (CPC)

p03-01.png

Figure 1 : Architecture CPC : figure adoptée de van den Oord et al. (2019). L'encodeur non linéaire g<sub>enc</sub> délimite la séquence d'entrée des observations x<sub>t</sub> en représentations latentes z<sub>t</sub> = g<sub>enc</sub>(x<sub>t</sub>). Le modèle auto-régressif g<sub>ar</sub> condense ensuite tous les z<=t dans l'espace latent pour obtenir une représentation latente de contexte c<sub>t</sub> = g<sub>ar</sub>(z<=t), et x<sub>t+k</sub> représente les observations futures tandis que x<sub>t−k</sub> représente le latent observé.

CPC apprend des caractéristiques auto-supervisées en prédisant des caractéristiques latentes futures en utilisant de puissants modèles autorégressifs. Nous avons suivi l'approche de Rivière et al. (2020) et utilisé le modèle de pré-entraînement auto-supervisé introduit dans Schneider et al. (2019) (wav2vec) qui est basé sur le codage prédictif contrastif (voir figure 1).

Le modèle utilise (1) un réseau d'encodeur qui convertit le signal audio en une représentation latente, et (2) un réseau de contexte qui agrège plusieurs étapes temporelles pour construire des représentations contextualisées. Le modèle complet (encodeur+contexte) est entraîné de bout en bout pour distinguer un échantillon qui est k étapes dans le futur d'échantillons négatifs choisis uniformément dans la même séquence audio. Une perte contrastive est minimisée pour chaque pas k = 1,..., K et la perte globale est additionnée sur différentes tailles de pas (plus de détails dans Schneider et al. (2019)). L'architecture CPC dans la Fig. 1 obtenue de van den Oord et al. (2019) explique en détail le flux du modèle CPC et, par conséquent, nous inciterons les lecteurs à explorer l'article original.

Nous avons évalué le modèle CPC initialement entraîné sur un grand ensemble de données anglais en l'utilisant comme extracteur de caractéristiques pour ASR en utilisant nos trois ensembles de données africains (1-2h). De même, nous avons entraîné un nouveau modèle CPC sur des données wolof de 20 heures et testé comment il peut être transféré à ASR en utilisant les mêmes ensembles de données africains (1-2 heures).

## 5 Expériences et résultats

Cette section décrit l'approche utilisée dans les expériences et leurs résultats, documentés dans le tableau 2 et 3, ainsi que certaines observations utiles faites à partir de ces figures.

## 5.1 Expériences

Le tableau 2 indique le taux d'erreur de phones (PER) pour les quatre modèles ASR avec Linear/MFCC comme référence. MFCC (Mel Frequency Cepstral Coefficients) est utilisé comme caractéristique acoustique standard pour la reconnaissance vocale et l'identification des locuteurs. Le modèle CPC-English a été pré-entraîné sur un grand ensemble de données en anglais (Libri-Light) avec 60 000 heures de données de parole brutes (Kahn et al., 2019a). Le modèle CPC-Wolof est entraîné sur l'ensemble de données Wolof de 20 heures tel qu'introduit précédemment. Dans le modèle CPC-Finetuned-Wolof, nous avons initialisé les poids du modèle CPC avec ceux du modèle CPC-English, puis nous avons affiné ses paramètres en utilisant le corpus Wolof de 20 heures.

Pour l'apprentissage supervisé de l'ASR, nous avons figé le modèle après le pré-entraînement et simplement appris un classificateur linéaire pour la langue cible en utilisant les plus petits sous-ensembles transcrits (c'est-à-dire 1 heure chacun) des 3 langues. Comme expliqué dans (Rivière et al., 2020), la classification linéaire est effectuée à partir de la concaténation de 8 représentations vectorielles consécutives pour correspondre à la taille moyenne d'un phonème. Nous utilisons ensuite la perte CTC (Graves et al., 2006) entre nos prédictions de modèle et les transcriptions de phonème non alignées. Tous les modèles de backbone CPC ont été entraînés pour 200 époques et toutes les expériences de réglage fin ASR ont été effectuées avec 30 époques.

## 5.2 Résultats

Notre tableau montre que les meilleurs résultats (PER le plus faible) sont obtenus avec le modèle pré-entraîné CPC-English (60K), ce qui confirme qu'un modèle CPC entraîné sur un grand jeu de données peut bien transférer de manière cross-lingue. D'autre part, l'entraînement d'un modèle CPC sur 20 heures de parole en wolof (CPC-Wolof) est meilleur qu'une ligne de base MFCC mais moins bon que le pré-entraînement CPC-English (60K). Une explication probable est que CPC-English a été entraîné avec une plus grande diversité de locuteurs que CPC-Wolof. Étonnamment, l'adaptation de notre modèle CPC à Wolof par réglage fin (CPC-Finetuned-Wolof) n'améliore pas non plus les résultats sur la tâche ASR de Wolof.

Nous avons également étudié comment l'utilisation de données volumineuses pour l'ajustement fin améliore les performances. Le tableau 3 rapporte les résultats PER pour les expériences réalisées en se concentrant sur les tailles de données pour la langue wolof. Toutes les tentatives ont utilisé le modèle CPC pré-entraîné sur le très grand jeu de données anglais (60k-hrs). Nous avons figé les paramètres et utilisé des données transcrites Wolof de 1h pour obtenir un PER de 0,32 (déjà rapporté dans le tableau 2). Ensuite, nous avons utilisé le modèle CPC-anglais, ajouté le classificateur linéaire pour la reconnaissance des phonèmes et ensuite affiné l'architecture complète (modèle de base + classificateur linéaire) en utilisant soit 1h (ligne 2d) en wolof ou 20h (ligne 3d) en wolof.

p04-01.png

Tableau 2 : Transfert de modèles pré-entraînés auto-supervisés vers l'ASR (mesuré en tant que taux d'erreur de phones – PER sur des ensembles de test) dans 3 langues (wol : Wolof, so : Somali, ga : Ga). Linéaire/MFCCs : référence utilisant des caractéristiques MFCC. CPC Anglais : modèle pré-entraîné sur 60k heures de parole en anglais (de (Kahn et al., 2019a)). CPC Wolof : modèle pré-entraîné sur 20 heures de données wolof. CPC-Finetuned-Wolof : CPC Anglais affiné sur 20h de données wolof. Pour l'ASR, nous entraînons un classifieur linéaire au-dessus des caractéristiques figées en utilisant 1h pour chaque langue.

p04-02.png

Tableau 3 : PER sur ASR Wolof (ensemble de test) en utilisant 1h de parole transcrite / 20h de parole transcrite.

Nous pouvons observer à partir des résultats que l'utilisation d'une plus grande quantité de données (c'est-à-dire 20 heures) pour le réglage fin améliore le PER (qui a atteint son meilleur PER = 0,28). Cette amélioration provient des données plus importantes puisque le réglage fin de l'architecture complète avec seulement 1h de parole transcrite a en fait dégradé les résultats par rapport à un modèle CPC figé (comparer les lignes 1 et 2 du même tableau).

Nous avons également montré que les langues provenant de la même famille produisaient des résultats indiscernables en utilisant le wolof comme modèle de base. Le wolof et le ga appartiennent à la famille des langues nigéro-congolaises, obtenant respectivement 0,43 et 0,44 pour PER. Il semble qu'un modèle pré-entraîné sur le wolof pourrait bien se transférer à d'autres langues géographiquement proches, mais cette affirmation devrait être confirmée avec un modèle de base entraîné sur plus de données wolof.

## 6 Conclusion

Nous avons présenté un projet complet de développement d’ASR pour trois langues d’Afrique : le wolof, le ga et le somali. Le projet comprenait la collecte de données (à l'aide d'une application mobile personnalisée), l'exploitation de modèles pré-entraînés dans une langue différente (l'anglais) et l'entraînement de systèmes de reconnaissance de phones avec une petite quantité de données supervisées.

Bien que l'apprentissage par transfert croisé de langues ait montré beaucoup de succès dans le traitement de la parole et du langage naturel, notre travail montre un succès similaire dans quelques langues africaines. Notre approche surpasse également la référence MFCC, ce qui indique que la représentation apprise par CPC peut construire des systèmes ASR même lorsque nous avons des données parole-texte limitées.

En ce qui concerne les travaux futurs, le modèle wav2vec2.0 récemment introduit (Baevski et al., 2020) semble être une direction prometteuse pour de nouvelles expériences sur l’apprentissage de représentation auto-supervisé pour l’ASR.

## Notes

1 http://lig-aikuma.imag.fr

2 https://aimsammi.org

3 https://github.com/besacier/AMMIcourse/tree/master/STUDENTS-RETURN

4 http://www.farshaxan.com/Gabayaa/hadraawi.html

5 https://github.com/besacier/ALFFA_PUBLIC/tree/master/ASR/WOLOF

6 Le travail sur le modèle wav2vec2.0 de Baevski et al. (2020), récemment introduit, est laissé pour les travaux futurs.

## Références

Philip Bachman, R Devon Hjelm, and William Buchwalter. 2019. Learning representations by maximizing mutual information across views. arXiv preprint arXiv:1906.00910.

Alexei Baevski, Michael Auli, and Abdelrahman Mohamed. 2019. Effectiveness of self-supervised pre-training for speech recognition.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations.

Laurent Besacier, Elodie Gauthier, and Sylvie Voisin. 2019. Lessons learnt after development and use of a data collection app for language documentation (lig-aikuma). In International Congress of Phonetic Sciences ICPhS 2019, Melbourne, Australia.

Steven Bird, Florian R. Hanke, Oliver Adams, and Haejoong Lee. 2014. Aikuma: A mobile app for collaborative language documentation. ACL 2014.

D. Blachon, E. Gauthier, L. Besacier, G.-N. Kouarata, M. Adda-Decker, and A. Rialland. 2016. Parallel speech collection for under-resourced language studies using the LIG-Aikuma mobile device app. In Proceedings of SLTU (Spoken Language Technologies for Under-Resourced Languages).

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020a. A simple framework for contrastive learning of visual representations.

Ting Chen, Simon Kornblith, Mohammad Norouzi, and Geoffrey Hinton. 2020b. A simple framework for contrastive learning of visual representations.

Yu-An Chung and James Glass. 2020a. Generative pre-training for speech with autoregressive predictive coding. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 3497–3501. IEEE.

Yu-An Chung and James Glass. 2020b. Improved speech representations with multi-target autoregressive predictive coding.

Yu-An Chung, Wei-Ning Hsu, Hao Tang, and James R. Glass. 2019. An unsupervised autoregressive model for speech representation learning. CoRR, abs/1904.03240.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding.

Jesse Engel, Lamtharn Hantrakul, Chenjie Gu, and Adam Roberts. 2020. Ddsp: Differentiable digital signal processing.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. In 10th Language Resources and Evaluation Conference (LREC 2016).

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Kaiming He, Haoqi Fan, Yuxin Wu, Saining Xie, and Ross Girshick. 2020. Momentum contrast for unsupervised visual representation learning.

Olivier J. Hénaff, Aravind Srinivas, Jeffrey De Fauw, Ali Razavi, Carl Doersch, S. M. Ali Eslami, and Aaron van den Oord. 2020. Data-efficient image recognition with contrastive predictive coding.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. 2019a. Libri-light: A benchmark for ASR with limited or no supervision. CoRR, abs/1912.07875.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. 2019b. Libri-light: A benchmark for asr with limited or no supervision.

Kazuya Kawakami, Luyu Wang, Chris Dyer, Phil Blunsom, and Aaron van den Oord. 2020. Learning robust and multilingual speech representations. arXiv preprint arXiv:2001.11128.

M Paul Lewis, Gary F Simons, and Charles D Fennig. 2009. Ethnologue: languages of the world, dallas, texas: Sil international. Online version: http://www. ethnologue. com, 12(12):2010.

Ishan Misra and Laurens van der Maaten. 2019. Self-supervised learning of pretext-invariant representations.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. 2019. Representation learning with contrastive predictive coding.

Santiago Pascual, Mirco Ravanelli, Joan Serra, Antonio Bonafonte, and Yoshua Bengio. 2019. Learning problem-agnostic speech representations from multiple self-supervised tasks. arXiv preprint arXiv:1904.03416.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. 2018. Deep contextualized word representations.

Alec Radford, Karthik Narasimhan, Tim Salimans, and Ilya Sutskever. 2018. Improving language understanding by generative pre-training.

Mirco Ravanelli, Jianyuan Zhong, Santiago Pascual, Pawel Swietojanski, Joao Monteiro, Jan Trmal, and Yoshua Bengio. 2020. Multi-task self-supervised learning for robust speech recognition.

Morgane Rivière, Armand Joulin, Pierre-Emmanuel Mazaré, and Emmanuel Dupoux. 2020. Unsupervised pretraining transfers well across languages. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 7414–7418. IEEE.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised Pre-Training for Speech Recognition. In Proc. Interspeech 2019, pages 3465–3469.
