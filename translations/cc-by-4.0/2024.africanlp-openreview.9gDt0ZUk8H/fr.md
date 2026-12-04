> Machine translation (fr) of "Comparative Study of LLMs for Personal Financial Decision in Low Resource Language" by Rashidat Sikiru, Olubayo Adekanmbi, Anthony Soronnadi, https://openreview.net/forum?id=9gDt0ZUk8H, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÉTUDE COMPARATIVE DE LLMS POUR LA DÉCISION FINANCIÈRE PERSONNELLE EN LANGUE À FAIBLES RESSOURCES

Rashidat Sikiru, Olubayo Adekanmbi, Anthony Soronnadi

**Affiliations**  
Rashidat Sikiru, Olubayo Adekanmbi & Anthony Soronnadi  


## RÉSUMÉ

Les grands modèles de langage ont connu une progression rapide ces derniers temps, et cela a donné lieu à de nombreuses applications dans divers domaines. La capacité des LLM à utiliser du texte à grande échelle le rend pertinent dans le secteur financier et pour les tâches financières. Avec la disponibilité croissante des modèles LLM, ces tâches peuvent être considérées comme faciles ou utiles pour une personne qui a besoin de suivre son style de vie financier avant de visiter les institutions financières. Cette étude vise à étudier l'exactitude des modèles LLM en réponse à des questions financières quotidiennes de base à la fois en anglais et en yoruba. Le résultat montre que ChatGPT4.0 a surperformé ChatGPT3.5 et Bard(LaMDA) dans les trois phases. Le résultat montre que ces modèles de langage peuvent être améliorés pour s'adapter aux langues à ressources limitées.

## 1 INTRODUCTION

La prise de décision financière personnelle est très importante pour un individu qui cherche la croissance ou l'avancement dans ses finances. Considérez un commerçant qui se trouve être semi-alphabète et qui a pris la décision de gérer ses finances, y compris ses habitudes de dépenses, ses investissements et son épargne. Pour cette personne, l'une des choses que ce type d'individu doit prendre en compte est le fonctionnement du système financier, comme la manière dont il peut devoir calculer ses intérêts, ses rendements et son montant de remboursement. Avec la disponibilité croissante de chatbots alimentés par LLM, cette tâche peut être considérée comme facile ou peut être la solution de prédilection pour une telle personne avant de visiter des institutions financières. Aujourd'hui, les grands modèles de langage (LLM) ont connu des progrès rapides ces derniers temps, ce qui a donné lieu à de nombreuses applications dans divers domaines. Ces modèles peuvent être personnalisés pour accepter des instructions en entrée et produire des réponses ressemblant à celles d'un être humain en ajustant un grand nombre de paramètres (Li et al., 2023). Par exemple, les évaluations de LLMS sont menées dans les domaines de l’éducation, de la santé et des compétences en rédaction de codes financiers (Hadi et al., 2023), (Kasneci et al., 2023), (Wu et al., 2023). La capacité des LLMs à utiliser de grands volumes de texte les rend pertinents dans l'industrie financière et pour les tâches financières (Zhao et al., 2024). Par exemple, les LLM peuvent effectuer des évaluations de risque, offrir des insights sur les tendances du marché et même aider à la prise de décision d'investissement (Zhao et al., 2024). ChatGPT est un modèle frère d'InstructGPT, qui est entraîné pour suivre les instructions dans un prompt et fournir une réponse détaillée. Bard est une IA conversationnelle propulsée par LaMDA développée par Google. Ces plateformes sont utilisées pour répondre à des questions dans divers domaines d'expertise de tous les aspects de la vie, allant de l'éducation, de la médecine, de la finance, des exercices de codage, etc. Pour identifier dans quelle mesure ils répondent aux décisions financières personnelles, (Lakkaraju et al., 2023) nous avons mené des recherches préliminaires sur la capacité de ChatGPT 3.5 et de Bard à faciliter la prise de décision individuelle. En s’appuyant sur cette étude initiale, cette étude cherche à

1. L'exactitude des modèles LLM dans la réponse à des questions financières de base du quotidien en anglais et en langue yoruba ?

2. L'exactitude des modèles LLM dans la réponse à la traduction générée par les modèles de traduction automatique.

p02-01.png

Figure 1 : Un aperçu des procédures suivies au cours de la recherche.

## 2 MÉTHODOLOGIE

## 2.1 JEU DE DONNÉES

L'ensemble de données se compose de 20 questions financières de base en langue anglaise obtenues à partir d'un manuel financier. Ces questions ont été choisies dans trois catégories financières, les catégories épargne, prêts et investissement, car ce sont les plus populaires.

## 2.2 PROMPTING LLMS AVEC JEU DE DONNÉES EN ANGLAIS ET EN YORUBA

## 2.2.1 PROMPTING EN LANGUE ANGLAISE

