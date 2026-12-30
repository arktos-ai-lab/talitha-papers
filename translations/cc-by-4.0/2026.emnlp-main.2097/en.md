> Source text of "The Geometry of Low-Resource Language Representations" by Francois Meyer, Jan Buys, https://aclanthology.org/2026.emnlp-main.2097/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## The Geometry of Low-Resource Language Representations

Francois Meyer, Jan Buys

**Affiliations**  
Francois Meyer and Jan Buys  
Department of Computer Science  
University of Cape Town  
, 

## Abstract

The performance gap between low- and high-resource languages in LLMs is widely known, but it remains unclear which internal model factors drive these disparities. In this paper, we characterise this gap through the lens of representational geometry. Comparing the geometric properties of hidden representations across 30 languages reveals that LLM geometry is systematically related to language data availability. The most consistent effect is in final layers, where low-resource languages exhibit representational degeneration. To counter this, we investigate the effectiveness of regularisation terms to penalise degeneration during continued pretraining (CPT). Experiments monolingually adapting 9 base LLMs to 10 African languages show that geometric regularisation successfully reduces representational degeneration during CPT. For larger models, cosine similarity-based regularisation marginally improves performance over vanilla CPT, with more consistent gains on the most challenging tasks. We establish that the representational geometry of low- and high-resource languages in LLMs is measurably distinct, and that targeted geometric intervention is a viable strategy for improving CPT for low-resource languages.

## 1 Introduction

LLM capabilities have developed unevenly across languages, with performance in low-resource languages lagging far behind that of high-resource languages (Adelani et al., 2025). This is primarily attributed to data scarcity (Joshi et al., 2020), with low-resource languages lacking sufficient pretraining data to enable generalisation across tasks. From an interpretability perspective, it is unclear which internal model factors contribute to performance degradation for low-resource languages. One way to study this is to compare how multilingual LLMs represent and process low- versus high-resource languages, with the goal of identifying the underlying causes of cross-lingual performance disparities.

p01-01.png

Figure 1: Geometric properties of final-layer token representations in Llama 3.1 8B (see Figures 4 and 5 in the appendix for all models). Lower-resource languages exhibit greater representational degeneration.

In this work, we study the role of LLM geometry. We analyse how the geometric properties of language vector spaces (token embeddings across model layers) relate to data size. Our hypothesis is that vector spaces of low-resource languages are geometrically degenerate, that is, they fail to utilise the full representational capacity. To test this, we use two metrics that characterise representational geometry from complementary perspectives: (1) Cosine similarity measures how directionally distinct individual vectors are, with high similarities indicating representational collapse (Gao et al., 2019). (2) Isotropy measures how uniformly the dimensions are utilised – anisotropic spaces have reduced effective dimensionality, which acts as a representational bottleneck (Rudman et al., 2022). Cosine similarity is a local, relational metric, while isotropy measures global space utilisation.

First, we conduct a multilingual analysis of LLM geometry. Using cosine similarity and isotropy, we compare how LLMs represent low- and high-resource languages. Across 30 languages and 9 open models, we observe a clear relationship between resource level and layer-wise geometry. The most consistent trend across metrics is in final layer representations: low-resource languages exhibit higher cosine similarity and anisotropy (as shown in Figure 1), both of which reflect representational degeneration. This shows that LLMs fail to learn geometrically rich representations for low-resource languages, limiting their ability to fully leverage their representational capacity.

Next, we use these findings to augment continued pretraining (CPT), wherein a base LLM is adapted for a low-resource language. We employ two regularisation terms that augment the training objective to explicitly steer LLM representations toward desired geometric properties: CosReg (Gao et al., 2019), which reduces pairwise cosine similarity to encourage more separable representations, and I-STAR (Rudman and Eickhoff, 2024), which increases isotropy to encourage more uniform use of the embedding space. These regularisation techniques have not previously been applied to CPT.

We adapt 9 base LLMs through monolingual CPT for 10 African languages, comparing vanilla CPT to geometrically regularised CPT. Geometric regularisation effectively reduces representational degeneration, offering a simple method for targeted geometric intervention. Evaluating on IrokoBench (Adelani et al., 2025), CosReg marginally improves CPT for larger models (Llama 3.1 8B, Qwen 3 8B, and Gemma 3 4/12B), producing its largest gains on AfriMGSM, a highly challenging task for under-resourced languages. CosReg outperforms I-STAR, suggesting that local separability is a more influential factor in low-resource language modelling than overcoming global representational bottlenecks.

