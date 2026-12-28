> Machine translation (fr) of "Bringing Children’s Dictionaries to Digital Life" by Ilana Wilken, Laurette Marais, https://upjournals.up.ac.za/index.php/dhasa/article/view/5029, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amener les dictionnaires pour enfants à la vie numérique

Ilana Wilken, Laurette Marais

**Affiliations**  
Wilken, Ilana  
CSIR  
  
Marais, Laurette  
CSIR  


## Résumé

L'Afrique du Sud fait face à une crise de l'alphabétisation, les derniers résultats de PIRLS montrant que 8 élèves sur 10 ne peuvent pas lire pour une compréhension de base au moment où ils quittent la phase de fondation. Dans ce climat, il est nécessaire d'élaborer des stratégies pour aider les éducateurs à exploiter au maximum les ressources disponibles. Cependant, la plupart des ressources pédagogiques ne sont pas disponibles sous forme numérique, et encore moins sont disponibles dans des formats qui les rendent facilement accessibles pour une utilisation dans des applications de langage naturel.

Le projet Ngiyaqonda! vise à fournir un environnement numérique interactif et multimodal au sein duquel les apprenants peuvent pratiquer leurs compétences en lecture et en écriture. Des grammaires computationnelles et des technologies de la parole sont combinées dans une application mobile pour faciliter la transition de la compétence orale dans une langue à la compétence écrite. Dans cet article, nous montrons comment les mots d'un dictionnaire multilingue pour les apprenants de la phase de base peuvent être amenés à la vie numérique au sein de l'application Ngiyaqonda!, afin d'améliorer l'expérience d'apprentissage des concepts de base et du vocabulaire.

Nous utilisons le dictionnaire officiel de la phase de fondation CAPS anglais-isiZulu (Mbatha et al. 2018) pour garantir que le contenu des grammaires computationnelles est aligné avec les résultats d'apprentissage pertinents. Le résultat est une grammaire informatique entièrement parallèle et multilingue, alignée au niveau sémantique, prête à être incluse dans l'application Ngiyaqonda!.

## Mots-clés

alphabétisation, Grammatical Framework, synthèse vocale de texte

## 1 Introduction

L'Afrique du Sud est un pays multilingue et compte 12 langues officielles. Les enfants reçoivent un enseignement dans leur langue maternelle pendant la phase de base (de la 1re à la 3e année), mais les faibles niveaux d'alphabétisation demeurent préoccupants. En Afrique du Sud, la phase de fondation est considérée comme la phase d'apprentissage de la lecture et après cela, la phase de lecture pour apprendre commence (Spaull & Hoadley 2018). Mais même si de nombreuses initiatives de lutte contre l'illettrisme ont été mises en place à travers l'Afrique du Sud et par divers départements (Pretorius & Klapwijk 2016), les derniers résultats de l'étude Progress in International Reading Literacy Study (PIRLS) indiquent que l'Afrique du Sud était le pays ayant obtenu les moins bons résultats parmi les 50 pays ayant participé à l'étude. En résumé, « environ 78 % des élèves sud-africains de 4e année n'atteignent pas les critères de référence internationaux et n'ont donc pas de compétences de base en lecture à la fin de l'année scolaire de 4e année, contre seulement 4 % des élèves à l'échelle internationale » (Howie et coll., 2017).

Dans un effort pour faire face à la crise de l'alphabétisation à laquelle l'Afrique du Sud est confrontée, une application multimodale et multilingue nommée Ngiyaqonda! (Marais et al. 2023) est en cours de développement. L'application Ngiyaqonda! vise à faciliter le développement de la littératie ainsi que l'apprentissage des langues en utilisant le contenu des histoires pour enfants existantes pour créer des leçons et des tâches que les enfants peuvent compléter dans leur langue maternelle. La génération de langage naturel basée sur la grammaire est utilisée pour créer des tâches de construction de mots ou de phrases et les tâches de construction de phrases sont garanties comme étant à la fois grammaticalement et sémantiquement correctes. Les enfants apprennent donc non seulement des mots dans leur langue maternelle, mais aussi à quoi ressemblent généralement des phrases bien structurées dans leur langue maternelle. En outre, les enfants apprennent l'anglais aussi, car l'anglais est introduit plus tard dans l'application au fur et à mesure qu'ils progressent dans les leçons. L'anglais est ajouté car la langue d'enseignement et d'apprentissage (LOLT) passe à l'anglais en 4e année pour une grande majorité d'apprenants sud-africains.

