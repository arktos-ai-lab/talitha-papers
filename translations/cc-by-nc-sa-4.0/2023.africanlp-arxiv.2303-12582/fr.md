> Machine translation (fr) of "AfroDigits: A Community-Driven Spoken Digit Dataset for African Languages" by Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, Omar Sanseviero, https://arxiv.org/abs/2303.12582, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRODIGITS : UN JEU DE DONNÉES DE CHIFFRES PARLÉS PILOTÉ PAR LA COMMUNAUTÉ POUR LES LANGUES AFRICAINES

Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, Omar Sanseviero

**Affiliations**  
Chris Chinenye Emezue1 ∗, Sanchit Gandhi1, Lewis Tunstall1, Abubakar Abid1, Josh Meyer2,  
Quentin Lhoest1, Pete Allen1, Patrick von Platen1, Douwe Kiela1, Yacine Jernite1,  
Julien Chaumond1, Merve Noyan1, Omar Sanseviero1  
1Hugging Face,2 Coqui

## RÉSUMÉ

L'avancement des technologies de la parole a été remarquable, pourtant son intégration avec les langues africaines reste limitée en raison de la rareté des corpus de parole africains. Pour répondre à ce problème, nous présentons AfroDigits, un ensemble de données minimaliste et communautaire de chiffres parlés pour les langues africaines, couvrant actuellement 38 langues africaines. Afin de démontrer les applications pratiques d'AfroDigits, nous menons des expériences de classification de chiffres audio sur six langues africaines [Igbo (ibo), Yoruba (yor), Rundi (run), Oshiwambo (kua), Shona (sna) et Oromo (gax)] en utilisant les modèles Wav2Vec2.0-Large et XLS-R. Nos expériences révèlent une information utile sur l'effet du mélange des corpus de parole africains lors de l'ajustement fin. AfroDigits est le premier ensemble de données de chiffres audio publié pour les langues africaines et nous pensons qu'il ouvrira, entre autres, la voie à des applications vocales centrées sur l'Afrique, telles que la reconnaissance des numéros de téléphone et des numéros de rue. Nous publions l'ensemble de données et la plate-forme publiquement à https://huggingface.co/datasets/chrisjay/crowd-speech-africa et https://huggingface.co/spaces/chrisjay/afro-speech respectivement.

## 1 INTRODUCTION

Les jeux de données sont essentiels pour l'avancement de réseaux de neurones artificiels profonds robustes et bénéfiques dans les technologies de traitement automatique des langues (TAL) Bender et al. (2021) ; Nekoto et al. (2020). L'ensemble de données ImageNet (Deng et al., 2009) est un exemple primordial puisqu'il a révélé le pouvoir des réseaux de neurones profonds dans la reconnaissance d'images (Krizhevsky et al., 2012 ; Russakovsky et al., 2015). Autrement dit, plus il y a d'ensembles de données pour une tâche donnée d'apprentissage profond, mieux c'est (en termes de robustesse, d'équité et de diversité) que le modèle peut devenir.

Les modèles d'apprentissage profond de bout en bout ont fait progresser l'état de l'art dans les tâches de traitement de la parole comme la reconnaissance automatique de la parole (ASR) (Baevski et al., 2020; Babu et al., 2021; Radford et al., 2022), et la synthèse vocale de texte (TTS). Cependant, en raison de la rareté des données, les technologies de reconnaissance vocale existantes ne prennent pas en charge les langues africaines (Muhire, 2020; Dossou & Emezue, 2021; Afonja et al., 2021b;a). Nous croyons que notre voix définit qui nous sommes et donc lorsque les langues sont omises des technologies de la parole, les identités et les cultures des locuteurs sont progressivement obscurcies. Le projet AfroDigits a été créé pour combler ce vide des corpus de parole africains en utilisant une approche participative communautaire (Nekoto et al., 2020) pour construire AfroDigits – un jeu de données de chiffres parlés pour toutes les langues africaines. Cet ensemble de données présente un certain nombre de cas d'utilisation potentiels, allant de l'introduction facile de concepts dans le traitement de la parole à des applications réelles telles que la reconnaissance de chiffres téléphoniques parlés, de numéros de maison de rue, etc.

Le reste du document est structuré comme suit: nous motivons AfroDigits et donnons un aperçu de nos efforts de collecte de données visant à combler le fossé pour les langues dans la technologie de la parole. Ensuite, nous détaillons le projet AfroDigits dans la section 3.1, et présentons l’ensemble de données AfroDigits ainsi que certaines de ses propriétés utiles dans la section 3.2. Enfin, pour démontrer un cas d'utilisation possible de l'ensemble de données, nous effectuons des expériences de réglage fin et discutons de leurs résultats dans la section 4.

## 2 TRAVAUX CONNEXES

Nous nous concentrons sur les efforts connexes de construction de corpus de parole pour les tâches de traitement de la parole. Certains jeux de données de parole monolingue open source à grande échelle populaires, qui ont dominé la recherche en traitement de la parole, incluent LibriSpeech (Panayotov et al., 2015) (ainsi que ses variantes comme LibriCSS (Chen et al., 2020), LibriLight (Kahn et al., 2019)) et TIMIT (Garofolo, John S. et al., 1993). Cependant, ils n'ont pas de support pour les langues africaines et autres langues non-anglaises. Puis vint la vague des corpus de parole multilingues, comme Vox-Forge (vox), Babel (Gales et al., 2014), MAILABS (cai) et surtout, Common Voice de Mozilla (Ardila et al., 2019), pour permettre le support de beaucoup plus de langues. Cependant, le nombre de langues africaines supportées est encore maigre. Parmi les plus de 2000 langues africaines, seul le kinyarwanda a plus de 1000 heures d’audio sur Common Voice (Muhire, 2020). Babel, le seul projet qui contient un certain nombre de langues africaines, 1) n'est pas open source, ce qui limite son utilisation à ceux qui peuvent payer uniquement, et 2) a été démontré comme contenant des styles de conversation dépassés, ce qui rend nécessaire de compléter les modèles entraînés sur celui-ci avec des jeux de données représentant les styles modernes de communication pour les langues africaines (Dossou & Emezue, 2021).

Au fil des ans, de nombreux efforts ont émergé, en particulier pour combler le vide des corpus de parole africains (van Niekerk et al., 2017; Dossou & Emezue, 2021; Umuganda; Meyer et al., 2022; Afonja et al., 2021a; Oyewusi et al., 2022; Babirye et al., 2022). Une propriété notable de certains de ces projets a été leur utilisation d'une approche communautaire et participative pour la collecte de données. Un avantage de la collecte de données communautaires est que, tout en étant rentable, il a été démontré qu’elle assure la durabilité et l’évolutivité (Adelani et al., 2022a; Emezue & Dossou, 2020; Scao et al., 2022; Joshi et al., 2020; Bender et al., 2021; Nweya et al., 2022b; a). Ces travaux se sont principalement concentrés sur les corpus texte-parole et non sur les chiffres, ce qui distingue notre travail.

