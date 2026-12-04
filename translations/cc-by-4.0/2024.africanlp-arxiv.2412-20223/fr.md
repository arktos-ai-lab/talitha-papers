> Machine translation (fr) of "AfriHG: News headline generation for African Languages" by Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, David Ifeoluwa Adelani, https://arxiv.org/abs/2412.20223, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRIHG : GÉNÉRATION DE TITRES D'ACTUALITÉS POUR LES LANGUES AFRICAINES

Toyib Ogunremi, Serah Akojenu, Anthony Soronnadi, Olubayo Adekanmbi, David Ifeoluwa Adelani

**Affiliations**  
Toyib Ogunremi 1, Serah Akojenu 1, Anthony Soronnadi 1, Olubayo Adekanmbi 1,  
David Ifeoluwa Adelani2  
1Data Scientists Network  
2University College London  
, 

## RÉSUMÉ

Cet article présente AfriHG, un jeu de données de génération de titres d'actualités créé en combinant les jeux de données XLSum et MasakhaNEWS, axé sur 16 langues largement parlées en Afrique. Nous avons expérimenté avec deux modèles seq2eq (mT5-base et AfriTeVa V2), et le LLM Aya-101. Nos résultats montrent que les modèles seq2seq centrés sur l’Afrique tels que AfriTeVa V2 surpassent le modèle massivement multilingue mT5-base. Enfin, nous montrons que la performance de l'ajustement fin d'AfriTeVa V2 avec 313M paramètres est compétitive par rapport au prompting d'Aya-101 LLM avec plus de 13B paramètres.

## 1 INTRODUCTION

Le résumé automatique est une tâche établie de génération automatique de texte en TAL, qui consiste à extraire les parties ou sections les plus importantes pouvant décrire la section importante ou générale de l'ensemble du document. Il existe deux types populaires de résumé de texte (Dalal & Malik, 2013): (1) résumé extractif et (2) résumé abstrait. Le résumé automatique extractif se concentre sur la concaténation d'extraits ou de passages d'un document en tant que résumé, tandis que le résumé automatique abstractif se concentre sur le paraphrasage ou le recadrage et la compression de l'information qui capturent les principaux points clés du document. Le résumé automatique abstractif est populaire de nos jours grâce à sa capacité à générer un résumé diversifié et cohérent du document à résumer avec l'application d'architectures de réseaux de neurones artificiels (Shukla et al., 2023). Dans cet article, nous nous concentrons sur la génération de titres d'actualités – qui peut être considérée comme un type spécial de résumé automatique abstractif, car elle implique d'extraire des informations pouvant servir de titre à l'actualité ou de résumé en une ligne. Nous avons créé AFRIHG, un nouveau jeu de données avec des paires article-titre obtenues à partir d'articles de presse populaires comme BBC, VOA et Isolezwe, couvrant 16 langues largement parlées en Afrique. Nous avons évalué la performance de cette tâche de génération de titres d'actualité sur deux modèles multilingues T5 : mT5 (Xue et al., 2021) et AfriTeVa V2 (Oladipo et al., 2023). Notre évaluation montre une très bonne performance similaire au résumé automatique de textes, et AfriTeVa V2 est plus performant que mT5 car il a été pré-entraîné sur beaucoup plus de langues africaines. Cependant, les langues à système d'écriture non latin obtiennent un score très faible (< 4,0 Rouge (Lin, 2004) score 1) dans la génération de titres d'actualités, contrairement à la tâche de résumé automatique où elles ont obtenu d'excellents résultats (> 20,0 Rouge score 1). Enfin, nous avons évalué Aya LLM (Üstün et al., 2024) — un modèle mT5-XXL ajusté par instructions — sur plusieurs tâches, y compris le résumé automatique et la génération de titres de XL-SUM (Hasan et al., 2021). Nos résultats montrent que AfriTeVa V2 avec 313M est compétitif par rapport à Aya avec des paramètres 13B. Pour la reproductibilité, nous publions le code et les données sur GitHub.

## 2 DONNÉES ET LANGUES COUVERTES

