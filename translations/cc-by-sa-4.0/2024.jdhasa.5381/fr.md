> Machine translation (fr) of "Decoding Southern African Folktales using Hylistic Analysis" by Franziska Pannach, https://upjournals.up.ac.za/index.php/dhasa/article/view/5381, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Décodage des contes populaires d'Afrique australe à l'aide de l'analyse hylistique

Franziska Pannach

**Affiliations**  
Pannach, Franziska  
Center for Language and Cognition (CLCG)  
University of Groningen  


## Résumé

Dans cette soumission, le potentiel de l'analyse hylistique (Zgoll 2019, 2020) pour le domaine du folklore d'Afrique australe est démontré. À cette fin, des séquences narratives de contes populaires sont soigneusement reconstruites selon la nouvelle théorie hylistique et analysées sur un sous-ensemble de 30 contes populaires tirés de Nursery Tales and Histories of the Zulus de Henry Callaway, une ressource parallèle unique en anglais et en isiZulu vernaculaire.

L’ensemble de données, composé de 5176 énoncés narratifs distincts, appelés hylemes dans 384 séquences narratives, est présenté comme une ressource librement accessible qui détient un potentiel transformateur pour la réinterprétation et le traitement (automatique) des récits de contes populaires. Il s'agit de la première étape vers une investigation approfondie de la collection de Callaway, et d'un effort pour l'analyse des structures narratives des contes. L'ensemble de données peut être utilisé comme une ressource pour de nombreuses études futures sur les personnages et les intrigues des contes populaires ainsi que pour l'étude de l'isiZulu historique.

## Mots-clés

Analyse hylistique, Contes folkloriques, Dataset, Séquences narratives, Folkloristique numérique, Langage vernaculaire, isiZulu, Modélisation de sujets, Sémantique de trames

## 1 Introduction

La folkloristique numérique est l'étude des matériaux folkloriques, y compris les contes populaires, à l'aide d'outils numériques et de méthodes computationnelles. Il s’agit d’un vaste domaine qui s’étend de l’étude ethnographique des matériaux nés numériques (Tolbert & Johnson 2019) à la construction et à l’annotation de corpus folkloriques, par exemple par Hagedorn & Darányi (2022), la numérisation d’index de motifs, par exemple par Karsdorp et al. (2015), et l’analyse computationnelle et la construction d’outils pour les matériaux folkloriques sous toutes leurs formes.

Dans ce travail, je montre comment la nouvelle approche hylistique (Zgoll 2019, 2020) peut être appliquée pour annoter des récits dans les contes populaires d'Afrique australe, sur l'exemple du recueil Nursery Tales and Histories of the Zulus de Henry Callaway. L'annotation est encore une tâche largement manuelle ; cependant, les données résultantes ont un potentiel immense pour l'étude computationnelle et l'analyse ultérieure des matériaux narratifs (Stoffe) (Zgoll 2020).

Après une explication sur la manière dont les événements narratifs sont annotés à partir du texte source, cette contribution présente deux études de cas sur l'application d'outils computationnels sur des données au format hylistique, comparées au texte discursif original. Tout d'abord, le texte original et la structure hylistique sont traités à l'aide d'un analyseur sémantique de cadres pour voir comment les événements narratifs et leurs participants peuvent être extraits des deux représentations. Les résultats des deux approches sont comparés. Dans la deuxième étude de cas, différentes techniques de modélisation de thèmes sont utilisées pour découvrir et étudier les thèmes latents dans les séquences de contes populaires.

Le document est structuré comme suit : la section 2 situe ce papier dans le contexte de la recherche connexe. La section 3 explique comment les analyses hylistiques sont effectuées, la section 4 décrit la collection de contes de Callaway et introduit l'annotation hylistique des données. L'ensemble de données est ensuite utilisé dans les deux études de cas mentionnées ci-dessus dans la section 5. Le document se termine par une discussion dans la section 6 et une perspective sur les travaux futurs dans la section 7.

## 2 Travaux connexes

Les contes populaires ont été une cible d'étude dans les Humanités numériques depuis de nombreuses années, par exemple par le biais de la modélisation sémantique par Declerck et al. (2012), Karsdorp et al. (2015), Declerck et al. (2016) ou des analyses linguistiques (Karsdorp & Fonteyn 2019). La sous-discipline est souvent désignée par le terme Folkloristique computationnelle (Abello et al. 2012), bien que la folkloristique implique généralement d'autres objectifs de recherche, tels que l'étude des chansons populaires et des performances, des vêtements traditionnels, ou des idiomes et expressions vernaculaires.

