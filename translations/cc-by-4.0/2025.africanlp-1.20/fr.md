> Machine translation (fr) of "YodiV3: NLP for Togolese Languages with Eyaa-Tom Dataset and the Lom Metric" by Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, Samuel Kossi Mawouena Afola, et al., https://aclanthology.org/2025.africanlp-1.20/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YodiV3 : TAL pour les langues togolaises avec le jeu de données Eyaa-Tom et la métrique Lom

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, Samuel Kossi Mawouena Afola, et al.

**Affiliations**  
Justin E. Bakoubolo1, Catherine Nana Nyaah Essuman1, Messan Agbobli, PhD1,2,  
Ahoefa Kansiwer, PhD1,2, Kpona Sekpane Kpatika1, Notou Your Timibe, PhD1,3,  
Agossou, PhD1,4, Guedela Bakouya, PhD1,2,  
Bruno Koukoudjoe, PhD1,2, Samuel Kossi Mawouena Afola1 et al.1  
1Umbaji  
2University of Lomé  
3University of Kara  
4UCAO-UUT

## Résumé

La plupart des plus de 40 langues parlées au Togo sont gravement sous-représentées dans les ressources de traitement automatique des langues (TAL). Nous présentons YodiV3, une approche complète pour développer le TALN pour dix langues togolaises (plus deux grandes lingua francas) couvrant la traduction automatique, la reconnaissance vocale, la synthèse vocale et l'identification de la langue. Nous introduisons Eyaa-Tom, un nouveau corpus parallèle multi-domaines (religieux, santé, financier, etc.) pour ces langues. Nous proposons également la métrique Lom, un cadre de notation pour quantifier la préparation à l'IA de chaque langue en termes de ressources disponibles. Nos expériences démontrent que l'exploitation de grands modèles pré-entraînés (par exemple NLLB pour la traduction, MMS pour la parole) avec YodiV3 conduit à des améliorations significatives dans les tâches de traduction et de parole en langues peu dotées. Ce travail met en évidence l'impact de l'intégration de diverses sources de données et de modèles pré-entraînés pour amorcer le TALN pour les langues mal desservies, et décrit les prochaines étapes pour élargir la couverture et la capacité.

## 1 Introduction

Le Togo abrite des dizaines de langues, dont l'Éwé, le Kabiyè, le Tem (Kotokoli), et bien d'autres parlées par des millions de personnes collectivement. Cependant, la plupart de ces langues manquent de données et d'outils nécessaires pour les applications modernes de TALN. La rareté des systèmes de traduction automatique (MT), des technologies de la parole et même des ressources linguistiques de base (par exemple les dictionnaires numériques) entrave l'accès à l'information et l'inclusion technologique pour les communautés concernées. Les récentes avancées en TAL multilingue ont commencé à inclure quelques langues togolaises — par exemple, le projet No Language Left Behind (NLLB) de Facebook IA a publié des modèles de TA pour l'éwé et le kabiyè [Team et al., 2022], et leur initiative Massively Multilingual Speech (MMS) a produit des modèles de reconnaissance automatique de la parole et de synthèse vocale couvrant ces langues [Pratap et al., 2023]. Pourtant, ces modèles ont souvent du mal avec le contenu spécifique à un domaine et d'autres langues locales non couvertes lors de l'entraînement.

Dans ce travail, nous comblons les lacunes mentionnées en développant un pipeline de traitement automatique du langage naturel (NLP) de bout en bout pour 10 langues togolaises clés. Tout d’abord, nous avons assemblé un nouvel ensemble de données appelé Eyaa-tom comprenant du texte parallèle (et audio) dans de multiples domaines tels que les textes religieux, les soins de santé, les opérations financières. En utilisant ces données, nous entraînons YodiV3, un modèle multilingue qui prend en charge la traduction, ainsi que les composants de reconnaissance vocale (ASR) et de synthèse vocale (TTS) pour les langues sélectionnées.

De plus, nous introduisons la métrique Lom (« lom » signifiant « score » en nawdm) pour quantifier l’état de préparation de la technologie du langage pour chaque langue. La métrique Lom regroupe la disponibilité des ressources de base comme un texte biblique ou liturgique, un dictionnaire, MT, ASR, TTS, l'identification de la langue et des modèles OCR. Cela donne un aperçu rapide des langues les plus équipées numériquement et de celles qui nécessitent plus d’attention.