Le jeu de données FSDD (Jackson et al., 2018), qui est le plus similaire au nôtre en termes de cas d'utilisation proposé, est en anglais. Grâce à AfroDigits, nous contribuons aux efforts communautaires existants pour construire davantage de corpus de parole africains, avec un accent sur les chiffres.

## 3 AFRODIGITS

Dans cette section, nous nous penchons sur AfroDigits. Cette section commence par une description du projet, de l'interface et du processus de curation des données, et se termine par un aperçu du jeu de données AfroDigits.

## 3.1 LE PROJET

Le jeu de données présenté dans cet article est le résultat du projet AfroDigits. Le projet AfroDigits est destiné à être un outil piloté par la communauté à vie pour la collecte de données audio de chiffres. Notre motivation pour choisir le domaine des chiffres parlés réside dans notre désir de créer un jeu de données minimaliste afro-centré qui peut être facilement utilisé pour des tâches de traitement de la parole (par exemple pour créer des tutoriels, introduire des concepts ou de nouveaux modèles, entraîner et évaluer un modèle), de manière similaire à la façon dont MNIST (Lecun et al., 1998) est utilisé dans le domaine de la vision par ordinateur. Le jeu de données FSDD (Jackson et al., 2018), qui est le plus similaire au nôtre en termes de cas d'utilisation proposé, est en anglais. L'idée est qu'AfroDigits 1) inspire les chercheurs africains à apprendre le traitement de la parole tout en travaillant sur leurs langues maternelles, et 2) améliore la découvrabilité des langues africaines pour les chercheurs et praticiens non africains. Un autre avantage du domaine des chiffres est que, bien qu'il soit plus difficile de trouver des phrases (en particulier pour les langues africaines (Team et al., 2022; Adebara et al., 2022)), les chiffres numériques sont universels, ce qui rend l'enregistrement simple.

Notre premier défi a été la plate-forme à utiliser pour enregistrer les chiffres. Nous voulions une plateforme qui ne nécessitait aucune expertise technique pour son utilisation, puisque nous ciblions également les communautés rurales. À cette fin, nous avons créé la plateforme African Digits Recording sur HuggingFace Spaces. La figure 1 montre la plate-forme d'enregistrement. Pour rendre l'enregistrement divertissant, et inspiré par l'ensemble de données des nombres manuscrits du MNIST, nous avons affiché au hasard des images des nombres 0-9 pour que les participants les enregistrent. À la fin de chaque session d'enregistrement, lorsqu'ils avaient enregistré les numéros 0 à 9, les participants ont été montrés une image de félicitations GIF et encouragés à faire un autre tour. De plus, nous avons écrit des instructions très simples, affichées dans la Figure 2, en haut de la plateforme afin que les participants comprennent rapidement la tâche.

p03-01.png

Figure 1 : La plateforme d'enregistrement AfroDigits. L'image du nombre est présentée au participant, qui le prononce pendant l'enregistrement. La plateforme ne nécessite aucune connexion ou inscription, ce qui la rend très facile à utiliser.

Pour encourager la participation lors du lancement de la plateforme, nous avons créé le African Digits Recording Sprint qui a duré un mois. Grâce à la publicité généralisée, en particulier au sein des communautés, telles que Masakhane, avec des locuteurs natifs de langues africaines, nous avons assuré une participation active pendant le sprint. Nous avons également inclus des prix qui ont été attribués aux dix meilleurs contributeurs d'enregistrements. Afin d'obtenir des métadonnées significatives supplémentaires en plus de l'audio, nous avons inclus des champs facultatifs pour que les utilisateurs indiquent leur âge, leur sexe, leur accent et leur pays de résidence. De plus, nous n'avons pas exigé le nom, l'adresse ou toute autre information personnelle des participants, en suivant la pratique standard dans la collecte de données audio (Ardila et al., 2019).

p03-02.png

Figure 2: L'ensemble des instructions que le participant voit en entrant sur la plate-forme.

## 3.2 LE JEU DE DONNÉES

Le tableau 1 montre les statistiques actuelles d'AfroDigits, qui compte actuellement 2 185 échantillons audio couvrant 38 langues africaines. AfroDigits est disponible gratuitement en téléchargement. Conformément aux principes de gouvernance des données existants (Benjamin et al., 2019 ; Jernite et al., 2022), le jeu de données est à accès contrôlé, ce qui signifie qu'il faut fournir des détails tels que le nom, l'adresse électronique et l'affiliation avant d'avoir accès au jeu de données. L'ensemble du jeu de données est stocké dans un répertoire de données, qui se compose de sous-répertoires, chacun étant nommé avec des identifiants audio générés aléatoirement et contenant un fichier audio.wav et un fichier metadata.jsonl où les métadonnées (identifiant audio, nom de la langue, identifiant de la langue, chiffre, texte du chiffre, fréquence audio, âge, sexe et pays de résidence du participant) pour le fichier audio spécifique peuvent être récupérées. Tous les audios sont monocanal avec un taux d'échantillonnage de 48kHz. D'après le tableau 1, on constate que la langue Oshiwambo (kua) a le plus grand nombre d'enregistrements contribués (1 721). En utilisant les bibliothèques Datasets et Transformers de HuggingFace (Wolf et al., 2019), on peut intégrer le jeu de données directement dans leur pipeline d'entraînement.

Tableau 1 : Statistiques actuelles des données d'AfroDigits. Le tableau est trié par code ISO-639-3 de la langue par ordre alphabétique.

p04-01.png

## 4 CONFIGURATION EXPÉRIMENTALE

Pour démontrer le cas d'usage du jeu de données AfroDigits, nous menons des expériences d'ajustement fin en utilisant des modèles de parole pré-entraînés. Dans cette section, nous discutons des langues cibles de nos expériences, ainsi que des modèles utilisés.

## 4.1 LANGUES CIBLES

