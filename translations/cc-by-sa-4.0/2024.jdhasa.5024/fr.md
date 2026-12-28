> Machine translation (fr) of "Exploring ASR fine-tuning on limited domain-specific data for low-resource languages" by Franco Mak, Avashna Govender, Jaco Badenhorst, https://upjournals.up.ac.za/index.php/dhasa/article/view/5024, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploration de l'ajustement fin de l'ASR sur des données spécifiques au domaine limitées pour les langues peu dotées

Franco Mak, Avashna Govender, Jaco Badenhorst

**Affiliations**  
Mak, Franco  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  
  
Govender, Avashna  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  
  
Badenhorst, Jaco  
Voice Computing Research Group, CSIR Next Generation Enterprises and Institutions Cluster, Pretoria, South Africa  


## Résumé

La majorité des onze langues d'Afrique du Sud sont peu dotées, posant un défi majeur au développement de la reconnaissance automatique de la parole (ASR). Les systèmes ASR modernes nécessitent une grande quantité de données qui sont extrêmement difficiles à trouver pour les langues à faibles ressources. De plus, les corpus de parole et de texte disponibles pour ces langues tournent principalement autour de contenus gouvernementaux, politiques et bibliques. Par conséquent, cela entrave la capacité des systèmes ASR développés pour ces langues à bien fonctionner, surtout lors de l'évaluation de données en dehors de ces domaines. Pour atténuer ce problème, le kit d'outils Icefall Kaldi II a introduit de nouveaux scripts de modèles transformeurs, facilitant l'adaptation de modèles pré-entraînés à l'aide de données d'adaptation limitées. Dans cet article, nous avons exploré la technique d'utilisation de modèles ASR pré-entraînés dans un domaine où plus de données sont disponibles (données gouvernementales) et l'avons adaptée à un domaine entièrement différent avec des données limitées (données d'actualités radiodiffusées). L'objectif était d'évaluer si de telles techniques peuvent dépasser l'exactitude des modèles ASR antérieurs développés pour ces langues.

Nos résultats ont montré que le modèle Conformer de classification temporelle connexionniste (CTC) a obtenu des taux d'erreur de mots significativement plus bas par rapport aux modèles TDNN-F précédents évalués sur les mêmes jeux de données. Cette recherche représente un pas en avant dans l’atténuation des problèmes de rareté des données et l’amélioration de la performance de l’ASR pour les langues à faibles ressources en Afrique du Sud.

## Mots-clés

Reconnaissance automatique de la parole, ajustement fin, langues peu dotées, collecte de données, données d'actualités radiodiffusées

## 1 Introduction

La reconnaissance automatique de la parole, un modèle qui convertit la langue parlée en texte, devient de plus en plus intégrée dans notre vie quotidienne. L'ASR joue aujourd'hui un rôle central dans le fonctionnement des assistants vocaux, des services de transcription et de dictée et, surtout, est devenu un outil de transformation qui peut permettre aux communautés de communiquer avec des appareils dans plusieurs langues. Cependant, le développement de l’ASR a été largement biaisé vers des langues à ressources élevées qui répondent souvent aux cultures occidentales, créant un déficit d’accessibilité pour les communautés communiquant dans des langues à faibles ressources. En Afrique du Sud, cette division est marquée, car 10 des 12 langues officielles du pays sont peu dotées et font face à une pénurie critique de données étiquetées pour l'entraînement de modèles ASR efficaces Badenhorst & de Wet (2022). De plus, les corpus de parole et de texte existants pour ces langues sont principalement centrés sur le contenu gouvernemental, politique et biblique. Cette couverture limitée du contenu entraîne des taux d'erreur élevés lorsque l'on tente de transcrire du contenu dans des domaines en dehors de cette portée. Notre recherche vise à relever ce défi en explorant des méthodologies où nous pouvons tirer parti des données existantes en utilisant des techniques d'adaptation et d'ajustement fin pour augmenter l'exactitude sur le contenu hors domaine, ce qui contribuera ensuite à la création de nouveaux jeux de données étiquetés spécifiques au domaine. Par exemple, les données de radiodiffusion sont une ressource largement inexploitée en Afrique du Sud qui offre un bassin dynamique et sans cesse croissant de contenu audio dans la plupart des langues sud-africaines. Tirer parti de cette ressource peut ouvrir la voie à des modèles ASR améliorés spécifiquement adaptés aux nouvelles de radiodiffusion.

Dans ce travail, nous nous sommes concentrés sur 3 langues sud-africaines à savoir: Afrikaans (Afr), isiZulu (Zul) et Sesotho (Sot). Chacune de ces langues appartient à des familles de langues différentes en Afrique du Sud. isiZulu est une langue Nguni et Sesotho est l'une des langues Sotho. Puisqu'il existe des différences acoustiques et linguistiques distinctes entre ces langues, l'évaluation de ces langues fournira des informations significatives sur la question de savoir si les techniques explorées dans cet article donneraient des transcriptions de haute qualité lorsqu'elles seraient évaluées sur les autres langues à faibles ressources en Afrique du Sud qui relèvent généralement de ces deux grandes familles linguistiques.

## 2 Travaux antérieurs

La faisabilité de l'exploitation des données de parole issues de diffusions radio pour le développement de systèmes de reconnaissance automatique de la parole (ASR) pour les langues sud-africaines a été évaluée pour la première fois dans Badenhorst & de Wet (2021). Dans ce travail, une procédure de récolte de données semi-automatique a été proposée. Des modèles de réseaux de neurones artificiels à délai temporel factorisés (TDNN-F) ont été utilisés pour générer des transcriptions au niveau des phones des données de parole récoltées dans différents domaines. Les résultats ont montré que lors de l'évaluation sur des données de parole provenant d'un nouveau domaine pour l'afrikaans, un taux d'erreur de phone (PER) d'environ 20 % a été mesuré. À ces PER, des expériences de suivi ont confirmé un taux potentiel de transcription des mots dans la trentaine pour les données d’actualités (Badenhorst & de Wet 2023). Les taux d'erreur de transcription dans d'autres langues ont cependant été plus élevés et, dans le but de créer des données de parole correctement annotées, la première publication a déjà conclu que des techniques de modélisation acoustique meilleures devaient être recherchées.

Le travail présenté dans Badenhorst & de Wet (2023) a davantage étudié la possibilité de créer des ressources de parole diverses à partir de données de diffusion radio non annotées en utilisant une version affinée de la procédure semi-automatique de collecte de données proposée dans Badenhorst & de Wet (2021). Le travail s'est concentré sur l'adaptation des modèles ASR sur deux domaines dans les données de radiodiffusion, à savoir les bulletins d'information et les dramatiques radiophoniques. Les modèles de référence ont été entraînés à l'aide des données NCHLT (Barnard et al. 2014) qui comprennent principalement des énoncés courts de parole lue. L'adaptation de ces modèles de référence aux données des nouvelles et des dramatiques, comme prévu, a entraîné plus d'erreurs de transcription. La raison principale de cela est que les données d'information diffèrent considérablement des données de parole NCHLT en ce sens qu'elles contenaient des énoncés beaucoup plus longs. Les données des pièces radiophoniques diffèrent considérablement des données du NCHLT en ce qui concerne le style de parole, car les données des pièces radiophoniques correspondent davantage à la parole conversationnelle qu'à la parole lue trouvée dans les données du NCHLT. De plus, les données des dramatiques radiophoniques contenaient du bruit de fond. Cependant, l'amélioration des taux d'erreur a été obtenue en adaptant des modèles acoustiques avec moins de 10 heures de données annotées manuellement du même domaine, pour les styles de parole et les conditions acoustiques qui ne sont représentées dans aucun des corpus de parole existants.

## 3 Conception expérimentale

## 3.1 Données et préparation

## 3.1.1 Données d'entraînement

Le corpus oral du National Centre for Human Language Technology (NCHLT) est le plus grand corpus oral disponible publiquement qui inclut des données de parole et textuelles comprenant environ 55 heures de segments audio courts de 200 locuteurs environ dans les 11 langues officielles écrites d'Afrique du Sud (Barnard et al. 2014). Cet ensemble de données a été utilisé pour entraîner les modèles de référence dans ce travail, appelés modèles pré-entraînés. Cet ensemble de données est composé de fichiers audio monocanaux avec une fréquence d'échantillonnage de 16 kHz et un débit de 16 bits. Ces données de parole contiennent des énoncés de parole lue clairs avec un bruit de fond minimal. Le tableau 1 résume les statistiques audio du corpus oral du NCHLT.

## 3.1.2 Données d'adaptation

Le jeu de données d'informations radiodiffusées utilisé comme données d'adaptation pour l'ajustement fin dans ce travail a été obtenu dans le cadre d'un projet de collecte de données en cours visant à enregistrer de nouvelles données audio à partir de stations de radio sud-africaines.

Tableau 1 : Statistiques récapitulatives pour les données NCHLT

p03-01.png

Les transcriptions correspondantes pour ces données ont été automatiquement transcrites en utilisant la procédure de collecte de données proposée dans Badenhorst & de Wet (2023), résultant en des ensembles de données comprenant environ 150 heures (pour chaque langue) d'audio transcrit pour six langues sud-africaines avec couverture des bulletins d'information. Les six langues comprennent : l'afrikaans, l'isiZulu, le sesotho, l'isiXhosa, le tshivenda et le sesotho sa Leboa.

Un sous-ensemble limité de ces transcriptions générées automatiquement a été vérifié manuellement pour corriger d'éventuelles erreurs de transcription, ce qui a abouti à 15 heures de données audio étiquetées et vérifiées par langue. Au cours de la vérification manuelle, chaque transcription a été marquée pour les inexactitudes entre crochets. Par exemple, tous les mots inintelligibles ont été marqués avec "[?]", tous les mots d'autres langues ont été marqués avec "['foreign'+transcription word]" et tous les mots partiels ou incomplets ont été marqués comme des fragments de mots. Après vérification manuelle, une analyse a été effectuée sur les transcriptions de sortie pour compiler une liste de toutes les inexactitudes transcrites présentes dans l'ensemble de données. Les résultats ont montré que les lecteurs de nouvelles radio utilisent fréquemment des mots anglais dans la diffusion, autrement dit une alternance codique. Puisque le développement du modèle dans ce travail s'est concentré uniquement sur des modèles spécifiques à la langue composés d'une seule source linguistique, seuls les segments audio pour lesquels les transcriptions correspondantes ne contenaient aucune inexactitude ont été utilisés. De cette manière, les données d'adaptation ne contenaient aucun mot étranger ou inintelligible. Le tableau 2 résume les statistiques audio pour le jeu de données d'adaptation des nouvelles radiodiffusées.

Tableau 2 : Statistiques récapitulatives des données d'informations radiodiffusées après avoir supprimé tous les segments contenant des inexactitudes

p03-02.png

## 3.2 Sélection du modèle

Kaldi est une boîte à outils de reconnaissance vocale open source pour l'ASR et le traitement du signal. Dans Badenhorst & de Wet (2019), les modèles TDNN-F ont été entraînés en suivant des recettes du kit d'outils Kaldi (Povey et al. 2011). Le kit d'outils Kaldi a depuis été mis à jour vers Kaldi 2 (K2) ainsi que de nouvelles recettes de modèles trouvées dans un dépôt open source appelé Icefall. Une grande variété de recettes de modèles pour la reconnaissance automatique de la parole en streaming et non en streaming est disponible dans Icefall. Dans ce travail, trois recettes Icefall ont été choisies pour l'exploration initiale, notamment : les recettes Conformer CTC, transducteur élagué sans état et TDNN LSTM CTC. Le modèle Conformer CTC est un modèle transformeur (Gulati et al. 2020) combiné avec un module de convolution et utilise un CTC (ou classification temporelle connexionniste) pour la perte et le décodage (Graves et al. 2006). Le transducteur élagué sans état est un modèle de transducteur de réseau neuronal récurrent (RNN-T) avec un calcul de perte plus rapide impliquant des limites d'élagage de récursion RNN-T (Kuang et al. 2022). Le troisième modèle est le réseau de neurones artificiels à retard temporel (TDNN) avec mémoire à long et court terme (LSTM) utilisant la perte CTC. Pour chacune de ces recettes, un modèle de référence isiZulu a été entraîné en utilisant le jeu de données NCHLT isiZulu. Parmi les 3 implémentations, le modèle Conformer CTC a produit les taux d'erreur de mots (WERs) les plus bas et a donc été le modèle de choix.

Icefall propose trois versions du modèle Conformer CTC. Selon la documentation trouvée dans le dépôt Icefall, les différences entre chaque variation sont les suivantes :

modèle de référence.

2. Conformer CTC 2: Selon un document Results.md trouvé dans le dépôt Icefall Github, les auteurs ont amélioré le Conformer CTC original en mettant en œuvre un modèle d’attention CTC retravaillé qui, selon eux, s’entraîne plus rapidement, offre une meilleure stabilité et des WER légèrement meilleurs.

3. Conformer CTC 3: Un Conformer qui implémente un mode de streaming qui prend en charge la pénalité de retard de symbole. La pénalité de retard est une méthode qui réduit la latence de streaming tout en ayant un impact minimal sur l'exactitude de la reconnaissance (Kang et al. 2022).

Les modèles pour chacune des nouvelles versions du modèle Conformer CTC ont été entraînés en utilisant le même ensemble de données NCHLT isiZulu. Parmi les trois modèles comparés, le Conformer CTC 2 a obtenu les meilleures performances. Le même processus de sélection de modèle a été répété pour le jeu de données NCHLT Afrikaans, et la même tendance que pour l'isiZulu est apparue. Pour cette raison, le modèle Conformer CTC 2 a été choisi pour le travail qui a suivi.

## 3.3 Entraînement du modèle

Tableau 3 : Hyperparamètres du modèle pendant l'entraînement

p04-01.png

Le modèle de base Conformer CTC 2 a été entraîné pour les 3 langues sur les ensembles de données linguistiques NCHLT respectifs: Afrikaans, isiZulu et Sesotho. Le tableau 3 résume les hyperparamètres du modèle utilisés pendant l'entraînement. Les mêmes paramètres ont été utilisés pour les 3 modèles de référence. Les modèles ont été entraînés pendant 30 époques, et chaque époque a ensuite été évaluée pour déterminer le taux d'erreur de phones (PER). Le PER a été la principale mesure utilisée pour évaluer les performances, car l'évaluation au niveau des phonèmes donne un rapport plus précis de la fréquence des erreurs de substitution, d'omission et d'addition que le modèle a commises par rapport à l'évaluation au niveau des mots. Pour évaluer la performance de la transcription, les taux d'erreur de mots (WER) ultérieurs ne sont calculés qu'à des PER sélectionnés en utilisant des modèles de langage empruntés à des travaux antérieurs de raffinement textuel réalisés par Badenhorst & de Wet (2023). Ces modèles de langage étaient des modèles ARPA 3-grammes construits à partir des corpus de texte NCHLT CTexT (Puttkammer et al. 2014) de la langue pertinente.

Pour commencer le réglage fin, l'objectif était d'abord d'obtenir un modèle de référence NCHLT pré-entraîné qui était le plus optimisé pour le domaine des nouvelles diffusées, de sorte que l'ensemble de test utilisé pour évaluer la performance de chaque époque de référence était une heure de données de nouvelles diffusées. L'époque avec le PER le plus bas a ensuite été sélectionnée. Pendant l'ajustement fin, ces modèles de référence pré-entraînés ont été davantage entraînés à l'aide des données d'adaptation des informations diffusées jusqu'à ce que le modèle converge à nouveau.

## 3.3.1 Données de test

Le jeu de données d'adaptation des nouvelles donné dans le Tableau 2 est petit. Réserver une partie de l'ensemble de données déjà limité pour l'utiliser comme ensemble de test pourrait ne pas servir de bon indicateur de la performance réelle du modèle. Par conséquent, une validation croisée en 5 plis a été utilisée pour évaluer la performance du modèle Conformer CTC 2 après ajustement fin. Les données d'adaptation des nouvelles ont été divisées au hasard en 5 sous-ensembles égaux. Le modèle de référence NCHLT a été ajusté finement par un entraînement supplémentaire sur quatre des sous-ensembles, le cinquième sous-ensemble servant d'ensemble de test. Le modèle a été évalué, puis la procédure de réglage fin a été relancée avec la même base de référence NCHLT, mais avec un sous-ensemble différent utilisé comme ensemble de test. Répétez ce processus jusqu'à ce que chaque sous-ensemble ait servi d'ensemble de test. Le résultat moyen de reconnaissance sur les cinq modèles a servi de mesure de performance globale du modèle.

Un ensemble de données distinct, plus petit, sur les nouvelles diffusées était également disponible pour l'évaluation des modèles. Il s'agit d'un ancien jeu de données d'informations qui a été utilisé dans Badenhorst & de Wet (2023) pour évaluer les performances des modèles TDNN-F précédents. La source de cet ensemble de données est la même que les données d'adaptation des nouvelles décrites dans le tableau 2, mais il n'y a pas de chevauchement. Dans cet article, cet ensemble de test plus ancien ne sera utilisé que pour comparer les résultats des nouveaux modèles Conformer CTC 2 avec les résultats TDNN-F précédemment obtenus. Le Tableau 4 décrit les statistiques audio de cet ancien ensemble de test d'informations.

Tableau 4 : Statistiques récapitulatives pour l'ancien ensemble de données d'informations diffusées utilisé dans les travaux précédents (Badenhorst & de Wet 2023)

p05-01.png

## 4 Résultats

## 4.1 Modèles de référence

Pour créer un modèle de base pré-entrainé NCHLT, la recette Conformer CTC 2 a été appliquée aux données d'entraînement NCHLT. Le tableau 5 présente la meilleure performance de reconnaissance obtenue pour chaque modèle de référence. Tous les taux d'erreur de mots et les taux d'erreur de phones dans cet article ont été obtenus à partir d'un décodage 1-best, qui extrait le meilleur chemin du treillis de décodage comme résultat du décodage.

Au cours de l'entraînement, on a observé que le nombre d'époques requis pour que les modèles NCHLT convergent sur la reconnaissance des nouvelles diffusées dans chaque langue différait. Le modèle pour l'afrikaans a été optimisé après seulement 6 époques, tandis que l'isiZulu et le Sesotho ont tous deux nécessité 17 époques avant que le modèle ne commence à sur-ajuster vers le NCHLT.

Tableau 5 : Meilleur taux d'erreur de phones et taux d'erreur de mots pour chaque modèle de référence évalué sur un ensemble de test d'une heure d'actualités radiodiffusées

p05-02.png

## 4.2 Modèles réglés finement

L'époque la plus performante du pré-entraînement indiquée au tableau 5 a été choisie pour un entraînement ultérieur en l'ajustant sur l'ensemble de données d'adaptation des nouvelles diffusées pour 25 autres époques. Comme mentionné dans la Section 3.3.1, une stratégie de validation croisée en 5 parties a été employée pour évaluer la performance du modèle après ajustement fin sur le domaine des nouvelles diffusées. Le tableau 6 présente les meilleures performances de chaque modèle affiné évalué sur son sous-ensemble d'essai respectif.

D'après les résultats présentés au tableau 6, il est évident que le PER et le WER se sont améliorés après l'ajustement du modèle de référence sur les données d'adaptation des nouvelles diffusées. L'écart type pour le PER et le WER de chacun des cinq sous-ensembles est faible, ce qui indique que les performances du modèle sont cohérentes et stables.

Dans le tableau 7 ci-dessous, nous comparons le PER et le WER du modèle TDNN-F entraîné dans des travaux antérieurs (Badenhorst & de Wet 2023) par rapport au modèle Conformer CTC 2 affiné. L'ensemble de test utilisé ici est un ancien jeu de données d'actualités décrit dans le Tableau 4 ci-dessus. Les modèles Conformer CTC 2 du sous-ensemble 2 de l'ensemble de validation croisée à 5 plis du tableau 6 ont été utilisés pour l'évaluation, car ils ont obtenu un faible PER pour les trois langues.

## 4.3 Impact des données spécifiques au domaine

Les résultats expérimentaux ci-dessus ont montré que l'ajustement d'un modèle NCHLT de base sur des données d'adaptation de nouvelles supplémentaires a entraîné une reconnaissance améliorée lorsqu'elle a été évaluée sur des données de nouvelles diffusées. Cependant, les modèles ASR obtiennent généralement des améliorations de reconnaissance lorsqu'ils reçoivent des données d'entraînement supplémentaires. Pour comparer les performances gagnées grâce à l'ajustement fin d'un modèle de référence sur des données spécifiques au domaine par rapport à l'utilisation de plus de données hors domaine de même quantité, une expérience supplémentaire utilisant 15 heures de données de nouvelles diffusées en afrikaans (Tableau 2) a été menée.

Tableau 6 : Taux d'erreur de phone et taux d'erreur de mots les plus bas de chacun des cinq sous-ensembles de validation croisée des données d'adaptation des nouvelles diffusées

p06-01.png

Tableau 7 : Comparaison des taux d'erreur de mots entre le TDNN-F issu de Badenhorst & de Wet (2023) et le modèle Conformer CTC ajusté finement à partir du sous-ensemble 2 du jeu de modèles de validation croisée

p06-02.png

Pour comparer l'impact des données dans le domaine par rapport aux données hors domaine, 15 heures de données d'entraînement NCHLT en afrikaans présentées dans le tableau 1 ont été sélectionnées au hasard pour être utilisées comme données d'adaptation hors domaine. Un nouveau modèle de référence a ensuite été entraîné sur les 38 heures restantes de données NCHLT en afrikaans pour 20 époques. Encore une fois, l'époque avec la meilleure performance lorsqu'elle est évaluée sur une heure d'un ensemble de test de nouvelles de radiodiffusion indépendant a été choisie comme modèle de base de départ. Ce modèle a été dupliqué et affiné séparément sur les deux ensembles de données d'adaptation pour 20 époques. Les meilleurs résultats de reconnaissance pour les deux modèles lorsqu'ils sont évalués sur l'ensemble de test de nouvelles de radiodiffusion sont donnés dans le tableau 8 ci-dessous. Le numéro d'époque qui a donné les meilleures performances est également inclus. Lors de l'ajustement, le modèle de base a été considéré comme l'époque zéro.

Tableau 8 : Comparaison des taux d'erreur après ajustement sur les données d'actualités internes au domaine ou sur les données NCHLT externes au domaine

p06-03.png

## 5 Discussion

Dans ce travail, l'objectif était d'explorer divers modèles pour déterminer s'il est possible de réduire les erreurs de transcription sur un ensemble de test hors domaine. Notre exploration a commencé par entraîner 3 types de modèles Conformer CTC en utilisant les données NCHLT qui contiennent principalement du contenu qui se prête aux données gouvernementales, tandis que les données que nous souhaitons transcrire ou tester avec précision contiennent du contenu d'actualité. Les résultats de ces modèles de référence NCHLT, lorsqu'ils sont évalués sur des données d'actualités radiodiffusées hors domaine, sont présentés dans le Tableau 5. Les résultats de WER les plus bas des modèles de référence, lorsqu'ils sont testés sur une heure de nouvelles radiodiffusées, étaient d'environ 50 % pour l'afrikaans et l'isiZulu, et de 77 % pour le sesotho. Ces taux d'erreur élevés indiquent que le modèle se surajuste au contenu présent dans NCHLT lors du pré-entraînement, et a donc obtenu de mauvais résultats sur des données non vues en dehors de ce domaine. Il a également été observé que pour l'afrikaans, le modèle convergeait le plus rapidement tandis que pour isiZulu et Sesotho, le modèle prenait plus de temps à converger.

Nous émettons l'hypothèse qu'il pourrait y avoir plusieurs raisons à ces différences. D’abord et avant tout, il y a des différences morphologiques entre les langues elles-mêmes. Niesler et al. (2005) ont effectué une analyse des ensembles de phones et des transcriptions de phones entre quatre langues sud-africaines (afrikaans, anglais, isiZulu et isiXhosa), et ont constaté que l'isiZulu était sensiblement plus complexe et diversifié sur le plan phonétique que l'afrikaans. Ils ont conclu que la reconnaissance automatique de la parole pourrait être intrinsèquement plus difficile pour l'isiZulu et l'isiXhosa comparé à l'afrikaans et à l'anglais, ce qui pourrait expliquer pourquoi le modèle Conformer CTC 2 a pu apprendre plus facilement les propriétés acoustiques de l'afrikaans.

D’après des travaux antérieurs, il était également évident que des motivations acoustiques existent pour les différences de performance ASR étant donné les corpus de parole NCHLT. L’analyse du modèle TDNN-F 1d dans Badenhorst & de Wet (2019) a montré que les PER du test NCHLT de l’afrikaans étaient approximativement le double de ceux de l’isiZulu et du Sesotho. En fait, le PER du sesotho était le deuxième plus élevé de toutes les langues. Par conséquent, sur le plan acoustique, les données d'entraînement NCHLT pour l'isiZulu et le sesotho ne semblaient pas être aussi efficaces, même pour l'ASR intra-domaine NCHLT, comparé à l'afrikaans. Il n'est pas entièrement clair pourquoi les taux d'erreur étaient si différents, mais en plus, comme le montre le tableau 1, les segments d'entraînement NCHLT de l'isiZulu et du sesotho ont une durée moyenne plus longue que ceux de l'afrikaans. Les segments plus longs pourraient par exemple inclure une variabilité acoustique supplémentaire telle que divers effets de fond.

Pour améliorer l'exactitude de la transcription, nous avons étudié la capacité du modèle à généraliser à d'autres domaines en exposant le modèle à une quantité limitée de données d'adaptation. Ainsi, nous avons affiné les modèles de référence en entraînant le modèle davantage sur les données d'adaptation des nouvelles diffusées à partir desquelles nos données de test sont dérivées. En raison de la taille limitée de ces données d'adaptation, une méthode de validation croisée en 5 plis a été utilisée pour évaluer la performance globale du modèle Conformer CTC 2. Les résultats du tableau 6 montrent que des améliorations des mesures de reconnaissance avec de faibles écarts-types ont été obtenues dans les trois langues. Le modèle du sous-ensemble 2 a été sélectionné pour une évaluation plus approfondie sur un test d'actualités de diffusion plus ancien dans le tableau 7, et a montré une meilleure performance de reconnaissance par rapport aux résultats précédents du modèle TDNN-F de Badenhorst & de Wet (2023).

Une autre explication de l'amélioration des mesures de reconnaissance après ajustement pourrait simplement être que davantage de données d'entraînement ont été introduites dans le modèle de base. Pour étudier l'impact des données spécifiques au domaine, l'expérience décrite dans la section 4.3 a été réalisée. La création et l'adaptation d'un modèle NCHLT de référence de 38 heures avec 15 heures de données dans le domaine et hors du domaine ont montré que l'introduction des 15 heures supplémentaires de données NCHLT hors du domaine avait un impact très faible sur les mesures de reconnaissance de l'ensemble de tests d'actualités. Cependant, l'introduction de 15 heures de données d'actualités dans le domaine a réussi à réduire les mesures de reconnaissance de moitié.

## 6 Conclusion

Le développement de modèles ASR pour les langues à faibles ressources en Afrique du Sud est confronté à des défis découlant de la rareté des données. Il est encore plus difficile de développer des systèmes ASR mieux adaptés à des domaines autres que ceux dans lesquels les données existantes prévalent. Les travaux présentés dans cet article ont exploré des méthodologies pour relever ce défi, en étudiant spécifiquement la viabilité de l’ajustement des modèles de base – initialement entraînés sur des données existantes pour nos langues à faibles ressources – à travers des données d’adaptation limitées dans des domaines ciblés, dans le but d’améliorer l’exactitude de la transcription.

Dans cette quête, les données d'actualités radiodiffusées sont apparues comme une ressource audio précieuse. L'acquisition de transcriptions correctement annotées pour ces données s'avère être une entreprise laborieuse et gourmande en ressources. En étant en mesure de générer des transcriptions précises des données de radiodiffusion, nous prévoyons un impact positif important sur les efforts de collecte de données à l'avenir. Cela, à son tour, contribue au développement de données étiquetées transcrites automatiquement qui peuvent être utilisées pour des avancées continues en ASR dans le pays.

De nouvelles techniques de modélisation présentées dans ce travail telles que Conformer CTC 2 ainsi que des ajustements supplémentaires sur des données d'adaptation limitées ont montré des résultats prometteurs dans la réduction des erreurs de transcription sur les données de radiodiffusion. Cela marque une avancée significative vers la génération réussie de corpus étiquetés plus précis dans nos langues locales, signifiant des progrès dans le développement en cours de la localisation de l'ASR à nos langues sud-africaines.

## Remerciements

La vérification manuelle des données d’actualités automatiquement transcrites a été rendue possible grâce au financement reçu du Département des sciences et de l’innovation par l’intermédiaire du Centre sud-africain pour les ressources linguistiques numériques (SADiLaR), https://www.sadilar.org/.We. Nous sommes également redevables au Centre for High Performance Computing (CHPC) du Cap pour la fourniture de ressources informatiques.

## Notes

1 Conformer CTC : le modèle Conformer original qui a été utilisé pour l'entraînement de l'isiZulu

## Références

Badenhorst, J. & de Wet, F. (2019), 'The usefulness of imperfect speech data for ASR development in low-resource languages', Information 10(9).

Badenhorst, J. & de Wet, F. (2021), 'Investigating the feasibility of harvesting broadcast speech data to develop resources for South African languages', Journal of the Digital Humanities Association of Southern Africa 3(03).

Badenhorst, J. & de Wet, F. (2022), 'NCHLT Auxiliary speech data for ASR technology development in South Africa', Data in Brief p. 107860.

Badenhorst, J. & de Wet, F. (2023), 'Gauging the accuracy of automatic speech data harvesting in five under-resourced languages', Journal of the Digital Humanities Association of Southern Africa 4(02).

Barnard, E., Davel, M., van Heerden, C., Wet, F. & Badenhorst, J. (2014), 'The NCHLT speech corpus of the South African languages', SLTU 2014 pp. 194–200.

Graves, A., Fernández, S., Gomez, F. & Schmidhuber, J. (2006), 'Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks', Proceedings of the 23rd International Conference on Machine Learning p. 369–376.

Gulati, A., Qin, J., Chiu, C.-C., Parmar, N., Zhang, Y., Yu, J., Han, W., Wang, S., Zhang, Z., Wu, Y. & Pang, R. (2020), 'Conformer: Convolutionaugmented Transformer for Speech Recognition', arXiv preprint arXiv:2005.08100.

Kang, W., Yao, Z., Kuang, F., Guo, L., Yang, X., lin, L., Żelasko, P. & Povey, D. (2022), 'Delaypenalized transducer for low-latency streaming ASR', arXiv preprint arXiv:2211.00490.

Kuang, F., Guo, L., Kang, W., Lin, L., Luo, M., Yao, Z. & Povey, D. (2022), 'Pruned RNN-T for fast, memory-efficient ASR training', arXiv preprint arXiv:2206.13236.

Niesler, T., Louw, P. & Roux, J. (2005), 'Phonetic analysis of Afrikaans, English, Xhosa and Zulu using South African speech databases', Southern African Linguistics and Applied Language Studies 23,459–474.

Povey, D., Ghoshal, A., Boulianne, G., Burget, L., Glembek, O., Goel, N., Hannemann, M., Motlicek, P., Qian, Y., Schwarz, P., Silovsky, J., Stemmer, G. & Vesely, K. (2011), 'The Kaldi Speech Recognition Toolkit', IEEE 2011 Workshop on Automatic Speech Recognition and Understanding.

Puttkammer, M., Schlemmer, M., Pienaar, W. & Bekker, R. (2014), 'NCHLT Afrikaans text corpora'.
