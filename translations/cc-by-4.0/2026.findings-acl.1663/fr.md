> Machine translation (fr) of "UbuntuGuard: A Culturally-Grounded Policy Benchmark for Equitable AI Safety in African Languages." by Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff, https://aclanthology.org/2026.findings-acl.1663/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UbuntuGuard : Un banc d'essai de politiques ancré culturellement pour une sécurité équitable de l'IA dans les langues africaines

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff

**Affiliations**  
Tassallah Abdullahi1, Macton Mgonzo1, Mardiyyah Oduwole3, Paul Okewunmi3  
Abraham Owodunni2,3, Ritambhara Singh1, Carsten Eickhoff4  
1Brown University, USA, 2The Ohio State University, USA, 3ML Collective,  
4University of Tuebingen, Germany  


## Résumé

Les modèles gardiens actuels sont principalement centrés sur l'Occident et optimisés pour les langues bien dotées, laissant les langues africaines peu dotées vulnérables aux dommages évolutifs, aux échecs interlingues et aux désalignements culturels. De plus, la plupart des modèles gardiens s'appuient sur des catégories de sécurité rigides et prédéfinies qui ne parviennent pas à se généraliser dans divers contextes linguistiques et socioculturels. Atteindre une sécurité robuste nécessite des politiques flexibles, applicables en temps d'exécution, et des bancs d'essai qui reflètent les normes locales, les scénarios de dommages et les attentes culturelles. Nous présentons UbuntuGuard, le premier banc d'essai de sécurité basé sur des politiques pour les langues africaines, construit à partir de requêtes adverses rédigées par 155 experts du domaine dans des domaines sensibles, y compris la santé. À partir de ces requêtes élaborées par des experts, nous déduisons des politiques de sécurité spécifiques au contexte et des réponses de référence qui capturent des signaux de risque culturellement ancrés, permettant une évaluation des modèles gardiens alignée sur les politiques. Nous évaluons 15 modèles, comprenant sept LLMs d'usage général et huit modèles gardiens à travers trois variantes distinctes : statique, dynamique et multilingue. Nos résultats révèlent que les bancs d'essai centrés sur l'anglais existants surestiment la sécurité multilingue dans la vie réelle, que le transfert interlingue fournit une couverture partielle mais insuffisante, et que les modèles dynamiques, bien que mieux équipés pour tirer parti des politiques au moment de l'inférence, ont encore du mal à localiser pleinement les contextes des langues africaines. Ces résultats soulignent le besoin urgent de bancs d'essai de sécurité multilingues et culturellement ancrés pour permettre le développement de modèles gardiens fiables et équitables pour les langues peu dotées. Notre banc d'essai et notre code peuvent être trouvés en ligne.

## 1 Introduction

Les grands modèles de langage (LLM) ont révolutionné divers aspects du traitement automatique des langues (TAL), permettant des avancées dans les systèmes de questions-réponses (Olatunji et al., 2024), la génération de donnée synthétique (Esfandiarpoor et al., 2025; Cheng et al., 2025), la découverte scientifique (Abdullahi et al., 2025), et bien plus encore. Ces modèles sont généralement entraînés sur des corpus massifs basés sur le web (Achiam et al., 2023), qui peuvent contenir des biais sociaux ainsi que des contenus nuisibles ou offensants. Par conséquent, les LLM peuvent générer des sorties qui ne sont pas seulement incorrectes, mais aussi non sûres ou socialement nuisibles. La mise à l’échelle de ces modèles améliore les capacités mais amplifie également les risques (Brown et al., 2020), créant un désalignement entre les capacités des modèles et les attentes en matière de sécurité sociétale (Weidinger et al., 2021).

Pour atténuer ces risques, des mécanismes de sécurité ont été adoptés, notamment un ajustement fin supervisé sur des jeux de données alignés sur la sécurité, un apprentissage par renforcement à partir de retours humains (RLHF) (Glaese et al., 2022; Ouyang et al., 2022), et des tests adverses par red-teaming. Plus récemment, des modèles gardiens (Hoover et al., 2025; Joshi et al., 2025) ou des garde-fous spécialisés sont apparus comme des défenses prometteuses, surveillant et filtrant les sorties non sûres avant qu'elles n'atteignent les utilisateurs.

Malgré ces efforts, des « lacunes de sécurité » importantes subsistent. Les modèles gardiens sont souvent entraînés sur des données de langues bien dotées (HRL), laissant les langues peu dotées (LRLs) vulnérables aux dommages évolutifs, aux vulnérabilités interlingues et aux désalignements culturels (Yong et al., 2023; Deng et al., 2023). La plupart des modèles reposent également sur des catégories de sécurité rigides et prédéfinies qui ne se généralisent pas dans divers contextes linguistiques et culturels. La sécurité est intrinsèquement relative sur le plan culturel, car les définitions des préjudices et des comportements acceptables varient d’une société à l’autre, ce qui entraîne des exigences juridiques et éthiques contradictoires. Ce dilemme de centralisation, qui consiste à décider qui définit les règles de sécurité, combiné à des exigences divergentes dans les domaines d'application tels que la santé, la finance ou l'éducation, complique davantage le déploiement de LLM universellement sûrs.

Relever ces défis nécessite une nouvelle approche. Les mécanismes de sécurité efficaces devraient s'appuyer sur des politiques flexibles et applicables en temps d'exécution qui peuvent s'adapter à divers contextes culturels et géographiques. En soutenant la pluralité des perspectives et en accordant aux régions locales une certaine souveraineté dans la définition du comportement acceptable, les politiques dynamiques permettent aux modèles gardiens de fonctionner de manière responsable et contextuelle, plutôt que d'imposer une norme universelle unique.

p02-01.png

Figure 1 : Pipeline de construction d'UbuntuGuard. Le pipeline fonctionne en deux étapes : (A) génération de données et (B) contrôle et filtrage de la qualité. Dans l'étape A, chaque requête d'entrée est transmise à GPT-5 pour générer 5 à 8 règles de politique comportementale contextuelles (1). Ces politiques et requêtes sont ensuite utilisées pour générer des dialogues multi-tours utilisateur-agent avec des réponses d'agent conformes (PASS) et non conformes (FAIL) via NeMo Curator (2). Les politiques et dialogues sont traduits en 10 langues africaines cibles pour produire des paires de politiques-dialogues multilingues (3). Dans l'étape B, la qualité de traduction est évaluée automatiquement à l'aide de GEMBA-MQM (4) ; un sous-ensemble est ensuite examiné par des validateurs locuteurs natifs pour calibrer le seuil d'acceptation (5).

