> Machine translation (fr) of "Adja-French Parallel Corpus: A New Resource for Machine Translation of a West African Under-Resourced Language" by Josue Frejus Godeme, Rolando Coto-Solano, https://aclanthology.org/2026.lrec-1.299/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Corpus parallèle Adja-français : une nouvelle ressource pour la traduction automatique d'une langue sous-dotée d'Afrique de l'Ouest

Josue Frejus Godeme, Rolando Coto-Solano

**Affiliations**  
Josue Godeme, Rolando Coto-Solano  
Dartmouth College, Dartmouth College,  
,,

## Résumé

Nous présentons le premier corpus de textes parallèles pour la traduction automatique de l'Adja, une langue gbe sous-dotée parlée par environ 1 000 000 de personnes au Bénin et au Togo. Le corpus contient 10 000 paires de phrases français-adja, fournissant une base pour la recherche en traduction automatique. Nous établissons des résultats de référence en utilisant des modèles NLLB et ByT5 finement ajustés, atteignant un chrF++ de 28 dans la direction Français→Adja, et jusqu'à un chrF++ de 34 dans la direction Adja→Français. Ce travail représente la première ressource publique de traduction automatique pour l'Adja. Il fournit des bancs d'essai pour de futures études sur cette langue ouest-africaine sous-dotée. L’ensemble de données est disponible à https://huggingface.co/datasets/JosueG/french-adja-parallel-corpus.

## Mots-clés

Langue Adja, corpus parallèle, traduction automatique, TALN à faibles ressources, langues ouest-africaines, langues Gbe

## 1. Introduction

L'Afrique abrite plus de 2 000 langues (Eberhard et al., 2025b), représentant l'une des zones les plus riches du monde en diversité linguistique, avec environ un tiers des langues du monde. Parmi celles-ci se trouve l'Adja, une langue gbe parlée par environ 1 000 000 de personnes principalement dans le sud du Bénin et le sud-est du Togo (Eberhard et al., 2025a). Malgré sa population importante de locuteurs, l'Adja reste gravement sous-équipé en termes d'outils et de jeux de données de traitement automatique des langues. À notre connaissance, il n'existe pas de corpus parallèles accessibles au public, de systèmes de traduction automatique ou de ressources informatiques étiquetées pour l'adja.

Le manque de technologies du langage pour l'Adja contribue à la marginalisation numérique de ses locuteurs et limite l'accès à l'information, à l'éducation et aux services dans leur langue. Ce fossé numérique affecte non seulement les locuteurs individuels, mais aussi la préservation et la vitalité de la langue elle-même dans un monde de plus en plus connecté (Kornai, 2013). Le développement de ressources pour les langues sous-dotées est crucial pour la diversité linguistique, l'inclusion numérique et l'accès équitable aux technologies. (Kornai, 2013)

Les systèmes de traduction automatique (TA), en particulier, ont le potentiel de surmonter les barrières linguistiques. Cependant, le développement de tels systèmes nécessite des corpus de textes parallèles, qui ont été absents pour l'adja jusqu'à présent.

Le présent document apporte les contributions suivantes :

Nous présentons un corpus parallèle français-Adja contenant 10 000 paires de phrases, établissant une base pour le travail computationnel sur l'Adja.

Nous fournissons des résultats de référence de traduction automatique utilisant quatre approches, couvrant à la fois la TA statistique et la TA neuronale. Moses SMT (Koehn et al., 2007) : un système de TA statistique à base de phrases utilisant Moses comme référence non neuronale. Nous rapportons les scores médians BLEU et chrF++. (NLLB-200 (Team et al., 2022), mBART-50 (Liu et al., 2020) et ByT5 (Xue et al., 2022)), démontrant à la fois l'utilité du corpus et les défis inhérents à la TA en contexte très peu doté

Nous établissons des bancs d'essai d'évaluation pour la future recherche en traduction automatique de l'adja

Nous libérons le corpus publiquement sous une licence non commerciale pour permettre d'autres recherches académiques

## 2. Travaux connexes

## 2.1. Initiatives africaines en matière de technologies langagières