Pour nos expériences, nous nous sommes concentrés sur les six langues africaines ayant le plus grand nombre d'échantillons audio dans AfroDigits – igbo (ibo), yoruba (yor), rundi (run), oshiwambo (kua), shona (sna) et oromo (gax). La répartition des chiffres et du sexe pour chaque langue est indiquée aux figures 5 à 16 de la section Annexe. La figure 3 montre la répartition par sexe du nombre de clips enregistrés pour les langues cibles. Nous voyons la représentation de voix masculines et féminines en yor, ibo et kua. Avec le diagramme circulaire à droite, il y a une représentation comparativement similaire des voix masculines et féminines dans tous nos échantillons audio. Tout cela est conforme aux travaux précédents (Ardila et al., 2019; Bender et al., 2021; Adelani et al., 2021) selon lesquels le crowdsourcing communautaire favorise une large représentation des participants et améliore la diversité dans la collecte de données, rendant ainsi l’ensemble de données plus représentatif et moins biaisé par rapport à un sexe, une race ou un lieu particulier.

p05-01.png

Figure 3 : À gauche : Diagramme à barres du nombre de clips pour chacune de nos langues cibles, segmentés par sexe. À droite : Répartition par sexe des échantillons audio pour nos langues cibles.

Le tableau 2 présente des renseignements sur chacune de nos langues cibles. Le pré-entraînement de XLS-R contenait des données audio de trois des six langues cibles (à savoir yor, run et sna), tandis que Wav2Vec2-Large n'en contient aucune. Les données audio africaines utilisées dans le pré-entraînement de XLS-R proviennent principalement de Babel Gales et al. (2014), qui n'est pas un jeu de données gratuit. AfroDigits, étant open-source et gratuit pour tous, offre une contribution majeure à la création de données de parole open-source et gratuites pour les langues africaines.

Tableau 2 : Informations sur les langues utilisées dans nos expériences, et leur nombre de clips d'entraînement et d'évaluation. Pour chaque modèle pré-entraîné, nous indiquons (✓) si le modèle a été pré-entraîné sur des données audio de cette langue et (✗) sinon. mixte se réfère au paramètre où nous mélangeons toutes les données audio de toutes les langues.

p05-02.png

## 4.2 MODÈLES

Les modèles de parole pré-entraînés sont de puissants modèles basés sur de grands réseaux de neurones qui ont été entraînés sur un gigantesque corpus de parole. Ils sont entraînés pour apprendre et capturer des caractéristiques abstraites significatives à partir de la parole (Schneider et al., 2019; Hsu et al., 2021; Radford et al., 2022). Les connaissances acquises peuvent ensuite être transférées aux tâches en aval (Bengio, 2012; Wang & Zheng, 2015), et elles sont particulièrement utiles dans les contextes à faibles ressources (Zoph et al., 2016; Radford et al., 2022; Adelani et al., 2022a). Cela motive notre choix d'utiliser des modèles de parole pré-entraînés pour la tâche en aval de classification de chiffres parlés. Pour nos expériences d'ajustement fin, nous avons utilisé deux grands modèles de parole pré-entraînés : Wav2Vec2.0-Large (Baevski et al., 2020) et XLS-R (Babu et al., 2021).

Wav2Vec2.0-Large : Le modèle Wav2Vec2.0-Large a été pré-entraîné par un apprentissage auto-supervisé de représentations à partir de données audio brutes en masquant des séquences de ses représentations latentes discrétisées de la parole, de manière similaire au modèle de langage masqué (Devlin et al., 2018), et en utilisant l'apprentissage contrastif, où le latent vrai doit être distingué des faux (van den Oord et al., 2018 ; Baevski et al., 2020 ; Rivière et al., 2020 ; Schneider et al., 2019). Les auteurs notent que l’apprentissage conjoint d’unités de parole discrètes avec des représentations contextualisées aide Wav2Vec2.0 à surpasser le modèle Wav2Vec original (Schneider et al., 2019) dans les tâches de reconnaissance en aval. Le modèle Wav2Vec2.0 a été pré-entraîné sur un corpus LibriSpeech en anglais uniquement (Panayotov et al., 2015)

XLS-R : En reconnaissance automatique de la parole, des chercheurs (Rivière et al., 2020; Schultz & Waibel, 2001; Stolcke et al., 2006; Huang et al., 2013; Hsu et al., 2021) ont montré qu'il est bénéfique d'affiner des modèles pré-entraînés sur des données audio multilingues – surtout si le corpus multilingue contient certaines des langues (ou la famille de langues) de votre langue cible. Motivés par cela, nous avons décidé d'inclure ce modèle dans nos expériences. Alors que le modèle Wav2Vec2.0 a été pré-entraîné sur un corpus LibriSpeech uniquement en anglais (Panayotov et al., 2015), XLS-R – construit sur le backbone Wav2Vec2.0 – a été pré-entraîné sur un jeu de données multilingue combiné de 128 langues, dont 17 langues africaines. Le tableau 2 montre quelles langues africaines cibles sont représentées dans le modèle XLS-R.

XLS-R-Mix : Certaines études ont souligné la pertinence du mélange des jeux de données d'entraînement en TAL, en particulier pour les langues peu dotées. Dans la traduction automatique, Adelani et al. (2022b) ont montré qu'aussi bas que 2000 phrases de traduction étaient suffisantes pour affiner efficacement un grand modèle pré-entraîné et obtenir une performance significativement bonne. Dans le domaine de la parole, Babu et al. (2021) ; Chan et al. (2021) ont démontré que la combinaison de données audio de plusieurs langues et domaines améliore les capacités d'apprentissage par transfert dans des configurations où les données d'entraînement sont très petites ou bruitées. Inspirés par cela, nous avons cherché à répondre à la question suivante : puisque les échantillons d'entraînement individuels pour chaque langue sont très petits (voir Tableau 1), peut-on avoir une certaine amélioration, pour chaque langue, si l'on ajuste finement un modèle sur le mélange d'échantillons audio de toutes les langues ? Pour cela, nous avons affiné XLS-R sur un ensemble de données combiné de toutes les langues en utilisant les mêmes hyperparamètres ci-dessus. Le modèle résultant est appelé XLS-R-Mix.

## 4.3 PARAMÈTRES D'ENTRAÎNEMENT

Paramètres de modèle relativement égaux : Le modèle XLS-R se compose de 315 703 690 paramètres, tandis que le modèle Wav2Vec2.0-Large en compte 315 693 962 – une exigence imposée afin de garantir qu'aucun des modèles ne prenne l'avantage sur l'autre en raison de sa taille.