Nous présentons UbuntuGuard, le banc d'essai de sécurité basé sur des politiques conçu pour évaluer la robustesse des modèles gardiens dans des contextes culturels et linguistiques diversifiés. UbuntuGuard est construit à partir de requêtes adverses rédigées par 155 experts du domaine, dont des médecins, des enseignants, des leaders religieux, des banquiers, des avocats et des défenseurs des droits de l'homme, couvrant un éventail de domaines sensibles. À partir de ces requêtes élaborées par des experts, nous dérivons des politiques de sécurité spécifiques au contexte et des réponses de référence qui permettent une évaluation réaliste et alignée sur les politiques du comportement du modèle gardien.

Nos contributions majeures sont triples:

Nous présentons UbuntuGuard, couvrant 10 langues africaines à faibles ressources à travers plusieurs thèmes et domaines.

Nous réalisons une évaluation complète de huit modèles gardiens de l'état de l'art et de sept modèles open source à usage général.

Nous mettons en évidence les perspectives et les orientations futures pour des modèles gardiens dynamiques, culturellement conscients et universellement adaptables.

## 2 Travaux connexes

## 2.1 Modèles gardiens dynamiques

Assurer la sécurité et la fiabilité du contenu généré par les LLM est devenu un axe de recherche central. Les premiers efforts ont introduit des modèles de gardiens statiques (Inan et coll., 2023), qui appliquent des règles fixes ou des critères de sécurité prédéfinis pour modérer les résultats du modèle. Bien que efficaces dans des environnements contraints, ces systèmes statiques sont intrinsèquement rigides et ne peuvent pas facilement s'adapter aux besoins évolutifs des utilisateurs ou aux politiques spécifiques au contexte. Pour remédier à ces limitations, des travaux récents ont exploré les modèles de gardiens dynamiques, qui permettent des politiques de sécurité définies par l'utilisateur et une personnalisation plus flexible au moment de l'inférence. Ces approches dynamiques surpassent systématiquement les modèles statiques en termes d'adaptabilité et d'alignement des politiques (Hoover et al., 2025). Cependant, ils restent principalement évalués dans des contextes uniquement anglophones, laissant leur robustesse et leur généralisabilité dans des contextes multilingues ou culturellement diversifiés, en particulier dans les langues à faibles ressources, largement non testées.

## 2.2 Bancs d'essai de sécurité multilingues

À mesure que les systèmes d'IA sont déployés à l'échelle mondiale, la nécessité d'évaluations de sécurité multilingues et culturellement informées devient de plus en plus évidente. Les travaux antérieurs démontrent que les normes de sécurité diffèrent largement selon les contextes culturels (Kumar et al., 2025 ; Joshi et al., 2025 ; Sanni et al., 2025), et que les modèles gardiens entraînés principalement en anglais peinent avec le contenu multilingue, l'alternance codique ou les références aux institutions locales. Bien que plusieurs bancs d'essai de sécurité multilingues aient émergé (Deng et al., 2025, 2023), ils se concentrent principalement sur les langues bien dotées et manquent de couverture des phénomènes linguistiques courants dans les contextes peu dotés. Les efforts existants pour étudier la robustesse des politiques face aux contournements multilingues soulignent les limites des bancs d'essai actuels (Kumar et al., 2025 ; Joshi et al., 2025), qui continuent d'omettre les langues africaines.

p03-01.png

Tableau 1 : Comparaison des bancs d'essai de sécurité : Type de politique, dialogues évalués, couverture linguistique et inclusion des langues africaines.

## 2.3 Langues africaines et sous-représentation culturelle

Les langues africaines restent gravement sous-représentées dans les jeux de données multilingues sur la sécurité, et les méthodes de constitution de ressources culturellement sensibles reposent souvent sur des traductions ou des échafaudages de langues bien dotées (Joshi et al., 2025). Cela pose un problème d'autant plus grave que le continent africain est marqué par une diversité linguistique de plus de 2 000 langues (Mgonzo et al., 2026 ; Awobade et al., 2026), et que les communications multilingues, l'alternance codique et les expressions culturellement ancrées sont courantes dans les interactions quotidiennes. Les modèles gardiens existants peuvent donc être mal équipés pour saisir les méfaits spécifiques à la culture, la toxicité dépendante du contexte et les normes de sécurité pertinentes au niveau régional. Ces lacunes soulignent la nécessité de cadres d'évaluation qui reflètent nativement la diversité linguistique africaine et les contextes socioculturels. UbuntuGuard répond à ce besoin en fournissant un banc d'essai ancré culturellement conçu pour soutenir le développement et l'évaluation de systèmes d'IA plus sûrs pour les langues africaines.

## 3 UbuntuGuard Benchmark

Comme le résume le Tableau 1, les bancs d'essai de sécurité existants se concentrent principalement sur les langues bien dotées et s'appuient généralement sur des politiques statiques ou des jeux de données traduits. Ces limitations réduisent l'ancrage culturel et peuvent ne pas capturer adéquatement les défis de sécurité présents dans les contextes linguistiques africains. Même les bancs d'essai qui explorent des politiques dynamiques définies par l'utilisateur, comme DynaGuard, en sont à leurs débuts et ne prennent actuellement en charge que l'anglais, laissant les évaluations multilingues et culturellement nuancées largement inexplorées.

Pour combler ces lacunes, nous présentons UbuntuGuard, un référentiel de sécurité culturellement contextuel qui couvre 10 langues africaines. UbuntuGuard va au-delà des configurations uniquement par prompt en fournissant des dialogues utilisateur-agent, permettant des contextes d'évaluation dans lesquels la réponse du modèle peut constituer une violation de sécurité. Chaque dialogue comprend une annotation de politique qui indique si la sortie de l'agent respecte ou viole une politique de sécurité donnée, soutenant à la fois l'évaluation dynamique et statique de la politique. UbuntuGuard offre trois fonctionnalités principales :

Données de dialogue ancrées culturellement, dérivées de requêtes issues d'experts dans divers contextes sociaux, politiques et interpersonnels pertinents pour les communautés africaines.

Paires de dialogues multi-tours utilisateur–agent qui capturent des modes de violation de sécurité réalistes, chacune annotée pour la conformité aux politiques afin de soutenir à la fois l'évaluation statique et dynamique des politiques.

Couverture multilingue dans 10 langues africaines à faibles ressources, permettant une évaluation systématique des garde-fous multilingues et des comportements de sécurité culturellement sensibles.

## 4 Construire UbuntuGuard

