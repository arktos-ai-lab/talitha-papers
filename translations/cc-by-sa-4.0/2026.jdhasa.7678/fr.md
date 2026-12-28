> Machine translation (fr) of "ParlaMint-TZ: ParlaMint-ready Corpus of Tanzanian Hansards" by Beata Wójtowicz, Maciej Ogrodniczuk, Michał Rudolf, Dariusz Czerski, https://upjournals.up.ac.za/index.php/dhasa/article/view/7678, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ParlaMint-TZ: Corpus de hansards tanzaniens prêt pour ParlaMint

Beata Wójtowicz, Maciej Ogrodniczuk, Michał Rudolf, Dariusz Czerski

**Affiliations**  
Beata Wójtowicz  
Maciej Ogrodniczuk  
University of Warsaw  
Michał Rudolf  
Dariusz Czerski  
  
Institute of Computer Science  
Polish Academy of Sciences  


## Résumé

Cet article présente ParlaMint-TZ, un corpus parlementaire standardisé construit à partir des Hansards tanzaniens couvrant la période de 2003 à 2025, ainsi que des archives sélectionnées à partir de 1975. Composée de 1 642 documents PDF non structurés (près de 300 000 pages) et d’environ 90 millions de mots, principalement en swahili et occasionnellement en anglais, cette ressource permet une recherche systématique à grande échelle sur le discours parlementaire, la communication politique et les pratiques multilingues. Pour surmonter l'hétérogénéité structurelle, les noms de locuteurs inconsistants et les annotations non verbales, un pipeline de traitement open source et déterministe à base de règles a été développé en utilisant l'architecture ParlaMint-PL pour extraire les métadonnées et structurer les comptes rendus au format TEI XML conforme à ParlaMint. Enfin, le corpus est intégré dans une plateforme en ligne offrant des capacités de recherche en texte intégral, de surbrillance de termes et de rendu de transcriptions structurées, permettant d'intégrer les données parlementaires africaines dans un écosystème de recherche mondialement interopérable.

## 1 Introduction

Le corpus ParlaMint (Erjavec et al., 2023, 2025) fournit des données parlementaires multilingues et comparables couvrant 29 pays et régions autonomes européens, englobant plus d'un milliard de mots. Ce format repose sur un schéma TEI XML cohérent et strictement défini, imposant un encodage uniforme pour le contenu ainsi que des métadonnées riches concernant les intervenants (y compris l'affiliation partisane, les rôles et fonctions), ainsi que l'organisation structurelle des sessions parlementaires (comme les titres, les annotations du transcripteur et les incidents non verbaux).

Bien qu'une étude existante ait évalué la faisabilité de coder des procédures parlementaires non européennes (sud-africaines) dans le schéma TEI ParlaMint standardisé (Ogrodniczuk, 2024), elle n'a utilisé qu'une seule transcription de session sélectionnée au hasard en anglais, servant d'expérience pilote à petite échelle. L'application du schéma de ParlaMint aux données tanzaniennes est destinée à être la première expérience à une échelle beaucoup plus grande.

La principale contribution de cet article est un flux de travail documenté et basé sur des règles pour transformer les Hansards parlementaires tanzaniens (Bunge) de documents PDF hétérogènes en un corpus TEI XML compatible avec ParlaMint. Le corpus qui en résulte constitue la principale ressource de données, tandis que la plateforme web fournit un moyen d’accéder et de rechercher le matériel traité. Au-delà de la présentation de la ressource elle-même, l'article identifie des défis spécifiques au domaine dans l'identification des intervenants, la segmentation structurelle et l'interprétation des éléments parenthétiques, offrant des perspectives pratiques pour étendre ParlaMint aux comptes rendus parlementaires d'autres contextes africains.

## 2 Source des données

## 2.1 Description des ensembles de données et travaux connexes

Le projet vise à créer un corpus de textes cohérent et unifié des Procès-Verbaux du Parlement Tanzanien (Hansards), qui sont librement disponibles en ligne via le site web du Parlement de Tanzanie.