Nous rapportons des expériences montrant que YodiV3 améliore la qualité de traduction et la parole dans des contextes peu dotés en exploitant des données spécifiques au domaine ainsi que de grands modèles ajustés. Nous présentons également les scores Lom pour les dix langues, révélant des disparités significatives : par exemple, Ewè et Kabyè sont en tête avec des scores beaucoup plus élevés, tandis que des langues comme Mina nécessitent plus de ressources. Nos résultats soulignent l'importance d'une collecte de données ciblée et de l'intégration de modèles existants pour soutenir les langues du « dernier kilomètre ». Nous concluons avec nos plans pour incorporer plus d’ensembles de données et étendre la couverture à d’autres langues togolaises, comblant ainsi le fossé du TALN.

Nous présentons le premier jeu de données TAL multi-domaines pour 10 langues togolaises, incluant plus de 20k segments audio-texte parallèles et des ressources annotées supplémentaires.

Nous développons et évaluons des modèles de base pour la reconnaissance automatique de la parole (ASR), la synthèse vocale (TTS), la traduction automatique neuronale (NMT) et l'identification de la langue (LID) sur ces langues, démontrant la faisabilité du traitement automatique du langage naturel (NLP) avec des ressources minimales.

Nous introduisons la métrique Lom, qui consolide divers indicateurs de ressources en un seul score pour chaque langue, révélant les disparités et guidant les travaux futurs.

## 2 Travaux connexes

La recherche sur le TALN pour les langues à faibles ressources a pris de l’ampleur ces dernières années. Des projets comme Masakhane ont tiré parti des approches participatives pour créer des ensembles de données et des modèles de traduction pour de nombreuses langues africaines [Nekoto et al., 2020]. Pour la parole, le projet Mozilla Common Voice a publié des corpus de parole crowdsourcés pour des langues telles que le swahili, le luganda et le kabyle [Ardila et al., 2020], fournissant une base pour l'ASR dans certaines langues africaines. Cependant, de nombreuses langues d'Afrique de l'Ouest restent sous-représentées dans ces initiatives.

Plus près de notre sujet, Tonja et al. ont étudié le TALN pour les langues éthiopiennes, soulignant les défis des données limitées et des complexités orthographiques. Notre travail est similaire dans l’esprit, mais cible les langues du Togo, qui ont des caractéristiques linguistiques distinctes (beaucoup sont des langues nigéro-congolaises avec des systèmes tonaux) et encore moins de ressources existantes. À notre connaissance, aucun ensemble de données complet ou aucun benchmark pour le traitement automatique des langues n'existait pour les langues togolaises avant ce travail. De plus, une analyse approfondie de l'état actuel du traitement automatique du langage naturel (TALN) au Kenya est présentée dans l'article intitulé "State of NLP in Kenya: A Survey" par Cynthia Jayne Amol et al. Cette enquête explore les efforts en cours dans la création d'ensembles de données, la traduction automatique, l'analyse des sentiments et la reconnaissance vocale pour les langues kényanes telles que le kiswahili, le dholuo, le kikuyu et le luhya. Malgré ces avancées, les auteurs soulignent que le développement du TALN au Kenya reste limité par des ressources et des outils limités, ce qui conduit à la sous-représentation de la plupart des langues kenyanes dans les espaces numériques. L'article évalue de manière critique les ensembles de données disponibles et les modèles de TALN existants, en soulignant la nécessité de modèles linguistiques à grande échelle et d'une meilleure représentation numérique des langues kenyanes. En outre, il analyse les principales applications de TALN adaptées aux besoins linguistiques locaux et explore la gouvernance, les politiques et les réglementations qui façonnent l'avenir de l'IA et du TALN au Kenya, proposant une feuille de route stratégique pour guider les futurs efforts de recherche et de développement.

