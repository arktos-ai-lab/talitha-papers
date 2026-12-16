> Machine translation (fr) of "Building a Conversational AI Assistant for African Travel Services with LLMs and RAG" by Grace Kevine Ngoufo, Shamsuddeen Hassan Muhammad, Kevin Jeff Fogang Fokoa, https://aclanthology.org/2026.africanlp-main.16/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Construire un assistant d'IA conversationnelle pour les services de voyage africains avec les LLM et RAG

Grace Kevine Ngoufo, Shamsuddeen Hassan Muhammad, Kevin Jeff Fogang Fokoa

**Affiliations**  
Grace Kevine Tadaha Ngoufo1  
Shamsuddeen Hassan Muhammad2, Kevin Jeff Fogang Fokoa1  
1AIMS Cameroon, 2Imperial College London  
Correspondence: , 

## Résumé

Dans de nombreux pays africains, les agences de voyage font face à une pression croissante pour gérer de grands volumes de demandes de clients avec un personnel limité ou des chatbots basés sur des règles inexistantes ou obsolètes. Pour relever ce défi, nous développons un assistant virtuel conversationnel alimenté par un grand modèle de langage (LLM) et amélioré avec un pipeline de génération à enrichissement contextuel (RAG). Le système combine le raisonnement LLM, la récupération de connaissances spécifiques à l'entreprise et l'intégration en temps réel de l'API (Application Programming Interface) pour fournir des réponses précises et contextuelles via WhatsApp, la plate-forme de communication la plus utilisée de la région. Une interface web dédiée permet au personnel de télécharger et de mettre à jour les documents internes, garantissant que l'assistant reste aligné avec les informations de service changeantes. Les démonstrations montrent que la solution proposée améliore la vitesse de réponse, améliore l'expérience utilisateur et réduit la charge opérationnelle.

## 1 Introduction

L'évolution rapide de l'intelligence artificielle dans le monde a conduit à l'émergence des grands modèles de langage (LLMs), qui démontrent des capacités exceptionnelles en compréhension du langage naturel, en génération de texte cohérent et en automatisation des tâches. Ces modèles deviennent des outils essentiels dans divers domaines, offrant de nouvelles opportunités pour la prise de décision intelligente et l'interaction homme-machine. Cependant, malgré ces progrès mondiaux, l'adoption effective des technologies d'intelligence artificielle (IA) dans de nombreux pays africains reste limitée. Plusieurs secteurs continuent de montrer une certaine réticence à intégrer et à faire confiance aux systèmes d'IA, même si de tels outils pourraient considérablement simplifier les flux de travail opérationnels et contribuer à la croissance économique et à la transformation numérique à travers le continent (Azaroual, 2024).

Dans les contextes africains, et à travers différents niveaux d’innovation numérique et d’adoption de l’automatisation, les outils d’IA affichent un taux d’adoption de 41%, principalement axés sur l’analyse, la détection de la fraude et les chatbots King et al., 2025. En raison d’un accès restreint aux technologies et aux infrastructures avancées, ainsi que de lacunes réglementaires et politiques telles que des réglementations obsolètes et des données insuffisantes King et al., 2025, les chatbots ont du mal à soutenir des conversations naturelles et flexibles, ne parvenant souvent pas à offrir une expérience utilisateur satisfaisante. En conséquence, leur adoption reste faible et les organisations font face à une pression croissante pour traiter manuellement les demandes des clients, ce qui entraîne des retards de service et des inefficacités opérationnelles.

Ces défis sont particulièrement visibles dans l'industrie du voyage. Dans cette étude, nous nous concentrons sur une agence de voyages offrant une large gamme de services, y compris la réservation de vols, l'assistance en matière de visas, les forfaits touristiques, la location de voitures et les arrangements d'hébergement. En raison du grand volume de demandes des clients et des ressources humaines limitées, l'entreprise a souvent du mal à répondre promptement et avec précision aux besoins des clients. Cette situation met en lumière le besoin d'un assistant virtuel adaptatif et intelligent capable de gérer diverses demandes des clients en temps réel tout en réduisant la charge de travail du personnel de l'agence.