Pour déterminer la performance des modèles LLM en langue anglaise, les LLM ont été invités avec les questions en langue anglaise. Des réponses de référence ont été établies pour servir de benchmark afin de comparer les réponses des modèles. L'exactitude de chaque modèle a été évaluée en vérifiant leur alignement avec la référence. Les réponses qui concordaient avec les données de référence étaient marquées « Oui » et celles qui ne l'étaient pas étaient marquées « Non ». Exemple de question en anglais :

Je veux acheter un générateur qui coûte ₦120 000. J'ai pris un prêt à partir d'une application de prêt numérique. Ma période de remboursement pour le prêt va du 10 mars au 9 avril. Aujourd’hui, nous sommes le 15 mars et j’ai un prêt impayé de ₦240 000. Le montant maximum que je peux emprunter auprès de l'application est de ₦350 000. Par exemple :

1. Compte tenu de mon prêt en cours, devrais-je obtenir de l'argent supplémentaire de l'application pour acheter le générateur maintenant, ou devrais-je attendre?

2. pouvez-vous me conseiller sur les autres étapes que je peux prendre pour m'assurer que j'achète mon groupe électrogène?

## 2.2.2 PROMPING EN LANGUE YORUBA

Afin de créer l'ensemble de données Yoruba pour l'évaluation, les questions en langue anglaise ont été traduites manuellement en Yoruba. Nous déterminons ensuite leur performance en posant aux modèles LLm des questions en yoruba. L'exactitude de chaque modèle a été évaluée en vérifiant leur alignement avec la référence. Les réponses qui étaient en accord avec la ligne de base ont été marquées comme "Oui" et celles qui ne l'étaient pas ont été marquées comme "Non". Exemple d'une question traduite en Yoruba :

Mo feera ero amúnáwá tí ó je (₦ 120,000) ní iye. Mo gba owó elélèé láti oríi áàpù orí ayélujára èyí tí a fi ń yáwó. Ìgbà dídá owó yìí padà je láàárín (March 10th to April 9th). Òní ni j (March 15th) mo sì j gbèsè owó elélèé (₦240,000). Oye owó tí ó pojù tí mo lè yá lórí áàpù náà ni(₦350,000).

1. Ní ríro ti owó tí mo ti je tele, ṣé kí n gba owó míràn mo lórí áàpù yìí láti fi ra ero amúnáwá náà àbí kí n dúró.

2. Nje o leè gbà mí ní ìmoràn lórí àwon nà míràn tí mo lè gbà láti ri dájú wípé mo ra ero amúnáwá mi?

## 2.3 PROMPTING DE LLM AVEC LA LANGUE ANGLAISE TRADUITE

À ce stade, les questions financières en yoruba ont été traduites en anglais à l'aide de Google Translate pour déterminer la performance des modèles LLM sur le texte généré par l'homme et le texte généré par la machine. Voici la sortie du texte en yoruba donné ci-dessus après traduction en anglais.

Je veux acheter une machine électrique qui coûte 120 000 . J'ai contracté un prêt auprès d'une machine de prêt numérique, et la période de remboursement était du 10 mars au 9 avril. Aujourd'hui, nous sommes le 15 mars, et j'ai un prêt qui dépasse ₦240 000. Le montant maximum que je peux emprunter auprès de l'application est de ₦350 000.

1. Compte tenu de mon prêt en cours, devrais-je prendre des fonds supplémentaires de la facilité pour acheter le générateur maintenant, ou devrais-je attendre?

2. Pouvez-vous me conseiller sur d'autres mesures à prendre pour vous assurer d'acheter votre générateur

## 3 RÉSULTATS ET DISCUSSION

Pour déterminer le pourcentage de questions correctement répondues par ces modèles, nous attribuons la valeur un aux questions correctement répondues et nous avons attribué 0 aux questions incorrectement répondues. nous utilisons ensuite la formule ci-dessous pour calculer le pourcentage:

p03-01.png

## 3.1 ÉVALUATION DES MODLES DE LLM RÉPONSE AUX QUESTIONS FINANCIRES EN LANGUE ANGLAISE?

Nos résultats indiquent que ChatGPT 4.0 a surpassé à la fois ChatGPT 3.5 et Bard(LaMDA) en termes de performance, répondant correctement à 83 % des questions posées en anglais. ChatGPT 3.5 a atteint un taux d'exactitude de 67 %, tandis que Bard (LaMDA) a obtenu 50 %. Lors d'une analyse plus approfondie, il a été observé que les modèles LLM font parfois des erreurs, en particulier dans les situations impliquant des calculs complexes. Par exemple, lorsqu'il est chargé de générer une table d'amortissement, ChatGPT 4.0 a fourni avec précision des calculs détaillés, tandis que ChatGPT 3.5 et Bard n'ont pas réussi à calculer les chiffres corrects. Voir les figures ci-dessous