Un manque de ressources appropriées, surtout sous format numérique, entrave la capacité à démocratiser efficacement les connaissances. Avoir accès à des dictionnaires numériques est devenu important à l'ère numérique actuelle et de nombreux travaux ont été publiés qui font état de tels efforts, soit en utilisant des dictionnaires existants, soit en créant des dictionnaires numériques à partir de zéro (Nied Curcio 2022, Marye 2022, Makarov et al. 2022, Shyrokov et al. 2022). Toutefois, à ce jour, rien de semblable à ce qui est décrit dans le présent document n'a été fait. Cet article décrit comment des ressources existantes sur support papier, comme des dictionnaires multilingues pour la phase de fondation, peuvent être numérisées.

## 2 Création de dictionnaires numériques

## 2.1 Analyse du domaine et du vocabulaire

Puisque l'application Ngiyaqonda! est destinée aux apprenants de la phase de base, le dictionnaire officiel CAPS English-isiZulu de la phase de base (Mbatha et al. 2018) a été utilisé pour lancer le processus de création de dictionnaires numériques. Le dictionnaire particulier qui a été utilisé a été développé pour aider les apprenants à apprendre l'anglais ou l'isiZulu. Le dictionnaire est divisé en catégories, qui sont à leur tour divisées en différents thèmes. Une de ces catégories est Tout sur moi, qui comprend des thèmes tels que Mon corps, Mes sens, Mes sentiments, Ce que je peux faire, etc.

Chaque thème énumère des mots de différentes parties du discours, à savoir les noms, les verbes, les adjectifs et les adverbes. Tous les mots sont listés en anglais et la traduction en isiZulu est donnée en dessous. Les mots sont également soutenus par des images d'éléments individuels, mais des images de discussion sont également incluses. Les images de discussion sont généralement accompagnées d'une phrase, qui est donnée pour inciter un apprenant à générer ses propres phrases en utilisant les mots donnés sur un thème particulier.

Un aspect de la morphologie d'une langue agglutinante comme l'isiZulu est qu'il est souvent le cas que les mots tels qu'ils apparaissent dans le dictionnaire ne peuvent pas être réutilisés dans un contexte légèrement différent sans une certaine modification des mots eux-mêmes. Nous donnons quelques exemples de ce phénomène dans la section 2.3. Bien que les locuteurs natifs de la langue puissent savoir que ce changement morphophonologique se produit et être capables d'utiliser le mot sous cette forme lorsqu'ils parlent, cela présente néanmoins un nouveau défi de décodage pour un apprenant qui est encore en train d'acquérir la littératie. Cependant, il est irréaliste d'inclure tous ou même un petit sous-ensemble des mots isiZulu dans lesquels la racine -limi est le lemme de base dans un dictionnaire papier. Un mécanisme computationnel pour rendre de telles formes disponibles dans un contexte syntaxique approprié pourrait fournir aux apprenants un moyen plus pratique d'interagir et d'expérimenter avec le vocabulaire dans le dictionnaire.

Tableau 1 : Extrait du dictionnaire numérique

p02-01.png

À cette fin, les mots et les phrases pour chaque catégorie et thème ont été capturés manuellement dans une feuille de calcul. Les mots étaient organisés en fonction de leur partie du discours. Si le vocabulaire ne comportait pas de phrase dans laquelle il apparaît, alors des phrases ont également été développées manuellement. Les phrases développées ont suivi la même structure que les phrases existantes: elles sont courtes et appropriées pour la phase de fondation. Le tableau 1 fournit un extrait de la feuille de calcul, un fragment numérisé des mots trouvés dans le dictionnaire.

