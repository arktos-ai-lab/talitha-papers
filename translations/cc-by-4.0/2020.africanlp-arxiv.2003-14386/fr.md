> Machine translation (fr) of "Evaluating Amharic Machine Translation" by Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi, https://arxiv.org/abs/2003.14386, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÉVALUATION DE LA TRADUCTION MACHINE AMHARIQUE

Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi

**Affiliations**  
Asmelash Teka Hadgu, Adam Beaudoin, Abel Aregawi  


## RÉSUMÉ

Les systèmes de traduction automatique (MT) sont maintenant en mesure de fournir des résultats très précis pour les paires de langues à ressources élevées. Cependant, pour de nombreuses langues à faibles ressources, la MT fait encore l'objet de recherches actives. Dans cet article, nous développons et partageons un ensemble de données pour évaluer automatiquement la qualité des systèmes de MT pour l'amharique. Nous comparons deux systèmes de TA commercialement disponibles qui prennent en charge la traduction de l'amharique vers l'anglais et vice versa afin d'évaluer l'état actuel de la TA pour l'amharique. Les résultats du score BLEU montrent que les résultats de la traduction en amharique sont prometteurs mais encore faibles. Nous espérons que ce jeu de données sera utile à la communauté de recherche, tant dans le milieu universitaire que dans l'industrie, en tant que référence pour évaluer les systèmes de TA pour l'amharique.

## 1 INTRODUCTION

La traduction automatique (MT) a beaucoup d'applications dans différents domaines tels que les avis des consommateurs pour les marchés (Guha & Heger, 2014), les idées et l'analyse des sentiments pour les publications sur les médias sociaux (Balahur & Turchi, 2012), l'amélioration de la vitesse de traduction humaine (Koehn & Haddow, 2009) et la traduction de contenu à volume élevé pour les navigateurs Web. La mise en œuvre de la TA a été démontrée comme augmentant le commerce international (Brynjolfsson et al., 2019). Bien qu'il existe de nombreuses applications pour la MT, la qualité des systèmes commerciaux disponibles sur le marché varie considérablement d'un système à l'autre et d'une langue à l'autre.

