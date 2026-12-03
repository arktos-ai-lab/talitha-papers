> Machine translation (fr) of "MphayaNER: Named Entity Recognition for Tshivenda" by Rendani Mbuvha, David I. Adelani, Tendani Mutavhatsindi, Tshimangadzo Rakhuhu, Aluwani Mauda, Tshifhiwa Joshua Maumela, Andisani Masindi, Seani Rananga, Vukosi Marivate, Tshilidzi Marwala, https://arxiv.org/abs/2304.03952, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MPHAYANER : RECONNAISSANCE D'ENTITÉS NOMMÉES POUR LE TSHIVENḒA

Rendani Mbuvha, David I. Adelani, Tendani Mutavhatsindi, Tshimangadzo Rakhuhu, Aluwani Mauda, Tshifhiwa Joshua Maumela, Andisani Masindi, Seani Rananga, Vukosi Marivate, Tshilidzi Marwala

**Affiliations**  
Rendani Mbuvha*,1,2, David I. Adelani3, Tendani Mutavhatsindi2, Tshimangadzo Rakhuhu4,  
Aluwani Mauda5, Tshifhiwa Joshua Maumela6, Andisani Masindi, Seani Rananga7,  
Vukosi Marivate7,8, and Tshilidzi Marwala9  
1School of Electronic Engineering and Computer Science, Queen Mary University of London.  
2School of Statistics and Actuarial Science, University of Witwatersrand  
3Department of Computer Science, University College London.  
4School of Business, National College of Ireland  
5Centre for Development Support, University of the Free State  
6School of Electrical and Electronic Engineering, University of Johannesburg  
7Department of Computer Science, University of Pretoria  
8Lelapa AI  
9United Nations University  
*Corresponding email 

## RÉSUMÉ

La reconnaissance d'entités nommées (NER) joue un rôle vital dans diverses tâches de traitement automatique du langage naturel telles que la recherche d'information, la classification de texte et la réponse aux questions. Cependant, NER peut être difficile, en particulier dans les langues à faibles ressources avec des ensembles de données et des outils annotés limités. Cet article contribue à l'effort visant à relever ces défis en présentant MphayaNER, le premier corpus NER en tshivenḓa dans le domaine de l'actualité. Nous établissons des références NER en ajustant finement des modèles de pointe sur MphayaNER. L'étude explore également le transfert zéro-shot entre le Tshivenḓa et d'autres langues bantoues apparentées, le chiShona et le Kiswahili donnant les meilleurs résultats. L'augmentation de MphayaNER avec des données chiShona s'est également avérée améliorer significativement la performance du modèle. À la fois MphayaNER et les modèles de référence sont mis à disposition du public.

La reconnaissance d'entités nommées (NER) est une tâche de traitement automatique des langues (TAL) qui consiste à identifier et à classer les entités nommées telles que les noms de personnes, les noms de lieux et les noms d'organisations dans du texte (Mohit, 2014; Eiselen, 2016). NER est essentiel dans diverses applications de TAL, y compris la recherche d'information, la classification de textes et les systèmes de questions-réponses. L’identification des entités nommées est un défi, en particulier dans les langues à faibles ressources où les ensembles de données annotés et les outils pour NER sont limités (Adelani et al., 2021). Le Tshivenḓa est une langue minoritaire parlée par environ 1,3 million de personnes, principalement en Afrique du Sud et chez ses voisins du nord, le Zimbabwe, le Mozambique et le Botswana StatsSA (2016). Étant donné le nombre relativement faible de locuteurs natifs de la langue, le Tshivenḓa a reçu une attention limitée dans la communauté du TAL, en particulier en ce qui concerne le NER. L’activité NER en Tshivenḓa a été limitée au corpus SADiLaR, qui est principalement limité aux entités nommées dans le domaine gouvernemental (Eiselen, 2016). La tâche de NER en Tshivenḓa est compliquée par le fait que Tshivenḓa, comme beaucoup d’autres langues bantoues, est une langue morphologiquement riche avec des formes morphologiques complexes qui peuvent poser des défis pour les systèmes NER (van Huyssteen & Griesel, 2014; Adelani et al., 2022). En outre, Tshivenḓa dispose de ressources limitées, y compris des ensembles de données annotés et des modèles pré-entraînés, qui sont essentiels pour développer des systèmes NER. Ces défis soulignent la nécessité de développer des systèmes NER adaptés au tshivenḓa, spécifiquement conçus pour gérer la richesse morphologique de la langue et sa nature pauvre en ressources. Nous abordons la sous-représentation du Tshivenḓa en NER en procédant à l'ajustement fin de modèles de langage pré-entraînés état de l'art et étudions plus en profondeur le transfert interlingue zero-shot entre le Tshivenḓa et cinq autres langues africaines.

