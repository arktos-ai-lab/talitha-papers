> Machine translation (fr) of "Towards A Sign Language Gloss Representation Of Modern Standard Arabic" by Salma El Anigri, Mohammed Majid Himmi, Abdelhak Mahmoudi, https://arxiv.org/abs/2005.01497, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## VERS UNE REPRÉSENTATION EN GLOSES DE L'ARABE STANDARD MODERNE EN LANGUE DES SIGNES

Salma El Anigri, Mohammed Majid Himmi, Abdelhak Mahmoudi

**Affiliations**  
Salma El Anigri & M. Majid Himmi  
LIMIARF Laboratory  
Faculty of Sciences  
Mohammed V University  
Rabat, Morocco  
Abdelhak Mahmoudi  
LIMIARF Laboratory  
Ecole Normale Supérieure  
Mohammed V University  
Rabat, Morocco  
  
  


## RÉSUMÉ

Plus de 5% de la population mondiale (466 millions de personnes) souffrent d'une perte auditive invalidante. 4 millions sont des enfants. Ils peuvent être malentendants ou sourds. Les personnes sourdes ont surtout une perte auditive profonde, ce qui implique très peu ou pas d’audition. Dans le monde entier, les personnes sourdes communiquent souvent en utilisant une langue des signes avec des gestes des deux mains et des expressions faciales. La langue des signes est une langue naturelle à part entière avec sa propre grammaire et son lexique. Par conséquent, il est nécessaire de disposer de modèles de traduction vers et depuis les langues des signes. Dans ce travail, nous nous intéressons à la traduction de l'arabe standard moderne (MSAr) en langue des signes. Nous avons généré une représentation en gloses à partir du MSAr qui extrait les caractéristiques obligatoires pour la génération de signes d'animation. Notre approche localise les caractéristiques les plus pertinentes qui maintiennent la signification de la phrase arabe saisie.

## 1 INTRODUCTION

Les principaux impacts de la surdité sont sur la capacité de l'individu à communiquer avec les autres, en plus des sentiments émotionnels de solitude et d'isolement dans la société. Par conséquent, ils ne peuvent pas avoir un accès égal aux services publics, principalement l'éducation et la santé, et n'ont pas les mêmes droits pour participer à la vie active et démocratique. Cela conduit à un impact négatif sur leur vie et sur la vie des personnes qui les entourent.

Dans le monde entier, les personnes sourdes communiquent souvent en utilisant une langue des signes avec des gestes des deux mains et des expressions faciales. La langue des signes est une langue naturelle à part entière avec sa propre grammaire et son lexique. Cependant, les langues des signes ne sont pas universelles, chaque langue naturelle ayant sa propre langue des signes correspondante. Alors que la recherche en traduction automatique d'une langue à une autre a augmenté ces dernières années, principalement en raison des avancées dans le domaine de l'apprentissage profond, la recherche en traduction vers et depuis les langues des signes a également augmenté.

Typiquement, un système de traduction automatique d'une langue d'entrée à une langue des signes peut être divisé en deux étapes. La première étape consiste à trouver une correspondance entre le texte de la langue d'entrée et une représentation en langue des signes. Dans la deuxième étape, la représentation du signe est associée à un signe visuel à l'aide d'un avatar animé (Fig. 1). La représentation du signe peut être textuelle ; on parle de la représentation en gloses ; ou symbolique comme la représentation de Hambourg Hanke (2004).

Dans la littérature, à notre connaissance, il existe très peu de recherches sur la traduction de l'arabe standard moderne (MSAr) en langue des signes. Ceci est principalement dû à la complexité morphologique et grammaticale du MSAr et au manque de données. Dans ce travail, nous visons à générer une représentation en gloses à partir de MSAr qui extrait les caractéristiques obligatoires pour la génération des signes d'animation.

p02-01.png

Figure 1 : Traduction d'une langue naturelle en une animation de signes.

## 2 ÉNONCÉ DU PROBLÈME

Contrairement à la majorité des langues naturelles, la langue arabe standard moderne s'écrit de droite à gauche. En outre, il contient des ambiguïtés dans de nombreux aspects, tels que des problèmes pour identifier la bonne fonction ou la signification d'un mot, l'absence de lettres majuscules qui complique la différenciation entre les noms propres, les adjectifs, les noms, les abréviations et les acronymes Farghaly & Shaalan (2009). Dans les systèmes de traduction statistique en arabe, il a été démontré que le traitement de ces ambiguïtés avait des effets significatifs (Oudah et al., 2019). Cette observation reste vraie lorsque l’on veut traduire du MSAr en une représentation en langue des signes Rayner et al. (2016); Aouiti & Jemni (2018); Luqman & Mahmoud (2019). Dans ce travail, nous voulons générer une représentation en gloses à partir de MSAr en tenant compte à la fois de la phase de pré-traitement et de l'utilisabilité d'une telle représentation au stade de l'animation.

## 3 APPROCHE ET RÉSULTATS

Cette étude vise à extraire un ensemble de caractéristiques pertinentes tout en préservant le sens de la phrase d'entrée, afin de réaliser des animations de signes compréhensibles par les sourds.

