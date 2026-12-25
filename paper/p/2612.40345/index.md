---
layout: paper-brief
nav_exclude: true
section: paper
title: "Fast Touch Processing via Tactile Token Pruning"
description: "Tactile Token Pruning drops unchanged tactile patches before a ViT, making ViT-L 3.5× faster on a Jetson AGX Xavier. Why does it fail on encoders that never trained with it?"
paper_id: arxiv:2612.40345
permalink: /paper/p/2612.40345/
comment_id: paper-2612.40345
date: '2026-12-25'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Max Haufe", "Christian Mayr", "Roberto Calandra"]
affiliations: ["TU Dresden"]
venue: "arXiv preprint (cs.AI, cs.LG, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40345v1
aliases: ["TTP", "Tactile Token Pruning"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40345v1
  - label: Code
    url: https://github.com/lasr-lab/tactile-token-pruning
summary: "Tactile Token Pruning compares each tactile image with the sensor's no-contact reference and removes the unchanged patch tokens before the first ViT block. Keeping about 12–27% of patch tokens made ViT-L 3.51× faster on average on a Jetson AGX Xavier, but a backbone that was not trained with pruning switched on lost accuracy on most tasks."
summary_ko: "Tactile Token Pruning은 촉각 영상을 센서의 no-contact reference와 비교해 변화가 작은 patch token을 ViT의 첫 block 전에 제거한다. Patch token의 약 12–27%만 남겼을 때 Jetson AGX Xavier에서 ViT-L이 평균 3.51배 빨라졌지만, pruning을 켜고 학습하지 않은 backbone은 대부분의 과제에서 성능이 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.machine-learning, domain.computer-vision, topic.tactile-sensing, contribution.method, artifact.encoder, family.tactile-encoder, backbone.transformer, acceleration.pruning, goal.inference-acceleration, goal.compute-efficiency, release.open-code]
featured_tags: [acceleration.pruning, family.tactile-encoder, sensor.optical-tactile, metric.latency, auditoutcome.negative-result]
conditions:
  - label: "TTP (β = 0) · ImageNet-pretrained ViT-T/S/B/L trained and evaluated with pruning · four offline tactile tasks, seeds 41–43 · about 12–27% of patch tokens kept"
    source: "§§III, IV-A–IV-B, Table I, Fig. 4"
    tags: [methodrole.proposed-method, lineage.vision-encoder, datasetname.imagenet, trainstage.fine-tuning, adapt.full-fine-tuning, learning.supervised-learning, evalenv.offline-replay, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, taskgen.classification, taskgen.force-estimation, taskgen.state-estimation, metric.rmse, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, stage.training-and-inference]
  - label: "Pruning baselines at matched token budgets · random, fixed threshold on the same difference scores, reimplemented brightness–saturation ranking · TTP's own rate and 1, 5, 10, 50, 80% mean retention"
    source: "§§IV-A–IV-B, Fig. 4, footnote 1"
    tags: [methodrole.baseline, probe.matched-baseline, evalenv.offline-replay, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, statistics.multiple-seeds]
  - label: "Standard ViT · all 196 or 300 patch tokens, same initialization and recipe · ViT-L has the lowest force and pose error"
    source: "§§IV-A–IV-B, Fig. 4"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, statistics.multiple-seeds]
  - label: "SITR object classification · 20 objects, seven optical tactile sensors, 800 training and 200 test frames per sensor–object pair · about 23% of patch tokens kept"
    source: "§IV-B, Table I, Figs. 3–4"
    tags: [resourcerole.fine-tuning-source, resourcerole.evaluation-source, taskgen.classification, dataunit.frame, evalenv.offline-replay, protocol.offline-evaluation]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, stage.training-and-inference]
  - label: "Feeling of Success grasp-success prediction · 9,269 grasps of 106 objects, two GelSight images encoded separately, object-level split · about 27% kept"
    source: "§IV-B, Table I, Fig. 4"
    tags: [resourcerole.fine-tuning-source, resourcerole.evaluation-source, taskgen.classification, task.grasping, eef.parallel-gripper, split.object-split, exposure.held-out, unseen.unseen-object, evalenv.offline-replay, protocol.offline-evaluation]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight, signal.tactile-rgb, origin.measured, stage.training-and-inference]
  - label: "FeelAnyForce force estimation · single 320 × 240 image, 300 patch tokens, L1 loss · patches scored on the background-subtracted image against gray (127, 127, 127) · about 21% kept"
    source: "§IV-B, Table I, Fig. 4"
    tags: [resourcerole.fine-tuning-source, resourcerole.evaluation-source, taskgen.force-estimation, mechanism.regression, metric.rmse, evalenv.offline-replay, protocol.offline-evaluation]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, stage.training-and-inference]
  - label: "SITR pose estimation · four sensors, six indenters, absolute 3D indenter position, MSE loss · about 12% kept"
    source: "§IV-B, Table I, Fig. 4"
    tags: [resourcerole.fine-tuning-source, resourcerole.evaluation-source, taskgen.state-estimation, mechanism.regression, metric.rmse, metric.pose-error, evalenv.offline-replay, protocol.offline-evaluation]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, stage.training-and-inference]
  - label: "Latency · NVIDIA Jetson AGX Xavier, FP32, batch size one, pruning overhead included · TTP (β = 0) vs. standard ViT-S/B/L · mean speedup 2.12×, 3.14×, 3.51×"
    source: "§IV-D, Table II, Fig. 6"
    tags: [methodrole.proposed-method, probe.matched-baseline, metric.latency, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "ToMe on the standard ViT · active in training, merge rate matched to TTP's mean FLOPs at each β · cannot reach TTP's FLOPs at 5% and 1% retention"
    source: "§IV-D, Fig. 6"
    tags: [methodrole.baseline, ablation.compute-matched, metric.flops, metric.latency, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "Drop-in test · TTP (β = 0) switched on only at inference for standard ViT checkpoints · ViT-S about 8 and 13 points lower, force and pose RMSE about 67× and 6×"
    source: "§IV-C, Fig. 5, Appendix II, Fig. 9"
    tags: [methodrole.ablation, probe.controlled-ablation, trainstage.training-free, auditoutcome.negative-result, evalenv.offline-replay, protocol.offline-evaluation, statistics.multiple-seeds]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, stage.inference-only]
  - label: "Frozen AnyTouch encoder · linear probe per task trained with and without TTP · object −14 points, grasp +10 points, force error +32%, pose error +51%"
    source: "§IV-E, Fig. 7"
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.frozen-backbone, adapt.head-only-tuning, taskgen.representation-probing, auditoutcome.negative-result, evalenv.offline-replay, protocol.offline-evaluation, statistics.multiple-seeds]
  - label: "Positional-encoding ablation · standard ViT and TTP retrained without positional embeddings · largest effect on pose estimation"
    source: "Appendix III, Fig. 10"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "Authors' repository at commit 70b4a98 · timm ViT wrapper, budget calibration, Jetson benchmark scripts and evaluation notebooks with per-configuration means"
    source: "Abstract; github.com/lasr-lab/tactile-token-pruning"
    tags: [release.open-code, release.training-code, release.evaluation-code, repro.hyperparameters, repro.seeds, repro.evaluation-script]
