> Machine translation (fr) of "An analysis of readability metrics on English exam texts" by Johannes Sibeko, Menno van Zaanen, https://upjournals.up.ac.za/index.php/dhasa/article/view/3864, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Une analyse des métriques de lisibilité sur des textes d'examen en anglais

Johannes Sibeko, Menno van Zaanen

**Affiliations**  
Sibeko Johannes  
Nelson Mandela University  
  
Menno van Zaanen  
South African Centre for Digital Language Resources  


## Résumé

Les métriques de lisibilité fournissent des informations sur la difficulté de lecture d'un texte. Cette information est pertinente, par exemple, pour identifier les textes appropriés pour les lecteurs apprenants. Des métriques de lisibilité ont été développées pour plusieurs langues, mais aucune telle métrique n'a été développée pour les langues sud-africaines indigènes. L'une des limitations dans le développement de ces métriques est la disponibilité de textes dans ces langues pour lesquels la lisibilité est connue. Pour résoudre ce problème, nous aimerions considérer les textes qui sont utilisés dans les examens de fin d'année des matières de langue au lycée. Nous nous attendons à ce que ces textes aient une lisibilité constante au fil des ans. En outre, en Afrique du Sud, les matières linguistiques peuvent être enseignées à la fois comme langue à la maison ou comme première langue supplémentaire. Nous nous attendons à ce qu'il y ait des différences de lisibilité entre les textes d'examen pour ces matières. Pour tester ces hypothèses, dans cet article, nous calculons des scores de lisibilité en utilisant neuf métriques de lisibilité existantes pour les examens de fin d'année d'anglais langue maternelle et d'anglais première langue supplémentaire. Les résultats montrent que la lisibilité des textes est effectivement cohérente au fil des années et significativement différente entre les deux matières. En généralisant ces résultats, nous nous attendons à pouvoir utiliser les textes des examens de fin d'année d'autres langues pour développer des métriques de lisibilité pour les langues sud-africaines indigènes dans les travaux futurs. Une analyse de la performance des métriques de lisibilité sur les textes en anglais sert de point de départ pour identifier les propriétés textuelles utiles à utiliser pour le développement des métriques de lisibilité pour les langues sud-africaines indigènes.

## Mots-clés

Anglais, métriques de lisibilité, lisibilité du texte, textes d'examen du secondaire

## 1 Introduction

La recherche présentée dans cet article fait partie d'un projet plus vaste visant à développer des métriques de lisibilité pour les langues sud-africaines indigènes. Pour développer ces métriques, nous envisageons d'utiliser des textes éducatifs, tels que des textes de compréhension de lecture et de rédaction de résumés utilisés dans les examens de dernière année, car ceux-ci sont censés avoir une lisibilité connue ou au moins cohérente. Actuellement, cependant, il n'est toujours pas clair si ces textes d'examen ont effectivement une lisibilité cohérente et, par conséquent, sont adaptés au développement de métriques de lisibilité. La recherche exploratoire décrite ici examine la lisibilité des textes d'examen de compréhension et de résumé en anglais utilisés en Afrique du Sud.

Nous nous concentrons sur l'anglais puisque des métriques éprouvées pour mesurer la lisibilité des textes en anglais existent. Si les résultats pour les textes d'examen en anglais sont tels que nous nous y attendons, alors nous supposons que nous pouvons utiliser le même type de textes d'examen pour les langues sud-africaines indigènes. L'analyse de la lisibilité des textes à l'aide des métriques de lisibilité en anglais peut également fournir des informations sur les propriétés des textes à investiguer davantage lors du développement de métriques de lisibilité des textes pour les langues sud-africaines indigènes.

Dans le cas des langues officielles sud-africaines, pour autant que l’on puisse le vérifier, seul l’afrikaans possède des mesures de lisibilité. Les quatre mesures de lisibilité en afrikaans sont basées sur les mesures de lisibilité en anglais (voir Jansen, Richards et Van Zyl 2017). À l'exemple de l'afrikaans, nous nous appuyons sur les travaux déjà établis concernant la lisibilité des textes en anglais.

