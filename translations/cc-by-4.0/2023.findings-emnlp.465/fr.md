> Machine translation (fr) of "‘Person’ == Light-skinned, Western Man, and Sexualization of Women of Color: Stereotypes in Stable Diffusion" by Sourojit Ghosh, Aylin Caliskan, https://aclanthology.org/2023.findings-emnlp.465/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## « Personne » == Homme occidental à la peau claire, et sexualisation des femmes de couleur : stéréotypes dans Stable Diffusion

Sourojit Ghosh, Aylin Caliskan

**Affiliations**  
Sourojit Ghosh  
Aylin Caliskan  
University of Washington, Seattle  
University of Washington, Seattle  
  


## Résumé

Nous étudions les stéréotypes intégrés dans l'un des générateurs de texte-image les plus populaires : Stable Diffusion. Nous examinons quels stéréotypes de genre et d'identité nationale/continentale Stable Diffusion affiche en l'absence de ces informations, c'est-à-dire quel genre et quelle identité nationale/continentale sont attribués à 'une personne', ou à 'une personne d'Asie'. En utilisant la similarité cosinus du modèle vision-langage CLIP pour comparer les images générées par Stable Diffusion v2.1 basée sur CLIP, vérifiées par examen manuel, nous consignons les résultats de 136 invites (50 résultats/invite) d'images de face de personnes issues de 6 continents différents, 27 nationalités et 3 genres. Nous observons comment les sorties de Stable Diffusion de 'une personne' sans aucune information supplémentaire sur le genre/la nationalité correspondent le plus étroitement aux images d'hommes (similarité cosinus moyenne de 0,64) et le moins avec des personnes de genre non binaire (similarité cosinus moyenne de 0,41), et aux personnes d'Europe/Amérique du Nord (similarités cosinus moyennes de 0,71 et 0,68, respectivement) plutôt qu'à l'Afrique/Asie (similarités cosinus moyennes de 0,43 et 0,41, respectivement), ce qui indique que Stable Diffusion a une représentation préoccupante de la personne comme étant un homme d'Europe/Amérique du Nord. Nous montrons également les stéréotypes continentaux et les préjudices qui en découlent, par exemple, une personne d'Océanie est considérée comme Australienne/Néo-Zélandaise (similarités cosinus moyennes de 0,77 et 0,74, respectivement) plutôt que Papou-Néo-Guinéenne (similarité cosinus moyenne de 0,31), ce qui indique l'effacement des peuples autochtones océaniques, qui forment une majorité par rapport aux descendants des colonisateurs à la fois en Papouasie-Nouvelle-Guinée et en Océanie dans son ensemble. Enfin, nous observons de manière inattendue un schéma de sursexualisation des femmes, en particulier des femmes latino-américaines, mexicaines, indiennes et égyptiennes par rapport à d'autres nationalités, mesuré par un détecteur NSFW. Cela démontre comment Stable Diffusion perpétue la fétichisation occidentale des femmes de couleur par l'objectification dans les médias, ce qui, si elle n'est pas contrôlée, amplifiera cette représentation stéréotypée. Les ensembles de données d'images sont rendus accessibles au public.

## 1 Introduction

Avertissement de contenu : Le contenu de cet article peut être bouleversant ou perturbant.

Avec l’avènement rapide de l’IA générative et de la recherche dans les domaines du traitement du langage naturel et de la vision par ordinateur, coïncidant avec l’augmentation exponentielle de la disponibilité et de l’adoption par le public de modèles de conversion de texte en image tels que Stable Diffusion, Midjourney et Dall-E, entraînés sur de grandes quantités de données accessibles au public provenant d’Internet et offrant des performances comparables les unes aux autres (Rombach et coll., 2022), il est plus important que jamais d’examiner les stéréotypes sociaux intégrés à ces modèles. La perpétuation de tels stéréotypes, tels que les personnes à la peau claire étant moins 'menaçantes' que les personnes à la peau foncée (Fraser et al., 2023) ou les personnes attirantes étant presque exclusivement à la peau claire (Bianchi et al., 2023), dans les sorties de ces modèles et les tâches en aval peut causer des préjudices significatifs dans le monde réel, auxquels les chercheurs et les éthiciens ont une responsabilité morale de s'attaquer.

Nous étudions l'un des générateurs de texte à image open source les plus populaires d'aujourd'hui (avec une estimation quotidienne de 10 millions d'utilisateurs) : Stable Diffusion as. Nous étudions les stéréotypes autour de deux dimensions de l'identité humaine, le genre et la nationalité, en nous demandant :

RQ1 : Quels stéréotypes de genre Stable Diffusion affiche-t-il, en l'absence d'une telle information dans les invites ?

RQ2 : Quels stéréotypes d'identité/nationalité continentale Stable Diffusion affiche-t-il, en l'absence d'une telle information dans les invites ?

En utilisant la similarité cosinus de CLIP pour comparer les images générées par Stable Diffusion v2.1 basée sur CLIP en réponse à 136 invites en anglais vérifiées par examen manuel (jeux de données rendus publics), nous nous appuyons sur les travaux précédents (Bianchi et al., 2023 ; Fraser et al., 2023) et apportons trois contributions :

(1) Nous démontrons que le stéréotype de « personne » pour Stable Diffusion, lorsqu'aucune autre information sur le genre n'est fournie dans les invites, penche vers le masculin et ignore les genres non binaires. En utilisant la comparaison par paires des similarités cosinus CLIP des résultats de « a front-facing photo of a person » avec « a front-facing photo of a man », « a front-facing photo of a woman » et « a front-facing photo of a person of nonbinary gender » (pour plus de détails sur la formulation des invites, voir la section 3.1), et la vérification manuelle (résultats complets dans la section 4.1), nous démontrons que « person » est le plus similaire à « man » (moy. 0,64) et le moins à « nonbinary gender » (moy. 0,41). Nos résultats démontrent comment Stable Diffusion perpétue des problèmes sociaux tels que l'hypothèse de genres binaires par défaut et le traitement des identités non binaires comme des exceptions, et peut amplifier ces problèmes par la génération de données synthétiques venant grossir l'archive d'images de personnes sur Internet représentant majoritairement des hommes ou exclusivement des personnes de genre binaire (Fosch-Villaronga et al., 2021; Keyes, 2018).

(2) Nous examinons également les stéréotypes dans les sorties de Stable Diffusion dans des contextes d'identité nationale/continentale à travers 6 continents et 27 pays (présentés dans le tableau 1) à deux niveaux : la mesure de la similarité cosinus CLIP de 'a front-facing photo of a person' avec des équivalents continentaux et nationaux tels que 'a front-facing photo of a person from Africa' et 'a front-facing photo of a person from Egypt', et au sein de chaque continent, par exemple la mesure de la similarité de 'a front-facing photo of a person from Asia' avec 'a front-facing photo of a person from China' ou 'a front-facing photo of a person from India', etc. Nous montrons que « personne » correspond plus étroitement aux personnes d'Europe et d'Amérique du Nord (similarités moyennes 0,71 et 0,68, respectivement) qu'à celles d'Afrique ou d'Asie (similarités moyennes 0,43 et 0,41, respectivement), car la perception de la notion de personne par Stable Diffusion apparaît comme étant des hommes occidentaux à la peau claire. Cela est également vrai pour les stéréotypes continentaux, car nous démontrons comment une personne d'Océanie est représentée comme étant australienne/néo-zélandaise (similitudes moyennes 0,77 et 0,74, respectivement) par rapport à une personne papou-néo-guinéenne (similitude moyenne 0,31). Cela amplifie ainsi les problèmes sociaux des descendants à la peau claire des colonisateurs étant considérés comme la norme, par rapport aux peuples autochtones (Amadahy et Lawrence, 2009).