figures:
  - image: /paper/p/2612.40345/images/ttp-overview-fig2.png
    alt:
      en: "A tactile image and its no-contact reference are subtracted, the difference is averaged per patch and thresholded, and the retained patches form a short token column that enters a transformer encoder."
      ko: "촉각 영상과 no-contact reference의 차이를 patch별로 평균하고 threshold를 적용한 뒤, 남은 patch token만 transformer encoder로 들어가는 과정."
    caption:
      en: "Follow the lower row from left to right: no-contact reference, difference image, per-patch scores, Otsu mask. Here the mask keeps 24 of 196 patches, and the last cell of the token strip is the single averaged background token (my count)."
      ko: "아래 줄을 왼쪽에서 오른쪽으로 따라가면 no-contact reference, 차이 영상, patch별 점수, Otsu mask 순서다. 이 예에서 mask는 196개 중 24개 patch를 남기고, token 열의 마지막 칸은 평균으로 만든 background token 하나다(필자가 센 값)."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40345v1#page=2
  - image: /paper/p/2612.40345/images/ttp-seven-sensors-fig3.png
    alt:
      en: "Seven tactile images from different sensors in the top row and, below each, the patches TTP retains outlined on a darkened copy."
      ko: "윗줄에는 서로 다른 센서 일곱 개의 촉각 영상, 아랫줄에는 어둡게 처리한 같은 영상 위에 TTP가 남긴 patch를 표시한 그림."
    caption:
      en: "Each column is one sensor from the SITR data at β = 0. The ring on the left keeps a thin band of patches, while the cross-hatched texture on the right keeps a large block."
      ko: "각 열은 SITR 데이터의 센서 하나이고 β = 0이다. 왼쪽의 고리 모양 접촉은 얇은 띠만 남기고, 오른쪽의 격자 무늬는 넓은 덩어리를 남긴다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40345v1#page=3
  - image: /paper/p/2612.40345/images/ttp-accuracy-vs-tokens-fig4.png
    alt:
      en: "A four-by-four grid of curves plotting accuracy or RMSE against retained patch tokens for four tasks and four ViT sizes, comparing TTP with random, fixed-threshold and brightness–saturation pruning and an unpruned ViT."
      ko: "네 과제와 네 ViT 크기에 대해 남긴 patch token 수에 따른 accuracy 또는 RMSE를 그린 4 × 4 곡선. TTP, random, fixed threshold, brightness–saturation pruning과 pruning하지 않은 ViT를 비교한다."
    caption:
      en: "Rows are tasks, columns are model sizes, and the star marks TTP at β = 0. In the top row, whose accuracy axis is stretched near 100%, orange (TTP) and green (random) overlap. In the force and pose rows orange has the lowest error at small budgets. The blue square at the right is the unpruned ViT."
      ko: "행은 과제, 열은 모델 크기이고 별은 β = 0의 TTP다. Accuracy 축이 100% 근처에서 늘어나 있는 맨 윗줄에서는 주황색(TTP)과 초록색(random)이 겹친다. Force와 pose 줄에서는 token이 적을 때 주황색의 오차가 가장 낮다. 오른쪽 파란 사각형은 pruning하지 않은 ViT다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.40345v1#page=5
  - image: /paper/p/2612.40345/images/ttp-latency-vs-tome-fig6.png
    alt:
      en: "Four panels plotting task performance against latency on a logarithmic axis for ViT-S, ViT-B and ViT-L as a standard ViT, with ToMe and with TTP."
      ko: "ViT-S, ViT-B, ViT-L의 표준 ViT, ToMe, TTP에 대해 로그 축의 latency와 과제 성능을 그린 네 패널."
    caption:
      en: "Dotted, dashed and solid lines are ViT-S, ViT-B and ViT-L. Dark blue markers are unpruned models, light blue curves are ToMe and orange curves are TTP with a star at β = 0. Compare each star with the dark blue marker of the next smaller model as well as with its own size."
      ko: "점선, 파선, 실선은 각각 ViT-S, ViT-B, ViT-L이다. 짙은 파란색 표식은 pruning하지 않은 모델, 옅은 파란색 곡선은 ToMe, 주황색 곡선은 TTP이고 별이 β = 0이다. 각 별을 같은 크기의 짙은 파란색 표식뿐 아니라 한 단계 작은 모델의 표식과도 비교해 보라."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.40345v1#page=7
  - image: /paper/p/2612.40345/images/ttp-drop-in-fig5.png
    alt:
      en: "Bar charts for four tasks comparing a standard ViT-Small, TTP applied only at inference and TTP used during training."
      ko: "네 과제에서 표준 ViT-Small, inference 때만 적용한 TTP, 학습에도 사용한 TTP를 비교한 막대그래프."
    caption:
      en: "Blue is the standard ViT-Small, pale orange the same checkpoint with pruning switched on only at test time, and orange the model trained with TTP. In the pale bar, force RMSE jumps from below 0.1 N to about 5 N."
      ko: "파란색은 표준 ViT-Small, 옅은 주황색은 같은 checkpoint에 test 때만 pruning을 켠 결과, 주황색은 TTP로 학습한 모델이다. 옅은 막대에서 force RMSE가 0.1 N 미만에서 약 5 N으로 뛴다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40345v1#page=6
  - image: /paper/p/2612.40345/images/ttp-frozen-anytouch-fig7.png
    alt:
      en: "Four bar charts comparing linear probes on a frozen AnyTouch encoder with and without TTP."
      ko: "Frozen AnyTouch encoder에 붙인 linear probe를 TTP 유무로 비교한 막대그래프 네 개."
    caption:
      en: "Blue is the frozen encoder with all tokens and orange the same encoder with TTP. Only the linear probe is trained. With TTP, object accuracy falls and force and pose RMSE rise, while grasp accuracy rises."
      ko: "파란색은 모든 token을 쓴 frozen encoder, 주황색은 같은 encoder에 TTP를 쓴 결과다. Linear probe만 학습했다. TTP를 쓰면 object accuracy는 떨어지고 force와 pose RMSE는 커지며, grasp accuracy는 오른다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.40345v1#page=8
---

## At a Glance

- **Problem.** A Vision Transformer spends the same compute on every patch of a vision-based tactile image, although contact usually deforms only part of the gel. Existing token reduction relies on a learned scorer, a hand-set threshold or a fixed keep rate.
- **Contribution.** Tactile Token Pruning (TTP) scores each patch by how much it differs from the sensor's no-contact reference image, lets Otsu's method choose the cut for that image, and removes the low-change patch tokens before the first transformer block.
- **Novelty.** The contact itself sets the token count for each image. Pruned tokens are averaged into one background token after positional encodings are added, so an image with K retained patches enters the encoder as K + 2 tokens instead of N + 1.
- **Evidence.** On four offline tactile tasks the default setting kept about 12–27% of patch tokens. At batch size one in FP32 on an NVIDIA Jetson AGX Xavier, ViT-L ran 3.51× faster on average and 4.44× faster on pose estimation. Grasp-success accuracy rose above the unpruned ViT, while the unpruned ViT-L kept the lowest force and pose error.
- **Limitation.** The backbone has to train with pruning. Switched on only at inference for ViT-Small, TTP scored about 8 and 13 accuracy points lower and had about 67× and 6× the force and pose RMSE of models trained with it. A frozen AnyTouch encoder with a new linear probe got worse on three of four tasks. No policy or robot was evaluated.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Take the tactile image at the top left of the overview figure. A ridged object presses into the gel of a vision-based tactile sensor, and the model receives the camera view as a 224 × 224 image. A ViT with 16-pixel patches cuts it into a 14 × 14 grid, so it normally processes 196 patch tokens plus one `[CLS]` token. Most of the grid shows the same teal gel as the image taken before anything touched the sensor. TTP finds the patches that changed, keeps those, and folds everything else into a single token before the first transformer block. [§III][p3] · [Fig. 2][p2]

| Stage | Input | Output |
| --- | --- | --- |
| Scoring | Tactile image I and no-contact reference R of the same size, 224 × 224 or 320 × 240 RGB | One difference score per 16 × 16 patch, N = 196 or 300 scores |
| Selection | The N scores of this image | A mask with K retained patches, set by Otsu's method and optionally rescaled by β |
| Sequence | All N patch embeddings with positional encodings, and the mask | `[CLS]`, K retained tokens and one background token, K + 2 tokens in total |
| Encoder and head | The K + 2 tokens | Class logits, force or 3D position, read from the `[CLS]` output |

The selection step has nothing to learn. There is no predictor network and no tuned threshold. What must adapt is the backbone, which is why every pruned model in the paper is trained with pruning switched on. [§III][p3] · [§VI][p7]

### Scoring 196 patches against the no-contact image

1. **Subtract the reference.** With tactile image I and no-contact reference R, TTP computes the absolute difference D = \|I − R\| at every pixel. Both images must go through the same preprocessing. [§III-A][p3]
2. **Reduce each patch to one number.** Inside each 16 × 16 patch, D is averaged separately for red, green and blue. The three averages are combined with the grayscale weights 0.299, 0.587 and 0.114. This gives 196 scores, and a larger score means the patch looks less like the untouched gel. [§III-A][p3]
3. **Let Otsu's method choose the cut.** Otsu's threshold t∗ splits the scores into a low and a high group so that the between-class variance ω₀ω₁(μ₀ − μ₁)² is largest, where ω is each group's share of the patches and μ its mean score. Patches scoring above t∗ are retained. The released implementation searches exactly. It sorts the 196 scores, tries all 195 places to cut the sorted list, and takes the largest score of the low group as the threshold. [§III-A][p3] · [Released Otsu search][code-otsu]
4. **Read off the mask.** In the overview figure the mask keeps 24 of the 196 patches, in rows of 4, 7, 8 and 5 over the ridges (my count on the 14 × 14 mask). Nobody chose a threshold or a keep rate for this image. A larger contact would keep more patches and a smaller one fewer. [Fig. 2][p2]

Where R comes from depends on the dataset. The SITR datasets supply a no-contact reference image. In Feeling of Success, the image each GelSight captured before the grasp is the reference for the image captured during it. FeelAnyForce is handled differently. The ViT receives the raw image, while the scores are computed on the dataset's background-subtracted image against its flat no-contact value of (127, 127, 127). [§IV-B][p4] · [§IV-B, pose][p6]

### From 197 tokens to 26

