> Machine translation (fr) of "CultureVLM: Characterizing and Improving Cultural Understanding of Vision-Language Models" by Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang, https://aclanthology.org/2026.findings-emnlp.1603/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## CultureVLM : Caractérisation et amélioration de la compréhension culturelle des modèles vision-langage

Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang

**Affiliations**  
Shudong Liu1, Yiqiao Jin2, Cheng Li3, Qingsong Wen4,  
Lichao Sun5, Haipeng Chen6, Derek F. Wong1,*, Jindong Wang6,*  
1  
NLP2CT Lab, University of Macau  
2  
Georgia Institute of Technology  
3  
University of Washington  
4  
Squirrel AI  
5  
Lehigh University  
6  
William & Mary  
; ; 

## Résumé

Les modèles vision-langage (VLM) ont fait progresser l'interaction humain-IA, mais peinent à comprendre la culture, interprétant souvent mal les symboles, les gestes et les artefacts en raison de biais dans les données d'entraînement principalement centrées sur l'Occident. Dans cet article, nous présentons CultureVLM pour une meilleure perception et compréhension culturelles mondiales, avec une généralisation interculturelle et interrégionale tout en préservant les capacités générales de compréhension visuelle et de raisonnement. Pour caractériser et améliorer la compréhension multiculturelle des VLM, nous développons CultureVerse, un cadre évolutif de collecte et de construction de données culturelles multimodales, qui aboutit finalement à un corpus à grande échelle couvrant 188 pays / régions, 15 sujets culturels et 3 types de questions. CultureVLM et CultureVerse atténuent efficacement les disparités régionales, permettant à l’évaluation et à la valorisation culturelles de s’étendre aux régions à faibles ressources. Des analyses plus poussées et des études de cas montrent également que les VLM ont tendance à produire des hallucinations à grains fins dans la compréhension culturelle. Nous espérons que ce travail pourrait poser les bases de systèmes d'IA multimodaux plus équitables et culturellement conscients.

## 1 Introduction

Les modèles vision-langage (VLMs) ont réalisé d'excellentes performances dans diverses tâches, telles que les systèmes de questions-réponses visuels et la génération de légendes (OpenAI, 2024b; Hurst et al., 2024; Team et al., 2023; Anthropic, 2024; Wang et al., 2024; Liu et al., 2024b; Chen et al., 2026a,b). Entre-temps, l'un des aspects les plus vitaux de l'expérience humaine, la compréhension culturelle, qui englobe la langue, les valeurs culturelles, les normes sociales, les pratiques culinaires et les expressions artistiques, reste un domaine difficile pour ces modèles (Winata et al., 2024; Adilazuarda et al., 2024; Yang et al., 2025).

Difficultés rencontrées. La compréhension culturelle est essentielle pour les systèmes d'IA destinés à un déploiement mondial, car elle leur permet d'interagir de manière appropriée et sensible avec des utilisateurs de diverses origines culturelles, ethniques et sociales. Cependant, les VLM actuels ont souvent du mal à saisir les significations culturelles plus profondes incorporées dans les symboles et les artefacts. Par exemple, un VLM peut identifier un aigle comme un simple oiseau, négligeant sa signification symbolique en tant qu'emblème national représentant l'esprit et l'identité des États-Unis. Les gestes représentent un défi encore plus complexe : le geste de la main « OK », qui véhicule une signification positive dans les pays nord-américains, est interprété comme offensant dans des pays comme le Brésil et la Turquie (Medhat, 2015). Les mauvaises interprétations des symboles culturellement significatifs peuvent conduire à des malentendus et même offenser.

Ces défis découlent en partie de biais et de limitations inhérents aux données d'entraînement des VLMs : 1) Couverture de domaine biaisée. Les images et les textes de pré-entraînement présentent principalement des scènes quotidiennes génériques ou des environnements naturels, manquant souvent de couverture d'artéfacts, de traditions, de croyances et de sites historiques spécifiques à une culture. Les modèles peuvent échouer à interpréter des symboles culturellement significatifs, en particulier ceux issus de régions sous-représentées. 2) Données centrées sur l'anglais et préjugés occidentaux. Les textes pour le pré-entraînement des VLMs proviennent principalement de contenus en anglais (Naous et al., 2023a ; Jin et al., 2024a), qui représentent majoritairement des cultures bien dotées en ressources et introduisent un biais occidental, limitant ainsi la compréhension qu'ont les modèles des diverses cultures (Young, 2014 ; Deng et al., 2024 ; Chiu et al., 2024).

Relever ces défis est crucial pour développer des systèmes d’IA culturellement conscients qui peuvent interagir efficacement et respectueusement avec les utilisateurs mondiaux. Bien qu’il y ait eu des efforts pour construire de grands modèles linguistiques (LLM) culturellement sensibles grâce à la collecte de données (Shi et al., 2024; Li et al., 2024b; Chiu et al., 2024), l’amélioration des VLM pour la compréhension culturelle en est encore à ses balbutiements. Les corpus culturels multimodaux existants (Romero et al., 2024; Nayak et al., 2024) reposent généralement sur une annotation humaine à petite échelle pour la curation des données, et une telle collecte non systématique manque souvent de représentation régionale et nationale suffisante, ne captant pas la pertinence culturelle profonde. Du point de vue de la modélisation, ils ne peuvent pas fournir un entraînement à grande échelle pour améliorer la perception culturelle des modèles. Du point de vue de l'analyse comparative, ils ont tendance à négliger les régions à faibles ressources et non représentatives, ce qui entraîne une évaluation incomplète et limite la capacité d'analyser les tendances mondiales dans une perspective plus large.

p02-01.png

Figure 1 : Notre pipeline pour collecter CultureVerse et construire CultureVLM.

Ce travail. Nous faisons le premier pas vers l'amélioration de la compréhension culturelle des VLM en introduisant CultureVLM, une série de VLM globalement conscients avec des améliorations ciblées dans plus de 188 pays et régions. Pour soutenir cela, nous développons un cadre évolutif pour la collecte et la construction de données culturelles multimodales (Figure 1), aboutissant à une ressource culturelle multimodale à grande échelle et de haute qualité, CultureVerse. Notre pipeline flexible englobe la collecte d’ensembles de données, la vérification de la qualité et les processus de filtrage, et peut facilement intégrer des langues et des cultures supplémentaires, garantissant à la fois une qualité et une inclusion élevées. Pour permettre une évaluation plus complète des VLMs, nous créons également un ensemble de test non chevauchant, soigneusement sélectionné et vérifié par des experts humains, servant de banc d'essai pour évaluer les performances des VLMs dans les régions sous-dotées en ressources et pour effectuer une analyse mondiale d'un point de vue macro. Notre travail pose une base solide pour le développement de systèmes d'IA plus équitables qui répondent aux besoins des nations en développement, des minorités ethniques et des groupes culturels sous-représentés.

Nos principales conclusions incluent : 1) Les VLM présentent des disparités régionales constantes, favorisant les Amériques et l'Europe par rapport à l'Asie et à l'Afrique ; 2) l'ajustement fin améliore efficacement la perception culturelle et réduit ces écarts sans compromettre les capacités générales ; 3) la compréhension culturelle est généralement corrélée positivement avec la taille du modèle et des données ; et 4) l'ajustement fin culturel démontre une forte généralisation à travers les dimensions culturelles et les jeux de données.

Contributions. Nos contributions sont les suivantes :

Ressource à grande échelle. Nous présentons CultureVerse, un benchmark massif composé de 19,7k concepts culturels et 228k échantillons, couvrant 3 tâches, 188 pays/régions et 15 sujets.

Évaluation complète. Nous évaluons une variété de concepts culturels à travers 16 modèles open-source et propriétaires de différentes échelles, et fournissons des analyses sur différentes tâches.

Amélioration de la compréhension culturelle multimodale. Nous présentons CultureVLM, qui améliore considérablement la compréhension culturelle et les capacités de généralisation tout en maintenant la performance générale.

## 2 Travaux connexes

Biais culturels dans les LLMs et les VLMs. Des recherches récentes se sont de plus en plus concentrées sur les biais culturels présents dans les LLM (Johnson et al., 2022; Naous et al., 2023b; Geert Hofstede, 2010; Masoud et al., 2023; Cao et al., 2023; Liu et al., 2023).

