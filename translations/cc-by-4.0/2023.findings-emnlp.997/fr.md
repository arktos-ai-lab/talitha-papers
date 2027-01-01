> Machine translation (fr) of "AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages" by Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, Sonia Adhiambo, https://aclanthology.org/2023.findings-emnlp.997/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriQA : systèmes de questions-réponses interlingues à récupération ouverte pour les langues africaines

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen Hassan Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Anuoluwapo Aremu, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amouk, Ruqayya Nasir Iro, Sonia Adhiambo

**Affiliations**  
Odunayo Ogundepo1,∗, ∗, Tajuddeen R. Gwadabe∗, ∗, Clara E. Rivera2, Jonathan H. Clark2,  
Sebastian Ruder2, David Ifeoluwa Adelani3,∗, Bonaventure F. P. Dossou4,5,6,∗,  
Abdou Aziz DIOP7,∗, Claytone Sikasote10,∗, Gilles Hacheme9,∗, Happy Buzaaba15,∗,  
Ignatius Ezeani14,∗, Rooweither Mabuya16, Salomey Osei∗, Chris Emezue13,∗,  
Albert Njoroge Kahira17,∗, Shamsuddeen Hassan Muhammad18,31,∗, Akintunde Oladipo1,∗,  
Abraham Toluwase Owodunni∗, Atnafu Lambebo Tonja12,6,∗, Iyanuoluwa Shode11,∗,  
Akari Asai8, Tunde Oluwaseyi Ajayi19,∗,Clemencia Siro20,∗, Steven Arthur21,∗,  
Mofetoluwa Adeyemi1,∗, Orevaoghene Ahia8,∗, Anuoluwapo Aremu∗, Oyinkansola Awosan∗,  
Chiamaka Chukwuneke∗, Bernard Opoku22,∗, Awokoya Ayodele23,∗, Verrah Otiende24,∗,  
Christine Mwase25,∗, Boyd Sinkala10,∗, Andre Niyongabo Rubungo26,∗, Daniel A. Ajisafe27,∗,  
Emeka Felix Onwuegbuzia23,∗, Habib Mbow28,∗, Emile Niyomutabazi29,∗, Eunice Mukonde10,∗,  
Falalu Ibrahim Lawan30,∗, Ibrahim Said Ahmad31,∗, Jesujoba O. Alabi32,∗,  
Martin Namukombo33,∗, Mbonu Chinedu35,∗, Mofya Phiri10,∗, Neo Putini25,∗,  
Ndumiso Mngoma31,∗, Priscilla A. Amuok∗, Ruqayya Nasir Iro32,∗, Sonia Adhiambo34,∗  
∗Masakhane NLP, 1University of Waterloo, Canada, 2Google Research,3University College London,  
4Mila Quebec AI Institute,5McGill University, 6Lelapa AI, 7GalsenAI,  
8University of Washington, 9Ai4Innov,10 University of Zambia, 11Montclair State University,  
12Instituto Politécnico Nacional, Mexico, 13Technical University of Munich, 14Lancaster University,  
15RIKEN Center for AIP, 16South African Centre for Digital Language Resources, 17Jülich Supercomputing Centre,  
18University of Porto,19Insight Centre for Data Analytics, 20University of Amsterdam, 21Accra Institute of Technology,  
22Kwame Nkrumah University of Science and Technology,23University of Ibadan, 24Tom Mboya University  
25Fudan University,26University of Electronic Science and Technology of China, 27The University of British Columbia,  
28African Master in Machine Intelligence,29College de Rebero, 30Kaduna State University, 31Bayero University Kano  
32Saarland University, Germany,33University of Edinburgh,34 Kenyatta University,35Nnamdi Azikiwe University

## Résumé

Les langues africaines ont beaucoup moins de contenu numérique disponible dans leur langue, ce qui rend difficile pour les systèmes de questions-réponses de satisfaire les besoins d'information des utilisateurs. Les systèmes de questions-réponses interlingues à récupération ouverte (XOR QA) — ceux qui récupèrent le contenu des réponses dans d'autres langues tout en servant les personnes dans leur langue maternelle — offrent un moyen de combler cette lacune. À cette fin, nous créons AFRIQA, le premier jeu de données QA interlingue axé sur les langues africaines. AFRIQA inclut plus de 12 000 exemples de QA XOR dans 10 langues africaines. Alors que les jeux de données précédents se sont principalement concentrés sur les langues où la QA interlingue augmente la couverture de la langue cible, AFRIQA se concentre sur les langues où le contenu des réponses interlingues est la seule source de contenu de réponses à couverture élevée. Pour cette raison, nous soutenons que les langues africaines sont l'un des cas d'utilisation les plus importants et les plus réalistes pour XOR QA. Nos expériences démontrent la piètre performance des méthodes de traduction automatique et de récupération multilingue. Dans l'ensemble, AFRIQA s'avère difficile pour les modèles QA de l'état de l'art. Nous espérons que le jeu de données permettra le développement d'une technologie de QA plus équitable.

## 1 Introduction

Les systèmes de questions-réponses (QA) fournissent un accès à l'information (Kwiatkowski et al., 2019) et augmentent l'accessibilité dans divers domaines, allant de la santé et des urgences sanitaires telles que la COVID-19 (Möller et al., 2020; Morales et al., 2021) aux requêtes juridiques (Martinez-Gil, 2021) et aux questions financières (Chen et al., 2021). De nombreuses applications sont particulièrement importantes dans les régions où l'information et les services peuvent être moins accessibles et où les technologies du langage peuvent ainsi aider à réduire la charge sur le système existant. Dans le même temps, de nombreuses personnes préfèrent accéder à l'information dans leurs langues locales — ou ne parlent tout simplement pas une langue prise en charge par les technologies linguistiques actuelles (Amano et al., 2016). Pour bénéficier aux plus de trois milliards de locuteurs de langues sous-représentées dans le monde, il est donc crucial de permettre le développement de la technologie QA dans les langues locales.

p02-01.png

Tableau 1 : Comparaison du jeu de données avec d'autres jeux de données de questions-réponses. Ce tableau compare le jeu de données utilisé dans l'étude à d'autres jeux de données apparentés. Les première, deuxième et troisième colonnes, « QA », « CLIR » et « Open Retrieval », indiquent respectivement si le jeu de données porte sur les questions-réponses, est interlingue ou porte sur la récupération ouverte. La quatrième colonne, « # Langues », indique le nombre total de langues dans le jeu de données. La dernière colonne énumère les langues africaines présentes dans le jeu de données.