L'un des défis de la construction de systèmes de MT efficaces est de quantifier les améliorations de la qualité. Par exemple, un système de TA entraîné sur des textes religieux pour l'entraînement et les tests peut sembler avoir de bons résultats mais en réalité peut ne pas refléter une amélioration de la qualité. Cela pourrait être un problème de (i) fuite de données (avoir des phrases similaires/mêmes entre l'entraînement et le test) ou (ii) d'incompatibilité de domaine (domaines différents entre l'entraînement et le test). Un benchmark robuste, fiable et diversifié est essentiel pour déterminer la qualité des systèmes de MT. Dans cet article, nous contribuons un jeu de données (Hadgu et al., 2020) à cet effort pour l'amharique, la langue officielle de l'Éthiopie.

## 2 JEU DE DONNÉES

Abate et al. (2018) ont partagé un corpus parallèle pour construire des systèmes de MT pour sept paires de langues éthiopiennes. L'objectif de conception d'un ensemble d'évaluation est différent en ce sens qu'il est conçu pour tester différents cas d'utilisation d'un système MT. Par conséquent, l'ensemble de données d'évaluation devrait couvrir les grandes catégories où les systèmes de MT sont applicables. Nous avons identifié les actualités, les textes de culture générale, les messages courts et les textes de conversation quotidienne pour couvrir ces aspects.

Pour évaluer un système de MT pour l'amharique vers et depuis l'anglais, nous devons collecter deux types de sources correspondant aux deux langues. De manière générale, nous voulons que les phrases source en amharique couvrent les événements locaux et que les phrases source en anglais décrivent les événements mondiaux.

Collecte et prétraitement de sources en amharique Notre exigence pour les sources en amharique était de couvrir le contenu local.

Actualités : nous avons rassemblé les gros titres des sites d'actualités en amharique, notamment : Ethiopian Press Agency, Fana Broadcasting Corporate, The Ethiopian Reporter, Walta Information Center et Amharic BBC dans différentes catégories telles que : politique, affaires et économie, santé, sport, etc.

Wikipédia : Nous avons pris le dump de Wikipédia pour l’amharique, extrait les phrases, exécuté l’identification de la langue pour l’amharique et supprimé les phrases qui n’ont pas au moins deux jetons. Nous avons ensuite sélectionné aléatoirement des phrases pour traduction par des humains.

Twitter : Nous avons collecté des tweets en amharique en recherchant des mots vides amhariques à l'aide de Hadgu & Jschke (2019), un wrapper autour de la recherche avancée de Twitter. Similaire à Wikipedia, nous avons effectué une identification de la langue, et supprimé les tweets qui ne contiennent pas au moins deux jetons.

Conversationnel : Pour le type de texte conversationnel, nous avons utilisé des locuteurs natifs de l'amharique pour obtenir des phrases sources en amharique et leurs traductions correspondantes.

Collecte et prétraitement des sources en anglais Pour les sources en anglais, notre exigence était que le contenu soit d'intérêt mondial. Nous avons trouvé que le portail des actualités de Wikipédia répond à ce critère. Le portail des événements actuels de Wikipédia contient des nouvelles répertoriées sur une base quotidienne avec un lien vers les articles de fond correspondants. Les événements sont de première importance. Cependant, il contient également des tendances et des développements. Ces articles de presse contiennent différentes catégories, telles que : conflits armés, arts et culture, affaires et économie, catastrophes et accidents, santé et environnement, relations internationales, droit et criminalité, politique et élections, science et technologie, sports. Dans notre collection, la période s'étend de 2013 à 2020 inclusivement.

Actualités : Pour les titres d'actualités, nous avons pris un échantillon de titres d'actualités à travers les différentes catégories pour chaque année à partir du portail des événements actuels de Wikipédia.

Twitter: Le portail d'événements de Wikipedia contient déjà des entités nommées dans chaque titre d'actualité. Nous avons pris ces entités et la date correspondante comme paramètres de requête et effectué une recherche sur Twitter advanced search en utilisant Hadgu & Jschke (2019), disponible sur Github.

Wikipedia : Similaire à la Wikipédia en amharique, nous avons utilisé le dump de la Wikipédia en anglais, extrait des phrases, effectué une identification de la langue pour l'anglais et supprimé les phrases qui ne contiennent pas au moins deux jetons.

Conversationnel: Nous avons recueilli des phrases et des expressions courantes de locuteurs natifs et de sites Web pour l'anglais parlé qui ont été utilisés comme proxy pour l'anglais conversationnel quotidien.

Le processus global de traduction de ces phrases sources est décrit comme suit.

Annotation Pour générer un ensemble de données diversifié de contenu conversationnel, de tweets, de Wikipédia et d'actualités, une annonce d'emploi pour un traducteur de courts textes a été publiée dans un groupe Telegram. 198 candidats ont posé leur candidature pour le poste et, après avoir évalué la qualité de leur réponse, 124 candidats ont reçu un échantillon de 10 phrases en amharique, soit du contenu Wikipédia, soit des titres d'actualités. Le travail a été examiné et une note a été attribuée pour évaluer et sélectionner les traductions uniquement si elles obtiennent un score supérieur à un seuil. Les scores de mauvais, ok, bon, très bon et parfait ont été attribués. Tout contenu inférieur à un bon niveau de qualité n'a pas été utilisé. Après avoir examiné l'échantillon initial, 28 candidats ont reçu 50 lignes de contenu Wikipédia ou de titres d'actualités à traduire. Leur travail a été examiné et post-édité pour garantir un haut niveau de qualité de traduction. Les candidats retenus ont été invités à fournir du texte conversationnel et ont également reçu du texte d'actualités, des tweets et du contenu Wikipédia en anglais à traduire. La traduction des tweets et la post-édition ont été effectuées en utilisant un processus similaire. La traduction des tweets est un défi en ce sens qu’ils sont très informels, comportent un mélange de codes et des fonctionnalités spécifiques aux médias sociaux telles que les @mentions, les hashtags et les URL intégrées. Le tableau 1 montre le domaine et le nombre de bitextes dans l'ensemble de données d'évaluation.

Tableau 1 : Domaine et nombre de bitextes utilisés pour l'évaluation

p03-01.png

## 3 ÉVALUATION ET RÉSULTATS

Deux systèmes commerciaux ont été utilisés pour évaluer l'état actuel de la MT pour l'amharique. Ce sont Google Translate et Yandex Translate. Google utilise la TA neuronale (Wu et al., 2016) qui a permis des avancées significatives dans la qualité des systèmes de TA pour de nombreuses langues. Yandex Translate utilise un système hybride de MT neuronal et de MT statistique. Les deux services fournissent des API pour accéder à leur système. Un utilisateur peut envoyer une chaîne de caractères et obtenir en retour la traduction correspondante. Les systèmes ont été consultés le 14 février 2020 pour la source en amharique (pour évaluer Am → En) et le 30 mars 2020 pour la source en anglais (pour évaluer En → Am) respectivement. Nous avons utilisé l'implémentation SacreBLEU (Post, 2018) pour évaluer les résultats. Nous avons essayé différents tokenizers. Nous rapportons les résultats lorsque la tokenisation est définie sur 'none'. La tokenisation par défaut sur SacreBLEU, 13a, gonfle le résultat de la traduction du tweet. C'est parce qu'elle tokenise les URLs en de nombreux sous-tokens qui submergent les tokens de phrase. Nous avons choisi la tokenisation 'none' pour la cohérence, mais nous rapportons également la différence lors de l'utilisation du tokenizer '13a' pour les domaines News, Wikipedia et Conversational.

Le tableau 2 montre les scores BLEU pour Google Translate et Yandex Translate. Dans tous les domaines, Google Translate est de loin meilleur que Yandex translate. Google Translate obtient de meilleurs résultats sur les titres d'actualité et les textes de type conversationnel que sur Wikipédia et Twitter. Les deux systèmes fonctionnent moins bien lorsqu'il s'agit de traduire de l'anglais vers l'amharique. Il s’agit d’une découverte clé pour les chercheurs en traduction automatique à faibles ressources. Il existe une énorme opportunité d'améliorer ces systèmes et de permettre à plus de communautés de bénéficier de cette technologie.

Tableau 2 : Score BLEU pour la traduction de l'amharique vers l'anglais et de l'anglais vers l'amharique en utilisant deux systèmes de traduction automatique commerciaux.

p03-02.png

## 4 CONCLUSION

Dans ce travail, nous avons fourni un ensemble de données d'évaluation pour évaluer la qualité des systèmes de traduction automatique pour l'amharique. L'ensemble de données est diversifié, contenant du texte provenant de titres de nouvelles, de Wikipédia, de Twitter et de types conversationnels. Nous avons également évalué les systèmes de TA de pointe actuels pour la paire de langues anglais-amharique. Nous avons constaté que bien que Google Translate fonctionne bien sur la traduction de l'amharique vers l'anglais, la traduction de l'anglais vers l'amharique des deux systèmes est médiocre. Dans les travaux futurs, nous continuerons d'augmenter la quantité et la variété de l'ensemble de données. Nous pensons qu'un tel ensemble de données de référence est précieux pour la communauté de recherche afin de comparer et d'évaluer leurs systèmes.

## Notes

1 https://zenodo.org/record/3734260

2 https://dumps.wikimedia.org/other/cirrussearch/20200120/amwiki-20200120-cirrussearch-content.json.gz

3 https://twitter.com/search-advanced

4 https://en.wikipedia.org/wiki/Portal:Current_events

5 https://github.com/asmelashteka/twitteradvancedsearch

6 https://dumps.wikimedia.org/other/cirrussearch/20200120/enwiki-20200120-cirrussearch-content.json.gz

7 https://translate.google.com/

8 https://translate.yandex.com/

9 https://tech.yandex.com/translate/doc/dg/concepts/how-works-machine-translation-docpage/

10 BLEU+case.mixed+numrefs.1+smooth.exp+tok.none+version.1.4.6

11 BLEU+case.mixed+numrefs.1+smooth.exp+tok.13a+version.1.4.6

## RÉFÉRENCES

Solomon Teferra Abate, Michael Melese, Martha Yifiru Tachbelie, Million Meshesha, Solomon Atinafu, Wondwossen Mulugeta, Yaregal Assabie, Hafte Abera, Binyam Ephrem Seyoum, Tewodros Abebe, et al. Parallel corpora for bi-directional statistical machine translation for seven ethiopian language pairs. In Proceedings of the First Workshop on Linguistic Resources for Natural Language Processing, pp. 83–90, 2018.

Alexandra Balahur and Marco Turchi. Multilingual sentiment analysis using machine translation? In Proceedings of the 3rd workshop in computational approaches to subjectivity and sentiment analysis, pp. 52–60. Association for Computational Linguistics, 2012.

Erik Brynjolfsson, Xiang Hui, and Meng Liu. Does machine translation affect international trade? evidence from a large digital platform. Management Science, 65(12):5449–5460, 2019.

Jyoti Guha and Carmen Heger. Machine translation for global e-commerce on ebay. In Proceedings of the AMTA, volume 2, pp. 31–37, 2014.

Asmelash Teka Hadgu and Robert Jschke. asmelashteka/twitteradvancedsearch: First release, March 2019. URL https://doi.org/10.5281/zenodo.2605413.

Asmelash Teka Hadgu, Adam Beaudoin, and Abel Aregawi. Machine translation evaluation dataset for amharic, February 2020. URL https://doi.org/10.5281/zenodo.3734260.

Philipp Koehn and Barry Haddow. Interactive assistance to human translators using statistical machine translation methods. MT Summit XII, 2009.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Yonghui Wu, Mike Schuster, Zhifeng Chen, Quoc V. Le, Mohammad Norouzi, Wolfgang Macherey, Maxim Krikun, Yuan Cao, Qin Gao, Klaus Macherey, Jeff Klingner, Apurva Shah, Melvin Johnson, Xiaobing Liu, ukasz Kaiser, Stephan Gouws, Yoshikiyo Kato, Taku Kudo, Hideto Kazawa, Keith Stevens, George Kurian, Nishant Patil, Wei Wang, Cliff Young, Jason Smith, Jason Riesa, Alex Rudnick, Oriol Vinyals, Greg Corrado, Macduff Hughes, and Jeffrey Dean. Google's neural machine translation system: Bridging the gap between human and machine translation. CoRR, abs/1609.08144, 2016. URL http://arxiv.org/abs/1609.08144.
