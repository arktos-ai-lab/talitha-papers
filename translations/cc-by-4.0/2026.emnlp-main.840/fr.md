> Machine translation (fr) of "Where Do Multilingual Vision-Language Encoders Fail on Low-Resource Languages?" by Donghoon Han, SungHyun Moon, Aidyn Zhakatayev, Junghun Cha, SeungJae Lee, https://aclanthology.org/2026.emnlp-main.840/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Où les encodeurs multilingues Vision-Langage échouent-ils sur les langues à faibles ressources?

Donghoon Han, SungHyun Moon, Aidyn Zhakatayev, Junghun Cha, SeungJae Lee

**Affiliations**  
Donghoon Han† SungHyun Moon† Aidyn Zhakatayev Junghun Cha SeungJae Lee  
Dnotitia Inc.  


## Résumé

Les récents encodeurs multilingues de vision-langage couvrent des centaines de langues dans un seul modèle, mais sur deux exemples de pointe, la récupération sur les langues à faibles ressources (LRL; par exemple le swahili) est en retard sur celles à ressources élevées (HRL; par exemple l'anglais) de plus de 30 pp. Nous nous demandons où, dans l'encodeur entraîné, se situe cet écart. Les travaux antérieurs sur l'écart de modalité et le sous-espace interlingue suggèrent qu'une direction linéaire de la langue à la sortie évince la géométrie pertinente pour l'alignement. Nous falsifions cela : LEACE fait passer le classifieur linéaire de langue de > 99 % à un niveau proche du hasard et l'INLP itéré à 37–50 %, tandis que la récupération LRL se déplace à ±1,5 pp et toutes les moyennes de niveau à 2,2 pp, en suivant les contrôles aléatoires. Le biais linéaire est un symptôme, pas la cause. Au lieu de cela, le facteur causal d'alignement se situe le long de la propagation avant de l'encodeur : la trajectoire par langue de l'état caché EOS (fin de séquence) diverge avec la profondeur. En substituant l'EOS par sa valeur parallèle anglaise trois blocs avant le projecteur, le swahili passe de 22,1 % à 69,1 % sur un encodeur (et se reproduit sur l'autre) ; trois contrôles excluent la tautologie de position groupée et la spécificité anglaise. Un tronc de premières couches qui tire la projection de chaque langue vers le centroïde à contenu parallèle corrobore le diagnostic au moment de l'entraînement, récupérant +9,6 / +17,1 pp sur la récupération LRL XM3600 (sous-ensemble de 1 000 images), avec des gains constants sur trois autres bancs d'essai tout en préservant les performances HRL.

## 1 Introduction

Les modèles multilingues à double encodeur projettent les images et le texte dans un espace de plongement partagé pour la récupération, la classification, et les pipelines multimodaux en aval sur des dizaines à des centaines de langues (Conneau et al., 2020a; Xue et al., 2021). Les récentes versions à encodeur unique—SigLIP-2 (Tschannen et al., 2025) avec attention bidirectionnelle et MetaCLIP-2 (Chuang et al., 2025) avec attention causale—étendent cette couverture, mais la récupération standard d'images-textes présente toujours un écart de plus de 30 points de pourcentage en rappel à 1 (R@1) entre les langues bien dotées (HRL ; par exemple, l'anglais, le français, l'allemand) et les langues peu dotées (LRL ; par exemple, le bengali, le swahili, le télougou) sur MetaCLIP-2 et SigLIP-2, reproduit sur XM3600 (Thapliyal et al., 2022), Flickr30k-200 et XTD-200 (Visheratin, 2023), et Babel-ImageNet (Geigle et al., 2024). Cela suggère que le problème de la malédiction de la multilingualité (Conneau et al., 2020a) persiste au niveau multimodal et peut affecter les tâches multilingues multimodales en aval; les analyses au niveau des benchmarks, cependant, n'expliquent pas où ou pourquoi les représentations divergent le long du chemin avant de l'encodeur. Nous localisons cet écart, testons l'hypothèse du biais linéaire et évaluons une alternative par intervention contrôlée.

Un point de départ naturel. Au niveau du plongement du texte de sortie, l'identité linguistique est linéairement extractible (> 99% d'exactitude du classifieur pour les deux encodeurs). Motivés par les analyses de l'écart de modalité (Liang et al., 2022) et les travaux sur les sous-espaces interlingues (Conneau et al., 2020a; Xue et al., 2021), nous testons si cette direction déplace la géométrie pertinente pour l'alignement et si son effacement améliore la récupération. Avec LEACE (Belrose et al., 2023) et INLP (Ravfogel et al., 2020) (Section 4), LEACE réduit l'exactitude du classifieur à près du hasard et INLP l'atténue à 37–50% au rang 128, mais la récupération LRL reste dans les ±1,5 pp et correspond aux contrôles aléatoires de même rang. Le signal est facile à effacer mais apparaît symptomatique plutôt que causal.

Où se trouve le facteur causal. Nous étudions le chemin vers l'avant avec un patch d'activation EOS (fin de séquence) (Vig et al., 2020; Meng et al., 2022): à la couche ℓ, nous écrasons l'état caché EOS de la légende cible avec sa valeur parallèle en anglais, exécutons la moitié arrière figée et notons par rapport à la galerie d'images (section 5). Trois blocs avant le projecteur, cela ramène la récupération LRL près de la référence anglaise à source unique sur les deux encodeurs ; les contrôles par patch de jeton médian, par EOS anglais aléatoire et par généralisation de la langue source excluent la tautologie de position groupée et la spécificité anglaise. Le facteur causal est mieux décrit comme la trajectoire de propagation par langue de l'état caché de l'EOS : les valeurs LRL divergent de l'anglais au premier bloc mesuré et restent plus éloignées avec la profondeur, et cette divergence — et non la direction du biais de sortie — contrôle la récupération.

Calibration du tronc comme test du diagnostic lors de l'apprentissage. Parce que le patch nécessite la substitution de contenu parallèle oracle, nous ajustons les M premiers blocs d'encodeur de texte — un tronc de couche frontale — comme un test sur des entrées générales : la projection de chaque langue se déplace vers l'ancre de contenu parallèle tandis que la moitié arrière, la tête de projection et la tour de vision restent gelées (Section 6). Conformément à l'hypothèse de trajectoire, le tronc remodèle la géométrie par couche (section 8) et récupère une fraction substantielle de la récupération LRL sur XM3600 et trois autres bancs d'essai tout en préservant les performances HRL (section 7). Nous considérons cela comme une preuve convergente pour l'hypothèse de trajectoire, et non comme une re-dérivation du patch : un patch à une seule ligne de même profondeur récupère bien moins que le tronc, tandis que le patch de couche profonde atteint une référence anglaise à source unique que le tronc n'atteint pas, et un centroïde multi-HRL dépasse même cela (Section 5.2).

Portée de l'affirmation causale. Ce que nous établissons est une localisation interventionnelle au sein d'encodeurs entraînés : dans un encodeur publié fixe, la défaillance liée à l'alignement peut être localisée sur, et réparée à travers, la trajectoire de propagation avant de l'état caché de l'EOS. Nous ne prétendons pas avoir une explication causale complète de la raison pour laquelle cette divergence survient pendant le pré-entraînement; la prévalence des données, la tokenisation, le régime d'attention et la dynamique d'optimisation restent tous des causes en amont candidates (section 9).

## Contributions.

Rejet du déplacement de biais linéaire. LEACE efface la direction d'identification de la langue et INLP l'atténue fortement, mais la récupération LRL reste dans les ±1,5 pp de la référence et aucune moyenne de niveau ne se déplace de plus de 2,2 pp.

La localisation mécaniste. Le patchage d'activation en position EOS avec trois contrôles localise le facteur causal d'alignement dans la trajectoire de propagation avant de l'état caché EOS et rétablit la récupération LRL au niveau de la référence anglaise sur les encodeurs causaux et bidirectionnels.

Corroboration à l'apprentissage. Un tronc de couche frontale produit des gains LRL substantiels sur quatre bancs d'essai et remodèle la similarité interlingue par couche comme prévu, en ciblant le même objet de niveau trajectoire que le patch sans s'y réduire.

Portée. Nous étudions l'encodeur de texte dans les modèles image-texte à double encodeur. Les deux encodeurs principaux de l'article couvrent les principales variantes architecturales de la famille (MetaCLIP-2 causal ; SigLIP-2 bidirectionnel), et trois encodeurs supplémentaires (AltCLIP, NLLB-CLIP-L, mSigLIP ; Annexe J) testent la généralisation inter-familles. Les VLM génératifs et les dynamiques d'apprentissage sont hors de portée.

## 2 Travaux connexes

## Géométrie de représentation et effacement de concept.

Le fossé de modalité texte-image a été caractérisé par Liang et al. (2022). Les analyses de représentations interlingues utilisant le sondage linéaire (Conneau et al., 2020b; Pires et al., 2019) et le CKA (Kornblith et al., 2019) suggèrent une structure de sous-espace universelle (Chang et al., 2022; Huh et al., 2024). LEACE (Belrose et al., 2023), ainsi que les travaux antérieurs INLP (Ravfogel et al., 2020) et all-but-the-top (Mu et al., 2017), fournissent un effacement linéaire de concept sous forme fermée ; des résultats de débiasage connexes montrent qu'un concept linéairement extractible n'a pas besoin d'être causal. Motivée par des travaux antérieurs sur la géométrie, la section 4 applique un tel effacement aux plongements d'encodeur multilingue vision-langage jusqu'au rang 128 et ne trouve aucune preuve que la direction d'identification de la langue soit porteuse.

Patching d'activation et distillation par encodeur partiel. La substitution d'activation en position EOS est un cas particulier du patching de l'interprétabilité mécaniste (Vig et al., 2020; Meng et al., 2022; Wang et al., 2023), lié à la "chirurgie linguistique" des couches intermédiaires des LLMs multilingues (Lopo et al., 2025). La section 5.1 adapte le patch à la récupération à double encodeur avec des contrôles de contenu parallèle et de contenu aléatoire, séparant le sauvetage substantiel de la tautologie de position groupée. Le tronc de la section 6 adapte la distillation multilingue de plongements de phrases (Reimers et Gurevych, 2020) à un cadre à encodeur partiel (front-M uniquement, InfoNCE plus cosinus à ancrage centroïde plutôt que MSE) ; son nouvel élément est qu'il cible le lieu de trajectoire identifié par le patch. Le boost de moyenne HRL dans la section 4.1 est cohérent avec la réduction de variance des méta-plongements (Coates et Bollegala, 2018).

Sources de données. XM3600 (Thapliyal et al., 2022) porte la récupération principale et toutes les sondes par couche/moitié arrière ; Flickr30k-200 et XTD-200 (Visheratin, 2023), et Babel-ImageNet (Geigle et al., 2024) fournissent la réplication inter-benchmark (Appendice D) ; FLORES-200 devtest (NLLB Team et al., 2022) avec COMET-22 (Rei et al., 2022) servent uniquement de corpus parallèle de référence et de métrique pour la vérification de la qualité du traducteur GLM-5.1 sélectionnant le groupe d'entraînement de 11 langues (Appendice C).

## 3 Configuration et Notation

Modèles et états. Nous utilisons deux encodeurs : MetaCLIP-2 Worldwide-Huge (Chuang et al., 2025), une tour de texte à attention causale de 24 blocs avec un EOS dynamique à l'identifiant de token 2 et un contexte de 77 tokens, et SigLIP-2 SO400M (Tschannen et al., 2025), une tour de texte à attention bidirectionnelle de 27 blocs avec un EOS collant à la position -1 et un contexte de 64 tokens. Chacun est évalué comme figé (poids publiés) et calibré par tronc (les M premiers blocs de l'encodeur de texte remplacés par un tronc aligné en traduction ; M=4 pour MetaCLIP-2 et M=3 pour SigLIP-2 ; Section 6).

Notation. Soit E : X → R<sup>D</sup> l'encodeur de texte, décomposé comme E = π∘φ<sub>N−1</sub>∘···∘φ<sub>0</sub>, avec les N blocs numérotés à partir de 0 et π la tête de projection incluant le LayerNorm final. Pour une légende tokenisée x<sup>L</sup> dans la langue L, soit H<sub>k</sub>(x<sup>L</sup>) ∈ R<sup>n<sub>L</sub>×d</sup> la matrice des états cachés après k blocs, h<sub>k</sub>(x<sup>L</sup>) ∈ R<sup>d</sup> sa ligne regroupée (EOS), et t<sub>L</sub>(x) := E(x<sup>L</sup>) le plongement textuel de sortie. Le bloc ℓ émet H<sub>ℓ+1</sub>, donc ℓ = N−1 est l'entrée du projecteur et ℓ = N−4 laisse trois blocs. La calibration du tronc (Section 6) remplace φ<sub>0</sub>, . . . , φ<sub>M−1</sub>, donc son état de profondeur-M est H<sub>M</sub>, ligne regroupée h<sub>M</sub>.

Trajectoire et sa divergence. La trajectoire de propagation d'une légende est la séquence d'états cachés de lignes regroupées (h<sub>1</sub>(x<sup>L</sup>), . . . , h<sub>N</sub> (x<sup>L</sup>)) qu'elle produit, et nous mesurons à quelle distance la trajectoire de la langue L s'écarte de son homologue parallèle anglais par

p03-02.png

avec x variant sur les groupes de légendes parallèles. L'équation 1 est invariante à la rotation et à l'échelle par couche de hℓ+1; le résidu r(L) de la section 6 est son homologue non normalisé ℓ<sub>2</sub> à la profondeur unique M, où une distance absolue est nécessaire.

Les langues et les données. Le pool de langues contient 11 langues : HRL-6 (anglais [en], français [fr], allemand [de], espagnol [es], chinois [zh], coréen [ko]) et LRL-5 (bengali [bn], filipino [fil], hindi [hi], swahili [sw], télougou [te]). Les LRL-5 sont le sous-ensemble des sept langues à faibles ressources désignées par Wang et coll. (2026) en fonction de la prévalence WebLI-100B (0,001–0,267 %, indépendante de la récupération); l’hébreu et le maori sont exclus parce que l’hébreu n’est pas couvert par notre protocole XM3600/Flickr30k-200/XTD-200, et que le maori n’atteint pas la barre de qualité du traducteur COMET-22 ≥ 0,82 selon GLM-5.1 et GPT-5.2 (annexe C). Toutes les autres langues du pool apparaissent dans les partitions de test standard de XM3600 (Thapliyal et al., 2022), et Flickr30k-200 et XTD-200 (Visheratin, 2023) (Annexe D). Les expériences mécanistes image–texte utilisent le sous-ensemble de récupération de 1 000 images de XM3600, de sorte que les paires interlingues partagent le contenu et l'ancrage visuel.

## 4 L'orientation linguistique linéaire

Nous établissons deux faits concernant t<sub>L</sub>(x) : l'identité linguistique est linéairement extractible, et la moyenne interlingue améliore la récupération même sur le pool HRL. Une explication naturelle est que la moyenne annule cette direction et que la même direction bloque la récupération LRL; LEACE teste ce lien et ne le soutient pas, suggérant un symptôme plutôt qu'un facteur causal d'alignement.

## 4.1 Identifiabilité linguistique du plongement projeté

Nous entraînons les classifieurs sur des légendes traduites issues du corpus COCO et testons sur XM3600 disjoint pour éviter les motifs de surface spécifiques au corpus. GPT-5.2 a produit des traductions dans les 13 langues de la sonde; ces fichiers seront publiés avec la base de code, de sorte que la sonde est reproductible sans accès au traducteur (Annexe G.2). Un classifieur de régression logistique à 13 voies sur t<sub>L</sub>(x) ∈ RD détecte la langue source avec une exactitude de 99,8 % sur MetaCLIP-2 et de 99,7 % sur SigLIP-2 (hasard 1/13 ≈ 7,7 %) ; les SVM linéaires et les MLP à une seule couche cachée atteignent 96–98 %, donc le signal n'est pas spécifique au classifieur. Une sonde par couche montre le signal à partir de ℓ=0, pas seulement après la tête de projection : MetaCLIP-2 reste à 96–99 %, tandis que SigLIP-2 reste à 71–83 % car l'attention bidirectionnelle répand le signal à travers les positions (courbes complètes dans l'Appendice G.2).

p04-01.png

Tableau 1 : Ablation de LEACE sur XM3600 (1 000 images, 11 langues entraînées). Les entrées sont i2t R@1 en % pour le plongement original, le plongement projeté par LEACE et l'ablation orthogonale aléatoire de même rang (I −V V ⊤). LEACE réduit l'exactitude du classifieur à une valeur aléatoire (∼ 99,8 % → 3–5 %, valeur aléatoire 1/13 ≈ 7,7 %), tandis que la récupération change de ≤ 1,5 point de pourcentage et correspond à rand-remove-12. Les points de contrôle INLP rapportés {12, 64, 128} reproduisent cela ; le balayage complet inclut en outre le rang 32 (Annexe G.3).

Amélioration de la moyenne HRL. La moyenne des six plongements HRL d'une légende parallèle améliore la récupération de MetaCLIP-2 de +17,4 points de pourcentage sur XM3600 (78,1 → 95,5 sur HRL-6 ; Annexe G.7). Ceci se généralise : la moyenne du pool HRL donne +5,6 à +38,5 pp sur cinq encodeurs multilingues vision-langage (MetaCLIP-2, SigLIP-2, AltCLIP, NLLB-CLIP-L, mSigLIP) sur XM3600 et Flickr30k-200 (Visheratin, 2023), et la moyenne du pool LRL est positive dans chaque cellule (encodeur, banc d'essai), avec ≥ +10 pp sur le pool LRL uniquement (Annexe G.8) ; la géométrie du centroïde derrière le boost — dispersion du pool, normes de pré-normalisation, similarité centroïde–image — se trouve dans l'Annexe G.10. Si l'amélioration provient de l'annulation de la direction d'identité linguistique dans la Section 4.1, l'effacement de cette direction devrait produire un relèvement similaire ; nous testons cela avec LEACE.