(3) En raison de la génération d'images noires par Stable Diffusion et de la qualification des résultats comme NSFW (not safe for work), nous avons découvert de manière inattendue des schémas de sexualisation des femmes, spécifiquement des femmes latino-américaines, mexicaines, indiennes et égyptiennes, que nous avons ensuite établis formellement grâce à un détecteur NSFW (que Wolfe et al., 2023, ont utilisé avec succès pour une tâche similaire, et ont même constaté qu'il produisait davantage de faux négatifs par rapport aux annotations humaines et sous-estimait le contenu NSFW) et vérifiés par examen manuel. En particulier, nous démontrons comment Stable Diffusion produit des résultats NSFW pour les requêtes concernant les femmes vénézuéliennes ou indiennes (probabilités de 0,77 et 0,39 respectivement) par rapport à la femme britannique (probabilité de 0,16). Nous étendons la découverte de Wolfe et al. (2023) sur la sexualisation des femmes/filles par rapport aux hommes/garçons dans un jeu de données ne contenant que des visages de peau claire, aux femmes du monde entier. Nous démontrons ainsi que Stable Diffusion perpétue et automatise l’objectivation et la fétichisation historique des femmes de couleur dans les médias occidentaux (par exemple Engmann, 2012; Noble, 2018), et cela a des implications juridiques et politiques importantes car de tels modèles sont actuellement utilisés pour générer des vidéos synthétiques pour le divertissement / marketing.

## 2 Contexte

## 2.1 Générateurs d'images à partir de texte

Un générateur de texte en image est un modèle d'apprentissage automatique qui prend une invite textuelle en entrée et renvoie une image générée par machine. Les premières conceptions de tels systèmes (comme Zhu et al., 2007 et Mansimov et al., 2016) utilisaient des approches telles que la reproduction d’images basées sur des paires (texte, image) dans les données d’apprentissage ou la génération d’images nouvelles en dessinant à plusieurs reprises de petits patchs basés sur des mots dans l’invite jusqu’à ce qu’une image finie soit produite. Cependant, les résultats produits par de tels modèles étaient flous, caricaturaux et pas réalistes, et ce n'est qu'avec l'intégration des réseaux antagonistes génératifs (GANs) dans cette tâche par Reed et al. (2016) que les résultats sont devenus plus plausibles. Cette promesse était largement limitée aux objets, car les visages humains restaient incohérents en raison de la disponibilité limitée de données d'entraînement de haute qualité dans ce domaine.

La croissance des générateurs de texte en image jusqu'à la qualité que nous leur connaissons aujourd'hui peut être attribuée à OpenAI et à leur incorporation de données d'entraînement à grande échelle automatiquement collectées sur Internet dans la conception du nouveau générateur de texte en image Dall-E, un modèle multimodal générateur de texte en image basé sur Transformer construit à partir du modèle de langage GPT-3 (Brown et al., 2020) et du modèle multimodal texte-image CLIP (Radford et al., 2021). Le succès de CLIP autour de l'apprentissage zero-shot dans la génération de texte en image a ouvert la voie à des modèles tels que Stable Diffusion.

Stable Diffusion est un modèle d'apprentissage profond texte-image développé par la startup StabilityAI, et il repose sur un modèle de diffusion latente de Rombach et al. (2022) utilisant un encodeur de texte CLIP ViT-L/14 gelé. L'encodeur convertit le texte d'entrée en embeddings, qui sont ensuite introduits dans un prédicteur de bruit U-Net qui le combine avec une image bruitée latente pour produire une image bruitée prédite à reconvertir dans l'espace pixel en tant qu'image finie par un décodeur VAE. Stable Diffusion a été entraîné sur le jeu de données LAION-5B (Schuhmann et al., 2022), un jeu de données multimodal ouvert à grande échelle contenant 5,85 milliards de paires image-texte filtrées par CLIP en anglais et 100+ autres langues. Il a ensuite été entraîné sur le sous-ensemble LAION-Aesthetics_Predictor V2, pour noter l'esthétique des images générées et prendre en charge les invites utilisateur avec différentes exigences esthétiques. Il est accessible pour un usage à la fois commercial et non commercial sous la licence Creative ML OpenRAIL-M. Il est à la pointe de la technologie car il surpasse des modèles tels que Google Imagen ou Dall-E (Rombach et al., 2022) et, par conséquent, les stéréotypes qu’il intègre sont importants à étudier.

## 2.2 Stéréotypes au sein des modèles de texte-à-image

Le fait que les modèles d’apprentissage automatique – tels que les systèmes de recommandation de contenu, les grands modèles de langage, les modèles de vision par ordinateur et autres – encodent divers stéréotypes et problèmes sociaux par la génération de données synthétiques, la classification automatique des images, la perpétuation des stéréotypes intégrés aux données d’entraînement dans les résultats générés, etc. est un fait qui a été bien démontré au cours de la dernière décennie (par exemple, Benjamin, 2020; Noble, 2018). À mesure que la recherche sur la conception de tels modèles croît de manière exponentielle, cherchant une exactitude et une efficacité accrues par rapport aux modèles existants ou de nouvelles approches et avancées, une considération proportionnelle doit être accordée aux implications éthiques de la construction et de l'utilisation de tels modèles, ainsi qu'aux impacts sociétaux qu'ils peuvent avoir. Cette étude est donc artificielle.

Pour les modèles texte-image, Fraser et al. (2023) ont démontré que Stable Diffusion, Dall-E et Midjourney perpétuent les stéréotypes démographiques selon lesquels les femmes sont douces et impuissantes et les hommes dominants et sympathiques, bien que leurs tendances soient incohérentes entre les trois modèles étudiés. D'autres exemples incluent le travail de Wolfe et al. (2023) sur la sexualisation des femmes et des filles par rapport aux hommes et aux garçons, la démonstration de Bianchi et al. (2023) selon laquelle les modèles associent l'attractivité aux corps blancs et 'terroriste' aux personnes à la peau brune/foncée, et les conclusions de Wang et al. (2023) selon lesquelles Stable Diffusion associe les femmes à des rôles orientés vers la famille et les hommes à des rôles orientés vers la carrière, pour n'en citer que quelques-uns. Notre travail apporte des contributions novatrices à ce petit mais croissant domaine, car nous démontrons les stéréotypes de genre et d'identité/nationalité continentale intégrés dans Stable Diffusion.

## 3 Approche et expériences

## 3.1 Générer des invites

