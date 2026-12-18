---
layout: paper-brief
nav_exclude: true
section: paper
title: "FAR-1: a robotics-native omni-model"
description: "FAR-1 combines perception and reasoning in a 62B model with discrete visual tokens. Offline tests cover segmentation and 3D geometry. Robot control remains untested."
paper_id: arxiv:2612.06623
permalink: /paper/p/2612.06623/
comment_id: paper-2612.06623
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors: [FAR Technical Staff]
affiliations: [Amazon FAR]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06623v1
aliases: [FAR-1, FAR1, Amazon FAR]
resource_links:
  - {label: Blog, url: "https://far.amazon/blog/far-1-base/"}
  - {label: Benchmark review labels, url: "https://github.com/amazon-far/far-1-cleaned-benchmarks"}
summary: "FAR-1 is a 62B-parameter fully discrete any-to-any model whose vision encoder and decoders run alone for fast perception or as tools called by a 60B mixture-of-experts Transformer. Its evidence is offline benchmarks only, such as SA-Co/Gold cgF1 58.1 against 54.1 for SAM 3 and reviewed ERQA 55.1% against 48.0% for the best VLM backbone used in robot policies. Robot action generation is not evaluated."
summary_ko: "FAR-1은 62B parameter의 fully discrete any-to-any 모델로, vision encoder와 decoder를 단독으로 돌려 빠르게 perception을 하거나 60B mixture-of-experts Transformer가 tool로 호출한다. 근거는 모두 offline benchmark이며, SA-Co/Gold cgF1 58.1(SAM 3 54.1), 저자들이 검수한 ERQA 55.1%(robot policy에 쓰이는 VLM backbone 중 최고 48.0%) 등을 보고했다. Robot action 생성은 평가하지 않았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.embodied-ai, topic.3d-perception, topic.representation-learning, contribution.model, artifact.evaluation-protocol, modelscope.foundation-model, modelscope.generalist-model, family.vlm, family.world-model, backbone.mixture-of-experts, mechanism.autoregression, protocol.offline-evaluation, goal.compute-efficiency]
featured_tags: [modelscope.foundation-model, backbone.mixture-of-experts, agent.tool-use, protocol.offline-evaluation]
conditions:
  - label: "FAR-1 · 60B MoE Transformer, 1B vision encoder, discrete codebooks and 1B of vision decoders · five training stages"
    source: "Sections 2 and 3.1, Fig. 1"
    tags: [methodrole.proposed-method, family.vision-encoder, backbone.transformer, objective.next-token-prediction, objective.reconstruction, objective.contrastive-learning, learning.supervised-learning, learning.online-rl, trainstage.pretraining, trainstage.post-training, traincoverage.multi-task-training, modality.rgb, modality.depth, modality.language, cameraview.multi-view]
  - label: "Inference · fast (encoder and decoders only), nothink, and thinking with decoder tool calls · FP8 or NVFP4 expert weights"
    source: "Section 3.2.2, Fig. 2 and Fig. C1"
    tags: [methodrole.proposed-method, agent.tool-use, agent.self-verification, acceleration.quantization]
  - label: "Offline · SA-Co/Gold open-vocabulary segmentation · FAR-1 cgF1 49.4 fast, 58.1 thinking, 62.5 harness"
    source: "Table 1 and Appendix D.2"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, exposure.zero-shot, metric.task-score, agent.tool-use, agent.self-verification]
  - label: "Offline · SA-Co/Gold, ReasonSeg and RefCOCOg · SAM 3 and 14 VLMs with and without a SAM box2mask tool"
    source: "Table 1 and Appendix D.2"
    tags: [methodrole.baseline, modelname.paligemma, modelname.qwen, evalenv.software-benchmark, metric.task-score, agent.tool-use]
  - label: "Offline · video segmentation on SA-V, LVOS, MOSE, LV-VIS and OVIS · FAR-1 below SAM 3 on J&F and OVIS"
    source: "Tables 2–3 and Fig. B1"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, metric.task-score, metric.latency]
  - label: "Offline · metric depth in five camera configurations with ground-truth cameras · 0.099, 0.77, 0.020, 0.105, 81.5"
    source: "Table 4 and Appendix C.2.1"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, exposure.zero-shot, metric.task-score, metric.latency, modality.rgb, cameraview.multi-view]
  - label: "Offline · camera pose from images only · ATE-m 0.062 and AUC@3 52.5 on DA3-static"
    source: "Table 5 and Appendix C.2.2"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, exposure.zero-shot, metric.pose-error]
  - label: "Offline · geometry tasks · frontier VLMs writing code in a sandboxed Python tool"
    source: "Tables 4–5 and Appendix D.3"
    tags: [methodrole.baseline, modelname.qwen, evalenv.software-benchmark, agent.tool-use, agent.code-generation, metric.task-score, metric.pose-error, statistics.confidence-interval, probe.error-analysis]
  - label: "Offline · six reviewed visual-understanding benchmarks · FAR-1 nothink and thinking, tool calls disabled"
    source: "Tables 7–8 and Appendix D.4"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.automated-scoring, metric.task-score]
  - label: "Offline · same benchmarks · VLM backbones of robot policies (PaliGemma-3B-mix-448, Gemma-3-4B-it, Cosmos-Reason2-2B, Qwen3-VL-4B and 8B, Molmo2-ER)"
    source: "Table 7 and Table C7"
    tags: [methodrole.baseline, modelname.paligemma, modelname.qwen3-vl, modelname.cosmos, evalenv.software-benchmark, metric.task-score]
  - label: "Offline · same benchmarks · open-weight VLMs grouped by estimated per-token compute, and four frontier API models"
    source: "Table 8 and Fig. 6"
    tags: [methodrole.baseline, modelname.qwen, evalenv.software-benchmark, ablation.compute-matched, metric.task-score]
  - label: "Benchmark review · ERQA 28 of 400 answer keys corrected, 18 questions rewritten, 8 dropped · review labels released for four benchmarks"
    source: "Section 4.3, Appendix D.5 and the far-1-cleaned-benchmarks README"
    tags: [audittarget.benchmark-audit, dataquality.label-quality, probe.re-evaluation, resourcerole.audited-resource, release.open-data, access.public-download]
  - label: "Cost per example · SA-Co/Gold and 3D reconstruction · GPU-hours at EC2 on-demand rates against API token prices"
    source: "Section 4.5 and Fig. 8"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, metric.task-score]
  - label: "Qualitative video rollouts · ABC-130k bimanual tabletop scenes, overhead and two wrist cameras · no metric and no robot execution"
    source: "Section 4.4 and Fig. 7"
    tags: [methodrole.proposed-method, taskgen.video-prediction, protocol.qualitative-demo, scenario.tabletop, cameraview.wrist-camera, cameraview.external-camera, cameraview.multi-view, modality.language]
  - label: "Small-scale ablations · tokenizer supervision, 16 to 256 bits per image token, adding the image-token loss · validation loss"
    source: "Section 4.7 and Figs. 9–11"
    tags: [methodrole.ablation, probe.controlled-ablation]
  - label: "Scaling · MMBench 1.1 without thinking · 83.0 to 86.8 from 0.2T to 10T tokens, 65.3 to 86.8 from 2B to 60B parameters"
    source: "Table 9"
    tags: [methodrole.ablation, dataquality.data-scaling, evalenv.software-benchmark, metric.task-score]