In summary: we analyse how LLM geometry differs between low- and high-resource languages, observe clear differences in final-layer representations, and use geometrically regularised CPT to reduce these differences. Our findings highlight representational degeneration as a factor in the underperformance of low-resource languages, and present geometrically regularised CPT as a practical option for countering it.

## 2 Related Work

Previous studies on model geometry have repeatedly identified representational degeneration: embeddings fail to utilise the full capacity of the space. The most common metric for quantifying this phenomenon is cosine similarity, with high similarities reflecting embeddings clustered in a narrow region (Gao et al., 2019; Godey et al., 2024). LM representation spaces have also been shown to be anisotropic: variance is dominated by a few axes and available dimensions are not utilised uniformly (Rajaee and Pilehvar, 2022; Rudman et al., 2022). Godey et al. (2024) studied the connection between representational degeneration and model capacity, showing that final-layer representations of smaller LMs collapse onto a lower-dimensional subspace that acts as a representational bottleneck.

Several methods have been proposed to address representational collapse. A common strategy is to penalise degeneration during training with regularisation terms, based on cosine similarity (Gao et al., 2019), isotropic metrics (Zhang et al., 2022; Ji et al., 2023; Rudman and Eickhoff, 2024), or contrastive learning (Zhang et al., 2022; Xiao et al., 2023). Findings have been mixed and there is no clear consensus about the relationship between geometric properties and downstream performance. Reducing representational degeneration improved performance in some contexts (Gao et al., 2019; Rajaee and Pilehvar, 2022; Zhang et al., 2022; Hämmerl et al., 2023; Ji et al., 2023), but in others it had no effect or even degraded it (Rajaee and Pilehvar, 2021; Kovaleva et al., 2021; Zhang et al., 2022; Ding et al., 2022; Rudman and Eickhoff, 2024).

Some of the works outlined above have studied multilingual models (Rajaee and Pilehvar, 2022; Hämmerl et al., 2023; Ji et al., 2023) and designed methods to counter representational collapse in multilingual settings, such as training on parallel corpora (Hämmerl et al., 2023) or code-switched data (Ji et al., 2023). However, these studies focussed on masked LMs and sentence-level semantic tasks. In modern decoder-only LLMs, the relationship between data scarcity and representational geometry has not been studied. The question of whether low-resource languages have systematically different representational geometry from high-resource ones, and whether this can be addressed through geometric regularisation, remains unexplored. In this work we investigate both.

## 3 Methodology

This paper presents two complementary studies. First, we systematically compare the geometry of LLM representation spaces across low- and high-resource languages (Section 4). Second, based on these findings, we test regularisation terms that counteract the geometric deficiencies observed for low-resource languages (Section 5). Our overall approach follows the paradigm of actionable interpretability (Mosbach et al., 2024; Orgad et al., 2026): using insights from interpretability analysis to inform modelling decisions. In this section, we describe the experimental setup of our geometric analysis (Section 3.1) and our CPT experiments with geometric regularisation (Sections 3.2–3.3).

## 3.1 Geometric Analysis

Our starting point is to compare the geometric properties of representation spaces across different languages, models, and layers. We study 30 languages, selected to span a wide range of data availability. To quantify per-language data scarcity, we use corpus size in the MADLAD-400 dataset (Kudugunta et al., 2023) as a proxy. MADLAD is a popular multilingual pretraining corpus based on CommonCrawl. Although it does not reflect the exact training mixtures of the models we analyse (their pretraining corpora are not publicly disclosed), it provides a reasonable approximation of relative web-scale data availability across languages. Based on MADLAD data size, we group languages into five tiers of "resourcedness":

Very high (>200B chars): English, Spanish, French, Italian, Dutch

High (>5B chars): Estonian, Turkish, Swedish, Finnish, Danish, Norwegian, Lithuanian, Latvian

Medium (500M–5B chars): Afrikaans, Kiswahili, Kinyarwanda, Hausa, Amharic

Low (100M–500M chars): isiXhosa, chiShona, isiZulu, Igbo, Yorùbá, Sesotho

Very low (<100M chars): Oromo, Luganda, Ewe, Twi, Lingala, Wolof

We compare the representation spaces of these languages across 9 open models: Llama 3.2 (1B, 3B), 3.1 (8B) (Llama Team, 2024), Gemma 3 (1B, 4B, 12B) (Gemma Team, 2025), and Qwen 3 (1.7B, 4B, 8B) (Qwen Team, 2025). Our setup spans languages with varying levels of data availability, models with varying levels of multilingual competence, and models ranging from 1B to 12B parameters.

