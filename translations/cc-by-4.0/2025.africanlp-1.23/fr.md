> Machine translation (fr) of "MOZ-Smishing: A Benchmark Dataset for Detecting Mobile Money Frauds" by Felermino D. M. A. Ali, Saide M. Saide, Rui Sousa-Silva, Henrique Lopes Cardoso, https://aclanthology.org/2025.africanlp-1.23/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MOZ-Smishing : Un ensemble de données de référence pour détecter les fraudes liées à l’argent mobile

Felermino D. M. A. Ali, Saide M. Saide, Rui Sousa-Silva, Henrique Lopes Cardoso

**Affiliations**  
Felermino D. M. A. Ali1,2,3, Saide M. Saide3, Rui Sousa-Silva2, Henrique Lopes Cardoso1  
1LIACC, Faculdade de Engenharia, Universidade do Porto, Rua Dr. Roberto Frias, 4200-465, Porto, Portugal  
2CLUP, Faculdade de Letras da Universidade do Porto, Via Panorâmica, 4150-564, Porto, Portugal  
3DEI, Faculdade de Engenharia da Universidade Lúrio, Pemba, 3203, Cabo-Delgado, Mozambique  
, , 

## Résumé

Malgré la prévalence croissante des attaques de smishing ciblant les systèmes de transfert d’argent mobile, il existe un manque notable d’ensembles de données de phishing par SMS disponibles publiquement dans ce domaine. Cette étude cherche à combler cette lacune en créant un ensemble de données spécialisé conçu pour détecter les attaques de smishing visant les utilisateurs de Mobile Money Transfer. Le jeu de données se compose de messages texte collectés par crowdsourcing auprès d'utilisateurs mobiles mozambicains, méticuleusement annotés en deux catégories : les messages légitimes et les tentatives de smishing. Les messages sont rédigés en portugais, incorporant souvent des styles de microtexte et des nuances linguistiques uniques au contexte mozambicain. Nous étudions également l'efficacité des LLMs dans la détection du smishing. En utilisant des approches d'apprentissage en contexte, nous évaluons la capacité des modèles à identifier les tentatives de smishing sans nécessiter un entraînement spécifique à la tâche étendu. L'ensemble de données est publié sous une licence ouverte au lien suivant: https://huggingface.co/datasets/MOZNLP/MOZ-Smishing

## 1 Introduction

Les systèmes de transfert d'argent mobile (MMT) sont apparus comme une technologie financière transformatrice, en particulier dans les pays en développement où les infrastructures bancaires traditionnelles sont souvent inadéquates ou inaccessibles. Ces systèmes ont révolutionné l'inclusion financière en fournissant des services essentiels aux populations mal desservies, permettant aux utilisateurs de déposer, retirer et transférer de l'argent, de payer des biens et services, et d'accéder au crédit et à l'épargne — le tout grâce à la commodité d'un appareil mobile. Dans des régions comme l'Afrique subsaharienne, où l'adoption de la banque traditionnelle reste faible, les systèmes MMT sont devenus un pilier de l'activité économique et de l'autonomisation financière.

Selon GSMA (2024b), l'adoption mondiale des systèmes MMT a atteint des niveaux sans précédent, avec plus de 1,75 milliard de comptes enregistrés dans le monde en 2024. Ces systèmes traitent environ 1,4 billion de dollars par année, ce qui équivaut à environ 2,7 millions de dollars par minute. L'Afrique subsaharienne s'est imposée comme la région la plus active pour l'adoption des MMT, portée par l'utilisation généralisée de plateformes telles que M-Pesa, Airtel Money et MTN Mobile Money. Cependant, cette croissance rapide a également attiré l'attention des cybercriminels, rendant les utilisateurs de MMT de plus en plus vulnérables aux fraudes (INTERPOL, 2020).

