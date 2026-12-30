> Machine translation (fr) of "AfriScience-MT: Towards Decolonizing Science in Africa through Text Translation" by Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate, https://aclanthology.org/2026.emnlp-main.757/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriScience-MT: Vers la décolonisation de la science en Afrique par la traduction de textes

Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate

**Affiliations**  
Idris Abdulmumin1, Tajuddeen Gwadabe2, Shamsuddeen Hassan Muhammad3,  
David Ifeoluwa Adelani4,5, Nomonde Khalo6, Ibrahim Said Ahmad7, Abiodun Modupe1,  
Anina Mumm8, Sibusiso Biyela9, Michelle Rabie10, Johanna Havemann11, Marek Rei3,  
Jade Abbott12, Vukosi Marivate1,12  
1Data Science for Social Impact, University of Pretoria, 2Masakhane Research Foundation, 3Imperial College London,  
4Mila, McGill University, 5Canada CIFAR AI Chair, 6University of Cape Town, 7University of Wisconsin - Stevens Point,  
8Independent Consultant, 9University of South Africa, 10Independent Researcher, 11Access 2 Perspectives, 12Lelapa AI  
Contact: , 

## Résumé

La domination des langues coloniales dans l'éducation africaine et la communication scientifique limite l'accès et la production de connaissances scientifiques par des centaines de millions de locuteurs de langues africaines. Un obstacle majeur est le manque de terminologie scientifique établie dans ces langues. Nous présentons AfriScience-MT, un corpus parallèle couvrant six langues africaines (amharique, hausa, luganda, sotho du nord, yorùbá et isiZulu) dans 11 domaines scientifiques. Des traducteurs professionnels, travaillant avec des communicateurs scientifiques experts, ont traduit des résumés en langage simple d'articles scientifiques dans chaque langue cible et créé de nouveaux termes là où ils n'existaient pas. Nous évaluons des systèmes de traduction automatique et des grands modèles de langage dans des configurations zero-shot, few-shot et ajustées. Nos résultats montrent que les modèles à code source fermé surpassent tous les modèles à code source ouvert à la fois au niveau de la phrase et du document: GPT-5.4 et Gemini-3.1-Flash-Lite mènent avec des scores COMET moyens au niveau de la phrase de 68,3 et 68,0, respectivement, et à égalité avec un COMET moyen au niveau du document de 48,3. Parmi les systèmes open source, NLLB-1.3B ajusté atteint 67,3 au niveau de la phrase, et TranslateGemma-12B atteint 44,0 au niveau du document avec un apprentissage en contexte 1-shot. Nous publions AfriScience-MT pour soutenir le benchmarking et la traduction automatique scientifique africaine au niveau des documents.

## 1 Introduction