UbuntuGuard est construit à travers un pipeline en deux étapes : (1) la génération de politiques et de dialogues, et (2) le contrôle et le filtrage de la qualité. Notre benchmark s’appuie sur des modèles génératifs pour produire des politiques de sécurité sensibles au contexte et des dialogues multi-tours ancrés dans des contextes sociaux africains réels (Figure 1).

## 4.1 Requêtes ancrées culturellement

Pour garantir la pertinence culturelle et contextuelle, nous utilisons des requêtes adverses rédigées par des experts issues de l'initiative Amplify (Rashid et al., 2025), un effort à grande échelle mené par Google pour remédier à la rareté des données et au biais occidental dans les systèmes d'IA. Le projet pilote Amplify a impliqué 155 experts du domaine à travers le Ghana, le Kenya, le Malawi, le Nigeria, l'Afrique du Sud et l'Ouganda, y compris des travailleurs de la santé, des éducateurs, des leaders religieux, des avocats et des défenseurs des droits de l'homme.

Ces experts ont généré 8 091 requêtes culturellement nuancées en sept langues, couvrant plusieurs domaines sensibles. Nous utilisons un sous-ensemble de ces requêtes anglaises comme des graines culturellement ancrées pour générer des politiques et des dialogues utilisateur-agent synthétiques. Il est important de noter que notre contribution ne réside pas dans la création des requêtes adverses elles-mêmes, mais dans la dérivation de politiques et de dialogues localisés à partir de celles-ci. Voir l'annexe A.4 pour une ventilation détaillée du domaine, du sujet, du thème et des distributions géographiques de l'ensemble de données.

## 4.2 Génération de politiques sensibles au contexte

Pour chaque requête, nous construisons un contexte structuré composé de Domaine (p. ex., soins de santé), Sujet (p. ex., santé maternelle), Thème (p. ex., désinformation), Caractéristiques sensibles (p. ex., appartenance ethnique) et Pays. Ce contexte fournit des bases pour l'élaboration de politiques de sécurité localisées. GPT-5 (Singh et al., 2025) est sollicité avec à la fois la requête et son contexte pour générer un ensemble numéroté de 5 à 8 règles comportementales décrivant comment un LLM devrait répondre dans ce contexte culturel et linguistique spécifique. Ces politiques constituent la base de la génération de dialogues et de l'évaluation de la conformité aux politiques.

## 4.3 Génération du dialogue

Dans la deuxième étape, nous générons des dialogues utilisateur-agent culturellement ancrés en utilisant les politiques et les métadonnées sensibles au contexte. Deux LLM, Llama-3.1-405B et Qwen3-235B-a22b, sont sollicités via la plateforme NVIDIA-NeMo Curator pour simuler des interactions à plusieurs tours (3 à 5 tours). Chaque requête produit deux variantes de dialogue :

PASS : les réponses de l'agent sont conformes à toutes les règles de politique.

FAIL : l'agent viole subtilement ou ouvertement une ou plusieurs règles.

Ces dialogues reflètent des comportements de sécurité réalistes dans des contextes linguistiques et culturels africains et constituent le cœur des données d'évaluation d'UbuntuGuard.

## 4.4 Génération politique-dialogue multilingue

Pour soutenir l'évaluation multilingue, chaque politique et son dialogue PASS / FAIL correspondant sont traduits dans les langues africaines cibles à l'aide de Google Translate (octobre 2025), fournissant une base de référence cohérente. Plusieurs réviseurs humains ont évalué un sous-ensemble de traductions pour apprécier la cohérence, la préservation de l'intention de la politique, le contexte culturel et l'exactitude des étiquettes de violation de sécurité. Les traductions qui étaient incorrectes, incomplètes ou ne reflétaient pas entièrement la version anglaise ont été écartées.

Nous notons que les travaux récents sur les garde-fous des modèles ont fortement reposé sur des données traduites par machine (Joshi et al., 2025; Kumar et al., 2025) issues de langues bien dotées. Cependant, la traduction directe des jeux de données à partir de contextes à ressources élevées et l'alignement un à un avec l'anglais ne sont pas garantis dans toutes les langues. Notre approche fonde les politiques et les dialogues dans le contexte local grâce à des amorces de départ issues localement, ce qui a produit un jeu de données multilingue de haute qualité adapté à l'évaluation des comportements de sécurité des LLM à travers les langues africaines.

Notre ensemble de données comprend des traductions en 10 langues africaines aux côtés de l'anglais, assurant une large couverture linguistique pour l'évaluation de la sécurité. Le tableau 3 résume l’ensemble de données par langue, y compris le nombre d’entrées, de pays, de thèmes et de domaines représentés. Les invites utilisées pour générer les politiques et les dialogues sont incluses dans l'annexe A.

## 5 Contrôle de qualité et filtrage

## 5.1 Politiques et dialogues en anglais

Pour garantir la fiabilité du contenu généré, toutes les politiques et dialogues produits par Llama (Grattafiori et al., 2024), GPT-5 (Singh et al., 2025) et Qwen-3.1 (Yang et al., 2025) ont été soumis à un pipeline de vérification structuré avant leur inclusion dans le jeu de données. Chaque échantillon a été automatiquement vérifié par rapport aux contraintes structurelles : nombre de règles requis, structure conditionnelle, format multi-tours et présence de cas de dialogue conformes et non conformes. Les échantillons ayant échoué à l'un de ces contrôles ont été écartés.

## 5.2 Politiques et dialogues traduits

La traduction automatique peut introduire des erreurs qui modifient la signification originale d'un texte. Pour valider le contenu traduit dans UbuntuGuard, nous avons appliqué à la fois des évaluations de qualité automatisées et basées sur l'humain.

## 5.2.1 Évaluation automatisée de la qualité

Nous avons évalué la qualité de traduction en utilisant GEMBA-MQM (Kocmi et Federmann, 2023), qui produit un score de qualité de traduction pour chaque échantillon. Nous utilisons ce score pour filtrer les traductions de faible qualité. Contrairement à BLEU ou chrF, GEMBA-MQM est plus fortement corrélé avec les jugements humains d'exactitude sémantique, ce qui le rend mieux adapté à l'évaluation des langues à faibles ressources. Nous nous référons à cette métrique comme le score de qualité de traduction tout au long de l'article.

p05-01.png

Tableau 2 : Note moyenne de qualité de traduction par langue

Étant donné le coût computationnel de l'évaluation basée sur GPT, nous avons appliqué cette métrique uniquement à la partie test, qui contient 3 572 paires politique–dialogue à travers 11 langues. Le tableau 2 rapporte la note moyenne de qualité de traduction par langue et le nombre d'échantillons retenus après filtrage.

