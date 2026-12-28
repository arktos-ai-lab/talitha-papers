> Machine translation (fr) of "A human-in-the-loop pipeline for cleaning the South African MultilingualLearner Corpus of Academic Texts (SAMuLCAT) with XML tagging" by Bronwyn J. Bowles-King, https://upjournals.up.ac.za/index.php/dhasa/article/view/7677, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Un pipeline avec intervention humaine pour nettoyer le corpus sud-africain multilingue de textes académiques d'apprenants (SAMuLCAT) avec un balisage XML

Bronwyn J. Bowles-King

**Affiliations**  
Bronwyn J. Bowles-King  
South African Centre for Digital Language Resources (SADiLaR)  
North-West University (NWU)  
South Africa  


## Résumé

Les analyses empiriques des devoirs des étudiants nécessitent des données propres et structurées pour une manipulation par l'homme et la machine, mais les soumissions numériques brutes peuvent contenir des artefacts de codage de caractères imprévus, des incohérences de formatage et des éléments génériques. L'article résume l'approche et les résultats d'un exercice de nettoyage de données pour un corpus d'écrits d'étudiants sud-africains. Des expressions régulières Python, des heuristiques basées sur des règles et des journaux d'audit ont été utilisés pour distinguer la prose des étudiants et réparer les corruptions de caractères. La phase automatisée a atteint plus de 80% d'exactitude dans le balisage XML, avec une post-édition résolvant les cas limites. Les réparations d'encodage représentent 1,03 % des caractères du corpus, et les données étrangères supprimées représentent 13 % du texte original.

## 1 Introduction

Le Corpus de textes académiques pour apprenants multilingues sud-africains (SAMuLCAT) a été introduit pour la première fois par Carstens et Eiselen (2019) en tant que base de données probantes pour la planification et le développement linguistiques dans l’enseignement supérieur. Le corpus a été conçu pour la recherche sur la performance en littératie académique parmi les étudiants issus de divers milieux linguistiques. SAMuLCAT est un référentiel à grande échelle de travaux universitaires, y compris des essais et des tâches d'écriture formative, en tant que preuve empirique du développement de l'écriture académique et des modèles d'erreur. L’ensemble de données SAMuLCAT actuel comprend 395 devoirs en afrikaans (158 257 mots au total) et 852 devoirs en anglais (457 410 mots au total) rédigés par des étudiants en 2018 et 2019.

Cependant, les soumissions numériques brutes des étudiants nécessitent un nettoyage avant qu’une fouille de corpus significative puisse être effectuée. Cet article aborde brièvement l'approche de nettoyage de données, les méthodes, les outils et les résultats obtenus à ce jour dans la préparation des textes pour une analyse avancée.

## 2 Méthodes

L'approche de nettoyage de données inclut la correction des problèmes d'encodage de caractères, la reconstruction des dossiers étudiants incomplets, et la séparation des écrits originaux des étudiants des données institutionnelles (par exemple, les questions et les consignes des devoirs, les dates de soumission, les codes de cours, et les déclarations de plagiat), les tables des matières, les comptes de mots, et les listes de références.

Les fonctions Python, les expressions régulières (regexes) et le langage de balisage extensible (XML) ont été utilisés ensemble pour baliser des fragments de texte par paragraphe ou par ligne unique. Au lieu d’utiliser la logique if-else ou booléenne, par exemple, une machine d’état contrôlait les fonctions d’identification et d’étiquetage, avec un garde de prévisualisation pour prévisualiser le texte à suivre avant d’attribuer une étiquette (Hulden et al., 2024; Käppel et al., 2021). Le processus était plus efficace lorsque les balises étaient appliquées automatiquement à des lots de devoirs regroupés par langue, structure et sujet, suivies de corrections manuelles si nécessaire.

Le schéma XML général appliqué est décrit ci-dessous, bien que toutes les balises n’aient pas été nécessaires pour chaque lot de tâches :

Préambule (<div type='preamble'>) et postambule (<div type='postamble'>): Généralement des lignes simples de métadonnées de devoir ou de soumission avant ou après le texte principal, telles que des dates, des codes de cours et des noms d'étudiants, ou des annexes.

Les en-têtes de la table des matières (<div type='toc'><head>) et les entrées individuelles (<div type='toc'><item>).

Titres (<div type='essay'><head>): Cible les titres choisis ou requis par l'étudiant (par exemple, "Introduction", "Inleiding", "Conclusion", "Slot").

Paragraphs (<div type='essay'><p>): Main assignment text.