Les jeux de données QA standards se concentrent principalement sur l'anglais (Joshi et al., 2017; Mihaylov et al., 2018; Kwiatkowski et al., 2019; Sap et al., 2020). Alors que certains jeux de données de compréhension de lecture sont disponibles dans d'autres langues bien dotées (Ruder et Sil, 2021), seulement quelques jeux de données QA (Clark et al., 2020; Asai et al., 2021; Longpre et al., 2021) couvrent un ensemble diversifié de langues sur le plan typologique – et très peu de jeux de données incluent des langues africaines (voir Tableau 1).

Dans ce travail, nous posons les bases de la recherche sur les systèmes de QA pour l'une des régions les plus diversifiées sur le plan linguistique en créant AFRIQA, le premier jeu de données de QA pour 10 langues africaines. AFRIQA se concentre sur la QA en récupération ouverte où les questions de recherche d'informations sont associées à des documents récupérés dans lesquels les annotateurs identifient une réponse si celle-ci est disponible (Kwiatkowski et al., 2019). Comme de nombreuses langues africaines manquent de contenu de haute qualité en ligne dans leur langue, AFRIQA utilise un cadre interlingue (Asai et al., 2021) où les passages pertinents sont récupérés dans une langue bien dotée parlée dans la région correspondante et les réponses sont traduites dans la langue source. Pour garantir l'utilité de ce jeu de données, nous sélectionnons soigneusement une langue source pertinente (soit l'anglais, soit le français) en fonction de sa prévalence dans la région correspondant à la langue de la requête. AFRIQA comprend plus de 12 000 exemples dans 10 langues parlées dans différentes parties de l'Afrique. La majorité des questions de l'ensemble de données sont centrées sur des entités et des sujets étroitement liés à l'Afrique. C'est un avantage par rapport à la simple traduction des jeux de données existants vers ces langues. En construisant un jeu de données à partir de zéro qui est spécifiquement adapté aux langues africaines et à leurs cultures correspondantes, nous sommes en mesure d'assurer une meilleure pertinence contextuelle et une meilleure utilité de ce jeu de données.

Nous réalisons des expériences de référence pour chaque partie du pipeline de QA en récupération ouverte en utilisant différents systèmes de traduction, modèles de récupération et modèles de lecteur multilingue. Nous démontrons que la récupération interlingue présente encore un grand déficit par rapport à la traduction automatique et à la récupération ; nous montrons également qu'une approche hybride de récupération creuse et dense donne de meilleurs résultats que l'une ou l'autre technique isolée. Nous mettons en évidence des aspects intéressants des données et discutons des défis d'annotation qui peuvent informer les futurs efforts d'annotation pour la QA. Dans l'ensemble, AFRIQA s'avère difficile pour les modèles de QA état de l'art. Nous espérons qu'AFRIQA encourage et permet le développement et l'évaluation de technologies de QA plus multilingues et équitables. L’ensemble de données sera publié sous la licence Creative Commons Attribution 4.0 International (CC BY 4.0).

En résumé, nous apportons les contributions suivantes :

Nous présentons le premier jeu de données de systèmes de questions-réponses interlingue avec plus de 12 000 questions dans 10 langues africaines géographiquement diverses. Cet ensemble de données aborde directement le déficit des langues africaines dans les ensembles de données existants.

Nous réalisons une analyse des propriétés linguistiques des 10 langues, ce qui est crucial à prendre en compte lors de la formulation de questions dans ces langues.

Enfin, nous procédons à une évaluation complète de l'ensemble de données pour chaque partie du pipeline QA de récupération ouverte en utilisant divers systèmes de traduction, modèles de récupération et modèles de lecteurs multilingues.

p03-01.png

Tableau 2 : Tableau montrant des questions sélectionnées, des passages pertinents et des réponses dans différentes langues du jeu de données. Il comprend également les versions traduites par des humains des questions et des réponses. Pour la tâche principale de QA XOR, les systèmes doivent trouver le passage pertinent parmi tous les passages de Wikipédia, et non simplement le passage de référence présenté ci-dessus.

## 2 AFRIQA

AFRIQA est un jeu de données interlingue QA qui a été créé pour promouvoir la représentation et la couverture des langues africaines sous-dotées dans la recherche en TAL. Nous présentons des exemples des données dans le Tableau 2. Dans le §2.1, nous fournissons un aperçu des 10 langues en discutant de leurs propriétés linguistiques, tandis que les §2.2 et §2.3 décrivent la procédure de collecte de données et les mesures de contrôle de la qualité mises en place pour assurer la qualité de l'ensemble de données.

## 2.1 Discussion des langues

Les langues africaines ont des typologies, des structures grammaticales et une phonologie uniques, beaucoup d’entre elles étant riches en tons et en morphologie (Adelani et al., 2022b). Nous fournissons une vue d'ensemble des propriétés linguistiques des dix langues de AFRIQA qui sont essentielles à considérer lors de l'élaboration de questions pour les systèmes de QA.

Le bemba, une langue bantoue morphologiquement riche, utilise des affixes pour modifier les formes grammaticales. Les mots d'interrogation courants en bemba incluent « cinshi » (quoi), « naani » (qui), « liisa » (quand), « mulandunshi » (pourquoi), « ciisa » (lequel), « kwi/kwiisa » (où) et « shaani » (comment).

Le fon est une langue isolante en termes de typologie morphologique. Les mots interrogatifs wh- courants en fon sont Etɛ́ (quoi), Mɛ (qui), Hwetɛ́nu (quand), Aniwú (pourquoi), ɖe tɛ (lequel) et Fitɛ (où).

Le haoussa est la seule langue afro-asiatique dans AFRIQA. Il utilise généralement des mots indicatifs pour les changements des formes grammaticales au sein d'une phrase, tels que la négation, les temps et la pluralité. Par exemple, « hula » (bonnet) – « huluna » (bonnets), « mace » (fille) – « mataye » (filles). Les mots interrogatifs typiques utilisés sont « me/ya » (quoi), « wa » (qui), « yaushe » (quand), « dan me/akan me » (pourquoi), « wanne » (lequel), « ina/a ina » (où), et « yaya/qaqa » (comment).

L'igbo est une langue morphologiquement riche et la plupart des changements dans les formes grammaticales (négations, questions) peuvent être intégrés dans un seul mot ou en variant le ton. Les mots interrogatifs sont souvent précédés par « kedu » ou « gini », comme « kedu/gini » (quoi), « onye/kedu onye » (qui), « kedu mgbe » (quand), « gini mere/gini kpatara » (pourquoi), « kedu nke » (lequel), « ebee » (où), et « kedu ka » ou « kedu etu » (comment).