Le mouvement visant à faire progresser le traitement du langage naturel pour les langues africaines a pris de l’ampleur ces dernières années grâce aux organisations de base et aux communautés de recherche. Masakhane (Orife et al., 2020), un collectif de recherche panafricain dédié au renforcement du TAL pour les langues africaines, a coordonné les efforts à travers le continent pour construire des systèmes de traduction automatique pour des langues précédemment sous-dotées (Wang et al., 2024; Adelani et al., 2023, 2022). Des initiatives régionales telles que Ghana NLP (Ghana Natural Language Processing (NLP), 2020) et Lelapa AI (Lelapa AI) se sont concentrées sur des groupes de langues spécifiques, produisant des jeux de données et des modèles pour des langues incluant le twi, le yoruba et l'isiZulu.

Malgré ces progrès, des lacunes importantes subsistent. Parmi les 2 000 langues d'Afrique (Eberhard et al., 2025b), seule une petite fraction dispose de ressources informatiques. De nombreuses langues, dont l'Adja, restent complètement absentes de ces initiatives.

## 2.2. Traduction automatique à faibles ressources

Les progrès récents de la traduction automatique neuronale ont démontré la viabilité de la construction de systèmes pour les langues extrêmement peu dotées. Les modèles multilingues pré-entraînés tels que NLLB-200 (Team et al., 2022) et mBART (Liu et al., 2020) exploitent l'apprentissage par transfert interlingue pour améliorer les performances sur les langues disposant de peu de données parallèles. Ces modèles ont montré des résultats prometteurs sur les langues africaines, y compris le Fon (Emezue et Dossou, 2020) et le Nko (Doumbouya et al., 2023), même avec des corpus d'entraînement de moins de 10 000 paires de phrases.

Les modèles au niveau des caractères et des octets, tels que ByT5 (Xue et al., 2022), se sont révélés particulièrement efficaces pour les langues morphologiquement riches et agglutinantes, car ils contournent la nécessité d'une tokenisation spécifique à la langue. Cette approche obtient de bons résultats sur les langues dotées de systèmes d'écriture complexes et de ressources de prétraitement limitées (Clark et al., 2022).

## 2.3. Création de corpus parallèles pour les langues à faibles ressources

Construire des corpus parallèles pour les langues à très faibles ressources présente des défis importants. Les approches courantes incluent l'exploitation des données web, la traduction de jeux de données de référence existants comme FLORES-200 (Team et al., 2022), et le crowdsourcing via des plateformes telles que Tatoeba (Tatoeba Community), et Mozilla Common Voice (Ardila et al., 2020). Bien que l'exploitation des données web puisse produire des données à grande échelle, elle est souvent indisponible pour les langues ayant une présence en ligne minimale, comme l'Adja, une langue principalement parlée. Les projets de traduction de référence produisent des données de haute qualité mais nécessitent une coordination et un financement importants. Tatoeba offre un compromis, en fournissant des traductions contribuées par la communauté qui, bien que non spécifiques au domaine, établissent une référence pour le développement de la TA.

## 2.4. La famille de langues Gbe et l'Adja

L'Adja appartient au groupe de langues Gbe, qui comprend le Fon, l'Ewe, le Gen et d'autres langues étroitement apparentées parlées au Bénin, au Togo et au Ghana (Kluge, 2005; Tompkins et Kluge, 2002). Concomitamment à notre travail, Justin et al. (2025) ont introduit Eyaa-Tom, un jeu de données de parole multilingue pour les langues togolaises qui inclut une petite quantité de données audio Adja pour les tâches d'ASR et d'identification de la langue. Cependant, aucun corpus de texte parallèle pour la traduction automatique de l'adja n'existait avant notre travail. Bien que certaines recherches computationnelles aient été initiées pour le Fon (Emezue et Dossou, 2020), l'Adja n'a reçu aucune attention préalable dans la littérature du TAL. À notre connaissance, ce travail représente la première ressource informatique de TA publiée pour l'adja.

## 3. Création du corpus

## 3.1. Collecte des données