La façon dont les phrases ont été développées a été faite pour permettre spécifiquement l'apprentissage par répétition. La plupart des phrases peuvent être modifiées en changeant simplement les noms. Par exemple : You have two hands. peut facilement être modifié en You have two feet. ou « You have two eyes. », etc. Cette méthode répétera la première partie de la phrase et enseignera la structure de la phrase à l'apprenant. Pour les verbes, une méthode similaire peut être suivie. I see with my eyes. peut devenir « I taste with my tongue. », etc. Les phrases peuvent également être modifiées à la forme négative et le processus peut être répété. Par exemple : « I hear with my ears. » devient « I do not hear with my ears. » ou « I touch with my hands. » peut devenir « I do not touch with my hands. » en changeant simplement les noms et les verbes.

## 2.2 Développement de la grammaire

Grammatical Framework (GF) est un formalisme, un langage de programmation et un système d'exécution pour l'ingénierie grammaticale (Ranta 2011). Il distingue la syntaxe abstraite, qui modélise les relations compositionnelles entre les concepts, et la syntaxe concrète, qui définit comment les concepts sont exprimés dans différentes langues naturelles. Des grammaires multilingues spécifiques au domaine pour les langues sud-africaines ont été utilisées pour faciliter la traduction de la parole à la parole dans le domaine de la santé (Marais et al. 2020), et elles sont actuellement employées dans le projet Ngiyaqonda! pour soutenir le développement de la littératie.

## 2.3 Le rôle des grammaires de ressources

Au sein de l'écosystème GF, les grammaires de ressources sont généralement utilisées comme des bibliothèques logicielles linguistiques pour permettre le développement rapide de grammaires d'application. Une grammaire de ressource représente une mise en œuvre complète de la morphologie et de la syntaxe d'un langage, permettant à l'ingénierie grammaticale d'application de se concentrer sur la modélisation de domaine au lieu des détails linguistiques du langage naturel. Ceci est particulièrement utile pour les langues morphologiquement complexes comme l'isiZulu, où il serait particulièrement fastidieux de réimplémenter à plusieurs reprises la classification nominale et l'accord de concordance (les caractéristiques de la langue). La Grammaire de Ressource GF isiZulu est la première mise en œuvre complète de la morphosyntaxe isiZulu de son genre pour permettre un développement rapide de grammaires d'application.

Les phrases exemples du tableau 1, qui ont été capturées directement à partir du dictionnaire, montrent chacune clairement comment les mots isiZulu ne peuvent pas simplement être utilisés dans des phrases sans connaissance de la morphosyntaxe de la langue. Dans la première phrase, le nom ikhala est utilisé avec le préfixe copulatif associatif na-, qui fait fusionner les morphèmes adjacents, donnant le mot unekhala. Dans le second exemple, le nom umlenze est utilisé dans la construction copulative, mais dans sa forme plurielle, où une alternance morphophonologique similaire a lieu comme dans l'exemple précédent. Le résultat est le mot nginemilenze, où seul le radical de umlenze a été conservé.

Le troisième exemple implique un nom irrégulier : la forme singulière est donnée comme iso ou ihlo (œil), mais sa forme plurielle est amehlo, qui est utilisée avec le préfixe instrumental nga- dans le mot ngamehlo. Dans ce cas, le radical du nom commence lui-même par i, qui est élidé lorsque le préfixe singulier est utilisé, et qui provoque un changement de son lorsque le préfixe pluriel est ajouté au radical. Enfin, dans le quatrième exemple, une alternance similaire se produit entre ikhala et nga-comme dans le premier exemple.

La grammaire de ressources est la clé pour gérer efficacement ce type de complexité morphosyntaxique : des fonctions préexistantes s'occupent des détails pertinents, de sorte que l'ingénieur de grammaire d'application n'a pour tâche que de capturer les concepts du domaine en termes de leurs catégories linguistiques.