L'annotation des caractéristiques structurelles des contes populaires selon l'approche formaliste de Propp (1968) a été réalisée manuellement, par exemple par Azuonye (1990), Okodo (2012), Lendvai et al. (2010), Pannach et al. (2021), en partie automatisée (Finlayson 2016, 2012) et tentée avec l'aide de grands modèles de langage (LLMs) (Gervás & Méndez 2024). Finlayson a montré que des structures narratives très complexes, telles que les fonctions proppiennes, peuvent être apprises avec des pipelines soigneusement modélisés, si des données annotées par des humains de haute qualité sont disponibles. (Finlayson 2017)

Reiter et coll. (2014) (de même que Pannach (2023b)) ont utilisé l’analyse sémantique des cadres, en conjonction avec d’autres technologies de TAL et des algorithmes d’alignement de séquences, pour extraire et aligner la structure narrative des contes populaires et des descriptions rituelles.

Cependant, les approches automatiques envers les contes populaires africains, en particulier en ce qui concerne leur structure narrative, sont rares. Les corpus annotés se concentrent souvent sur différents phénomènes, par exemple sur le discours (Aplonova et al. 2023) plutôt que sur les événements qui se déroulent dans une histoire.

## 3 Analyse Hylistique

L'approche Hylistique trouve son origine dans la recherche mythologique (Zgoll 2020) et a été largement appliquée dans cette discipline, pour des mythes issus de sources classiques ou du Proche-Orient ancien jusqu'à présent (Zgoll & Zgoll 2020, Zgoll et al. 2023). Cependant, comme cet article se propose de le démontrer, elle peut être appliquée pour l'analyse de toute forme de récit, fictif ou non fictif.

La sortie d'une analyse hylistique est une séquence dite de hylèmes, où une séquence représente une variante d'un matériau narratif (ou Stoff), tel qu'il apparaît dans une ressource. Le support de la ressource peut être textuel, mais aussi un objet (par exemple une sculpture), une image (par exemple une bande dessinée ou une peinture de vase), ou une version orale d'un récit. Pour l'application dans la recherche comparative sur les contes populaires, où la transmission orale et visuelle joue un rôle vital, l'approche hylistique est donc particulièrement bien adaptée.

Chaque séquence d'hyleme se compose d'éléments appelés hylemes. Un hyleme est une déclaration narrative qui représente un élément vital du contenu, par exemple un événement ou un état. L'ordre des hylèmes peut être soit l'ordre chronologique logique (fabula) soit l'ordre dans lequel il est représenté dans la source (syuzhet).

Les fonctions de hyleme encodent si un hyleme décrit un événement unique ou un état (duratif). Ainsi, un hyleme peut avoir l'une des quatre fonctions : duratif-initial, duratif-résultatif, duratif-constant, ou événement unique (hyleme standard). Les fonctions sont visualisées dans la Figure 1. Les hylèmes duratifs sont vrais sur une certaine "distance" dans la séquence, soit pendant toute la séquence (duratif-constant), soit seulement jusqu'à un certain point (duratif-initial), soit à partir d'un certain point (duratif-résultatif). Les types duratif-initial et duratif-résultatif sont donc sensibles au contexte. La valeur de la fonction de l'hyleme dépend des informations sémantiques d'un autre hyleme. Par exemple, si un hyleme "Le roi épouse une jeune femme" (événement unique) est présent, l'hyleme "La jeune femme est la reine" est duratif-résultatif. Cela ne devient vrai qu’à un certain moment de la narration. De la même manière, l'hyléme Le roi est heureux dans le tableau 1 est le résultat de l'accouchement de la reine, et ne se termine pas dans le cadre de la séquence. Il est donc également duratif-résultatif.

Une déclaration qui est vraie à un moment donné au cours de la narration est classée comme événement unique. Il peut s'agir par exemple d'une action comme ouvrir une porte. L'annotation des fonctions hylématiques peut être réalisée avec une concordance inter-juges globalement très bonne (Pannach 2023a). La séquence suivante (Tableau 1) donne des exemples dérivés des données annotées pour chacune des fonctions.

Tableau 1 : Exemples de fonctions hylématiques

## Fonction

événement unique-initial-duratif

## Exemple

« Une femme est enceinte. »

"La femme donne naissance à un enfant."

duratif-constant "La femme est une reine."

duratif-résultatif "Le roi est heureux."

p03-01.png

Figure 1 : Visualisation des fonctions hylématiques

