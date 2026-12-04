> Machine translation (fr) of "Geo-Semantic Analysis of Medical Research Trends in Nigeria" by Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim, David Akanji, https://openreview.net/forum?id=8hlUTqwLfp, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ANALYSE GÉO-SEMANTIQUE DES TENDANCES DE LA RECHERCHE MÉDICALE AU NIGERIA

Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim, David Akanji

**Affiliations**  
Ahmad Ibrahim Ismail, Anthony Soronnadi, Olubayo Adekanbi, Bashirudeen Ibrahim  
& David Akanji  
Data Science Nigeria (DSN),  
Lagos, Nigeria.  


## RÉSUMÉ

Dans le contexte d'un paysage sanitaire mondial en rapide évolution, cette étude vise à éclairer les points focaux et les complexités régionales de la recherche médicale au Nigeria. Elle répond au besoin critique d'aligner la recherche médicale avec les politiques de santé, en répondant aux exigences dynamiques de santé de la population diversifiée du Nigeria. Utilisant une approche géo-sémantique, la recherche fusionne l'analyse géospatiale avec les capacités avancées du traitement du langage naturel. Cette méthodologie a été appliquée pour analyser et interpréter visuellement les tendances thématiques et géographiques de la recherche médicale nigériane à partir d'articles de la base de données PubMed. L'étude a révélé des focalisations régionales distinctes et des réseaux de collaboration dans la recherche médicale, soulignant l'importance d'aligner les efforts de recherche avec les défis de santé prévalents. L'étude a révélé que les défis émergents tels que la COVID-19 et les études épidémiologiques recevaient une attention optimale, tandis que les problèmes de santé courants tels que l'assurance maladie et les maladies tropicales négligées suscitaient le moins d'intérêt de la part de la recherche. Ces résultats fournissent un modèle pour améliorer l'efficacité de la recherche médicale et de la politique de santé au Nigeria, offrant des informations importantes pour la planification stratégique et l'allocation des ressources dans le secteur de la santé. De plus, cette approche novatrice démontre la faisabilité et la valeur de l’intégration du TALN et de l’analyse géospatiale dans la recherche médicale. Il ouvre de nouvelles voies aux pays à revenu faible et intermédiaire pour obtenir des informations et améliorer leurs stratégies de planification des soins de santé en tirant parti des données provenant de sources non structurées.

## 1 INTRODUCTION

Le besoin accru de solutions de santé, couplé aux avancées technologiques, a propulsé une expansion de la recherche médicale de nos jours, menant à la création d'un vaste dépôt de connaissances scientifiques (Harrison & Sidey-Gibbons, 2021). Cela a présenté des opportunités pour les chercheurs et les innovateurs d'exploiter ces dépôts pour diverses utilisations, ainsi que certains défis pour les chercheurs cherchant à comprendre ce paysage en rapide évolution, par exemple, le manque de représentation pour certaines œuvres publiées localement. Cette étude entreprend une exploration innovante du focus de la recherche dans le paysage médical nigérian, où des défis socio-économiques et sanitaires uniques façonnent souvent la dynamique de la recherche médicale.

L'étude réunit un mélange unique de moissonnage de données traditionnel, de géo-sémantique et du domaine croissant du traitement automatique des langues (TAL) pour explorer la base de données massive de PubMed Central afin d'extraire, d'analyser et de comprendre la distribution géographique et la concentration thématique de la recherche médicale au Nigeria. La sémantique géospatiale (Géo-sémantique) est un domaine qui se concentre sur la représentation des entités géographiques dans les utilisations cognitives et numériques. Il vise à améliorer la conception et l’interopérabilité des systèmes d’information géographique (SIG) et à faciliter l’interaction des utilisateurs dans le traitement des grandes géodonnées et des textes non structurés grâce à des méthodes avancées telles que le traitement du langage naturel (Hu, 2018). La conversion de données non structurées (par exemple, des articles de recherche) en informations géospatiales structurées implique la reconnaissance de toponymes à l'aide de la reconnaissance d'entités nommées (NER) et la résolution de toponymes à l'aide d'outils de géocodage. Ce processus produit l'identification géospatiale (longitudes et latitudes) des lieux extraits, que cette étude a utilisés pour explorer le focus de la recherche médicale au Nigeria.

## 2 TRAVAUX CONNEXES