Dans le domaine de la parole, les avancées récentes en apprentissage auto-supervisé se sont révélées prometteuses pour la reconnaissance automatique de la parole (ASR) à faibles ressources ; par exemple, le pré-entraînement de wav2vec 2.0 [Baevski et al., 2020] peut réduire considérablement les données nécessaires pour entraîner des systèmes de reconnaissance vocale. Nous tirons parti de ces avancées dans nos modèles ASR. Pour la synthèse vocale de texte, bien que les architectures autorégressives classiques comme Tacotron 2 [Shen et al., 2018] produisent une parole de haute qualité, elles peuvent s'avérer peu pratiques avec des données et une puissance de calcul limitées. Les modèles non autorégressifs tels que Glow-TTS [Kim et al., 2020] offrent une synthèse plus rapide et plus efficace des données, que nous explorons dans notre environnement. Notre travail lie ces éléments ensemble en construisant un pipeline complet (ASR → NMT → TTS, avec LID) pour plusieurs langues véritablement à ressources limitées.

Identification et modèles linguistiques africains. Un effort fondamental pour le NLP africain est l'identification de la langue (LID). Adebara et al. ont présenté AfroLID, une boîte à outils neuronale de LID couvrant 517 langues africaines, qui surpasse significativement les outils de LID antérieurs sur de nombreuses langues africaines. En s'appuyant sur ces ressources, [Adebara et al., 2023] ont développé SERENGETI, un modèle de langage massivement multilingue pour 517 langues africaines. Ces travaux, menés par le groupe UBC NLP, démontrent la faisabilité de modèles à large couverture pour les langues africaines, y compris celles du Togo. Cependant, les LID et les modèles de langage seuls ne fournissent pas directement la technologie de traduction ou de parole, qui sont notre objectif.

Masakhane et initiatives de traitement automatique des langues africaines. La communauté de recherche Masakhane a été le fer de lance de projets collaboratifs de TALN pour les langues africaines. Par exemple, le projet Masakhane MT a mobilisé des chercheurs pour créer des ensembles de données de traduction automatique et des lignes de base pour de nombreuses langues africaines [Orife et al., 2020]. De même, MasakhaNER a fourni des données de haute qualité pour la reconnaissance d'entités nommées pour dix langues africaines [Adelani et al., 2021], y compris l'Éwé. Notre travail est inspiré par ces efforts communautaires, et nous étendons l’esprit de Masakhane au Togo en nous concentrant sur les langues locales et les tâches (MT, ASR, TTS) qui ont une application immédiate dans le monde réel (par exemple, la livraison d’informations sur les soins de santé).

Traduction multilingue et parole par Big Tech. NLLB (No Language Left Behind) de Meta AI a publié des modèles de MT pour plus de 200 langues, y compris Ewè et Kabyè, atteignant une couverture sans précédent [Team et al., 2022]. Cela a démontré que les langues peu dotées en ressources peuvent être gérées au sein d'un seul modèle massif, à condition de disposer de données d'entraînement et de calcul suffisants. Pendant ce temps, le projet MMS (Massively Multilingual Speech) de Meta a étendu la technologie de la parole (ASR, TTS et LID parlé) à plus de 1 000 langues [Pratap et al., 2023], y compris la majorité des langues mentionnées dans ce travail. MMS incluait des modèles ASR/TTS pour l'Éwé et le Kabiyè, que nous utilisons comme points de départ. Notre travail diffère en ce que nous construisons une nouvelle architecture basée sur l'architecture transformer et incorporons de nouvelles couches de quantification neuronale (pour réduire les coûts) et adaptons ces grands modèles à nos jeux de données togolais soigneusement sélectionnés, en nous concentrant sur des domaines spécifiques (comme la parole religieuse ou financière) où la performance hors boîte de NLLB/MMS peut être sous-optimale. Nous abordons également les langues non couvertes par NLLB/MMS (par exemple Adja), en utilisant une combinaison d'augmentation de données et de modèles neuronaux plus petits.

## 3 Création du jeu de données: Eyaa-Tom

