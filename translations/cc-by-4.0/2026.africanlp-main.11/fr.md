> Machine translation (fr) of "EduNaija AI Tutor: A Multi-Agent Retrieval-Augmented Generation System for Nigerian Curriculum Education" by Israel Olanrewaju Odeajo, Edifon Emmanuel Jimmy, https://aclanthology.org/2026.africanlp-main.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## EduNaija AI Tutor: Un système de génération augmentée par récupération multi-agents pour l'éducation des programmes d'études nigérians

Israel Olanrewaju Odeajo, Edifon Emmanuel Jimmy

**Affiliations**  
Israel Odeajo  
Edifon Jimmy  
WorldQuant University  
University of Benin  
  


## Résumé

L'accès équitable à une éducation de qualité reste un défi critique au Nigeria, où des millions d'élèves se préparent annuellement à des examens standardisés (WAEC, NECO, JAMB) avec un accès limité à un tutorat personnalisé. Cette recherche présente EduNaija AI Tutor, un système multi-agent Retrieval-Augmented Generation (RAG) conçu pour démocratiser le soutien éducatif aligné sur les programmes nigérians. Le système intègre l'IA conversationnelle avec la réponse aux questions basée sur des documents, la génération automatisée d'évaluations et le support multilingue pour l'anglais, le yoruba, le hausa et l'igbo. En utilisant LangChain pour l'orchestration des agents et FAISS pour la récupération vectorielle, le système permet aux élèves d'interagir avec le contenu éducatif par le biais de requêtes en langage naturel tout en maintenant la pertinence culturelle. L'évaluation préliminaire démontre la capacité du système à fournir des explications alignées sur le programme d'études et à générer des évaluations de la pratique.

## 1 Introduction

Malgré l'augmentation des inscriptions dans l'enseignement secondaire et supérieur, l'accès à un soutien éducatif de qualité au Nigeria reste très inégal. Chaque année, plus de deux millions de candidats s'inscrivent à l'examen Joint Admissions and Jamb (JAMB) (Joint Admissions and Matriculation Board, 2023 ; West African Examinations Council, 2022). Cependant, le tutorat structuré est disproportionnellement concentré dans les centres urbains (UNESCO, 2023).

Le tutorat privé coûte généralement entre 5 000 ¤ et 50 000 ¤ par mois, ce qui représente une barrière financière importante (Banque mondiale, 2022). Bien que les grands modèles de langage (LLMs) offrent des solutions évolutives, les modèles génériques manquent souvent d'une adhérence stricte aux programmes locaux (Adelani et al., 2022). Nous présentons EduNaija AI Tutor, un cadre de systèmes localisés conçu pour résoudre le manque de tutorat multilingue aligné sur le programme d'études pour les examens nationaux nigérians.

## 2 Contexte et travaux connexes

## 2.1 L'IA dans l'éducation

Les systèmes de tutorat intelligents (ITS) sont passés de systèmes basés sur des règles à des tuteurs alimentés par LLM (Woolf, 2010). Alors que des outils comme Khanmigo (Khan Academy, 2023) utilisent des LLM, ils sont principalement conçus pour les programmes occidentaux, laissant une lacune dans les systèmes alignés sur les structures d'examen africaines comme WAEC.

## 2.2 Génération augmentée par récupération (RAG)

Les LLMs souffrent souvent d'hallucination. RAG remédie à cela en ancrant les réponses dans des documents d'autorité (Lewis et al., 2020). Bien qu'appliqué dans des domaines scientifiques (Liu et al., 2025), son application aux curricula nationaux africains reste peu explorée.

## 3 Méthodologie

## 3.1 Architecture système

Le système utilise une architecture hiérarchique multi-agents. L'orchestrateur principal agit comme un hub central, classifiant l'intention de l'utilisateur et acheminant les requêtes vers des agents spécialisés.

## 3.2 Pipeline de traitement des données

Pour garantir la pertinence, le système permet aux utilisateurs de télécharger des documents d'étude spécifiques. Le texte est extrait via PyMuPDF et divisé en utilisant RecursiveCharacterTextSplitter (size=1024, overlap=100). Les fragments sont convertis en plongements vectoriels à l'aide de text-embedding-ada-002 d'OpenAI et stockés dans FAISS.

## 4 Évaluation et résultats

## 4.1 Configuration d'évaluation

Nous avons recruté N = 50 évaluateurs professionnels dans trois départements pour évaluer le système (Tableau 1).

p02-01.png

Figure 1 : Architecture multi-agents d'EduNaija acheminant l'intention vers des outils spécialisés.

p02-02.png

Tableau 1 : Démographie des 50 évaluateurs répartis selon les principaux départements académiques.

## 4.2 Performance multilingue

Le tableau 2 résume les scores agrégés basés sur l'exactitude linguistique et l'alignement avec le programme.

p02-03.png

Tableau 2 : Résumé de l'évaluation par des experts montrant les performances à travers les langues.

## 5 Conclusion

EduNaija démontre que les systèmes RAG multi-agents peuvent combler efficacement le fossé éducatif au Nigeria. Les travaux futurs se concentreront sur l'ajustement fin des modèles open-source sur des corpus éducatifs africains natifs afin de réduire la dépendance à la traduction.

## Limites

Une limitation principale est la dépendance à la traduction. De profondes nuances en Yoruba ou en Igbo peuvent être perdues lors de la traduction en anglais pour le raisonnement.

## Considérations éthiques

Il y a un risque que les élèves s'appuient uniquement sur l'IA. Nous étiquetons explicitement l'outil comme un supplément, pas un remplacement pour la scolarité.

## Références

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Hassan Muhammad, Peter Nabende, and Cheikh M. B. Dione. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4488-4508.

Joint Admissions and Matriculation Board. 2023. Annual registration statistics and examination report. Technical report, JAMB, Abuja, Nigeria.

Khan Academy. 2023. Khanmigo: AI-powered teaching assistant and tutor. Online resource.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems (NeurIPS), volume 33, pages 9459-9474.

S. Liu and 1 others. 2025. Improving large language model applications in biomedicine with retrieval-augmented generation: A systematic review, metaanalysis, and clinical development guidelines. Journal of the American Medical Informatics Association (JAMIA).

UNESCO. 2023. Global education monitoring report: Technology in education. Technical report, UNESCO, Paris, France.

West African Examinations Council. 2022. Waec syllabus and regulations for west african senior school certificate examination. Technical report, WAEC, Lagos, Nigeria.

Beverly Park Woolf. 2010. Building Intelligent Interactive Tutors. Morgan Kaufmann.

World Bank. 2022. Nigeria poverty assessment 2022: A better future for all nigerians. Technical report, The World Bank Group.

## Une interface système

L'interface EduNaija est conçue pour une accessibilité sur divers appareils. Comme le montre la figure 2, les étudiants peuvent interagir via une interface basée sur le chat qui prend en charge le téléchargement de documents et la sélection de la langue.

p03-01.png

Figure 2 : Interface principale de chat affichant la sélection de langue et le panneau de téléchargement de documents.

## B Reproductibilité

Pour faciliter les recherches futures, nous avons rendu notre travail open-source. Le code source complet et les cahiers d'implémentation sont disponibles à l'adresse: https://github.com/Eddy-Emmanuel/EduNaija-LLM.
