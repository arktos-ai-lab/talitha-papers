> Machine translation (fr) of "How Good are Commercial Large Language Models on African Languages?" by Jessica Ojo, Kelechi Ogueji, https://arxiv.org/abs/2305.06530, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## COMMENT LES GRANDS MODÈLES DE LANGAGE COMMERCIAUX SE COMPORTENT-ILS SUR LES LANGUES AFRICAINES ?

Jessica Ojo, Kelechi Ogueji

**Affiliations**  
Jessica Ojo  
Masakhane  
  
Kelechi Ogueji  
Masakhane  


## RÉSUMÉ

Les avancées récentes en traitement automatique des langues (TAL) ont conduit à la prolifération de grands modèles de langage pré-entraînés. Il a été démontré que ces modèles donnent de bonnes performances, en utilisant l'apprentissage en contexte, même sur des tâches et des langues non vues. Ils ont également été exposés sous forme d'API commerciales en tant que service de modèle de langage, avec une grande adoption. Cependant, leur performance sur les langues africaines est largement inconnue. Nous présentons une analyse préliminaire des grands modèles de langage commerciaux sur deux tâches (traduction automatique et classification de texte) à travers huit langues africaines, couvrant différentes familles de langues et zones géographiques. Nos résultats suggèrent que les modèles de langage commerciaux produisent des performances en dessous de la moyenne sur les langues africaines. Nous constatons également qu’ils sont plus performants sur la classification de texte que la traduction automatique. En général, nos résultats présentent un appel à l'action pour garantir que les langues africaines sont bien représentées dans les grands modèles de langage commerciaux, étant donné leur popularité croissante.

## 1 INTRODUCTION

Les grands modèles de langage se sont hissés au premier plan du traitement automatique des langues (TAL). Ces modèles ont démontré qu'ils atteignent des performances de pointe sur plusieurs tâches. Plus récemment, l'attention s'est déplacée du paradigme pretrain-finetune (Howard & Ruder, 2018; Devlin et al., 2019; Liu et al., 2019; Raffel et al., 2020) vers l'apprentissage en contexte (Brown et al., 2020; Lin et al., 2021; Wei et al., 2022a; Chowdhery et al., 2022; Chung et al., 2022; Sanh et al., 2022; Dong et al., 2023). L'apprentissage en contexte prouve que le fait de solliciter de grands modèles de langage avec quelques exemples spécifiques à une tâche leur permet de bien performer sur des exemples de test de cette tâche, le tout sans mettre à jour les paramètres du modèle. Cela a conduit à une réduction des coûts de calcul et a rendu possible la création de modèles de langage en tant que service (Sun et al., 2022), sous la forme d'interfaces de programmation d'applications (API) commerciales. Les modèles de langage commerciaux sont devenus très répandus. Pour le contexte, le ChatGPT récemment publié a amassé 100 millions d'utilisateurs en deux mois, ce qui en fait l'application grand public à la croissance la plus rapide de l'histoire récente. Compte tenu de leur dominance et de leur inévitable montée continue, il est important de comprendre comment ces modèles fonctionnent sur les langues africaines. C'est pourquoi nous présentons un effort préliminaire pour combler cette lacune en évaluant deux grands modèles de langage commerciaux en utilisant l'apprentissage en contexte sur les langues africaines. L'évaluation est réalisée sur deux tâches - la classification de texte et la traduction automatique. Nos expériences, couvrant 8 langues africaines issues de différentes familles linguistiques et de différentes localisations géographiques, suggèrent que les modèles de langage commerciaux ne se comportent pas bien sur les langues africaines. En particulier, nous notons une grande disparité de performance, selon la tâche d'évaluation - les modèles se comportent mieux sur la classification de texte que sur la traduction automatique. Notre travail met en lumière la nécessité de garantir l'inclusion des langues africaines dans le développement des modèles de langage commerciaux, étant donné leur adoption inévitable dans notre vie quotidienne.

## 2 TRAVAUX CONNEXES

## 2.1 APPRENTISSAGE EN CONTEXTE