La collection actuelle comprend 1 642 documents uniques couvrant la période de 2003 à 2025. Ensemble, ces documents représentent près de 300 000 pages A4 au format PDF et environ 90 millions de mots, faisant de la collection une ressource substantielle pour l'étude du discours parlementaire, de l'usage de la langue, de la communication politique et du changement socio-politique en Tanzanie. En plus des documents contemporains, la collection comprend deux fichiers d'archives documentant les procédures parlementaires des 6–8 novembre 1975. Bien que ces documents d'archives soient limités en portée, ils fournissent un point de référence historique important et peuvent contribuer à étendre la couverture temporelle du corpus à l'avenir.

Le Parlement tanzanien se réunit actuellement quatre fois par an, chaque session parlementaire comprenant plusieurs séances – chacune étant notée dans des documents distincts. Les hansards qui en résultent documentent les débats, les discours, les interventions et d’autres formes de discours parlementaire, offrant un compte rendu détaillé de la communication politique et institutionnelle au fil du temps. Le swahili est la langue principale des débats parlementaires et la langue de travail officielle du Parlement, tandis que l'anglais est également utilisé occasionnellement, en particulier dans des déclarations individuelles ou des contextes de communication spécifiques. Le caractère bilingue du matériel rend le corpus particulièrement pertinent pour la recherche sur le discours parlementaire multilingue et les pratiques linguistiques en Tanzanie.

Le projet fournira donc un corpus structuré et standardisé qui regroupe des documents parlementaires de différentes périodes en une seule ressource orientée recherche. L'alignement de la collection avec le schéma ParlaMint facilitera l'interopérabilité avec d'autres corpus parlementaires et permettra des recherches comparatives entre pays, langues et systèmes politiques.

À ce jour, les hansards parlementaires tanzaniens ont été utilisés dans un certain nombre d’études linguistiques et discursives, notamment des recherches sur le choix de la langue et le changement de code (Dzahene-Quarshie, 2011), ainsi que sur l’argumentation et le discours parlementaires (Msagalla et Visser, 2021) et (Msagalla, 2020). Cependant, les études précédentes se sont généralement appuyées sur des transcriptions sélectionnées, des débats parlementaires individuels ou des périodes limitées plutôt que sur un corpus complet, structuré de manière cohérente couvrant le compte rendu parlementaire sur une période prolongée. Une sélection limitée des comptes rendus parlementaires tanzaniens de 2004–2006 est également incluse dans le Helsinki Corpus of Swahili 2.0. Le présent projet vise donc à rassembler un corpus sensiblement plus important de matériel et à le rendre disponible dans un format standardisé, interopérable, adapté à la recherche systématique basée sur les corpus.

## 2.2 Mise en page et prétraitement des documents

Le processus de préparation des données a impliqué l'extraction automatisée à la fois du contenu textuel et des métadonnées, y compris la date de la session, le numéro de séance et les heures de début et de fin. Bien que les documents partagent une structure globalement reconnaissable, les variations dans les métadonnées, les étiquettes des intervenants et les annotations ont nécessité un traitement supplémentaire lors de la préparation du corpus.

Les fichiers ont une structure claire et bien organisée.

Les principaux défis se sont posés dans l'identification et la normalisation des orateurs et dans l'interprétation de divers types d'informations non verbales et parenthétiques intégrées dans les débats.

Aux fins du corpus, des textes de la partie pertinente de la procédure ont été inclus. Ces textes apparaissent généralement sous des titres tels que Maswali na Majibu (« Questions et réponses »), Taarifa ya Spika (« Déclaration du Président »), Maswali kwa Waziri Mkuu (« Questions au Premier ministre »), Mwongozo wa Spika (« Guide du Président »), etc., qui devaient être reconnus. Le préambule contient généralement des informations sur la prière et une liste de documents déposés devant le Parlement, à savoir Hati zilizowasilishwa mezani («Documents soumis / déposés sur la table»). Ces documents apparaissent après la section des questions-réponses et prennent également la forme de discussions. Le corps principal des actes est divisé en questions et réponses numérotées, chacune pourvue d'un titre, comme par exemple Na. 53 Ujenzi Kwenye Maeneo ya Wazi Mji wa Himo ('No. 53: Construction sur un terrain ouvert dans la ville de Himo').