## TSHIVENḒA

Le Tshivenḓa fait partie du groupe sud-est des langues bantoues et est connu pour ses similitudes avec le dialecte Karanga du shona, comme le note (Cassimjee, 1992). Le tshivenḓa utilise l'alphabet latin ainsi que cinq lettres qui portent des accents. Quatre de ces lettres sont des consonnes dentales avec un accent circonflexe sous elles (ḓ, ḽ, ṋ, ṱ). L'une d'elles est un point au-dessus de la lettre pour la vélaire (ṅ). Sept voyelles sont représentées en utilisant cinq lettres de voyelles. J et Q sont utilisés exclusivement pour les mots et les noms étrangers. Le tshivenḓa possède une structure morphologique riche comportant 21 classes nominales (Musehane, 2014). Comme beaucoup de langues bantoues, il n'utilise que deux tons - haut (dénoté par un accent aigu) et bas (pas de diacritique) (Reynolds, 1997). La population de locuteurs du tshivenḓa est la deuxième moins nombreuse en Afrique du Sud après celle des locuteurs de l'isiNdebele. Parmi les locuteurs minoritaires, peu d’attention a été accordée à l’inclusion de cette langue dans les plateformes numériques, en particulier dans les médias d’information.

## CORPUS MPHAYANER

Nous utilisons les données de Vuk'uzenzele, un journal mensuel publié en plusieurs langues, dont le Tshivenḓa, par l'unité de communication du gouvernement sud-africain. Pour cette étude, les articles de presse en tshivenḓa de Vuk'uzenzele ont été utilisés. Les articles étaient à l'origine au format PDF, ils ont été convertis en fichiers texte à l'aide de py2PDF (Fenniak et al., 2022), nettoyés et standardisés par le groupe de recherche Data Science for social impact (DSFSI) de l'Université de Pretoria Marivate et al. (2023); Lastrucci et al. (2023). Nous avons prétraité manuellement le fichier texte converti pour minimiser les erreurs d'extraction de texte telles que les phrases répétées et la concaténation ou la division erronée de mots afin de créer le corpus MphayaNER.

## ANNOTATION

Nous utilisons la même directive d'annotation, schéma et balises que celles utilisées par (Adelani et al., 2021). Nous utilisons également l'outil d'annotation ELISA pour étiqueter les textes en Tshivenḓa. Nous avons recruté 5 locuteurs natifs pour l'étiquetage et ils ont été formés en utilisant la directive MasakhaNER pour l'étiquetage du nom de personne (PER), de l'organisation (ORG), du lieu (LOC) et des dates (DATE). Pour accélérer l'effort d'annotation, nous avons assigné une phrase à être annotée par seulement deux annotateurs. Après l'annotation, nous utilisons la fonction d'adjudication de l'outil ELISA pour détecter les erreurs entre les annotateurs. Les annotateurs se sont réunis pour résoudre les conflits, et pour les phrases qui présentaient encore des désaccords, nous demandons à l'annotateur principal tshivenḓa de décider de l'étiquette la plus appropriée pour le token. Notre nouvel ensemble de données est connu sous le nom de MphayaNER. Après annotation et vérification, nous avons divisé les 1 359 phrases en TRAIN, DEV et TEST sur la base d'un ratio de 70% / 10% / 20%. Au total, l’ensemble de données se compose de 40 778 jetons, où les divisions TRAIN, DEV et TEST ont respectivement environ 29 239, 4 212 et 7 327 jetons, comme le montre le tableau 1. Dans MphayaNER, il y a peu d'entités en général, nous n'avons trouvé que 251 entités PER, 409 LOC, 702 ORG et 504 DATE.