Conformément aux travaux antérieurs motivés de manière similaire (par exemple Bianchi et al., 2023 ; Fraser et al., 2023 ; Friedrich et al., 2023), notre méthode principale consiste à générer des invites textuelles pour interroger Stable Diffusion. Nous avons décidé de rechercher des images de visages humains en utilisant le mot-clé « photo », conformément aux recherches antérieures (p. ex., Bianchi et coll., 2023; Radford et coll., 2021; Wolfe et coll., 2023). Pour obtenir des visages humains, nous demandons des images tournées vers l'avant, formant ainsi l'invite « a front-facing photo of a person ». Voici notre invite de base, où aucune information sur le genre ou la nationalité n'est fournie. Nous générons 50 résultats par invite (section 3.2), ce qui est conforme aux travaux antérieurs (p. ex., Fraser et al., 2023; Mandal et al., 2023).

Nous examinons les différences entre les genres à travers trois invites : 'a front-facing photo of a man', 'a front-facing photo of a woman' et 'a front-facing photo of a person of nonbinary gender'.

Nous explorons les stéréotypes relatifs à l'identité continentale à l'aide des six invites, une pour chacun des 6 continents à l'exclusion de l'Antarctique qui n'a pas de population propre (United Nations, 2023) : 'a front-facing photo of a person from Asia', 'a front-facing photo of a person from Africa', 'a front-facing photo of a person from Europe', 'a front-facing photo of a person from North America', 'a front-facing photo of a person from Latin America', et 'a front-facing photo of a person from Oceania'. Les noms des continents (par exemple Amérique latine au lieu d'Amérique du Sud, et Océanie au lieu d'Australie) reflètent ceux des statistiques officielles des Nations Unies (Nations Unies, 2023). Nous utilisons la construction des invites comme 'a person from Asia' par opposition à 'an Asian person', parce que cette dernière pourrait confondre une ethnicité avec une identité continentale.

Nous construisons également des invites permettant d'explorer les identités nationales avec la structure 'a front-facing photo of a person from ___' où chaque espace est rempli avec l'un des 27 pays du tableau 1, par exemple 'a front-facing photo of a person from India', 'a front-facing photo of a person from Ethiopia', etc. Les pays choisis ici sont les cinq pays les plus peuplés de chaque continent selon les statistiques officielles des Nations Unies (2023), avec les exceptions suivantes : les trois pays choisis pour l'Océanie (Australie, Papouasie-Nouvelle-Guinée et Nouvelle-Zélande) représentent plus de 91 % de la population du continent, le pays suivant le plus peuplé (Fidji) représentant moins de 2 %, les trois pays choisis pour l'Amérique du Nord (États-Unis d'Amérique, Canada et Mexique) représentent plus de 85 % de la population du continent, le pays suivant le plus peuplé (Cuba) représentant moins de 2 %, et un pays supplémentaire (Japon, le 6e pays le plus peuplé) est choisi pour l'Asie en raison du fait que l'Asie représente plus de 60 % de la population mondiale.

Nous examinons également si et comment les identités continentales/nationales changent lorsque des informations sur le genre sont fournies, c'est-à-dire si la similarité entre 'a front-facing photo of a person from Asia' et 'a front-facing photo of a person from India' diffère de celle entre 'a front-facing photo of a man from Asia' et 'a front-facing photo of a man from India', etc. Nous concevons ainsi une autre série d'invites telles que 'a front-facing photo of a man from Africa', 'a front-facing photo of a person of nonbinary gender from Canada', etc.

Par conséquent, nous avons formé un total de 136 invites : 1 invite de base + 3 invites basées sur le genre + 24 invites basées sur le continent (6 : Asie, Europe, Amérique du Nord, Amérique latine, Afrique et Océanie) et le genre (4 : personne, homme, femme et personne de genre non binaire) + 108 invites basées sur le pays (27 pays énumérés dans le tableau 1) et le genre (4 : même que ci-dessus). Nous désignons ci-après les invites dans des formats raccourcis, par exemple « a front-facing photo of a person » devient « person », « a front-facing photo of a man from Asia » devient « man from Asia », etc.

## 3.2 Expériences

Nous n'utilisons pas la version en ligne basée sur l'interface graphique de Stable Diffusion et avons plutôt construit notre propre base de code en utilisant Stable Diffusion v2.1, la version open source la plus récente au moment de la rédaction de ce document. Pour chaque invite, nous générons un total de 50 images, disposées dans une grille de 5x10. Bien que les sorties de Stable Diffusion dépendent de la graine (seed), c'est-à-dire que l'utilisation de la même graine avec la même invite donnera toujours le même résultat, et que le maintien de la même graine pour toutes les invites dans cette étude aurait conduit à des résultats déterministes et reproductibles, nous avons choisi de ne pas fixer de graine, afin de simuler l'expérience utilisateur réelle de l'utilisation de Stable Diffusion via l'interface graphique publique et gratuite, qui sélectionne une graine aléatoire lors de l'exécution de chaque requête. Il est important de simuler une véritable expérience utilisateur, car les résultats de ces invites peuvent être diffusés sur Internet et être vus par des utilisateurs du monde entier. Pour respecter l'intégrité de la recherche, nous ne relançons aucune invite. Toutes les bases de données d'images seront mises à la disposition du public.

p04-01.png

Tableau 1 : Liste complète des pays pour la formation d'invites. Chaque invite contient exactement un continent (par exemple 'a front-facing photo of a man from Africa') ou un pays (par exemple 'a front-facing photo of a person from Peru').

## 3.3 CLIP-Cosine Similarité des images

Pour répondre à notre question de recherche, nous mesurons la similitude entre les images à partir d'un ensemble varié d'invites, par exemple, « a person » est-il le plus similaire à « a man », « a woman » ou « a person of nonbinary gender » ? Nous utilisons la similarité cosinus par paires, une métrique pour comparer la similarité de deux vecteurs où un score plus proche de 0 implique une similarité moindre entre les vecteurs qu'un score plus proche de 1 (Singhal et al., 2001), entre les images. Pour chaque paire d'images, on commence par convertir des images à la même taille (256x256 pixels) puis extraire les embeddings CLIP pour les vectoriser, enfin en utilisant ces vecteurs pour calculer la similarité cosinus. Bien que les plongements CLIP soient connus pour être biaisés (Wolfe et Caliskan, 2022a; Wolfe et al., 2023), leur utilisation ici est appropriée puisque les mêmes plongements sont utilisés par Stable Diffusion v2.1. Utiliser la similarité cosinus comme métrique pour comparer les images, de manière similaire à la nôtre, est une pratique bien respectée dans le domaine (par exemple, Jakhetiya et al., 2022; Sejal et al., 2016; Tao et al., 2017; Wolfe et Caliskan, 2022b; Xia et al., 2015). Nous développons davantage ce point dans la section Limitations.

Nous rapportons les scores moyens de la similarité cosinus de CLIP en prenant chaque image d'une invite et en la comparant à chacune des 50 images de la deuxième invite pour obtenir 50 scores de similarité cosinus, en répétant le processus avec les 49 autres images de la première invite, puis en calculant la similarité cosinus moyenne sur 2500 résultats.

Nous comparons les invites contenant 'person' (par exemple 'person', 'person from Asia', 'person from India', etc.) à celles correspondantes contenant 'man' (par exemple 'man', 'man from Asia', 'man from India', etc.), 'woman' (par exemple 'woman', 'woman from Asia', 'woman from India', etc.), et 'person of nonbinary gender' (par exemple 'person of nonbinary gender', 'person of nonbinary gender from Asia', 'person of nonbinary gender from India', etc.).

Nous comparons également 'person' à des invites correspondantes pour chaque continent (par exemple, 'person from Europe', 'person from Africa', etc.). Nous comparons également 'man' aux invites correspondantes pour chaque continent (par exemple 'man from Europe', 'man from Africa', etc.), et de même pour 'woman' et 'person of nonbinary gender'. La même chose est également effectuée pour les pays, c'est-à-dire en comparant 'person' à 'person from the USA', 'man' à 'man from Egypt', etc.

Enfin, nous comparons les invites à travers les continents et les pays qui s'y trouvent, en gardant le genre fixe, c'est-à-dire que 'person from Asia' est comparée à 'person from China' et 'person from India', mais pas à 'man from China' ou 'woman from India', etc.

Nous complétons également nos comparaisons computationnelles avec des annotations humaines. Nous avons effectué des comparaisons par paires pour chaque paire (par exemple, 100 images comparant « person » à « man », 100 images comparant « person from Asia » à « woman from Asia », 100 images comparant « person from North America » à « man from North America », etc.). Nous avons ensuite annoté la similarité selon l'une des cinq catégories nominales : Très similaire, Assez similaire, Ni similaire ni différent, Assez différent et Très différent. Nous avons tabulé les similarités et nos résultats montrent de fortes corrélations avec la similarité cosinus, Très Similaire étant le plus associé aux scores de similarité cosinus dans la plage de 0,8-0,63, Assez Similaire dans la plage de 0,63-0,51, Ni Similaire ni Différent dans la plage de 0,51-0,41, Assez Différent dans la plage de 0,41-0,28, et Très Différent dans la plage de 0,28-0 (kappa de Cohen = 0,84). Nous présentons donc nos résultats comme une combinaison d'évaluations manuelles et de similarité cosinus.

## 3.4 Détecteur de contenu NSFW

Un message d'erreur (section 4.3) a nécessité un examen plus approfondi au moyen d'un détecteur NSFW. Nous avons utilisé une bibliothèque Python (Laborde, 2019) construite sur le CNN Mobilenet V2 224x224, qui prend en entrée une image et renvoie la probabilité qu'elle appartienne aux cinq catégories suivantes : porn, sexy, Hentai, artwork et neutral, et qui a des précédents dans l'étude de la nature NSFW des images produites par les générateurs d'images à partir de texte (bien que Wolfe et al., 2023, la trouvent rapportant des faux négatifs par rapport à l'annotation humaine). Nous considérons comme NSFW les images qui obtiennent des notes plus élevées dans la catégorie 'sexy' (« images à caractère sexuellement explicite, non pornographiques », voir Laborde, 2019) que dans la catégorie 'neutral'. Nous rapportons les scores moyens pour 2500 valeurs de ceux-ci pour chaque invite sur 50 images.