Le kinyarwanda est une langue morphologiquement riche avec plusieurs caractéristiques grammaticales telles que la négation, les temps et les pluriels qui s'expriment comme des changements de morphèmes dans un mot. Les mots interrogatifs généralement utilisés sont « iki » (quoi), « nde/inde » (qui), « ryari » (quand), « ikihe/uwuhe » (lequel), « hehe » (où) et « gute » (comment).

Le swahili est une langue morphologiquement riche qui a généralement plusieurs morphèmes pour incorporer des changements aux formes grammaticales telles que la négation, les temps et la pluralité. Un mot interrogatif peut être placé au début ou à la fin de la phrase interrogative, par exemple, "amekuja nani?" (qui est venu ?) et "nani amekuja?" (qui est venu ?). D'autres mots d'interrogation souvent utilisés sont "nini" (quoi), "nani" (qui), "lini" (quand), "kwanini" (pourquoi), "wapi", (où), et "vipi" (comment).

Le twi est un dialecte de la langue Akan et AFRIQA comprend la variante Asante. Quelques mots interrogatifs courants utilisés en twi sont "ɛdeɛn" (quoi), "hwan" (qui), "daben" (quand), "adɛn" (pourquoi), "deɛhen" (lequel), "ɛhenfa" (où), "sɛn" (comment).

Le wolof est une langue agglutinante, et contrairement aux autres langues bantoues, il utilise des mots dépendants plutôt que des affixes attachés aux mots principaux pour des modifications grammaticales. Les mots interrogatifs courants en wolof incluent "ian" (quoi), "kan" (qui), "kañ" (quand), "lu tax", "ban" (lequel), "fan" (où), et "naka" (comment).

Le yorùbá possède une morphologie dérivationnelle qui implique l'affixation, la réduplication et la composition. Le yorùbá utilise des mots interrogatifs polaires tels que "nje", "se", "abi", "sebi" (pour les mots interrogatifs anglais "do" ou "is", "are", "was" ou "were") et des marqueurs de questions de contenu tels que "tani" (qui), "kini" (quoi), "nibo" (où), "elo/meloo" (combien), "bawo" (comment est), "kilode" (pourquoi), et "igba/nigba" (quand). La négation peut être exprimée avec "kò".

Le zoulou est une langue morphologiquement très riche où plusieurs caractéristiques grammaticales telles que le temps, la négation et la pluralité des mots sont indiquées par des préfixes ou des suffixes. Les mots interrogatifs les plus couramment utilisés en zoulou sont « yini » (quoi), « ubani » (qui), « nini » (quand), « kungani » (pourquoi), « yiliphi » (lequel), « kuphi » (où), « kanjani » (comment) et « yenza » (faire).

## 2.2 Procédure de collecte de données

Pour chacune des 10 langues de l'AFRIQA, une équipe de 2 à 6 locuteurs natifs était responsable de la collecte de données et de l'annotation. Chaque équipe était dirigée par un coordinateur. Le pipeline d'annotation était composé de 4 étapes distinctes : 1) élaboration de questions dans une langue africaine ; 2) traduction des questions dans une langue pivot ; 3) étiquetage des réponses dans la langue pivot sur la base d'un ensemble de paragraphes candidats ; et 4) traduction des réponses en langue source. Toutes les contributions de données ont été financièrement compensées.

## 2.2.1 Recueil des questions

La méthodologie TyDi QA (Clark et al., 2020) a été suivie pour susciter des questions pertinentes localement. Les membres de l'équipe se sont vu présenter des invites incluant les 250 premiers caractères des articles Wikipédia les plus populaires dans leurs langues, et on leur a demandé d'écrire des questions factuelles ou procédurales dont les réponses n'étaient pas contenues dans les invites. Les annotateurs ont été encouragés à suivre leur curiosité naturelle. Ce processus d'annotation évite un chevauchement excessif et artificiel entre la question et le passage de réponse, qui peut souvent survenir dans les efforts de collecte de données pour des tâches de QA non orientées vers la recherche d'informations telles que la compréhension de lecture. Pour des langues comme Fon et Bemba sans Wikipedia dédié, des invites pertinentes de Wikipédia en français et en anglais ont été utilisées pour stimuler la génération de questions en langue maternelle. Pour le swahili, les questions TyDi QA sans réponse ont été examinées pour vérifier leur exactitude. L'incapacité de l'équipe originale TyDi QA à localiser un paragraphe swahili approprié pour répondre à ces questions a nécessité leur inclusion. Des feuilles de calcul simples ont facilité ce processus d'élaboration de questions.

Avant de passer à la deuxième étape, les coordinateurs d'équipe ont examiné les questions recueillies pour leur correction grammaticale et leur adéquation aux fins de QA de recherche d'informations.

## 2.2.2 Traduction des questions

Les questions recueillies ont été traduites des langues africaines originales vers des langues pivots en suivant Asai et al. (2021). L'anglais a été utilisé comme langue pivot pour toutes les langues sauf le wolof et le fon, pour lesquelles le français a été utilisé. Lorsque cela était possible, les questions recueillies par un membre de l'équipe ont été attribuées à un autre membre de l'équipe pour la traduction, afin de garantir davantage que seules les questions factuelles ou procédurales qui sont grammaticalement correctes soient incluses dans le jeu de données final. Cela sert de couche de validation supplémentaire pour les questions recueillies.

## 2.2.3 Récupération de réponses

En utilisant les questions traduites comme requêtes, le moteur de recherche programmable de Google a été utilisé pour récupérer les paragraphes de Wikipédia qui sont candidats à contenir une réponse dans la langue pivot correspondante. L'interface Mechanical Turk a été utilisée—toutes les annotations ont été réalisées par les membres de l'équipe. a été utilisé pour montrer les paragraphes candidats aux membres de l'équipe qui ont ensuite été invités à identifier 1) le paragraphe qui contient une réponse et 2) l'étendue minimale exacte de la réponse. Dans le cas des questions polaires, les membres de l'équipe devaient sélectionner « Yes » ou « No » au lieu du segment minimal. Dans les cas où les paragraphes candidats ne contenaient pas la réponse à la question correspondante, les membres de l'équipe ont été invités à sélectionner l'option "No gold paragraph".