Word count (<div type='essay'><word count>): Various ways students included word counts (e.g., "Words 255", "Aantal woorde: 971").

Titre de la liste des références (<div type='bibliography'><head>) et sources individuelles (<div type='bibliography'><bibl>).

Declaration (<div type='declaration'><p>): Standardised institutional boilerplate invariably beginning with "Declaration".

Bon nombre de ces fragments de texte et de ces sections ont pu être identifiés à partir de mots déclencheurs évidents (p. ex., « Références », « Bronnelys », noms de mois indiquant des dates, noms de cours). Des lignes de préambule de un à trois mots ne contenant aucun mot déclencheur indiquaient souvent les noms des étudiants. Pour le contrôle de qualité, les fragments de texte étiquetés dans un lot de devoirs ont été consolidés dans une feuille de calcul. Cela a permis à un annoteur humain de trier, d'évaluer et de mettre à jour les balises assez rapidement tout en vérifiant les artefacts d'encodage de texte et en identifiant les cas inhabituels.

Les exceptions sont généralement liées à la mise en forme irrégulière, comme les longs titres avec ponctuation terminale, les formats de date atypiques ou le texte fragmentaire. Une fois la feuille de calcul d'audit corrigée, les données tabulaires ont été reconstituées en documents XML et en texte brut pour une utilisation future dans le cadre de la recherche. Les titres et paragraphes rédigés par les étudiants ont été extraits pour le marquage des erreurs et une analyse plus approfondie.

Les caractères incorrectement encodés sont parfois appelés mojibake. Mojibake a été trouvé dans les fichiers de corpus reçus pour traitement et a finalement été retracé jusqu'au fichier XML consolidé original contenant le corpus complet. On ne sait pas comment les erreurs sont survenues, mais elles peuvent être dues à l'extraction de données imparfaites et aux transferts de fichiers entre les applications et les systèmes d'exploitation (Linux, Windows et Mac). L'ouverture des fichiers reçus avec des paramètres d'encodage différents n'a pas corrigé le problème. Les erreurs étaient les plus évidentes pour les guillemets, les tirets et les signes diacritiques afrikaans. Les guillemets courbes ou typographiques et les tirets peuvent se fracturer en mojibake multi-caractères lors du décodage, tels que âCœ et âC pour les guillemets doubles ouvrants et fermants. Les apostrophes apparaissent comme âC™, et les tirets demi-cadratin et cadratin sont parfois rendus comme âC" et âC".

L'article indéfini afrikaans ('n) peut être représenté par un seul symbole, mais il se décode régulièrement en un artefact composite (Å‰) dans les environnements Windows-1252. Le standard d'encodage d'Apple, MacRoman, peut aussi produire des artefacts composites (Õn) pour ce caractère et pour les tirets (Ì·n) dans les fichiers texte.

Pour marquer la prononciation et la morphologie, l'afrikaans s'appuie sur le circonflexe (^), comme dans "tersiêr", et le tréma (¨), comme dans "strategieë". La corruption d'octets peut convertir des caractères tels que ê et ë en Ãª et Ã¯, respectivement. Cependant, le mojibake est facilement normalisé avec regexes, un dictionnaire de mappage pour les séquences multi-caractères, ou des paquets tels que ftfy (Speer, 2019).

## 3 Résultats

L'objectif pour l'étiquetage XML automatique du corpus par paragraphe ou texte à ligne unique était une exactitude d'au moins 80%, avec jusqu'à 20% de correction manuelle. L'exactitude fait ici référence au pourcentage d'étiquettes appliquées automatiquement qui n'ont pas nécessité de correction par rapport à celles qui ont nécessité une correction manuelle.

Pour les tâches en afrikaans, 5 950 balises ont été attribuées à des fragments de texte et 1 169 ont dû être corrigées manuellement, donnant une exactitude de 80,35 %. Pour les tâches en anglais, 13 748 balises ont été attribuées et 1 706 ont été corrigées, avec une exactitude de 87,59 %. Pour le corpus combiné, le résultat était ainsi de 85,4 % d'exactitude. L'exactitude était parfois inférieure à l'objectif pour les plus grands lots de tâches avec un contenu plus long et plus variable. Cependant, l'exactitude était souvent plus élevée pour les tâches plus courtes, les plus petits lots de moins de 20 tâches, et ceux avec un formatage plus cohérent. D'autres modifications des fonctions pour augmenter l'exactitude au-delà de ce niveau ont parfois conduit à des rendements décroissants et finalement à une performance plus faible (Banko et Brill, 2001 ; Gorman et Bedrick, 2019).