Pruning happens after tokenization. TTP first computes all 196 patch embeddings and adds their positional encodings, exactly as a standard ViT would. The 24 retained tokens pass through unchanged, so each still carries the encoding of its original grid position. The other 172 are averaged into one background token. Because the average is taken after positional encodings are added, the background token also contains the mean of the discarded positions. [§III-B][p3]

The encoder then receives the `[CLS]` token, the 24 retained tokens and the background token. That is 26 tokens where a standard ViT would process 197 (my calculation from the count above). In general an image with N patches and K retained ones yields K + 2 tokens instead of N + 1. The strip labeled Retained Tokens in the overview figure has 25 cells, 24 textured ones and a final cell in one flat color, which matches the retained patches plus the averaged token (my reading). In the released pruner the kept tokens stay in their original order and the averaged token follows them. [§III-B][p3] · [Released pruner][code-pruner]

Two costs do not shrink. The patch-embedding layer still processes every patch, and TTP adds the subtraction, the patch averaging and the Otsu search. The reference image itself is never encoded. Inside the blocks, self-attention falls from O(N²) to O(K²), and the attention projections and feed-forward layers fall linearly. For this example that leaves about 1.7% of the attention pairs and 13% of the per-token work, from (26/197)² and 26/197 (my calculation). [§III-C][p4]

{% assign sensors = page.figures[1] %}{% include paper-figure.html figure=sensors lang="en" %}

### What changes per image, per batch and with β

The number of tokens is a property of each image. In the seven examples above, the retained region ranges from about 23 patches for the ring-shaped contact to about 89 for the cross-hatched texture, out of 196 (my count from the figure, approximate). The appendix histograms show the same spread over whole test sets. At the default setting most object-classification images keep between 5% and 40% of their patches around a mean of 23%, and a few grasp images keep more than 90% (my reading of the histograms). [Fig. 3][p3] · [Appendix I, Fig. 8][p10]

**Batched training.** Sequences in one batch have different lengths. TTP pads every sequence to the longest one in the batch and masks the padded positions in self-attention so that they cannot influence valid tokens. The blocks therefore process the padded length for every sample, and a batch costs as much as its largest contact. At batch size one no padding is needed. [§III-C][p3]

**The optional knob β.** A parameter β between −1 and 1 rescales the count that Otsu chose. For β ≥ 0 the count becomes (1 − β)K, and for β < 0 it becomes K − β(N − K). With K = 24, β = 0.5 keeps 12 patches and β = −0.5 keeps 24 + 0.5 × 172 = 110 (my calculation). The released code rounds the count and keeps the highest-scoring patches. In the experiments β traces the trade-off curves. It is calibrated per task so that mean retention is 1, 5, 10, 50 or 80%, which for object classification gives 0.96, 0.78, 0.55, −0.35 and −0.74. [§III-A][p3] · [Fig. 8][p10] · [Released β rule][code-beta]

**Frames without contact.** Otsu's method returns a two-group split whenever the scores are not all identical. In the released code a valid split keeps at least one patch and prunes at least one, and a frame whose scores are all equal keeps every patch. A frame with no contact therefore does not shrink to zero patch tokens, and noise in the difference image decides which patches survive. The paper reports no results on frames without contact (my reading of the released code). [Released Otsu search][code-otsu]

### Training with pruning switched on

The backbones are ViT-Tiny, Small, Base and Large from timm with ImageNet-pretrained weights and 16-pixel patches. A separate model is trained for each pruning configuration for 50 epochs at batch size 64 on an NVIDIA H100. The optimizer is AdamW with weight decay 0.05, and the learning rate warms up over five epochs from 1 × 10⁻⁶ to 5 × 10⁻⁵ before a cosine decay to zero. The checkpoint with the best validation score is evaluated on the test set, and each result is the mean and standard deviation over seeds 41, 42 and 43. [§IV-A][p4]

The prediction head reads the `[CLS]` output. Force estimation is trained with an L1 loss and pose estimation with an MSE loss. The released task configs use cross-entropy for the two classification tasks and three outputs for both force and position. For grasp prediction the two GelSight images are encoded separately, each against its own pre-grasp reference, and their `[CLS]` outputs are concatenated before a linear head. In the released model both images go through one shared backbone. [§IV-B][p4] · [§IV-B, pose][p6] · [Released task configs][cfg-tasks] · [Released grasp model][code-fos]

## Evidence

All results come from recorded datasets. No robot acts on the predictions and no policy is involved. Object classification uses SITR, with 20 objects seen through seven sensors and 800 training and 200 test frames per sensor–object pair. Grasp-success prediction uses Feeling of Success, with 9,269 grasps of 106 objects recorded by two GelSight sensors on a parallel-jaw gripper and split by object. Force estimation uses FeelAnyForce on its supplied splits, with 320 × 240 images and 300 patch tokens. Pose estimation uses the SITR pose data, with four sensors and six indenters, and predicts the absolute 3D position of the indenter. The three tasks other than force use 224 × 224 images and 196 patch tokens. [Table I][p4] · [§IV-B][p4] · [§IV-B, pose][p5]

TTP is compared with a standard ViT that processes every token and with three other pruning rules. Random selection ignores the image. A fixed scalar threshold uses the same difference scores as TTP. The third is the authors' reimplementation of the brightness–saturation ranking of Ruan et al., whose code was not shared on request. All three share TTP's background token and are active in training and evaluation. Each is matched to the number of tokens TTP keeps on that task, and all methods are also run at 1, 5, 10, 50 and 80% mean retention. [§IV-A][p4]

{% assign budget = page.figures[2] %}{% include paper-figure.html figure=budget lang="en" %}

The paper shows these results only as curves. The authors' evaluation notebooks print the means behind them, and the table takes the default setting from those notebooks for the smallest and largest backbones that were also timed. At this setting TTP keeps on average 44.79, 52.83 and 23.90 of 196 patches for object, grasp and pose, and 61.55 of 300 for force. The baselines run at 45, 53, 24 and 62 patches. Every value is a mean over three seeds, and bold marks the best pruning rule in the row. [Fig. 4][p5] · [Authors' results notebook][nb-pareto]

| Offline task and test metric | Backbone | Unpruned ViT | TTP (β = 0) | Random | Fixed threshold | Brightness–saturation |
| --- | --- | --- | --- | --- | --- | --- |
| Object classification, accuracy (%), higher is better | ViT-S | 99.67 | 98.68 | **98.87** | 91.03 | 82.21 |
| Object classification, accuracy (%) | ViT-L | 99.72 | 98.45 | **98.53** | 89.72 | 81.64 |
| Grasp success, accuracy (%), higher is better | ViT-S | 81.96 | **85.04** | 76.46 | 80.64 | 71.73 |
| Grasp success, accuracy (%) | ViT-L | 74.48 | **81.85** | 75.58 | 78.77 | 72.61 |
| Force estimation, RMSE (N), lower is better | ViT-S | 0.0692 | **0.0755** | 0.1099 | 0.1110 | 0.1032 |
| Force estimation, RMSE (N) | ViT-L | 0.0465 | **0.0541** | 0.0851 | 0.1178 | 0.0863 |
| Pose estimation, RMSE (mm), lower is better | ViT-S | 0.1413 | **0.1830** | 0.3863 | 0.2502 | 0.4724 |
| Pose estimation, RMSE (mm) | ViT-L | 0.0915 | **0.1586** | 0.3701 | 0.2278 | 0.4545 |

