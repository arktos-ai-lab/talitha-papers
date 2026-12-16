> Machine translation (fr) of "Enhancing Automatic Speech Recognition Models for Maternal and Reproductive Health: Fine-Tuning and Real-World Evaluation in Wolof" by Ertony Basilwango, Yann Le Beux, Oche David Ankeli, Pierre Herve Berdys, Dhananjay Balakrishnan, https://aclanthology.org/2026.africanlp-main.27/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Améliorer les modèles de reconnaissance automatique de la parole pour la santé maternelle et reproductive : réglage fin et évaluation dans le monde réel en wolof

Ertony Basilwango, Yann Le Beux, Oche David Ankeli, Pierre Herve Berdys, Dhananjay Balakrishnan

**Affiliations**  
Ertony Basilwango1, Yann Le Beux1, Oche David Ankeli1, Pierre Herve Berdys1  
Dhananjay Balakrishnan1,2,  
1YUX Design, Senegal  
2Stanford University, USA  
  


## Résumé

Les systèmes de reconnaissance automatique de la parole (ASR) fonctionnent bien pour les langues riches en ressources, mais la plupart des langues africaines, y compris le wolof, restent sous-représentées, en particulier dans les soins de santé maternelle et reproductive. Ce travail propose une approche spécifique au domaine pour améliorer la reconnaissance automatique de la parole en wolof dans des conditions peu dotées, en abordant les données annotées limitées, la variabilité orthographique et l'alternance codique. Nous avons organisé un ensemble de données de 750 énoncés wolof validés couvrant 250 mots-clés de santé maternelle et avons appliqué l'augmentation des données pour augmenter la diversité acoustique. Les modèles pré-entraînés, y compris wav2vec 2.0 et Whisper, ont été comparés pour sélectionner des candidats à affiner. En utilisant la méthode LoRA (Low-Rank Adaptation), efficace en nombre de paramètres, un modèle Whisper a été adapté au domaine de la santé maternelle. L'évaluation à l'aide du taux d'erreur de mot (WER), du taux d'erreur de caractère (CER) et du taux d'erreur de mot-clé (KER), qui mesure l'exactitude de la transcription des termes médicaux critiques, montre des gains substantiels, réduisant le WER de 46,5% à 23,2% et le KER de 17% à 11%. Une évaluation communautaire sur 1 340 énoncés du monde réel révèle une dégradation modérée, avec une augmentation de 35 % du WER. Ces résultats démontrent que l'adaptation légère du domaine avec de petites données de haute qualité peut améliorer considérablement l'ASR pour les applications de soins de santé à faibles ressources.Ce travail introduit l'un des premiers ensembles de données Wolof ASR pour les soins de santé et présente un cadre pratique pour le développement d'outils de reconnaissance vocale fiables dans les langues sous-représentées, améliorant l'accès aux informations et aux services de soins de santé.

## Mots-clés

Reconnaissance Automatique de la Parole, Langues à Faibles Ressources, Wolof, Santé Maternelle, Augmentation de Données, Adaptation de Domaine, Évaluation d'ASR dans le Monde Réel

## 1 Énoncé du problème de contexte

La communication orale joue un rôle central dans la vie quotidienne des sociétés africaines, pourtant les technologies de la parole n'ont pas évolué au même rythme pour les langues locales (Caubrière et Gauthier, 2024). Les outils de transcription existants offrent un soutien limité ou inexistant pour la majorité des langues africaines, limitant le développement de la recherche, des services numériques et des applications spécifiques dans les domaines de la santé, de la finance, de l’éducation et de la gouvernance (Imam et al., 2025). Bien que le continent africain abrite plus de 2 000 langues, seule une très petite fraction dispose de ressources de reconnaissance automatique de la parole (ASR), et encore moins ont des systèmes qui fonctionnent de manière fiable dans des contextes réels. Les rares corpus disponibles contiennent souvent des discours gouvernementaux ou des textes religieux, qui ne reflètent pas la parole spontanée et conversationnelle, et entravent donc les performances en aval dans d’autres domaines (Mak et al., 2024).

