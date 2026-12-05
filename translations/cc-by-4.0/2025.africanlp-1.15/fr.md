> Machine translation (fr) of "Retrieval-Augmented Generation Meets Local Languages for Improved Drug Information Access and Comprehension." by Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi, Olubayo Adekanmbi, Ife Adebara, https://aclanthology.org/2025.africanlp-1.15/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## La génération augmentée par récupération rencontre les langues locales pour améliorer l'accès et la compréhension de l'information sur les médicaments.

Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi, Olubayo Adekanmbi, Ife Adebara

**Affiliations**  
Ahmad Ibrahim Ismail, Bashirudeen Ibrahim Opeyemi,  
Olubayo Adekanmbi, Ife Adebara  
Data Science Nigeria (DSN), Lagos, Nigeria  
,  


## Résumé

Les erreurs de médication figurent parmi les principales causes de préjudices évitables dans les systèmes de santé à travers le monde. Une grande partie de ces erreurs découle de processus d'extraction de l'information inefficaces et d'un manque de compréhension de l'information sur les médicaments. Dans les contextes à faibles ressources, ces problèmes sont aggravés par un accès limité aux sources mises à jour et fiables, des contraintes technologiques et des barrières linguistiques. Les innovations visant à améliorer la récupération et la compréhension de l'information liée aux médicaments sont donc sur le point de réduire les erreurs de médication et d'améliorer les résultats pour les patients. Cette recherche a utilisé la génération à enrichissement contextuel (RAG) open source intégrée à des systèmes de traduction multilingue et de synthèse vocale de texte (TTS). En utilisant des outils open source, un corpus a été créé à partir de sources majeures d'informations médicales au Nigeria et stocké sous forme de plongements textuels de haut niveau dans une base de données Chroma. Sur requête de l'utilisateur, les informations pertinentes sur les médicaments sont récupérées et synthétisées à l'aide d'un grand modèle de langage. Cela peut être traduit en langues Yoruba, Igbo et Hausa, et converti en parole par le système TTS, comblant ainsi le fossé d'accessibilité linguistique. L'évaluation du système par des experts du domaine a indiqué une performance globale impressionnante en traduction, avec une exactitude moyenne de 73 %, et la meilleure performance observée en Hausa et en Yoruba. Les résultats TTS étaient modérément efficaces (moyenne = 57 %), avec l'Igbo obtenant le score le plus élevé en clarté de la parole (68 %). Cependant, la complexité tonale, en particulier en yoruba, a posé des défis pour une prononciation précise, soulignant la nécessité d'affiner le modèle spécifique à la langue. Il est essentiel d’aborder ces nuances linguistiques pour optimiser la compréhension et l’utilité pratique dans divers contextes de soins de santé. Les résultats démontrent le potentiel du système à améliorer l'accès aux informations sur les médicaments, à renforcer la compréhension et à réduire les barrières linguistiques. Ces technologies pourraient considérablement atténuer les erreurs de médication et améliorer la sécurité des patients. Cette étude offre des idées précieuses et des lignes directrices pratiques pour les futures mises en œuvre visant à renforcer les pratiques mondiales en matière de sécurité des médicaments.

## 1 Introduction

La récupération et la communication traditionnelles des informations sur les médicaments ont toujours été entravées par une multitude de problèmes, largement et à juste titre catégorisés comme des "erreurs médicamenteuses". Les erreurs de médication sont la principale cause de préjudices évitables dans les systèmes de santé du monde entier, aux côtés des pratiques de médication non sûres. Une erreur de médication est définie par le National Coordinating Council for Medication Error Reporting and Prevention des États-Unis comme tout incident évitable pouvant entraîner une utilisation inappropriée de la médication ou un préjudice pour un patient lorsque la médication est entre les mains d'un professionnel de santé, d'un patient ou d'un consommateur (National Coordinating Council for Medication Error Reporting and Prevention).

L’Organisation mondiale de la santé reconnaît qu’une erreur de médication se produit lors de la prescription, de la transcription, de la distribution et de l’administration (Organisation mondiale de la santé, 2023). Par conséquent, la récupération et la communication de l'information médicale doivent être optimisées pour l'efficacité, l'efficience et la précision.

