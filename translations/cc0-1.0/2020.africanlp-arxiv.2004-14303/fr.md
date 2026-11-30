> Machine translation (fr) of "TUNIZI: a Tunisian Arabizi sentiment analysis Dataset" by Chayma Fourati, Abir Messaoudi, Hatem Haddad, https://arxiv.org/abs/2004.14303, licensed Creative Commons CC0 1.0 Universal (Public Domain Dedication) (https://creativecommons.org/publicdomain/zero/1.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TUNIZI : UN JEU DE DONNÉES D'ANALYSE DE SENTIMENT EN ARABIZI TUNISIEN

Chayma Fourati, Abir Messaoudi, Hatem Haddad

**Affiliations**  
Chayma Fourati  
iCompass  
49, Street of Marseille, Tunisia  
  
Abir Messaoudi  
iCompass  
49, Street of Marseille, Tunisia  
  
Hatem Haddad  
iCompass  
49, Street of Marseille, Tunisia  


## RÉSUMÉ

Sur les réseaux sociaux, les personnes arabes ont tendance à s'exprimer dans leurs propres dialectes locaux. Plus particulièrement, les Tunisiens utilisent la forme informelle appelée "Arabizi tunisien". Les études analytiques cherchent à explorer et à reconnaître les opinions en ligne visant à les exploiter à des fins de planification et de prévision, telles que la mesure de la satisfaction du client et l'établissement de stratégies de vente et de marketing.

Cependant, les études analytiques basées sur l'apprentissage profond sont gourmandes en données. En revanche, les langues et dialectes africains sont considérés comme des langues à faibles ressources. Par exemple, à notre connaissance, il n'existe aucun jeu de données annotées en arabizi tunisien. Dans cet article, nous introduisons TUNIZI, un jeu de données d'analyse de sentiments en arabizi tunisien, collecté à partir des réseaux sociaux, prétraité pour les études analytiques et annoté manuellement par des locuteurs natifs tunisiens.

## 1 TUNISIEN ARABIZI

L'arabizi tunisien représente le texte arabe tunisien écrit en utilisant des caractères latins et des chiffres plutôt que des lettres arabes. Pour illustrer davantage, quelques exemples de mots Arabizi tunisiens avec la traduction en MSA et en anglais sont présentés dans le Tableau 1.

Tableau 1: Exemples de mots tunisiens arabizi communs traduits en MSA et en anglais

p01-01.png

Dans Younes et al (2018), une enquête a été menée pour évaluer la disponibilité des ensembles de données sur le dialecte tunisien. Les auteurs ont conclu que tous les ensembles de données tunisiens existants utilisent des lettres arabes et qu'il y a un manque d'ensembles de données tunisiens annotées en arabizi.

Bouamor et al. (2014) ont présenté un corpus parallèle multidialectal de cinq dialectes arabes : égyptien, tunisien, jordanien, palestinien et syrien afin d'identifier les similarités et les différences possibles entre eux. Les résultats du coefficient de chevauchement, représentant le pourcentage de chevauchement lexical entre les dialectes, ont révélé que le dialecte tunisien a le moins de chevauchement avec tous les autres dialectes arabes.

Ces résultats mettent en évidence le problème que le dialecte tunisien est une langue à faibles ressources et il est nécessaire de créer des ensembles de données tunisiennes pour des études analytiques.

Dans cet article, nous présentons TUNIZI, un ensemble de données Arabizi tunisien pour les études d'analyse de sentiment.

## 2 ensemble de données TUNIZI

TUNIZI comprend plus de 9k phrases tunisiennes écrites uniquement en tunisien Arabizi. TUNIZI est collecté à partir des commentaires sur le réseau social Youtube. Les vidéos choisies comprenaient des sports, de la politique, de la comédie, des émissions de télévision, des séries télévisées, des arts et des vidéos musicales tunisiennes afin que le jeu de données soit représentatif et contienne différents types d'âges, d'origines, d'écritures, etc. Un script a été écrit par l'équipe iCompass et utilisé dans toutes les activités de web scraping. Après avoir collecté les commentaires, un autre script a été écrit pour supprimer les commentaires écrits en français et en anglais. Le choix du français et de l'anglais a été fait par l'équipe iCompass car ils représentent les langues les plus utilisées par les Tunisiens. Cependant, tous les commentaires non tunisiens en Arabizi n'ont pas été supprimés, donc un processus manuel a été effectué afin de s'assurer que le jeu de données contient uniquement des commentaires en Arabizi tunisien.

Tableau 2: Commentaires de l’Arabizi tunisien traduits en MSA et en anglais

p02-01.png

Le tableau 2 présente des exemples de commentaires avec la traduction en MSA romanisé et en anglais, où le premier commentaire a été annoté comme positif et le second comme négatif.

TUNIZI a été prétraité en supprimant les liens, les symboles emoji et la ponctuation. La tâche d'annotation a été divisée équitablement entre cinq locuteurs natifs tunisiens qui ont annoté les commentaires comme positifs ou négatifs. Les trois hommes et les deux femmes annoteurs ont un niveau d’études supérieur (Master/PhD). Deux titulaires de doctorat masculins, âgés de 43 et 42 ans; une femme et un homme, tous deux âgés de 25 ans, travaillant comme ingénieurs de recherche et développement à iCompass et une femme âgée de 23 ans, étudiante en génie logiciel. Une évaluation de l'annotation a ensuite été réalisée par les deux femmes afin de s'assurer que l'annotation était correcte.

En conséquence, l'ensemble de données est équilibré, contenant 47% des commentaires positifs et 53% des commentaires négatifs. Ainsi, les statistiques, après prétraitement, y compris le nombre total de commentaires, le nombre de commentaires positifs, le nombre de commentaires négatifs, le nombre de mots et le nombre de mots uniques sont indiqués dans le tableau 3.

Tableau 3: Statistiques des ensembles de données

p02-02.png

## 3 CONCLUSION

Nous avons présenté TUNIZI, le premier jeu de données Tunisien Arabizi incluant plus de 9K phrases couvrant différents sujets, pré-traitées et ayant une annotation de polarité de sentiment équilibrée. Afin d’aider la communauté africaine du NLP dans d’autres activités de recherche, l’ensemble de données est disponible publiquement sur le lien Github: https://github.com/chaymafourati/TUNIZI-Sentiment-Analysis-Tunisian-Arabizi-Dataset.

À mesure que l'intérêt pour le Traitement Automatique des Langues, en particulier pour les langues africaines, croît, une étape naturelle pour l'avenir consisterait à construire des jeux de données Arabizi pour d'autres dialectes nord-africains sous-représentés tels que l'algérien et le marocain.

## Notes

1 Arabe standard moderne

## RÉFÉRENCES

Houda Bouamor, Kemal Oflazer, and Nizar Habash. A multidialectal parallel corpus of arabic. Ninth International Conference on Language Resources and Evaluation (LREC-2014), pp. 1240-1245, 2014.

Jihene Younes, Hadhemi Achour, Emna Souissi, and Ahmed Ferchichi. Survey on corpora availability for the tunisian dialect automatic processing. Joint International Conference on ICT in Education and Training, International Conference on Computing in Arabic, and International Conference on Geocomputing (JCCO: TICET-ICCA-GECO), pp. 1-7, 2018.
