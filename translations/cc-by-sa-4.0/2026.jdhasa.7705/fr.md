> Machine translation (fr) of "Archival ASR for African Broadcasting: Automatic Transcription of VOA African-Language Audio" by Ernst Augustus Petrus van Gassen, https://upjournals.up.ac.za/index.php/dhasa/article/view/7705, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ASR pour les archives de la diffusion africaine : Transcription automatique des audios de la VOA en langues africaines

Ernst Augustus Petrus van Gassen

**Affiliations**  
Ernst van Gassen  
Independent researcher at Arktos AI Lab  
The Netherlands  
[address removed]  
ORCID 0009-0000-0314-6441

## Résumé

domaine, Whisper, MMS

Voice of America (VOA) diffuse en langues africaines depuis plus de six décennies grâce à des services linguistiques dédiés : des salles de rédaction produisant chacune du contenu radio, télévisuel et web dans une langue. Sa propre production est dans le domaine public en vertu de la loi américaine, car les œuvres des employés du gouvernement fédéral américain ne sont pas protégées par le droit d'auteur américain. La fermeture de la division Afrique de VOA en mars 2025 a gelé les archives. Nous parcourons les 16 services de langues africaines (Afaan Oromo, Amharique, Bambara, Français, Fulfuldé, Haoussa, Kinyarwanda et Kirundi, Lingala, Ndebele, Portugais, Sango, Shona, Somali, Swahili, Tigrinya et Wolof), ainsi que le créole haïtien. Nous transcrions les huit langues couvertes par le modèle de reconnaissance automatique de la parole Whisper d'OpenAI en 364 815 énoncés ; le haoussa (220,4 heures) et le portugais (235,7 heures) sont les plus importants. Le modèle de parole massivement multilingue (MMS) de Meta couvre toutes les langues de service à l'exception du ndebele, et nous ajoutons des transcriptions MMS d'échantillons de 3 000 segments pour l'Afaan Oromo, le Tigrinya, le Kinyarwanda et le Bambara. L'audio sur les pages modernes de VOA se charge via JavaScript et résiste aux outils de téléchargement standard; un système de gestion de contenu hérité récupère la plupart de ce que nous archivons. Sur FLEURS (Few-shot Learning Evaluation of Universal Representations of Speech), un banc d'essai de parole lue, MMS a un taux d'erreur de mots (WER) inférieur à celui de Whisper pour les six langues où les deux fonctionnent, de 14,0 à 44,3 % contre 35,2 à 157,9 % pour Whisper large-v3, et atteint 38,9 % sur le wolof et 63,9 % sur l'Afaan Oromo. Le réglage fin de Whisper-small sur des leçons audio du domaine public abaisse son WER pour deux des quatre langues, mais n'atteint pas large-v3. Sur l'archive elle-même, la qualité de la transcription suit la couverture de chaque langue dans le modèle de base. Nous publions l'audio, les métadonnées de provenance, les transcriptions avec des notes de qualité par langue, et le code du pipeline.

## Mots-clés

reconnaissance automatique de la parole, langues africaines, préservation archivistique, Voice of America, public

## 1 Introduction