Gestion du déséquilibre des classes : Le jeu de données AfroDigits contient actuellement de très petits échantillons audio pour nos langues cibles, avec un équilibre de chiffres inégal pour chaque langue (voir les figures 5 à 16). Afin d’éviter un sur-ajustement du modèle sur les classes avec de nombreux échantillons, nous avons mis en œuvre un échantillonnage pondéré (Monaco, 2013). Avec l'échantillonnage pondéré dans le processus de chargement des données, contrairement à l'échantillonnage normal qui favorise les classes majoritaires (Caswell et al., 2020 ; Dunn, 2020 ; Fan et al., 2020), les étiquettes sont choisies avec une probabilité inversement proportionnelle à leur taille dans l'ensemble d'entraînement. Cela signifie qu'à chaque étape d'entraînement et pour chaque langue, les étiquettes avec peu d'échantillons ont plus de chances d'être choisies pour entraîner le modèle. Cela est similaire aux études (Arivazhagan et al., 2019 ; Team, ai) qui ont utilisé le suréchantillonnage pour les langues sous-représentées lors du pré-entraînement de grands modèles de langage dans la traduction automatique.

Configuration d'entraînement : Tous les échantillons audio ont été rééchantillonnés à 16 kHz pour les expériences d'ajustement fin. Nous avons gelé les encodeurs de chaque modèle et effectué un ajustement fin pendant 100 époques. Nous avons utilisé l'optimiseur Adam de Kingma & Ba (2015), avec un taux d'apprentissage de 3e−5 pour les deux modèles. Nous n'avons pas effectué de recherche pour des hyperparamètres optimaux, mais avons plutôt utilisé les paramètres recommandés par les auteurs. Nous avons exécuté nos expériences d'ajustement fin avec cinq graines différentes, puis nous avons pris la moyenne sur les différentes exécutions ainsi que l'écart-type. L'entraînement pour chaque langue a pris moins de 30 minutes avec un GPU, indiquant la faisabilité du jeu de données AfroDigits en tant que jeu de données 'Hello World' pour le traitement de la parole, tout comme MNIST l'est pour la vision par ordinateur. L'ajustement fin du jeu de données sur de grands modèles de parole tels que Wav2Vec2.0-Large et XLS-R nécessite toutefois une ressource GPU plus importante. En cas de besoin, nous avons utilisé un GPU NVIDIA A100-SXM.

## 5 RÉSULTATS ET DISCUSSION

Dans le tableau 3, nous indiquons les valeurs pondérées de F1 sur l'évaluation de test mise de côté, en moyenne sur les 5 exécutions. La Figure 4 montre l'évolution de la performance de l'ajustement fin sur l'ensemble de test mis de côté. Nous discutons de nos constatations dans les sous-sections ci-dessous.

Tableau 3 : Les scores F1 pondérés de l'ensemble d'évaluation de chaque langue cible sont moyennés sur 5 exécutions. Nous constatons que dans la plupart des cas, XLS-R est plus performant que Wav2Vec2-Large. XLS-R-Mix surpasse tous les autres modèles dans toutes les langues.

p07-01.png

Combler le fossé pour les jeux de données de parole africains Nous observons, tout d'abord, qu'en dépit d'être de grands modèles pré-entraînés et affinés pendant 100 époques, les performances sur certaines langues comme le yor, le run et le sna sont très faibles. Cela soutient l'affirmation de nombreux travaux de recherche (Nekoto et al., 2020; Team et al., 2022; Fan et al., 2020; Kreutzer et al., 2021; Babirye et al., 2022; Oyewusi et al., 2022; Nweya et al., 2022b;a) selon laquelle il est nécessaire de construire davantage de jeux de données africains pour améliorer la généralisation des grands modèles pré-entraînés aux langues africaines peu dotées, et donc la pertinence d'AfroDigits.

Effet de la présence de données de parole africaines dans le pré-entraînement du modèle : Nous observons dans le Tableau 3 que le modèle XLS-R, qui a été pré-entraîné sur un ensemble plus large de langues africaines que Wav2Vec2-Large, a obtenu de meilleures performances sur toutes les langues (sauf sna) que Wav2Vec2-Large, qui est anglo-centrique. En outre, la figure 4 montre l'évolution de chaque performance du modèle (métrique F1) alors qu'il était ajusté finement sur chaque langue. Chaque point d'évaluation est en fait une moyenne des 5 exécutions, avec l'intervalle de confiance. En prenant le kua comme exemple, nous voyons clairement que le modèle XLS-R a pu atteindre rapidement une haute performance très tôt dans l'ajustement fin, contrairement à Wav2Vec2.0-Large.

Nous constatons également que les deux modèles ont eu des difficultés avec des langues comme sna, yor et run : pour XLS-R, nous observons une légère amélioration pour ces langues seulement après la 50e époque d'ajustement fin pour XLS-R, tandis que pour Wav2Vec2.0-Large, leurs performances oscillent entre un score F1 plutôt faible de 0,0 et 0,2. Les deux modèles fonctionnent très mal sur sna.

Effet du mélange d'échantillons audio lors de l'ajustement fin : XLS-R-Mix, qui est XLS-R ajusté finement sur un mélange d'échantillons audio d'entraînement des six langues cibles, surpasse tous les autres modèles comme le montre le Tableau 3. Plus intéressant encore, même en sna, run, et yor, où les modèles précédents se comportent très mal, nous observons une augmentation significative des performances de XLS-R-Mix. Alors que l'effet d'un corpus de parole multilingue a été démontré dans des modèles de pré-entraînement Conneau et al. (2020) ; Chan et al. (2021) ; Radford et al. (2022), nous présentons un aperçu utile de l'effet du mélange (en particulier pour les langues africaines à faibles ressources) lors de l'ajustement fin sur la classification de chiffres parlés.

## 6 LIMITATIONS D'AFRODIGITS

La principale contrainte observée dans la version initiale de l'ensemble de données AfroDigits est sa petite taille, en particulier pour certaines langues où un seul échantillon est disponible. Il convient de noter que ce projet est un effort continu et que la plate-forme utilisée pour enregistrer les voix est accessible au grand public. À ce titre, il est prévu que le nombre d'échantillons enregistrés pour certaines langues dans l'ensemble de données augmentera à l'avenir.

p08-01.png

Figure 4 : ↑ Scores F1 pour chaque époque d'évaluation pendant l'ajustement fin sur l'ensemble d'évaluation réservé pour chacune de nos langues africaines ciblées. En haut pour Wav2Vec2.0-Large et en bas pour XLS-R

## 7 CONCLUSION

Dans ce travail, nous présentons AfroDigits: un ensemble de données minimaliste et communautaire de chiffres enregistrés en langues africaines, qui peut s'adapter à n'importe quelle langue africaine grâce à un effort communautaire. AfroDigits, le premier jeu de données de chiffres africains de ce type, a été créé dans le but de combler le vide dans les corpus de parole africains et est publié en tant que jeu de données public librement accessible. Nous présentons également le contenu actuel et les statistiques d'AfroDigits et montrons des expériences de classification de chiffres parlés sur six langues africaines en utilisant le corpus de parole.

