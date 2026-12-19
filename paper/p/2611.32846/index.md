---
layout: paper-brief
nav_exclude: true
section: paper
title: "DOPER: Deep Object Pose Estimation Revisited"
description: "How much can RGB pose estimation recover from incomplete CAD? DOPER gains 16.3 recall points on 19 truncated HANDAL models. Its 35 Hz timing covers one object."
paper_id: arxiv:2611.32846
permalink: /paper/p/2611.32846/
comment_id: paper-2611.32846
date: 2026-12-19
published_on: 2026-11-24
language: en
comments: true
authors: [Hugo Hadfield, Alperen Degirmenci, Jonathan Tremblay]
affiliations: [NVIDIA]
venue: "arXiv preprint (cs.CV, cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2611.32846v2
aliases: [DOPER, Deep Object Pose Estimation Revisited]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2611.32846v2
  - label: Project
    url: https://nvlabs.github.io/DOPER/
  - label: Code
    url: https://github.com/NVlabs/DOPER
summary: "DOPER learns where to look from real RGB images while keeping precise keypoint labels from synthetic views. When 20% was missing from one end of 19 HANDAL models, rendering video reconstructions at matched poses raised validation recall by 16.3 points on average."
summary_ko: "DOPER는 실제 RGB 영상에서 물체의 위치와 윤곽을 배우면서 합성 영상의 정확한 keypoint label을 계속 사용한다. HANDAL 물체 19종의 CAD 한쪽을 20%씩 잘라 낸 실험에서, 영상으로 복원한 물체를 같은 pose와 배경에 렌더링하면 validation AR이 평균 16.3점 올랐다."
paper_format: method
paper_tags: [domain.computer-vision, domain.robotics, topic.3d-perception, contribution.method, contribution.model, artifact.training-recipe, role.state-estimator, taskgen.state-estimation, object.rigid-object, goal.precision, release.open-code, release.training-code, release.evaluation-code, repro.evaluation-script, repro.hyperparameters]
featured_tags: [topic.3d-perception, lineage.dinov3-based, modality.rgb, transfer.sim-to-real, metric.pose-error]
conditions:
  - label: "Known-object 6D pose estimation · DINOv3 ConvNeXt-Small · synthetic BOP training with 64 CAD keypoints"
    source: "§3, Fig. 2, §§4.1 and 4.4"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder, backbone.cnn, adapt.module-addition, trainstage.fine-tuning, learning.supervised-learning, datasource.synthetic-data, collectionmethod.synthetic-generation, annotation.segmentation-mask, annotation.object-pose, dataunit.frame, frame.camera-frame, frame.object-frame, transfer.sim-to-real, modality.rgb]
  - label: "Monocular onboarding · teacher boxes and masks with synthetic keypoint rehearsal · HANDAL spatula"
    source: "§3, §4.1, Appendix A, Table 16"
    tags: [methodrole.proposed-method, transfer.domain-adaptation, trainstage.test-time-adaptation, datasource.real-world-data, datasource.synthetic-data, annotation.pseudo-label, annotation.segmentation-mask, traincoverage.multi-domain-training, evalenv.offline-replay, protocol.offline-evaluation, modality.rgb, metric.pose-error]
  - label: "Calibrated multi-view supervision · teacher correspondences reprojected from a joint pose"
    source: "§3, Fig. 2"
    tags: [methodrole.proposed-method, annotation.pseudo-label, transfer.domain-adaptation, modality.rgb, cameraview.multi-view, frame.camera-frame, stage.training-only]
  - label: "NuRec reconstruction versus matched CAD composites · 19 HANDAL objects, two degradations, three seeds"
    source: "§4.5, Appendix B, Figs. 8–10"
    tags: [methodrole.ablation, probe.controlled-ablation, datasource.synthetic-data, datasource.real-world-data, modality.rgb, annotation.object-pose, protocol.offline-evaluation, evalenv.offline-replay, metric.pose-error, robust.visual-shift, statistics.multiple-seeds, statistics.confidence-interval]
  - label: "BOP single-view 6D detection AP · HANDAL, HOPEv2, HOT3D and T-LESS · synthetic base and adapted models"
    source: "§4.1, Table 1, Fig. 4"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, evalenv.offline-replay, exposure.seen, datasource.real-world-data, evalcoverage.multi-domain-evaluation, modality.rgb, metric.pose-error, metric.latency, object.occlusion, mechanism.iterative-refinement]
  - label: "HccePose(BF) ResNet34 · CNOS/FastSAM or DOPER boxes · HANDAL, HOPEv2 and HOT3D"
    source: "Table 1, Appendix D"
    tags: [methodrole.baseline, backbone.cnn, datasetname.imagenet, datasource.synthetic-data, modality.rgb, exposure.seen, protocol.offline-evaluation, evalenv.offline-replay, metric.pose-error]
  - label: "BOP four-view RGB inference · PnP and heatmap optimization on HOPEv2, HOT3D and T-LESS"
    source: "§4.1, Table 1, Figs. 3–5"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, evalenv.offline-replay, exposure.seen, modality.rgb, cameraview.multi-view, frame.camera-frame, mechanism.iterative-refinement, metric.pose-error, metric.latency]
  - label: "Registered reference depth correction · HOPEv2 and T-LESS"
    source: "§4.1, Table 2"
    tags: [methodrole.ablation, protocol.offline-evaluation, evalenv.offline-replay, modality.rgb-d, metric.pose-error, metric.latency]
    sensors:
      - [modality.rgb, origin.measured, stage.inference-only]
      - [modality.depth, origin.measured, stage.inference-only]
  - label: "GB300 latency · one T-LESS object, 24 images, one or four views and optional heatmap refinement"
    source: "Fig. 5, Appendix E"
    tags: [evalenv.software-benchmark, probe.controlled-ablation, metric.latency, metric.throughput, modality.rgb, mechanism.iterative-refinement]
  - label: "Keypoint placement and count · four objects · DINOv3 ConvNeXt-Tiny"
    source: "§4.4, Table 5, Appendix C, Table 87"
    tags: [methodrole.ablation, modelname.dinov3, backbone.cnn, probe.controlled-ablation, ablation.data-matched, evalenv.offline-replay, protocol.offline-evaluation, modality.rgb, metric.pose-error, repro.seeds]
  - label: "SPEED+ Lightbox and Sunlamp · transductive illumination adaptation"
    source: "§4.2, Table 3"
    tags: [methodrole.proposed-method, trainstage.test-time-adaptation, transfer.domain-adaptation, datasource.synthetic-data, datasource.real-world-data, annotation.pseudo-label, protocol.offline-evaluation, evalenv.offline-replay, robust.visual-shift, modality.rgb, metric.pose-error]
  - label: "SHIRT ROE1 and ROE2 · frozen SPEED+ generation 7 with forward UKF or offline RTS"
    source: "§4.3, Table 4"
    tags: [methodrole.ablation, dataunit.trajectory, modality.rgb, protocol.offline-evaluation, evalenv.offline-replay, metric.pose-error]