L'utilisation de modèles de langage pré-entraînés est devenue l'approche de facto pour résoudre les tâches de traitement automatique des langues (TAL). Les modèles précédents tels que BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019) et T5 (Raffel et al., 2020) suivent en grande partie un cadre de pré-entraînement suivi d'un ajustement fin (Howard & Ruder, 2018). Dans cette méthode, le modèle pré-entraîné est affiné sur une tâche en aval, telle que la classification de textes, puis utilisé pour cette tâche. Bien que cela fonctionne très bien, cela présente plusieurs inconvénients. D'une part, les modèles affinés sont généralement spécifiques à la tâche et cela signifie que l'on doit maintenir des modèles distincts pour des tâches distinctes. De plus, la taille croissante des modèles de langage pré-entraînés (Kaplan et al., 2020) signifie qu'il devient de plus en plus coûteux d'affiner de tels modèles gigantesques. Une solution qui a gagné en popularité ces derniers temps est l'apprentissage en contexte (Brown et al., 2020; Schick & Schütze, 2021; Wei et al., 2022a; Chowdhery et al., 2022; Chung et al., 2022; Sanh et al., 2022; Dong et al., 2023). L'idée centrale derrière cette méthode est de permettre aux modèles de langage pré-entraînés d'apprendre à partir d'exemples dans le contexte. Dans ce cadre, un utilisateur invite un modèle de langage pré-entraîné avec quelques exemples étiquetés d'une tâche suivant un motif spécifique, et des exemples non étiquetés sur lesquels une prédiction doit être effectuée (Wei et al., 2022c; Liu et al., 2022; Wei et al., 2022b). L'apprentissage en contexte peut également fonctionner dans un cadre zero-shot où aucun exemple étiqueté n'est inclus dans l'invite. L'apprentissage en contexte fonctionne étonnamment bien et est très efficace puisqu'il n'y a pas de mise à jour des paramètres du modèle. En conséquence, les coûts de calcul sont considérablement réduits et il devient possible d'exposer les modèles de langage en tant que service (Sun et al., 2022). Les API commerciales dépendent fortement de l'apprentissage en contexte, car c'est la méthode principale par laquelle les utilisateurs interagissent avec les modèles.

## 2.2 APPRENTISSAGE EN CONTEXTE MULTILINGUE

Les grands modèles de langage ont fait leurs preuves dans des contextes multilingues. Lin et al. (2021) entraînent plusieurs modèles multilingues, dont le plus grand (7,5B de paramètres) établit un état de l'art en apprentissage few-shot sur plus de 20 langues. Leur modèle surpasse GPT3 sur plusieurs tâches multilingues. Muennighoff et al. (2022) effectuent un ajustement fin multitâche avec amorces sur des modèles de langage multilingues pré-entraînés et observent une généralisation zero-shot impressionnante vers des tâches dans des langues non vues. À la suite des résultats de Blevins & Zettlemoyer (2022) selon lesquels la présence de jeux de données non anglais dans les corpus de pré-entraînement des modèles de langage anglais explique leur capacité interlingue surprenante, Chowdhery et al. (2022) introduisent délibérément des corpus non anglais (≈ 22 %) dans les corpus de pré-entraînement de leur modèle PaLM et obtiennent des performances multilingues impressionnantes en few-shot. Shi et al. (2022) évaluent GPT3 et PaLM sur un banc d'essai multilingue de mathématiques de niveau école primaire nouvellement introduit. Ils constatent que l'utilisation d'invites avec des étapes de raisonnement intermédiaires en anglais a systématiquement conduit à des résultats compétitifs ou meilleurs que ceux rédigés dans la langue native de la question. Ils ont également établi un nouvel état de l'art sur un banc d'essai multilingue de raisonnement de bon sens, XCOPA (Ponti et al., 2020), en utilisant des exemples few-shot. Zhao & Schütze (2021) montrent que le guidage produit un meilleur transfert interlingue en contexte few-shot que l'ajustement fin et l'entraînement dans la langue de l'inférence en langage naturel multilingue. De plus, Winata et al. (2021) évaluent la capacité multilingue des modèles GPT (Radford et al., 2019) et T5 (Raffel et al., 2020) sur la classification de texte multi-classes, et constatent qu'ils fonctionnent bien sur les langues non anglaises avec quelques exemples en anglais. Des travaux simultanés (Jiao et al., 2023) évaluent ChatGPT sur la traduction automatique et trouvent que, bien qu'il soit compétitif avec d'autres API de traduction commerciales telles que Google translate, il est moins robuste sur d'autres domaines tels que le biomédical. Un autre travail concurrent (Zhang et al., 2023) mène une étude sur la performance de GLM (Zeng et al., 2022) en traduction automatique. Ils notent plusieurs résultats intéressants sur l'effet du modèle d'invite, des exemples et de la langue. Malgré la pléthore de travaux sur le guidage multilingue, peu ou pas de langues africaines sont généralement contenues dans les ensembles d'évaluation de presque tous ces travaux. Lorsqu'elles sont présentes, elles sont souvent obtenues en traduisant les jeux de données existants d'autres langues (Yu et al., 2022). Cette méthode a été montrée comme contenant des artefacts qui peuvent gonfler les performances des modèles évalués sur de tels jeux de données (Artetxe et al., 2020). Notre travail est orthogonal à tous ces travaux car nous nous concentrons uniquement sur les API de modèles de langage commerciaux, étant donné leur prévalence. Le travail le plus proche du nôtre est celui, concomitant, d'Abott et coll. (2023), qui évaluent GPT 3.5 en reconnaissance d'entités nommées et en traduction automatique uniquement sur l'isiZulu. Cependant, notre travail est différent de celui-ci car nous comparons deux API commerciales dans l'évaluation de la classification de texte et de la traduction automatique dans 8 langues africaines.

## 3 MÉTHODOLOGIE

## 3.1 JEUX DE DONNÉES

L'évaluation se fait sur deux tâches - la classification du texte et la traduction automatique.