We use two metrics to quantify vector space geometry: cosine similarity and isotropy. For each language, we pass sentences from FLORES (Goyal et al., 2022) through a model and compute both metrics based on token embeddings from each layer.

## 3.1.1 Cosine similarity

For layer l, we compute the average pairwise cosine similarity as

p03-01.png

where i, j correspond to randomly sampled pairs of tokens from FLORES sentences, and h<sub>i</sub>, h<sub>j</sub> are hidden representations of these tokens in layer l. We sample N = 1000 token pairs per layer.

Cosine similarity is a local, relational metric, quantifying how directionally distinct vectors are. Averaged across a sample of embeddings, it estimates how geometrically concentrated or dispersed the representations of a language are. For LLM representations, cosine similarity typically ranges from 0 to 1. Low values indicate well-separated embeddings, while high values indicate embeddings collapsed onto a narrow, high-dimensional cone.

## 3.1.2 Isotropy

Average pairwise cosine similarity is often used as a measure of isotropy. However, Rudman et al. (2022) argue that it fails to capture the true definition of isotropy: how uniformly variance is distributed across the dimensions of a vector space.

They propose IsoScore, a metric that quantifies the degree to which the variance of a set of embeddings is uniformly distributed across all dimensions. Based on eigenvalues of the covariance matrix, it quantifies how evenly variance is spread across dimensions. Unlike cosine similarity, it is invariant to transformations that do not change isotropy (e.g. mean-based shifting). IsoScore measures global space utilisation, while cosine similarity captures local separability between individual vectors.

Following Rudman et al. (2022), we compute IsoScore for layer l, over a point cloud X of N = 5000 randomly sampled token embeddings from FLORES sentences, as

p03-02.png

where d is the embedding dimension and δ(X) ∈ [0, 1] is the isotropy defect, measuring how far the variance distribution of X deviates from uniformity (we refer the reader to Rudman et al. (2022) for a more detailed presentation of the IsoScore metric). A score of 1 indicates perfectly isotropic representations (all dimensions utilised evenly), while lower values reflect increasing anisotropy.

## 3.2 CPT with Geometric Regularisation

Our geometric analysis, outlined above, is an interpretability study that aims to highlight differences in LLM geometry across languages. Next, we consider a practical application where these differences might provide actionable insights: continued pretraining (CPT). In CPT, a pretrained checkpoint is further trained on a target language corpus under the model's original pretraining objective. It is used to adapt pretrained models to a specific language or limited set of languages.

CPT is the standard approach for developing high-quality LMs for low-resource languages, particularly in settings where training from scratch is computationally infeasible. For African languages, CPT has produced state-of-the-art results across different architectures, from masked language models (Alabi et al., 2022), to encoder–decoder models (Oladipo et al., 2023), and more recently decoder-based LLMs (Buzaaba et al., 2025; Yu et al., 2026).

We apply monolingual CPT to all 9 LLMs from our geometric analysis, on corpora from 10 African languages: Kinyarwanda, Hausa, Amharic, isiXhosa, chiShona, isiZulu, Igbo, Yorùbá, Sesotho, and Oromo. For CPT we use the WURA corpus (Oladipo et al., 2023), a high-quality filtered subset of mC4. We select languages in WURA that are in our very low-, low-, and medium-resource tiers, as this is where CPT offers most benefit (see Table 4 in the Appendix for corpus statistics). For each model and language, we continue pretraining the base LLM for 1 epoch on the target-language corpus. Our baseline models are adapted with vanilla CPT, in which the standard LM loss is minimised over the target-language corpus. Our hyperparameter tuning process and final CPT configuration is detailed in Appendix A.1.

Vanilla CPT is a strong baseline for low-resource language adaptation. Because CPT updates model parameters on target-language data, it provides an opportunity to correct the geometric deficiencies inherited from pretraining. We explicitly encourage this by augmenting the CPT objective with regularisation terms that penalise representational degeneration. We test two regularisation strategies, each targeting one of the geometric metrics from our analysis. We tune hyperparameters for both regularisers, as detailed in Appendix A.2.

CosReg Following Gao et al. (2019), we augment the training objective with a penalty based on the mean pairwise cosine similarity of all M token representations at layer l in a batch:

p04-01.png

where h<sub>1</sub>, . . . , h<sub>M</sub> are token representations at layer l in a training mini-batch. We set λ = 1 to penalise high pairwise cosine similarity and encourage more separable representations.