## 2.4 De l'analyse de domaine à la grammaire d'application

L'analyse du domaine présentée dans la section précédente peut être utilisée comme base pour une grammaire d'application spécifique au domaine basée sur un dictionnaire. L'analyse des éléments lexicaux forme la base du lexique computationnel, tandis que les phrases d'exemple peuvent être utilisées pour informer des phrases modèles qui peuvent présenter différents niveaux de variabilité compositionnelle.

Pour démontrer comment les contenus d'un dictionnaire thématique peuvent être mis à disposition de manière interactive et améliorée, nous avons choisi de mettre en œuvre le domaine Mon Corps avec deux modèles de phrases, cinq verbes, quatre numéraux, deux pronoms (implicites) et 25 noms. Nous avons également permis que les phrases soient exprimées positivement et négativement. Compte tenu de ces quelques éléments de base, une grammaire prenant en charge 460 phrases multilingues a été développée.

p04-01.png

Figure 1 : Concepts de domaine mappés à leurs composantes syntaxiques

Un aspect essentiel du développement d'une grammaire d'application en utilisant une grammaire de ressources est le mappage des concepts de domaine aux catégories syntaxiques. La figure 1 montre le mappage pour le domaine Mon corps. On peut voir que la plupart des catégories correspondent directement à une catégorie existante dans la grammaire des ressources, comme SenseAction qui correspond directement à la catégorie des verbes (V) comme on le voit à la ligne 8, tandis que certaines sont composées de plusieurs catégories, comme SenseBodyPart qui contient des correspondances aux noms (N) et aux nombres (Num, pour le singulier et le pluriel), comme on le voit à la ligne 6. L'extrait de code affiché est la déclaration des catégories dites de linéarisation dans une syntaxe concrète GF, introduite par le mot-clé lincat. En utilisant ce mappage, les fonctions de la grammaire de ressources peuvent être appelées pour combiner les composantes syntaxiques associées aux concepts de domaine afin de générer un langage naturel grammaticalement correct et sémantiquement transparent.

Cela est illustré plus en détail dans la Figure 2. L'arbre de gauche est constitué de nœuds représentant les fonctions syntaxiques de la grammaire de ressources, tandis que l'arbre de droite est constitué de nœuds représentant les fonctions sémantiques de la grammaire d'application. Par exemple, la fonction d'application UseSenseBodyPart accepte trois arguments de type Person, SenseBodyPart et SenseAction pour produire une BodyClause. En revanche, la fonction de ressource PredVP accepte deux arguments de type NP (représentant un syntagme nominal) et VP (représentant un syntagme verbal) pour produire une proposition Cl dont le temps et la polarité n'ont pas encore été spécifiés.

La couleur a été utilisée pour indiquer quels sous-arbres de l'arbre de grammaire d'application correspondent aux nœuds de l'arbre de grammaire de ressource. Certaines correspondances sont relativement simples, comme la fonction d'application Smell correspondant à la fonction de ressource hogel V qui représente le verbe hogela (sentir) (comparez la ligne 8 de la Figure 1). D'autre part, la fonction d'application Eye correspond à deux parties de l'arbre de la grammaire de ressources, à savoir la fonction iso 5 6 N qui représente le nom (irrégulier) iso, amehlo (œil, yeux) ainsi que l'information que la partie du corps en question doit être désignée au pluriel, en utilisant la fonction NumPl (comparez la ligne 6 de la Figure 1). Une fois ces correspondances définies, la grammaire de ressources peut être utilisée pour garantir que les caractéristiques linguistiques telles que l'accord de concordance sont traitées correctement.

## 3 Défis et opportunités

Non seulement les grammaires d'application GF fournissent la capacité de traiter efficacement la morphosyntaxe complexe de l'isiZulu, mais elles sont soutenues par un système d'exécution qui leur permet d'être intégrées dans des solutions réelles aux défis sociétaux. Dans cette section, nous illustrons cela pour montrer comment notre solution permet de donner vie numérique à un dictionnaire pour enfants.