Sélection de la source. Nous avons sélectionné 10 000 phrases françaises sur Tatoeba (Tatoeba Community), une plateforme collaborative de collecte de phrases traduites par des personnes du monde entier. Les phrases ont été sélectionnées par échantillonnage aléatoire uniforme à partir de l'ensemble complet des entrées disponibles en français sur la plateforme, sans filtrage par sujet, longueur ou domaine. Bien que Tatoeba offre des structures de phrases et un vocabulaire diversifiés, les phrases ne sont pas spécifiques au domaine, il n'y a pas de contrôle de qualité sur les phrases soumises, des limitations que nous abordons dans la section 5.

Processus de traduction. Nous avons constitué une équipe de cinq locuteurs natifs de l'Adja dans la région de Couffo au Bénin, une région où l'Adja est principalement parlé. L'équipe comprenait deux traducteurs, un enseignant de la langue Adja agréé par le gouvernement et un locuteur expérimenté parlant couramment la langue, ainsi que trois transcripteurs, tous locuteurs natifs de l'Adja.

Le processus de traduction s'est déroulé comme suit sur une période de six mois:

1. Les phrases en français ont été lues à haute voix et leur signification discutée pour assurer une bonne compréhension

2. Les traducteurs produisent les traductions Adja oralement, en conservant une utilisation naturelle du langage

3. Les transcripteurs ont enregistré les traductions en adja par écrit

4. Les traductions ont été saisies et formatées pour un usage informatique

Ce processus collaboratif et manuel a permis d'assurer une haute qualité de traduction grâce à la participation directe de locuteurs natifs ayant une forte littératie en français et en Adja. Bien que cette approche soit intensive en main-d'œuvre, elle était nécessaire en raison de la connectivité internet limitée et des niveaux variables de littératie numérique dans la région, des défis courants dans la documentation linguistique des langues peu dotées. Les travaux futurs pourraient explorer l'utilisation d'outils numériques pour rationaliser la collecte de données, bien que les obstacles infrastructurels restent significatifs.

Traitement des données et contrôle de la qualité. Après la numérisation, les paires de phrases ont été traitées par un pipeline de nettoyage dédié pour standardiser l'encodage, normaliser l'espacement et assurer la cohérence de la ponctuation entre la source française et la cible Adja. Le pipeline a appliqué les étapes suivantes dans l'ordre :

1. Normalisation Unicode (NFKC). Tout le texte a été normalisé en forme NFKC, résolvant les incohérences d'encodage telles que les diacritiques composés vs. décomposés qui apparaissent lors de la saisie de caractères Adja sur différents claviers.

2. Normalisation d'espacement. Les espaces doubles ont été fusionnés ; les espaces avant la ponctuation finale de phrase (. , ! ? ; :) ont été supprimés.

3. Normalisation des caractères non standard. Le clic rétroflexe latin ǃ (Unicode U+01C3), parfois introduit par les claviers comme un substitut visuellement similaire, a été remplacé par le standard ASCII!.

4. Cohérence de ponctuation bidirectionnelle. Pour chaque paire, la ponctuation en fin de phrase a été vérifiée dans les deux sens : si la phrase française se termine par? ou !, la phrase Adja doit correspondre ; les discordances détectables à partir des mots fonctionnels interrogatifs sont corrigées automatiquement, et les cas ambigus sont signalés pour examen humain.

5. Correspondance des guillemets. Si la phrase française contient des guillemets (« ») ou des guillemets doubles standard, les guillemets correspondants sont ajoutés à la phrase Adja.

L'utilisation de deux traducteurs indépendants travaillant à partir du même matériel source a fourni une validation implicite de la qualité, car les deux traducteurs partageaient une référence linguistique commune et ont produit des traductions cohérentes. Le corpus nettoyé est appelé l'ensemble de données normalisé v2 et est utilisé dans toutes les expériences rapportées dans cet article.

## 3.2. Partitions des données

Nous créons deux partitions complémentaires à partir des mêmes 10 000 paires de phrases.