De nombreuses recherches ont utilisé différentes techniques de TALN et d'analyse géospatiale pour évaluer et extraire des informations de données non structurées ouvertement disponibles. Une analyse bibliométrique du TALN dans la recherche médicale a rapporté un taux de croissance annuel de 18,3 pour cent pour l'utilisation des techniques de TALN dans la recherche médicale entre 2007 et 2016 (Chen et al., 2018). Cela souligne les possibilités significatives offertes par les méthodes et les applications NLP pour le traitement des informations médicales. Une étude a utilisé des techniques de TALN pour effectuer une analyse de sentiment basée sur un lexique de médicaments sélectionnés à partir de données collectées sur des sites de critique pharmaceutique (Harrison & Sidey-Gibbons, 2021). Bien que la recherche n'utilise pas d'informations géospatiales, elle a présenté une analyse complète de données médicales non structurées à l'aide du TALN. Les chercheurs ont exploité Bidirectional Encoder Representations from Transformers (BERT), un modèle de TAL bien connu, et une analyse de contenu qualitative ainsi qu'une modélisation géospatiale de séries temporelles aux États-Unis (US) pour analyser les sentiments publics sur les médias sociaux concernant la vaccination contre la COVID-19 et leur schéma géographique (Ye et al., 2023). L'étude a rapporté comment les opinions concernant la vaccination contre la COVID-19 ont changé au fil du temps dans différents lieux et a démontré le potentiel d'un pipeline d'analyse incorporant des modèles activés par le TALN, des séries temporelles et une analyse géographique pour permettre des analyses en temps réel, à grande échelle et fiables qui pourraient répondre aux préoccupations de santé publique et fournir des bases pour des politiques et des stratégies de communication en matière de santé fondées sur des données.

Ce travail vise à s'appuyer sur ceux-ci pour fournir un large aperçu géographique de la recherche médicale au Nigeria en utilisant des articles de recherche en libre accès pour fournir une nouvelle perspective sur l'état actuel et les orientations futures de la recherche médicale au Nigeria. Il vise à permettre une stratégie et une élaboration de politiques de santé plus ciblées et efficaces dans une nation diversifiée comme le Nigeria.

## 3 MÉTHODOLOGIE DE RECHERCHE

L'étude a combiné le traitement automatique des langues (TAL) et l'analyse exploratoire de données géospatiales pour étudier l'orientation de la recherche médicale à partir d'articles de recherche originaux avec des balises de libre accès sur PubMed Central.

## 3.1 ACQUISITION DES DONNÉES

PubMed Central est une archive de littérature biomédicale et de sciences de la vie en texte intégral. Il s'agit de l'un des plus grands dépôts de recherche numériques au monde, géré par le National Center for Biotechnology Information (NCBI). La fonction de recherche avancée du site web a été utilisée pour trouver des articles mentionnant "Nigeria" et filtrés de janvier 2022 à novembre 2023. Cette période a été choisie en raison des ressources et du temps limités, car le nombre de fichiers à télécharger augmente de façon exponentielle chaque année. Les résultats du filtre ont été enregistrés au format PubMed, qui pouvait être interrogé pour toutes les informations sur un article, à l'exception du texte intégral. Le module 'biopython' a été utilisé pour interroger le fichier téléchargé pour extraire les PMID, PMCID, titre et résumé des articles qui ont été sauvegardés dans un cadre de données à l'aide du module 'pandas'. Le PMCID a ensuite été utilisé pour collecter chaque article au format PDF. La bibliothèque 'PyPDF2' de Python a été utilisée pour extraire le texte intégral de tous les PDF des articles téléchargés dans des documents texte séparés identifiés par leur PMCID.

## 3.2 PRÉPARATION DES DONNÉES

Pour extraire le lieu de recherche, la méthodologie de recherche a été interrogée pour la mention des lieux dans la section méthodologie de chaque article. Cette méthode a efficacement filtré d'autres types d'articles de recherche comme les commentaires, les lettres aux éditeurs, les rapports de conférence, etc. (qui ne contiendraient généralement pas de section "Méthodologie"), tout en excluant également les lieux mentionnés dans les introductions et les revues de littérature.

Reconnaissance d'entités nommées et recherche d'information : « WikiNEuRal », un nouveau modèle de NER qui a exploité l'architecture de BERT multilingue pour distinguer les entités nommées des concepts, valider les annotations et découvrir des annotations, a été utilisé pour extraire les lieux des méthodologies de recherche (Tedeschi et al., 2021).