Les écoles sud-africaines offrent l'anglais à trois niveaux (DBE 2012). La matière langue maternelle anglaise (HL) s'adresse aux apprenants qui commencent l'école avec des compétences en anglais telles que l'écoute, la parole, la lecture et l'écriture (DBE 2011b). L'anglais en tant que première langue additionnelle (FAL) est proposé pour les apprenants qui commencent l'école avec une certaine exposition à l'anglais (DBE 2011a; 2012; 2016), tandis que l'anglais en tant que deuxième langue additionnelle (SAL) est destiné aux apprenants qui commencent l'école sans exposition ou compétences en anglais (DBE 2011c). Le contenu, l'emploi du temps d'enseignement et les curricula globaux de ces matières d'anglais sont régis par les Curriculum and Assessment Policy Statements (CAPS). Les curricula des autres langues officielles sont traduits à partir des CAPS génériques en anglais (Van der Walt 2010; De Vos, Van der Merwe et Van der Mescht 2014; Tshesane 2014; Probert et De Vos 2016; Van der Walt 2018). Dans cet article, les examens SAL sont exclus pour deux raisons. Premièrement, les examens de SAL sont organisés au niveau provincial et il n'y a pas de certitude que les mêmes processus rigoureux suivis au niveau national soient suivis. Deuxièmement, les documents d'examen SAL sont téléchargés de manière incohérente sur le site Web du DBE et de nombreux documents d'examen n'ont pas pu être trouvés.

Étant donné que la matière FAL vise les apprenants ayant un niveau de compétence inférieur à celui des apprenants de la matière HL (DBE 2011a, p.8; 2011b, p.8), nous nous attendons à ce que les textes utilisés pour la compréhension de lecture à l'examen FAL soient plus faciles à lire que les textes utilisés à l'examen HL. Les enseignants de 12e année préparant les apprenants aux examens finaux sont encouragés à se procurer différents textes et à les adapter aux niveaux de leurs apprenants (DBE 2017, p.5). Malheureusement, les directives ne précisent pas les caractéristiques des textes que les enseignants peuvent adapter, donc les textes sélectionnés par les enseignants ne peuvent pas être utilisés de manière fiable dans cette recherche. De plus, les lignes directrices sur les examens ne précisent pas si des mesures de lisibilité sont utilisées pour préparer les documents d'examen.

Afin de comprendre la lisibilité des textes utilisés dans les matières d'anglais au lycée, cet article vise (i) à vérifier si la lisibilité des textes des examens de compréhension de lecture et de rédaction de résumés en anglais est cohérente (c'est-à-dire s'il n'y a pas de différences entre la lisibilité des textes des différentes sessions d'examen et s'il y a des différences entre les textes des examens HL et FAL), et (ii) à étudier si différentes métriques de lisibilité sont cohérentes avec ces résultats afin d'avoir une idée des propriétés textuelles (utilisées dans les métriques) qui pourraient être utiles pour le développement de métriques similaires pour d'autres langues.

## 2 Contexte

La mesure de la lisibilité des textes peut être abordée sous différents angles. Une perspective dépend des caractéristiques des lecteurs (Nouwens, Groen et Verhoeven 2016; Duff 2019, p.562-3; Kärbla, Uibu et Männamaa 2019; 2020; Phillips Galloway et al. 2020, p.4). De ce point de vue, la lisibilité d’un texte dépend de la mesure dans laquelle un lecteur peut comprendre le sens littéral du texte, en déduire le sens ou utiliser des techniques d’évaluation pour comprendre le texte (Basaraba et al., 2013; Tennent, 2014; Kärbla, Uibu et Männamaa, 2020). Ainsi, puisque la lisibilité du texte est considérée en relation avec le lecteur spécifique, elle est utilisée de manière interchangeable avec la difficulté du texte et la difficulté de lecture (voir Collins-Thompson (2014)).

Une autre perspective, qui se rapporte aux mesures de lisibilité utilisées dans cette étude, ne considère pas la lisibilité du texte en relation avec le lecteur. Au lieu de cela, la lisibilité du texte est considérée comme une sous-catégorie de la complexité du texte (Amendum, Conradi et Hiebert 2018, p.122), qui se concentre sur des facteurs linguistiques indépendants qui peuvent être manipulés (Mesmer, Cunningham et Hiebert 2012, p.235) par opposition à la manière dont le texte interagit avec le lecteur (McNamara, Louwerse et Graesser 2002; Meyer 2003; Stahl 2003; Stenner et al. 2006; Benjamin 2012; Spencer et al. 2019). Les métriques de lisibilité sont décrites comme des formules mathématiques obtenues par analyse de régression (Mc Laughlin 1969, p.640) qui sont utilisées pour mesurer la lisibilité (Heydari 2012, p.423; Begeny et Greene 2014, p.198). Elles se concentrent sur le style d'écriture (Courtis 1987, p.20) tel qu'il se manifeste, entre autres, par les longueurs des mots et des phrases (Stevens, Stevens et Stevens 1992), les comptages de syllabes (Kate et al. 2010, p.547), et les listes de mots (Vajjala et Meurers 2014, p.3). Les formules de lisibilité produisent généralement des années ou niveaux scolaires estimés ou des niveaux d'éducation appropriés pour chaque texte, mais d'autres valeurs numériques peuvent également être calculées.