figures:
  - image: /paper/p/2612.06623/images/far1-inference-modes.png
    alt:
      en: "Left: a question and a fridge photo pass through the vision encoder and the any-to-any Transformer, which calls the segmentation and geometry decoders as tools. Right: the vision encoder feeds each decoder directly."
      ko: "왼쪽: 질문과 냉장고 사진이 vision encoder와 any-to-any Transformer를 거치고, Transformer가 segmentation decoder와 geometry decoder를 tool로 호출한다. 오른쪽: vision encoder가 각 decoder에 바로 연결된다."
    caption:
      en: "Left is thinking mode. Follow the arrows from the question through TOOL(SEGMENT) and TOOL(DEPTH) and back into the model's text until it picks one bottle. Right is fast mode, where the encoder output goes straight to one decoder with prompts or intrinsics and nothing combines the two results."
      ko: "왼쪽은 thinking mode다. 질문에서 출발해 TOOL(SEGMENT)과 TOOL(DEPTH)을 거쳐 다시 모델의 text로 돌아오는 화살표를 따라가면 병 하나를 고르는 과정이 보인다. 오른쪽은 fast mode로, encoder 출력이 prompt나 intrinsics와 함께 decoder 하나로 바로 들어가며 두 결과를 결합하는 단계는 없다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06623v1#page=5
  - image: /paper/p/2612.06623/images/far1-thinking-rollout.png
    alt:
      en: "A thinking-mode rollout on a photo of red barrels for the query black border: two text2mask tool calls, a native mask, a box2mask tool call, a second native mask and the final answer with 16 of 16 instances."
      ko: "빨간 드럼통 사진과 black border query에 대한 thinking mode rollout: text2mask tool call 두 번, native mask, box2mask tool call, 두 번째 native mask, 그리고 16개 중 16개 instance를 담은 최종 답."
    caption:
      en: "Read from top to bottom. Blue rows are tool calls answered by the segmentation decoder and violet rows are masks the model writes as its own tokens. The notes on the right show each result the model rejected before the final 16 of 16 instances."
      ko: "위에서 아래로 읽는다. 파란 행은 segmentation decoder가 응답한 tool call이고 보라색 행은 모델이 자기 token으로 직접 쓴 mask다. 오른쪽 메모는 최종 16/16 instance에 이르기 전에 모델이 버린 결과를 보여 준다."
    locator: Fig. C1
    source: https://arxiv.org/pdf/2612.06623v1#page=33
  - image: /paper/p/2612.06623/images/far1-cost-vs-performance.png
    alt:
      en: "Four scatter plots of benchmark score against inference cost in USD on a log axis: SA-Co/Gold cgF1 without and with tools, and 3D reconstruction F-score without and with tools, for FAR-1, SAM 3, DA3-giant and several VLM families."
      ko: "Benchmark score와 inference cost(USD, log 축)의 scatter plot 네 개: tool이 없을 때와 있을 때의 SA-Co/Gold cgF1, tool이 없을 때와 있을 때의 3D reconstruction F-score를 FAR-1, SAM 3, DA3-giant와 여러 VLM 계열에 대해 그렸다."
    caption:
      en: "The horizontal axis is cost in USD per image (top) or per scene (bottom) on a log scale, and lines join models of one family. Compare the left panels (no tools) with the right (tools allowed). The VLMs move up and to the right, while FAR-1 (fast) stays at the far left."
      ko: "가로축은 log scale의 cost로, 위쪽은 image당 USD, 아래쪽은 scene당 USD다. 선은 같은 계열의 모델을 잇는다. 왼쪽(no tools)과 오른쪽(tools allowed)을 비교하면 VLM은 오른쪽 위로 이동하고 FAR-1 (fast)는 맨 왼쪽에 머문다."
    locator: Fig. 8
    source: https://arxiv.org/pdf/2612.06623v1#page=21
---

## At a Glance

- **Problem.** Perception for robots is split across single-task models. SAM 3 segments from text prompts but has no geometric understanding, FoundationStereo handles only rectified stereo pairs, and frontier vision-language models (VLMs) remain weak at dense spatial prediction. A generalist that adds capabilities usually loses accuracy on each one.
- **Contribution.** FAR-1 is a 62B-parameter model. It combines a 60B mixture-of-experts (MoE) Transformer that predicts discrete tokens of text, RGB, depth maps, segmentation masks and robot actions with a 1B vision encoder, a learned codebook, and vision decoders totaling 1B parameters.
- **Novelty.** Each RGB token carries up to 64 bits (vocabulary 2<sup>64</sup>) and is predicted with a masked bit modeling head. The codebook is trained so that the segmentation and geometry decoders still solve their tasks from quantized tokens. The same decoders run alone on encoder features (fast mode) or as tools that the 60B model calls while it thinks.
- **Evidence.** All results are offline benchmark scores. On SA-Co/Gold, cgF1 is 49.4 in fast mode, 58.1 with thinking and 62.5 with a harness, against 54.1 for SAM 3 and 59.0 for the best VLM given a SAM tool. Multi-view stereo AbsRel is 0.020 against 0.034 for MVSAnywhere. On the authors' reviewed ERQA (392 questions), FAR-1 scores 55.1% without thinking against 48.0% for the best of six VLM backbones used in robot policies, and 69.9% with thinking against 83.2–90.6% for four frontier API models.
- **Limitation.** No robot action is generated, executed or scored. The action tokenizer, control rate and action data are not specified, and the authors leave locomotion, navigation and manipulation to future work. The "lower compute" claim is measured as cost in USD per image or scene.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