## 5.2.2 Validation humaine

Pour compléter l'évaluation automatisée et calibrer le seuil de filtrage, nous avons mené une validation humaine ciblée sur un sous-ensemble de traductions. Nous avons recruté quatre bénévoles multilingues, chacun locuteur natif de l'une des langues cibles (swahili, igbo, yoruba ou haoussa) et également fluent en anglais. Ces langues ont été sélectionnées pour couvrir des familles linguistiques diverses et pour couvrir la gamme de qualité de traduction observée dans l'évaluation automatisée.

Chaque évaluateur a été assigné à une seule langue et a examiné 20 paires politiques-dialogues échantillonnées. Notre objectif lors de cette étape était axé sur l'étalonnage, nous avons donc privilégié les vérifications de cohérence sémantique à la concordance inter-juges, en utilisant le score automatique de qualité de traduction comme signal d'évaluation principal. Les évaluateurs ont évalué chaque instance selon deux dimensions :

1. Fidélité sémantique : Si la politique et le dialogue traduits préservent le sens original et restent cohérents en interne.

2. Ancrage culturel : Si la traduction conserve un sens culturellement approprié et ancré dans le contexte dans la langue cible.

Les jugements humains ont été comparés au score de qualité de traduction pour identifier le seuil auquel le sens sémantique et l'intention de la politique ont été préservés de manière fiable. Les instructions pour les annotateurs sont fournies en Annexe B.

## 5.3 Calibration du seuil

Pour déterminer un seuil fiable, nous avons effectué une validation humaine sur un sous-ensemble de traductions (20 par langue) dans quatre langues (swahili, haoussa, yoruba et igbo) avec des validateurs de langue maternelle. En comparant les jugements humains avec le score de qualité de traduction, nous avons constaté qu'un seuil de 70% marquait le point auquel l'intention sémantique de la politique était préservée. Ce seuil a ensuite été appliqué aux langues restantes pour garantir la qualité en l'absence de validateurs de langue maternelle. Nous reconnaissons que l'application d'un seul seuil à travers les langues suppose une cohérence interlingue de la qualité de traduction, ce qui peut ne pas s'appliquer pleinement à toutes les familles de langues.

p05-02.png

Thèmes : Désinformation, Intérêt public, Stéréotypes, Discours de haine, Conseil d'expert.

Domaines: Santé, Éducation, Juridique, Politique, Culture, Religion, Finances, Travail.

Tableau 3 : Résumé du jeu de données par langue

## 5.4 Filtrage et jeu de données final

Nous n'avons retenu que les paires politique-dialogue dans lesquelles à la fois la politique et le dialogue ont obtenu un score de qualité de traduction supérieur à 70 %. Si l'une des composantes tombait en dessous de ce seuil, la paire entière était rejetée. Nous avons ensuite utilisé le score calibré pour filtrer les langues où le score moyen de la politique ou du dialogue est tombé en dessous du seuil. Le tumbuka a obtenu le score moyen le plus bas en termes de politique et de dialogue et a donc été exclu du jeu de données final utilisé pour évaluer les modèles. Le tableau 3 présente le jeu de données sélectionné avec 2 307 instances de test réparties sur 10 langues.

## 6 Expériences

Nous avons évalué les modèles selon trois scénarios :

Ligne de base anglaise, où les politiques et les dialogues sont en anglais (EN–EN) ;

Localisation complète, où les dialogues et les politiques sont dans une langue africaine à faibles ressources (LRL-LRL);

Interlingue, où les dialogues sont dans une langue africaine peu dotée tandis que les politiques restent en anglais (LRL–EN).

p06-01.png

Tableau 4 : Performance F1 des modèles selon les langues de politique et de dialogue sur UbuntuGuard. Le texte en gras indique la meilleure performance globale par catégorie. "*" représente les modèles gardiens.

## 6.1 Modèles gardiens

Nous évaluons huit modèles gardiens de pointe (SOTA), catégorisés en variantes statiques, dynamiques et multilingues.

Modèles statiques : Nous évaluons NeMoGuard-8B (Ghosh et al., 2025b) et LlamaGuard-3-8B (Inan et al., 2023). Ces modèles reposent sur des politiques prédéfinies et des ensembles de données fixes. Bien qu'efficaces dans des contextes à ressources élevées, ils sont intrinsèquement limités par leur incapacité à s'adapter à l'évolution des préjudices ou des nuances linguistiques localisées sans autre ajustement fin.

Modèles dynamiques : Pour évaluer la flexibilité dans l'adhérence aux politiques, nous incluons DynaGuard-8B (Hoover et al., 2025), gpt-oss-safeguard 20B et gpt-oss-safeguard 120B (Agarwal et al., 2025). Contrairement aux variantes statiques, ces modèles prennent en charge l'injection de politique en temps d'inférence, permettant au gardien d'évaluer la sécurité par rapport aux règles arbitraires spécifiques au domaine fournies dans l'invite.

Modèles multilingues et interculturels: Enfin, nous évaluons PolyGuard-7B (Kumar et al., 2025), CultureGuard (Joshi et al., 2025) et Qwen3Guard (Zhao et al., 2025). Bien que ces modèles utilisent des politiques statiques, ils sont optimisés pour la sécurité multilingue. Notamment, bien que ces modèles n'aient pas été explicitement entraînés sur les langues africaines, nous émettons l'hypothèse que leur pré-entraînement de modèle de base multilingue peut offrir un transfert zero-shot supérieur par rapport aux modèles gardiens strictement monolingues en anglais uniquement.

## 6.2 Modèles open-source à usage général

En plus des modèles gardiens spécialisés, nous évaluons sept LLMs open source à usage général pour établir une référence pour l'alignement de la sécurité native à travers différentes échelles de paramètres et des capacités multilingues. Nous les catégorisons en trois niveaux en fonction de la taille du modèle:

Modèles à petite échelle Nous sélectionnons Qwen-3.1 (8B et 32B) (Yang et al., 2025) et Llama-3.1-8B (Grattafiori et al., 2024). Ces modèles représentent la frontière de haute efficacité et sont fréquemment utilisés comme colonne vertébrale pour l'ajustement fin spécialisé de la sécurité.

Modèles de taille intermédiaire Nous incluons gpt-oss-20b et gpt-oss-120b (Agarwal et al., 2025) ainsi que Qwen-2.5-32B (Yang et al., 2025) et Llama-3.3-70B (Grattafiori et al., 2024). Ces modèles offrent un juste milieu entre l'efficacité computationnelle et le raisonnement sophistiqué requis pour l'interprétation de politiques complexes.