I-STAR Rudman and Eickhoff (2024) propose I-STAR, a regularisation term that estimates isotropy from the representations of a batch. It is based on IsoScore⋆, a differentiable variant of IsoScore that can be optimised during training. They apply it during masked LM finetuning, but suggest its use in pretraining as a promising direction for future work. We adopt I-STAR for CPT of decoder LLMs.

At each training step, we compute IsoScore⋆ for a randomly sampled batch subset of M′ = 1,000 token embeddings at layer l, and augment the training objective as follows:

p04-02.png

We set λ = 1 to penalise anisotropy and encourage more even utilisation of dimensions. Rudman and Eickhoff (2024) found that encouraging anisotropy with I-STAR (λ < 0) produced better results in the context of masked LM finetuning. We did test negative values of λ during hyperparameter tuning (Appendix A.2) but found no benefit for CPT.

## 3.3 Evaluation

To test the impact of geometric intervention, we compare target-language performance after vanilla CPT and geometrically regularised CPT. We evaluate adapted models on target-language data sets in IrokoBench (Adelani et al., 2025), a human-translated benchmark for African languages that includes natural language inference (AfriXNLI), multi-choice knowledge-based QA (AfriMMLU), and mathematical reasoning (AfriMGSM). We evaluate with LM Evaluation Harness (Gao et al., 2024) in zero-shot and few-shot settings (5-shot for AfriMMLU and AfriXNLI, 8-shot for AfriMGSM), using prompt templates from Adelani et al. (2025).

p05-01.png

Figure 2: Pairwise cosine similarity of representations across model layers, calculated as specified in Section 3.1.1 and averaged across languages within each tier of data availability.

## 4 Multilingual Geometric Analysis

We present our geometric analysis (Section 3.1) of nine models across 30 languages.

## 4.1 Geometry Across Languages and Layers

We observe clear differences between the geometric properties of high- and low-resource languages. Figure 2 plots average cosine similarity, grouped by data tier. Lower-resource languages have higher cosine similarity across most layers, while higher-resource language representations are more dispersed, indicating better local separability.

This trend is not only a binary distinction between low- and high-resource languages. In many layers, language data size and cosine similarity are strongly correlated: the lower-resource a language is, the higher its cosine similarity. This relationship can be seen in the Llama and Qwen plots of Figure 2, where cosine similarity decreases monotonically with data tier for many layers (from very low-resource to very high-resource). To quantify this relationship, we compute Spearman ρ correlation coefficients between MADLAD data size and cosine similarity for each layer. Table 1 reports ρ for evenly-spaced layers across all models. Deeper layers have strong negative correlations (similarity decreases as language "resourcedness" increases).

We also observe clear differences between the isotropy of high- and low-resource languages in some layers. Low-resource language representation spaces tend to be more anisotropic. This is hard to visualise because IsoScore differences are small (see Figure 3 in the appendix), but the correlation analysis between data size and IsoScore in Table 1 shows a clear pattern. Input layers have weak positive correlations, middle-layers have inconsistent correlations, and final layers have the strongest, positive correlations (IsoScore increases as language "resourcedness" increases).

One language emerged as an outlier: Amharic consistently deviated from what its data availability would predict (as shown in Figure 1). The layer-wise geometric profiles of Amharic were also markedly different from other languages in its resource tier. We attribute this to Amharic's use of the Ge'ez script, which sets it apart from the remaining languages, all of which use Latin script. Amharic shares no subword tokens with our other languages. Its representations originate from a geometrically isolated set of input embeddings and remain geometrically distinct throughout model layers. This highlights that resource level is not the only factor influencing LLM geometry and that linguistic typology can also play a role.

p06-01.png

Table 1: Spearman ρ between MADLAD size and geometric metrics across layers (0% = input embeddings, 100% = final layer, remaining columns are evenly-spaced hidden layers). We boldface ρ < −0.5 for cosine similarity and ρ > 0.5 for IsoScore.

## 4.2 Final Layer Degeneration

The most consistent trend across metrics and models concerns final layer representations, where low-resource languages reliably exhibit greater representational degeneration than high-resource ones. As shown in Figure 1 for Llama 3.1 8B (and Figures 4 and 5 in the appendix for all models), final-layer degeneration worsens as language data decreases. While absolute measures of degeneration actually improve for some models/languages in final layers (e.g. cosine similarity of Gemma models in Figure 2, IsoScore of most models in Figure 3), cross-lingual geometric differences persist and, in many instances, become more pronounced. The last column of Table 1 shows that the final layer is the only layer where representational degeneration correlates with data scarcity across all models and both metrics (ρ is consistently negative for cosine similarity and positive for IsoScore).