## Notes

∗ Research done while interning at Hugging Face. Correspondence to .

1 lien vers le Space sera révélé dans la version finale (camera-ready)

2 https://huggingface.co/docs/datasets/index

3 https://huggingface.co/docs/transformers/index

## RÉFÉRENCES

The mailabs speech dataset. https://www.caito.de/2019/01/03/the-m-ailabs-speech-dataset/. [Accessed 01-Feb-2023].

Free Speech... Recognition (Linux, Windows and Mac) - voxforge.org — voxforge.org. http://www.voxforge.org/home. [Accessed 01-Feb-2023].

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Afrolid: A neural language identification tool for african languages. arXiv preprint arXiv: Arxiv-2210.11744, 2022.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, jul 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 2021.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, D. Klakow, Peter Nabende, Ernie Chang, Tajuddeen R. Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris C. Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, T. Ajayi, Yvonne Wambui Gitau, Jade Z. Abbott, Mohamed Ahmed, Millicent A. Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Kabore, Godson Kalipe, Derguene Mbaye, A. Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, A. Awokoya, Happy Buzaaba, Blessing K. Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for african news translation. naacl, 2022b. doi: 10.48550/arXiv.2205.02022.

Tejumade Afonja, Clinton Mbataku, Ademola Malomo, Olumide Okubadejo, Lawrence Francis, Munachiso Nwadike, and Iroro Orife. Sautidb: Nigerian accent dataset collection, February 2021a. URL https://doi.org/10.5281/zenodo.4561842.

Tejumade Afonja, Oladimeji Mudele, Iroro Orife, Kenechi Dukor, Lawrence Francis, Duru Goodness, Oluwafemi Azeez, Ademola Malomo, and Clinton Mbataku. Learning nigerian accent embeddings from speech: preliminary results based on sautidb-naija corpus. arXiv preprint arXiv: Arxiv-2112.06199, 2021b.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M. Tyers, and Gregor Weber. Common voice: A massively-multilingual speech corpus. LREC, 2019.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, Wolfgang Macherey, Zhifeng Chen, and Yonghui Wu. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv: Arxiv-1907.05019, 2019.

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=SO-U99z4U-q.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, Alexei Baevski, Alexis Conneau, and Michael Auli. Xls-r: Self-supervised cross-lingual speech representation learning at scale. arXiv preprint arXiv: Arxiv-2111.09296, 2021.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. wav2vec 2.0: A framework for self-supervised learning of speech representations. Advances in Neural Information Processing Systems, 33:12449–12460, 2020.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, pp. 610–623, New York, NY, USA, 2021. Association for Computing Machinery. ISBN 9781450383097. doi: 10.1145/3442188.3445922. URL https://doi.org/10.1145/3442188.3445922.

Yoshua Bengio. Deep learning of representations for unsupervised and transfer learning. In Isabelle Guyon, Gideon Dror, Vincent Lemaire, Graham Taylor, and Daniel Silver (eds.), Proceedings of ICML Workshop on Unsupervised and Transfer Learning, volume 27 of Proceedings of Machine Learning Research, pp. 17–36, Bellevue, Washington, USA, 02 Jul 2012. PMLR. URL https://proceedings.mlr.press/v27/bengio12a.html.

Misha Benjamin, Paul Gagnon, Negar Rostamzadeh, Chris Pal, Yoshua Bengio, and Alex Shee. Towards standardization of data licenses: The montreal data license. CoRR, abs/1903.12262, 2019. URL http://arxiv.org/abs/1903.12262.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pp. 6588–6608, Barcelona, Spain (Online), December 2020. International Committee on Computational Linguistics. doi: 10.18653/v1/2020.coling-main.579. URL https://aclanthology.org/2020.coling-main.579.

William Chan, Daniel Park, Chris Lee, Yu Zhang, Quoc Le, and Mohammad Norouzi. Speechstew: Simply mix all available speech recognition data to train one large neural network. arXiv preprint arXiv: Arxiv-2104.02133, 2021.

Zhuo Chen, Takuya Yoshioka, Liang Lu, Tianyan Zhou, Zhong Meng, Yi Luo, Jian Wu, Xiong Xiao, and Jinyu Li. Continuous speech separation: dataset and analysis. arXiv preprint arXiv: Arxiv-2001.11482, 2020.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. Unsupervised cross-lingual representation learning for speech recognition. arXiv preprint arXiv: Arxiv-2006.13979, 2020.

Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. Imagenet: A large-scale hierarchical image database. 2009 IEEE Conference on Computer Vision and Pattern Recognition, pp. 248–255, 2009. doi: 10.1109/CVPR.2009.5206848.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv: Arxiv-1810.04805, 2018.

Bonaventure F. P. Dossou and Chris C. Emezue. Okwugbé: End-to-end speech recognition for fon and igbo. arXiv preprint arXiv: Arxiv-2103.07762, 2021.

Jonathan Dunn. Mapping languages: The corpus of global language use. Language Resources and Evaluation, 54:999–1018, 2020.

Chris C. Emezue and Bonaventure F. P. Dossou. Lanfrica: A participatory approach to documenting machine translation research on african languages. arXiv preprint arXiv: Arxiv-2008.07302, 2020.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. Beyond english-centric multilingual machine translation. arXiv preprint arXiv: Arxiv-2010.11125, 2020.

M.J.F. Gales, K.M. Knill, A. Ragni, and S.P. Rath. Speech recognition and keyword spotting for low-resource languages : Babel project research at cued, May 2014. URL https://eprints.whiterose.ac.uk/152840/. © 2014 ISCA. Reproduced in accordance with the publisher's self-archiving policy.

Garofolo, John S., Lamel, Lori F., Fisher, William M., Pallett, David S., Dahlgren, Nancy L., Zue, Victor, and Fiscus, Jonathan G. Timit acoustic-phonetic continuous speech corpus, 1993. URL https://catalog.ldc.upenn.edu/LDC93S1.

Wei-Ning Hsu, Anuroop Sriram, Alexei Baevski, T. Likhomanenko, Qiantong Xu, Vineel Pratap, Jacob Kahn, Ann Lee, Ronan Collobert, Gabriel Synnaeve, and Michael Auli. Robust wav2vec 2.0: Analyzing domain shift in self-supervised pre-training. INTERSPEECH, 2021. doi: 10.21437/interspeech.2021-236.

