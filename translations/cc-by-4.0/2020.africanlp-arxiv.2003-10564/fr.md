> Machine translation (fr) of "Improving Yorùbá Diacritic Restoration" by Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún, https://arxiv.org/abs/2003.10564, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AMÉLIORATION DE LA RESTAURATION DES DIACRITIQUES EN YORÙBÁ

Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún

**Affiliations**  
Iroro Fred Ọ̀nọ̀mẹ̀ Orife  
Niger-Volta LTI  
David I. Adélaní  
Saarland University, Niger-Volta LTI  
Timi Fasubaa  
Niger-Volta LTI  
Victor Williamson  
University of Wisconsin-Milwaukee  
Wuraola Fisayo Oyewusi  
Data Science Nigeria  
Ọlámilékan Wahab  
Niger-Volta LTI  
Kọ́lá Túbọ̀sún  
Yorùbá Name  
,   
,   
, , 

## 1 INTRODUCTION

Yorùbá est une langue tonale parlée par plus de 40 millions de personnes dans les pays du Nigeria, du Bénin et du Togo en Afrique de l'Ouest. La phonologie est composée de dix-huit consonnes, sept voyelles orales et cinq phonèmes de voyelles nasales avec trois types de tons réalisés sur toutes les voyelles et les consonnes nasales syllabiques (Akinlabi, 2004). L’orthographe yorùbá fait un usage notable des signes diacritiques tonaux, connus sous le nom d’amí ohùn, pour désigner les motifs tonaux, et des signes diacritiques orthographiques comme les points bas pour divers sons de la langue (Adegbola & Odilinye, 2012 ; Wells, 2000).

Les signes diacritiques fournissent des informations morphologiques, sont cruciaux pour la désambiguïsation lexicale et la prononciation, et sont vitaux pour toute tâche de traitement informatique de la parole ou du langage naturel (NLP). Pour construire un écosystème robuste de technologies en langue Yorùbá, le texte Yorùbá doit être correctement représenté dans les environnements informatiques. L'objectif ultime des systèmes de restauration diacritique automatique (ADR) est de faciliter la saisie de texte et la correction de texte qui encourage l'orthographe correcte et favorise l'utilisation quotidienne de la langue dans les médias électroniques.

## 1.1 AMBIGUITÉ DANS LE TEXTE NON DIACRITISÉ

Le principal défi dans un texte non diacritisé est qu’il est très ambigu (Orife, 2018; Asahiah et al., 2017; Adegbola & Odilinye, 2012; De Pauw et al., 2007). L'ADR tente de décoder l'ambiguïté présente dans un texte non-diacritisé. Adegbola et al. affirment que pour l'ADR, le "facteur d'erreur prédominant est le nombre d'arrangements alternatifs valides des marques diacritiques qui peuvent être appliquées aux voyelles et nasales syllabiques au sein des mots" (Adegbola & Odilinye, 2012).

Tableau 1 : Caractères diacritiques avec leurs formes non diacritiques

p01-01.png

## 1.2 AMÉLIORER LA PERFORMANCE DE GÉNÉRALISATION

Pour rendre les premiers modèles ADR open source accessibles à un public plus large, nous avons effectué des tests approfondis sur des textes familiers et conversationnels. Ces modèles seq2seq à attention douce (Orife, 2018), entraînés sur les trois premières sources du Tableau 2, ont souffert d'erreurs de généralisation de désadaptation de domaine et se sont révélés particulièrement faibles face aux contractions, aux emprunts ou aux variantes de phrases courantes. Comme ils avaient été entraînés sur des textes majoritairement bibliques, nous avons attribué ces erreurs à une faible diversité des sources et à un nombre insuffisant d'exemples d'entraînement. Pour remédier à ce problème, nous avons agrégé du texte provenant de diverses sources en ligne du domaine public ainsi que de livres réels. Après avoir numérisé des livres physiques provenant de bibliothèques personnelles, nous avons utilisé avec succès un logiciel commercial de reconnaissance optique de caractères (OCR) pour utiliser simultanément des caractères anglais, roumains et vietnamiens, formant un sur-ensemble approximatif de l'ensemble de caractères Yorùbá. Le texte avec une qualité incohérente a été mis dans une file d'attente spéciale pour une surveillance humaine ultérieure et une correction manuelle. La correction post-OCR de Háà Ènìyàn, une œuvre de fiction de quelque 20 038 mots, a pris à un expert deux semaines de travail à temps partiel pour la revoir et la corriger. Dans l'ensemble, les nouvelles sources de données comprenaient des textes variés provenant de sources conversationnelles, littéraires et religieuses diverses, ainsi que de magazines d'information, d'un livre de proverbes et d'une déclaration des droits de l'homme.

## 2 MÉTHODOLOGIE