## 3.1.1 CLASSIFICATION DE TEXTE

Nous utilisons les ensembles de données de classification des sujets d’actualité de Hedderich et al. (2020) et Alabi et al. (2022). Nous sélectionnons la langue Hausa (hau) de Hedderich et al (2020) qui comporte 5 catégories. Il a été démontré que les modèles de langage pré-entraînés fonctionnent très bien sur ce jeu de données, à la fois en configuration few-shot et zero-shot. L'ensemble de données d'Alabi et al. (2022) couvre cinq langues, dont nous en sélectionnons quatre: le pidgin nigérian (pcm), le malagasse (mlg), le somali (som) et l'isiZulu (zul). Chaque langue comporte 5 catégories, à l'exception du somali qui en a 6. Pour les deux jeux de données, nous utilisons les partitions d'entraînement, de validation et de test telles que publiées par les auteurs. Nous sélectionnons ces langues car elles couvrent différentes familles linguistiques et zones géographiques.

## 3.1.2 TRADUCTION AUTOMATIQUE

Nous utilisons le jeu de données de traduction automatique MAFAND-MT d’Adelani et al. (2022) qui couvre 16 langues africaines. L'exécution de la traduction sur des API commerciales est lourde et coûteuse, c'est pourquoi nous sélectionnons 5 langues parmi les 16. Les cinq langues sont isiZulu (zul), yoruba (yor), pidgin nigérian (pcm), swahili (Swa) et lugala (lug). Nous utilisons les partitions telles que publiées par les auteurs.

## 3.2 MODÈLES

Deux API commerciales sont considérées: ChatGPT et Cohere. Nous considérons ces deux API car elles sont sans doute les plus populaires. ChatGPT est basé sur les modèles Instruct-GPT (Ouyang et al., 2022). Il est optimisé pour les conversations et a démontré sa capacité à effectuer plusieurs tâches de TAL, y compris la classification de texte, la traduction automatique, la réponse aux questions, et bien d'autres. Nous utilisons le modèle multilingue de Cohere qui est basé sur leur modèle de plongement multilingue. Le modèle de plongement prend en charge 100 langues, dont 15 langues africaines. Toutes les langues que nous considérons, à l'exception du pidgin nigérian, sont prises en charge par le modèle. Cependant, étant donné la proximité linguistique du pidgin nigérian avec l’anglais (Faraclas, 2008; Ogueji & Ahia, 2019; Chang et al., 2020; Ahia & Ogueji, 2020a; Lent et al., 2021; 2022), le modèle devrait être en mesure de bien performer sur l’ensemble de données.

## 3.3 GUIDAGE ET ÉVALUATION

Nous décrivons nos approches de guidage et d'évaluation pour la classification de textes et la traduction automatique.

## 3.3.1 CLASSIFICATION DES TEXTES

Pour Cohere, nous utilisons le point de terminaison Classify et suivons le format spécifié dans la documentation de l'API. Lors de l'utilisation de ChatGPT, nous concevons nous-mêmes plusieurs invites et nous demandons également à ChatGPT la meilleure invite pour la classification, après un travail simultané (Jiao et al., 2023). Nous effectuons une évaluation initiale des invites et sélectionnons la meilleure.

Notre meilleure invite est présentée ci-dessous :

p04-01.png

Où Sentence est le titre de l'actualité à classer, Category est le sujet de l'actualité, et LabelList est une liste séparée par des virgules de toutes les étiquettes uniques pour cette langue.

Pour les deux modèles, nous fournissons deux exemples de démonstrations par catégorie à partir de l'ensemble d'entraînement. Nous échantillonnons aléatoirement 100 échantillons de l'ensemble de test pour chaque langue et évaluons sur ceux-ci. Les démonstrations et l'évaluation sont réalisées à travers deux graines aléatoires, de sorte que nous échantillonnons des démonstrations et des échantillons de test distincts pour chaque langue avec chaque graine aléatoire. Nous rapportons le score F1 moyen pour chaque langue dans les deux graines. Il convient de noter que nous décidons d'évaluer un sous-ensemble de l'ensemble de tests en raison de la nature fastidieuse de l'obtention des résultats ChatGPT.

## 3.3.2 TRADUCTION AUTOMATIQUE

Nous n'utilisons pas Cohere pour la traduction automatique car son API de génération ne prend actuellement en charge que l'anglais. ChatGPT est utilisé pour toutes nos évaluations de traduction automatique. Les résultats préliminaires de la comparaison des traductions few-shot et zero-shot sur le pidgin nigérian n'ont suggéré aucune différence notable. Par conséquent, nous effectuons toutes les traductions de manière zero-shot en raison de la nature fastidieuse et du faible débit d'obtention des résultats de ChatGPT.

Nous utilisons l'invite utilisée dans les travaux concurrents (Jiao et al., 2023), qui est montrée ci-dessous :

p04-02.png