figures:
  - image: /paper/p/2611.32846/images/spatula-cad.webp
    alt:
      en: "HANDAL spatula 27 with its pink head and wooden handle, then without texture, then with the end of its handle missing."
      ko: "분홍색 머리와 나무 손잡이가 달린 HANDAL 27번 주걱, texture를 지운 모델, 손잡이 끝을 잘라 낸 모델."
    caption:
      en: "Compare the hole at the end of the handle. It survives removing the texture in the middle. On the right the geometry needed to render the hole is gone."
      ko: "손잡이 끝의 구멍을 보면 두 실험의 차이가 보인다. 가운데처럼 texture만 없애면 구멍은 남는다. 오른쪽 모델에서는 구멍이 있던 부분 자체가 사라졌다."
    locator: "Fig. 8 · PDF p. 8"
    source: https://arxiv.org/pdf/2611.32846v2#page=8
  - image: /paper/p/2611.32846/images/adaptation.webp
    alt:
      en: "A synthetic model labels single or paired views, then mixed supervision updates its shared features."
      ko: "합성 영상으로 학습한 모델이 단일 시점과 복수 시점의 영상에 label을 만들고 두 종류의 supervision으로 공통 feature를 갱신하는 과정."
    caption:
      en: "Follow the orange path across the bottom of the training loop. Synthetic keypoint labels reach every update. The blue path adds real-image keypoint targets only after a joint fit."
      ko: "아래쪽 주황색 경로를 따라가면 매번 합성 keypoint label이 학습에 들어간다. 파란색 경로에서는 여러 시점에 공통인 pose를 먼저 구한 뒤 실사 keypoint target을 추가한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2611.32846v2#page=3
  - image: /paper/p/2611.32846/images/pose-refinement.webp
    alt:
      en: "Heatmap peaks for a box yield three candidate poses. The bottom row shows candidate C before and after rigid refinement."
      ko: "상자 모서리의 heatmap에서 얻은 pose 후보 세 개와 아래쪽 후보 C의 보정 전후 투영."
    caption:
      en: "Start from C. As the cyan cuboid turns, the eight projected corners move together. The optimizer reads a different heatmap for each corner."
      ko: "후보 C에서 하늘색 상자를 돌리면 여덟 모서리의 투영점이 함께 움직인다. 각 점의 점수는 그 점에 해당하는 heatmap에서 읽는다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2611.32846v2#page=4
  - image: /paper/p/2611.32846/images/reconstruction-gain.webp
    alt:
      en: "Per-object HANDAL validation recall gains from replacing degraded CAD composites with NuRec composites."
      ko: "손상된 CAD 합성 영상을 NuRec 합성 영상으로 바꿨을 때 HANDAL 물체별 validation AR 증가량."
    caption:
      en: "Read across object 27. The circle measures the gain after removing texture and the square after cutting off one end. Only the bottom row shows the fitted means and 95% intervals."
      ko: "27번 행에서 원은 texture를 지웠을 때, 네모는 한쪽을 잘랐을 때 복원으로 얻은 이득이다. 맨 아래 행에 전체 평균 추정치와 95% 신뢰구간을 표시했다."
    locator: "Fig. 9 · PDF p. 29"
    source: https://arxiv.org/pdf/2611.32846v2#page=29
  - image: /paper/p/2611.32846/images/rgb-pose.webp
    alt:
      en: "Cyan pose projections in cluttered scenes from HANDAL, HOPEv2, HOT3D and T-LESS with surface error insets."
      ko: "HANDAL, HOPEv2, HOT3D, T-LESS의 RGB 장면 위에 표시한 하늘색 pose 투영과 표면 오차 확대도."
    caption:
      en: "The insets encode symmetry-aware surface error from 0 to 20 mm. The first three columns show validation examples. Only the rightmost T-LESS column shows test predictions."
      ko: "작은 삽입 그림의 색은 대칭성을 고려한 표면 오차 0–20 mm를 뜻한다. 왼쪽 세 열은 validation 예시이며 맨 오른쪽 T-LESS 열이 test 예측이다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2611.32846v2#page=6
---

## At a Glance