Configuration expérimentale Le prétraitement des données, la préparation des textes parallèles et les hyperparamètres d'entraînement sont les mêmes que dans (Orife, 2018). Les expériences comprenaient des évaluations de l'effet des différents textes, notamment pour JW300, qui est un contributeur disproportionnellement important à l'ensemble de données. Nous avons également évalué les modèles entraînés avec des embeddings FastText pré-entraînés pour comprendre l'amélioration de performance possible avec les embeddings de mots (Alabi et al., 2020; Bojanowski et al., 2017). Notre configuration matérielle d'entraînement était une instance AWS EC2 p3.2xlarge avec OpenNMT-py (Klein et al., 2017).

Tableau 2 : Sources des données, prévalence et catégorie du texte

p02-01.png

Un nouveau jeu de données d'évaluation polyvalent et moderne Pour rendre l'ADR productif pour les utilisateurs, nos expériences de recherche devaient être guidées par un ensemble de tests basé sur des textes modernes, familiers et non exclusivement littéraires. Après une longue revue, nous avons sélectionné Global Voices, un corpus de textes journalistiques provenant d'une communauté multilingue de journalistes, traducteurs, blogueurs, universitaires et militants des droits de l'homme (Global Voices, 2005).

## 3 RÉSULTATS

Nous avons évalué les modèles ADR en calculant un score BLEU à référence unique à l'aide du script de notation Moses multi-bleu.perl, la perplexité prévue des prédictions du modèle et le taux d'erreur de mot (WER). Tous les modèles avec des données supplémentaires se sont améliorés par rapport à la ligne de base soft-attention à 3 corpus, avec JW300 offrant une augmentation de {33 %, 11 %} en BLEU et en WER absolu respectivement. Les analyses d'erreur ont révélé que le Transformer était robuste pour recevoir des chiffres, des mots rares ou à commutation de code en entrée et dégradait les performances ADR avec élégance. Dans de nombreux cas, cela signifiait que le modèle prédisait la forme non-diacritisée ou un mot apparenté à partir du contexte, mais continuait à prédire correctement les mots suivants dans la séquence. Le plongement fastText a fourni un petit gain de performance pour le transformeur, mais les résultats étaient mitigés selon les métriques pour les modèles à attention douce.

Tableau 3 : BLEU, perplexité prédite & WER sur le testset Global Voices

p03-01.png

## 4 CONCLUSIONS ET TRAVAUX FUTURS

Des étapes suivantes prometteuses incluent une automatisation supplémentaire de nos outils de nettoyage de données humains-dans-la-boucle, des recherches supplémentaires sur les embeddings de mots contextualisés pour le Yorùbá et la mise à disposition ou le déploiement des modèles ADR améliorés dans des applications et des appareils orientés utilisateur.

## Notes

1 https://github.com/Niger-Volta-LTI/yoruba-adr

2 https://github.com/Niger-Volta-LTI/yoruba-text

## RÉFÉRENCES

Tunde Adegbola and Lydia Uchechukwu Odilinye. Quantifying the effect of corpus size on the quality of automatic diacritization of Yorùbá texts. In Spoken Language Technologies for Under-Resourced Languages, pp. 48–53, 2012.

Akinbiyi Akinlabi. The sound system of Yorùbá. Lawal, N. Sadisu, MNO & Dopamu, A (Eds.) Understanding Yoruba life and culture. Trento: Africa World Press Inc, pp. 453–468, 2004.

Jesujoba O Alabi, Kwabena Amponsah-Kaakyire, David I Adelani, and Cristina España-Bonet. Massive vs. Curated Word Embeddings for Low-Resourced Languages. The Case of Yorùbá and Twi. In LREC, 2020.

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18(3):301–315, 2017. ISSN 2300-7036. URL https://journals.agh.edu.pl/csci/article/view/2128.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching Word Vectors with Subword Information. Transactions of the Association for Computational Linguistics, 5: 135–146, 2017. ISSN 2307-387X.

Guy De Pauw, Peter W Wagacha, and Gilles-Maurice De Schryver. Automatic Diacritic Restoration for Resource-Scarce Languages. In International Conference on Text, Speech and Dialogue, pp. 170–179. Springer, 2007.

Stichting Global Voices. Global Voices. https://yo.globalvoices.org, 2005. Accessed: 2020-02-12.

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander M. Rush. OpenNMT: Open-Source Toolkit for Neural Machine Translation. In Proc. ACL, 2017. doi: 10.18653/v1/ P17-4012. URL https://doi.org/10.18653/v1/P17-4012.

Iroro Fred Ọ̀nọ̀mẹ̀ Orife. Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pp. 27–35, 2018.

JC Wells. Orthographic diacritics and multilingual computing. Language Problems and Language Planning, 24(3):249–272, 2000.

## A ANNEXE

Tableau 4 : Le meilleur modèle Transformeur entraîné avec le plongement fastText a été utilisé pour générer des prédictions. Le modèle de référence est le modèle à attention douce à 3 corpus. Les erreurs ADR sont en rouge, les prédictions robustes de mots rares, d'emprunts ou de chiffres sont en vert.

p04-01.png