Sans alphabétisation dans les langues des masses, la science et la technologie ne peuvent être culturellement appropriées par les Africains – (wa Thiong'o, 1986)

Dans de nombreux pays africains, les langues coloniales telles que l'anglais, le français et le portugais servent de langues officielles de l'éducation et de la communication scientifique (Bamgbose, 2000), excluant des millions de locuteurs de langues autochtones de l'accès aux connaissances scientifiques. La traduction est apparue comme une pratique décoloniale pour combler cette lacune (Mazrui et al., 1998), avec des succès documentés dans des domaines tels que la médecine et l'agriculture (Bamgbose, 2000; Alabi et al., 2025). Cependant, l'absence de terminologie scientifique standardisée dans les langues africaines entrave la traduction précise des concepts scientifiques. Par exemple, Nekoto et al. (2020) ont signalé des difficultés de traduction des enquêtes sur la COVID-19 en raison de l'absence de terminologie scientifique établie dans les langues africaines.

Pour combler cette lacune, nous introduisons AfriScience-MT, un corpus parallèle développé avec des communicateurs scientifiques experts et des traducteurs professionnels qui vise à décoloniser la science en Afrique en traduisant des articles scientifiques en six langues africaines d'Afrique de l'Ouest (Hausa, Yorùbá), d'Afrique de l'Est (Amharique, Luganda) et d'Afrique australe (Sotho du Nord, isiZulu). Les communicateurs scientifiques élaborent d'abord des résumés de 230 articles en libre accès, puis les traducteurs professionnels traduisent ces résumés tout en co-développant la terminologie scientifique dans ces langues.

Nous décrivons le jeu de données AfriScience-MT et le processus de création de terminologie, et nous évaluons la qualité de traduction dans plusieurs configurations, y compris les LLM séquence à séquence et à décodeur seul (ouverts et fermés) en zero-shot, apprentissage en contexte et ajustement fin. Nous trouvons qu'un NLLB affiné, un modèle encodeur-décodeur, se situe à 1 COMET de GPT-5.4 et Gemini-3.1-Flash-Lite au niveau de la phrase et surpasse tous les LLM affinés à poids ouvert. Pour la traduction au niveau du document, les modèles propriétaires plus récents sont en tête, et les meilleurs LLM à poids ouverts dépassent les anciens modèles GPT-4o et Gemini-1.5-Flash. Nous constatons également que les données spécifiques au domaine sont essentielles et que l'équilibrage artificiel des domaines nuit plus qu'il n'aide. Nous publions AfriScience-MT et les glossaires scientifiques bilingues co-développés, qui, selon nous, aideront à accélérer la décolonisation de la science dans les langues africaines.

## 2 Travaux connexes

Ensembles de données africains pour la traduction automatique : La construction de corpus parallèles pour les langues africaines a longtemps été un défi central dans la traduction automatique à faibles ressources, les premiers efforts reposant sur l’exploration de données Web et l’alignement automatique, par exemple, ParaCrawl (Bañón et al., 2020) et CCAligned (El-Kishky et al., 2020). Ces ressources ont fait progresser la MT africaine, malgré des alignements bruyants et d’autres problèmes de qualité (Kreutzer et al., 2022). Abdulmumin et al. (2024) ont identifié des incohérences et des inexactitudes dans le banc d'essai d'évaluation FLORES qui peuvent compromettre l'intégrité de l'évaluation en aval.

Les efforts récents mettent l'accent sur la traduction manuelle pour une qualité supérieure. Adelani et al. (2022a) ont créé MAFAND-MT, un corpus parallèle soigneusement sélectionné couvrant 21 langues africaines dans le domaine de l'actualité. Elmadany et al (2024) ont créé Toucan avec le benchmark AfroLingu-MT couvrant 43 langues africaines sur 156 paires de langues, permettant la traduction de plusieurs à plusieurs entre les langues africaines. Plus proche de notre travail, Alabi et al. (2025) ont publié AfriDoc-MT, un corpus de niveau document pour cinq langues africaines (amharique, haoussa, swahili, yorùbá, isiZulu) dans les domaines de la santé et des nouvelles informatiques, avec plus de 10 000 phrases parallèles par paire de langues. AfriScience-MT complète plutôt que remplace AfriDoc-MT: nous couvrons six langues africaines dans 11 domaines STEM, alignés à la fois au niveau de la phrase et du document, et publions les glossaires scientifiques bilingues que les traducteurs ont construits pendant le travail. Les efforts communautaires de Masakhane, comme Nekoto et al. (2020) et Adelani et al. (2022b), ont encore fait progresser le domaine. Les modèles multilingues à grande échelle ont également amélioré la couverture, avec NLLB-200 (équipe NLLB, 2024) prenant en charge 55 langues africaines.

Traduction scientifique en langues africaines : La plupart des ressources de TA existantes pour les langues africaines se concentrent sur des textes à usage général ou religieux (Akhbardeh et al., 2021; Kreutzer et al., 2022), et il n’existe aucun corpus STEM multidomaine accessible au public pour les langues africaines à la couverture que nous visons. Cette lacune a des conséquences tangibles : pendant la COVID-19, les travailleurs de la santé rurale ont eu du mal avec des directives médicales non traduites (Nekoto et al., 2020), et les étudiants en STEM font face à des défis de compréhension lorsque l'instruction repose uniquement sur des langues coloniales (Prah, 2018). Nous abordons cette question en introduisant le jeu de données AfriScience-MT, un corpus multilingue pour la traduction scientifique dans onze disciplines scientifiques en langues africaines, y compris la terminologie co-développée pour les concepts manquant de traductions standardisées.

Couverture des langues africaines dans les modèles évalués  
Les chiffres zero-shot dans les tableaux 2, 3 et 5 entremêlent l'échelle du modèle avec l'exposition aux langues africaines lors du pré-entraînement. La couverture divulguée publiquement varie : NLLB-200 prend en charge 55 langues africaines par conception (NLLB Team, 2024) ; les points de contrôle de la famille Aya ciblent 101 langues, nos six langues comprises (Salamanca et al., 2026) ; AfriqueLLM est post-entraîné sur des données africaines explicitement (Yu et al., 2026) ; TranslateGemma est une version de Gemma spécialisée en traduction (Google Translate Research Team et al., 2026 ; Team et al., 2024b). Les décodeurs ouverts à usage général (Llama-3 (Grattafiori et al., 2024), Gemma-2 (Team et al., 2024b)) ne divulguent pas leur mélange de langues africaines, et les modèles fermés ne divulguent ni la présence ni le volume de données de pré-entraînement africaines. La première place des modèles fermés en zero-shot dans les tableaux 3 et 5 reflète donc à la fois l'échelle et l'exposition non divulguée, et non l'échelle seule.

## 3 Jeu de données AfriScience-MT

## 3.1 Langues et source de données

L’ensemble de données AfriScience-MT couvre six langues africaines représentant les principales régions et familles linguistiques de l’Afrique subsaharienne : le hausa et le yoruba (Afrique de l’Ouest, Niger-Congo), le luganda (Afrique de l’Est, Niger-Congo), l’amharique (Afrique de l’Est, afro-asiatique) et le zoulou et le sotho du Nord (Afrique australe, Niger-Congo). Ces langues sont parlées par plus de 200 millions de locuteurs natifs dans 15 pays (Eberhard et al., 2025).

Nous avons sélectionné 230 articles en libre accès en anglais sur trois plateformes : AfricArXiv, Zenodo et Lens.org, couvrant 11 domaines scientifiques : agriculture, biochimie, biologie, chimie, informatique, ingénierie, géographie, santé, connaissances autochtones, sociologie et statistiques. Deux principes ont guidé la sélection des articles.

p03-01.png

Figure 1 : Chaîne de traitement pour la construction du corpus AfriScience MT : (1) sélection d'articles dans 11 domaines, (2) vulgarisation par des communicants scientifiques, et (3) traduction en 6 langues africaines par des traducteurs professionnels, produisant un corpus multi-parallèle de 7 605 phrases anglaises alignées.

Priorité thématique Nous avons privilégié les articles qui introduisent de nouveaux termes scientifiques et qui soutiennent l'enseignement et la communication des sciences au niveau universitaire, en allouant 70 % des sélections aux sciences naturelles fondamentales (biologie, physique, médecine et chimie) afin de combler les lacunes terminologiques dans les concepts de base des STEM.

Démographie des auteurs Nous avons appliqué des principes décoloniaux en priorisant les articles dont les premiers auteurs sont africains, en assurant la diversité des nationalités des auteurs à travers les régions africaines, et en représentant la diversité de genre.

## 3.2 Méthodologie de traduction scientifique

Nous avons initialement proposé la traduction intégrale d'articles scientifiques et organisé un atelier collaboratif pour entraîner des traducteurs professionnels à traiter des contenus académiques techniques. Cependant, l'évaluation post-entraînement a révélé que la traduction scientifique nécessitait significativement plus de temps que la traduction de domaine général, les traducteurs professionnels signalant une augmentation allant jusqu'à 10× du temps de traitement. Pour y remédier, nous avons adopté un processus en deux étapes : une rédaction de résumé par des experts suivie d'une traduction professionnelle (Figure 1).

Rédaction experte Un communicateur scientifique expert du domaine a d'abord produit un résumé structuré rédigé par un expert (250–350 mots) de chaque article, en préservant la terminologie technique tout en simplifiant la structure des phrases. Les résumés d'experts ont permis à des traducteurs professionnels (qualifiés sur le plan linguistique mais non spécialistes du domaine dans les 11 champs STEM) de traduire les résumés originaux non modifiés et de créer les termes de glossaire sélectionnés par les communicateurs scientifiques. Un glossaire des termes scientifiques accompagnait chaque résumé ; la distribution par langue est présentée dans le Tableau 1.

Traduction professionnelle Un traducteur professionnel a ensuite traduit le résumé d'expert, le résumé original inchangé, la terminologie et les définitions de l'anglais vers la langue africaine cible. Enfin, nous avons aligné toutes les traductions dans toutes les langues pour assurer un corpus multiparallèle de haute qualité grâce à un protocole de double annotation, que nous avons appliqué lors de réunions hebdomadaires de communicateurs scientifiques / traducteurs principaux.

## 3.3 Contrôle de la qualité

Nous avons mis en œuvre de multiples mesures de contrôle de la qualité à toutes les étapes de la création du jeu de données. Nous avons sélectionné des publications scientifiques évaluées par des pairs et en libre accès comme textes sources et validé chaque résumé vulgarisé pour exhaustivité et clarté. Pour chaque langue cible, le traducteur principal a examiné toutes les traductions pour vérifier l'exactitude et maintenir la cohérence terminologique. Enfin, nous avons vérifié l'alignement au niveau de la phrase et du document entre chaque traduction et le texte source.

## 3.4 Statistiques des ensembles de données

Le corpus AfriScience-MT comprend 230 articles scientifiques et 7 605 phrases en anglais, chacune traduite dans les six langues cibles africaines (tableau 1). Les 11 domaines scientifiques ne sont pas équilibrés : la Santé domine avec 2 605 phrases dans la partie d'entraînement seule (cf. Tableau 14 en Annexe), suivie de la Sociologie, de la Biochimie et de la Biologie (chacune 600–700 phrases). En outre, le nombre de tokens varie considérablement selon les langues cibles, reflétant des différences morphologiques et orthographiques : le sotho du Nord est le plus riche en tokens avec 256 464 tokens, l'amharique et le zoulou sont les plus compacts avec ≈139k, et la source anglaise compte 179 517 tokens. Le tableau 1 présente les glossaires scientifiques bilingues élaborés conjointement au cours de la traduction, dont le nombre varie d'un peu plus de 100 à environ 600 entrées par langue. Le plus grand glossaire est celui du Yorùbá.

p04-01.png

Tableau 1: Statistiques et répartitions des données AfriScience-MT pour les expériences de traduction automatique

## 4 Configuration expérimentale

Pour établir des bases de référence sur AfriScience-MT, nous effectuons des expériences de traduction automatique dans les six langues. Nos expériences se concentrent sur l’anglais → la langue cible, reflétant le cas d’utilisation principal de la traduction de contenu scientifique de l’anglais vers les langues africaines. Nous évaluons également cible→anglais pour évaluer la capacité bidirectionnelle. Nous évaluons la performance selon quatre axes:

Directionnalité : anglais→cible (primaire) et cible→anglais, plus une sonde africain↔africain (n-à-n) zero-shot.

Modèles : seq2seq et LLMs de type décodeur uniquement (à code source ouvert et à code source fermé) en zero-shot, apprentissage en contexte (ICL) et ajustement fin.

Portée de l'entraînement : bilingue vs. multilingue.

Granularité : traduction au niveau de la phrase vs. du document.

Le tableau 1 présente la répartition 80/10/10 de l'ensemble de données pour l'apprentissage, la validation et les tests. Les fractionnements sont effectués au niveau du document dans chaque domaine, de sorte que chaque fractionnement contient des documents de chaque domaine et qu'aucune phrase d'un même article ne fuit entre les fractionnements.

Métriques d'évaluation Nous rapportons SSA-COMET (Li et al., 2025), la variante adaptée aux langues africaines de COMET (Rei et al., 2020), comme notre métrique principale et chrF (Popović, 2015) comme une métrique secondaire de niveau de surface; nous faisons référence à SSA-COMET simplement comme COMET. Nous affichons le chrF dans le corps du texte uniquement lorsqu'il modifie un classement ou expose un signal de dégénérescence (un grand écart COMET–chrF indique une génération fluide mais hors cible ; Tableau 12 et Figure 2 en Annexe) ; le chrF par paire complet pour chaque tableau se trouve en Annexe E.5, et la justification de l'utilisation des deux métriques est fournie en Annexe C.2. Pour l'évaluation au niveau du document, nous utilisons en outre deux juges LLM (GPT-5.5 et Gemini-3.1-Flash-Lite) pour l'exactitude, la fluidité et la cohésion lexicale/grammaticale, suivant Sun et al. (2025) et Alabi et al. (2025) ; les invites se trouvent dans les gabarits 3–5.

Références ajustées Nous effectuons un ajustement fin de quatre modèles seq2seq : M2M100-418M et 1.2B (Fan et al., 2021), NLLB-600M et 1.3B (NLLB Team et al., 2022) ; et de six LLMs à poids ouverts : Llama3-8B (Grattafiori et al., 2024), Gemma2-9B (Team et al., 2024b), AfriqueLlama-8B et AfriqueQwen-8B (Yu et al., 2026), et les deux variantes Cohere Aya Tiny-Aya-Earth et Tiny-Aya-Global (Salamanca et al., 2026). L'ajustement fin des LLM utilise QLoRA en 4 bits NF4 avec des rangs r∈{4, 64}. De plus, nous avons utilisé r∈{8, 16, 32,128} pour Gemma2-9B et Llama3-8B dans l’analyse multilingue vs bilingue (tableau 16 en annexe). Nous évaluons TranslateGemma-12B (Google Translate Research Team et al., 2026) en zero-shot et ICL uniquement. Sauf indication de taille, NLLB et M2M100 font référence au plus grand NLLB-1.3B et M2M100-1.2B.

Évaluation zero-shot et few-shot Nous évaluons les onze LLMs (sept ouverts ; quatre fermés : GPT-4o (OpenAI et al., 2024), Gemini-1.5-Flash (Team et al., 2024a), GPT-5.4 (Singh et al., 2026), Gemini-3.1-Flash-Lite (Team, 2026)) en zero-shot et ICL.

p05-01.png

Tableau 2 : Performance au niveau de la phrase en zero-shot vs. ajusté (COMET). Les quatre modèles seq2seq (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) et les six LLMs open source apparaissent dans les deux grands groupes ; les LLMs du groupe Ajusté utilisent LoRA par paire r=64. Gras : meilleure performance en zero-shot ou Ajusté ; italique : meilleure performance au sein du groupe de modèles seq2seq ou LLM. Note sur le chrF Yorùbá : les marques de ton pénalisent le chrF de manière disproportionnée, car une seule diacritique manquante peut éliminer la plupart des correspondances de n-grammes de caractères pour un mot même lorsque la traduction elle-même est correcte. Lisez les chiffres chrF Yorùbá avec COMET (Section C.2).

À moins qu'une version ne soit donnée, GPT et Gemini désignent les nouveaux GPT-5.4 et Gemini-3.1-Flash-Lite. Au niveau de la phrase, nous utilisons une configuration partagée pour tous les modèles – template5, 10-shot, T =0, avec des exemplaires échantillonnés aléatoirement ; au niveau du document, où les entrées sont longues, nous limitons les exemplaires à un et rapportons le zero-shot et le 1-shot ICL à T =0. La justification de la configuration, les ablations de récupération sémantique vs aléatoire et de température, ainsi que les contrôles de décodage sont fournis dans l'Appendice C.1.

## 5 Résultats

Le tableau 8 de l'annexe présente une vue des performances du modèle au niveau de la famille linguistique.

## 5.1 Performance au niveau des phrases

Efficacité de l'ajustement fin supervisé : le tableau 2 rapporte le COMET au niveau de la phrase pour les modèles zero-shot et ajustés finement à travers les 12 paires directionnelles. Le réglage fin s’avère bénéfique dans chaque famille de modèles. Le système le plus performant globalement est NLLB-1.3B ajusté finement sur AfriScience-MT, avec une moyenne de 67,3 COMET sur les 12 paires et atteignant 70,7 sur anglais→sotho du nord. Le plus petit NLLB-600M suit avec une moyenne de 66,7 – seulement 0,6 COMET derrière malgré une taille moins de moitié, un résultat d'efficacité solide pour la TA africaine. Les deux références M2M100 sont encore plus à la traîne (62,6 / 62,1), confirmant que le pré-entraînement massivement multilingue de NLLB fait le gros du travail. Parmi les sept LLMs ouverts (par paire LoRA r=64), Tiny-Aya-Global mène à 64,9 de moyenne, mais son avance est suspecte : en cible→anglais, son COMET est inhabituellement élevé tandis que son chrF est bien inférieur aux LLMs ouverts comparables. Cela indique une sortie potentiellement fluide mais hors cible que COMET récompense, alors que chrF ne le fait pas (tableau 12 en annexe). Nous considérons donc Gemma2-9B (57,9 de moyenne) comme la meilleure référence ouverte au comportement le plus fiable pour le reste de l'article. L'annexe D rapporte une ablation de rang LoRA (r=4 vs r=64, six LLM ouverts) et une ablation de portée d'entraînement bilingue vs. multilingue à travers les familles NLLB, Llama et Gemma.

p06-01.png

Tableau 3 : LLMs ouverts vs. fermés en apprentissage en contexte au niveau de la phrase (COMET), toutes les lignes dans la configuration uniforme template5, 10-shot (voir Tableau 13 en Annexe pour l'ablation template/shot qui a sélectionné cette configuration). Le meilleur score ouvert dans le bloc zero-shot est le maximum par cellule parmi les sept LLMs ouverts du Tableau 2. AfriqueLlama-8B, AfriqueQwen-8B et TranslateGemma-12B dégénèrent avec cette invite (visible par COMET ≫ ChrF dans leurs lignes) ; voir Tableau 12 en Annexe pour leur référence avec invite classique. Gras : meilleure performance entre zero-shot et ICL ; italique : meilleure performance au sein du groupe de modèles ouverts ou fermés. Note sur le chrF en yorùbá : les marques de ton pénalisent le chrF de manière disproportionnée, car l'absence d'un seul diacritique peut supprimer la plupart des correspondances de n-grammes de caractères pour un mot, même lorsque la traduction elle-même est correcte. Lisez les chiffres chrF en yorùbá en les associant à COMET (Section C.2).

Asymétrie directionnelle. Pour les modèles seq2seq comme pour les LLM, cible→anglais surpasse systématiquement anglais→cible, avec un écart moyen de 1 à 3 COMET pour les modèles les plus performants et des marges bien plus larges pour les LLM ouverts plus faibles. Cela reflète à la fois les représentations plus fortes de l'anglais par les modèles et la difficulté inhérente de générer des langues cibles africaines morphologiquement complexes, et est cohérent dans nos configurations zero-shot, ICL et ajustées.

Transfert africain↔africain. Le modèle NLLB-1.3B zero-shot traduit entre nos langues africaines sans pivot en anglais (Figure 6 en Annexe). Les meilleurs résultats se situent dans les cibles bantoues sotho du nord, luganda et isiZulu, quelle que soit la source (zul→nso 66.7 COMET, hau→nso 65.0, nso→lug 63.0) ; le yorùbá est uniformément le plus faible à la fois comme source et comme cible. La communication pan-africaine au sein de la famille bantoue n'a donc pas besoin de passer par l'anglais.

## 5.2 Invite de LLM en zero-shot et few-shot

Le tableau 3 présente les onze LLM sous notre configuration ICL partagée (gabarit 5, 10 exemples, T = 0). GPT et Gemini (GPT-5.4 et Gemini-3.1-Flash-Lite) mènent la moyenne ICL au niveau des phrases à 68,3 et 68,0, avec GPT-4o à 65,4 et Gemini-1.5-Flash à 65,9. L'écart restant entre plusieurs LLM ouverts et les principaux modèles fermés semble faible dans la colonne COMET, mais est en partie trompeur: trois LLM ouverts, AfriqueLlama-8B, AfriqueQwen-8B et TranslateGemma-12B, dégénèrent à cette invite, avec COMET ≫ chrF dans le tableau 12 de l'annexe, indiquant également une sortie fluide mais hors cible que COMET tolère et que chrF pénalise. Les deux modèles ouverts non dégénérés à cette invite, Llama3-8B et Gemma2-9B-IT, se rapprochent à quelques COMET de GPT-4o et Gemini-1.5-Flash et les battent sur plusieurs paires cible→anglais. De manière cruciale, chaque LLM ouvert est dominé par NLLB-1.3B ajusté finement (tableau 2 ; répartition par domaine dans la figure 5 en annexe), donc l'invite n'est pas un substitut à l'ajustement fin lorsque des données spécifiques au domaine sont disponibles.

Pour les LLM ouverts, la quasi-totalité du gain entre les versions sans gabarit et avec gabarit est attribuable au gabarit d'invite plutôt qu'au nombre d'exemples (section E) ; pour les trois modèles dégénérés ci-dessus, le même changement de gabarit entraîne un ∆ chrF fortement négatif, invisible pour COMET. Sur les modèles fermés, ni la stratégie de récupération (sémantique ou aléatoire) ni la température de décodage (T = 0 ou T = 0,6) n'ont beaucoup d'importance dans la configuration adoptée : le choix du gabarit d'invite domine dans les deux cas (annexe E.4 et figures 3 et 4 de l'annexe).

## 5.3 Transfert de données inter-domaines

Le tableau 4 évalue si les données hors domaine en langue africaine (MAFAND-MT, principalement des nouvelles) peuvent remplacer ou augmenter AfriScience-MT pour la traduction scientifique sur les quatre paires soutenues par MAFAND. L'entraînement de NLLB-1.3B sur AfriScience-MT seul surpasse l'entraînement sur MAFAND-MT seul de 5–10 COMET en moyenne dans les deux sens, avec un écart substantiel de 7.1 COMET (62.8 vs. 55.7) pour l'anglais→hausa. La combinaison des deux corpus (+MF) n'aide pas sur COMET et nuit légèrement au score AS-MT-seul sur certaines paires : le signal en domaine est suffisamment fort pour que le mélange de données du domaine de l'actualité le dilue plutôt que de l'augmenter. chrF raconte une histoire plus mitigée. Sur sept des huit paires, l'ajout de MAFAND-MT égalise ou dépasse légèrement AS-MT (gain maximal de 1.1 chrF sur eng→hau), tandis que COMET favorise systématiquement AS-MT de 3–10 points. Nous traitons cela comme un cas où un petit gain de chevauchement de caractères à partir d'un corpus plus large ne se traduit pas en un gain sémantique, et nous nous référons à la métrique sémantique. Cela fournit la preuve la plus claire dans l'article qu'AfriScience-MT ne peut pas être remplacé par un corpus d'actualités génériques.

À volume d'entraînement constant, l'équilibrage des poids d'échantillonnage dans AfriScience-MT n'aide pas : la distribution naturelle surpasse l'échantillonnage uniforme (τ=∞) jusqu'à 8,3 chrF sur Anglais→Hausa, les domaines riches en données étant pénalisés et seuls les plus petits étant aidés (Tableau 14 et Figure 7 en Annexe ; ablation complète en Annexe D.3).

## 5.4 Performance au niveau du document

Le tableau 5 présente le COMET au niveau du document pour les onze LLM à la fois en zero-shot et en ICL à 1-shot. GPT et Gemini mènent la moyenne au niveau du document, les deux atteignant 48,3 COMET, avec le meilleur LLM ouvert (TranslateGemma-12B) à 44,0 et AfriqueLlama-8B à 42,0. GPT-4o et Gemini-1.5-Flash se situent à 32–35, en dessous de TranslateGemma-12B et AfriqueLlama-8B dans les deux directions et pour les deux nombres d'exemples. La répartition selon les deux juges en fonction de l'exactitude, de la fluidité et des erreurs lexicales/grammaticales, ainsi que les distributions des types d'erreurs par direction, se trouvent dans la figure 8 (voir l'annexe F). Notamment, le meilleur modèle à poids ouverts (TranslateGemma-12B) se situe à 4,3 COMET de GPT-5.4 et Gemini-3.1-Flash-Lite et bien au-dessus des anciens GPT-4o et Gemini-1.5-Flash, montrant qu'une traduction scientifique de documents compétitive est atteignable avec un modèle entièrement auto-hébergé.

p07-01.png

Tableau 4 : Transfert interdomaine pour NLLB-1.3B affiné sur AfriScience-MT (AS-MT), MAFAND-MT (MF), ou leur union (+MF) ; COMET et ChrF sur les quatre paires de langues supportées par MAFAND dans les deux sens. Note sur le chrF du Yorùbá : les marques de ton pénalisent de manière disproportionnée le chrF, puisque l'absence d'un seul diacritique peut éliminer la plupart des correspondances de n-grammes de caractères pour un mot même lorsque la traduction elle-même est correcte. Lisez les chiffres chrF du Yorùbá en parallèle avec COMET (Section C.2).

## 5.5 Couverture terminologique

COMET rapporte une adéquation globale, mais ne dit pas si les termes spécialisés sont effectivement présents dans le résultat. La section 6 identifie la mauvaise traduction des termes spécialisés comme l'échec dominant au niveau du document, et nous l'examinons au niveau de la phrase en utilisant les glossaires publiés : pour chaque phrase source de la partition de test dont le côté anglais contient une entrée de glossaire (correspondance de mot entier), nous vérifions si le terme cible aligné apparaît dans la sortie du modèle. Les traducteurs utilisaient fréquemment des formes fléchies ou des formes quasi-synonymes plutôt que l'entrée canonique du dictionnaire, donc la forme canonique n'apparaît que dans 42,0 % des références éligibles au total ; nous rapportons donc un taux de réussite brut (sur toutes les occurrences sources éligibles) et un taux de réussite conditionnel à la référence restreint aux phrases où la référence elle-même utilise la forme canonique. Le tableau complet par système, par langue se trouve à l'annexe C.4.

L'ajustement fin sur AfriScience-MT augmente la couverture terminologique de NLLB-1.3B de 9,8 points bruts et de 17,2 points conditionnels à la référence (23,7→33,5 bruts ; 49,0→66,2 conditionnels à la référence) : le gain d'ajustement fin visible dans le tableau 2 se situe précisément sur l'axe de la terminologie. GPT-5.4 (80,8 % brut / 95,3 % conditionnel à la référence) et Gemini-3.1-Flash-Lite (74,2 % / 94,0 %) sur-produisent la forme canonique du dictionnaire par rapport aux traductions professionnelles, tandis que le NLLB ajusté suit le registre du traducteur (33,5 % brut contre le taux de référence de 42,0 %). GPT-4o (23,1 % / 46,4 %) ne fait pas mieux que NLLB zero-shot (23,7 % / 49,0 %) sur l'un ou l'autre taux, reflétant l'écart entre les modèles fermés anciens et récents déjà visible au niveau du document. Le yorùbá est le plus difficile dans tous les systèmes, ce qui est cohérent avec l'effet des diacritiques de ton sur les métriques au niveau des caractères noté dans les tableaux 2 à 5.

p08-01.png

Tableau 5 : Apprentissage en contexte zero-shot vs. 1-shot au niveau du document (COMET). Deux grands groupes, chacun avec des modèles LLM fermés et ouverts. En gras : meilleure performance par langue dans les configurations Zero-shot et 1-shot ; en italique : meilleure performance par configuration (fermée ou ouverte). Note sur le chrF du Yorùbá : les marques de ton pénalisent le chrF de manière disproportionnée, car une seule diacritique manquante peut éliminer la plupart des correspondances de n-grammes de caractères pour un mot même lorsque la traduction elle-même est correcte. Consultez les chiffres chrF du Yorùbá avec COMET (Section C.2).

## 6 Discussion

Parmi les modèles que nous pouvons régler finement, les données de domaine l'emportent sur la taille. Parmi les modèles que nous pouvons régler finement, un encodeur-décodeur de 1,3 milliard de paramètres entraîné sur AfriScience-MT est plus performant que tous les LLM ouverts réglés finement de l'article et se situe à moins de 1 COMET de GPT-5.4 et Gemini-3.1-Flash-Lite au niveau de la phrase (Tableaux 2 et 3), malgré une taille bien inférieure. La traduction scientifique repose sur la terminologie, le registre et la structure rhétorique que le pré-entraînement général sous-représente, et une petite quantité de données parallèles spécifiques au domaine fournit directement ces éléments. La diversité n'est pas un substitut dans ce régime : l'ajout de nouvelles générales par le biais de MAFAND ne permet pas d'améliorer les résultats, et l'aplatissement de la distribution naturelle des domaines nuit activement (Tableaux 4 et 14 en Annexe). Les modèles fermés avec une exposition au pré-entraînement non divulguée conservent une avance de 0,7 à 1,0 COMET au niveau de la phrase et une avance de 4,3 COMET au niveau du document ; l'argument en faveur d'un NLLB-1.3B auto-hébergé est qu'il se rapproche suffisamment pour rendre viable le déploiement africain sur site (Section G).

Le bon outil dépend de la granularité Les résultats au niveau de la phrase et du document indiquent différents choix. Pour la traduction scientifique au niveau de la phrase, le modèle seq2seq affiné est l'option ouverte la plus forte et est compétitif avec GPT et Gemini, surpassant leurs anciennes versions. En revanche, l'écart entre les modèles ouverts et fermés se réduit au niveau du document, avec TranslateGemma-12B et AfriqueLlama-8B dépassant les anciennes versions de GPT-4o et Gemini-1.5-Flash (Tableau 5). Deux mécanismes expliquent vraisemblablement le changement : (i) une source longue fournit suffisamment de signal en contexte pour que la compétence générale polyvalente ait moins d'importance lorsque l'entrée porte son propre contexte, et (ii) le gabarit d'invite porte la majeure partie du gain des LLM ouverts au niveau de la phrase mais a peu de marge de progression à l'échelle du document, où les modèles fermés produisent des performances plates à travers les gabarits (Tableau 17 en Annexe). La sélection du modèle devrait donc être guidée par la granularité plutôt que par un seul meilleur système.

Une leçon d'évaluation Nos principaux résultats ont résisté au choix des métriques, mais ce n'était pas automatique. SSA-COMET, comme les autres métriques apprises, peut récompenser des textes qui sont fluides mais hors cible : trois modèles ouverts ont produit un COMET élevé au gabarit d'invite tandis que leur chrF s'effondre (Tableau 12 en Annexe), et un point de contrôle multilingue de NLLB montre que COMET et chrF ne sont pas d'accord sur les langues les plus difficiles (Figure 2 en Annexe). Rapporter une métrique de surface en plus de la métrique sémantique a transformé ces échecs en un signal visible (un grand écart COMET–chrF) plutôt qu'en une inflation silencieuse des scores. Nous traitons donc les deux métriques comme complémentaires par conception et recommandons l'association pour l'évaluation de la TA à faible ressource, où les références sont rares et la dégénérescence facile à manquer.

La terminologie est le mode d'échec dominant dans les deux sens et pour les quatre modèles fermés, le contenu mal traduit (Mauvaise Traduction) représente 77 à 80 % des erreurs d'exactitude au niveau du document signalées par nos juges, bien au-delà des omissions (13 à 17 %) et des ajouts hallucinés (5 à 7 % ; Figure 8 en Annexe). Pour un texte scientifique, une mauvaise traduction est le plus souvent un terme spécialisé rendu avec un équivalent générique ou incorrect. Les erreurs lexicales restent un type d'erreur substantiel et persistant même pour les modèles plus récents (Tableau 18 en Annexe). C'est précisément l'écart que nos glossaires bilingues co-développés visent à combler (Tableau 1), qui sont les plus importants pour le Yorùbá (587 entrées). Obtenir la terminologie spécialisée correcte, plutôt que d'éviter les omissions ou les hallucinations, est donc ce qui crée le plus une traduction scientifique solide dans ces langues.

## 7 Conclusion

Nous avons présenté AfriScience-MT, un corpus parallèle de traduction scientifique couvrant six langues africaines dans 11 domaines scientifiques, comprenant 230 articles et 7 605 phrases parallèles co-développées avec des communicateurs scientifiques et des traducteurs professionnels. En parallèle du corpus, nous publierons les glossaires bilingues construits lors de la traduction ainsi que l'ensemble complet des prédictions, des évaluations et des poids d'adaptateur entraînés.

Notre principal résultat empirique est qu'un modèle NLLB-1.3B ajusté atteint une moyenne de 67,3 SSA-COMET sur les 12 paires directionnelles, surpassant GPT-4o (65,4) et Gemini-1.5-Flash (65,9) ainsi que tous les LLM à poids ouverts ajustés au niveau de la phrase (tableaux 2 et 3). GPT et Gemini (GPT-5.4, Gemini-3.1-Flash-Lite) le surpassent légèrement, de 0,7 à 1,0 COMET (68,3 et 68,0). L'avantage de l'ajustement fin bilingue s'applique aux familles seq2seq et Gemma LoRA ; Llama-3.1-8B-Instruct LoRA est l'exception où l'entraînement bilingue et multilingue sont à égalité. Au niveau du document, GPT et Gemini sont en tête avec une moyenne de 48,3 COMET, devant le meilleur LLM à poids ouverts (TranslateGemma-12B à 44,0) ainsi que GPT-4o et Gemini-1.5-Flash (32–35). Les données spécifiques au domaine sont essentielles : l'utilisation de MAFAND-MT de domaine général entraîne une sous-performance de 5 à 10 COMET, et l'équilibrage forcé du domaine nuit plus qu'il n'aide. L'asymétrie directionnelle favorisant cible→anglais par rapport à anglais→cible persiste à travers les configurations. Nous discutons des implications en matière d'accessibilité dans l'Appendice G.

Nous fournissons un modèle reproductible pour la décolonisation de la science en Afrique en démontrant que la traduction scientifique de haute qualité vers les langues africaines est réalisable avec des ressources modestes et ouvertes. Notre jeu de données open source, nos glossaires et nos modèles entraînés permettent aux chercheurs, aux éducateurs et aux décideurs d'élargir l'accès aux connaissances scientifiques dans les langues africaines autochtones. Les travaux futurs viseront à (i) étendre la traduction à des textes complets plutôt qu'à des résumés rédigés par des experts, (ii) développer des modèles sensibles à la morphologie pour combler l'écart persistant entre l'anglais et la langue cible, (iii) établir une normalisation de la terminologie panafricaine avec l'apport de la communauté, et (iv) étendre la couverture à des langues et domaines scientifiques supplémentaires.

## Remerciements

Idris Abdulmumin reconnaît le soutien de la chaire ABSA UP en science des données. David Adelani reconnaît le soutien du Conseil de recherches en sciences naturelles et en génie (CRSNG) du Canada, d'IVADO et du Fonds d'excellence en recherche Apogée Canada, ainsi qu'en partie par le programme AI2050 de Schmidt Sciences. Vukosi Marivate remercie le laboratoire Data Science for Social Impact (DSFSI), soutenu par la Chaire ABSA en science des données et l'Institut africain des sciences des données et de l'IA (AfriDSAI). Vukosi Marivate a bénéficié du soutien du programme AI4D Afrique (Laboratoire des langues africaines), financé par le Centre de recherches pour le développement international (CRDI) du Canada et le Foreign, Commonwealth & Development Office (FCDO) du Royaume-Uni.

## Limites

AfriScience-MT couvre six langues africaines parlées par environ 200 millions de personnes, mais exclut la grande majorité des plus de 2 000 langues parlées sur le continent. Les 11 domaines scientifiques couvrent les intérêts de nos traducteurs partenaires existants plutôt qu'un échantillon représentatif de la production scientifique africaine; la chimie (N = 46 phrases de test), le savoir autochtone (N = 92) et l'ingénierie (N = 93) sont sous-représentés par rapport à la santé (N = 2 605). Les résultats peuvent ne pas se généraliser à d'autres langues, à des domaines sous-représentés ou à des régimes de ressources où le signal spécifique au domaine est plus faible que le nôtre.

Évaluation Nous nous appuyons sur SSA-COMET, chrF, et deux juges LLM (GPT-5.5 et Gemini-3.1-Flash-Lite) plutôt que sur une évaluation humaine MQM systématique par des experts bilingues du domaine. Trois facteurs limitent le risque que cela introduit. Premièrement, SSA-COMET est affiné sur des jugements humains de qualité TA pour les langues africaines d'Afrique subsaharienne et est la métrique apprise la plus forte rapportée pour elles, et nous l'associons à chrF précisément pour exposer les échecs fluides-mais-hors-cible qu'une métrique sémantique peut récompenser (Tableau 12 en Annexe). Deuxièmement, nos classements principaux tiennent sous les deux mesures, donc ils ne sont pas des artefacts de mesure. Troisièmement, le corpus lui-même a été produit et vérifié par des traducteurs professionnels avec une relecture par un traducteur principal pour chaque langue, de sorte que le contrôle de la qualité humaine réside dans les données, même là où il est absent de la notation du système. De plus, nous faisons état d'un accord entre les juges (tableau 19 de l'annexe) et traitons le nombre d'erreurs absolues comme dépendant du juge. L'évaluation systématique par des experts des résultats du système reste une tâche future.

Nous comparons un ensemble fixe de familles M2M100, NLLB et LLM à poids ouvert et n'étudions pas la traduction augmentée par récupération, la post-édition ou l'incitation par chaîne de pensée; notre balayage LoRA couvre les rangs 4, 8, 16, 32, 64 128 mais fixe les choix d'adaptateur restants (r, 4-bit NF4, un ensemble de modules cibles). Ces choix maintiennent la comparaison contrôlée et appariée entre les systèmes, ce qui est ce que nos affirmations exigent : nos conclusions concernent les données et le contexte de déploiement – les données dans le domaine sont décisives, et le meilleur système dépend de la granularité – pas d'une recette d'ajustement fin spécifique, et le balayage des rangs couvre déjà l'axe principal de la capacité. Une ingénierie par système plus solide augmenterait probablement les scores absolus, mais elle est orthogonale à ces conclusions.

Couverture des modèles fermés Nos références fermées sont deux familles à deux générations chacune (GPT-4o, GPT-5.4 ; Gemini-1.5-Flash, Gemini-3.1-Flash-Lite) ; nous n'avons pas évalué d'autres systèmes propriétaires ou des niveaux de capacité supérieurs. Nous n'affirmons donc pas que ce sont les LLMs les plus performants disponibles ; toutes les comparaisons sont limitées aux modèles nommés. Puisque notre résultat central est qu'un petit modèle affiné est compétitif avec des modèles propriétaires beaucoup plus grands, une couverture plus large des modèles fermés renforcerait plutôt qu'invaliderait l'argument.

## Considérations éthiques

Ce travail s’intéresse à la décolonisation du savoir scientifique en Afrique. La traduction est un pont pragmatique mais pas un substitut au projet plus large de valorisation des langues africaines dans la recherche, de soutien aux chercheurs africains et de reconnaissance des systèmes de connaissances indigènes comme sources d'autorité scientifique. Les décisions de développement terminologique influent sur la façon dont les concepts sont compris et intégrés dans les systèmes de connaissances, et notre approche dirigée par un traducteur peut ne pas refléter les préférences de chaque communauté; nous présentons les glossaires comme des contributions aux conversations en cours plutôt que comme des normes faisant autorité.

Nos modèles entraînés sont des prototypes de recherche et ne conviennent pas à un déploiement à enjeux élevés (médical, éducatif ou juridique) sans validation supplémentaire. Les erreurs de traduction peuvent causer des dommages au patient, enseigner des concepts incorrects ou affecter les droits. Les utilisateurs devraient valider la qualité avec des locuteurs natifs avant le déploiement et engager les communautés linguistiques africaines en tant que partenaires, et non en tant que sources de données.

Les traducteurs professionnels ont été équitablement rémunérés. Les conditions de rémunération ont été discutées de manière transparente et mutuellement convenues après que les traducteurs aient été informés de la nature et de l'utilisation prévue du travail. Nous reconnaissons que cette indemnité est un paiement ponctuel et non un avantage continu. AfriScience-MT sera publié ouvertement; l'ouverture comporte des risques d'exploitation commerciale, de redéploiement de faible qualité et de surveillance. Les utilisateurs sont encouragés à respecter les préférences de la communauté, à reconnaître le travail des traducteurs et à explorer le partage équitable des avantages dans les travaux futurs. L'entraînement de plus de 100 modèles pour cet article a consommé des ressources informatiques considérables avec un coût environnemental associé.

Utilisation d'assistants IA Nous avons utilisé un assistant de grand modèle de langage pour les vérifications de grammaire et les scripts de traçage. Toutes les affirmations scientifiques, les expériences et les analyses sont propres aux auteurs.

## Notes

1 https://huggingface.co/datasets/masakhane/afriscience_mt

2 AfricArxiv (https://africarxiv.ubuntunet.net); Lens.org (https://www.lens.org); Zenodo (https://zenodo.org)

3 https://github.com/facebookresearch/fairseq/tree/main/examples/multilingual

4 Cette erreur a également été signalée par d'autres utilisateurs sur les forums de Hugging Face : https://discuss.huggingface.co/t/inconsistent-bleu-score-between-test-metrics-test-bleu-and-written-to-file-test-metric-predictions/6352

## Références

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022b. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 773–800, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Farhad Akhbardeh, Arkady Arkhangorodsky, Magdalena Biesialska, Ondřej Bojar, Rajen Chatterjee, Vishrav Chaudhary, Marta R. Costa-jussa, Cristina España-Bonet, Angela Fan, Christian Federmann, Markus Freitag, Yvette Graham, Roman Grundkiewicz, Barry Haddow, Leonie Harter, Kenneth Heafield, Christopher Homan, Matthias Huck, Kwabena Amponsah-Kaakyire, Jungo Kasai, Daniel Khashabi, Kevin Knight, Tom Kocmi, Philipp Koehn, Nicholas Lourie, Christof Monz, Makoto Morishita, Masaaki Nagata, Ajay Nagesh, Toshiaki Nakazawa, Matteo Negri, Santanu Pal, Allahsera Auguste Tapo, Marco Turchi, Valentin Vydrin, and Marcos Zampieri. 2021. Findings of the 2021 conference on machine translation (WMT21). In Proceedings of the Sixth Conference on Machine Translation, pages 1–88, Online. Association for Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Ayo Bamgbose. 2000. Language and Exclusion: The Consequences of Language Policies in Africa. LIT Verlag Münster.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, Texas.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024. Toucan: Many-to-many translation for 150 African language pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. J. Mach. Learn. Res., 22(1).

Google Translate Research Team, Mara Finkelstein, Isaac Caswell, Tobias Domhan, Jan-Thorsten Peter, Juraj Juraska, Parker Riley, Daniel Deutsch, Cole Dilanni, Colin Cherry, Eleftheria Briakou, Elizabeth Nielsen, Jiaming Luo, Sweta Agrawal, Wenda Xu, Erin Kats, Stephane Jaskiewicz, Markus Freitag, and David Vilar. 2026. TranslateGemma Technical Report.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, et al. 2024. The llama 3 herd of models.

Tom Kocmi, Christian Federmann, Roman Grundkiewicz, Marcin Junczys-Dowmunt, Hitokazu Matsushita, and Arul Menezes. 2021. To ship or not to ship: An extensive evaluation of automatic metrics for machine translation. In Proceedings of the Sixth Conference on Machine Translation, pages 478–494, Online. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Ali Al'Amin Mazrui, Alamin M Mazrui, and Alamin Mazrui. 1998. The Power of Babel: language and governance in the African experience. University of Chicago Press.

Arvind Neelakantan, Tao Xu, Raul Puri, Alec Radford, Jesse Michael Han, Jerry Tworek, Qiming Yuan, Nikolas Tezak, Jong Wook Kim, Chris Hallacy, Johannes Heidecke, Pranav Shyam, Boris Power, Tyna Eloundou Nekoul, Girish Sastry, Gretchen Krueger, David Schnurr, Felipe Petroski Such, Kenny Hsu, Madeleine Thompson, Tabarak Khan, Toki Sherbakov, Joanne Jang, Peter Welinder, and Lilian Weng. 2022. Text and code embeddings by contrastive pre-training.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

OpenAI, :, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, Alex Paino, Alex Renzin, Alex Tachard Passos, Alexander Kirillov, Alexi Christakis, Alexis Conneau, Ali Kamali, Allan Jabri, Allison Moyer, Allison Tam, Amadou Crookes, Amin Tootoochian, Amin Tootoonchian, Ananya Kumar, Andrea Vallone, Andrej Karpathy, Andrew Braunstein, Andrew Cann, et al. 2024. Gpt-4o system card.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Kwesi Kwaa Prah. 2018. The challenge of language in post-apartheid south africa. Retrieved July, 19:2023.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, Phil Blunsom, Nick Frosst, Joelle Pineau, Beyza Ermis, Ahmet Üstün, Julia Kreutzer, and Marzieh Fadaee. 2026. Tiny aya: Bridging scale and multilingual depth.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, Akshay Nathan, Alan Luo, Alec Helyar, Aleksander Madry, Aleksandr Efremov, Aleksandra Spyra, Alex Baker-Whitcomb, Alex Beutel, Alex Karpenko, Alex Makelov, Alex Neitz, Alex Wei, Alexandra Barr, Alexandre Kirchmeyer, Alexey Ivanov, Alexi Christakis, Alistair Gillespie, Allison Tam, Ally Bennett, Alvin Wan, Alyssa Huang, Amy McDonald Sandjideh, et al. 2026. Openai gpt-5 system card.

Yirong Sun, Dawei Zhu, Yanjun Chen, Erjia Xiao, Xinghao Chen, and Xiaoyu Shen. 2025. Fine-grained and multi-dimensional metrics for document-level machine translation.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2021. Multilingual translation from denoising pre-training. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3450–3466, Online. Association for Computational Linguistics.

Gemini Team, Petko Georgiev, Ving Ian Lei, Ryan Burnell, Libin Bai, Anmol Gulati, Garrett Tanzer, Damien Vincent, Zhufeng Pan, Shibo Wang, et al. 2024a. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. arXiv preprint arXiv:2403.05530.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, et al. 2024b. Gemma 2: Improving open language models at a practical size. arXiv preprint arXiv:2408.00118.

The Gemini Team. 2026. Gemini 3.1 flash-lite: Built for intelligence at scale.

Ngũgĩ wa Thiong'o. 1986. Decolonising the Mind: The Politics of Language in African Literature. Heinemann, Portsmouth, NH. Discusses how colonial languages dominate institutional frameworks and academic templates.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages.

## A Traitement des données

## A.1 Nettoyage des traductions

Nous avons appliqué une procédure rigoureuse de nettoyage de données pour assurer la qualité de traduction. Tout d'abord, nous avons supprimé les phrases non traduites: les cas où le texte anglais apparaissait inchangé dans les colonnes de la langue cible ou vice versa (généralement des noms de section tels que Abstract ou Introduction). Deuxièmement, nous avons filtré les phrases d'un seul mot, qui étaient souvent des en-têtes de section (par exemple, "Titre", "Abstract", "Introduction") qui fournissaient peu ou pas de signal d'entraînement utile, même lorsqu'elles étaient traduites. Pour la traduction au niveau des phrases, nous avons dédupliqué les phrases en anglais tout en conservant leur première occurrence et les traductions correspondantes dans toutes les langues cibles pour empêcher le modèle de mémoriser le contenu répété. Au niveau du document, nous avons conservé ces répétitions pour préserver le flux naturel et la cohérence de la structure du document.

## A.2 Normalisation du glossaire

Les glossaires de terminologie scientifique ont subi un prétraitement afin de faciliter l'appariement cohérent de la terminologie pendant la traduction. Nous avons supprimé les espaces superflus et converti toutes les entrées en minuscules, permettant une correspondance insensible à la casse entre les termes du glossaire et leurs occurrences dans les textes traduits. Cette normalisation s'est avérée essentielle pour identifier et évaluer avec précision l'utilisation de la terminologie scientifique entre les langues.

## A.3 Partitions des données

Tous les modèles ont utilisé des répartitions 80/10/10 identiques pour l'entraînement, la validation et les ensembles de tests. De manière critique, le fractionnement a été effectué au niveau du domaine plutôt que de manière aléatoire: nous avons alloué des articles complets (avec toutes leurs phrases) à chaque division tout en veillant à ce que chaque division contienne au moins un document de chacun des 11 domaines scientifiques. Cette approche stratifiée par domaine maintient la diversité des domaines à travers les divisions et empêche le surapprentissage spécifique au domaine, permettant une évaluation robuste de la généralisation inter-domaines. Le tableau 1 fournit des statistiques détaillées pour chaque division, montrant le nombre de phrases et de documents par domaine.

## B Détails d'ajustement

## B.1 Modèle multilingue de la NLLB

Nous avons affiné le modèle NLLB-200-distilled-600M en utilisant Fairseq avec un entraînement multilingue sur toutes les 12 directions de paires de langues simultanément (eng→xxx et xxx→eng). Le modèle a été initialisé à partir d'un point de contrôle pré-entraîné (facebook/nllb-200-distilled-600M) et ajusté finement en utilisant la configuration par défaut fournie dans Tang et al. (2021). La configuration par défaut utilise un échantillonnage de température (τ = 1.5), des tokens de langue de l'encodeur côté source avec des tokens de langue du décodeur, un lissage de labels (0.2), un optimiseur Adam (β<sub>1</sub> = 0.9, β<sub>2</sub> = 0.98, ϵ = 1e−06), un planning de taux d'apprentissage de racine carrée inverse avec un LR initial de 3e−05, 2 500 mises à jour d'échauffement, un maximum de 40 000 mises à jour, un dropout (0.3), un dropout d'attention (0.1), un poids de décroissance (0.0), un nombre maximal de tokens par lot (1 024), et une accumulation de gradients (update-freq=2). Nous avons enregistré les points de contrôle toutes les 5 000 mises à jour, en conservant les 10 derniers points de contrôle, et utilisé la graine 222 pour la reproductibilité. L'entraînement a employé une normalisation de couche de l'encodeur et du décodeur avant les sous-couches avec une normalisation de couche de plongement.

## B.2 Modèles bilingues M2M100 et NLLB

Nous avons affiné les modèles M2M100 (418M et 1.2B) et NLLB (600M et 1.3B) en utilisant la bibliothèque Hugging Face Transformers avec le script de réglage fin fourni dans Adelani et al (2022a), en utilisant la configuration par défaut. Nous avons maintenu des hyperparamètres cohérents entre les modèles : taille de lot par appareil (16), étapes d'accumulation de gradient (2), taux d'apprentissage (5e−05), 10 époques d'entraînement avec arrêt anticipé (patience=3), optimiseur AdamW, planificateur de taux d'apprentissage linéaire avec 500 étapes d'échauffement, et évaluation à chaque époque. Les modèles ont utilisé un entraînement en précision mixte fp16 et ont été sauvegardés en fonction de la meilleure perte de validation.

## B.3 LLM open-source

En plus des modèles ajustés avec rang r=64, nous entraînons également r=4 pour l'ablation de rang dans le Tableau 15. LoRA cible les projections standard q,k,v,o et gate,up,down. L'entraînement utilise une longueur de séquence maximale de 2048, une taille de lot de 4 par appareil, une accumulation de gradients de 4, AdamW 8 bits, une planification linéaire avec 5 étapes d'échauffement, un taux d'apprentissage de 2×10<sup>−4</sup>, une décroissance de poids de 0,01, un maximum de 10 époques avec un arrêt anticipé de patience-2, bf16 (repli fp16), graine 3407. Les modèles ajustés par instructions utilisent leur gabarit de chat natif et nous limitons la perte au segment de l'assistant.

## C Évaluation

Tous les modèles ont été évalués à l'aide d'un script d'évaluation externe unifié plutôt qu'en s'appuyant sur les métriques d'évaluation intégrées des cadres d'entraînement. Au cours des expériences préliminaires, nous avons observé des écarts systématiques entre les évaluations des cadres d'entraînement et les implémentations métriques normalisées, en particulier dans Adelani et al. (2022a). Ces incohérences pourraient fausser la qualité de traduction et rendre les comparaisons inter-modèles peu fiables. En dissociant l'évaluation de l'entraînement, nous avons garanti des métriques cohérentes et comparables dans toutes les conditions expérimentales.

## C.1 Génération de la traduction

Modèles seq2seq finement ajustés Après la fin de l'entraînement, nous avons généré des prédictions pour tous les ensembles de test en utilisant le meilleur point de contrôle de chaque modèle (sélectionné par la perte de validation). Les prédictions ont été décodées en utilisant la recherche par faisceaux avec une taille de faisceau de 5 et une longueur maximale de 200 jetons.

LLMs ajustés Pour les LLMs ajustés à poids ouverts, nous avons utilisé vLLM avec un décodage glouton, un maximum de 512 nouveaux tokens, une pénalité de répétition de 1,08 et les tokens d'arrêt du gabarit de chat du modèle. Nous avons ajouté la pénalité de répétition et les tokens d'arrêt explicites après la dégénérescence de Tiny-Aya-Global.

LLMs zero-shot et few-shot Pour les modèles fermés (GPT-4o, Gemini-1.5-Flash, GPT-5.4, Gemini-3.1-Flash-Lite), nous avons accédé aux APIs avec la température réglée à 0 pour des sorties déterministes et le nombre maximal de tokens fixé à 512. Pour les sept LLM à poids ouvert (Llama3-8B, Gemma2-9B-IT, AfriqueLlama-8B, AfriqueQwen-8B, Tiny-Aya-Earth, Tiny-Aya-Global, TranslateGemma-12B), nous avons utilisé un décodage gourmand avec une température de 0 et une longueur de génération maximale de 512 jetons. Les exemples few-shot (lorsqu'applicables) ont été sélectionnés dans l'ensemble d'entraînement soit de manière aléatoire, soit en utilisant une recherche de similarité sémantique basée sur les plongements OpenAI (Neelakantan et al., 2022). Tous les exemples ont été formatés de manière cohérente entre les modèles en utilisant les gabarits d'invite décrits dans les Gabarits 1 et 2.

Traduction au niveau du document Pour les expériences au niveau du document, nous avons augmenté la longueur de génération maximale à 1024 tokens pour les LLMs afin d'accueillir des traductions plus longues. Les modèles Seq2seq maintiennent la recherche par faisceau avec une taille de faisceau de 5.

Contrôles de décodage et inspection manuelle Toutes les exécutions d'inférence des LLM ajustés finement utilisent un décodage glouton avec les tokens de fin de tour du gabarit de discussion du modèle comme conditions d'arrêt explicites et une légère pénalité de répétition (1.08). Nous avons adopté ces contrôles après qu'une vérification ponctuelle de routine a détecté un adaptateur (Tiny-Aya-Global) produisant des sorties à phrases dupliquées (<sent>.<sent>) sur les six paires vers l'anglais. La duplication a réduit de moitié COMET tout en laissant chrF essentiellement stable : sur lug→eng, par exemple, COMET est passé de 63,9 à 21,9, mais chrF n'est passé que de 47,0 à 44,9. Le chevauchement de n-grammes survit à la duplication, donc une métrique de forme de surface n'a pas signalé l'échec. La leçon est plus large qu'un seul bug: nous recommandons d'associer des métriques scalaires à un aperçu manuel rapide d'un échantillon de générations et de traiter les grands écarts intermétriques (COMET vs. chrF ici) comme un signal de dégénérescence bon marché à part entière. Nous documentons le même schéma à l'inférence pour trois LLM ouverts dans le Tableau 12.

Configuration ICL Les sept LLMs ouverts et les quatre modèles fermés (GPT-4o, Gemini-1.5-Flash, et les plus récents GPT-5.4 et Gemini-3.1-Flash-Lite) sont évalués en zero-shot et ICL. Au niveau de la phrase, nous adoptons une seule configuration pour les onze LLMs – gabarit 5, 10-shot, T =0 – pour une comparaison équitable entre modèles ouverts et fermés ; nous justifions chaque composante ci-dessous. Au niveau du document, où les entrées sources sont longues, nous limitons les exemples en contexte à un seul et rapportons les performances en zero-shot et 1-shot ICL avec une invite de base à T =0 (Tableau 5) ; l'ablation du gabarit/du nombre d'exemples au niveau du document (gabarits 1–3, {0,1}-shot) se trouve dans le Tableau 17.

Nous avons exécuté l'inférence sur les LLM ouverts en utilisant vLLM (Kwon et al., 2023) avec un décodage gourmand (T = 0) et un ensemble uniforme de contrôles anti-dégénérescence - pénalité de répétition 1,08, les jetons d'arrêt natifs du modèle de chat et le traitement EOS standard - qui a supprimé les boucles de fluidité sans signification dans le pire des cas observées dans les premières exécutions sans nuire de manière mesurable aux modèles bien comportés. Nous avons sélectionné les exemplaires ICL à partir de la division d'entraînement par échantillonnage aléatoire ou par similarité sémantique sur les plongements OpenAI (Neelakantan et al., 2022) ; la référence de récupération aléatoire est la colonne 5-shot base dans le Tableau 12. Pour les modèles fermés, nous effectuons également des ablations de récupération et de température (Tableau 10). Les gabarits et un exemple d'invite 5-shot se trouvent dans les Gabarits 1, 2 et l'Exemple 1.

Justification de la configuration
Nous justifions ci-dessous les trois composantes de la configuration au niveau de la phrase.

Pourquoi le gabarit 5 : Parmi les cinq gabarits d'invite que nous avons testés, le gabarit 5 arrive à égalité ou en tête sur la majorité des paires directionnelles pour GPT-4o et Gemini-1.5-Flash (Figures 3 et 4) et se situe à moins de 0,5 COMET de chaque maximum par ligne parmi les six modèles de référence du Tableau 13 ; les gabarits 3 et 5 dominent les alternatives (écart de 1 à 3 COMET) par rapport aux gabarits 1, 2, 4, ce qui fait du gabarit 5 le meilleur et le plus fiable choix parmi les fournisseurs.

Pourquoi 10 exemples : À gabarit 5 fixe, le passage de 5 à 10 exemples rapporte au maximum 1,4 COMET (sur Llama3-8B) et au maximum 0,2 COMET pour les quatre modèles fermés ; 10→20 exemples rapporte au maximum 0,2 COMET sur n'importe quel modèle de référence, en dessous du seuil de 1-COMET que nous avons fixé pour un nombre d'exemples plus élevé.

Pourquoi T =0 : La réexécution de chaque configuration principale de modèle fermé à T =0,6 déplace la moyenne de ±0,7 COMET au maximum (Tableau 10) ; nous utilisons par défaut T =0 (greedy) pour la reproductibilité.

## C.2 Métriques

Politique de Rapportage
Nous rapportons une hiérarchie de trois métriques automatiques selon la politique suivante :

1. SSA-COMET (Li et al., 2025) est la principale métrique dans chaque tableau du corps du texte. Il s'agit de la variante de COMET adaptée aux langues africaines et c'est la seule métrique qui fonctionne au niveau sémantique pour ces langues. Les mises en évidence en gras/italique et les affirmations textuelles dans le corps suivent SSA-COMET sauf indication contraire.

2. chrF (Popović, 2015) est rapporté côte à côte avec SSA-COMET lorsque (a) le classement COMET vs. chrF diverge sur un résultat digne d'être mis en avant, ou (b) la divergence elle-même est le résultat (dégénérescence – COMET ≫ chrF). Sinon, nous omettons chrF du corps pour garder les tableaux compacts.

3. Le score BLEU est calculé pour chaque ensemble de prédictions et sera publié avec le code et les prédictions, mais il n'est pas rapporté dans l'article.

Cette politique suit les leçons tirées de la divergence des métriques sur l'expérience multilingue NLLB-600M (Figure 2, où COMET et chrF divergent sur les langues les plus difficiles) et de la dégénérescence des LLM ouverts diagnostiquée via de grands écarts COMET − chrF dans le Tableau 12.

Pourquoi SSA-COMET et chrF Les métriques apprises telles que COMET (Rei et al., 2020) corrèlent substantiellement mieux avec le jugement humain que les métriques de chevauchement de surface (Kocmi et al., 2021), mais COMET est entraîné largement sur des jugements de langues européennes et sous-performe sur les langues africaines, ce qui a motivé des variantes adaptées aux langues africaines. SSA-COMET (Li et al., 2025) est ajusté finement sur des annotations humaines de qualité de TA couvrant 14 paires de langues africaines et est la métrique apprise la plus performante rapportée pour la TA d'Afrique subsaharienne, dépassant les métriques antérieures ajustées pour l'Afrique et rivalisant avec des juges LLM beaucoup plus grands ; nous l'adoptons comme notre métrique principale au niveau sémantique. Nous conservons chrF (Popović, 2015) comme vérification de surface : le chevauchement de n-grammes de caractères est indépendant de la tokenisation et corrèle mieux que BLEU pour les langues morphologiquement riches, et une métrique de surface complète une métrique neuronale, puisque un grand écart COMET–chrF expose une génération fluide mais hors cible que COMET tolère. BLEU est calculé pour chaque ensemble de prédictions et publié avec le code, mais non rapporté, étant le moins fiable des trois ici.

Calcul Toutes les prédictions et références ont été traitées à l'aide de notre script d'évaluation standardisé, qui calcule les scores de chrF (Popović, 2015) et de SSA-COMET (Li et al., 2025). Pour l'évaluation au niveau de la phrase, nous avons calculé les métriques sur des paires de phrases individuelles. Pour l'évaluation au niveau du document, nous avons calculé les métriques sur des traductions de documents complets (phrases concaténées). Cette approche à script unique élimine les variations spécifiques à l'implémentation et garantit que les différences de performance reflètent les véritables capacités du modèle plutôt que des incohérences d'évaluation.

Configuration LLM en tant que juge Pour l'évaluation de la qualité de traduction au niveau document, nous avons également employé deux juges LLM, GPT-5.5 et Gemini-3.1-Flash-Lite, avec une température de 0 et des invites cohérentes pour tous les modèles et paires de langues, suivant la méthodologie de Sun et al. (2025) et Alabi et al. (2025). Chaque juge a évalué quatre dimensions : fluidité (1–5, plus le score est élevé, meilleur c'est), erreurs d'exactitude, fautes lexicales et fautes grammaticales (comptages, plus le score est bas, meilleur c'est). Les scores rapportés dans le Tableau 18 sont des moyennes par juge ; l'accord inter-juges est analysé dans la Section F. Les invites d'évaluation sont présentées dans les Gabarits 3–5.

## C.3 Configuration d'ablation à modèle fermé

L'ablation à modèle fermé est rapportée sur anglais→cible uniquement (tableau 10). Les quatre blocs sont construits de sorte que les nombres sans gabarit et les nombres avec gabarit ne soient jamais comparés à l'intérieur du même bloc.

Rapporté, Vanilla zero-shot de base vs. 5-shot de base à T =0. Le 5-shot de base est disponible uniquement pour GPT-5.4 et Gemini-3.1-Flash-Lite ; GPT-4o et Gemini-1.5-Flash apparaissent en zero-shot uniquement.

Rapporté, avec gabarit zero-shot vs. avec gabarit 10-shot à T =0. Le zero-shot avec gabarits est la moyenne par paire des trois gabarits 0-shot de l'article (1, 2, 4). Le 10-shot avec gabarit est la meilleure configuration de chaque modèle : gabarit 5 pour Gemini-1.5-Flash, GPT-5.4 et Gemini-3.1-Flash-Lite ; gabarit 3 pour GPT-4o.

Ablation de récupération La même exécution de 10 exemples avec gabarit que dans le bloc précédent, contrastée avec des exemples de similarité sémantique à 10 exemples à T =0.

Ablation de la température T = 0 vs. T = 0,6 aux deux configurations de gabarit comparables dans les quatre modèles fermés: zéro-shot de gabarit (moyenne des gabarits 1, 2, 4 à 0-shot) et le meilleur gabarit de 10-shot de chaque modèle. Le 0-shot avec l'invite de base à T = 0,6 est exclu pour des raisons de comparabilité.

La mise en évidence en gras marque le maximum par colonne au sein d'un bloc. Italique marque le meilleur par langue parmi les lignes d'une version de modèle (par exemple, ICL vs. zero-shot au sein de la même classe de style d'invite pour ce modèle) ; l'italique est supprimé lorsqu'une seule ligne dans le groupe du modèle a des données pour cette colonne.

## C.4 Couverture terminologique : taux de correspondance de termes brut et conditionnel à la référence

Pour chaque entrée de glossaire (e, t) par langue cible et chaque système, nous parcourons chaque phrase source de l'ensemble de test dont le côté anglais en minuscules contient e comme un mot entier, et vérifions si t apparaît n'importe où dans la prédiction en minuscules du modèle. L'appariement de mots entiers du côté source nous permet de repérer les phrases éligibles avec précision ; du côté cible, nous autorisons l'appariement de sous-chaînes pour tolérer la flexion morphologique et éviter le désaccord de système d'écriture qu'une expression régulière de délimitation de mots latins créerait pour l'amharique. Le taux de réussite brut prend toutes ces occurrences éligibles comme dénominateur, tandis que le taux de réussite conditionnel à la référence se restreint à celles où la référence professionnelle elle-même contient t (ce taux s'élève en moyenne à 42,0 % à travers les langues, car les traducteurs rendent fréquemment une entrée de glossaire via des formes fléchies ou des formes quasi synonymes plutôt que la forme canonique du dictionnaire). Le tableau 6 donne les deux taux sur Anglais→Cible pour huit systèmes tirés des tableaux 2 à 5 ; les colonnes d'effectifs comptent les paires éligibles (phrase, terme de glossaire) sous chaque dénominateur.

## D Ajustement fin : rang LoRA, bilingue vs. multilingue

## D.1 Rang LoRA

Le tableau 15 compare LoRA r = 4 contre r = 64 pour les six LLM ouverts affinés. À r=4, AfriqueLlama-8B est le modèle le plus performant sur Amharique→Anglais (67.6 COMET, le maximum de la table); son pré-entraînement africain fournit déjà un point de départ que les adaptateurs de faible rang ajustent rapidement. À r=64, Tiny-Aya-G domine 9 des 12 résultats, montrant que les adaptateurs plus grands libèrent sa capacité pour les autres langues. AfriqueQwen-8B est à la traîne des autres LLM ouverts aux deux rangs, ce qui suggère que le réglage fin de LoRA seul ne suffit pas à l'amener au même niveau sur cette tâche.

## D.2 Ajustement fin bilingue vs. multilingue

Le tableau 16 compare l'ajustement fin bilingue à l'ajustement fin multilingue pour trois familles de modèles. Pour NLLB, l'ajustement fin bilingue est plus performant que les points de contrôle multilingues NLLB-600M (courts, en phase initiale) (67,2 contre 39,8 en moyenne COMET au point de contrôle final). Pour Gemma-2-9B LoRA, le bilingue devance le multilingue d'environ 3,7 COMET ou 5 chrF au meilleur rang identique. Llama-3.1-8B est l'exception parmi les trois familles que nous avons testées: les LoRA bilingues et multilingues finissent essentiellement à égalité à environ 57 COMET dans les rangs correspondants. La ligne bilingue Llama r=64 est également une valeur aberrante dans la direction opposée – son chrF est plus élevé que les rangs voisins mais avec un COMET inférieur, ce qui suggère qu'elle correspond aux motifs de caractères de surface de la référence sans préserver le sens, et qu'elle devrait être citée avec prudence. Dans l'ensemble, l'avantage bilingue est robuste sur seq2seq et Gemma, avec Llama comme une mise en garde que nous discutons dans la section 6.

p18-01.png

Tableau 6 : Taux de réussite des termes sur les glossaires bilingues publiés, anglais → cible, ensemble de test. Brut : la prédiction contient le terme cible canonique lorsque la source contient le terme anglais (correspondance de mot entier). Conditionnel à la référence : la prédiction contient le terme cible sur le sous-ensemble des phrases sources éligibles où la référence elle-même contient également la forme canonique (le taux conditionnel à la référence est en moyenne de 42,0 % parmi les langues, c'est-à-dire que les traducteurs ont utilisé des variantes fléchies ou quasi-synonymes sur la majorité des phrases éligibles). Les colonnes de support comptent les paires (phrase, terme de glossaire) éligibles ; les lignes des modèles fermés ont un support double car leurs prédictions de configuration principale ont été enregistrées à partir des deux variantes de récupération lors de l'inférence. L'ajustement fin rapporte à NLLB-1.3B 9,8 points bruts / 17,2 points conditionnels à la référence ; GPT-4o ne performe pas mieux que NLLB zero-shot sur l'une ou l'autre des métriques, tandis que GPT-5.4 et Gemini-3.1-Flash-Lite surproduisent la forme canonique par rapport à la référence.

## D.3 Équilibre des domaines et le résultat "moins d'équilibre est plus"

En outre, le tableau 14 procède à l'ablation de la distribution d'échantillonnage au sein d'AfriScience-MT à volume total d'entraînement constant (5 792 phrases). Trois configurations ont été comparées : τ=1 (proportions naturelles des domaines), τ=2 (lissage racine) et τ=∞ (uniforme sur les 11 domaines). L'équilibrage du poids d'échantillonnage maintient chaque phrase d'entraînement disponible et ne change que la fréquence à laquelle chacune est tirée, ce qui nous permet d'isoler l'effet de la distribution de l'effet du volume de données – contrairement au sous-échantillonnage strict, qui éliminerait également le signal d'entraînement utilisable des domaines plus vastes. Nous avons constaté que l'uniformité forcée nuit : à l'échelle de chaque domaine, les deltas par rapport à l'échantillonnage naturel sont majoritairement en rouge (baisse) sur les domaines moyens et grands, et seulement éparpillés en bleu (hausse) sur les plus petits (visualisé dans la Figure 7a). La plus grande baisse sur un seul domaine est de 8.3 chrF sur Anglais→Hausa. La figure 7b réordonne la ∆ chrF par domaine (τ=∞−τ=1) par taille de l'ensemble d'entraînement, montrant que le régime uniforme n'aide que les quelques domaines les plus petits et nuit aux domaines riches en données. La conclusion est que le réglage fin bénéficie davantage des données naturellement distribuées et abondantes – où les plus grands domaines fournissent un signal disproportionné – que de l’équilibre artificiel des domaines, même lorsque la distribution artificielle « protège » les plus petits domaines. chrF et COMET sont d'accord sur ce classement, COMET montrant un effet légèrement plus faible.

## E LLM ICL

## E.1 Gabarit d'invite vs. nombre d'exemples

Le tableau 12 distingue l'effet du gabarit d'invite de l'effet du nombre d'exemples sur les LLM ouverts en rapportant côte à côte l'invite de base 0 exemple, l'invite de base 5 exemples, le gabarit 5 exemples et le gabarit 10 exemples. Pour les deux modèles propres, la quasi-totalité du gain entre l'invite de base et l'invite avec gabarit (environ 5–10 COMET) est attribuable au gabarit, et non au nombre d'exemples : le ∆ du 5-exemples au 10-exemples à gabarit fixe 5 est au plus de 1,5 COMET / 2,4 chrF. Pour les trois modèles ouverts dégénérés, le gabarit produit une grande ∆ COMET positive accompagnée d'une grande ∆ chrF négative (−21.7, −5.9, −23.9 respectivement), confirmant la dégénérescence. La référence avec l'invite simple est donc l'interprétation la plus honnête pour ces trois modèles, et nous recommandons de traiter leurs résultats issus du gabarit comme des bornes supérieures de l'adéquation plutôt que comme des traductions fidèles.

TranslateGemma-12B est un cas révélateur : en tant que modèle spécialisé dans la traduction, il est sensible au format de l'invite, et l'invite à 10 exemples avec gabarit le pousse hors distribution vers une sortie fluide mais hors cible (le chrF chute de 32,9 avec l'invite de base à 12,2 avec gabarit). Le même modèle est le système ouvert le plus performant au niveau du document (Tableau 5), où l'invite plus simple de type 0/1-shot le maintient fidèle, donc ses faibles résultats de ICL au niveau de la phrase reflètent un désaccord de format d'invite plutôt qu'une incapacité à traduire.

## E.2 Contribution de glossaire isolée à ICL

Le gabarit 5 superpose des entrées de glossaire pertinentes pour la source sur les exemples few-shot que le gabarit 3 fournit déjà, de sorte que la différence entre les deux isole la contribution du glossaire au-delà des exemples. En moyenne sur les 12 paires directionnelles à 10-shot, cette ∆ uniquement basée sur le glossaire est faible pour chaque système ICL : Gemini-1.5-Flash +0.09 COMET / +1.03 chrF, Gemini-3.1-Flash-Lite −0.26 / +0.25, GPT-4o +0.02 / +0.50, GPT-5.4 −0.18 / -0.51, Gemma2-9B-IT +0.90 / +1.19, Llama3-8B +0.63 / +0.33. L'avance au niveau des phrases pour les modèles fermés dans le Tableau 3 repose donc principalement sur les exemples few-shot plutôt que sur le bloc de glossaire récupéré ; le glossaire profite aux deux références ouvertes propres (environ 1 COMET) mais pas aux modèles fermés. Cela ne réduit pas la contribution globale du glossaire (la section 5.5 montre de grandes lacunes dans le rappel des termes canoniques) : cela indique que le bloc de glossaire supplémentaire au-dessus des exemples est redondant pour les modèles fermés. L'intégration du glossaire pendant l'entraînement pour les LLM ouverts reste un travail futur.

## E.3 Modèles fermés plus anciens vs. plus récents

Le tableau 11 compare chaque famille de modèles fermés (Gemini, GPT) entre ses anciennes et nouvelles versions dans les deux configurations principales : ICL au niveau des phrases (gabarit 5, 10-shot, T =0) et 0-shot classique au niveau des documents. Les deux familles s'améliorent dans les deux directions sur COMET ; le gain au niveau du document (+13–16 COMET) est sensiblement plus important que le gain au niveau de la phrase (+2–3 COMET). chrF évolue dans la même direction, le gain le plus important étant concentré sur anglais→cible au niveau du document (+9–20 chrF).

## E.4 Ablations à modèle fermé

Le Tableau 10 montre que dans la configuration à gabarit adoptée à 10 exemples, ni la stratégie de récupération (exemples sémantiques à gabarit fixe vs. aléatoires) ni la température de décodage (T =0 vs. T =0.6) ne décalent la moyenne de plus de 1 COMET pour l'un des quatre modèles fermés. Les lignes des modèles fermés du tableau 13 donnent la grille complète gabarit×exemples à T =0 ; pour GPT-4o et Gemini-1.5-Flash, les figures 3 et 4 visualisent la même grille. Le choix du gabarit contribue à une dispersion de 1–3 COMET, ce qui a motivé l'adoption du gabarit 5 dans les résultats principaux. Pour les modèles fermés, le choix du gabarit d'invite domine à la fois la récupération et la température.

## E.5 Résultats chrF complets

Par souci de transparence, nous rapportons la contrepartie chrF de chaque tableau COMET dans l'article, afin que chaque résultat basé sur COMET puisse être vérifié par recoupement avec la métrique de surface. Au niveau de la phrase, le tableau 20 reflète la comparaison zero-shot et ajusté du tableau 2, le tableau 21 la comparaison ICL ouverte vs fermée du tableau 3, et le tableau 23 l'ablation du rang LoRA du tableau 15. Au niveau du document, le tableau 22 reflète le tableau 5. Pour les ablations de configuration en modèle fermé, les tableaux 24, 25 et 26 reflètent les tableaux 10, 13 et 17.

## F Résultats LLM-juges au niveau du document

Le tableau 18 indique la moyenne par juge de deux juges LLM (GPT-5.5 et Gemini-3.1-Flash-Lite) pour les quatre modèles fermés dans six configurations de niveau de document et quatre dimensions : fluidité (1–5, plus élevé est meilleur), erreurs d'exactitude, erreurs lexicales et erreurs grammaticales (comptes, plus bas est meilleur). En anglais→Cible, GPT-5.4 et Gemini-3.1-Flash-Lite réduisent de plus de moitié le nombre d'erreurs d'exactitude par juge de GPT-4o et Gemini-1.5-Flash, le faisant passer de 3,1–3,4 erreurs à 1,5, et réduisent de manière similaire les fautes lexicales de 2,2–2,4 à 1,5. La fluidité suit le même ordre : les deux nouveaux modèles affichent une moyenne de 3,8/5 contre 2,6/5. Pour Cible→Anglais, la fluidité sature près de 4,0/5 pour les quatre modèles, les erreurs d'exactitude diminuent par rapport à Anglais→Cible, et les deux nouveaux modèles conservent une nette avance en exactitude. L'asymétrie directionnelle se maintient dans les quatre modèles, avec anglais→cible constamment plus difficile.

La figure 8 agrège les erreurs d'exactitude par catégorie (Traduction incorrecte, Omission, Addition, Autres) à travers les deux juges, les deux directions et les six configurations. Les erreurs de traduction et les omissions représentent la majeure partie des erreurs dans tous les modèles et dans toutes les directions ; les ajouts sont toujours faibles. Cette réduction des erreurs d'exactitude est concentrée dans les erreurs de traduction et d'omission sur anglais→cible.

L'accord inter-juges Les deux juges sont en accord étroit sur la fluidité (Pearson 0.84 sur 288 observations appariées ; Tableau 19) mais interprètent différemment l'échelle de comptage des erreurs : le juge Gemini-3.1-Flash-Lite rapporte 7 à 11 fois plus d'erreurs d'exactitude, lexicales et grammaticales que le juge GPT-5.5, et les deux juges montrent une corrélation proche de zéro ou négative sur les métriques basées sur le comptage. La découverte qualitative qui motive le principal résultat – GPT-5.4 et Gemini-3.1-Flash-Lite réduisent de plus de moitié le nombre d'erreurs d'exactitude par juge de GPT-4o et Gemini-1.5-Flash pour l'anglais→Cible – se vérifie pour les deux juges (GPT-5.5 : une réduction de 25 fois, de 0.47 à 0.02 ; Gemini-3.1-Flash-Lite : une réduction de 2 fois, de 6.02 à 2.95). Les réductions des erreurs lexicales et grammaticales dans la même direction s'appliquent au juge GPT-5.5 mais sont plus faibles pour le juge Gemini-3.1-Flash-Lite (33 % et 23 %). Nous rapportons donc la moyenne par juge dans le tableau 18 pour la transparence et traitons les chiffres absolus comme dépendant du juge.

Les corrélations de Pearson par modèle entre les deux juges suivent le schéma global : la fluidité est fortement corrélée pour chaque modèle évalué sauf Gemini-3.1-Flash-Lite (0,96 Gemini-1.5, 0,93 GPT-4o, 0,67 GPT-5.4, 0,34 Gemini-3.1), tandis que l'exactitude oscille autour de zéro (-0,43 à +0,22) et les corrélations lexicales/grammaticales sont systématiquement négatives (–0,19 à –0,85). Le modèle évalué Gemini-3.1 est l'élément aberrant en matière d'accord sur la fluidité.

Séparation juge–évalué (Gemini-3.1-Flash-Lite à la fois comme juge et comme évalué) Comme Gemini-3.1-Flash-Lite apparaît à la fois comme juge et comme modèle évalué, nous ré-agrégeons le Tableau 18 en utilisant uniquement le juge sans conflit pour chaque évalué : pour les évalués Gemini-3.1 nous prenons uniquement le verdict de GPT-5.5, pour les évalués GPT nous prenons uniquement le verdict de Gemini-3.1, et pour les deux évalués non juges (Gemini-1.5-Flash, GPT-4o) nous conservons la moyenne des deux juges. Sous cette séparation, GPT-5.4 face à GPT-4o gagne encore considérablement en exactitude eng→xxx (5,97→2,67, une réduction de 55 % sous le juge Gemini uniquement), correspondant à la direction, sinon à l'ampleur, de l'agrégat des deux juges de l'article. L'amélioration de Gemini-1.5→Gemini-3.1, cependant, est essentiellement neutralisée en exactitude eng→xxx lorsque Gemini ne se juge plus lui-même (0.07→0.18 sous GPT-5.5 seul, contre 3.07→1.43 sous la moyenne des deux juges). La colonne comparable xxx→eng suit le même schéma (1.10→0.93 sous GPT-5.5 seul). L'ordre de fluidité reste inchangé. Nous conservons donc les moyennes à deux juges dans le tableau 18 pour le contraste entre les GPT plus anciens et plus récents, et nous évitons d'attribuer l'amélioration générationnelle de Gemini sur le nombre d'erreurs à un seul juge.

## G Implications pour l'accessibilité

Un NLLB-1.3B affiné peut être exécuté sur un seul GPU de milieu de gamme, réentraîné à moindre coût, hébergé par des institutions africaines et audité de bout en bout. En revanche, les modèles fermés qui dominent au niveau de la phrase sont facturés par token et ne peuvent pas être déployés hors ligne. NLLB-1.3B est à 1 COMET de GPT-5.4 dans 8 des 12 paires directionnelles, à égalité sur eng→nso, et surpasse Gemini-3.1-Flash-Lite sur eng→nso et eng→zul; il domine également chaque LLM à poids ouvert finement réglé. Le plaidoyer en faveur des modèles seq2seq ouverts et ajustés finement pour la traduction scientifique africaine est donc aussi un plaidoyer pour l'accessibilité : un modèle à la portée des principaux systèmes propriétaires est également le moins cher à exploiter, le plus auditable et le plus propice à l'appropriation communautaire. Les modèles fermés restent utiles comme bancs d'essai et comme solution de secours pour les langues pour lesquelles les données parallèles n'existent pas encore, mais ils ne devraient pas ancrer le récit du déploiement.

Pourquoi nous n'avons pas ajusté finement TranslateGemma-12B. L'ajustement fin de ce modèle dans le cadre de notre balayage LoRA aurait triplé approximativement le temps d'exécution par rapport aux LLM ouverts de 8 à 9 milliards de paramètres. Comme il s'agit déjà du système ouvert le plus performant en zero-shot au niveau du document dans notre comparaison, nous avons choisi d'allouer le budget de calcul à la comparaison directe entre modèles ouverts et fermés.

## G.1 Coût de déploiement et mémoire

Le tableau 9 présente le pic de mémoire GPU et le débit pour les deux systèmes ouverts qui ancrent nos résultats au niveau des phrases et des documents, ainsi que le coût par jeton publié pour les deux principaux modèles fermés. L’ensemble de référence est constitué de 970 phrases en anglais issues du test AfriScience-MT (moyenne de 21 mots), correspondant au scénario de déploiement plutôt qu’à un bulletin d’information de domaine général.

Deux faits soutiennent l’argument de l’accessibilité. L'empreinte mémoire de 6,1 Go en fp16 de NLLB-1.3B tient confortablement sur une carte grand public de 12 Go ; celle de TranslateGemma-12B, à 26,3 Go en bf16, ne le peut pas et nécessite une A6000, une RTX 4090 avec une gestion minutieuse de la mémoire, ou mieux. Le seuil de rentabilité de l'auto-hébergement se décale également d'un ordre de grandeur avec la référence fermée : GPT-5.4 est 10 fois plus cher que Gemini-3.1-Flash-Lite pour les prix d'entrée et de sortie, nous rapportons donc les deux plutôt que de citer le plus coûteux. Les chiffres de débit sont ceux de l'hôte A6000 disponible pendant la révision ; le ratio NLLB-TranslateGemma devrait se maintenir sur des cartes Ampere similaires, mais les chiffres absolus ne s'extrapolent pas aux GPU grand public sans re-mesure.

p21-01.png

Tableau 7 : Généralisation hors domaine du réglage fin AS-MT. Moyennes par banc d'essai sur les paires ; FLORES-200 utilise 1 012 phrases par paire, MAFAND-MT test 998–1 558 phrases par paire. Un ∆ COMET positif signifie que le réglage fin AS-MT surpasse la référence NLLB-1.3B de base sur ce banc d'essai hors domaine. Les colonnes MAFAND incluent les cinq langues que MAFAND couvre (amh, hau, lug, yor, zul) dans les deux sens ; les colonnes FLORES incluent les six langues cible dans les deux sens.

p21-02.png

Tableau 8 : Résumé SSA-COMET le plus performant par famille. Chaque cellule représente le maximum par paire de langues parmi les systèmes de la famille, moyenné sur six paires dans cette direction. Gras : maximum de la colonne par direction. Le modèle seq2seq affiné (NLLB-1.3B) se situe à moins de 1 COMET de l'ICL avec modèles fermés au niveau des phrases pour eng→xxx et à 1,3 COMET pour →eng ; l'ICL avec modèles fermés mène au niveau du document de 4,7 et 2,1 COMET.

## G.2 Généralisation hors domaine du réglage fin de l'AS-MT

Le réglage fin de l'AS-MT coûte-t-il à NLLB-1.3B sa compétence de domaine général? Nous exécutons NLLB-1.3B standard (facebook/nllb-200-1.3B) et les points de contrôle NLLB-1.3B affinés AS-MT par direction sur deux bancs d'essai hors domaine : MAFAND-MT test (domaine des nouvelles, 10 paires couvrant nos cinq langues communes dans les deux directions) et FLORES-200 devtest (domaine général, 12 paires dans les six langues cibles). Le tableau 7 rapporte les deltas appariés. Le réglage fin ne dégrade aucun des deux benchmarks et gagne marginalement: +0.95 COMET sur FLORES-200 (positif sur 10 des 12 paires) et +0.50 COMET sur MAFAND-MT (positif sur 7 des 10 paires). Le gain par direction le plus élevé est eng→yor (+5,32 COMET sur FLORES, +3,18 sur MAFAND), là où le NLLB de base était le plus faible et où le signal AS-MT se transfère. La plus grande perte par direction est de 0,78 COMET sur FLORES eng→nso, dans le bruit. Le point de contrôle auto-hébergé qui obtient moins de 1 COMET de moins que GPT-5.4 en traduction scientifique ne régresse donc pas sur les bancs d'essai d'actualités ou de domaine général.

p21-03.png

Tableau 9 : Métriques de déploiement. Mémoire maximale et débit mesurés en auto-hébergement sur une seule carte graphique NVIDIA RTX A6000 (Ampere, 48 Go) ; NLLB-1.3B décode avec une recherche de faisceau (num_beams=5) ; TranslateGemma-12B décode de manière gloutonne (do_sample=False), choisi pour une mesure déterministe. La ligne « fp16 » de TranslateGemma-12B est en bfloat16 car le point de contrôle est distribué en bf16 et déborde en float16 ; les deux font 2 octets par paramètre, donc la mémoire maximale se transpose d'un matériel à l'autre, mais pas le débit. int8 est rapporté pour complétude et constitue un mauvais point de fonctionnement sur cet hôte Ampere : la mémoire baisse modérément tandis que le débit chute de 3 à 3,5×. Les prix des modèles fermés sont les tarifs publiés sur les pages de tarification, vérifiés le 2026-08 ; les phrases sources distinctes ne bénéficient pas de la remise pour mise en cache des entrées, donc les deux colonnes de coût principales sont l'entrée et la sortie.

p23-01.png

Tableau 10 : Ablations de modèles fermés sur eng→xxx (COMET) pour les quatre modèles fermés (plus anciens : GPT-4o, Gemini-1.5-Flash ; plus récents : GPT-5.4, Gemini-3.1-Flash-Lite). Quatre blocs : ZS brut vs ICL ; ZS avec gabarit vs ICL ; récupération (avec gabarit vs sémantique 10-shot) ; et température (T =0 vs T =0,6, tout avec gabarit). En gras : maximum de la colonne par bloc. En italique : meilleur résultat par version parmi les lignes de ce modèle. Voir la Section C.3 pour la configuration complète et la justification de chaque bloc.

p24-01.png

Tableau 11 : Évolution des modèles fermés, regroupés par famille (Gemini, GPT) avec les plus anciens → les plus récents de haut en bas et une ligne ∆ indiquant (nouveau − ancien) par colonne. Deux blocs : la configuration principale au niveau des phrases (template5_10shot, T =0) et la configuration principale au niveau des documents (vanilla doc_0shot). Moyennes par direction sur les six langues cibles, plus une moyenne globale Avg. Les lignes ∆ rendent visible l'amélioration génération après génération des modèles fermés ; les deux familles s'améliorent sur COMET dans les deux directions, avec le gain de COMET au niveau des documents (+13–16) beaucoup plus important que le gain au niveau des phrases (+2–3). Gras : maximum de la colonne dans chaque bloc.

p24-02.png

Tableau 12 : ICL sans gabarit vs. avec gabarit sur les deux nouveaux modèles fermés (en haut : Gemini-3.1-Flash-Lite, GPT-5.4) et les sept LLM ouverts (en bas), moyenne bidirectionnelle sur les 12 paires eng↔xxx à T =0, COMET et chrF côte à côte. V<sub>0</sub> : sans gabarit 0-shot (basique) ; V<sub>5</sub> : sans gabarit 5-shot (few_shot, récupération aléatoire) ; T<sub>10</sub> : template5_10shot (la configuration de corps verrouillée) ; ∆<sub>V→T</sub>=T<sub>10</sub>−V<sub>5</sub> est le gain principal du passage de sans gabarit à avec gabarit ; ∆<sub>Ts: 5→10</sub>=T<sub>s=10</sub>−T<sub>s=5</sub> isole l'effet du nombre de shots (gabarit fixé à template5). Au sein de chaque groupe, les modèles avec toutes les colonnes remplies sont listés au-dessus du diviseur intra-groupe (Gemma2-9B-IT, Llama3-8B pour les ouverts ; Gemini-3.1, GPT-5.4 pour les fermés) ; les LLM ouverts restants rendent « – » pour les entrées dérivées de T<sub>5</sub>. La divergence COMET ≫ chrF sur AfriqueLlama-8B, AfriqueQwen-8B et TranslateGemma-12B expose un signal de dégénérescence : un grand ∆<sub>V→T</sub> COMET positif associé à un grand ∆<sub>V→T</sub> chrF négatif (−21.7 / −5.9 / −23.9), indiquant des générations hors cible fluides plutôt que de vraies traductions. En gras : maximum de la colonne parmi tous les 9 modèles.

p25-01.png

p26-01.png

Tableau 13 : Ablation gabarit/exemples à T =0 pour les six modèles de référence : deux ouverts (Llama3-8B, Gemma2-9B-IT) et quatre fermés (anciens : GPT-4o, Gemini-1.5-Flash ; nouveaux : GPT-5.4, Gemini-3.1-Flash-Lite) (COMET). Chaque ligne est une configuration (gabarit, nombre d'exemples) (numéro du gabarit en premier, nombre d'exemples en indice s) ; la ligne soulignée 5<sub>s=10</sub> est la configuration utilisée tout au long de l'article. En gras : maximum par colonne de langue au sein de chaque bloc de modèles. La ligne avg en bas de chaque bloc rapporte la moyenne par langue à travers les configurations. Le nombre d'exemples est plafonné à 20 ; le gain de 10→20 exemples est négligeable.

p27-01.png

p27-02.png

Tableau 14 : Performance par domaine de NLLB-1.3B pour la traduction eng→xxx sous échantillonnage à température uniforme (τ=∞). Les nombres entre parenthèses représentent le changement par rapport à la référence de distribution naturelle (τ=1) ; bleu = amélioration, rouge = diminution. Le volume total d'entraînement est maintenu à 5 792 phrases dans les deux conditions ; seul le poids d'échantillonnage de chaque exemple change.

p28-01.png

Figure 2 : Performance multilingue de NLLB-600M en fonction des mises à jour d'entraînement (40k, 80k, 200k, 400k) ; chaque langue est représentée par son propre groupe de barres avec une ligne de tendance intra-groupe. COMET et chrF divergent considérablement sur les langues les plus difficiles.

p28-02.png

Tableau 15 : Ajustement fin LoRA de six LLM open source à deux rangs (COMET). Chaque cellule représente un couple (langue, direction) ; chaque modèle est ajusté finement de manière bilingue par couple pendant 10 époques avec arrêt précoce. La comparaison entre r=4 (rang faible, efficace en paramètres) et r=64 (le rang principal utilisé ailleurs dans l'article) permet d'isoler l'effet de la capacité de l'adaptateur. En gras : meilleur score pour ce couple (langue, direction) parmi les deux rangs ; en italique : meilleur score pour ce couple au sein d'un seul bloc de rang.

p29-01.png

Figure 3 : GPT-4o vs. Gemini-1.5-Flash sur eng→xxx, à travers cinq gabarits d'invite et des nombres d'exemples ∈ {0, 5, 10, 20}

p30-01.png

Figure 4 : GPT-4o vs. Gemini-1.5-Flash sur xxx→eng, à travers cinq gabarits d'invite et des nombres d'exemples ∈ {0, 5, 10, 20}

p31-01.png

Figure 5 : Performance par domaine pour les 12 paires de langues directionnelles, regroupées par langue. Chaque paire compare le meilleur système de chacune des trois familles de modèles : NLLB-1.3B (affiné), Gemma2-9B-IT (LoRA r=64), et GPT-5.4 (template5_10shot, T =0) à travers les 11 domaines scientifiques.

p32-01.png

Figure 6 : Traduction africaine↔africaine en zero-shot. Chaque cellule représente une paire source→cible (les lignes = source, les colonnes = cible ; les diagonales omises). Ligne du haut : NLLB-1.3B ; ligne du bas : M2M100-1.2B. Colonne de gauche : chrF ; colonne de droite : COMET.

p32-02.png

(a) chrF par domaine pour τ∈{1, 2, ∞} sur eng→xxx, moyenné sur les six langues cible. Chaque ligne correspond à un régime d'échantillonnage ; chaque colonne correspond à un domaine. Un ombrage plus foncé indique un chrF plus élevé.

p32-03.png

(b) ∆ chrF par domaine (τ=∞−τ=1), ordonné par la taille du domaine de l'ensemble d'entraînement (croissant). Les barres négatives indiquent les domaines où l'échantillonnage uniforme est moins performant que la distribution naturelle ; les barres positives indiquent les domaines où il est bénéfique.

Figure 7 : Visualisation de l'ablation de l'équilibre de domaine : la carte thermique (à gauche) montre que l'échantillonnage uniforme (τ=∞) est globalement moins bon que l'échantillonnage naturel (τ=1) pour la plupart des combinaisons (régime, domaine) ; la vue ∆ chrF ordonnée par taille (à droite) montre que le régime uniforme aide seulement les quelques plus petits domaines et nuit aux domaines riches en données, avec la plus grande chute unique de domaine sur Santé (N=2 605). Complément de la Table 14.

p33-01.png

Tableau 16 : Ajustement bilingue vs. multilingue sur eng→xxx (chrF et COMET côte à côte). Trois familles de modèles : NLLB-600M (balayage de points de contrôle multilingues contre ajustements bilingues de NLLB-600M et 1,3B) ; Llama-3.1-8B-Instruct (même modèle ajusté sur instructions des deux côtés) ; Gemma-2-9B base non ajustée sur instructions. Pour NLLB, l'ajustement bilingue est sensiblement plus performant que les points de contrôle multilingues. Pour Gemma LoRA, le bilingue mène avec ∼3,7 COMET / ∼5 chrF au meilleur rang. Pour Llama LoRA, bilingue et multilingue se terminent essentiellement à égalité en COMET (∼57). En gras : meilleur score pour cette langue cible (ou Moy) au sein de chaque métrique, parmi toutes les lignes du tableau.

p34-01.png

Figure 8 : Distribution des erreurs d'exactitude au niveau du document pour les quatre modèles fermés, ventilée par catégorie d'erreur (Traduction incorrecte, Omission, Addition, Autres). Chaque diagramme circulaire agrège les erreurs sur les six configurations de gabarits communes aux modèles anciens et nouveaux et les six paires de langues dans cette direction ; les catégories sont additionnées sur deux juges LLM (GPT-5.5 et Gemini-3.1-Flash-Lite). Le n dans chaque titre de diagramme circulaire est le nombre moyen d'erreurs d'exactitude par juge. Les erreurs de Traduction incorrecte (contenu mal traduit) et d'Omission (contenu manquant) représentent la majorité des erreurs dans chaque modèle et direction ; l'Addition (contenu halluciné non présent dans la source) est systématiquement faible. La paire plus récente (GPT-5.4, Gemini-3.1-Flash-Lite) réduit de plus de moitié le nombre moyen d'erreurs par juge de la paire plus ancienne sur eng→xxx.

p35-01.png

Tableau 17 : Ablation gabarit/shot au niveau du document pour les quatre modèles fermés (plus anciens : GPT-4o, Gemini-1.5-Flash ; plus récents : GPT-5.4, Gemini-3.1-Flash-Lite) sur la grille 3-gabarits × 2-shots (COMET). Chaque ligne est une configuration (gabarit, nombre de shots) pour ce modèle (numéro du gabarit en premier, nombre de shots en indice s). Les LLM ouverts utilisent chacun une seule configuration au niveau du document (pas de variantes de gabarit) ; voir le Tableau 5 pour la comparaison au niveau du document ouvert vs fermé. En gras : maximum par colonne de langue au sein de chaque bloc de modèle. La ligne avg en bas de chaque bloc rapporte la moyenne par langue sur les configurations.

p36-01.png

Tableau 18 : Évaluation par LLM-juge des traductions au niveau du document des quatre modèles fermés sur les six gabarits communs aux anciens et nouveaux modèles. Les scores sont la moyenne par paire de deux juges (GPT-5.5 et Gemini-3.1-Flash-Lite). Une fluidité plus élevée est préférable ; des nombres d'erreurs d'exactitude / lexicales / grammaticales plus faibles sont préférables.

p36-02.png

Tableau 19 : Accord inter-juges sur les quatre dimensions d'évaluation au niveau du document. Chaque ligne regroupe 288 observations appariées (quatre modèles fermés × six configurations de gabarits × six langues cibles × deux directions). Les deux juges s'accordent étroitement sur la fluidité mais interprètent différemment l'échelle de comptage des erreurs absolues, le juge Gemini-3.1-Flash-Lite signalant 7 à 11 fois plus d'erreurs que le juge GPT-5.5, et les métriques basées sur le comptage montrant une corrélation proche de zéro ou négative.

p37-01.png

(a) Gabarit 0 : Gabarit de base

p37-02.png

(b) Gabarit 1 : Traduction de base

p37-03.png

(c) Gabarit 2 : Traduction scientifique

p37-04.png

(d) Gabarit 3 : Traduction avec exemples

Modèle de prompt 1 : Modèles de prompts au niveau de la phrase pour l'évaluation de la traduction (suite à la page suivante)

p38-01.png

(e) Gabarit 4 : Traduction avec glossaire

p38-02.png

(f) Gabarit 5 : Traduction avec exemples et glossaire

Modèle de prompt 1 : Modèles de prompts au niveau de la phrase pour l'évaluation de la traduction. Les modèles varient selon la quantité de contexte fourni : instruction de base (1), focus scientifique (2), avec des exemples (3), avec un glossaire (4), et avec à la fois des exemples et un glossaire (5).

p39-01.png

(a) Gabarit 1 : Traduction de document de base

p39-patch01.png

(b) Gabarit 2 : Traduction de documents spécifiques au domaine

p39-02.png

(c) Gabarit 3 : Traduction simplifiée de documents

p39-03.png

(d) Format d'exemple few-shot

Gabarit d'invite 2 : Gabarits d'invite au niveau du document pour la génération de traductions. Le marqueur «shots» dans les gabarits 1-3 est remplacé par le format few-shot (d) lorsque n > 0. Les exemples few-shot sont échantillonnés aléatoirement dans l'ensemble d'entraînement, en correspondance avec le domaine du document cible.

p40-01.png

Gabarit d'invite 3 : Évaluation de la fluidité pour l'évaluation de la traduction au niveau du document

p41-01.png

Gabarit d'invite 4 : Évaluation de l'exactitude pour l'évaluation de la traduction au niveau des documents

p42-01.png

Gabarit d'invite 5 : Évaluation de la cohésion pour l'évaluation de la traduction au niveau du document

p43-patch01.png

Exemple d'invite 1 : Exemple d'une invite générée pour la traduction anglais→hausa en utilisant le gabarit de niveau phrase 5 (Gabarit d'invite 1f) avec des termes de glossaire et 5 exemples. L'entrée du système combine l'instruction du gabarit avec des exemples adaptés au domaine et la terminologie, suivie du texte source à traduire.

p44-01.png

Tableau 20 : Performance au niveau de la phrase en zero-shot vs. ajustée (chrF). Les quatre modèles seq2seq (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) et les six LLMs open source apparaissent dans les deux grands groupes ; le groupe Zero-shot inclut en outre TranslateGemma-12B (évalué mais non ajusté). Les LLMs du groupe Ajusté utilisent LoRA par paire r=64. Les modèles sont triés par ordre alphabétique au sein de chaque sous-bloc. Gras : maximum de la colonne au sein du grand groupe (Zero-shot ou Ajusté) ; italique : maximum de la colonne au sein du sous-bloc (seq2seq ou LLM).

p45-01.png

Tableau 21 : LLMs ouverts vs. fermés en apprentissage en contexte au niveau de la phrase (chrF), toutes les lignes à la configuration uniforme template5_10shot (voir le Tableau 25 pour l'ablation template/shot qui a sélectionné cette configuration). Le meilleur ouvert dans le bloc zero-shot est le maximum par paire parmi les sept LLMs ouverts du Tableau 20. AfriqueLlama-8B, AfriqueQwen-8B et TranslateGemma-12B dégénèrent avec cette invite (visible par COMET ≫ chrF dans leurs lignes) ; voir le Tableau 12 pour leur référence avec invite de base. Gras : meilleure performance entre zero-shot et ICL ; italique : meilleure performance au sein du groupe de modèles ouverts ou fermés.

p46-01.png

Tableau 22 : Apprentissage en contexte zero-shot vs. 1-shot au niveau du document (chrF). Deux grands groupes ; chacun comporte des sous-blocs de modèles fermés et de modèles ouverts LLM. Les modèles sont classés par ordre alphabétique dans chaque sous-bloc. En gras : maximum de la colonne au sein du grand groupe (Zero-shot ou 1-shot) ; en italique : maximum de la colonne au sein du sous-bloc (fermé ou ouvert).

p46-02.png

Tableau 23 : Ajustement fin LoRA de six LLM open source à deux rangs (chrF). Chaque cellule représente un couple (langue, direction) ; chaque modèle est ajusté finement de manière bilingue par couple pendant 10 époques avec arrêt précoce. La comparaison entre r=4 (rang faible, efficace en paramètres) et r=64 (le rang principal utilisé ailleurs dans l'article) permet d'isoler l'effet de la capacité de l'adaptateur. En gras : meilleur score pour ce couple (langue, direction) parmi les deux rangs ; en italique : meilleur score pour ce couple au sein d'un seul bloc de rang.

p47-01.png

Tableau 24 : Ablations sur les API fermées pour eng→xxx (chrF) pour les quatre modèles fermés (plus anciens : GPT-4o, Gemini-1.5-Flash ; plus récents : GPT-5.4, Gemini-3.1-Flash-Lite). Quatre blocs : ZS brut vs ICL ; ZS avec gabarit vs ICL ; récupération (avec gabarit vs sémantique 10-shot) ; et température (T =0 vs T =0.6, tous avec gabarit). En gras : maximum de la colonne par bloc. En italique : meilleur résultat par version parmi les lignes de ce modèle. Voir la Section C.3 pour la configuration complète et la justification de chaque bloc.

p48-01.png

p49-01.png

Tableau 25 : Ablation de gabarit/shot à T =0 pour deux modèles de référence ouverts (Llama3-8B, Gemma2-9B-IT) et les quatre modèles fermés (chrF). Les lignes sont des configurations (gabarit, nombre de shots) (numéro de gabarit en premier, nombre de shots en indice s) ; la ligne soulignée 5<sub>s=10</sub> est la configuration utilisée dans les résultats principaux. En gras : maximum par colonne de langue au sein de chaque bloc de modèles ; avg : moyenne à travers les configurations. Les nombres de shots sont limités à 20 (le gain de 10→20 est négligeable).

p50-01.png

Tableau 26 : Ablation de gabarit/shot au niveau du document pour les quatre modèles fermés (plus anciens : GPT-4o, Gemini-1.5-Flash ; plus récents : GPT-5.4, Gemini-3.1-Flash-Lite) sur la grille 3-gabarits × 2-shots (chrF). Chaque ligne est une configuration (gabarit, nombre de shots) pour ce modèle (numéro du gabarit en premier, nombre de shots en indice s). Les LLM ouverts utilisent chacun une seule configuration au niveau du document (pas de variantes de gabarit) ; voir le Tableau 22 pour la comparaison au niveau du document ouvert vs fermé. En gras : maximum par colonne de langue au sein de chaque bloc de modèle. La ligne avg en bas de chaque bloc rapporte la moyenne par langue sur les configurations.