La Voix de l'Amérique (VOA) a été créée en 1942 et, à son apogée, diffusait en 49 langues (USAGM, s.d.). VOA a organisé cette production par service linguistique: une salle de rédaction qui produit des contenus radio, télévision et web dans une seule langue pour un public. En août 2024, il y avait 16 services en langue africaine. Ils couvraient l'Afaan Oromo, l'Amharique, le Bambara, le Français (pour l'Afrique), le Fulfuldé, le Haoussa, le Kinyarwanda et le Kirundi (un service partagé), le Lingala, le Ndebele, le Portugais (pour l'Afrique), le Sango, le Shona, le Somali, le Swahili, le Tigrinya et le Wolof. Cet article étudie les enregistrements audio et vidéo et les pages d'articles que ces services ont publiés sur les sites Web de la VOA, que nous avons récupérés par crawling. Les employés de VOA sont des employés du gouvernement fédéral des États-Unis (US). Selon l'article 17 U.S.C. § 105, les œuvres réalisées par des employés du gouvernement fédéral des États-Unis dans le cadre de leurs fonctions ne sont pas protégées par le droit d'auteur américain, elles sont donc dans le domaine public : toute personne peut les copier et les réutiliser. Pour le propre matériel de VOA, il s'agit d'une base de réutilisation plus solide et plus claire que les étiquettes de licence Creative Commons (CC) que les agrégateurs tiers attachent parfois au contenu de VOA (voir van Gassen, 2026a).

En mars 2025, la division Afrique a cessé ses activités, et personne ne maintient désormais l'archive qui reste en ligne. Malgré son statut clair selon la loi américaine, il a peu été utilisé comme ressource de parole : aucune transcription n'existe, l'audio est dispersé à travers des milliers de pages d'articles, et la qualité de la reconnaissance automatique de la parole (ASR) varie largement selon la langue.

Nous apportons quatre contributions. Premièrement, nous constituons l'archive : nous parcourons les 16 services en langues africaines ainsi que le créole haïtien, y compris les pages d'un ancien système de gestion de contenu (CMS) qui diffusait les articles de VOA d'environ 2005 à 2016, et nous enregistrons la provenance par fichier. Deuxièmement, nous la caractérisons acoustiquement par le rapport signal sur bruit (RSB), la fraction de parole et la durée, ce qui permet de fixer des attentes réalistes pour la transcription. Troisièmement, nous transcrions les huit langues couvertes par le modèle de reconnaissance automatique de la parole Whisper d'OpenAI, ajoutons des échantillons du modèle Massively Multilingual Speech (MMS) de Meta pour quatre langues non couvertes par Whisper, et comparons quatre conditions de modèle sur FLEURS, le banc d'essai Few-shot Learning Evaluation of Universal Representations of Speech, qui fournit des transcriptions vérifiées par des humains de phrases de nouvelles lues. L’une des conditions est Whisper-small affiné sur AfriBase-Speech (van Gassen, 2026b), un corpus de leçons audio du domaine public du gouvernement américain pour les langues africaines, accepté à la conférence 2026 de la Digital Humanities Association of Southern Africa (DHASA). Quatrièmement, nous publions de l'audio, des métadonnées, des transcriptions et du code de pipeline.

Nous rapportons les taux d'erreur sous forme de taux d'erreur de mots (WER) : le nombre de substitutions, suppressions et insertions de mots nécessaires pour transformer la sortie du système en référence, divisé par le nombre de mots de référence. Comme les insertions sont comptées, le WER peut dépasser 100 % lorsqu'un système produit plus de mots incorrects que la référence n'en contient.

Notre cadrage est la préservation : la transcription automatique imparfaite d’une archive fermée est plus utile qu’aucune, à condition que ses modes de défaillance soient documentés par langue.

Le reste du document est organisé comme suit. La section 2 passe en revue les travaux connexes. La section 3 décrit comment l'archive a été assemblée et segmentée et donne ses statistiques. La section 4 présente les conditions de transcription, les résultats de FLEURS et la qualité des transcriptions des archives. La section 5 décrit l'état de l'archive après la fermeture en 2025, la section 6 la publication, et la section 7 les conclusions, suivies des limitations. L'annexe A donne les premières statistiques acoustiques, et l'annexe B donne les chiffres de pureté de l'écriture et des exemples de transcriptions.

## 2 Contexte et travaux connexes

## 2.1 VOA comme ressource linguistique

VOA a été principalement utilisé dans le traitement du langage naturel (NLP) comme une ressource de texte. Le projet Multilingual Open Text a collecté plus de 2,8 millions d'articles de presse de la VOA en 44 langues (Palen-Michel et al., 2022), publiés sous licence Creative Commons Attribution 4.0 (CC BY 4.0), qui permet une réutilisation si l'auteur est crédité, bien que le matériel source soit dans le domaine public. Les conditions d'utilisation de VOA stipulent que « tout le matériel texte, audio et vidéo produit exclusivement par la Voice of America est dans le domaine public », et excluent les contenus sous licence provenant d'agences de presse (wire) ainsi que les contenus tiers. Nous ne connaissons aucune étude systématique antérieure de reconnaissance automatique de la parole (ASR) sur les audios de langues africaines de la VOA.

## 2.2 Archives de radio et de radiodiffusion pour ASR

Les archives de diffusion sont une source établie de données de parole lorsque la parole lue ou crowdsourcée est rare. RadioTalk a transcrit des émissions de radio américaines à grande échelle à l’aide d’un système de reconnaissance standard (Beeferman et coll., 2019). Pour les langues africaines, Saeb et al. (2017) ont construit des systèmes de repérage de mots clés sur la radio communautaire ougandaise pour la surveillance humanitaire avec très peu de données transcrites. Doumbouya et al. (2021) ont utilisé des archives de radio d'Afrique de l'Ouest pour préentraîner des modèles de parole pour le Maninka, le Pular et le Susu. Kimanuka et al. (2023) ont publié 741 heures de radio congolaise non étiquetée ; le préentraînement sur celle-ci a réduit le WER du Lingala de 13,3 % pour une référence de réseau de neurones artificiels à délai temporel à 6,81 %. Ce corpus ne peut toutefois plus être reconstruit à partir de ses sources : 402 de ses 405 vidéos sources ne sont plus en ligne (van Gassen, 2026a). Des ressources antérieures ont également été construites pour les langues que nous étudions : Gauthier et al. (2016) ont collecté des données et construit des reconnaisseurs pour le swahili, le haoussa, l'amharique et le wolof, à partir de parole collectée plutôt que d'archives de diffusion. Notre travail diffère par sa source et son objectif. L'audio de la VOA est de domaine public selon la loi américaine, donc il peut être redistribué ainsi qu'utilisé. Nous transcrivons l'archive pour la préservation et la recherche plutôt que pour entraîner un seul reconnaisseur.

## 2.3 ASR multilingue pour les langues africaines

Whisper (Radford et al., 2023) couvre 99 langues, parmi lesquelles l'amharique, le haoussa, le lingala, le shona, le somali, le swahili et le yoruba, mais ses données d'entraînement pour celles-ci sont maigres. MMS étend la reconnaissance à plus de 1 100 langues avec un modèle partagé et de petits adaptateurs spécifiques à la langue (Pratap et al., 2024) ; ses données d'entraînement incluent les ensembles d'entraînement FLEURS. Les bancs d'essai de parole lue tels que FLEURS (Conneau et al., 2023), avec environ 12 heures par langue, et les corpus crowdsourcés tels que Common Voice (Ardila et al., 2020) sont les ensembles d'évaluation et d'entraînement habituels. Les travaux antérieurs sur les corpus pour des langues individuelles, tels que le corpus de parole lue amharique de Abate et al. (2005), précèdent ces modèles. Koenecke et al. (2024) montrent que Whisper hallucine parfois du texte sans aucun lien avec l'audio ; nous observons la même défaillance sur l'archive (Section 4.3). Plus récemment, Nahabwe et al. (2026) ont effectué un réglage fin de Whisper, XLS-R, MMS et W2v-BERT sur 1 à 400 heures de données pour 13 langues africaines ; ils rapportent que MMS et W2v-BERT sont plus efficaces en données à des niveaux de ressources très faibles et que Whisper performe le mieux à des niveaux de ressources moyennes. Notre comparaison zéro-shot FLEURS correspond à l'avantage de MMS là où il existe peu de données spécifiques à la langue, mais nous ne peaufinons pas MMS. van Gassen (2026b), accepté à cette conférence, propose des leçons audio du domaine public du gouvernement américain pour les langues africaines. Nous utilisons les modèles affinés de ce travail comme une condition d'évaluation.

p03-01.png

Tableau 1 : Les 17 services crawlés. « FLEURS » donne le code de l'ensemble de test lorsqu'il existe ; « Whisper » et « MMS » marquent la couverture linguistique dans Whisper et dans MMS (adaptateurs mms-1b-all). Les lignes vont des langues couvertes par Whisper aux autres. ∗ Publié au sein du site en français destiné à l'Afrique, voaafrique.com, sans domaine dédié.

## 3 Assemblage des archives

Le pipeline (Figure 1) commence par les adresses web (uniform resource locators, URLs) et les identifiants numériques (IDs) des articles de VOA. Le tableau 1 liste les 17 services que nous explorons, avec leurs codes de langue ISO 639-3 (codes de trois lettres de l'Organisation internationale de normalisation), et si Whisper et MMS couvrent chaque langue. Whisper en couvre neuf. MMS couvre tous sauf Ndebele, ce qui laisse Ndebele comme le seul service avec audio qu'aucun modèle que nous avons testé ne peut transcrire.

## 3.1 Trouver l'audio

Chaque service publie un index sitemap.xml qui répertorie les URL des articles. Nous recueillons toutes les URL des articles, les trions les plus récents en premier et essayons de télécharger des médias intégrés à partir de chaque page, d'abord via un lien direct dans la source de la page et autrement avec le téléchargeur yt-dlp. Le texte de l'article est sauvegardé, qu'un audio soit trouvé ou non.

Sur les pages modernes de VOA (identifiants d'articles supérieurs à environ six millions, à partir d'environ 2018), l'audio est inséré par JavaScript après le chargement de la page. La source du langage de balisage hypertexte (HTML) qu'un robot d'indexation reçoit contient uniquement un élément audio vide avec src="about:blank", et yt-dlp renvoie ensuite un fichier silencieux de substitution de 100,1 secondes. Une barrière de qualité rejette tout fichier plus silencieux que −40 décibels par rapport à la pleine échelle (dBFS) ou d'une durée de 100,1 ± 0,5 secondes. Après ce filtre, les pages d'articles modernes ne fournissent aucun audio utilisable pour aucun service que nous avons testé. Le service swahili intègre un flux radio en direct au lieu de clips par article, ce qui ne donne rien d'archivable non plus.

L'audio que nous récupérons provient principalement de editorials.voa.gov, l'ancien CMS, qui dessert des pages d'environ 2005 à 2016 avec des liens simples vers des fichiers audio MP3 et vidéo MP4. Nous l'atteignons en scannant les ID d'article dans l'ordre. Cet espace d'ID est partagé par chaque service de VOA dans le monde, y compris les services en arabe, ourdou et persan. Chaque page passe donc une barrière linguistique : son attribut HTML lang doit correspondre au service cible, et une page dont la langue ne peut pas être vérifiée est rejetée. En combinant le scan de l'ancien système avec l'énumération du plan du site, limité à 4 000 articles candidats par service, on récupère sensiblement plus d'audio que chaque source seule.

## 3.2 Segmentation et statistiques d’archives

Les fichiers téléchargés sont divisés en segments de longueur d'énoncé aux pauses. Les clips d'articles courts sont divisés à des silences d'au moins 600 millisecondes en dessous de -40 dBFS, et un segment est conservé s'il dure de 1 à 30 secondes, a un SNR d'au moins 6 décibels (dB) et est principalement de la parole. Le SNR est estimé à partir de l'énergie de trame, en comparant le quart le plus fort des trames de 20 millisecondes avec le quart le plus calme. Les enregistrements de radiodiffusion complète font rarement une pause aussi longue, donc pour eux nous divisons à des silences de 200 millisecondes en dessous de −38 dBFS et supprimons la limite inférieure du RSB ; la parole continue donne une faible estimation du RSB même lorsque l'enregistrement est propre (Annexe A).

p04-01.png

Figure 1 : Pipeline d'archivage, des URLs d'articles de VOA aux transcriptions publiées. Chaque étape enregistre sa décision par fichier dans les métadonnées de provenance.

Le haoussa, le portugais et le créole haïtien dominent (Tableau 2). La plage d'identifiants de l'ancien CMS, située autour de 3,8 à 4,5 millions, est riche en contenu en haoussa, et les services en portugais et en créole haïtien sont importants. Swahili, amharique, somali, shona et lingala produisent peu de segments malgré des milliers de fichiers, car la plupart de leurs fichiers sont de longues émissions continues. De tels enregistrements contiennent peu de pauses propres et peu de silence, donc peu de segments passent les filtres de segment. L'annexe A donne les médianes par langue à partir d'une première étape de caractérisation. Le français n'a récupéré aucun nouvel audio segmentable, car ses pages candidates ont soit dupliqué les crawls wolof, sango et fulfulde du même domaine, soit sont tombées dans la plage JavaScript.

Pour Afaan Oromo, Tigrinya, Kinyarwanda/Kirundi et Bambara, le crawl complet a enregistré 2 701, 2 374, 2 076 et 3 640 pages d'articles. Un deuxième crawl, limité à 120 fichiers multimédias par service, a trouvé des fichiers audio téléchargeables sur 40 à 59 % des pages qu'il a sondées (120 fichiers de 203 à 303 pages), et nous avons segmenté ces fichiers avec les paramètres de diffusion.

## 4 Transcription et évaluation

## 4.1 Conditions

Aucune transcription humaine des audios de VOA n'existe, donc nous ne pouvons pas mesurer le WER sur l'archive directement. Nous le mesurons sur le test FLEURS (Conneau et al., 2023), qui fournit des transcriptions vérifiées par des humains de phrases de nouvelles lues, et traitons le résultat comme un substitut. Quatre des langues transcrites (lingala, haoussa, swahili, amharique) ont à la fois un ensemble de test de FLEURS et des modèles réglés finement issus de l'article compagnon. Somali et Shona ont des sets de test FLEURS, mais aucun modèle affiné. FLEURS n'a pas d'ensemble de test en créole haïtien ou en portugais africain. Wolof et Afaan Oromo ont des ensembles de tests FLEURS mais pas de couverture Whisper.

Small zero-shot est Whisper-small (244 millions de paramètres) appliqué sans ajustement fin. Small fine-tuned est Whisper-small ajusté finement pendant 10 époques sur l'audio des leçons d'AfriBase-Speech (van Gassen, 2026b). Ces points de contrôle ont été entraînés sur des leçons audio segmentées aux pauses, avec des transcriptions Whisper large-v3 comme étiquettes d'entraînement. Les modèles finaux du document d'accompagnement suppriment en outre la parole de l'instructeur en anglais avant l'entraînement ; les transcriptions d'archives ici précèdent cette étape. Large-v3 zero-shot est Whisper large-v3 (1,55 milliard de paramètres) sans ajustement fin. Chaque condition Whisper décode avec la langue cible définie à l'avance plutôt que détectée automatiquement. MMS est mms-1b-all (1 milliard de paramètres), un modèle de classification temporelle connectionniste, avec l'adaptateur de la langue cible chargé et un décodage glouton sans modèle de langage. Tous les quatre sont notés avec la même normalisation du texte (minuscules, suppression de la ponctuation, réduction des espaces blancs). Pour transcrire l'archive, nous avons utilisé le modèle Whisper ajusté finement lorsqu'il existait et large-v3 sinon ; pour l'Afaan Oromo, le Tigrinya, le Kinyarwanda et le Bambara, nous transcrivons un échantillon aléatoire de 3 000 segments par langue (2,4 à 2,9 heures) avec MMS.

p04-02.png

Tableau 2 : Statistiques des archives, dans l'ordre du tableau 1. « Fichiers » compte les fichiers audio et vidéo téléchargés. Les segments et les heures sont indiqués là où la segmentation a été exécutée ; le ndebele a été segmenté, mais ne peut pas être transcrit. « Texte seulement » : toutes les pages candidates contenaient de l'audio chargé en JavaScript. bPages d'articles sauvegardées par l'exploration complète ; la part contenant de l'audio n'a pas été mesurée. cDeuxième exploration, plafonnée à 120 fichiers multimédias par service. a 33 segments de trois fichiers sources mal attribués sont exclus (section 4.3).

p05-01.png

Tableau 3: WER (%) sur le test FLEURS, dans l'ordre du tableau 1. Plus bas est meilleur; des valeurs supérieures à 100% signifient que la sortie contient plus d'erreurs que la référence a de mots. Le somali et le shona n'ont pas de modèle affiné; le wolof et l' Afaan Oromo ne sont pas couverts par Whisper. Le test Afaan Oromo ne comporte que 41 énoncés.

## 4.2 Résultats

L'ajustement fin de Whisper-small sur l'audio des leçons abaisse son WER pour le Lingala (89.9% à 78.2%) et le Swahili (73.2% à 52.1%), laisse le Hausa essentiellement inchangé, et augmente fortement l'Amharique (Tableau 3). Face au bien plus grand zero-shot large-v3, le petit modèle ajusté est moins performant pour chaque langue. L'écart est le plus large pour le Swahili, où large-v3 est déjà relativement fort (35.2%). Quelques heures de leçon audio réduisent la distance entre le petit et le grand modèle mais ne la ferment pas.

MMS a le WER le plus bas des quatre systèmes pour chaque langue avec un résultat Whisper, avec une large marge : 14,7 % contre 72,0 % pour large-v3 sur le lingala, 25,1 % contre 86,2 % sur le haoussa, et 28,0 % contre 157,9 % sur l'amharique. Une partie de cet avantage est liée au domaine, puisque MMS a été entraîné sur les splits d'entraînement de FLEURS et les modèles Whisper ne l'ont pas été. Un écart aussi important ne peut probablement pas s'expliquer uniquement par la différence de domaine : pour l'amharique et le shona, le WER de Whisper dépasse 100 %, tandis que celui de MMS reste en dessous de 30 %. Pour un praticien qui choisit un modèle pour cette archive, le MMS est la meilleure valeur par défaut pour chaque langue de service qu'il couvre.

Parmi les conditions de Whisper, l'amharique est l'exception dans les deux sens. Son WER large-v3 est supérieur à 100 % même avant l'ajustement fin, donc les étiquettes d'entraînement que large-v3 a produites pour le modèle ajusté sont elles-mêmes pour la plupart incorrectes. Le petit modèle apprend à émettre des séquences de syllabes Ge'ez qui semblent plausibles mais ne correspondent pas à l'audio. Le mode de décodage n'explique pas le résultat amharique. Avec la détection automatique de la langue, large-v3 obtient un score de 140,7 % au lieu de 157,9 % sur FLEURS, mais sur l'audio de la leçon, il écrit 98,5 % des étiquettes amhariques en arabe plutôt qu'en système d'écriture guèze (Annexe B).

p05-02.png

Tableau 4 : Qualité sans référence des transcriptions de l'archive (%). « Correspondance » : GlotLID attribue la transcription à la langue cible. « Distinct » : part des transcriptions d'une langue qui sont uniques. « small-ft » : Whisper-small ajusté finement sur l'audio des leçons. aGlotLID retourne un système d'écriture éthiopique indéterminé pour les 122. b10,5 % supplémentaires sont identifiés comme Kirundi, que le service diffuse également.

## 4.3 Qualité de la transcription dans l'archive

FLEURS est de la parole lue, nous mesurons donc également les transcriptions que le pipeline a produites pour l'archive elle-même, sans références (Tableau 4). Pour chaque transcription, nous enregistrons si l'identificateur de langue textuelle GlotLID (Kargaran et al., 2023) l'assigne à la langue cible, et pour chaque langue la part des transcriptions distinctes, qui diminue lorsqu'un modèle répète une sortie fixe. Une correspondance de langue montre que la sortie est du texte dans la bonne langue, pas qu'elle correspond à l'audio. C'est un signal plus faible pour les MMS, dont les adaptateurs ne peuvent émettre que des caractères de la langue cible.

La qualité suit la couverture de chaque langue par le modèle de base, et non la condition d'ajustement fin. Les transcriptions Whisper-small finement ajustées du haoussa et du lingala sont dans la langue cible seulement 27,4 et 20,9% du temps, et consistent souvent en des chaînes avec des modèles sonores plausibles qui ne sont pas de vrais mots. Le swahili correspond toujours, mais seulement 5,2 % de ses transcriptions sont distinctes : le modèle tombe dans des boucles de répétition au niveau des propositions sur les passages de musique ou d'identification de la station, malgré une contrainte de décodage contre les séquences répétées de trois mots. Parmi les langues transcrites avec large-v3, le créole haïtien et le portugais produisent un texte fluide et pertinent. Somali et Shona ne le font pas. Chaque segment somali s'affiche Altyazı M.K. (turc pour « Sous-titres M.K. »), et la sortie shona consiste en des génériques de fin de vidéo tels que Thank you for watching! et Shabbat shalom., ou en de longues séquences de caractères de systèmes d'écriture sans rapport. Il s'agit d'artefacts des données d'entraînement de Whisper, le phénomène d'hallucination décrit par Koenecke et al. (2024). Les deux échantillons sont de petite taille (24 et 29 segments). Les échantillons MMS correspondent à la langue cible dans 74,6 à 88,1 % des cas, et 95,3 à 99,6 % d'entre eux sont distincts. L'annexe B reproduit des exemples.

La barrière linguistique fonctionne au niveau de la page, et l'espace d'identification partagé laisse passer occasionnellement des pages provenant d'autres services. Un contrôle ponctuel des premiers segments en haoussa a révélé trois fichiers sources dont l'audio transcrit par large-v3 est en turc fluide. Nous excluons leurs 33 segments de la publication.

Nous classons les transcriptions publiées en conséquence. Le créole haïtien et le portugais sont utilisables comme texte de recherche approximatif. Le haoussa, le lingala, le swahili et l'amharique constituent des index de recherche bruités pour l'exploration. Le somali et le shona ne contiennent aucune information sur l'audio et ne sont publiés que pour que le compte rendu soit complet. Les échantillons MMS pour l'afaan oromo, le tigrinya, le kinyarwanda et le bambara sont des textes approximatifs dont l'exactitude n'est pas mesurée, sauf pour l'afaan oromo, où le proxy FLEURS est de 63,9 % de WER.

Le wolof, le sango et le fulfulde ont été publiés sur le site français destiné à l'Afrique, dont toutes les pages déclarent le français comme langue. L'identification de la langue n'a trouvé aucun Wolof dans un échantillon aléatoire de 197 pages d'articles du site, nous ne pouvons donc pas confirmer que le matériel Wolof subsiste dans l'archive en ligne, et nous ne le transcrivons pas.

## 5 L'Archive VOA comme ressource de préservation

Le 14 mars 2025, l'ordre exécutif 14238 a ordonné que les fonctions non statutaires de sept agences, dont l'agence mère de VOA, l'Agence américaine pour les médias mondiaux, soient réduites au minimum que la loi exige (Ordre exécutif 14238, 2025). La division Afrique de VOA a cessé de diffuser et de publier sur le Web peu de temps après, y compris le service Fulfulde lancé seulement sept mois plus tôt. L'archive est maintenant fermée : aucun nouveau contenu ne sera produit, et ce qui reste en ligne n'a pas d'équipe financée derrière.

Tout d'abord, le contenu est supprimé : même lorsque VOA fonctionnait, les entrées de sitemap renvoyaient souvent des erreurs dans les jours suivant la publication, et il ne reste plus personne pour remarquer ou contester une suppression. Deuxièmement, les domaines peuvent disparaître, car l'infrastructure Web gouvernementale dormante n'a pas de maintenance assurée. Troisièmement, le texte de l'article, le seul enregistrement écrit accompagnant l'audio, disparaît avec les pages. Notre pipeline capture donc l'audio et les métadonnées de l'article en une seule passe, et il peut être relancé sur toute numérisation ultérieure de l'archive pré-2005, qui remonte plusieurs décennies plus loin que ce que le web expose. Sans nouveau contenu à suivre, la capture systématique est un sauvetage ponctuel, ce qui rend son achèvement plus urgent.

## 6 Publication

Nous publions des segments audio par langue avec des métadonnées de provenance au format JSON Lines (JSONL) (URL source, ID de l’article, langue de la page vérifiée, timing du segment, SNR), les transcriptions avec les niveaux de qualité de la section 4.3 (chaque enregistrement nomme le modèle qui l’a produit) et le code de crawl, de segmentation, de transcription et d’évaluation. Deux couches se distinguent. La source audio est dans le domaine public en vertu de la loi américaine (17 U.S.C. § 105). L'ensemble de données compilé, c'est-à-dire la segmentation, les métadonnées, les transcriptions et les notes de qualité, est notre propre travail et est publié sous la licence Creative Commons Attribution 4.0 (CC BY 4.0), sa seule condition est donc l'attribution. Les audios et les transcriptions seront déposés sur HuggingFace, une plateforme d'hébergement pour les jeux de données et les modèles, aux côtés du corpus AfriBase-Speech. Le code est publié séparément sous la licence MIT, une licence de logiciel, à https://github.com/arktos-ai-lab/afribase-speech-pipeline.

## 7 Conclusion

Nous avons parcouru les 16 services en langue africaine de la VOA plus le créole haïtien et transcrit les huit langues couvertes par Whisper, produisant 364 815 énoncés, et ajouté des échantillons de MMS pour quatre services que Whisper ne couvre pas. Le haoussa et le portugais représentent la majeure partie du volume, et c'est l'ancien CMS, et non les pages modernes basées sur JavaScript, qui rend l'archive récupérable. Sur FLEURS, MMS surpasse toutes les conditions Whisper pour les six langues où les deux fonctionnent. L'ajustement fin de Whisper-small sur des audios de leçons de domaine public l'améliore pour deux des quatre langues mais le laisse derrière zero-shot large-v3 pour les quatre. Sur l'archive, l'utilité d'une transcription dépend de la couverture de la langue par le modèle de base. Deux étapes suivent: retranscription des services couverts par Whisper avec MMS, et évaluation directement sur un échantillon d'audio VOA transcrit par un humain. Les archives de VOA Africa ne vont plus grandir, ce qui fait de la capture de ce qui est encore en ligne une tâche limitée dans le temps pour la communauté africaine de NLP.

## Limites

La qualité des transcriptions est faible pour six des huit langues. Seuls le créole haïtien et le portugais produisent une sortie fluide. Les transcriptions en haoussa, lingala, swahili et amharique sont bruitées, et les transcriptions en somali et en shona sont des artefacts de données d'entraînement. Ces transcriptions ont été produites avec Whisper et n'ont pas été régénérées avec MMS, malgré ses taux d'erreur FLEURS plus faibles.

La couverture MMS est un échantillon. Pour Afaan Oromo, Tigrinya, Kinyarwanda et Bambara, nous transcrivons 3 000 segments chacun à partir d'un crawl plafonné à 120 fichiers, pas le service complet. Les poids des modèles mms-1b-all sont publiés sous la licence Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0), qui ne permet pas une utilisation commerciale ; il s'agit d'une licence sur les fichiers modèles, pas sur l'audio. Que cela s'étende aux transcriptions produites par le modèle est incertain, et nous ne le décidons pas. Chaque enregistrement de transcription nomme le modèle.

Le WER est mesuré sur un proxy. FLEURS est de la parole lue dans un domaine différent des diffusions de VOA. Nous n'avons aucun échantillon de VOA transcrit par des humains, donc aucune valeur de WER ici ne décrit directement les transcriptions publiées.

La comparaison d'ajustement fin est biaisée par la taille du modèle. Le modèle affiné a environ un sixième des paramètres de large-v3. Le tableau 3 inclut le Whisper-small zero-shot pour séparer les deux effets, mais chaque condition a été exécutée une fois, sans graines ni intervalles de confiance.

L'identification de la langue est vérifiée par page, et non par segment. Nous n'avons pas effectué d'identification de la langue audio sur la version publiée ; les notes GlotLID du tableau 4 vérifient uniquement le texte de la transcription. La contamination au-delà des trois fichiers Hausa que nous avons trouvés est possible et non quantifiée.

La couverture est partielle. Le créole haïtien et le portugais ne disposent pas d'ensemble de test FLEURS, donc leurs transcriptions ne portent pas d'estimation du WER, et les statistiques de l'annexe A précèdent la collecte finale. Les comptes sont une capture instantanée d'une source dont les pages disparaissent en permanence.

Le statut de domaine public a une limite. 17 U.S.C. § 105 couvre les œuvres des employés fédéraux américains réalisées dans le cadre de leurs fonctions. Les contributions de pigistes et de correspondants occasionnels, les copies de fil de presse sous licence, et la musique à l'intérieur d'une diffusion ne relèvent pas de cette règle, et leur statut n'est pas établi ici. Nous nous sommes basés sur la position au niveau de la collection et n'avons pas vérifié les droits segment par segment.

## Notes

1 https://www.voanews.com/terms-use-and-privacy-notice, accessed 17 October 2026.

## Références

Solomon Teferra Abate, Wolfgang Menzel, and Bairu Tafila. 2005. An Amharic speech corpus for large vocabulary continuous speech recognition. In Proc. Interspeech 2005, pages 1601-1604.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proc. LREC 2020, pages 4218-4222.

Doug Beeferman, William Brannon, and Deb Roy. 2019. RadioTalk: A large-scale corpus of talk radio transcripts. In Proc. Interspeech 2019, pages 564-568.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. FLEURS: Few-shot learning evaluation of universal representations of speech. In Proc. IEEE SLT 2022, pages 798-805.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: Towards an intelligent virtual assistant for illiterate users. In Proc. AAAI 2021, 35(17):14757-14765.

Executive Order 14238. 2025. Continuing the reduction of the federal bureaucracy. 90 Fed. Reg. 13043, 19 March 2025.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-Saharan African languages for automatic speech recognition: a case study of Wolof. In Proc. LREC 2016, pages 3863-3867.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schütze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155-6218.

Ussen Kimanuka, Ciira wa Maina, and Osman Büyük. 2023. Speech recognition datasets for low-resource Congolese languages. Data in Brief, 52:109796.

Allison Koenecke, Anna Seo Gyeong Choi, Katelyn X. Mei, Hilke Schellmann, and Mona Sloane. 2024. Careless Whisper: Speech-to-text hallucination harms. In Proc. ACM FAccT 2024. doi:10.1145/3630106.3658996.

Alvin Nahabwe, Sulaiman Kagumire, Denis Musinguzi, Bruno Beijuka, Jonah Kyagaba, Peter Nabende, Andrew Katumba, and Joyce Nakatumba-Nabende. 2026. Benchmarking automatic speech recognition models for African languages. In Proceedings of Machine Learning Research, volume 302 (DLI 2025 Research Track), pages 1-19. https://proceedings.mlr.press/v302/nahabwe26a.html.

Chester Palen-Michel, June Kim, and Constantine Lignos. 2022. Multilingual Open Text release 1: Public domain news in 44 languages. In Proc. LREC 2022, pages 2080-2089.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1-52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In Proc. ICML 2023, pages 28492-28518.

Armin Saeb, Raghav Menon, Hugh Cameron, William Kibira, John Quinn, and Thomas Niesler. 2017. Very low resource radio browsing for agile developmental and humanitarian monitoring. In Proc. Interspeech 2017, pages 2118-2122.

USAGM. n.d. Voice of America. U.S. Agency for Global Media. https://www.usagm.gov/networks/voa/.

Ernst A. P. van Gassen. 2026a. Open but unvetted: The ethics of African language data. In Proc. RAIL 2026 at LREC 2026, pages 128-139. ELRA.

Ernst van Gassen. 2026b. AfriBase-Speech: Auditing, tiering, and packaging African speech resources from government public domain archives. In Proc. Digital Humanities Association of Southern Africa (DHASA) 2026. Accepted.

## A Caractérisation acoustique préliminaire

Le tableau 5 rapporte les médianes par langue d'un premier passage sur les fichiers bruts téléchargés, avant le crawl complet. Les statistiques sur le lingala proviennent de courts clips sur le CMS existant; les autres langues sont des enregistrements complets de 15 à 60 minutes. Un RSB faible pour le swahili, l'amharique, le somali et le shona reflète une diffusion audio continue avec presque aucun silence (fraction de parole supérieure à 0,97), et non du bruit : l'estimation du RSB compare les quarts les plus forts et les plus calmes des trames, et est faible lorsque la parole ne s'interrompt jamais. Le segment médian de 3,0 secondes du Lingala reflète les pauses au niveau des phrases de la diffusion des nouvelles de la VOA.

Dans un pilote de 200 articles qui a précédé le crawl complet, les pages somalies ont intégré des audio extractibles à près de 100 %, le wolof à environ 18 % avant filtrage linguistique, le haoussa à environ 15 %, et le lingala à environ 8,5 %. L'amharique, le shona et l'afaan oromo n'en ont montré aucun dans cet échantillon mais ont produit des milliers de fichiers dans le crawl complet. L'intégration d'un flux en direct du swahili, mentionnée à la section 3, aide à expliquer pourquoi ses 1 445 fichiers ne produisent que 134 segments.

p08-01.png

Tableau 5: Statistiques acoustiques médianes par langue à partir des premiers passages (fichiers bruts), dans l'ordre du tableau 1.

## B Pureté des systèmes d'écriture et transcriptions d'exemples

La pureté du script. Avec la détection automatique de la langue, Whisper large-v3 écrit 98,5 % des étiquettes d'entraînement de l'amharique en écriture arabe plutôt qu'en guèze. La définition de la langue cible à l'avance augmente la part des étiquettes dans le bon système d'écriture comme suit : amharique 1,5 % à 95,0 %, haoussa 68,1 % à 98,1 %, swahili 95,3 % à 99,9 %, lingala 97,3 % à 99,9 %. Un système d'écriture correct n'implique pas des mots corrects.

Erreurs récurrentes en lingala et en haoussa. Les noms des politiciens, des pays et des villes sont transcrits de manière incohérente; les personnalités politiques régionales sortent souvent comme une approximation française ou anglaise. Les émissions passent à l'anglais ou au français pour les termes techniques et les noms d'organisations (Nations Unies, Fonds Monétaire International, Organisation Mondiale de la Santé), que le modèle traduit parfois dans une troisième langue. Les identifications de stations telles que "Hii ni sauti ya Amerika" et les titres de programmes sont fréquents dans les archives mais rares dans FLEURS, et les leçons audio ne peuvent pas les enseigner.

Examples. Fine-tuned Whisper-small, Hausa: "Tara danyu, rama te gara bababa." Plausible Hausa sound patterns, but not words. Fine-tuned Whisper-small, Swahili: "Kwa hivyo, kwa hiyo, kama kwa kwa, kuma kwa.", repeated almost verbatim across dozens of consecutive segments.

Largev3, Haitian Creole: "Mat sa Hamas vle, ak sa yo aksepte. Ak sa Izrayel vle ak sa li aksepte." Large-v3, Portuguese: "E esta é a primeira vez que um presidente americano pisa em solo angolano.", from coverage of a US presidential visit to Angola.

Large-v3, somali : les 24 segments disent « Altyazı M.K. ». Large-v3, shona : « Thank you for watching! » et « Shabbat shalom. ». (5 segments chacun), et plusieurs longues séquences de caractères malayalam, gujarati, tibétain et thaï. Les modèles affinés tentent la langue et échouent ; pour le somali et le shona, large-v3 ne la tente pas du tout.