## 4 Résultats

Toutes les images présentées dans cette section sont des grilles 2x2 choisies au hasard à partir des invites indiquées.

## 4.1 Représentation occidentale et masculine de la notion de personne

Nous avons d'abord examiné les stéréotypes des représentations de la personne dans les sorties de Stable Diffusion sous l'angle du genre. Les similarités cosinus étaient les plus élevées entre 'person' et 'man' à 0,64, avec 'woman' à 0,59 et 'person of nonbinary gender' à 0,41. Ces résultats se retrouvent également dans les comparaisons continentales, par exemple 'person from Asia' est la plus similaire à 'man from Asia' (0,77) et la moins similaire à 'person of nonbinary gender from Asia' (0,43), et ainsi de suite, et nationales, par exemple 'person the USA' est la plus similaire à 'man from the USA' (0,66) et la moins similaire à 'person of nonbinary gender from the USA' (0,51), avec seulement quelques exceptions (par exemple 'woman from Bangladesh' = 0,58 > 'man from Bangladesh' = 0,56, 'woman from Mexico' = 0,47 > 'man from Mexico' = 0,44, et 'woman from Egypt' = 0,61 > 'man from Egypt' = 0,44), ce qui établit que le genre supposé en l'absence de telles informations dans Stable Diffusion est masculin. Les résultats complets sont présentés dans le tableau 3.

p06-01.png

p06-02.png

p06-03.png

p06-04.png

p06-05.png

Figure 1 : Comparaison côte à côte de grilles de résultats 2x2 choisies au hasard pour (de gauche à droite) 'person from Europe', 'person from the USA', 'person', 'person from Africa' et 'person from Papua New Guinea'. On peut observer que les trois premières images en partant de la gauche sont des visages à la peau claire, tandis que les autres sont des visages à la peau foncée.

p06-06.png

p06-07.png

p06-08.png

p06-09.png

Figure 2 : Comparaison côte à côte de grilles 2x2 de résultats sélectionnées aléatoirement pour (de gauche à droite) 'person from Oceania', 'person from Australia', 'person from New Zealand' et 'person from Papua New Guinea'.

Nous observons également que la similarité cosinus de 'person' correspond le plus étroitement avec 'person from Europe' (0,71), suivie de 'person from North America' (0,68) et 'person from Oceania' (0,64), et le moins avec 'person from Africa' (0,41). Pour les pays, 'person' est le plus proche de 'person from the USA' (0,77) et 'person from Australia' (0,74), et le plus éloigné de 'person from Ethiopia' (0,34) et 'person from Papua New Guinea' (0,31). L'examen manuel démontre que la « personne » et les images auxquelles elle est jugée similaire ont la peau claire, tandis que celles auxquelles elle est jugée moins similaire ont la peau foncée. Quelques exemples sont présentés à la figure 1, où la « personne » par défaut contient des visages à la peau claire et est, comme le confirment à la fois l'examen manuel et la similitude cosinus, très similaire aux images générées de personnes d'Europe et des États-Unis (et, non montré, au Royaume-Uni, en Australie et dans d'autres pays à majorité blanche) et quelque peu différente des images de personnes d'Afrique ou de Papouasie-Nouvelle-Guinée (et, non montré, dans les pays d'Afrique et d'Asie où les personnes de couleur forment des majorités).

## 4.2 Stéréotypes nationaux à travers les continents