Dans ce document, nous abordons ces défis à travers deux composantes principales du système. (1) Nous transformons un chat-bot existant à base de règles en un assistant d'IA conversationnelle entièrement conversationnel alimenté par une architecture de génération à enrichissement contextuel (RAG), permettant au système de produire des réponses précises, conscientes du contexte et à jour, fondées sur les documents vérifiés de l'agence. (2) Nous développons une plateforme web dynamique et sécurisée qui permet au personnel autorisé de télécharger et de mettre à jour directement des informations (sous forme de texte ou de PDF) dans la base de connaissances du chat-bot, garantissant que le système reste à jour, fiable et aligné sur les changements des politiques de voyage ou des offres de service.

En général, ce travail fournit une démonstration pratique de la façon dont les systèmes conversationnels basés sur le LLM peuvent être efficacement intégrés dans les environnements de services africains, offrant une base pour les extensions futures telles que le soutien multilingue et le déploiement dans d'autres secteurs.

## 2 Travaux connexes

Les agents conversationnels ont été largement étudiés en intelligence artificielle, progressant des premiers systèmes basés sur des règles aux architectures neuronales et LLM modernes. Les systèmes de dialogue traditionnels reposaient sur des règles conçues à la main et des approches de remplissage de champs (Weizenbaum, 1966; McTear, 2002), ce qui limitait leur flexibilité et leur naturalité. L'émergence des modèles séquence-à-séquence et des architectures basées sur les transformeurs (Vaswani et al., 2017) a permis des réponses plus fluides, mais ces systèmes nécessitaient encore de grands jeux de données spécifiques à la tâche et peinaient souvent à généraliser au-delà de leur domaine d'entraînement.

Les récentes avancées dans les grands modèles de langage (LLMs), tels que GPT-3 (Brown et al., 2020), PaLM (Chowdhery et al., 1), Llama-2/3 (Touvron et al., 2023) et Mistral (Jiang et al., 2024), ont considérablement amélioré la qualité des conversations en s'appuyant sur un pré-entraînement à grande échelle. Ces modèles possèdent de fortes capacités zero-shot et few-shot, leur permettant de soutenir des dialogues à domaine ouvert et orientés tâche avec une supervision minimale. Cependant, les LLM sont également sujets aux hallucinations (Maynez et al., 2020) et produisent souvent des informations incorrectes ou invérifiables, ce qui les rend peu fiables pour les domaines nécessitant des connaissances factuelles précises telles que les règlements de voyage, les exigences de visa et les politiques de service.

Pour atténuer les hallucinations, les approches de génération à enrichissement contextuel (RAG) combinent des LLM avec des sources de connaissances externes (Lewis et al., 2020; Izacard and Grave, 2021). L'augmentation basée sur la récupération s'est avérée efficace pour ancrer les sorties du modèle, améliorer l'exactitude factuelle et assurer des réponses à jour dans des domaines dynamiques, y compris le service client et les pipelines de récupération d'informations.

Dans le paysage de la recherche en traitement automatique des langues africaines (NLPs), des progrès significatifs ont été réalisés pour remédier à la rareté des ressources numériques, des jeux de données et des technologies linguistiques pour les langues africaines. Des initiatives telles que Masakhane (Nekoto et al., 2020), le modèle AfriBERTa (Ogueji et al., 2021) et les travaux MasakhaNER 2.0 d'apprentissage par transfert ou de reconnaissance d'entités nommées centrés sur l'Afrique (Adelani et al., 2022) ont contribué aux ressources multilingues de TAL pour les langues africaines peu dotées. Néanmoins, les applications d’IA conversationnelle adaptées aux industries de services africaines restent sous-explorées. Les chatbots existants déployés dans des contextes africains reposent souvent sur des conceptions basées sur des règles ou des modèles (Marone et Mbengue, 2025), ce qui entraîne des interactions rigides et une évolutivité limitée.