- **Problem.** Rotating a CAD model under a thousand lights still leaves the same piece of the handle missing. A detector can also find the right object while assigning its corners to the wrong ends.
- **Contribution.** DOPER learns detection, segmentation and keypoint localization with shared weights. A calibrated RGB image and a known object model suffice to recover rotation and translation.
- **Novelty.** Each training source teaches only what it can support. At inference a single rigid pose can consult all the predicted heatmaps, including their secondary peaks.
- **Evidence.** For 19 HANDAL objects, replacing damaged CAD with reconstructions in matched composites added 23.6 validation AR points for missing texture and 16.3 for missing geometry.
- **Limitation.** The system trains a model for each object. A GB300 took 28.6 ms for one T-LESS model and 0.85 s per image to run the 30 base models in the single-view test.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can a real view teach about a missing handle?

Look at the spatula in Figure 8. If a training renderer rotates the shortened handle so that it points straight at the camera, the error in length may be hard to see. Turn the handle sideways and the contour ends early. Both views are perfectly labeled projections of the same defective model. More camera angles alone cannot tell the learner where the real handle ends.

DOPER takes two things as reliable from the outset. The scale is known, and each numbered 3D keypoint has a fixed location in the object's coordinate frame throughout adaptation. For a point `Xᵢ`, the predicted camera coordinates are `R Xᵢ + t`. Here `R` rotates the object, and `t` locates its origin in camera coordinates in the same length units as the model. Projection through the calibrated lens gives an image location in pixels. This lets the system learn to find points in images and use geometry to recover the six pose parameters. [Problem formulation, §3](https://arxiv.org/pdf/2611.32846v2#page=2)

The authors give the spatula two separate tests. In the first, the model learns from partial annotations on real images. In the second, they deliberately damage the CAD and change what is rendered. Following the spatula through both helps distinguish an update to the network from a change to its training images.

### One set of weights, two looks at the image