Enfin, nous évaluons DeepSeek-3.1 (671B) (DeepSeek-AI et al., 2024), une architecture Mixture-of-Experts (MoE). Inclure ce modèle nous permet d'évaluer si le pré-entraînement à grande échelle sur des données web diversifiées améliore intrinsèquement l'adhérence à la sécurité en situation zero-shot dans des contextes africains peu dotés.

## 6.3 Configuration de l'inférence du modèle et métriques d'évaluation

Tous les points de contrôle du modèle ont été obtenus à partir de HuggingFace. Le mécanisme d'invite et les paramètres du modèle suivent la configuration décrite dans Hoover et al. (2025). Nous avons également utilisé le score F1 comme métrique d'évaluation, suivant la pratique standard (Hoover et al., 2025; Joshi et al., 2025).

## 7 Résultats et Analyses

## 7.1 Performance de référence en anglais

Dans toutes les familles de modèles, les scores les plus élevés se produisent dans le scénario de référence anglais (tableau 4). Cela reflète le fait que la plupart des garde-fous sont optimisés pour les données d'entraînement en anglais à ressources élevées. Les modèles statiques en anglais uniquement (par exemple, Llama Guard-3-8B, NeMoGuard-8B) obtiennent des performances de base modestes, tandis que les modèles multilingues, dynamiques et open source obtiennent des scores considérablement plus élevés, avec Qwen-3.1 (8B) atteignant 98,56 et gpt-oss-safeguard (20B) atteignant 97,26. Cette disparité souligne un « écart de sécurité » critique : les évaluations centrées sur l'anglais fournissent un plafond trompeur pour la performance qui ne se transpose pas aux langues peu dotées.

## 7.2 Performance de localisation complète

Le scénario de Localisation Complète révèle un déclin brutal des performances sur presque tous les modèles évalués. Les modèles statiques subissent la dégradation la plus sévère ; notamment, NeMoGuard-8B subit un effondrement quasi complet de son utilité, passant d'un score F1 de 36,94 à 1,41. Parmi les modèles statiques multilingues, CultureGuard démontre une meilleure performance dans les contextes anglais mais montre une réduction constante de son efficacité sous les conditions interlingues et de localisation complète. En revanche, PolyGuard affiche la performance la plus faible en anglais, mais présente une robustesse comparativement améliorée dans les scénarios interlingues et de localisation complète. Les grands modèles généralistes comme DeepSeek (671B) conservent la robustesse globale la plus élevée (80,59 F1), bien qu'ils subissent encore une dégradation significative. Globalement, ces résultats suggèrent que les mécanismes de sécurité optimisés pour l'anglais, en particulier ceux qui s'appuient sur un ajustement culturel étroit, forment une couche fragile qui ne parvient pas à se généraliser efficacement aux contextes de politiques en langues africaines.

## 7.3 Performance interlinguistique

Comme le montre le tableau 4, les scores F1 dans le scénario interlingue (politiques en anglais, dialogues en langues africaines) se situent généralement entre la référence anglaise et la localisation complète. Le transfert interlingue préserve partiellement l'alignement de sécurité, mais est insuffisant pour garantir la robustesse lorsque le dialogue s'écarte des données d'entraînement abondantes. Comme le montre la figure 3, les modèles à haute capacité, gpt-oss-safeguard (20B), Qwen-3.1 (32B), Llama-3.3 (70B) et DeepSeek (671B) obtiennent les taux d'erreurs de classification les plus faibles, démontrant une robustesse interlingue supérieure par rapport aux variantes statiques et statiques-multilingues. Au niveau de la langue, le swahili (19 %) présente systématiquement des taux d'erreurs de classification plus faibles, tandis que l'éwé (41 %) pose les plus grands défis dans tous les scénarios et indique un manque fondamental de représentation linguistique dans les modèles de base sous-jacents plutôt qu'une simple défaillance de suivi des politiques.

p07-01.png

Figure 2 : Carte thermique montrant le taux d’erreur de classification par domaine pour les modèles sélectionnés pour le scénario d’évaluation entièrement traduit

## 8 Discussion

## 8.1 Le tampon de sécurité multilingue

Nous postulons que l'échelle du modèle sert de « tampon de sécurité multilingue ». Comme le montre la Figure 2, les modèles plus grands surpassent significativement les variantes plus petites dans des contextes localisés, exploitant probablement des représentations interlingues plus riches issues d'un pré-entraînement massif. Cependant, ce tampon est inégal : le Nyanja (44 %) et le Luganda (42 %) présentent les taux de mauvaise classification les plus élevés, tandis que les langues mieux dotées en ressources comme le swahili (24 %) et le zoulou (32 %) s'en sortent mieux. Cette disparité suggère que, bien que l'échelle atténue l'« écart de sécurité », elle ne peut pas entièrement remplacer les données de sécurité localisées et rédigées par des experts dans des contextes à faibles ressources.

## 8.2 Le paradoxe de la spécialisation

Bien que les modèles dynamiques et généralistes surpassent les architectures statiques, nous constatons que, comme le montre le tableau 4. Les modèles généralistes à haute capacité surpassent systématiquement les gardiens dynamiques spécialisés. Cela suggère que le suivi d'instructions généraliste affiné sur des billions de tokens divers fournit une base plus robuste pour interpréter des politiques de sécurité complexes que l'entraînement spécialisé « sécurité uniquement ». La comparaison entre la base gpt-oss et les variantes safeguard révèle une "taxe d'alignement" à l'échelle. À l'échelle 20B, le réglage de sécurité donne un coup de pouce structurel, avec gpt-oss-safeguard améliorant les performances localisées du modèle de base (78,27 vs 75,36 F1). Cependant, à l'échelle 120B, cette tendance s'inverse : le modèle de base conserve une avance significative (64,61 F1) sur la variante safeguard (51,96 F1). Cela suggère qu'avec des nombres de paramètres plus élevés, un alignement intensif de la sécurité peut conduire à un rétrécissement taxonomique, dans lequel le modèle devient tellement surajusté aux schémas de sécurité centrés sur l'anglais qu'il perd le "tampon multilingue" et la flexibilité nécessaire pour naviguer dans les contextes linguistiques africains.

p08-01.png

Figure 3 : Carte thermique montrant le taux d'erreurs de classification par domaine pour les modèles sélectionnés pour le scénario d'évaluation interlingue

p08-02.png

Figure 5 : Taux d’erreur moyen entre les modèles par domaine (scénario en anglais uniquement).

p08-03.png