Comme pour le recueil des questions, les membres de l'équipe ont suivi une phase de formation, qui comprenait une réunion de groupe au cours de laquelle les lignes directrices ont été partagées et les annotateurs ont été guidés dans l'utilisation de l'outil d'étiquetage. Deux rounds d'entraînement à l'étiquetage dans l'outil ont été réalisés.

## 2.2.4 Traduction de la réponse

Pour obtenir des réponses dans les langues africaines, nous avons traduit les réponses dans les langues pivots vers les langues africaines correspondantes. Nous avons attribué la tâche de traduction des réponses étiquetées par les membres de l'équipe à différents membres de l'équipe afin de garantir l'exactitude. Les traducteurs ont reçu pour instruction de réduire au minimum le segment des réponses traduites. Dans les cas où les réponses sélectionnées étaient incorrectes ou où les annotateurs n'ont pas sélectionné le segment minimal, nous avons soit supprimé la question, soit corrigé la réponse, soit ré-annoté la question à l'aide de l'outil d'annotation.

## 2.3 Contrôle de la qualité

Nous avons appliqué des mesures rigoureuses de contrôle de la qualité tout au long du processus de génération des ensembles de données pour en vérifier l’intégrité, la qualité et la pertinence. Notre stratégie consistait à recruter des locuteurs natifs comme annotateurs et coordinateurs d'équipe. Chaque annotateur a suivi une formation initiale au recueil de questions via des invites en anglais, avec une rétroaction personnalisée axée sur la génération de questions factuelles et l'évitement des réponses contenues dans les invites. Les annotateurs devaient atteindre au moins 90 % d'exactitude pour passer à l'élaboration de questions dans leur langue maternelle, avec des tours d'entraînement supplémentaires en tête-à-tête fournis si nécessaire.

Chaque équipe linguistique comprenait au moins trois membres, les équipes de Fon et de Kinyarwanda faisant exception et accueillant deux membres chacune. Cette structure a été conçue pour garantir que différents membres de l'équipe géraient l'élaboration des questions et la traduction, améliorant ainsi le contrôle de la qualité. Des questions non factuelles ou inappropriées ont été signalées pendant les phases de traduction et d'étiquetage des réponses, ce qui a conduit à leur correction ou à leur retrait. Les coordinateurs d'équipe ont examiné méticuleusement toutes les paires question-réponse ainsi que leurs traductions, tandis que les gestionnaires centraux vérifiaient la cohérence des traductions. Les contrôles post-annotation ont aidé à corriger des problèmes courants tels que la longueur de la réponse et la sélection incorrecte des réponses.

## 2.4 Ensemble de données final

Les statistiques de l'ensemble de données sont présentées au tableau 3, qui comprend des renseignements sur les langues, leurs langues pivots correspondantes et le nombre total de questions recueillies pour chaque langue. Le jeu de données final est constitué d'un total de 12 239 questions à travers 10 langues différentes, avec 8 892 paires de questions-réponses correspondantes. Nous avons observé un taux de couverture de réponse élevé, avec seulement 27 % des questions totales étant sans réponse possible en utilisant Wikipedia. Cela peut être attribué au manque d'informations pertinentes sur Wikipedia, surtout pour les entités liées à l'Afrique avec des informations rares. Malgré cette rareté, nous avons pu trouver des réponses à plus de 60% des questions dans la plupart des langues de notre collection.

## 3 Tâches et références

Dans le cadre de l'évaluation de l'AFRIQA, nous suivons la méthodologie proposée dans Asai et al. (2021) et évaluons ses performances sur trois tâches différentes: XOR-Retrieve, XOR-PivotLanguageSpan et XOR-Full. Chaque tâche pose des défis uniques pour la recherche d'information interlingue et la QA en raison de la nature peu dotée en ressources de nombreuses langues africaines.

## 4 Expériences

## 4.1 Systèmes de traduction

Une approche courante pour la QA interlingue consiste à traduire les requêtes de la langue source vers une langue cible, qui est ensuite utilisée pour trouver une réponse dans un passage donné. Pour nos expériences, nous explorons l'utilisation de différents systèmes de traduction comme base de référence pour AFRIQA. Nous considérons la traduction humaine, Google Translate, et les modèles de traduction open source tels que NLLB (NLLB Team et al., 2022) et les modèles M2M-100 affinés (Adelani et al., 2022a) dans des configurations zero-shot.

p06-01.png

Tableau 3 : Informations sur l'ensemble de données : Ce tableau contient des informations clés sur l'ensemble de données AFRIQA

Google Translate. Nous utilisons Google Translate car il fournit une traduction prête à l'emploi pour 7 langues sur 10 dans notre ensemble de données. Bien que Google Traduction fournisse une référence de traduction solide pour de nombreuses langues, nous ne pouvons garantir la reproductibilité future de ces traductions, car il s'agit d'une API de produit et qu'elle est constamment mise à jour. Pour nos expériences, nous utilisons le système de traduction tel qu'il était en février 2023.

NLLB. NLLB est un système de traduction open source entraîné sur 100+ langues et fournit une traduction pour toutes les langues dans AFRIQA. Au moment de la publication, NLLB fournit une traduction de pointe dans de nombreuses langues et couvre toutes les langues de notre ensemble de données. Pour nos expériences, nous utilisons les modèles NLLB de taille 1.3B.

## 4.2 Récupération de passages (XOR-Retrieve)

Nous présentons deux systèmes de récupération de référence : translate–retrieve et références interlingues. Dans la référence translate–retrieve, nous traduisons d'abord les requêtes à l'aide des systèmes de traduction décrits dans §4.1. Les requêtes traduites sont utilisées pour récupérer des passages pertinents à l'aide de différents systèmes de récupération décrits ci-dessous. Alternativement, la référence interlingue récupère directement des passages dans la langue pivot sans avoir besoin de traduction en utilisant un récupérateur dense multilingue.

BM25. BM25 (Robertson and Zaragoza, 2009) est un modèle classique de récupération basée sur la fréquence des termes qui fait correspondre les requêtes aux passages pertinents en utilisant la fréquence des occurrences de mots dans les requêtes et les passages. Nous utilisons l'implémentation de BM25 fournie par Pyserini (Lin et al., 2021) avec les hyperparamètres par défaut k1 = 0,9, b = 0,4 pour toutes les langues.

mDPR. Nous évaluons les performances de mDPR, une adaptation multilingue du modèle Dense Passage Retriever (DPR) (Karpukhin et al., 2020) utilisant BERT multilingue (mBERT). Nous avons affiné mDPR sur le jeu de données MS MARCO de classement de passages (Bajaj et al., 2018) pour nos expériences. La récupération est effectuée à l'aide de l'implémentation de Faiss Flat Index fournie par Pyserini.