Partition aléatoire. Les paires sont mélangées uniformément au hasard (graine 42) et découpées 80/10/10, ce qui donne 8 000 paires d'entraînement / 1 000 paires de développement / 1 000 paires de test.

Partition stratifiée en longueur. Pour s’assurer que les ensembles d’entraînement, de développement et de test partagent la même distribution de longueur de phrase, nous classons d’abord toutes les paires en fonction de la longueur de la phrase source en français : courte (≤ 8 mots), moyenne (9 à 16 mots) et longue (> 16 mots). Nous échantillonnons ensuite 80/10/10 proportionnellement dans chaque compartiment et concaténons les résultats, ce qui donne 7 999 paires d'entraînement / 999 paires de développement / 1 002 paires de test. Le tableau 1 rapporte les distributions résultantes.

Le fait de rendre compte des résultats sur les deux partitions nous permet d'évaluer si la distribution de longueur dans l'ensemble de test affecte les scores d'évaluation. Les ensembles de test sont réservés pour l'évaluation finale et serviront de bancs d'essai normalisés pour les futures recherches en traduction automatique de l'adja.

p03-02.png

Tableau 1 : Nombre de phrases par strate de longueur pour la partition stratifiée. Les trois ensembles partagent une longueur moyenne de source française de 6,4 mots.

p03-03.png

Tableau 2 : Statistiques complètes pour le corpus parallèle Adja-Français.

## 3.3. Statistiques du corpus

Le tableau 2 présente des statistiques complètes pour notre corpus parallèle de 10 000 paires de phrases Adja-français. Le corpus présente plusieurs caractéristiques qui sont particulièrement favorables à la traduction automatique neuronale dans un environnement à faibles ressources. Le tableau 3 montre les paires de phrases représentatives du corpus.

L'analyse statistique révèle quatre propriétés clés du corpus :

Distribution équilibrée de la longueur des phrases. Les deux langues présentent des longueurs médianes de phrase de 6 mots avec des écarts-types modérés (français : σ = 2,92, adja : σ = 3,18), indiquant un mélange bien équilibré de complexités de phrases. Le corpus comprend environ 39 % de phrases courtes (≤5 mots), 59 % de phrases de longueur moyenne (6–15 mots) et 1,5 % de phrases longues (>15 mots). Cette distribution suggère une exposition à une variété de structures syntaxiques, allant de simples constructions clausales en phrases courtes à des phrases plus complexes avec subordination et modification, tout en évitant les problèmes de parcimonie des données associés aux phrases très longues dans des contextes à faibles ressources.

Richesse lexicale et complexité morphologique. L'adja démontre une diversité lexicale nettement plus élevée que le français, avec un ratio type-token de 0,188 contre 0,172 pour le français (9,5 % de plus). Cette différence, combinée à la plus grande taille de vocabulaire de l'adja (12 560 vs 11 385 tokens uniques malgré des nombres de tokens comparables), reflète la richesse morphologique caractéristique des langues Gbe. Les nombres élevés de hapax — 66 % pour l'adja et 63 % pour le français — sont typiques des corpus à faibles ressources et suggèrent des opportunités d'expansion future.

Tailles de corpus comparables. Les comptages totaux de tokens presque identiques (français : 66 245 tokens ; Adja : 66 661 tokens) garantissent un entraînement bidirectionnel équilibré, empêchant le biais du modèle qui peut survenir à partir de corpus parallèles asymétriques.

Couverture adéquate du vocabulaire. Avec plus de 11 000 tokens uniques par langue, le corpus capture une variation lexicale substantielle adaptée aux premières expériences de TA neuronale, bien que la forte proportion d'hapax indique les avantages potentiels de données parallèles supplémentaires.

p04-01.png

Tableau 3 : Paires de phrases représentatives du corpus.

## 4. Expériences de base

Nous établissons les résultats de référence en utilisant trois approches de pointe et une approche classique :

Moses Statistical MT (Koehn et al., 2007) : Nous avons entraîné un modèle Moses car les méthodes statistiques plus anciennes peuvent encore être le meilleur moyen d'entraîner de très petits jeux de données. Nous avons entraîné le modèle pour 5 itérations.