Jui-Ting Huang, Jinyu Li, Dong Yu, Li Deng, and Yifan Gong. Cross-language knowledge transfer using multilingual deep neural network with shared hidden layers. 2013 IEEE International Conference on Acoustics, Speech and Signal Processing, pp. 7304–7308, 2013. doi: 10.1109/ICASSP.2013.6639081.

Zohar Jackson, César Souza, Jason Flaks, Yuxin Pan, Hereman Nicolas, and Adhish Thite. Jakobovski/free-spoken-digit-dataset: v1.0.8, August 2018. URL https://doi.org/10.5281/zenodo.1342401.

Yacine Jernite, Huu Nguyen, Stella Biderman, Anna Rogers, Maraim Masoud, Valentin Danchev, Samson Tan, Alexandra Sasha Luccioni, Nishant Subramani, Isaac Johnson, Gerard Dupont, Jesse Dodge, Kyle Lo, Zeerak Talat, Dragomir Radev, Aaron Gokaslan, Somaieh Nikpoor, Peter Henderson, Rishi Bommasani, and Margaret Mitchell. Data governance in the age of large-scale data-driven language technology. In 2022 ACM Conference on Fairness, Accountability, and Transparency, FAccT '22, pp. 2206–2222, New York, NY, USA, 2022. Association for Computing Machinery. ISBN 9781450393522. doi: 10.1145/3531146.3534637. URL https://doi.org/10.1145/3531146.3534637.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 6282–6293, Online, jul 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.560. URL https://aclanthology.org/2020.acl-main.560.

Jacob Kahn, Morgane Rivière, Weiyi Zheng, Evgeny Kharitonov, Qiantong Xu, Pierre-Emmanuel Mazaré, Julien Karadayi, Vitaliy Liptchinsky, Ronan Collobert, Christian Fuegen, Tatiana Likhomanenko, Gabriel Synnaeve, Armand Joulin, Abdelrahman Mohamed, and Emmanuel Dupoux. Libri-light: A benchmark for asr with limited or no supervision. arXiv preprint arXiv: Arxiv-1912.07875, 2019.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. In Yoshua Bengio and Yann LeCun (eds.), 3rd International Conference on Learning Representations, ICLR 2015, San Diego, CA, USA, May 7-9, 2015, Conference Track Proceedings, 2015. URL http://arxiv.org/abs/1412.6980.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a glance: An audit of web-crawled multilingual datasets. arXiv preprint arXiv: Arxiv-2103.12028, 2021.

Alex Krizhevsky, Ilya Sutskever, and Geoffrey E Hinton. Imagenet classification with deep convolutional neural networks. In F. Pereira, C.J. Burges, L. Bottou, and K.Q. Weinberger (eds.), Advances in Neural Information Processing Systems, volume 25. Curran Associates, Inc., 2012. URL https://proceedings.neurips.cc/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf.

Y. Lecun, L. Bottou, Y. Bengio, and P. Haffner. Gradient-based learning applied to document recognition. Proceedings of the IEEE, 86:2278–2324, 1998. doi: 10.1109/5.726791.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, A. Oktem, Daniel Whitenack Julian Weber, Salomon Kabongo KABENAMUALU, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris C. Emezue, Jonathan Mukiibi, Salomey Osei, Apelete Agbolo, Victor Akinode, Bernard Opoku, S. Olanrewaju, Jesujoba Oluwadara Alabi, and Shamsuddeen Hassan Muhammad. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. INTERSPEECH, 2022. doi: 10.48550/arXiv.2207.03546.

Jane Monaco. Weighted Sample, pp. 2043–2044. Springer New York, New York, NY, 2013. ISBN 978-1-4419-1005-9. doi: 10.1007/978-1-4419-1005-9 1082. URL https://doi.org/10.1007/978-1-4419-1005-9_1082.

Remy Muhire. How rwanda is making voice tech more open, Sep 2020. URL https://foundation.mozilla.org/en/blog/how-rwanda-making-voice-tech-more-open/.

Wilhelmina Nekoto, V. Marivate, T. Matsila, Timi E. Fasubaa, T. Kolawole, T. Fagbohungbe, S. Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo KABENAMUALU, Salomey Osei, Sackey Freshia, Andre Niyongabo Rubungo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, L. Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Z. Abbott, Iroro Orife, I. Ezeani, Idris Abdulkabir Dangana, H. Kamper, Hady ElSahar, Goodness Duru, Ghollah Kioko, Espoir Murhabazi, Elan Van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris C. Emezue, Bonaventure F. P. Dossou, Blessing K. Sibanda, B. Bassey, A. Olabiyi, A. Ramkilowan, A. Oktem, Adewale Akinfaderin, and A. Bashir. Participatory research for low-resourced machine translation: A case study in african languages. FINDINGS, 2020. doi: 10.18653/v1/2020.findings-emnlp.195.

Gerald Okey Nweya, Solomon Oluwole Akinola, Emeka Felix Onwuegbuzia, Samuel Obinna Ejinwa, Anita Adiboshi, Daniel Success Nwokwu, Ihunna Peter, and Amarachi Akudo Osuagwu. Replication data for igbo natural language processing tasks ii, 2022a. URL https://doi.org/10.7910/DVN/YB9FWK.

Gerald Okey Nweya, Akinola Solomon Oluwole, Emeka Felix Onwuegbuzia, Samuel Obinna Ejinwa, Anita Adiboshi, Daniel Success Nwokwu, Ihunna Peter, and Amarachi Akudo Osuagwu. Replication Data for Igbo Natural Language Processing Tasks I, 2022b. URL https://doi.org/10.7910/DVN/RXBNCZ.

Wuraola Fisayo Oyewusi, Sharon Ibejih, Soromfe Uzomah, Elizabeth Mawutin Joseph, Jon Cynthia, Folakunmi Ojemuyiwa, Benedicta Johnson-Onuigwe, Omolola Taiwo, Akintunde Akinpelumi, Olabisi Adesina, Ayodele Noutouglo, Adeola Adeleke Adeoba, Andrew Akoh, Chukwuemeka Nwachukwu, Opeyemi Agbabiaje, Itunu Falade, Olukemi Erhunmwunsee, Oluwatobiloba Dada, Olúwatóbi David OSIBELUWO, Ehis Akene, Udim Akpan, Moira Amadi-Emina, Jaiyeola Marquis, Michael Senapon Bojerenu, Gbolahan Olumade, Oluwagbemi Lesi, Timothy Ezeh, Oluwadamilola Oguntoyinbo, Tosan Mogbeyiteren, Felicia Oresanya, Samuel Chika, and Sodiq Akinjobi. TCNSpeech: A community-curated speech corpus for sermons. In 3rd Workshop on African Natural Language Processing, 2022. URL https://openreview.net/forum?id=r_-PYcf4LZc.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. Librispeech: An asr corpus based on public domain audio books. 2015 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 5206–5210, 2015. doi: 10.1109/ICASSP.2015.7178964.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. Robust speech recognition via large-scale weak supervision. PREPRINT, 2022.