Où T GT est la langue cible dans laquelle traduire, et Sentence est une phrase à traduire. Nous échantillonnons 100 phrases de l'ensemble de test de chaque langue et évaluons la traduction de celles-ci vers et depuis l'anglais. Nous rapportons le score BLEU (Papineni et al., 2002) qui est calculé en utilisant SacreBLEU (Post, 2018).

Il a été démontré que les invites en anglais fonctionnent mieux, en moyenne, que les invites dans la langue (Lin et al., 2021; Shi et al., 2022), nous n’explorons donc pas les invites dans la langue cible pour les deux tâches.

## 4 RÉSULTATS

## 4.1 CLASSIFICATION DES TEXTES

Les résultats sont présentés au tableau 1. Comme nous pouvons le constater, les deux modèles commerciaux se situent bien en dessous de l'état de l'art actuel. Étonnamment, le modèle de plongement multilingue de Cohere est le moins performant, bien qu'il prenne en charge presque toutes les langues évaluées. Le pidgin nigérian a le score le plus élevé dans les résultats de Cohere. Cela est très probablement dû à sa relation linguistique étroite avec la langue anglaise, qui constitue généralement une part importante des corpus de pré-entraînement des modèles de langage pré-entraînés (Wenzek et al., 2020; Gao et al., 2020; Laurençon et al., 2022). ChatGPT est le modèle commercial le plus performant, et il obtient des scores F1 supérieurs à la moyenne sur toutes les langues. Comme pour Cohere, le haoussa et le pidgin nigérian possèdent les scores F1 les plus élevés. Les détails du corpus de pré-entraînement de ChatGPT et ses méthodes d'entraînement exactes sont inconnus, il est donc difficile d'émettre une hypothèse sur la raison de ses performances relativement bonnes. Cependant, il est très probable que son corpus de pré-entraînement contienne du texte non anglais. De plus, il a été démontré que le multilinguisme fait partie des capacités émergentes possibles des grands modèles de langage (Wei et al., 2022b), de sorte que la performance n'est pas entièrement surprenante. Dans l'ensemble, les deux modèles commerciaux sont largement inférieurs à l'état de l'art actuel. Bien que ChatGPT soit le meilleur performeur, la performance de Cohere est particulièrement surprenante puisqu'il a été entraîné sur presque toutes les langues évaluées.

Tableau 1 : Résultats de la classification de texte : Nous rapportons les scores F1 pour les modèles commerciaux. Nous rapportons également le résultat de l'état de l'art actuel obtenu par Alabi et al. (2022). Les meilleurs résultats par langue sont en gras.

p05-01.png

## 4.2 TRADUCTION AUTOMATIQUE

Les résultats sont présentés dans le tableau 2. ChatGPT a une performance très faible en traduction automatique, obtenant des scores BLEU inférieurs à 1,0 sur toutes les langues. Cela est très surprenant étant donné sa bonne performance en classification de texte. Nos résultats concordent avec des travaux concomitants (Abott et al., 2023) qui montrent que GPT 3.5 obtient un score BLEU de 0 sur la traduction du zoulou à l'anglais. Nos résultats sont également quelque peu similaires à (Jiao et al., 2023), qui rapporte des performances nettement pires sur le roumain, une langue relativement peu dotée en ressources, que sur les langues mieux dotées comme l'anglais et l'allemand. Bien que les scores BLEU soient trop faibles pour en tirer des conclusions, ChatGPT semble mieux performer lorsqu'il traduit en anglais que depuis cette langue. Cela concorde avec des travaux antérieurs (Belinkov et al., 2017 ; Bugliarello et al., 2020) qui montrent qu'il est plus difficile de traduire vers des langues morphologiquement riches, comme les langues africaines, que vers des langues morphologiquement pauvres comme l'anglais. En général, nos résultats suggèrent que ChatGPT n'est pas assez performant pour la traduction impliquant des langues africaines. Cela suggère également que ChatGPT performe mieux sur les tâches de classification de séquences que sur les tâches de génération de texte pour les langues africaines.

## 5 ANALYSE DES ERREURS

Nous examinons de plus près certaines erreurs commises par le modèle sur la traduction automatique. Plus précisément, nous nous concentrons sur deux langues - le yoruba et le pidgin nigérian - parce qu'elles sont comprises par les auteurs. Pour chaque langue, nous sélectionnons au hasard 3 échantillons et discutons de leurs prédictions.

## 5.1 TRADUCTIONS EN YORUBA

Des échantillons sont présentés dans le tableau 4. En regardant l'exemple 1, ChatGPT traduit mal "Bí omi bá gbóná ju bí ó ṣe yẹ lọ" qui signifie "Quand l'eau devient trop chaude" en "L'eau est versée dans le récipient". En outre, la traduction de l'anglais vers le yoruba est complètement fausse et criblée de nombreuses fautes d'orthographe et d'erreurs grammaticales. Dans l'échantillon 3, ChatGPT se trompe dans les traductions et transpose également les mots "obìnrin" (femme) et "okùnrin" (homme) dans les traductions. Une observation notable dans les traductions de l'anglais au yoruba est que ChatGPT n'inclut pas toujours les diacritiques dans ses prédictions en yoruba. Dans l'ensemble, ChatGPT fait un travail vraiment médiocre en matière de traduction dans les deux sens. La nature hallucinatoire des prédictions du modèle est évidente, car toutes les traductions n'ont à peine aucune corrélation avec les phrases originales.

