> Machine translation (fr) of "Using Punkt for Sentence Segmentation in non-Latin Scripts: Experiments on Kurdish (Sorani) Texts" by Roshna Omer Abdulrahman, Hossein Hassani, https://arxiv.org/abs/2004.14134, licensed Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-nc-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Utilisation du PUNKT pour la segmentation des phrases dans les écritures non latines : expériences sur des textes en kurde (sorani)

Roshna Omer Abdulrahman, Hossein Hassani

**Affiliations**  
Roshna Omer Abdulrahman, Hossein Hassani  
Department of Computer Science and Engineering  
University of Kurdistan Hewlêr  
Kurdistan Region - Iraq  


## RÉSUMÉ

La segmentation est une étape fondamentale pour la plupart des tâches de traitement du langage naturel. La langue kurde est une langue à multiples dialectes, sous-dotée en ressources, qui s'écrit dans différents systèmes d'écriture. Le manque de divers corpus segmentés est l'un des principaux goulots d'étranglement dans le traitement de la langue kurde. Nous avons utilisé Punkt, une méthode d'apprentissage automatique non supervisée, pour segmenter un corpus kurde du dialecte sorani, écrit en écriture persano-arabe. Selon la littérature, les études sur l'utilisation de Punkt sur des données non latines sont rares. Dans notre expérience, nous avons obtenu un score F1 de 91,10% et un taux d'erreur de 16,32%. Le taux d'erreur élevé est principalement dû à la situation des abréviations en kurde et en partie à cause des chiffres ordinaux. Les données sont accessibles au public sur https://github.com/KurdishBLARK/KTC-Segmented pour un usage non commercial sous licence CC BY-NC-SA 4.0.

## 1 INTRODUCTION

Le kurde est une langue indo-européenne multidialecte qui est écrite en plusieurs scripts et parlée par environ 30 millions de personnes dans différents pays (Hassani, 2018). Il est considéré comme une langue sous-dotée en ressources, en particulier en raison du manque de sources numériques pour le traitement du langage (Ahmadi et al., 2019).

Nous utilisons Punkt (Kiss & Strunk, 2006), une approche d'apprentissage automatique non supervisée, pour segmenter le Kurdish Textbook Corpus - KTC (Abdulrahman et al., 2019), qui est en dialecte Sorani, écrit en script persan-arabe. La détection des limites de phrase (SBD) présente certains problèmes en Sorani (Esmaili, 2012), et à notre connaissance, il n'existe actuellement aucun corpus segmenté disponible publiquement pour le Sorani.

Nous montrons que Punkt fonctionne correctement sur les scripts non latins, ce qui suggère qu'il pourrait être utilisé pour accélérer le processus de segmentation non seulement pour les textes kurdes en persan-arabe, mais aussi pour les langues qui présentent une situation similaire.

Le reste du présent document est organisé comme suit. La section 2 présente la méthode de segmentation. La section 3 présente les expériences, les résultats et la discussion. Enfin, la section 4 conclut le document et propose des travaux futurs sur le sujet.

## 2 MÉTHODE

Trois approches principales de la SBD existent, basées sur des règles, l'apprentissage supervisé et l'apprentissage non supervisé (Read et al., 2012). En utilisant Punkt sur KTC, nous adoptons cette dernière approche car elle ne nécessite pas de corpus annoté.

KTC comprend 12 sujets éducatifs de manuels scolaires K-12 contenant 693 800 jetons (110 297 types). Nous divisons le corpus en 90-10% pour le développement (dev) et l'ensemble de test, respectivement. La division couvre chaque sujet par niveau. Nous entraînons le segmentateur de phrases Punkt sur l'ensemble de développement du corpus.

Pour rendre la tâche de segmentation plus précise, en plus de la définition traditionnelle, nous supposons qu'une phrase pourrait également être une série de mots (tokens) sur une seule ligne qui n'est pas suivie d'une ponctuation de fin de phrase, telle que ., ?, et !. Par exemple, les pages de titre de livre ne se terminent pas par une ponctuation. Nous identifions également les abréviations pour permettre à Punkt d'effectuer la SBD avec moins d'ambiguïté.

Nous testons notre approche sur l'ensemble de test manuellement en séparant 10% des phrases nouvellement segmentées. Nous évaluons les mesures de performance, la précision, le rappel, le taux d'erreur et le score F1.