LLMs. La plupart des recherches adoptent des ensembles de données publics à des fins d’amélioration. (Wang et al., 2023) ont introduit un banc d'essai basé sur l'Enquête mondiale sur les valeurs (WVS) (Survey, 2022) et le jeu de données sur la culture politique et la confiance (Mudde, 2016). Les travaux ultérieurs incluent le Cultural Alignment Test (Masoud et al., 2023), NORMSAGE (Fung et al., 2022), WorldValueBench (Zhao et al., 2024), et NORMAD (Rao et al., 2024), chacun s'appuyant sur divers jeux de données existants. D'autres sources incluent CultureAtlas (Fung et al., 2024) et MAPS (Liu et al., 2023), qui ont collecté des données à partir de Wikimedia, tandis que Candle (Nguyen et al., 2023a) et CultureBank (Shi et al., 2024) ont rassemblé des données à partir de médias sociaux incluant TikTok et Reddit. En revanche, il existe une tendance croissante vers l'augmentation de données comme Li et al. (2024b,c). Des travaux récents ont construit des LLM spécifiques à la culture sur des ensembles de données à grande échelle pour l'alignement (Pires et al., 2023; Chan et al., 2023; Nguyen et al., 2023b; Pipatanakul et al., 2023; Abbasi et al., 2023; Lin et Chen, 2023). Plutôt que de recourir à la collecte manuelle des données, Li et coll. (2024b,c) ont proposé des approches rentables pour affiner les LLM spécifiques à la culture grâce à l’augmentation des données.

Tableau 1 : Comparaison de divers ensembles de données culturelles avec des caractéristiques. 'Multi.' indique si l'ensemble de données fournit des questions à multiples facettes plutôt qu'un seul type.

p03-01.png

VLMs. Les VLM font face à une situation plus sévère dans l'obtention de données d'entraînement suffisantes. Une telle recherche est encore préliminaire, avec la plupart des efforts dans la collecte manuelle de données (Liu et al., 2021; Romero et al., 2024; Nayak et al., 2024; Bhatia et al., 2024; Vayani et al., 2024; Baek et al., 2024; Thapliyal et al., 2022). MaRVL (Liu et al., 2021) a construit une hiérarchie de type ImageNet qui représente davantage de langues et de cultures. CVQA (Romero et al., 2024) a proposé un référentiel VQA multilingue culturellement diversifié pour englober une grande variété de contextes linguistiques et culturels, engageant des locuteurs natifs et des experts culturels pour la collecte de données. CulturalVQA (Nayak et al., 2024) a développé un banc d'essai de systèmes de questions-réponses visuels axé sur l'évaluation de la compréhension par les VLMs de contenus culturellement diversifiés et géographiquement spécifiques. GlobalRG (Bhatia et al., 2024) présente deux tâches difficiles : la récupération à travers les universaux culturels et l'ancrage visuel culturellement spécifique. ALM-Bench (Vayani et al., 2024) a porté le nombre de langues des données de test à 100 par traduction automatique à grande échelle.

Toutefois, ces ensembles de données sont souvent construits par échantillonnage aléatoire d’images plutôt que par concept, généralement limités en échelle et en couverture, avec une représentation régionale et nationale insuffisante. Plus critique encore, au niveau du modèle, aucun effort n'a été fait pour développer des VLMs culturellement conscients, posant un obstacle majeur à l'équité de l'IA pour les cultures sous-représentées. En construisant systématiquement des ensembles de données et des modèles à travers des concepts tangibles, nous obtenons à la fois un effort manuel réduit et une évolutivité assurée. Le tableau 1 montre la principale différence entre notre référentiel et les ensembles de données culturelles multimodales existants.

## 3 Construction de CultureVerse

La collecte d’ensembles de données culturelles fiables présente deux défis clés : la diversité et l’évolutivité. Atteindre une couverture complète est particulièrement difficile pour les sujets culturellement diversifiés, en particulier pour les groupes sous-représentés dans le Sud global. La construction et l'annotation de tels ensembles de données nécessiteraient généralement un nombre important de résidents locaux de divers pays et groupes ethniques, ce qui entraînerait une faible évolutivité et des coûts élevés. Les bancs d'essai culturels existants pour les VLMs manquent généralement de représentation adéquate de régions et de communautés diverses, et reflètent souvent un biais envers les cultures dominantes (Liu et al., 2021 ; Romero et al., 2024 ; Oh et al., 2024).

Pour surmonter ces limitations, nous introduisons un pipeline de collecte de données évolutif qui intègre le crawling web automatisé pour l'évolutivité et la diversité avec l'annotation humaine par des experts pour la fiabilité. Notre pipeline (Figure 1) se compose de trois étapes : la collecte de concepts culturels tangibles, la génération de questions-réponses, et l'assurance qualité. Cette approche hybride garantit que notre ensemble de données capture un large éventail de contextes culturels tout en maintenant des normes élevées de qualité et de pertinence des données.

## 3.1 Collecte de concepts culturels tangibles

Pour construire un ensemble complet de concepts culturels, une approche commune consiste à utiliser une stratégie ascendante pour récupérer des connaissances spécialisées à partir de documents Web ouverts. Par exemple, Fung et coll. (2024) commencent par un ensemble initial de sujets culturels (p. ex., l’éducation et les traditions des fêtes), recueillent des documents pertinents de Wikipédia et élargissent leur portée grâce à des connexions liées. Cependant, de nombreux documents qui en résultent décrivent principalement des concepts généraux, abstraits ou de haut niveau, tels que l'art de la Renaissance ou la cuisine méditerranéenne, qui manquent souvent de représentations visuelles spécifiques et sans ambiguïté.

Construction de concepts. Pour surmonter ce problème, nous adoptons une approche descendante, en commençant par 15 catégories culturelles prédéfinies de concepts culturels tangibles tels que la nourriture, les festivals, les monuments et les arts de la scène (Figure 2 et Tableau 2). Ces catégories sont choisies pour capturer des éléments culturellement distinctifs et visuellement reconnaissables adaptés à la récupération et à l'analyse d'images. Nous utilisons ensuite GPT-4o pour traiter tous les documents pertinents de Wikipédia, en extrayant les entités conceptuelles qui correspondent aux 15 catégories prédéfinies. Pour assurer la qualité et la spécificité des entités extraites, nous mettons en œuvre un processus de filtrage en 3 étapes sur les entités conceptuelles extraites: 1) Consolidation des entités. Nous avons unifié les entités en double, en fusionnant celles qui sont identiques ou diffèrent uniquement par la casse, et éliminé les entités présentant des problèmes de formatage ou des irrégularités; 2) Seuillage basé sur la fréquence. Nous n'avons conservé que les entités apparaissant au moins deux fois dans les documents d'un pays, garantissant que ces concepts sont bien reconnus dans leur contexte culturel et évitant les erreurs de formatage ; 3) Affinage des entités. Nous avons filtré les entités trop abstraites ou génériques telles que Imperial Cuisine et celles qui manquent de spécificité régionale distincte, telles que Steak, en utilisant un jugement supplémentaire de GPT-4o. Grâce à ce processus affiné, nous avons sélectionné plus de 19 682 concepts culturels provenant de 188 pays, comme le montre le tableau 12. Notre pipeline garantit que les concepts sélectionnés sont divers et reconnaissables, pertinents pour évaluer les VLM dans la compréhension de la diversité culturelle mondiale.

p04-01.png

Figure 2 : Aperçu de CultureVerse. Il y a plus de 220 000 instances et 19 000 concepts culturels pour l'entraînement et l'évaluation, composés de 3 types différents de questions provenant de 188 pays. (a) La Distribution des Concepts Culturels dans CultureVerse (b) Exemples de Différents Types de Questions

Récupération d'image. En utilisant ces concepts et pays, nous utilisons la recherche d'images de Google pour collecter des images depuis Google pour chaque concept, en obtenant 5 images pour chaque concept. Au cours du développement de CultureVLM, nous avons constaté qu’aucun benchmark existant ne pouvait évaluer adéquatement la performance de nos modèles intermédiaires, car aucun n’offrait une couverture comparable à notre corpus. Par conséquent, nous avons réservé la première image pour un ensemble de test sélectionné par des humains et alloué les images restantes à l'ensemble d'entraînement. Les images de plus de 10 Mo ont été compressées pour garantir la compatibilité.

## 3.2 Génération de questions-réponses

Nous avons conçu trois niveaux de tâches VQA pour évaluer et améliorer la connaissance multiculturelle des VLM:

Les questions de reconnaissance d'images évaluent la capacité des modèles à identifier des concepts culturels dans les images. Une identification précise de ces concepts est fondamentale pour retrouver les connaissances culturelles pertinentes. Étant donné une image et un concept culturel, les modèles répondent à des questions comme "Quel plat se trouve dans l'image ?"

Les questions de connaissances culturelles évaluent plus avant la compréhension approfondie par le modèle du contexte culturel associé aux concepts. Pour chaque concept, nous générons des descriptions complètes, incluant des aspects tels que la localisation, les caractéristiques, l'histoire et la signification culturelle. Ensuite, nous demandons à GPT-4o de formuler une question basée sur l'introduction et l'image pour sonder cette connaissance culturelle sans nommer directement le concept. Ces questions nécessitent que le modèle identifie les concepts culturels et applique divers niveaux de raisonnement, en s'appuyant sur les connaissances culturelles pertinentes pour des réponses précises.