## 3.1 Traiter les qualificatifs

Les adjectifs constituent un aspect difficile des dictionnaires bilingues qui ont été développés à partir d'une liste de mots en anglais et traduits dans une langue comme l'isiZulu. Leurs équivalents dans les langues bantoues sont les qualificatifs, qui "empruntent à un certain nombre de catégories morphosyntaxiques" (Mojapelo 2014). Cela signifie que leur utilisation dans les phrases d'exemple est encore plus souvent soumise au type de variation morphosyntaxique observé dans le tableau 1. Dans la grammaire My Body, les nombres (représentant un, deux, cinq et dix) sont un exemple de qualificatifs qui sont construits en utilisant des structures linguistiques différentes, et qui doivent présenter un accord morphologique avec les noms qu'ils modifient. En modélisant ces qualificatifs comme des phrases relatives, la grammaire génère les formes correctes de ces qualificatifs, indépendamment de la classe nominale en question. Le tableau 2 donne quelques exemples de nouvelles phrases générées par la grammaire à la fois en isiZulu et en anglais.

p05-01.png

Figure 2 : Représentation visuelle de la correspondance entre l'arbre de syntaxe de la grammaire de ressource et l'arbre sémantique de la grammaire d'application pour représenter 'Angihogeli ngamehlo ami.' (Je ne sens pas avec mes yeux).

Tableau 2 : Exemples de qualificatifs

p05-02.png

## 3.2 Intégration de la grammaire dans une application mobile

Les phrases sont présentées dans un environnement interactif et multimodal via l'application Ngiyaqonda!, comme le montre la figure 3. Les utilisateurs de l'application peuvent faire glisser des tokens d'une zone de sélection vers une zone de rédaction afin de construire des phrases grammaticalement correctes. En utilisant la synthèse vocale de texte, toutes les phrases complétées peuvent être verbalisées en isiZulu et en anglais. Une version ludique de l’activité génère aléatoirement des phrases sous forme d’invites, et les utilisateurs doivent recréer la phrase qu’ils entendent. Bien que l'application dans sa forme actuelle nécessite une connexion internet stable, il est possible d'intégrer les grammaires dans une version hors ligne également. Une discussion plus détaillée de l'application dépasse le cadre de cet article : le lecteur intéressé est invité à se référer à Marais et al. (2023).

p06-01.png

Figure 3 : Capture d'écran d'une activité d'écriture utilisant la grammaire multilingue My Body

L'approche décrite ici est évolutive de plusieurs façons importantes. Nous avons présenté le développement d'un domaine à titre d'exemple, mais en principe, tous les domaines du dictionnaire CAPS pourraient être inclus dans un effort de numérisation à grande échelle, qui comprend 7 catégories couvrant 47 thèmes. De plus, l'évolutivité en ce qui concerne les langues prises en charge est un aspect essentiel du soutien au développement de la littératie en Afrique du Sud. Les grammaires d'application basées sur le dictionnaire s'appuient sur des grammaires de ressources pour la modélisation de la morphosyntaxe : à mesure que davantage de grammaires de ressources sont développées pour les langues sud-africaines, le développement de grammaires d'application basées sur le dictionnaire dans ces langues deviendra possible.

## 3.3 Pilotage des grammaires

Alors que l'application Ngiyaqonda! est actuellement en phase de test dans une école de Soweto, Gauteng, ce test a été réalisé en utilisant une grammaire basée sur des récits. Les retours préliminaires indiquent que les enseignants et les apprenants bénéficient de l'utilisation de l'application, mais un besoin de grammaires basées sur des dictionnaires a déjà été exprimé. Les grammaires telles que celles décrites dans le présent document seront donc incluses dans un projet pilote ultérieur dans la même école. Des analyses qualitatives et quantitatives seront effectuées pour déterminer l'efficacité des grammaires basées sur le dictionnaire via l'application.

