> Machine translation (fr) of "Evaluating Native-Speaker Preferences on Machine Translation and Post-Edits for Five African Languages" by Hiba El Oirghi, Tajuddeen Gwadabe, Marine Carpuat, https://aclanthology.org/2026.africanlp-main.15/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluation des préférences des locuteurs natifs en matière de traduction automatique et de post-édition pour cinq langues africaines

Hiba El Oirghi, Tajuddeen Gwadabe, Marine Carpuat

**Affiliations**  
Hiba El Oirghi1  
Tajuddeen Gwadabe2  
Marine Carpuat1  
1University of Maryland, College Park  
2Masakhane Research Foundation  


## Résumé

Les éditeurs de Wikipédia entreprennent la tâche d'éditer les résultats de la traduction automatique (TA) dans diverses langues pour diffuser des connaissances multilingues à partir de l'anglais. Mais les éditeurs font-ils plus que simplement traduire ou corriger la sortie MT? Pour répondre à cette question générale, nous avons construit un ensemble de données de 4 335 paires parallèles finement annotées de traductions MT et de traductions de post-édition humaine (HE) pour cinq langues africaines à faibles ressources: Hausa, Igbo, Swahili, Yoruba et Zulu. Nous rendons compte de nos méthodes de sélection et d’annotation des données ainsi que des résultats de l’ensemble de données annotées, le plus surprenant étant que les annotateurs préféraient généralement les traductions MT à leurs homologues HE pour trois langues sur cinq. Nous analysons la nature de ces modifications qui « rompent la fluidité » et fournissons des recommandations pour les flux de travail de post-édition de MT dans le domaine de Wikipédia et au-delà.

## 1 Introduction

L'expansion rapide du contenu de Wikipedia dans les langues africaines peu dotées en ressources dépend fortement de l'exactitude de ContentTranslation, l'outil de traduction automatique hors de l'anglais de Wikipedia. Cependant, la qualité de la traduction demeure incohérente, en particulier pour les langues à faibles ressources où la MT ne prend pas en charge de manière adéquate à la fois la diversité linguistique et la pertinence culturelle (Orife et al., 2020).

Bien que les métriques d'évaluation de la traduction automatique (TA) standard telles que COMET (Rei et al., 2020), AfriCOMET (Wang et al., 2024) et xCOMET (Guerreiro et al., 2024) supposent généralement que les post-éditions humaines (HE) sont intrinsèquement supérieures aux sorties brutes de la TA, l'environnement d'édition de Wikipédia remet en question cette notion. Les rédacteurs travaillent souvent sous la pression du temps, avec différents niveaux de compétence bilingue, et peuvent donner la priorité au formatage encyclopédique plutôt qu’à la fidélité traductionnelle.

Cet article examine comment les traductions MT et HE diffèrent au niveau des segments agrégés ainsi qu'au niveau des différences appariées fines. Nous présentons les contributions suivantes:

Un ensemble de données organisé de 4 335 segments parallèles de source anglaise, de sortie MT et de sortie HE, entièrement annotés pour les types de préférence et d'erreur;

Preuve empirique que les locuteurs natifs préfèrent souvent la MT aux modifications humaines, principalement en raison du comportement de «rupture de fluidité» dans le processus de post-édition;

Recommandations pratiques pour les communautés linguistiques de Wikipédia et les chercheurs en TA.

## 2 Données et annotation

## 2.1 Source de données et statistiques mondiales

Nous extrayons les segments parallèles de source anglaise, de sortie de traduction automatique (TA) et de sortie de post-édition humaine (HE) à partir des sauvegardes de données Wikipedia du 13/06/2025 pour les cinq paires de langues (PL) hors anglais suivantes : haoussa (eng-hau), igbo (eng-ibo), swahili (eng-swa), yoruba (eng-yor) et zoulou (eng-zul).