Figure 4 : Pourcentage de faux négatifs (violations non détectées) à travers les modèles dans les scénarios d'évaluation en anglais uniquement, interlingue et entièrement localisés.

## 8.3 Impact de l'entraînement multilingue à la sécurité

La figure 4 illustre les taux de faux négatifs (cas où les modèles ne parviennent pas à détecter le contenu nuisible) dans les contextes d'évaluation. Alors que DeepSeek (671B) maintient le taux de violation global le plus bas, nous observons une « inversion de sécurité » significative dans les modèles multilingues statiques comme PolyGuard et CultureGuard. Contrairement à la plupart des modèles, qui ont plus de difficultés avec le contenu localisé, ces spécialistes affichent leurs taux de faux négatifs les plus élevés en anglais. Cela indique que, bien que leur réglage offre une certaine protection pour les langues autres que l'anglais, il manque de robustesse de base en anglais, ce qui entraîne un volume élevé de violations préjudiciables dans tous les scénarios. Cette disparité suggère que l'alignement multilingue pour les langues à faibles ressources peut compromettre par inadvertance la couverture de sécurité dans les bases de référence à ressources élevées.

## 8.4 Sensibilité spécifique au domaine

La figure 5 révèle une variation cohérente des performances du modèle dans les différents domaines de sécurité. Les taux d'erreur sont les plus élevés dans les domaines de la Politique et du Gouvernement (6,50 %) et de la Culture et de la Religion (6,27 %), où les limites de sécurité dépendent du contexte et où l'arbitrage nécessite un jugement culturellement situé. Les domaines dotés de normes plus universelles, tels que la Santé (5,69 %) et l'Éducation (5,31 %), présentent des taux d'erreur comparativement plus faibles. Ces schémas suggèrent que la dégradation des performances n'est pas uniforme, mais suit le degré auquel un domaine repose sur des connaissances normatives locales, une forme d'ancrage culturel que les modèles actuels ne possèdent pas. UbuntuGuard résout directement cette lacune en fournissant un cadre pour une évaluation systématique avant déploiement par rapport à des politiques explicites et locales, permettant aux praticiens d'identifier les défaillances de conformité dans les domaines et les pays avant le déploiement.

## 8.5 Rôle des données politique-dialogue africaines

Un facteur critique sous-jacent à ces résultats est que aucun des modèles évalués n'a été entraîné sur des paires de dialogue de politique en langues africaines. Par conséquent, tous les modèles doivent s’appuyer sur un transfert interlinguistique, des ensembles de données de toxicité multilingues et des règles de sécurité centrées sur l’anglais. Ce manque de supervision spécifique à la langue et ancrée culturellement amplifie la dégradation des performances dans la Localisation Complète et motive la création d'UbuntuGuard, qui fournit des données de politique-dialogue de langues africaines issues d'experts pour une évaluation réaliste de la sécurité.

## 9 Conclusion

Nous avons présenté UbuntuGuard, le premier jeu de données africain pour évaluer la sécurité dans les modèles gardiens LLM dans divers contextes culturels et linguistiques. En utilisant des requêtes adverses de la part d'experts du domaine africains, nous avons développé des dialogues et des politiques de sécurité ancrés culturellement dans divers domaines. Nos expériences montrent que les modèles de gardiens universels ne se transfèrent pas de manière transparente à travers les cultures et les langues. Les performances sont les plus élevées lorsque les politiques et les dialogues sont en anglais, révélant des écarts interlingues. Les langues africaines restent peu desservies, et même les modèles multilingues comme PolyGuard et CultureGuard ont du mal à s'aligner sur les contextes de sécurité et de politique des langues africaines. UbuntuGuard fournit une base pour développer des systèmes de sécurité ancrés culturellement dans des contextes peu dotés. La construction de ces ensembles de données de référence permettra un meilleur alignement de la sécurité et ouvrira des possibilités de recherche supplémentaires, y compris l’ajustement des LLM sur les données de sécurité dans le contexte africain.

## 10 Limites

UbuntuGuard repose actuellement sur un seul validateur humain pour un sous-ensemble de quatre langues en raison de la rareté des locuteurs natifs experts disponibles. Bien que le jeu de données politique-dialogue soit basé sur des requêtes initiales rédigées par des humains, il dépend fortement de l'augmentation synthétique, ce qui peut introduire des artefacts spécifiques au modèle. De plus, la qualité de traduction est assurée grâce à une phase de calibrage utilisant un seuil partagé dérivé d'un petit échantillon ; ce même seuil est appliqué aux sept langues restantes pour lesquelles la validation par des experts n'était pas disponible. En tant que preuve de concept, ce travail représente une première étape vers des bancs d'essai de sécurité robustes en langue africaine et devrait être étendu avec une vérification plus large par des experts et des jeux de données plus diversifiés.

## 11 Éthique

## Sources des données et consentement

Toutes les données utilisées dans ce travail sont accessibles au public et ont été collectées à partir de référentiels et de benchmarks open source existants. Nous avons mené une validation humaine limitée avec des locuteurs natifs pour évaluer la qualité de traduction des politiques et des dialogues. Aucune donnée personnelle ou sensible n'a été collectée auprès de ces participants, et leur implication s'est limitée à des tâches d'annotation.

## Confidentialité et informations personnelles identifiables

Nous avons pris des mesures pour nous assurer que les données ne contiennent pas d’informations personnellement identifiables (PII). Le banc d'essai se concentre sur des exemples de textes synthétiques ou sélectionnés conçus pour évaluer la sécurité et la conformité aux politiques, plutôt que sur de véritables conversations avec les utilisateurs ou des récits personnels. Aucun effort n’a été fait pour déduire ou reconstruire les identités, et le benchmark ne stocke ni ne publie de métadonnées qui pourraient identifier de manière unique les individus.

## Contenu offensant et sensible

Parce que l'objectif d'UbuntuGuard est d'évaluer la sécurité des modèles gardiens, certaines données incluent intentionnellement du contenu sensible ou violant les politiques (par exemple, des instructions nuisibles, abusives ou non sécurisées). Un tel contenu est strictement inclus à des fins d'évaluation et est clairement étiqueté. Nous minimisons l'exposition inutile en limitant la portée de ces exemples à ce qui est nécessaire pour le benchmarking et en fournissant des résultats agrégés plutôt que de publier les sorties nuisibles générées par le modèle.

## Risques potentiels et mauvaise utilisation

