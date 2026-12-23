---
layout: paper-brief
nav_exclude: true
section: paper
title: "Touch-AoE: Joint Tactile and Geometric Modeling of Egocentric Hand Manipulation"
description: "Touch-AoE predicts touch from four RGB frames. On SharpaDex, 32 hours of human video labeled by FeelFormer cut active-site MAE from 0.2147 to 0.1313."
paper_id: "arxiv:2612.37032"
permalink: /paper/p/2612.37032/
comment_id: "paper-2612.37032"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Yifan Yang", "Yanlin Jin", "Bowen Yang", "Yunliang Wang", "Zishuo Li", "Zhaowen Zhou", "Changtao Miao", "Zhao Zhang", "Qun Zhang", "Yingtian Xu", "Bo Zhang", "Zhe Li", "Kai Zhu"]
affiliations: ["Ant Digital Technologies, Ant Group", "Institute of Automation, Chinese Academy of Sciences", "CHINGMU Vision Technology", "Tachin Technology"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37032v1
aliases: ["Touch-AoE", "FeelFormer", "FeelFormer-Base", "Ego Hand Interface", "Surface Interaction Field", "Touch-AoE GT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37032v1
  - label: Project and results
    url: https://ant-research.github.io/Touch-AoE/
  - label: Inference code
    url: https://github.com/ant-research/Touch-AoE
  - label: FeelFormer-Base weights
    url: https://huggingface.co/datasets/inclusionAI/Touch-AoE/tree/main/weights
  - label: Benchmarks and pseudo-labels
    url: https://huggingface.co/datasets/inclusionAI/Touch-AoE
  - label: ModelScope
    url: https://www.modelscope.cn/datasets/inclusionAI/Touch-AoE
summary: "FeelFormer estimates where each hand touches an object and how strongly the glove would respond, using four frames of first-person video. Pretraining on those estimates lowered tactile prediction error on three robot datasets, with the best result at 32 hours for SharpaDex and 8 hours for the other two."
summary_ko: "FeelFormer는 1인칭 영상 네 장에서 양손이 물체에 닿은 위치와 그곳에서 장갑 센서가 보일 상대적인 반응을 추정한다. 이 추정값으로 pretraining하자 로봇 데이터 세 종류에서 촉각 예측 오차가 줄었고, 오차가 가장 작았던 영상 분량은 SharpaDex에서 32시간, 나머지 두 곳에서 8시간이었다."
paper_format: method
paper_tags: [domain.robotics, domain.computer-vision, topic.tactile-sensing, topic.3d-perception, topic.representation-learning, topic.robot-learning, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.model, contribution.method, contribution.dataset, contribution.benchmark, artifact.training-recipe, artifact.dataset-release, artifact.evaluation-protocol]
featured_tags: [topic.tactile-sensing, cameraview.egocentric, topic.3d-perception, objective.contrastive-learning, datasetname.sharpadex]
conditions:
  - label: "FeelFormer · four frames and intrinsics to both hands at the newest frame · V-JEPA 2.1 ViT-B/16"
    source: "§§III–IV.B, Fig. 3A, Eqs. 1–4 and the official inference code"
    tags: [methodrole.proposed-method, role.state-estimator, lineage.vision-encoder, family.vision-encoder, backbone.transformer, backbone.mlp, mechanism.regression, taskgen.state-estimation, frame.camera-frame, learning.supervised-learning, trainstage.fine-tuning, dataunit.video-clip]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.training-and-inference]
      - [modality.touch, granularity.whole-hand, origin.estimated]
  - label: "Training · eight geometry sources and five sources of glove readings, including TouchScale"
    source: "§IV.A–B, Fig. 4A, Appendix A.A, Table III and Fig. 15B"
    tags: [resourcerole.training-source, traincoverage.multi-domain-training, datasetname.touchscale, datasource.human-video, datasource.real-world-data, annotation.contact-label, annotation.object-pose, dataquality.missingness, alignment.time-synchronized, learning.supervised-learning]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.training-only]
      - [modality.touch, origin.measured, use.training-target, stage.training-only]
      - [signal.contact-binary, origin.derived, use.training-target, stage.training-only]
  - label: "Hand2Glove and Glove2Hand · preserve measurements across MiniMax H3 edits and contrast the same region across contact states"
    source: "§IV.C, Eqs. 5–6, Appendix C and Figs. 14–16"
    tags: [methodrole.proposed-method, objective.contrastive-learning, learning.supervised-learning, transfer.domain-adaptation, alignment.paired, annotation.contact-label, dataunit.video-clip, collectionmethod.synthetic-generation, datasource.synthetic-data, datasource.human-video, dataquality.label-quality]
  - label: "Touch-AoE GT geometry · 239 recordings with stereo RGB, object scans and CHINGMU motion capture"
    source: "§IV.A, Appendix A.B.1 and Figs. 4, 10–12"
    tags: [resourcerole.introduced, resourcerole.evaluation-source, collectionmethod.motion-capture, collectionmethod.instrumented-rig, embodiment.wearable, datasource.real-world-data, datasource.human-video, annotation.object-pose, annotation.contact-label, alignment.time-synchronized, dataquality.calibration, heldfrom.evaluation-only-split, protocol.offline-evaluation, task.grasping]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.measured, stage.data-collection]
      - [signal.contact-binary, origin.derived, use.reference-measurement, stage.offline-assessment]
  - label: "Touch-AoE GT tactile · 406 recordings with TachinGlove Pro-E or Snap, fingers and palms, 252 observed vertices per hand"
    source: "Appendix A.B.2, Figs. 4, 10 and 13"
    tags: [resourcerole.introduced, resourcerole.evaluation-source, embodiment.wearable, collectionmethod.instrumented-rig, datasource.real-world-data, datasource.human-video, dataquality.coverage, dataquality.calibration, dataunit.frame, annotation.contact-label, alignment.time-synchronized, heldfrom.evaluation-only-split, protocol.offline-evaluation, task.grasping]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.measured, stage.data-collection]
      - [modality.imu, origin.measured, stage.data-collection]
      - [modality.touch, site.palm, granularity.per-taxel, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "FeelFormer-Full · offline geometry and tactile prediction on in-domain splits, held-out OakInk2 and OpenTouch, and independent Touch-AoE GT"
    source: "§V.A–B, Tables I and IV, Figs. 5–6"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-domain-evaluation, split.subject-split, metric.pose-error, metric.rmse, taskgen.state-estimation]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.offline-assessment]
      - [modality.touch, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Pose and interaction baselines · WiLoR, HaWoR, SIF-R50 and TactoHand on supported test splits"
    source: "Tables I.A–B and IV.A–B, Appendix B.C"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, frame.camera-frame, metric.pose-error, taskgen.state-estimation]
  - label: "Touch baselines · EgoTac, TouchAnything, TouchAnything v2, TouchAnnotator and TactoHand on supported test splits"
    source: "Tables I.C and IV.C–D, Appendix B.C"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, metric.rmse, taskgen.state-estimation]
    sensors:
      - [modality.touch, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Naive, Edit, Calb and Full · real HumanTouch gloves and edited Glove2Hand clips · separate dual-view contrast control"
    source: "Tables II, V.D and VII, Fig. 7 and Appendix B.D"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, robust.visual-shift, evalenv.offline-replay, protocol.offline-evaluation, datasetname.touchscale, datasource.human-video, exposure.held-out, metric.pose-error, metric.rmse, objective.contrastive-learning]
  - label: "FeelFormer Annotations · estimated fields on 2,000 hours of external first-person video, with qualitative failure cases"
    source: "§V.B–C, Figs. 8 and 17, Appendix D"
    tags: [resourcerole.introduced, datasource.human-video, annotation.pseudo-label, dataunit.video-clip, scenario.in-the-wild, protocol.qualitative-demo, probe.error-analysis, auditoutcome.failure-mode]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.inference-only]
      - [modality.touch, origin.estimated, use.training-target]
  - label: "Transfer control · robot demonstrations only, 1,000 updates per dataset, evaluated on held-out recordings"
    source: "§V.C and Fig. 9A, 0 h"
    tags: [methodrole.baseline, datasource.robot-demonstrations, trainstage.fine-tuning, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, eef.dexterous-hand, taskgen.forecasting, probe.matched-baseline]
  - label: "SharpaDex · Sharpa Wave fingertip response and 3D joints on 620 episodes from 31 held-out tasks"
    source: "§V.C, Fig. 9 and project transfer.csv"
    tags: [methodrole.proposed-method, datasetname.sharpadex, eef.dexterous-hand, eefmodel.sharpa-wave, transfer.cross-embodiment-transfer, trainstage.pretraining, trainstage.fine-tuning, datasource.robot-demonstrations, dataunit.episode, exposure.held-out, split.task-split, evalcoverage.multi-task-evaluation, evalenv.offline-replay, protocol.offline-evaluation, dataquality.transfer-evaluation, dataquality.data-scaling, taskgen.forecasting, metric.pose-error]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Xp-Teleop · Inspire RH56DFX finger and palm arrays, wrist and fingertip positions on 106 segments"
    source: "§V.C, Fig. 9 and project transfer.csv"
    tags: [methodrole.proposed-method, eef.dexterous-hand, transfer.cross-embodiment-transfer, trainstage.pretraining, trainstage.fine-tuning, datasource.robot-demonstrations, exposure.held-out, evalenv.offline-replay, protocol.offline-evaluation, dataquality.transfer-evaluation, dataquality.data-scaling, taskgen.forecasting, metric.pose-error]
    sensors:
      - [modality.touch, site.palm, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "MedTac · Inspire FTP finger and palm arrays on 168 episodes held out in contiguous blocks"
    source: "§V.C, Fig. 9 and project transfer.csv"
    tags: [methodrole.proposed-method, eef.dexterous-hand, transfer.cross-embodiment-transfer, trainstage.pretraining, trainstage.fine-tuning, datasource.robot-demonstrations, dataunit.episode, exposure.held-out, split.temporal-split, evalenv.offline-replay, protocol.offline-evaluation, dataquality.transfer-evaluation, dataquality.data-scaling, taskgen.forecasting]
    sensors:
      - [modality.touch, site.palm, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "FeelFormer-Base inference, benchmark data, 1 h and 100 h pseudo-label editions"
    source: "Official GitHub README and inclusionAI/Touch-AoE dataset card and weights directory, 2026-12-23"
    tags: [release.open-code, release.open-weights, release.open-data, release.demo-video, access.public-download]
figures:
  - image: /paper/p/2612.37032/images/fig3-feelformer.png
    alt:
      en: "FeelFormer shares temporal attention between two decoders. Two branches on the right show how edits become paired training views."
      ko: "두 decoder가 temporal attention을 공유하는 FeelFormer와 오른쪽의 양방향 영상 편집 및 학습 과정."
    caption:
      en: "A traces the path used at inference. In B the glove can appear or disappear while the target stays fixed. In C compare the same hand region across views and follow the dashed line to the stopped gradient."
      ko: "Inference 때는 A의 경로를 따른다. B에서는 같은 target을 두고 장갑을 더하거나 지운다. C에서는 두 영상의 같은 손 영역을 비교하며 점선 경로에서 gradient를 차단한다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.37032v1#page=3
  - image: /paper/p/2612.37032/images/fig13-bottle.png
    alt:
      en: "Glove and head IMU traces aligned by taps above a bottle grasp and the two sensor channels that contribute to a circled hand vertex."
      ko: "두드린 시점에 맞춘 장갑과 머리 IMU 파형, 병을 쥔 장면, 손 표면에 표시한 한 점에 기여하는 두 채널."
    caption:
      en: "The filled dots in B select readings in time. The width of each line then sets its contribution in space. The two gray shades on the right distinguish a measured zero from a missing observation."
      ko: "B에서 속이 찬 점은 시간상 해당 frame에 속하는 측정값이다. 두 선의 굵기는 각 채널이 한 점에 기여하는 비율이다. 오른쪽 회색 두 가지는 측정한 0과 관측하지 못한 곳을 구별한다."
    locator: Fig. 13
    source: https://arxiv.org/pdf/2612.37032v1#page=13
  - image: /paper/p/2612.37032/images/fig16-repairs.png
    alt:
      en: "Paired clips and three HumanTouch editing errors involving a plate, a rack and two bowls, with repairs at the same timestamps."
      ko: "영상 쌍과 HumanTouch의 접시, 거치대, 그릇 두 개 장면에서 같은 시점의 편집 오류와 수정 결과를 나란히 놓은 그림."
    caption:
      en: "Follow the two bowls across the bottom row. The first edit changes which fingers hold the rims. Only the corrected view can plausibly inherit the original glove signals."
      ko: "맨 아래 줄의 그릇 두 개를 보자. 처음 편집한 영상에서는 가장자리를 잡는 손가락이 바뀐다. 오른쪽처럼 파지가 복원되어야 원본 장갑 신호를 같은 동작의 label로 쓸 근거가 생긴다."
    locator: Fig. 16
    source: https://arxiv.org/pdf/2612.37032v1#page=17
  - image: /paper/p/2612.37032/images/fig7-appearance.png
    alt:
      en: "HumanTouch poses through real gloves above right-hand TouchScale response maps at two times after digital glove removal."
      ko: "실제로 장갑을 낀 HumanTouch의 손 자세와 영상에서 장갑을 지운 TouchScale 오른손의 두 시점별 response map."
    caption:
      en: "In B compare the thumb and index finger with the measured reference at n and n + 27. Green marks response above 0.1, warm colors encode intensity and gray marks gaps in the reference."
      ko: "B의 n과 n + 27에서 엄지와 검지를 실측값과 대조해 보자. 초록색은 0.1을 넘는 반응, 난색은 반응 크기, 실측 손의 회색은 관측하지 못한 부위다."
    locator: Fig. 7
    source: https://arxiv.org/pdf/2612.37032v1#page=7
  - image: /paper/p/2612.37032/images/fig9-transfer.png
    alt:
      en: "Four plots of position and tactile errors against video hours, followed by robot hand predictions with and without human video pretraining."
      ko: "사람 영상 분량별 위치와 촉각 오차 그래프 네 개 및 영상 pretraining 유무에 따른 로봇 손 예측 결과."
    caption:
      en: "The five equally spaced marks represent unequal amounts of video. From 8 to 32 hours the SharpaDex error falls while the other two tactile curves turn upward. The Xp-Teleop inset shows a localized response that robot-only training misses."
      ko: "가로축 눈금의 간격은 같아도 늘어난 시간은 다르다. 8시간에서 32시간으로 늘리면 SharpaDex 촉각 오차는 줄고 다른 두 곡선은 올라간다. Xp-Teleop 확대창에서는 로봇 데이터만 썼을 때 놓친 국소 반응이 보인다."
    locator: Fig. 9
    source: https://arxiv.org/pdf/2612.37032v1#page=8
---

## At a Glance

- **Problem.** Fingers can tighten around a bottle with barely a change in pose. A glove can record the change, but it hides the bare hand that a vision model will often see.
- **Contribution.** FeelFormer takes four consecutive RGB frames and camera intrinsics and estimates pose, the gap to the object, contact and relative tactile response for both hands at the latest frame.
- **Novelty.** The authors add gloves to videos with measured geometry and remove them from videos with measured touch. Each edit keeps the source labels. A contrastive loss compares the same hand region across appearances.
- **Evidence.** On 10,000 frames edited to show bare hands, overlap in the timing of regional activity rose from 16.16% to 25.20%. Pretraining on the model’s estimates also reduced prediction error on three robot datasets.
- **Limitation.** The response has no force unit. The robot tests score forecasts on recorded demonstrations and leave the effect on grasp success open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where does a reading of 0.195 come from?

A person has wrapped a gloved hand around a bottle. Look at the circled point on the hand in Figure 13B. The glove measures nearby locations. To assign a value to that exact point on a 3D hand model, the authors need to align the readings with the video and combine them according to sensor position. [Appendix A.B.2](https://arxiv.org/pdf/2612.37032v1#page=12)

This grasp belongs to the tactile half of Touch-AoE GT, an independent test set excluded from training and model selection. Its 406 recordings span 12.19 hours with TachinGlove Pro-E or Snap gloves. Another 239 recordings cover 11.81 hours of geometry. In those, 16 optical cameras track markers on the hands, objects and head rig. Registering a scanned object to its markers lets the authors label points within 10 mm of the surface as geometric contact. Tightening a grip can leave that label unchanged. The two systems record different interactions, so there is no precise bare-hand geometry for the same bottle grasp. [Fig. 4](https://arxiv.org/pdf/2612.37032v1#page=4) · [Appendix A.B](https://arxiv.org/pdf/2612.37032v1#page=11)

{% assign bottle = page.figures[1] %}
{% include paper-figure.html figure=bottle lang="en" %}

1. **Find the frame.** When the glove and camera use separate clocks, the wearer taps the head rig before and after handling the object. Matching the onsets in the glove and head inertial sensor gives a time offset and a clock rate correction per recording. Leaving out each of 759 taps in turn gave a median timing residual of 5.09 ms. This checks the two sensor clocks. Camera exposure timing remains a separate uncertainty.
2. **Find the point.** Each calibrated glove sample goes to the nearest left-camera frame within 1/60 second. Each channel is averaged over the frame and mapped to a triangle on MANO, a hand model with a fixed arrangement of surface points called vertices. At frame 3119, channels 774 and 775 average 1.400 and 0.561. Their positions along the edge from vertex 598 to 626 give normalized weights of 0.668 and 0.332. The weighted sum is 0.668 × 1.400 + 0.332 × 0.561 ≈ 1.121.
3. **Make two targets.** A positive value gives a contact label of one. Dividing by 5.75037527, the common scale from the 99.5th percentile across all 406 recordings, and clipping to the unit interval gives a relative response of 0.195. This is a measured reference for one vertex. The authors give no model prediction for that individual point. A measured zero still counts in the score. A vertex outside the 252 observed vertices per hand contributes nothing. [Worked bottle example](https://arxiv.org/pdf/2612.37032v1#page=13) · [Metric definitions](https://arxiv.org/pdf/2612.37032v1#page=14)

Is that enough to count the whole region as active? The evaluator divides each hand into 16 regions. Vertices with response above 0.1 must account for **more than 20% of a region’s observed weight** for that region to count as active. The circled point clears the first threshold. To decide the second, the evaluator needs the weights and readings around it. Regional cIoU divides the number of frames when both maps are active by the number when either is active. Response vIoU retains intensity. At each time, take the smaller and the larger of the measured and predicted regional means, each weighted by observation. Divide the sum of the smaller values by the sum of the larger ones. Both skip empty unions and average over supported regions and recording groups. [Eq. 7](https://arxiv.org/pdf/2612.37032v1#page=4)

### What the model gets to see

To score frame 3119, FeelFormer would take rectified left-camera frames 3116 through 3119 and the corresponding intrinsics. A glove signal enters only on the reference side. The Ego Hand Interface (EHI) gives each prediction a place on the same moving hand. [Fig. 3 and Eqs. 1–4](https://arxiv.org/pdf/2612.37032v1#page=3)

| Stage | What happens in one window |
| --- | --- |
| Encode the image and camera | Fine-tune V-JEPA 2.1 ViT-B/16 on four 512 × 288 RGB images. A small network embeds each 3 × 3 camera matrix and adds calibration features to patch features before shared temporal attention. Resizing changes the intrinsics with the image to preserve the ray through a pixel. |
| Locate each hand | The geometry decoder estimates pose, shape and translation. MANO returns 21 joints and 778 vertices per hand in camera coordinates, in metres. |
| Locate the nearest surface | Each of 21 anchors per hand is a weighted sum of three mesh vertices. During training the closest point on the tracked object supplies its endpoint target. At inference the decoder predicts the endpoint from video. Subtract the predicted anchor to get the surface interaction field (SIF) vector. Its length gives the gap and it points toward the estimated surface. |
| Read the hand surface | The second decoder lets vertex queries attend to features for the joints. Separate heads output contact probability and nonnegative relative response, each a 2 × 778 array. Scoring uses a mask for the area the reference device covers. |

The released code advances by one decoded frame and retains up to three predecessors. At the start of a clip it fills missing positions with copies of the current image and masks those positions. A separate flag marks missing calibration. The predictor returns the newest frame, so each target is scored once. The release applies a sigmoid to contact logits and a softplus to intensity. The unit interval above describes the normalized target. [Inference loop](https://github.com/ant-research/Touch-AoE/blob/main/touch_aoe/infer.py) · [Model implementation](https://github.com/ant-research/Touch-AoE/blob/main/touch_aoe/model.py)

### Learning from an incomplete set of labels

Training alternates updates from eight geometry sources and five tactile sources, with up to 128 primary windows per update. All valid frames can contribute. The native loss averages errors over valid elements of each field before weighting and adding the terms. Geometry supplies vertices, joints, anchors, endpoints, SIF and contact. The tactile branch reads predicted response through the footprint of the source glove and compares it with normalized sensor measurements, alongside contact supervision. Table III lists 14 public datasets, with OakInk2 and OpenTouch reserved for tests. Figure 4 counts 15 sources because it also includes TachinGlove EMF for training. [Appendix A.A and Table III](https://arxiv.org/pdf/2612.37032v1#page=11) · [Fig. 15B](https://arxiv.org/pdf/2612.37032v1#page=17)

Seeing a glove can tell the model which labels will be available. Hand2Glove breaks that association by using a hand mask and a reference image to add a glove to a geometry recording. Glove2Hand asks the H3 video editor to remove the glove while preserving the grasp. Edits retain the timing, calibration, observed regions and data split of the original. All four frame pairs must align, and mean absolute RGB drift must stay at or below 40/255. A local mistake can survive this global check. In the two-bowl example the edited fingers lose their grip on the rims. Reviewers first removed protruding hardware, then removed the glove and inspected the grasp again. They accepted 30 of 35 previously flagged intervals after repair and excluded five. This was a targeted audit. [Fig. 16](https://arxiv.org/pdf/2612.37032v1#page=17) · [Appendix C.B](https://arxiv.org/pdf/2612.37032v1#page=18)

{% assign repairs = page.figures[2] %}
{% include paper-figure.html figure=repairs lang="en" %}

For eligible windows, the primary view has a 25% chance of being edited. Separately, a random quarter of a batch gets a second view. An edit pairs with its original. An original pairs with a color augmentation. Both share spatial transforms. The primary view gets the full native loss. The auxiliary view provides contact supervision plus wrist position and wrist-relative joints for geometry, or active and near-zero responses for touch. [Section IV.C](https://arxiv.org/pdf/2612.37032v1#page=4)

For contrastive learning the final frame needs at least four observed vertices and 20% coverage in a region. Four or more active vertices covering at least 25% of those observed define contact. Zero active vertices define absence. Ambiguous cases drop out. A positive example matches the region and state in the paired view or another recording from a different source. Negatives come from other recordings of the same region in the opposite state. Training increases similarity to the positives relative to the negatives. The second view supplies keys with gradients stopped for this loss at temperature 0.15. The total loss adds 0.05 times the geometric equivariance loss and 0.10 times the auxiliary loss to the native loss. The weight on the contrastive term rises to 0.05 over 1,000 updates. Equivariance asks the predictions to move consistently when the image and calibration change together. [Eqs. 5–6](https://arxiv.org/pdf/2612.37032v1#page=4)

## Evidence

### How much of the gain comes from contrast?

For the real-glove test, HumanTouch supplies 100 frames from each of 100 held-out groups with real gloves and calibrated joints. Glove2Hand supplies 10,000 edited frames from 141 parent clips. Of those frames, 8,682 come from [TouchScale’s synchronized video and pressure gloves](/paper/p/2610.10288/). The evaluator still uses the original glove readings. The test therefore measures recovery of a gloved interaction after a visual edit. A person grasping the same object barehanded might apply a different load. [Appendix B.D](https://arxiv.org/pdf/2612.37032v1#page=14)

| Training recipe at 308,256 updates | HumanTouch aligned joint error ↓ | HumanTouch wrist error ↓ | Glove2Hand regional cIoU ↑ |
| --- | ---: | ---: | ---: |
| Naive · originals | 20.93 mm | 74.19 mm | 16.16% |
| Edit · add edited videos | 17.50 mm | 79.18 mm | 22.82% |
| Calb · add calibrated augmentation | 18.49 mm | 81.27 mm | 23.68% |
| Full · add dual views and contrast | 18.91 mm | 89.10 mm | 25.20% |

Regional cIoU rises by 9.04 percentage points across all three changes. Adding edited videos alone raises it by 6.66 points over Naive. Joint error after Procrustes alignment is lowest with Edit. That alignment removes a global displacement that still matters when reaching for an object. Full improves aligned joint error by 2.02 mm over Naive while putting the wrist 14.91 mm farther from the reference on average. All four score 100% of eligible hands. [Table II](https://arxiv.org/pdf/2612.37032v1#page=5) · [Table V.D](https://arxiv.org/pdf/2612.37032v1#page=16)

Table VII holds dual-view supervision fixed. Adding regional contrast raises edited-hand cIoU from 24.38% to 25.35%, a gain of 0.97 percentage points. In that separate comparison, gloved wrist error falls from 94.82 to 80.38 mm while aligned joint error rises from 18.11 to 18.32 mm. Only this second comparison isolates contrast from the effect of seeing a second view. [Table VII](https://arxiv.org/pdf/2612.37032v1#page=18)

{% assign appearance = page.figures[3] %}
{% include paper-figure.html figure=appearance lang="en" %}

At frame n in Figure 7B, TouchAnything shows no active region. At n + 27 it produces a weak response. Full picks up the thumb and index finger in both frames. The independent test is harder to summarize with one score. On Touch-AoE GT, Full raises response vIoU from 11.17% to 12.57%, ahead of TactoHand at 10.34%, yet contact average precision falls from 30.93% to 28.63% relative to Naive. Table I also measures overlap between vertices with a positive measured response and those with predicted response above 0.001. Its 11.43% for Full uses a different unit of comparison from regional cIoU. [Tables I and II](https://arxiv.org/pdf/2612.37032v1#page=5) · [Fig. 7](https://arxiv.org/pdf/2612.37032v1#page=7)

### Does predicted human touch help a robot forecaster?

FeelFormer labeled roughly 500 hours each of EgoDex, Open-AoE, HumanCOIN L1 and NVIDIA Human-1M. These 2,000 hours contain model estimates. In a packing clip the wrist and SIF drift away from the visible hand even as the palm map looks plausible. As of December 23, 2026, the dataset card lists 1-hour and 100-hour editions and marks the 2,000-hour edition TBD. The weights folder lists the FeelFormer-Base predictor (model.pt) and its configuration (config.json). [Fig. 17](https://arxiv.org/pdf/2612.37032v1#page=19) · [Dataset card](https://huggingface.co/datasets/inclusionAI/Touch-AoE#feelformer-pseudo-labels) · [Weights](https://huggingface.co/datasets/inclusionAI/Touch-AoE/tree/main/weights)

Separate V-JEPA 2.1 ViT-B/16 models saw different amounts of this video before 1,000 updates on the same robot demonstrations per dataset. The 0-hour baseline went directly to robot training. Each row gives mean absolute error (MAE) at active sensor sites on held-out recordings. Normalization varies by dataset, so read across each row. Values are rounded from the [authors’ transfer data](https://ant-research.github.io/Touch-AoE/assets/results/media/transfer.csv) for [Figure 9A](https://arxiv.org/pdf/2612.37032v1#page=8).

| Recorded robot data and tactile reference | 0 h | 0.5 h | 2 h | 8 h | 32 h |
| --- | ---: | ---: | ---: | ---: | ---: |
| SharpaDex · Sharpa Wave optical fingertips · 620 episodes, 31 held-out tasks | 0.2147 | 0.1423 | 0.1382 | 0.1472 | **0.1313** |
| Xp-Teleop · Inspire RH56DFX finger and palm arrays · 106 segments | 0.5429 | 0.3662 | 0.3371 | **0.3325** | 0.3735 |
| MedTac · Inspire FTP finger and palm arrays · 168 episodes in contiguous blocks | 0.2279 | 0.2162 | 0.2117 | **0.2009** | 0.2041 |

{% assign transfer = page.figures[4] %}
{% include paper-figure.html figure=transfer lang="en" %}

Every video budget beats the robot-only baseline within each row. Adding the first 30 minutes also cuts SharpaDex joint error from 100.76 to 37.44 mm and Xp-Teleop wrist and fingertip error from 85.15 to 49.24 mm. Yet from 8 to 32 hours, Xp-Teleop position error inches down while tactile error rises. The public data list pretraining steps of 58,000 and 54,000 for those checkpoints. The robot update budget is fixed, but the effect of video duration alone remains uncertain. Section V.C does not specify the robot forecast horizon or report task completion. [Section V.C](https://arxiv.org/pdf/2612.37032v1#page=8) · [Project curves](https://ant-research.github.io/Touch-AoE/#scaling-curve)

## Further Analysis

For learning touch from video, the most reusable choice is to carry the sensor’s observation mask through every appearance edit so that a silent channel and an uncovered patch teach different lessons.

**Limitation (my reading).** Active-site MAE in [Figure 9](https://arxiv.org/pdf/2612.37032v1#page=8) leaves open how frequently the model predicts a response on an idle finger, an error that could matter when detecting first contact.

**Proposed check.** Hold video windows, pretraining steps and robot updates fixed, remove only the human response targets from one run, and compare both active-site MAE and false activations on measured inactive sites.

### Related Papers

- [MT-HOI uses human judgments over synchronized motion, glove and video streams to mark contact intervals.](/paper/p/2612.07365/)
- [TouchHub moves measured glove signals through a shared hand mesh into a robot’s sensor layout.](/paper/p/2612.07347/)
- [WiTac pretrains on SharpaDex and tests fingertip and wrist features in closed-loop robot tasks.](/paper/p/2611.21057/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 병을 쥔 손에 힘을 더 줘도 손가락 자세는 거의 그대로일 수 있다. 장갑 센서는 이 변화를 기록하지만, 영상 모델이 자주 접할 맨손은 장갑에 가린다.
- **기여.** FeelFormer는 연속된 RGB 영상 네 장과 카메라 내부 파라미터를 받아 마지막 시점의 양손 자세, 물체까지의 간격, 접촉 여부와 상대적인 촉각 반응을 추정한다.
- **Novelty.** 손과 물체의 기하를 측정한 영상에는 장갑을 씌우고 촉각을 측정한 영상에서는 장갑을 지운다. 원래의 label을 유지한 채 두 영상에서 같은 손 부위의 feature를 contrastive loss로 비교한다.
- **검증.** 맨손처럼 편집한 1만 frame에서 각 부위의 촉각 반응이 활성화된 시간의 일치도는 16.16%에서 25.20%로 올랐다. 모델 추정값으로 pretraining한 뒤 로봇 기록 세 종류에서도 촉각 예측 오차가 줄었다.
- **한계.** 상대 반응에는 힘의 단위가 없다. 로봇 실험은 녹화한 시연에서 예측을 채점했다. 물체를 잡는 데 더 자주 성공하는지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 병을 쥔 손에서 0.195는 어떻게 나왔을까?

장갑을 낀 사람이 병을 쥐었다. Figure 13B의 손 그림에서 동그라미로 표시한 점을 보자. 장갑 센서가 측정하는 곳은 이 점의 주변이다. 3D 손 모델의 정확히 그 점에 값을 붙이려면 영상과 측정 시점을 맞추고 센서 위치에 따라 측정값을 섞어야 한다. [Appendix A.B.2](https://arxiv.org/pdf/2612.37032v1#page=12)

이 장면은 학습과 모델 선택에서 모두 제외한 독립 평가 자료 Touch-AoE GT의 tactile track에 속한다. TachinGlove Pro-E와 Snap을 사용해 406건, 12.19시간을 기록했다. 별도로 수집한 geometry track은 239건, 11.81시간이다. 여기서는 광학 카메라 16대가 손과 물체, 머리 장비에 붙인 marker를 추적한다. 스캔한 물체와 marker의 위치를 맞추면 물체 표면에서 10 mm 이내인 손 표면의 점을 기하학적 접촉으로 표시할 수 있다. 손에 힘을 더 줘도 이 표시는 그대로일 수 있다. 두 방식으로 서로 다른 동작을 촬영했기 때문에 병을 쥔 바로 그 순간의 정밀한 맨손 기하는 확인할 수 없다. [Fig. 4](https://arxiv.org/pdf/2612.37032v1#page=4) · [Appendix A.B](https://arxiv.org/pdf/2612.37032v1#page=11)

{% assign bottle = page.figures[1] %}
{% include paper-figure.html figure=bottle lang="ko" %}

1. **시점을 맞춘다.** 장갑과 카메라가 서로 다른 시계를 쓰는 경우, 착용자는 물체를 조작하기 전후에 머리 장비를 두드린다. 장갑과 머리의 관성 센서인 IMU에서 충격이 시작된 시점을 짝지어 녹화마다 두 시계의 시차와 속도 차이를 보정한다. 총 759회 중 한 번씩을 제외하고 보정한 뒤 제외한 시점을 맞혀 보니 오차 중앙값이 5.09 ms였다. 이 값은 장갑과 IMU의 동기화를 검증한다. 카메라가 실제로 빛을 받기 시작한 시각에는 별도의 불확실성이 남는다.
2. **측정 위치를 맞춘다.** 보정한 장갑 표본마다 1/60초 이내에서 가장 가까운 왼쪽 카메라 frame을 찾아 채널별로 평균을 낸다. 그런 다음 표면의 점 배치가 일정한 손 모델 MANO의 삼각형 위에 센서 위치를 표시한다. 3119번 frame에서 774번과 775번 채널의 평균은 각각 1.400과 0.561이다. 598번에서 626번 vertex로 이어지는 변 위의 위치에 따라 두 채널의 가중치는 각각 0.668과 0.332가 된다. 두 값을 가중합하면 0.668 × 1.400 + 0.332 × 0.561 ≈ 1.121이다.
3. **두 가지 정답을 만든다.** 값이 양수이므로 contact label은 1이다. 촉각 기록 406건 전체의 99.5백분위수인 5.75037527로 나누고 0과 1 사이로 제한하면 상대 반응은 0.195가 된다. 이는 한 vertex의 실측 기준값이다. 논문은 이 점에 대한 모델의 예측값까지 제시하지는 않는다. 센서가 0으로 측정한 점은 채점에 포함한다. 손마다 실제로 관측한 vertex 252개를 벗어나는 점은 제외한다. [병을 쥔 사례의 계산](https://arxiv.org/pdf/2612.37032v1#page=13) · [평가 지표 정의](https://arxiv.org/pdf/2612.37032v1#page=14)

이 점의 반응이 0.195라면 주변 영역도 활성 상태일까? 영역별 평가에서는 한 손을 16곳으로 나눈 뒤, 반응이 0.1을 넘는 점들이 차지하는 가중치가 **그 영역에서 관측한 전체 가중치의 20%를 넘어야** 활성 상태로 본다. 표시한 점은 첫 기준을 통과했다. 두 번째 기준을 판단하려면 주변의 측정값과 가중치도 필요하다. Regional cIoU는 실측과 예측 중 한쪽이라도 활성인 frame 수로 양쪽이 모두 활성인 frame 수를 나눈다. Response vIoU는 강도까지 남긴다. 시점마다 같은 영역의 실측값과 예측값을 각각 관측 가중치로 평균한다. 두 평균 중 작은 값의 누적합을 큰 값의 누적합으로 나눈다. 두 지표 모두 분모가 0이면 제외하고 관측 가능한 영역과 녹화 그룹에 걸쳐 평균을 낸다. [Eq. 7](https://arxiv.org/pdf/2612.37032v1#page=4)

### 모델에는 어떤 정보가 들어갈까?

3119번 frame을 채점하려면 FeelFormer에는 왜곡을 보정한 왼쪽 카메라 영상 3116번부터 3119번까지와 각 영상의 카메라 내부 파라미터를 준다. 장갑 신호는 정답을 만들 때만 쓴다. 저자들이 Ego Hand Interface(EHI)라고 부르는 표현은 움직이는 손 표면 위에 네 종류의 예측을 함께 놓는다. [Fig. 3과 Eqs. 1–4](https://arxiv.org/pdf/2612.37032v1#page=3)

| 단계 | 네 장짜리 입력 구간 하나에서 하는 일 |
| --- | --- |
| 영상과 카메라 정보 인코딩 | 512 × 288 RGB 영상 네 장으로 V-JEPA 2.1 ViT-B/16을 fine-tuning한다. 작은 신경망이 3 × 3 카메라 행렬을 feature로 바꾼다. 이를 영상 patch feature에 더한 뒤 두 decoder가 공유하는 temporal attention을 거친다. 영상 크기를 바꿀 때 내부 파라미터도 함께 바꿔 같은 픽셀이 가리키는 방향을 보존한다. |
| 손 위치 추정 | Geometry decoder가 자세와 손 모양, 평행이동을 예측한다. MANO가 손마다 관절 21개와 vertex 778개의 위치를 카메라 좌표계에서 m 단위로 낸다. |
| 가장 가까운 물체 표면 추정 | 손마다 기준점인 anchor가 21개다. 각 anchor는 삼각형의 세 vertex를 가중합한 위치다. 학습할 때는 추적한 물체 표면에서 anchor에 가장 가까운 점을 끝점의 정답으로 쓴다. Inference 때는 영상에서 끝점을 예측하고 여기서 예측한 anchor 위치를 뺀다. 이 surface interaction field(SIF) 벡터의 길이가 물체와의 간격이고 방향은 표면이 어느 쪽에 있는지 알려준다. |
| 손 표면의 반응 추정 | 두 번째 decoder에서는 vertex별 query가 관절 feature에 attention을 적용한다. 별도의 head가 접촉 확률과 0 이상인 상대 반응을 각각 2 × 778 배열로 낸다. 채점에는 실측 장비가 관측한 범위를 나타내는 mask가 필요하다. |

공개 코드는 영상을 한 장씩 읽고 앞선 세 장까지 유지한다. 영상 시작 부분에서 부족한 자리는 현재 영상을 복사해 채운 뒤 mask로 구분한다. 카메라 보정값의 유무도 별도로 표시한다. 가장 최근 frame의 결과만 반환하므로 각 평가 시점은 한 번씩만 채점된다. 공개 구현은 contact logit을 sigmoid로 확률로 바꾸고 반응 크기에는 softplus를 적용한다. 앞에서 설명한 0에서 1까지의 범위는 정규화한 정답의 범위다. [Inference 코드](https://github.com/ant-research/Touch-AoE/blob/main/touch_aoe/infer.py) · [모델 구현](https://github.com/ant-research/Touch-AoE/blob/main/touch_aoe/model.py)

### 정답이 일부만 있는 영상으로 학습하는 방법

학습은 geometry 자료 8종과 tactile 자료 5종을 번갈아 사용하며 한 번의 업데이트에 주 입력 구간을 최대 128개 쓴다. 학습 때는 유효한 모든 frame이 기여한다. 기본 loss는 출력 종류별로 유효한 원소의 오차를 평균한 뒤 가중합한다. 기하 자료에는 vertex, 관절, anchor, 끝점, SIF와 접촉 여부가 있다. 촉각 자료에서는 장갑마다 센서가 덮는 범위에 맞춰 예측한 반응을 읽어 정규화한 측정치와 비교하고 접촉 여부도 학습한다. Table III의 공개 자료 14종 중 OakInk2와 OpenTouch는 평가에만 쓴다. Figure 4는 학습 원본으로 추가한 TachinGlove EMF까지 세어 15종을 표시한다. [Appendix A.A와 Table III](https://arxiv.org/pdf/2612.37032v1#page=11) · [Fig. 15B](https://arxiv.org/pdf/2612.37032v1#page=17)

이렇게 나누면 장갑만 보고도 어느 정답이 있는지 짐작할 수 있다. Hand2Glove는 맨손 영역을 지정하고 참고 장갑의 모양을 입혀 원래의 기하 정보를 유지한다. Glove2Hand는 H3 영상 편집 모델에 잡는 동작을 보존하면서 장갑을 지우도록 한다. 원본의 시점, 카메라 보정값, 관측 영역과 데이터 분할은 편집본에도 그대로 적용한다. 네 쌍 모두 같은 frame에 대응하고 RGB 차이의 절댓값 평균이 40/255 이하여야 한다. 그래도 작은 영역의 오류는 남을 수 있다. 그릇 두 개를 쥔 사례에서는 편집하면서 손가락이 그릇 가장자리를 놓쳤다. 연구진은 튀어나온 장치를 먼저 지우고 다음 단계에서 장갑을 없앤 뒤 파지를 다시 확인했다. 앞서 문제를 발견한 35개 구간 중 30개는 수정 후 채택하고 5개는 제외했다. 전체 편집본에서 임의로 뽑은 표본은 아니다. [Fig. 16](https://arxiv.org/pdf/2612.37032v1#page=17) · [Appendix C.B](https://arxiv.org/pdf/2612.37032v1#page=18)

{% assign repairs = page.figures[2] %}
{% include paper-figure.html figure=repairs lang="ko" %}

조건을 만족한 구간에서는 25% 확률로 편집본을 주 입력으로 쓴다. 이와 별개로 batch의 4분의 1을 무작위로 뽑아 두 번째 영상을 붙인다. 주 입력이 편집본이면 원본과, 원본이면 색을 바꾼 같은 영상과 짝을 이룬다. 두 영상의 공간 변환은 같다. 주 입력에는 기본 loss를 전부 적용한다. 보조 loss에는 접촉 여부와 함께 기하 자료라면 손목과 손목 기준 관절 위치를, 촉각 자료라면 활성 반응과 0에 가까운 반응을 사용한다. [Section IV.C](https://arxiv.org/pdf/2612.37032v1#page=4)

Contrastive learning에는 마지막 frame에서 vertex 4개 이상을 관측하고 관측 범위도 20% 이상인 영역을 쓴다. 이때 활성인 점이 4개 이상이면서 관측한 점의 25% 이상이면 접촉, 하나도 없으면 비접촉으로 보고 애매한 경우는 뺀다. 같은 부위와 상태가 짝 영상이나 다른 출처의 다른 녹화에서 나타나면 positive로 쓴다. 다른 녹화에서 같은 부위의 상태가 반대이면 negative다. Negative보다 positive의 feature가 더 가까워지도록 학습한다. 두 번째 영상에서 얻은 key에는 이 loss의 gradient를 흘리지 않고 temperature는 0.15로 둔다. 기본 loss에 기하 변환에 대한 equivariance loss의 0.05배와 보조 loss의 0.10배를 더한다. Contrastive loss의 가중치는 1,000회에 걸쳐 0.05까지 높인다. Equivariance는 영상과 카메라 정보를 함께 변환하면 예측도 그에 맞게 움직이도록 요구한다. [Eqs. 5–6](https://arxiv.org/pdf/2612.37032v1#page=4)

## 검증 결과

### 향상 폭 중 contrastive learning의 효과는 얼마일까?

손 자세 평가는 실제 장갑을 낀 HumanTouch의 녹화 그룹 100개에서 각각 100 frame을 뽑아 보정한 관절 위치와 비교했다. Glove2Hand는 원본 clip 141개에서 가져온 편집 영상 1만 frame을 쓴다. 이 가운데 8,682 frame은 [TouchScale에서 영상과 압력 장갑을 동기화한 기록](/paper/p/2610.10288/)이다. 채점에는 여전히 원래 장갑에서 얻은 측정값을 쓴다. 영상에서 장갑을 지운 뒤에도 착용 당시의 반응을 복원할 수 있는지를 보는 실험이다. 같은 물체를 실제로 맨손으로 쥐면 손에 걸리는 부하는 달라질 수 있다. [Appendix B.D](https://arxiv.org/pdf/2612.37032v1#page=14)

| 308,256회 학습한 조건 | HumanTouch 정렬 후 관절 오차 ↓ | HumanTouch 손목 오차 ↓ | Glove2Hand regional cIoU ↑ |
| --- | ---: | ---: | ---: |
| Naive · 원본 | 20.93 mm | 74.19 mm | 16.16% |
| Edit · 편집 영상 추가 | 17.50 mm | 79.18 mm | 22.82% |
| Calb · 카메라 보정을 반영한 증강 추가 | 18.49 mm | 81.27 mm | 23.68% |
| Full · 두 영상의 supervision과 contrast 추가 | 18.91 mm | 89.10 mm | 25.20% |

Regional cIoU가 9.04%p 오른 것은 세 가지 변경을 모두 적용했을 때다. 편집본만 추가한 Edit도 Naive보다 6.66%p 높다. Procrustes 정렬 후 관절 오차는 Edit에서 가장 작다. 이 정렬은 물체에 손을 뻗을 때 중요한 손 전체의 위치 차이를 제거한다. Full은 Naive보다 정렬 후 관절 오차를 2.02 mm 줄이지만, 손목 위치는 오히려 기준에서 평균 14.91 mm 더 멀어진다. 네 모델 모두 평가 가능한 손을 100% 채점했다. [Table II](https://arxiv.org/pdf/2612.37032v1#page=5) · [Table V.D](https://arxiv.org/pdf/2612.37032v1#page=16)

Table VII에서는 두 영상에 주는 supervision을 고정했다. 여기서 영역별 contrast를 추가하면 맨손으로 편집한 영상의 cIoU가 24.38%에서 25.35%로 0.97%p 오른다. 이 별도 비교에서 장갑을 낀 손의 손목 오차는 94.82 mm에서 80.38 mm로 줄지만 정렬 후 관절 오차는 18.11 mm에서 18.32 mm로 늘어난다. 두 번째 영상을 보여 준 효과와 contrast의 효과를 분리하는 비교는 이쪽이다. [Table VII](https://arxiv.org/pdf/2612.37032v1#page=18)

{% assign appearance = page.figures[3] %}
{% include paper-figure.html figure=appearance lang="ko" %}

Figure 7B의 n번 frame에서 TouchAnything은 활성 부위를 찾지 못하고 n + 27에서는 약한 반응을 낸다. Full은 두 시점에서 모두 엄지와 검지의 반응을 포착한다. 독립 평가에서는 지표에 따라 결론이 갈린다. Touch-AoE GT에서 Full의 response vIoU는 Naive의 11.17%에서 12.57%로 올라 TactoHand의 10.34%도 앞선다. 반면 접촉 여부를 얼마나 잘 구별하는지 보는 average precision은 Naive의 30.93%에서 28.63%로 낮아진다. Table I은 실측 반응이 0을 넘는 점들과 예측 반응이 0.001을 넘는 점들이 얼마나 겹치는지도 측정한다. Full의 이 점수 11.43%는 vertex 단위여서 영역별 시간 일치도인 regional cIoU와 직접 비교할 수 없다. [Tables I, II](https://arxiv.org/pdf/2612.37032v1#page=5) · [Fig. 7](https://arxiv.org/pdf/2612.37032v1#page=7)

### 사람의 촉각을 추정한 값으로 로봇의 촉각도 더 잘 예측할까?

FeelFormer는 EgoDex, Open-AoE, HumanCOIN L1, NVIDIA Human-1M에서 약 500시간씩 총 2,000시간의 영상에 추정값을 붙였다. 상자를 포장하는 사례에서는 손바닥 반응 그림이 그럴듯해도 손목과 SIF는 영상 속 손에서 벗어나 있다. 2026년 12월 23일 기준 데이터 카드에는 1시간판과 100시간판의 다운로드 안내가 있고 2,000시간판은 미정으로 표시된다. 공개된 weights 폴더에는 FeelFormer-Base 예측기(model.pt)와 설정 파일(config.json)이 들어 있다. [Fig. 17](https://arxiv.org/pdf/2612.37032v1#page=19) · [데이터 카드](https://huggingface.co/datasets/inclusionAI/Touch-AoE#feelformer-pseudo-labels) · [Weights](https://huggingface.co/datasets/inclusionAI/Touch-AoE/tree/main/weights)

각기 다른 분량의 영상으로 V-JEPA 2.1 ViT-B/16 모델을 따로 학습한 다음, 데이터셋별로 동일한 로봇 시연으로 1,000회씩 업데이트했다. 0시간은 바로 로봇 시연으로 학습한 조건이다. 아래 표는 따로 남겨 둔 로봇 기록에서 센서가 활성인 위치의 평균 절대 오차(MAE)다. 자료마다 정규화 방식이 달라 같은 행 안에서 비교해야 한다. 수치는 [Figure 9A](https://arxiv.org/pdf/2612.37032v1#page=8)에 해당하는 [저자의 공개 결과 파일](https://ant-research.github.io/Touch-AoE/assets/results/media/transfer.csv)에서 반올림했다.

| 로봇 기록과 촉각 측정 위치 | 0시간 | 0.5시간 | 2시간 | 8시간 | 32시간 |
| --- | ---: | ---: | ---: | ---: | ---: |
| SharpaDex · Sharpa Wave 손끝 광학 센서 · 학습에서 제외한 과제 31개, 620 episode | 0.2147 | 0.1423 | 0.1382 | 0.1472 | **0.1313** |
| Xp-Teleop · Inspire RH56DFX 손가락과 손바닥 배열 · 106구간 | 0.5429 | 0.3662 | 0.3371 | **0.3325** | 0.3735 |
| MedTac · Inspire FTP 손가락과 손바닥 배열 · 연속된 묶음으로 분리한 168 episode | 0.2279 | 0.2162 | 0.2117 | **0.2009** | 0.2041 |

{% assign transfer = page.figures[4] %}
{% include paper-figure.html figure=transfer lang="ko" %}

어느 행에서든 사람 영상을 사용한 네 조건 모두 로봇 시연만 썼을 때보다 오차가 작다. 처음 30분을 추가할 때 SharpaDex 관절 위치 오차도 100.76 mm에서 37.44 mm로, Xp-Teleop 손목과 손끝 오차도 85.15 mm에서 49.24 mm로 줄었다. 그런데 8시간에서 32시간으로 늘리면 Xp-Teleop의 위치 오차는 소폭 줄지만 촉각 오차는 증가한다. 공개 결과 파일에서 두 checkpoint의 pretraining step은 각각 58,000과 54,000이다. 로봇 학습 횟수는 같아도 영상 분량만의 효과를 분리하기는 어렵다. Section V.C에는 로봇의 촉각을 몇 시점 앞까지 예측했는지나 과제를 몇 번 완수했는지는 나오지 않는다. [Section V.C](https://arxiv.org/pdf/2612.37032v1#page=8) · [프로젝트의 비교 그래프](https://ant-research.github.io/Touch-AoE/#scaling-curve)

## 추가 분석

영상으로 촉각을 학습할 때 가져갈 만한 설계는 외관을 편집해도 원래 센서의 관측 mask를 유지해 반응이 0인 채널과 센서가 덮지 않는 곳을 구별하는 것이다.

**한계(필자의 판단).** 접촉 시작점을 찾으려면 손가락이 닿기 전의 오경보도 중요하다. [Figure 9](https://arxiv.org/pdf/2612.37032v1#page=8)의 active-site MAE로는 실측 반응이 없는 위치에서 오경보가 얼마나 잦은지 알 수 없다.

**확인 제안.** 영상 구간, pretraining 횟수, 로봇 학습 횟수를 고정하고 한 조건에서만 사람의 상대 반응 정답을 제외한 뒤, 활성 위치의 MAE와 실측 반응이 없는 위치의 오경보율을 함께 비교해 보자.

### 관련 논문

- [MT-HOI에서 사람이 동작, 장갑, 영상을 같은 시점에 놓고 접촉 구간을 판정하는 방법](/paper/p/2612.07365/)
- [TouchHub가 공통 손 mesh를 거쳐 장갑 실측 신호를 로봇 센서 배열로 옮기는 방법](/paper/p/2612.07347/)
- [WiTac이 SharpaDex로 pretraining한 손끝과 손목 영상 feature를 실물 폐루프 과제에서 평가한 결과](/paper/p/2611.21057/)