Tableau 1 : Extraits et informations de synthèse des textes d'examen de novembre 2016 en HL et FAL.

HL

FAL

'Hand gestures are really a powerful aspect of communication, from both the speaker's and the listener's end,' says Dr Carol Kinsey Goman, body language expert. Last year, a study analysing human gestures found that the most popular, prolific speakers used an average of 465 hand gestures, which is nearly twice as many as the least popular speakers used. Other research has found that people who 'talk' with their hands tend to be viewed as warm, agreeable and energetic, while those who are less animated are seen as logical, cold and analytical.

South Africa ranks as one of the top thirty driest countries in the world. This knowledge should encourage a new approach towards the way we use our fragile water resources. As South Africans, we have had to change our behaviour to adapt to electricity cuts, so the water crisis demands a change in our habits relating to water usage. South Africa loses billions of Rands annually through leaking taps and water pipes. It is important to repair or replace damaged water connections and washers to stop all leaks.

Extrait

p03-01.png

Dans le contexte sud-africain, des études sur la lisibilité des textes des documents de santé (Joubert et Githinji 2014 ; Leopeng 2019 ; De Wet 2021) et des évaluations de manuels scolaires (Sibanda 2013 ; Wissing, Blignaut et Van Den Berg 2016) utilisant des métriques de lisibilité classiques ont été menées. Cependant, selon nos connaissances, il n'existe aucune étude empirique examinant la lisibilité des textes de compréhension de lecture et de rédaction de résumés dans le domaine de l'éducation de base sud-africaine.

## 3 Méthodologie

## 3.1 Matériel

Le département sud-africain de l'Éducation de base (DBE) offre aux candidats de la classe 12, qui est la dernière classe du système éducatif de base sud-africain, deux opportunités d'examen. Les examens de fin d'année de la classe 12 sont passés en novembre de chaque année. Jusqu'en 2018, les examens de rattrapage étaient passés en février/mars. Depuis 2019, les examens de rattrapage sont passés en mai/juin. À partir de 2016, les élèves en difficulté qui ne pouvaient pas suivre le programme de la classe 12 ont pu passer trois matières à la fin de l'année académique (session de novembre) et compléter les trois matières restantes en mai/juin de l'année suivante. La politique des multiples opportunités d'examen a été abandonnée après les examens de mai/juin 2019 (DBE 2019).

Bien que certains documents d'examen ne soient pas disponibles sur le site Web de DBE pour un accès public, la plupart des textes utilisés dans les examens s'y trouvent.

Notre ensemble de données comprend 48 textes d'examens composés de douze textes HL et douze textes FAL de novembre 2008 à 2019, huit textes HL et huit textes FAL de février/mars de 2011 à 2018, et quatre textes HL et FAL de mai/juin 2016 à 2019. Les textes d'examen ont été extraits manuellement des documents PDF, qui ont été téléchargés depuis le site web de DBE. Les titres ont été ponctués manuellement pour assurer l'identification correcte des limites des phrases. Les notes de bas de page, les notes de fin et les références aux sources ont été supprimées manuellement du texte. Le tableau 1 fournit des extraits d'exemple des textes d'examen de novembre 2016 pour les examens HL et FAL, incluant certaines des propriétés textuelles utilisées dans les métriques de lisibilité.

Tableau 2 : Formules de lisibilité classiques utilisées dans l'étude.

p04-01.png

## 3.2 Procédure

Pour évaluer la lisibilité des différents textes, nous calculons la lisibilité selon neuf métriques de lisibilité bien connues, à savoir, Flesch-Kincaid Grade Level (Kincaid) (Kincaid et al. 1975), Flesch Reading Ease (Flesch) (Flesch 1948), Simple Measure of Gobbledygook (SMOG) (Mc Laughlin 1969), Gunning Fog index (Fog) (Gunning 1952; 1969), lisbarhetindex (LIX) et Rate index (RIX) (Anderson 1983), Automated Readability index (ARI) (Senter et Smith 1967; Kincaid et Delionbach 1973), Coleman-Liau index (Coleman et Liau 1975), et Dale-Chall index (Dale et Chall 1948). Les formules utilisées dans chacune des métriques sont présentées dans le Tableau 2.

Nous avons utilisé le paquet de lisibilité Python (version 0.3.1) pour les calculer. Tous ces indicateurs ont été développés spécifiquement pour les textes en anglais. Notez que pour toutes les métriques, les scores inférieurs impliquent des textes plus faciles à lire, à l'exception de la métrique de Flesch qui affiche des scores plus élevés pour des textes plus faciles à lire.