Pour permettre l'entraînement et l'évaluation de modèles de TALN pour les langues togolaises, nous avons construit le jeu de données Eyaa-Tom. Eyaa-Tom se compose de texte parallèle (et audio) dans 10 langues locales du Togo, avec des traductions en français et en anglais. Les langues couvertes sont : Ewè, Kabyè, Adja, Tem (Kotokoli), Moba, Lamba (Togo), Konkomba, Mina (Gen), Bassar, Nawdm. Bien que certaines d'entre elles semblent apparentées, certains dialectes ont évolué et tendent désormais à être considérés comme des langues (par exemple, Mina possède son propre alphabet et sa syntaxe malgré les fortes relations avec Ewè). L'ensemble de données présente une séparation claire entre les dialectes et les langues dans le but d'améliorer la qualité du service et de réaliser davantage de recherches.

Un aperçu du contenu des jeux de données pour chaque langue peut être consulté dans le Tableau 1.

Comme le montre le tableau 1, chaque langue possède au moins 2 000 phrases de paires de langues parallèles issues de textes religieux avec une autre langue. Ceux-ci ont été obtenus à partir de traductions accessibles au public. Beaucoup de ces langues avaient également des enregistrements audio collectés (via la plateforme de contributions communautaires pour des phrases spécifiques et des phrases de service). Nous avons aligné manuellement une partie de cet audio avec le texte à utiliser pour l'entraînement de la reconnaissance automatique de la parole, de la traduction de la parole et de la synthèse vocale, notamment. En plus du domaine religieux, nous avons collecté des corpus parallèles dans d'autres domaines pour un sous-ensemble de langues. Par exemple, nous travaillons avec la communauté pour traduire des phrases sur les services financiers et de santé. De plus, nous avons construit une liste d'entités nommées de plus de 1 500 noms personnels et lieux togolais, dans plusieurs langues pour soutenir les tâches de reconnaissance d'entités nommées.

L'ensemble de données a été créé grâce à une combinaison de méthodes:

Contributions communautaires : Une part importante des données a été recueillie via la plateforme de contribution communautaire Umbaji — une plateforme en ligne développée par la communauté Umbaji spécifiquement pour collecter des jeux de données pour les langues africaines. Cette plateforme a permis à des bénévoles et à des locuteurs natifs de contribuer des textes et des enregistrements audio dans leurs langues locales, garantissant une large et authentique représentation des données linguistiques.

Recherche sur le terrain : Une autre composante majeure de l'ensemble de données est la collecte par le biais de travaux sur le terrain menés par nos linguistes. Ils visitent les zones rurales et travaillent en étroite collaboration avec les communautés locales, y compris les chefferies traditionnelles, pour recueillir des textes, des histoires orales, des poèmes et d'autres matériaux culturellement significatifs dans les langues locales. Cette approche garantit l'inclusion de caractéristiques linguistiques et de contextes divers qui pourraient ne pas être disponibles sous forme écrite.

Collaboration avec Mozilla Common Voice :

Nous avons collaboré avec Mozilla Common Voice, fournissant plus de 2 000 échantillons de voix validés pour au moins quatre des langues de notre ensemble de données. Cette collaboration a permis d'élargir la composante des données parlées et de l'aligner sur les normes mondiales pour les ensembles de données linguistiques open source.[Mozilla, 2025a][Mozilla, 2025d][Mozilla, 2025b][Mozilla, 2025c]

Dans ce processus, les contributeurs communautaires ont participé activement, avec un consentement éclairé obtenu avant la participation et des incitatifs fournis pour encourager les contributions. En outre, les linguistes ont été rémunérés équitablement pour leur expertise, assurant des données linguistiques de haute qualité. Pour favoriser l'inclusivité, nous avons priorisé la représentation des genres en recrutant intentionnellement un nombre significatif de femmes, renforçant ainsi notre engagement en faveur de pratiques équitables de collecte de données.

Dans l'ensemble, Eyaa-Tom offre un mélange unique de données spécifiques au domaine adaptées à des cas d'utilisation réels au Togo. Bien que modeste en taille par rapport aux benchmarks de haute ressource, il est le premier à offrir des données parallèles et parlées aussi complètes à travers de nombreuses langues togolaises. La qualité des données est garantie par une revue communautaire et une orthographe cohérente.

p04-01.png