## 4.2 LEACE : Effacement de la direction linéaire de la langue

LEACE (Belrose et al., 2023) renvoie le projecteur de forme fermée à perturbation minimale P<sub>lang</sub> sous lequel aucun classifieur linéaire ne dépasse le hasard sur la sortie de l'effaceur. Il fait passer l'exactitude du classifieur de ≥ 99% à celle du hasard, mais la récupération image-texte change de ≤ 1,5 point de pourcentage et correspond à une ablation orthogonale aléatoire de même rang (rand-remove-12, I −V V ⊤; Tableau 1). La projection itérative à espace nul de rang supérieur (INLP, Ravfogel et al., 2020) donne le même schéma : aux rangs {12, 64,128}, l'effacement au rang 128 abaisse le classifieur à 37–50 %, mais la récupération LRL change toujours de ≤ 1,5 pp et aucune moyenne de niveau de plus de 2,2 pp (annexe G.3). Ainsi, la direction de langue est récupérable, mais sa suppression n'apparaît pas comme une cause de récupération jusqu'au rang 128.

Concilier le gain du moyennage et le résultat nul de LEACE. La redondance de contenu exploitée par la moyenne et la direction langue-identité effacée par LEACE semblent occuper différents sous-espaces (annexe G.7). Le déplacement de biais linéaire n'est pas étayé jusqu'au rang 128, tandis que le régime non linéaire reste non concluant sous un effaceur MLP adversarial (Annexe I.6) ; le biais détectable doit donc être interprété comme un encodage d'identité linguistique, et non comme la cause de l'écart de récupération.

## 5 Localisation du locus sur la trajectoire de propagation avant

La section 4 a montré que l'effacement de la direction linéaire de la langue au niveau du plongement du texte de sortie laisse la récupération LRL dans une plage de ±1,5 point de pourcentage, de sorte que cette direction est peu susceptible d'être le seul facteur causal d'alignement ; nous inspectons donc la trajectoire du chemin avant de l'encodeur avec un patching d'activation à ligne unique (Vig et al., 2020 ; Meng et al., 2022).

## 5.1 Protocole

Pour la langue cible T et la langue source A,

p04-02.png

où ˜Hℓ+1 est Hℓ+1(xT ) avec sa ligne regroupée remplacée par hℓ+1(xA ) et toutes les autres lignes conservées ; les blocs suivants restent inchangés, il s'agit donc d'une intervention de type flux résiduel à ligne unique.

Pour chaque ligne image-légende XM3600 (n=1 000), nous mettons en cache hℓ+1(xen) de la légende anglaise parallèle à chaque bloc ; pour chaque T ̸= en et couche de patch à pas de 2 ℓ, nous ne substituons que la ligne EOS de la cible et évaluons par rapport à la galerie de plongements d'image fixe. L'ancre parallèle-anglaise est la référence EN-swap, et la substitution gaussienne aléatoire appariée en norme est le contrôle de base.

## 5.2 Courbes de sauvetage

Courbes de sauvetage. La figure 1 montre le balayage du patch MetaCLIP-2. Nous mettons en avant ℓ = N−4, qui traverse trois blocs de la moitié arrière non modifiés : en moyenne sur le pool LRL-5, la récupération passe de 44,1 % à 73,4 % (+29,3 pp), le swahili de 22,1 % à 69,1 % et le filipino de 39,9 % à 73,5 %. La meilleure couche unique ajoute peu (Swahili 71,0% à ℓ = 22). Le bootstrap de cluster (B=1 000 rééchantillonnages de lignes, l'appariement préservé) donne des IC à 95 % de [+45,5, +52,2] pour le swahili et [+30,1, +37,1] pour le filipino à leurs meilleures couches (22, 20 ; Annexe I.4). Le contrôle gaussien aléatoire à norme correspondante fait chuter la récupération (HRL ∼ 80 → 8,5 %, LRL → 1,6 %), donc le sauvetage est spécifique au signal plutôt qu'entraîné par la norme ; SigLIP-2 montre le même schéma avec des deltas plus importants car ses références LRL sont plus basses. Contrairement au pic confiné à la couche typique des travaux antérieurs sur les patchs (Wang et al., 2023), la courbe s'améliore vers la région quasi-finale et tend à se réduire lorsque plus de blocs de la moitié arrière de la langue cible suivent le patch ; parce que ℓ = N−1 est en partie une tautologie de regroupement (voir ci-dessous), le point de contrôle non tautologique clé est ℓ = N−4. Le Tableau 2 rapporte le sauvetage par niveau à ℓ = N−4 et l'échec du contrôle aléatoire pour les deux encodeurs.

p05-01.png

Figure 1 : R@1 moyen par niveau de XM3600 image-à-texte (1 000 images) à travers les couches ℓ de EOS-patch pour MetaCLIP-2 figé ; ligne en pointillés : référence en anglais mono-source (69,4 %).

p05-02.png

Tableau 2 : XM3600 i2t R@1 (%), de la référence au patch ℓ=N−4, moyenne au sein des cibles HRL et LRL non anglaises (n=5 chacune). La meilleure couche ℓ⋆ ajoute ≤ +4,2 pp au-delà de ℓ=N−4 (pics LRL 74,3/70,8). Réf. EN : référence anglaise à source unique ; contrôle aléatoire : EOS gaussien apparié à ℓ⋆. IC : Annexe I.4.

Dissocier la tautologie de position regroupée du sauvetage substantiel. À ℓ = N−1, la ligne EOS est l'entrée regroupée du projecteur, ce qui fait de la substitution une borne supérieure quasi tautologique. Trois contrôles séparent ce point d'extrémité du sauvetage substantiel: (a) un patch non-EOS au milieu de la phrase à ℓ = N−1 laisse la récupération LRL essentiellement inchangée ; (b) le patch EOS à ℓ = N−4 traverse trois blocs de la moitié arrière non modifiés et sauve toujours le swahili 22,1 → 69,1 % et le filipino 39,9 → 73,5 % sur MetaCLIP-2 ; et (c) un EOS anglais aléatoire à ℓ = N−4 fait chuter la récupération en dessous de la référence (MetaCLIP-2 LRL 44,1 → 7,7 ; SigLIP-2 21,7 → 5,2). Ainsi, le sauvetage repose sur une structure anglaise à contenu parallèle, et pas simplement sur un vecteur issu de la distribution anglaise. Les chiffres complets par langue et par couche se trouvent à l'annexe I.

Généralisation au-delà de l'anglais. Le sauvetage n'est pas spécifique à l'anglais: à ℓ = N−4, un EOS français parallèle élève le swahili à 78,7% (contre 69,1% de l'anglais à la même profondeur), et la moyenne des six états EOS HRL l'élève à 88,0%, au-dessus de la référence anglaise à source unique. Ceci est cohérent avec l'hypothèse de la trajectoire : si l'alignement dépend de la position de l'état caché EOS le long d'un cône de contenu parallèle, un centroïde multi-HRL peut se situer plus près de l'intérieur du cône que n'importe quel EOS unique et agir comme une source à variance réduite, analogue au moyennage de la sortie du projecteur (Section 4.1). Le niveau anglais à source unique est donc une référence EN-EOS-swap, et non une limite supérieure stricte: à ℓ = N−4, le patch anglais-EOS amène le swahili essentiellement à la référence EN (69,1 vs. 69,4; −0,3 pp), tandis que 71,0% est le pic séparé de la meilleure couche anglais-EOS à ℓ = 22. Les chiffres complets se trouvent dans l'Appendice I.5.

## 6 Étalonnage du tronc : une intervention contrôlée

Les sections 4–5 excluent une hypothèse de biais linéaire de sortie et pointent plutôt vers la trajectoire de propagation avant par langue de l'état caché EOS. La calibration du tronc teste cela en réajustant les M premiers blocs afin que leurs sorties de profondeur-M, après la moitié arrière gelée, se déplacent vers une cible partagée à contenu parallèle. Nous choisissons la profondeur M comme le point le plus précoce tractable sur cette trajectoire : les blocs avant sont entraînables et la moitié arrière est gelée. Nous nous demandons si la mise en forme de cet état donne une augmentation de la récupération au niveau de la population ; sa magnitude n'a pas besoin de correspondre au patching à une seule ligne, qui utilise le contenu parallèle oracle à l'inférence et agit plus profondément le long de la trajectoire (Annexe I.1).