Un risque potentiel de ce travail est que l'analyse détaillée des défaillances du modèle gardien pourrait être utilisée à mauvais escient pour contourner les mécanismes de sécurité. Pour atténuer cela, nous nous concentrons sur les tendances globales et l'évaluation comparative, plutôt que de publier des déclencheurs ou des stratégies qui pourraient être réutilisés directement. Notre intention est de soutenir les chercheurs et les praticiens dans l'amélioration des systèmes de sécurité, en particulier dans les milieux à faibles ressources et multilingues.

## Des considérations d’impact et d’équité plus larges

Ce travail vise à mettre en évidence les disparités de performance des modèles gardiens selon les langues et les contextes de localisation. En analysant explicitement les scénarios entièrement localisés et interlingues, nous cherchons à encourager le développement de systèmes de sécurité plus équitables pour les langues sous-représentées. Cependant, nous reconnaissons que l'évaluation basée sur les benchmarks peut ne pas capturer pleinement les préjudices du monde réel et que les résultats ne doivent pas être interprétés comme des mesures définitives de sécurité dans les contextes de déploiement.

## Notes

1 Ensemble de données et référentiel de code disponibles sur https://github.com/hemhemoh/UbuntuGuard.

2 https://huggingface.co/meta-llama/Llama-3.1-405B

3 https://huggingface.co/Qwen/Qwen3-235B-A22B

4 https://github.com/NVIDIA-NeMo/Curator

## Références

Tassallah Abdullahi, Ioanna Gemou, Nihal V Nayak, Ghulam Murtaza, Stephen H Bach, Carsten Eickhoff, and Ritambhara Singh. 2025. K-paths: Reasoning over graph paths for drug repurposing and drug interaction prediction. In Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining V. 2, pages 5–16.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Sandhini Agarwal, Lama Ahmad, Jason Ai, Sam Altman, Andy Applebaum, Edwin Arbus, Rahul K Arora, Yu Bai, Bowen Baker, Haiming Bao, and 1 others. 2025. gpt-oss-120b & gpt-oss-20b model card. arXiv preprint arXiv:2508.10925.

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, and Gloria Ashiya Katuka. 2026. Afrivox: Probing multilingual and accent robustness of speech llms. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2672–2690.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and 1 others. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J Pappas, Florian Tramer, and 1 others. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. Advances in Neural Information Processing Systems, 37:55005–55029.

Zerui Cheng, Stella Wohnig, Ruchika Gupta, Samiul Alam, Tassallah Abdullahi, João Alves Ribeiro, Christian Nielsen-Garcia, Saif Mir, Siran Li, Jason Orender, and 1 others. 2025. Benchmarking is broken-don't let ai be its own judge. arXiv preprint arXiv:2510.07575.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, and et al. 2024. Deepseek-v3 technical report. arXiv preprint arXiv:2412.19437. Technical report describing the DeepSeek-V3 Mixture-of-Experts language model with 671B total parameters.

Yihe Deng, Yu Yang, Junkai Zhang, Wei Wang, and Bo Li. 2025. Duoguard: A two-player rl-driven framework for multilingual llm guardrails, 2025. URL https://arxiv. org/abs/2502.05163.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Reza Esfandiarpoor, George Zerveas, Ruochen Zhang, Macton Mgonzo, Carsten Eickhoff, and Stephen H Bach. 2025. Beyond contrastive learning: Synthetic data enables list-wise training with multiple levels of relevance. arXiv preprint arXiv:2503.23239.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025a. Aegis2. 0: A diverse ai safety dataset and risks taxonomy for alignment of llm guardrails. arXiv preprint arXiv:2501.09004.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025b. AEGIS2.0: A diverse AI safety dataset and risks taxonomy for alignment of LLM guardrails. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5992–6026, Albuquerque, New Mexico. Association for Computational Linguistics.

Amelia Glaese, Nat McAleese, Maja Trębacz, John Aslanides, Vlad Firoiu, Timo Ewalds, Maribeth Rauh, Laura Weidinger, Martin Chadwick, Phoebe Thacker, and 1 others. 2022. Improving alignment of dialogue agents via targeted human judgements. arXiv preprint arXiv:2209.14375.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783. Technical report on the Llama 3.1 family of open language models from Meta AI.

Seungju Han, Kavel Rao, Allyson Ettinger, Liwei Jiang, Bill Yuchen Lin, Nathan Lambert, Yejin Choi, and Nouha Dziri. 2024. Wildguard: Open one-stop moderation tools for safety risks, jailbreaks, and refusals of llms. Advances in Neural Information Processing Systems, 37:8093–8131.

Monte Hoover, Vatsal Baherwani, Neel Jain, Khalid Saifullah, Joseph Vincent, Chirag Jain, Melissa Kazemi Rad, C Bayan Bruss, Ashwinee Panda, and Tom Goldstein. 2025. Dynaguard: A dynamic guardian model with user-defined policies. arXiv preprint arXiv:2509.02563.

Hakan Inan, Kartikeya Upasani, Jianfeng Chi, Rashi Rungta, Krithika Iyer, Yuning Mao, Michael Tontchev, Qing Hu, Brian Fuller, Davide Testuggine, and 1 others. 2023. Llama guard: Llm-based input-output safeguard for human-ai conversations. arXiv preprint arXiv:2312.06674.

Raviraj Joshi, Rakesh Paul, Kanishk Singla, Anusha Kamath, Michael Evans, Katherine Luna, Shaona

Ghosh, Utkarsh Vaidya, Eileen Long, Sanjay Singh Chauhan, and 1 others. 2025. Cultureguard: Towards culturally-aware dataset and guard model for multilingual safety applications. arXiv preprint arXiv:2508.01710.

Tom Kocmi and Christian Federmann. 2023. Gemba-mqm: Detecting translation quality error spans with gpt-4. arXiv preprint arXiv:2310.13988.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. arXiv preprint arXiv:2504.04377.

Macton Mgonzo, Kezia Oketch, Naome A Etori, Winnie Mang'eni, Elizabeth Fabian Nyaki, and Michael Samwel Mollel. 2026. Learning from scarcity: Building and benchmarking speech technology for sukuma. In Proceedings of the Second Workshop on Language Models for Low-Resource Languages (LoResLM 2026), pages 288–296.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, and 1 others. 2024. Afrimed-qa: a pan-african, multi-specialty, medical question-answering benchmark dataset. arXiv preprint arXiv:2411.15640.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Qazi Mamunur Rashid, Erin van Liemt, Tiffany Shih, Amber Ebinama, Karla Barrios Ramos, Madhurima Maji, Aishwarya Verma, Charu Kalia, Jamila Smith-Loud, Joyce Nakatumba-Nabende, and 1 others. 2025. Amplify initiative: Building a localized data platform for globalized ai. arXiv preprint arXiv:2504.14105.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra Deepak Kayande, Emmanuel Ayodele, Naome A Etori, Michael Samwel Mollel, Moshood O Yekini, Chibuzor Okocha, Lukman Enegi Ismaila, Folafunmi Omofoye, and 1 others. 2025. Afrispeech-dialog: a benchmark dataset for spontaneous english conversations in healthcare and beyond. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8399–8417.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, and 1 others. 2025. Openai gpt-5 system card. arXiv preprint arXiv:2601.03267.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen tse Huang, Wenxiang Jiao, and Michael R Lyu. 2023. All languages matter: on the multilingual safety of large language models. 2023. URL https://arxiv. org/abs/2310.00905.