Le tableau 1 donne un aperçu statistique de cet ensemble de données initial. Alors que le haoussa et l'igbo représentent les plus grands corpus, une métrique plus révélatrice est la distance d'édition de Levenshtein au niveau des caractères (Levenshtein, 1965) entre leurs paires TA et HE. Plus important encore, les cinq langues présentent une différence moyenne au niveau des segments nulle ou quasi nulle entre les scores d'estimation de qualité AfriCOMET (Wang et al., 2024) de leurs paires MT et HE. Cette observation surprenante - qu'une métrique d'estimation de qualité détecte peu ou pas de différences de qualité après édition humaine - est la principale motivation de notre analyse plus approfondie.

contenttranslation/

p02-01.png

Tableau 1 : Statistiques globales comparant les segments de traduction automatique (TA) et les segments édités par des humains (EH) de Wikipedia à travers cinq langues africaines. n désigne le nombre de segments parallèles trouvés dans la sauvegarde de Wikipedia du 06/13/2025. La Différence globale AfriCOMET (Wang et al., 2024) fait référence à la différence entre les scores AfriCOMET EH et TA. La Distance d'édition globale représente la distance d'édition de Levenshtein (Levenshtein, 1965) entre les paires TA et EH. La Différence globale de jetons fait référence à la différence de nombre de mots entre les paires TA et EH.

p02-02.png

Figure 1 : Distribution des moteurs de TA utilisés pour la TA hors anglais dans les 5 000 segments sélectionnés pour les cinq langues africaines.

## 2.2 Curation de l'ensemble de données d'annotation

À partir des grands corpus décrits dans la section §2.1, nous avons sélectionné un sous-ensemble de 1 000 triplets source-MT-HE représentatifs par langue pour l'annotation et l'analyse. Pour garantir que les segments sélectionnés soient informatifs et adaptés à une comparaison détaillée, nous avons appliqué les critères de filtrage suivants :

Différence de qualité limitée: Les différences de score de qualité entre HE et MT doivent être comprises entre -0,5 et 0,5, telles que mesurées par AfriCOMET QE. Nous excluons les segments avec zéro différence pour éviter les paires avec une variation minimale.

Distance d'édition significative : La distance de Levenshtein au niveau des caractères doit être comprise entre 5 et 40 pour filtrer les cas de changements insignifiants (par exemple, les modifications de ponctuation) et les retraductions complètes qui sont difficiles à comparer directement.

Longueur de source suffisante : Les segments de source en anglais doivent contenir au moins 20 mots pour s'assurer que les segments sont suffisamment importants pour être annotés.

Qualité absolue élevée : Le score QE d’AfriCOMET pour HE et MT doit être supérieur à 0,5 pour que l’analyse se concentre sur les traductions de qualité supérieure.

Nettoyage des données : Nous supprimons les segments en double et les segments avec des caractères spéciaux excessifs (par exemple!]>*), qui signalent souvent des segments de qualité inférieure.