La fraude liée à l'argent mobile est devenue une préoccupation significative à travers l'Afrique, avec un nombre de victimes augmentant fortement ces dernières années. Cette tendance alarmante souligne la nécessité urgente de stratégies de détection et d'atténuation de la fraude. Par conséquent, diverses solutions ont été proposées pour relever ce défi (GSMA, 2024a), avec une emphase croissante sur l'exploitation des technologies avancées telles que l'Intelligence Artificielle et l'Apprentissage Automatique pour détecter et prévenir les activités frauduleuses (Delvia Arifin et al., 2016; Balim et Gunal, 2019; Ghourabi et al., 2020; Ghourabi, 2021; Jain et Gupta, 2018, 2019; Jain et al., 2020; Mishra et Soni, 2020, 2021; Roy et al., 2020; Sonowal et Kuppusamy, 2018). Cependant, la rareté des ensembles de données de haute qualité et spécifiques à un domaine entrave le développement de systèmes efficaces de détection des fraudes basés sur l’IA. Ces solutions sont intrinsèquement gourmandes en données, nécessitant une grande quantité de données étiquetées pour entraîner des modèles déployables. Malheureusement, il existe peu d’ensembles de données accessibles au public pour l’identification du smishing et d’autres types de fraude à l’argent mobile, ce qui limite les progrès de la recherche dans ce domaine critique.

Dans cette étude, nous visons à combler cette lacune en contribuant à un ensemble de données de référence spécifiquement conçu pour l'identification du smishing dans le contexte de la MMT. Ce jeu de données est construit pour refléter des scénarios du monde réel et inclut un ensemble de tentatives de smishing ciblant de vrais utilisateurs de monnaie mobile. De plus, nous évaluons les performances des LLMs existants en utilisant des techniques d'apprentissage en contexte pour évaluer leur efficacité dans la détection des tentatives de smishing. Nos résultats fournissent des informations précieuses sur le potentiel des LLMs pour la détection de fraudes et mettent en lumière des domaines pour la recherche et le développement futurs.

## 2 Revue de la littérature

L'un des jeux de données les plus largement utilisés pour la détection de smishing est celui proposé par Almeida et al. (2013). Cet ensemble de données contient 5 574 messages texte, répartis en 4 827 messages légitimes et 747 messages frauduleux. Bien que ce jeu de données ait été influent pour faire avancer la recherche en matière de détection de smishing, il présente des limitations notables. Tout d'abord, le jeu de données contient un nombre relativement faible d'exemples de smishing, ce qui peut limiter la généralisabilité des modèles entraînés sur celui-ci. Deuxièmement, le jeu de données est exclusivement composé de messages texte en langue anglaise, ce qui limite son applicabilité aux régions non anglophones où la fraude par smishing est également répandue.

D’autres ensembles de données accessibles au public, tels que ceux proposés par Timko et Rahman (2024) et Chen et Kan (2012), se concentrent également principalement sur le contenu en anglais et les messages de smishing ou de spam en général, plutôt que de cibler le contexte spécifique de la fraude à l’argent mobile. Bien que ces ensembles de données aient contribué au développement de systèmes de détection du spam et de la fraude, ils ne traitent pas adéquatement les nuances linguistiques et contextuelles uniques de la fraude liée au MMT, en particulier dans les régions où l’anglais n’est pas la langue principale.

Pour combler l'écart linguistique, certains chercheurs ont proposé des jeux de données qui incluent d'autres langues non anglaises. Par exemple, Yadav et al. (2011), Ghourabi (2021) et Mambina et al. (2022) ont développé des jeux de données qui, outre l'anglais, incluent également respectivement le hindi, l'arabe et le swahili.

En général, tous les ensembles de données existants manquent souvent d’un focus spécifique sur la fraude à l’argent mobile, abordant plutôt des formes plus générales de spam SMS ou de smishing. Notre travail vise à combler ces lacunes en introduisant un nouvel ensemble de données axé sur les messages texte en langue portugaise, avec un accent particulier sur les tentatives de smishing ciblant les utilisateurs de MMT. Similaire à Mambina et al. (2022) ; Timko et Rahman (2024), ce jeu de données a été construit à l'aide d'approches communautaires, où nous avons collecté de manière participative à la fois des messages de smishing et des messages légitimes.