Un hyleme se compose de trois composants de base, le sujet hyleme, le prédicat et l'objet. Un hyleme a au minimum un sujet et un prédicat. Si un hylème a plusieurs participants, il peut en résulter plusieurs sujets d'hylème, par exemple « La femme, le mari et leurs enfants vont se coucher ». Dans ce cas, l'hyléme a trois sujets. Par conséquent, le terme sujet ne se réfère pas strictement à la fonction grammaticale du sujet. Les hylèmes sont toujours à la voix active et au temps présent. Les séquences d'hylèmes ne constituent pas un texte continu, et n'utilisent donc pas de marqueurs discursifs ni de co-références inter-hylèmes. À la place, les noms propres sont toujours répétés.

Les informations importantes qui ne sont pas directement énoncées, mais qui sont implicites et qui peuvent être déduites avec certitude, sont indiquées par des crochets, par exemple « Unthlatu demande ce qu'Untombinde fait [dans le kraal de son père] ».

Chaque composant hylémique peut être davantage spécifié en utilisant des déterminants hylémiques, par exemple des adjectifs ou des adverbes/des propositions adverbiales. Ainsi, l'hylème "The old man pulls the root with all his strength." peut être divisé en les composants hylémiques suivants :

Dans un cadre idéal, chaque séquence (par fenêtre de contexte) serait extraite par plusieurs extracteurs en même temps, et comparée et discutée entre experts du domaine. Dans le cas du jeu de données présenté, les séquences sont les interprétations de l'auteur. Étant donné que les contes se rapprochent d'une version racontée oralement (par exemple, ils sont souvent accompagnés de répétitions et d'adresses au public), la plupart des récits de la collection de Callaway sont simples et donc plus faciles à suivre que d'autres, par exemple des récits mythologiques fondés sur des descriptions rituelles. Dans ce dernier cas, il y a souvent beaucoup plus de place pour l'interprétation en raison de certains aspects non directement mentionnés dans la source ou manquants, et ils nécessitent une expertise très détaillée, par exemple dans les anciennes cultures sumérienne et mésopotamienne, et des discussions animées par des experts.

p03-02.png

Dans le cadre de cette étude, l'analyse hylistique a été choisie plutôt que d'autres techniques de modélisation et d'analyse narrative pour deux raisons : Premièrement, contrairement à d'autres théories narratives, comme la Morphologie de Propp, l'hylistique montre une plus grande versatilité à travers les domaines (c'est-à-dire qu'elle peut être facilement appliquée à de nouvelles données tant qu'elles sont narratives au sens large). Elle généralise bien et ne vient pas avec des hypothèses a priori sur la structure narrative.