The main BOP recipe starts a separate ConvNeXt-Small for each object from DINOv3 weights. It trains for 25 epochs on physically based renders. The 64 reference points start with eight anchors around the shape. Geometry guides the choice of further points, farthest-point sampling spreads them out and a repair pass replaces rarely visible points. The model learns an identity for every point, so even two neighboring points can change the recovered rotation if their identities are swapped. [§4.1](https://arxiv.org/pdf/2611.32846v2#page=4) · [Placement, §4.4](https://arxiv.org/pdf/2611.32846v2#page=8)

| Pass | What the network produces | What supplies the gradient |
| --- | --- | --- |
| 640 × 640 RGB image | Multi-scale features at stride four feed a center heatmap, box size, center offset and foreground mask. | Focal loss on centers, absolute errors on sizes and offsets, binary cross-entropy and soft Dice on masks. |
| 512 × 512 crop resampled from the original image | The same backbone runs again. A head gives each of 64 points a distribution over crop pixels. | Spatial cross-entropy against a normalized Gaussian centered on the projected point. The target follows any shift, resize or rotation of the crop. |

This second pass gives a small handle more pixels. A box can be slightly off center because the crop branch has seen such shifts during training. Each loss is normalized over the available labels. A missing keypoint contributes zero loss, leaving the box and mask free to update the shared features. The reference recipe gives the backbone one tenth the learning rate of the heads. [Training objectives, §3](https://arxiv.org/pdf/2611.32846v2#page=3) · [Update rule](https://arxiv.org/pdf/2611.32846v2#page=4)

{% assign paths = page.figures[1] %}
{% include paper-figure.html figure=paths lang="en" %}

### Deciding which teacher predictions to keep

A model trained on the renders first acts as a teacher. In one real view, a confident box can prompt a segmentation model for a mask. The teacher can also use agreement between a coarse orientation classifier and a geometric pose estimate to retain a rotation target. Even a wrong orientation of a symmetric part may reproject close to the predicted pixels. Teaching the next network all those projected pixels would reinforce the mistake.

**The monocular path therefore withholds real keypoint labels.** The controlled BOP pseudo-label runs use just real boxes and masks, created once.

With two calibrated views the teacher has another check. Keep both cameras fixed, fit one pose robustly to the confident point observations and check the reprojection error and correspondence count in each view. A fit that fails either check supplies no new point targets. When it passes, project the same 3D points back through both cameras. Each image now receives targets consistent with a single object. This geometric route and the experiments with annotated onboarding poses have different sources of supervision. [§3 and Fig. 2](https://arxiv.org/pdf/2611.32846v2#page=3) · [Controlled runs, §4.1](https://arxiv.org/pdf/2611.32846v2#page=4)

Each controlled adaptation starts again from the synthetic checkpoint with a fresh optimizer. For three epochs each batch carries 12 synthetic and four real images, keeping exact projection labels in every update. T-LESS uses ten synthetic and two real images apiece from PrimeSense, Kinect and Canon. The final checkpoint can label another round of captures. Prediction on a new image itself needs no optimizer step on network weights.

### From pixels to a rigid decision

At test time each object model scans the image without a list of visible objects. It retains up to five detections above 0.15. For each one, invert the crop transform to return predicted pixels to the camera image. Match them by index to the fixed 3D points. Confidence filtering and RANSAC reject inconsistent matches. Perspective-n-Point (PnP) finds the rotation and translation that minimize squared reprojection error with the camera calibration and lens distortion accounted for. [§3](https://arxiv.org/pdf/2611.32846v2#page=2) · [Test protocol](https://arxiv.org/pdf/2611.32846v2#page=5)

{% assign fit = page.figures[2] %}
{% include paper-figure.html figure=fit lang="en" %}

The box in Figure 3 makes the ambiguity visible. Two corners may each have a plausible second peak. Starting at hypothesis C, project every corner under the proposed pose and bilinearly sample its own log-probability map there. Minimize the negative sum of those values by moving all the points together. A weaker peak for one corner can win if it lets the other seven land on likely pixels.

**The update survives only when the objective improves and all points stay in front of every participating camera.** Otherwise the initial pose stands. The eight corners illustrate the optimizer. The main benchmark still uses 64 points. [Heatmap refinement, Fig. 3](https://arxiv.org/pdf/2611.32846v2#page=4)

For multi-view inference the reference image gets its three nearest supporting camera centers. DOPER associates same-object detections only when the largest per-view median reprojection error of the pair is at most six pixels. Starting from the reference PnP pose, it fits one pose with a Huber loss to limit outlier influence. Optional heatmap refinement sums evidence across those associated views. Here extra views constrain this particular prediction. During adaptation, extra views can also teach a model that later runs with one camera. [Multi-view inference, §4.1](https://arxiv.org/pdf/2611.32846v2#page=5)

## Evidence

### Two comparisons on the same spatula

HANDAL object 27 has 423 validation target frames. The synthetic model achieves 76.44 average recall (AR) with its own detections. Training with 644 accepted static pseudo-labels gives 78.37. With 256 annotated examples, box and mask supervision gives 81.03, and adding projected keypoints gives 82.07. That last 1.04-point increment compares the two equally sized supervised sets. The jump from 78.37 to 82.07 also changes the source and number of labels. Ground-truth boxes at evaluation move the last result to 83.83. The accompanying image grid selects low-error frames. [Appendix A](https://arxiv.org/pdf/2611.32846v2#page=13) · [Table 16](https://arxiv.org/pdf/2611.32846v2#page=15)

Now cut away one end of the handle. The separate CAD experiment starts with 12,500 BlenderProc renders per object and degradation. In the control, half the renders are replaced with the damaged CAD composited onto real HANDAL backgrounds. In the treatment, the same half uses a NuRec reconstruction from onboarding video.

**The pose and background of each composite stay fixed as the source of the foreground changes.** The authors train with seeds 42, 43 and 44 and score the resulting models using their own detections. For this spatula the gain is 10.1 AR points with the handle cut short and 33.4 with texture removed. [§4.5](https://arxiv.org/pdf/2611.32846v2#page=8) · [Appendix B](https://arxiv.org/pdf/2611.32846v2#page=29) · [Object 27, Fig. 10](https://arxiv.org/pdf/2611.32846v2#page=30)

{% assign gain = page.figures[3] %}
{% include paper-figure.html figure=gain lang="en" %}

Across the 19 objects the estimated mean gains are 16.3 points for missing geometry (95% CI 10.8–21.9) and 23.6 for missing texture (13.4–33.8). For missing texture, object 20 gains 88.8 points and object 39 gains 2.1. The matched comparison controls for real backgrounds. It measures how much the replacement helps pose recovery, leaving the physical accuracy of the reconstructed handle itself unmeasured.

### Where an extra view helps more than adaptation

BOP's MSSD takes the worst surface-point displacement in 3D after accounting for equivalent symmetric poses. MSPD measures the worst discrepancy in projection, scaled to a 640-pixel image width. The validation AR above averages recall under the two errors. Official **6D detection AP** averages their average precision scores, so finding the object and ranking detections matter too. These are offline image tests. [Metrics, §4.1](https://arxiv.org/pdf/2611.32846v2#page=4)

| BOP test · models / images | Single RGB, base → adapted | Adapted + heatmap, one → four views | Source |
| --- | --- | --- | --- |
| HANDAL · 40 / 1,684 | 76.1 → 80.5 | 81.4 → unreported | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| HOPEv2 · 28 / 457 | 63.0 → 62.3 | 62.2 → 71.2 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| HOT3D · 33 / 5,140 | 55.2 → 63.5 | 65.3 → 65.5 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| T-LESS · 30 / 1,000 | 74.7 → 81.4 | 82.8 → 87.7 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |

HOPEv2 loses 0.7 points under single-view adaptation. Its best RGB row uses the **base** model with four views and heatmap refinement at 71.7. The paper highlights 62.9 → 75.8 with depth correction. Those endpoints change the number of views too.

**Holding the base model, four views and heatmap refinement fixed, adding registered reference depth moves AP from 71.7 to 75.8, a gain of 4.1 points.** With one view and the same refinement the matched change is 62.9 → 74.6. On T-LESS the adapted four-view heatmap result rounds to 87.7 either way. [RGB, Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) · [Depth correction, Table 2](https://arxiv.org/pdf/2611.32846v2#page=6)

{% assign scenes = page.figures[4] %}
{% include paper-figure.html figure=scenes lang="en" %}

Detection explains part of the difference between methods. On HANDAL the same PBR-trained HccePose(BF) networks score 33.2 AP with CNOS/FastSAM proposals and 55.1 with DOPER boxes and the box-jitter procedure. The latter revisits missing or high-error fits. DOPER base scores 76.1. That gap includes different backbones, crop resolutions and correspondence methods. The keypoint-count experiment is narrower. With ConvNeXt-Tiny on just four objects, centroid farthest-point sampling scores 77.66 MSPD AR at 64 points and 77.39 at 128. The main 64-point layout scores 77.01 here. [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) · [Table 5](https://arxiv.org/pdf/2611.32846v2#page=8) · [Appendices C–D](https://arxiv.org/pdf/2611.32846v2#page=30)

### What fits into 28.6 milliseconds?

For one T-LESS model, 24 images from six scenes already sit on a GB300 GPU. After warm-up, four timings per image give 28.6 ms per single view, about 35 Hz. Refinement takes the total to 40.9 ms. Four views take 170.5 or 188.6 ms. Table 1 starts with decoded images in host memory, includes transfers and runs every object model. On T-LESS the base single-view pass takes 0.85 s and the adapted four-view pass with refinement takes 3.40 s per image. The latter is the cost paired with 87.7 AP. [Fig. 5](https://arxiv.org/pdf/2611.32846v2#page=6) · [Appendix E](https://arxiv.org/pdf/2611.32846v2#page=31)

### A new light and a new sequence

On SPEED+ the model uses 75 points. It adapts on the same unlabeled photographs later scored, 6,740 Lightbox and 2,791 Sunlamp. The error adds rotation in radians to translation error divided by true distance. On Lightbox, 10,000 extra renders cut 0.2013 to 0.12273. Real-image adaptation reaches 0.04720 at generation seven. On Sunlamp the corresponding sequence is 0.2018 → 0.10342 → 0.05775, with generation six slightly better at 0.05673. This measures adaptation to an observed image pool. [Table 3](https://arxiv.org/pdf/2611.32846v2#page=7)

On SHIRT the authors freeze generation seven and evaluate two sequences of 2,371 frames each. On the approach sequence, mean rotation error falls from 2.351° frame by frame to 0.749° with a forward unscented Kalman filter on PnP poses. Offline smoothing reaches 0.547° by using future observations. The forward result is the relevant one for a controller making a decision now. The [public training recipes](https://github.com/NVlabs/DOPER) include code for these filters and omit trained DOPER checkpoints. [Table 4](https://arxiv.org/pdf/2611.32846v2#page=7)

## Further Analysis

I would keep separate records of which image labels are safe for training and which pose hypotheses are safe for execution. For a symmetric part, the same low reprojection error that makes a pose useful as an initialization can make an incorrect point label look convincing.

**Limitation (authors).** The reconstruction route still relies on annotated poses, and training and refinement scale with the objects to be handled. [§5](https://arxiv.org/pdf/2611.32846v2#page=8)

**Proposed check.** Hold the camera path and backgrounds fixed, replace annotated onboarding poses with accepted multi-view estimates, then measure both validation AR and the positional error at the real handle tip.

### Related Papers

- [DexGS uses FoundationPose to follow a moving mug](/paper/p/2612.18062/) and samples the aligned mesh for a grasp policy. Its handover controller needs a new pose in time to redirect the reach.
- [Dataset as Policy fits the cap from stereo points](/paper/p/2612.14378/) and uses fingertip forces to check the resulting contact. That second check can reveal a placement error even when the projected outline looks convincing.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손잡이 끝이 빠진 CAD를 아무리 다양한 조명 아래에서 렌더링해도 사라진 부분은 보이지 않는다. 물체를 정확히 찾아도 양쪽 끝에 해당하는 keypoint를 뒤바꾸면 회전 추정이 틀어진다.
- **기여.** DOPER는 물체 검출, segmentation, keypoint 위치 추정에 같은 backbone을 쓴다. 보정된 RGB 카메라와 크기를 아는 물체 모델로 회전과 이동을 구한다.
- **Novelty.** 학습할 때는 데이터마다 신뢰할 수 있는 label만 쓴다. 추론할 때는 하나의 rigid pose를 움직이면서 여러 heatmap의 두 번째 후보까지 함께 평가한다.
- **검증.** HANDAL 물체 19종에서 pose와 배경을 맞추고 손상된 CAD를 복원 모델로 바꾸자 validation AR이 texture 손실 조건에서 23.6점, 형상 손실 조건에서 16.3점 올랐다.
- **한계.** 물체마다 모델을 따로 학습한다. GB300에서 T-LESS 모델 하나는 28.6 ms가 걸렸다. 같은 단일 시점이라도 base model 30개를 모두 실행한 test에서는 한 장에 0.85초가 걸렸다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 사진 한 장에서 손잡이의 어느 부분까지 배울 수 있을까

Figure 8의 주걱을 보자. 짧아진 손잡이가 카메라를 똑바로 향하면 길이 차이를 알아보기 어렵다. 옆으로 돌리면 물체의 윤곽이 실제보다 일찍 끝난다. 두 렌더링에 붙은 label은 손상된 CAD를 기준으로 모두 정확하다. 시점만 늘려서는 실제 손잡이가 어디까지 이어지는지 알 수 없다.

DOPER는 처음부터 두 가지를 안다고 가정한다. 물체의 실제 크기를 알고, 번호를 매긴 각 3D keypoint의 물체 좌표계상 위치는 adaptation 내내 고정한다. 물체 위의 점 `Xᵢ`를 카메라 좌표계로 옮기면 `R Xᵢ + t`가 된다. `R`은 물체의 회전이고 `t`는 카메라에서 본 물체 원점의 위치다. 이동량의 길이 단위는 모델과 같다. 카메라 보정값을 적용해 투영하면 각 점이 영상의 어느 픽셀에 와야 하는지 구할 수 있다. 이 관계를 거꾸로 이용해 영상에서 점을 찾는 법은 학습하고, 여섯 자유도의 pose는 기하학적으로 푼다. [문제 설정, §3](https://arxiv.org/pdf/2611.32846v2#page=2)

같은 주걱이 논문에서 두 실험에 등장한다. 하나는 실제 영상에 일부 label만 붙여 네트워크를 갱신하는 실험이다. 다른 하나는 일부러 CAD를 손상시킨 뒤 학습 영상을 만들 때 렌더링할 물체를 바꾸는 실험이다. 어느 쪽이 달라졌는지 알아야 두 결과를 해석할 수 있다.

### 한 번은 전체 영상에서, 한 번은 확대해서 찾는다

BOP 본 실험에서는 물체마다 DINOv3로 사전학습한 ConvNeXt-Small을 준비하고 물리 기반 렌더링 영상으로 25 epoch 학습한다. 기준점 64개를 정할 때는 먼저 물체 윤곽을 따라 8개를 놓는다. 모서리처럼 형상이 두드러진 곳을 고려하되 farthest-point sampling으로 점 사이를 벌리고, 여러 방향에서 거의 보이지 않는 점은 교체한다. 점마다 고유한 번호가 있어 서로 가까운 두 끝점을 뒤바꿔도 추정한 회전이 달라질 수 있다. [§4.1](https://arxiv.org/pdf/2611.32846v2#page=4) · [Keypoint 배치, §4.4](https://arxiv.org/pdf/2611.32846v2#page=8)

| 입력 | 네트워크 출력 | 학습 신호 |
| --- | --- | --- |
| 640 × 640 RGB 전체 영상 | 여러 해상도의 feature를 stride 4에서 합쳐 중심 heatmap, box 크기, 중심 offset, 전경 mask를 예측한다. | 중심에는 focal loss, 크기와 offset에는 절대 오차, mask에는 binary cross-entropy와 soft Dice를 쓴다. |
| 원래 영상에서 다시 잘라 낸 512 × 512 crop | 같은 backbone을 다시 통과시켜 64개 점마다 crop 내 픽셀 위치의 확률분포를 얻는다. | 각 투영점을 중심으로 정규화한 Gaussian과 예측 분포 사이의 spatial cross-entropy를 줄인다. Crop을 이동·확대·회전하면 target도 같이 바꾼다. |

두 번째 입력에서는 작은 손잡이도 더 많은 픽셀을 차지한다. 검출한 box의 중심이 조금 빗나갈 수 있어 학습할 때도 crop을 흔들어 준다. 각 loss는 유효한 label에 대해서만 정규화한다. 어떤 점의 label이 없다면 그 항의 기여는 0이고, 같은 영상의 box와 mask는 여전히 공통 feature를 바꾼다. 저자의 기본 학습 설정에서 backbone의 learning rate는 각 head의 10분의 1이다. [학습 목표, §3](https://arxiv.org/pdf/2611.32846v2#page=3) · [갱신 방식](https://arxiv.org/pdf/2611.32846v2#page=4)

{% assign paths = page.figures[1] %}
{% include paper-figure.html figure=paths lang="ko" %}

### Teacher가 예측한 점을 언제 학습에 쓸 수 있을까

렌더링으로 학습한 첫 모델이 teacher 역할을 맡는다. 실사 한 장에서는 confidence가 높은 box를 segmentation 모델에 넘겨 mask를 얻는다. 회전 방향을 대략적인 구간으로 나누는 classifier와 기하학적으로 구한 pose가 서로 일치하면 회전도 보조 target으로 쓸 수 있다. 그런데 대칭인 부품은 방향을 잘못 추정해도 다시 투영한 점이 예측 픽셀과 가까울 수 있다. 이 점들을 모두 정답으로 가르치면 다음 모델도 같은 실수를 반복한다.

**그래서 단일 시점 경로에서는 실사의 keypoint label을 비워 둔다.** BOP의 통제된 pseudo-label 실험은 실사에서 box와 mask만 한 번 생성해 썼다.

서로의 위치를 아는 카메라 두 대가 있으면 검사를 하나 더 할 수 있다. 두 카메라를 고정하고 양쪽에서 신뢰할 수 있는 관측점에 공통으로 맞는 pose를 구한다. 각 영상에서 재투영 오차가 충분히 작고 대응점 수가 충분한지 확인한다. 한쪽이라도 기준을 통과하지 못하면 그 결과로 점을 가르치지 않는다. 통과하면 같은 3D 점들을 두 카메라에 다시 투영한다. 이렇게 얻은 두 영상의 target은 하나의 물체 pose와 일치한다. 별도로 수행한 실사 정답 pose 기반 실험에서는 이 기하학적 추정 대신 제공된 annotation을 쓴다. [§3과 Fig. 2](https://arxiv.org/pdf/2611.32846v2#page=3) · [통제 실험, §4.1](https://arxiv.org/pdf/2611.32846v2#page=4)

각 adaptation 실험은 같은 합성 데이터 checkpoint와 새 optimizer에서 출발한다. 3 epoch 동안 매 batch에 합성 12장과 실사 4장을 넣어 정확한 합성 투영점이 매번 학습에 들어가게 한다. T-LESS에서는 합성 10장에 PrimeSense, Kinect, Canon 영상을 각각 2장씩 넣는다. 최종 checkpoint로 다음에 촬영한 영상에 label을 붙여 다시 학습할 수 있다. 새 사진에서 pose를 한 번 구할 때는 네트워크 가중치를 갱신할 필요가 없다.

### 픽셀 후보를 하나의 6D pose로 모으는 과정

추론에서는 어떤 물체가 있는지 미리 알려 주지 않는다. 물체별 모델이 각각 전체 영상을 훑고 confidence가 0.15를 넘는 검출을 최대 5개 남긴다. 검출마다 crop 변환을 역으로 적용해 예측 픽셀을 원래 영상에 돌려놓고, 번호가 같은 3D 기준점과 연결한다. Confidence와 RANSAC으로 맞지 않는 대응을 걸러 낸다. Perspective-n-Point(PnP)는 카메라 보정값과 렌즈 왜곡을 고려해 재투영 오차의 제곱합이 작아지는 회전과 이동을 구한다. [§3](https://arxiv.org/pdf/2611.32846v2#page=2) · [Test 조건](https://arxiv.org/pdf/2611.32846v2#page=5)

{% assign fit = page.figures[2] %}
{% include paper-figure.html figure=fit lang="ko" %}

Figure 3의 상자에는 모서리마다 그럴듯한 후보가 여러 개 있다. 후보 C에서 출발해 모든 모서리를 투영하고, 각 점에 해당하는 heatmap의 그 위치에서 log probability를 bilinear interpolation으로 읽는다. 이 값들에 음수를 붙여 합한 목적함수가 작아지도록 물체 전체를 움직인다. 한 모서리가 두 번째 peak에 가더라도 나머지 일곱 점이 더 그럴듯한 위치에 놓이면 그 pose가 유리하다.

**목적함수가 개선되고 어느 카메라에서 보더라도 모든 점의 깊이가 양수일 때만 새 pose를 채택한다.** 나머지는 초기 pose를 유지한다. 그림에서는 여덟 모서리로 보정 원리를 보여 주고 BOP 본 실험에서는 64개 점을 쓴다. [Heatmap refinement, Fig. 3](https://arxiv.org/pdf/2611.32846v2#page=4)

여러 시점으로 추론할 때는 기준 카메라와 중심이 가장 가까운 세 카메라를 추가한다. 같은 물체의 검출 쌍에서 시점별 재투영 오차 중앙값 중 가장 큰 값이 6픽셀 이하여야 서로 연결한다. 기준 영상의 PnP 결과에서 출발해 Huber loss로 이상점의 영향을 줄이면서 하나의 pose를 맞춘다. Heatmap 보정을 켜면 연결된 시점들의 점수를 더한다. 여기서 다른 시점은 지금 내놓을 예측을 제약한다. 학습할 때 다른 시점을 활용해 label을 만들었다면 나중에는 카메라 한 대로도 그 모델을 쓸 수 있다. [Multi-view inference, §4.1](https://arxiv.org/pdf/2611.32846v2#page=5)

## 검증 결과

### 같은 주걱에서 따로 읽어야 할 두 비교

HANDAL 27번 주걱의 validation 대상은 423프레임이다. 자체 검출을 쓴 합성 데이터 모델의 average recall(AR)은 76.44다. 정적 촬영 영상에서 채택한 pseudo-label 644개로 추가 학습하면 78.37이다. 정답이 있는 예시 256개를 썼을 때 box와 mask만 주면 81.03, 투영한 keypoint까지 주면 82.07이다. 마지막 1.04점 차이는 예시 수를 맞춘 두 supervised 조건에서 나온다. 78.37에서 82.07로 가는 비교에서는 label의 출처와 개수도 바뀐다. 마지막 모델에 평가 때 정답 box를 주면 83.83이다. 표 위의 사진은 오차가 작았던 프레임을 골라 보여 준다. [부록 A](https://arxiv.org/pdf/2611.32846v2#page=13) · [Table 16](https://arxiv.org/pdf/2611.32846v2#page=15)

이제 손잡이 한쪽을 잘라 보자. 별도의 CAD 실험은 물체와 손상 조건마다 BlenderProc 렌더링 12,500장으로 출발한다. 대조군에서는 절반을 실제 HANDAL 배경 위에 손상된 CAD를 합성한 영상으로 교체한다. 실험군에서는 같은 절반에 물체를 미리 촬영한 영상으로 NuRec이 복원한 형상을 넣는다.

**합성 영상마다 물체의 pose와 배경을 고정하고 전경에 넣을 물체 모델만 바꾼다.** Seed 42, 43, 44로 학습한 모델을 각각 자체 검출로 평가했다. 이 주걱의 AR 증가량은 손잡이를 자른 조건에서 10.1점, texture를 지운 조건에서 33.4점이다. [§4.5](https://arxiv.org/pdf/2611.32846v2#page=8) · [부록 B](https://arxiv.org/pdf/2611.32846v2#page=29) · [Fig. 10의 27번](https://arxiv.org/pdf/2611.32846v2#page=30)

{% assign gain = page.figures[3] %}
{% include paper-figure.html figure=gain lang="ko" %}

19종 전체의 평균 증가량 추정치는 형상 손실에서 16.3점(95% 신뢰구간 10.8–21.9), texture 손실에서 23.6점(13.4–33.8)이다. 후자의 경우 20번 물체는 88.8점, 39번 물체는 2.1점 올랐다. 같은 실사 배경을 썼으므로 복원 모델로 바꾼 효과를 읽을 수 있다. 측정한 값은 pose 추정이 얼마나 나아졌는지다. 복원한 손잡이 끝이 실제 위치와 몇 mm 차이 나는지는 이 실험으로 알 수 없다.

### 추가 학습보다 시점을 늘리는 편이 유리했던 경우

BOP의 MSSD는 대칭이라 구분할 수 없는 pose들을 고려한 뒤 3D 표면의 점 중 가장 크게 어긋난 거리를 본다. MSPD는 같은 방식으로 영상에 투영한 점의 최대 오차를 구하고 영상 폭 640픽셀 기준으로 환산한다. 앞의 validation AR은 두 오차 기준의 recall을 평균한다. 공식 **6D detection AP**는 각 기준으로 구한 average precision을 평균하므로 물체를 빠뜨리거나 잘못된 검출에 높은 점수를 줘도 손해를 본다. 모두 저장된 영상으로 평가한 결과다. [평가 지표, §4.1](https://arxiv.org/pdf/2611.32846v2#page=4)

| BOP test · 모델 수 / 영상 수 | 단일 RGB, base → adapted | Adapted + heatmap, 1시점 → 4시점 | 출처 |
| --- | --- | --- | --- |
| HANDAL · 40 / 1,684 | 76.1 → 80.5 | 81.4 → 미보고 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| HOPEv2 · 28 / 457 | 63.0 → 62.3 | 62.2 → 71.2 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| HOT3D · 33 / 5,140 | 55.2 → 63.5 | 65.3 → 65.5 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |
| T-LESS · 30 / 1,000 | 74.7 → 81.4 | 82.8 → 87.7 | [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) |

HOPEv2에서는 단일 시점으로 평가할 때 adaptation 후 오히려 0.7점 떨어진다. RGB 최고점 71.7은 **base** 모델에 4시점과 heatmap 보정을 적용한 결과다. 논문은 depth 보정의 예로 62.9 → 75.8을 든다. 두 값 사이에는 시점 수의 차이도 있다.

**Base 모델과 4시점, heatmap 보정을 고정하고 기준 영상에 정렬한 depth를 추가하면 AP는 71.7에서 75.8로 4.1점 오른다.** 같은 보정을 켠 1시점끼리 비교하면 62.9 → 74.6이다. T-LESS의 adapted 모델에 4시점과 heatmap 보정을 쓰면 depth 유무에 관계없이 소수점 첫째 자리에서 87.7이다. [RGB, Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) · [Depth 보정, Table 2](https://arxiv.org/pdf/2611.32846v2#page=6)

{% assign scenes = page.figures[4] %}
{% include paper-figure.html figure=scenes lang="ko" %}

검출 방식도 결과를 바꾼다. HANDAL에서 같은 물리 기반 렌더링으로 학습한 HccePose(BF)는 CNOS/FastSAM 검출을 쓰면 33.2 AP, DOPER box와 box jitter를 쓰면 55.1이다. 후자는 pose를 못 구했거나 오차가 큰 경우 box를 조금씩 바꿔 다시 푼다. DOPER base는 76.1이지만 backbone, crop 해상도, 대응점 표현도 달라진다. 변수의 수를 줄인 keypoint 개수 실험은 ConvNeXt-Tiny로 물체 네 종만 평가했다. 중심에서 시작하는 farthest-point sampling의 MSPD AR은 64개에서 77.66, 128개에서 77.39다. 본 실험의 64개 배치는 같은 평가에서 77.01이다. [Table 1](https://arxiv.org/pdf/2611.32846v2#page=5) · [Table 5](https://arxiv.org/pdf/2611.32846v2#page=8) · [부록 C–D](https://arxiv.org/pdf/2611.32846v2#page=30)

### 28.6 ms 안에 들어가는 연산

T-LESS 모델 하나의 시간을 잴 때는 여섯 장면에서 가져온 24장을 GB300 GPU 메모리에 미리 올린다. 준비 실행 후 각 영상을 네 번씩 처리한 평균이 단일 시점에서 28.6 ms, 약 35 Hz다. Heatmap 보정을 포함하면 40.9 ms다. 4시점에서는 각각 170.5와 188.6 ms가 걸린다. Table 1은 디코딩한 영상이 호스트 메모리에 있는 상태에서 전송 시간과 모든 물체 모델의 실행을 포함한다. T-LESS base 모델의 단일 시점은 장당 0.85초, adapted 모델의 4시점과 heatmap 보정은 3.40초다. 앞에서 본 87.7 AP에 대응하는 RGB 실행 시간은 3.40초다. [Fig. 5](https://arxiv.org/pdf/2611.32846v2#page=6) · [부록 E](https://arxiv.org/pdf/2611.32846v2#page=31)

### 조명이 바뀌었을 때와 새 시퀀스가 들어왔을 때

SPEED+ 위성 모형 실험에서는 75개 점을 쓴다. Lightbox 6,740장과 Sunlamp 2,791장의 pose label을 가리고 adaptation한 뒤 바로 그 영상으로 채점한다. 회전 오차를 라디안으로 구하고 이동 오차를 실제 거리로 나눠 더한다. Lightbox에서는 렌더링 1만 장을 추가하면서 0.2013에서 0.12273으로 줄고, 실사로 추가 학습한 7세대에서 0.04720이 된다. Sunlamp에서는 0.2018 → 0.10342 → 0.05775로 바뀌며 6세대가 0.05673으로 조금 더 좋다. 이미 관측한 영상 묶음에 얼마나 잘 적응했는지 보여 주는 설정이다. [Table 3](https://arxiv.org/pdf/2611.32846v2#page=7)

SHIRT에서는 7세대 모델을 고정하고 각 2,371프레임인 두 시퀀스를 평가한다. 접근 시퀀스의 평균 회전 오차는 프레임마다 따로 풀면 2.351°, PnP 결과에 시간 순서대로 unscented Kalman filter를 적용하면 0.749°다. 이후 프레임까지 이용하는 offline smoothing은 0.547°에 이른다. 지금 명령을 내려야 하는 제어기라면 앞선 관측만으로 계산한 필터 결과를 참고할 수 있다. [공개 저장소](https://github.com/NVlabs/DOPER)에서 필터와 학습 코드를 제공하며 학습을 마친 DOPER checkpoint는 포함하지 않는다. [Table 4](https://arxiv.org/pdf/2611.32846v2#page=7)

## 추가 분석

필자라면 학습에 쓸 수 있는 영상 label과 실행에 쓸 수 있는 pose 후보의 채택 기준을 따로 기록하겠다. 대칭 부품에서 재투영 오차가 작은 pose는 보정을 시작하기에 유용하면서도, 잘못된 점을 그럴듯한 정답으로 보이게 만들 수 있다.

**한계(저자).** 복원 경로는 아직 pose annotation에 의존하고, 다룰 물체가 늘면 개별 학습과 보정 비용도 커진다. [§5](https://arxiv.org/pdf/2611.32846v2#page=8)

**확인 제안.** 카메라 경로와 배경을 고정한 채 촬영 시점의 정답 pose를 검사를 통과한 multi-view 추정치로 바꾸고, validation AR과 실제 손잡이 끝의 위치 오차를 함께 측정해 볼 수 있다.

### 관련 논문

- [DexGS는 움직이는 머그잔을 FoundationPose로 추적하고](/paper/p/2612.18062/) 정렬한 mesh에서 점을 뽑아 grasp policy에 준다. 손을 뻗는 방향을 제때 바꿀 수 있어야 하는 사례다.
- [Dataset as Policy는 stereo 영상의 점들에 뚜껑 형상을 맞추고](/paper/p/2612.14378/) 손끝 힘으로 실제 접촉을 확인한다. 투영한 윤곽이 그럴듯해도 두 번째 검사에서 손을 놓은 위치의 오차가 드러날 수 있다.