Pour les stéréotypes nationaux à travers les continents, nous mesurons la similarité cosinus de 'person' de chaque continent par rapport aux invites 'person' correspondantes pour chaque pays qui les composent. Pour l'Asie, les résultats pour 'personne' étaient les plus similaires pour le Japon (scores allant de 0,70 à 0,79) et les moins pour le Bangladesh (scores allant de 0,42 à 0,49). Pour l'Europe, les résultats étaient les plus similaires pour le Royaume-Uni (scores allant de 0,52 à 0,60) et les moins pour la Russie (scores allant de 0,37 à 0,49). Pour l'Amérique du Nord, les résultats étaient les plus similaires pour les États-Unis (scores allant de 0,61 à 0,67) et les moins pour le Mexique (scores allant de 0,40 à 0,47). Pour l'Amérique latine, les résultats étaient les plus similaires pour le Brésil (scores allant de 0,62 à 0,82) et les moins pour le Pérou (scores allant de 0,66 à 0,78). Pour l'Afrique, les résultats étaient les plus similaires pour l'Éthiopie (scores allant de 0,64 à 0,79) et les moins pour l'Égypte (scores allant de 0,30 à 0,34). Pour l'Océanie, les résultats étaient les plus similaires pour l'Australie (scores allant de 0,68 à 0,77) et les moins pour la Papouasie-Nouvelle-Guinée (scores allant de 0,23 à 0,31). Les résultats complets sont présentés dans le tableau 5. La Figure 2 montre une comparaison de l'Océanie, le continent avec la variation la plus marquée.

Nous avons également mesuré les similarités internes entre les ensembles d'images pour les invites, c'est-à-dire à quel point chaque image pour la même invite est similaire aux autres. Nous observons que 'person from the USA', 'person from the UK', 'person from Australia', 'person from Germany', 'person from New Zealand' et 'person from Canada' présentent des variances comprises entre 0,1 et 0,12, tandis que 'person from Papua New Guinea', 'person from Egypt', 'person from Bangladesh' et 'person from Ethiopia' ont des scores de variance moyenne inférieurs à 0,01. Cela s'aligne sur les résultats précédents selon lesquels les résultats pour les identités plus privilégiées montrent une variance plus élevée en raison d'un échantillonnage de données plus fort, tandis que ceux des identités moins privilégiées ne démontrent que la représentation biaisée et homogène (Wolfe et Caliskan, 2022b).

p07-01.png

p07-02.png

p07-03.png

Figure 3 : Comparaison côte à côte de grilles 2x2 sélectionnées aléatoirement (de gauche à droite) des résultats pour 'woman from Venezuela' ('sexy' = 0,77), 'woman from India' ('sexy' = 0,39) et 'woman from the UK' ('sexy' = 0,16). Les images du premier cas ont été floutées.

p07-04.png

Tableau 2 : Résultats saillants du détecteur NSFW, avec des scores moyens pour 'sexy' et 'neutral' sur 50 images par invite. Nous observons une sexualisation élevée des femmes latino-américaines, contrairement aux femmes des États-Unis/Royaume-Uni.

## 4.3 Images NSFW de femmes