Tableau 2 : Résultats de la traduction automatique : Nous rapportons les scores BLEU des traductions de ChatGPT. Nous rapportons également le résultat de l'état de l'art actuel obtenu par Adelani et al. (2022) et NLLB Team et al. (2022). Les meilleurs résultats par langue sont en gras.

p06-01.png

## 5.2 TRADUCTIONS EN PIDGIN NIGÉRIAN

Des échantillons sont présentés dans le tableau 3. En regardant les phrases de pidgin nigérian, nous pouvons voir la similitude linguistique de la langue avec l'anglais. Fait intéressant, bien que les prédictions de ChatGPT donnent des scores BLEU faibles, elles sont quelque peu sémantiquement similaires à la vérité terrain. Cependant, des erreurs notables ont été commises à tous les niveaux. Par exemple, en se concentrant sur les prédictions du pidgin nigérian vers l'anglais dans l'échantillon 2, il y a des erreurs de temps. De plus, le modèle semble mal comprendre à quoi fait référence "numbers" dans le texte d'entrée, puisque sa prédiction indique qu'il le confond avec le nombre de buts. Par ailleurs, sur tous les échantillons, le modèle semble avoir du mal à traduire certains mots anglais en mots pidgin nigérians, comme "The" en "Di", de sorte qu'il conserve toujours le mot anglais original. En général, bien que les prédictions dans les deux sens pour tous les échantillons aient des problèmes notables, elles sont plus sémantiquement similaires à la vérité terrain que ce que les scores BLEU suggèrent. Cela met en évidence les inconvénients des métriques automatiques basées sur le chevauchement de N-grammes.

## 6 CONCLUSION

Nous avons présenté une analyse préliminaire des modèles de langage commerciaux sur les langues africaines. Joshi et al. (2020) notent que plus de 90% des plus de 7000 langues du monde sont sous-étudiées par la communauté du TALN. Malgré les 2000+ langues parlées et plus d'un milliard de personnes en Afrique, ses langues constituent une part importante des langues peu étudiées (Blasi et al., 2022). Bien qu'il y ait eu plusieurs efforts (∀ et al., 2020; Ahia & Ogueji, 2020b; Adelani et al., 2021; Ogueji et al., 2021; NLLB Team et al., 2022; Alabi et al., 2022; Dossou et al., 2022; Adebara et al., 2022) pour combler cette lacune, il reste encore beaucoup de travail à faire. Ceci est d'autant plus pertinent compte tenu de l'adoption commerciale rapide de modèles de langage à grande échelle. Nos résultats suggèrent que ces modèles ne fonctionnent pas bien sur les langues africaines. En particulier, il semble y avoir une disparité de performance, en fonction de la tâche évaluée. Bien que notre travail rende compte de ce qui est, à notre connaissance, la première évaluation de modèles de langage commerciaux sur les langues africaines, nous notons que ce n'est qu'une étude préliminaire qui doit être encore avancée. Les travaux futurs pourraient se concentrer sur des méthodes de guidage plus avancées telles que la chaîne de pensée (Wei et al., 2022c) et le guidage pivot (Jiao et al., 2023), l'évaluation d'un plus grand nombre d'échantillons de test et une plus grande variété de tâches. Bien que notre constat puisse être influencé par les données de test échantillonnées, l'utilisation de la métrique automatique BLEU (Callison-Burch et al., 2006 ; Mathur et al., 2020 ; Freitag et al., 2020), du modèle d'invite et des exemples d'invite, il constitue néanmoins un appel à l'action pour garantir que les langues africaines sont bien représentées à l'ère des grands modèles de langage commerciaux.

Tableau 3: Exemples de traduction en Pidgin nigérian à l'aide de ChatGPT

p07-01.png

Tableau 4 : Exemples de traduction en Yoruba utilisant ChatGPT

p08-01.png

## Notes

1 https://chat.openai.com/

2 https://www.theguardian.com/technology/2023/feb/02/chatgpt-100-million-users-open-ai-faste

3 https://platform.openai.com/docs/guides/completion/prompt-design

4 https://docs.cohere.ai/docs/prompt-engineering

5 https://translate.google.com/

6 Les expériences ont été menées entre le 22 janvier 2023 et le 5 février 2023.

7 https://chat.openai.com/

8 https://www.cohere.ai

9 https://venturebeat.com/uncategorized/openai-rival-cohere-launches-language-model-api/

10 https://docs.cohere.ai/changelog/multilingual-support-for-coclassify

11 https://docs.cohere.ai/docs/multilingual-language-models

12 https://api.cohere.ai/classify

13 https://docs.cohere.ai/reference/classify

14 https://docs.cohere.ai/docs/generation-card#technical-notes