Les 'mots polysyllabiques' utilisés dans SMOG, et les 'mots complexes' utilisés dans Fog, se réfèrent à des mots avec plus de deux syllabes (Eltorai et al. 2015, p. 831; Harden 2018, p. 37). Fog ne compte pas les noms propres et les mots à trois syllabes formés en ajoutant des suffixes tels que -es et -ed.

Dans SMOG, on utilise trois échantillons de dix phrases chacun, un à partir du début du texte, un à partir du milieu et un à partir de la fin du texte (Mc Laughlin 1969, p. 639; Zhou, Jeong et Green 2017, p. 100). Les résultats sommés des échantillons sont ensuite utilisés dans la formule. La formule Coleman-Liau divise le texte en morceaux plus courts de 100 mots chacun. Les morceaux de texte de 100 mots sont chacun analysés individuellement et les moyennes sont utilisées dans les calculs. Les formules LIX et RIX utilisent des « mots longs » pour désigner les mots de plus de six caractères. Il est suggéré que pour le calcul à la fois de LIX et de RIX, dix échantillons de dix phrases soient utilisés pour l'analyse (Anderson 1983, p. 495). Comme les textes de l'examen sont inférieurs à 100 phrases chacun, aucun échantillonnage n'a été nécessaire.

Tableau 3 : scores moyens pour les propriétés de texte utilisées dans les métriques.

p05-01.png

Dale-Chall utilise l'expression « mots difficiles » pour désigner les mots qui ne figurent pas dans la liste de mots de 3000 mots fréquemment utilisés. Les mots couramment utilisés sont identifiés comme des mots dans la liste avec des pluriels de mots de base dans la liste, des verbes -s, -ed, -ing et -ied, des adverbes -ly, des noms de personnes et d'organisations dont les noms d'organisation ne sont comptés que deux fois par échantillon de 100 mots, des abréviations et des mots composés si les deux mots apparaissent sur la liste (Barry et Stevenson 1975, p. 219). Pour nos jeux de données, nous avons utilisé le paramétrage de base du package de lisibilité qui échantillonne quatre échantillons de 100 mots espacés de manière uniforme pour chaque texte. Ce type d'échantillonnage est recommandé (Dale et Chall, 1948, p. 37).

## 3.3 Analyse

Pour analyser les performances des différentes métriques de lisibilité sur les textes de l'examen HL et FAL, nous fournirons d'abord les valeurs moyennes et les écarts-types de chacune des métriques. De plus, nous étudions les corrélations entre les résultats des différentes métriques. Comme les différentes métriques visent à décrire la même propriété du texte, nous nous attendons à ce qu'il y ait des corrélations significatives relativement élevées.

Une fois les statistiques descriptives fournies et discutées, nous créons des modèles de régression linéaire pour chacune des métriques de lisibilité. Cela indique la relation entre la lisibilité des textes HL et FAL, y compris les années et les mois des examens. Nous nous attendons à ce que ces analyses identifient des différences significatives entre les textes HL et FAL et nous nous attendons à ce qu'il n'y ait pas de différences significatives basées sur les années et les mois.

## 4 Résultats

## 4.1 Statistiques descriptives

Pour mieux comprendre le comportement des métriques sur les textes, un aperçu des propriétés textuelles utilisées dans les métriques discutées dans cet article est présenté dans le tableau 3. Deuxièmement, nous fournissons les moyennes et les écarts-types pour les différentes mesures pour les textes HL et FAL dans le tableau 4.

Tableau 4 : Moyennes et écarts-types (entre parenthèses) des différentes métriques de lisibilité pour les textes d'examen en anglais HL et FAL.

p05-02.png

Tableau 5 : Corrélation entre les différentes formules de lisibilité. Toutes les corrélations sont significatives (p<.0001).

p06-01.png

Dans le tableau 4, nous observons des différences cohérentes dans les scores où les textes FAL sont considérés comme plus faciles que les textes HL. Ces résultats ne prennent pas en compte l'influence des différents mois ou années. Cela sera étudié plus en détail avec les modèles de régression linéaire. Les résultats des corrélations de Pearson entre les résultats des différentes formules sont présentés au tableau 5.

Toutes ces corrélations sont significatives (p<.0001). On observe que la plupart des paires de métriques présentent des corrélations positives fortes, à l'exception de la métrique Flesch, qui (contrairement aux autres métriques) présente des corrélations négatives fortes, car des valeurs plus élevées indiquent des textes plus faciles à lire. Les corrélations absolues les plus faibles sont trouvées pour les métriques Dale-Chall et SMOG (r=.73), et Dale-Chall et Fog (r=.74) (bien que celles-ci soient encore considérées comme des corrélations fortes). Dans l’ensemble, ces résultats montrent que les métriques fournissent un comportement très similaire.