Le wolof pose des défis importants pour l'ASR en raison de sa riche phonologie (17 voyelles et 45 consonnes) (Cissé et Sadat, 2023) et de la grande variabilité orthographique façonnée par l'usage régional, l'alternance codique avec le français et l'absence d'un système d'écriture standardisé, ce qui entraîne des incohérences de transcription et de prononciation qui entravent à la fois la modélisation acoustique et la modélisation du langage (Bourdeau, 2024). En wolof, de telles variations sont encore amplifiées par des conventions orthographiques flexibles et des alternances morphophonologiques, ce qui rend la normalisation et la gestion des erreurs des étapes de prétraitement essentielles pour une reconnaissance automatique de la parole fiable (Aliou, 2010).

Cette lacune technologique affecte de manière disproportionnée la santé maternelle et reproductive, un domaine où une documentation et une communication précises sont essentielles pour la sécurité des patients, la continuité des soins et la surveillance de la santé publique. Le manque de systèmes ASR fiables pour les langues locales, augmentant le risque de perte d’informations et d’erreurs cliniques, marginalise davantage les populations déjà mal desservies et empêche les systèmes de santé de tirer parti de l’efficacité induite par l’IA.

## 2 Travaux connexes

## 2.1 ASR pour les langues africaines à faibles ressources

La reconnaissance automatique de la parole (ASR) pour les langues africaines reste difficile en raison de données limitées, d’une grande diversité linguistique et du manque de systèmes d’écriture standardisés. La plupart des langues africaines ne disposent pas de suffisamment de données vocales étiquetées, ce qui rend difficile la construction de systèmes ASR fiables (Hedderich et al., 2021). Les ensembles de données disponibles proviennent souvent de sources formelles, telles que les discours du gouvernement ou les nouvelles diffusées, qui ne reflètent pas le discours quotidien et conversationnel (Gauthier et al., 2016). Des initiatives récentes comme AfriSpeech-200 visent à améliorer la couverture des accents africains (Olatunji et al., 2023), mais elles ne capturent toujours pas pleinement les contextes spécifiques aux domaines tels que les soins de santé, où le vocabulaire, la prononciation et le discours diffèrent. Il est également difficile d’évaluer l’ASR dans des environnements à faibles ressources, car il n’existe pas de référentiels standard ou de pratiques d’annotation cohérentes. Des métriques courantes, comme le taux d'erreur de mots (WER) et le taux d'erreur de caractères (CER), sont largement utilisées pour mesurer l'exactitude de la transcription (Jurafsky et Martin, 2009). Cependant, ces métriques sont très sensibles aux différences d'orthographe et de style d'écriture, ce qui est particulièrement difficile pour les langues africaines avec des orthographes évolutives.

## 2.2 Wolof ASR et défis linguistiques

Wolof, parlé par 10-12 millions de personnes au Sénégal, en Gambie et en Mauritanie, est encore sous-représenté dans la technologie de la parole. Les premiers ensembles de données (Gauthier et al., 2016); (Diop, 2015); (Aliou, 2010) sont limités en taille et en domaine. La langue montre une grande variation orthographique, une alternance codique avec le français et des changements sonores complexes, ce qui rend l'ASR difficile (Aliou, 2010), (Bourdeau, 2024). Les jeux de données récents, tels que Kallaama (Gauthier et al., 2024), couvrent l'agriculture, mais le désalignement de domaine persiste, soulignant la nécessité de corpus spécialisés et de prétraitement, notamment pour les domaines sensibles tels que la santé.

## 2.3 Adaptation de domaine et réglage fin pour ASR

Pour remédier à la rareté des données, les chercheurs ont adapté des modèles ASR préentraînés à des langues peu dotées en utilisant des données étiquetées limitées. Les modèles auto-supervisés comme wav2vec 2.0 (Baevski et al., 2020), Massively Multilingual Speech (MMS) (Pratap et al., 2023) et Whisper (Radford et al., 2022) apprennent des représentations robustes de la parole qui se transfèrent bien. Les méthodes d'ajustement fin efficaces en paramètres, telles que Low-Rank Adaptation (LoRA) (Hu et al., 2021), permettent une adaptation avec un coût computationnel réduit, ce qui est important dans les contextes africains où l'accès aux GPU est limité. Les travaux antérieurs montrent que l'adaptation légère et spécifique à une langue peut surpasser les modèles multilingues entraînés sur des jeux de données plus grands mais moins pertinents (Caubrière et Gauthier, 2024). Ces approches sont particulièrement utiles pour des tâches spécifiques au domaine, telles que la santé maternelle, où la collecte de données étiquetées est difficile.