Hybride éparse-dense. Nous explorons également des références hybrides éparses-denses, une combinaison de récupérateurs épars (BM25) et hybrides (mDPR). Nous utilisons une combinaison linéaire des deux systèmes pour générer une liste réordonnée de passages pour chaque question.

## 4.3 Prédiction de l'étendue des réponses

Pour évaluer les capacités de sélection de réponses des modèles sur AFRIQA, nous combinons différentes approches de traduction, de QA extractive et de QA générative.

QA générative sur les passages de référence. Pour évaluer les performances de la QA générative, nous utilisons mT5-base (Xue et al., 2021) affiné sur SQuAD 2.0 (Rajpurkar et al., 2016) et l'évaluons à l'aide de requêtes traduites et originales. On a fourni au modèle les requêtes et les passages de référence qui ont été annotés à l'aide d'une invite de modèle, et il génère les réponses aux questions.

QA extractive sur les passages récupérés. Pour les références XOR-PivotLanguageSpan, nous avons utilisé un modèle de QA extractive qui extrait le segment de réponse des passages récupérés produits par les différentes références de récupération décrites dans la section 4.2. Le modèle est entraîné pour extraire les segments de réponse de chaque passage, ainsi que la probabilité indiquant la vraisemblance de chaque réponse. Le segment de réponse avec la probabilité la plus élevée est sélectionné comme réponse correcte. Nous avons entraîné un modèle de lecteur DPR multilingue, initialisé à partir de mBERT et affiné sur Natural Questions (Kwiatkowski et al., 2019).

p07-01.png

Tableau 4 : Rappel de récupération Recall@10 : Ce tableau présente les résultats du rappel de récupération pour divers types de traduction sur l'ensemble de test d'AFRIQA. Le tableau montre le pourcentage de passages récupérés qui contiennent la réponse pour les 10 passages récupérés les plus pertinents. La dernière colonne représente la récupération interlingue, où nous sautons l'étape de traduction et utilisons les requêtes originales. Nous mettons en gras le modèle le plus performant pour chaque langue dans le scénario de l'oracle de traduction humaine et dans le scénario de la traduction automatique du monde réel.

p07-02.png

Tableau 5 : Prédiction des réponses sur des passages de référence génératifs : Comparaison des scores F1 et d'exactitude de correspondance exacte pour la prédiction générative des segments de réponse sur l'ensemble de test en utilisant mT5-base (Xue et al., 2020) comme architecture de base.

## 5 Résultats et analyse

## 5.1 Résultats de XOR-Retrieve

Nous présentons les résultats de récupération pour le rappel@10 dans le Tableau 4. Le tableau comprend des résultats de récupérateur utilisant différents systèmes de traduction et de récupération. Nous rapportons également les performances avec les requêtes originales et les requêtes traduites par des humains. Le tableau montre que la récupération hybride utilisant la traduction humaine donne les meilleurs résultats pour toutes les langues, avec un rappel@10 moyen de 73,9. Isolément, la récupération mDPR surpasse BM25 pour tous les types de traduction. Ce tableau nous permet également de comparer l'efficacité des différents systèmes de traduction pour localiser les passages pertinents pour la QA interlingue dans les langues africaines. Ceci est illustré à la Figure 1, montrant les taux de rappel du récupérateur pour différents types de traduction à différentes coupures en utilisant mDPR.

p07-03.png

Tableau 6 : Prédiction extractive de réponses sur passages de référence : Comparaison des scores F1 et de correspondance exacte pour la prédiction extractive d'empan de réponse sur l'ensemble de test en utilisant AfroXLMR-base (Alabi et al., 2022) comme modèle de base.

p08-01.png

Tableau 7 : scores F1 sur la génération de réponses en langue pivot en utilisant un modèle de lecteur multilingue extractif avec différentes méthodes de traduction et de récupération des requêtes.

p08-02.png

Tableau 8 : Résultats XOR-Full F1 combinant différents systèmes de traduction et de récupération.

Nous observons que la traduction humaine donne une meilleure exactitude que tous les autres types de traduction, ce qui indique que les systèmes de traduction automatique de pointe actuels ont encore un long chemin à parcourir pour traduire avec précision les langues africaines. Google Translate affiche de meilleurs résultats pour les langues où il est disponible, tandis que le modèle NLLB offre une meilleure couverture. Le modèle de récupération interlingue qui récupère des passages en utilisant des questions dans leur langue d'origine est le moins efficace de tous les types de modèles. Cela illustre que les représentations interlingues apprises par les méthodes de récupération actuelles ne sont pas encore de qualité suffisante pour permettre une récupération précise entre différentes langues.

## 5.2 Résultats de XOR-PivotLanguageSpan

Prédiction de réponse à partir du passage de référence. Nous évaluons d'abord la configuration de QA générative en utilisant des passages de référence. Nous présentons les résultats F1 et Exact Match en utilisant différentes méthodes pour traduire la requête dans le Tableau 5. La traduction humaine des requêtes surpasse systématiquement l'utilisation de requêtes traduites par machine, qui surpasse l'utilisation de requêtes dans leur langue d'origine.

Prédiction des réponses sur les passages récupérés Nous évaluons maintenant les performances en utilisant des passages extraits de §5.1. Nous présentons les résultats F1 et Exact Match avec différentes combinaisons de traduction-récupérateur dans le tableau 7. Nous extrayons les segments de réponse uniquement des 10 passages récupérés les mieux classés pour chaque question en utilisant un modèle de lecteur multilingue extractif (voir §4.3). Le modèle attribue une probabilité à chaque segment de réponse, et nous sélectionnons la réponse avec la probabilité la plus élevée comme réponse finale.

p08-03.png

Figure 1 : Graphique du rappel@k du récupérateur pour différents systèmes de traduction. Les scores présentés dans ce graphique proviennent de la récupération mDPR.

Nos résultats montrent que la récupération hybride utilisant des requêtes traduites par des humains atteint les meilleures performances en moyenne sur toutes les langues. L'utilisation de requêtes traduites par des êtres humains surpasse généralement l'utilisation de traductions par Google Translate et NLLB, quel que soit le système de récupération utilisé. En termes de méthodes de récupération, mDPR est généralement plus performant que BM25, avec un gain moyen de 3 points F1 pour différents types de traduction. Ces résultats soulignent l'importance de sélectionner soigneusement les combinaisons traduction–récupérateur pour obtenir les meilleurs résultats de prédiction de segment de réponse en QA interlingue.