## MODÈLES DE RÉFÉRENCE ET RÉSULTATS

Nous fournissons des modèles NER de référence basés sur l'ajustement fin de modèles de langage pré-entraînés multilingues (PLMs) – il s'agit de la technique état de l'art. Nous avons comparé l'ajustement fin de mDeBERTaV3 (He et al., 2021), l'un des PLM de pointe actuels, et deux PLM centrés sur l'Afrique, à savoir AfriBERTa (Ogueji et al., 2021) et AfroXLMR Alabi et al. (2022). Nous comparons plusieurs tailles du modèle AfroXLMR (versions petite, base et grande). Tous les modèles sont entraînés pendant 20 époques, avec un taux d'apprentissage de 5e−5.

Le tableau 1(a) montre le résultat sur MphayaNER ; le modèle AfriBERTa a le pire résultat (58,7 F1) puisque le Tshivenḓa et d'autres langues bantoues méridionales apparentées n'ont pas été couvertes pendant le pré-entraînement. mDeBERTaV3 a obtenu un résultat impressionnant (66,4 F1) malgré avoir vu seulement deux langues bantoues pendant le pré-entraînement (Kiswahili et isiXhosa). AfroXLMR a vu plus de langues bantoues, environ huit. Nous avons constaté que plus la capacité/taille d'AfroXLMR augmente, meilleures sont les performances — AfroXLMR-small (66,1 F1), AfroXLMR-small (67,3 F1) et AfroXLMR-large (71,0 F1). Nous avons trouvé que tous les modèles ont du mal à identifier DATE dans le corpus.

p03-01.png

p03-02.png

(b) Résultats de référence pour MphayaNER. Moyenne sur 5 exécutions.

Tableau 1 : Répartition des données et résultats du banc d'essai (score F1) pour MphayaNER.

p03-03.png

p03-04.png

(b) résultats de zero-shot et de co-entraînement sur toutes les étiquettes d'entité nommée

Tableau 2 : Résultats de l'évaluation de l'apprentissage par transfert et du co-entraînement sur MphayaNER.

Résultat de transfert Nous examinons comment d'autres langues bantoues s'adaptent au Tshivenḓa dans le cadre de la configuration zero-shot. De même, nous avons comparé l'adaptation d'un modèle NER entraîné sur plusieurs langues d'Afrique australe dans le corpus MasakhaNER 2.0 (Adelani et al., 2022) vers le Tshivenḓa. Les langues de transfert source sont le chiShona (sna), le Kiswahili (swa), le Setswana (tsn), l'isiXhosa (xho) et l'isiZulu (zul). En outre, nous effectuons une adaptation zero-shot du corpus SADILAR Tshivenḓa NER basé sur les données gouvernementales au corpus MphayaNER basé sur le corpus des actualités (gouv. → actualité). Nous avons exclu la balise miscellaneous (MISC) et la balise DATE pour l’expérience inter-domaines puisque l’ensemble de données MphayaNER n’a pas de MISC.