Les renseignements sur les médicaments sont habituellement extraits manuellement de sources multiples, surtout dans les milieux à faibles ressources. Une étude de (Ogbonna et Okoye, 2021) a révélé que les sources les plus courantes d'information sur les médicaments au Nigeria sont l'Index des Médicaments Essentiels du Nigeria (EMDEX), le Formulaire National Britannique, les Pharmacopées et les notices d'information sur les produits (PILs) incluses dans les emballages de médicaments par les fabricants.

Bien que toutes ces informations soient généralement facilement accessibles pour les professionnels de la santé, des études suggèrent que les professionnels des pays développés accèdent plus fréquemment aux informations de la meilleure qualité, le seul obstacle signalé étant le temps (Seidel et al., 2023). Toutefois, les sources d'information sur les médicaments disponibles dans les milieux à faibles ressources sont habituellement de qualité inférieure et pour la plupart obsolètes. Le processus de récupération est également lent et inefficace en raison de facteurs tels que la disponibilité des médicaments, l'accès lent à Internet et une grande population de patients (Abdel-Latif et al., 2022).

Les patients, les soignants et les consommateurs de médicaments sont également impliqués dans la création d'erreurs de médication. De nombreuses sources d’information sont accessibles aux consommateurs, aux soignants et aux patients, y compris les médecins et les pharmaciens, les plateformes et les ressources numériques, les documents imprimés comme les PIL et les centres d’information sur les médicaments (DIC). Bien que les personnes du monde entier aient accès à ces diverses sources d'information sur les médicaments, la qualité, la disponibilité et l'efficacité de ces sources diffèrent largement, de manière similaire à la tendance mentionnée précédemment parmi les prestataires de soins de santé. Des études montrent que les gens du monde entier lisent les PIL, moins de la moitié comprennent les informations prévues, tandis que certains ont même signalé de l’anxiété et de la confusion après avoir consulté des sources d’information sur les médicaments (Rašković et al., 2024; Al Jeraisy et al., 2023; Owusu et al., 2020).

La recommandation la plus marquante de toutes les études citées ci-dessus est d'explorer des moyens d'améliorer la communication dans les différentes sources d'information sur les médicaments et d'optimiser le processus de récupération de l'information. Cela s'aligne sur l'insistance de (Okoye et Ogbonna, 2022) sur la nécessité d'inclure et de prioriser les langues locales dans la prestation de services de santé.

La génération augmentée par récupération (RAG) est une technique avancée de traitement du langage naturel qui améliore les capacités des grands modèles de langage (LLM) en les intégrant à des systèmes de récupération d'informations externes, leur permettant d'accéder et d'intégrer des connaissances à jour et spécifiques au domaine pendant le processus de génération, améliorant ainsi la précision et la fiabilité de leurs réponses. Cette technique a connu une large adoption car elle résout le problème le plus répandu de l'hallucination des LLM. (Lewis et al.).

Cette recherche exploite RAG pour permettre aux LLM et aux modèles de traduction d'accéder et de travailler avec des informations médicales correctes et à jour à partir de formats structurés et non structurés pour produire une application qui vise à améliorer la récupération et à améliorer la compréhension des informations sur les médicaments par les fournisseurs de soins de santé, les patients et les soignants afin de réduire les erreurs de médication. Cette recherche utilise des modèles et des bibliothèques open-source pour permettre aux parties intéressées de modifier librement, d'adapter et d'utiliser le code source disponible sur le dépôt GitHub afin de faire progresser l'objectif de cette recherche.

## 2 Revue de la littérature

## 2.1 Génération augmentée de récupération dans les soins de santé

Les grands modèles de langage (LLMs) ont démontré des capacités remarquables dans les tâches liées au langage médical, allant même jusqu'à répondre avec une grande précision aux questions d'examen médical aux États-Unis (Sohn et al., 2024). Cependant, leur adoption dans les soins de santé a été limitée en raison de leur potentiel d'hallucination (génération de résultats confiants mais incorrects) et d'un accès limité aux connaissances à jour. Dans le domaine médical, la précision est essentielle; un fait ou un dosage incorrect peut entraîner de graves risques. Pour atténuer ces problèmes, le RAG a émergé comme une stratégie clé. Les systèmes RAG intègrent la récupération de connaissances externes dans le processus de génération du LLM, fournissant un contexte pertinent à partir de sources de données fiables pour améliorer l'exactitude (Miao et al., 2024).