M. Rivière, Armand Joulin, Pierre-Emmanuel Mazar'e, and Emmanuel Dupoux. Unsupervised pretraining transfers well across languages. Icassp 2020 - 2020 Ieee International Conference On Acoustics, Speech And Signal Processing (icassp), 2020. doi: 10.1109/ICASSP40776.2020. 9054548.

Olga Russakovsky, Jia Deng, Hao Su, Jonathan Krause, Sanjeev Satheesh, Sean Ma, Zhiheng Huang, Andrej Karpathy, Aditya Khosla, Michael Bernstein, et al. Imagenet large scale visual recognition challenge. International journal of computer vision, 115:211–252, 2015.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurençon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris Emezue, Christopher Klamm, Colin Leong, Daniel van Strien, David Ifeoluwa Adelani, Dragomir Radev, Eduardo González Ponferrada, Efrat Levkovizh, Ethan Kim, Eyal Bar Natan, Francesco De Toni, Gérard Dupont, Germán Kruszewski, Giada Pistilli, Hady Elsahar, Hamza Benyamina, Hieu Tran, Ian Yu, Idris Abdulmumin, Isaac Johnson, Itziar Gonzalez-Dios, Javier de la Rosa, Jenny Chim, Jesse Dodge, Jian Zhu, Jonathan Chang, Jörg Frohberg, Joseph Tobing, Joydeep Bhattacharjee, Khalid Almubarak, Kimbo Chen, Kyle Lo, Leandro Von Werra, Leon Weber, Long Phan, Loubna Ben allal, Ludovic Tanguy, Manan Dey, Manuel Romero Muñoz, Maraim Masoud, María Grandury, Mario Šaško, Max Huang, Maximin Coavoux, Mayank Singh, Mike Tian-Jian Jiang, Minh Chien Vu, Mohammad A. Jauhar, Mustafa Ghaleb, Nishant Subramani, Nora Kassner, Nurulaqilla Khamis, Olivier Nguyen, Omar Espejel, Ona de Gibert, Paulo Villegas, Peter Henderson, Pierre Colombo, Priscilla Amuok, Quentin Lhoest, Rheza Harliman, Rishi Bommasani, Roberto Luis López, Rui Ribeiro, Salomey Osei, Sampo Pyysalo, Sebastian Nagel, Shamik Bose, Shamsuddeen Hassan Muhammad, Shanya Sharma, Shayne Longpre, Somaieh Nikpoor, Stanislav Silberberg, Suhas Pai, Sydney Zink, Tiago Timponi Torrent, Timo Schick, Tristan Thrush, Valentin Danchev, Vassilina Nikoulina, Veronika Laippala, Violette Lepercq, Vrinda Prabhu, Zaid Alyafeai, Zeerak Talat, Arun Raja, Benjamin Heinzerling, Chenglei Si, Davut Emre Taşar, Elizabeth Salesky, Sabrina J. Mielke, Wilson Y. Lee, Abheesht Sharma, Andrea Santilli, Antoine Chaffin, Arnaud Stiegler, Debajyoti Datta, Eliza Szczechla, Gunjan Chhablani, Han Wang, Harshit Pandey, Hendrik Strobelt, Jason Alan Fries, Jos Rozen, Leo Gao, Lintang Sutawika, M Saiful Bari, Maged S. Al-shaibani, Matteo Manica, Nihal Nayak, Ryan Teehan, Samuel Albanie, Sheng Shen, Srulik Ben-David, Stephen H. Bach, Taewoon Kim, Tali Bers, Thibault Fevry, Trishala Neeraj, Urmish Thakker, Vikas Raunak, Xiangru Tang, Zheng-Xin Yong, Zhiqing Sun, Shaked Brody, Yallow Uri, Hadar Tojarieh, Adam Roberts, Hyung Won Chung, Jaesung Tae, Jason Phang, Ofir Press, Conglong Li, Deepak Narayanan, Hatim Bourfoune, Jared Casper, Jeff Rasley, Max Ryabinin, Mayank Mishra, Minjia Zhang, Mohammad Shoeybi, Myriam Peyrounette, Nicolas Patry, Nouamane Tazi, Omar Sanseviero, Patrick von Platen, Pierre Cornette, Pierre François Lavallée, Rémi Lacroix, Samyam Rajbhandari, Sanchit Gandhi, Shaden Smith, Stéphane Requena, Suraj Patil, Tim Dettmers, Ahmed Baruwa, Amanpreet Singh, Anastasia Cheveleva, Anne-Laure Ligozat, Arjun Subramonian, Aurélie Névéol, Charles Lovering, Dan Garrette, Deepak Tunuguntla, Ehud Reiter, Ekaterina Taktasheva, Ekaterina Voloshina, Eli Bogdanov, Genta Indra Winata, Hailey Schoelkopf, Jan-Christoph Kalo, Jekaterina Novikova, Jessica Zosa Forde, Jordan Clive, Jungo Kasai, Ken Kawamura, Liam Hazan, Marine Carpuat, Miruna Clinciu, Najoung Kim, Newton Cheng, Oleg Serikov, Omer Antverg, Oskar van der Wal, Rui Zhang, Ruochen Zhang, Sebastian Gehrmann, Shachar Mirkin, Shani Pais, Tatiana Shavrina, Thomas Scialom, Tian Yun, Tomasz Limisiewicz, Verena Rieser, Vitaly Protasov, Vladislav Mikhailov, Yada Pruksachatkun, Yonatan Belinkov, Zachary Bamberger, Zdeněk Kasner, Alice Rueda, Amanda Pestana, Amir Feizpour, Ammar Khan, Amy Faranak, Ana Santos, Anthony Hevia, Antigona Unldreaj, Arash Aghagol, Arezoo Abdollahi, Aycha Tammour, Azadeh HajiHosseini, Bahareh Behroozi, Benjamin Ajibade, Bharat Saxena, Carlos Muñoz Ferrandis, Danish Contractor, David Lansky, Davis David, Douwe Kiela, Duong A. Nguyen, Edward Tan, Emi Baylor, Ezinwanne Ozoani, Fatima Mirza, Frankline Ononiwu, Habib Rezanejad, Hessie Jones, Indrani Bhattacharya, Irene Solaiman, Irina Sedenko, Isar Nejadgholi, Jesse Passmore, Josh Seltzer, Julio Bonis Sanz, Livia Dutra, Mairon Samagaio, Maraim Elbadri, Margot Mieskes, Marissa Gerchick, Martha Akinlolu, Michael McKenna, Mike Qiu, Muhammed Ghauri, Mykola Burynok, Nafis Abrar, Nazneen Rajani, Nour Elkott, Nour Fahmy, Olanrewaju Samuel, Ran An, Rasmus Kromann, Ryan Hao, Samira Alizadeh, Sarmad Shubber, Silas Wang, Sourav Roy, Sylvain Viguier, Thanh Le, Tobi Oyebade, Trieu Le, Yoyo Yang, Zach Nguyen, Abhinav Ramesh Kashyap, Alfredo Palasciano, Alison Callahan, Anima Shukla, Antonio Miranda-Escalada, Ayush Singh, Benjamin Beilharz, Bo Wang, Caio Brito, Chenxi Zhou, Chirag Jain, Chuxin Xu, Clémentine Fourrier, Daniel León Periñán, Daniel Molano, Dian Yu, Enrique Manjavacas, Fabio Barth, Florian Fuhrimann, Gabriel Altay, Giyaseddin Bayrak, Gully Burns, Helena U. Vrabec, Imane Bello, Ishani Dash, Jihyun Kang, John Giorgi, Jonas Golde, Jose David Posada, Karthik Rangasai Sivaraman, Lokesh Bulchandani, Lu Liu, Luisa Shinzato, Madeleine Hahn de Bykhovetz, Maiko Takeuchi, Marc Pàmies, Maria A Castillo, Marianna Nezhurina, Mario Sänger, Matthias Samwald, Michael Cullan, Michael Weinberg, Michiel De Wolf, Mina Mihaljcic, Minna Liu, Moritz Freidank, Myungsun Kang, Natasha Seelam, Nathan Dahlberg, Nicholas Michio Broad, Nikolaus Muellner, Pascale Fung, Patrick Haller, Ramya Chandrasekhar, Renata Eisenberg, Robert Martin, Rodrigo Canalli, Rosaline Su, Ruisi Su, Samuel Cahyawijaya, Samuele Garda, Shlok S Deshmukh, Shubhanshu Mishra, Sid Kiblawi, Simon Ott, Sinee Sang-aroonsiri, Srishti Kumar, Stefan Schweter, Sushil Bharati, Tanmay Laud, Théo Gigant, Tomoya Kainuma, Wojciech Kusa, Yanis Labrak, Yash Shailesh Bajaj, Yash Venkatraman, Yifan Xu, Yingxin Xu, Yu Xu, Zhe Tan, Zhongli Xie, Zifan Ye, Mathilde Bras, Younes Belkada, and Thomas Wolf. Bloom: A 176b-parameter open-access multilingual language model. BigScience Workshop, arXiv preprint arXiv: Arxiv-2211.05100, 2022.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. wav2vec: Unsupervised pre-training for speech recognition. arXiv preprint arXiv: Arxiv-1904.05862, 2019.