Tableau 1 : Statistiques du jeu de données Eyaa-Tom : nombre de paires de phrases parallèles par domaine pour chaque langue togolaise. « Religious » désigne principalement des textes religieux et liturgiques (souvent avec des audios correspondants). « Other » inclut des domaines laïques (santé, finance, service public) et des listes supplémentaires d'entités nommées.

Intégration avec Hugging Face : Des portions du jeu de données sont également hébergées sur Hugging Face, ce qui le rend facilement accessible à la communauté de recherche plus large en apprentissage automatique et en TAL.[Umbaji, 2025]

## 4 Modèle: YodiV3

Nous avons développé YodiV3, une architecture de modèle multifacette qui traite à la fois les tâches de texte et de parole pour les dix langues. YodiV3 se compose de plusieurs composants :

Traduction automatique (TA). YodiV3 inclut un modèle de traduction neuronal encodeur-décodeur qui peut traduire entre chaque langue togolaise et le français/anglais.

Reconnaissance vocale automatique (ASR). Nous explorons deux approches : (1) un modèle transformeur autorégressif standard qui génère les traductions un token à la fois, et (2) un modèle non autorégressif (NAR) visant une inférence plus rapide et qui est moins gourmand en calcul. Le composant ASR de YodiV3 est actuellement capable de reconnaître la parole dans au moins les deux langues principales (Ewè, Kabyè) avec une précision raisonnable (comme indiqué dans la section 6), et fournit des modèles de base pour les autres qui peuvent être améliorés avec plus de données.

Synthèse vocale de texte (TTS). De même nous avons construit un système TTS notamment pour Ewè (puisque Ewè a plus de données pour l’entraînement). De plus, nous avons développé une approche de clonage de voix pour le français et l'anglais "avec accent togolais": essentiellement, nous avons affiné un modèle TTS anglais/français sur un petit ensemble d'enregistrements de locuteurs togolais, de sorte que le français/anglais synthétisé conserve les caractéristiques de l'accent. Cela est utile pour les annonces de service public où le code-switching se produit. Le module TTS de YodiV3 peut donc parler en Ewè, Kabyè, et en français/anglais avec accent togolais. L'extension de TTS aux autres langues est un travail futur, nécessitant probablement beaucoup plus d'efforts d'enregistrement.

Déploiement Les modèles TTS et ASR sont constamment déployés et maintenus via l'interface de chatbot Whatsapp AI et les contributions de la communauté.

## 5 Le Lom Métrique