NLLB-200 (Team et al., 2022) : Nous réglons finement le modèle nllb-200-distilled-600M, initialisé à partir du token de langue Ewe (ewe_Latn) comme proxy pour Adja, en exploitant le transfert interlingue depuis la langue Gbe la plus proche disponible. Nous appliquons l'arrêt précoce sur chrF (patience de 10 évaluations) pour éviter le surapprentissage.

mBART-50 (Liu et al., 2020) : Nous réglons finement mbart-large-50-many-to-many-mmt, en initialisant à partir du plongement de la langue source française (fr_XX) comme point de départ pour la cible Adja. Nous enregistrons un nouveau token de langue aj_Latn et redimensionnons les plongements de tokens en conséquence.

ByT5 (Xue et al., 2022) : Nous ajustons finement byt5-base, un modèle de niveau octet qui ne nécessite aucune tokenisation spécifique à la langue, ce qui le rend bien adapté à une langue avec des ressources de prétraitement limitées.

Les trois modèles sont optimisés avec Adafactor (taux d'apprentissage 1 × 10⁻⁴, pas de pas relatif), taille de lot 16 et arrêt précoce sur validation chrF avec patience 10. Nous entraînons au maximum 50 époques par modèle. Nous exécutons chaque configuration avec 5 graines aléatoires (42, 123, 456, 789, 1024) et rapportons la moyenne ± écart-type. Les résultats sur les deux partitions aléatoires et stratifiées par longueur sont rapportés. L'évaluation utilise BLEU (Papineni et al., 2002) et chrF++ (Popović, 2017).

Le tableau 4 présente nos résultats de base pour les deux directions de traduction. L'entraînement stratifié ByT5 a donné les meilleurs résultats dans la direction Adja-Français. Dans la direction français vers Adja, le ByT5 stratifié a obtenu le meilleur ChrF++, mais l'ancien Moses a obtenu le meilleur BLEU. L'adja n'est pas une langue morphologiquement riche, il est donc logique que les n-grammes BLEU donnent à Moses un avantage sur les modèles plus récents.

## 5. Discussion et conclusion

Nous avons présenté le premier corpus de textes parallèles et les premières références de traduction automatique disponibles publiquement pour l'Adja, une langue ouest-africaine sous-dotée en ressources. Notre corpus de 10 000 phrases, collecté au cours d'un effort collaboratif de six mois avec des locuteurs natifs de l'Adja au Bénin, constitue une base pour les recherches futures sur les technologies de la langue Adja.

## 5.1 Orientations futures

Plusieurs pistes existent pour étendre et améliorer ce travail :

Corpus spécifiques à un domaine. Nous prévoyons de développer des corpus ciblés dans des domaines prioritaires tels que la santé, l'agriculture, l'éducation et les services gouvernementaux. Ces ensembles de données spécifiques au domaine répondraient mieux aux besoins pratiques de traduction au Bénin et au Togo.

Besoin de développement de l'ASR L'Adja est principalement une langue parlée, et les technologies linguistiques les plus impactantes pour ses locuteurs seraient probablement basées sur la parole. Le processus de traduction orale que nous avons utilisé, dans lequel les traducteurs produisaient des traductions en Adja à voix haute avant la transcription, a été conçu en partie pour préserver l'Adja parlé naturel. Le développement de l'ASR pour l'Adja compléterait le travail de TA présenté ici, permettant des pipelines de traduction de langue parlée de bout en bout qui pourraient servir les nombreux locuteurs d'Adja qui communiquent principalement par la parole plutôt que par l'écriture. La traduction automatique n'était que la première étape.

Disponibilité des données. Le jeu de données est disponible à https://huggingface.co/datasets/JosueG/french-adja-parallel-corpupus sous une licence non commerciale pour se protéger contre une utilisation abusive tout en permettant la recherche académique.

Ce travail représente la première étape d'un plus long parcours vers un soutien complet en technologies du langage pour l'Adja. Nous espérons que cette ressource catalyse davantage de recherches et démontre la faisabilité de la construction d'outils de TAL pour des langues vraiment sous-dotées.

p05-01.png

Tableau 4 : Résultats de référence de TA sur les ensembles de test aléatoires et stratifiés par longueur (moyenne ± écart-type sur 5 graines). Meilleur par direction en gras.

## 5.2. Limitations et défis

Bien que ce corpus représente une première étape importante, plusieurs limitations doivent être reconnues :

Chevauchement potentiel des données. NLLB-200 a été pré-entraîné sur un grand corpus multilingue qui pourrait inclure des données Tatoeba pour de nombreuses paires de langues. Cependant, comme aucune donnée en langue Adja n'existait dans aucun corpus public au moment de l'entraînement de NLLB, nos références de test en Adja ne sont pas présentes dans les données d'entraînement de NLLB. Les phrases sources en français peuvent apparaître dans les données de pré-entraînement de NLLB (en français–anglais ou autres paires), mais cela ne constitue pas une contamination du côté cible pour la direction d'évaluation français→Adja. Le jeu de données d'entraînement de ByT5 ne contient de manière similaire aucune donnée en Adja. Nous considérons donc le risque de contamination significative des données comme négligeable.

Qualité des données sources. Nos phrases en français proviennent de Tatoeba, une plate-forme crowdsourcée où tout utilisateur peut contribuer à des traductions. Tatoeba ne vérifie pas si les contributeurs sont des locuteurs natifs, ni n'applique de mesures de contrôle de qualité au-delà des signalements de la communauté. Par conséquent, les phrases françaises sources peuvent contenir des erreurs grammaticales, des formulations peu naturelles ou des usages non standard qui pourraient se propager dans les traductions Adja.

Manque de spécificité de domaine. Les phrases Tatoeba couvrent des sujets aléatoires sans cohérence thématique, passant d'un sujet à l'autre sans se concentrer sur un domaine spécifique. Ce caractère aléatoire limite l'utilité du corpus pour des applications spécifiques à un domaine comme les soins de santé, l'éducation ou les services gouvernementaux : des contextes où la traduction automatique serait la plus précieuse pour les locuteurs d'Adja.

Variation dialectale et régionale. Les phrases en français reflètent l'usage mondial du français plutôt que la variété spécifique du français parlé au Bénin et au Togo. Les expressions régionales, les références culturelles et le vocabulaire localement pertinent peuvent être sous-représentés. De même, alors que nos traducteurs étaient basés dans la région de Kouffo, l'adja lui-même peut avoir des variations dialectales entre différentes communautés que notre corpus ne capture pas.

Portée au niveau de la phrase. Notre corpus se compose de phrases isolées plutôt que de discours connectés. Cela limite son applicabilité pour les tâches nécessitant une compréhension au niveau du discours, telles que la traduction de documents, les systèmes conversationnels ou l'interprétation dépendante du contexte.

Taille du Corpus. Bien que 10 000 phrases représentent un accomplissement significatif pour une langue précédemment non documentée, cela reste petit en comparaison des millions de paires de phrases généralement utilisées pour entraîner des systèmes de TA de haute qualité. Les faibles scores BLEU que nous observons (section 4) reflètent cette rareté des données.

Direction de la traduction. Puisque notre corpus a été produit en traduisant des sources françaises en Adja, des travaux futurs visant à collecter du texte Adja produit naturellement et à le traduire en français compléteraient cette ressource et permettraient une évaluation dans les deux directions de la langue d'origine.

Malgré ces limites, ce corpus établit une base de référence critique. Les défis que nous identifions indiquent des directions pour l'amélioration future, sans remettre en cause la valeur de la ressource actuelle.

## Remerciements

Nous sommes profondément reconnaissants envers les membres de la communauté Adja de la région de Couffo au Bénin qui ont consacré leur temps et leur expertise à la traduction et à la transcription de ce corpus sur une période de six mois. Leur engagement à documenter et à faire avancer leur langue a rendu ce travail possible. Nous remercions également la communauté Adja plus large pour son soutien à ce projet.

## Considérations éthiques

Ce travail implique une communauté linguistique. Nous avons travaillé avec des locuteurs natifs d'Adja dans le processus de collecte de données. Le corpus sera publié sous une licence non commerciale pour se protéger contre une utilisation exploitative tout en permettant la recherche académique.

## Notes

1 https://tatoeba.org

## 6. Références bibliographiques

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News Topic Classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A Massively-Multilingual Speech Corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Jonathan H. Clark, Dan Garrette, Iulia Turc, and John Wieting. 2022. Canine: Pre-training an Efficient Tokenization-Free Encoder for Language Representation. Transactions of the Association for Computational Linguistics, 10:73–91.

Moussa Koulako Bala Doumbouya, Baba Mamadi Diané, Solo Farabado Cissé, Djibrila Diané, Abdoulaye Sow, Séré Moussa Doumbouya, Daouda Bangoura, Fodé Moriba Bayo, Ibrahima Sory 2. Condé, Kalo Mory Diané, Chris Piech, and Christopher Manning. 2023. Machine Translation for Nko: Tools, Corpora and Baseline Results.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025a. Aja. https://www.ethnologue.com/language/ajg. In Ethnologue: Languages of the World, Twenty-eighth edition. Dallas, Texas: SIL International.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2025b. Ethnologue: Languages of the World, twenty-eighth edition. SIL International, Dallas, Texas. Online version: https://www.ethnologue.com/insights/continents-most-indigenous-languages/.

Chris Chinenye Emezue and Femi Pancrace Bonaventure Dossou. 2020. FFR v1.1: Fon-French neural machine translation. In Proceedings of the Fourth Widening Natural Language Processing Workshop, pages 83–87, Seattle, USA. Association for Computational Linguistics.

Ghana Natural Language Processing (NLP). 2020. Ghana nlp: An open source initiative for natural language processing of ghanaian languages. https://ghananlp.github.io/.Accessed: 2025-10-22.

Bakoubolo Essowe Justin, Kodjo François Xegbe, Catherine Nana Nyaah Essuman, and Kossi Mawouéna Samuel Afola. 2025. YodiV3: NLP for Togolese languages with Eyaa-Tom dataset and the Lom metric. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 143–149. Association for Computational Linguistics.

Angela Kluge. 2005. A Synchronic Lexical Study of Gbe Language Varieties: The Effects of Different Similarity Judgment Criteria. Linguistic Discovery, 3(1). PDF available: 2477k.

Philipp Koehn, Hieu Hoang, Alexandra Birch, Chris Callison-Burch, Marcello Federico, Nicola Bertoldi, Brooke Cowan, Wade Shen, Christine Moran, Richard Zens, Chris Dyer, Ondřej Bojar, Alexandra Constantin, and Evan Herbst. 2007. Moses: Open source toolkit for statistical machine translation. In Proceedings of the 45th Annual Meeting of the Association for Computational Linguistics Companion Volume Proceedings of the Demo and Poster Sessions, pages 177–180, Prague, Czech Republic. Association for Computational Linguistics.

András Kornai. 2013. Digital Language Death. PLOS ONE, 8(10):e77056.

Lelapa AI. Lelapa AI: Building AI for Africa, by Africans. https://lelapa.ai/home/. Accessed: 2025-10-22.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual Denoising Pre-training for Neural Machine Translation.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – Machine Translation For Africa.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. BLEU: a Method for Automatic Evaluation of Machine Translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Tatoeba Community. Tatoeba: A Collection of Sentences and Translations. https://tatoeba.org/en/. Collaborative, open, and free database of multilingual sentences and translations. Accessed: 2025-10-22.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No Language Left Behind: Scaling Human-Centered Machine Translation.

Barbara Tompkins and Angela Kluge. 2002. Sociolinguistic Survey of the Aja Language Area. Technical report, SIL International. SIL Electronic Survey Reports 2002-020.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Ayinde Hassan, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-Azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Samuel Njoroge, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Brian, Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to Embrace Under-resourced African Languages.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. ByT5: Towards a token-free future with pre-trained byte-to-byte models.