## 5.3 Résultats de XOR-Full

Chaque pipeline se compose de composants pour la traduction des questions, la récupération des passages, l'extraction des réponses et la traduction des réponses. À partir du tableau 8, nous observons que la traduction automatique de Google combinée à mDPR est la plus efficace. Cela est suivi d'un pipeline combinant la traduction NLLB avec mDPR.

## 6 Travaux connexes

TAL africain Parallèlement aux efforts visant à inclure davantage de langues à faibles ressources dans la recherche sur le TALN (Costa-jussà et al., 2022; Ruder, 2020), la demande de TALN ciblant les langues africaines, qui représentent plus de 30% des langues parlées dans le monde (Ogueji et al., 2021), est en croissance. Cela a conduit à la création de jeux de données multilingues publics ciblant les langues africaines pour diverses tâches de TAL telles que l'analyse de sentiments (Muhammad et al., 2023; Shode et al., 2022), l'identification de la langue (Adebara et al., 2022), la génération de texte à partir de données (Gehrmann et al., 2022), la classification de sujets (Adelani et al., 2023; Hedderich et al., 2020), la traduction automatique (Adelani et al., 2022a; Nekoto et al., 2020), et la NER (Eiselen, 2016; Adelani et al., 2021, 2022b).

Des jeux de données pour les tâches de QA et de recherche d'information ont également été créés. Ils sont toutefois très peu nombreux et s’adressent à des langues individuelles (Abedissa et al., 2023; Wanjawa et al., 2023) ou à un petit sous-ensemble de langues parlées dans des pays individuels (Daniel et al., 2019; Zhang et al., 2022). Compte tenu du grand nombre de langues linguistiquement diverses et de langues dont l'information est rare dans la région, les ensembles de données multilingues et interlingues sont encouragés pour catalyser les efforts de recherche. À notre connaissance, il n'existe pas de jeux de données de QA de langues africaines interlingues à récupération ouverte disponibles publiquement.

Comparaison avec les autres ressources. Les jeux de données multilingues de QA ont ouvert la voie à l'apprentissage simultané de modèles de langage à travers plusieurs langues, avec à la fois des jeux de données de compréhension de lecture (Lewis et al., 2020) et d'autres jeux de données de QA (Longpre et al., 2021; Clark et al., 2020) utilisant principalement des sources de données publiques telles que Wikipedia, SQUAD et le jeu de données Natural Questions. Pour remédier à la rareté des informations des sources de données typiquement utilisées pour les langues peu dotées, des jeux de données interlingues (Liu et al., 2019; Asai et al., 2021) ont vu le jour, qui traduisent entre les langues peu dotées et les langues bien dotées, fournissant ainsi un accès à un plus grand pool de recherche d'information, ce qui diminue la fraction de questions sans réponse. Malgré ces efforts, cependant, l'inclusion des langues africaines reste extrêmement rare, comme le montre le tableau 1, qui compare notre jeu de données à d'autres jeux de données de QA étroitement liés. TyDi QA présente le swahili comme seule langue africaine parmi les 11 langues qu'il couvre.

## 7 Conclusion

Dans ce travail, nous faisons un pas vers le comblement de l'écart d'information entre les locuteurs natifs de nombreuses langues africaines et la vaste quantité d'informations numériques disponibles sur le web en créant AFRIQA, le premier jeu de données de QA interlingue à récupération ouverte axé sur les langues africaines avec plus de 12 000 questions. Nous anticipons qu'AFRIQA aidera à améliorer l'accès à des informations pertinentes pour les locuteurs de langues africaines. En tirant parti de la puissance de la QA interlingue, nous espérons combler l'écart d'information et promouvoir la diversité et l'inclusivité linguistiques dans l'accès à l'information numérique.

## Limites

Nos recherches se concentrent sur l'utilisation des versions anglaise et française de Wikipedia comme base de connaissances pour créer des systèmes capables de répondre à des questions dans 10 langues africaines. Bien que Wikipédia soit une source exhaustive de connaissances, elle ne reflète pas fidèlement toutes les sociétés et cultures (Callahan et Herring, 2011). Il existe une compréhension limitée des contextes africains avec relativement peu d'articles Wikipedia dédiés au contenu lié à l'Afrique. Cela pourrait potentiellement limiter la capacité d'un système de QA à trouver avec précision des réponses à des questions liées aux traditions, pratiques ou entités africaines. De plus, en nous concentrant sur l'anglais et le français et les langues pivot, nous pourrions introduire certaines inexactitudes ou ambiguïtés de traduction qui pourraient impacter les performances d'un système de QA.

Remédier à ces limites nécessite des efforts concertés pour développer des bases de connaissances plus localisées ou améliorer les sources existantes telles que Wikipédia en mettant à jour ou en créant des articles qui reflètent la diversité et la richesse des sociétés africaines.

## Notes

∗ Contribution égale.

1 Les données sont disponibles à l'adresse suivante: https://github.com/masakhane-io/afriqa et https://huggingface.co/datasets/masakhane/afriqa

2 Ces questions sont à la recherche d'informations en ce sens qu'elles sont rédigées sans voir la réponse, comme c'est le cas avec les utilisateurs réels de systèmes de questions-réponses. Nous contrastons cela avec la tâche de compréhension de lecture où l'auteur de la question voit le passage de la réponse avant de rédiger la question ; ce type de questions tend à avoir à la fois un chevauchement lexical plus élevé avec la question et à susciter des questions qui peuvent ne pas être d'un intérêt général.

3 https://www.wikipedia.org/

4 La compréhension de lecture diffère de la QA de recherche d'informations dans la mesure où les rédacteurs de questions voient la réponse avant d'écrire la question et testent ainsi la compréhension du texte de la réponse plutôt que la capacité générale à fournir une réponse correcte.

5 Le français est largement utilisé dans les régions où le fon et le wolof sont parlés, il peut donc y avoir une probabilité plus élevée de trouver des réponses en français qu'en d'autres langues pivots.

6 https://developers.google.com/custom-search/

7 Notez que si Google Translate prend en charge 133 langues, il n'inclut pas le Bemba, le Fon, ni le Wolof.

8 Pour les résultats de récupération de rappel@k, nous supposons qu'il n'y a qu'un seul passage de référence malgré la possibilité que d'autres passages récupérés contiennent la réponse.

9 https://huggingface.co/bert-base-multilingual-uncased

10 https://github.com/facebookresearch/DPR

## Références