Environ 13 % du nombre total de mots ont été supprimés après avoir été étiquetés et vérifiés comme préambule, consignes des devoirs, tables des matières, nombres de mots, déclarations de plagiat, bibliographies, etc., laissant la majorité sous forme de titres et de paragraphes rédigés par les étudiants. Les problèmes d'encodage représentaient 1,03 % du corpus par nombre de caractères.

## 4 Conclusion

En résumé, des heuristiques de nettoyage de données à base de règles, une normalisation de l'encodage des caractères, des journaux d'audit tabulaires et des normes XML ont été utilisés pour préparer les données SAMuLCAT pour les recherches futures en tant que fenêtre empirique sur le développement de la littératie académique dans les universités sud-africaines. Le pipeline a atteint une exactitude globale d'annotation automatique de 85,4 % pour l'ensemble du corpus, atteignant l'objectif minimum de 80 %, bien que la performance pour les devoirs en afrikaans ait été légèrement inférieure à celle pour les devoirs en anglais. Comme pour d'autres projets des humanités numériques traitant de données du monde réel, l'exercice de nettoyage de données SAMuLCAT montre que certaines interventions humaines directes sont nécessaires. L'audit manuel est peu susceptible de disparaître entièrement car le corpus doit être adapté à une interaction humaine ultérieure (Fort, 2016 ; Monarch, 2021).

Pour une exactitude accrue, l'entraînement d'un modèle d'apprentissage automatique ou l'intégration d'un grand modèle de langage (LLM) dans le processus peut être efficace, mais cela n'a pas encore été poursuivi en raison des limitations computationnelles. Après le nettoyage des données, le texte passera au marquage des parties du discours et des erreurs, et divers outils de traitement du langage naturel (NLP) peuvent être appliqués pour mieux comprendre le corpus. Les opportunités d'interagir avec le corpus et d'examiner directement les résultats resteront précieuses tout au long de ce processus, ainsi que la recherche de nouveaux moyens de nettoyer les écrits des étudiants plus efficacement.

## Notes

1 Voir Desmet et al. (2005), Ebeling et Heuboeck (2008), et Fitch et al. (2008) sur l'utilisation de XML pour les textes académiques.

2 Voir aussi Erickson (2021) et Wartena (2025) pour plus d'informations sur la gestion des erreurs d'encodage.

## Références

Banko, Michele, and Eric Brill. 2001. Scaling to Very Very Large Corpora for Natural Language Disambiguation. In Proceedings of the 39th Annual Meeting of the Association for Computational Linguistics, pages 26–33.

Carstens, Adelia, and Roald Eiselen. 2019. Designing a South African Multilingual Learner Corpus of Academic Texts (SAMuLCAT). Language Matters, 50(1):64–83.

Desmet, Christy, Ron Balthazor, Robert Cummings, Nelson Hilton, Angela Mitchell, and Alexis Hart. 2005. <emma>: Re-forming Composition with XML. Literary and Linguistic Computing, 20(S):25–46.

Ebeling, Signe Oksefjell, and Alois Heuboeck. 2008. Encoding document information in a corpus of student writing: the British Academic Written English corpus. Corpora, 2(2):241–256.

Erickson, Seth. 2021. Plain text & character encoding: A primer for data curators. Journal of eScience Librarianship, 10(3):e1211.

Fitch, Dale, Tashira Gibbs, Melissa Peet, Beth Glover Reed, and Richard Tolman. 2008. XML and ePortfolios. Journal of Educational Technology Systems, 36(3):319–333.

Fort, Karën. 2016. Collaborative Annotation for Reliable Natural Language Processing: Technical and Sociological Aspects. Wiley-ISTE, London.

Gorman, Kyle, and Steven Bedrick. 2019. We Need to Talk about Standard Splits. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2776–2786.

Hulden, Mans, Michael Ginn, Miikka Silfverberg, and Michael Hammond. 2024. PyFoma: A Python finite-state compiler module. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 258–265.

Käppel, Martin, Lars Ackermann, Stefan Schönig, and Stefan Jablonski. 2021. Language-independent lookahead for checking multi-perspective declarative process models. Software and Systems Modeling, 20(1):1379–1401.

Monarch, Robert. 2021. Human-in-the-Loop Machine Learning: Active learning and annotation with human and machine collaboration. Manning Publications, Shelter Island, NY.

Speer, Robyn. 2019. ftfy: fixes text for you. Journal of Open Source Software, 4(39):1402.

Wartena, Christian. 2025. Character encoding and its importance for text resources. In Harmonizing Language Data, pages 17–34. De Gruyter, Berlin.