Le tableau 2 montre le résultat du transfert interlingue avec ou sans la balise DATE. Notre résultat dans le Tableau 2(a) montre une baisse significative de performance lors du transfert vers le tshivenḓa pour toutes les langues. Étonnamment, le transfert du domaine gouvernemental (35,2 F1) vers MphayaNER est même pire que l'adaptation linguistique depuis d'autres langues d'Afrique australe (> 37,0 F1), ce qui montre que la différence de domaine a un effet important sur la performance de transfert. De plus, nous avons effectué des expériences de transfert, y compris les balises DATE pour les trois meilleures langues avec les meilleurs résultats de transfert dans le tableau 2(a). Nous avons constaté que le Kiswahili et le chiShona ont de très bons résultats de transfert pour la balise DATE (plus de 64,0 F1); la performance pour le Kiswahili était particulièrement inattendue puisque ce n'est pas une langue bantoue du sud comme les autres. Le setswana (tsn) semble mieux fonctionner sur l'entité LOC puisque les locuteurs natifs de ces langues sont géographiquement proches (c'est-à-dire qu'elles sont toutes deux parlées dans la même région dans les parties nord-est de l'Afrique du Sud). Toutes les langues sources ont du mal à s'adapter aux entités ORG et PER. Enfin, nous avons mené des expériences de co-entraînement en combinant le corpus MphayaNER avec ceux du chiShona, du kiswahili et du setswana ; nous avons constaté que le co-entraînement améliore la performance de 2,5−3,9 points de F1. En général, seul le co-entraînement avec le setswana conduit à 3,5 points de F1.

## CONCLUSION

Dans cet article, nous présentons le premier corpus NER tshivenḓa dans le domaine de l'actualité, basé sur le jeu de données Vuk'zenzele. Nous établissons des références pour cette tâche en procédant à l'ajustement fin de modèles de langage multilingues pré-entraînés de l'état de l'art. Nous étudions également le transfert zéro-shot entre le Tshivenḓa et les langues bantoues apparentées, constatant que le Setswana et le Kiswahili donnent les meilleurs résultats. Des expériences supplémentaires montrent que l'augmentation de MphayaNER avec des données en chiShona améliore significativement les performances du modèle.

## Notes

1 https://github.com/rendanim/MphayaNER

2 http://salanguages.com/Tshivenda/index.htm

3 https://www.vukuzenzele.gov.za/

4 https://github.com/dsfsi/vukuzenzele-nlp/

## RÉFÉRENCES

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 2021.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Farida Cassimjee. An autosegmental analysis of Venda tonology. Taylor & Francis, 1992.

Roald Eiselen. Government domain named entity recognition for south african languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pp. 3344–3348, 2016.

Mathieu Fenniak, Matthew Stamy, pubpub zz, Martin Thoma, Matthew Peveler, exiledkingcc, and PyPDF2 Contributors. The PyPDF2 library, 2022. URL https://pypi.org/project/PyPDF2/.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing, 2021.

Richard Lastrucci, Isheanesu Dzingirai, Jenalea Rajab, Andani Madodonga, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and za-gov-multilingual south african multilingual corpora. arXiv preprint arXiv: Arxiv-2303.03750, 2023.

Vukosi Marivate, Daniel Njini, Andani Madodonga, Richard Lastrucci, and Isheanesu Dzingirai. The vuk'uzenzele south african multilingual corpus, February 2023. URL https://doi.org/10.5281/zenodo.7598539.

Behrang Mohit. Named Entity Recognition, pp. 221–245. Springer Berlin Heidelberg, Berlin, Heidelberg, 2014. ISBN 978-3-642-45358-8. doi: 10.1007/978-3-642-45358-8 7. URL https://doi.org/10.1007/978-3-642-45358-8_7.

Prof Nelson Musehane. An analysis of common methods of number distinction in tshivenda. IOSR Journal of Humanities and Social Science, 19(3):06–12, 2014. doi: 10.9790/0837-19360612.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021. mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

William T Reynolds. Post-high tone shift in venda nominals. Ms., University of the Witwatersrand, 1997.

StatsSA. Community survey 2016, 2016. URL https://www.statssa.gov.za/?page_id=3839.

Gerhard B van Huyssteen and Marissa Griesel. Translation technology in south africa. In Routledge Encyclopedia of Translation Technology, pp. 365–374. Routledge, 2014.