FAR-1 is one model that runs at two speeds. A front end of about 2B parameters (the vision encoder and the decoders) answers a perception query in one forward pass. A 60B MoE Transformer reads and writes discrete tokens of every modality and can call those decoders as tools. [Section 2](https://arxiv.org/pdf/2612.06623v1#page=4)

**Input.** The observation is RGB only: one image, simultaneous multi-view images, a video, or multi-view video, given as T frames of H×W pixels whose sides are multiples of the patch size p. Text carries the question or the segmentation prompt. The geometry decoder also accepts camera intrinsics and poses when they are known. The values of p and of the feature width D are not specified in the paper. For the visual-understanding benchmarks, images are resized so that the short side is at least 128 px, the long side at most 1,024 px and both are multiples of 16. Touch, force and proprioception are not among the listed modalities. [Section 2.1](https://arxiv.org/pdf/2612.06623v1#page=4) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=61)

| Component | Receives | Returns |
| --- | --- | --- |
| Vision encoder (ViT-g, 1.1B) | T RGB frames. Its blocks alternate attention within a frame and across frames | Continuous features of shape T × D × H/p × W/p, with one register token per frame |
| Codebook | Encoder features | Discrete tokens. RGB uses Binary Spherical Quantization with up to 64 bits per token. Masks use 14 bits and depth maps 15 bits with vector quantization |
| MoE Transformer (60B) | One sequence of text, RGB, depth, mask and action tokens, each modality in its own token range | The next token of any modality, including the text of a tool call |
| Segmentation decoder | One frame's feature map and a list of prompt embeddings (text, an exemplar image, or an instance tracked from an earlier frame) | K instances, each with an H×W binary mask, a box, one score per prompt and an embedding |
| Geometry decoder | Features of any number of views, plus intrinsics and poses if given | Per view: depth, surface-normal and confidence maps, intrinsics and pose, all in metric scale |
| Image decoder (ViT-B configuration) | Discrete tokens of shape T × N<sub>bits</sub> × H/p × W/p | One p×p pixel patch per token. A different final linear layer decodes depth maps or masks |
| Mini text decoder | Image features followed by text | Text for OCR and captioning |

The segmentation decoder processes all prompts in one forward pass and treats a tracked object as one more prompt, so its latency stays nearly constant as prompts or tracked objects are added (L40S GPU, bf16). On LV-VIS, which has 1,196 categories, the authors report 0.8 s per frame for FAR-1 and 240 s for SAM 3.1. The geometry decoder has no stereo cost volume. When cameras are known, each patch's viewing ray enters attention through a 3D rotary position embedding, and a Pairformer head predicts relative poses, intrinsics and a metric scale. [Section 2.3](https://arxiv.org/pdf/2612.06623v1#page=6) · [Section 4.1.3](https://arxiv.org/pdf/2612.06623v1#page=13) · [Appendix B](https://arxiv.org/pdf/2612.06623v1#page=31)

**Training.** Five stages decide what is learned and what is frozen. [Section 3.1](https://arxiv.org/pdf/2612.06623v1#page=9)

1. **Encoder and decoders.** No codebook is used. The tasks are segmentation, tracking, monocular and multi-view depth, pose, image-text and image-image contrastive learning, OCR, captioning, VQA and reconstruction.
2. **Codebook.** The encoder is frozen. The codebook is inserted between the encoder and the decoders and trained on the same tasks, so a token must still decode into the image's masks and depth. A GAN loss joins the per-pixel L1/L2 and LPIPS losses for RGB reconstruction, and joint video decoding is extended to 32 frames.
3. **Pre-training.** The codebooks are frozen. The MoE Transformer is trained on about 10T discrete tokens from text, image-text pairs and interleaved documents, with next-token cross-entropy and with the masked bit modeling loss on RGB tokens. The mixture covers VQA, OCR, segmentation, depth, pose, reasoning, visual generation, world modeling and robot action prediction.
4. **Mid-training.** About 100B tokens of chat-format task data and a subset of the pre-training data teach instruction following, a flag in the user message that turns thinking on or off, and calling the segmentation decoder as a tool.
5. **Post-training.** Multi-task reinforcement learning uses Group Relative Policy Optimization (GRPO). Rewards come from rules that compare the response with a reference answer, for example mask overlap, and training covers both thinking and non-thinking modes.

Dataset names, the share of each modality, and the source and amount of robot data are not specified in the paper.

**Deployment.** There are three modes. *Fast* runs only the encoder and a decoder. *Nothink* lets the 60B model answer directly. *Thinking* lets it reason in text and call the decoders. Expert weights can be stored in FP8 or NVFP4 while activations stay in 16-bit precision, and the authors state that NVFP4 experts fit the model on a single workstation-class GPU. The latency of the 60B model is not reported. In the stereo benchmark, one ETH3D image pair takes 126 ms on an L40S. [Section 3.2.2](https://arxiv.org/pdf/2612.06623v1#page=10) · [Table C2](https://arxiv.org/pdf/2612.06623v1#page=35)

**One sample from input to score.** The figure below follows a real SA-Co/Gold query in thinking mode. [Appendix C.1](https://arxiv.org/pdf/2612.06623v1#page=33)

1. The input is a photo of stacked red barrels and the prompt "Find black border in this image and segment the matching regions. Output: Return one mask per matching instance."
2. The model writes `TOOL(text2mask, "black border")`. The segmentation decoder finds no instances, and that result is returned to the model.
3. The model retries with "black outline", and the decoder returns 18 masks. The model keeps M0–M14, drops M15–M16 because they do not cover a border, and drops M17 because its outline is too loose.
4. For the remaining border it writes a mask as its own mask tokens (M18) and judges it too loose. It calls `TOOL(box2mask, [681, 256, 758, 387])`, rejects the result (M19) because it spills over, and draws M20 itself.
5. It stops when every instance is accounted for and answers with M0–M14 and M20, 16 of 16 instances.
6. Scoring is offline. The returned masks are compared with the benchmark annotation and summarized as cgF1, the headline score of SA-Co/Gold.

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

**Execution on a robot.** The paper does not cover it. Robot actions are listed as a token modality and robot action prediction is part of pre-training, but the action tokenizer, action space, chunk length, control rate, embodiment, replanning, stopping rule, failure handling and human intervention are not specified in the paper, and no simulator or real robot runs the model. The only robot data shown are six generated video rollouts. Given a text instruction and the first frame from one overhead and two wrist cameras of a bimanual tabletop scene in ABC-130k, FAR-1 generates the later frames for each camera. They are shown without a metric. [Section 4.4](https://arxiv.org/pdf/2612.06623v1#page=18) · [Fig. 7](https://arxiv.org/pdf/2612.06623v1#page=20)

## Evidence

Every result below is an offline evaluation on public datasets. The unit is an image, an image pair, a scene or a question, not a robot trial. The segmentation and geometry results for FAR-1 are reported as zero-shot unless a table marks otherwise. [Section 4](https://arxiv.org/pdf/2612.06623v1#page=10)

The baselines follow fixed protocols. For segmentation, a VLM with *no tools* writes polygons as text, and one *with tools* predicts boxes that a SAM model converts into masks and then reviews the overlays. FAR-1 (thinking) uses no external tool but, as in the sample above, may call its own decoder. FAR-1 (harness) is a multi-stage pipeline in which FAR-1 (thinking) and FAR-1 (fast) propose masks and FAR-1 (nothink) reviews them. For geometry, the frontier VLMs receive a sandboxed Python interpreter without network access or pretrained models. For visual understanding, tool calls are disabled, every model shares a budget of 32,768 generated tokens, and FAR-1 decodes greedily without thinking and samples once at temperature 0.6 with thinking. [Appendix D.2](https://arxiv.org/pdf/2612.06623v1#page=45) · [Appendix D.3](https://arxiv.org/pdf/2612.06623v1#page=51) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=60)

| Task and data | Compared with | Result | Source |
| --- | --- | --- | --- |
| **Open-vocabulary segmentation.** SA-Co/Gold, cgF1 | SAM 3, which was trained on the SA-Co training set and had seen 93% of the benchmark prompts. Fourteen VLMs | FAR-1 fast 49.4, thinking **58.1**, harness **62.5**. SAM 3 54.1. Best VLM (Claude Fable 5.2) 46.4 without tools and 59.0 with tools. SAM 3 with a VLM reviewer 63.9–65.8, not zero-shot | [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) |
| **Referring segmentation.** ReasonSeg val gIoU and RefCOCOg val cIoU | The same VLMs and SAM 3 | FAR-1 thinking 78.6 and 74.9. Claude Fable 5.2 with tools 81.3 and 77.6. FAR-1 fast 14.2 and 41.9, close to SAM 3 at 13.2 and 41.2 | [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) |
| **Video segmentation.** J&F on SA-V val, LVOS v2, MOSE and MOSE v2. mAP on LV-VIS test and OVIS val | SAM 3 | J&F: FAR-1 80.5, 86.4, 73.4, 51.3 and SAM 3 83.5, 88.5, 78.4, 60.3. mAP: FAR-1 36.8 and 48.5, SAM 3 36.3 and 60.5 | [Tables 2–3](https://arxiv.org/pdf/2612.06623v1#page=13) |
| **Metric depth with ground-truth cameras.** Monocular AbsRel (19,764 images), rectified stereo EPE (664 pairs), multi-view stereo AbsRel (576 RMVD samples), dynamic depth AbsRel (7 datasets), 3D reconstruction F-score (90 scenes) | Specialist models, geometric foundation models, and three frontier VLMs with Python | FAR-1 0.099, 0.77, **0.020**, **0.105**, **81.5**. Best other: UniK3D 0.087, WAFT-Stereo 0.61, Claude Fable 5.2 0.030 on a 25% subset, Claude Fable 5.2 0.135, DepthAnything3 81.2 | [Table 4](https://arxiv.org/pdf/2612.06623v1#page=14) |
| **Camera pose from images only.** Four dataset groups | Ten geometric foundation models. Five VLMs with and without Python | DA3-static: FAR-1 ATE-m **0.062** and AUC@3 52.5, against AUC@3 69.3 for DA3-Nested. SpatialBench-dynamic, sparse: AUC@3 10.5, against 53.9 for GPT-6 Astra with tools | [Table 5](https://arxiv.org/pdf/2612.06623v1#page=15) |
| **Visual understanding without thinking.** Reviewed MMBench 1.1 (1,391 questions), MMT-Bench (739), ERQA (392), EgoPlan2 (119), RefSpatial (200), Where2Place (100) | Six VLM backbones of robot policies: PaliGemma-3B-mix-448, Gemma-3-4B-it, Cosmos-Reason2-2B, Qwen3-VL-4B, Qwen3-VL-8B, Molmo2-ER | FAR-1 92.0, 92.8, **55.1**, 56.3, 69.5, 78.2. Best backbone per benchmark 86.8, 85.5, 48.0, 47.1, 61.0, 69.0 | [Table 7](https://arxiv.org/pdf/2612.06623v1#page=17) |
| **Visual understanding with thinking.** The same six benchmarks | Open-weight VLMs grouped by estimated compute per generated token. Four frontier API models at reasoning effort xhigh | FAR-1 ERQA 69.9, EgoPlan2 65.5, RefSpatial 83.5, Where2Place 84.0. Qwen3.8-27B, at about 10× the per-token compute, ERQA 72.2. Frontier models: ERQA 83.2–90.6, EgoPlan2 72.3–83.2, RefSpatial 78.9–93.5, Where2Place 87.8–96.9 | [Table 8](https://arxiv.org/pdf/2612.06623v1#page=18) |

The reviewed versions change the benchmarks. On ERQA the authors corrected 28 of 400 answer keys, rewrote 18 questions and dropped 8, and for EgoPlan2 they kept 119 of a random sample of 150 from 1,321 questions. On the original versions, FAR-1 without thinking still leads the six backbones on all eight benchmarks reported, for example 52.5% against 46.0% on ERQA. [Section 4.3](https://arxiv.org/pdf/2612.06623v1#page=17) · [Table C7](https://arxiv.org/pdf/2612.06623v1#page=43)

**Cost.** The "lower compute budget" in the abstract is measured as inference cost in USD per example, because latency and FLOPs cannot be measured for closed models. For FAR-1 and open-weight models, the cost is the GPU-hours spent on the benchmark (L4 for SAM 3 and FAR-1 fast, H200 for the others) at on-demand AWS EC2 rates. For closed models, it is input and output tokens at API prices. On SA-Co/Gold with tools allowed, FAR-1 (thinking) is within a point of Claude Fable 5.2 at about 77× lower cost, and FAR-1 (harness) is about 3.5 points higher at about 13× lower cost. On 3D reconstruction with tools, the three most accurate VLMs cost 4 to 10 USD per scene and stay about ten points of F-score below FAR-1, which costs under one cent per scene. The VLMs take 16 to 87 minutes per scene. [Section 4.5](https://arxiv.org/pdf/2612.06623v1#page=19) · [Appendix C.2.1](https://arxiv.org/pdf/2612.06623v1#page=40)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**Ablations and scaling.** These use small-scale models and validation loss, not benchmark scores. Raising image tokens from 16 to 256 bits narrows the gap to continuous features, and the gap is largest for depth. Adding the image-token loss naively raises the text loss by 2.5% and the segmentation loss by 3.0%. The authors' setting changes both by less than 0.3% and lowers the depth loss by 2.5%, but the paper does not say what the setting changes. From 0.2T to 10T pre-training tokens, MMBench 1.1 without thinking rises from 83.0 to 86.8, and from 2B to 60B parameters it rises from 65.3 to 86.8. [Section 4.7](https://arxiv.org/pdf/2612.06623v1#page=22) · [Table 9](https://arxiv.org/pdf/2612.06623v1#page=21)

## Further Analysis

FAR-1 targets the gap between fast single-task perception models and slow general VLMs. The reusable design is a set of decoders that work both as standalone feed-forward modules and as tools of the large model, evaluated as no-tool, tool and feed-forward variants against cost per example.

**Limitation (authors).** Robot applications are deferred to later reports, and scores on the reviewed benchmarks are not comparable to published numbers.

**Limitation (my reading).** The 77× and 13× figures compare GPU rental with API prices, so they are price ratios rather than measured compute or latency. SAM 3 still leads FAR-1's fast mode on SA-Co/Gold (54.1 against 49.4) and COCO box AP (56.4 against 52.6), and it leads FAR-1 on four video object segmentation sets and OVIS. Three points cannot be checked from public material: the zero-shot label, because the training datasets are not listed; the exact reviewed question sets, because the released repository gives review flags for four benchmarks without corrected answers; and the blog's statement that FAR-1 powers about 500 robots in production, which names no task or metric. [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) · [Fig. 5](https://arxiv.org/pdf/2612.06623v1#page=12) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=60) · [Review labels](https://github.com/amazon-far/far-1-cleaned-benchmarks) · [Blog](https://far.amazon/blog/far-1-base/)

**Proposed check.** Table 7 measures question answering and pointing, not control. Training two policies that differ only in the backbone (FAR-1 against Qwen3-VL-8B or Molmo2-ER), with the same action head, demonstrations, tasks and trial count, would show whether the lead in Table 7 carries over to closed-loop success rate.

### Related Papers

- [How e2RUA pairs visual questions with actions in the same scene](/paper/p/2612.10501/)
- [How Unified-RUA handles dialogue and motion with one model](/paper/p/2612.16356/)
- [Why Awomo-0.5I represents actions as image patches](/paper/p/2612.11741/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇용 perception은 task마다 다른 모델로 나뉘어 있다. SAM 3는 text prompt로 segmentation을 하지만 geometry를 이해하지 못하고, FoundationStereo는 rectified stereo pair만 다루며, frontier vision-language model(VLM)은 dense spatial prediction에 아직 약하다. 한 모델에 capability를 더하면 각각의 정확도가 떨어지기 쉽다.
- **기여.** FAR-1은 62B parameter 모델이다. Text, RGB, depth map, segmentation mask, robot action의 discrete token을 예측하는 60B mixture-of-experts(MoE) Transformer에 1B vision encoder, 학습된 codebook, 합계 1B parameter의 vision decoder를 결합했다.
- **Novelty.** RGB token 하나가 최대 64 bit(vocabulary 2<sup>64</sup>)를 담고, masked bit modeling head로 예측한다. Codebook은 quantized token만으로도 segmentation decoder와 geometry decoder가 task를 풀 수 있도록 학습한다. 같은 decoder를 encoder feature 위에서 단독으로 돌리거나(fast mode), 60B 모델이 thinking 중에 tool로 호출한다.
- **검증.** 모든 결과는 offline benchmark score다. SA-Co/Gold에서 cgF1은 fast mode 49.4, thinking 58.1, harness 62.5였고, SAM 3는 54.1, SAM tool을 쓴 VLM 중 최고는 59.0이었다. Multi-view stereo AbsRel은 0.020으로 MVSAnywhere의 0.034보다 낮았다. 저자들이 검수한 ERQA(392문항)에서 FAR-1은 thinking 없이 55.1%로 robot policy에 쓰이는 VLM backbone 6종의 최고치 48.0%보다 높았고, thinking을 켜면 69.9%로 frontier API 모델 4종의 83.2–90.6%보다 낮았다.
- **한계.** Robot action을 생성·실행·채점한 결과가 없다. Action tokenizer, control rate, action data는 논문에 명시되지 않았고, 저자들은 locomotion, navigation, manipulation을 future work로 남겼다. "Lower compute" 주장은 image 또는 scene 하나당 cost(USD)로 측정했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

FAR-1은 두 가지 속도로 동작하는 하나의 모델이다. 약 2B parameter의 front end(vision encoder와 decoder)는 perception query를 forward pass 한 번으로 처리한다. 60B MoE Transformer는 모든 modality의 discrete token을 읽고 쓰며, 이 decoder를 tool로 호출할 수 있다. [Section 2](https://arxiv.org/pdf/2612.06623v1#page=4)

**Input.** Observation은 RGB뿐이다. Image 한 장, 같은 시점에 찍은 multi-view image, video, multi-view video를 H×W pixel의 frame T개로 받으며, 각 변은 patch size p의 배수여야 한다. Text로는 질문이나 segmentation prompt를 준다. Geometry decoder는 camera intrinsics와 pose를 알고 있으면 함께 받는다. p와 feature width D의 값은 논문에 명시되지 않았다. Visual understanding benchmark에서는 image의 짧은 변이 128 px 이상, 긴 변이 1,024 px 이하이고 두 변이 모두 16의 배수가 되도록 resize한다. Touch, force, proprioception은 지원 modality 목록에 없다. [Section 2.1](https://arxiv.org/pdf/2612.06623v1#page=4) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=61)

| 구성 요소 | Input | Output |
| --- | --- | --- |
| Vision encoder (ViT-g, 1.1B) | RGB frame T개. Block마다 frame 내부 attention과 frame 간 attention을 번갈아 쓴다 | Shape이 T × D × H/p × W/p인 continuous feature와 frame마다 register token 하나 |
| Codebook | Encoder feature | Discrete token. RGB는 Binary Spherical Quantization으로 token당 최대 64 bit다. Mask는 14 bit, depth map은 15 bit이며 vector quantization을 쓴다 |
| MoE Transformer (60B) | Text, RGB, depth, mask, action token이 섞인 sequence 하나. Modality마다 token 범위가 따로 있다 | 다음 token. 어떤 modality든 될 수 있고 tool call의 text도 여기서 나온다 |
| Segmentation decoder | Frame 하나의 feature map과 prompt embedding 목록(text, exemplar image, 이전 frame에서 track한 instance) | Instance K개. 각각 H×W binary mask, box, prompt별 score, embedding을 가진다 |
| Geometry decoder | View 수에 제한이 없는 feature. Intrinsics와 pose는 있으면 함께 받는다 | View마다 depth map, surface normal map, confidence map, intrinsics, pose. 모두 metric scale이다 |
| Image decoder (ViT-B configuration) | Shape이 T × N<sub>bits</sub> × H/p × W/p인 discrete token | Token마다 p×p pixel patch. 마지막 linear layer만 바꿔 depth map이나 mask도 decode한다 |
| Mini text decoder | Image feature 뒤에 이어지는 text | OCR과 captioning용 text |

Segmentation decoder는 모든 prompt를 forward pass 한 번으로 처리하고 track 중인 object도 prompt 하나로 다룬다. 그래서 prompt나 track 대상이 늘어도 latency가 거의 일정하다(L40S GPU, bf16). Category가 1,196개인 LV-VIS에서 저자들은 FAR-1이 frame당 0.8초, SAM 3.1이 240초라고 보고했다. Geometry decoder에는 stereo cost volume이 없다. Camera를 알고 있으면 patch마다의 viewing ray가 3D rotary position embedding으로 attention에 들어가고, Pairformer head가 relative pose, intrinsics, metric scale을 예측한다. [Section 2.3](https://arxiv.org/pdf/2612.06623v1#page=6) · [Section 4.1.3](https://arxiv.org/pdf/2612.06623v1#page=13) · [Appendix B](https://arxiv.org/pdf/2612.06623v1#page=31)

**Training.** 다섯 stage가 무엇을 학습하고 무엇을 freeze하는지 정한다. [Section 3.1](https://arxiv.org/pdf/2612.06623v1#page=9)

1. **Encoder와 decoder.** Codebook 없이 학습한다. Task는 segmentation, tracking, monocular·multi-view depth, pose, image-text·image-image contrastive learning, OCR, captioning, VQA, reconstruction이다.
2. **Codebook.** Encoder를 freeze한다. Encoder와 decoder 사이에 codebook을 넣고 같은 task로 학습하므로, token만으로 그 image의 mask와 depth를 다시 decode할 수 있어야 한다. RGB reconstruction에는 per-pixel L1/L2 loss와 LPIPS loss에 GAN loss를 더하고, video의 joint decoding을 32 frame까지 늘린다.
3. **Pre-training.** Codebook을 freeze한다. MoE Transformer를 text, image-text pair, interleaved document에서 얻은 약 10T discrete token으로 학습한다. Loss는 next-token cross-entropy이고 RGB token에는 masked bit modeling loss를 쓴다. Data mixture는 VQA, OCR, segmentation, depth, pose, reasoning, visual generation, world modeling, robot action prediction을 포함한다.
4. **Mid-training.** 약 100B token의 chat 형식 task data와 pre-training data 일부로 instruction following, user message의 flag로 thinking을 켜고 끄는 동작, segmentation decoder를 tool로 호출하는 방법을 학습한다.
5. **Post-training.** Group Relative Policy Optimization(GRPO)으로 multi-task reinforcement learning을 한다. Reward는 response를 reference answer와 비교하는 rule로 계산하며(예: mask overlap), thinking mode와 non-thinking mode를 모두 학습한다.

Dataset 이름, modality별 비율, robot data의 출처와 규모는 논문에 명시되지 않았다.

**Deployment.** Mode는 세 가지다. *Fast*는 encoder와 decoder만 실행한다. *Nothink*는 60B 모델이 바로 답한다. *Thinking*은 60B 모델이 text로 reasoning하면서 decoder를 호출한다. Expert weight는 FP8 또는 NVFP4로 저장할 수 있고 activation은 16-bit precision으로 유지한다. 저자들은 NVFP4 expert를 쓰면 모델이 workstation급 GPU 한 장에 올라간다고 밝혔다. 60B 모델의 latency는 보고되지 않았다. Stereo benchmark에서 ETH3D image pair 하나는 L40S에서 126 ms가 걸린다. [Section 3.2.2](https://arxiv.org/pdf/2612.06623v1#page=10) · [Table C2](https://arxiv.org/pdf/2612.06623v1#page=35)

**Sample 하나를 input부터 score까지.** 아래 그림은 실제 SA-Co/Gold query를 thinking mode로 처리한 과정이다. [Appendix C.1](https://arxiv.org/pdf/2612.06623v1#page=33)

1. Input은 빨간 드럼통이 쌓인 사진과 prompt "Find black border in this image and segment the matching regions. Output: Return one mask per matching instance."다.
2. 모델이 `TOOL(text2mask, "black border")`를 쓴다. Segmentation decoder는 instance를 찾지 못했고, 이 결과가 모델에 돌아온다.
3. 모델이 "black outline"으로 다시 시도하자 decoder가 mask 18개를 돌려준다. 모델은 M0–M14를 유지하고, border를 덮지 않는 M15–M16과 outline이 너무 느슨한 M17을 버린다.
4. 남은 border 하나는 모델이 자기 mask token으로 직접 그리지만(M18) 너무 느슨하다고 판단한다. `TOOL(box2mask, [681, 256, 758, 387])`를 호출해 얻은 M19도 주변으로 넘쳐서 버리고, M20을 직접 다시 그린다.
5. 모든 instance를 찾았다고 판단하면 멈추고 M0–M14와 M20, 즉 16개 중 16개 instance를 답으로 낸다.
6. 채점은 offline으로 한다. 돌려준 mask를 benchmark annotation과 비교해 SA-Co/Gold의 대표 score인 cgF1로 집계한다.

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

**로봇에서의 실행.** 논문은 이 부분을 다루지 않는다. Robot action은 token modality 목록에 있고 pre-training에 robot action prediction이 들어가지만, action tokenizer, action space, chunk 길이, control rate, embodiment, replanning, 종료 조건, 실패 처리, 사람의 개입은 논문에 명시되지 않았다. Simulator나 real robot에서 모델을 실행한 결과도 없다. Robot data로 보여 준 것은 생성한 video rollout 6개뿐이다. ABC-130k의 bimanual tabletop scene에서 text instruction과 overhead camera 1대, wrist camera 2대의 첫 frame을 주면 FAR-1이 camera마다 이후 frame을 생성한다. Metric 없이 그림으로만 제시했다. [Section 4.4](https://arxiv.org/pdf/2612.06623v1#page=18) · [Fig. 7](https://arxiv.org/pdf/2612.06623v1#page=20)

## 검증 결과

아래 결과는 모두 공개 dataset에서 한 offline evaluation이다. 단위는 image, image pair, scene, 문항이며 robot trial이 아니다. FAR-1의 segmentation과 geometry 결과는 표에 따로 표시하지 않는 한 zero-shot으로 보고했다. [Section 4](https://arxiv.org/pdf/2612.06623v1#page=10)

Baseline은 고정된 protocol을 따른다. Segmentation에서 *no tools* VLM은 polygon을 text로 쓰고, *with tools* VLM은 box를 예측한 뒤 SAM 모델이 mask로 바꾼 overlay를 보고 review한다. FAR-1 (thinking)은 외부 tool을 쓰지 않지만 위 sample처럼 자기 decoder를 호출할 수 있다. FAR-1 (harness)는 FAR-1 (thinking)과 FAR-1 (fast)가 mask를 제안하고 FAR-1 (nothink)가 review하는 multi-stage pipeline이다. Geometry에서 frontier VLM은 network와 pretrained model이 없는 sandbox Python interpreter를 받는다. Visual understanding에서는 tool call을 끄고 모든 모델에 generated token 32,768개의 budget을 똑같이 주며, FAR-1은 thinking이 없으면 greedy decoding을, thinking이 있으면 temperature 0.6으로 한 번 sampling을 한다. [Appendix D.2](https://arxiv.org/pdf/2612.06623v1#page=45) · [Appendix D.3](https://arxiv.org/pdf/2612.06623v1#page=51) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=60)

| Task와 data | 비교 대상 | 결과 | 출처 |
| --- | --- | --- | --- |
| **Open-vocabulary segmentation.** SA-Co/Gold, cgF1 | SAM 3. SA-Co training set으로 학습했고 benchmark prompt의 93%를 이미 봤다. VLM 14종 | FAR-1 fast 49.4, thinking **58.1**, harness **62.5**. SAM 3 54.1. VLM 최고(Claude Fable 5.2)는 tool 없이 46.4, tool을 쓰면 59.0. SAM 3에 VLM reviewer를 붙이면 63.9–65.8이며 zero-shot이 아니다 | [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) |
| **Referring segmentation.** ReasonSeg val gIoU와 RefCOCOg val cIoU | 같은 VLM과 SAM 3 | FAR-1 thinking 78.6과 74.9. Tool을 쓴 Claude Fable 5.2는 81.3과 77.6. FAR-1 fast는 14.2와 41.9로 SAM 3의 13.2, 41.2와 비슷하다 | [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) |
| **Video segmentation.** SA-V val, LVOS v2, MOSE, MOSE v2의 J&F. LV-VIS test와 OVIS val의 mAP | SAM 3 | J&F는 FAR-1 80.5, 86.4, 73.4, 51.3, SAM 3 83.5, 88.5, 78.4, 60.3. mAP는 FAR-1 36.8과 48.5, SAM 3 36.3과 60.5 | [Tables 2–3](https://arxiv.org/pdf/2612.06623v1#page=13) |
| **Ground-truth camera를 준 metric depth.** Monocular AbsRel(image 19,764장), rectified stereo EPE(664 pair), multi-view stereo AbsRel(RMVD sample 576개), dynamic depth AbsRel(dataset 7개), 3D reconstruction F-score(scene 90개) | Specialist model, geometric foundation model, Python을 쓰는 frontier VLM 3종 | FAR-1 0.099, 0.77, **0.020**, **0.105**, **81.5**. 다른 모델 중 최고는 UniK3D 0.087, WAFT-Stereo 0.61, Claude Fable 5.2 0.030(25% subset), Claude Fable 5.2 0.135, DepthAnything3 81.2 | [Table 4](https://arxiv.org/pdf/2612.06623v1#page=14) |
| **Image만으로 추정한 camera pose.** Dataset group 4개 | Geometric foundation model 10종. Python을 쓰거나 쓰지 않는 VLM 5종 | DA3-static에서 FAR-1 ATE-m **0.062**, AUC@3 52.5이고 DA3-Nested의 AUC@3는 69.3. SpatialBench-dynamic sparse에서 AUC@3 10.5이고 tool을 쓴 GPT-6 Astra는 53.9 | [Table 5](https://arxiv.org/pdf/2612.06623v1#page=15) |
| **Thinking 없는 visual understanding.** 검수한 MMBench 1.1(1,391문항), MMT-Bench(739), ERQA(392), EgoPlan2(119), RefSpatial(200), Where2Place(100) | Robot policy의 VLM backbone 6종: PaliGemma-3B-mix-448, Gemma-3-4B-it, Cosmos-Reason2-2B, Qwen3-VL-4B, Qwen3-VL-8B, Molmo2-ER | FAR-1 92.0, 92.8, **55.1**, 56.3, 69.5, 78.2. Benchmark별 backbone 최고치는 86.8, 85.5, 48.0, 47.1, 61.0, 69.0 | [Table 7](https://arxiv.org/pdf/2612.06623v1#page=17) |
| **Thinking을 켠 visual understanding.** 같은 benchmark 6개 | Generated token당 추정 compute로 묶은 open-weight VLM. Reasoning effort xhigh의 frontier API 모델 4종 | FAR-1 ERQA 69.9, EgoPlan2 65.5, RefSpatial 83.5, Where2Place 84.0. Token당 compute가 약 10×인 Qwen3.8-27B는 ERQA 72.2. Frontier 모델은 ERQA 83.2–90.6, EgoPlan2 72.3–83.2, RefSpatial 78.9–93.5, Where2Place 87.8–96.9 | [Table 8](https://arxiv.org/pdf/2612.06623v1#page=18) |

검수한 version은 benchmark 자체를 바꾼다. ERQA에서 저자들은 answer key 400개 중 28개를 고치고 문항 18개를 다시 쓰고 8개를 뺐다. EgoPlan2는 1,321문항에서 무작위로 뽑은 150개 중 119개를 남겼다. Original version에서도 thinking 없는 FAR-1은 보고된 benchmark 8개 모두에서 backbone 6종보다 높았다. 예를 들어 ERQA는 52.5% 대 46.0%다. [Section 4.3](https://arxiv.org/pdf/2612.06623v1#page=17) · [Table C7](https://arxiv.org/pdf/2612.06623v1#page=43)

**Cost.** Abstract의 "lower compute budget"은 example 하나당 inference cost(USD)로 측정했다. Closed model의 latency와 FLOPs는 잴 수 없기 때문이다. FAR-1과 open-weight 모델의 cost는 benchmark를 돌리는 데 쓴 GPU-hour(SAM 3와 FAR-1 fast는 L4, 나머지는 H200)에 AWS EC2 on-demand 요금을 곱한 값이다. Closed model의 cost는 input·output token 수에 API 가격을 곱한 값이다. Tool을 허용한 SA-Co/Gold에서 FAR-1 (thinking)은 Claude Fable 5.2와 1점 이내 차이이면서 cost가 약 77× 낮고, FAR-1 (harness)는 약 3.5점 높으면서 cost가 약 13× 낮다. Tool을 허용한 3D reconstruction에서 가장 정확한 VLM 3종은 scene당 4–10 USD가 들고도 F-score가 FAR-1보다 약 10점 낮으며, FAR-1은 scene당 1 cent 미만이다. VLM은 scene 하나에 16–87분이 걸린다. [Section 4.5](https://arxiv.org/pdf/2612.06623v1#page=19) · [Appendix C.2.1](https://arxiv.org/pdf/2612.06623v1#page=40)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**Ablation과 scaling.** 여기서는 benchmark score가 아니라 small-scale 모델의 validation loss를 본다. Image token을 16 bit에서 256 bit로 늘리면 continuous feature와의 차이가 줄어들고, 차이는 depth에서 가장 크다. Image-token loss를 naive하게 더하면 text loss가 2.5%, segmentation loss가 3.0% 오른다. 저자들의 setting에서는 둘 다 0.3% 미만으로 변하고 depth loss는 2.5% 내려가지만, 이 setting이 무엇을 바꾸는지는 논문에 설명이 없다. Pre-training token을 0.2T에서 10T로 늘리면 thinking 없는 MMBench 1.1이 83.0에서 86.8로, parameter를 2B에서 60B로 늘리면 65.3에서 86.8로 오른다. [Section 4.7](https://arxiv.org/pdf/2612.06623v1#page=22) · [Table 9](https://arxiv.org/pdf/2612.06623v1#page=21)

## 추가 분석

FAR-1이 겨냥한 문제는 빠른 single-task perception model과 느린 general VLM 사이의 간극이다. 가져갈 설계는 standalone feed-forward module로도, 큰 모델의 tool로도 쓸 수 있는 decoder를 학습하고, no-tool, tool, feed-forward 결과를 example당 cost와 함께 평가하는 방식이다.

**한계(저자).** 로봇 적용은 후속 report로 미뤘고, 검수한 benchmark의 score는 공개된 수치와 직접 비교할 수 없다.

**한계(필자의 판단).** 77×와 13×는 GPU 대여 요금과 API 가격을 비교한 값이어서 측정한 compute나 latency가 아니라 가격 비율이다. SAM 3는 SA-Co/Gold(54.1 대 49.4)와 COCO box AP(56.4 대 52.6)에서 FAR-1 fast mode보다 여전히 높고, video object segmentation 4종과 OVIS에서도 FAR-1보다 높다. 공개 자료로 확인할 수 없는 점은 세 가지다. Training dataset 목록이 없어 zero-shot 여부를 확인할 수 없고, 공개 repository에는 benchmark 4종의 review flag만 있고 고친 답이 없어 검수한 문항 set을 그대로 재구성할 수 없으며, FAR-1이 production의 로봇 약 500대에 쓰인다는 blog의 서술에는 task와 metric이 없다. [Table 1](https://arxiv.org/pdf/2612.06623v1#page=11) · [Fig. 5](https://arxiv.org/pdf/2612.06623v1#page=12) · [Appendix D.4](https://arxiv.org/pdf/2612.06623v1#page=60) · [Review labels](https://github.com/amazon-far/far-1-cleaned-benchmarks) · [Blog](https://far.amazon/blog/far-1-base/)

**확인 제안.** Table 7은 question answering과 pointing을 잰 것이지 control을 잰 것이 아니다. Backbone만 다른 두 policy(FAR-1 대 Qwen3-VL-8B 또는 Molmo2-ER)를 같은 action head, demonstration, task, trial 수로 학습해 비교하면 Table 7의 우위가 closed-loop success rate로 이어지는지 확인할 수 있다.

### 관련 논문

- [e2RUA가 같은 장면에서 시각 질문과 로봇 행동을 짝지은 이유](/paper/p/2612.10501/)
- [Unified-RUA가 하나의 모델로 대화와 동작을 처리하는 방식](/paper/p/2612.16356/)
- [Awomo-0.5I이 행동을 이미지 패치로 표현하는 이유](/paper/p/2612.11741/)