## 2.3 Normalisation des locuteurs et hétérogénéité structurelle

Les locuteurs sont identifiés de manière très variable. Dans certains cas, ils sont représentés par un titre honorifique, comme Mhe. (de Mheshimiwa, un titre honorifique à peu près équivalent à 'Honourable'), suivi de leur nom complet, comme dans MHE. AUGUSTINO M. MASELE. Dans d'autres cas, le nom est précédé d'un titre supplémentaire ou d'une désignation professionnelle, comme DKT. (Daktari, 'Docteur') ou KAPT. (Kapteni, 'Capitaine'). La position officielle ou le rôle institutionnel de l'orateur peut alors être fourni après le nom. Cependant, les orateurs ne sont pas toujours identifiés par leur nom personnel. Dans certains cas, seule leur position officielle est donnée, par exemple WAZIRI WA NCHI, OFISI YA RAIS (UTUMISHI), tandis que dans d'autres cas, l'intervenant est identifié uniquement de manière générique comme MBUNGE FULANI ('un certain Membre du Parlement').

Une complication supplémentaire survient lorsqu'une personne parle au nom d'une autre personne ou institution et est identifiée en conséquence. Par exemple, un orateur peut être représenté comme WAZIRI WA NCHI, OFISI YA RAIS (UTUMISHI) (K.n.y. OFISI YA WAZIRI MKUU), indiquant que la déclaration est faite au nom d'un autre bureau ou institution. La relation entre le nom de l'orateur et leur position officielle s'exprime également de différentes manières. Le nom peut précéder la position, la suivre après un tiret, ou apparaître entre parenthèses. Les exemples incluent NAIBU WAZIRI WA FEDHA – MHE. ADAM K. MALIMA et NAIBU WAZIRI WA NISHATI NA MADINI (MHE. CHARLES M. KITWANGA). Par conséquent, l'identification de l'orateur exige plus que la simple reconnaissance des noms personnels : il s'agit de distinguer entre les noms, les titres honorifiques et professionnels, les fonctions parlementaires ou gouvernementales et l'information indiquant qu'une personne parle au nom d'un autre individu ou d'une autre institution.

Une autre difficulté est l'orthographe incohérente des noms personnels. La même personne peut apparaître dans les Hansards avec des variations dans l'orthographe de son prénom, de son nom de famille, ou des deux. Ces incohérences peuvent impliquer des différences dans la capitalisation, l'orthographe, ou la représentation de noms particuliers et elles peuvent rendre difficile de déterminer si des formes écrites différentes se réfèrent à la même personne. Cette situation est particulièrement problématique lorsqu'il s'agit d'établir un inventaire cohérent des orateurs et de relier toutes les interventions d'une personne donnée aux différentes séances et sessions. Par conséquent, l'identification des locuteurs peut nécessiter non seulement la reconnaissance des titres et des rôles institutionnels, mais aussi la comparaison et la normalisation des formes de noms variants. La procédure de normalisation devrait donc distinguer entre l'extraction de l'étiquette originale de l'orateur, l'identification de ses éléments constitutifs (par exemple, les titres honorifiques, les noms personnels et les postes institutionnels) et l'attribution d'un identifiant normalisé de l'orateur lorsque les preuves disponibles appuient une telle décision. Les cas ambigus doivent être conservés pour un examen manuel ou marqués explicitement comme non résolus plutôt que fusionnés automatiquement.

Un autre défi consistait en l'identification des commentaires et autres types d'informations non verbales intégrées dans les comptes rendus parlementaires. Ceux-ci comprennent des indications des réactions du public, telles que makofi ('applaudissement') et kicheko ('rire'), qui apparaissent généralement entre parenthèses dans le texte. De tels éléments doivent être distingués du contenu réellement parlé et représentés de manière appropriée dans le corpus.