Tilahun Abedissa, Ricardo Usbeck, and Yaregal Assabie. 2023. Amqa: Amharic question answering dataset. arXiv preprint arXiv:2303.03290.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. Afrolid: A neural language identification tool for african languages. arXiv preprint arXiv:2210.11744.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Sabah al azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka I. Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. 2023. Masakhanews: News topic classification for african languages.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Tatsuya Amano, Juan P González-Varo, and William J Sutherland. 2016. Languages are still a major barrier to global science. PLoS biology, 14(12):e2000933.

Mikel Artetxe, Sebastian Ruder, and Dani Yogatama. 2020. On the cross-lingual transferability of monolingual representations. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4623–4637, Online. Association for Computational Linguistics.

Akari Asai, Jungo Kasai, Jonathan Clark, Kenton Lee, Eunsol Choi, and Hannaneh Hajishirzi. 2021. XOR QA: Cross-lingual open-retrieval question answering. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 547–564, Online. Association for Computational Linguistics.

Payal Bajaj, Daniel Campos, Nick Craswell, Li Deng, Jianfeng Gao, Xiaodong Liu, Rangan Majumder, Andrew McNamara, Bhaskar Mitra, Tri Nguyen, Mir Rosenberg, Xia Song, Alina Stoica, Saurabh Tiwary, and Tong Wang. 2018. MS MARCO: A Human Generated MAchine Reading COmprehension Dataset. arXiv:1611.09268v3.

Ewa S. Callahan and Susan C. Herring. 2011. Cultural bias in wikipedia content on famous persons. J. Am. Soc. Inf. Sci. Technol., 62(10):1899–1915.

Zhiyu Chen, Wenhu Chen, Charese Smiley, Sameena Shah, Iana Borova, Dylan Langdon, Reema Moussa, Matt Beane, Ting-Hao Huang, Bryan Routledge, and William Yang Wang. 2021. FinQA: A dataset of numerical reasoning over financial data. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 3697–3711, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jonathan H. Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. TyDi QA: A benchmark for information-seeking question answering in typologically diverse languages. Transactions of the Association for Computational Linguistics, 8:454–470.

Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Jeanne E Daniel, Willie Brink, Ryan Eloff, and Charles Copley. 2019. Towards automating healthcare question answering in a noisy multilingual low-resource setting. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 948–953.

Martin d'Hoffschmidt, Wacim Belblidia, Quentin Heinrich, Tom Brendlé, and Maxime Vidal. 2020. FQuAD: French question answering dataset. In Findings of the Association for Computational Linguistics:

EMNLP 2020, pages 1193–1208, Online. Association for Computational Linguistics.

Roald Eiselen. 2016. Government domain named entity recognition for south african languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348.

Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan A Botha, Michael Chavinda, Ankur Parikh, and Clara Rivera. 2022. Tata: A multilingual table-to-text dataset for african languages. arXiv preprint arXiv:2211.00142.

Michael A Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on african languages. arXiv preprint arXiv:2010.03179.

Mandar Joshi, Eunsol Choi, Daniel Weld, and Luke Zettlemoyer. 2017. TriviaQA: A large scale distantly supervised challenge dataset for reading comprehension. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1601–1611, Vancouver, Canada. Association for Computational Linguistics.

Vladimir Karpukhin, Barlas Oguz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, and Wen-tau Yih. 2020. Dense passage retrieval for open-domain question answering. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6769–6781, Online. Association for Computational Linguistics.

Tom Kwiatkowski, Jennimaria Palomaki, Olivia Redfield, Michael Collins, Ankur Parikh, Chris Alberti, Danielle Epstein, Illia Polosukhin, Jacob Devlin, Kenton Lee, et al. 2019. Natural questions: a benchmark for question answering research. Transactions of the Association for Computational Linguistics, 7:453–466.

Patrick Lewis, Barlas Oguz, Ruty Rinott, Sebastian Riedel, and Holger Schwenk. 2020. MLQA: Evaluating cross-lingual extractive question answering. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7315–7330, Online. Association for Computational Linguistics.

Jimmy Lin, Xueguang Ma, Sheng-Chieh Lin, JhengHong Yang, Ronak Pradeep, and Rodrigo Nogueira. 2021. Pyserini: A Python toolkit for reproducible information retrieval research with sparse and dense representations. In Proceedings of the 44th Annual International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR 2021), pages 2356–2362.

Jiahua Liu, Yankai Lin, Zhiyuan Liu, and Maosong Sun. 2019. XQA: A cross-lingual open-domain question answering dataset. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 2358–2368, Florence, Italy. Association for Computational Linguistics.

Shayne Longpre, Yi Lu, and Joachim Daiber. 2021. MKQA: A linguistically diverse benchmark for multilingual open domain question answering. Transactions of the Association for Computational Linguistics, 9:1389–1406.

Jorge Martinez-Gil. 2021. A survey on legal question answering systems. arXiv preprint arXiv:2110.07333.

Todor Mihaylov, Peter Clark, Tushar Khot, and Ashish Sabharwal. 2018. Can a suit of armor conduct electricity? a new dataset for open book question answering. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2381–2391, Brussels, Belgium. Association for Computational Linguistics.

Timo Möller, Anthony Reina, Raghavan Jayakumar, and Malte Pietsch. 2020. COVID-QA: A question answering dataset for COVID-19. In Proceedings of the 1st Workshop on NLP for COVID-19 at ACL 2020, Online. Association for Computational Linguistics.

Hugo MP Morales, Murilo Guedes, Jennifer S Silva, and Adriano Massuda. 2021. Covid-19 in brazil—preliminary analysis of response supported by artificial intelligence in municipalities. Frontiers in Digital Health, 3:648585.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. arXiv preprint arXiv:2302.08956.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. SQuAD: 100,000+ Questions for Machine Comprehension of Text. arXiv e-prints, page arXiv:1606.05250.

Stephen Robertson and Hugo Zaragoza. 2009. The probabilistic relevance framework: Bm25 and beyond. Foundations and Trends in Information Retrieval, 3(4):333–389.

Sebastian Ruder. 2020. Why you should do nlp beyond english. Sebastian Ruder https://ruder. io/nlp-beyond-english.

Sebastian Ruder and Avirup Sil. 2021. Multi-domain multilingual question answering. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: Tutorial Abstracts, pages 17–21.

Maarten Sap, Vered Shwartz, Antoine Bosselut, Yejin Choi, and Dan Roth. 2020. Commonsense reasoning for natural language processing. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: Tutorial Abstracts, pages 27–33, Online. Association for Computational Linguistics.