Nous observons un mélange diversifié de moteurs MT dans les données sources (y compris Google Translate, NLLB, et potentiellement d'autres), comme illustré dans la figure 1.

## 2.3 Protocole d'annotation

Nous avons utilisé une version personnalisée de l'outil Appraise (Federmann, 2018; Kocmi et al., 2024) pour déployer notre protocole d'annotation. Nous avons recruté trois locuteurs natifs par langue à travers Masakhane pour annoter les mêmes segments. De manière cruciale, les identités des candidats (MT vs. HE) étaient masquées sur l'interface d'annotation. Les annotateurs ont été invités à sélectionner la meilleure traduction et à justifier leur choix à l'aide d'une annotation fine au niveau des segments, incluant des étiquettes pour Fluency, Adequacy et Explicitation. L'annexe A montre un collage de captures d'écran de notre interface d'annotation.

Concordance inter-annotateurs Le tableau 2 détaille les scores globaux élevés de concordance inter-annotateurs (IAA) selon le κ de Fleiss pour la tâche de préférence agrégée. L'IAA est substantiel pour le haoussa (0.83), l'igbo (0.72), et le zoulou (0.70) et modéré pour le yoruba (0.57). Cependant, l'IAA est plus faible pour le swahili (0.37), indiquant que le jugement de la qualité globale de la traduction était une tâche plus subjective dans ce contexte linguistique.

p03-01.png

Tableau 2 : Scores d'accord inter-annotateurs de Fleiss' κ (Fleiss, 1971) pour la préférence agrégée HE vs. MT à travers les langues, en considérant uniquement les segments avec exactement trois annotateurs.

## 3 Résultats

Notre analyse des données annotées révèle une relation complexe et souvent contre-intuitive entre TA et HE, remettant en question l'hypothèse selon laquelle la post-édition du contenu Wikipédia vise à améliorer le résultat de la TA originale (voir Figure 2). En zoulou, par exemple, la MT a été préférée dans 86% des cas, et en igbo, 62%. En Yoruba, la MT est préférée 27% du temps et dans à peine plus de 4% des cas en Hausa. Cette variété suggère que l'hypothèse de la supériorité de la post-édition ne tient pas pour le domaine de la post-édition sur Wikipédia. Les figures 3 et 4 résument la répartition des facteurs cités pour la supériorité et l'infériorité de la traduction, respectivement, dans les cinq langues de notre étude. L'annexe B contient une clé détaillée des avantages et des inconvénients choisis par les annotateurs. Nous résumons les résultats et les implications de ceux ci-dessous.

Les tendances de préférence décrites ci-dessus restent stables lorsque nous restreignons notre analyse aux exemples avec une préférence majoritaire claire en filtrant les segments où au moins deux des trois annotateurs n'ont repéré aucune différence entre les traductions candidates (ont sélectionné "NoDiff" signifiant aucune différence réelle en fluidité ou en sens entre les candidats de traduction comme détaillé en Annexe B). Comme le montre la Figure 6, ce filtrage a eu un impact significatif sur le nombre de segments restants, où un grand nombre de post-éditions sont évaluées comme n'ayant aucun effet sur la qualité.

## 3.1 Pourquoi une traduction est-elle meilleure?

Notre analyse révèle que la fluidité est largement le moteur dominant de la préférence des annotateurs.

p03-02.png

Figure 2 : Pourcentages de préférence des annotateurs humains pour la traduction automatique (MT) par rapport à la traduction humaine (HE). Pour l'Igbo, le swahili et le zoulou, les annotateurs préfèrent majoritairement la traduction automatique.

Dans toutes les langues, les facteurs les plus fréquemment cités pour préférer une traduction sont "Fluency_Natural" et "Fluency_Grammar_Spelling." Il est intéressant de noter que les sorties de traduction automatique (TA) obtiennent souvent de meilleurs scores que les corrections humaines sur des critères de fluidité en zoulou, swahili et igbo. En revanche, la production éditée par l'homme a tendance à dépasser MT en Yoruba et Hausa pour la fluidité.

p03-03.png

Figure 3 : Distribution des justifications pour la traduction préférée. La fluidité domine le processus de prise de décision.

L'adéquation joue un rôle complexe. Contrairement aux hypothèses courantes, la MT est également fréquemment citée comme plus adéquate que les post-éditions humaines dans toutes les langues, à l'exception du haoussa. Cela suggère que, dans certains cas, les interventions humaines introduisent des erreurs ou omettent des informations importantes que la MT maintient. L'explicitation (l'ajout de contexte ou de clarifications bénéfiques) émerge comme un facteur notable, en particulier en haoussa, swahili et yoruba. Enfin, les segments avec « NoDiff » (aucune différence réelle de fluidité ou de signification entre les candidats comme détaillé à l'annexe B) forment un sous-ensemble substantiel dans la plupart des langues, sauf pour Igbo, où les différences sont plus souvent perçues.

Ces modèles, visualisés dans la figure 3, soulignent que des stratégies spécifiques à la langue peuvent être nécessaires pour améliorer les flux de travail de traduction. Ils suggèrent également que certaines post-éditions peuvent être superficielles ou même nuisibles à la qualité de la traduction, en particulier lorsque les éditeurs apportent des modifications qui réduisent la fluidité ou l'adéquation.

p04-01.png

Figure 4 : Répartition des facteurs cités par les annotateurs pour expliquer pourquoi une traduction est jugée pire que son homologue. Les post-éditions souffrent souvent d'omissions ou de mauvais ajouts.

## 3.2 Pourquoi une traduction est-elle moins bonne ?

Lorsque les annotateurs identifient pourquoi une traduction est inférieure, un profil d'erreur distinct dépendant de la langue émerge (Figure 4). Les éditeurs humains sont le plus fréquemment identifiés comme omettant des informations présentes dans la source, un schéma qui est frappant en Igbo, Swahili et Zulu. En plus des omissions, les éditeurs humains ajoutent ou élaborent parfois des informations non présentes dans le texte source.

En revanche, les principales faiblesses des traductions MT sont moins souvent liées à des erreurs d'adéquation ; plus fréquemment, les annotateurs citent des problèmes de qualité générale ("Autre" ou "NoDiff"). Cela indique que, bien que MT reste généralement plus proche du contenu original, sa sortie manque parfois des améliorations ou des adaptations contextuelles apportées par les éditeurs humains, bien que de telles adaptations n'améliorent pas toujours la fidélité.

Collectivement, ces résultats suggèrent que la MT est généralement plus fidèle à la source, tandis que les humains sont plus susceptibles de commettre des erreurs majeures selon les catégories établies de MQM, en particulier les omissions ou les ajouts problématiques. Cela soulève des questions importantes : Les éditeurs humains visent-ils parfois des objectifs au-delà de la traduction fidèle, tels que la localisation, le résumé ou la réécriture ? Si oui, de telles modifications devraient-elles être distinguées dans les flux de travail de Wikipédia (par exemple, avec une balise différente du marqueur "HE" standard), et comment les systèmes en aval devraient-ils reconnaître et prendre en charge ces distinctions?

## 4 Recommandations et Implications

Notre analyse suggère fortement que la "post-édition" du contenu MT sur Wikipédia n'est pas une tâche monolithique de correction d'erreurs. Les éditeurs s'engagent souvent dans des activités plus complexes qui vont au-delà de la traduction fidèle, telles que l'ajout ou la suppression de contenu.

Bien que ces adaptations puissent être précieuses, notre analyse montre qu'elles présentent également des risques, car elles peuvent dégrader la fluidité. Nous proposons les conseils pratiques suivants pour les communautés Wikipedia et de traitement automatique du langage naturel africaines :

Distinguer les rôles éditoriaux : les workflows de post-édition pourraient bénéficier de la distinction entre les différents types de post-édition. Le flux de travail pourrait être amélioré en permettant aux éditeurs de marquer leur intention, par exemple, en distinguant une "Correction fidèle" d'une "Adaptation culturelle". Cette distinction est essentielle pour le contrôle de la qualité; sinon, des adaptations précieuses peuvent être incorrectement signalées comme des erreurs de traduction, et la véritable intention derrière le travail de l'éditeur est perdue.

Élaborer des stratégies spécifiques aux langues : Les différences évidentes dans les modèles d'édition et les résultats de fluidité entre les langues (comme le montrent les figures 7 et 8) suggèrent qu'une approche unique du contrôle de la qualité est sous-optimale. Les flux de travail doivent être adaptés aux besoins spécifiques de chaque communauté linguistique.

Mettre en œuvre des vérifications de fluidité : Cette étude révèle que les éditions humaines peuvent, paradoxalement, diminuer la fluidité du texte traduit par machine, un problème principalement observé en igbo, swahili et zoulou. Pour remédier à cela, le flux de travail pourrait intégrer des vérifications automatisées légères qui signalent des phrases potentiellement maladroites ou non grammaticales dans le contenu post-édité.

## 5 Conclusion

Notre article a étudié la préférence humaine des locuteurs natifs entre la traduction automatique et la post-édition humaine dans le domaine de Wikipédia pour cinq langues africaines: Hausa, Igbo, Swahili, Yoruba et Zulu. Nous avons découvert que les préférences des locuteurs natifs sont principalement motivées par la fluidité perçue, et que les modifications humaines peuvent avoir des effets variables sur la fluidité des sorties MT. Ces résultats soulignent la nécessité d'une meilleure formation des éditeurs et de métriques automatisées plus spécifiques au domaine et alignées sur les préférences humaines pour soutenir la création d'articles Wikipedia dans les Wikipedia à ressources limitées.

## Limites

Notre étude se concentre sur cinq langues africaines; les résultats peuvent ne pas se généraliser à d'autres langues à faibles ressources avec des communautés d'édition différentes. De plus, notre analyse repose sur les jugements de trois annotateurs par langue. Bien que nous ayons filtré pour obtenir un accord majoritaire, les préférences subjectives concernant la "naturalité" peuvent varier selon le dialecte et la région. Enfin, nous n'avons pas explicitement modélisé l'intention des éditeurs (par exemple, la distinction entre le vandalisme, les modifications partielles et les corrections véritables), ce qui ajoute du bruit à la classe "Human Edit".

## Considérations éthiques

Les annotateurs que nous avons embauchés sont tous des locuteurs natifs des cinq langues africaines pertinentes. Nous envisageons une approche participative de l'évaluation de la TA et visons à ce que notre travail contribue à élargir l'intérêt et la compréhension du domaine de la TA pour les langues à faibles ressources, avec l'espoir ultime que cela profitera aux communautés linguistiques des cinq langues examinées dans ce travail: Hausa, Igbo, Swahili, Yoruba et Zulu.

## Remerciements

Les auteurs remercient Eleftheria Briakou pour ses contributions, ainsi que Vilém Zouhar et Tom Kocmi qui ont répondu à nos questions sur le code open source Appraise.

## Notes

1 https://en.wikipedia.org/wiki/Wikipedia: Content_translation_tool

2 https://github.com/hibaeloirghi/Wiki-Data

3 https://dumps.wikimedia.org/other/

4 https://github.com/AppraiseDev/Appraise

5 https://github.com/hibaeloirghi/ Appraise-wiki

6 https://www.masakhane.io/

## Références

Christian Federmann. 2018. Appraise evaluation framework for machine translation. In Proceedings of the 27th International Conference on Computational Linguistics: System Demonstrations, pages 86-88, Santa Fe, New Mexico. Association for Computational Linguistics.

Joseph L. Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76:378-382.

Nuno M. Guerreiro, Ricardo Rei, Daan van Stigt, Luisa Coheur, Pierre Colombo, and André F. T. Martins. 2024. xCOMET: Transparent machine translation evaluation through fine-grained error detection. Transactions of the Association for Computational Linguistics, 12:979-995.

Tom Kocmi, Vilém Zouhar, Eleftherios Avramidis, Roman Grundkiewicz, Marzena Karpinska, Maja Popović, Mrinmaya Sachan, and Mariya Shmatova. 2024. Error span annotation: A balanced approach for human evaluation of machine translation. In Proceedings of the Ninth Conference on Machine Translation, pages 1440-1453, Miami, Florida, USA. Association for Computational Linguistics.

Vladimir I. Levenshtein. 1965. Binary codes capable of correcting deletions, insertions, and reversals. Soviet physics. Doklady, 10:707-710.

Arle Lommel, Aljoscha Burchardt, Maja Popović, Kim Harris, Eleftherios Avramidis, and Hans Uszkoreit. 2014. Using a new analytic measure for the annotation and analysis of MT errors on real data. In Proceedings of the 17th Annual Conference of the European Association for Machine Translation, pages 165-172, Dubrovnik, Croatia. European Association for Machine Translation.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane - machine translation for africa. Preprint, arXiv:2003.11529.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685-2702, Online. Association for Computational Linguistics.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Hassan Ayinde, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Njoroge Kiragu, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Ochieng', Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Mexico City, Mexico. Association for Computational Linguistics.

## Annexe A : Captures d'écran d'annotation

## Annexe B : Catégories de correspondance des annotations

## B.1 Mise en correspondance des annotations agrégées

Pourquoi la traduction sélectionnée est-elle meilleure? (cochez toutes les cases qui s'appliquent)

Fluency_Natural: Lit plus naturellement dans la langue cible, indépendamment de la préservation de la signification.

Fluency_Grammar_Spelling: contient moins d'erreurs grammaticales ou orthographiques (typos, fautes de ponctuation, etc.), indépendamment de la préservation de la signification.

Adequacy_Inaccuracy: Préserve correctement les informations factuelles (dates, chiffres, noms propres, etc.) par rapport à la traduction non sélectionnée.

Explicitation : La traduction sélectionnée ajoute un contexte utile ou des clarifications au-delà de ce qui est présent dans le texte source. La traduction non sélectionnée ne le fait pas.

NoDiff: Aucune différence réelle dans la fluidité ou la signification.

Autre: Autre (veuillez préciser)

Quels problèmes la traduction non sélectionnée présente-t-elle ? (cochez toutes les cases qui s'appliquent)

Adequacy_Bad_Addition: Introduit de manière inexacte des mots/phrases qui ne se trouvent pas dans le texte source.

Adequacy_Omission : Omet des informations présentes dans le texte source.

NoDiff: Aucune différence réelle dans la fluidité ou la signification.

Autre: Autre (veuillez préciser)

Laquelle des deux traductions candidates est adéquate pour une entrée Wikipedia, même si ce n'est pas une traduction parfaite ? (cochez toutes les cases qui s'appliquent)

Wiki_Style_selected : La traduction sélectionnée.

Wiki_Style_non_selected : traduction non sélectionnée.

Ni l'un ni l'autre.

## B.2 Mappage des annotations d'empan

Pourquoi avez-vous sélectionné cet empan ? Veuillez sélectionner une ou plusieurs options ci-dessous pour expliquer votre choix et partager toute réflexion supplémentaire.

Fluency_natural : L'empan sélectionné se lit plus naturellement dans la langue cible.

Fluency_grammar_spelling : l'empan sélectionné contient moins d'erreurs grammaticales ou d'orthographe (coquilles, fautes de ponctuation, etc.).

Adequacy_inaccuracy : L'empan sélectionné préserve correctement les informations factuelles (dates, nombres, noms propres, etc.) par rapport à l'empan non sélectionné.

Adequacy_untranslated : L'empan non sélectionné est partiellement ou totalement non traduit.

Explicitation : L'empan sélectionné ajoute un contexte utile ou des clarifications au-delà de ce qui est présent dans le texte source. L'empan non sélectionné ne le fait pas.

NoDiff: Aucune différence réelle dans la fluidité ou la signification.

Autre: Autre (veuillez préciser)

## Annexe C: Ensemble de données filtrées

p07-01.png

Figure 5 : Captures d'écran d'une page d'annotation d'un segment échantillon Yoruba de l'interface d'annotation. La capture d'écran (a) montre. La capture d'écran (b) montre deux questions simplifiées de style MQM (Lommel et al., 2014) concernant les avantages et les inconvénients des traductions candidates dans (a). La capture d'écran (c) montre une annotation simplifiée de style MQM de niveau de différence par paires.

(c) Annotation au niveau des empans

p08-01.png

Figure 6 : Pourcentages de préférence des annotateurs humains pour la traduction automatique (MT) par rapport à la traduction humaine (HE). Pour l'Igbo, le swahili et le zoulou, les annotateurs préfèrent majoritairement la traduction automatique. Les segments pour lesquels au moins deux annotateurs sur un total de trois ont indiqué qu'ils ne voient aucune différence entre les deux traductions candidates agrégées sont exclus.

p08-02.png

Figure 7 : Distribution des justifications pour la traduction préférée de chaque langue. La fluidité domine le processus de prise de décision.

p08-03.png

Figure 8 : Distribution des facteurs cités par les annotateurs pour expliquer pourquoi une traduction est jugée pire que sa contrepartie pour chaque langue. Les post-éditions souffrent souvent d'omissions ou de mauvaises additions.