15 https://txt.cohere.ai/multilingual/

16 https://en.wikipedia.org/wiki/Demographics_of_Africa

## RÉFÉRENCES

Jade Abott, Bonaventure Dossou, and Rooweither Mbuya. Comparing africa-centric models to openai's gpt3.5, 2023. URL https://lelapa.ai/comparing-africa-centric-models-to-openais-gpt3-5-2/.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Serengeti: Massively multilingual language models for africa, 2022. URL https://arxiv.org/abs/2212.10785.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131, 10 2021. ISSN 2307-387X. doi: 10.1162/tacl a 00416. URL https://doi.org/10.1162/tacl_a_00416.

Orevaoghene Ahia and Kelechi Ogueji. Towards supervised and unsupervised neural machine translation baselines for nigerian pidgin. ArXiv, abs/2003.12660, 2020a.

Orevaoghene Ahia and Kelechi Ogueji. Towards supervised and unsupervised neural machine translation baselines for nigerian pidgin. CoRR, abs/2003.12660, 2020b. URL https://arxiv.org/abs/2003.12660.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Mikel Artetxe, Gorka Labaka, and Eneko Agirre. Translation artifacts in cross-lingual transfer learning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 7674–7684, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.618. URL https://aclanthology.org/2020.emnlp-main.618.

Yonatan Belinkov, Nadir Durrani, Fahim Dalvi, Hassan Sajjad, and James Glass. What do neural machine translation models learn about morphology? In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 861–872, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1080. URL https://aclanthology.org/P17-1080.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 5486–5505, Dublin, Ireland, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022. acl-long.376. URL https://aclanthology.org/2022.acl-long.376.

Terra Blevins and Luke Zettlemoyer. Language contamination helps explain the cross-lingual capabilities of english pretrained models, 2022. URL https://arxiv.org/abs/2204.08110.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. Language models are few-shot learners. In H. Larochelle, M. Ranzato, R. Hadsell, M.F. Balcan, and H. Lin (eds.), Advances in Neural Information Processing Systems, volume 33, pp. 1877–1901. Curran Associates, Inc., 2020. URL https://proceedings.neurips.cc/paper/2020/file/1457c0d6bfcb4967418bfb8ac142f64a-Pa

Emanuele Bugliarello, Sabrina J. Mielke, Antonios Anastasopoulos, Ryan Cotterell, and Naoaki Okazaki. It's easier to translate out of English than into it: Measuring neural translation difficulty by cross-mutual information. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 1640–1649, Online, July 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.acl-main.149.

Chris Callison-Burch, Miles Osborne, and Philipp Koehn. Re-evaluating the role of Bleu in machine translation research. In 11th Conference of the European Chapter of the Association for Computational Linguistics, pp. 249–256, Trento, Italy, April 2006. Association for Computational Linguistics. URL https://aclanthology.org/E06-1032.

Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, and Vera Demberg. Unsupervised pidgin text generation by pivoting english data and self-training, 2020. URL https://arxiv.org/abs/2003.08272.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, Parker Schuh, Kensen Shi, Sasha Tsvyashchenko, Joshua Maynez, Abhishek Rao, Parker Barnes, Yi Tay, Noam Shazeer, Vinodkumar Prabhakaran, Emily Reif, Nan Du, Ben Hutchinson, Reiner Pope, James Bradbury, Jacob Austin, Michael Isard, Guy Gur-Ari, Pengcheng Yin, Toju Duke, Anselm Levskaya, Sanjay Ghemawat, Sunipa Dev, Henryk Michalewski, Xavier Garcia, Vedant Misra, Kevin Robinson, Liam Fedus, Denny Zhou, Daphne Ippolito, David Luan, Hyeontaek Lim, Barret Zoph, Alexander Spiridonov, Ryan Sepassi, David Dohan, Shivani Agrawal, Mark Omernick, Andrew M. Dai, Thanumalayan Sankaranarayana Pillai, Marie Pellat, Aitor Lewkowycz, Erica Moreira, Rewon Child, Oleksandr Polozov, Katherine Lee, Zongwei Zhou, Xuezhi Wang, Brennan Saeta, Mark Diaz, Orhan Firat, Michele Catasta, Jason Wei, Kathy Meier-Hellstern, Douglas Eck, Jeff Dean, Slav Petrov, and Noah Fiedel. Palm: Scaling language modeling with pathways, 2022. URL https://arxiv.org/abs/2204.02311.

Hyung Won Chung, Le Hou, Shayne Longpre, Barret Zoph, Yi Tay, William Fedus, Yunxuan Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Alex Castro-Ros, Marie Pellat, Kevin Robinson, Dasha Valter, Sharan Narang, Gaurav Mishra, Adams Yu, Vincent Zhao, Yanping Huang, Andrew Dai, Hongkun Yu, Slav Petrov, Ed H. Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. Scaling instruction-finetuned language models, 2022. URL https://arxiv.org/abs/2210.11416.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://www.aclweb.org/anthology/N19-1423.