## 3 Collecte du jeu de données

Nous avons recueilli des données auprès des utilisateurs des services de MMT au Mozambique, un pays actuellement en pleine adoption de ces services. Le paysage MMT au Mozambique est dominé par plusieurs plateformes de premier plan, notamment M-PESA, E-Mola et mKesh, qui sont exploitées par les principaux fournisseurs de télécommunications du pays: Vodacom, Movitel et Tmcel, respectivement. Cependant, la croissance rapide de ces services a également conduit à une augmentation des activités frauduleuses ciblant les utilisateurs. Par exemple, Vodacom, l'opérateur de M-Pesa, a rapporté qu'environ 80 personnes sont victimes de transactions frauduleuses par mobile money quotidiennement au Mozambique. Cette tendance alarmante a souligné la nécessité d'étudier et de comprendre ces escroqueries. Pour y remédier, nous avons fait appel à la contribution des utilisateurs pour recueillir des messages frauduleux, y compris ceux de personnes déjà victimes de tels schémas.

La méthodologie de collecte des données comprenait les étapes suivantes:

Crowdsourcing de messages de smishing : Nous avons lancé une campagne invitant les gens à rejoindre un groupe WhatsApp dédié. Les participants ont été encouragés à partager les messages texte suspects ou frauduleux qu’ils avaient reçus, en particulier ceux provenant de sources inconnues qui semblaient cibler leurs comptes d’argent mobile. Des instructions claires étaient fournies pour guider les participants dans l'identification de ces messages, en insistant sur l'importance de ne partager que les textes qu'ils croyaient être des tentatives de les escroquer ou de leur causer un préjudice financier. Les participants pouvaient partager ces messages soit en soumettant des captures d'écran ou en transmettant le texte directement au groupe.

p02-01.png

Figure 1: Un échantillon d'un message texte de smishing.

Crowdsourcing des messages légitimes : De même, nous avons invité les participants à partager des messages qu’ils jugeaient légitimes. Nous les avons encouragés à soumettre des messages liés aux sujets MMT, ainsi que d'autres messages non frauduleux. Cela nous a aidés à construire un ensemble de données équilibré pour une analyse comparative.

Prétraitement des données : Nous avons prétraité les données recueillies en effectuant les étapes suivantes. Tout d'abord, toutes les captures d'écran des messages ont été transcrites au format texte brut. Ensuite, nous avons identifié et supprimé les messages en double. Enfin, tous les identifiants personnels au sein des messages légitimes ont été anonymisés pour garantir la confidentialité des utilisateurs.

L’ensemble de données final contient 552 cas de messages de smishing et 2 009 messages texte légitimes. La figure 2 illustre l'espace de plongement des deux catégories à l'aide du regroupement UMAP (Uniform Manifold Approximation and Projection for Dimension Reduction) (McInnes et coll., 2020), mettant en évidence leur distribution. De plus, le tableau 1 présente un échantillon de 8 points de données, qui présente des exemples de messages légitimes et de messages de smishing de notre ensemble de données.

p03-01.png

Figure 2: Regroupement UMAP, où les points bleus représentent des messages légitimes, tandis que les points rouges sont des messages de smishing

## 4 Analyse exploratoire des données

## 4.1 Tactiques de smishing

Pour approfondir notre analyse des tactiques utilisées par les escrocs, nous avons réalisé une analyse de contenu sur les messages de smishing collectés. Notre analyse a permis d'identifier plusieurs schémas récurrents et tactiques d'ingénierie sociale utilisées par les escrocs. Ces tactiques visent principalement à tromper les utilisateurs en les incitant à transférer des fonds monétaires directement ou par inadvertance, ce qui entraîne finalement une perte financière. Nous avons identifié les tactiques suivantes:

SMS en masse : Nous avons collecté un total de 692 messages textuels à partir de notre ensemble de données. Après prétraitement, nous avons identifié que 140 messages étaient des doublons. Il est intéressant de noter que la persistance des messages dupliqués a fourni des informations précieuses sur les stratégies opérationnelles des escrocs. Comme des messages identiques semblent être diffusés à un grand nombre de destinataires via plusieurs numéros de téléphone, cela suggère que les escrocs ciblent simultanément divers destinataires aléatoires, augmentant ainsi les chances qu'au moins certaines victimes tombent dans leur piège. De plus, nous avons observé que les escrocs utilisaient fréquemment différents comptes ou numéros de contact dans divers messages. Cette stratégie délibérée sert vraisemblablement de mécanisme pour éviter la détection et le suivi.

Prétendre qu’une transaction existante a été précédemment organisée : Les fraudeurs créent un piège psychologique selon lequel une transaction a été précédemment convenue en faisant vaguement référence à des interactions ou à des conversations antérieures, comme en témoignent des phrases ambiguës comme :

"aquele valor" ("ce montant d'argent").

Créer un sentiment d'urgence et de pression : Les escrocs tentent de provoquer de la panique ou de l'urgence, incitant leurs victimes à agir immédiatement. Les tactiques typiques utilisées par les escrocs manipulent les victimes pour les pousser à agir de manière rapide et souvent irrationnelle, notamment en utilisant les phrases suivantes :

"manda agora" ("envoyer maintenant");

« tem problema a minha conta M-pesa » (« mon compte M‑pesa a un problème »)