Cela peut être réalisé en extrayant le temps et les formes de la phrase à l'aide des lemmes et des étiquettes de catégorie grammaticale de chaque token. De plus, les mots exprimant une emphase comme « very (جدا) » et « often (مرارا) » doivent être reconnus. D'un côté, en fonction des étiquettes de catégorie grammaticale, on peut saisir le temps passé, présent ou futur de la phrase. Par défaut, un verbe est toujours à son temps du passé. Dans le cas où il commence par (س), il passe au futur. Sinon, s'il commence par ت، ن، ي، أ, le verbe peut être considéré comme étant au présent. D'un autre côté, une forme de syntagme pourrait être négative, interrogative ou conditionnelle. Dans le cas de la forme négative, le temps peut être capturé à l'aide de particules. En effet, la particule négative « la (لا) » et « layssa (ليس) » indique le temps présent, « lan (لن) » indique le temps futur et « lam (لم) » indique le temps passé. De plus, habituellement, les formes interrogatives peuvent être détectées à l'aide de la ponctuation du point d'interrogation (?). Chaque forme interrogative pourrait être étiquetée en fonction de l'adverbe associé (« is (هل) », « who (من) », « where (أين) », « when (متى) », « what (ماذا) » et « how (كيف) »). Enfin, les syntagmes de forme conditionnelle contiennent le token « if » (« if (إذا) » et « if (لو) »).

Pour l'extraction des caractéristiques, nous nous sommes appuyés sur les travaux d'Aouiti & Jemni (2018), en particulier la manière dont ils ont introduit les règles de glose par analogie avec la glose de l'ASL dans Aouiti et al. (2015). Notre contribution peut être observée dans la manière dont nous avons extrait chaque caractéristique ; nous avons combiné davantage de règles de grammaire de la langue arabe. Ainsi, pour détecter le temps futur, nous vérifions si les étiquettes de catégorie grammaticale contiennent une particule du futur sin ” (س )”, ou si la particule lan ” (لن )” est identifiée. La figure 2 montre deux représentations en gloses basées sur ces règles établies.

## 4 CONCLUSION ET PERSPECTIVES

Dans ce travail, nous nous sommes intéressés à la première étape de la traduction de l'arabe standard moderne vers l'animation en langue des signes qui génère une représentation en gloses des signes. Nous avons identifié un ensemble de règles obligatoires pour l’étape d’animation en langue des signes et effectué la génération en tenant compte du pré-traitement dont il a été prouvé qu’il avait des effets significatifs sur les systèmes de traduction. Les résultats présentés sont prometteurs mais loin de bien satisfaire toutes les règles obligatoires. Par exemple, la représentation en gloses que nous avons proposée ne prend pas en compte les pronoms pour exprimer le genre, le pluriel ou le singulier.

De plus, les entités nommées exprimant les lieux, les personnes ou les temps ne sont pas incluses. Dans les travaux à venir, nous avons pour objectif de traiter ces problèmes.

p03-01.png

Figure 2 : Deux exemples de représentation en glose de deux phrases en arabe. Haut, forme interrogative et bas, forme négative.

## REMERCIEMENTS

Ce travail a été financé par le programme Artificial Intelligence 4 Development (AI4D) dans le cadre de l'appel à propositions de projets n°1 sur les technologies de l'intelligence artificielle pour le développement.

## RÉFÉRENCES

Nadia Aouiti and Mohamed Jemni. Translation System from Arabic Text to Arabic Sign Language. Journal of Applied Intelligent System, 3:57–70, 2018.

Nadia Aouiti, Mohamed Jemni, and Sameer Semreen. Arab gloss annotation system for Arabic Sign Language. In 2015 5th International Conference on Information & Communication Technology and Accessibility (ICTA), pp. 1–6. IEEE, 2015.

Ali Farghaly and Khaled Shaalan. Arabic natural language processing: Challenges and solutions. ACM Transactions on Asian Language Information Processing (TALIP), 8(4), December 2009. ISSN 1530-0226. doi: 10.1145/1644879.1644881. URL https://doi.org/10.1145/1644879.1644881.

T. Hanke. Hamnosys - representing sign language data in language resources and language processing contexts. In Workshop proceedings : Representation and processing of sign languages, pp. 1–6. IEEE, 2004.

Hamzah Luqman and Sabri A. Mahmoud. Automatic translation of Arabic text-to-Arabic sign language. Univ Access Inf Soc, 18:939–951, 2019.

Mai Oudah, Amjad Almahairi, and Nizar Habash. The impact of preprocessing on Arabic-English statistical and neural machine translation. In Proceedings of Machine Translation Summit XVII Volume 1: Research Track, pp. 214–221, Dublin, Ireland, August 2019. European Association for Machine Translation. URL https://www.aclweb.org/anthology/W19-6621.

Manny Rayner, Alejandro Armando, Pierrette Bouillon, Sarah Ebling, Johanna Gerlach, Sonia Halimi, Irene Strasly, and Nikos Tsourakis. Helping domain experts build phrasal speech translation systems. In José F. Quesada, Francisco-Jesús Martín Mateos, and Teresa Lopez-Soto (eds.), Future and Emergent Trends in Language Technology, pp. 41–52, Cham, 2016. Springer International Publishing. ISBN 978-3-319-33500-1.