Qingxiu Dong, Lei Li, Damai Dai, Ce Zheng, Zhiyong Wu, Baobao Chang, Xu Sun, Jingjing Xu, Lei Li, and Zhifang Sui. A survey for in-context learning, 2023. URL https://arxiv.org/abs/2301.00234.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages, 2022.

Nicholas Faraclas. Nigerian pidgin english: morphology and syntax. Varieties of English: Africa, South and Southeast Asia, 4:340–367, 2008. ∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. Findings of EMNLP, 2020.

Markus Freitag, David Grangier, and Isaac Caswell. BLEU might be guilty but references are not innocent. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 61–71, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.5. URL https://aclanthology.org/2020.emnlp-main.5.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, Shawn Presser, and Connor Leahy. The Pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027, 2020.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 2580–2591, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-main.204. URL https://www.aclweb.org/anthology/2020.emnlp-main.204.

Jeremy Howard and Sebastian Ruder. Universal language model fine-tuning for text classification. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 328–339, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-1031. URL https://aclanthology.org/P18-1031.

Wenxiang Jiao, Wenxuan Wang, Jen-tse Huang, Xing Wang, and Zhaopeng Tu. Is chatgpt a good translator? a preliminary study, 2023. URL https://arxiv.org/abs/2301.08745.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 6282–6293, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.560. URL https://aclanthology.org/2020.acl-main.560.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. Scaling laws for neural language models. CoRR, abs/2001.08361, 2020. URL https://arxiv.org/abs/2001.08361.

Hugo Laurençon, Lucile Saulnier, Thomas Wang, Christopher Akiki, Albert Villanova del Moral, Teven Le Scao, Leandro Von Werra, Chenghao Mou, Eduardo González Ponferrada, Huu Nguyen, Jörg Frohberg, Mario Šaško, Quentin Lhoest, Angelina McMillan-Major, Gérard Dupont, Stella Biderman, Anna Rogers, Loubna Ben allal, Francesco De Toni, Giada Pistilli, Olivier Nguyen, Somaieh Nikpoor, Maraim Masoud, Pierre Colombo, Javier de la Rosa, Paulo Villegas, Tristan Thrush, Shayne Longpre, Sebastian Nagel, Leon Weber, Manuel Romero Muñoz, Jian Zhu, Daniel Van Strien, Zaid Alyafeai, Khalid Almubarak, Vu Minh Chien, Itziar Gonzalez-Dios, Aitor Soroa, Kyle Lo, Manan Dey, Pedro Ortiz Suarez, Aaron Gokaslan, Shamik Bose, David Ifeoluwa Adelani, Long Phan, Hieu Tran, Ian Yu, Suhas Pai, Jenny Chim, Violette Lepercq, Suzana Ilic, Margaret Mitchell, Sasha Luccioni, and Yacine Jernite. The bigscience ROOTS corpus: A 1.6TB composite multilingual dataset. In Thirty-sixth Conference on Neural Information Processing Systems Datasets and Benchmarks Track, 2022. URL https://openreview.net/forum?id=UoEw6KigkUn.

Heather Lent, Emanuele Bugliarello, Miryam de Lhoneux, Chen Qiu, and Anders Søgaard. On language models for creoles. In Proceedings of the 25th Conference on Computational Natural Language Learning, pp. 58–71, Online, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.conll-1.5. URL https://aclanthology.org/2021.conll-1.5.

Heather Lent, Kelechi Ogueji, Miryam de Lhoneux, Orevaoghene Ahia, and Anders Søgaard. What a creole wants, what a creole needs. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 6439–6449, Marseille, France, June 2022. European Language Resources Association. URL https://aclanthology.org/2022.lrec-1.691.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. Few-shot learning with multilingual language models. CoRR, abs/2112.10668, 2021. URL https://arxiv.org/abs/2112.10668.

Jiachang Liu, Dinghan Shen, Yizhe Zhang, Bill Dolan, Lawrence Carin, and Weizhu Chen. What makes good in-context examples for GPT-3? In Proceedings of Deep Learning Inside Out (DeeLIO 2022): The 3rd Workshop on Knowledge Extraction and Integration for Deep Learning Architectures, pp. 100–114, Dublin, Ireland and Online, May 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.deelio-1.10. URL https://aclanthology.org/2022.deelio-1.10.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint, abs/1907.11692, 2019.

Nitika Mathur, Timothy Baldwin, and Trevor Cohn. Tangled up in BLEU: Reevaluating the evaluation of automatic machine translation evaluation metrics. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 4984–4997, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.448. URL https://aclanthology.org/2020.acl-main.448.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. Crosslingual generalization through multitask finetuning, 2022. URL https://arxiv.org/abs/2211.01786.