## 2.4 Augmentation des données et robustesse

L'augmentation des données est couramment utilisée pour améliorer l'ASR dans les environnements à faibles ressources. Des méthodes comme la perturbation de vitesse, l'injection de bruit, le décalage de hauteur et les variations de volume peuvent réduire le taux d'erreur de mot (WER) (Alex et al., 2023) ; (Ko et al., 2015), surtout lorsque la collecte de données du monde réel est difficile, comme dans le domaine de la santé. Cependant, les modèles entraînés uniquement sur des données augmentées peuvent encore avoir des difficultés dans des conditions réelles (Flynn et Ragni, 2024). L'utilisation de parole imparfaite ou bruyante peut également aider ; des données enregistrées par la communauté, soigneusement sélectionnées, peuvent améliorer la modélisation acoustique lorsque les données propres sont rares. (Badenhorst et de Wet, 2019).

## 2.5 Évaluation de l'ASR dans le monde réel et centrée sur l'humain

L'évaluation ASR standard sur des jeux de données de référence propres ne reflète souvent pas les performances en conditions réelles. Les modèles testés sur un seul jeu de données peuvent perdre 35-50% de WER lorsqu'ils sont déployés dans différents domaines ou conditions acoustiques (Likhomanenko et al., 2021); (Shah et al., 2024); En santé, cela est crucial : même les modèles avec un faible WER global peuvent mal reconnaître les termes médicaux, mettant en danger la sécurité des patients (Afonja et al., 2024). L'ajustement fin sur la parole clinique, spécifique au domaine et accentuée, améliore la reconnaissance des entités médicales, soulignant la nécessité d'une évaluation axée sur le domaine et centrée sur l'humain. De plus, les métriques de qualité de la parole, comme DNSMOS (Reddy et al., 2021), ne prédisent pas toujours l'exactitude de l'ASR, soulignant l'importance de l'évaluation directe sur des données du monde réel.

## 3 Domaine d'étude, données et méthodes

## 3.1 Collecte des données

En collaboration avec des experts du domaine et des partenaires communautaires, nous avons créé un ensemble de données en wolof de 750 énoncés (2 heures) basé sur 250 mots-clés de santé maternelle et reproductive couvrant les soins prénatals, l'accouchement, les complications, les infections et la planification familiale. Les phrases ont été traduites et validées culturellement, puis enregistrées via la plateforme Looka, un système de collecte de données numériques qui facilite l'enregistrement à distance et la participation aux enquêtes, par 20 locuteurs diversifiés régionalement avec une représentation équilibrée des genres. Pour réduire la sensibilité aux locuteurs individuels ou à des mots-clés spécifiques, nous avons privilégié la diversité des locuteurs, appliqué une augmentation de données, et effectué des divisions au niveau des énoncés tout en maintenant la diversité des locuteurs dans les ensembles d'entraînement et de test. Bien qu'une certaine sensibilité soit inévitable dans les contextes peu dotés, cette conception atténue le surapprentissage à des locuteurs ou à des éléments lexicaux particuliers. Chaque itération a été examinée par des linguistes, des professionnels de la santé et des spécialistes des sciences sociales pour identifier et corriger les biais potentiels.

p03-01.png

Figure 1 : Flux de travail de haut niveau

## 3.2 Éthique, confidentialité et contraintes de déploiement

Compte tenu de la nature sensible des données sur la santé maternelle et reproductive, tous les participants ont donné leur consentement éclairé. Les fichiers audio ont été anonymisés et stockés de manière sécurisée, et des mesures d'atténuation des risques ont été mises en place pour garantir que la participation ne présentait aucun danger. Ces étapes rendent l'ensemble de données éthiquement approprié pour la recherche dans des contextes de soins de santé.

## 3.3 Prétraitement

## · Normalisation

Wolof montre une variation lexicale et orthographique significative, où plusieurs formes peuvent exprimer la même signification en fonction de la région, du locuteur ou des conventions de transcription (Afonja et al., 2024). Pour y remédier, nous avons appliqué un pipeline de normalisation en plusieurs étapes, comprenant la standardisation de l'orthographe, la normalisation de la casse, la représentation canonique des nombres et la suppression de la ponctuation non essentielle (Rahimi et Homayounpour, 2022).

p03-02.png

Tableau 1 : Exemples de normalisation de l'orthographe wolof