Deuxièmement, les séquences qui en résultent modélisent la structure narrative centrale sans se concentrer uniquement sur le texte (c'est-à-dire en incluant également les composantes narratives implicites). D'autres théories et schémas d'annotation pour les événements narratifs, en particulier ceux qui sont plus faciles à automatiser, doivent naturellement se concentrer sur ce qui est présent dans le texte, risquant ainsi de manquer des aspects essentiels.[1]. Par exemple, nous pouvons imaginer un conte folklorique comme Blanche-Neige et les Sept Nains raconté comme un monologue du personnage principal. En tant qu'annotateurs humains, nous reconnaîtrions le personnage qui parle, tandis que les algorithmes d'extraction pourraient ne pas être en mesure d'identifier le personnage.

## 4 Données et approche

Les séquences Hyleme sont extraites manuellement par un expert du domaine en une série d’étapes. Tout d'abord, l'expert du domaine identifie une source pertinente, par exemple un texte et la fenêtre contextuelle qui contient la variante narrative. Deuxièmement, les hylémes sont extraits dans le format standardisé, comme décrit ci-dessus. Les étapes d'extraction sont visualisées à la figure 3. Après l'identification de la fenêtre de contexte et l'extraction ultérieure des hylèmes, ceux-ci sont ordonnés logiquement (fabula ; Stoff - chronologiquement). La séquence d'hylémes résultante représente alors une variante narrative d'un Stoff (voir Zgoll (2020)).

Afin de faciliter la comparabilité automatisée entre les séquences, certains événements narratifs ont été annotés de manière standardisée (sans utiliser un vocabulaire contrôlé spécifique), ce que je recommande vivement. Par exemple, les événements de retour étaient toujours annotés comme CHARACTER returns to PLACE, même si le texte utilisait différentes verbalisations telles que return, come back, go back to, arrive back at et ainsi de suite. La parole directe était largement évitée, à moins que le phrasé exact n'ait une signification (par exemple dans les chants ou les formes de sorts magiques), au lieu de cela, ils étaient annotés comme des événements de communication PERSONNAGE dit que... / PERSONNAGE répond que...

Au total, 383 séquences d'hylémes ont été construites pour 30 contes de la collection de Callaway. Comme prévu, les étiquettes des hylémes sont inégalement distribuées. La plupart des hylèmes (4176) sont des hylèmes réguliers correspondant à des événements uniques, qui encodent principalement des actions importantes, telles que la chasse, le départ/le retour, ou le mariage. Parmi les hylèmes duratifs, 535 sont duratifs-constants, 322 sont -résultatifs, et 143 sont -initiaux, voir Figure 4. Les séquences contiennent 68 entités nommées distinctes (50 PER, 4 LOC, 14 MISC). Les séquences varient en longueur d'un hyleme à 88 hylemes (en fonction de la longueur du texte dans la fenêtre contextuelle, ici: entre les sous-titres).

Il convient de noter que certains des contes originaux, et en particulier les commentaires originaux et les notes de bas de page de Callaway, contiennent des termes et un langage qui ne sont pas acceptables aujourd'hui, par exemple se référant à des personnes. Ces termes n'ont pas été utilisés dans les hylemes. Les données sont accessibles au public (au format csv) sous licence Creative Commons (CC-BY-SA 4.0)[2].

## 5 Application des données

Les données au format hylistique peuvent être appliquées dans diverses études en narratologie computationnelle. Son principal avantage est que les événements et les états narratifs au format hylistique sont plus faciles à modéliser et à harmoniser que dans les textes narratifs concurrents. Surtout dans le domaine littéraire, les événements ne sont souvent pas communiqués directement. Les événements ou les participants à l'événement peuvent être implicites, exprimés sous forme de discours ou de pensée directs ou indirects, ou communiqués par le biais d'un langage figuratif, tels que des comparaisons «[...] aussi agréables qu'un grain de sable dans l'œil [...]» (Eliot 1994). Les textes littéraires sont donc complexes à traiter automatiquement en ce qui concerne la structure narrative et les participants, même si le texte est en anglais moderne et standard, et les analyses sont encore plus difficiles dans d'autres langues, en particulier les langues à faibles ressources.

## 5.1 Étude de cas 1: Analyse sémantique des trames

En raison de la structure standardisée des hylemes, l'analyse sémantique des cadres donne des résultats plus informatifs par rapport à l'application sur le texte original. À des fins de démonstration, j'applique l'analyse sémantique du cadre à la citation originale suivante (Callaway 1868):

"Uthlakanyana opened the door. (1) "Are you still angry, my uncle? (2) Do you no longer cry out so as to be heard; for I thought you were screaming? (3) My uncle, speak. (4) Why are you silent? (5) Just play your calabash, that I may listen and hear." (6) At length he entered; when he came, the cannibal was dead. (7) He took him out of the house, and took possession of it. (8) He slept, and was happy now. (9)" (Callaway 1868, p.34)

Le paragraphe peut être représenté en utilisant trois hylemes:

2. Uthlakanyana se moque du cannibale.

p05-01.png

Figure 2 : Extrait de Nursery Tales and Histories of the Zulus de Henry Callaway (Callaway 1868)

p05-02.png

Figure 3 : Étapes d'extraction des hylèmes sur l'exemple de la mort d'Orphée dans la Description de la Grèce de Pausanias, Source : Poster accompagnant (Pannach 2023a)

3. Le cannibale est mort.

Dans ce cas, la parole directe est subsumée par l'utilisation de se moquer comme prédicat hylème, car le contenu de la moquerie ne porte pas d'information narrative pertinente, puisque le héros farceur sait que le cannibale est mort. En revanche, « Je ne sais pas non plus comment ces animaux sont entrés dans mon sac » (ibid.) se traduit par l'hylème « Uthlakanyana dit qu'il ne sait pas comment les animaux sont entrés dans son sac » parce que la déclaration est un mensonge, ce qui est une information pertinente pour l'analyse du personnage.

p06-01.png

Figure 4 : Distribution des fonctions hylématiques dans le jeu de données

L'application d'un analyseur syntaxique sémantique de cadres (Chanin 2023) donne les cadres et les éléments de cadre (FEs) comme le montre le Tableau 2. Bien que le contenu des cadres soit en grande partie correctement analysé, on peut voir que les résultats ne sont corrects que sur un niveau sémantique superficiel mais pas sur un niveau narratif. Par exemple, à partir de la phrase « that I may listen and hear », l'analyseur syntaxique invoque à la fois un cadre de perception actif (listen) et un cadre de perception passif (hear), alors que le sens voulu est bien sûr que le cannibale mort ne peut plus jouer du tambour en calebasse, l'objet que le trickster désirait depuis le début. De plus, l'analyseur syntaxique ne peut pas distinguer entre les événements narratifs réels et les cadres invoqués par la parole directe, par exemple, le fait d'appeler le cannibale oncle n'implique pas une relation de parenté entre les deux personnages. Des étapes supplémentaires, telles que la vérification des déclarations dans la parole directe par rapport aux événements qui se produisent dans le récit, nécessitent un niveau supérieur d'inférence sémantique, par exemple, la connaissance du monde selon laquelle un cannibale mort ne peut pas parler, et donc le contenu de l'énoncé n'est pas vrai.

L'analyse sémantique par trame sur les données hylistiques est perceptiblement simple, comme le montre le tableau 3. L'attribution du cadre « People by vocation » pourrait prêter à discussion, et l'analyseur syntaxique n'a pas attribué de cadre à l'événement de moquerie, qui est une action caractéristique d'un trickster. Cependant, comme les hylèmes réduisent déjà l'entrée de l'analyseur syntaxique aux événements et états narratologiquement pertinents (opens(Uthlakanyana, door), dead(cannibal)), les résultats sont mieux adaptés à une analyse ultérieure, surtout lorsque plusieurs récits sont comparés.

L'annotation et l'analyse syntaxique sémantique des cadres peuvent nous donner des informations sur les événements narratifs et leurs participants, à la fois sur les séquences extraites et sur le texte intégral. Cependant, même si nous annotions manuellement les cadres sur le texte intégral de l'histoire et créions ainsi un ensemble de données parfait, nous manquerions toujours des événements importants - à savoir ceux qui sont implicites ou non directement énoncés dans le texte, par exemple la moquerie comme une action du personnage principal. Ainsi, l'étape supplémentaire des analyses hylistiques qui rend explicite ce qui est implicitement présent dans le texte, est encore précieuse.

## 5.2 Étude de cas 2 : Modélisation de sujets sur les séquences Hyleme

Dans la deuxième étude de cas, je souhaite démontrer comment les techniques de modélisation de sujets peuvent être utilisées pour rechercher des thèmes latents dans les séquences d'hylèmes. À cette fin, les sujets latents sont extraits en employant BERTopic (Grootendorst 2022) sur les hylemes individuels.

La technique est appliquée aux données au format hylistique avec des entités masquées et des termes vernaculaires, c'est-à-dire "[PER] prend [PER] par le bras." Cela est dû au résultat d'une étude précédente (Pannach 2023b), qui a largement traduit les contes eux-mêmes en tant que sujets lorsque les termes vernaculaires et les noms propres sont démasqués dans les données d'entraînement. Bien que cela puisse avoir une certaine application pour découvrir des contes à partir d'un grand ensemble de données d'hylemes, cela ne fournit pas beaucoup d'informations sur les sujets latents individuels à travers les séquences.

Ici, je compare les résultats de différentes stratégies de modélisation de sujets sur des données hylistiques et sur les textes de contes anglais utilisant BERTopic. À savoir, la configuration standard de BERTopic, un modèle avec des valeurs aberrantes réduites, un modèle KeyBertInspired [3], et enfin un modèle avec un nombre prédéfini de sujets k = 85. Le nombre de sujets découverts par chaque configuration est présenté dans le Tableau 4. L'un des avantages de BERTopic par rapport à d'autres approches, telles que LDA (Blei et al. 2003), est que le premier ne nécessite pas de pré-traitement des données, et ainsi ne souffre pas, dans la même mesure, de la propagation d'erreurs due aux problèmes de performance lors de l'étape de pré-traitement. Cependant, puisque le texte original est dérivé des fichiers PDF scannés du livre [4], le texte a dû être extrait à l'aide d'un outil OCR [5]. Ensuite, une bibliothèque de détection de langue [6] a été utilisée pour extraire le texte en anglais, et les textes de contes ont été divisés en phrases à l'aide du tokeniseur de phrases NLTK (Bird et al. 2009). Toutes ces étapes supplémentaires nécessitent soit un nettoyage manuel important des données, soit introduisent des erreurs dans les sujets résultants.

Tableau 2 : Résultats de l'analyse sémantique par cadre sur le texte original, (S = Index des phrases)

p07-01.png

Tableau 3 : Résultats de l'analyse sémantique par trame sur le texte de la séquence de l'hylème (H = index de l'hylème)

p07-02.png

Tableau 4 : Nombre de sujets découverts par modèle

p07-03.png

Dans la configuration standard, nous pouvons voir des sujets distincts dérivés de l'ensemble de données hylistiques qui se réfèrent à des champs sémantiques individuels, comme le montre la figure 5. Par exemple, le sujet 0 inclut des termes qui décrivent la royauté, tels que les rois et les reines ; tandis que le sujet 3 décrit des termes qui font référence à l'adhésion à la famille royale (par exemple, femme-épouse-reine). Le thème 2 comprend des termes sur les animaux, tels que les hyènes et les bovins. Notamment, le sujet 1 et le sujet 6 sont très similaires, contenant des termes qui se réfèrent aux cannibales affamés.

Dans la figure 8, les cartes de distances intertopiques du modèle standard, du modèle KeyBERTInspired et du modèle preset-85 sont illustrées. Elle montre qu'il existe un certain chevauchement entre les thèmes, par exemple le thème 58 et le thème 130, mis en évidence en rouge dans la figure 7b, décrivent des phénomènes météorologiques. Ils incluent des mots comme thunderstorm, raining, rain, thunders, starts (thème 58) et clouds, sky, fog, cloud, sun (thème 130). De cette façon, les cartes interthèmes peuvent être étudiées pour des groupes de thèmes, tels que ceux qui se réfèrent aux frères et sœurs (par exemple sisters, brothers, twins, thèmes 18 et 25, mis en évidence en orange), à l'agriculture (par exemple cattle, cattlepen, pasture, grazing, thèmes 68,83,88,111,119, mis en évidence en bleu). Les sujets sont généralement faciles à interpréter et contiennent des mots liés à des motifs qui apparaissent à travers les séquences d’hylémes, ce qui permet d’avoir un aperçu intéressant des thèmes des contes populaires.

De plus, nous pouvons également inspecter de nouveaux hylèmes pour les sujets les plus similaires contenus : par exemple, l'hylème fictif « [PER] cries at the [LOC] » est le plus similaire au sujet (KeyBERTInspired) contenant des termes tels que cries, crying, screams, enraged, upset et she. Cependant, BERTopic ne donne pas de bons résultats pour les séquences d'hylèmes dans le jeu de données présenté. Il ne donne que trois sujets, l'un contenant largement des mots vides, l'un faisant référence aux cannibales, et l'un contenant des termes vernaculaires et des termes liés à la structure familiale. Le référentiel du projet met à disposition les graphiques, les cartes de distances intertopiques, ainsi que les carnets de notes jupyter associés pour une inspection plus approfondie.

Les sujets entraînés sur le texte original sont plus sujets aux bruits. Par exemple, dans la Figure 6, on montre le sujet 2 avec des termes vernaculaires et des préfixes, qui auraient dû être filtrés par la détection de langue. Le sujet 4 inclut les artefacts provenant du masquage des entités nommées avec les balises [PER]. Néanmoins, BERTopic a trouvé des sujets similaires dans les deux jeux de données, par exemple dans la Figure 6 le sujet cannibale (sujet 1), ou le sujet royauté (sujet 7). En examinant de plus près les cartes des distances intersujets de la figure 7, on découvre davantage de « sujets de bruit », par exemple des abréviations tirées des notes de bas de page de Callaway ou des termes plus vernaculaires. Les sujets sont également sémantiquement plus proches que pour le modèle entraîné sur des données hylistiques, créant plus de clusters, comme le cluster de la famille, comme un cluster sur la cuisine et la préparation de la bière aigre, (thèmes 15, 19, 58, mis en évidence en orange dans la figure 8b).

## 6 Conclusion

Cet article présente l'application de la théorie hylistique pour le domaine du folklore. Il introduit brièvement ce que sont les hylèmes et les séquences d'hylèmes, et comment ils sont extraits des textes narratifs. Sur la base de l'annotation, il présente en outre un jeu de données librement disponible de plus de 5000 hylèmes basé sur la collection de contes des amaZulu de Henry Callaway. Sur cette base, deux études de cas démontrent quel type d'analyses supplémentaires peuvent être effectuées sur les données hylistiques à l'aide d'outils informatiques, à savoir l'analyse sémantique des cadres et la modélisation des sujets. Les deux techniques sont comparées à leur application sur les traductions anglaises des textes originaux.

## 7 Travaux futurs

Comme démontré, les données au format hylistique sont plus faciles à traiter avec des outils de traitement du langage naturel que le texte discursif concurrent. Avec l'ensemble de données présenté, les contes de Callaway peuvent être étudiés sous différentes perspectives, par exemple en analysant les personnages et leurs comportements associés en utilisant des techniques d'analyse des sentiments, les structures d'événements des contes (par exemple en identifiant des modèles récurrents et des sphères d'actions) et bien plus encore. Cet article utilise deux études de cas de base à des fins de démonstration, qui peuvent être étendues à des analyses plus détaillées, soit en ajoutant plus de données, par exemple d'autres parties de l'Afrique australe, soit d'un point de vue technique, par exemple en comparant différentes implémentations de l'analyseur syntaxique de la sémantique des cadres. Bien que l'annotation (de haute qualité) de la structure narrative soit encore largement une tâche manuelle, en particulier dans un domaine qui diffère par sa forme, son contenu et sa présentation des autres textes narratifs, comme les articles de journaux, les recherches futures pourraient explorer si l'annotation hylistique peut être assistée par une extraction semi-automatique des événements et états candidats, par exemple en utilisant des grands modèles de langage.

p09-01.png

Figure 5 : Top 8 des sujets dérivés d’hylémes individuels à l’aide de BERTopic (KeyBERTInspired)

p09-02.png

Figure 6: Top 8 des sujets dérivés du texte original en utilisant BERTopic (KeyBERTInspired)

p10-01.png

Figure 7 : Cartes de distance intertopiques pour la configuration standard, modèles thématiques KeyBERTInspired et preset-85

p10-02.png

Figure 8 : Cartes des distances interthèmes pour les modèles thématiques de configuration standard, KeyBERTInspired et preset-85

Étant donné que les données sont disponibles sous une licence Creative Commons, les séquences peuvent être réutilisées pour des études ultérieures par des experts du domaine et des chercheurs profanes intéressés. En outre, des experts du domaine et des experts en langue vernaculaire sont invités à explorer les récits restants de la collection et à ajouter leurs propres annotations.

À l'avenir, il est prévu de mapper les annotations aux passages de texte respectifs dans la langue vernaculaire et dans la traduction anglaise et de créer une édition annotée disponible au format XML-TEI.

J'espère que cette contribution motive davantage d'études d'annotation sur les contes traditionnels africains (et autres) en utilisant l'approche hylistique. Cela permettrait une comparaison à plus grande échelle (interculturelle) de la structure narrative, des modèles et de la représentation des personnages des contes populaires.

## Notes

[1] Je compare l'analyse hylistique à un modèle d'annotation d'événements et d'états différent par Gius & Vauth (2022) dans Pannach (2023a).

[2] github.com/FPannach/Callaway_ Hylistics/

[3] https://maartengr.github.io/BERTopic/api/representation/keybert.html

[4] http://emandulo.apc.uct.ac.za/ metadata/FHYA\%20Depot/1188/1207/ index.html

[5] tesseract Version 4.1.1

[6] langdetect pour Python https://pypi.org/project/langdetect/

## Remerciements

Ce travail a été financé par la Fondation allemande pour la recherche (DFG) dans le cadre du groupe de recherche sur les mythes FOR 2064 STRATA, Stratification Analysis of Mythic Plots and Texts in Ancient Cultures.

L'auteur aimerait remercier les évaluateurs pour leurs commentaires perspicaces et leurs suggestions utiles, ainsi que pour leur temps et leurs efforts.

## Notes

1 Uthlakanyana ouvre la porte.

## Références

Abello, J., Broadwell, P. & Tangherlini, T. R. (2012), 'Computational folkloristics', Communications of the ACM 55(7), 60–70.

Aplonova, E., Jordanoska, I., Arkhangelskiy, T. & Nikitina, T. (2023), Speechreporting corpus: annotated corpora of west african traditional narratives, in 'Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023)', pp. 26–31.

Azuonye, C. (1990), 'Morphology of the Igbo folktale: Ethnographic, historiographic and aesthetic implications', Folklore 101(1), 36–46.

Bird, S., Klein, E. & Loper, E. (2009), Natural language processing with Python: analyzing text with the natural language toolkit, " O'Reilly Media, Inc.".

Blei, D. M., Ng, A. Y. & Jordan, M. I. (2003), 'Latent Dirichlet Allocation', Journal of Machine Learning Research 3(Jan), 993–1022.

Callaway, H. (1868), Nursery tales, traditions, and histories of the Zulus, in their own words, with a translation into English and Notes: Volume I, Springvale, Natal: Blair.

Chanin, D. (2023), 'Open-source frame semantic parsing', arXiv preprint arXiv:2303.12788.

Declerck, T., Klement, T. & Kostova, A. (2016), Towards a WordNet based classification of actors in folktales, in C. Fellbaum, P.

Vossen, V. B. Mititelu & C. Forascu, eds, 'Proceedings of the 8th Global WordNet Conference (GWC)', Global Wordnet Association, Bucharest, Romania, pp. 83–87. URL: https://aclanthology.org/2016.gwc-1.13

Declerck, T., Koleva, N. & Krieger, H.-U. (2012), Ontology-based incremental annotation of characters in folktales, in 'Proceedings of the 6th Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities', pp. 30–34.

Eliot, G. (1994), Middlemarch, Blackwood. public domain. URL: https://www.gutenberg.org/ebooks/145

Finlayson, M. A. (2016), 'Inferring Propp's functions from semantically annotated text', Journal of American Folklore 129(511), 55–77.

Finlayson, M. A. (2017), 'Propplearner: Deeply annotating a corpus of russian folktales to enable the machine learning of a russian formalist theory', Digital Scholarship in the Humanities 32(2), 284–300.

Finlayson, M. M. A. (2012), Learning narrative structure from annotated folktales, PhD thesis, Massachusetts Institute of Technology.

Gervás, P. & Méndez, G. (2024), Tagging narrative with propp's character functions using large language models (negative results), in 'Proceedings of the Seventh International Workshop on Narrative Extraction from Texts (Text2Story 2024)'.

Gius, E. & Vauth, M. (2022), 'Towards an event based plot model. A computational narratology approach', Journal of Computational Literary Studies 1(1). URL: https://doi.org/10.48694/jcls.110

Grootendorst, M. (2022), 'Bertopic: Neural topic modeling with a class-based tf-idf procedure', arXiv preprint arXiv:2203.05794.

Hagedorn, J. & Darányi, S. (2022), 'Bearing a bag-of-tales: An open corpus of annotated folktales for reproducible research', Journal of Open Humanities Data 8(16).

Karsdorp, F. & Fonteyn, L. (2019), 'Cultural entrenchment of folktales is encoded in language', Palgrave Communications 5(1).

Karsdorp, F., van der Meulen, M., Meder, T. & van den Bosch, A. (2015), 'MOMFER: A search engine of thompson's motif-index of folk literature', Folklore 126(1), 37–52. URL: https://doi.org/10.1080/0015587X.2015.1006954

Lendvai, P., Declerck, T., Darányi, S. & Malec, S. (2010), Propp revisited: Integration of linguistic markup into structured content descriptors of tales, in 'Digital Humanities 2010, London, United Kingdom'. URL: https://dh2010.cch.kcl.ac.uk/academic-programme/abstracts/papers/html/ab-753.html

Okodo, I. (2012), 'Obaraedo: Conformity to Proppian morphology', AFRREV IJAH: An International Journal of Arts and Humanities 1(2), 100–111.

Pannach, F. (2023a), "Orpheus came to his end by being struck by a thunderbolt": Annotating events in mythological sequences, in 'Proceedings of the 17th Linguistic Annotation Workshop (LAW-XVII)', Association for Computational Linguistics, Toronto, Canada, pp. 10–18. URL: https://aclanthology.org/2023.law-1.2

Pannach, F. A.-K. (2023b), Narrative Echoes across Time and Space, Phd thesis, University of Goettingen, Germany. Available at http://dx.doi.org/10.53846/goediss-10349.

Pannach, F., Sporleder, C., May, W., Krishnan, A. & Sewchurran, A. (2021), 'Of Lions and Yakshis', Semantic Web 12(2), 219–239.

Propp, V. (1968), Morphology of the Folktale, Vol. 10, University of Texas Press, Austin, Texas, USA.

Reiter, N., Frank, A. & Hellwig, O. (2014), 'An nlp-based cross-document approach to narrative structure discovery', Literary and Linguistic Computing 29(4), 583–605. URL: https://doi.org/10.1093/llc/fqu055

Tolbert, J. A. & Johnson, E. D. (2019), 'Digital folkloristics', Western Folklore 78(4), 327–356.

Zgoll, A., Cuperly, B. & Cöster-Gilbert, A. (2023), In search of Dumuzi: An introduction to Hylistic narratology, in 'The Shape of Stories', Leiden: Brill, pp. 285–350. URL: https://doi.org/10.1163/9789004539761013

Zgoll, A. & Zgoll, C., eds (2020), Mythische Sphärenwechsel, De Gruyter, Berlin, Boston. URL: https://doi.org/10.1515/9783110652543

Zgoll, C. (2019), Tractatus mythologicus, De Gruyter, Berlin, Boston. URL: https://doi.org/10.1515/9783110541588

Zgoll, C. (2020), Myths as Polymorphous and Polystratic Erzählstoffe, in A. Zgoll & C. Zgoll, eds, 'Mythische Sphärenwechsel', De Gruyter, Berlin, Boston, pp. 9–82. URL: https://doi.org/10.1515/9783110652543-002
