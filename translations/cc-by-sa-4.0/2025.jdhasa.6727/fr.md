> Machine translation (fr) of "Using Content Analysis to Explore AmaXhosa Language Identities in Social Media Texts" by Nkazimlo Ngcungca, https://upjournals.up.ac.za/index.php/dhasa/article/view/6727, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utiliser l'analyse de contenu pour explorer les identités linguistiques d'AmaXhosa dans les textes de médias sociaux

Nkazimlo Ngcungca

**Affiliations**  
Nkazimlo Ngcungca  
University of Western Cape  
Robert Sobukwe Rd, Bellville, Cape Town  


## Résumé

À l’ère de la participation numérique croissante, le rôle des médias sociaux dans la formation et la révélation de l’identité est devenu un important domaine de recherche scientifique. Cet article explore la viabilité de l'analyse de contenu comme méthode pour déduire les marqueurs d'identité des amaXhosa dans le discours en ligne multilingue, en se concentrant sur les commentaires YouTube dominés par l'isiXhosa et l'anglais. En s'appuyant sur le cadre théorique de la performativité, l'étude examine comment les amaXhosa construisent et expriment les identités culturelles et linguistiques par l'usage des langues dans des espaces numériques façonnés par la dominance de l'anglais. Une sélection de 80 vidéos YouTube liées à la culture isiXhosa, aux interviews et aux farces a été analysée. Les commentaires ont été extraits à l'aide de l'API YouTube, et l'outil sud-africain d'identification de la langue (SA-LID) a été appliqué pour la catégorisation des langues. En ancrant son approche dans l'usage local des langues et l'identité, l'étude contribue à la sociolinguistique africaine et au domaine plus large des humanités numériques africaines, démontrant comment les données des médias sociaux peuvent éclairer la recherche sur le contexte-identité dans les sociétés multilingues.

## 1 Introduction

La croissance rapide des plateformes numériques telles que X twitter, Facebook facebook, et YouTube youtube a transformé la manière dont les gens communiquent, partagent des connaissances culturelles et expriment des aspects de leurs identités. Ainsi, les textes informels, générés par les utilisateurs, deviennent de plus en plus centraux dans la vie quotidienne. Néanmoins, un débat croissant existe autour de l'utilisabilité des textes des médias sociaux dans la recherche sur l'identité. Dans le même temps, des études en dehors de l’Afrique du Sud ont largement contribué à la recherche sur l’identité numérique (Knight et Weedon, 2014; Androutsopoulos, 2015; Darvin, 2016; Baldauf et al., 2017; Jakaza, 2022). Des questions demeurent, en particulier dans les contextes africains, quant à savoir si les textes des médias sociaux offrent un aperçu fiable de l’expression de l’identité. Dans mon étude plus large pour le Master of Arts (voir Ngcungca (2025)), j'ai abordé cette question et démontré que de tels discours peuvent effectivement être utilisés de manière fiable pour la recherche sur l'identité linguistique.

Je base la recherche dans cet article sur la théorie de la performativité, qui est typiquement utilisée dans les études de genre (Butler, 1999, 2025). À travers ce prisme, je considère l'identité non pas comme un trait fixe mais comme quelque chose qui est façonné par l'usage de la langue. Pour moi, l'identité est mise en œuvre par des choix linguistiques et discursifs répétés plutôt que quelque chose d'inhérent ou de statique (Butler, 2007; Pennycook, 2007; Benzehaf, 2023).

## 1.1 Contexte

Pour mieux comprendre comment le langage se rapporte à la formation de l’identité, je décris d’abord ma conceptualisation du soi. Comme le soutient Meng et al. (2024), l'identité ne provient pas d'une seule source mais émerge d'une constellation d'affiliations, allant des communautés sportives et religieuses à l'identité nationale, la famille et le répertoire linguistique. Chacune de ces dimensions contribue de manière significative au sens évolutif de soi d'un individu.

En ce sens, les identités linguistiques et culturelles sont étroitement imbriquées. L'utilisation de la langue reflète souvent cette interaction, servant à la fois de marqueur d'appartenance et de ressource par laquelle les individus signalent d'autres dimensions de l'identité (Bucholtz et Hall, 2005 ; Benzehaf, 2023).

Malgré cette reconnaissance, de nombreuses recherches identitaires restent liées à des textes édités et à des entretiens formels (Bucholtz et Hall, 2005; Norton, 2010; Praeg, 2014; Baxter, 2016; Léglise et Migge, 2021). Ces études, bien que précieuses, risquent de ne pas saisir la fluidité des expressions multilingues et informelles présentes dans le discours numérique quotidien. Cela est particulièrement significatif en Afrique du Sud, où l'anglais domine la vie publique. Surtout dans les contextes multilingues africains où les performances d'identité numérique sont peu explorées.