p06-02.png

Table 2: Final-layer geometry change from base models to CPT and regularised CPT (+CR: cosine regularisation, +IS: I-STAR), averaged over 10 CPT languages.

## 4.3 Geometry Across Models

Figures 2 and 3 also show geometric differences between model families. Yu et al. (2026) showed that Gemma 3 has strong multilingual capabilities, followed by Qwen 3 and Llama 3. This is reflected in LLM geometry – differences between lower and higher-resource languages shrink as multilingual coverage expands from Llama, to Qwen, and Gemma. Table 1 also shows that the correlation between data size and final-layer degeneration is strongest in Llama, weaker in Qwen, and weakest in Gemma (this holds for both cosine similarity and IsoScore). However, broader multilingual coverage does not eliminate cross-lingual disparities completely. Even in Gemma, where geometric differences are hard to discern in our plots, data scarcity still consistently correlates with representational degeneration in deeper layers.

A notable feature of our plots is the distinct geometric profile of Gemma compared to Llama and Qwen. In Figure 2, Gemma has high cosine similarity across most layers and a dramatic drop in the final layer. This likely reflects differences in architecture and pretraining between the model families. For example, unlike Llama and Qwen, Gemma applies layer normalisation both before and after each sublayer, which may constrain angular variation across layers. Gemma also uses a larger vocabulary, which requires more discriminative final-layer representations to predict next tokens. Other factors in Gemma pretraining, such as knowledge distillation and multi-modal pretraining, might also influence model geometry. Given architectural differences and varying pretraining choices, it is unsurprising that models have distinct geometric profiles. A detailed investigation of these effects is outside the scope of this work. Instead, we focus on what is consistent across all models: low-resource languages exhibit greater representational degeneration, regardless of architecture.

p07-01.png

Table 3: Average performance (%) across CPT languages (Base = pretrained model, CPT = vanilla continued pretraining, +CosReg / +I-STAR = regularised CPT). AfriMGSM scores are the averages of direct and chain-of-thought evaluations. We boldface the best-performing variant per model. ∆ and ∆% show, respectively, absolute and relative performance gains over base models.

## 5 CPT with Geometric Regularisation

In the previous section, we found that final-layer degeneration reliably worsens with data scarcity. We therefore apply regularisation (Equations 3 and 4) to final-layer token representations during CPT. We present our CPT experiments (Sections 3.2–3.3), comparing the impact of vanilla CPT and geometrically regularised CPT on LLM geometry and downstream performance across 10 African languages.

## 5.1 CPT and Representational Degeneration

First, we test whether geometric regularisation successfully changes LLM geometry as intended. Table 2 confirms that it does. CosReg consistently decreases average pairwise cosine similarity in the final layer, so token representations become more locally separable. I-STAR consistently increases IsoScore in the final layer, so representation spaces utilise available dimensions more evenly. The effect of cosine similarity-based regularisation on isotropy, and vice versa, is negligible. This reaffirms that the two metrics measure different aspects of LLM geometry and that intervening on one does not affect the other. The effect of final-layer regularisation on other layers is also negligible (see Figures 6 and 7 in the appendix), so our intervention is localised. We alter the geometry of a specific layer as intended, without disrupting the representational geometry of other layers.

Without regularisation, vanilla CPT already reduces final-layer degeneration, but only marginally. Table 2 shows that final-layer cosine similarity decreases after vanilla CPT for most models, more so for the less multilingual models (Llama and Qwen) than for Gemma. Models learn more locally separable representations for low-resource languages, which might partially explain the success of CPT. Next, we study whether explicitly encouraging this geometric shift through regularisation can improve downstream performance over vanilla CPT.

## 5.2 IrokoBench Results

Table 3 summarises the performance of our CPT models on IrokoBench, while Tables 5 and 6 in the appendix report the full set of results. Results are mixed across individual tasks and languages, but a clearer pattern emerges when results are viewed by model size, which is why Table 3 orders models from smallest to largest. The final three columns of Table 3 report average performance level and average gains over base models (in absolute and relative terms), across all tasks and languages.

CPT and geometric regularisation performance scales with model size. For smaller models (3B and below), geometrically regularised CPT offers no gains beyond vanilla CPT. However, at this scale, all forms of CPT achieve only marginal (or no) improvements over base models. With smaller models and limited pretraining data, CPT is generally less effective for language adaptation, and geometric regularisation fails to overcome this.