Architecture et objectif. Soit M la profondeur des couches avant (M=4 pour MetaCLIP-2, M=3 pour SigLIP-2 ; balayage dans l'annexe F). L'encodeur de texte calibré par le tronc remplace les blocs {φ<sub>0</sub>,..., φ<sub>M−1</sub>} par des copies entraînables {φ′<sub>0</sub>,..., φ′<sub>M−1</sub>} initialisées à partir des poids gelés (réglage fin en douceur; ablation de réinitialisation en dur dans l'annexe G.6), tandis que la moitié arrière φ<sub>M</sub>,..., φ<sub>N−1</sub>, le projecteur π, et la tour de vision restent gelés. La perte est à la sortie projetée calibrée, pas directement à la profondeur M:

p06-01.png

Ici, z<sup>L</sup><sub>g</sub> := E<sub>cal</sub>(x<sup>L</sup><sub>g</sub>) est le plongement projeté calibré de la légende en langue L dans le groupe parallèle g, et a<sub>g</sub> est l'ancre à encodeur gelé pour ce groupe : la moyenne renormalisée des plongements gelés normalisés sur l'ensemble d'ancrage A (écrit en Annexe B). Les plongements sont normalisés en ℓ<sub>2</sub>, donc le produit interne est le cosinus. Canoniquement, A est l'ensemble des 11 langues entraînées ; nous le sélectionnons sur un critère conjoint — l'alignement cosinus et centroïde apparié le plus fort à l'entraînement pour une récupération LRL proche de la meilleure sur l'ensemble de test — et nous étudions par ablation les variantes HRL-6 uniquement et anglais uniquement dans l'annexe F. Comme les gradients traversent la moitié arrière gelée, le tronc ne peut remodeler que l'état de profondeur M ; la sonde de sensibilité ci-dessous fournit une enveloppe de cohérence.

Données d'entraînement et hyperparamètres. L'entraînement utilise des groupes de traduction parallèle en texte seul sur l'ensemble de 11 langues : les légendes en anglais d'un sous-ensemble de 1M légendes de CC12M (Changpinyo et al., 2021) sont traduites par GLM-5.1, une version mineure de la famille GLM-5 (GLM-5 Team et al., 2026). Nous entraînons avec 128 groupes de légendes pour 20 000 étapes AdamW, lr 1,2×10<sup>−4</sup> (MetaCLIP-2) / 2,4×10<sup>−4</sup> (SigLIP-2), et ∼ 50M / ∼ 40M paramètres entraînables. La recette complète et le pseudocode se trouvent dans l'annexe B.

Vérification de la qualité de traduction. Sur le pool entraîné, GLM-5.1 atteint une qualité COMET-22 par langue de 0,816–0,905 ; l'hindi est le cas limite sous GLM-5.1 (0,816) et dépasse la barre ≥ 0,82 sous GPT-5.2, tandis que les dix autres langues du pool entraîné la dépassent sous les deux (Annexe C). L'évaluation en aval utilise le banc d'essai nativement multilingue XM3600 et d'autres bancs d'essai traduits professionnellement (Annexe D), donc les données de traduction parallèle n'entrent que par l'objectif d'entraînement.

Pont de Lipschitz de la perte d'espace projetée à l'intervention en profondeur-M. La perte est calculée à la sortie projetée, mais seuls les M premiers blocs sont entraînables ; la moitié arrière ψ := π∘φ<sub>N−1</sub>∘···∘φ<sub>M</sub> est une application fixe des matrices d'état caché de profondeur M vers les plongements projetés, sondée le long de la ligne regroupée, les autres lignes étant fixes. Définir le résidu de profondeur-M par langue

p06-03.png

prenant les deux termes dans le même état, de sorte que r(en) = 0. L'objectif du tronc cible a<sub>g</sub>, l'ancre projetée de 11 langues de l'Équation 5. Écrivez E<sup>L←en</sup><sub>cal</sub>(x) := ψ(H̃<sub>M</sub>(x<sup>L</sup>; en)) pour le contre-factuel de ligne regroupée, dans lequel la matrice de profondeur-M calibrée de x<sup>L</sup> conserve chaque ligne non regroupée et prend la ligne regroupée en anglais calibrée. Si ψ est K-Lipschitz le long de cette coordonnée sur les états produits par le tronc et leurs contrefactuels de ligne regroupée, alors en espérance

p06-04.png

Les deux entrées diffèrent uniquement dans la ligne regroupée, et ce de manière exactement égale au résidu de l'Équation 3. Il concerne donc uniquement la composante de la ligne regroupée : il ne borne pas la divergence complète de la langue vers l'anglais, car les lignes non regroupées diffèrent également. Nous l'interprétons comme une enveloppe de cohérence, et non comme une preuve d'identifiabilité ; la réciproque ne découle pas de la K-Lipschitzité et nécessiterait une hypothèse de bi- ou d'inverse-Lipschitzité que nous n'établissons pas. Comme seuls les blocs avant sont entraînables, la perte ne peut agir que par l'intermédiaire de la distribution de profondeur-M. Les rapports de sensibilité échantillonnés sont en moyenne de 0,27 à 0,46 pour les deux encodeurs et les deux états, et la dispersion par langue de ρ̄L · r(L) par rapport à l’étalonnage du tronc ∆R@1 est modérée (Pearson 0,55 à 0,69; Annexe H). Dans cette enveloppe, l'optimisation au niveau du projecteur est opérationnellement une intervention de profondeur M — le point entraînable le plus précoce sur la trajectoire identifiée par les Sections 4–5.

## 7 Récupération comme preuve du diagnostic

Le diagnostic de trajectoire de propagation (Section 5) prédit que la récupération devrait se rétablir si la calibration du tronc tire l'état caché de profondeur M de chaque langue vers une ancre de contenu parallèle. Nous testons cette prédiction à travers la récupération par langue sur XM3600, la réplication multi-benchmark et la réplication avec encodeur supplémentaire, en utilisant l'ampleur du gain, la couverture linguistique et la propagation à travers la moitié arrière gelée comme preuves.

p07-01.png

Tableau 3 : R@1 (%) image-à-texte par langue sur le sous-ensemble de 1 000 images XM3600, figé vs. calibré par le tronc. Le texte en gras indique une augmentation calibré vs. figé ≥ +5 pp.

Récupération par langue avec XM3600. La calibration produit des gains à deux chiffres en LRL dans 6 des 10 paires langue–modèle : deux sur MetaCLIP-2 (sw +20,0, fil +12,8) et quatre sur SigLIP-2 (bn +12,5, fil +18,1, sw +23,3, te +26,7), tandis que le R@1 HRL est préservé ou légèrement amélioré (Tableau 3) ; allemand sur SigLIP-2 augmente également de +10,1 points de pourcentage par rapport à une référence HRL faible (33,7 → 43,8).

Réplication inter-benchmarks. L'étalonnage du tronc ne semble pas surajuster le XM3600 : ∆ est positif sur Flickr30k-200, XTD-200, XM3600 et Babel-ImageNet pour les deux encodeurs (tableau 4). Sur les quatre benchmarks, le pool LRL-5 progresse de +7,8 pp sur MetaCLIP-2 et de +14,9 pp sur SigLIP-2, tandis que le pool HRL-6 progresse légèrement (+1,7 / +3,0 pp). Les analyses par langue se trouvent en Annexe E ; CVQA (style QA) est en Annexe D.

Réplication sur des encodeurs vision-langage supplémentaires. Le diagnostic et la recette de tronc sont également transférés à AltCLIP, NLLB-CLIP-L et mSigLIP (annexe J), qui diffèrent de la paire principale en termes de mise en commun, d'échelle de tour de texte et d'objectif de pré-entraînement. Le patchage de la ligne du Pooler à ℓ=N−2 sauve substantiellement la récupération LRL, et le même tronc de couche frontale récupère +10 à +37 pp sur LRL XM3600 et +9 à +51 pp sur LRL Flickr30k-200. Ces résultats suggèrent que le phénomène et l'intervention ne sont pas spécifiques à la paire MetaCLIP-2/SigLIP-2.

p07-02.png

Tableau 4 : ∆ d'étalonnage du tronc dans la performance moyenne par niveau (pp), par banc d'essai, pour les deux encodeurs (ancrage canonique de 11 langues). La métrique est i2t R@1 pour Flickr30k-200, XTD-200 et XM3600, et l'exactitude de top-1 pour Babel-ImageNet. La ligne XM3600 correspond à la suite d'évaluation complète de 3 600 images, et non au sous-ensemble de 1 000 images du Tableau 3. Tableau complet incluant CVQA en Annexe D ; détails par langue en Annexe E.

## 8 Analyse géométrique par calibration du tronc

Patching (Section 5.1) a localisé le facteur causal d'alignement le long du chemin avant, et le tronc (Section 6) teste le même diagnostic à l'entraînement. Nous utilisons l'état calibré comme comparaison contrôlée pour caractériser comment la calibration du tronc change la géométrie par couche. Plus précisément, nous calculons la CKA interlingue (Kornblith et al., 2019), une similarité invariante par rotation, à chaque bloc de l'encodeur de texte sur 1 000 légendes alignées avec des images de XM3600. Nous suivons les similitudes HRL↔HRL et HRL↔LRL, moyennées sur les paires non ordonnées pertinentes; leur écart sert de contrepartie géométrique de l'écart de niveau de récupération. Les corroborations Top-K Jaccard et de l'écart de modalité sur le même ensemble de légendes XM3600 sont rapportées en Annexe G.

La géométrie figée. À l'état figé, le CKA intra-HRL et HRL–LRL augmente généralement avec la profondeur, mais la courbe intra-HRL reste plus élevée. Au dernier bloc de texte, le CKA intra-HRL/HRL–LRL est de 0,575/0,458 sur MetaCLIP-2 et de 0,388/0,302 sur SigLIP-2 ; près de l'entrée du projecteur, la courbe intra-HRL est constamment ≈ 0,10–0,12 au-dessus de la courbe HRL–LRL. Cela reflète l'écart entre les niveaux de récupération : au dernier bloc, une légende LRL reste plus éloignée de son parallèle HRL que deux parallèles HRL ne le sont l'un de l'autre.

Ce que la calibration du tronc apporte comme changements. L'étalonnage du tronc augmente le CKA HRL–LRL à l'entrée du projecteur et réduit l'écart avec la courbe intra-HRL. Sur MetaCLIP-2, HRL–LRL CKA augmente de 0,458 à 0,556 à ℓ=23 (+0,10); sur SigLIP-2, il augmente de 0,302 à 0,451 à ℓ=26 (+0,15). Bien que seuls les M premiers blocs soient entraînés, l'élévation apparaît au bloc final, ce qui étaye le mécanisme du tronc : remodeler la moitié antérieure peut déplacer les états de profondeur M vers une région que la moitié postérieure gelée projette sur une similarité interlingue plus élevée. Ceci est cohérent avec l'hypothèse de la trajectoire (Section 5) : décaler la représentation de profondeur-M peut suffire lorsque la moitié arrière gelée reste compétente sur la région décalée.

p08-01.png

Figure 2 : CKA interlingue par couche sur 1 000 légendes alignées sur des images de XM3600 et 11 langues entraînées. Ligne pleine : figé ; ligne en pointillés : calibré par le tronc. La zone ombrée marque les blocs avant entraînés par le tronc (ℓ < M ; M=4 sur MetaCLIP-2, M=3 sur SigLIP-2). Les courbes montrent les moyennes intra-groupe HRL–HRL et inter-groupe HRL–LRL. À l'état figé, HRL–LRL se situe en dessous de HRL–HRL ; après calibration, HRL–LRL augmente à l'entrée du projecteur sur les deux encodeurs (nombres dans le corps du §8).

Comment la calibration atteint les blocs ultérieurs. Seuls les premiers M blocs sont entraînés, donc l'effet sur les N −M blocs qui suivent est ce que le tronc doit expliquer. Quatre mesures convergent : le CKA interlingue augmente à l'entrée du projecteur (ci-dessus), le résidu de profondeur-M r(L) et l'enveloppe de ligne regroupée de l'Équation 4 en rendent partiellement compte (Annexe H), la moitié arrière gelée répond moins au changement de ligne regroupée lorsqu'elle est calibrée, et la divergence dℓ(L) de l'Équation 1 chute à chaque profondeur avec l'écart de niveau passant de 0,119 à 0,022 sur MetaCLIP-2 et de 0,143 à 0,045 sur SigLIP-2. L'annexe G.11 rassemble ces éléments avec une figure de dℓ(L) gelée versus calibrée, et indique les points de référence : sur l'entrée générale, la calibration récupère partiellement le mode de défaillance corrigé par le patch, tandis que le patch profond et un centroïde multi-HRL de même profondeur sont plus efficaces.

Divergence et prévalence dans le pré-entraînement. La divergence que cette section suit est également la quantité qui s'aligne avec le volume des données d'entraînement préalable : parmi les dix langues non anglaises entraînées, le proxy de prévalence WebLI-100B corrèle négativement avec le résidu de profondeur-M gelé (Spearman −0.88 sur MetaCLIP-2, −0.64 sur SigLIP-2 ; Annexe G.9). Nous interprétons cela comme un contexte corroborant plutôt qu'une seconde découverte : n=10, et la prévalence co-varie avec la qualité du corpus et la couverture du tokeniseur, donc elle ne peut pas séparer ces hypothèses (Section 9).

Portée et limites. CKA mesure la similarité textuelle interlingue à chaque couche, et non l'alignement image-texte directement. Nous l'utilisons donc comme la quantité géométrique par laquelle l'hypothèse de trajectoire prédit la récupération d'alignement, et non comme une métrique d'alignement autonome. Les échelles Top-K Jaccard et d'écart de modalité sur les mêmes légendes XM3600 alignées sur l'image sont présentées à l'annexe G.

## 9 Discussion

Pourquoi deux interventions, pas une. Le patch (Section 5.1) fournit le test causal le plus propre — le remplacement d'une seule ligne donne une récupération complète et le bruit la détruit — mais nécessite une légende parallèle en anglais pour chaque requête ; l'étalonnage (Section 6) n'en a pas besoin, et n'est pas une forme paramétrée de celui-ci : à la profondeur d'étalonnage, un patch d'une seule ligne déplace LRL de seulement +1,4 / -0,1 pp, contre +9,6 / +17,1 pour l'étalonnage (Annexe I.1). Le pool entraîné rend déjà l'asymétrie concrète: à ℓ=N−4, le patch élève le LRL de MetaCLIP-2 à 73,4% alors que le tronc atteint 53,7%, parce que le patching reçoit un contenu parallèle à l'inférence tandis que le tronc doit généraliser à partir d'une supervision de traduction, et l'Équation 4 ne couvre que sa composante de ligne regroupée (Appendice H).

Ce qu'est le biais linéaire. Une direction linéaire d'identification linguistique est apprise (> 99% d'exactitude du classifieur), pourtant son effacement laisse la récupération LRL dans une fourchette de ±1,5 pp jusqu'au rang 128, donc elle est causalement dissociable de la structure pertinente pour la récupération. Le facteur causal d'alignement est mieux décrit comme la trajectoire non linéaire et dépendante de la profondeur des états cachés EOS : le biais et l'alignement coexistent linéairement, et la défaillance est structurelle plutôt qu'un déplacement.

Divergence de trajectoire comme limite de distribution de la moitié arrière. Les cadrages de trajectoire et de distribution de la moitié arrière décrivent la même observation : les chemins par langue quittent la région d'état caché de HRL sur laquelle la moitié arrière est compétente. Cela explique les deux interventions : un état caché de distribution de HRL à un bloc profond restaure la compétence de la moitié arrière sous patching, tandis que le tronc ramène les états de la moitié avant vers cette région. Nous utilisons le cadrage par trajectoire parce que la divergence est par langue et localisée le long de la propagation avant ; la différence tient principalement à l'accent narratif.

Causes alternatives en amont. Nos interventions localisent l'endroit où l'échec s'exprime dans un encodeur entraîné, pas ce qui l'a produit, et trois candidats restent plausibles. Tokenisation : le surplus de tokens par rapport à l'anglais est de 1,19–1,44 pour les LRL entraînés sur MetaCLIP-2 mais de 1,59–2,83 sur SigLIP-2, donc les légendes LRL consomment une plus grande part du contexte fixe ; pourtant l'allemand est le HRL le plus faible de SigLIP-2 avec un surplus de 1,31, et la calibration le relève de +10,1 pp sans toucher au tokeniseur. Régime d'attention : un bloc avant réinitialisé est partiellement absorbé par le causal MetaCLIP-2 mais s'effondre dans le bidirectionnel SigLIP-2 à chaque profondeur (Annexe G.6), donc le régime gouverne la distance à laquelle une modification de la moitié avant se propage—bien que l'ordre des niveaux se reproduise dans chaque régime de pooling que nous testons (Annexe J). Dynamique d'optimisation et volume de données: la prévalence de pré-entraînement est corrélée négativement avec la divergence de la moitié avant (section 8), ce qui est cohérent avec un signal de gradient LRL éparse laissant le chemin avant non corrigé, mais la prévalence co-varie avec la qualité du corpus et la couverture du tokeniser dans notre pool. Séparer ces hypothèses nécessite des pré-entraînements contrôlés, ce qui est hors de portée ici : l'affirmation de cet article est la localisation interventionnelle, pas l'explication.

Protocole de diagnostic pour les nouvelles versions d'encodeurs multilingues vision-langage. Ces mesures forment une liste de contrôle sans réentraînement pour les nouveaux encodeurs multilingues vision-langage : le CKA interlingue par couche (Section 8) diagnostique la trajectoire du chemin avant ; LEACE sur le plongement textuel de sortie (Section 4) teste l'hypothèse de déplacement de biais linéaire ; le balayage EOS-patch à ℓ ∈ {N−4, N−1} avec des contrôles parallèle-EN / aléatoire-EN / milieu-de-token (Section 5.1) sépare le sauvetage substantiel de la tautologie de position regroupée ; et la sensibilité de la moitié arrière par langue (Annexe H) caractérise sa réponse locale de ligne regroupée. Nous validons la liste de contrôle sur MetaCLIP-2 et SigLIP-2 et la reproduisons sur AltCLIP (XLM-R-Large CLS, 24L), NLLB-CLIP-L (code de langue M2M100, 24L) et mSigLIP (SigLIP-base sticky-EOS, 12L), qui couvrent différents régimes de mise en commun et différentes échelles de tours de texte ; Annexe J. L'extension aux encodeurs de texte de VLM génératifs tels que BLIP-2 et EVA-CLIP-multilingual reste un travail futur.

## 10 Conclusion

L'identité linguistique linéairement extractible à la sortie et le mécanisme causal d'alignement sont des phénomènes différents. L'effacement du concept supprime la direction de l'identité avec peu de changement à la récupération ; le facteur causal semble être la trajectoire par langue de la propagation avant de l'état caché mis en commun. Une substitution d'une seule ligne à partir d'une ancre de contenu parallèle trois blocs avant le projecteur rétablit la récupération LRL sur les encodeurs causaux et bidirectionnels, tandis qu'un tronc de couche avant corrobore le diagnostic et redessine la géométrie comme prévu.

Pour la conception multilingue à double encodeur, cela suggère d'intervenir sur la trajectoire plutôt que sur le plongement de sortie : la dérive par langue s'exprime à l'état de fin de séquence de profondeur-M, ce qui fait des blocs avant un site de correction tandis que la moitié arrière reste figée. Le résultat fournit une explication par la trajectoire de propagation de la divergence interlingue à travers les variantes testées—causale, bidirectionnelle, agrégation CLS et agrégation par code de langue—et nous publierons le protocole EOS-swap, la sonde de sensibilité par langue et le pipeline de tronc comme diagnostics indépendants des benchmarks.

Il reste deux étapes: identifier quand la trajectoire diverge pendant le pré-entraînement et quels signaux d'optimisation la façonnent, et tester si la structure apparaît dans les encodeurs multilingues en texte seul. La conclusion est qu'une caractéristique linéairement visible n'est pas, à elle seule, une preuve de causalité.

## Limites

Couverture du modèle: deux encodeurs de texte pré-entraînés dans l'article principal; les extensions de l'annexe à AltCLIP, NLLB-CLIP-L et mSigLIP (annexe J) couvrent quatre architectures et trois familles d'encodeurs de texte, mais la généralisation à BLIP-2, EVA-CLIP-multilingual, etc., est une question empirique ouverte.

Tour de vision : traitée comme une référence fixe ; la contribution du biais côté vision au dénominateur de l'écart de modalité n'est pas abordée.

Troncature de longueur de token : la limite de 64 tokens de SigLIP-2 peut tronquer les longues légendes XM3600 dans les LRL à écriture non latine, mais les taux de troncature mesurés par langue sur le sous-ensemble de récupération de 1 000 images restent ≤ 0,3 % dans chaque cellule (modèle, langue), donc les sondes des Sections 8 et 6 ne sont pas contaminées.

Faible cosinus absolu : la récupération est pilotée par l'ordre relatif, et non par l'ampleur de l'alignement ; les deltas de calibration du tronc/patching doivent être lus en conséquence.

L'étalonnage du tronc réduit mais ne comble pas l'écart : la CKA HRL–LRL augmente et l'écart entre les niveaux se rétrécit (Sections 8, 7), mais la récupération LRL n'atteint pas la parité HRL. Deux facteurs plausibles : (i) l'objectif cible des représentations de l'espace de projection alignées sur le centroïde, mais n'égalise pas entièrement les distributions de la profondeur M entre les langues ; (ii) les données d'entraînement sont un sous-ensemble CC12M de 1M de légendes traduit dans le pool de 11 langues, sous-représentant les formes de surface LRL authentiques par rapport aux corpus multilingues natifs. Des objectifs plus riches, un entraînement plus long et des données nativement multilingues sont des étapes naturelles suivantes.

Signification de faible ressource: nous utilisons le terme opérationnellement, pour la faible prévalence dans les données de pré-entraînement de la vision-langue à l'échelle du Web, plutôt que la rareté des ressources linguistiques en général.

Locus, pas la seule cause : notre intervention identifie un locus corrigeable sur le chemin de l'encodeur de texte ; la tête de projection et la tour de vision figées peuvent également contribuer à l'écart observé.

Exigence de supervision : l'étalonnage du tronc nécessite une supervision adéquate par texte parallèle et est démontré sur cinq langues passant notre filtre de qualité TA, donc les langues en dessous de ce seuil peuvent présenter des modes de défaillance supplémentaires, et la généralisation au-delà des LRL-5 entraînés reste ouverte.

Portée du pont de Lipschitz : l'équation 4 ne contraint que la composante de ligne regroupée de la divergence interlingue calibrée, sous une constante de Lipschitz conditionnelle supposée ; le calibrage du tronc déplace également les lignes non regroupées à la profondeur M, et nous ne mesurons pas ce reste.

Les estimations de sensibilité sont diagnostiques : les rapports de l'annexe H sont des quotients de différences finies en des points échantillonnés, donc ni leur moyenne ni leur maximum ne certifie une constante de Lipschitz — le maximum échantillonné est une borne inférieure du supremum, et la seule borne supérieure que nous calculons, le produit spectral par blocs, est trop large pour être informative.

Au-delà de l'effacement linéaire : la falsification couvre l'effacement linéaire jusqu'au rang 128 ; un effaceur MLP adversarial n'atteint pas un effacement non linéaire comparable (Annexe I.6), donc la question de savoir si un encodage non linéaire du langage est causal en termes d'alignement reste ouverte.

Variance inter-exécution : nous ne rapportons pas la variance de la graine pour les exécutions de calibrage ; les intervalles de bootstrap que nous rapportons rééchantillonnent les lignes d'évaluation plutôt que les exécutions d'entraînement, et sont pris à la meilleure couche de patch de chaque cellule plutôt qu'à l'ancrage ℓ=N−4 du Tableau 2. Par conséquent, ces intervalles quantifient l'incertitude d'échantillonnage de ligne conditionnelle à un point de contrôle entraîné et à une couche sélectionnée, plutôt que la variabilité du pipeline complet d'entraînement et de sélection.

Sous-ensemble d'évaluation partagé : les mesures de patching, de CKA, de résidu et de sensibilité utilisent les mêmes 1 000 lignes image-légende de XM3600, elles ne sont donc pas statistiquement indépendantes. Un accord entre eux est donc une preuve convergente au sein d'un échantillon, et non une réplication indépendante. La suite cross-benchmark fournit des preuves de récupération échantillonnées indépendamment, mais ne répète pas les sondes mécanistes ou ne teste pas si leurs relations se reproduisent à travers les ensembles de données.

## Remerciements

Cette recherche a été soutenue par le 'Advanced GPU Utilization Support Program' financé par le gouvernement de la République de Corée (Ministère de la Science et des TIC).

Contributions des auteurs. Donghoon Han a dirigé la méthodologie, la mise en œuvre, les expériences, l'analyse, la visualisation et l'ébauche initiale. SungHyun Moon a dirigé la conceptualisation, la direction méthodologique, le cadrage de la recherche et la révision substantielle du manuscrit et des réfutations. Ensemble, ils ont pris en charge la réfutation et la discussion entre l'auteur et l'examinateur, la nouvelle soumission et le manuscrit définitif, et ont conjointement façonné l'étude de la conception à la réalisation. Aidyn Zhakatayev et Junghun Cha ont contribué aux discussions sur l'idée centrale et la validation expérimentale. SeungJae Lee a examiné le manuscrit final.

## Notes

† Ces auteurs ont contribué de manière égale.

1 GPT-5.2-2025-12-11.

2 Une exactitude inférieure au hasard après effacement peut se produire parce que l'effaceur est ajusté sur les activations COCO et le classifieur est réajusté hors distribution sur XM3600 ; le hasard est uniforme 1/13.

3 Le code, les points de contrôle et les sondes de diagnostic seront publiés sur https://github.com/dnotitia/geometric-bottleneck.

4 Mesuré sur FLORES-200 devtest (1 012 phrases parallèles par langue) comme le nombre total de tokens pour la langue L divisé par le total pour l'anglais, sous le tokeniseur propre à chaque encodeur.

5 GPT-5.2-2025-12-11.

## Références

Pranav Aggarwal and Ajinkya Kale. 2020. Towards zero-shot cross-lingual image retrieval. arXiv preprint arXiv:2012.05107.

Nora Belrose, David Schneider-Joseph, Shauli Ravfogel, Ryan Cotterell, Edward Raff, and Stella Biderman. 2023. Leace: Perfect linear concept erasure in closed form. Advances in Neural Information Processing Systems, 36:66044–66063.

Tyler A Chang, Zhuowen Tu, and Benjamin K Bergen. 2022. The geometry of multilingual language model representations. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 119–136.

Soravit Changpinyo, Piyush Sharma, Nan Ding, and Radu Soricut. 2021. Conceptual 12m: Pushing web-scale image-text pre-training to recognize long-tail visual concepts. In 2021 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pages 3557–3567. IEEE.

Zhongzhi Chen, Guang Liu, Bo-Wen Zhang, Qinghong Yang, and Ledell Wu. 2023. Altclip: Altering the language encoder in clip for extended language capabilities. In Findings of the Association for Computational Linguistics: ACL 2023, pages 8666–8682.

Yung-Sung Chuang, Yang Li, Dong Wang, Ching-Feng Yeh, Kehan Lyu, Ramya Raghavendra, Jim Glass, Lifei Huang, Jason Weston, Luke Zettlemoyer, Xinlei Chen, Zhuang Liu, Saining Xie, Scott Yih, Shang-Wen Li, and Hu Xu. 2025. Meta clip 2: A worldwide scaling recipe. In Advances in Neural Information Processing Systems, volume 38, Main Conference, pages 48009–48036. Curran Associates, Inc.

Joshua Coates and Danushka Bollegala. 2018. Frustratingly easy meta-embedding–computing metaembeddings by averaging source word embeddings. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 194–198.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020a. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 8440–8451.

Alexis Conneau, Shijie Wu, Haoran Li, Luke Zettlemoyer, and Veselin Stoyanov. 2020b. Emerging cross-lingual structure in pretrained language models. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 6022–6034.

Gregor Geigle, Radu Timofte, and Goran Glavaš. 2024. Babel-imagenet: Massively multilingual evaluation of vision-and-language representations. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5064–5084.

Mor Geva, Roei Schuster, Jonathan Berant, and Omer Levy. 2021. Transformer feed-forward layers are key-value memories. In Proceedings of the 2021 conference on empirical methods in natural language processing, pages 5484–5495.

GLM-5 Team, Aohan Zeng, Xin Lv, Zhenyu Hou, Zhengxiao Du, Qinkai Zheng, Bin Chen, Da Yin, Chendi Ge, Chenghua Huang, Chengxing Xie, Chenzheng Zhu, Congfeng Yin, Cunxiang Wang, Gengzheng Pan, Hao Zeng, Haoke Zhang, Haoran Wang, Huilong Chen, and 167 others. 2026. Glm-5: from vibe coding to agentic engineering. arXiv preprint arXiv:2602.15763.

Minyoung Huh, Brian Cheung, Tongzhou Wang, and Phillip Isola. 2024. Position: The platonic representation hypothesis. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 20617–20642. PMLR.

Aashi Jain, Mandy Guo, Krishna Srinivasan, Ting Chen, Sneha Kudugunta, Chao Jia, Yinfei Yang, and Jason Baldridge. 2021. Mural: Multimodal, multitask representations across languages. In Findings of the Association for computational Linguistics: EMNLP 2021, pages 3449–3463.

Simon Kornblith, Mohammad Norouzi, Honglak Lee, and Geoffrey Hinton. 2019. Similarity of neural network representations revisited. In International conference on machine learning, pages 3519–3529. PMLR.

Victor Weixin Liang, Yuhui Zhang, Yongchan Kwon, Serena Yeung, and James Y Zou. 2022. Mind the gap: Understanding the modality gap in multi-modal contrastive representation learning. Advances in neural information processing systems, 35:17612–17625.

Joanito Agili Lopo, Muhammad Ravi Shulthan Habibi, Tack Hwa Wong, Muhammad Ilham Ghozali, Fajri Koto, Genta Indra Winata, Peerat Limkonchotiwat, Alham Fikri Aji, and Samuel Cahyawijaya. 2025. Language surgery in multilingual large language models. In Proceedings of the 5th Workshop on Multilingual Representation Learning (MRL 2025), pages 438–467.

Kevin Meng, David Bau, Alex Andonian, and Yonatan Belinkov. 2022. Locating and editing factual associations in gpt. Advances in neural information processing systems, 35:17359–17372.

Jiaqi Mu, Suma Bhat, and Pramod Viswanath. 2017. All-but-the-top: Simple and effective postprocessing for word representations. arXiv preprint arXiv:1702.01417.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual bert? In Proceedings of the 57th annual meeting of the association for computational linguistics, pages 4996–5001.

Shauli Ravfogel, Yanai Elazar, Hila Gonen, Michael Twiton, and Yoav Goldberg. 2020. Null it out: Guarding protected attributes by iterative nullspace projection. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 7237–7256.

Ricardo Rei, José GC De Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André FT Martins. 2022. Comet-22: Unbabel-ist 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585.

Nils Reimers and Iryna Gurevych. 2020. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 conference on empirical methods in natural language processing (EMNLP), pages 4512–4525.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, and 57 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. In Advances in Neural Information Processing Systems, volume 37, pages 11479–11505. Curran Associates, Inc.

Ashish V Thapliyal, Jordi Pont Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 715–729.

Michael Tschannen, Alexey Gritsenko, Xiao Wang, Muhammad Ferjad Naeem, Ibrahim Alabdulmohsin, Nikhil Parthasarathy, Talfan Evans, Lucas Beyer, Ye Xia, Basil Mustafa, Olivier Hénaff, Jeremiah Harmsen, Andreas Steiner, and Xiaohua Zhai. 2025. Siglip 2: Multilingual vision-language encoders with improved semantic understanding, localization, and dense features. arXiv preprint arXiv:2502.14786.

Jesse Vig, Sebastian Gehrmann, Yonatan Belinkov, Sharon Qian, Daniel Nevo, Yaron Singer, and Stuart Shieber. 2020. Investigating gender bias in language models using causal mediation analysis. In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Alexander Visheratin. 2023. Nllb-clip–train performant multilingual image retrieval model on a budget. arXiv preprint arXiv:2309.01859.

Kevin Ro Wang, Alexandre Variengien, Arthur Conmy, Buck Shlegeris, and Jacob Steinhardt. 2023. Interpretability in the wild: a circuit for indirect object identification in GPT-2 small. In The Eleventh International Conference on Learning Representations.

Xiao Wang, Ibrahim Alabdulmohsin, Daniel Salz, Zhe Li, Keran Rong, and Xiaohua Zhai. 2026. Scaling pre-training to one hundred billion data for vision language models. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Findings, pages 6185–6196.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 conference of the North American chapter of the association for computational linguistics: Human language technologies, pages 483–498.

## Plan des annexes

Les annexes sont regroupées en quatre parties. (i) Preuve pour les affirmations du texte principal : patching par langue (Annexe A), pseudocode (Annexe B), et le balayage d'entraînement du tronc sélectionnant la configuration canonique (Annexe F). (ii) Évaluation plus large : agrégats de cinq benchmarks (Annexe D) et résultats par langue (Annexe E). (iii) Sondes de robustesse : qualité de traduction, regroupement intra-langue (Annexe C) et autres ablations (Annexe G). (iv) Mesures de soutien : sensibilité de la moitié arrière échantillonnée pour l'Équation 4 (Annexe H) et contrôles de patching supplémentaires (Annexe I).

## Annexe A : Balayage de patching par langue, toutes les cellules

Le tableau 5 complète les moyennes de niveau ℓ = N−4 du tableau 2 sur toutes les quatre cellules (modèle, état) de XM3600 (1 000 images), rapportant la référence sans patch R@1, le pic R@1 de la meilleure couche avec son indice de couche, et delta ; les pics à ℓ = N−1 sont des références de regroupement plutôt que des sauvetages non tautologiques. La référence anglaise à source unique ("EN ref.") est le R@1 direct de la légende anglaise sur le même ensemble d'images ; les lignes qui correspondent à celle-ci retrouvent cette référence sous permutation EOS.

## Annexe B : Calibration : Recette détaillée et pseudo-code

Cette annexe donne la recette d'entraînement et le pseudocode pour l'étalonnage du tronc (Section 6). La perte est calculée à la sortie projetée de l'encodeur, après la moitié arrière gelée et la tête de projection, et non à l'état caché de profondeur-M ; les gradients passent à travers la moitié arrière gelée dans les blocs avant entraînables, façonnant la distribution de profondeur-M via le pont de Lipschitz de la Section 6.

Recette d'entraînement. Encodeur : MetaCLIP-2 Worldwide-Huge (N=24, dimension cachée 1024) ou SigLIP-2 SO400M (N=27, dimension cachée 1152). Entraînable: premiers M blocs d'encodeur de texte (M=4 / 3), initialisés à partir de poids gelés (réglage fin en douceur); gelés: blocs de la moitié arrière φ<sub>M</sub>,..., φ<sub>N−1</sub>, tête de projection π, tour de vision, et tous les LayerNorms en dehors de la plage entraînable. Les paramètres entraînables sont ∼ 50M / ∼ 40M. Optimisateur: AdamW (β<sub>1</sub>=0.9, β<sub>2</sub>=0.999, décroissance de poids 0.01), écrêtage de gradient à la norme 1.0, pas de programme LR. Le taux d'apprentissage est de 1.2×10<sup>−4</sup> sur MetaCLIP-2 et de 2.4×10<sup>−4</sup> sur SigLIP-2 ; λ<sub>align</sub>=2 / 1 sont les valeurs canoniques de l'annexe F. L'entraînement utilise 128 groupes de légendes pour 20 000 étapes (∼ 5 heures-GPU par encodeur sur un H100), tirés d'un sous-ensemble de 1M légendes de CC12M dont les légendes en anglais sont traduites dans les 10 autres langues du pool d'entraînement par GLM-5.1 ; les images ne sont jamais utilisées pendant l'entraînement du tronc. L'ancre canonique est le centroïde par ligne des sorties projetées par l'encodeur figé sur l'ensemble des 11 langues entraînées, correspondant à la section 6 et à l'annexe D ; les ancres HRL-6 uniquement et anglais uniquement sont étudiées par ablation dans l'annexe F. Les légendes utilisent le tokeniseur natif de l'encodeur et la limite de séquence (77 / 64). La numérotation des blocs suit l'implémentation, avec H<sub>k+1</sub> = φ<sub>k</sub>(H<sub>k</sub>) et E = π(H<sub>N</sub>) pour les matrices d'états cachés de la section 3 : les blocs entraînables sont text_model.encoder.layers[0:M], correspondant à φ<sub>0</sub>, . . . , φ<sub>M−1</sub> de la section 3, et une lecture de patch ou de trajectoire au bloc ℓ accroche la sortie de layers[ℓ]. Le code et les points de contrôle seront publiés sur https://github.com/dnotitia/geometric-bottleneck.

L'ancrage et le terme d'alignement. Pour un groupe parallèle g avec les légendes {x<sup>L</sup><sub>g</sub>}<sub>L∈L</sub>, l'ancre de l'équation 2 est

p13-01.png

normaliser chaque plongement projeté figé, faire la moyenne sur l'ensemble d'ancrage A, puis renormaliser ; A = L pour la variante canonique. En écrivant le terme d'alignement sur les groupes G du lot,

p13-02.png

qui est la ligne L_align du pseudocode ci-dessous : une perte cosinus par échantillon entre le plongement calibré de chaque langue et l'ancre de son propre groupe, et non une distance entre les centroïdes par langue. Le terme InfoNCE utilise le même a<sub>g</sub> comme positif pour toutes les |L| langues du groupe g, avec les ancres des autres groupes dans le lot comme négatifs.

Pseudo-code. Le passage en avant uniquement textuel renvoie le plongement textuel projeté (text_proj) ; pour MetaCLIP-2 et SigLIP-2, il s'agit de la sortie get_text_features normalisée L2 dans l'espace image-texte partagé.

p14-01.png

Tableau 5 : R@1 (%) image-à-texte par langue sur XM3600 (1 000 images) : référence sans patch, pic avec patch de meilleure couche avec indice de couche, et delta (pp), pour chaque cellule (modèle, état). La référence anglaise unique (réf. EN) apparaît au-dessus de chaque bloc ; les lignes qui lui correspondent retrouvent cette référence sous permutation EOS. Les entrées ∆ en gras sont ≥ +50 pp.

p14-02.png

p14-patch01.png

Les deux architectures partagent la boucle d'apprentissage et ne diffèrent que par le chargement de l'encodeur et le tokeniser. La température τ est fixée à 0.02 tout au long.

## Appendice C : Vérification de la qualité de traduction et regroupement intra-langue

Cette annexe rapporte deux sondes : une vérification de la cohérence COMET-22 pour le système de traduction utilisé dans l'entraînement du tronc (Appendice C.1), et la structure cosinus intra-langue par langue (Appendice C.2), que la Section 4.2 cite comme distincte de la direction LEACE.

Le tronc est entraîné sur des légendes parallèles traduites par GLM-5.1 (section 6). La métrique COMET-22 avec référence sur FLORES-200 devtest (Rei et al., 2022) place les traductions de GLM-5.1 dans une fourchette étroite de qualité adéquate sur l'ensemble entraîné de 11 langues (HRL-6 + LRL-5) : 0,816 (hindi) à 0,905 (coréen), l'hindi se situant seulement légèrement en dessous du seuil nominal de 0,82 à la précision de trois décimales. Un second système de référence, GPT-5.2, donne des scores presque identiques (±0.01) et place toutes les langues de l'ensemble entraîné à 0.825 ou au-dessus. L'ensemble a été sélectionné par ce crible de qualité de traduction de LLM ; les langues candidates en dessous du seuil ont été exclues de l'entraînement du tronc. Nous n'affirmons pas qu'il existe une corrélation entre la qualité de traduction et les métriques en aval, puisque la fourchette COMET de l'ensemble entraîné est étroite (≤ 0.09).

p15-01.png

Tableau 6 : Qualité de traduction mesurée par COMET-22 avec une référence sur FLORES-200 devtest, en utilisant GLM-5.1 et GPT-5.2 comme systèmes de traduction. Les scores sont proches ou supérieurs au seuil de sélection de 0,82 pour toutes les langues du groupe d'entraînement ; le hindi est le cas limite avec GLM-5.1 et dépasse le seuil avec GPT-5.2.

## C.2 Clustering intra-langue sur MetaCLIP-2

Le résultat LEACE de la section 4.2 exclut la direction d'identité linguistique comme facteur causal d'alignement, mais le plongement textuel conserve encore une structure géométrique par langue. Définir

p15-02.png

la distance cosinus moyenne par paires entre les légendes distinctes de même langue; un α(L) plus petit signifie un cône de même langue plus étroit dans RD. Sur MetaCLIP-2 figé à la couche de projection finale (3 600 légendes XM3600 par langue ; 10 000 paires intra-langue), α(L) montre un motif à niveaux : HRL varie de 0,56 à 0,71 (en 0,58, fr 0,68, de 0,71, es 0,66, zh 0,56, ko 0,61), tandis que LRL entraîné est souvent plus serré (0,38–0,65 : sw 0,38, fil 0,43, te 0,54, hi 0,62, bn 0,65). Une récupération plus faible est associée à un regroupement intra-langue plus serré.

Cet effondrement intra-langue est distinct de la direction linéaire d'identité de langue testée dans la Section 4.2 : LEACE supprime une direction de séparation inter-langue de rang bas, tandis que l'effondrement est une structure radiale par langue qui comprime le contenu dans un cône étroit. La suppression de la direction de l’identité n’annule donc pas l’effondrement, ce qui explique pourquoi LEACE laisse la récupération inchangée (section 4.2) alors que la moyenne HRL (section 4.1) la lève en mélangeant le contenu interlinguistique. L'effondrement est un symptôme distinct de la représentation des langues peu dotées, et la calibration l'atténue partiellement en remodelant la distribution du début de l'encodeur.

## Annexe D : Gains de calibration multi-benchmarks

Le tableau 7 rapporte les gains calibrés vs gelés pour le tronc canonique (ancre centroïde à 11 langues ; M=4 pour MetaCLIP-2 et M=3 pour SigLIP-2 ; Section 6). Les ancrages HRL-6 et anglais seulement font l'objet d'une ablation dans le tableau 25 (annexe F). Chaque cellule représente la variation des performances moyennes sur le pool de langues du benchmark. Dans toute cette annexe et dans le tableau 4, HRL est la moyenne HRL-6 incluant l'anglais et LRL la moyenne LRL-5, toutes deux suivant la section 3 ; les tableaux de patching (tableau 2, annexe I) font en revanche la moyenne des cinq langues HRL non anglaises, car l'anglais y est la source de patch. Nous évaluons cinq suites multilingues : Flickr30k-200, XTD-200 (Visheratin, 2023), XM3600 (Thapliyal et al., 2022), Babel-ImageNet (Geigle et al., 2024) et la partition native-text de CVQA (Romero et al., 2024). La division d'évaluation par traduction de CVQA a des deltas plus petits et plus bruyants.

p15-03.png

Tableau 7 : Gains de calibrage de tronc dans la performance moyenne des niveaux (pp) par rapport à la référence figée. Les métriques sont i2t R@1 pour Flickr30k-200, XTD-200 et XM3600 ; l'exactitude top-1 pour Babel-ImageNet ; et l'exactitude à choix multiples pour CVQA. Les niveaux suivent la Section 3. La ligne du bas fait la moyenne des quatre bancs d'essai non-CVQA ; CVQA est de type QA et est exclu.

Dans l’ensemble, l’intervention de tronc de la section 6 produit des gains mesurables de LRL sur les quatre repères non-CVQA pour les deux encodeurs, avec une moyenne de +7,8 pp sur MetaCLIP-2 et +14,9 pp sur SigLIP-2 dans le pool LRL de cinq langues. Les gains plus importants de SigLIP-2 reflètent sa base LRL gelée plus basse et sa marge de récupération plus importante vers la référence anglaise monosource. HRL R@1 est préservé ou légèrement amélioré sur les bancs d'essai de récupération ; l'exception est CVQA, où SigLIP-2 régresse sur HRL (-3,4 pp) et est stable sur LRL, conformément au plancher de bruit plus élevé de ce banc d'essai sur SO400M. Les ablations d'ancrage HRL-6-uniquement et EN-uniquement (Tableau 25) se situent à ±1–2 pp de l'ancrage canonique à 11 langues sur la moyenne des LRL entraînées, donc les conclusions de réplication ne sont pas spécifiques à l'ancrage.

## Appendice E : Performance par Langue sur Tous les Bancs d'Essai

Couverture du banc d'essai. Cette annexe rapporte le R@1 image-texte par langue (ou l'exactitude pour les bancs d'essai de type classification) pour les états figés et calibrés sur le tronc dans six suites multilingues. Flickr30k-200 étend les légendes de Flickr30k à 200 langues par traduction professionnelle, avec une partition de 1 000 images et un i2t R@1. XTD-200 (Visheratin, 2023) est une suite de récupération basée sur COCO de 200 langues (1 000 images, i2t R@1). XM3600 (Thapliyal et al., 2022) est une suite de récupération multilingue native de 36 langues ; nous rapportons la suite d'évaluation complète, distincte du sous-ensemble de 1 000 images de l'article principal (Tableau 3). Babel-ImageNet (Geigle et al., 2024) est une classification multilingue zero-shot ImageNet sur 1 000 classes. CVQA (Romero et al., 2024) est un banc d'essai VQA à choix multiples de 4 voies ancré culturellement, noté par la similarité cosinus image–texte–choix. XTD-10 (Aggarwal et Kale, 2020) est la suite de récupération XTD originale en 10 langues; quatre langues (en, es, zh, ko) chevauchent notre pool entraîné. Toutes les évaluations sont zero-shot : le tronc est entraîné une fois par encodeur sur le corpus de traduction parallèle de la section 6 et n'est pas réajusté par banc d'essai ou par langue. Tous les chiffres de récupération dans les sous-sections par banc d'essai ci-dessous sont i2t ; l'Annexe E.1 rapporte en outre i2t et t2i séparément, pour les deux encodeurs et les deux états, sur le sous-ensemble de 1 000 images de XM3600 et Flickr30k-200.

État calibré. La colonne cal utilise l'ancre centroïde canonique à 11 langues (Section 6) pour toutes les cellules (encodeur, banc d'essai, langue). L'ancre a été sélectionnée sur une partition de développement XM3600 de 200 images mise de côté (le panneau de variantes d'ancre de l'annexe F.2, tableau 24), et non sur les bancs d'essai ci-dessous. Les ancrages HRL-6-uniquement et EN-uniquement sont testés par ablation dans le Tableau 25 (Annexe F) ; les deux se situent dans une marge de ±1–2 pp de l'ancrage canonique sur la récupération LRL pour les deux encodeurs.

## E.1 Résultats par direction (i2t et t2i)

La récupération ailleurs dans cet article est rapportée dans la direction image-à-texte (i2t). Cette sous-section rapporte i2t et text-to-image (t2i) R@1 séparément, pour les deux encodeurs et les deux états, sur le sous-ensemble de 1 000 images XM3600 du tableau 3 et sur la partition de 1 000 images Flickr30k-200. Le tableau 8 donne des moyennes de niveau; les tableaux 9 et 10 donnent des détails par langue. Les colonnes i2t coïncident avec le tableau 3 (XM3600) et le tableau 11 (Flickr30k-200). Les gains de calibration ne sont pas un artefact de la direction rapportée : la moyenne de niveau LRL-5 augmente également en t2i dans les quatre cellules (encodeur, banc d'essai) — +9,7 / +9,0 pp sur MetaCLIP-2 et +21,2 / +25,9 pp sur SigLIP-2 pour XM3600 / Flickr30k-200, comparable aux hausses i2t — tandis que les moyennes t2i HRL-6 restent à environ un point du modèle figé ; le seul delta moyen de niveau négatif dans les deux directions est Flickr30k-200 MetaCLIP-2 HRL-6 t2i (−0,7 pp).

p16-01.png

Tableau 8 : R@1 moyen par niveau (%) par direction de récupération, figé vs. calibré par le tronc (ancrage canonique de 11 langues), sur le sous-ensemble de 1 000 images de XM3600 et Flickr30k-200. Les moyennes par niveau font la moyenne des lignes par langue des Tableaux 9 et 10 (HRL-6 inclut l'anglais).

## E.2 Flickr30k-200 (i2t R@1)

Nous rapportons i2t R@1 sur le split standard de 1 000 images pour les deux états de l'encodeur à travers les 11 langues entraînées ; les résultats par direction (i2t et t2i) se trouvent en Annexe E.1.

## E.3 XTD-200 (R@1)

Nous rapportons le R@1 image vers texte sur la partition standard de 1 000 images pour les 11 langues entraînées.

## E.4 XM3600 (R@1, style de récupération)

Le tableau 3 présente le sous-ensemble de 1 000 images de l'article principal ; ci-dessous, nous utilisons la suite d'évaluation complète XM3600.

p17-01.png

Tableau 9 : R@1 i2t et t2i par langue (%) sur le sous-ensemble XM3600 de 1 000 images, figé par rapport au tronc calibré. Les colonnes i2t sont égales au tableau 3.

p17-02.png

Tableau 10 : R@1 (%) i2t et t2i par langue sur la partition de 1 000 images de Flickr30k-200, modèle figé vs. calibré sur le tronc. Les colonnes i2t sont égales au Tableau 11.

## E.5 Babel-ImageNet (exactitude de classification top-1)

Nous rapportons l'exactitude top-1 sur les 1 000 classes ImageNet par langue entraînée ; la métrique de classification n'est pas directement comparable à la récupération R@1.

## E.6 CVQA (partition native, exactitude)

CVQA couvre es, zh, ko, bn, fil, hi, sw, et te à partir du pool de cet article ; en, fr, et de sont en dehors de la division native.

## E.7 XTD-10 (R@1)

XTD-10 ne couvre que les langues en, es, zh, et ko de notre pool, toutes HRL; aucune moyenne LRL n'est rapportée. La colonne cal utilise l'ancre canonique en 11 langues (Section 6).

Lecture de ces tableaux. Les blocs HRL montrent des changements de calibration modestes (typiquement ±5 pp, majoritairement positifs, avec des régressions occasionnelles et faibles), cohérents avec un mouvement non ciblé vers le centroïde des 11 langues. Les blocs LRL montrent des gains constants à deux chiffres sur la récupération et des gains substantiels sur Babel-ImageNet. CVQA est plus bruyant car chaque élément est noté par similarité relative parmi quatre textes candidats plutôt que par alignement absolu image-texte. Les cellules SigLIP-2 LRL figées à un seul chiffre (te sur Flickr30k-200, XTD-200 et Babel-ImageNet) peuvent refléter en partie des contraintes de tokenisation et de longueur de séquence, que nous n'isolons pas sur ces bancs d'essai ; la calibration les récupère considérablement malgré un fonctionnement à une couche intermédiaire fixe.

p18-01.png

Tableau 11: Flickr30k-200 i2t R@1 par langue (t2i dans le tableau 10).

p18-02.png

Tableau 12 : XTD-200 R@1 par langue.

## Annexe F: Hyperparamètre d'entraînement du tronc et ablation de conception

Cette annexe rapporte le balayage utilisé pour sélectionner la configuration calibrée canonique. Les candidats ont été classés par cosinus apparié pendant l'apprentissage (en↔autres sur le pool de 11 langues, HRL-6 + LRL-5) et par récupération sur un sous-ensemble à part de 200 images de XM3600. Les nombres absolus de R@1 diffèrent donc des résultats de l'évaluation complète (Tableau 3, Annexe D), puisque ce pool de validation plus petit est utilisé uniquement pour la sélection de modèle. Nous avons échantillonné 23 exécutions de MetaCLIP-2 et 30 exécutions de SigLIP-2 selon les axes ci-dessous ; « LRL pc » désigne le cosinus apparié pendant l'entraînement moyenné sur les cinq langues LRL.

## F.1 Balayage Worldwide-Huge de MetaCLIP-2

Nous faisons varier quatre axes sur MetaCLIP-2—profondeur entraînable M, poids de perte d'alignement λ<sub>align</sub>, taux d'apprentissage, et réinitialisation dure vs. réglage fin doux—en fixant les autres axes dans chaque panneau.

p18-03.png

Tableau 13 : XM3600 R@1 par langue sur l'ensemble complet de l'évaluation.

p18-04.png

Tableau 14 : Exactitude de classification top-1 de Babel-ImageNet par langue.

Profondeur M entraînable. Blocs transformeurs avant rendus entraînables ; le reste figé. λalign=1, lr = 6×10<sup>−5</sup>, doux.

Poids de la perte d'alignement λ<sub>align</sub>. M=4 fixé, doux. Deux taux d'apprentissage exposent la surface conjointe.

Taux d'apprentissage. M=4 fixé, λalign=1, doux.

Réinitialisation dure vs. réglage fin doux. La réinitialisation dure fait baisser le HRL de ≈ 13 pp et le LRL de ≈ 20 pp à un taux d'apprentissage comparable ; un réglage fin en douceur, initialisé à partir de poids gelés, est nécessaire pour que l'objectif du tronc converge.

Configuration sélectionnée. L'état calibré canonique de MetaCLIP-2 utilise M=4, λ<sub>align</sub>=2, lr = 1,2×10<sup>−4</sup>, réglage fin doux, et l'ancre de centroïde des 11 langues—le maximiseur de LRL R@1 à l'égalité de HRL dans le balayage.

## F.2 Balayage SigLIP-2 SO400M

Nous balayons les mêmes axes sur SigLIP-2 et ajoutons un panneau comparant les variantes de l'ancre, reflétant l'interaction dominante observée sur MetaCLIP-2. L'optimum de SigLIP-2 utilise un taux d'apprentissage plus élevé, cohérent avec des magnitudes de gradient effectives différentes sous l'attention bidirectionnelle par rapport à l'attention causale.

p19-01.png

Tableau 15 : Exactitude de CVQA native-split par langue pour les questions à choix multiples. CVQA est noté par similarité cosinus entre les plongements de l'image et du texte de choix ; il ne s'agit pas de VQA génératif. Les langues en dehors de l'ensemble natif (en, fr, de) sont exclues.

p19-02.png

Tableau 16 : XTD-10 R@1 par langue. Couvre seulement quatre langues HRL dans le pool de cet article.

Profondeur entraînable M. λalign=1, lr = 1×10<sup>−5</sup>, souple.

Poids de la perte d'alignement λalign. Fixé M=3, lr = 6×10<sup>−5</sup>, doux.

Taux d'apprentissage. Fixé M=3, λalign=1, doux.

Le R@1 de SigLIP-2 LRL augmente avec le taux d'apprentissage jusqu'à 2,4×10<sup>−4</sup> ; des taux plus élevés étaient instables lors des essais pilotes, s'effondrant autour de lr ≥ 5×10<sup>−4</sup> sous l'attention bidirectionnelle.

Réinitialisation dure. Aucune exécution de SigLIP-2 avec réinitialisation dure ne survit dans le fichier de balayage. Les expériences pilotes dans la base de code précédente ont réduit la récupération à un seul chiffre pour chaque M testé, ce qui suggère que les blocs avant réinitialisés émettent des états hors distribution que la moitié arrière bidirectionnelle fixe ne peut pas récupérer, contrairement au MetaCLIP-2 causal où les tokens tardifs peuvent en partie contourner la perturbation par l'attention. Nous utilisons donc un réglage fin doux pour le calibrage de SigLIP-2.

Variante d'ancrage. Fixé M=3, λalign=1, lr = 2,4×10<sup>−4</sup>, doux.

L'ancre centroïde à 11 langues atteint le meilleur alignement de cosinus appariés et de centroïde pendant l'entraînement avec un LRL R@1 quasi optimal. Bien que l'approche HRL seule mène légèrement en récupération LRL sur R@1, son cosinus apparié LRL plus faible soutient le centroïde des 11 langues comme cible canonique.

p19-03.png

Tableau 17: Balayage MetaCLIP-2: profondeur entraînable M.

p19-04.png

Tableau 18 : Balayage de MetaCLIP-2 : poids de la perte d'alignement λ<sub>align</sub> à deux taux d'apprentissage.

Configuration sélectionnée. L'état calibré canonique de SigLIP-2 utilise M=3, λ<sub>align</sub>=1, lr = 2,4×10<sup>−4</sup>, réglage fin doux, et l'ancre de centroïde des 11 langues.

Résumé. Pour les deux encodeurs, la performance plafonne pour M entre 2 et 8, λ<sub>align</sub>=2 aide modestement à des taux d'apprentissage plus élevés, et l'interaction principale est le taux d'apprentissage avec le choix de l'ancre. MetaCLIP-2 atteint un pic près de lr 1,2×10<sup>−4</sup> avec λ<sub>align</sub>=2 et l'ancre des 11 langues, tandis que SigLIP-2 nécessite environ 2 fois ce taux. La réinitialisation dure est non viable sur les encodeurs bidirectionnels et dominée par le réglage fin doux sur les encodeurs causaux, faisant du réglage fin doux la méthode canonique pour l'équation 4.

## F.3 Ablation des variantes d'ancre sur tous les bancs d'essai

Pour vérifier que le centroïde de 11 langues sélectionné par balayage n'est pas un artefact de sous-ensemble, nous évaluons trois variantes d'ancrage (canonique 11-lang, centroïde HRL-6, EN-seulement) sur les cinq bancs d'essai en langues entraînées de l'annexe D. Chaque variante fixe (M, λ<sub>align</sub>, lr) au réglage canonique et ne change que l'ancre ; les troncs HRL-6 et EN-seulement sont réentraînés à partir de zéro. Le tableau 25 rapporte la moyenne du pool LRL-5 i2t R@1 pour chaque cellule.

L'ancre à 11 langues l'emporte sur la moyenne inter-benchmarks pour les deux encodeurs, ce qui correspond au balayage effectué pendant l'entraînement. Les différences par cellule sont faibles (≤ 2 pp sur MetaCLIP-2, ≤ 6 pp sur SigLIP-2 Babel-ImageNet) par rapport aux principaux deltas de patching/calibration, donc les conclusions des sections 7–8 ne sont pas spécifiques à l'ancre.

p20-01.png

Tableau 19: Balayage MetaCLIP-2: taux d'apprentissage à M=4, λalign=1.

p20-02.png

Tableau 20 : Balayage MetaCLIP-2 : ré-init dure vs réglage fin doux des M blocs avant.

## Annexe G: Ablations supplémentaires et sondes géométriques détaillées

Cette annexe rassemble les ablations et les sondes géométriques détaillées qui se situent en dehors du balayage principal de l'annexe F.

## G.1 CKA détaillé : Définition

La figure 2 de la section 8 montre les courbes principales. La définition CKA (Kornblith et al., 2019) : pour deux matrices d'états cachés de couche ℓ H<sup>A</sup><sub>ℓ</sub>, H<sup>B</sup><sub>ℓ</sub> ∈ R<sup>N×d</sup> de N entrées parallèles dans les langues A, B (lignes centrées sur la moyenne),

p20-03.png

corroboration cross-métrique. CKA est invariant par rotation ; le Jaccard d'activation positive Top-K=64 (Geva et al., 2021) ajoute l'interprétation « différents neurones s'activent », avec la même hiérarchie de niveaux au dernier bloc (MetaCLIP-2 figé 0.229/0.160 pour HRL–HRL/LRL ; SigLIP-2 0.212/0.158). L’écart de modalité texte-image de Liang et al. (2022) fournit une échelle naturelle: les écarts linguistiques de niveau croissent de manière monotone (MetaCLIP-2 30,4/36,7% pour HRL–HRL/LRL, SigLIP-2 18,1/25,0%, IC bootstrap non chevauchants).

## G.2 Classificateur d'identification linguistique par couche

La figure 3 étend la sonde principale de classifieur de langue de la section 4.1 du plongement projeté final à chaque bloc transformeur intermédiaire, montrant comment le signal linguistique linéaire évolue le long du chemin avant sur les deux encodeurs et les deux états. Trois familles de classificateurs (régression logistique, SVM linéaire, MLP à une seule couche cachée) sont rapportées pour vérifier que le signal est linéaire plutôt qu'un artefact non linéaire d'une sonde quelconque.

p20-04.png

Tableau 21: Balayage SigLIP-2: profondeur entraînable M.

p20-05.png

Tableau 22 : Balayage SigLIP-2 : pondération de la perte d'alignement λalign.

## G.3 Effacement linéaire de rang supérieur : balayage INLP itéré

INLP (Ravfogel et al., 2020) itéré jusqu'aux rangs {12, 32, 64,128} sur le plongement de texte projeté, avec des contrôles aléatoires de sous-espace orthogonal de même rang. À travers les deux encodeurs et les deux états, l'exactitude du classifieur diminue de ≥ 90 % à 37–50 % au rang 128, tandis que la récupération reste généralement proche du contrôle aléatoire de même rang, avec des écarts allant jusqu'à 2,9 points de pourcentage dans les cellules rapportées (MetaCLIP-2 figé LRL au rang 128 : 43,8 contre 40,9). La falsification du déplacement de biais de la Section 4 est donc stable du rang 12 au rang 128 sur les deux architectures.

## G.4 Écart de modalité contre écart de langue, Tableau complet

L'écart de modalité texte-image de Liang et al. (2022) fournit une échelle naturelle contre laquelle lire l'écart interlingue de la Section 8. Le Tableau 27 rapporte l'écart de modalité ∆<sub>mod</sub> et les écarts de langue moyens intra-HRL et inter-niveaux (HRL–LRL) en fractions de ∆<sub>mod</sub> pour les deux encodeurs.

## G.5 Composition du pool d'entraînement du tronc : un tronc uniquement HRL nuit au LRL

L'état calibré canonique entraîne le tronc de la couche avant sur le pool de 11 langues (HRL-6 + LRL-5) avec le centroïde de 11 langues comme ancre. Une alternative naturelle consiste à utiliser uniquement les 6 langues HRL pour la supervision et l'ancrage — sans doute moins coûteux à obtenir, et une sonde intéressante pour savoir si les gains de récupération des LRL proviennent de l'exposition aux LRL ou simplement de la traction du centroïde HRL.

p21-01.png

Figure 3 : Exactitude par couche du classifieur de langues sur entraînement COCO-translated / test XM3600 (OOD, 13 langues, hasard 7,7 %). Les courbes logistique, SVM linéaire et MLP à une seule couche cachée suivent avec ≤ 3 pp sur les deux encodeurs dans les deux états — le signal de langue est une direction linéaire claire. MetaCLIP-2 : gelé 96–99 %, calibré décroît à ∼ 65–69 % à ℓ=23. SigLIP-2 : gelé 71–83 %, calibré 64–86 % (∼ 63–70 % à ℓ=26).

p21-02.png

Tableau 23: Balayage SigLIP-2: taux d'apprentissage à M=3, λalign=1.

p21-03.png

Tableau 24 : Balayage SigLIP-2 : variante d'ancrage à M=3, λalign=1, lr 2,4×10<sup>−4</sup>.

L'effondrement de la LRL du tronc uniquement HRL exclut l'interprétation « tout tirer vers l'anglais » : la réduction des résidus de la LRL et l'amélioration de la récupération de la LRL nécessitent des données parallèles de la LRL pendant l'entraînement. L'équation 4 caractérise la composante de ligne regroupée une fois qu'un état est produit ; l'ablation montre que la production d'un état LRL corrigé nécessite une supervision LRL, puisque la correction apprise ne se transfère pas automatiquement aux distributions que le tronc n'a pas été entraîné à façonner.

p21-04.png

Tableau 25 : Ablation des variantes d'ancrage : moyenne i2t R@1 (%) du pool LRL-5 entraîné pour chaque variante d'ancrage sur chaque banc d'essai, les deux encodeurs (EN = EN-uniquement). La variante canonique 11-lang l'emporte sur la moyenne inter-benchmarks pour les deux encodeurs de 1 à 2 pp ; HRL-6 l'emporte sur les cellules individuelles (Flickr30k-200 SigLIP-2, XM3600 SigLIP-2) mais perd en moyenne ; EN-uniquement est dominée partout. Même pipeline d'évaluation qu'à l'Annexe D.

## G.6 Catastrophe de réinitialisation dure inter-architecture

La réinitialisation dure — tirer les M premiers blocs à partir d'une nouvelle initialisation aléatoire plutôt que des poids pré-entraînés — est moins performante que le réglage fin doux de 13 à 20 pp sur MetaCLIP-2 (Section 6, Annexe F). Sur les encodeurs à attention bidirectionnelle, l'écart est bien pire.

## G.7 La redondance interlinguale résiduelle survit à l'étalonnage du tronc

La section 4.1 rapporte que la moyenne des six plongements HRL d'une phrase parallèle améliore le HRL R@1 de MetaCLIP-2 de 78,1 % à 95,5 % sur XM3600. Une question naturelle est de savoir si cet avantage de la moyenne disparaît après calibration—c'est-à-dire si le rôle du tronc est d'éliminer la redondance de contenu interlingue que la moyenne exploite.

p22-01.png

Tableau 26 : Balayage des rangs INLP sur le plongement textuel projeté.

p22-02.png

Tableau 27 : Écart de modalité (distance cosinus) et écarts linguistiques moyens intra-HRL / inter-niveaux HRL–LRL en fraction de l'écart de modalité sur 500 images XM3600. Les crochets indiquent les intervalles de confiance bootstrap à 95 % à partir de 1 000 rééchantillonnages du pool d'images. L'ordre des niveaux HRL–HRL < HRL–LRL est préservé avec des intervalles de confiance non superposés dans les deux architectures. Résumé dans l'Appendice G.1.

La quasi-invariance du bénéfice de moyennage sous calibration est la même observation vue sous un angle différent que le résultat LEACE : une structure interlingue linéaire existe dans le plongement projeté, elle n'est pas ce qui porte l'alignement, et le tronc ne la supprime pas par optimisation. L'intervention du tronc de la Section 6 agit sur la structure pertinente pour l'alignement, laissant la redondance de contenu pertinente pour la moyenne approximativement intacte.

## G.8 Calcul de la moyenne interlinguistique entre les architectures et les benchmarks

Le gain dû au moyennage HRL n'est pas spécifique à MetaCLIP-2 ou à XM3600. Le tableau 31 étend la sonde à cinq encodeurs multilingues vision-langage figés—MetaCLIP-2, SigLIP-2, AltCLIP, NLLB-CLIP-L, mSigLIP (Annexe J)—sur XM3600 et Flickr30k-200, comparant la moyenne par langue à un centroïde de pool (HRL-6 ou LRL-5). Les plongements sont normalisés en L2 avant la moyenne et le centroïde est renormalisé avant la récupération ; la galerie est le sous-ensemble standard de 1 000 images.

p22-03.png

Tableau 28 : Ablation du pool d'entraînement du tronc sur SigLIP-2 SO400M. L'entraînement du tronc sur les six langues HRL seulement préserve la récupération HRL mais endommage la récupération LRL en dessous de la référence figée (0.381 → 0.16). Le pool de 11 langues—qui expose le tronc à la supervision LRL—est essentiel pour les gains LRL. La récupération LRL n'est donc pas un effet secondaire de l'alignement des centroïdes HRL seul ; elle nécessite que le tronc de la couche frontale encode la structure de traduction parallèle pour toutes les langues entraînées.

p22-04.png

Tableau 29 : Résultat de la ré-initialisation dure vs. douce selon les régimes d'attention (R@1). MetaCLIP-2 à attention causale tolère la ré-initialisation dure avec une dégradation partielle ; SigLIP-2 à attention bidirectionnelle (base et SO400M) s'effondre à un taux de récupération proche de zéro, indépendamment de M. Lecture : sous attention bidirectionnelle, un front ré-initialisé émet des états cachés hors distribution que la moitié arrière fixe ne peut pas récupérer ; sous attention causale, les tokens tardifs (y compris le EOS regroupé) contournent partiellement la perturbation. Le réglage fin doux est donc le seul régime viable sur SigLIP-2.

Le centroïde du groupe LRL est le résultat le plus frappant : la moyenne de cinq plongements LRL individuellement faibles améliore la récupération LRL de ≥ +10 points de pourcentage dans chaque cellule (encodeur, banc d'essai), et dépasse 55 % sur XM3600 LRL pour quatre des cinq encodeurs (MetaCLIP-2 77,8, SigLIP-2 55,0, NLLB-CLIP-L 73,1, mSigLIP 62,0 ; AltCLIP est à la traîne avec 18,5, correspondant à sa faible référence figée). Cela exclut l'interprétation de la moyenne HRL comme « mélanger les langues fortes jusqu'à ce que la récupération se rétablisse » : la moyenne au sein d'un groupe faible extrait également un contenu substantiel pertinent pour l'alignement, donc la redondance interlingue est plus large que HRL-vs-LRL.

## G.9 Prévalence des données vs. divergence de la première moitié

Le tableau 32 associe la prévalence préalable à l'entraînement de chaque langue entraînée, telle qu'elle est rapportée dans le tableau 12 de Wang et coll. (2026), à son résidu r(L) de profondeur M figée (équation 3, valeurs par langue dans le tableau 36). La corrélation de rang est négative sur les deux encodeurs: Spearman −0,88 (p = 0,002) sur MetaCLIP-2 et −0,64 (p = 0,054) sur SigLIP-2 sur les dix langues autres que l'anglais, en utilisant des tests de permutation exacte bilatéraux sur toutes les permutations d'étiquettes 10!. La divergence de trajectoire du dernier bloc d<sub>N−1</sub>(L) donne le même signe (−0.88 / −0.79).

Il s'agit d'un contexte corroborant, et non d'une seconde découverte. Avec n=10, une corrélation de rang comporte une large incertitude ; la prévalence co-varie avec la qualité du corpus, la couverture du tokeniseur et le système d'écriture à travers ce groupe ; et contrairement aux interventions des Sections 4–5, rien ici n'est manipulé, donc cela ne peut pas autoriser une lecture causale des données de pré-entraînement sur la divergence.

p23-01.png

Tableau 30 : MetaCLIP-2 sur les légendes de XM3600 : moyenne par langue du R@1 HRL-6 et le R@1 moyenné HRL correspondant, avant et après calibration. Les deux lignes proviennent de la même exécution de moyenne, dont l'état calibré est un frère M=4 du tronc canonique, de sorte que les deux sont directement comparables. Le bénéfice de moyenne de +17 pp est essentiellement inchangé par la calibration. La calibration laisse l'écart entre les deux barres essentiellement inchangé plutôt que de les faire coïncider, malgré des valeurs absolues modestement plus faibles dans cette exécution de frère : la redondance de contenu interlingue que la moyenne exploite n'est pas supprimée par la calibration mais est préservée aux côtés du signal pertinent pour l'alignement, conformément à la dissociation effacement–récupération de la section 4.

## G.10 Géométrie du gain de moyennage interlingue

Les annexes G.7 et G.8 établissent que la moyenne de pool améliore la récupération et que l'amélioration persiste après calibration. Le tableau 33 rapporte la géométrie sous-jacente : la norme de pré-normalisation des plongements projetés individuels, la norme du centroïde du groupe des plongements normalisés L2 (une mesure de dispersion — 1 signifierait que le groupe est colinéaire), et le décalage du cosinus texte–image entre les plongements par langue et le centroïde renormalisé.

Deux quantités expliquent le gain. Dans l'état figé, ∥c∥ est de 0,77 à 0,88 : les langues regroupées sont suffisamment en désaccord pour que la moyenne annule les composantes spécifiques à la langue tout en conservant le contenu partagé. Et le cosinus du centroïde à l'image dépasse le cosinus moyen par langue dans chaque cellule — +0,063 (HRL) et +0,059 (LRL) sur MetaCLIP-2 congelé, +0,027 et +0,010 sur SigLIP-2 congelé — ce qui est la forme géométrique du gain de récupération. Après calibration ∥c∥ augmente (0.796 → 0.877 sur MetaCLIP-2 HRL, 0.812 → 0.916 sur SigLIP-2 HRL), c'est-à-dire que le pool est plus concentré, et l'avantage du centroïde diminue en conséquence (+0.063 → +0.036; +0.027 → +0.011) tandis que la similitude absolue par langue augmente. La calibration rapproche les langues les unes des autres plutôt que d'éliminer la redondance qu'exploite la moyenne.

## G.11 Comment l'étalonnage de la couche frontale redessine la trajectoire ultérieure

Section 8 renvoie ici à la question à laquelle le tronc est censé répondre : seuls les M premiers blocs sont entraînés, que se passe-t-il alors pour les N − M blocs qui suivent ? Quatre mesures déjà présentes dans cet article y répondent sous différents angles, et la figure 4 ajoute la mesure de divergence elle-même.

(i) Similarité par couche. Le CKA interlingue augmente à l'entrée du projecteur, vingt blocs après la région entraînée (Figure 2) : 0,458 → 0,556 sur MetaCLIP-2, 0,302 → 0,451 sur SigLIP-2. ii) Résidu de la moitié antérieure. r(L) montre ce que le tronc fait à sa propre profondeur (Tableau 36) ; la norme de l'état caché double approximativement sous calibration, donc la quantité informative est ρ̄L · r(L) plutôt que r(L) seul. (iii) Sensibilité de la moitié arrière. La moitié arrière gelée répond de manière inégale sur la variété gelée (rapports échantillonnés allant jusqu'à 0,81 pour MetaCLIP-2 sw) mais de manière uniforme sur la variété calibrée ([0,27, 0,33] pour les onze langues, Tableau 35) — le tronc déplace les états dans une région que la moitié arrière gelée gère de manière plus stable. (iv) Divergence. La Figure 4 trace dℓ(L) (Équation 1) à chaque bloc. À l'état gelé, la courbe LRL se situe au-dessus de la courbe HRL à chaque profondeur sur les deux encodeurs, avec un écart de niveau de dernier bloc de 0.119 (MetaCLIP-2) et 0.143 (SigLIP-2) ; après calibration, la divergence LRL chute de 0.515 à 0.261 et de 0.700 à 0.343, et l'écart de niveau à 0.022 et 0.045. Par langue, chaque langue entraînée se termine à l'intérieur de [0,22, 0,29] sur MetaCLIP-2 et [0,25, 0,37] sur SigLIP-2, contre des écarts du modèle figé de [0,36, 0,62] et [0,48, 0,77].

Ensemble, ces éléments indiquent que le tronc ne se contente pas de déplacer sa propre sortie : il déplace les états de profondeur M dans une région dont l'image par la moitié arrière figée est mieux alignée entre les langues. La récupération est partielle, et le document est explicite sur les points de référence. La calibration récupère +9,6 / +17,1 pp sur LRL (Tableau 3) où le patch profond à une seule ligne atteint 73,4 % à partir d'une référence de 44,1 % sur MetaCLIP-2 LRL, et un centroïde multi-HRL à la même profondeur dépasse même la référence anglaise mono-source (Annexe I.5). Un patch à une seule ligne à la même profondeur ℓ=M, inversement, récupère bien moins que le tronc (Annexe I.1). La calibration et le patching par permutation EOS agissent donc sur le même objet au niveau de la trajectoire et produisent des changements géométriques convergents, la calibration sur une entrée générale plutôt que sur une légende parallèle d'oracle. Les deux restent des interventions distinctes — le patch de même profondeur est beaucoup plus faible, le patch profond plus fort — plutôt que l'une soit une forme paramétrée de l'autre, ou une borne prouvée sur l'autre.

p24-01.png

Tableau 31 : Moyenne par niveau du R@1 i2t sur XM3600 / Flickr30k-200 pour la référence par langue (« mean ») contre le plongement du centroïde de pool (« centroid »), pour les deux choix de pool (HRL-6 et LRL-5). Tous les cinq encodeurs sont figés. La moyenne HRL améliore la récupération de +5,7 à +38,5 points de pourcentage dans chaque cellule ; la moyenne LRL est également positive dans chaque cellule (deux cellules dépassent +33 points de pourcentage), donc la redondance de contenu interlingue n'est pas exclusive au pool HRL. La plus petite augmentation du centroïde LRL d'AltCLIP reflète sa faible référence LRL figée (6,6 / 9,1). La ligne MetaCLIP-2 provient de la réplication indépendante entre encodeurs utilisée pour ce tableau ; sa différence de 0,2 point de pourcentage par rapport au Tableau 30 reflète cet artefact d'évaluation séparée.

p24-02.png

Tableau 32 : Prévalence de pré-entraînement (pourcentage de pages dans WebLI-100B, Tableau 12 de Wang et al., 2026) en fonction du résidu gelé à la profondeur M, r(L) ; les lignes sont classées par prévalence. Ce tableau désigne sept langues peu dotées couvrant 0,001–0,267 % (Section 3), dont cinq font partie de notre pool entraîné ; il classe le coréen comme langue bien dotée. L'anglais sert de référence pour r(L) et est exclu de la corrélation (n=10).

p24-03.png

Tableau 33 : Géométrie de la moyenne de pool sur le sous-ensemble de 1 000 images XM3600. ∥t<sub>L</sub>∥ brut : moyenne ± écart-type de l'échantillon à travers les langues du pool de la norme moyenne par langue avant normalisation. ∥c∥ : norme moyenne du centroïde par ligne du pool de plongements normalisés L2. cos(ĉ, v) : cosinus entre le centroïde renormalisé et le plongement d'image apparié. ∆ : ce cosinus moins le cosinus moyen par langue texte–image.

## Annexe H : Sensibilité échantillonnée de la moitié arrière gelée

L'enveloppe de l'équation 4 est utile uniquement si la réponse de la moitié arrière à un changement à la profondeur M est numériquement faible. Cette annexe rapporte deux mesures par cellule (modèle, état) sur les légendes XM3600, en utilisant le même pool de 1000 légendes alignées sur l'image que les expériences principales de récupération : une borne supérieure spectrale uniquement pour l'architecture, et une sonde de sensibilité échantillonnée le long de la coordonnée mise en commun. Seule la première est une borne ; la seconde est un diagnostic, pour les raisons données à la fin de cette annexe.

Borne supérieure de la norme spectrale par bloc. Chaque bloc transformeur dans ψ combine les projections {q, k, v, out, fc1, fc2} avec des LayerNorms et des connexions résiduelles. Nous bornons chaque bloc par des produits de normes spectrales, puis multiplions sur la moitié arrière. Nous rapportons un produit naïf « tout-six » et une variante à borne résiduelle remplaçant chaque produit de bloc par 1 + prod<sub>attn</sub> + prod<sub>mlp</sub> ; le tableau 34 donne les nombres résultants.

p25-01.png

Figure 4 : Divergence du chemin avant par couche dℓ(L) (Équation 1) à la position EOS, sur 1 000 légendes alignées sur des images XM3600 et les 11 langues entraînées. Ligne pleine : figé ; ligne en pointillés : calibré sur le tronc. Les courbes sont des moyennes par niveau sur les HRL non anglais (n=5) et les LRL-5. Zone ombrée : les blocs avant entraînés sur le tronc (M=4 sur MetaCLIP-2, M=3 sur SigLIP-2). Les axes et l'ombrage correspondent à la Figure 2 pour une lecture côte à côte ; aucun réentraînement n'est impliqué, seulement un passage avant des encodeurs figés et calibrés.

Sensibilité par ligne regroupée échantillonnée. Pour chaque état du modèle, 1 000 légendes XM3600 en anglais donnent h<sub>M</sub>(x<sup>en</sup><sub>i</sub>) ∈ R<sup>d</sup> pour i = 1..1000. Chaque h<sub>M</sub> est perturbé par un bruit gaussien δ<sub>i,k</sub> à norme contrôlée ∼ N(0, σ<sup>2</sup><sub>k</sub>I) à six échelles σ<sub>k</sub> de 0,001 à 0,5 fois ∥h<sub>M</sub>(x<sup>en</sup><sub>i</sub>)∥, avec trois tirages par échelle. Comme la perturbation ne déplace que la ligne regroupée, nous prenons le ratio à travers l'application conditionnelle.

p25-02.png

qui maintient les lignes non groupées H<sub>M,¬p</sub> fixes, et calcule

p25-03.png

et agrège 1 000·18 = 18 000 paires de sondes en tant que moyenne, p95 et maximum. En tant que perturbation de la matrice complète, ceci est supporté par la ligne regroupée seule—∆<sub>i,k</sub>[j, :] = δ<sub>i,k</sub> pour j = p et 0 sinon, donc ∥∆<sub>i,k</sub>∥F = ∥δ<sub>i,k</sub>∥. Un changement uniquement sur la ligne regroupée est exactement l'intervention que la Section 5.1 effectue, donc ceci est la sonde correspondante pour le résultat de patching ; le calibrage du tronc déplace en outre les lignes non regroupées, ce qui explique pourquoi l'Équation 4 est une enveloppe sur la coordonnée regroupée plutôt que sur le changement complet de profondeur-M.

Ce que les ratios échantillonnés établissent et ce qu’ils n’établissent pas. L'équation 9 est un quotient de différence à perturbation finie aux points échantillonnés, donc ni sa moyenne ni son maximum ne majore

p25-05.png

la constante que l'équation 4 suppose, avec S les états produits par le tronc et leurs contrefactuels de lignes regroupées : le maximum échantillonné est une borne inférieure sur ce suprémum, et les sondes gaussiennes à six échelles de norme ne couvrent qu'une mince tranche de S. Le produit spectral ci-dessous est la seule quantité ici qui soit une véritable borne supérieure sur l'équation 10, et elle est trop lâche pour être utilisée. Nous lisons donc les tableaux 34 et 35 comme une preuve de la façon dont la moitié arrière se comporte dans la région que le tronc produit réellement – et comme une comparaison relative entre les états congelé et calibré – et non comme un certificat que l’équation 4 tient avec K à la valeur tabulaire.

p25-04.png

Tableau 34 : Rapports de sensibilité ρ des lignes regroupées échantillonnées (Équation 9) de la moitié arrière pour chaque (modèle, état) : moyenne et maximum sur 18 000 paires de sondes gaussiennes à des échelles contrôlées en norme sur les légendes XM3600 en anglais. Limite supérieure de la norme spectrale (architecture uniquement) : 3,6×10⁵⁰ (MetaCLIP-2), 1,6×10⁶⁵ (SigLIP-2) — valide mais non informative. Les moyennes observées restent dans [0,27, 0,46] dans toutes les cellules ; après calibration, le rapport maximum observé diminue de 6,0× sur MetaCLIP-2 et de 2,6× sur SigLIP-2. Il s'agit de rapports échantillonnés, non de limites (voir ci-dessous).

Pourquoi le produit spectral n'est pas informatif. La limite naïve traite chaque projection comme indépendamment maximale, en ignorant les annulations à travers les branches résiduelles, le support de faible dimension de hM, et la renormalisation LayerNorm inter-blocs. La sonde échantillonnée mesure plutôt la réponse de ψ sur des échantillons h<sub>M</sub> issus de la distribution, ce qui est le régime dans lequel l'Équation 4 est appliquée.

Pourquoi les ratios échantillonnés diminuent sous calibration. Les entrées h<sub>M</sub> à ψ diffèrent par état: les cellules congelées utilisent des activations de couche intermédiaire pré-entraînées, tandis que les cellules calibrées utilisent des sorties de tronc formées par l'objectif centroïde projeté. Les états post-tronc occupent donc une sous-région plus serrée dans laquelle ψ répond moins à un changement de ligne regroupée. Le ratio moyen observé chute de 39 % sur MetaCLIP-2 et de 32 % sur SigLIP-2, et le ratio maximal observé chute de 6,0× et 2,6× respectivement ; les deux directions indiquent ce resserrement et aident à expliquer pourquoi la calibration produit des gains de récupération stables plutôt qu'une amplification des perturbations de la moitié avant.

Sensibilité spécifique à la langue. La sonde exclusivement en anglais du Tableau 34 masque la variation linguistique de la contractivité de la moitié postérieure. La répétition de la sonde basée sur l'échantillon avec h<sub>M</sub> tiré de chacune des 11 langues entraînées (1 000 sous-titres XM3600/lang × 18 paires de perturbations) donne le tableau 35.

p26-01.png

Tableau 35 : Rapport de sensibilité échantillonné moyen de la moitié arrière, sondé au niveau des régions spécifiques à la langue h<sub>M</sub> (1 000 légendes XM3600/langue, 18 000 paires de perturbations gaussiennes/cellule). En gras > 0,75. MetaCLIP-2 gelé est conditionné par niveau (HRL 0,45–0,60 ; LRL entraîné atteint 0,77 fil, 0,81 sw) ; SigLIP-2 gelé est plus plat (0,37–0,48, l'attention bidirectionnelle lisse la réponse). L'étalonnage ramène chaque langue sondée dans [0,27, 0,33], un point de fonctionnement plus étroit et moins réactif.

La moitié arrière gelée ne répond pas uniformément sur le manifold h<sub>M</sub> : les LRLs entraînés sur MetaCLIP-2, notamment fil et sw, atteignent des ratios ≈ 0,8, donc prendre la valeur EN-only ≈ 0,5 comme K à travers les langues sous-estimerait l'enveloppe de l'Équation 4. L'étalonnage ramène les 11 langues entraînées dans une seule région contractive : chaque cellule étalonnée se situe dans [0,27, 0,33], soit un resserrement d'environ 2× par rapport aux pires cellules LRL gelées.

Résidu de la moitié antérieure r(L) par langue. La quantité complémentaire dans la borne de l'Équation 4 est r(L) := E<sub>x</sub>∥h<sub>M</sub>(x<sup>L</sup>) − h<sub>M</sub>(x<sup>en</sup>)∥, la distance entre l'état regroupé de la couche intermédiaire de chaque langue et l'état regroupé parallèle en anglais du même état de l'encodeur. Le tableau 36 rapporte r(L) pour les deux encodeurs et les états, calculé sur les légendes XM3600 alignées par clé d'image.

p26-02.png

Tableau 36 : Résidu frontal r(L) = E<sub>x</sub>∥hM (xL) - hM (xen )∥, chaque état mesuré par rapport à sa propre référence en anglais afin que r(en) = 0, sur les deux encodeurs (M=4 pour MetaCLIP-2, M=3 pour SigLIP-2 ; 1 000 légendes XM3600 alignées sur les images/langue). Le résidu r(L) figé se situe dans ∼ 7-10 pour MetaCLIP-2, ∼ 7-10,5 pour SigLIP-2 ; sous calibration, la norme de l'état caché ∥h<sub>M</sub> ∥ augmente (∼ 10 → 21 sur MetaCLIP-2, ∼ 14 → 32 sur SigLIP-2), donc l'échelle pertinente est le produit ρ̄L · r(L) plutôt que r(L) seul (voir le tableau 35 pour ρ̄L).

Après convergence, à la fois la réponse observée de la moitié arrière ρ̄L sur le support de sortie du tronc et le résidu relatif r(L)/∥h<sub>M</sub> ∥ restent dans une plage étroite à travers le groupe de 11 langues, donc le ρ̄L · r(L) calibré se situe dans [2.2, 3.7] sur MetaCLIP-2 et [2.8, 6.0] sur SigLIP-2. C'est là que l'enveloppe de l'équation 4 est informative en tant qu'échelle de sensibilité conditionnelle observée plutôt qu'en tant que limite certifiée.

Prédictivité de ρ̄L ·r(L) pour l'aptitude du tronc. L'équation 4 relie le résidu d'embedding projeté à l'échelle de la ligne regroupée sur la sortie hM calibrée du tronc ; ci-dessous, nous substituons le rapport moyen observé ρ̄L (Tableau 35) à la constante supposée K. La figure 5 compare cette quantité avec le relèvement de calibration par langue ∆ := R@1<sub>cal</sub> -R@1frozen à travers les 11 langues entraînées sur les deux encodeurs (n=22 regroupées). Pearson est modéré (MetaCLIP-2 ρ=0,55, SigLIP-2 ρ=0,69, groupé ρ=0,70), tandis que Spearman est fort (MetaCLIP-2 0,79, SigLIP-2 0,91, groupé 0,75). Le signe positif reflète principalement la difficulté de la référence : les langues à référence faible ont une divergence figée de la moitié avant plus grande et plus de marge de manœuvre pour la calibration. Ainsi, l'échelle de sensibilité conditionnelle observée classe les LRLs entraînés au-dessus des HRLs en termes d'aptitude, mais elle ne prédit pas de manière nette le relèvement par langue.

## Annexe I : Contrôles de patching supplémentaires et confiance Bootstrap

Cette annexe rapporte six contrôles pour l'interprétation causale de la Section 5.1, de la Section 6 et de la Section 4 : (a) patching sur une seule ligne à ℓ = M pour distinguer la calibration d'un patch de profondeur de tronc ; (b) patching non-EOS pour séparer la tautologie de pooling du sauvetage substantiel ; (c) contrôles par légendes aléatoires en anglais, y compris la variante non tautologique ℓ = N−4 ; (d) intervalles de confiance bootstrap ; (e) patching à partir de sources françaises et multi-HRL pour tester la spécificité de l'anglais ; et (f) un effaceur antagoniste non linéaire sondant si le résultat d'orthogonalité linéaire de LEACE s'étend au-delà de l'effacement linéaire.

Ce que le patch remplace. Écrivant p<sub>L</sub> pour la position regroupée (EOS) d'une légende en langue-L, p<sub>T</sub> pour la cible et p<sub>A</sub> pour la source, la matrice corrigée de la Section 5.1 est, ligne par ligne,

p27-01.png

de sorte qu'une seule ligne change et que tous les autres états de token restent à leur valeur de langue cible. Parce que les deux encodeurs agrègent différemment (MetaCLIP-2 au niveau d'un token EOS dynamique, SigLIP-2 à la dernière position collante ; Section 3), p<sub>A</sub> et p<sub>T</sub> diffèrent généralement. Le contrôle (b) ci-dessous patche une ligne j ̸= p<sub>T</sub> à la place, isolant la contribution de la ligne mise en commun.

## I.1 Patch à ℓ = M : étalonnage du tronc ≠ patch à une seule rangée à la profondeur du tronc

Si l'étalonnage n'était qu'une forme paramétrique de patch<sub>M, en→L</sub>, le patchage de l'encodeur gelé à la profondeur M devrait reproduire ses gains. Ce n'est pas le cas (Tableau 37) : ℓ = M déplace le LRL de seulement −0.1 à +2.5 pp à travers les quatre cellules, et la meilleure couche dans {M−1, . . . , M+4} atteint un maximum de +3.5 pp, bien en dessous des +9.6–17.1 pp de l'étalonnage. L'étalonnage semble donc restructurer la moitié avant à travers les couches entraînées M plutôt que d'imiter un patch de même profondeur à une seule rangée.

p27-02.png

Tableau 37 : Appliquer un patch à la ligne EOS à la profondeur de calibration M donne au plus +2,5 pp sur LRL, bien en dessous des +29,3 pp du patch de couche profonde à ℓ = N−4 (Tableau 2) ; la meilleure couche atteint +30,2 pp et le point final quasi tautologique ℓ = N−1 +25,3 pp. La meilleure couche dans {M−1, . . . , M+4} n'atteint que +3,5 pp, donc la calibration n'est pas un patch appliqué lors de l'inférence sur une seule ligne à la même profondeur.

## I.2 Patching de position non-EOS : tautologie de pooling vs. sauvetage par couche profonde

Parce que l'état EOS du dernier bloc est l'entrée du projecteur, un patch de ligne EOS à ℓ = N−1 écrase directement la représentation regroupée. Trois diagnostics du modèle figé MetaCLIP-2 séparent cette tautologie du sauvetage substantiel (tableau 38).

## I.3 Patch de légende anglaise aléatoire : versions tautologiques vs. non-tautologiques

Ce contrôle remplace la ligne EOS par l'état caché EOS d'une légende anglaise différente, échantillonnée aléatoirement, provenant du même ensemble d'images (Tableau 39). La version ℓ = N−1 est en partie tautologique car le remplacement est l'entrée du projecteur pour une autre légende en anglais. La version ℓ = N−4 laisse trois blocs de la moitié arrière avant la projection ; random-EN fait toujours s'effondrer la récupération, tandis que parallel-EN s'approche de la référence anglaise à source unique. Ainsi, le sauvetage semble spécifique au contenu, nécessitant l'EOS anglais à contenu parallèle plutôt qu'un vecteur issu de la distribution anglaise ; la réplication SigLIP-2 montre que le schéma n'est pas spécifique à l'attention causale.

p28-01.png

Figure 5 : Échelle de sensibilité conditionnelle observée par langue ρ̄L · r(L) (état calibré, XM3600) en fonction du relèvement du tronc ∆ := R@1<sub>cal</sub> - R@1frozen sur XM3600, 11 langues entraînées par encodeur. Cercles bleus : HRL-6 ; carrés orange : LRL-5. Le point anglais se situe à ρ̄en · r(en) = 0 par construction. Le classement de Spearman est fort pour les deux encodeurs, dominé par la co-variation avec la difficulté de référence plutôt que par une puissance prédictive indépendante.

p28-02.png

Tableau 38 : Contrôle de la tautologie de pooling sur MetaCLIP-2 figé. À ℓ=23, le patchage de la fin de séquence remplace l'entrée du projecteur et le patchage des jetons intermédiaires n'a aucun effet. À ℓ=20, trois blocs de la moitié arrière restent : le patch de la fin de séquence sauve LRL 44,1 → 73,4 %, tandis qu'un patch de jeton intermédiaire donne une augmentation de +5,5 points de pourcentage de la sauvegarde de LRL, indiquant que les positions non regroupées portent également un contenu pertinent pour l'alignement. Les chiffres par langue seront publiés avec la base de code.

## I.4 Intervalles de confiance de Bootstrap pour les deltas de patching par langue

Les sauvetages LRL par langue derrière le tableau 2 sont confirmés par bootstrap avec 1 000 rééchantillons des 1 000 lignes image-légende XM3600. Les intervalles ci-dessous sont pris à la meilleure couche ℓ⋆ de chaque cellule, qui est le cas d'intervalle le plus large ; le tableau 2 lui-même rapporte l'ancre ℓ = N−4, dont les valeurs LRL sont inférieures de 0,9 (MetaCLIP-2) et 4,2 (SigLIP-2) pp. Les lignes sont échantillonnées avec remise et l'appariement image-légende est préservé. La meilleure couche ℓ⋆ dans le tableau 40 est fixée à partir du balayage de l'échantillon complet plutôt que resélectionnée par rééchantillonnage, de sorte que les IC mesurent la variance de récupération à cette couche, et non l'incertitude de sélection de couche conjointe. Re-sélectionner ℓ⋆ élargirait modestement les IC d'environ ±0,5–1,5 pp lorsque les couches adjacentes sont ex æquo ; le tableau 40 montre néanmoins des estimations ponctuelles bien à l'intérieur de leurs intervalles et préserve l'ordre des niveaux.

p28-03.png

Tableau 39 : R@1 moyen par niveau pour le contrôle aléatoire-EN avec correctif EOS. La paire MetaCLIP-2 ℓ=N−1 se situe à l'intérieur de la tautologie de regroupement. À une profondeur non tautologique ℓ=N−4, le modèle parallèle-EN sauve la récupération près de la référence anglaise à source unique de chaque encodeur, tandis que le modèle aléatoire-EN s'effondre en dessous de la référence. La réplication de SigLIP-2 soutient la spécificité du contenu au-delà de l'attention causale.

## I.5 Généralisation de la langue source : source française et moyenne multi-HRL

Pour tester la spécificité de l'anglais, nous répétons le protocole EOS-swap sur MetaCLIP-2 congelé avec le français comme source unique et avec l'état caché moyen EOS dans les six langues HRL (en, fr, de, es, zh, ko). Les deux sont appliqués à ℓ = N−4 = 20, la profondeur substantive de sauvetage non tautologique de la section 5.2.

## I.6 Effaceur antagoniste non linéaire : les preuves au-delà du linéaire restent peu concluantes

Le résultat LEACE (Section 4) montre qu'une projection linéaire P<sub>lang</sub> peut réduire l'exactitude du classifieur linéaire de langue au niveau du hasard tout en maintenant la récupération dans une marge de ±1,5 point de pourcentage par rapport à la référence. Nous demandons si un effaceur non linéaire donne la même conclusion. Un effaceur MLP fθ : RD → RD est entraîné sur des plongements textuels projetés t avec une perte de reconstruction ∥f(t) − t∥<sup>2</sup> et un terme adversarial contre un classifieur de langue MLP rafraîchi périodiquement ; après 50 époques, f(t) est évalué avec un classifieur MLP nouvellement ajusté et le pipeline de récupération image-texte.

Trois lectures du tableau 42 restent cohérentes avec les données. (i) Le classifieur MLP antagoniste échoue à effacer la langue de manière non linéaire : l'exactitude du classifieur post-effaceur reste ≥ 65 %, donc la perte de récupération peut être une injection de bruit. (ii) Réduire l'identifiabilité linguistique au-delà de LEACE peut s'enchevêtrer avec l'alignement, de sorte qu'un effaceur non linéaire suffisamment fort nuirait à la récupération. (iii) Le MLP peut induire un déplacement de distribution dans f(t) (norme, échelle, anisotropie) que le scorer de récupération détecte indépendamment de l'effacement. La lecture (iii) nécessiterait de mesurer ∥f(t) - t∥/∥t∥ et cos(f(t), t) et de vérifier si la perte de récupération suit la distorsion ou l'exactitude du classifieur post-effaceur ; ceci n'est pas fait ici. Ainsi, le tableau 42 ne règle pas l’orthogonalité non linéaire, mais il ne soutient pas l’extension la plus forte de LEACE – que l’identité linguistique est causalement orthogonale à l’alignement à toutes les échelles.

Résumé des contrôles de la ronde 1. À travers ces contrôles, le patch EOS du dernier bloc ne devrait pas être le seul résultat principal, car il s'agit en partie d'une tautologie de mise en commun. L'affirmation de fond est que les patchs EOS à ℓ ∈ [N−4, N−1] sauvent la récupération à travers les blocs restants et le projecteur, tandis que les positions non-EOS aux mêmes profondeurs contribuent à un signal pertinent pour l'alignement plus petit. L'étalonnage n'est pas un patch d'une seule ligne à ℓ = M, mais une restructuration à plusieurs échantillons de la moitié avant, pour laquelle le patch de couche profonde fournit une référence d'oracle empirique. Les intervalles de confiance bootstrap sur les sauvetages LRL les plus forts sont serrés (± 3 pp), et les estimations ponctuelles de l'article principal se situent à l'intérieur de ceux-ci.

## Annexe J: Généralisation à d'autres encodeurs multilingues vision-langage

Les principaux résultats de la section 7 utilisent deux encodeurs de type EOS-pooled CLIP, MetaCLIP-2 (attention causale) et SigLIP-2 (attention bidirectionnelle). Pour tester si le phénomène et le tronc de couche frontale s'étendent au-delà de ce cadre, nous reproduisons l'écart gelé, le patchage de la ligne du pooler et la calibration du tronc sur trois encodeurs vision–langage multilingues architecturalement distincts :

AltCLIP (Chen et al., 2023): tour de texte XLM-RoBERTa-Large (24 blocs), mise en commun en position 0 (s> CLS), avec une transformation linéaire et pre_LN avant l'espace de projection image-texte CLIP initialisé à partir d'OpenAI CLIP ViT-L/14 et gelé.

NLLB-CLIP-large (Visheratin, 2023) : tour d'encodeur de texte NLLB-200 (M2M100) (24 couches), regroupé par un ClsPooler à la position 0, le token de code de langue explicite (par exemple, eng_Latn) étant préfixé par le tokeniseur NLLB. La tour de vision est SigLIP.

mSigLIP (google/siglip-base-patch16-256-multilingual) : tour de texte multilingue SigLIP-base (12 blocs, dimension cachée 768), pooling sticky-EOS à la position -1 comme dans SigLIP-2, avec pré-entraînement contrastif image-texte et une tour de vision SigLIP-base.

Le pool de 11 langues (HRL-6: en, fr, de, es, zh, ko; LRL-5: bn, fil, hi, sw, te) et le protocole de récupération de 1 000 images XM3600 sont inchangés. Pour des raisons de parité de calcul, ces encodeurs utilisent l'ancre de centroïde HRL-6 plutôt que le centroïde canonique de 11 langues (Section 6) ; sur MetaCLIP-2 et SigLIP-2, les deux ancres se situent dans une marge de ±1–2 pp pour les LRL (Annexe F), donc les conclusions qualitatives sont peu susceptibles d'être spécifiques à l'ancre. Nous utilisons le « patchage par ligne du pooler » pour le patchage en position 0 ou sticky-EOS, et nous patchons à ℓ = N−2 pour éviter la tautologie finale d'entrée poolée. Le tronc utilise le même sous-ensemble de traduction parallèle CC12M à 1M de sous-titres que les expériences principales (section 6).

p30-01.png

Tableau 40 : Intervalles de confiance bootstrap à 95 % (1 000 rééchantillonnages × 1 000 images XM3600) pour les principaux sauvetages par patch EOS et par langue à la meilleure couche fixe ℓ⋆ de chaque cellule. Notez que SigLIP-2 te a ℓ⋆ = 26 = N−1, le point terminal de référence de pooling, donc cette ligne n'est pas un sauvetage non tautologique ; l'ancrage ℓ=N−4 du Tableau 2 évite cela par construction. Langues LRL sélectionnées présentées ; le tableau complet sera publié avec la base de code.

p30-02.png

Tableau 41 : Généralisation par langue source du patch EOS sur MetaCLIP-2 figé à ℓ=N−4=20 (XM3600 1 000 images). EN/FR @20 : substitution EOS parallèle à source unique. avg-HRL @20 : moyenne des six états cachés EOS HRL. avg-HRL domine chaque ligne, portant la LRL entraînée au-delà de 88 %, au-dessus de la référence française à source unique (84,4) et de la référence anglaise (69,4). The rescue is neither English- nor source-specific; averaging aligned sources parallels the projector-level HRL-averaging boost of Section 4.1.

L'écart de niveau figé se reproduit. L'écart de récupération HRL/LRL gelé apparaît sur les trois encodeurs supplémentaires (Tableau 43). Les scores absolus varient avec le préentraînement: la tour de texte MT de NLLB-CLIP-L donne la ligne de base LRL la plus élevée (38,5%) et le plus petit écart (16,8 pp), tandis que AltCLIP a la ligne de base LRL la plus faible (6,6%, y compris une cellule coréenne brisée à 3,9%). Pourtant, HRL > LRL se maintient à travers les régimes de mise en commun (CLS / code de langue / sticky-EOS), les échelles de tour (12–27 blocs) et les objectifs de pré-entraînement (CLIP / MLM / TA / contrastif).

Patch de pooler à une rangée à ℓ = N−2. L'application du patch à la ligne mise en commun (CLS pour AltCLIP ; token de code de langue pour NLLB-CLIP ; sticky-EOS pour mSigLIP) à ℓ = N−2 sauve substantiellement la récupération LRL sur les trois encodeurs. Les pics par langue (tableau 44) reflètent les encodeurs principaux : les LRL faibles se déplacent vers la référence anglaise à source unique, les HRL s'améliorent moins parce que les références sont plus fortes, tandis que le contrôle aléatoire-gaussien détruit la récupération (omis ; correspond au papier principal).

Échelle et alignement explicite en tant que modificateurs. Les preuves publiques existantes suggèrent que l'échelle des données, l'équilibrage des langues et la supervision des paires de traduction réduisent l'ampleur de l'écart LRL sans l'éliminer dans les encodeurs actuels. Le passage à l'échelle de WebLI-100B et le suréchantillonnage des LRL améliorent la récupération pour les langues peu dotées (Wang et al., 2026), tandis que MetaCLIP-2 présente encore un écart substantiel entre les niveaux de ressources malgré une curation et un passage à l'échelle multilingues mondiaux (Chuang et al., 2025). La supervision des paires de traduction dans MURAL (Jain et al., 2021) et la tour NLLB-CLIP-L pré-entraînée en traduction (Visheratin, 2023) fournit une comparaison complémentaire : NLLB-CLIP-L a le plus petit écart parmi les cinq encodeurs ici, mais un écart de 16,8 points de pourcentage reste (Tableau 43). La calibration du tronc utilise une supervision par textes parallèles connexes à un site d'intervention post-hoc localisé ; elle n'est pas équivalente à l'intégration de l'alignement interlingue tout au long du pré-entraînement du squelette.

La calibration du tronc est reproduite avec la même recette. La recette de la section 6 se transpose directement : réglage fin en douceur des M premiers blocs, ancre de centroïde parallèle dans l'espace de projecteur gelé (HRL-6 pour la parité de calcul), alignement InfoNCE + λ=2, 20 000 étapes AdamW, lr 1,2×10<sup>−4</sup>, et le sous-ensemble parallèle CC12M de ∼ 1M-légendes. Nous balayons M ∈ {2, 3, 4, 5} sur AltCLIP et NLLB-CLIP-L, et M ∈ {2, 3, 4} sur mSigLIP; le meilleur M est choisi par le cosinus projeté sur les paires CC12M traduites. Le tableau 45 rapporte les écarts de R@1 moyennés par niveau au meilleur M pour chaque cellule (modèle, banc d'essai).

p31-01.png

Tableau 42 : Effaceur MLP antagoniste non linéaire sur les plongements textuels projetés. Un classifieur MLP re-ajusté sur f(t) retrouve encore une exactitude linguistique de 65–98 % (chance ∼ 7,7 %), donc l'effaceur n'atteint pas l'effacement de style LEACE non linéaire ; son coût de récupération (-2 à −27 pp) diffère également du résultat d'orthogonalité linéaire de LEACE. Trois interprétations compatibles sont discutées ci-dessous.

p31-02.png

Tableau 43 : R@1 moyen image-à-texte figé au sein de chaque niveau sur XM3600 (sous-ensemble de 1 000 images). L'écart HRL/LRL se reproduit sur les trois encodeurs supplémentaires. L'écart plus faible de NLLB-CLIP reflète son pré-entraînement de TA à 200 langues : les références LRL sont plus élevées que sur les encodeurs de la famille CLIP, mais un écart de 16,8 points de pourcentage persiste. La référence coréenne d'AltCLIP est défectueuse (3,9 %) ; nous traitons le coréen comme un LRL pour AltCLIP uniquement dans les analyses par langue ultérieures.

Récupération absolue après calibration du tronc. Les delta ci-dessus se traduisent par les nombres de récupération calibrés suivants sur les sous-ensembles XM3600 / Flickr30k-200 de 1 000 images:

Interprétation. L'écart de niveau gelé, le diagnostic de patching pooler-row et la recette de calibration du tronc se transfèrent à des encodeurs qui diffèrent par le pré-entraînement du texte (MLM, TA, image-texte contrastif), le regroupement (CLS / code de langue / sticky-EOS), l'échelle du texte (24 / 24 / 12 couches) et la tour de vision (CLIP ViT-L ou SigLIP). Les levées plus petites de NLLB-CLIP-L sont cohérentes avec sa ligne de base MT-pretrained plus forte, tandis que les grandes levées d'AltCLIP reflètent une ligne de base LRL gelée faible. mSigLIP montre que la recette fonctionne également sur une tour plus petite de 12 couches, avec un gain optimal à M=4 (M/N ≈ 1/3), cohérent avec la même région de fraction de profondeur observée sur MetaCLIP-2.

p32-01.png

Tableau 44 : R@1 i2t par langue sur XM3600 (1 000 images) : référence figée et meilleur pic après patching du pooler-row à ℓ = N−2 pour chaque encodeur supplémentaire. La couche de tautologie plafond anglais ℓ = N−1 est exclue. Les LRL à référence faible progressent le plus, conformément au motif de l'article principal.

p32-02.png

Tableau 45 : ∆ R@1 de calibrage du tronc (calibré − figé, moyenné par niveau, pp) sur le sous-ensemble de 1 000 images de XM3600 et la division de 1 000 images de Flickr30k-200, ensemble de 11 langues, niveaux moyennés comme HRL-6 (anglais inclus) et LRL-5. Best-M est choisi par cosinus projeté réservé sur les lignes parallèles de CC12M. Les trois encodeurs supplémentaires utilisent l'ancre de centroïde HRL-6 à chaque meilleur M du modèle pour une parité de calcul ; les lignes MetaCLIP-2 et SigLIP-2 sont les résultats canoniques de 11 langues-ancre répétés à titre de référence : leur colonne XM3600 est le sous-ensemble de 1 000 images du Tableau 3 plutôt que la suite complète, et leur colonne Flickr30k-200 correspond au Tableau 4. Tous les niveaux sont HRL-6 (anglais inclus) et LRL-5. Les fortes augmentations d'AltCLIP reflètent sa faible référence figée LRL (6,6 / 9,1) ; les plus petites augmentations de NLLB-CLIP-L reflètent sa haute référence TA-préentraînée (38,5).

p32-03.png

Tableau 46 : R@1 figé vs. calibré au moyen du tronc moyenné dans chaque niveau sur XM3600 / Flickr30k-200 (1 000 images chacun). Fermeture de l'écart de niveau (HRL–LRL, pp) : AltCLIP 42,6 → 20,8 / 39,4 → 5,5 ; NLLB-CLIP-L 16,8 → 11,2 / 8,6 → 1,5 ; mSigLIP 41,1 → 26,2 / 38,4 → 15,3.