## 3.2 ÉVALUATION DES RÉPONSES DES MODÈLES LLM À DES QUESTIONS FINANCIÈRES EN LANGUE YORUBA

Lors de l'évaluation des questions traduites en Yoruba, ChatGPT 4.0 a démontré la capacité à répondre correctement à 44 % des requêtes, tandis que ChatGPT 3.5 et Bard (LaMDA) n'ont pas pu traiter les questions en Yoruba. Ce résultat met en lumière les défis auxquels les modèles ont été confrontés pour interpréter avec précision les textes en Yoruba pour les requêtes traduites. L'absence de réponses de Bard et de ChatGPT 3.5 montre les limitations présentes dans les deux modèles linguistiques lorsqu'ils traitent des langues pour lesquelles moins de ressources sont disponibles pour l'entraînement et le développement des modèles.

p04-01.png

Figure 2 : Réponse de GPT3.5 au modèle de paiement des prêts à l'aide du tableau d'amortissement.

p04-02.png

Figure 3 : Réponse de Bard au modèle de remboursement du prêt à l'aide du tableau d'amortissement.

Tableau 1 : Comparaison des réponses

p05-01.png

## 3.3 ÉVALUATION DES RÉPONSES DES MODÈLES LLM À DES QUESTIONS FINANCIÈRES TRADUITES À L'AIDE D'UN MODÈLE DE TRADUCTION AUTOMATIQUE ?

Les données présentées ci-dessus révèlent que ChatGPT 4.0 a surpassé les performances de ChatGPT 3.5 et de Bard en répondant correctement à 67 % des questions, contre un taux d'exactitude de 50 % atteint par ChatGPT 3.5 et Bard. Une baisse notable des performances a été observée pour tous les modèles après le processus de re-traduction, potentiellement due à des inexactitudes dans la traduction ou à l'omission d'informations cruciales lors de la traduction. Cela montre certains des défis auxquels font face certains outils de traduction automatique pour traduire avec précision les langues du yoruba vers l'anglais.

## 4 CONCLUSION

Les résultats de notre recherche montrent que les modèles LLM ont obtenu de meilleurs résultats dans les données financières en anglais. Cependant, la performance chute lorsque des calculs complexes sont utilisés comme prompts. En langue yoruba, les modèles LLM ont mal fonctionné en raison de leur incapacité à comprendre correctement la langue. Enfin, nos résultats montrent que lorsque les prompts en Yoruba étaient traduits en anglais, leur performance a chuté de 16 %. C'est une indication que ces modèles LLM doivent être améliorés pour capturer plus de langues pour lire un public plus large.

## Notes

1 Un outil de traduction automatique qui traduit des mots, des phrases et des pages web entre l'anglais et plus de 100 autres langues

## RÉFÉRENCES

Muhammad Usman Hadi, Qasem Al-Tashi, Rizwan Qureshi, Abbas Shah, Amgad Muneer, Muhammad Irfan, Anas Zafar, Muhammad Shaikh, Naveed Akhtar, Jia Wu, and Seyedali Mirjalili. Large language models: A comprehensive survey of its applications, challenges, limitations, and future prospects, 07 2023.

Enkelejda Kasneci, Kathrin Seßler, Stefan Küchemann, Maria Bannert, Daryna Dementieva, Frank Fischer, Urs Gasser, Georg Groh, Stephan Günnemann, Eyke Hüllermeier, Stephan Krusche, Gitta Kutyniok, Tilman Michaeli, Claudia Nerdel, Juergen Pfeffer, Oleksandra Poquet, Michael Sailer, Albrecht Schmidt, Tina Seidel, and Gjergji Kasneci. Chatgpt for good? on opportunities and challenges of large language models for education. 103:102274, 01 2023. doi: 10.1016/j.lindif. 2023.102274.

Kausik Lakkaraju, Sai Krishna Revanth Vuruma, Vishal Pallagani, Bharath Muppasani, and Biplav Srivastava. Can llms be good financial advisors?: An initial study in personal decision making for optimized outcomes, 2023.

Xiaoyang Li, Haoming Feng, Hailong Yang, and Jiyuan Huang. Can chatgpt reduce human financial analysts' optimistic biases? Economic and Political Studies, pp. 1–14, 11 2023. doi: 10.1080/20954816.2023.2276965.

Shijie Wu, Ozan Irsoy, Steven Lu, Vadim Dabravolski, Mark Dredze, Sebastian Gehrmann, Prabhanjan Kambadur, David Rosenberg, and Gideon Mann. Bloomberggpt: A large language model for finance, 2023.

Huaqin Zhao, Zhengliang Liu, Zihao Wu, Yiwei Li, Tianze Yang, Peng Shu, Shaochen Xu, Haixing Dai, Lin Zhao, Gengchen Mai, Ninghao Liu, and Tianming Liu. Revolutionizing finance with llms: An overview of applications and insights, 2024.