Pour quantifier l'état du soutien en TAL pour chaque langue, nous proposons la métrique Lom. Cette métrique regroupe la présence de diverses ressources et technologies fondamentales pour une langue donnée. Nous considérons huit facteurs: (1) la disponibilité d'un corpus WOG majeur (Word of God, c'est-à-dire un texte religieux important tel que la Bible), (2) un dictionnaire / lexique numérique, (3) un système NMT (Neural Machine Translation), (4) un système ASR, (5) un système TTS, (6) un modèle Speech LID (SLID), (7) un modèle Text LID (TLID) et (8) un système OCR pour le texte imprimé. Pour chaque langue, nous attribuons 1 point si la ressource est disponible (même sous forme de prototype), ou 0 si ce n'est pas le cas. Le score Lom (0–8) est la somme des points. Le tableau 2 présente le statut des dix langues de notre étude.

Dans le tableau 2, nous pouvons voir qu’Ewè et Kabyè ont le score maximum de Lom (7/8), ce qui reflète qu’ils ont une Bible, un dictionnaire publié, et nous avons développé ou exploité MT, ASR, TTS et LID, pour cela.

La métrique Lom est une métrique purement qualitative utile pour guider l'allocation des ressources : les langues avec des scores très faibles ont besoin de la création de ressources de base (collecte de données, standardisation de l'orthographe), tandis que celles avec des scores de niveau moyen pourraient bénéficier de projets ciblés (par exemple, le développement d'un TTS pour le Mina, ou d'un ASR pour l'Adja). Il fournit également un moyen facile de communiquer aux parties prenantes ou aux bailleurs de fonds sur la façon dont une langue est positionnée en termes de préparation numérique.

## 6 Expériences et résultats préliminaires

Nous avons mené des expériences pour évaluer les performances de YodiV3 sur des tâches de traduction et de parole, en utilisant les données Eyaa-Tom. Plutôt que d'ajuster de manière exhaustive les modèles, nous nous concentrons sur la mise en évidence des résultats clés qui démontrent l'efficacité de notre approche.

Qualité de traduction automatique. Amélioration des performances sur des tâches telles que la reconnaissance d'entités nommées pour les noms togolais par rapport à tous les modèles testés.

Évaluation de la transcription automatique de la parole et de la synthèse vocale de texte.

Le modèle auto-régressif montre une précision accrue sur beaucoup plus de jetons, mais dans l'ensemble, les modèles incorporant la quantification non-auto-régressive neurale ont besoin de moins de calcul, mais ont tendance à être moins précis pour les tests initiaux.

Enfin, nos expériences confirment les conclusions des travaux antérieurs : les données multi-domaines sont vitales pour les performances. Par exemple, lors de l'évaluation de la traduction Ewè→Français spécifiquement sur des phrases liées à la santé, le modèle entraîné avec notre sous-ensemble santé a obtenu un score BLEU de plus de 30, tandis qu'un modèle entraîné uniquement sur des textes religieux est tombé en dessous de 15 BLEU sur le même test de santé, démontrant l'importance des données intra-domaine. Cela s'aligne sur les observations de Team et al. [2022] selon lesquelles les modèles de TA peu dotés bénéficient grandement de toute donnée spécifique au domaine disponible. De même, notre utilisation de modèles préentraînés reflète le succès de Pratap et al. [2023] qui montre qu'un préentraînement multilingue massif peut donner une impulsion décisive aux technologies de la parole pour les langues qui manquent de données suffisantes.

## 7 Conclusion et travaux futurs

Nous avons présenté YodiV3 et le jeu de données Eyaa-Tom comme des étapes vers le TALN inclusif pour les langues du Togo. Nos expériences montrent que la combinaison de données soigneusement sélectionnées avec de grands modèles pré-entraînés peut produire des systèmes de traduction et de parole fonctionnels, même pour des langues extrêmement peu dotées. Nous avons également introduit la métrique Lom, qui a révélé à quel point les ressources sont inégalement réparties entre les langues, fournissant une feuille de route pour le développement futur des ressources.

À l'avenir, nous prévoyons d'intégrer des jeux de données et des modèles supplémentaires existants afin d'améliorer et d'élargir davantage YodiV3. Cela inclut l’intégration de nouvelles versions de projets tels que Masakhane (par exemple, des ensembles de données NLP spécifiques au Togo) ou des mises à jour des équipes NLLB / MMS. Notre objectif est d’étendre le corpus Eyaa-Tom à d’autres langues du Togo (telles que l’Akebu, l’Ikposso, et d’autres) pour finalement couvrir tous les principaux groupes linguistiques du pays.

De plus, nous explorerons des techniques d’apprentissage semi-supervisé et actif pour tirer le meilleur parti de données limitées, et continuerons à affiner la métrique Lom (éventuellement en pondant les catégories par importance ou difficulté).

Le modèle AR repose sur une architecture de type Transformers similaire à celle de mBART. Le modèle NAR utilise un modèle de langage masqué conditionnel (par exemple, Levenshtein Transformer) que nous entraînons à partir de zéro sur nos données. Les deux modèles sont entraînés sur le texte parallèle Eyaa-Tom. Nous avons constaté que l'ajustement fin du modèle préentraîné NLLB stabilise grandement l'entraînement pour les langues peu dotées en ressources et produit une qualité de traduction plus élevée.

Ceux-ci nous permettraient de publier notre travail final et de le comparer aux modèles et travaux existants.

Une autre orientation future importante est le déploiement : nous avons l'intention de fournir une API pour travailler avec des organisations locales afin de déployer les capacités de traduction et de TTS de YodiV3 dans des contextes réels (par exemple, cliniques rurales ou radio communautaire). Un tel déploiement fournira une rétroaction pour guider d'autres recherches (par exemple, identifier les erreurs les plus critiques à corriger). Nous prévoyons également d'élargir notre évaluation pour inclure une évaluation humaine avec des locuteurs natifs pour la qualité de la traduction et l'acceptation des utilisateurs de TTS et ASR. Les travaux futurs comprendront également une comparaison scientifique entre les langues apparentées au Togo et les similitudes entre elles. En améliorant de manière itérative les données, les modèles et les métriques d'évaluation, nous espérons faire progresser de manière constante les scores Lom pour toutes les langues togolaises, en veillant à ce qu'aucune ne soit laissée de côté dans la révolution du TAL.

p06-01.png

Tableau 2 : Évaluation de la métrique Lom pour les langues togolaises en 2024. "Y" indique que la ressource/technologie est disponible (au moins sous forme expérimentale), "N" indique qu'elle n'est pas encore disponible. WOG = présence d'un corpus de texte religieux significatif ; Dict. = dictionnaire numérique ou liste de mots ; NMT = traduction automatique ; ASR = reconnaissance vocale ; TTS = synthèse vocale ; SLID = identification de la langue parlée ; TLID = identification de la langue textuelle ; OCR = reconnaissance optique de caractères. Le score Lom final est sur 1.

p06-02.png

Tableau 3 : Performance de plusieurs modèles à travers les tâches et les langues sur l’ensemble de données Eyaa-Tom. Ce tableau est l’historique de Yodi et de ses performances. Pour chaque tâche il présente la précision. La traduction est mesurée depuis et vers le français. Il présente également les améliorations apportées depuis la dernière publication. SNER signifie Spoken Name Entity Recognition. YodiV1,zindi est la version finale V1, non entraînée sur Eyaa-Tom cependant, développée suite à une compétition sur zindi et présente les meilleures performances

## Notes

1 Eyaa-tom signifie "mots du peuple" en Kabyè.

## Références

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. Afrolid: A neural language identification tool for african languages. In Proceedings of LREC 2022, pages 2540–2547, Marseille, France.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. Serengeti: Massively multilingual language models for africa. arXiv preprint.

D. I. Adelani, J. Abbott, G. Neubig, D. D'souza, J. Kreutzer, C. Lignos, C. Palen-Michel, H. Buzaaba, S. Rijhwani, S. Ruder, S. Mayhew, I. A. Azime, S. H. Muhammad, C. C. Emezue, J. Nakatumba-Nabende, P. Ogayo, A. Diallo, A. Akinfaderin, T. Marengereke, and 2 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

R. Ardila, M. Branson, and K. Davis et al. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of LREC 2020.

A. Baevski, Y. Zhou, A. Mohamed, and M. Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In NeurIPS 2020.

J. Kim, S. Kim, J. Kong, and S. Yoon. 2020. Glow-tts: A generative flow for text-to-speech via monotonic alignment search. In NeurIPS 2020.

Mozilla. 2025a. Common voice dataset for ajg.

Mozilla. 2025b. Common voice dataset for gej.

Mozilla. 2025c. Common voice dataset for kdh.

Mozilla. 2025d. Common voice dataset for nmz.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

I. Orife, D. I. Adelani, J. O. Alabi, K. Amponsah-Kaakyire, I. A. Azime, T. S. Bateesa, H. Buzaaba, C. Chukwuneke, A. Diallo, B. F. P. Dossou, R. Eiselen, C. C. Emezue, A. Faye, D. Gebreyohannes, T. R. Gwadabe, M. A. Hedderich, . O. Ishola, M. Katusiime, D. Klakow, and 13 others. 2020. Masakhane – machine translation for africa. arXiv preprint.

V. Pratap, E. Adjaye, T. D. Nguyen, A. Babu, T. Likhomanenko, P. Andrews, C. Fuegen, and R. Collobert. 2023. Mms: Scaling speech technology to 1,000+ languages. In Proceedings of EMNLP 2023.

J. Shen, R. Pang, and R. Weiss et al. 2018. Natural tts synthesis by conditioning wavenet on mel spectrogram predictions. In Proceedings of ICASSP 2018.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

A. L. Tonja, T. D. Belay, and I. A. Azime et al. 2023. Natural language processing in ethiopian languages: Current state, challenges, and opportunities. In Proceedings of RAIL 2023.

Umbaji. 2025. Eyaa-tom dataset.