L'utilisation des parenthèses, cependant, n'est pas restreinte aux commentaires ou aux réactions du public. Le matériel parenthétique est également utilisé à diverses autres fins, y compris les abréviations et leurs expansions, les formes alternatives de noms, les noms d'institutions ou d'organisations et les informations supplémentaires explicatives ou clarifiantes. Par conséquent, l'identification du matériel parenthétique ne peut pas être basée uniquement sur sa mise en forme. Au lieu de cela, sa fonction doit être déterminée à partir du contexte afin de distinguer les commentaires authentiques et les réactions du public de l'information éditoriale ou explicative et du matériel qui fait partie de l'énoncé de l'orateur.

## 3 Pipeline de traitement des données

Le pipeline de traitement développé pour transformer les transcriptions du Parlement de Tanzanie en format ParlaMint emploie une approche traditionnelle à base de règles. Le cadre de conversion exploite l'architecture de code existante du pipeline ParlaMint-PL combinée à des heuristiques de reconnaissance de modèles sur mesure qui identifient, segmentent et étiquettent de manière déterministe des éléments standard dans le texte de transcription source, y compris les attributions des orateurs, les événements procéduraux, les notes de métadonnées et le contenu des énoncés parlés.

Bien que les grands modèles de langage (LLM) aient démontré de fortes capacités dans les tâches générales de transformation de texte, leur application à la conversion exacte et conforme au schéma TEI/XML pour des corpus parlementaires peu dotés présente des limitations structurelles distinctes telles que l'absence de schéma précis et de connaissances spécifiques à la tâche, l'absence de données d'entraînement spécifiques au domaine ou l'incapacité à inférer des conventions structurelles non vues. Trois exemples clés des procédures parlementaires tanzaniennes illustrent ces exigences spécifiques au domaine :

1. Dans les transcriptions sources, les questions parlementaires commencent par un titre numéroté suivi du corps de la question. Lors de la conversion, ces éléments doivent être consolidés en un seul paragraphe et transformés en un élément <note> formel représentant les métadonnées de la question.

2. Les énoncés parlés contiennent fréquemment des indicateurs de délégation explicites, tels que: MHE. OLIVER D. SEMUGURUKA K.n.y. MHE. ERIC J. SHIGONGO aliuliza. La conversion à base de règles doit explicitement dissocier la mention de délégation de l'attribution du locuteur principal.