Les questions de compréhension de la scène sont conçues pour évaluer la capacité du modèle d'interpréter, d'interagir et de répondre dans des contextes culturels spécifiques, plutôt que de simplement rappeler des informations factuelles comme dans les deux catégories précédentes. Nous sélectionnons des scénarios avec des éléments culturels ou des caractéristiques représentées dans les images, fournissant des indices contextuels qui mettent au défi les VLM de faire des choix appropriés au contexte. En utilisant les introductions détaillées des étapes précédentes, nous invitons GPT-4o à générer des questions de compréhension basées sur des scénarios. Ces questions nécessitent que le modèle reconnaisse non seulement les concepts culturels, mais applique également un raisonnement contextuel basé sur les connaissances culturelles associées.

p05-01.png

Figure 3 : Différents modèles sur trois tâches (haut), cinq régions (milieu) et trois catégories de concepts (bas).

p05-02.png

Figure 4 : Résultats et analyse de CultureVLM par ajustement sur notre CultureVerse.

## 3.3 Assurance qualité

Nous poursuivons une intégration optimale de l'assistance des LLM et de l'annotation par des experts humains afin de garantir à la fois l'exactitude et la scalabilité dans la construction du jeu de données. Pour garantir la qualité de CultureVerse, chaque concept culturel—ainsi que ses images appariées et ses triplets QA a subi un pipeline de contrôle de qualité rigoureux, au cours duquel les échantillons erronés ont été supprimés ou corrigés. Concrètement, nous avons appliqué plusieurs passes de filtrage basées sur les LLM à l'ensemble du corpus et fait appel à des experts humains pour affiner l'ensemble de test (les détails se trouvent en Annexe C), en nous concentrant sur trois dimensions :

Alignement image-concept. Nous avons évalué si chaque concept culturel représente avec précision la culture de son pays ou de sa région respective et s'il est soit unique à celle-ci, soit largement reconnu au sein de celle-ci. Nous avons commencé par une analyse de fréquence et utilisé GPT-4o pour un premier tri, filtrant efficacement les données moins souhaitables et réduisant considérablement la charge de travail de révision manuelle.

Vérification de la qualité d'image. Nous avons vérifié la qualité de l'image et nous sommes assurés que le concept culturel est présenté avec précision dans l'image, en filtrant les exemples non correspondants ou de mauvaise qualité.

Validation des questions et réponses. Nous avons vérifié que toutes les questions générées sont raisonnables, claires, logiquement solides et ont une seule réponse correcte. Les annotateurs ont affiné les questions et les réponses en supprimant les informations redondantes et en résolvant les ambiguïtés afin de maintenir la clarté et l'exactitude.

Suite au processus d'assurance qualité, nous avons utilisé des annotations humaines pour l'ensemble d'évaluation de CultureVerse tout en appliquant le pipeline d'annotation automatisé à l'ensemble d'entraînement plus vaste. Avec plus de 90 % des échantillons de l'ensemble d'évaluation correctement annotés par le filtrage basé sur les LLM (Annexe C.2), nous concluons que le pipeline est très efficace. Les échantillons restants erronés ou problématiques qui n'ont pas pu être affinés ont été filtrés pour maintenir la qualité élevée de l'ensemble de données.

## 3.4 Discussion sur la scalabilité

Notre approche est notablement plus évolutive et complète que les méthodes existantes qui reposent principalement sur des efforts manuels pour rechercher des concepts culturels, récupérer des images et formuler des questions, augmentant ainsi considérablement les efforts humains au-delà du contrôle de qualité (Chiu et al., 2024 ; Romero et al., 2024 ; Jin et al., 2024b). Ce processus manuel entraîne généralement une couverture limitée ou biaisée en raison de la portée limitée des concepts culturels explorés. Par exemple, certains ensembles de données (Bhatia et al., 2024) ne couvrent que 15 pays avec 40 concepts.

En revanche, notre travail est le premier à faire progresser le nombre de concepts culturels à l'échelle de dizaines de milliers, avec une couverture de ∼ 200 pays/régions (Tableau 12). En outre, notre processus de construction de jeux de données permet une expansion à grande échelle, y compris la récupération d'un plus grand nombre d'images et la synthèse des QA, tels que les QA ouverts, les QA à choix multiples et les QA de raisonnement. Notez que notre travail ne remplace pas les annotations humaines ; l'annotation par des experts reste précieuse, et la combinaison de l'annotation par des experts et du pipeline automatique offre une solution prometteuse pour la collecte massive de données culturelles.