Les emplacements extraits ont été ajoutés au jeu de données contenant des informations sur les articles. Les étiquettes ont été créées et attribuées manuellement par l'équipe de recherche pour capturer les domaines médicaux ou les axes de recherche des travaux de recherche afin d'obtenir les axes de recherche. Ces étiquettes sont expliquées dans le tableau 1 ci-dessous:

Tableau 1 : Définition des catégories de recherche.

p03-01.png

p04-01.png

Figure 1 : Diagramme de la recherche

## Geoparsing : Cela implique deux étapes :

1. Reconnaissance des toponymes : Après avoir extrait les lieux à l'aide du modèle NER, un ensemble de données contenant les États, les capitales et les principales villes du pays a également été utilisé pour les filtrer. Cette étape était nécessaire pour garantir que l'accent soit maintenu sur le 'Nigeria' et que tous les lieux non pertinents soient supprimés.

2. Résolution des toponymes : Le module Python 'geocoder' a été utilisé pour géocoder les emplacements identifiés. Cela a permis de résoudre la quasi-totalité des villes et localités du pays dans le jeu de données. Les autres ont été effectués manuellement avec plus de contextes de localisation en utilisant le site Web google maps.

## 3.3 ANALYSE EXPLORATOIRE DES DONNÉES

Le jeu de données final utilisé pour l'analyse contenait l'emplacement mentionné dans les méthodologies de recherche, leurs données géospatiales (longitude et latitude), et le focus de la recherche (étiquettes). Les bibliothèques python populaires, geopandas et matplotlib, ont été utilisées pour réaliser l'analyse exploratoire des données (EDA), et folium a été utilisé pour les visualisations géospatiales.

## 4 RÉSULTATS ET DISCUSSION

L'analyse exploratoire des données (EDA) des articles de recherche médicale filtrés de PubMed Central en se concentrant sur les articles de recherche originaux nigérians a révélé des tendances dans l'orientation de la recherche et la répartition géographique de la recherche. Le jeu de données comptait 1502 entrées issues de 1000 articles de recherche détaillant la concentration de la recherche, le lieu et les coordonnées géographiques correspondantes.

## 4.1 DISTRIBUTION DES OBJECTIFS DE RECHERCHE

L'analyse de la thématique de recherche a révélé qu'une grande variété de sujets de recherche médicale étaient étudiés au Nigeria. Les 17 étiquettes uniques utilisées pour identifier les domaines de recherche avaient des degrés variés d'activité de recherche. La distribution de ces thématiques donne une indication claire des intérêts de recherche médicale prédominants dans le pays, mettant en évidence des zones de concentrations tant élevées que faibles. La recherche épidémiologique est la plus courante, suivie de près par la recherche RMNCHN; ces études sont typiques des pays à revenu faible et intermédiaire; cela est montré dans la figure 2 ci-dessous:

p05-01.png

Figure 2 : Distribution des axes de recherche

p05-02.png

Figure 3 : Carte de la répartition de la recherche

## 4.2 DISTRIBUTION GÉOGRAPHIQUE DE LA RECHERCHE

L'analyse a révélé la distribution spatiale des recherches originales au Nigeria entre janvier 2022 et novembre 2023. Lagos state et Oyo state se distinguent comme les principaux foyers de recherche du pays. Ceux-ci sont suivis par le Territoire de la Capitale Fédérale, Enugu, Anambra, Kano et Kaduna. Cela peut ne pas surprendre, car ce sont parmi les États les plus peuplés du pays et abritent certaines des institutions de recherche médicale les plus prestigieuses du pays, comme l'Université de l'État de Lagos et l'Université d'Ibadan (ainsi que les hôpitaux universitaires). La distribution inégale suggère également un alignement des activités de recherche avec des défis de santé régionaux spécifiques et la présence d'institutions de recherche établies. La figure 3 ci-dessous montre la répartition des articles de recherche dans les études par État.