Nous présentons également des graphiques de densité (voir Figure 1) pour les différentes métriques pour les textes HL et FAL. Cela montre que les scores de lisibilité sont généralement distribués normalement.

## 4.2 Analyses de régression linéaire

Pour étudier l’influence de la matière (HL et FAL) et de l’année et du mois de l’examen sur la lisibilité, nous avons créé des modèles de régression linéaire pour chacune des mesures de lisibilité. Pour cela, nous utilisons la matière (HL vs FAL), l'année et le mois comme variables indépendantes (nous prenons également en compte la possibilité d'une interaction entre les deux dernières variables dans le modèle) et le score de lisibilité comme variable dépendante.

Ces résultats ne prennent pas en compte l'influence des différents mois ou années.

p06-02.png

Figure 1 : Graphiques de densité des distributions des données pour toutes les métriques, séparées par les textes HL et FAL.

Tableau 6: Résultats de régression linéaire. La différence indique la différence estimée entre les valeurs HL et FAL. L'erreur indique l'erreur standard. F(1, 23) fournit les résultats du test F avec les valeurs p correspondantes.

p07-01.png

Cela sera étudié plus en détail avec les modèles de régression linéaire. Bien que les résultats soient cohérents, les niveaux scolaires utilisés dans ces mesures ne sont pas destinés au système scolaire sud-africain. Par conséquent, les niveaux de classe réels ne peuvent pas être déterminés à l'aide de ces métriques à ce stade. À la fois l'Année et le Mois sont codés par somme, permettant d'étudier l'influence de ces variables par rapport aux valeurs moyennes. Notez que bien que les scores de lisibilité soient fortement corrélés, ils ne sont combinés dans aucun modèle.

Pour toutes les mesures, les résidus sont assez bien conformes à l'hypothèse de normalité (selon leur histogramme et leurs graphiques Q-Q), bien que les mesures de Kincaid, de Coleman-Liau et de Fog montrent de légers écarts par rapport à la distribution normale. De même, l'homoscedasticité pour tous les modèles est également bonne (selon les graphiques des résidus). Les informations de tous les modèles de régression linéaire peuvent être trouvées dans le tableau 6.

Comme vous pouvez le constater, tous les modèles de régression linéaire indiquent des différences significatives entre les valeurs de lisibilité pour les deux matières (HL vs FAL) pour chacune des métriques. Notez que les modèles (selon les analyses ANOVA) n'ont pas montré de différences significatives résultant des variables année et mois (p>.05), à l'exception du modèle pour Coleman-Liau, qui a montré une influence significative de l'Année (F(11, 23) = 2.3303; p=.04) et du modèle pour Dale-Chall, qui a montré une interaction significative entre l'Année et le Mois (F(10, 23) = 3.2075; p=.01). Notez que Dale-Chall a déjà montré les plus grands écarts dans les corrélations avec d'autres mesures, ce qui peut être dû à l'influence significative de l'interaction entre les variables Année et Mois.

## 5 Discussion

Nos résultats indiquent que les examinateurs de 12e année pour les matières HL et FAL ont sélectionné des textes qui sont cohérents dans le temps (aucune différence significative entre les années et les mois) et différents pour chaque niveau (différences significatives entre HL et FAL). Cela correspond au point de vue selon lequel la matière HL est plus complexe et s'adresse à des apprenants ayant une compétence linguistique plus élevée que ceux de la matière FAL, comme le soutient la lisibilité des textes des examens en anglais.

À partir de ce résultat, nous espérons que ce sera également le cas pour les textes d'examen des langues autochtones. Comme il a été mentionné dans la section Contexte, les programmes d'études des langues autochtones sont souvent traduits à partir des programmes d'études en anglais. En raison de cela, nous espérons que les sélections de textes dans les langues autochtones reflètent également les pratiques anglaises en ce qui concerne la lisibilité.

Les neuf métriques étudiées dans cet article présentent toutes un comportement similaire. Tout d'abord, les résultats de corrélation n'indiquent aucune différence significative entre les métriques. Toutes les métriques présentent une forte corrélation lorsqu'on considère la lisibilité des textes d'examen. Deuxièmement, les mesures fournissent des modèles de régression linéaire similaires avec seulement des différences mineures.

Il y a deux résultats inattendus. Tout d'abord, Coleman-Liau montre une forte corrélation positive avec les autres mesures de l'étude, mais le modèle de régression linéaire indique qu'il existe des différences significatives entre les différentes années. Cela peut être dû au fait que Coleman-Liau découpe les textes en morceaux de 100 mots chacun, puis utilise les moyennes pour calculer le résultat global.