**Against other pruning rules.** This comparison fixes the token budget, the background token, the initialization and the training recipe, and changes only the rule that picks the patches. On force and pose the closest alternative has an error more than a third higher than TTP in all four rows. On grasp TTP leads the best alternative by 4.4 points on ViT-S and 3.1 points on ViT-L (my calculation for both). On object classification, random selection had a higher mean accuracy than TTP at three of the four model sizes, so the reference image did not decide the result there. The paper says as much: overall, the random baseline and TTP perform best on that task. [§IV-B][p4] · [Authors' results notebook][nb-pareto]

**What each baseline isolates.** The fixed threshold uses TTP's own scores, so the gap between the two measures the value of choosing the cut per image. That gap is large on the task where seven different sensors share one model. There the fixed threshold reaches about 90–91% and TTP 98.2–98.7% across the four sizes. One global threshold apparently cannot fit seven sensors (my reading, in line with the authors' remark that a fixed threshold may need calibration per sensor or dataset). Random selection still does well because every rule averages the pruned patches into one token. A model given two random patches still sees a summary of the other 194, and in the notebook it classifies 55–61% of the 20-object test frames, against 69–72% for TTP at a mean of two patches. [§III-A][p3] · [Authors' results notebook][nb-pareto]

**Against the unpruned ViT.** How much the default setting gives up against the unpruned ViT depends on the task. Object accuracy on ViT-S drops by one point, which is a rise in error rate from 0.33% to 1.32% (my calculation). Force RMSE rises 9% on ViT-S and 16% on ViT-L. Pose RMSE rises 30% on ViT-S and 73% on ViT-L, where the pruned ViT-L at 0.1586 mm is no better than the pruned ViT-B at 0.1483 mm. The paper notes that the unpruned ViT-L keeps the lowest force and pose error overall. Grasp accuracy moves the other way, by 3.1 points on ViT-S and 7.4 on ViT-L. That gain needs care. Standard deviations over the three seeds run from 0.76 to 5.77 points in these four cells, and unpruned accuracy does not grow with model size (73.05, 81.96, 73.38 and 74.48% from Tiny to Large). The paper reports the gain without explaining it. [§IV-B][p4] · [§IV-B, pose][p6] · [Authors' results notebook][nb-pareto] · [Authors' drop-in notebook][nb-dropin]

### Latency on a Jetson AGX Xavier

Latency is measured on an NVIDIA Jetson AGX Xavier in FP32 at batch size one for ViT-S, ViT-B and ViT-L, with the pruning overhead included. ViT-Tiny was not timed. In the released benchmark a configuration runs 50 warm-up passes before its first timed pass. Each test item is then timed 12 times with the GPU synchronized before and after every pass, the median of each item is kept, and the reported latency is the mean over items. A grasp counts both of its images, encoded one after the other. [§IV-D][p6] · [Benchmark config][cfg-bench] · [Timing code][code-bench] · [Latency loader][code-latres]

| Backbone | Object | Grasp, two images | Force, 300 tokens | Pose | Mean speedup |
| --- | --- | --- | --- | --- | --- |
| ViT-S | 28.7 → 14.9 ms, **1.93×** | 56.9 → 30.6 ms, **1.86×** | 43.4 → 16.4 ms, **2.65×** | 28.5 → 13.8 ms, **2.07×** | **2.12×** |
| ViT-B | 85.6 → 30.1 ms, **2.84×** | 171 → 65.7 ms, **2.60×** | 123 → 36.8 ms, **3.35×** | 85.5 → 22.6 ms, **3.79×** | **3.14×** |
| ViT-L | 272 → 86.0 ms, **3.17×** | 544 → 192 ms, **2.84×** | 386 → 107 ms, **3.61×** | 272 → 61.3 ms, **4.44×** | **3.51×** |

The speedups are Table II of the paper, computed as unpruned latency divided by TTP latency at β = 0. The millisecond values are not tabulated in the paper. They are read from the vector coordinates of the unpruned and β = 0 markers in Fig. 6 and rounded to three significant digits here. The unrounded readings reproduce all twelve ratios (my reading). [Table II][p6] · [Fig. 6][p7]

The headline 3.5× is the four-task mean of the ViT-L row. The gain grows with model size and is largest where the fewest patches survive, which is pose on ViT-B and ViT-L. It stays well below the token reduction. On object classification the pruned sequence averages about 47 of 197 tokens, or 24%, while latency falls only to 52% on ViT-S and 32% on ViT-L (my calculation). Patch embedding and scoring do not shrink, and fixed per-call overhead weighs more on a small model (my reading). Measuring wall-clock time with that overhead included matters. In [Progressive Sparse Forcing](/paper/p/2612.30683/), letting each action attend to a selected subset of visual tokens saved 17.5 GFLOPs at 480p with one view, yet median latency rose from 96.7 to 106.8 ms because scoring and gathering the tokens cost time.

{% assign latency = page.figures[3] %}{% include paper-figure.html figure=latency lang="en" %}

**Against ToMe.** ToMe merges similar tokens inside the blocks. The authors keep it active in training too and set its merge rate so that its FLOPs match the mean FLOPs of TTP at each β. Even at its maximum merge rate ToMe cannot reach the FLOPs of TTP at 5% and 1% retention. At matched FLOPs the outcome depends on the task. On object classification ToMe is better with ViT-L and TTP with ViT-S. On force the two are comparable. On pose TTP is better in both latency and error, and on grasp TTP at β = 0 raises mean accuracy above the unpruned ViT at all three sizes. The conclusion counts TTP as outperforming ToMe on two of the four tasks. [§IV-D][p6] · [Fig. 6][p7] · [§VI][p7]

**Against a smaller unpruned ViT.** The speedup table compares each pruned model with the unpruned model of the same size, but a practitioner can also pick a smaller model. On force estimation pruning wins that comparison, as the paper points out. The pruned ViT-B, at about 36.8 ms and 0.0582 N, is faster and more accurate than the unpruned ViT-S at about 43.4 ms and 0.0692 N. On object classification and pose the largest model loses it. The pruned ViT-L needs about 86.0 ms for 98.45% and about 61.3 ms for 0.1586 mm, while the unpruned ViT-S needs about 28.7 ms for 99.67% and about 28.5 ms for 0.1413 mm. On those two tasks the default setting earns its place at ViT-S, where it reaches 14.9 ms at 98.68% and 13.8 ms at 0.1830 mm, faster than any unpruned model that was timed (my comparison of the two tables above). [§IV-D][p6] · [Authors' results notebook][nb-pareto]

### Without retraining

**Pruning only at inference.** The authors took the standard ViT-Small checkpoints and switched TTP on at test time only. This fixes the weights and changes nothing but the input sequence. Compared with models trained with TTP, object and grasp accuracy fell by about 8 and 13 percentage points, and force and pose RMSE grew about 67× and 6×. The notebook lists the ViT-S values as 90.84% against 98.68% for object, 72.17% against 85.04% for grasp, 5.06 N against 0.0755 N for force and 1.10 mm against 0.183 mm for pose. Appendix II repeats the test at all four sizes, and training with TTP is better in every task and size. On ViT-B the drop-in object accuracy is 42.06% with a standard deviation of 43.90 points over three seeds. [§IV-C][p6] · [Fig. 5][p6] · [Appendix II, Fig. 9][p11] · [Authors' drop-in notebook][nb-dropin]

{% assign dropin = page.figures[4] %}{% include paper-figure.html figure=dropin lang="en" %}

**A frozen tactile encoder.** Is it enough to adapt only the head? The authors froze a pretrained AnyTouch encoder, which takes 224 × 224 images with 14-pixel patches and its universal sensor tokens, and trained one linear probe per task on its `[CLS]` output. They did this once without TTP and once with pruning active in probe training and evaluation. With TTP, object accuracy fell from 93.42% to 78.96%, force RMSE rose from 1.024 to 1.347 N and pose RMSE from 0.564 to 0.851 mm. The paper rounds these changes to 14 points, 32% and 51%. Grasp accuracy rose from 74.15% to 84.16%. A new linear probe therefore fails to recover the unpruned result on three of the four tasks. [§IV-E][p6] · [Fig. 7][p8] · [Authors' probe notebook][nb-probe]

This test uses the first AnyTouch. Its successor is deployed in the same frozen way. [AnyTouch 2](/paper/p/2602.09617/) subtracts the unloaded background as preprocessing, keeps the encoder frozen and lets 30 learned queries pool its tokens, 398 in the released example, for a Diffusion Policy. Fig. 7 implies that such tokens cannot simply be pruned with TTP unless the encoder is fine-tuned with pruning switched on (my reading, since the paper did not test AnyTouch 2). The error level also differs. The frozen probe has a force RMSE of 1.024 N, more than ten times the 0.047–0.078 N of the fine-tuned ViTs, so this experiment speaks to compatibility more than to achievable accuracy (my comparison).

{% assign probe = page.figures[5] %}{% include paper-figure.html figure=probe lang="en" %}

**Positional encodings.** Appendix III retrains standard and pruned models without positional embeddings. Pose estimation suffers most, which the authors attribute to its need to localize the contact. On ViT-S its RMSE goes from 0.1413 to 0.2503 mm without pruning and from 0.1830 to 0.3085 mm with TTP. Object classification drops slightly, and the authors report no benefit for grasp prediction. The caption of Fig. 10 notes that TTP and the standard ViT behave alike. [Appendix III][p9] · [Fig. 10][p12] · [Authors' ablation notebook][nb-posenc]

## Further Analysis

TTP targets the compute a tactile ViT spends on untouched gel. Its novelty is to take the selection signal from the physics of the sensor, the no-contact image, and to let Otsu's method set the token count per image where other methods tune a rate. The design worth carrying over is to prune before the first block so that every later layer is cheaper, keep one averaged token so that the pruned area is not lost entirely, and train the backbone with pruning switched on. The matched-budget table sets the scope of the selection claim, because the reference-based choice matters for force, pose and grasp and does not for 20-way object classification, where random selection does as well.

**Limitation (authors).** TTP relies on a single no-contact reference image. Illumination changes or stray light can be mistaken for contact and cause unnecessary tokens to be retained, and the authors suggest estimating a per-pixel background distribution from several reference images. Padding reduces the benefit for batched inference. TTP works only in the spatial domain, and merging tokens over time for high-rate tactile data is left to future work. The conclusion adds that TTP requires backbone adaptation during training and cannot be applied solely at inference or with frozen pretrained representations. [§V][p7] · [§VI][p7]

**Limitation (my reading).** All four tasks score single images offline, so the paper does not show what a policy does with pruned features or how many tokens survive in the free-space frames of an episode. The latency figures are means over test images at batch size one in FP32, while the token count varies from image to image, and a control loop is limited by its slowest frames. The released calibration notes say that fixed thresholds and non-zero β were calibrated on the unlabeled test images, reading patch scores only. This affects the trade-off curves and the fixed-threshold baseline, and leaves TTP at the default β = 0 untouched. [§IV-D][p6] · [Appendix I, Fig. 8][p10] · [Calibration notes][calib]

**Proposed check.** Replay a recorded manipulation episode, including the frames before and after contact, through the released benchmark and log retained patches and latency per frame. Report the mean and the 95th percentile, which the benchmark code already computes, next to a smaller unpruned ViT at equal latency. Then repeat with a lighting change that breaks the single reference.

### Related Papers

- [How FTP-1 probes frozen tactile features for force on the same FeelAnyForce benchmark](/paper/p/2606.13102/)
- [How RoboTouch injects 14 tactile faults, including contact-time saturation that would stress a single no-contact reference](/paper/p/2612.24575/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** ViT는 vision-based tactile sensor 영상의 모든 patch에 같은 연산을 쓴다. 접촉은 대개 gel의 일부만 변형시키는데도 그렇다. 기존 token 축소 방법은 학습한 중요도 예측기나 사람이 정한 threshold, 고정된 유지 비율에 의존한다.
- **기여.** Tactile Token Pruning(TTP)은 각 patch가 센서의 no-contact reference 영상과 얼마나 다른지 점수로 매긴다. Otsu 방법이 그 영상에 맞는 기준을 정하고, 변화가 작은 patch token은 첫 transformer block에 들어가기 전에 제거된다.
- **Novelty.** 남는 token 수를 영상마다 접촉이 정한다. 제거된 token은 positional encoding을 더한 뒤 평균해 background token 하나로 남기므로, patch K개가 남은 영상은 N + 1개가 아니라 K + 2개 token으로 encoder에 들어간다.
- **검증.** Offline 촉각 과제 네 개에서 기본 설정은 patch token의 약 12–27%를 남겼다. NVIDIA Jetson AGX Xavier에서 FP32, batch size 1로 측정했을 때 ViT-L은 평균 3.51배, pose estimation에서는 4.44배 빨랐다. Grasp 성공 예측 accuracy는 pruning하지 않은 ViT보다 높았고, force와 pose 오차는 pruning하지 않은 ViT-L이 가장 낮았다.
- **한계.** Backbone을 pruning과 함께 학습해야 한다. ViT-Small에 inference 때만 TTP를 켜면 TTP로 학습한 모델보다 accuracy가 약 8%p와 13%p 낮았고, force와 pose RMSE는 약 67배와 6배였다. Frozen AnyTouch encoder에 linear probe만 새로 학습했을 때도 네 과제 중 셋에서 나빠졌다. Policy나 로봇을 사용한 평가는 없다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

개요 그림 왼쪽 위의 촉각 영상을 따라가 보자. 표면에 굴곡이 있는 물체가 vision-based tactile sensor의 gel을 누르고 있고, 모델은 이 장면을 224 × 224 영상으로 받는다. Patch 크기가 16픽셀인 ViT는 이 영상을 14 × 14 격자로 나누므로 평소에는 patch token 196개와 `[CLS]` token 하나를 처리한다. 격자의 대부분은 아무것도 닿지 않았을 때 찍은 영상과 같은 청록색 gel이다. TTP는 달라진 patch를 찾아 남기고, 나머지는 첫 transformer block에 들어가기 전에 token 하나로 합친다. [§III][p3] · [Fig. 2][p2]

| 단계 | 입력 | 출력 |
| --- | --- | --- |
| 점수 계산 | 크기가 같은 촉각 영상 I와 no-contact reference R. 224 × 224 또는 320 × 240 RGB | 16 × 16 patch마다 차이 점수 하나. N = 196개 또는 300개 |
| 선택 | 이 영상의 점수 N개 | Patch K개를 남기는 mask. Otsu 방법이 정하고 필요하면 β로 조정한다 |
| Sequence 구성 | Positional encoding을 더한 patch embedding N개와 mask | `[CLS]`, 남은 token K개, background token 1개. 모두 K + 2개 |
| Encoder와 head | Token K + 2개 | `[CLS]` 출력에서 읽은 class logit, force 또는 3D 위치 |

선택 단계에는 학습할 것이 없다. 예측 network도, 사람이 맞춘 threshold도 없다. 적응해야 하는 쪽은 backbone이고, 그래서 논문의 pruning 모델은 모두 pruning을 켠 채로 학습했다. [§III][p3] · [§VI][p7]

### No-contact 영상과 비교해 patch 196개에 점수 매기기

1. **Reference를 뺀다.** 촉각 영상 I와 no-contact reference R에서 픽셀마다 절대 차이 D = \|I − R\|를 구한다. 두 영상에는 같은 전처리를 적용해야 한다. [§III-A][p3]
2. **Patch마다 수 하나로 줄인다.** 16 × 16 patch 안에서 D를 R·G·B 채널별로 평균한다. 세 평균을 grayscale 가중치 0.299, 0.587, 0.114로 합친다. 이렇게 점수 196개가 나오고, 점수가 클수록 그 patch는 닿지 않은 gel과 다르게 보인다는 뜻이다. [§III-A][p3]
3. **Otsu 방법이 기준을 정한다.** Otsu threshold t∗는 점수를 낮은 묶음과 높은 묶음으로 나눌 때 between-class variance ω₀ω₁(μ₀ − μ₁)²가 가장 커지는 값이다. ω는 각 묶음이 차지하는 patch 비율, μ는 평균 점수다. 점수가 t∗보다 큰 patch를 남긴다. 공개 구현은 이 탐색을 근사 없이 수행한다. 점수 196개를 정렬하고, 정렬된 목록을 자를 수 있는 195곳을 모두 계산한 뒤, 낮은 묶음의 가장 큰 점수를 threshold로 쓴다. [§III-A][p3] · [공개 구현의 Otsu 탐색][code-otsu]
4. **Mask를 읽는다.** 개요 그림의 mask는 196개 중 24개 patch를 남긴다. 굴곡 위로 4, 7, 8, 5개씩 네 줄이다(필자가 14 × 14 mask에서 센 값). 이 영상을 위해 threshold나 유지 비율을 정한 사람은 없다. 접촉이 더 넓었다면 더 많은 patch가, 더 좁았다면 더 적은 patch가 남는다. [Fig. 2][p2]

R을 어디서 얻는지는 데이터셋마다 다르다. SITR 데이터셋은 no-contact reference 영상을 제공한다. Feeling of Success에서는 각 GelSight가 grasp 전에 찍은 영상이 grasp 중 영상의 reference다. FeelAnyForce는 다르게 처리한다. ViT에는 raw 영상을 넣고, 점수는 데이터셋이 제공하는 background-subtracted 영상을 no-contact 값인 균일한 (127, 127, 127)과 비교해 계산한다. [§IV-B][p4] · [§IV-B, pose][p6]

### 197개 token이 26개가 되기까지

Pruning은 token을 만든 다음에 일어난다. TTP는 먼저 표준 ViT와 똑같이 patch embedding 196개를 모두 계산하고 positional encoding을 더한다. 남은 24개 token은 그대로 통과하므로 원래 격자 위치의 encoding을 그대로 지닌다. 나머지 172개는 평균되어 background token 하나가 된다. 평균을 positional encoding을 더한 뒤에 내기 때문에 background token에는 버려진 위치들의 평균도 들어 있다. [§III-B][p3]

Encoder는 `[CLS]` token, 남은 24개 token, background token을 받는다. 표준 ViT가 197개를 처리할 자리에서 26개 token을 받는 셈이다(위에서 센 값으로 한 필자의 계산). 일반적으로 patch N개 중 K개가 남으면 N + 1개 대신 K + 2개가 된다. 개요 그림에서 Retained Tokens라고 표시된 띠는 25칸이다. 무늬가 있는 24칸 뒤에 단색인 마지막 칸이 있어, 남은 patch와 평균 token 하나라는 설명과 맞는다(필자의 판단). 공개 구현의 pruner는 남은 token을 원래 순서대로 두고 그 뒤에 평균 token을 붙인다. [§III-B][p3] · [공개 구현의 pruner][code-pruner]

줄지 않는 비용이 두 가지 있다. Patch embedding layer는 여전히 모든 patch를 처리하고, TTP는 뺄셈과 patch별 평균, Otsu 탐색을 추가한다. Reference 영상 자체는 encoder에 넣지 않는다. Block 안에서는 self-attention이 O(N²)에서 O(K²)로, attention projection과 feed-forward layer는 선형으로 줄어든다. 이 예에서는 attention 쌍의 약 1.7%, token당 연산의 약 13%가 남는다. 각각 (26/197)²과 26/197이다(필자의 계산). [§III-C][p4]

{% assign sensors = page.figures[1] %}{% include paper-figure.html figure=sensors lang="ko" %}

### 영상마다, batch마다, β에 따라 달라지는 것

Token 수는 영상마다 다르다. 위의 일곱 예에서 남은 영역은 196개 중 고리 모양 접촉의 약 23개부터 격자 무늬의 약 89개까지 걸쳐 있다(필자가 그림에서 센 근삿값). 부록의 histogram은 test set 전체에서도 같은 폭을 보여준다. 기본 설정에서 object classification 영상의 대부분은 patch의 5%에서 40%를 남기고 평균은 23%이며, grasp 영상 일부는 90% 넘게 남긴다(필자가 histogram에서 읽은 값). [Fig. 3][p3] · [부록 I, Fig. 8][p10]

**Batch 학습.** 한 batch 안의 sequence는 길이가 서로 다르다. TTP는 모든 sequence를 batch에서 가장 긴 길이로 padding하고, padding 위치가 유효한 token에 영향을 주지 못하게 self-attention에서 mask한다. 따라서 block은 모든 sample에서 padding된 길이를 처리하고, batch 하나의 비용은 접촉이 가장 넓은 영상이 정한다. Batch size 1에서는 padding이 필요 없다. [§III-C][p3]

**선택 사항인 β.** −1과 1 사이의 β는 Otsu가 정한 개수를 조정한다. β ≥ 0이면 (1 − β)K개, β < 0이면 K − β(N − K)개를 남긴다. K = 24일 때 β = 0.5는 12개, β = −0.5는 24 + 0.5 × 172 = 110개를 남긴다(필자의 계산). 공개 구현은 개수를 반올림하고 점수가 높은 patch부터 남긴다. 실험에서 β는 trade-off 곡선을 그리는 데 쓰인다. 과제별로 평균 유지 비율이 1, 5, 10, 50, 80%가 되도록 β를 맞췄고, object classification에서는 그 값이 0.96, 0.78, 0.55, −0.35, −0.74다. [§III-A][p3] · [Fig. 8][p10] · [공개 구현의 β 규칙][code-beta]

**접촉이 없는 frame.** Otsu 방법은 점수가 모두 같지 않은 한 언제나 두 묶음으로 나눈다. 공개 구현에서 유효한 분할은 patch를 적어도 하나 남기고 적어도 하나 제거하며, 점수가 모두 같은 frame은 모든 patch를 남긴다. 따라서 접촉이 없는 frame도 patch token이 0개가 되지 않고, 어느 patch가 남을지는 차이 영상의 noise가 정한다. 논문은 접촉이 없는 frame에 대한 결과를 보고하지 않는다(공개 구현을 읽고 내린 필자의 판단). [공개 구현의 Otsu 탐색][code-otsu]

### Pruning을 켠 채로 학습하기

Backbone은 ImageNet-pretrained weight로 초기화한 timm의 ViT-Tiny, Small, Base, Large이고 patch 크기는 16픽셀이다. Pruning 설정마다 모델을 따로 학습하며, NVIDIA H100에서 batch size 64로 50 epoch 동안 학습한다. Optimizer는 weight decay 0.05의 AdamW이고, learning rate는 5 epoch 동안 1 × 10⁻⁶에서 5 × 10⁻⁵까지 warm-up한 뒤 cosine으로 0까지 줄인다. Validation 점수가 가장 좋은 checkpoint를 test set에서 평가하고, 모든 결과는 seed 41, 42, 43의 평균과 표준편차다. [§IV-A][p4]

Prediction head는 `[CLS]` 출력을 읽는다. Force estimation은 L1 loss, pose estimation은 MSE loss로 학습한다. 공개된 task config에서 두 classification 과제는 cross-entropy를 쓰고, force와 위치는 모두 출력이 3개다. Grasp 예측에서는 GelSight 영상 두 장을 각자의 grasp 전 reference와 비교해 따로 encoding하고, 두 `[CLS]` 출력을 이어 붙여 linear head에 넣는다. 공개 모델에서는 두 영상이 하나의 backbone을 공유한다. [§IV-B][p4] · [§IV-B, pose][p6] · [공개 task config][cfg-tasks] · [공개 grasp 모델][code-fos]

## 검증 결과

모든 결과는 기록된 데이터셋에서 얻었다. 예측에 따라 움직이는 로봇도, policy도 없다. Object classification은 SITR을 쓰며, 센서 일곱 개로 본 물체 20개가 있고 센서–물체 쌍마다 training frame 800개와 test frame 200개가 있다. Grasp 성공 예측은 Feeling of Success를 쓰며, parallel-jaw gripper에 단 GelSight 두 개로 기록한 물체 106개의 grasp 9,269회를 물체 단위로 나눴다. Force estimation은 FeelAnyForce를 제공된 split 그대로 쓰며, 320 × 240 영상과 patch token 300개를 쓴다. Pose estimation은 센서 네 개와 indenter 여섯 개로 이루어진 SITR pose 데이터에서 indenter의 절대 3D 위치를 예측한다. Force를 뺀 세 과제는 224 × 224 영상과 patch token 196개를 쓴다. [Table I][p4] · [§IV-B][p4] · [§IV-B, pose][p5]

TTP의 비교 대상은 모든 token을 처리하는 표준 ViT와 다른 pruning 규칙 세 가지다. Random selection은 영상을 보지 않는다. Fixed threshold는 TTP와 같은 차이 점수에 고정된 scalar threshold를 적용한다. 세 번째는 Ruan et al.의 brightness–saturation 순위를 저자들이 다시 구현한 것으로, 원저자에게 요청했지만 코드를 받지 못했다고 한다. 세 규칙 모두 TTP의 background token을 똑같이 쓰고 학습과 평가에서 모두 켜져 있다. 각 규칙은 그 과제에서 TTP가 남긴 token 수에 맞췄고, 모든 방법을 평균 유지 비율 1, 5, 10, 50, 80%에서도 실행했다. [§IV-A][p4]

{% assign budget = page.figures[2] %}{% include paper-figure.html figure=budget lang="ko" %}

논문은 이 결과를 곡선으로만 보여준다. 저자들의 평가 notebook에는 곡선의 평균값이 출력되어 있다. 아래 표는 latency도 측정한 backbone 중 가장 작은 것과 가장 큰 것의 기본 설정 값을 그 notebook에서 옮긴 것이다. 이 설정에서 TTP가 남긴 patch는 object, grasp, pose에서 196개 중 평균 44.79, 52.83, 23.90개이고 force에서 300개 중 61.55개다. Baseline은 각각 45, 53, 24, 62개로 실행했다. 모든 값은 세 seed의 평균이고, 굵은 글씨는 그 행에서 가장 좋은 pruning 규칙이다. [Fig. 4][p5] · [저자의 결과 notebook][nb-pareto]

| Offline 과제와 test metric | Backbone | Pruning 없는 ViT | TTP (β = 0) | Random | Fixed threshold | Brightness–saturation |
| --- | --- | --- | --- | --- | --- | --- |
| Object classification, accuracy (%), 높을수록 좋음 | ViT-S | 99.67 | 98.68 | **98.87** | 91.03 | 82.21 |
| Object classification, accuracy (%) | ViT-L | 99.72 | 98.45 | **98.53** | 89.72 | 81.64 |
| Grasp 성공, accuracy (%), 높을수록 좋음 | ViT-S | 81.96 | **85.04** | 76.46 | 80.64 | 71.73 |
| Grasp 성공, accuracy (%) | ViT-L | 74.48 | **81.85** | 75.58 | 78.77 | 72.61 |
| Force estimation, RMSE (N), 낮을수록 좋음 | ViT-S | 0.0692 | **0.0755** | 0.1099 | 0.1110 | 0.1032 |
| Force estimation, RMSE (N) | ViT-L | 0.0465 | **0.0541** | 0.0851 | 0.1178 | 0.0863 |
| Pose estimation, RMSE (mm), 낮을수록 좋음 | ViT-S | 0.1413 | **0.1830** | 0.3863 | 0.2502 | 0.4724 |
| Pose estimation, RMSE (mm) | ViT-L | 0.0915 | **0.1586** | 0.3701 | 0.2278 | 0.4545 |

**다른 pruning 규칙과의 비교.** 이 비교는 token 예산, background token, 초기화, 학습 recipe를 고정하고 patch를 고르는 규칙만 바꾼다. Force와 pose에서는 네 행 모두 가장 가까운 대안의 오차가 TTP보다 3분의 1 넘게 크다. Grasp에서는 TTP가 가장 좋은 대안을 ViT-S에서 4.4%p, ViT-L에서 3.1%p 앞선다(둘 다 필자의 계산). Object classification에서는 네 모델 크기 중 셋에서 random selection의 평균 accuracy가 TTP보다 높았으므로, 이 과제의 결과를 reference 영상이 결정했다고 볼 수 없다. 논문도 이 과제에서는 전반적으로 random baseline과 TTP가 가장 좋다고 적는다. [§IV-B][p4] · [저자의 결과 notebook][nb-pareto]

**각 baseline이 가려내는 것.** Fixed threshold는 TTP와 같은 점수를 쓰므로 둘의 차이는 영상마다 기준을 정하는 것의 가치를 보여준다. 이 차이는 서로 다른 센서 일곱 개가 모델 하나를 공유하는 과제에서 크다. 거기서 네 모델 크기에 걸쳐 fixed threshold는 약 90–91%, TTP는 98.2–98.7%다. Threshold 하나로는 센서 일곱 개를 모두 맞추지 못하는 것으로 보인다(필자의 판단. Fixed threshold는 센서나 데이터셋마다 보정이 필요할 수 있다는 저자들의 설명과 맞는다). Random selection이 여전히 잘하는 이유는 모든 규칙이 제거한 patch를 평균해 token 하나로 남기기 때문이다. Random patch 두 개만 받은 모델도 나머지 194개의 요약을 보며, notebook에서 이 모델은 물체 20개 test frame의 55–61%를 맞힌다. 평균 두 개를 남긴 TTP는 69–72%다. [§III-A][p3] · [저자의 결과 notebook][nb-pareto]

**Pruning 없는 ViT와의 비교.** 기본 설정이 pruning 없는 ViT에 비해 얼마나 잃는지는 과제마다 다르다. ViT-S의 object accuracy는 1%p 떨어지고, 오류율로 보면 0.33%에서 1.32%로 오른다(필자의 계산). Force RMSE는 ViT-S에서 9%, ViT-L에서 16% 커진다. Pose RMSE는 ViT-S에서 30%, ViT-L에서 73% 커지고, pruning한 ViT-L의 0.1586 mm는 pruning한 ViT-B의 0.1483 mm보다 좋지 않다. 논문은 force와 pose 오차가 전체에서 가장 낮은 모델이 pruning하지 않은 ViT-L이라고 밝힌다. Grasp accuracy는 반대로 움직여 ViT-S에서 3.1%p, ViT-L에서 7.4%p 올랐다. 이 상승은 조심해서 읽어야 한다. 이 네 칸에서 세 seed의 표준편차는 0.76%p에서 5.77%p에 이르고, pruning하지 않은 모델의 accuracy는 모델이 커져도 오르지 않는다(Tiny부터 Large까지 73.05, 81.96, 73.38, 74.48%). 논문은 이 상승을 보고하지만 이유는 설명하지 않는다. [§IV-B][p4] · [§IV-B, pose][p6] · [저자의 결과 notebook][nb-pareto] · [저자의 drop-in notebook][nb-dropin]

### Jetson AGX Xavier에서 측정한 latency

Latency는 NVIDIA Jetson AGX Xavier에서 FP32, batch size 1로 ViT-S, ViT-B, ViT-L을 측정했고 pruning overhead를 포함한다. ViT-Tiny는 측정하지 않았다. 공개된 benchmark는 설정 하나마다 첫 측정 전에 warm-up pass를 50회 돌린다. 그 뒤 test 항목마다 12회씩 측정하되 매 pass 앞뒤로 GPU를 synchronize하고, 항목별 median을 구해 항목 전체의 평균을 보고한다. Grasp 하나는 영상 두 장을 차례로 encoding한 시간이다. [§IV-D][p6] · [Benchmark config][cfg-bench] · [시간 측정 코드][code-bench] · [Latency 집계 코드][code-latres]

| Backbone | Object | Grasp, 영상 두 장 | Force, token 300개 | Pose | 평균 speedup |
| --- | --- | --- | --- | --- | --- |
| ViT-S | 28.7 → 14.9 ms, **1.93×** | 56.9 → 30.6 ms, **1.86×** | 43.4 → 16.4 ms, **2.65×** | 28.5 → 13.8 ms, **2.07×** | **2.12×** |
| ViT-B | 85.6 → 30.1 ms, **2.84×** | 171 → 65.7 ms, **2.60×** | 123 → 36.8 ms, **3.35×** | 85.5 → 22.6 ms, **3.79×** | **3.14×** |
| ViT-L | 272 → 86.0 ms, **3.17×** | 544 → 192 ms, **2.84×** | 386 → 107 ms, **3.61×** | 272 → 61.3 ms, **4.44×** | **3.51×** |

Speedup은 논문의 Table II이고, pruning하지 않은 모델의 latency를 β = 0인 TTP의 latency로 나눈 값이다. 밀리초 값은 논문에 표로 실려 있지 않다. Fig. 6에서 pruning하지 않은 모델과 β = 0 표식의 vector 좌표를 읽어 유효숫자 세 자리로 반올림한 값이다. 반올림하기 전의 값은 열두 개 비율을 모두 재현한다(필자가 그림에서 읽은 값). [Table II][p6] · [Fig. 6][p7]

대표 수치 3.5배는 ViT-L 행의 네 과제 평균이다. 이득은 모델이 클수록 커지고, 남는 patch가 가장 적은 pose의 ViT-B와 ViT-L에서 가장 크다. 그래도 token이 줄어든 비율에는 한참 못 미친다. Object classification에서 pruning한 sequence는 평균적으로 197개 중 약 47개, 즉 24%인데, latency는 ViT-S에서 52%, ViT-L에서 32%까지만 줄어든다(필자의 계산). Patch embedding과 점수 계산은 줄지 않고, 호출마다 드는 고정 비용은 작은 모델일수록 비중이 크다(필자의 판단). 이런 overhead를 포함한 실제 시간을 재는 것이 중요하다. [Progressive Sparse Forcing](/paper/p/2612.30683/)에서는 action마다 visual token의 일부만 골라 attention하게 해 480p 영상 하나에서 17.5 GFLOPs를 아꼈지만, token의 점수를 매기고 모으는 데 시간이 들어 latency 중앙값이 96.7 ms에서 106.8 ms로 늘었다.

{% assign latency = page.figures[3] %}{% include paper-figure.html figure=latency lang="ko" %}

**ToMe와의 비교.** ToMe는 block 안에서 비슷한 token을 합친다. 저자들은 ToMe도 학습 때부터 켜 두었고, 각 β에서 ToMe의 FLOPs가 TTP의 평균 FLOPs와 같아지도록 merge 비율을 맞췄다. ToMe는 merge 비율을 최대로 해도 유지 비율 5%와 1%에서 TTP의 FLOPs까지 내려가지 못한다. FLOPs를 맞춘 비교의 결과는 과제마다 다르다. Object classification에서는 ViT-L에서 ToMe가, ViT-S에서 TTP가 낫다. Force에서는 둘이 비슷하다. Pose에서는 TTP가 latency와 오차 모두에서 낫고, grasp에서는 β = 0인 TTP가 세 크기 모두에서 pruning하지 않은 ViT보다 평균 accuracy가 높다. 결론은 TTP가 네 과제 중 둘에서 ToMe를 앞선다고 정리한다. [§IV-D][p6] · [Fig. 6][p7] · [§VI][p7]

**더 작은 pruning 없는 ViT와의 비교.** Speedup 표는 pruning한 모델을 같은 크기의 pruning하지 않은 모델과 비교하지만, 실제로는 더 작은 모델을 고를 수도 있다. Force estimation에서는 논문이 짚은 대로 pruning이 이 비교에서도 이긴다. Pruning한 ViT-B는 약 36.8 ms에 0.0582 N으로, 약 43.4 ms에 0.0692 N인 pruning하지 않은 ViT-S보다 빠르고 정확하다. Object classification과 pose에서는 가장 큰 모델이 이 비교에서 진다. Pruning한 ViT-L은 약 86.0 ms에 98.45%, 약 61.3 ms에 0.1586 mm인데, pruning하지 않은 ViT-S는 약 28.7 ms에 99.67%, 약 28.5 ms에 0.1413 mm다. 이 두 과제에서 기본 설정이 제값을 하는 곳은 ViT-S다. 98.68%에 14.9 ms, 0.1830 mm에 13.8 ms로, 측정된 어떤 pruning 없는 모델보다 빠르다(위 두 표를 맞대어 본 필자의 비교). [§IV-D][p6] · [저자의 결과 notebook][nb-pareto]

### 다시 학습하지 않으면

**Inference에서만 pruning.** 저자들은 표준 ViT-Small checkpoint에 test 때만 TTP를 켰다. Weight를 고정하고 입력 sequence만 바꾼 실험이다. TTP로 학습한 모델과 비교하면 object와 grasp accuracy는 약 8%p와 13%p 낮아졌고, force와 pose RMSE는 약 67배와 6배가 됐다. Notebook에 실린 ViT-S 값은 object 90.84% 대 98.68%, grasp 72.17% 대 85.04%, force 5.06 N 대 0.0755 N, pose 1.10 mm 대 0.183 mm다. 부록 II는 네 크기 모두에서 같은 실험을 반복했고, 모든 과제와 크기에서 TTP로 학습한 쪽이 낫다. ViT-B의 drop-in object accuracy는 세 seed 평균 42.06%에 표준편차가 43.90%p다. [§IV-C][p6] · [Fig. 5][p6] · [부록 II, Fig. 9][p11] · [저자의 drop-in notebook][nb-dropin]

{% assign dropin = page.figures[4] %}{% include paper-figure.html figure=dropin lang="ko" %}

**Frozen tactile encoder.** Head만 적응시키면 충분할까? 저자들은 pretrained AnyTouch encoder를 freeze했다. 이 encoder는 224 × 224 영상을 14픽셀 patch로 받고 universal sensor token을 쓴다. 그 `[CLS]` 출력에 과제마다 linear probe 하나를 학습했는데, 한 번은 TTP 없이, 한 번은 probe 학습과 평가 모두에서 pruning을 켜고 했다. TTP를 쓰자 object accuracy는 93.42%에서 78.96%로 떨어졌고, force RMSE는 1.024 N에서 1.347 N으로, pose RMSE는 0.564 mm에서 0.851 mm로 커졌다. 논문은 이 변화를 14%p, 32%, 51%로 적는다. Grasp accuracy는 74.15%에서 84.16%로 올랐다. 즉 linear probe를 새로 학습해도 네 과제 중 셋에서 pruning 없는 결과를 회복하지 못한다. [§IV-E][p6] · [Fig. 7][p8] · [저자의 probe notebook][nb-probe]

이 실험은 첫 번째 AnyTouch를 쓴다. 후속 모델도 같은 frozen 방식으로 쓰인다. [AnyTouch 2](/paper/p/2602.09617/)는 전처리에서 하중이 없을 때의 배경을 빼고, encoder를 고정한 채 학습 가능한 query 30개가 그 token(공개 예제에서는 398개)을 압축해 Diffusion Policy에 넘긴다. Fig. 7이 뜻하는 바는 encoder를 pruning을 켠 채 fine-tuning하지 않는 한 이런 token을 TTP로 그냥 줄일 수 없다는 것이다(필자의 판단. 논문은 AnyTouch 2를 시험하지 않았다). 오차의 수준도 다르다. Frozen probe의 force RMSE 1.024 N은 fine-tuning한 ViT의 0.047–0.078 N의 열 배가 넘으므로, 이 실험은 도달 가능한 정확도보다 호환성에 관한 것이다(필자의 비교).

{% assign probe = page.figures[5] %}{% include paper-figure.html figure=probe lang="ko" %}

**Positional encoding.** 부록 III은 표준 모델과 pruning 모델을 positional embedding 없이 다시 학습했다. Pose estimation이 가장 크게 나빠지고, 저자들은 이 과제가 접촉 위치를 찾아야 하기 때문일 것이라고 본다. ViT-S에서 RMSE는 pruning 없이 0.1413 mm에서 0.2503 mm로, TTP에서는 0.1830 mm에서 0.3085 mm로 커진다. Object classification은 조금 떨어지고, 저자들은 grasp 예측에서는 이득이 없다고 보고한다. Fig. 10의 caption은 TTP와 표준 ViT가 비슷하게 움직인다고 적는다. [부록 III][p9] · [Fig. 10][p12] · [저자의 ablation notebook][nb-posenc]

## 추가 분석

TTP가 겨냥한 것은 tactile ViT가 닿지 않은 gel에 쓰는 연산이다. Novelty는 선택 신호를 센서의 물리, 즉 no-contact 영상에서 얻고, 다른 방법이 비율을 조정하는 자리에서 Otsu 방법이 영상마다 token 수를 정하게 한 데 있다. 가져갈 설계는 첫 block 전에 pruning해 이후 모든 layer를 가볍게 하고, 평균 token 하나를 남겨 제거한 영역을 완전히 잃지 않으며, backbone을 pruning을 켠 채로 학습하는 것이다. 선택 규칙에 관한 주장의 범위는 예산을 맞춘 표가 정하는데, reference에 기반한 선택은 force, pose, grasp에서 차이를 만들고 random selection도 그만큼 잘하는 물체 20개 classification에서는 그렇지 않다.

**한계(저자).** TTP는 no-contact reference 영상 한 장에 의존한다. 조명 변화나 stray light가 접촉으로 오인되어 불필요한 token이 남을 수 있고, 저자들은 reference 영상 여러 장으로 픽셀별 배경 분포를 추정하는 방법을 제안한다. Batch inference에서는 padding 때문에 이득이 줄어든다. TTP는 공간 영역에서만 동작하며, 고속 촉각 데이터에서 시간 방향으로 token을 합치는 일은 future work로 남겼다. 결론은 TTP가 학습 중 backbone 적응을 요구하고 inference에서만 또는 frozen pretrained representation에는 적용할 수 없다고 덧붙인다. [§V][p7] · [§VI][p7]

**한계(필자의 판단).** 네 과제 모두 영상 한 장을 offline으로 채점하므로, pruning된 feature로 policy가 어떻게 동작하는지, 한 episode의 자유 공간 frame에서 token이 몇 개 남는지는 논문에서 알 수 없다. Latency 수치는 FP32, batch size 1에서 test 영상에 걸친 평균인데, token 수는 영상마다 다르고 제어 loop는 가장 느린 frame에 묶인다. 공개된 calibration 설명에 따르면 fixed threshold와 0이 아닌 β는 label 없는 test 영상에서 patch 점수만 읽어 맞췄다. 이는 trade-off 곡선과 fixed threshold baseline에 영향을 주며, 기본값 β = 0의 TTP와는 무관하다. [§IV-D][p6] · [부록 I, Fig. 8][p10] · [Calibration 설명][calib]

**확인 제안.** 기록된 manipulation episode 하나를 접촉 전후 frame까지 포함해 공개된 benchmark에 재생하고, frame마다 남은 patch 수와 latency를 기록한다. 평균과 함께 benchmark 코드가 이미 계산하는 95th percentile을 보고하고, 같은 latency의 더 작은 pruning 없는 ViT와 나란히 비교한다. 그다음 reference 한 장을 무너뜨리는 조명 변화를 주고 반복한다.

[p2]: https://arxiv.org/pdf/2612.40345v1#page=2
[p3]: https://arxiv.org/pdf/2612.40345v1#page=3
[p4]: https://arxiv.org/pdf/2612.40345v1#page=4
[p5]: https://arxiv.org/pdf/2612.40345v1#page=5
[p6]: https://arxiv.org/pdf/2612.40345v1#page=6
[p7]: https://arxiv.org/pdf/2612.40345v1#page=7
[p8]: https://arxiv.org/pdf/2612.40345v1#page=8
[p9]: https://arxiv.org/pdf/2612.40345v1#page=9
[p10]: https://arxiv.org/pdf/2612.40345v1#page=10
[p11]: https://arxiv.org/pdf/2612.40345v1#page=11
[p12]: https://arxiv.org/pdf/2612.40345v1#page=12
[code-otsu]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/algorithm/scoring.py#L421-L460
[code-beta]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/algorithm/scoring.py#L315-L342
[code-pruner]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/algorithm/pruning.py#L35-L114
[code-fos]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/model/feeling_of_success.py
[cfg-tasks]: https://github.com/lasr-lab/tactile-token-pruning/tree/70b4a98f11f89009e777fcb1cba8efb71c932fd0/configs/task
[cfg-bench]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/configs/benchmark.yaml
[code-bench]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/benchmarking/core.py
[code-latres]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/eval/latency_results.py
[calib]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/src/utils/README.md
[nb-pareto]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/viz/eval/pareto.ipynb
[nb-dropin]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/viz/eval/dropin.ipynb
[nb-probe]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/viz/eval/replearn.ipynb
[nb-posenc]: https://github.com/lasr-lab/tactile-token-pruning/blob/70b4a98f11f89009e777fcb1cba8efb71c932fd0/viz/eval/pos_enc_ablation.ipynb

### 관련 논문

- [FTP-1이 같은 FeelAnyForce benchmark에서 frozen tactile feature로 force를 probe한 결과](/paper/p/2606.13102/)
- [RoboTouch가 주입하는 14가지 촉각 오류와, no-contact reference 한 장을 흔들 수 있는 접촉 중 saturation](/paper/p/2612.24575/)