Cet article utilise des articles de presse et leurs titres respectifs tels que publiés par BBC News, une division de la British Broadcasting Corporation (BBC). Fondée le 14 novembre 1922, BBC News est devenue la plus grande organisation de diffusion d'informations au monde, réputée pour sa couverture mondiale complète et son intégrité journalistique. Elle propose un mélange de diffusions radio, internet et télévisées, ce qui en fait une source idéale pour un contenu d'actualité diversifié et de haute qualité. Notamment, BBC News étend sa portée au-delà des langues bien dotées en ressources comme l'anglais, le français et l'arabe, en proposant du contenu dans 10 langues africaines, à savoir : l'amharique, le haoussa, l'igbo, le kirundi, le pidgin nigérian, l'oromo, le somali, le kiswahili, le tigrinya et le yorùbá. D'autres sources d'information sont Isolezwe pour les langues isiXhosa et isiZulu, et VOA pour la langue Shona.

Données de référence Nous avons collecté des données de résumé automatique à partir de XL-Sum (Hasan et al., 2021) — un jeu de données contenant 1 million de paires d'articles de presse et de résumés dans 44 langues collecté à partir des actualités de la BBC, est le premier jeu de données de résumé automatique abstractif disponible publiquement. Cet ensemble de données incluait également les informations sur les titres pour chaque article. Nous avons fusionné ces données avec le corpus utilisé pour créer le corpus MasakhaNEWS (Adelani et al., 2023) — un jeu de données de classification des sujets d'actualité couvrant 16 langues largement parlées en Afrique. Nous avons fusionné ces deux ensembles de données et supprimé les doublons. Nous avons conservé les partitions de développement et de test du jeu de données XL-SUM original pour une comparaison équitable entre les tâches de résumé automatique de nouvelles et de génération de titres, tout en maintenant la répartition TRAINDEV-TEST de 80 %-10 %-10 % pour les langues non couvertes par BBC/XL-SUM, à savoir chiShona, isiXhosa et isiZulu. Après avoir combiné les ensembles de données, nous avons filtré les articles très courts qui font moins de 10 caractères.

Nous appelons notre nouveau jeu de données AfriHG — il couvre 16 langues parlées en Afrique, 13 proviennent des sites web de la BBC, dont 10 langues africaines, l'arabe, l'anglais et le français. Le reste des langues couvertes proviennent du corpus MasakhaNEWS : le shona (obtenu de Voice of America), l'isiXhosa et l'isiZulu. Les deux dernières proviennent du site web Isolezwe.

## 3 MODÈLES DE BASE

Nous effectuons l'ajustement fin de deux modèles séquence-à-séquence T5 (Raffel et al., 2020) sur les tâches de génération de titres d'actualités : mT5-base Xue et al. (2021) et AfriTeVa V2-base (Oladipo et al., 2023). Nous effectuons l'ajustement fin des modèles en utilisant une taille de lot de 4, un nombre d'époques de 3 et le taux d'apprentissage par défaut de 5e−5. Tous les modèles sont ajustés finement sur un seul GPU Nvidia A10 en utilisant le cadre HuggingFace (Wolf et al., 2020). Nous fournissons des informations détaillées sur les modèles T5 ci-dessous :

mt5-base mT5-base est un modèle multilingue T5 avec 580M paramètres. Il a été pré-entraîné sur le corpus mC4 avec 6,63 billions de tokens couvrant 101 langues, dont 17 langues parlées en Afrique : afrikaans, amharique, arabe, chichewa, anglais, français, hausa, igbo, malgache, shona, sinhala, somali, sotho, kiswahili, isiXhosa, yorùbá, isiZulu.

Afriteva V2 Afriteva V2 base est une extension du modèle AfriTeVa (Ogundepo et al., 2022) de 10 langues africaines à 20 langues largement parlées en Afrique. Le modèle de base contient environ 313M paramètres. Similaire à mT5-base, il possède 12 couches, 12 têtes d'attention et une longueur de séquence de tokens de 512. Il a été pré-entraîné sur le jeu de données WURA — une version nettoyée du corpus mC4 contenant 29,3 Go de données. AfriTeVa V2 couvre toutes les langues de l’ensemble de données AfriHG.

Aya Aya est un modèle massivement multilingue ajusté par instructions (Üstün et al., 2024) disponible dans 101 langues. Il s'agit d'un grand modèle de langage de 13B paramètres construit par ajustement fin d'un modèle XXL-T5 ajusté finement sur le jeu de données Aya (Singh et al., 2024) composé de 25 langues africaines. Aya couvre 12 des langues évaluées dans le jeu de données AfriHG.

## 4 RÉSULTATS