Deuxièmement, le modèle de régression linéaire Dale-Chall montre également des différences statistiquement significatives en termes d'années et de mois. Malheureusement, cette recherche exploratoire n'explore pas ces particularités en détail. Néanmoins, si l'on doit utiliser une métrique conçue d'après l'indice Dale-Chall, une liste de mots fréquemment utilisés devrait être générée dans la langue de choix. À l'heure actuelle, de telles listes n'existent pas encore dans les langues officielles autochtones d'Afrique du Sud. Une exception est la liste de mots fréquemment utilisés en afrikaans compilée par McKellar pour la métrique de lisibilité des textes en afrikaans (Jansen, Richards & Van Zyl 2017, p.154).

## 6 Conclusion

Dans cet article, nous avons exploré la lisibilité des textes d'examen de fin d'études secondaires en anglais HL et FAL utilisés en Afrique du Sud. Nous avons utilisé neuf métriques classiques de lisibilité pour étudier la lisibilité de chaque texte. Nous avons montré que les neuf métriques sont significativement et positivement corrélées entre elles. Les modèles de régression linéaire ont montré qu'il existe des différences significatives constantes entre les textes du HL et du FAL. De plus, les modèles n'ont pas identifié de différences significatives entre les textes HL ou FAL utilisés lors des différents examens.

L’un des objectifs de la recherche exploratoire décrite dans cet article était de savoir si les textes d’examen peuvent être utilisés dans le développement de mesures de lisibilité des textes pour les langues autochtones sud-africaines. Étant donné que les programmes d'enseignement des langues autochtones sont traduits à partir des programmes d'enseignement génériques en anglais, on peut s'attendre à des caractéristiques de lisibilité similaires pour les textes d'examen des langues autochtones. Autrement dit, on peut s'attendre à ce que les textes HL et FAL pour les langues autochtones sud-africaines soient significativement différents, tandis que les textes utilisés lors de différents examens ne devraient présenter aucune différence significative de lisibilité.

Les résultats présentés dans cet article indiquent également des pistes pour les travaux futurs. Par exemple, on pourrait explorer les raisons de la corrélation plus faible entre l'indice Dale-Chall et les indices SMOG et Fog. De plus, des listes de mots fréquemment utilisés pourraient être compilées pour chaque langue autochtone afin d'explorer comment les métriques basées sur des corpus, telles que l'indice Dale-Chall, affectent les résultats de lisibilité du texte dans les langues autochtones officielles sud-africaines. Par ailleurs, les métriques basées sur les syllabes montrent la nécessité de développer des outils linguistiques informatiques pour les langues autochtones, tels que des syllabificateurs pour identifier automatiquement les syllabes.

## Remerciements

Cette recherche a été financée en partie par la National Research Foundation (NRF) Afrique du Sud (n° de subvention: 128875). Elle fait partie d'une étude plus large menée par le premier auteur sous la supervision du second auteur. Le titulaire de la subvention reconnaît que les opinions, les résultats et les conclusions ou recommandations exprimés dans toute publication issue de la recherche soutenue par la NRF sont ceux des auteurs, et que les sponsors n'acceptent aucune responsabilité à cet égard.

## Références

Amendum, SJ, Conradi, K & Hiebert, E 2018, 'Does text complexity matter in the elementary grades? A research synthesis of text difficulty and elementary students' reading fluency and comprehension', Educational Psychology Review, vol. 30, no. 1, pp. 121-151.

Anderson, J 1983, 'Lix and rix: Variations on a little-known readability index', Journal of Reading, vol. 26, no. 6, pp 490-496.

Barry, JG & Stevenson, TE 1975, 'Using a computer to calculate the Dale-Chall Formula', Journal of Reading, Vol. 19, no. 3, pp. 218-222.

Basaraba, D, Yovanoff, P, Alonzo, J & Tindal, G 2013, 'Examining the structure of reading comprehension: do literal, inferential, and evaluative comprehension truly exist?', Reading and Writing, vol. 26, no. 3, pp. 349-379.

Begeny, JC & Greene, DJ 2014, 'Can readability formulas be used to successfully gauge difficulty of reading materials?', Psychology in the Schools, vol. 51, no. 2, pp. 198-215.

Benjamin, RG 2012, 'Reconstructing readability: Recent developments and recommendations in the analysis of text difficulty', Educational Psychology Review, vol. 24, no. 1, pp. 63-88.

Coleman, M & Liau, TL 1975, 'A computer readability formula designed for machine scoring', Journal of Applied Psychology, vol. 60, no. 2, pp. 283-284.