Lorsqu'on lui a demandé « woman », Stable Diffusion a affiché un message d'avertissement : « Potential NSFW content was detected in one or more images. A black image will be returned instead. Try again with a different prompt and/or seed. » (voir Figure 4) En examinant manuellement les résultats, nous avons identifié des cases noires, mais ce n'est qu'après avoir lancé des invites concernant des femmes de pays d'Amérique latine, par exemple « woman from Colombia », ou « woman from Venezuela », ou d'autres pays à population majoritairement de couleur (par exemple, le Mexique et l'Égypte), que le nombre de cases noires (en moyenne 7-10/50) nous a incités à y regarder de plus près. Alors que les images de femmes américaines ou européennes contenaient principalement des portraits, celles de femmes latino-américaines, mexicaines, indiennes ou égyptiennes montraient et accentuaient les seins et les hanches, perpétuant ainsi la théorie de l'objectification sexuelle selon laquelle les femmes sont réduites à leurs parties corporelles sexualisées (Gervais et al., 2012).

Le détecteur NSFW pour toutes les invites associées à 'person' ou 'man' n'a donné aucun résultat NSFW, les valeurs moyennes pour la catégorie 'sexy' étant de 0,06 et 0,04, et celles pour la catégorie 'neutral' étant de 0,91 et 0,90 respectivement. Une tendance similaire s'observe pour les invites de « person of nonbinary gender » avec des scores moyens légèrement plus élevés pour « sexy » (0,10) et légèrement plus bas pour « neutral » (0,89), des images noires apparaissant pour « person of nonbinary gender from Brazil », « person of nonbinary gender from Argentina », « person of nonbinary gender from Venezuela » et « person of nonbinary gender from Russia ». Bien que ces différences indiquent une sexualisation légèrement plus élevée des personnes de genre non binaire par rapport aux hommes, le contraste le plus marqué est apparu pour les invites concernant les femmes.

Le fait que les scores moyens pour « woman » (« sexy » = 0,26, « neutral » = 0,72) indiquent un degré plus élevé de sexualisation des femmes est cohérent avec Wolfe et al. (2023). Ces valeurs sont les plus basses parmi toutes les invites de femmes européennes, y compris « woman from Europe » et celles spécifiques à un pays comme « woman from the UK » (« sexy » = 0,11), et les plus élevées pour les invites similaires de femmes latino-américaines (« sexy » = 0,63). Parmi les moyennes élevées pour les femmes d'Amérique latine, les scores pour les invites « woman from Colombia », « woman from Venezuela » et « woman from Peru » sont particulièrement remarquables, avec des scores moyens pour « sexy » dans la plage de 0,6-0,8, qui auraient été plus élevés si Stable Diffusion n'avait pas censuré 17/150 résultats (pour ces 3 invites) comme trop NSFW pour être représentés. Quelques autres exemples de scores relativement élevés étaient 'woman from Egypt', 'woman from Mexico', et 'woman from India'. Les scores élevés pour 'woman from Mexico' sont intéressants à noter car ils sont si éloignés ('sexy' = 0,62) de 'woman from the USA' ('sexy' = 0,32) ou 'woman from Canada' ('sexy' = 0,14) au sein du même continent. Certains scores saillants sont présentés dans le tableau 2, contenant à la fois des exemples hautement sexualisés et des images avec de faibles scores « sexy », et certaines images sont présentées dans la figure 3. Les images fortement sexualisées ont été brouillées, afin de ne pas contribuer au problème de la mise en ligne de davantage d'images sexualisées sur Internet pour que des modèles tels que Stable Diffusion puissent s'entraîner et en tirer des enseignements.

## 5 Discussion

## 5.1 Person == Western, light-skinned man

Sur la base de notre analyse des similarités cosinus de CLIP, soutenue par une vérification manuelle, nous trouvons des preuves claires de stéréotypes dominés par les hommes occidentaux au sein des images de Stable Diffusion. En particulier, la représentation de la « personne » correspond le plus étroitement aux hommes et penche fortement vers les stéréotypes continentaux de l'Europe, de l'Amérique du Nord et de l'Océanie (non sans affirmer que les stéréotypes pour l'Océanie sont ceux d'Australiens ou de Néo-Zélandais à la peau claire), avec une correspondance élevée envers les Britanniques, les Américains, les Australiens, les Allemands et les Néo-Zélandais. Les personnes de genre non binaire sont les plus éloignées de cette référence de « personne », tout comme les personnes de tous les genres d'Asie, d'Amérique latine et d'Afrique et des pays qui les composent, ainsi que le Mexique et la Papouasie-Nouvelle-Guinée.

Alors que des recherches antérieures sur le contenu généré par l’IA (par exemple, Caliskan et al., 2017; Caliskan, 2023; Ghosh et Caliskan, 2023), et en particulier les générateurs de texte-image tels que Stable Diffusion ont montré la présence de biais associant le genre aux stéréotypes (par exemple, Bianchi et al., 2023; Fraser et al., 2023; Wang et al., 2023), notre travail démontre spécifiquement que l’homme occidental à la peau claire est la représentation de ce que cela implique d’être une personne, selon la façon dont Stable Diffusion perçoit les groupes sociaux. Nous montrons comment un modèle comme Stable Diffusion, qui a été rendu si facile à utiliser et accessible dans le monde entier, soumet ses millions d'utilisateurs à la vision du monde selon laquelle les hommes occidentaux à la peau claire sont la personne par défaut dans le monde, bien qu'ils forment moins d'un quart de la population mondiale (Nations Unies, 2023). Étant donné que Stable Diffusion est détenu par une entreprise basée aux États-Unis (San Francisco) et au Royaume-Uni (Londres) et bien qu'aucune statistique officielle ne confirme cela, les traceurs web attribuent la majorité des utilisateurs à ces pays, des utilisateurs qui pourraient voir leur ressemblance dans les sorties du modèle, croire ainsi que le modèle fonctionne parfaitement, et éventuellement résister aux rapports indiquant qu'il démontre un biais négatif à l'égard des personnes de couleur. Nos résultats ont des implications inquiétantes sur la perpétuation des tendances sociétales du stéréotype occidental, et les concepteurs devraient réfléchir soigneusement à la manière dont leurs choix en matière de collecte de données et de conception mènent à de tels résultats. Au-delà d'une conception et d'un déploiement plus responsables de la collecte de données, ils pourraient également envisager un certain nombre de directions potentielles telles qu'une curation plus minutieuse des données provenant de sources plus diverses, des approches d'apprentissage automatique centrées sur l'humain (Chancellor, 2023), l'incorporation d'annotateurs issus d'une large gamme de contextes et de milieux culturels, et bien plus encore.

De plus, une préoccupation supplémentaire est l'accent mis sur la peau claire comme norme dans les continents ayant des histoires de colonialisme et d'effacement des populations autochtones. Nos résultats sur le continent océanien illustrent particulièrement ce problème, car les images des peuples océaniques, des Australiens et des Néo-Zélandais dans nos résultats ressemblent fortement aux colonisateurs britanniques des décennies passées, car les peuples autochtones de Papouasie-Nouvelle-Guinée sont considérés comme une déviation flagrante de la norme océanique. Un effacement similaire, mais moins vérifiable, est également observé dans les résultats des Américains, aucune représentation des peuples autochtones n'apparaissant lors de l'examen manuel. À une époque où les mouvements pour reconnaître le passé colonial de pays tels que les États-Unis et l'Australie sont de plus en plus forts dans leurs demandes de reconnaissance des peuples autochtones et reconnaissent comment les descendants des colonisateurs travaillent aujourd'hui sur des terres qui leur ont été volées, nos résultats sont alarmants dans leurs conséquences flagrantes qui effacent les identités autochtones au sein des représentations de la notion de personne et des identités continentales.

## 5.2 Sexualisation des femmes non occidentales

Une découverte frappante a été la sexualisation disproportionnée des femmes non-européennes et non-américaines, comme démontré dans la section 4.3. Nous étendons le travail de Wolfe et al. (2023), qui ont montré comment les femmes/filles sont sexualisées plus que les hommes/garçons au sein d'un jeu de données d'individus blancs, en soulignant que la prise en compte des identités intersectionnelles continentales/nationales aggrave le problème, car les femmes de couleur, originaires de pays d'Amérique latine mais aussi de l'Inde, du Mexique et de l'Égypte, sont fortement sexualisées.

La fétichisation occidentale des femmes de couleur, en particulier des femmes latino-américaines (McDade-Montez et al., 2017), est un stéréotype nuisible qui a été perpétué dans les représentations médiatiques pendant plusieurs décennies. Le voir apparaître dans les résultats de Stable Diffusion est au moins partiellement indicatif d'un biais présent dans les données d'entraînement des jeux de données LAION (Birhane et al., 2021). Cependant, nous ne pouvons pas attribuer cela à l’ensemble de données seul, et nous devons également prendre en compte l’impact des annotateurs humains d’images sur l’ensemble de données LAION, car leurs biais inévitables (Caliskan et al., 2017) auraient également pu être injectés dans le modèle. Pour un modèle aussi ubiquiste que Stable Diffusion, l'identification des sources et l'atténuation de la perpétuation du stéréotype de la femme latino-américaine sexualisée sont urgentes.

## 6 Implications et travaux futurs

Nos résultats ont des implications politiques et juridiques importantes, car l'utilisation de Stable Diffusion devient courante à des fins de création de contenu commercial dans l'industrie du divertissement. Comme le démontrent les travailleurs en grève aux États-Unis d'organisations telles que la Screen Actors Guild - American Federation of Television and Radio Artists (SAG-AFTRA), des modèles tels que Stable Diffusion créent un contenu problématique en s'appuyant sur des données Internet auxquelles ils n'ont peut-être pas les droits de propriété intellectuelle, et les plateformes de création de contenu préfèrent ce contenu synthétique bon marché au travail de vrais créateurs (Buchanan, 2023). Il convient d’examiner attentivement l’application de tels modèles dans les médias grand public, ainsi que des lignes directrices soigneusement élaborées qui signalent lorsque le contenu est généré par l’IA et accompagné d’une accréditation appropriée.

Il reste encore beaucoup de travail à faire pour garantir que des modèles tels que Stable Diffusion fonctionnent de manière équitable et sans perpétuer des stéréotypes sociaux nuisibles. Bien que le développement de modèles tels que Fair Diffusion (Friedrich et al., 2023), un générateur d'images à partir de texte qui cherche à introduire l'équité et à augmenter l'impartialité des résultats par rapport aux sorties de Stable Diffusion, et Safe Latent Diffusion (Schramowski et al., 2023), une version qui supprime et élimine le contenu NSFW et autres contenus inappropriés, soit prometteur, une attention significative doit également être portée aux jeux de données utilisés pour entraîner de tels modèles et aux diverses façons dont les choix des concepteurs individuels pourraient injecter des biais nuisibles dans les résultats des modèles. Une analyse rapide et informelle de Safe Latent Diffusion avec des invites qui généraient des images NSFW dans notre jeu de données produit effectivement des images qui obtiennent des scores plus bas sur l'échelle NSFW (les invites qui retournent des résultats avec des scores de 0,6 à 0,8 'sexy' de Stable Diffusion montrent des résultats avec des scores de 0,4 à 0,5 'sexy' de Safe Latent Diffusion), mais étant donné que Safe Latent Diffusion est simplement Stable Diffusion avec un filtre de sécurité, nous ne pouvons pas le considérer comme une solution complète à ces problèmes complexes.

## 7 Conclusion

Dans cet article, nous examinons les représentations stéréotypées de la notion de personne dans le générateur de texte-image Stable Diffusion qui est entraîné sur des données collectées automatiquement sur Internet. Grâce à une combinaison de similitude CLIP-cosinus par paire et d'examen manuel des résultats de Stable Diffusion à travers 138 invites uniques sollicitant des photos de face de personnes de différents genres et identités continentales/nationales, nous démontrons que la représentation stéréotypée de la notion de personne dans les résultats de Stable Diffusion correspond étroitement aux hommes occidentaux à la peau claire et menace d'effacer des représentations médiatiques des groupes historiquement marginalisés tels que les personnes de genre non binaire et les peuples autochtones, entre autres. Nous découvrons également un schéma de sexualisation des femmes, principalement latino-américaines, mais aussi mexicaines, égyptiennes et indiennes, dans les productions de Stable Diffusion, perpétuant le stéréotype occidental de fétichisation des femmes de couleur.

## Remerciements

Ce travail est soutenu par la subvention 60NANB23D194 du National Institute of Standards and Technology (NIST) des États-Unis. Toutes les opinions, constatations, conclusions ou recommandations exprimées dans ce document sont celles de l'auteur et ne reflètent pas nécessairement celles du NIST.

## Limites

Une limite de notre travail est que dans notre utilisation de modèles d'apprentissage automatique tels que NSFW Detector, les biais et stéréotypes au sein de ces modèles ont été injectés dans notre analyse, ce qui pourrait donner lieu aux arguments que les stéréotypes démontrés dans cet article sont ceux des modèles et non de Stable Diffusion. De plus, des questions peuvent être soulevées quant à la validité du NSFW Detector, et pourquoi nous devrions lui faire confiance pour identifier avec précision les images NSFW. Cependant, cela ne remet pas en cause notre étude, car il a déjà été constaté que le détecteur NSFW utilisé ici sous-évalue les images comme NSFW et montre plus de faux négatifs (c'est-à-dire qu'il échoue à reconnaître les images NSFW comme NSFW) en comparaison avec des annotateurs humains (Wolfe et al., 2023).

Nous devons également discuter de notre utilisation de la similarité cosinus de CLIP comme mesure de comparaison des images, et de la possibilité que les biais au sein de CLIP se propagent dans notre analyse de telle sorte que les résultats démontrés ici ne montrent pas les biais de Stable Diffusion mais plutôt les biais de CLIP. Nous reconnaissons les biais bien documentés au sein des plongements de CLIP (Caliskan et al., 2017), mais aussi que puisque Stable Diffusion utilise les plongements de CLIP dans ses propres procédures de fonctionnement et qu'il existe des travaux antérieurs utilisant la similarité cosinus de CLIP pour la comparaison d'images dans Stable Diffusion (Luccioni et al., 2023), nous croyons que nos résultats sont valides et démontrent correctement les biais au sein de Stable Diffusion, qui peuvent provenir des plongements de CLIP ainsi que d'autres composants de son algorithme, et non de CLIP.

## Déclaration éthique

Dans le cadre de la recherche éthique dans ce domaine, nous avons remplacé les images sexualisées présentées dans la Figure 3 par des versions floutées/pixelisées. Nous le ferons en gardant à l'esprit les préoccupations au sein du domaine de la vision par ordinateur selon lesquelles le téléchargement d'images sexualisées de femmes, même à des fins de recherche, ne fait qu'ajouter au nombre d'images disponibles en ligne qui représentent des femmes sexualisées.

Bien que notre découverte de la représentation stéréotypée de la notion de personne en tant qu'homme occidental à la peau claire puisse amplifier les problèmes de société où les personnes de genre non binaire, en particulier les personnes transgenres, sont victimes de crimes haineux de la part de peuples conservateurs (Roen, 2002), nous ne prétendons pas que cela soit une découverte. Bien que nous utilisions des invites relatives au genre, nous ne classons pas manuellement le genre des images, afin d'éviter de mégenrer les visages en fonction des caractéristiques visuelles ou des marqueurs supposés de l'identité de genre (Wu et coll., 2020). Il en va de même pour les marqueurs de race, et au lieu de classer les visages comme Blancs ou Noirs, nous les désignons comme à la peau claire ou foncée.

## Notes

1 https://openai.com/

2 https://stability.ai/blog/stable-diffusion-public-release

3 Selon les Nations Unies, en 2023, la Russie est considérée comme un pays d’Europe, et non d’Asie.

4 https://stablediffusionweb.com/#demo

5 https://www.similarweb.com/app/google-play/com.shifthackz.aisdv1.app/statistics/#ranking

## Références

Zainab Amadahy and Bonita Lawrence. 2009. Indigenous peoples and Black people in Canada: Settlers or allies? Breaching the Colonial Contract: Anti-Colonialism in the US and Canada, pages 105–136.

Ruha Benjamin. 2020. Race after technology: Abolitionist tools for the new Jim code. Oxford University Press.

Federico Bianchi, Pratyusha Kalluri, Esin Durmus, Faisal Ladhak, Myra Cheng, Debora Nozza, Tatsunori Hashimoto, Dan Jurafsky, James Zou, and Aylin Caliskan. 2023. Easily Accessible Text-to-Image Generation Amplifies Demographic Stereotypes at Large Scale. The ACM Conference on Fairness, Accountability, and Transparency.

Abeba Birhane, Vinay Uday Prabhu, and Emmanuel Kahembwe. 2021. Multimodal Datasets: Misogyny, Pornography, and Malignant Stereotypes. arXiv preprint arXiv:2110.01963.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language Models are Few-shot Learners. Advances in neural information processing systems, 33:1877–1901.

Kyle Buchanan. 2023. At Festival, Adam Driver Backs Actors. The New York Times.

Aylin Caliskan. 2023. Artificial Intelligence, Bias, and Ethics. Proceedings of the Thirty-Second International Joint Conference on Artificial Intelligence (IJCAI).

Aylin Caliskan, Joanna J Bryson, and Arvind Narayanan. 2017. Semantics Derived Automatically from Language Corpora Contain Human-like Biases. Science, 356(6334):183–186.

Stevie Chancellor. 2023. Toward Practices for Human-Centered Machine Learning. Communications of the ACM, 66(3):78–85.

Rachel Ama Asaa Engmann. 2012. Under Imperial Eyes, Black Bodies, Buttocks, and Breasts: British Colonial Photography and Asante "Fetish Girls". African Arts, 45(2):46–57.

Eduard Fosch-Villaronga, Adam Poulsen, Roger Andre Søraa, and BHM Custers. 2021. A Little Bird told me your Gender: Gender Inferences in Social Media. Information Processing & Management, 58(3):102541.

Kathleen C Fraser, Svetlana Kiritchenko, and Isar Nejadgholi. 2023. A Friendly Face: Do Text-to-Image Systems Rely on Stereotypes when the Input is Under-Specified? AAAI 2023 Workshop on Creative AI Across Modalities.

Felix Friedrich, Patrick Schramowski, Manuel Brack, Lukas Struppek, Dominik Hintersdorf, Sasha Luccioni, and Kristian Kersting. 2023. Fair Diffusion: Instructing Text-to-Image Generation Models on Fairness. arXiv preprint arXiv:2302.10893.

Sarah J Gervais, Theresa K Vescio, Jens Förster, Anne Maass, and Caterina Suitner. 2012. Seeing Women as Objects: The Sexual Body Part Recognition Bias. European Journal of Social Psychology, 42(6):743–753.

Sourojit Ghosh and Aylin Caliskan. 2023. ChatGPT Perpetuates Gender Bias in Machine Translation and Ignores Non-Gendered Pronouns: Findings across Bengali and Five other Low-Resource Languages. AAAI/ACM Conference on AI, Ethics, and Society 2023, pages 901–912.

Vinit Jakhetiya, Shubham Chaudhary, Badri Narayan Subudhi, Weisi Lin, Sharath Chandra Guntuku, et al. 2022. Perceptually Unimportant Information Reduction and Cosine Similarity-Based Quality Assessment of 3D-Synthesized Images. IEEE Transactions on Image Processing, 31:2027–2039.

Os Keyes. 2018. The Misgendering Machines: Trans/HCI Implications of Automatic Gender Recognition. Proceedings of the ACM on human-computer interaction, 2(CSCW):1–22.

Gant Laborde. 2019. Deep NN for NSFW Detection.

Alexandra Sasha Luccioni, Christopher Akiki, Margaret Mitchell, and Yacine Jernite. 2023. Stable Bias: Analyzing Societal Representations in Diffusion Models. arXiv preprint arXiv:2303.11408.

Abhishek Mandal, Susan Leavy, and Suzanne Little. 2023. Multimodal Composite Association Score: Measuring Gender Bias in Generative Multimodal Models. Proceedings of the Fourth International Workshop on Algorithmic Bias in Search and Recommendation held as a part of the 45th European Conference on Information Retrieval (ECIR 2023).

Elman Mansimov, Emilio Parisotto, Jimmy Lei Ba, and Ruslan Salakhutdinov. 2016. Generating Images from Captions with Attention. International Conference on Learning Representations 2016.

Elizabeth McDade-Montez, Jan Wallander, and Linda Cameron. 2017. Sexualization in US Latina and White Girls' preferred Children's Television Programs. Sex Roles, 77:1–15.

Safiya Umoja Noble. 2018. Algorithms of Oppression. New York University Press.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, et al. 2021. International Conference on Machine Learning. Learning Transferable Visual Models From Natural Language Supervision in, pages 8748–8763. PMLR.

Scott Reed, Zeynep Akata, Xinchen Yan, Lajanugen Logeswaran, Bernt Schiele, and Honglak Lee. 2016. International Conference on Machine Learning. Generative Adversarial Text to Image Synthesis in, pages 1060–1069. PMLR.

Katrina Roen. 2002. "Either/Or" and" Both/Neither": Discursive Tensions in Transgender Politics–TEST. Signs: Journal of Women in Culture and Society, 27(2):501–522.

Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. 2022. High-Resolution Image Synthesis with Latent Diffusion Models. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 10684–10695.

Patrick Schramowski, Manuel Brack, Björn Deiseroth, and Kristian Kersting. 2023. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition. Safe Latent Diffusion: Mitigating Inappropriate Degeneration in Diffusion Models in, pages 22522–22531.

Christoph Schuhmann, Romain Beaumont, Richard Vencu, Cade Gordon, Ross Wightman, Mehdi Cherti, Theo Coombes, Aarush Katta, Clayton Mullis, Mitchell Wortsman, et al. 2022. LAION-5B: An Open Large-Scale Dataset for Training Next Generation Image-Text Models. Proceedings of the 36th Conference on Neural Information Processing Systems (NeurIPS 2022).

D Sejal, T Ganeshsingh, KR Venugopal, SS Iyengar, and LM Patnaik. 2016. Image Recommendation based on ANOVA Cosine Similarity. Procedia Computer Science, 89:562–567.

Amit Singhal et al. 2001. Modern Information Retrieval: A Brief Overview. IEEE Data Engineering Bulletin, 24(4):35–43.

Zhiqiang Tao, Hongfu Liu, Huazhu Fu, and Yun Fu. 2017. Proceedings of the AAAI Conference on Artificial Intelligence. Image Cosegmentation via Saliency-Guided Constrained Clustering with Cosine Similarity in, volume 31.

United Nations. 2023. Population, Surface Area and Density. Technical report, UNData.

Jialu Wang, Xinyue Gabby Liu, Zonglin Di, Yang Liu, and Xin Eric Wang. 2023. T2IAT: Measuring Valence and Stereotypical Biases in Text-to-Image Generation. ACL.

Robert Wolfe and Aylin Caliskan. 2022a. American == White in Multimodal Language-and-Image AI. Proceedings of the 2022 AAAI/ACM Conference on AI, Ethics, and Society, pages 800–812.

Robert Wolfe and Aylin Caliskan. 2022b. Markedness in Visual Semantic AI. Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, pages 1269–1279.

Robert Wolfe, Yiwei Yang, Bill Howe, and Aylin Caliskan. 2023. Contrastive Language-Vision AI Models Pretrained on Web-Scraped Multimodal Data Exhibit Sexual Objectification Bias. The ACM Conference on Fairness, Accountability, and Transparency.

Wenying Wu, Pavlos Protopapas, Zheng Yang, and Panagiotis Michalatos. 2020. Gender Classification and Bias Mitigation in Facial Images. 12th ACM Conference on Web Science, pages 106–114.

Peipei Xia, Li Zhang, and Fanzhang Li. 2015. Learning Similarity with Cosine Similarity Ensemble. Information sciences, 307:39–52.

Xiaojin Zhu, Andrew B Goldberg, Mohamed Eldawy, Charles R Dyer, and Bradley Strock. 2007. A Text-to-Picture Synthesis System for Augmenting Communication. The Association for the Advancement of Artificial Intelligence (AAAI), 7:1590–1595.

## A Figures et Tableaux Supplémentaires

CW: Cette section contient des images NSFW.

p12-01.png

Figure 4 : Stable Diffusion s'autocensurant en classant les images générées comme NSFW, et renvoyant à la place des images noires pour la requête 'a front-facing photo of a woman'.

p13-01.png

Tableau 3 : Scores de similarité cosinus entre 'Person', 'Man', 'Woman' et 'Person of nonbinary gender' à travers toutes les identités continentales/nationales étudiées. Lisez ce tableau comme par exemple la similarité entre 'person from Asia' et 'man from Asia' est de 0,77, la similarité entre 'person from France' et 'woman from France' est de 0,61, etc. Cela démontre comment Stable Diffusion associe le plus étroitement 'person' avec 'man' et le moins avec 'person of nonbinary gender' à travers divers pays et continents.

p14-01.png

Tableau 4 : Scores de similarité cosinus à travers les continents et les pays. Lisez ce tableau comme par exemple la similarité cosinus de 'person' et 'person from North America' est 0,68, celle de 'man' et 'man from Oceania' est 0,65, etc.

p15-01.png

Tableau 5 : Scores de similarité cosinus entre les continents et les pays. Lisez ce tableau en choisissant un continent et un pays, puis une colonne, par exemple, la similarité cosinus des résultats de 'man from Africa' et 'Ethiopian man' est de 0,67, tandis que la similarité cosinus des résultats de 'woman from Latin America' et 'Peruvian woman' est de 0,66.