For larger models (4B and above), CPT more reliably improves over base models, and CosReg marginally improves average performance over vanilla CPT. While average gains are small, CosReg achieves notable improvements over vanilla CPT in several instances: AfriXNLI 5-shot for Llama 3.1 8B (35.3 → 36.1), and AfriXNLI and AfriMMLU 0-shot for Gemma 3 4B (36.1 → 36.9 and 31.9 → 32.7). On AfriMGSM, the most challenging task in IrokoBench, CosReg outperforms vanilla CPT across nearly all larger models, with notable gains in some cases (9.0 → 9.6 for Qwen3 8B and 15.6 → 16.5 for Gemma 3 12B). At these low absolute performance levels, such improvements are proportionally substantial and reflect the average gain across 10 languages.

CosReg outperforms I-STAR. Across models and tasks, CosReg tends to perform better than I-STAR. We cannot rule out that I-STAR could prove effective for CPT under different conditions, such as larger target-language corpora or if applied across multiple layers (the latter would require reducing the computational overhead of I-STAR). However, the comparison between CosReg and I-STAR is informative because, as shown in Table 2, both regularisers alter model geometry as intended. Our results show that decreasing final-layer cosine similarity is a more reliable way to improve downstream performance than increasing final-layer isotropy. This suggests that, for low-resource language adaptation, local separability between token representations is more influential than global utilisation of the embedding space.

## 6 Conclusion

This work conducts a systematic analysis of LLM geometry, highlighting clear differences in how models construct representation spaces for low- and high-resource languages. Our results reveal a direct link between data scarcity and LLM geometry: lower-resource languages exhibit progressively worse representational degeneration, especially in final layers. Based on these findings, we adopt geometric regularisation techniques and apply them during CPT, where they successfully reduce final-layer degeneration for target languages. Cosine similarity-based regularisation frequently improves downstream performance for larger models, offering a simple technique to enhance CPT.

Our approach is based on actionable interpretability (Mosbach et al., 2024; Orgad et al., 2026), which aims to use insights from interpretability experiments to inform modelling decisions. Our work shows how the perspective of LLM geometry is suited to this paradigm: geometric analyses can reveal internal deficiencies, while targeted geometric intervention can shift representational geometry towards desirable properties. More broadly, our work shows that actionable interpretability offers a promising approach to low-resource NLP. By first understanding why models underperform in low-resource settings, we can move beyond trial-and-error towards principled modelling decisions for low-resource languages.

## 7 Limitations

Analysis scope Our geometric analysis focusses on the relationship between language resource level and representational degeneration. While our results highlight the impact of other factors on LLM geometry, such as Amharic typography (Section 4.1) and model architecture (Section 4.3), we do not investigate these effects in detail. The role of linguistic typology and architectural choices in shaping LLM geometry warrants further study, as such insights could similarly inform strategies for improving low-resource language representations. We do not claim that data availability is the primary determinant of representational geometry, only that it is a strong and consistent one. Our main finding – that cross-lingual geometric disparities scale with data availability – holds across all 9 models and is robust when restricted to the Latin-script languages in our set, where script effects are controlled for.

Training scope The main practical limitation is that we focus on a single phase of LLM training, namely CPT. We cannot guarantee that geometric regularisation will effectively steer LLM geometry in other phases, such as training from scratch or instruction tuning. We initially applied geometric regularisation during instruction tuning of base models, but all forms of instruction tuning failed to reliably improve IrokoBench performance. Given the lack of high-quality instruction following data for African languages, this remains challenging for our target languages. We therefore focus on CPT, a reliable method for improving low-resource language performance and a natural setting for evaluating geometric intervention.

Performance gains The impact of geometric regularisation on performance is inconsistent across tasks, and most gains are small in absolute terms. CosReg marginally improves average performance over vanilla CPT, but only for larger models. Our primary practical contribution is not a new method for state-of-the-art CPT. Rather, we demonstrate that representational geometry is a measurable and actionable factor in low-resource language modelling. Our approach requires no additional data. Yet it reliably shifts final-layer geometry as intended, without degrading performance, and in some cases leads to meaningful gains on challenging tasks like AfriMGSM. This is sufficient to establish geometric regularisation as a promising direction for low-resource language adaptation.

## 8 Acknowledgements

This research was supported by Google.org and the Google Cloud Research Credits program for the Gemma Academic Program. Computations were also performed using facilities provided by the University of Cape Town's ICTS High Performance Computing team: hpc.uct.ac.za. This work is also based on research supported in part by the National Research Foundation of South Africa (Grant Number: 151601).

## Notes

1 Code for our geometric analysis and regularised CPT is available at github.com/francois-meyer/cpt-geometry.