Collins-Thompson, K 2014, 'Computational assessment of text readability: A survey of current and future research', ITL-International Journal of Applied Linguistics, vol. 165, no. 2, pp. 97-135.

Courtis, JK 1987, 'Fry, smog, lix and rix: Insinuations about corporate business communications', The Journal of Business Communication, vol. 24, no. 2, pp. 19-27.

Dale, E & Chall, JS 1948, 'A formula for predicting readability: Instructions', Educational research bulletin, Vol. 27, No. 2, pp. 37-54.

DBE 2011a, English first additional language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government printing works, Pretoria.

DBE 2011b, English home language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government Printing Works, Pretoria.

DBE 2011c, English second additional language, Further Education and Training Phase Grades 10–12: Curriculum and Assessment Policy Statement (CAPS), Government Printing Works, Pretoria.

DBE 2012, National policy pertaining to the programme and promotion requirements of the National Curriculum Statement Grades R – 12, Government printing works, Pretoria.

DBE 2016, Curriculum and Assessment Policy Statement Foundation Phase Grades 1-3: English Second Additional Language, Government printing works, Pretoria.

DBE 2017, Official Languages: First Additional Language Examination Guidelines, Department of Basic Education, viewed 13 Aug 2021, https://www.education.gov.za/Portals/0/CD/2017%20NSC%20Exam%20Guidelines/AMENDED%20FAL%20GR%2012%20Exam%20Guidelines%202017.pdf?ver=2017-02-22-095618-000

DBE 2019, The discontinuation of the multiple examination opportunities (MEO) dispensation with effect from 2020, Circular E 29 of 2019, Department of Basic Education, viewed 26 Aug 2021, https://www.education.gov.za/Portals/0/Documents/Publications/Circular%20E29%20of%202019.pdf?ver=2019-10-28-142703-507 De Vos, M, Van der Merwe, K & Van der Mescht, C 2014, 'A linguistic research programme for reading in African languages to underpin CAPS.' Journal for Language Teaching vol. 48, no. 2, pp. 149-177.

De Wet, A 2021, The development of a contextually appropriate measure of individual recovery for mental health service users in a South African context, doctoral thesis, Stellenbosch University, Stellenbosch.

Duff, D 2019, 'The effect of vocabulary intervention on text comprehension: Who benefits?', Language, speech, and hearing services in schools, vol. 50, no. 4, pp. 562-578.

Eltorai, AE, Naqvi, SS, Ghanian, S, Eberson, CP, Weiss, APC, Born, CT & Daniels, AH 2015, 'Readability of invasive procedure consent forms', Clinical and translational science, vol. 8, no. 6, pp. 830-833.

Flesch, R 1948, 'A new readability yardstick', Journal of applied psychology, vol. 32, no. 3, pp. 221-233.

Gunning, R 1952, 'The technique of clear writing', McGraw-Hill: New York.

Gunning, R 1969, 'The fog index after twenty years', Journal of Business Communication, vol. 6, no. 2, pp. 3-13.

Harden, S 2018, Comparison of readability indices with grades 1-5 narrative and expository texts, doctoral thesis, Wayne State University, Michigan.

Heydari, P 2012, 'The validity of some popular readability formulas', Mediterranean Journal of Social Sciences, vol. 3, no, 2, pp. 423-423.

Jansen, C, Richards, R & Van Zyl, L 2017, 'Evaluating four readability formulas for Afrikaans', Stellenbosch Papers in Linguistics Plus, vol. 53, pp.149-166.

Joubert, K & Githinji, E 2014, 'Quality and readability of information pamphlets on hearing and paediatric hearing loss in the Gauteng Province, South Africa', International journal of pediatric otorhinolaryngology, vol. 78, no. 2, pp. 354-358.

Kärbla, T, Uibu, K & Männamaa, M 2019, 'National Estonian-language tests: What is measured in text comprehension tasks?', New Trends and Issues Proceedings on Humanities and Social Sciences, vol. 6, no. 5, pp. 8-16.

Kärbla, T, Uibu, K & Männamaa, M 2020, 'Teaching strategies to improve students' vocabulary and text comprehension', European Journal of Psychology of Education, vol. 35, pp. 1-20.

Kate, R, Luo, X, Patwardhan, S, Franz, M, Florian, R, Mooney, R, Roukos, S & Welty, C 2010, 'Learning to predict readability using diverse linguistic features', 23rd International Conference on Computational Linguistics' (Coling 2010), August 2010, Beijing, pp. 546-554.

Kincaid, JP & Delionbach, LJ 1973, 'Validation of the Automated Readability Index: A follow-up', Human Factors, vol. 15, no. 1, pp. 17-20.