Tanja Schultz and Alex Waibel. Language-independent and language-adaptive acoustic modeling for speech recognition. Speech Communication, 35(1):31–51, 2001. ISSN 0167-6393. doi: https://doi.org/10.1016/S0167-6393(00)00094-7. URL https://www.sciencedirect.com/science/article/pii/S0167639300000947. MIST.

A. Stolcke, F. Grezl, Mei-Yuh Hwang, Xin Lei, N. Morgan, and D. Vergyri. Cross-domain and cross-language portability of acoustic features estimated by multilayer perceptrons. 2006 IEEE International Conference on Acoustics Speech and Signal Processing Proceedings, 1:I–I, 2006. doi: 10.1109/ICASSP.2006.1660022.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv: Arxiv-2207.04672, 2022.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. META, ai.

Digital Umuganda. Kinyarwanda dataset. URL https://digitalumuganda.com/dataset/.

Aaron van den Oord, Yazhe Li, and Oriol Vinyals. Representation learning with contrastive predictive coding. arXiv preprint arXiv: Arxiv-1807.03748, 2018.

Daniel van Niekerk, Charl van Heerden, Marelie Davel, Neil Kleynhans, Oddur Kjartansson, Martin Jansche, and Linne Ha. Rapid development of tts corpora for four south african languages. In Proc. Interspeech 2017, pp. 2178–2182, 2017. URL http://dx.doi.org/10.21437/Interspeech.2017-1139.

Dong Wang and Thomas Fang Zheng. Transfer learning for speech and language processing. 2015 Asia-Pacific Signal and Information Processing Association Annual Summit and Conference (APSIPA), pp. 1225–1237, 2015. doi: 10.1109/APSIPA.2015.7415532.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing. arXiv preprint arXiv: Arxiv-1910.03771, 2019.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. Transfer learning for low-resource neural machine translation. Conference On Empirical Methods In Natural Language Processing, 2016. doi: 10.18653/v1/D16-1163.

## A ANNEXE

Analyse de la distribution des sexes et des chiffres dans les échantillons audio enregistrés: Dans les figures ci-dessous, nous traçons leur distribution, à la fois pour le sexe et les chiffres, à travers les langues Igbo, Oshiwambo et Rundi.

p15-01.png

Figure 5 : Distribution des échantillons audio enregistrés à travers les chiffres (ibo)

p16-01.png

Figure 6 : Répartition des échantillons audio enregistrés selon le sexe (ibo)

p16-02.png

Figure 7 : Distribution des échantillons audio enregistrés à travers les chiffres (kua)

p16-03.png

Figure 8 : Répartition des échantillons audio enregistrés selon le sexe (kua)

p17-01.png

Figure 9 : Distribution des échantillons audio enregistrés à travers les chiffres (yor)

p17-02.png

Figure 10 : Répartition des échantillons audio enregistrés selon le sexe (yor)

p17-03.png

Figure 11 : Distribution des échantillons audio enregistrés à travers les chiffres (gax)

p18-01.png

Figure 12 : Répartition des échantillons audio enregistrés selon le sexe (gax)

p18-02.png

Figure 13 : Distribution des échantillons audio enregistrés à travers les chiffres (sna)

p18-03.png

Figure 14 : Répartition des échantillons audio enregistrés selon le sexe (sna)

p19-01.png

Figure 15: Distribution des échantillons audio enregistrés à travers les chiffres (run)

p19-02.png

Figure 16 : Distribution des échantillons audio enregistrés selon le sexe (run)