## 3 RÉSULTATS ET DISCUSSION

Nous avons tokenisé l'ensemble de développement avec le tokeniseur de mots de NLTK (Bird et al., 2009), et avons entraîné un segmenteur de phrases Punkt personnalisé sur l'ensemble de développement. Nous avons fourni l'ensemble de test tokenisé au segmenteur de phrases personnalisé et sauvegardé chaque fichier sous forme de fichier XML de phrases balisées avec les balises de début et de fin de phrase ¡s¿ et ¡/s¿, respectivement (voir Figure 1).

Nous avons testé le segmenteur de phrases sur l'ensemble de test et l'avons vérifié manuellement en ajoutant l'attribut "type" à chaque phrase segmentée avec les valeurs: tp (vrai positif), tn (vrai négatif), fp (faux positif) et fn (faux négatif).

Nous avons observé que les abréviations telles que (.د Dr.), ainsi que les nombres ordinaux, entraînent la division d'une phrase. Comme le montre la Figure 1, le signe de ponctuation après les nombres varie, passant d'un point à un tiret et à un tiret bas (.,-,_), ce qui perturbe le segmenteur et génère davantage de faux positifs.

Nous avons testé le même ensemble de test avec cinq abréviations prises en compte (.د Dr. ; .پ professor ; خ.د S.W ; .م teacher ; ز‌.‌پ A.D). Nous avons obtenu de nouveaux résultats qui ont montré que l'identification des abréviations améliorerait le résultat. Lorsque seul Punk sans paramètres est utilisé, la précision (80,64 %) était inférieure à celle de (83,67 %), tandis que le rappel restait inchangé à (100 %). La différence de taux d'erreur était perceptible ; il est passé de (19,35 %) à (16,32 %). Enfin, le score F1 est passé de (89,28 %) à (91,10 %)

p02-05.png

Figure 1 : Exemple de segmentation de phrase avec des numéraux ordinaux.

## 4 CONCLUSION

Nous avons segmenté le texte en sorani kurde en phrases à l'aide de Punkt, qui suit une approche d'apprentissage automatique non supervisé. Les expériences ont montré un score F1 de 91,10 % et un taux d'erreur de 16,32 % lorsque les abréviations étaient fournies comme paramètres, mais nous avons obtenu une exactitude de 19,35 % dans le cas contraire. L'ensemble de données pourrait être considéré comme faisant partie du BLARK kurde.

À l'avenir, nous sommes intéressés à appliquer d'autres méthodes et, le cas échéant, à fusionner la méthode actuelle avec des méthodes basées sur des règles pour améliorer la précision de l'approche.

## Notes

1 Les abréviations en kurde, en particulier dans les textes écrits en alphabet persan-arabe, sont beaucoup moins courantes comparées aux acronymes (Microsoft, 2020).

## RÉFÉRENCES

Roshna Omer Abdulrahman, Hossein Hassani, and Sina Ahmadi. Developing a fine-grained corpus for a less-resourced language: the case of kurdish. arXiv preprint arXiv:1909.11467, 2019.

Sina Ahmadi, Hossein Hassani, and John P. McCrae. Towards Electronic Lexicography for the Kurdish Language. In Proceedings of the eLex 2019 conference, pp. 881–906, Sintra, Portugal, 1–3 October 2019. Brno: Lexical Computing CZ, s.r.o.

Steven Bird, Ewan Klein, and Edward Loper. Natural language processing with Python: analyzing text with the natural language toolkit. " O'Reilly Media, Inc.", 2009.

Kyumars Sheykh Esmaili. Challenges in kurdish text processing. arXiv preprint arXiv:1212.0074, 2012.

Hossein Hassani. Blark for multi-dialect languages: towards the kurdish blark. Language Resources and Evaluation, 52(2):625–644, 2018.

Tibor Kiss and Jan Strunk. Unsupervised multilingual sentence boundary detection. Computational Linguistics, 32(4):485–525, 2006.

Microsoft. Central kurdish style guide, 2020. URL https://download.microsoft.com/download/9/3/e/93e78571-06f6-4f83-a4fc-beba2e941e28/ckb-irq-styleguide.pdf.

Jonathon Read, Rebecca Dridan, Stephan Oepen, and Lars Jørgen Solberg. Sentence boundary detection: A long solved problem? Proceedings of COLING 2012: Posters, pp. 985–994, 2012.