L'analyse a mis en évidence un large éventail de sujets de recherche médicale avec différents degrés de concentration, reflétant les priorités actuelles du pays en matière de santé et les intérêts de recherche. Les domaines de recherche moins ciblés, comme l'imagerie médicale, la formation médicale, les maladies chroniques et les MTN, offrent des possibilités d'exploration. On a constaté que les maladies chroniques étaient principalement étudiées en tant que maladies concomitantes, ce qui a mené à leur catégorisation sous d'autres étiquettes, par exemple, « Caractéristiques cliniques et modes de traitement des femmes enceintes atteintes d'hypertension dans les soins primaires dans le Territoire de la capitale fédérale du Nigéria : résultats transversaux du programme de traitement de l'hypertension au Nigéria » a été catégorisé sous RMNCHN, car la population étudiée était des femmes enceintes; et « Facteurs influençant l'intégration de stratégies de renforcement des tâches fondées sur des données probantes pour le contrôle de l'hypertension dans les cliniques du VIH au Nigéria » était sous l'étiquette VIH / SIDA. Un autre facteur critique qui pourrait contribuer à une apparente moindre focalisation sur certaines zones de recherche, comme l'imagerie médicale, la santé professionnelle et la recherche sur la formation médicale, est que certaines d'entre elles sont publiées dans des revues locales qui ne sont pas "sélectionnées comme revue MEDLINE ou déposées dans le PMC" (Huh, 2016). Cette absence d'inclusion dans les bases de données mondiales importantes peut entraîner une sous-représentation dans les revues et analyses de la littérature internationale. Ce phénomène n'est pas unique au Nigeria ; c'est un défi auquel sont confrontés de nombreux pays où les revues locales, bien que potentiellement de haute qualité et pertinentes, ne répondent pas aux critères (comme le facteur d'impact, la norme de révision par les pairs, la régularité de la publication, etc.) pour une inclusion dans les principales bases de données internationales. En conséquence, les recherches précieuses menées dans des domaines et des régions spécifiques restent moins visibles sur la scène mondiale (Ofori-Adjei et al., 2006).

p06-01.png

Figure 4 : Cartes de recherche sur le COVID-19 et le VIH/SIDA

La décision de ne pas se concentrer sur la date de publication des articles de recherche dans la période de 23 mois (janvier 2022 à novembre 2023) de cette étude prend en compte les complexités inhérentes au processus de publication scientifique. Ce processus est souvent long et complexe, englobant diverses étapes allant de la conception théorique initiale de la recherche à sa préparation finale en vue de sa publication. Des défis tels que les rejets par les revues et les révisions peuvent considérablement prolonger le délai de parution des recherches dans les journaux scientifiques. Par conséquent, insister sur la date de publication pourrait fausser la représentation réelle du temps et des efforts investis dans le développement de la recherche. Cette considération est cruciale pour comprendre et interpréter avec précision les tendances et les axes de recherche dans le corpus sélectionné.

Quelques axes de recherche importants sont discutés ci-dessous :

## 4.3 COVID-19 ET VIH/SIDA

En raison de la nature de ces maladies, chacune a été classée dans une catégorie distincte. Toutes les recherches axées sur l'épidémiologie de ces maladies et leur impact, y compris les études portant sur ces maladies en tant que maladies concomitantes, ont été classées sous leurs étiquettes. Cela a conduit à ce qu'elles se démarquent comme le troisième et le cinquième centre d'intérêt de recherche les plus fréquents dans cette étude. La pandémie mondiale de COVID-19 a profondément impacté la santé publique, la recherche et les politiques dans le monde entier, et le Nigeria n'a pas fait exception. Les études se sont principalement concentrées sur l'épidémiologie, l'évaluation de l'impact et les stratégies de gestion. La diffusion géographique de la recherche sur la COVID-19 a été étendue, reflétant l'impact national de la pandémie. Il y a une forte concentration de recherches sur la COVID-19 dans les centres urbains comme Lagos et Abuja, probablement en raison de la densité de population plus élevée, ce qui a conduit à un nombre plus important de cas et, par conséquent, à un besoin accru de recherches dans ces zones. Plusieurs études se sont concentrées sur la résilience et la réactivité du système de santé nigérian ainsi que sur l'impact socio-économique de la pandémie.

Le VIH/sida est un défi de santé publique de longue date avec une couverture de recherche étendue. La répartition des recherches sur le VIH/sida variait selon les différentes régions, avec des études axées sur la prévention et le traitement ainsi que sur les comorbidités et les maladies concomitantes. La recherche sur le VIH/sida au Nigeria a présenté une variabilité régionale, avec une attention accrue portée aux zones comme Akwa Ibom et le FCT, connues pour leurs taux de prévalence du VIH plus élevés. Cette concentration géographique des études s'aligne sur les stratégies de prévention, les régimes de traitement antirétroviral et les initiatives d'éducation sanitaire à la communauté (Awofala & Ogundele, 2018). L'exploration du VIH en tant que facteur de comorbidité, en particulier dans le contexte de maladies prévalentes telles que la tuberculose et certaines maladies chroniques, a souligné les défis de santé multifacettes auxquels sont confrontées les personnes vivant avec le VIH/sida, pointant vers la nécessité d'une approche globale à la fois dans le traitement et la prévention.

## 4.4 ASSURANCES SANITAIRES

L'assurance maladie est essentielle pour parvenir à une couverture sanitaire universelle. Au Nigéria, le National Health Insurance Scheme (NHIS) a été chargé de ce mandat lors de sa création en 1999. Malgré cela et bien d'autres efforts récents, l'assurance santé et, par extension, la couverture sanitaire universelle au Nigeria restent un rêve pour les Nigérians, où la plupart des 95 pour cent de la population non couverts par le NHIS dépendent du paiement direct pour leurs besoins de santé (Oxford Business Group, 2023). Plusieurs obstacles ont entravé les progrès souhaités, notamment les attitudes culturelles, la mauvaise prestation des services de santé, la méfiance envers les services publics, l'exclusion des centres de santé primaires de la couverture du NHIS, et l'exclusion programmatique des populations rurales et éloignées. Cela a conduit à une faible adoption de l'assurance santé, en particulier parmi les habitants des zones rurales et les travailleurs du secteur informel (Mariam, 2022). Le secteur de l'assurance maladie privée, qui s'adresse à une partie limitée de la population, a continué de croître. Cela ne veut pas dire que le secteur privé n'est pas aussi aux prises avec ses propres défis, notamment les primes d'assurance élevées, l'inflation médicale et les politiques de santé complexes (Mariam, 2022). Avec l'écart important dans la compréhension et la résolution des complexités de l'assurance maladie au Nigeria, le statut sous-étudié de l'assurance maladie au Nigeria identifié par cette recherche souligne la nécessité d'études plus ciblées pour soutenir l'élaboration et la mise en œuvre des politiques et atteindre la couverture sanitaire universelle au Nigeria.

## 4.5 MALADIES TROPICALES NÉGLIGÉES

Les MTN représentent des risques sanitaires importants pour les populations défavorisées au Nigeria. Bien que le pays ait enregistré des progrès historiques grâce à la recherche et aux collaborations de l'Institut nigérian de recherche médicale (NIMR), les organisations internationales continuent d'appeler à une plus grande attention des parties prenantes sur les défis qui empêchent le pays de respecter les recommandations de l'Organisation mondiale de la santé (OMS) pour certaines affections comme la schistosomiase, le trachome et les helminthes transmis par le sol (The Conversation — Gavi VaccinesWork, 2023). Ces résultats ont également souligné la nécessité de recherches plus ciblées qui pourraient grandement aider à comprendre et surmonter les défis rencontrés dans la réalisation des recommandations de l'OMS concernant les MNT. Cela pourrait également fournir des renseignements sur des stratégies plus efficaces de contrôle et d’élimination, sur les obstacles à surmonter et sur la sensibilisation à ces maladies.

## 5 CONCLUSION

Cette recherche a mené une analyse des recherches médicales nigérianes entre janvier 2022 et novembre 2023. L'étude a révélé un paysage riche en diversité mais marqué par des disparités. Les domaines clés COVID-19, VIH/sida et RMNCHN ont reçu une attention importante, reflétant les priorités mondiales et nationales. Les études épidémiologiques ont été les plus populaires, ce qui est assez typique du Nigeria en tant que pays en développement dans la région tropicale du globe. Les zones sous-représentées, y compris l'assurance maladie et les MTN, sont à l'extrémité du spectre. Ceux-ci sont particulièrement pertinents compte tenu des complexités du paysage de l'assurance maladie au Nigeria et des luttes continues contre les MTN. Les défis dans ces domaines, tels que la faible couverture, les croyances culturelles défavorables, les faibles dépenses gouvernementales en santé, etc., soulignent la nécessité d'une recherche plus ciblée. Cette recherche souligne ainsi l'importance d'aligner la recherche médicale sur les défis de santé actuels et émergents, les chercheurs devant équilibrer la réponse aux crises sanitaires immédiates comme la COVID-19 avec l'attention nécessaire aux problèmes systémiques comme l'assurance maladie et les MTN. Cette recherche reconnaît également la nécessité d'ajouter à des dépôts internationaux davantage d'œuvres publiées dans des revues locales non référencées dans PubMed. Des domaines apparemment sous-recherchés comme la formation médicale et la recherche en imagerie médicale peuvent être victimes de ce défi, affectant ainsi leur placement dans ce travail et des travaux potentiellement similaires, cherchant à utiliser ces référentiels internationaux, qui sont librement accessibles.

## Notes

1 https://huggingface.co/Babelscape/wikineural-multilingual-ner

## RÉFÉRENCES

Awoyemi Abayomi Awofala and Olusegun Emmanuel Ogundele. HIV epidemiology in Nigeria. Saudi Journal of Biological Sciences, 25(4):697–703, may 2018. ISSN 1319562X. doi: 10.1016/j.sjbs.2016.03.006. URL https://linkinghub.elsevier.com/retrieve/pii/S1319562X16300110.

Xieling Chen, Haoran Xie, Fu Lee Wang, Ziqing Liu, Juan Xu, and Tianyong Hao. A bibliometric analysis of natural language processing in medical research. BMC Medical Informatics and Decision Making, 18(S1):14, mar 2018. ISSN 1472-6947. doi: 10.1186/s12911-018-0594-x. URL https://bmcmedinformdecismak.biomedcentral.com/articles/10.1186/s12911-018-0594-x.

Conrad J. Harrison and Chris J. Sidey-Gibbons. Machine learning in medicine: a practical introduction to natural language processing. BMC Medical Research Methodology, 21(1):158, dec 2021. ISSN 1471-2288. doi: 10.1186/s12874-021-01347-1. URL https://bmcmedresmethodol.biomedcentral.com/articles/10.1186/s12874-021-01347-1.

Yingjie Hu. Geospatial Semantics. Comprehensive Geographic Information Systems, (2017):80–94, 2018. doi: 10.1016/b978-0-12-409548-9.09597-x.

Sun Huh. How to Add a Journal to the International Databases, Science Citation Index Expanded and MEDLINE. Archives of Plastic Surgery, 43(06):487–490, nov 2016. ISSN 2234-6163. doi: 10.5999/aps.2016.43.6.487. URL http://www.thieme-connect.de/DOI/DOI?10.5999/aps.2016.43.6.487.

Adetona Mariam. Two decades later, Nigeria's health insurance is still flailing, may 2022. URL https://www.aljazeera.com/features/2022/5/11/two-decades-after-nigerias-health-insurance-is-still-flailing.

David Ofori-Adjei, Gerd Antes, Prathap Tharyan, Elizabeth Slade, and Pritpal S Tamber. Have Online International Medical Journals Made Local Journals Obsolete? PLoS Medicine, 3(8): e359, aug 2006. ISSN 1549-1676. doi: 10.1371/journal.pmed.0030359. URL https://dx.plos.org/10.1371/journal.pmed.0030359.

Oxford Business Group. Mandatory health insurance to ease access to care in Nigeria. Technical report, 2023. URL https://oxfordbusinessgroup.com/reports/nigeria/2022-report/economy/eye-on-the-prize-legislation-making-health-insurance-mandatory-is-the-latest-step-

Simone Tedeschi, Valentino Maiorca, Niccolò Campolungo, Francesco Cecconi, and Roberto Navigli. WikiNEuRal: Combined Neural and Knowledge-based Silver Data Creation for Multilingual NER. In Marie-Francine Moens, Xuanjing Huang, Lucia Specia, and Scott Wen-tau Yih (eds.), Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 2521–2533, Punta Cana, Dominican Republic, nov 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.findings-emnlp.215. URL https://aclanthology.org/2021.findings-emnlp.215.

The Conversation — Gavi VaccinesWork. 100 million Nigerians are at risk of neglected tropical diseases: what the country is doing about it. Technical report, 2023. URL https://www.gavi.org/vaccineswork/100-million-nigerians-are-risk-neglected-tropical-diseases-what-country-doing-abo

Jiancheng Ye, Jiarui Hai, Zidan Wang, Chumei Wei, and Jiacheng Song. Leveraging natural language processing and geospatial time series model to analyze COVID-19 vaccination sentiment dynamics on Tweets. JAMIA Open, 6(2), apr 2023. ISSN 2574-2531. doi: 10.1093/jamiaopen/ooad023. URL https://academic.oup.com/jamiaopen/article/doi/10.1093/jamiaopen/ooad023/7116330.