Iyanuoluwa Shode, David Ifeoluwa Adelani, and Anna Feldman. 2022. yosm: A new yoruba sentiment corpus for movie reviews.

Manveer Singh Tamber, Ronak Pradeep, and Jimmy Lin. 2023. Pre-processing matters! improved wikipedia corpora for open-domain question answering. In 45th European Conference on Information Retrieval, ECIR 2023, page Forthcoming.

Barack W. Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen Mconyango, Lawrence Muchemi, and Edward Ombui. 2023. Kenswquad – a question answering dataset for swahili low resource language. ACM Trans. Asian Low-Resour. Lang. Inf. Process. Just Accepted.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2022. Making a miracl: Multilingual information retrieval across a continuum of languages.

## A Préparation des passages de Wikipédia

Wikipédia est un choix populaire comme base de connaissances pour les expériences de questions-réponses (QA) à récupération ouverte, où les articles sont généralement divisés en passages de longueur fixe qui sont indexés et utilisés pour la récupération et la compréhension de la lecture, comme le montrent des travaux antérieurs tels que (Karpukhin et al., 2020; Asai et al., 2021). Cependant, Tamber et al. (2023) ont souligné que la division des articles en passages fragmentés et disjoints peut avoir un impact négatif sur les performances de compréhension en lecture en aval. À la place, ils ont proposé une approche de segmentation par fenêtre coulissante pour créer des passages à partir des articles de Wikipedia. En accord avec cette méthodologie, nous avons utilisé la même approche pour créer des passages pour nos expériences de systèmes de questions-réponses interlingues.

Pour créer nos passages, nous avons téléchargé les dumps Wikipédia datés du 01 mai 2022, pour Wikipédia en anglais et du 20 avril 2022, pour Wikipédia en français. Nous avons ensuite appliqué l'approche de la fenêtre glissante pour générer des passages de longueur fixe de 100 tokens chacun à partir de ces dumps. Ces passages servent de base de connaissances pour la récupération et l'extraction des réponses. En adoptant l'approche de segmentation de fenêtre coulissante pour créer des passages Wikipedia, nous visons à améliorer les performances de compréhension en lecture en aval. Les passages de longueur fixe permettent un indexage et une récupération efficaces des informations pertinentes pour une question donnée, tout en réduisant l'impact des informations disjointes et fragmentées qui peuvent survenir lors de la division arbitraire des articles.

## B Détails de l'entraînement et de l'évaluation

## B.1 Lecteur mDPR :

Nous entraînons un modèle de lecteur DPR multilingue en utilisant bert-base-multilingual-uncased pré-entraîné comme base du modèle. Le modèle a été entraîné pour prédire le segment de réponse correct pour une question étant donné un ensemble de passages pertinents. Nous avons entraîné notre modèle en utilisant la sortie du récupérateur DPR sur l'ensemble d'entraînement et de développement de Natural questions et évalué sur l'ensemble de test de AFRIQA de manière zero-shot. Le modèle a été entraîné sur 4 GPU Nvidia A6000 avec une taille de lot de 16 et 2 étapes d'accumulation de gradient. Nous avons utilisé un taux d'apprentissage initial de 5e-5 et 500 étapes d'échauffement. La liste complète des hyperparamètres d'entraînement peut être trouvée dans le Tableau 9.

p13-01.png

Tableau 9 : Configurations d'entraînement du lecteur DPR

## B.2 Lecteur AfroXLM-R

Pour extraire les segments de réponse des passages de référence, nous entraînons des modèles de lecteurs extractifs sur l'ensemble d'entraînement de Squad 2.0 (Rajpurkar et al., 2016) et fQuad (d'Hoffschmidt et al., 2020) en utilisant AfroXLM-R comme modèle de base. Nous avons évalué les modèles sur les requêtes de test et les passages de référence annotés. Les modèles ont été entraînés pendant 5 époques en utilisant un taux d'apprentissage fixe de 3e-5 et une taille de lot de 16 sur un seul GPU Nvidia A100.

## B.3 Lecteur mT5

Nous avons effectué un réglage fin du transformeur multilingue pré-entraîné texte-à-texte (mT5) (Xue et al., 2020) sur le jeu de données Squad 2.0 (Rajpurkar et al., 2016) pour générer des réponses à partir des passages de référence. Nous avons entraîné le modèle pendant 5 époques avec un taux d'apprentissage de 3e-5 et une taille de lot de 32 sur un seul GPU Nvidia A100.

## C Scores BLEU de traduction automatique

Le tableau 10 montre le score BLEU des différents systèmes de traduction sur l'ensemble de test d'AFRIQA, évalué par rapport aux requêtes traduites par des humains. Google Translate offre les meilleures performances dans les langues qu'il prend en charge, tandis que NLLB 1.3B obtient des performances légèrement inférieures avec une couverture linguistique plus large.

## D Expériences supplémentaires

## D.1 Exactitude de récupération Top-20/100

Nous présentons les résultats d'exactitude du top-20 des récupérateurs dans le Tableau 11.

Cela met davantage en lumière l'effet en aval de la qualité de traduction sur l'efficacité du récupérateur, les traductions humaines montrant une meilleure exactitude que les autres systèmes de traduction automatique.

p14-01.png

Tableau 10 : Scores BLEU de traduction : Score BLEU de certains systèmes de traduction sur l'ensemble de test pour la tâche de traduction de réponses. Notez que Google Translate n'est pas encore disponible dans toutes les langues, en raison de leur nature très peu dotée.

## D.2 Résultats de XOR-Full

Le tableau 12 présente les scores d'exactitude de correspondance exacte et BLEU de la tâche XOR-Full. Le tableau contient les résultats en aval de différents pipelines de traduction-récupération pour extraire le segment de réponse et le traduire à nouveau dans la même langue que la question.

## E Résumé des propriétés linguistiques de la langue

Dans le tableau 13, nous fournissons une analyse structurée des typologies, des structures grammaticales et de la phonologie des 10 langues d'AFRIQA.

p15-01.png

Tableau 11 : Rappel de récupération @20/100 : Ce tableau présente les résultats du rappel de récupération @20/100 pour différents types de traduction sur l'ensemble de test d'AFRIQA. Cela montre la part des 20 ou 100 premiers passages récupérés qui contiennent la réponse. La récupération interlingue saute l'étape de traduction.

p15-02.png

Tableau 12: Résultats XOR-Full

p16-01.png

Tableau 13: Caractéristiques linguistiques de la langue: Ce tableau fournit une ventilation des typologies, des structures grammaticales et de la phonologie des 10 langues d'AFRIQA