Le tableau 1 compare le résultat du résumé automatique d'actualités et de la génération de titres. En comparant les deux modèles T5 sur la génération de titres, dans toutes les langues que nous avons évaluées, AfriTeVa V2-base était systématiquement meilleur que le mT5-base avec un gain de performance moyen en score Rouge de +2.8/+1.5/+2.6 (R1/R2/RL). Cela montre qu'AfriTeVa V2 est un meilleur modèle de langage pré-entraîné pour les langues africaines puisqu'il a vu plus de données pendant le pré-entraînement. Pour les systèmes d'écriture non latins tels que l'arabe, l'amharique et le tigrinya, nous avons obtenu de faibles scores Rouge lorsque nous avons utilisé le tokeniseur automatique par défaut fourni par HuggingFace. Cependant, le passage au tokeniseur dépendant de la langue/écriture a donné des scores plus réalistes. L'écart de performance sans le tokeniseur spécifique au système d'écriture peut atteindre jusqu'à −20 points de différence dans les performances R1/RL. Nous laissons cela pour une investigation ultérieure.

p03-01.png

Tableau 1: Score Rouge (R1/R2/RL) comparant le résumé des nouvelles et la génération des titres des nouvelles. Les résultats du modèle de résumé de base ont été obtenus à partir de (Hasan et al., 2021). - / - / - indique les valeurs d'évaluation qui ne sont pas disponibles dans le XL-Sum

Enfin, nous avons évalué Aya et montré qu'il est compétitif par rapport à AfriTeVa V2-base, obtenant le meilleur résultat pour 9 des 16 langues. Cependant, il a encore du mal avec les scripts non latins. Bien qu'Aya LLM ait plus de 43 fois plus de paramètres que AfriTeVa V2, et ait vu les mêmes données d'entraînement, les performances sont très similaires. Cela montre qu'il y a encore un certain avantage à utiliser le paradigme d'ajustement fin plutôt que le prompting lorsqu'il y a abondance de données d'entraînement à l'ère des LLM.

## 5 CONCLUSION

Dans cet article, nous avons présenté AfriHG, un corpus étendu de génération de titres d'actualités africaines compilé à partir du jeu de données XL-SUM et du corpus MasakhaNEWS. Nous avons ajouté le corpus MasakhaNEWS pour élargir la couverture linguistique tout en fournissant davantage de catégories d'actualités non disponibles dans le jeu de données XL-Sum pour une évaluation plus inclusive. Nous avons effectué des expériences sur cet ensemble de données en utilisant des modèles linguistiques multilingues pré-entraînés de pointe et avons démontré la capacité de ces modèles seq2seq à générer des titres pour des articles de presse dans diverses langues africaines. Les travaux futurs se concentreront sur l'évaluation de la performance d'autres LLM tels que les types de modèles GPT-4, LlaMa et Gemma.

## Notes

1 https://github.com/dadelani/AfriHG

2 https://www.voashona.com/

3 https://www.isolezwelesixhosa.co.za/ and https://www.isolezwe.co.za/

4 https://huggingface.co/datasets/castorini/wura

5 https://huggingface.co/UBC-NLP/AraT5-base

6 https://huggingface.co/rasyosef/bert-amharic-tokenizer

7 https://huggingface.co/abrhaleitela/TigXLNet

## RÉFÉRENCES

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, sana al azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Tshinu Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. Masakhanews: News topic classification for african languages, 2023.

Vipul Dalal and Latesh Malik. A survey of extractive and abstractive text summarization techniques. In 2013 6th International Conference on Emerging Trends in Engineering and Technology, pp. 109–110, 2013. doi: 10.1109/ICETET.2013.31.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pp. 4693–4703, Online, August 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.findings-acl.413.

Chin-Yew Lin. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pp. 74–81, Barcelona, Spain, July 2004. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W04-1013.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pp. 126–135, Hybrid, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.deeplo-1.14. URL https://aclanthology.org/2022.deeplo-1.14.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. Better quality pre-training data and t5 models for African languages. In Houda Bouamor, Juan Pino, and Kalika Bali (eds.), Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 158–168, Singapore, December 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.emnlp-main.11. URL https://aclanthology.org/2023.emnlp-main.11.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Karishma Shukla, Kartik Barange, Prajakta Shahabade, Akanksha Pandey, and Dnyaneshwar Bavkar. Abstractive text summarization using transformer based approach. 06 2023. doi: 10.55041/IJSREM22369.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. Aya dataset: An open-access collection for multilingual instruction tuning, 2024.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. Aya model: An instruction finetuned open-access multilingual language model, 2024.