« meu telefone caiu em água » (« mon téléphone est tombé dans l'eau »)

"já podes mandar" ("tu peux l'envoyer maintenant").

Usurpation d'identité de personnes de confiance ou de contacts familiers : Les escrocs utilisent des techniques d'usurpation d'identité qui consistent à se faire passer pour des personnes de confiance telles que des membres de la famille ou des amis. Ils utilisent fréquemment un langage informel et des salutations familières telles que "amigo/a" ("ami"), "man", ou des salutations typiques telles que:

"oi," "boa tarde," "bom dia" (salutations informelles).

p04-01.png

Tableau 1 : Exemples de messages issus du jeu de données. Les numéros de téléphone utilisés pour recevoir des paiements frauduleux sont indiqués en bleu, les plateformes MMT exploitées par les escrocs sont marquées en rouge, et les noms sous lesquels les fraudeurs ont enregistré leurs comptes MMT sont mis en évidence en vert.

Usurper l’identité de noms communs : Les fraudeurs augmentent l’authenticité et la crédibilité des messages frauduleux en sélectionnant soigneusement des noms locaux communs. Les noms identifiés dans les messages comprennent :

Top 5 des prénoms fréquents: "Maria", "Luisa", "Alberto", "Ana".

Top 5 des noms de famille les plus fréquents: "João", "José", "Mário", "Joaquim", "Manuel"

Noms de famille mozambicains : « Siquice », « Chacuanda », « Nhampossa », « Páisse », « Mustafa », « Mapisse », « Nhalungo », « Cuamba », « Mutucua », « Machava », « Malangisse », etc.

De faux problèmes techniques ou d'urgence: De nombreux messages exploitent des scénarios impliquant des difficultés techniques fictives ou des urgences pour justifier l'utilisation d'un numéro de téléphone inconnu. Les exemples fréquents trouvés dans les messages sont:

"minha conta tem problema" ("mon compte a un problème"),

« meu número não tá receber dinheiro » (« mon numéro ne peut plus recevoir d'argent »),

« telefone desligado », « telefone caiu na água » (« le téléphone est éteint », « le téléphone est tombé dans l'eau »).

Politesse et fausse courtoisie : Les escrocs intègrent stratégiquement des expressions polies et courtoises dans leurs messages, abaissant la garde des victimes et diminuant leur suspicion. Les exemples comprennent des phrases telles que:

"desculpe pelo incómodo" ("désolé pour le désagrément"),

"por favor" ("s'il vous plaît"),

"bom dia", "boa tarde" ("bonjour", "bon après-midi").

Petites erreurs, microtexte et erreurs typographiques : Enfin, des erreurs typographiques délibérées ou du microtexte ont été fréquemment observés dans les messages de smishing, leur donnant l'apparence de textes informels authentiques. Nous avons remarqué de nombreuses erreurs intentionnellement occasionnelles ou une grammaire informelle, donnant ainsi aux messages une apparence naturelle et précipitée. Les escrocs peuvent également utiliser ces erreurs pour éviter les systèmes de filtrage automatique ou de détection de spam. Les exemples incluent des abréviations, des majuscules inappropriées, une orthographe simplifiée ou des phrases grammaticalement incohérentes, rendant les messages réalistes et spontanés, et réduisant le scepticisme.

## 4.2 Plateformes de mobile money utilisées par les escrocs

Notre analyse a révélé que les escrocs exploitent fréquemment diverses plateformes de transfert d'argent mobile (MMT) pour recevoir des fonds illicites. Parmi les plates-formes les plus couramment utilisées sont M-Pesa, E-mola et Ponto-24. Nous avons observé une forte préférence pour l'utilisation de M-Pesa. Cette préférence peut être attribuée au statut de M-Pesa en tant que l'une des plateformes MMT les plus anciennes et les plus importantes du marché, avec une large base d'utilisateurs et des volumes de transactions élevés. Cependant, cette tendance met également en lumière une vulnérabilité critique au sein de ces plateformes, car elles semblent être susceptibles d'être exploitées par des criminels pour ce type d'activité illicite. Le manque de mécanismes robustes pour suivre et signaler les transactions suspectes sur ces plates-formes exacerbe encore le problème.

De plus, notre analyse a révélé que les numéros de téléphone utilisés pour recevoir des fonds frauduleux sont généralement uniques et ne sont pas réutilisés dans différents messages de smishing (voir la figure 3). Cela suggère que les escrocs utilisent une stratégie « à usage unique » pour ces numéros, probablement pour éviter d'être détectés et pour compliquer les efforts visant à retracer les transactions. Fait intéressant, nous avons identifié un schéma récurrent dans les numéros de téléphone utilisés par ces criminels. Plus précisément, les numéros comportaient souvent des préfixes consécutifs (voir la figure 4), ce qui indique que les attaquants peuvent avoir accès à une séquence de cartes SIM achetées en vrac. Ce schéma implique un niveau d'organisation et de débrouillardise parmi les escrocs, car ils semblent acquérir et déployer systématiquement plusieurs cartes SIM pour faciliter leurs combines.

p05-01.png

Figure 3 : Fréquence des numéros de téléphone dans les messages de smishing

p05-02.png

Figure 4 : Quatre chiffres de préfixe les plus fréquents

## 5 Expériences et résultats

Cette section décrit notre configuration expérimentale, présente les résultats de l'évaluation comparative de divers LLM pour la détection du smishing et discute des implications de ces résultats dans le contexte de la détection de la fraude par transfert d'argent mobile. Plus spécifiquement, nous explorons les capacités d'apprentissage en contexte de plusieurs LLM en utilisant divers scénarios d'amorçage few-shot.

## 5.1 Configuration expérimentale

En utilisant notre ensemble de données nouvellement construit, nous avons mené des expériences pour évaluer l'efficacité des LLM de pointe dans la détection des messages de smishing. Les modèles sélectionnés pour notre évaluation comprenaient Dolly-v2-12B (Conover et al., 2023), un modèle conversationnel open-source développé par Databricks ; Mistral-Small-24B (Jiang et al., 2024), développé par Mistral AI ; Qwen2.5-14B, un modèle de langage multilingue introduit par Alibaba (Yang et al., 2024) ; et EuroLLM-9B, un LLM spécialement optimisé pour les tâches de langage européen multilingue (Martins et al., 2025).

Chaque modèle a été évalué à l'aide d'une approche d'apprentissage dans le contexte, dans laquelle des messages soigneusement conçus comportaient des exemples équilibrés de messages légitimes et de messages smishing. En outre, la performance du modèle a été évaluée sous plusieurs scénarios d'apprentissage, y compris les paramètres 0-shot et few-shot. Pour assurer la cohérence et la reproductibilité, tous les modèles ont reçu une invite normalisée (voir la figure 5 et la figure 7), décrivant la tâche et fournissant des exemples étiquetés « Légitime » ou « Smishing ».

p05-03.png

Figure 5 : Exemple du template de prompt few-shot

Nous avons mesuré la performance de chaque modèle en utilisant des métriques d'évaluation couramment adoptées dans les tâches de classification binaire, y compris le score F1 pour chaque classe (Smishing et Légitime), et la moyenne Macro-F1 entre les classes pour tenir compte des éventuels déséquilibres dans la distribution des classes.

Toutes les expériences ont été exécutées sur 4 cartes graphiques NVIDIA A10.

## 5.2 Résultats expérimentaux

Les résultats de nos expériences sont présentés dans le tableau 2. Qwen2.5-14B a notamment obtenu la performance globale la plus élevée parmi les modèles évalués, avec des scores F1 constamment supérieurs dans la plupart des scénarios, atteignant un score F1 macro de 0,79 dans le paramètre d'apprentissage à 16 exemples. Mistral-Small-24B et EuroLLM-9B ont également montré des améliorations à mesure que le nombre d'exemples few-shot augmentait, bien que leur performance absolue soit restée quelque peu inférieure à celle de Qwen2.5-14B dans les scénarios testés.

p06-01.png

Tableau 2 : Performance des modèles dans différents paramètres de few-shot avec des invites en portugais et en anglais, les valeurs les plus élevées étant indiquées en gras.

Les résultats expérimentaux montrent de manière cohérente que l'ajout d'exemples spécifiques à la tâche améliore les performances de détection du modèle. À mesure que le nombre d'exemples few-shot augmentait de 0-shot à 16-shot, la plupart des modèles ont amélioré leurs performances de classification (voir Figure 6), soulignant le rôle crucial que l'apprentissage en contexte approprié peut jouer lors de l'application de LLMs généralistes à des tâches spécialisées.

Néanmoins, il a été observé que les modèles obtenaient des performances plus élevées dans la classification des messages légitimes par rapport aux messages de smishing. Cette différence met en évidence une difficulté continue à utiliser des LLM à usage général pour détecter le smishing. Les performances plus faibles des modèles sur les messages de smishing indiquent qu'ils peuvent avoir du mal à saisir les indices subtils, les microtextes ou l'orthographe qui caractérisent souvent les messages de smishing. Cette découverte ouvre la porte à davantage d'exploration et de raffinement, peut-être grâce à des ajustements ciblés et à la collecte de plus d'exemples.

Anglais versus portugais : comme le montre le tableau 6, les LLM ont généralement obtenu de meilleurs résultats lorsqu'ils étaient invités en anglais, ce qui est attendu étant donné leurs données d'entraînement majoritairement en anglais. Néanmoins, certains modèles, tels que Qwen2.5 et Mistral, ont obtenu des résultats en portugais dont la qualité rivalise avec ceux en anglais, reflétant les capacités multilingues croissantes des LLM modernes. Les prompts en anglais ont également conduit à des améliorations plus stables et cohérentes à mesure que le nombre d'exemples augmentait. En revanche, les prompts en portugais ont entraîné une baisse des performances pour des modèles comme Dolly, qui ont présenté des fluctuations notables à mesure que le nombre d'exemples en portugais augmentait. Ce contraste met en évidence l'alignement plus fort de Dolly avec les entrées en anglais.

## 6 Conclusion

Dans notre étude, nous abordons une lacune de recherche existante dans la lutte contre les attaques de smishing visant les utilisateurs de plateformes de transfert d'argent mobile, spécifiquement dans un contexte non anglophone. À cette fin, nous avons introduit un jeu de données public, spécifique au domaine, crowdsourcé et en langue portugaise, conçu explicitement pour la tâche de détection et de compréhension des messages de smishing ciblant les utilisateurs d'argent mobile. Notre analyse exploratoire des données a révélé des tactiques et stratégies critiques employées par les attaquants, offrant des informations précieuses qui pourraient faciliter l'amélioration des campagnes de sensibilisation des utilisateurs et des outils de sécurité.

p07-01.png

Figure 6 : Scores F1 Macro pour différents modèles à travers les paramètres few-shot

Enfin, nos expériences complètes ont fourni des bancs d'essai essentiels évaluant la performance des grands modèles de langage via une approche d'apprentissage en contexte sur cette tâche de domaine spécifique. Nos résultats ont montré que des modèles tels que le multilingue Qwen2.5-14B ont démontré de fortes performances, en particulier lorsque plus d'exemples contextuels étaient fournis dans les scénarios de requête.

Nos recherches soulignent clairement le potentiel des grands modèles de langage pour détecter les fraudes de transfert d'argent mobile en utilisant des stratégies de sollicitation soigneusement orientées vers des tâches spécifiques. Cependant, la vulnérabilité persistante de ces plateformes souligne un besoin critique de poursuivre l'entraînement, l'ajustement fin de modèles spécifiques au domaine et l'amélioration des capacités générales de l'IA linguistique afin d'atteindre une plus grande sensibilité aux nuances linguistiques des textes liés aux fraudes.

## Limites

Malgré les résultats prometteurs de cette étude, plusieurs limites et contraintes critiques doivent être reconnues:

Ressources computationnelles limitées : La limitation la plus significative était la capacité de calcul contrainte disponible via notre matériel (4 GPU NVIDIA A10), ce qui nous a empêchés d'expérimenter avec des LLMs plus grands et de pointe tels que Llama-3.3-70B, Deepseek-R1-70B ou Falcon. L'inclusion de modèles plus grands peut donner des performances plus élevées, mais vérifier cette hypothèse nécessiterait des ressources informatiques substantiellement plus importantes que celles dont nous disposons.

Absence de dimension temporelle : notre ensemble de données représente des messages de smishing collectés au cours d'une période de temps spécifique et dans le contexte de la Mozambique. Ainsi, seules les caractéristiques statiques de instantané de fraudes, qui évoluent en continu, sont capturées. Des études supplémentaires devraient capturer des échantillons longitudinaux pour suivre les approches de fraude évolutives et maintenir une détection efficace.

## Remerciements

Ce travail a été soutenu financièrement par UID/00027 - Artificial Intelligence and Computer Science Laboratory (LIACC), financé par la Fundação para a Ciência e a Tecnologia (FCT), I.P./MCTES à travers des fonds nationaux. Felermino Ali est soutenu par une bourse de doctorat (avec la référence SFRH/BD/151435/2021), financée par la FCT, ainsi que soutenu par les projets Base (UIDB/00022/2020) et Programmatique (UIDP/00022/2020) du Centre de Linguistique de l'Université de Porto.

Les auteurs remercient tous ceux qui ont contribué à la construction de l'ensemble de données. Remerciements particuliers à Ekoko Clesh, Ednilson Sarmento, Clinton Uachave, Noémia Viegas, et à tous nos collègues et étudiants de l'Université Lurio, qui ont activement mené la collecte des données.

## Références

Tiago Almeida, José María Hidalgo, and Tiago Silva. 2013. Towards SMS spam filtering: Results under a new dataset.

Caner Balim and Efnan Sora Gunal. 2019. Automatic detection of smishing attacks by machine learning methods. In 2019 1st International Informatics and Software Engineering Conference (UBMYK), pages 1–3.

Tao Chen and Min-Yen Kan. 2012. Creating a live, public short message service corpus: the nus sms corpus. Language Resources and Evaluation.

Mike Conover, Matt Hayes, Ankit Mathur, Jianwei Xie, Jun Wan, Sam Shah, Ali Ghodsi, Patrick Wendell, Matei Zaharia, and Reynold Xin. 2023. Free dolly: Introducing the world's first truly open instruction-tuned llm.

Dea Delvia Arifin, Shaufiah, and Moch. Arif Bijaksana. 2016. Enhancing spam detection on mobile phone short message service (sms) performance using fpgrowth and naive bayes classifier. In 2016 IEEE Asia Pacific Conference on Wireless and Mobile (AP-WiMob), pages 80–84.

Abdallah Ghourabi. 2021. Sm-detector: A security model based on bert to detect smishing messages in mobile environments. Concurrency and Computation: Practice and Experience, 33(24):e6452.

Abdallah Ghourabi, Mahmood A. Mahmood, and Qusay M. Alzubi. 2020. A hybrid cnn-lstm model for sms spam detection in arabic and english messages. Future Internet, 12(9).

GSMA. 2024a. Mobile money fraud typologies and mitigation strategies. Technical report, GSMA.

GSMA. 2024b. The state of the industry report on mobile money 2024. Technical report, GSMA.

INTERPOL. 2020. Mobile money and organized crime in africa. Technical report, INTERPOL.

Ankit Kumar Jain and B. B. Gupta. 2019. Feature based approach for detection of smishing messages in the mobile environment. J. Inf. Technol. Res., 12(2):17–35.

Ankit Kumar Jain and B.B. Gupta. 2018. Rule-based framework for detection of smishing messages in mobile environment. Procedia Computer Science, 125:617–623. The 6th International Conference on Smart Computing and Communications.

Ankit Kumar Jain, Sumit Kumar Yadav, and Neelam Choudhary. 2020. A novel approach to detect spam and smishing sms using machine learning techniques. Int. J. E-Services Mob. Appl., 12(1):21–38.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, et al. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Iddi S. Mambina, Jema D. Ndibwile, and Kisangiri F. Michael. 2022. Classifying swahili smishing attacks for mobile money users: A machine-learning approach. IEEE Access, 10:83061–83074.

Pedro Henrique Martins, Patrick Fernandes, João Alves, Nuno M. Guerreiro, Ricardo Rei, Duarte M. Alves, José Pombal, Amin Farajian, Manuel Faysse, Mateusz Klimaszewski, Pierre Colombo, Barry Haddow, José G.C. de Souza, Alexandra Birch, and André F.T. Martins. 2025. Eurollm: Multilingual language models for europe. Procedia Computer Science, 255:53–62. Proceedings of the Second EuroHPC user day.

Leland McInnes, John Healy, and James Melville. 2020. Umap: Uniform manifold approximation and projection for dimension reduction. Preprint, arXiv:1802.03426.

Sandhya Mishra and Devpriya Soni. 2020. Smishing detector: A security model to detect smishing through sms content analysis and url behavior analysis. Future Gener. Comput. Syst., 108:803–815.

Sandhya Mishra and Devpriya Soni. 2021. Dsmishsmsa system to detect smishing sms. Neural computing & applications, 108:1–18.

Pradeep Kumar Roy, Jyoti Prakash Singh, and Snehasish Banerjee. 2020. Deep learning to filter sms spam. Future Generation Computer Systems, 102:524–533.

Gunikhan Sonowal and K S Kuppusamy. 2018. SmiDCA: An Anti-Smishing Model with Machine Learning Approach. The Computer Journal, 61(8):1143–1157.

Daniel Timko and Muhammad Lutfor Rahman. 2024. Smishing dataset i: Phishing sms dataset from smishtank.com. In Proceedings of the Fourteenth ACM Conference on Data and Application Security and Privacy, CODASPY '24, page 289–294, New York, NY, USA. Association for Computing Machinery.

Kuldeep Yadav, Ponnurangam Kumaraguru, Atul Goyal, Ashish Gupta, and Vinayak Naik. 2011. Smsassassin: Crowdsourcing driven mobile-based system for sms spam filtering. In Proceedings of the 12th Workshop on Mobile Computing Systems and Applications, HotMobile '11, page 1–6, New York, NY, USA. Association for Computing Machinery.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, et al. 2024. Qwen2. 5 technical report. arXiv preprint arXiv:2412.15115.

## Un invite en portugais

p09-01.png

Figure 7 : Modèle de prompt en portugais