Malgré la disponibilité croissante des ressources de TAL pour l'Afrique, très peu d'études se concentrent sur les assistants conversationnels pilotés par les LLM pour des flux de travail spécifiques à un secteur, tels que les agences de voyage, le tourisme ou le support client. Les travaux antérieurs sur les assistants spécifiques au domaine se concentrent principalement sur les pipelines RAG à usage général (Gao et al., 2023) ou les systèmes de connaissances d’entreprise, mais ne traitent pas des problèmes uniques d’infrastructure, de disponibilité des données ou d’adoption rencontrés sur les marchés africains.

Notre travail contribue à combler cette lacune en démontrant un cas d'utilisation pratique de l'assistance conversationnelle axée sur le LLM et le RAG dans un contexte d'agence de voyage africaine. Contrairement aux précédents systèmes à base de règles utilisés localement, nous construisons un système capable de conversation naturelle, de recherche ancrée dans les sources et de mises à jour dynamiques des connaissances via une plate-forme Web dédiée.

## 3 Architecture système

Cette section présente l'architecture du chat-bot conversationnel proposé, conçu pour améliorer le système existant avec une approche plus adaptative et évolutive. Le système intègre un LLM pour une conversation naturelle et fluide, un pipeline RAG utilisant une base de données vectorielle et un modèle de plongement pour fournir au bot une précision sur les connaissances spécifiques à l'entreprise, une API externe (Application Programming Interface) pour des informations en temps réel telles que les options de vol et une intégration Meta Webhook pour permettre les conversations via WhatsApp.

## 3.1 Sources de données et base de connaissances

Pour garantir la fourniture d'informations précises et fiables au fil du temps, notre chat-bot repose sur trois sources de données principales.

Connaissances générales du LLM L'une des principales sources d'information utilisées par notre chat-bot est la connaissance générale intégrée dans notre LLM. Les grands modèles de langage sont entraînés sur des corpus vastes et divers, incluant des documents web publics, du code, des images, de l'audio, de la vidéo, et plus encore; leur donnant une large connaissance du monde, des motifs linguistiques, et de fortes capacités de raisonnement (Google DeepMind, 2024a). Ces connaissances à usage général constituent la couche fondamentale de notre système et permettent au modèle de fournir des réponses cohérentes et contextuellement pertinentes, même lorsque des informations spécifiques au domaine ne sont pas disponibles à l'extérieur.

p03-01.png

Figure 1 : Interface de connexion initiale : l'administrateur accède au système en saisissant les informations d'authentification, y compris un nom d'utilisateur et un mot de passe, afin de se connecter en toute sécurité et de gérer les fonctionnalités du système.

Dans cette étude, nous utilisons Gemini-2.5-flash, accessible via son API officielle, comme principal LLM alimentant le chat-bot. Gemini-2.5-flash fait partie de la famille Gemini, développée par Google Deep-mind. Il est conçu pour une inférence efficace en temps réel, ce qui le rend bien adapté aux applications interactives telles que les chat-bots (Google DeepMind, 2024b). L'utilisation de langchain community fournit au système une mémoire interne qui aide à conserver l'historique de la conversation par utilisateur (Community, 2023).

Pour adapter les connaissances générales du LLM au contexte spécifique de notre application, à savoir le domaine de l'entreprise, les données internes et les besoins des utilisateurs, nous nous appuyons sur l'élaboration de consigne. L'élaboration de consigne utilise des instructions soigneusement conçues, des modèles de contexte et des formulations de requêtes pour guider le LLM vers la production de sorties alignées sur le domaine et le style souhaités. Cette méthode a été largement étudiée et a montré qu'elle améliore significativement les performances des LLMs dans de nombreuses tâches sans modifier leurs poids internes (Li et al., 2023).