Cet article participe à la conversation en examinant comment l'identité linguistique est signalée et négociée à travers les commentaires YouTube en Afrique du Sud. Je démontre que l'analyse de contenu peut être une méthode viable pour inférer des marqueurs d'identité, en m'appuyant sur les résultats de mes recherches de maîtrise sur l'expression de l'identité à travers l'usage de la langue par les amaXhosa (voir Ngcungca, 2025).

## 1.2 Questions de recherche

Dans cet article, je vise à démontrer comment l'analyse de contenu peut être utilisée pour inférer des marqueurs d'identité en examinant comment l'identité est construite et rendue visible dans des espaces en ligne multilingues, en particulier au sein du paysage linguistique sud-africain dominé par l'anglais. Cet article contribue aux recherches émergentes sur le discours numérique, la sociolinguistique africaine et l'étude de la langue et de l'identité dans la société contemporaine.

La question centrale qui guide cette étude est la suivante : l’analyse de contenu peut-elle être utilisée pour déduire des marqueurs identitaires de l’identité Xhosa dans les commentaires de YouTube? En d'autres termes, cette étude se demande : Comment les amaXhosa construisent-ils, négocient-ils et signalent-ils leurs identités culturelles et linguistiques par l'utilisation de la langue dans les commentaires YouTube multilingues ?

Selon White et Marsh (2006) et Devi (2009), l’analyse de contenu permet aux chercheurs d’analyser la présence, les significations et les relations des mots et des concepts et de déduire des messages plus larges, des éléments culturels et des influences temporelles intégrés dans les données. Je trouve donc cela utile dans cet article.

Cet article est structuré comme suit: L'introduction (cette section) fournit une introduction en présentant la théorie, le contexte et en décrivant la question de recherche directrice. Ceci est suivi d'un examen des travaux connexes dans la section 2. La section 3 expose la méthodologie. La section 4 présente les conclusions, la section 5 aborde leurs implications et la section 6 conclut l'article.

## 2 Travaux connexes

## 2.1 Littérature liée à la méthodologie

L'analyse de contenu est une méthode bien établie pour analyser des données, en particulier dans son application évolutive aux documents textuels (Kleinheksel et al., 2020). Selon Devi (2009), l'analyse de contenu implique l'examen systématique de documents textuels, tandis que Gheyle et Jacobs (2017) élargissent cette compréhension pour englober l'analyse de contenu non structuré, y compris le texte, les images, les symboles ou les données audio.

Avant de réaliser une analyse de contenu, un chercheur doit aborder six questions fondamentales telles qu'énoncées par Krippendorff (2004) et Mayring (2021) : i) Quelles données sont analysées? (ii) Comment les données sont-elles définies ? (iii) Quelle est la population dont les données sont tirées ? (iv) Quel est le contexte pertinent pour l'analyse ? (v) Quelles sont les limites de l'analyse ? et (vi) Quelle est la cible de l'inférence ?

En conséquence, je présente mon analyse ci-dessous,

Les données analysées comprennent des commentaires YouTube extraits de vidéos publiques sélectionnées pertinentes pour le sujet de recherche.

Ces commentaires sont définis comme des textes générés par les utilisateurs exprimant diverses réactions, opinions ou sentiments.

La population comprend les commentateurs qui interagissent avec le contenu choisi, supposés faire partie ou être familiers de la communauté amaXhosa plus large.

Le contexte pertinent est la nature multilingue et numérique de YouTube, où les utilisateurs s'expriment dans plusieurs langues, souvent en mélangeant l'isiXhosa et l'anglais.

Les limites de l'analyse sont restreintes aux commentaires écrits postés sous les vidéos sélectionnées.

L'objectif de l'inférence est d'identifier et d'interpréter les marqueurs linguistiques qui peuvent indiquer des expressions d'identité culturelle et linguistique parmi les amaXhosa dans cet espace en ligne.

L'analyse de contenu est une méthode de recherche largement appliquée dans de nombreuses disciplines, notamment les médias de masse (Ahmed et Matthes, 2017; Reifegerste et Wiedicke, 2023), la recherche en petits groupes (Bonito, 2004; O'Hagan et coll., 2021), la communication pédagogique (Goodboy, 2011; Alhamami, 2023) et les relations publiques (Taylor et Kent, 2010). Les premières études d'Osgood et Walker (1959) et les travaux plus récents de Synnott et al. (2018) illustrent comment l'analyse de contenu peut éclairer les dimensions émotionnelles et psychologiques de l'utilisation du langage, comme par l'examen des lettres de suicide. De même, l'analyse de De Laat (2023) des communautés en ligne pour seniors révèle comment la communication numérique reflète les identités sociales et les expériences collectives.