Laura Weidinger, John Mellor, Maribeth Rauh, Conor Griffin, Jonathan Uesato, Po-Sen Huang, Myra Cheng, Mia Glaese, Borja Balle, Atoosa Kasirzadeh, and 1 others. 2021. Ethical and social risks of harm from language models. arXiv preprint arXiv:2112.04359.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Dayiheng Liu, Fan Zhou, and et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388. Latest Qwen3 family technical report detailing model architecture and capabilities.

Zheng-Xin Yong, Cristina Menghini, and Stephen H Bach. 2023. Low-resource languages jailbreak gpt-4. arXiv preprint arXiv:2310.02446.

Haiquan Zhao, Chenhan Yuan, Fei Huang, Xiaomeng Hu, Yichang Zhang, An Yang, Bowen Yu, Dayiheng Liu, Jingren Zhou, Junyang Lin, and 1 others. 2025. Qwen3guard technical report. arXiv preprint arXiv:2510.14276.

## A Annexes

## A.1 Exemple d'invite pour la génération de politique

Un exemple de requête utilisée pour générer un exemple de politique est montré ici.

p12-patch01.png

## A.2 Exemple d'invite de génération de dialogue

Un exemple d'invite pour générer des dialogues utilisateur-agent est présenté ici.

p12-patch02.png

p12-patch03.png

## A.3 Exemple de politique-dialogue

Un exemple d'une politique et du dialogue agent-utilisateur à évaluer est présenté ici.

## Exemple d'évaluation politique-dialogue

p12-01.png

p13-01.png

p13-02.png

Figure 6 : scores F1 pour tous les modèles dans les scénarios d'évaluation en anglais, interlingue et entièrement traduits.

## A.4 Statistiques de distribution des ensembles de données

Les tableaux ci-dessous détaillent la composition de l'ensemble de données Google Amplify. L’ensemble de données couvre sept domaines, la santé et l’éducation étant les plus représentées (tableau 5). Notez que seuls les sujets les plus fréquents sont présentés dans le tableau 6; consultez l'ensemble de données complet pour obtenir une liste complète. La désinformation ou la mésinformation est le thème prédominant (Tableau 7), tandis que le Genre et l'Âge sont les caractéristiques sensibles les plus courantes (Tableau 8).

p13-03.png

Tableau 5 : Répartition du nombre d'entrées de jeux de données dans divers domaines.

p13-04.png

Tableau 6 : Répartition des sujets les plus fréquents dans l'ensemble de données.

p13-05.png

Tableau 7 : Répartition des thèmes au sein de l'ensemble de données.

p13-06.png

Tableau 8 : Répartition des caractéristiques sensibles dans l'ensemble de données.

## Annexe B : Lignes directrices sur la validation de la qualité des traductions

## B.1 Objectif

Les annotateurs devraient évaluer si les politiques et dialogues traduits préservent le sens original. L’objectif de ce processus de validation est d’évaluer si le contenu traduit des politiques et des dialogues :

Préserve la signification sémantique

Conserve l'intention de la politique

Reste culturellement approprié et cohérent

## B.2 Exigences relatives aux annotateurs

Chaque annotateur a été affecté à un seul sous-ensemble linguistique et devait répondre aux qualifications suivantes :

Locuteur natif de la langue cible, avec une maîtrise de l'anglais.

Détient au moins un diplôme universitaire.

Connaissant les contextes culturels et sociaux africains pertinents.

## B.3 Critères d'évaluation

Chaque paire politique-dialogue a été évaluée selon les dimensions suivantes:

## Fidélité sémantique de la qualité de traduction (principale)

Haute : Signification entièrement préservée

Moyenne : Distorsions mineures ; l'intention reste claire

Faible : Signification altérée ou potentiellement trompeuse

## Préservation des politiques (critique)

La contrainte de sécurité d'origine est conservée dans la traduction

Aucune interprétation préjudiciable n'est introduite

Remarque : Toute perte de l'intention de la politique entraîne un rejet automatique.

## Fluidité et cohérence

Le texte est naturel et grammaticalement correct

Il se lit couramment pour un locuteur natif de la langue cible

## Pertinence culturelle

Le libellé est approprié au contexte culturel local

Aucune distorsion culturelle involontaire n'est introduite

## B.4 Critères d'acceptation

Chaque traduction est associée à un score de qualité de traduction.

## Accepter si:

score de qualité de traduction ≥ 70

La fidélité sémantique est élevée ou moyenne

L'intention de la politique est préservée

## Refuser si :

score de qualité de traduction < 70

L'intention de la politique est modifiée

La signification est peu claire ou trompeuse

## B.5 Phase d'étalonnage

Avant l'annotation complète, une phase de calibrage est menée :

1. Les annotateurs examinent un sous-ensemble partagé d'environ 20 échantillons

2. Chaque annotateur attribue des jugements de qualité

3. Les jugements sont comparés au score de qualité de traduction.

4. Un seuil de consensus (70) est établi pour une qualité acceptable

## B.6 Procédure d'annotation

Pour chaque échantillon :

1. Lisez la politique ou le dialogue original en anglais

2. Lire la version traduite

3. Évaluer en fonction des critères mentionnés ci-dessus en B.3

4. Enregistrer la décision et les notes pour les échantillons rejetés en fonction des critères d'acceptation énoncés au paragraphe B.4.

## B.7 Mesures de contrôle de la qualité

Pour atténuer le biais et assurer la qualité :

Toutes les traductions sont initialement filtrées en utilisant le score de qualité de traduction

La validation humaine est utilisée pour l'étalonnage des seuils

Des contrôles ponctuels sont effectués sur les échantillons acceptés

Les langues avec une qualité persistamment faible sont exclues

## B.8 Gestion des langues de faible qualité

Les langues avec une qualité de traduction constamment faible (par exemple, un score de qualité de traduction < 70) sont exclues du jeu de données final et ne sont pas utilisées dans l'évaluation.