## · Augmentation de données

Pour améliorer la robustesse de l’ASR dans des contextes à faibles ressources, nous avons appliqué des techniques d’augmentation de données standard connues pour réduire le WER (Ko et al., 2015; Bagchi et al., 2020). L'utilisation de la perturbation de vitesse (± 10%), du décalage de hauteur (± 2 demi-tons), du réglage du volume (± 3 dB) et du bruit de fond additif (SNR 20-30 dB) dans l'ensemble de données d'origine a donné environ 10 heures de données au total. Cette approche complète la parole naturellement bruyante, ce qui est bénéfique dans les environnements ASR peu dotés (Badenhorst et de Wet, 2019).

## 3.4 Benchmarking des modèles ASR sur les données de santé maternelle et reproductive

Avant le réglage fin, les modèles open-source ont été évalués sur 120 échantillons nettoyés de notre jeu de données sur la santé maternelle en utilisant le Taux d'Erreur de Mot (WER) et le Taux d'Erreur de Caractère (CER) (Rahimi et Homayounpour, 2022). Les modèles avec un WER inférieur à 50 % ont été sélectionnés pour une adaptation spécifique au domaine, car ils fournissent une ligne de base suffisante pour l'apprentissage à partir de données limitées dans le domaine. Le seuil sert donc d'étape de filtrage efficace sur le plan computationnel plutôt que de frontière optimale. Cette présélection suit les pratiques établies d’apprentissage par transfert de l’ASR, où les modèles ayant une performance initiale raisonnable s’adaptent plus efficacement que les modèles peu performants (Baevski et al., 2020); (Hu et al., 2021)

p04-01.png

Tableau 2 : Analyse comparative des modèles ASR sur les données Wolof sur la santé maternelle et reproductive.

## · Notation de modèle

Ces modèles sont désignés par leurs noms abrégés dans les tableaux et les figures tout au long de l'article

Alwaly/whisper: Alwaly/whisper-medium-wolof

CAYTU/whisper: CAYTU/whisper-large-v2

Facebook/mms : Facebook/mms-1b-fl102

bilalfaye/wav2vec2: bilalfaye/wav2vec2-largemms-1b-wolof

## 3.5 Approche d'ajustement fin

Nous avons réglé finement trois modèles différents de reconnaissance automatique de la parole sur des conversations médicales en wolof en utilisant Low-Rank Adaptation (LoRA), une méthode de réglage fin légère qui met à jour seulement une petite partie de chaque modèle (Hu et al., 2021). Cette approche permet aux modèles de capturer les patrons de parole locaux, les accents et les prononciations spécifiques au domaine, même avec une petite quantité de données annotées, tout en maintenant des exigences de calcul faibles et des temps d'entraînement courts. En ne mettant à jour qu'un sous-ensemble de paramètres, LoRA offre une méthode efficace pour spécialiser de grands modèles préentraînés pour des langues sous-représentées et la parole spécifique au domaine de la santé, sans nécessiter de matériel lourd ni de jeux de données massifs.