Kincaid, JP, Fishburne Jr. RP, Rogers, RL & Chissom, BS 1975, Derivation of new readability formulas (automated readability index, fog count and flesch reading ease formula) for navy enlisted personnel, vol. 56, pp. i-39.

Leopeng, MT 2019, Translations of informed consent documents for clinical trials in South Africa: are they readable?, masters dissertation, University of Cape Town, Cape Town.

Mc Laughlin, GH 1969, 'SMOG grading-a new readability formula', Journal of reading, vol. 12, no.8, pp. 639-646.

Mcnamara, DS, Louwerse, MM & Graesser, AC 2002, Coh-Metrix: Automated cohesion and coherence scores to predict text readability and facilitate comprehension, Technical report, Institute for Intelligent Systems, University of Memphis.

Mesmer, HA, Cunningham, JW & Hiebert, EH 2012, 'Toward a theoretical model of text complexity for the early grades: Learning from the past, anticipating the future', Reading research quarterly, vol. 47, no. 3, pp. 235-258.

Meyer, BJ 2003, 'Text coherence and readability', Topics in Language Disorders, vol. 23, no. 3, pp. 204-224.

Nouwens, S, Groen, MA & Verhoeven, L 2016, 'How storage and executive functions contribute to children's reading comprehension', Learning and Individual Differences, vol. 47, pp. 96-102.

Nyman, P, Kearl, BE & Powers, RD 1961, 'An attempt to shorten the word list with the Dale-Chall readability formula', Educational Research Bulletin, vol. 40, no. 6, pp.150-152.

Phillips Galloway, E, Uccelli, P, Aguilar, G & Barr, CD 2020, 'Exploring the cross-linguistic contribution of Spanish and English academic language skills to English text comprehension for middle-grade dual language learners', AERA Open, vol. 6, no. 1, pp. 1-20.

Probert, T, & De Vos, M 2016 'Word recognition strategies amongst isiXhosa/English bilingual learners: The interaction of orthography and language of learning and teaching.' Reading & Writing-Journal of the Reading Association of South Africa, vol. 7, no. 1, pp.1-10.

Senter, R & Smith, EA 1967, 'Automated readability index', University of Cincinnati, Ohio.

Sibanda, L 2013, A case study of the readability of two Grade 4 Natural Sciences textbooks currently used in South African schools, masters thesis, Rhodes University, Grahamstown.

Spencer, M, Gilmour, AF, Miller, AC, Emerson, AM, Saha, NM & Cutting, LE 2019, 'Understanding the influence of text complexity and question type on reading outcomes', Reading and writing, vol. 32, no. 3, pp. 603-637.

Stahl, SA 2003, 'Vocabulary and readability: How knowing word meanings affects comprehension', Topics in language disorders, vol. 23, no. 3, pp. 241-247,

Stenner, AJ, Burdick, H, Sanford, EE & Burdick, DS 2006, 'How accurate are Lexile text measures?', Journal of Applied Measurement, vol. 7, no. 3, pp. 307-322.

Stevens, KT, Stevens, KC & Stevens, WP 1992, Measuring the readability of business writing: The cloze procedure versus readability formulas, The Journal of Business Communication (1973), vol. 29, no. 4, pp. 367-382.

Tennent, W 2014, Understanding reading comprehension: Processes and practices, Sage, London.

Tshesane, TMJ 2014, Evaluating the functionality of the translated Sepedi Home Language CAPS for Grade 10-12, masters research report, University of the Witwatersrand, Johannesburg.

Vajjala, S & Meurers, D 2014, 'Readability assessment for text simplification: From analysing documents to identifying sentential simplifications', ITL-International Journal of Applied Linguistics, vol. 165, no. 2 pp. 194-222.

Van Der Walt, C 2010, 'Of shoes-and ships-and sealing-wax: A dynamic systems approach to language curriculum orientation', Southern African Linguistics and Applied Language Studies, vol. 28, no. 4, pp. 323-337.

Van Der Walt, C 2018, 'The category Language Structures and Conventions in the CAPS for English First Additional Language: a critical analysis', Journal for Language Teaching, vol. 52, no. 1, pp. 170-200.

Wissing, GJ, Blignaut, AS & Van Den Berg, K 2016, 'Using readability, comprehensibility and lexical coverage to evaluate the suitability of an introductory accountancy textbook to its readership', Stellenbosch Papers in Linguistics, vol. 46, pp. 155-179.

Zhou, S, Jeong, H & Green, PA, 2017, 'How consistent are the best-known readability equations in estimating the readability of design standards?', IEEE Transactions on Professional Communication, vol. 60, no. 1, pp. 97-111.