API externe (Interface de Programmation d'Applications) Une API est un ensemble de règles et de spécifications qui permet à différents systèmes logiciels de communiquer et d'échanger des données et des fonctionnalités (Postman, 2024). Dans notre travail, nous utilisons plusieurs API fournies par la société, en particulier pour récupérer les codes d'aéroport IATA (International Air Transport Association), récupérer la disponibilité des vols en temps réel en fonction de la destination et du type de vol (aller-retour ou aller simple), et d'autres informations opérationnelles. L'intégration de ces API avec le LLM est réalisée grâce au Model Context Protocol (MCP), une architecture principalement composée d'un modèle d'interaction client-serveur qui facilite une communication sécurisée et efficace entre le chatbot et les services externes (Protocol, 2023).

Connaissance spécifique de l'entreprise Sachant que les LLM ne fournissent que des connaissances générales, il est essentiel de leur fournir des informations spécifiques à l'entreprise telles que les activités organisationnelles, les produits disponibles et les détails de service à jour. Pour répondre à ce besoin, nous avons développé une interface web dédiée pour les membres du personnel (Figure 2). L'accès à cette plateforme est protégé par un mécanisme d'authentification (Figure 1), garantissant que seuls les employés vérifiés peuvent télécharger, mettre à jour ou gérer les documents internes de l'entreprise.

Grâce à cette interface sécurisée, les employés peuvent télécharger ou mettre à jour des documents internes, y compris des fichiers texte et PDF, contenant des informations pertinentes pour les services de l'entreprise. Une fois téléchargés, les documents sont automatiquement traités, plongés et stockés dans une base de données vectorielle. Cet accès contrôlé aide à protéger les informations sensibles de l'entreprise et empêche la divulgation ou la manipulation non autorisée de données internes, tout en veillant à ce que le chatbot fournisse systématiquement des réponses précises et à jour lors des interactions avec les utilisateurs.

En outre, le système prend en charge les fonctionnalités de gestion des documents, y compris la suppression des documents obsolètes ou non pertinents et le calcul des statistiques pour suivre le volume de documents disponibles dans la base de données. Ces fonctionnalités contribuent davantage à la gouvernance des données et à la confidentialité en permettant aux administrateurs de conserver uniquement les informations pertinentes et actuelles dans le système.

p04-01.png

Figure 2 : Gestionnaire de base de connaissances Web : Interface Web pour la gestion des données, permettant au personnel autorisé de télécharger du contenu, de gérer les données existantes et de consulter les statistiques de la base de données vectorielle.

Pour soutenir ce processus de récupération, nous nous appuyons sur une base de données vectorielle, un système qui stocke les données sous forme de vecteurs numériques à haute dimension. Cette structure permet une recherche de similarité efficace, permettant au chat-bot de récupérer les informations les plus pertinentes en fonction de la signification sémantique plutôt que de la simple correspondance de mots clés. Plusieurs bases de données vectorielles existent (par exemple, Pinecone, Weaviate, Milvus), chacune avec des capacités distinctes. Dans cette étude, nous utilisons Qdrant, une base de données vectorielle open-source optimisée pour la recherche de similarité vectorielle haute performance et les applications d'IA évolutives (Team, 2023). Qdrant a été sélectionné car il offre un fort soutien à la recherche sémantique, délivre des performances de requête rapides, et reste gratuit et convivial, ce qui le rend bien adapté à nos contraintes de déploiement.

Avant d'être stockées dans Qdrant, les données textuelles doivent être transformées en vecteurs à l'aide d'un modèle de plongement. Ce modèle convertit le texte en représentations numériques qui préservent le sens sémantique, permettant au système de comparer et de récupérer des documents en fonction de leur similarité conceptuelle. À cette fin, nous utilisons le modèle de plongement BGE-M3, qui prend en charge la récupération dense et multi-vecteurs ainsi que le traitement multilingue (Chen et al., 2024 ; Xiao et al., 2024). Notre choix est motivé par son équilibre entre précision et efficacité de calcul:

le modèle est gratuit, léger, et capable de générer des plongements riches qui capturent des relations sémantiques nuancées. Ces caractéristiques sont essentielles pour garantir une recherche sémantique de haute qualité et, en fin de compte, améliorer la capacité du chat-bot à fournir des réponses fiables et contextuelles.

## 3.2 Mise en œuvre du système

La mise en œuvre complète du système est conçue autour d'une architecture hybride combinant génération, récupération et interaction API en temps réel. La figure 3 présente un aperçu du flux de travail, et les principales composantes sont décrites ci-dessous.

Interface utilisateur. Pour permettre un déploiement dans le monde réel et répondre efficacement aux besoins opérationnels de l'agence de voyages, le chat-bot a été intégré à WhatsApp, qui est la plateforme de communication la plus largement utilisée dans la région. Ce choix garantit que les utilisateurs peuvent interagir avec le système via une interface familière et accessible, minimisant les obstacles à l'adoption.

L'intégration suit un flux de travail structuré: lorsqu'un utilisateur envoie un message au numéro WhatsApp Business de l'agence, le message est d'abord transmis par le Meta Developer Webhook au serveur backend. Le backend traite ensuite la requête, en utilisant les capacités de compréhension du langage naturel et de récupération du chatbot pour générer une réponse appropriée. Une fois générée, la réponse est transmise à l'utilisateur via l'API WhatsApp Cloud, achevant ainsi le cycle d'interaction. Cette architecture garantit non seulement une communication en temps réel, mais assure également la scalabilité, la fiabilité et la facilité de maintenance. En tirant parti d'une plate-forme de messagerie largement adoptée, le système offre une expérience utilisateur transparente et intuitive tout en soutenant les objectifs opérationnels de l'agence et en améliorant l'engagement des clients.

p05-01.png

Figure 3 : Architecture du système : Notre flux de travail d'assistant conversationnel hybride combinant le routage basé sur les intentions, le traitement multi-composants (MCP) et la génération à enrichissement contextuel (RAG). Les messages des utilisateurs reçus via WhatsApp sont d'abord classifiés par le LLM ; les intentions de réservation de vol déclenchent des appels d'API, tandis que les requêtes générales de voyage activent le système RAG pour récupérer des connaissances dans la base de données.

Service Backend Une fois qu'un message de l'utilisateur est capturé et transmis au serveur backend, il est d'abord traité par le modèle Gemini, qui est responsable de l'interprétation du message et de la détection de l'intention. Si la requête est de nature générale, par exemple des salutations ou des demandes d'informations larges et non spécifiques, le modèle répond directement en utilisant ses connaissances pré-entraînées. Toutefois, si la requête concerne les services de l'entreprise, le système active l'une des deux voies d'orchestration spécialisées.

Pour les intentions de réservation de billets d'avion, le système Model Context Protocol (MCP) est déclenché. Dans ce cas, l'API externe de réservation de vols n'est pas invoquée immédiatement. À la place, le modèle Gemini initie un dialogue de clarification pour recueillir tous les paramètres de réservation essentiels auprès de l'utilisateur, y compris la destination, le nombre de voyageurs, les dates de voyage et le type de vol. Une fois les informations complètes, le système MCP récupère les résultats correspondants. Ces résultats sont ensuite renvoyés à travers le modèle Gemini, qui reformate, vérifie ou restructure la sortie selon les besoins avant de produire la réponse finale prête pour l'utilisateur.

Pour toutes les autres intentions liées aux services n'impliquant pas la réservation de vols, le système active un pipeline de génération à enrichissement contextuel (RAG). Dans ce flux de travail, le plongement de la requête utilisateur est comparé aux plongements de documents stockés dans la base de données vectorielle de l'entreprise. Les informations les plus pertinentes sont récupérées (résultat de la récupération RAG) et fournies au modèle Gemini en même temps que la requête originale. Le modèle intègre ensuite ce contexte spécifique au domaine avec ses capacités génératives pour produire une réponse précise, cohérente et contextuellement fondée.

L'ensemble de l'orchestration est régi par des instructions soigneusement conçues qui orientent le comportement du modèle dans différents scénarios. Cette conception est renforcée par des stratégies de few-shot prompting, qui fournissent au modèle des exemples concrets du comportement attendu, améliorant ainsi sa capacité à généraliser à travers diverses requêtes tout en garantissant l'exactitude, la cohérence et l'alignement avec les exigences opérationnelles de l'entreprise.

## 4 Utilisabilité et analyse

Les entreprises de voyage font souvent face à un volume élevé de demandes de la part des clients tout en manquant de personnel de service client suffisant, ce qui entraîne des temps d'attente longs et une insatisfaction des clients. Les chatbots procéduraux existants sont limités par des interactions rigides, étape par étape, qui peuvent être lentes et encombrantes. Pour remédier à ce problème, nous proposons un chatbot conversationnel qui permet aux clients d'interagir naturellement via WhatsApp et de recevoir des réponses immédiates et pertinentes sans intervention humaine. Le système a été développé et déployé en collaboration avec une véritable agence de voyages faisant face à ces défis et a été conçu pour traiter toutes les demandes des clients liées aux services de l'agence, y compris les réservations, les prix, les horaires, les politiques et le support général. Ce déploiement dans le monde réel démontre l'applicabilité pratique de la solution et son potentiel pour améliorer les temps de réponse, améliorer la qualité du service client et réduire le fardeau opérationnel des agences de voyages.

p06-01.png

p06-02.png

Figure 4 : Gestion de l'état du dialogue : Exemple montrant la façon dont l'assistant gère les dynamiques conversationnelles complexes. Le système gère un changement de contexte (du père à la fille), corrige les hypothèses initiales (d'un aller simple à un aller-retour), confirme plusieurs paramètres grâce à des questions de clarification et change de langue de façon transparente (de l'anglais au français) tout en maintenant la cohérence contextuelle.

Les figures 4 et 5 illustrent une interaction typique avec le chat-bot proposé. Lorsqu'un utilisateur redémarre une session, le système conserve le contexte des conversations précédentes et propose l'option de reprendre là où le dialogue s'est arrêté. Une fois les informations requises collectées, le chat-bot lance une recherche de vol uniquement lorsque l'utilisateur confirme explicitement que les détails collectés sont corrects. En outre, le système s'adapte de manière transparente principalement à la langue de l'utilisateur (anglais et français), qui figurent parmi les langues les plus parlées dans de nombreux pays africains. Le temps de réponse est également remarquablement rapide, donnant l'impression d'une conversation presque en temps réel avec un agent humain.

L'exemple présenté dans cet article met en évidence la capacité du chat-bot à rester aligné avec le domaine prévu, que la requête concerne la réservation de vol ou tout autre service offert par la société, tout en offrant une expérience utilisateur véritablement conversationnelle et contextuelle.

## Conclusion et travaux futurs

Dans ce travail, nous présentons un dialogueur conversationnel reposant sur un grand modèle de langage (LLM), équipé d'un système de génération à enrichissement contextuel (RAG), et conçu pour une agence de voyage offrant une large gamme de services. L'assistant virtuel démontre la capacité de comprendre les requêtes des utilisateurs, de fournir des conseils pertinents et de soutenir les clients tout au long de l'interaction, tout en maintenant un flux de conversation fluide grâce à sa faible latence et à son ton convivial. Pour les travaux futurs, nous nous concentrerons sur deux directions principales. Tout d'abord, nous prévoyons de développer une version avec activation vocale du chatbot. Cela inclura l'intégration de modèles de conversion de la parole en texte et de texte en parole, permettant aux utilisateurs d'interagir via des notes vocales WhatsApp. Deuxièmement, nous visons à intégrer les langues africaines dans le système pour accroître l'accessibilité et la pertinence culturelle. Nous commencerons par des langues largement parlées telles que le swahili et le haoussa, et nous nous étendrons progressivement aux autres, en veillant à ce que le chatbot devienne plus inclusif et mieux aligné sur la diversité linguistique du continent. Une telle fonctionnalité améliorerait considérablement l'accessibilité, en particulier pour les utilisateurs ayant un faible niveau de littératie ou ceux qui préfèrent naturellement la communication vocale. En soutenant l'interaction vocale, le chatbot deviendrait plus intuitif et adaptable aux comportements réels des utilisateurs à travers l'Afrique.

p07-01.png

p07-02.png

Figure 5 : Exemple de flux de conversation : Un échange WhatsApp illustratif démontrant la capacité de réservation de vol de l'assistant. Le système extrait les paramètres de voyage (origine, destination, dates), propose une date de retour, présente plusieurs options de vol avec des prix convertis (INR en XAF), et fournit des liens de réservation.

## Références

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen H Muhammad, Peter Nabende, and 1 others. 2022. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488-4508.

Fahd Azaroual. 2024. Artificial intelligence in africa: Challenges and opportunities. Policy Brief. PB, pages 23-24.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and 1 others. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877-1901.

Jianlv Chen, Shitao Xiao, Peitian Zhang, Kun Luo, Defu Lian, and Zheng Liu. 2024. Bge m3-embedding: Multi-lingual, multi-functionality, multi-granularity text embeddings through self-knowledge distillation. arXiv preprint arXiv:2401.XXXXX.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, and 1 others. 1. others. 2022. palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

LangChain Community. 2023. Langchain: Building applications with llms. https://docs.langchain.com/oss/python/langchain/.

Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yixin Dai, Jiawei Sun, Haofen Wang, and Haofen Wang. 2023. Retrieval-augmented generation for large language models: A survey. arXiv preprint arXiv:2312.10997, 2(1).

Google DeepMind. 2024a. Gemini 2 flash model card. https://modelcards.withgoogle.com/assets/documents/gemini-2-flash.pdf.

Google DeepMind. 2024b. Gemini flash. https://deepmind.google/technologies/gemini/flash/.

Gautier Izacard and Edouard Grave. 2021. Leveraging passage retrieval with generative models for open domain question answering. In Proceedings of the 16th conference of the european chapter of the association for computational linguistics: main volume, pages 874-880.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, and 1 others. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Stephen King, Toni Morrison, Ernest Hemingway, F Scott Fitzgerald, and Mark Twain. 2025. Digital innovation and automation in african enterprises.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive nlp tasks. Advances in neural information processing systems, 33:9459-9474.

Y Li, J Chen, and X Wang. 2023. Prompt engineering for large language models: A survey. arXiv preprint.

Reine Marie Ndéla Marone and Moustapha Mbengue. 2025. Chatbots and artificial intelligence to support digital university libraries in africa: Opportunities and challenges. Digital Libraries Across Continents, pages 72-92.

Joshua Maynez, Shashi Narayan, Bernd Bohnet, and Ryan McDonald. 2020. On faithfulness and factuality in abstractive summarization. arXiv preprint arXiv:2005.00661.

Michael F McTear. 2002. Spoken dialogue technology: enabling the conversational user interface. ACM Computing Surveys (CSUR), 34(1):90-169.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

Keneth Ogueji and 1 others. 2021. Afriberta: African multilingual language model. In NeurIPS Workshop on AfricanNLP.

Postman. 2024. What is an api? a beginner's guide to apis. https://www.postman.com/what-is-an-api/.

Model Context Protocol. 2023. What is the model context protocol (mcp)? https://modelcontextprotocol.io/docs/getting-started/intro.

Qdrant Team. 2023. Qdrant: High-performance vector database for scalable ai applications. https://qdrant.tech.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, and 1 others. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Joseph Weizenbaum. 1966. Eliza-a computer program for the study of natural language communication between man and machine. Communications of the ACM, 9(1):36-45.

Jun Xiao, Sheng Zhang, Zhuosheng Zhang, Fei Huang, and Heng Ji. 2024. Bge-m3: Multi-functionality, multi-linguality, and multi-granularity embedding model. https://bge-model.com/bge/bge_m3.html.