3. En plus des transformations structurelles, le traitement parlementaire nécessite une gestion robuste des variations de formatage et des erreurs typographiques dans les en-têtes structurels (par exemple, les identifiants de session avec des fautes d'orthographe).

Bien qu'un LLM puisse facilement générer des expressions régulières pour les correspondances de modèles canoniques, il ne parvient pas à gérer les variations typographiques imprévues dans un pipeline automatisé. Puisque la génération de LLM est isolée de l'exécution, elle ne peut pas s'adapter dynamiquement pendant le traitement d'exécution. Résoudre de telles questions avec les LLMs nécessiterait soit des étapes de prétraitement de normalisation de texte (où la correction automatique OCR/orthographe peut encore introduire des erreurs), soit des corrections manuelles approfondies.

En revanche, notre pipeline déterministe utilise une boucle de rétroaction contrôlée : les fichiers non capturés ou mal alignés sont automatiquement signalés lors de la conversion par lots, permettant aux heuristiques cibles d'être mises à jour de manière itérative ou à des cas particuliers d'être corrigés manuellement. Cela garantit une conformité totale à la norme ParlaMint tout en maintenant un meilleur contrôle sur l'intégrité des données.

## 4 Navigation et recherche dans le Corpus

Le corpus a été mis à disposition via une interface web légère avec des capacités de recherche en texte intégral et un rendu structuré des transcriptions.

L'interface utilisateur du système est dotée d'un en-tête de navigation supérieur permanent qui permet d'accéder directement aux principaux modules de la plateforme : le moteur de recherche en texte intégral (Recherche) et les archives de documents (Documents).

## 4.1 Moteur de recherche de texte intégral

Le sous-système de recherche permet aux utilisateurs d'effectuer des requêtes à travers le corpus. La figure 1 montre l'interface de recherche après l'exécution d'une requête pour le mot swahili alichagua ("il/elle a choisi").

p04-01.png

Figure 1 : L’interface de recherche en texte intégral affichant les résultats de la requête, les compteurs de résultats, les termes mis en évidence dans le contexte et les liens de métadonnées vers les séances individuelles.

La vue de recherche intègre plusieurs fonctionnalités clés pour faciliter la récupération efficace de l'information:

Le compteur de résultats affiche le nombre total d'entrées correspondantes trouvées dans la base de données (par exemple « 20 éléments »).

La vue Key-Word-in-Context (KWIC) présente des fragments de texte contextuels autour des termes de requête correspondants, permettant aux utilisateurs d'évaluer la pertinence sans ouvrir les documents complets.

Mise en surbrillance visuelle des termes de requête correspondant à la chaîne de recherche.

Hyperlien de session pour chaque entrée de résultat (à la position correspondante sur la page de transcription).

## 4.2 Vue structurée des transcriptions

L'archive de documents présente un index des séances et permet de restituer le compte rendu d'une séance individuelle. Comme l'illustre la Figure 2, l'interface délimite les intervenants, les en-têtes procéduraux et le dialogue.

p04-02.png

Figure 2 : La vue structurée des transcriptions montrant les tours de parole, les questions parlementaires et le débat officiel.

Le module de rendu des transcriptions préserve les éléments structurels essentiels du débat parlementaire:

En-tête de session et de séance avec des métadonnées de niveau macro, y compris le numéro de session, le numéro de séance et la date.

Rôles et noms des intervenants sont stylisés comme des en-têtes de section (dans la Fig. 2 : Mwenyekiti pour le Président et Mhe. Oran M. Njeza pour les Députés, où Mhe. est l'abréviation de Mheshimiwa / Honorable).

Le balisage de contenu avec les numéros de questions officiels, les références de circonscription et les réponses des représentants du gouvernement.

## 5 Conclusions et prochaines étapes

Ce projet présente un flux de travail à grande échelle pour transformer les Hansards du parlement tanzanien de documents PDF non structurés en un corpus standardisé compatible avec ParlaMint, offrant de nouvelles opportunités pour la recherche à grande échelle sur le discours parlementaire, l'usage linguistique, la communication politique et le changement socio-politique en Tanzanie.

Une contribution centrale du projet est le développement d'un pipeline de traitement open source qui combine l'extraction automatisée de métadonnées, l'analyse syntaxique de PDF sensible à la mise en forme, l'identification des intervenants et des tours de parole et la conversion en XML TEI ParlaMint. Une attention particulière a été requise pour la normalisation de l'information sur les orateurs et l'interprétation des éléments entre parenthèses, qui se sont révélés être parmi les aspects les plus hétérogènes des documents sources. La représentation qui en résulte préserve les distinctions entre les locuteurs, les rôles institutionnels, le contenu parlé et les informations procédurales ou non verbales tout en fournissant une structure cohérente adaptée au traitement informatique ultérieur.

L'utilisation du schéma ParlaMint rend également le matériel tanzanien interopérable avec d'autres corpus parlementaires. Cela est particulièrement important pour la recherche comparative, car cela permet d'étudier le discours parlementaire tanzanien aux côtés des données parlementaires d'autres pays et contextes linguistiques. En même temps, le corpus constitue une ressource précieuse pour la recherche sur le swahili, y compris les études sur le discours parlementaire multilingue, l'alternance codique, le vocabulaire politique, l'argumentation et les changements dans l'utilisation de la langue au fil du temps.

Plusieurs aspects de la ressource restent ouverts à un développement ultérieur. En particulier, une normalisation plus complète des locuteurs et la liaison des noms de locuteurs variants pourraient améliorer la cohérence de l'inventaire des locuteurs. L'annotation morphologique augmenterait également considérablement l'utilité du corpus pour la recherche linguistique. Cependant, l'absence d'un analyseur morphologique approprié sous licence ouverte limite actuellement cette possibilité. En attendant, la recherche basée sur les expressions régulières et d'autres techniques de requête de corpus peuvent fournir une solution pratique pour étudier des modèles morphologiques sélectionnés dans la langue swahili hautement agglutinante.

Plusieurs limitations techniques doivent être reconnues. La conversion de documents parlementaires du format PDF au format TEI XML structuré présente des défis liés à la mise en page des documents, à l'identification des orateurs et à la représentation cohérente des travaux parlementaires. Certaines ambiguïtés dans les documents sources peuvent donc rester non résolues. Ces limites doivent être prises en compte lors de l'interprétation et de la réutilisation du corpus et soulignent la nécessité d'améliorer encore le flux de travail de conversion et les procédures de validation.

La réutilisation et la redistribution des documents sources et des données de corpus dérivées dépendent également des conditions de droit d'auteur et de licence applicables. La disponibilité des documents sur le site web du Parlement n'implique pas nécessairement l'autorisation de les redistribuer. Nous travaillons actuellement à clarifier les conditions de droit d'auteur et de licence régissant l'utilisation et la redistribution des documents sources et des données de corpus dérivées. Les conditions applicables doivent être clairement documentées une fois qu'elles ont été établies.

Les travaux futurs se concentreront donc sur l'extension de l'annotation linguistique du corpus, l'amélioration de la normalisation des locuteurs et le développement de fonctionnalités de recherche et d'analyse plus avancées. La disponibilité du pipeline de traitement et de la représentation standardisée du corpus devrait également faciliter l'extension de la ressource à des années parlementaires supplémentaires et, potentiellement, à d'autres corpus parlementaires africains. À cet égard, le projet démontre que le cadre ParlaMint peut servir de base pratique pour intégrer les données parlementaires provenant de contextes linguistiques et géographiques sous-représentés dans un écosystème plus large de ressources linguistiques parlementaires interopérables.

## Remerciements

La soumission a été soutenue par CLARIN ERIC – European Research Infrastructure Consortium: Common Language Resources and Technology Infrastructure (période : 2024–2026) financé par le ministère polonais de la Science et de l'Enseignement supérieur (Programme : « Soutien à la participation des équipes scientifiques polonaises dans les projets d'infrastructure de recherche internationale »), numéro d'accord 2024/WK/01.

## Notes

1 https://www.parliament.go.tz/hansard

2 Voir http://parlamint-tz.ipipan.waw.pl/

## Références

Josephine Dzahene-Quarshie. 2011. Language Policy, Language Choice and Language Use in the Tanzanian Parliament. Legon Journal of the Humanities, 22:27–69.

Tomaž Erjavec, Matyáš Kopp, Nikola Ljubešić, Taja Kuzman, Paul Rayson, Petya Osenova, Maciej Ogrodniczuk, Çağrı Çöltekin, Danijel Koržinek, Katja Meden, Jure Skubic, Peter Rupnik, Tommaso Agnoloni, José Aires, Starkaður Barkarson, Roberto Bartolini, Núria Bel, María Calzada Pérez, Roberts Dar ' gis, and 18 others. 2025. ParlaMint II: Advancing Comparable Parliamentary Corpora across Europe. Language Resources and Evaluation, 59:2071–2102.

Tomaž Erjavec, Maciej Ogrodniczuk, Petya Osenova, Nikola Ljubešić, Kiril Simov, Andrej Pančur, Michał Rudolf, Matyáš Kopp, Starkaður Barkarson, Steinþór Steingrímsson, Çağrı Çöltekin, Jesse de Does, Katrien Depuydt, Tommaso Agnoloni, Giulia Venturi, María Calzada Pérez, Luciana D. de Macedo, Costanza Navarretta, Giancarlo Luxardo, and 9 others. 2023. The ParlaMint Corpora of Parliamentary Proceedings. Language Resources and Evaluation, 58:415–448.

Brighton Msagalla. 2020. Argumentation involving account-giving and self-presentation in Tanzanian parliamentary debates: A pragma-dialectical perspective. Ph.D. thesis. Stellenbosch University, South Africa.

Brighton Msagalla and Marianna Visser. 2021. Agendasetting through Topic Shift in Tanzanian Parliamentary Debate: The Derailment of Strategic Manoeuvring. Southern African Linguistics and Applied Language Studies, 39(4):327–337.

Maciej Ogrodniczuk. 2024. Towards Including South African Hansard Papers in the ParlaMint Schema. Journal of the Digital Humanities Association of Southern Africa, 5(1).