## 4 Conclusion

Nous avons présenté une approche pour exploiter le contenu organisé d'un dictionnaire pour enfants afin de le rendre disponible d'une manière améliorée et accessible. Cela permettra le développement rapide de contenus pouvant être utilisés pour la création de ressources pédagogiques numériques dans les langues officielles écrites d'Afrique du Sud.

De cette façon, le travail vital de développement de dictionnaires pour les langues à faibles ressources de l'Afrique du Sud peut être amélioré en rendant le contenu et la structure organisationnelle de celui-ci disponible dans un environnement numérique interactif. En particulier, les limites des dictionnaires sur support papier pour traiter la morphosyntaxe complexe de langues comme l'isiZulu peuvent être surmontées grâce à l'utilisation de méthodes computationnelles.

## Remerciements

Le projet Ngiyaqonda! est sponsorisé par le Département sud-africain des Sports, des Arts et de la Culture. Le développement de la grammaire de ressources GF pour l'isiZulu a été sponsorisé par le Centre sud-africain des ressources linguistiques numériques (SADiLaR).

## Références

Howie, S., Combrinck, C., Roux, K., Mokoena, M. & Palane, M. (2017), South africa grade 4 pirls literacy 2016 highlights report: South africa, Technical report.

Makarov, Y., Melenchenko, M. & Novokshanov, D. (2022), Digital Resources for the Shughni Language, in 'Proceedings of The Workshop on Resources and Technologies for Indigenous, Endangered and Lesser-resourced Languages in Eurasia within the 13th Language Resources and Evaluation Conference', pp. 61–64.

Marais, L., Louw, J. A., Badenhorst, J., Calteaux, K., Wilken, I., Van Niekerk, N. & Stein, G. (2020), AwezaMed: A multilingual, multimodal speech-to-speech translation application for maternal health care, in '2020 IEEE 23rd International Conference on Information Fusion (FUSION)', IEEE, pp. 1–8.

Marais, L., Wilken, I., Pretorius, L. & Posthumus, L. C. (2023), Multimodal, multilingual dynamic stories for literacy development and language learning, in 'Proceedings of the 5th International Conference on Conversational User Interfaces', CUI '23, Association for Computing Machinery, New York, NY, USA. URL: https://doi.org/10.1145/3571884.3604303

Marye, H. S. (2022), 'Digitization of the Concise Sociopolitical and Mass-Media Dictionary (English-Amharic)', Journal of the Text Encoding Initiative.

Mbatha, M., South African National Lexicography Units & IsiZulu National Lexicography Unit (2018), Official foundation phase CAPS English-isiZulu picture dictionary, South African National Lexicography Units.

Mojapelo, M. L. (2014), Morphosyntactic discrepancies in representing the adjective equivalent in african wordnet with reference to northern sotho, in 'Proceedings of the Seventh Global Wordnet Conference', pp. 355–362.

Nied Curcio, M. (2022), Dictionaries, foreign language learners and teachers. new challenges in the digital era, in 'Dictionaries and Society. Proceedings of the XX EURALEX International Congress, 12-16 July 2022, Mannheim, Germany', IDS-Verlag, pp. 71–84.

Pretorius, E. & Klapwijk, N. (2016), 'Reading comprehension in south african schools: Are teachers getting it, and getting it right?', Per Linguam 32, 1–20.

Ranta, A. (2011), Grammatical Framework: Programming with Multilingual Grammars, Vol. 173, Center for the Study of Language and Information/SRI.

Shyrokov, V., Ostapova, I., Kupriianov, Y., Dorozhynska, A., Yablochkov, M. & Verbynenko, I. (2022), Terminology dictionary digitalization, in 'Proceedings of the 6th International Conference on Computational Linguistics and Intelligent Systems (COLINS 2022). Volume I: Main Conference', pp. 3–15.

Spaull, N. & Hoadley, U. (2018), 'Getting reading right: Building firm foundations', ChildGauge p. 201777.