2 We use base models, instead of instruction-tuned versions, in all our experiments. CPT extends pretraining, so it is more naturally applied to base models that have not undergone additional post-training.

## References

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lughallama: Adapting large language models for african languages. Preprint, arXiv:2504.06536.

Yue Ding, Karolis Martinkus, Damian Pascual, Simon Clematide, and Roger Wattenhofer. 2022. On isotropy calibration of transformer models. In Proceedings of the Third Workshop on Insights from Negative Results in NLP, pages 1–9, Dublin, Ireland. Association for Computational Linguistics.

Jun Gao, Di He, Xu Tan, Tao Qin, Liwei Wang, and Tieyan Liu. 2019. Representation degeneration problem in training natural language generation models. In International Conference on Learning Representations.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. The language model evaluation harness.

Google Gemma Team. 2025. Gemma 3.

Nathan Godey, Éric Villemonte de la Clergerie, and Benoît Sagot. 2024. Why do small language models underperform? studying language model saturation via the softmax bottleneck. In First Conference on Language Modeling.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Katharina Hämmerl, Alina Fastowski, Jindřich Libovický, and Alexander Fraser. 2023. Exploring anisotropy and outliers in multilingual language models for cross-lingual semantic sentence similarity. In Findings of the Association for Computational Linguistics: ACL 2023, pages 7023–7037, Toronto, Canada. Association for Computational Linguistics.

Yixin Ji, Jikai Wang, Juntao Li, Hai Ye, and Min Zhang. 2023. Isotropic representation can improve zero-shot cross-lingual transfer on multilingual language models. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 8104–8118, Singapore. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Olga Kovaleva, Saurabh Kulshreshtha, Anna Rogers, and Anna Rumshisky. 2021. BERT busters: Outlier dimensions that disrupt transformers. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3392–3405, Online. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Rayburn Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

AI @ Meta Llama Team. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Marius Mosbach, Vagrant Gautam, Tomás Vergara Browne, Dietrich Klakow, and Mor Geva. 2024. From insights to actions: The impact of interpretability and analysis research on NLP. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3078–3105, Miami, Florida, USA. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Hadas Orgad, Fazl Barez, Tal Haklay, Isabelle Lee, Marius Mosbach, Anja Reusch, Naomi Saphra, Byron Wallace, Sarah Wiegreffe, Eric Wong, Ian Tenney, and Mor Geva. 2026. Interpretability can be actionable. Preprint, arXiv:2605.11161.

Alibaba Group Qwen Team. 2025. Qwen3 technical report. Preprint, arXiv:2505.09388.

Sara Rajaee and Mohammad Taher Pilehvar. 2021. How does fine-tuning affect the geometry of embedding space: A case study on isotropy. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3042–3049, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Sara Rajaee and Mohammad Taher Pilehvar. 2022. An isotropy analysis in the multilingual BERT embedding space. In Findings of the Association for Computational Linguistics: ACL 2022, pages 1309–1316, Dublin, Ireland. Association for Computational Linguistics.

William Rudman and Carsten Eickhoff. 2024. Stable anisotropic regularization. In The Twelfth International Conference on Learning Representations.

William Rudman, Nate Gillman, Taylor Rayne, and Carsten Eickhoff. 2022. IsoScore: Measuring the uniformity of embedding space utilization. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3325–3339, Dublin, Ireland. Association for Computational Linguistics.

Chenghao Xiao, Yang Long, and Noura Al Moubayed. 2023. On isotropy, contextualization and learning dynamics of contrastive-based sentence representation learning. In Findings of the Association for Computational Linguistics: ACL 2023, pages 12266–12283, Toronto, Canada. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Haode Zhang, Haowen Liang, Yuwei Zhang, Liming Zhan, Xiaolei Lu, Albert Lam, and Xiao-Ming Wu. 2022. Fine-tuning pre-trained language models for few-shot intent detection: Supervised pre-training and isotropization. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 532–542, Seattle, United States. Association for Computational Linguistics.

## A Hyperparameters

## A.1 Vanilla CPT

We tune hyperparameters for vanilla CPT based on three pilot languages (Oromo, isiXhosa, isiZulu) using Llama 3.1 8B and Gemma 3 4B as representative models, selecting final settings based on AfriXNLI validation performance. We test two learning rates, 1 × 10<sup>−5</sup> and 1 × 10<sup>−4</sup>. The higher rate performed worse, so we adopt 1 × 10<sup>−5</sup> with cosine decay to 1 × 10<sup>−6</sup>. We train for 1, 2, and 3 epochs and find that performance plateaus after 1 epoch, so we train all subsequent models for 1 epoch only. We use a maximum sequence length of 512 tokens. These settings carry over unchanged to geometrically regularised CPT.