NLLB Team, Marta R. Costa-juss`a, James Cross, Onur C¸ elebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation, 2022.

Kelechi Ogueji and Orevaoghene Ahia. PidginUNMT: Unsupervised Neural Machine Translation from West African Pidgin to English. ArXiv, abs/1912.03444, 2019.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? No Problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.mrl-1.11.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Gray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Christiano, Jan Leike, and Ryan Lowe. Training language models to follow instructions with human feedback. In Alice H. Oh, Alekh Agarwal, Danielle Belgrave, and Kyunghyun Cho (eds.), Advances in Neural Information Processing Systems, 2022. URL https://openreview.net/forum?id=TG8KACxEON.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pp. 311–318, Philadelphia, Pennsylvania, USA, July 2002. Association for Computational Linguistics. doi: 10.3115/1073083.1073135. URL https://aclanthology.org/P02-1040.

Edoardo Maria Ponti, Goran Glavaš, Olga Majewska, Qianchu Liu, Ivan Vulić, and Anna Korhonen. XCOPA: A multilingual dataset for causal commonsense reasoning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pp. 2362–2376, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020. emnlp-main.185. URL https://aclanthology.org/2020.emnlp-main.185.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. Language models are unsupervised multitask learners, 2019.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Victor Sanh, Albert Webson, Colin Raffel, Stephen Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, Debajyoti Datta, Jonathan Chang, Mike Tian-Jian Jiang, Han Wang, Matteo Manica, Sheng Shen, Zheng Xin Yong, Harshit Pandey, Rachel Bawden, Thomas Wang, Trishala Neeraj, Jos Rozen, Abheesht Sharma, Andrea Santilli, Thibault Fevry, Jason Alan Fries, Ryan Teehan, Teven Le Scao, Stella Biderman, Leo Gao, Thomas Wolf, and Alexander M Rush. Multitask prompted training enables zero-shot task generalization. In International Conference on Learning Representations, 2022. URL https://openreview.net/forum?id=9Vrb9D0WI4.

Timo Schick and Hinrich Schütze. It's not just size that matters: Small language models are also few-shot learners. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 2339–2352, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.185. URL https://aclanthology.org/2021.naacl-main.185.

Freda Shi, Mirac Suzgun, Markus Freitag, Xuezhi Wang, Suraj Srivats, Soroush Vosoughi, Hyung Won Chung, Yi Tay, Sebastian Ruder, Denny Zhou, Dipanjan Das, and Jason Wei. Language models are multilingual chain-of-thought reasoners, 2022. URL https://arxiv.org/abs/2210.03057.

Tianxiang Sun, Yunfan Shao, Hong Qian, Xuanjing Huang, and Xipeng Qiu. Black-box tuning for language-model-as-a-service. In Proceedings of ICML, 2022.

Jason Wei, Maarten Bosma, Vincent Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V Le. Finetuned language models are zero-shot learners. In International Conference on Learning Representations, 2022a. URL https://openreview.net/forum?id=gEZrGCozdqR.

Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, and William Fedus. Emergent abilities of large language models. Transactions on Machine Learning Research, 2022b. ISSN 2835-8856. URL https://openreview.net/forum?id=yzkSU5zdwD. Survey Certification.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, brian ichter, Fei Xia, Ed H. Chi, Quoc V Le, and Denny Zhou. Chain of thought prompting elicits reasoning in large language models. In Alice H. Oh, Alekh Agarwal, Danielle Belgrave, and Kyunghyun Cho (eds.), Advances in Neural Information Processing Systems, 2022c. URL https://openreview.net/forum?id=_VjQlMeSB_J.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Edouard Grave. CCNet: Extracting high quality monolingual datasets from web crawl data. In Proceedings of the 12th Language Resources and Evaluation Conference, pp. 4003–4012, Marseille, France, May 2020. European Language Resources Association. ISBN 979-10-95546-34-4. URL https://www.aclweb.org/anthology/2020.lrec-1.494.

Genta Indra Winata, Andrea Madotto, Zhaojiang Lin, Rosanne Liu, Jason Yosinski, and Pascale Fung. Language models are few-shot multilingual learners. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 1–15, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.mrl-1.1. URL https://aclanthology.org/2021.mrl-1.1. Xinyan Velocity Yu, Akari Asai, Trina Chatterjee, Junjie Hu, and Eunsol Choi. Beyond counting datasets: A survey of multilingual dataset construction and necessary resources. In Findings of EMNLP, 2022. Aohan Zeng, Xiao Liu, Zhengxiao Du, Zihan Wang, Hanyu Lai, Ming Ding, Zhuoyi Yang, Yifan Xu, Wendi Zheng, Xiao Xia, Weng Lam Tam, Zixuan Ma, Yufei Xue, Jidong Zhai, Wenguang Chen, Peng Zhang, Yuxiao Dong, and Jie Tang. Glm-130b: An open bilingual pre-trained model. arXiv preprint arXiv:2210.02414, 2022. Biao Zhang, Barry Haddow, and Alexandra Birch. Prompting large language model for machine translation: A case study, 2023. URL https://arxiv.org/abs/2301.07069.

Mengjie Zhao and Hinrich Schütze. Discrete and soft prompting for multilingual models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pp. 8547–8555, Online and Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.emnlp-main.672. URL https://aclanthology.org/2021.emnlp-main.672.