p03-01.png

Tableau 1 : Analyse de texte générée après identification de la langue.

Ensemble, ces études démontrent comment l'analyse de contenu peut être utilisée pour explorer les dimensions émotionnelles, psychologiques et sociales de l'utilisation du langage. S'appuyant sur cette base, la présente étude applique l'analyse de contenu aux textes des média sociaux pour inférer des marqueurs d'identité, en examinant spécifiquement comment les locuteurs amaXhosa expriment des aspects de leur identité culturelle à travers leurs pratiques linguistiques dans les commentaires YouTube.

Dans cette étude, l'analyse quantitative du contenu est utilisée pour identifier les mots les plus fréquents, en partant du principe que la fréquence élevée peut signaler des schémas linguistiques significatifs. J'espère déduire comment les schémas linguistiques récurrents, tels que l'utilisation fréquente de mots, de phrases ou d'expressions particuliers, reflètent des références culturelles partagées, des pratiques d'auto-identification et des répertoires linguistiques associés à l'identité Xhosa.

## 3 Méthodologie

## 3.1 Extraction des commentaires

Un total de 80 vidéos ont été sélectionnées sur YouTube à l'aide d'un ensemble de termes de recherche prédéterminés, notamment : (i) amaXhosa ase South Africa, (ii) Introduction to the Xhosa culture, (iii) The History of isiXhosa language, (iv) the history of isiXhosa culture, (v) Clicks used in isiXhosa music, and (vi) isiXhosa language-use in South Africa. Le processus de sélection a été guidé par la pertinence de chaque vidéo par rapport à l'objectif plus large de l'étude, avec une attention supplémentaire portée aux éléments linguistiques identifiables dans le contenu ou les commentaires qui marquaient les contributeurs comme des locuteurs isiXhosa.

La procédure consistait à cataloguer les identifiants vidéo uniques du matériel sélectionné et à extraire ensuite les commentaires textuels à l’aide de l’API YouTube. Cette extraction incluait les commentaires et les emojis, tout en excluant explicitement les métadonnées des utilisateurs, les horodatages et autres données annexes.

## 3.2 Nettoyage de données