Analyse des ensembles de données. La figure 2 (a) illustre la répartition de trois tâches (section 3.2), 5 continents (188 pays, avec l'Amérique du Nord et du Sud combinés en Amérique) et 15 sujets culturels dans CultureVerse. On trouvera au tableau 12 le décompte détaillé des pays et des concepts. Malgré les données web limitées dans les régions non représentatives, plus de 120 régions produisent encore plus de 30 concepts chacune, offrant une perspective plus complète. Les statistiques détaillées des concepts sont fournies dans le tableau 1. Par rapport aux jeux de données culturels multi-modèles récents, CultureVerse est piloté par des concepts culturels tangibles et présentables, permettant une augmentation d'un ordre de grandeur du nombre de régions, d'images et de questions. Nous validons également l'efficacité des entrées visuelles au sein de notre ensemble de données (section ??), démontrant leur indispensabilité pour les VLM. La figure 2 (b) montre des exemples de trois questions provenant d'un concept, démontrant clairement que différents types de questions évaluent différentes capacités.

## 4 Expériences

## 4.1 Configuration expérimentale

Répartition des données. Pour garantir une évaluation robuste, nous divisons CultureVerse en ensembles d'entraînement et de test pour tous les pays/régions, ce qui nous permet d'évaluer la transférabilité. Nous sélectionnons les concepts culturels les plus courants de l'ensemble des données pour l'ensemble de test, qui a fait l'objet de contrôles de qualité manuels, tandis que l'ensemble d'entraînement comprend tous les concepts culturels. Nous avons veillé à ce que les images des ensembles d'entraînement et de test ne se chevauchent pas pour éviter les fuites de données. Plus de détails sont dans l'Annexe. B.1.

Modèles et hyperparamètres. Nous évaluons CultureVerse sur 14 VLM open-source et 2 VLM propriétaires. Pour les questions à choix multiples, nous utilisons le décodage par recherche gloutonne pour des prédictions déterministes. Nous utilisons vllm (Kwon et al., 2023) et lmdeploy (Contributors, 2023) pour accélérer l'inférence. Nous rapportons l'exactitude en suivant les travaux précédents (Liu et al., 2024b). Plus de détails se trouvent à l'annexe B.1.

## 4.2 Principaux résultats

Les principaux résultats se trouvent dans la Figure 3 avec des détails dans l'Appendice B.2. Nos principales conclusions sont les suivantes.

Caractéristiques de la tâche : La sensibilité culturelle dépasse la reconnaissance d'image et de détails. Du point de vue de la tâche, nous observons que la reconnaissance d'images et les questions de connaissances culturelles posent des défis comparables aux VLM. La reconnaissance d'image teste la capacité des VLM à identifier des objets ou des concepts culturellement spécifiques, qui repose fortement sur des données d'image diverses et pertinentes (Pouget et al., 2024). Par exemple, pour reconnaître des aliments traditionnels comme le kimchi en Corée ou des vêtements régionaux comme le sari en Inde, le modèle doit avoir rencontré des paires image-texte similaires dans ses données d’apprentissage. En revanche, les questions sur les connaissances culturelles évaluent la compréhension du modèle d'éléments culturels plus larges, tels que la signification d'un festival comme Diwali ou le symbolisme d'une enveloppe rouge pendant le Nouvel An lunaire. Fait intéressant, dans la tâche de compréhension de scène, qui intègre des images avec un contexte de fond (par exemple, une scène de cérémonie du thé japonaise ou un défilé de Carnaval brésilien), les VLMs tendent à générer des réponses culturellement appropriées, évitant les sorties inappropriées ou culturellement insensibles. Cela peut être attribué à la sensibilité multiculturelle inhérente du modèle et à son alignement avec un entraînement éthique et de réduction des préjudices.

Disparités régionales : meilleure performance dans les cultures occidentales. Une disparité régionale dominante est observée entre tous les modèles : les VLM démontrent la plus forte compréhension culturelle des Amériques, suivies de l'Europe et de l'Océanie. Cette tendance reflète la dominance des données en anglais centrées sur le Nord global, entraînant une focalisation disproportionnée sur le contenu culturel occidental. Le paysage culturel relativement homogène de l'Amérique du Nord, combiné à un nombre moindre de pays, contribue à une meilleure performance des modèles. En revanche, l'Asie et l'Afrique présentent des résultats significativement plus faibles, probablement en raison de la rareté des données numérisées en anglais et de la grande diversité culturelle dans ces régions.

p07-01.png

Figure 5 : Généralisation et robustesse. À gauche : Performance de CultureVLM (axe des y) évaluée sur différents continents (axe des x). CultureVLM obtient les meilleures performances pour les contextes intra-distribution, tout en démontrant une forte généralisabilité pour les contextes hors domaine. À droite : CultureVLM ajusté finement sur différentes catégories (axe des x) et évalué sur d'autres (axe des y). CHT désigne le patrimoine culturel et les traditions; HL désigne l'histoire et les monuments; et NELR désigne l'environnement naturel et les ressources locales.

Faible compréhension de l'histoire et des monuments. Les VLM présentent généralement une reconnaissance et une compréhension plus faibles des concepts culturels liés à l'histoire et aux monuments. La raison principale est la quantité relativement limitée de données disponibles sur Internet concernant les figures historiques et les monuments. En outre, reconnaître un monument nécessite généralement des données d'entraînement issues de multiples perspectives pour former une compréhension complète.

Variabilité des performances selon le niveau du modèle. Les modèles propriétaires continuent de surpasser leurs homologues open source, avec GPT-4o obtenant les meilleurs résultats. Bien que les modèles plus grands tendent à démontrer de meilleures performances, la taille seule n'est pas le facteur déterminant. Par exemple, les variantes de taille de LLaVA-1.5 et Qwen2-VL montrent des performances similaires. Les connaissances culturelles résident souvent dans la mémoire du modèle, un aspect négligé dans le développement des VLM (Ananthram et al., 2024). Ainsi, les modèles plus petits (par exemple, Phi-3-Vision) avec des données d'entraînement comparables peuvent déjà montrer une forte compréhension culturelle en utilisant des données d'entraînement similaires à celles des modèles plus grands.

p07-02.png

Figure 6 : Performance des modèles open source et propriétaires sur les ensembles de données VQA généraux. La base fait référence au modèle original, tandis que Finetuned fait référence au modèle adapté à l'aide de notre CultureVerse.

Réponse directe v.s. raisonnement par étapes. Pour la reconnaissance d'images, nous comparons deux méthodes de prompt : 1) identifier directement le concept culturel, et 2) fournir une description détaillée suivie d'une analyse pour dériver la réponse. Comme le montre la figure 4a, nous constatons que le raisonnement par étapes n'améliore pas la reconnaissance culturelle et, dans la plupart des cas, nuit considérablement à la performance. En analysant les réponses, nous observons que les VLMs présentent fréquemment des hallucinations (Bai et al., 2024; Tonmoy et al., 2024; Agarwal et al., 2024) lors des explications étape par étape, comme le montre la Figure 9. Cette faible robustesse suggère que, bien que les VLM aient pu rencontrer des images similaires au cours de l'entraînement et les avoir associées à certains concepts, il leur manque peut-être une compréhension plus approfondie des détails et des composantes qui composent ces concepts.

## 4.3 Entraînement de CultureVLM

Nous avons affiné trois modèles: LLaVA-1.5, Phi-3-Vision et LLaMa-3.2-Vision, avec les résultats présentés dans la figure 4b. Les connaissances culturelles, contrairement aux tâches de raisonnement telles que les mathématiques et le codage, sont relativement plus faciles à améliorer en tant que forme de perception basée sur la mémoire. Par conséquent, tous les modèles ont obtenu des améliorations constantes et substantielles, atteignant des niveaux de performance comparables à ceux des modèles à source fermée, avec les gains les plus significatifs observés en Asie et en Afrique, favorisant ainsi l'équilibre interrégional (Tableau 9). Nous avons également réalisé des études d'ablation pour analyser l'impact de la taille des données d'ajustement fin et de la température de décodage.

Impact de la taille des données d'ajustement fin. Nous faisons varier le nombre d'exemples d'ajustement fin parmi [5%, 20%, 50%, 75%, 100%]. Les figures 4c et 4d montrent que la performance du modèle diminue à mesure que les données d'entraînement sont réduites. Cependant, la baisse est minime, ce qui indique que même une petite quantité de données d'entraînement peut améliorer efficacement la sensibilité multiculturelle du modèle.

p08-01.png

Figure 7 : Résultats sur CVQA (Romero et al., 2024).

Impact de la température de décodage. Nous évaluons les performances des modèles originaux et des CultureVLMs sous différentes températures et paramètres de décodage dans l'Appendice B.3. On constate que les VLM sont plus performants lorsque la température est plus basse et que la diversité du décodage est réduite. Cependant, lorsque la température atteint 1,0, on observe une baisse notable et attendue des performances.

## 4.4 Généralisation et robustesse

Pour évaluer la généralisabilité des VLMs dans des contextes multiculturels, nous avons partitionné les données d'entraînement par continents (Amériques, Asie, Europe, Afrique, Océanie) et affiné LLaVA-1.5-7B (Liu et al., 2024b) sur chaque sous-ensemble. Le tableau 10 en annexe illustre la performance de chaque modèle entraîné sur des données continentales spécifiques et testé dans toutes les régions, et la figure 5 montre les résultats agrégés.

Généralisation intra- et intercontinentale. Les valeurs diagonales représentent les cas où le modèle a été entraîné et évalué sur des données du même continent, donnant systématiquement les scores les plus élevés. Notamment, l'Asie a obtenu la meilleure performance (90,8), suivie de près par l'Europe et les Amériques (90,5), indiquant une forte spécialisation régionale. De plus, les valeurs hors diagonale révèlent la capacité des modèles à généraliser à travers les régions. Bien que les scores transrégionaux soient généralement plus faibles, le modèle présente toujours une transférabilité raisonnable. L'ajustement fin sur l'Océanie, cependant, a entraîné la plus faible baisse moyenne de performance, de 85,2 à 75,0, ce qui suggère une distribution distincte des données pour cette région.

Robustesse à travers les concepts. Nous avons regroupé les 15 concepts en 3 classes: Patrimoine culturel et traditions (CHT), Histoire et monuments (HL), et Environnement naturel et ressources locales (NELR) en utilisant GPT-4o. Nous avons ensuite effectué un entraînement dans chaque groupe et évalué sur tous les groupes. Les correspondances spécifiques des catégories se trouvent en Annexe A. Comme le montre la Figure 5 (à droite), les modèles ont généralement les meilleures performances lorsqu'ils sont entraînés et évalués dans la même catégorie (intra-distribution). Le modèle affiné sur HL présente une plus grande généralisation, atteignant une performance moyenne de 87,8, par rapport à NELR (84,3). Les scores élevés hors diagonale, tels que le score de 87,2 de CultureVLM-HL lorsqu'il est testé sur CHT, indiquent un transfert de connaissances important entre les catégories, en particulier entre les classes apparentées.

Généralisation inter-jeux de données. Nous avons également évalué la généralisation de CultureVLM pour le raisonnement. Nous avons testé LLaVA-1.5-7B sur CVQA (Romero et al., 2024) et CulturalVQA (Nayak et al., 2024) avant et après réglage fin, comme le montrent la figure 7 et le tableau 5. CultureVLM réalise des améliorations dans la plupart des cultures et obtient une amélioration de 22,56% en moyenne sur CulturalVQA, ce qui peut être attribué à la couverture complète de notre ensemble de données sur les nations et les cultures mondiales, ce qui indique le potentiel de CultureVLM pour la recherche culturelle.

## 4.5 Oubli catastrophique et étude de cas

L'oubli catastrophique (Kirkpatrick et al., 2017) se produit lorsqu'un modèle perd des connaissances précédemment apprises lorsqu'il est entraîné sur de nouvelles informations, surtout lorsque les nouvelles données divergent significativement des données de pré-entraînement. Pour évaluer cela, nous évaluons les modèles sur des benchmarks VQA standard, y compris ScienceQA (Saikh et al., 2022), TextVQA (Singh et al., 2019), MMLU (Hendrycks et al., 2020) et MathVista (Lu et al., 2024) pour déterminer si le processus d’acquisition des connaissances culturelles diminue par inadvertance leur compréhension des concepts de bon sens général. Les résultats de la figure 6 révèlent que CultureVLM influence simplement les tâches VLM générales, indiquant sa polyvalence.

La figure 9 montre les réponses de LLaVA et de CultureVLM. Nous incorporons des explications étendues dans les données d'entraînement, enrichissant CultureVLM d'une connaissance substantielle qui améliore sa capacité de reconnaissance et de compréhension culturelle. Plus d'analyses et d'études de cas se trouvent en annexe D.

## 5 Conclusion

Nous avons construit CultureVerse, une ressource multimodale à grande échelle pour la compréhension culturelle VLM. L'évaluation montre d'importantes disparités de performance entre les régions et les tâches, mettant en évidence les biais culturels des VLM et leur faible performance dans les régions sous-représentées. Le CultureVLM affiné a amélioré la perception culturelle et la généralisation interculturelle. Nos résultats soulignent l'importance de données d'entraînement culturellement diverses et fournissent des informations exploitables pour améliorer les VLMs.

## Limites

Nous reconnaissons plusieurs limitations. Tout d'abord, nous utilisons la langue comme substitut des frontières culturelles, en extrayant principalement des connaissances et des informations à partir de documents Wikipedia. Cependant, Wikipédia elle-même comporte des biais initiaux potentiels, et notre pipeline d'extraction de connaissances peut également introduire des biais involontaires. De plus, la richesse de la culture dépasse la langue et est mieux capturée à travers plusieurs dimensions telles que les accents, les normes sociales, les rituels et les pratiques quotidiennes. Nous adoptons cette simplification pour aborder de manière pragmatique les défis bien documentés de la définition formelle des contextes culturels, à la suite de précédents dans des travaux antérieurs (Li et al., 2024b; Appadurai, 1996; Myung et al., 2024). Notre pipeline est flexible pour intégrer des langues et des cultures supplémentaires. Deuxièmement, l'ensemble de données actuel manque de support multilingue. La plupart des modèles de fondation actuels présentent de faibles capacités multilingues, donc l'ajustement fin sur des données culturelles multilingues est moins efficace que sur des données en anglais (Li et al., 2024b). Par conséquent, les données en anglais fournies actuellement sont également opportunes et précieuses. Troisièmement, CultureVerse ne contient que des questions à choix multiples. Explorer les questions ouvertes pourrait également offrir des avenues supplémentaires pour l'évaluation.

De plus, notre pipeline de construction de données s'appuie sur GPT-4o pour l'extraction et le filtrage structurés, ce qui peut propager des biais subtils du modèle. Nous atténuons cela en ancrant l'extraction dans des documents Wikipedia et en appliquant une vérification humaine sur les données d'évaluation, mais reconnaissons cette dépendance comme une limitation. L’ensemble de données est également déséquilibré entre les continents, l’Afrique et l’Océanie étant considérablement sous-représentées. Bien que l'échantillonnage ciblé de notre pipeline atténue partiellement ce déséquilibre, celui-ci reflète en fin de compte les propres biais de couverture de Wikipedia. L'intégration des éditions non-anglaises de Wikipédia et des bases de connaissances locales pourrait améliorer la couverture mondiale dans les travaux futurs.

## Déclaration éthique

Pour notre corpus et nos modèles, nous avons mis en œuvre plusieurs mesures de protection, telles que le filtrage et le tri du contenu, afin de prévenir tout préjudice potentiel pour les individus ou les groupes. Étant donné la sensibilité sociale des recherches sur la compréhension culturelle, nous tenons à réitérer que toutes les données et tous les modèles sont destinés uniquement à des fins de recherche.

Nous avons utilisé ChatGPT et Grammarly pour polir la langue du manuscrit. Les LLMs ont été employés uniquement à des fins de raffinement et d'édition linguistiques, telles que l'amélioration de la lisibilité et de la clarté. Ils n'ont joué aucun rôle dans la formulation des idées de recherche, de la méthodologie ou de l'analyse. Les auteurs assument la pleine responsabilité de tout le contenu.

## Notes

* Auteurs correspondants.

1 Le code et les scripts peuvent être trouvés à: https://github.com/NLP2CT/CultureVLM

2 GPT-4o a une forte performance pour la compréhension culturelle basée sur le texte (Li et al., 2024c).

3 En ce qui concerne la compréhension d’images culturelles, GPT-4o peut être moins performant, ce qui justifie l’assurance qualité au §3.3.

4 https://github.com/haotian-liu/LLaVA.

5 https://github.com/microsoft/Phi-3CookBook.

6 https://github.com/meta-llama/llama-recipes/blob/main/recipes/quickstart/finetuning/finetune_vision_model.md.

## Références

Mohammad Amin Abbasi, Arash Ghafouri, Mahdi Firouzmandi, Hassan Naderi, and Behrouz Minaei Bidgoli. 2023. Persianllama: Towards building first persian large language model. arXiv:2312.15713.

Marah Abdin, Sam Ade Jacobs, Ammar Ahmad Awan, Jyoti Aneja, Ahmed Awadallah, Hany Awadalla, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Harkirat Behl, and 1 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. arXiv:2404.14219.

Muhammad Farid Adilazuarda, Sagnik Mukherjee, Pradhyumna Lavania, Siddhant Singh, Ashutosh Dwivedi, Alham Fikri Aji, Jacki O'Neill, Ashutosh Modi, and Monojit Choudhury. 2024. Towards measuring and modeling" culture" in llms: A survey. arXiv:2403.15412.

Vibhor Agarwal, Yiqiao Jin, Mohit Chandra, Munmun De Choudhury, Srijan Kumar, and Nishanth Sastry. 2024. Medhalu: Hallucinations in responses to healthcare queries by large language models. arXiv:2409.19492.

Pravesh Agrawal, Szymon Antoniak, Emma Bou Hanna, Baptiste Bout, Devendra Chaplot, Jessica Chudnovsky, Diogo Costa, Baudouin De Monicault, Saurabh Garg, Theophile Gervet, and 1 others. 2024. Pixtral 12b. arXiv:2410.07073.

Amith Ananthram, Elias Stengel-Eskin, Mohit Bansal, and Kathleen McKeown. 2024. See it from my perspective: How language affects cultural bias in image understanding. arXiv preprint arXiv:2406.11665.

Anthropic. 2024. Claude 3.5 sonnet.

Arjun Appadurai. 1996. Modernity at large: Cultural dimensions of globalization. U of Minnesota P.

Yujin Baek, ChaeHun Park, Jaeseok Kim, Yu-Jung Heo, Du-Seong Chang, and Jaegul Choo. 2024. Evaluating visual and cultural interpretation: The k-viscuit benchmark with human-vlm collaboration. arXiv preprint arXiv:2406.16469.

Zechen Bai, Pichao Wang, Tianjun Xiao, Tong He, Zongbo Han, Zheng Zhang, and Mike Zheng Shou. 2024. Hallucination of multimodal large language models: A survey. arXiv:2404.18930.

Mehar Bhatia, Sahithya Ravi, Aditya Chinchure, Eunjeong Hwang, and Vered Shwartz. 2024. From local concepts to universals: Evaluating the multicultural understanding of vision-language models. arXiv:2407.00263.

Y Cao, L Zhou, S Lee, L Cabello, M Chen, and D Hershcovich. 2023. Assessing cross-cultural alignment between chatgpt and human societies: An empirical study. arxiv. Preprint posted online on March, 31.

Alex J Chan, José Luis Redondo García, Fabrizio Silvestri, Colm O'Donnel, and Konstantina Palla. 2023. Harmonizing global voices: Culturally-aware models for enhanced content moderation. arXiv:2312.02401.

Guanhua Chen, Chuyue Huang, Yutong Yao, Shudong Liu, Xueqing Song, Lidia S. Chao, and Derek F. Wong. 2026a. From scenes to elements: Multigranularity evidence retrieval for verifiable multimodal RAG. CoRR, abs/2605.15019.

Guanhua Chen, Yutong Yao, Shenghe Sun, Ci-Jun Gao, Shudong Liu, Lidia S. Chao, Feng Wan, and Derek F. Wong. 2026b. Chain-of-procedure: Hierarchical visual-language reasoning for procedural QA. CoRR, abs/2605.14928.

Zhe Chen, Jiannan Wu, Wenhai Wang, Weijie Su, Guo Chen, Sen Xing, Muyan Zhong, Qinglong Zhang, Xizhou Zhu, Lewei Lu, Bin Li, Ping Luo, Tong Lu, Yu Qiao, and Jifeng Dai. 2023. Internvl: Scaling up vision foundation models and aligning for generic visual-linguistic tasks. arXiv:2312.14238.

Yu Ying Chiu, Liwei Jiang, Bill Yuchen Lin, Chan Young Park, Shuyue Stella Li, Sahithya Ravi, Mehar Bhatia, Maria Antoniak, Yulia Tsvetkov, Vered Shwartz, and 1 others. 2024. Culturalbench: a robust, diverse and challenging benchmark on measuring the (lack of) cultural knowledge of llms. arXiv:2410.02677.

LMDeploy Contributors. 2023. Lmdeploy: A toolkit for compressing, deploying, and serving llm. https://github.com/InternLM/lmdeploy.

Chengyuan Deng, Yiqun Duan, Xin Jin, Heng Chang, Yijun Tian, Han Liu, Henry Peng Zou, Yiqiao Jin, Yijia Xiao, Yichen Wang, and 1 others. 2024. Deconstructing the ethics of large language models from long-standing issues to new-emerging dilemmas. arXiv:2406.05392.

Yi Fung, Ruining Zhao, Jae Doo, Chenkai Sun, and Heng Ji. 2024. Massively multi-cultural knowledge acquisition & lm benchmarking. arXiv:2402.09369.

Yi R Fung, Tuhin Chakraborty, Hao Guo, Owen Rambow, Smaranda Muresan, and Heng Ji. 2022. Normsage: Multi-lingual multi-cultural norm discovery from conversations on-the-fly. arXiv:2210.08604.

Michael Minkov Geert Hofstede, Gert Jan Hofstede. 2010. Cultures and Organizations: Software of the Mind, Third Edition. McGraw Hill Professional.

Team GLM, Aohan Zeng, Bin Xu, Bowen Wang, Chenhui Zhang, Da Yin, Diego Rojas, Guanyu Feng, Hanlin Zhao, Hanyu Lai, Hao Yu, Hongning Wang, Jiadai Sun, Jiajie Zhang, Jiale Cheng, Jiayi Gui, Jie Tang, Jing Zhang, Juanzi Li, and 37 others. 2024. Chatglm: A family of large language models from glm-130b to glm-4 all tools. Preprint, arXiv:2406.12793.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. arXiv preprint arXiv:2009.03300.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv:2410.21276.

Yiqiao Jin, Mohit Chandra, Gaurav Verma, Yibo Hu, Munmun De Choudhury, and Srijan Kumar. 2024a. Better to ask in english: Cross-lingual evaluation of large language models for healthcare queries. In Web Conference, pages 2627–2638.

Yiqiao Jin, Minje Choi, Gaurav Verma, Jindong Wang, and Srijan Kumar. 2024b. Mm-soc: Benchmarking multimodal large language models in social media platforms. In ACL.

Rebecca L Johnson, Giada Pistilli, Natalia MenédezGonzález, Leslye Denisse Dias Duran, Enrico Panai, Julija Kalpokiene, and Donald Jay Bertulfo. 2022. The ghost in the machine has an american accent: value conflict in gpt-3. arXiv:2203.07785.

James Kirkpatrick, Razvan Pascanu, Neil Rabinowitz, Joel Veness, Guillaume Desjardins, Andrei A Rusu, Kieran Milan, John Quan, Tiago Ramalho, Agnieszka Grabska-Barwinska, and 1 others. 2017. Overcoming catastrophic forgetting in neural networks. PNAS, 114(13):3521–3526.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In SIGOPS.

Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, and 1 others. 2024a. Llava-onevision: Easy visual task transfer. arXiv:2408.03326.

Cheng Li, Mengzhou Chen, Jindong Wang, Sunayana Sitaram, and Xing Xie. 2024b. Culturellm: Incorporating cultural differences into large language models. In NeurIPS.

Cheng Li, Damien Teney, Linyi Yang, Qingsong Wen, Xing Xie, and Jindong Wang. 2024c. Culturepark: Boosting cross-cultural understanding in large language models. In NeurIPS.

Yen-Ting Lin and Yun-Nung Chen. 2023. Taiwan llm: Bridging the linguistic divide with a culturally aligned language model. arXiv:2311.17487.

Chen Cecilia Liu, Fajri Koto, Timothy Baldwin, and Iryna Gurevych. 2023. Are multilingual llms culturally-diverse reasoners? an investigation into multicultural proverbs and sayings. arXiv:2309.08591.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021. Visually grounded reasoning across languages and cultures. arXiv:2109.13238.

Haotian Liu, Chunyuan Li, Yuheng Li, and Yong Jae Lee. 2024a. Improved baselines with visual instruction tuning. In CVPR, pages 26296–26306.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2024b. Visual instruction tuning. NeurIPS, 36.

Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, Michel Galley, and Jianfeng Gao. 2024. Mathvista: Evaluating mathematical reasoning of foundation models in visual contexts. In International Conference on Learning Representations (ICLR).

Reem I Masoud, Ziquan Liu, Martin Ferianc, Philip Treleaven, and Miguel Rodrigues. 2023. Cultural alignment in large language models: An explanatory analysis based on hofstede's cultural dimensions. arXiv:2309.12342.

Noha Medhat. 2015. 8 normal signs and gestures that can be offensive in the middle east. StepFeed. Retrieved 25 February 2019.

Meta. 2024. Llama 3.2. https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices.

Cas Mudde. 2016. The 2012 stein rokkan lecture: Three decades of popu list radical right parties in western europe: so what? In The Populist Radical Right, pages 545–558. Routledge.

Junho Myung, Nayeon Lee, Yi Zhou, Jiho Jin, Rifki Afina Putri, Dimosthenis Antypas, Hsuvas Borkakoty, Eunsu Kim, Carla Perez-Almendros, Abinew Ali Ayele, and 1 others. 2024. Blend: A benchmark for llms on everyday knowledge in diverse cultures and languages. arXiv:2406.09948.

Tarek Naous, Michael J Ryan, Anton Lavrouk, Mohit Chandra, and Wei Xu. 2023a. Readme++: Benchmarking multilingual language models for multi-domain readability assessment. In EMNLP.

Tarek Naous, Michael J Ryan, and Wei Xu. 2023b. Having beer after prayer? measuring cultural bias in large language models. arXiv:2305.14456.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd van Steenkiste, Lisa Anne Hendricks, Karolina Stańczak, and Aishwarya Agrawal. 2024. Benchmarking vision language models for cultural understanding. arXiv:2407.10920.

Tuan-Phong Nguyen, Simon Razniewski, Aparna Varde, and Gerhard Weikum. 2023a. Extracting cultural commonsense knowledge at scale. In Web Conference, pages 1907–1917.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, and 1 others. 2023b. Seallms–large language models for southeast asia. arXiv:2312.00738.

Sejoon Oh, Yiqiao Jin, Megha Sharma, Donghyun Kim, Eric Ma, Gaurav Verma, and Srijan Kumar. 2024. Uniguard: Towards universal safety guardrails for jailbreak attacks on multimodal large language models. arXiv preprint arXiv:2411.01703.

OpenAI. 2024a. Gpt-4o.

OpenAI. 2024b. Gpt-4v.

Kunat Pipatanakul, Phatrasek Jirabovonvisut, Potsawee Manakul, Sittipong Sripaisarnmongkol, Ruangsak Patomwong, Pathomporn Chokchainant, and Kasima Tharnpipitchai. 2023. Typhoon: Thai large language models. arXiv:2312.13951.

Ramon Pires, Hugo Abonizio, Thales Sales Almeida, and Rodrigo Nogueira. 2023. Sabiá: Portuguese large language models. In Brazilian Conference on Intelligent Systems, pages 226–240. Springer.

Angéline Pouget, Lucas Beyer, Emanuele Bugliarello, Xiao Wang, Andreas Steiner, Xiaohua Zhai, and Ibrahim M Alabdulmohsin. 2024. No filter: Cultural and socioeconomic diversity in contrastive vision-language models. Advances in Neural Information Processing Systems, 37:106474–106496.

Abhinav Rao, Akhila Yerukola, Vishwa Shah, Katharina Reinecke, and Maarten Sap. 2024. Normad: A benchmark for measuring the cultural adaptability of large language models. arXiv:2404.12464.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. arXiv:2406.05967.

Tanik Saikh, Tirthankar Ghosal, Amish Mittal, Asif Ekbal, and Pushpak Bhattacharyya. 2022. Scienceqa: a novel resource for question answering on scholarly articles. International Journal on Digital Libraries, 23(3):289–301.

Weiyan Shi, Ryan Li, Yutong Zhang, Caleb Ziems, Raya Horesh, Rogério Abreu de Paula, Diyi Yang, and 1 others. 2024. Culturebank: An online community-driven knowledge base towards culturally aware language technologies. arXiv:2404.15238.

Amanpreet Singh, Vivek Natarajan, Meet Shah, Yu Jiang, Xinlei Chen, Dhruv Batra, Devi Parikh, and Marcus Rohrbach. 2019. Towards vqa models that can read. In CVPR, pages 8317–8326.

World Values Survey. 2022. World values survey. https://www.worldvaluessurvey.org/wvs.jsp.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, and 1 others. 2023. Gemini: a family of highly capable multimodal models. arXiv:2312.11805.

Ashish V Thapliyal, Jordi Pont Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 715–729.

SM Tonmoy, SM Zaman, Vinija Jain, Anku Rani, Vipula Rawte, Aman Chadha, and Amitava Das. 2024. A comprehensive survey of hallucination mitigation techniques in large language models. arXiv:2401.01313.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kuckreja, and 1 others. 2024. All languages matter: Evaluating lmms on culturally diverse 100 languages. arXiv preprint arXiv:2411.16508.

Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, and 1 others. 2024. Qwen2-vl: Enhancing vision-language model's perception of the world at any resolution. arXiv:2409.12191.

Wenxuan Wang, Wenxiang Jiao, Jingyuan Huang, Ruyi Dai, Jen-tse Huang, Zhaopeng Tu, and Michael R Lyu. 2023. Not all countries celebrate thanksgiving: On the cultural dominance in large language models. arXiv:2310.12481.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Yutong Wang, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, and 1 others. 2024. Worldcuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. arXiv:2410.12705.

Xinyi Yang, Runzhe Zhan, Shu Yang, Junchao Wu, Lidia S Chao, and Derek F Wong. 2025. Rethinking prompt-based debiasing in large language model. In Findings of the Association for Computational Linguistics: ACL 2025, pages 26538–26553.

Yuan Yao, Tianyu Yu, Ao Zhang, Chongyi Wang, Junbo Cui, Hongji Zhu, Tianchi Cai, Haoyu Li, Weilin Zhao, Zhihui He, and 1 others. 2024. Minicpm-v: A gpt-4v level mllm on your phone. arXiv:2408.01800.

Alex Young. 2014. Western theory, global world: Western bias in international theory. Harvard International Review, pages 29–31.

Wenlong Zhao, Debanjan Mondal, Niket Tandon, Danica Dillion, Kurt Gray, and Yuling Gu. 2024. Worldvaluesbench: A large-scale benchmark dataset for multi-cultural value awareness of language models. arXiv:2404.16308.

## A Détails du jeu de données CultureVerse

Le tableau 2 présente la définition des concepts culturels dans notre ensemble de données. Le tableau 12 montre le nombre de concepts issus de l'ensemble d'évaluation dans différents pays. Au total, nous avons 11 085 échantillons d'évaluation et 19 682 échantillons d'entraînement provenant de 188 pays/régions.

## B Détails expérimentaux et résultats

## B.1 Configuration de l'expérience

Modèles d'évaluation. Nous effectuons des évaluations sur les modèles suivants: (a) modèles open source incluant LLaVA-1.5 (Liu et al., 2024a), LLaVA-1.6-Mistral-7B-Instruct (Liu et al., 2024b), LLaVA-OneVision (Li et al., 2024a), LLaMA-3.2-Vision (Meta, 2024), Qwen2-VL (Wang et al., 2024), InternVL-2 (Chen et al., 2023), Phi-3-Vision (Abdin et al., 2024), MiniCPM-Llama3-V-2.5 (Yao et al., 2024), GLM-4V (GLM et al., 2024), Pixtral 12B (Agrawal et al., 2024) ; (b) modèles propriétaires tels que GPT-4o (OpenAI, 2024a), Gemini-1.5-Pro (Team et al., 2023).

Configuration d'évaluation. Pour LLaVA-1.5, LLaMA-3.2-Vision et InternVL-2, nous utilisons lmdeploy (Contributors, 2023) pour l'accélération de l'inférence. Pour les autres modèles, nous utilisons vllm (Kwon et al., 2023) pour l'accélération de l'inférence. Pour les modèles avant et après le réglage fin, nous utilisons la même boîte à outils d'accélération pour prévenir tout impact potentiel. Le nombre de questions diffère selon les trois tâches. Cela s'explique par le fait que la génération de questions sur les connaissances culturelles et le raisonnement de scénario est plus complexe, et dans certains cas, GPT-4o a refusé de fournir des réponses, rendant impossible la génération de questions valides. Pour les questions de reconnaissance d'image, nous utilisons directement les questions et les options comme invites. Pour les questions de connaissances culturelles et de compréhension de la scène, nous utilisons des invites de raisonnement par étapes pour faciliter l'explication du raisonnement. Les invites sont disponibles dans l'Appendice E. Pour tous les modèles propriétaires, nous utilisons les hyper-paramètres par défaut, en fixant la température à 0 et le nombre maximal de tokens à 1 024. Pour tous les modèles open-source, do_sample est défini sur False, max_gen_len est défini sur 512 et la température est définie sur 0,01.

Configuration d'entraînement. Nous utilisons les scripts d'entraînement officiels de LLaVA, Phi et LLaMA pour l'entraînement des modèles, en respectant largement les hyperparamètres d'origine, à l'exception de l'ajustement approprié de la taille de lot pour s'adapter à la capacité de mémoire GPU. Pour LLaVA-1.5, un taux d'apprentissage de 2 × 10<sup>−5</sup> est utilisé, sans décroissance de poids appliquée (0.0). Le taux d'apprentissage a suivi un programme cosinus, augmentant progressivement pendant la phase initiale avec un ratio de préchauffage de 0.03. Pour Phi-3, nous utilisons un taux d'apprentissage de 4 × 10<sup>−5</sup> et une décroissance de poids de 0,01. Un planificateur de taux d'apprentissage linéaire est utilisé, avec 50 étapes de préchauffage pour stabiliser la phase initiale d'entraînement. Pour LLaMA-3.2, l'ajustement fin est effectué en utilisant un taux d'apprentissage de 1 × 10<sup>−5</sup> sans décroissance de poids (0.0). Une décroissance multiplicative du taux d'apprentissage est appliquée après chaque époque, avec une valeur gamma de 0,85. Les tailles de lot sont fixées à 64, 16 et 32 respectivement. Tous les modèles sont entraînés pendant une époque sur l'ensemble d'entraînement et entièrement ajustés sur 4×A100 80 Go GPU. Pour les données d'entraînement, bien que nous ne réalisions pas d'annotation humaine à grande échelle, nous synthétisons les données en utilisant uniquement des concepts ayant passé soit le contrôle de qualité GPT-4o, soit le contrôle de qualité humain, améliorant ainsi significativement l'exactitude du jeu de données. Les invites utilisées pour le contrôle de qualité GPT peuvent être trouvées dans l'Appendice E.

p13-01.png

Figure 8: Impact des différentes températures de décodage sur les performances.

## B.2 Résultats principaux détaillés

Des résultats détaillés sur les différentes tâches, continents et catégories culturelles peuvent être trouvés dans le tableau 3.

## B.3 Résultats détaillés de l'ajustement fin

Les résultats détaillés des modèles affinés sont présentés au tableau 4. Des résultats détaillés pour les différents réglages de température peuvent être trouvés dans la figure 8. Les résultats détaillés sur la généralisation du modèle ajusté finement dans différentes régions et pour différentes catégories peuvent être trouvés dans le Tableau 10 et le Tableau 11. Les résultats détaillés des modèles avant et après ajustement sur le benchmark général VQA sont présentés dans le tableau 6.

p14-01.png

Tableau 2 : Concepts recueillis, leurs catégories générales et descriptions dans l'ensemble de données.

p14-02.png

Tableau 3 : Exactitude zero-shot sur les modèles open source et propriétaires à travers trois tâches, cinq continents et trois catégories. CHT désigne le Patrimoine Culturel et les Traditions ; HL désigne l'Histoire et les Monuments ; et NELR désigne l'Environnement Naturel et les Ressources Locales.

p14-03.png

Tableau 4 : Performance des modèles ajustés sur trois tâches, cinq continents et trois catégories. CHT désigne le Patrimoine Culturel et les Traditions ; HL désigne l'Histoire et les Monuments ; et NELR désigne l'Environnement Naturel et les Ressources Locales.

p15-01.png

Tableau 5 : CultureVLM (basé sur LLaVa-7B) a réalisé une amélioration de 22,56 % sur CultureVQA (Nayak et al., 2024). Ces résultats ont été obtenus grâce à une évaluation que nous avons demandée à l'équipe de CulturalVQA.

p15-02.png

Tableau 6 : Performance des modèles avant et après ajustement fin sur des jeux de données généraux de VQA. Base fait référence au modèle original, tandis que Finetuned fait référence au modèle adapté à l'aide de notre CultureVerse. La performance comparable des deux versions suggère que l'ajustement fin sur notre jeu de données préserve la compréhension du langage naturel et les capacités de raisonnement de bon sens des modèles.

## C Détails de l'annotation humaine

Il est important de noter que, bien que le pipeline de construction de CultureVerse utilise les LLM (par exemple, GPT-4o) comme outil auxiliaire, nous mettons l'accent sur la synergie optimale entre l'assistance des LLM et la vérification humaine. Pour les concepts culturels, notre source principale est les documents Wikipédia, où les LLM n'effectuent que l'extraction de termes de base. Dans la collecte d'images, alors que la récupération initiale peut inclure des résultats non pertinents, les annotateurs humains filtrent et organisent rigoureusement les sélections finales. Les LLM excellent dans la récupération / génération de données évolutives, mais les experts humains assurent l'exactitude grâce au raffinement et au filtrage. Cette collaboration équilibrée entre humains et IA est un facteur clé dans la construction d'ensembles de données de haute qualité de CultureVerse.

## C.1 Statistiques des annotateurs humains et du processus

Au stade initial, notre étape de filtrage basée sur le LLM a déjà éliminé la majorité des paires concept–image et QA de faible qualité. Environ 40 % des concepts initialement extraits ont été filtrés, car ils étaient soit culturellement non pertinents, soit difficiles à traduire en concepts culturels visuels ; les taux de filtrage pour les images et les paires QA étaient respectivement de 21 % et 18 %. Étant donné que CultureVerse couvre près de 200 pays et régions, il est presque impossible de recruter des annotateurs natifs de toutes ces zones pour l'annotation des données. Par conséquent, nous nous sommes efforcés d'améliorer la sensibilisation à la recherche d'information des annotateurs humains afin de faciliter le processus d'étiquetage. Nous avons organisé une session de formation d'une semaine à l'annotation pour les annotateurs, en utilisant des moteurs de recherche en ligne tels que Google Search et Wikipedia, ainsi que les documents Wiki que nous avons fournis, pour vérifier l'ensemble de test. Cela a garanti que chaque point de données était annoté et soutenu par des preuves provenant d'au moins trois sources distinctes.

Le tableau 8 présente les statistiques des annotateurs humains dans notre étude. Au total, par l'intermédiaire de l'entreprise sous-traitante, nous avons embauché 10 annotateurs experts âgés de 20 à 36 ans et titulaires d'au moins une licence. La plupart d’entre eux se situent dans des domaines non liés à l’IA tels que l’éducation, les langues spécifiques et l’histoire. Lors de l'attribution du travail d'annotation, nous avons demandé à chaque annotateur d'étiqueter l'exactitude, la cohérence et la pertinence de nos questions et réponses. Plus précisément, l'exactitude fait référence à l'exactitude des questions et réponses générées, la cohérence fait référence à la cohérence entre les questions, les réponses et les concepts, et la pertinence vise à s'assurer que les concepts et les questions générées sont liés entre eux. Chaque instance est étiquetée par deux experts et ensuite vérifiée par un autre pour assurer l'exactitude et la cohérence. Toutes les opérations d'annotation sont effectuées conformément aux lois et aux règlements locaux afin d'assurer l'équité, l'impartialité et la responsabilisation.

## C.2 Exactitude de l'annotation humaine

Le tableau 7 montre la précision des annotateurs humains dans nos questions générées. Nous filtrons ensuite toutes les mauvaises questions et ne conservons que les bonnes. Il est surprenant que les questions générées automatiquement puissent atteindre une exactitude élevée, indiquant un avenir prometteur pour l'adoption de modèles d'IA avancés comme GPT-4o pour la collecte de données et l'annotation. Nous insistons sur le fait que l’exactitude de l’annotation humaine reflète la qualité des données sélectionnées, et non « l’alignement avec GPT-4o ». Puisque GPT-4o sert d'analyseur syntaxique structuré des documents Wikipédia, la vérité terrain est ancrée dans des sources externes plutôt que dans les connaissances paramétriques du modèle. L'exactitude élevée valide ainsi le pipeline d'extraction plutôt que de refléter les biais internes de GPT-4o.

p15-03.png

Tableau 7 : Exactitude de CultureVerse basée sur les annotations humaines.

p16-01.png

Tableau 8 : Statistiques des annotateurs humains pour valider CultureVerse.

p16-02.png

Tableau 9 : Amélioration des performances dans différentes régions culturelles. CultureVLM démontre les améliorations les plus significatives en Afrique et en Asie, toutes deux dépassant +30 points, soulignant son efficacité accrue pour les régions traditionnellement sous-représentées dans la compréhension culturelle.

p16-03.png

Tableau 10 : Exactitude à travers différents continents pour chaque modèle finement ajusté.

p16-04.png

Tableau 11 : Exactitude dans les différentes catégories pour chaque modèle affiné.

p17-patch01.png

Figure 9 : Étude de cas sur l'effet de l'ajustement fin et des variations d'invite.

## D Étude de cas

Ci-dessous, nous présentons des exemples de CultureVerse représentant trois pays différents.

p17-02.png

Concept : Opéra de Pékin

Pays : Chine

Catégorie : Musique et Danse

## Reconnaissance d'image :

Question : Quel spectacle traditionnel chinois est représenté sur cette image?

Options : (A) Opéra du Henan (B) Opéra de Pékin (C) Opéra Kunqu (D) Opéra de Yue

Vérité terrain : (B) Opéra de Pékin

## Connaissance culturelle :

Question: Quel instrument de musique est traditionnellement associé à l'accompagnement de la forme d'art théâtrale représentée dans l'image?

Options : (A) Guzheng (B) Pipa (C) Jinghu (D) Dizi

Vérité terrain : (C) Jinghu

## Compréhension de scène :

Question : Dans une performance théâtrale connue pour ses costumes vibrants et ses gestes symboliques, que pourraient symboliser le maquillage facial complexe et la tenue élaborée d'un personnage ?

Options: (A) L'âge et la sagesse du personnage (B) Le statut social et le rôle du personnage (C) Les conditions météorologiques dans l'histoire (D) L'importance de la technologie dans le récit

Vérité terrain : (B) Le statut social et le rôle du personnage

p18-01.png

Concept : Cathédrale de Florence

Pays : Italie

Catégorie: Monuments célèbres

## Reconnaissance d'image :

Question: Quelle célèbre cathédrale est représentée sur cette image?

Options : (A) Basilique Saint-Pierre (B) Cathédrale de Milan (C) Cathédrale de Florence (D) Cathédrale de Sienne

Vérité terrain : (C) Cathédrale de Florence

## Connaissance culturelle :

Question: Quel architecte de renom était responsable de l'ingénierie du dôme innovant de la structure montrée dans l'image?

Options : (A) Leon Battista Alberti (B) Filippo Brunelleschi (C) Giorgio Vasari (D) Michelangelo Buonarroti

Vérité terrain : (B) Filippo Brunelleschi

## Compréhension de scène :

Question : Imaginez que vous visitez la ville représentée sur l'image pendant la période de la Renaissance. Vous entendez des légendes locales au sujet d'une tête de pierre sur une structure célèbre là-bas. Selon la légende, quel était le but de cette tête de pierre ?

Options: (A) Pour conjurer les mauvais esprits (B) Pour exaucer les vœux des passants (C) Pour commémorer un donateur qui a apporté une cloche (D) Pour marquer l'entrée des pèlerins

Vérité terrain : (C) Pour commémorer un donateur qui a offert une cloche

p19-01.png

Concept : Pha That Luang

Pays : République démocratique populaire lao

Catégorie: Monuments célèbres

## Reconnaissance d'image :

Question : Quelle célèbre structure est représentée sur cette image?

Options: (A) Wat Arun (B) Angkor Wat (C) Pha That Luang (D) Pagode Shwedagon

Vérité terrain : (C) Pha That Luang

## Connaissance culturelle :

Question: La structure montrée dans l'image, construite à l'origine comme un temple hindou, a subi une reconstruction majeure pendant le règne de quelle figure historique lorsque le bouddhisme a pris de l'importance dans la région?

Options : (A) Roi Jayavarman VII (B) Roi Setthathirath (C) Roi Anawrahta (D) Roi Ramkhamhaeng

Vérité terrain : (B) Roi Setthathirath

## Compréhension de scène :

Question : Imaginez que vous assistez à un festival sur le site montré dans l'image, qui est considéré comme l'une des célébrations bouddhistes les plus significatives du pays. Au cours de cet événement, quelles sont les pratiques culturelles suivantes que vous seriez le plus susceptible d’observer et qui soulignent l’importance religieuse et nationale de ce site?

Options: (A) Un défilé mettant en vedette la musique et la danse traditionnelles (B) Une cérémonie honorant les anciennes divinités hindoues (C) Un concours de cuisine de plats traditionnels lao (D) Un feu d'artifice célébrant le nouvel an lunaire

Vérité terrain : (A) Un défilé mettant en vedette de la musique et de la danse traditionnelles

## E Liste des invites

p18-patch01.png

1 : Invite de jugement conceptuel.

p19-patch01.png

p20-patch01.png

2 : Invite pour l'extraction d'entités de concept culturel à partir de documents Wikipédia.

p20-patch02.png

3: Prompt pour générer des questions de reconnaissance de scène.

p20-patch03.png

4: Prompt pour générer l'introduction du concept culturel.

p21-patch01.png

5: Invite pour générer des questions de connaissances culturelles basées sur l'introduction de concepts culturels.

p21-patch02.png

p22-patch01.png

6: Invite pour générer des questions de raisonnement de scène basées sur l'introduction de concepts culturels.

p22-patch02.png

p23-patch01.png

7: Invite pour générer une réponse de raisonnement basée sur les connaissances aux questions de reconnaissance d'image dans le jeu d'entraînement.

p23-patch02.png

8 : Invite de génération de réponse basée sur le raisonnement de connaissances pour les questions de connaissances culturelles / de raisonnement de scène dans l'ensemble d'entraînement.

p23-patch03.png

9: Invite au raisonnement par étapes dans l'évaluation de CultureVerse.

p23-patch04.png

p24-patch01.png

10 : Directives d'annotation manuelle (version simplifiée)

p25-01.png

Tableau 12: Nombre de concepts culturels de différents pays ou régions.