L’intégration du RAG avec le NLP médical a montré des avantages évidents dans l’amélioration de l’exactitude factuelle des résultats de l’IA. Une revue systématique et méta-analyse de 2025 sur le RAG en biomédecine a révélé que l'augmentation des LLMs par la récupération améliorait significativement les performances, avec une augmentation groupée de 1,35× de l'exactitude par rapport aux LLMs de base (IC à 95 % 1,19–1,53, p = 0,001). La revue, qui a analysé 20 études de 2023–2024 et identifié des tendances communes dans la façon dont le RAG est mis en œuvre (par exemple, les types de sources de connaissances et les méthodes d'évaluation), a révélé que bon nombre de ces études démontrent que le RAG peut réduire considérablement les hallucinations et les biais des LLM, rendant les résultats plus fiables pour un usage médical. L'étude proposant finalement des lignes directrices pour le déploiement clinique sécuritaire des applications alimentées par RAG (Liu et al., 2025).

Une équipe de chercheurs a développé Almanac, un LLM augmenté par récupération pour l'aide à la décision clinique, qui a été évalué sur 130 scénarios cliniques réalistes. Le modèle augmenté par RAG a montré une amélioration de 18 % de l'exactitude factuelle de ses recommandations (évaluée par des médecins) par rapport au modèle de base, ainsi que des gains en exhaustivité et en sécurité (Zakka et al., 2023). De même, une autre équipe a introduit le RAG guidé par des justifications (RAG2), atteignant une exactitude supérieure jusqu'à 6,1 % en affinant les requêtes de récupération grâce à des justifications générées par modèle, ce qui réduit davantage le risque de désinformation dans les contextes médicaux (Sohn et al., 2024). MEDIC, un système piloté par LLM et enrichi de directives spécifiques au domaine, a été développé dans le but de réduire considérablement les erreurs de médication dans les pharmacies en ligne. Il a pu standardiser efficacement les directives de prescription et traduire le jargon médical complexe en instructions claires et compréhensibles pour les patients. Ce système a permis une réduction de 33 % des erreurs de médication, directement liée à l'amélioration de la compréhension par les patients des communications relatives aux médicaments et à l'observance thérapeutique (Pais et al., 2024).

Dans un contexte de faibles ressources, une étude a mis en évidence le potentiel de RAG pour améliorer la génération d'informations sur les médicaments à partir de bases de données médicales locales en créant un chatbot appelé "Drug Insights". Ce chatbot, adapté aux besoins des travailleurs de santé de première ligne au Nigeria, a pu combler efficacement le fossé en matière d'accès à l'information sur les médicaments (Owoyemi et al., 2025). RAG sert de mode d'examen "à livre ouvert" pour les LLM, garantissant que leurs réponses sont soutenues par des sources réelles plutôt que par les données d'entraînement internes du modèle.

## 2.2 Applications interlinguistiques dans les soins de santé

La plupart des solutions NLP médicales avancées, y compris les systèmes augmentés RAG, ont été développées dans une poignée de langues à ressources élevées, principalement en anglais. Cela pose un obstacle dans les sociétés multilingues et les milieux à faibles ressources, où les patients et les travailleurs de la santé parlent et lisent souvent dans les langues locales. Combler le fossé linguistique est crucial pour un accès équitable à l’information sur les soins de santé.

Les efforts récents en matière de TALN multilingue et interlingue visent à permettre aux systèmes d’IA médicale de fonctionner dans diverses langues, soit en construisant des modèles multilingues, soit en couplant des modules de traduction à la récupération d’informations. Une première démonstration d'une telle approche a permis de mettre au point un système multilingue de questions-réponses pour l'accès à l'information sur les soins de santé en milieu rural. Leur prototype était un pipeline NLP complet qui intégrait la reconnaissance d’entités nommées (NER) sur les requêtes des utilisateurs, traduisait les requêtes en anglais (la langue de la base de connaissances médicales), récupérait les informations pertinentes, puis générait des réponses qui pouvaient être traduites dans la langue locale de l’utilisateur (Vinod et al., 2021). Leur modèle était conçu pour être peu gourmand en ressources et indépendant de la langue, ciblant les "langues indigènes" parlées dans les zones rurales des pays en développement. Il a permis aux utilisateurs de poser des questions de santé dans leur langue maternelle et de recevoir des réponses basées sur les connaissances médicales mondiales. Leurs résultats ont démontré que de tels systèmes pouvaient être employés dans les systèmes de santé pour fournir des conseils sur les problèmes de santé courants et même produire des résumés préliminaires des dossiers de santé des patients pour examen par les cliniciens.

Les projets ultérieurs ont poursuivi cette ligne de travail. L'initiative AwezaMed en Afrique du Sud a créé un traducteur de la parole en parole pour les soins maternels pendant la pandémie de COVID-19, permettant la communication entre les médecins anglophones et les patients parlant des langues indigènes pour diffuser des connaissances opportunes sur la prévention et le traitement (Hu et al., 2025).

## 2.3 Applications dans les pays à revenu faible et intermédiaire

La confluence du RAG et du NLP multilingue ouvre des opportunités particulièrement intéressantes pour les pays à faible revenu et à revenu intermédiaire. De nombreux PRFI font face à de graves pénuries de professionnels de santé, et ceux en exercice servent souvent des populations multilingues avec des ressources limitées. Les systèmes d'IA qui fournissent un soutien à la décision et des informations dans les langues locales pourraient aider à combler les lacunes dans la prestation de soins de santé (Okoye et Ogbonna, 2022).

Les outils RAG en libre accès sont particulièrement précieux dans les PRFI, où le coût et les systèmes propriétaires constituent des obstacles, un cadre ouvert permet l'innovation locale et l'amélioration continue par la communauté. L'inclusion d'experts régionaux dans la construction de ces outils garantit que les solutions sont culturellement et linguistiquement appropriées.

## 3 Méthodologie

## 3.1 Collecte et extraction des données

Cette recherche utilise des données provenant des sources d'information médicale les plus importantes du Nigeria. Ces informations ont été extraites au format texte en utilisant des bibliothèques Python comme PyMuPDF pour les fichiers PDF, requests et beautifulsoup pour les données provenant du Web. Ces librairies sont standard en NLP et offrent le meilleur pour extraire les données tout en maintenant les relations sémantiques inhérentes. Elles nous ont également permis de stocker et d'accéder aux métadonnées des documents sources pour créer un grand corpus, un processus important pour notre pipeline lors de la phase de synthèse, car il permet au LLM dans notre travail de prendre les meilleures décisions.

## 3.2 Prétraitement des données

La bibliothèque regex pratique a été utilisée dans cette recherche pour nettoyer les données. Ce processus impliquait la suppression des lignes blanches excessives, la correction des mots coupés par un trait d'union en fin de ligne (par exemple, « examnple » en « example »), la normalisation de l'espacement autour des signes de ponctuation, la suppression des espaces supplémentaires avant les nouvelles lignes, la correspondance et la suppression des motifs inutiles tels que ceux observés dans les index et les annexes, et la reconstruction des paragraphes brisés. La classe RecursiveCharacterTextSplitter du framework LangChain a été utilisée pour diviser le texte nettoyé en morceaux gérables. Elle fonctionne en divisant les textes à l'aide d'une séquence de caractères prédéfinie, en procédant de manière récursive à travers la liste jusqu'à ce que le segment résultant réponde aux critères de longueur souhaités (chunk_size=1024). La définition du paramètre 'chunk_overlap=100' permet aux caractères de se chevaucher entre des segments consécutifs, assurant ainsi la continuité du contexte entre les segments. Cela permet également de définir et d'accéder à un schéma de données structuré, où les informations essentielles sur les médicaments, par exemple, le nom, la classe, l'indication, les interactions, les contre-indications, etc., définies dans les documents sources sont maintenues.

## 3.3 Vectorisation et stockage de vecteurs

multilingual-e5-large, un modèle de plongement de texte multilingue, open source, état de l'art, haute performance, développé par Microsoft et disponible sur Huggingface a été utilisé pour convertir les morceaux de texte en plongements vectoriels. Ces plongements ont ensuite été stockés dans Chroma, une base de données vectorielles open source conçue pour stocker et récupérer efficacement les plongements vectoriels. L'intégration du magasin de vecteurs Chroma avec la prise en charge des métadonnées permet une gestion et une récupération efficaces des plongements, facilitant des recherches précises du voisin le plus proche basées sur la métrique de distance euclidienne par défaut.

## 3.4 Génération d'information sur les médicaments

Avec la base de connaissances dans la base de données Chroma, le système utilise une approche de génération à enrichissement contextuel (RAG) pour synthétiser et générer des informations liées aux médicaments. Lorsqu'une requête est soumise, une recherche de similarité est effectuée au sein de la base de données pour récupérer les informations les plus pertinentes liées aux médicaments à partir des sources de connaissances indexées. Les textes récupérés contenant des détails pharmaceutiques structurés sont ensuite transmis en tant qu'entrée contextuelle à un grand modèle de langage (OpenAI's GPT 3.5 turbo), qui analyse le contexte récupéré, extrait les détails essentiels et synthétise une réponse concise, cohérente et médicalement pertinente.

p04-01.png

Figure 1 : Organigramme du système

## 3.5 Traduction

Pour atteindre l'objectif de cette recherche, les résultats synthétisés par le LLM doivent être disponibles pour l'utilisateur final dans les langues locales. Pour faciliter cela, la recherche a utilisé le NLLB de Meta, un modèle de traduction automatique multilingue capable de traduire entre 200 langues, y compris de nombreuses langues à faibles ressources.

## 3.6 Synthèse vocale (TTS)

Le système Spi-tch Text-to-Speech (TTS) a été utilisé pour convertir l'information textuelle sur les médicaments en sortie orale dans les langues yoruba, igbo et haoussa. En plus du support de ces langues, Spi-tch propose une sélection de huit voix uniques, chacune avec des attributs distincts, pour améliorer des caractéristiques spécifiques de la parole synthétisée. Pour garantir une prononciation précise, notamment dans les langues tonales comme le Yoruba, nous avons appliqué la fonction de marquage des tons de Spitch avant la génération de la parole, permettant au modèle de prononcer correctement les mots pendant la synthèse. Les sorties audio générées étaient au format 'wav', facilitant une intégration transparente dans notre application.

## 4 Résultat

Le résultat de cette recherche est une application de chat alimentée par RAG (construite sur streamlit) qui exploite un corpus de données d'information sur les médicaments de premier plan dans la région. Le système est construit sur divers outils open-source pour faciliter la reproductibilité et entouré d'une interface utilisateur conviviale (voir Annexe 6) utilisant Streamlit.

Les carnets et les codes utilisés sont disponibles sur GitHub

## 4.1 Stratégie d'évaluation

Le système a été évalué par trois groupes indépendants de pharmaciens autorisés, qui ont évalué les composantes de traduction textuelle et vocale selon un cadre d'évaluation structuré. Chaque groupe a reçu 20 questions, le Groupe 2 ayant généré des questions supplémentaires spécifiques au domaine en fonction de son expertise clinique. Les critères d'évaluation se sont concentrés sur trois aspects clés:

1. Exactitude des informations sur les médicaments – L'exactitude et l'exhaustivité des informations relatives aux médicaments conservées dans la sortie traduite.

2. Exactitude des résultats linguistiques – La justesse des traductions dans les langues cibles (yorouba, igbo et haoussa).

3. Structure du produit/de l'achèvement – Cohérence, structure grammaticale et exhaustivité du produit final.

## 4.2 Information sur les médicaments dans les langues locales

Pour la traduction de texte, les résultats ont été enregistrés séparément pour chacune des trois langues (yoruba, igbo et haoussa) et agrégés entre les trois évaluateurs. Le score moyen global pour la traduction de texte était de (73 %), indiquant une grande exactitude et exhaustivité dans la capacité du système à traduire les informations liées aux médicaments.

La langue yoruba a obtenu les scores les plus élevés (80 %), montrant une forte exactitude en matière de fluidité linguistique et de rétention d'informations sur les médicaments. Le haoussa suivait de près, tandis que l'igbo affichait une performance légèrement inférieure, notamment en ce qui concerne l'exactitude des informations sur les médicaments, où il a enregistré le score le plus bas de 60 % dans une évaluation.

p05-01.png

Tableau 1 : Résumé de l'évaluation des résultats de traduction.

## 4.3 Sortie vocale d'information sur les médicaments (TTS)

Pour la génération de la parole, le score moyen dans toutes les langues était de 57 %, ce qui indique un niveau modéré d'exactitude et de structure de sortie par rapport à la traduction de texte. Igbo (70 %) était la langue la plus performante, montrant une forte exactitude de la sortie audio. Le yoruba a été le moins performant, avec un évaluateur lui attribuant 40 % en raison de problèmes de clarté de prononciation et de structure.

p05-02.png

Tableau 2 : Résumé de l'évaluation pour la sortie TTS.

## 5 Discussions

Cette étude visait à aborder le problème critique des erreurs de médication provenant de différentes barrières chez les praticiens de santé, les patients et les aidants, en soulignant l'importance d'informations sur les médicaments précises, accessibles et compréhensibles, particulièrement dans les contextes à faibles ressources. Elle s'est appuyée sur un système de génération augmentée par récupération (RAG) intégré avec des modèles open-source de langage, de traduction et de voix. Il a démontré un potentiel important pour améliorer la récupération et la compréhension de l'information sur les médicaments, contribuant ainsi à réduire les erreurs de médication. Le système peut servir d'assistant intelligent pour les professionnels de santé, leur permettant de conseiller les patients qui ne parlent que leur langue locale et renforçant ainsi la compréhension, l'observance et l'adhérence aux médicaments prescrits. Les résultats ont montré la performance robuste du processus de récupération et de la composante de traduction de texte. La plus haute exactitude a été atteinte pour la langue yoruba, avec une meilleure moyenne enregistrée pour la langue haoussa, indiquant une adaptabilité linguistique efficace du modèle multilingue. La performance modérée des traductions de textes en igbo, en particulier dans l’exactitude de l’information sur les médicaments, souligne la nécessité d’un entraînement supplémentaire ou d’un réglage fin du modèle linguistique sur des données spécifiques au domaine. Inversement, le composant Text-to-Speech (TTS) a présenté des performances plus variées. Les traductions audio de la langue Igbo ont montré la plus haute précision, indiquant une adaptation phonétique efficace et une clarté. En revanche, les sorties audio yoruba présentaient des performances inférieures, principalement en raison de problèmes de prononciation inhérents aux complexités tonales de la langue. Cela met en évidence le besoin critique d'améliorer les modèles TTS, en particulier pour les langues tonales, afin d'améliorer la compréhension de l'utilisateur et d'assurer une diffusion précise de l'information sur les médicaments.

## 6 Conclusion

Cette recherche montre que la mise en œuvre du RAG dans les systèmes de traduction multilingue et de synthèse vocale de texte pourrait améliorer la disponibilité, l'accessibilité et la compréhension des informations sur les médicaments, en particulier dans les contextes peu dotés. Ce résultat encourageant dans l'exactitude de la traduction du texte, les résultats des experts du domaine montrent encore la nécessité d'améliorer le système TTS. Cependant, cette recherche a prouvé qu'un système alimenté par RAG est un outil viable pour les efforts futurs visant à améliorer la compréhension des informations sur les médicaments et à réduire les erreurs de médication.

## Notes

1 PyMuPDF est une bibliothèque légère de parsing de PDF et de XPS https://pymupdf.readthedocs.io/, Requests est une bibliothèque HTTP simple et élégante https://docs.python-requests.org/, et BeautifulSoup est une bibliothèque Python pour le parsing et le scraping de HTML et XML https://beautiful-soup-4.readthedocs.io/.

2 https://www.langchain.com/

3 https://huggingface.co/intfloat/multilingual-e5-large

4 Hugging Face est une plateforme d'IA qui héberge une plateforme open-source de modèles, de jeux de données et d'outils d'apprentissage automatique. http://https://huggingface.co/

5 https://docs.trychroma.com/docs/overview/introduction

6 https://openai.com

7 https://huggingface.co/docs/transformers/model_doc/nllb

8 https://docs.spi-tch.com/getting-started/welcome

## Références

Mohamed Mahmoud Abdel-Latif, Hosny Ahmed Elewa, and Amal Abd El.Moneim Soliman El-Kholy. 2022. Perceptions and attitudes of hospital' prescribers towards drug information sources and prescribing practices. Brazilian Journal of Pharmaceutical Sciences, 58:e20498. Accessed: 2025-03-09.

Majed Al Jeraisy, Heba Alshammari, Mashael Albassam, Kholoud Al Aamer, and Mostafa A. Abolfotouh. 2023. Utility of patient information leaflet and perceived impact of its use on medication adherence. BMC Public Health, 23(488). Accessed: 2025-03-09.

S. Hu and 1 others. 2025. Natural language processing technologies for public health in africa: Scoping review. Journal of Medical Internet Research, 27:e68720.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. Retrieval-augmented generation for knowledge-intensive nlp tasks. arXiv preprint arXiv:200 ::contentReference[oaicite:0]index=0.

S. Liu and 1 others. 2025. Improving large language model applications in biomedicine with retrieval-augmented generation: a systematic review, meta-analysis, and clinical development guidelines. Journal of the American Medical Informatics Association (JAMIA). Ahead of print.

C. Miao and 1 others. 2024. Integration of retrieval-augmented generation (rag) in clinical practice: Enhancing clinical decision support and information retrieval in nephrology. Medicina, 60(3):445.

National Coordinating Council for Medication Error Reporting and Prevention. About medication errors. Accessed: 2025-03-09.

Brian O. Ogbonna and Ijeoma Mary-Ann Okoye. 2021. Utilization of drug information services in selected tertiary hospitals in enugu state, nigeria. Journal of Current Biomedical Research, 1(1):15–22. Accessed: 2025-03-09.

Ijeoma Okoye and Brian O. Ogbonna. 2022. Drug information services utilization in nigeria from 1980-2020: A narrative review of related studies. Journal of Current Biomedical Research, 2(4):380–390. Accessed: 2025-03-09.

J. Owoyemi and 1 others. 2025. "drug insights" – an open-source rag chatbot for medication lookup in africa. medRxiv preprint.

Frederick W. A. Owusu, Genevieve Naana Yeboah, Rahel Adutwiwah Aboagye, Cedric Dzidzor K. Amengor, and Philomena Entsie. 2020. The role of the patient information leaflet in patients' medication therapy: A case study within the kumasi metropolis of ghana. The Scientific World Journal, 2020:2489137. Accessed: 2025-03-09.

C. Pais and 1 others. 2024. Large language models for preventing medication direction errors in online pharmacies. Nature Medicine, 30(6):1574–1582.

Aleksandar Rašković, Maja Steinbach, Snežana Mugoša, Jovan Baljak, Dušan Prodanović, Stanislav Sabo, Dragica Bukumirić, Boris Milijašević, and Milica Paut Kusturica. 2024. Patient information leaflets: How do patients comprehend and understand drug information? Archives of Pharmacy Practice, 15(1):7–11. Accessed: 2025-03-09.

Pia Seidel, Bo Rolander, Anna L. Eriksson, Ulf Lindahl, Susanna M. Wallerstedt, Staffan Hägg, and Anders Kling. 2023. Drug information sources in professional work—a questionnaire study on physicians' usage and preferences (the drug information study). European Journal of Clinical Pharmacology, 79:767–774.

J. Sohn and 1 others. 2024. Rationale-guided rag for medical question answering. arXiv preprint arXiv:2411.00300.

V. Vinod and 1 others. 2021. Multilingual medical qa and information retrieval for rural health. In ICLR AI4PH Workshop.

World Health Organization. 2023. Global burden of preventable medication-related harm in health care: a systematic review. Technical report. Accessed: 2025-03-09.

C. Zakka and 1 others. 2023. Almanac — retrieval-augmented language models for clinical medicine. NEJM AI, 2(3).

## Annexe

## Annexe A: Capture d'écran Streamlit

p07-01.png

Figure 2 : Une image du système fonctionnant sur Streamlit avec un exemple de requête et de sortie.

## Annexe B: Dépôt GitHub

Le code source complet de ce projet est disponible à: https://bit.ly/RAGDRUGINFOLANGUAGE