L'ensemble de données sur la santé maternelle et reproductive a été divisé en 80% pour l'entraînement (10 heures d'audio) et 20% pour le test (2 heures). L'ajustement fin a été effectué pendant 20 époques avec évaluation à chaque époque, en utilisant l'entraînement en précision mixte (fp16) et l'optimiseur AdamW (Loshchilov et Hutter, 2019). L'entraînement a été réalisé sur un GPU NVIDIA A100-SXM4 (40 Go) avec CUDA 12.4.

Les résultats montrent que le modèle Alwaly a atteint le taux d'erreur de mot le plus bas (WER)

p04-02.png

Figure 2 : Courbes de perte d'entraînement et de validation du modèle Alwaly après ajustement fin

Le premier graphique montre la perte d'entraînement et de validation, qui diminue au fil des époques, ce qui indique une convergence réussie du modèle. Le deuxième graphique illustre la réduction du WER (orange) et du CER (bleu), reflétant des améliorations dans l'exactitude de la transcription de la parole du modèle, en particulier pour la santé maternelle et reproductive en wolof.

p04-03.png

Tableau 3 : Performances des modèles après ajustement des données sur la santé maternelle et reproductive

En plus du modèle principal basé sur Whisper, nous avons également effectué un réglage fin de CAYTU/Whisper-large-v2 et de Facebook/MMS. Bien que les deux aient bénéficié de l'adaptation LoRA, les gains de performance ont été plus faibles et leur latence d'inférence plus élevée les rend moins adaptés pour un déploiement léger dans des environnements de soins de santé à faibles ressources. Ces résultats confirment que le choix d'un modèle pré-entraîné avec un WER de base raisonnable est crucial pour une adaptation efficace du domaine et démontrent que nos conclusions ne se limitent pas à une architecture de modèle unique.

Pour évaluer l'impact de l'augmentation de données, nous avons mené une expérience supplémentaire en effectuant le réglage fin du modèle Alwaly/Whisper sélectionné en utilisant uniquement le jeu de données original de 2 heures sans augmentation. Ce paramétrage a abouti à un taux d'erreur de mot (WER) de 29 %, contre 23 % de WER lors de l'entraînement avec des données augmentées. Cela confirme que l'augmentation des données joue un rôle important dans l'amélioration de la robustesse dans des conditions de faibles ressources. Bien que toutes ces techniques d'augmentation aient été appliquées collectivement, nous n'avons pas quantifié séparément la contribution individuelle de chaque méthode.

## 3.6 Évaluation des termes médicaux

Des recherches récentes ont mis en évidence des faiblesses en s’appuyant uniquement sur le taux d’erreur de mot (WER) pour les langues morphologiquement riches (K et al., 2025). Pour capturer l'exactitude spécifique au domaine, nous avons utilisé le taux d'erreur des mots clés (KER), en nous concentrant sur les termes de santé maternelle et reproductive. KER évalue la qualité de la transcription au niveau des caractères en alignant les mots-clés prédits et de référence. Il est calculé en utilisant la programmation dynamique pour estimer la distance d'édition de Levenshtein (Levenshtein, 1966), qui calcule la différence entre deux chaînes en comptant les insertions, les suppressions et les substitutions nécessaires pour transformer une chaîne en une autre.

Les métriques standard telles que le WER et le CER échouent souvent à capturer les erreurs dans les termes critiques du domaine. Pour répondre à cela, nous avons évalué le taux d'erreur de mot-clé (KER), une métrique qui quantifie la précision de la reconnaissance d'un ensemble prédéfini de mots-clés liés à la santé maternelle et reproductive, évaluant ainsi la capacité du modèle à capturer la terminologie critique du domaine. Les mots clés ont été détectés à l'aide d'une correspondance de chaînes floue. La correspondance floue compare les chaînes en mesurant la distance d'édition, c'est-à-dire le nombre minimal d'insertions, de suppressions ou de substitutions au niveau des caractères nécessaires pour transformer une chaîne en une autre, permettant des différences mineures entre le texte reconnu et le texte de référence. Un alignement par fenêtre glissante a été appliqué pour faire correspondre le texte segmenté court avec les mots clés cibles. Le réglage fin a réduit le KER de 0,169 à 0,11, démontrant une meilleure reconnaissance des termes médicalement importants et soulignant la valeur de l'évaluation sensible au domaine dans l'ASR des soins de santé.

p05-01.png

Où S, D, I et N correspondent au nombre de substitutions, suppressions et insertions dans le nombre total de mots-clés trouvés. Pour identifier les mots-clés dans les sorties ASR, nous avons appliqué une correspondance de chaîne floue avec normalisation de texte et une recherche à fenêtre coulissante, sélectionnant la correspondance la plus proche basée sur la similitude de Levenshtein.

La recherche par fenêtre glissante est utilisée pour trouver les sous-chaînes correspondantes entre le mot-clé attendu et la sortie ASR en comparant de petites portions des deux chaînes et en sélectionnant la meilleure correspondance au fur et à mesure que la fenêtre se déplace dans le texte. La similarité de Levenshtein calcule ensuite l'inverse de la distance de Levenshtein, quantifiant la similarité entre les deux chaînes. Cette méthode a joué un rôle clé dans l'ajustement fin du modèle, ce qui a entraîné une réduction significative du taux d'erreur des mots-clés (KER), qui est passé de 0,17 à 0,11. Cette amélioration met en évidence la capacité accrue du modèle à capturer la terminologie spécifique au domaine, médicalement pertinente.

p05-02.png

Tableau 4 : Évaluation des performances du modèle basée sur la métrique KER (Medical Keyword Error Rate)

## 3.7 Évaluation sur le F1-score

Le score F1 a été utilisé pour évaluer la performance en raison de son efficacité dans les évaluations liées à la santé, en particulier pour mesurer l'identification précise de la terminologie médicale. Un score F1 de 0,809 reflète une bonne performance du modèle, indiquant une reconnaissance fiable des mots clés médicaux. (Sokolova et Lapalme, 2009)

## 3.8 Évaluation centrée sur l'humain

Les benchmarks ASR standard ne reflètent souvent pas les conditions du monde réel, avec une dégradation des performances sur la parole bruyante et hors domaine (Likhomanenko et al., 2021). Suivant les recommandations pour une évaluation ancrée dans la communauté (Khan et al., 2024), nous avons évalué notre ASR Wolof en utilisant des enregistrements collectés par la communauté capturant la variation naturelle de l'accent, de la prononciation et des environnements d'enregistrement.

Les participants de plusieurs régions du Sénégal ont produit leurs propres phrases de santé maternelle et reproductive et les ont enregistrées dans des contextes quotidiens. Le jeu de données résultant contient 1 340 enregistrements non augmentés (3 heures de parole), équilibrés par sexe (50 % de femmes) et dialectiquement diversifiés. Par rapport aux données contrôlées, l'évaluation dans le monde réel a révélé une baisse de performance (WER: 0,23 → 0,31; CER: 0,08 → 0,12), due au bruit ambiant, aux accents régionaux et à la parole spontanée. Ces résultats démontrent qu'une évaluation centrée sur l'humain et écologiquement valide est essentielle pour le déploiement de systèmes ASR dans des contextes à faibles ressources.

p06-01.png

Tableau 5 : Évaluation centrée sur l'humain

## 3.9 Analyse des erreurs et observations linguistiques

L'analyse qualitative des sorties ASR Wolof révèle que de nombreuses "erreurs" résiduelles correspondent à des variantes orthographiques ou phonétiques plutôt qu'à de véritables échecs de reconnaissance. Ces variantes proviennent souvent de schémas de parole naturelle, d'accents régionaux et de changement de code, tout en préservant le sens voulu. Par conséquent, les métriques WER et CER conventionnelles peuvent surestimer les taux d'erreur dans de tels contextes. Le tableau 6 donne des exemples représentatifs de ces variantes.

Ces observations motivent l'utilisation du Keyword Error Rate (KER) en complément du WER et du CER pour l'évaluation spécifique au domaine de la reconnaissance automatique de la parole, ainsi que la normalisation avant le calcul des métriques d'évaluation ou l'ajustement fin du modèle sur les données Wolof.

## 4 Expériences et résultats

## 4.1 Évaluation comparative des modèles d'ASR pré-entraînés

Nous avons évalué plusieurs modèles ASR open-source sur 120 énoncés de santé maternelle et reproductive en wolof en utilisant le taux d'erreur de mot (WER), le taux d'erreur de caractère (CER) et la latence d'inférence. Les modèles adaptés au domaine et spécifiques au wolof ont constamment surpassé les systèmes multilingues généraux. Alwaly/whisper-medium-wolof a obtenu la meilleure performance de base (WER: 46,4%, CER: 17,2%) et a été sélectionné pour une adaptation ultérieure, tandis que les modèles avec WER supérieur à 50% ont été exclus.

## 4.2 Ajustement fin avec LoRA

Le modèle Whisper sélectionné a été ajusté finement à l'aide de l'adaptation de rang faible (LoRA) sur environ 10 heures de parole augmentée relative à la santé maternelle. Le réglage fin a considérablement réduit les taux d'erreur (tableau 4), confirmant l'efficacité de l'adaptation légère du domaine pour l'ASR médical. Pour refléter l'utilisation dans le monde réel, l'évaluation a été réalisée avec une CER constamment réduite à travers les modèles, indiquant une robustesse améliorée à la variation orthographique en wolof.

Pour mieux saisir les erreurs critiques du domaine, nous avons évalué le taux d'erreur de mot-clé (KER) sur la terminologie de la santé maternelle et reproductive en utilisant le texte normalisé et la correspondance floue des chaînes. Le réglage fin a réduit le KER de 0,169 à 0,11, démontrant une meilleure reconnaissance des termes médicalement importants et soulignant les limites du WER et du CER pour l'évaluation spécifique au domaine.

## 4.3 Évaluation du monde réel centrée sur l'humain

Nous avons en outre évalué le modèle sur 1 340 énoncés enregistrés par la communauté recueillis dans des environnements quotidiens à travers le Sénégal. Par rapport aux données de test contrôlées, la performance s'est dégradée (WER : 0,23 → 0,31 ; CER : 0,08 → 0,12), reflétant l'impact du bruit, des accents régionaux et de la parole spontanée. Cela confirme que l’évaluation basée uniquement sur les benchmarks surestime la performance ASR du monde réel.

## 5 Contributions clés

Notre travail démontre en outre que, même avec un petit ensemble de données soigneusement organisé, des performances ASR efficaces peuvent être obtenues grâce à l'augmentation des données et au réglage fin de LoRA, tandis que l'évaluation sur un ensemble de données plus large et plus réel assure la robustesse. Cela montre que dans des contextes peu dotés et spécifiques au domaine, la combinaison stratégique de données limitées de haute qualité avec des corpus d'évaluation plus grands permet un déploiement fiable de l'ASR, rendant possible le soutien d'applications critiques telles que les soins de santé maternelle et reproductive dans les communautés wolofophones.

## 6 Limitations et Perspectives

Cette étude s’appuie sur un petit ensemble de données et un ensemble prédéfini de mots-clés de santé maternelle, conçus pour donner la priorité à la validité linguistique, à la pertinence du domaine et à la diversité des locuteurs plutôt qu’à l’échelle. Par conséquent, les résultats peuvent ne pas se généraliser pleinement à la parole conversationnelle non restreinte. Les travaux futurs exploreront des pools de locuteurs plus larges, des vocabulaires plus vastes et des études d'ablation systématiques. Nous prévoyons d'améliorer l'ASR wolof en utilisant des stratégies multilingues et interlingues, en tirant parti des langues apparentées pour améliorer les performances dans des contextes de soins de santé extrêmement peu dotés. Les données d'apprentissage supplémentaires incluront plus de locuteurs, de régions, d'environnements quotidiens et de techniques d'augmentation avancées pour mieux refléter la variabilité du monde réel. Les efforts futurs se concentreront également sur le développement de lexiques spécifiques à la population, adaptés au niveau d'éducation, à la région et au contexte de santé, permettant une évaluation et une adaptation plus fines. Enfin, nous visons à élargir la couverture linguistique et dialectale pour inclure des dialectes wolof supplémentaires et d'autres langues africaines sous-dotées.

p07-01.png

Tableau 6 : Analyse qualitative des erreurs du modèle

## 7 Conclusion

Cette étude montre que l'ajustement fin léger par LoRA de modèles ASR préentraînés, combiné à des jeux de données spécifiques au domaine, de taille modeste mais soigneusement constitués, et à une évaluation en conditions réelles, peut améliorer sensiblement les performances de l'ASR pour le wolof dans le domaine de la santé maternelle et reproductive. Bien que les résultats des benchmarks montrent des gains importants, la dégradation des performances dans des conditions naturalistes souligne la nécessité d'une évaluation centrée sur l'humain et consciente du domaine lors du développement de systèmes ASR pour des contextes de santé à ressources limitées. En se concentrant sur la santé maternelle en wolof, ce travail sert d'étude de cas démontrant comment une collecte de données ciblée et une adaptation légère peuvent produire un ASR efficace spécifique au domaine. Ces résultats fournissent une base pratique pour étendre des approches similaires à d’autres langues à faibles ressources et à des domaines de soins de santé dans des recherches futures.

## Références

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, Naome A. Etori, Abraham Owodunni, and Moshood Yekini. 2024. Performant ASR Models for Medical Entities in Accented Speech. In Interspeech 2024, pages 2315-2319.

Ashish Alex, Lin Wang, Paolo Gastaldo, and Andrea Cavallaro. 2023. Data augmentation for speech separation. Speech Communication, 152:102949.

Diuf Aliou. 2010. Some morphonological phenomenons in suffixations of wolof language. Russian Journal of Linguistics, (3):50-53.

Jaco Badenhorst and Febe de Wet. 2019. The usefulness of imperfect speech data for asr development in low-resource languages. Information, 10(9):268.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations.

In Advances in Neural Information Processing Systems 33: Annual Conference on Neural Information Processing Systems 2020, NeurIPS 2020, December 6-12, 2020, virtual.

Corentin Bourdeau. 2024. The wolof basic clause and its information-structural derivatives. Linguistique et langues africaines, 10(2).

Antoine Caubrière and Elodie Gauthier. 2024. Représentation de la parole multilingue par apprentissage auto-supervisé dans un contexte subsaharien. In Actes des 35èmes Journées d'Études sur la Parole, pages 163-172, Toulouse, France. ATALA and AFPC.

Thierno Ibrahima Cissé and Fatiha Sadat. 2023. Automatic spell checker and correction for underrepresented spoken languages: Case study on Wolof. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pages 1-10, Dubrovnik, Croatia. Association for Computational Linguistics.

T. I. Cissé and F. Sadat. 2023. Automatic spell checker and correction for under-represented spoken languages: Case study on wolof. arXiv.

Faje Fatu Diop. 2015. Active processes in the senegalese linguoculture and the wolof language in the course of globalization. RUDN Journal of Language Studies, Semiotics and Semantics, 3:89-94. English translation of Russian original.

Robert Flynn and Anton Ragni. 2024. How much context does my attention-based asr system need? In Proceedings of Interspeech 2024, Kos, Greece. ISCA.

Elodie Gauthier, Aminata Ndiaye, and Abdoulaye Guissé. 2024. Kallaama: A transcribed speech dataset about agriculture in the three most widely spoken languages in Senegal. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 10-19, Torino, Italia. ELRA and ICCL.

Etienne Gauthier, Laurent Besacier, Stephanie Voisin, Mekuriaw Melese, and Ulrich P. Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: A case study of wolof. In Proceedings of the 10th International Conference on Language Resources and Evaluation (LREC 2016).

Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (NAACL-HLT), pages 2545-2568, Online. Association for Computational Linguistics.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2021. Lora: Low-rank adaptation of large language models. Preprint, arXiv:2106.09685.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition for African low-resource languages: Challenges and future directions. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 89-94, Vienna, Austria. Association for Computational Linguistics.

Dan Jurafsky and James H. Martin. 2009. Speech and language processing : an introduction to natural language processing, computational linguistics, and speech recognition. Pearson Prentice Hall, Upper Saddle River, N.J.

Thennal D K, Jesin James, Deepa Padmini Gopinath, and Muhammed Ashraf K. 2025. Advocating character error rate for multilingual ASR evaluation. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 4926-4935, Albuquerque, New Mexico. Association for Computational Linguistics.

Hania Khan, Aleena Fatima Khalid, and Zaryab Hassan. 2024. Transcending controlled environments assessing the transferability of asrrobust nlu models to real-world applications. Preprint, arXiv:2401.09354.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, and Sanjeev Khudanpur. 2015. Audio augmentation for speech recognition. In Interspeech 2015, pages 3586-3589.

Vladimir I. Levenshtein. 1966. Binary codes capable of correcting deletions, insertions, and reversals. Soviet Physics Doklady, 10(8):707-710.

Tatiana Likhomanenko, Qiantong Xu, Vineel Pratap, Paden Tomasello, Jacob Kahn, Gilad Avidov, Ronan Collobert, and Gabriel Synnaeve. 2021. Rethinking evaluation in asr: Are our models robust enough? Preprint, arXiv:2010.11745.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations.

Franco Mak, Avashna Govender, and Jaco Badenhorst. 2024. Exploring asr fine-tuning on limited domain-specific data for low-resource languages. Journal of the Digital Humanities Association of Southern Africa, 5(1):-.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Preprint, arXiv:2310.00274.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. Preprint, arXiv:2212.04356.

Zahra Rahimi and Mohammad Mehdi Homayounpour. 2022. The impact of preprocessing on word embedding quality: A comparative study. Language Resources and Evaluation.

Chandan K. A. Reddy, Vishak Gopal, and Ross Cutler. 2021. Dnsmos: A non-intrusive perceptual objective speech quality metric to evaluate noise suppressors. In Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP) 2021.

Muhammad A. Shah, David Solans Noguero, Mikko A. Heikkila, Bhiksha Raj, and Nicolas Kourtellis. 2024. Speech robust bench: A robustness benchmark for speech recognition. Preprint, arXiv:2403.07937.

Marina Sokolova and Guy Lapalme. 2009. A systematic analysis of performance measures for classification tasks. Information Processing Management, 45(4):427-437.