Dans le processus de nettoyage des données, la présence de caractères inattendus a été systématiquement abordée en les remplaçant par une ponctuation appropriée. Par exemple, la séquence (39;) a été convertie en apostrophe ('), entraînant des corrections sur 7 729 occurrences. De même, les occurrences de (quot;) ont été remplacées par des guillemets ouvrants et fermants (" "), avec un total de 3 542 erreurs identifiées et corrigées. De plus, les instances de (lt;3) ont été modifiées pour (lt;br>).

## 3.3 Identification des commentaires pour une analyse plus approfondie

L’identifiant linguistique sud-africain (SA-LID) a été utilisé dans cette étude pour catégoriser les langues présentes dans les commentaires YouTube. L'analyse se concentre sur les 2 langues, mais l'identification des langues ne se concentre sur aucune langue spécifique. Avant son application, une étude pilote a été menée pour évaluer la faisabilité de l'outil (Ngcungca et al., 2024).

Le tableau 1 présente les résultats de l'identification de la langue, détaillant les langues identifiées, le nombre de commentaires par langue, le nombre total de mots et le nombre d'emojis et de ponctuations dans chaque fichier de langue.

Malgré les catégorisations des fichiers, l'alternance codique est restée prévalente dans les commentaires. Notamment, le SA-LID a classé 2 820 lignes comme incertaines. Une analyse ultérieure a attribué cette incertitude principalement à la présence d'emojis, de termes d'argot informels tels que wow et yeah, et d'acronymes incluant lol et omg. Cependant, cette ambiguïté n'était pas problématique pour les objectifs de l'étude, qui se concentre sur les commentaires à dominante isiXhosa (voir xh.txt dans le tableau 1) et les commentaires à dominante anglaise (voir en.txt dans le tableau 1). La caractérisation de 'dominant' reconnaît la nature intrinsèquement multilingue des commentaires, dans lesquels certains commentaires étiquetés isiXhosa incorporaient des éléments de l'anglais et d'autres langues comme le Sesotho et l'isiZulu.

J'ai pré-traité le texte par la normalisation de la casse et la suppression de la ponctuation pour éviter les tokens superflus, tels que les contractions comme I'm en im,— qui pourraient fausser les comptages de fréquence. J'ai également conservé les mots vides en raison de l'absence d'un lexique de mots vides validé pour les textes des médias sociaux en isiXhosa. Notez que dans les textes multilingues tels que ceux explorés dans cet article, certains mots vides en anglais peuvent posséder une valeur sémantique en isiXhosa ou contribuer structurellement à la formation des mots et à la signification syntaxique; par exemple, le mot vide anglais i peut apparaître intégré dans des particules isiXhosa essentielles à la cohérence grammaticale. En conséquence, tous les éléments lexicaux anglais ont été conservés dans l'analyse.

p04-01.png

Figure 1 : Mots fréquemment utilisés dans les commentaires en isiXhosa.

## 3.4 Procédure d'analyse des données

Le processus analytique dans l'étude principale, voir (Ngcungca, 2025), comprenait trois étapes : l'analyse de contenu, l'analyse thématique et l'analyse du discours. Dans cet article, je présente les résultats de l'analyse de contenu. Dans l'étude plus large, je me suis appuyé sur l'analyse de contenu pour vérifier la présence d'éléments pertinents à l'expression de l'identité dans les ensembles de données. Cette première étape procédurale, similaire à de nombreuses méthodologies de lecture à distance, avait pour fonction d'évaluer l'adéquation des jeux de données, d'identifier les marqueurs linguistiques indicatifs de l'identité et de développer une familiarité intime avec le matériel textuel avant l'analyse qualitative interprétative traditionnelle.

## 4 Résultats

## 4.1 isiXhosa

Dans cette section, j'explore les commentaires en isiXhosa pour analyser comment les commentateurs exprimaient leurs identités en tant qu'amaXhosa. La section commence par l'étude des mots les plus fréquemment utilisés, suivie par la discussion des collocations les plus fréquemment utilisées, se terminant par une étude des cooccurrences de mots.

## 4.1.1 Mots les plus fréquemment utilisés

Tout d'abord, j'étudie les 50 mots les plus fréquemment utilisés dans l'ensemble de données de commentaires isiXhosa, illustré à la figure 1 ci-dessus et à la figure 5 en annexe.

Les figures 2 et 5 présentent un nuage de mots et un graphique à barres des 50 mots les plus fréquents, les mots plus grands comme wena (tu) et love indiquant des occurrences plus élevées. Les données montrent le multilinguisme, mélangeant des mots anglais (par exemple, people, man, beautiful, love) et des mots isiXhosa (par exemple, wena, bhuti, enkosi), reflétant l'alternance codique et l'utilisation diversifiée des langues.

Le mot im (57 occurrences) peut indiquer un positionnement identitaire, en accord avec les principes de la théorie de l'identité sociale. De même, les pronoms possessifs yam (mine) et wam (mine), apparaissant chacun 37 fois, pointent vers des notions de propriété. Cette hypothèse de propriété a été soutenue dans Ngcungca (2025), où j'ai démontré par une analyse qualitative comment ces termes sont utilisés pour exprimer l'identité et la propriété au sein des commentaires.

## 4.1.2 Mots fréquemment en collocation

Dans cette section, j'étudie les collocations des mots les plus fréquemment apparus dans les données. Les 50 mots les plus fréquents en collocation sont présentés dans la Figure 6 en Annexe.

L’analyse de contenu vise à déduire les façons dont les amaXhosa expriment leurs identités à travers l’utilisation de la langue dans l’ensemble de données. Ainsi, bien que des mots comme nkosi ndithembe [Seigneur, je te fais confiance] apparaissent 23 fois et que d'autres apparaissent de manière proéminente dans la Figure 6, ils restent sans importance car ils ne fournissent pas suffisamment d'indices pour l'expression de l'identité. Au lieu de cela, il semble que ces phrases sont principalement des paroles d'une chanson - en tant que telle, on ne peut pas supposer qu'elles sont des expressions d'identité autres que des références à une chanson ou à un artiste.

p05-01.png

Figure 2 : Co-occurrences des 50 mots les plus fréquemment utilisés dans les commentaires en isiXhosa.

Pour inférer les marqueurs d'identité des amaXhosa dans le jeu de données, j'ai porté une attention particulière à l'utilisation du mot us et aux mots avec lesquels il est fréquemment en collocation. En bref, us apparaît fréquemment en collocation avec des mots comme us Xhosas (6), ce qui révèle une solidarité et une stratégie d'expression identitaire plus directe, qui met l'accent sur une identité collective tout en communiquant l'identité du commentateur.

De plus, des expressions comme isiko lethu (notre tradition) (6) soulignent la propriété et la fierté culturelle. Ces mots suggèrent des stratégies, que les amaXhosa pourraient utiliser pour exprimer leurs identités sociales, renforçant un sentiment d'appartenance et de propriété à un groupe isiXhosa.

La figure 6 révèle le bigramme Camagu maXhosa (6). Le terme culturel camagu suggère que le commentateur peut exprimer son identité à travers celui-ci. Camagu est une interjection en isiXhosa, utilisée pour exprimer l'apaisement, le calme, le pardon ou la consolation (Tshabe et Shoba, 2006).

Il sert un but similaire à amen dans la langue hébraïque. En s'adressant directement aux amaXhosa avec camagu, le commentateur démontre sa familiarité avec la manière appropriée de se référer aux amaXhosa collectivement, impliquant qu'ils s'identifient comme amaXhosa.

## 4.1.3 Co-occurrences de mots

Pour mieux comprendre les relations entre les mots fréquemment utilisés, j'ai utilisé une carte thermique pour étudier les co-occurrences entre les mots les plus fréquemment utilisés dans les données. Comme on peut l'observer dans la Figure 2, les 50 mots les plus fréquents sont présentés à gauche (axe y) et en bas (axe x). Notez que les teintes plus foncées indiquent des fréquences plus élevées de ces co-occurrences tandis que les teintes plus claires représentent des relations moins fréquentes.

Dans la figure 2, plusieurs observations peuvent être faites. Par exemple, la force des co-occurrences entre man et Xhosa peut suggérer que les commentateurs se réfèrent soit à eux-mêmes en tant qu'hommes Xhosa, soit discutent des hommes Xhosa en général.

p06-01.png

Figure 3 : Mots fréquemment utilisés dans les commentaires en anglais.

Une autre association remarquable est Xhosa et love. Cette combinaison pourrait indiquer que les commentateurs expriment de l'affection pour le contenu lui-même ou pour la langue et la culture xhosa. Il est important d'explorer si le mot love est utilisé ici comme une expression de fierté, d'attachement émotionnel, d'admiration ou de sarcasme.

Dans cette section, j'ai évalué la pertinence du sous-ensemble de données isiXhosa pour l'étude de l'expression de l'identité. Les résultats indiquent que certains mots et termes spécifiques sont des indicateurs de l'identité d'une personne, en fonction de son usage de la langue.

## 4.2 Anglais

Dans cette section, les commentaires en anglais sont analysés pour explorer comment les commentateurs pourraient exprimer leur identité. Cet examen donne un aperçu de la façon dont la langue reflète les identités individuelles et collectives dans les données.

## 4.2.1 Mots les plus fréquemment utilisés

Tout d'abord, j'examine les 50 mots les plus fréquemment utilisés dans les commentaires en anglais illustrés dans le nuage de mots de la Figure 3. Comme dans la section 4.1, je présente également la liste des mots fréquents dans un graphique à barres à la figure 7 pour illustrer les différents taux de fréquence.

Le graphique de la Figure 7 révèle que le mot "love" est le plus fréquemment utilisé avec 196 apparitions, indiquant un niveau élevé d'expression d'affection, probablement envers un sujet particulier, une vidéo ou une personne. Des adjectifs tels que best (68), great (62) et beautiful (59) ont également été souvent utilisés, vraisemblablement pour décrire quelque chose (peut-être la langue ou les personnes qui la parlent, car de nombreuses vidéos ont une orientation culturelle).

Basé sur ces observations, l'analyse des mots fréquemment utilisés suggère le potentiel d'utiliser le sous-ensemble de données en anglais dans les analyses liées à l'identité.

## 4.2.2 Mots fréquemment en collocation

En outre, j'examine également les collocatifs, qui sont les voisins immédiats de ces mots dans le jeu de données.

Les résultats des collocatifs présentés à la figure 8 révèlent la présence de South African (6), démontrant un lien étroit avec l'Afrique du Sud, ce qui suggère qu'une grande partie de la conversation peut avoir eu lieu entre des Sud-Africains ou au moins à propos de l'Afrique du Sud. Il n'y a aucune preuve que la focalisation sur l'Afrique du Sud soit liée à des individus amaXhosa.

En comparaison, des expressions comme Xhosa people (10) et Xhosa guys (5) sont plus spécifiques puisqu'elles font référence à un groupe ethnique particulier. Cette spécificité pourrait indiquer des références à une identité collective au sein du groupe. Ainsi, la présence de collocatifs tels que Xhosa people et Xhosa guys suggère le potentiel du jeu de données pour analyser les constructions d'identité à la troisième personne. La figure 8 révèle également des occurrences minimales, comme rest peace (4) et come back (5), qui ne contribuent pas de façon significative à l'identification de l'identité du locuteur.

## 4.2.3 Co-occurrences de mots

Enfin, j'ai examiné les relations entre les mots fréquemment utilisés. Les résultats sont présentés dans la Figure 4.

Le mot Xhosa co-apparaît avec des adjectifs positifs, tels que style, parfait, beau, formidable et pur. Ces mots semblent placer Xhosa dans une lumière positive, définissant potentiellement favorablement la culture et la langue. Il serait précieux d'explorer si ces adjectifs sont utilisés pour décrire la langue ou les personnes qui s'identifient comme Xhosa. Une analyse plus qualitative, manuelle est nécessaire pour déterminer comment ces collocatifs sont utilisés et s'ils servent d'expressions d'identité pour le public.

## 5 Discussion

Les sous-ensembles de données isiXhosa et anglais reflètent l'usage dominant des langues mais ne sont pas mutuellement exclusifs. Pour permettre une comparaison équitable, j'ai suivi le guide Miller (2021) pour normaliser les fréquences pour 1 000 mots. L’ensemble de données en anglais contient 129 871 mots, tandis que l’ensemble de données en isiXhosa comprend 14 648 mots. Par exemple, le mot love apparaît 196 fois en anglais (196 ÷ 129 871 × 1 000 = 1,51) et 88 fois en isiXhosa (88 ÷ 14 648 × 1 000 = 6,01), montrant qu'il est proportionnellement plus fréquent en isiXhosa.

La discussion commence par une comparaison des mots isiXhosa et anglais les plus fréquents, suivie d'une analyse des chaînes de mots communes dans les deux jeux de données.

## 5.1 Mots fréquents en isiXhosa contre l'anglais

Les nuages de mots dans les Figures 5 et 3 illustrent la prépondérance des termes liés à l'identité dans les deux jeux de données. Dans les commentaires en isiXhosa, l'alternance codique est courante, avec des mots anglais comme people (2.04) et beautiful (1.91) apparaissant aux côtés de termes en isiXhosa tels que mna (me), wena (you)(6.92), et camagu (2.31). Cela reflète la flexibilité linguistique et les stratégies multilingues utilisées pour exprimer les identités sociales, suggérant que le discours en ligne pourrait être un site où les frontières culturelles et linguistiques sont négociées et l'identité est activement réalisée.

## 5.2 Collocatifs fréquents isiXhosa contre anglais

L’analyse des bigrammes révèle des différences dans l’expression de l’identité entre les deux ensembles de données. Dans les données en anglais, Figures 8, des collocations comme best episode (6.54), feel like (8.32), et love song (12.67) sont courantes mais ne reflètent pas fortement l'identité. En revanche, les données en isiXhosa, Figures 6, montrent des expressions de solidarité et d'identité culturelle, telles que Xhosa guys (5), us Xhosas (6), et mna ndinguXhosa (I am Xhosa) (10.09). Alors que les commentateurs anglais utilisent souvent I'm avec des adjectifs comme proud, mesmeriSed, et rude pour exprimer des émotions, les locuteurs isiXhosa utilisent des phrases similaires pour exprimer à la fois la position individuelle et l'affiliation de groupe.

## 6 Conclusion

Cet article a examiné si les identités linguistiques peuvent être observées à travers l’utilisation d’une analyse de contenu des textes des médias sociaux. Plus précisément, j'ai examiné comment l'identité est construite et signalée par des commentaires YouTube à dominante isiXhosa et anglaise, avec un accent particulier sur les locuteurs affiliés à la communauté amaXhosa. En appliquant l'analyse de contenu à des textes numériques générés par les utilisateurs, l'étude a démontré que le discours en ligne peut offrir des perspectives significatives sur la manière dont les individus réalisent, négocient et attribuent l'identité en Afrique du Sud contemporaine.

Une contribution clé de cette étude réside dans son orientation méthodologique. C'est-à-dire que, tandis que les recherches antérieures ont souvent reposé sur des textes sélectionnés et édités ou sur des entretiens structurés, cet article montre que les espaces numériques informels—en particulier les sections de commentaires multilingues des réseaux sociaux—peuvent servir de sites viables pour la recherche sur l'identité.

Notamment, Krippendorff (2004) conceptualise l'analyse de contenu comme une technique de recherche conçue pour faire des inférences reproductibles et valides à partir de textes dans leurs contextes d'utilisation. Cette étude affirme le potentiel en appliquant l'analyse de contenu à un ensemble de données multilingues tiré de YouTube, élargissant ainsi la technique à des terrains numériques sous-explorés et culturellement spécifiques.

Bien que de manière limitée, les résultats mettent également en lumière comment la théorie de la performativité peut être appliquée de manière productive au discours numérique, où les choix linguistiques—qu'ils soient en isiXhosa, en anglais, ou un mélange des deux—sont des actes par lesquels l'identité est mise en œuvre. En faisant cela, l'étude contribue aux conversations en cours sur l'intersection entre la langue, l'identité et la culture numérique, en particulier dans le contexte sud-africain.

Cette approche non seulement ajoute au domaine croissant de la sociolinguistique numérique, mais offre également une méthode évolutive pour la recherche future sur l'identité dans les communautés linguistiques multilingues et à faibles ressources. Les chercheurs intéressés par la langue et l'identité, la culture numérique ou la sociolinguistique africaine peuvent tirer profit des perspectives offertes ici.

p08-01.png

Figure 4 : Co-occurrences des 50 mots les plus fréquemment utilisés dans les commentaires en anglais.

Ce travail ouvre de nouvelles voies pour la recherche future. Il serait précieux que les études à venir explorent des approches similaires dans d'autres langues sud-africaines. De plus, les recherches futures pourraient envisager de développer des listes de mots spécifiques pour les textes YouTube en isiXhosa, ce qui améliorerait davantage l'exactitude et la profondeur de l'analyse linguistique computationnelle dans cette langue peu dotée.

## Limites

Malgré les enseignements fournis par ces analyses, il est important de reconnaître les limites de la méthodologie appliquée dans cet article. Tout d'abord, les résultats de l'approche d'analyse de contenu sont limités à des mots isolés, et les interprétations reposent fortement sur les attributions et les hypothèses du chercheur. Bien que l'analyse de contenu ait été utilisée pour inférer des marqueurs d'identité, elle ne permet pas de faire des affirmations définitives sur l'expression de l'identité sans une compréhension contextuelle plus approfondie.

De plus, l'absence d'une liste de mots vides adaptée pour l'isiXhosa limite la précision du traitement du texte et peut influencer la fiabilité des résultats. Néanmoins, cet article a révélé des stratégies possibles que les amaXhosa peuvent utiliser pour exprimer leur identité sur YouTube. Une analyse plus approfondie et contextualisée des textes serait nécessaire pour déterminer avec confiance quelles stratégies ont été utilisées pour exprimer l'identité dans les commentaires.

## Remerciements

Je tiens à exprimer ma sincère gratitude au Dr Johannes Sibeko pour avoir passé en revue ce travail et pour avoir fourni des commentaires constructifs. Je tiens également à exprimer ma gratitude à l'Association des humanités numériques d'Afrique australe pour m'avoir initié aux humanités numériques et à d'autres méthodes de recherche, ainsi qu'au projet Escalator au Centre sud-africain des ressources linguistiques numériques pour le financement de ma formation. Je suis profondément reconnaissant envers le Dr Sharon Rudman et le Dr Johannes Sibeko pour leur précieux accompagnement tout au long de l'étude plus large qui a inspiré cet article, mon master à l'Université Nelson Mandela.

## Références

Saifuddin Ahmed and Jörg Matthes. 2017. Media representation of muslims and islam from 2000 to 2015: A meta-analysis. International Communication Gazette, 79(3):219–244.

Munassir Alhamami. 2023. Instructional communication and medium of instruction: Content instructors' perspectives. SAGE Open, 13(2):21582440231172713.

Jannis Androutsopoulos. 2015. Networked multilingualism: Some language practices on facebook and their implications. International Journal of Bilingualism, 19(2):185–205.

Heike Baldauf, Christine Develotte, and Magali Ollagnier-Beldame. 2017. The effects of social media on the dynamics of identity: Discourse, interaction and digital traces. Alsic. Apprentissage des Langues et Systèmes d'Information et de Communication, 20(1).

Judith Baxter. 2016. Positioning language and identity: Poststructuralist perspectives. In Siân Preece, editor, The Routledge Handbook of Language and Identity, pages 34–49. Routledge, London and New York.

Bouchaib Benzehaf. 2023. Multilingualism and its role in identity construction: A study of english students' perceptions. International Journal of Multilingualism, 20(3):1145–1163.

Joseph A. Bonito. 2004. Shared cognition and participation in small groups: Similarity of member prototypes. Communication Research, 31(6):704–730.

Mary Bucholtz and Kira Hall. 2005. Identity and interaction: A sociocultural linguistic approach. Discourse Studies, 7(4-5):585-614.

Judith Butler. 1999. Gender Trouble: Feminism and the Subversion of Identity. Routledge, New York, USA.

Judith Butler. 2007. Gender Trouble: Feminism and the Subversion of Identity, 2nd edition. Routledge, New York. Originally published in 1990; this is the second edition widely cited.

Judith Butler. 2025. Performative acts and gender constitution: An essay in phenomenology and feminist theory. In Henry Bial, editor, The Performance Studies Reader, pages 186–196. Routledge, New York, USA.

Ron Darvin. 2016. Language and identity in the digital age. In The Routledge Handbook of Language and Identity, pages 523–540. Routledge.

Maarten De Laat. 2023. Network and content analysis in an online community discourse. In Computer Support for Collaborative Learning, pages 625–626. Routledge.

Naorem Binita Devi. 2009. Understanding the qualitative and quantitative methods in the context of content analysis. In Proceedings of the International Conference on Qualitative and Quantitative Methods in Libraries (QQML), Chania, Crete, Greece.

Niels Gheyle and Thomas Jacobs. 2017. Content analysis: A short overview. Internal research note, Ghent University.

Alan K. Goodboy. 2011. Instructional dissent in the college classroom. Communication Education, 60(3):296–313.

Ernest Jakaza. 2022. Identity construction or obfuscation on social media: A case of facebook and whatsapp. African Identities, 20(1):3–25.

A. J. Kleinheksel, N. Rockich-Winston, H. Tawfik, and T. R. Wyatt. 2020. Demystifying content analysis. American Journal of Pharmaceutical Education, 84(1):127–137.

Julia Knight and Alexis Weedon. 2014. Identity and social media. Convergence, 20(3):257–258.

Klaus Krippendorff. 2004. Content Analysis: An Introduction to Its Methodology, 2 edition. SAGE Publications, Thousand Oaks, CA.

Isabelle Léglise and Bettina Migge. 2021. Language and identity construction on the french guianasuriname border. International Journal of Multilingualism, 18(1):90–104.

Philipp Mayring. 2021. Qualitative Content Analysis: A Step-by-Step Guide. SAGE Publications Ltd, London.

Liang Meng, Xiao-Fei Zhang, Jia-Min Li, and ZhaoYu Sun. 2024. Occupational stigma perception and emotional labor: The role of ambivalent occupational identification and leaders' emotional intelligence. Current Psychology, 43(19):17225–17238.

Don Miller. 2021. Analysing frequency lists. In Tony McEnery, Robbie Love, and Vaclav Brezina, editors, A Practical Handbook of Corpus Linguistics, pages 77–97. Springer, Cham.

Nkazimlo Ngcungca. 2025. Identity expression in language use by amaxhosa on youtube. Master's thesis, Nelson Mandela University.

Nkazimlo N. Ngcungca, Johannes Sibeko, and Sharon Rudman. 2024. A qualitative inquiry into the south african language identifier's performance on youtube comments. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages (RAIL) @ LREC-COLING 2024, pages 45–54.

Bonny Norton. 2010. Language and identity. In Nancy H. Hornberger and Sandra Lee McKay, editors, Sociolinguistics and Language Education, pages 349–369. Multilingual Matters, Bristol and Blue Ridge Summit.

Edel T. O'Hagan, Adrian C. Traeger, Samantha Bunzli, Hayley B. Leake, Siobhan M. Schabrun, Benedict M. Wand, Sean O'Neill, Ian A. Harris, and James H. McAuley. 2021. What do people post on social media relative to low back pain? a content analysis of australian data. Musculoskeletal Science and Practice, 54:102402.

Charles E. Osgood and Evelyn G. Walker. 1959. Motivation and language behavior: A content analysis of suicide notes. The Journal of Abnormal and Social Psychology, 59(1):58–63.

Alastair Pennycook. 2007. Language, localization, and the real: Hip-hop and the global spread of authenticity. Journal of Language, Identity, and Education, 6(2):101–115.

Leonhard Praeg. 2014. A Report on Ubuntu. University of KwaZulu-Natal Press, Scottsville, Pietermaritzburg, South Africa.

Doreen Reifegerste and Annemarie Wiedicke. 2023. Content analysis in the research field of health coverage. Standardisierte Inhaltsanalyse in der Kommunikationswissenschaft–Standardized Content Analysis in Communication Research, page 179.

John Synnott, Maria Ioannou, Angela Coyne, and Siobhan Hemingway. 2018. A content analysis of online suicide notes: Attempted suicide versus attempt resulting in suicide. Suicide and Life-Threatening Behavior, 48(6):767–778.

Maureen Taylor and Michael L. Kent. 2010. Anticipatory socialization in the use of social media in public relations: A content analysis of prsa's public relations tactics. Public Relations Review, 36(3):207–214.

Sonwabo Lungile Tshabe and F. M. Shoba, editors. 2006. The Greater Dictionary of isiXhosa: Volume 1, A–J (The official isiXhosa-English-Afrikaans trilingual dictionary of the Republic of South Africa). IsiXhosa National Lexicography Unit, University of Fort Hare, Alice, South Africa.

Marilyn Domas White and Emily E. Marsh. 2006. Content analysis: A flexible methodology. Library Trends, 55(1):22–45.

## Annexes

p11-01.png

Figure 5 : 50 mots fréquemment utilisés dans l’ensemble de données des commentaires en isiXhosa des vidéos sélectionnées.

p11-02.png

Figure 6: Les bigrammes les plus fréquents dans les commentaires en isiXhosa.

p12-01.png

Figure 7: 50 mots fréquemment utilisés dans les commentaires en anglais.

p12-02.png

Figure 8 : Les collocations les plus fréquentes dans les commentaires en anglais.