## A.2 Geometric regularisation

For both regularisers, we tune on the same three pilot languages, carrying over the CPT settings above. We select final hyperparameter values based on AfriXNLI validation performance and apply them uniformly to all other languages and models.

CosReg. We tune the regularisation coefficient λ ∈ {−10, −1, 0.1, 1, 10}, where positive values penalise high cosine similarity (encouraging separation) and negative values do the opposite. We find λ = 1 performs best, which aligns with our expectation that penalising representational degeneration is beneficial. We also compare applying CosReg to the final layer only, to all layers, and to subsets of the final 3 and 5 layers, finding that regularising more layers fails to improve over final-layer only. We use λ = 1 applied to the final layer for all CosReg experiments.

I-STAR. I-STAR introduces several additional hyperparameters, which we describe before detailing our tuning procedure.

Rudman and Eickhoff (2024) propose I-STAR, a regularisation term based on IsoScore⋆, which is a differentiable variant of IsoScore (Rudman et al., 2022). Estimating covariance from one batch underestimates the true IsoScore of a representation space, which I-STAR addresses via shrinkage: interpolating the batch covariance with a stable reference covariance. At regular intervals, we compute a reference covariance matrix C<sub>0</sub> from a sample of N token embeddings at layer l drawn from WURA training data. At each training step, we compute the empirical covariance C over a randomly sampled batch subset of M′ = 1,000 token embeddings at layer l, and form the shrinkage estimate:

p11-02.png

p11-01.png

Table 4: Corpus sizes for CPT (word counts are based on white-space separated tokens in the raw text).

where ζ ∈ [0, 1] controls the balance between the batch and the global reference estimate. IsoScore⋆ is computed from Σ, giving the training objective:

p11-03.png

The sign of λ determines the direction of the intervention: positive values encourage greater isotropy, while negative values encourage greater anisotropy. As with CosReg, the regularisation can be applied to a single layer or to all layers simultaneously.

In all our experiments, we apply I-STAR regularisation to final-layer representations. Applying I-STAR to all layers requires computing IsoScore⋆ at every layer at each training step, which is prohibitively slow for the scale of our experiments. Selecting the final layer is also motivated by our analysis showing that the strongest representational degeneration effect, in terms of IsoScore, is found in the final layer (Table 1).

We tune the regularisation coefficient λ ∈ {−10, −1, 1, 10}, testing both signs to assess whether encouraging or discouraging isotropy is more beneficial. We also tune the shrinkage parameter ζ ∈ {0.1, 0.2, 0.5, 0.8}, which controls how strongly the batch covariance is regularised towards the global reference. Lastly, we tune the reference sample size N ∈ {10,000, 50,000, 100,000, 250,000}, which determines how many token embeddings are used to compute the stable reference covariance C<sub>0</sub>.

p12-01.png

Figure 3: Isotropy (IsoScore) of representations across model layers, calculated as specified in Section 3.1.2 and averaged across languages within each tier of data availability.

We find that λ = 1, ζ = 0.2, and N = 250,000 perform best and use these values across all models and languages.

p13-01.png

Figure 4: The relationship between pretraining data availability and average pairwise cosine similarity of final-layer representations. Each dot represents a single language.

p13-02.png

Figure 5: The relationship between pretraining data availability and isotropy (IsoScore) of final-layer representations. Each dot represents a single language.

p14-01.png

Figure 6: How do CPT and geometric regularisation change cosine similarity? We plot layer-wise cosine similarity, averaged across all 10 languages from our CPT experiments, comparing base models to vanilla CPT models (which only marginally affect cosine similarity), and geometrically regularised CPT models (CosReg successfully reduces final-layer cosine similarity, while leaving other layers unaffected).

p14-02.png

Figure 7: How do CPT and geometric regularisation change isotropy? We plot layer-wise IsoScore, averaged across all 10 languages from our CPT experiments, comparing base models to vanilla CPT models (which only marginally affect isotropy), and geometrically regularised CPT models (I-STAR successfully increases final-layer IsoScore, while leaving other layers unaffected).

p15-01.png

Table 5: AfriXNLI and AfriMMLU performance (%) across CPT languages. Best variants boldfaced.

p16-01.png

Table 6: AfriMGSM direct and chain-of-thought performance (%) across CPT languages. Best variants boldfaced.
