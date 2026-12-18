---
layout: paper-brief
nav_exclude: true
section: paper
title: "AnyTouch 2: General Optical Tactile Representation Learning For Dynamic Tactile Perception"
description: "AnyTouch 2 learns force and deformation changes from four tactile frames. A robot using its frozen encoder moved a fragile chip intact in 17 of 20 trials."
paper_id: arxiv:2602.09617
permalink: /paper/p/2602.09617/
comment_id: paper-2602.09617
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-02-10
language: en
comments: true
authors: [Ruoxuan Feng, Yuxuan Zhou, Siyu Mei, Dongzhan Zhou, Pengwei Wang, Shaowei Cui, Bin Fang, Guocai Yao, Di Hu]
affiliations:
  - Gaoling School of Artificial Intelligence, Renmin University of China
  - Beijing Key Laboratory of Research on Large Models and Intelligent Governance
  - Beijing Academy of Artificial Intelligence
  - Beijing Jiaotong University
  - Shanghai Artificial Intelligence Laboratory
  - Institute of Automation, Chinese Academy of Sciences
  - Beijing University of Posts and Telecommunications
  - State Key Laboratory of Multimedia Information Processing, Peking University
venue: ICLR 2026
paper_version: v1
paper_url: https://arxiv.org/abs/2602.09617v1
aliases: [AnyTouch2, AnyTouch 2, ToucHD]
resource_links:
  - label: ICLR proceedings
    url: https://proceedings.iclr.cc/paper_files/paper/2026/hash/073c8584ef86bee26fe9d639ec648e28-Abstract-Conference.html
  - label: Project
    url: https://gewu-lab.github.io/AnyTouch2/
  - label: Code
    url: https://github.com/GeWu-Lab/AnyTouch2
  - label: ToucHD data
    url: https://huggingface.co/collections/BAAI/touchd
  - label: Weights (access request)
    url: https://huggingface.co/xxuan01/AnyTouch2-Model
summary: "AnyTouch 2 learns from four optical tactile frames by reconstructing deformation and predicting both contact force and its change. On the authors’ real chip-transfer task, a Diffusion Policy with the frozen encoder moved the chip intact in 17/20 trials, compared with 14/20 for a Sparsh MAE trained on the same data."
summary_ko: "AnyTouch 2는 optical tactile frame 네 장에서 변형을 복원하고 contact force와 그 변화량을 예측하도록 학습한다. 저자의 실물 칩 옮기기에서 encoder를 고정한 Diffusion Policy는 20회 중 17회 칩을 온전히 옮겼고, 같은 데이터로 학습한 Sparsh MAE는 14회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.tactile-sensing, topic.representation-learning, topic.contact-rich-manipulation, contribution.model, contribution.method, contribution.dataset, artifact.encoder, artifact.dataset-release, artifact.training-recipe, modelscope.foundation-model, family.tactile-encoder, goal.generalization, release.open-code, release.demo-video]
featured_tags: [family.tactile-encoder, taskgen.force-estimation, objective.reconstruction, metric.real-robot-success-rate, artifact.dataset-release]
conditions:
  - label: "ToucHD Sim · IMPM simulation of 1,043 objects across five optical sensors · directional slides and rotations with known action labels"
    source: "Section 3, Fig. 1 and Appendix B.1"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.simulation-data, collectionmethod.synthetic-generation, dataunit.frame, annotation.action-label, alignment.cross-sensor]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, stage.data-collection]
  - label: "ToucHD Mani · handheld tactile FastUMI recordings · 584,842 frames over 46 real manipulation tasks, with paired interaction video"
    source: "Section 3 and Appendix B.2"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.real-world-data, datasource.human-demonstrations, dataunit.frame, dataunit.trajectory, alignment.paired, modality.rgb, dataquality.downstream-utility]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.measured, stage.data-collection]
  - label: "ToucHD Force · fixed optical sensors, 71 indenters on a UFACTORY xArm 6, and wrist force reference · 722,436 paired samples"
    source: "Section 3 and Appendix B.3, Figs. 7–10"
    tags: [resourcerole.introduced, resourcerole.training-source, evalenv.physical-test-rig, collectionmethod.instrumented-rig, collectionmethod.scripted-collection, datasource.real-world-data, dataunit.frame, alignment.paired, annotation.force-label]
    sensors:
      - [site.fixture, modality.touch, sensor.optical-tactile, sensormodel.digit, signal.tactile-rgb, origin.measured, stage.data-collection]
      - [site.fixture, modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.measured, stage.data-collection]
      - [site.wrist, modality.force-torque, signal.3d-force, signal.normal-force, signal.shear-force, origin.measured, use.reference-measurement, use.training-target, stage.data-collection]
  - label: "AnyTouch 2 pretraining · OpenCLIP-Base, four frames, tube masking, object and action matching, force and delta-force prediction"
    source: "Sections 4.1–4.4, Eqs. 1–7 and Appendix E"
    tags: [methodrole.proposed-method, trainstage.pretraining, backbone.transformer, objective.reconstruction, objective.contrastive-learning, mechanism.regression, taskgen.force-estimation, learning.self-supervised-learning, learning.supervised-learning, traincoverage.multi-domain-training, dataunit.video-clip, modality.rgb, modality.language]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb]
  - label: "Offline · Object Bench material recognition and Sparsh Bench slip, pose and force evaluation · AnyTouch 1 and Sparsh MAE comparisons"
    source: "Section 5.2, Table 1 and Appendices D–E"
    tags: [resourcerole.evaluation-source, protocol.offline-evaluation, taskgen.classification, taskgen.representation-probing, taskgen.force-estimation, metric.rmse]
  - label: "Offline · ToucHD Bench · frozen attentive probe on DIGIT or GelSight Mini · 10 indenters held out of pretraining, seven for probe fitting and three for testing"
    source: "Table 1 and Appendices D–E"
    tags: [methodrole.proposed-method, resourcerole.evaluation-source, protocol.offline-evaluation, taskgen.force-estimation, taskgen.representation-probing, adapt.frozen-backbone, metric.rmse, split.object-split, unseen.unseen-object, heldfrom.pretraining-holdout]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.digit, signal.tactile-rgb, stage.offline-assessment]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, stage.offline-assessment]
  - label: "Policy head · U-Net Diffusion Policy trained on demonstrations, frozen ResNet-50 and tactile encoders, 30 learned pooling queries"
    source: "Section 5.3 and Appendix F"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.frozen-backbone, backbone.u-net, mechanism.diffusion, fusion.cross-attention, fusion.concatenation, learning.imitation-learning, datasource.robot-demonstrations, cameraview.external-camera, modality.rgb, execution.action-chunking, execution.receding-horizon]
  - label: "Real · AGILEX PiPER with DIGIT fingertips · tactile grasping, whiteboard wiping, USB insertion · 20 trials per condition"
    source: "Figs. 3–4 and Appendix F"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, task.grasping, task.wiping, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [site.fingertip, modality.touch, sensor.optical-tactile, sensormodel.digit, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real · AGILEX PiPER with GelSight Mini fingertips · tactile grasping, whiteboard wiping, USB insertion · 20 trials per condition"
    source: "Figs. 3–4 and Appendix F"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, task.grasping, task.wiping, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [site.fingertip, modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real · xArm 6 with GelSight Mini fingertips · intact chip transfer · frozen AnyTouch 2 vs Sparsh MAE retrained with ToucHD, 17/20 vs 14/20"
    source: "Fig. 4 and Appendix F"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, task.pick-and-place, object.fragile-object, object.occlusion, protocol.closed-loop-rollout, metric.success-rate, adapt.frozen-backbone]
    sensors:
      - [site.fingertip, modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real · USB insertion · policy trained on one sensor type, evaluated on the other · AnyTouch 2 and T3 frozen"
    source: "Appendix K, Table 15"
    tags: [evalenv.real-robot, protocol.closed-loop-rollout, task.insertion, metric.success-rate, adapt.frozen-backbone, unseen.unseen-sensor-model, heldfrom.fine-tuning-holdout, dataquality.transfer-evaluation]
  - label: "Ablations · remove force supervision or remove shear labels · offline force RMSE and robot chip-transfer success"
    source: "Tables 2, 9 and 10"
    tags: [methodrole.ablation, probe.controlled-ablation, taskgen.force-estimation, annotation.force-label]
  - label: "Authors’ release · encoder checkpoint and ToucHD Force data require an access request"
    source: "Project page, GitHub README and the linked Hugging Face cards"
    tags: [release.open-weights, release.open-data, release.evaluation-code, access.gated-access]
figures:
  - image: /paper/p/2602.09617/images/anytouch2-training-objectives.png
    alt:
      en: "AnyTouch 2 training diagram with reconstruction, action and object matching, and force and delta-force decoders."
      ko: "AnyTouch 2 encoder에 연결된 reconstruction decoder, action·object matching head, force·delta-force decoder."
    caption:
      en: "Follow the same tactile clip through the three panels. The upper decoders recover appearance and change from the first frame. The lower panels ask which interactions match and how much force changed since the previous frame."
      ko: "같은 tactile clip이 세 가지 target을 만드는 과정을 따라간다. 위 decoder는 각 frame과 첫 frame 대비 변형을 복원한다. 아래에서는 같은 object·action을 찾고, 직전 frame 이후 force가 얼마나 달라졌는지 예측한다."
    locator: "Fig. 2"
    source: https://arxiv.org/html/2602.09617v1#S4.F2
  - image: /paper/p/2602.09617/images/touchd-data-pyramid.png
    alt:
      en: "Five tiers of tactile data alongside the simulation, manipulation and force subsets collected for ToucHD."
      ko: "촉각 데이터의 다섯 tier와 ToucHD가 새로 수집한 simulation, manipulation, force subset."
    caption:
      en: "Read upward from a stationary press to an interaction with a force reference. The right column shows where each label comes from, including the indenter rig that measures forces during sliding."
      ko: "아래의 정적인 누르기부터 위의 force reference를 갖춘 접촉까지 읽는다. 오른쪽에는 각 label의 출처가 있다. 맨 위 장치는 indenter를 밀면서 힘을 계측한다."
    locator: "Fig. 1"
    source: https://arxiv.org/html/2602.09617v1#S1.F1
  - image: /paper/p/2602.09617/images/anytouch2-robot-success.png
    alt:
      en: "Four real-task success-rate panels comparing seven optical tactile encoders on DIGIT and GelSight Mini, with chip transfer tested on Mini only."
      ko: "실물 task 네 가지에서 optical tactile encoder 일곱 개의 success rate를 비교한다. 칩 옮기기는 GelSight Mini에서 평가했다."
    caption:
      en: "Compare bars within each task and sensor because the vertical scales change across panels. Dark blue is the MAE trained with ToucHD and orange is AnyTouch 2. On Chip Moving their success rates are 70% and 85%."
      ko: "패널마다 세로축 범위가 달라 같은 task·sensor 안에서 막대를 비교한다. 진한 파랑은 ToucHD로 학습한 MAE, 주황은 AnyTouch 2다. Chip Moving에서 각각 70%, 85%다."
    locator: "Fig. 4"
    source: https://arxiv.org/html/2602.09617v1#S5.F4
---

## At a Glance

- **Problem.** A single optical tactile image can identify a material while leaving the direction of sliding or the onset of a force increase ambiguous.
- **Contribution.** ToucHD supplies labeled contact sequences from simulation, manipulation and a force-measurement rig. AnyTouch 2 turns a short history from an optical sensor into features a probe or a robot policy can read.
- **Novelty.** Two time references supervise the encoder. Image differences use the first frame of the clip, while force increments use the previous frame. Matching clips by action adds supervision for the direction of motion.
- **Evidence.** On a real xArm 6 with GelSight Mini fingertips, a frozen AnyTouch 2 encoder helped a Diffusion Policy move a fragile chip intact in 17/20 trials. A Sparsh MAE trained on the same data succeeded in 14/20, a 15-percentage-point difference. [Fig. 4](https://arxiv.org/html/2602.09617v1#S5.F4)
- **Limitation.** The force labels come from indenters moving over mounted sensors. Swapping the fingertip sensor type at test time still reduced USB insertion success to 15% in both transfer directions. [Appendix B.3](https://arxiv.org/pdf/2602.09617v1#page=20) · [Table 15](https://arxiv.org/html/2602.09617v1#S17.T15)

{% assign overview_figure = page.figures[0] %}
{% include paper-figure.html figure=overview_figure lang="en" %}

## Mechanism

When a gripper touches a fragile chip, the camera inside the soft fingertip images the gel as it deforms. An outside camera can still see the bottle, but the grasp partly hides the chip. To decide how far to close the gripper, the policy needs to distinguish the first trace of contact from a growing load. The force supervision for learning that distinction comes from a different apparatus. [Section 3](https://arxiv.org/html/2602.09617v1#S3) · [Chip Moving setup](https://arxiv.org/pdf/2602.09617v1#page=25)

1. **Collect examples with distinct targets.** ToucHD includes 1,118,896 simulated contact frames from five optical sensor models on 1,043 objects, 584,842 real manipulation frames from 46 handheld FastUMI tasks, and 722,436 touch–force pairs. For the last subset, an xArm 6 moves 71 indenters over five fixed optical sensors. A wrist-mounted six-axis instrument supplies three force components, two shear and one normal, as the indenter presses and slides. These measurements supervise the encoder during pretraining. [Fig. 1 and Section 3](https://arxiv.org/html/2602.09617v1#S1.F1) · [Force collection](https://arxiv.org/pdf/2602.09617v1#page=20)
2. **Encode four frames.** Subtract the sensor’s unloaded background. At 30 Hz the four observations are at offsets −6, −4, −2 and 0 frames. GelSight Mini runs at about 18 Hz, so its clip uses four consecutive frames. The OpenCLIP-Base encoder takes spatiotemporal patches and sensor tokens. The released example resizes to 224 × 224 and returns 398 tokens of width 768 before projection, or 512 after projection. The 398 are one class token, five sensor tokens and two sets of 196 patch tokens. [Appendix E](https://arxiv.org/pdf/2602.09617v1#page=24) · [Authors’ feature-extraction example](https://github.com/GeWu-Lab/AnyTouch2/blob/82c5677d9cf0176d97a1fe04745f63cd02dd6f54/scripts/quick_start.py)
3. **Train the shared features.** Mask 75% of the spatiotemporal input. Two decoders minimize squared error on masked patches, one for the RGB frames and one for each later frame minus the first. At the semantic level, contrastive alignment uses paired images or text, and binary matching heads score *same object across sensors* and *same atomic action*, including four slide directions. On force-labeled clips, two heads minimize absolute error for the three-axis force at each of the last three frames and its change since the preceding frame. A sample contributes to the losses for which it has labels. Across 40 epochs, reconstruction starts first, matching and force losses enter at epoch 20, and image/text alignment at epoch 30. Their weights ramp to 0.02, 0.1 and 1.0, respectively. [Sections 4.1–4.4](https://arxiv.org/html/2602.09617v1#S4) · [Appendix E](https://arxiv.org/pdf/2602.09617v1#page=24)
4. **Move the chip.** For the downstream policy, freeze the tactile encoder and the ImageNet ResNet-50 that reads the third-person camera. A trainable cross-attention pooler with 30 queries condenses the tactile tokens. Flatten the pooled tokens, concatenate the visual features, and train a U-Net Diffusion Policy on the demonstrations (50 per task, eight held out). At deployment the xArm 6 starts clear of the chip. At each inference it reads RGB and fingertip history, predicts eight actions, executes the first two and then reads fresh observations. Appendix F reports 3 Hz action prediction and leaves the action coordinate convention unspecified. The trial succeeds when the chip reaches the other bottle intact. The robot consumes the learned features throughout the transfer, while the force-measurement rig belongs to pretraining. [Appendix F](https://arxiv.org/pdf/2602.09617v1#page=25)

{% assign setup_figure = page.figures[1] %}
{% include paper-figure.html figure=setup_figure lang="en" %}

## Evidence

| Setting and task | Comparison and result |
| --- | --- |
| Offline · ToucHD Bench · 3D force on DIGIT / GelSight Mini | Ten indenter shapes were held out of pretraining. The attentive probe trains on seven and is tested on three. Force RMSE in mN falls from **1714.84 / 2467.42** for the data-matched Sparsh MAE to **894.32 / 1051.03** for AnyTouch 2. Removing force prediction from AnyTouch 2 raises it to **1646.95 / 2008.38**. [Table 1](https://arxiv.org/html/2602.09617v1#S5.T1) · [Table 2](https://arxiv.org/html/2602.09617v1#S5.T2) |
| Offline · Object Bench material classification and Sparsh Bench slip detection | On GelSight in Touch and Go, AnyTouch 1 scores **80.82%** accuracy and AnyTouch 2 **76.97%**. On the DIGIT slip task in Sparsh Bench, their F1 scores are **40.60** and **86.66**. The performance gain depends on which attribute is decoded. [Table 1](https://arxiv.org/html/2602.09617v1#S5.T1) |
| Real robot · PiPER · grasping, whiteboard wiping, USB insertion | With DIGIT then GelSight Mini, AnyTouch 2 succeeds in **15/20 and 16/20** grasps, **17/20 and 16/20** wipes, and **6/20 and 5/20** USB insertions in the main comparison. The gripper starts the insertion holding the connector and must extract it from one socket and seat it in another. [Fig. 4](https://arxiv.org/html/2602.09617v1#S5.F4) · [Task criteria](https://arxiv.org/pdf/2602.09617v1#page=25) |
| Real robot · xArm 6 · GelSight Mini chip transfer | The main comparison gives **17/20** for AnyTouch 2 and **14/20** for the data-matched MAE. The separate force-data ablation reports **80%** for the full model, **75%** with shear labels removed and **70%** with the entire force subset removed. These are the full-model values for their respective comparisons. [Fig. 4](https://arxiv.org/html/2602.09617v1#S5.F4) · [Table 10](https://arxiv.org/html/2602.09617v1#S16.T10) |

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="en" %}

[SeeingTouch](/paper/p/2612.06044/) tests this encoder on a different robot. There, AnyTouch2 is a rank-8 LoRA baseline for a flow-matching policy. The chip-transfer result above uses a frozen encoder and a Diffusion Policy. [SeeingTouch experimental setup](https://arxiv.org/html/2612.06044v1#S4)

## Further Analysis

Predicting both force and its increment gives the same tactile history a target for *how heavily* the finger is loaded and *how quickly* that load changes. The data-matched MAE comparison and the force-loss ablation help decide whether those extra targets are worth collecting. [Tables 1–2](https://arxiv.org/html/2602.09617v1#S5.T1)

**Limitation (authors).** The force rig covers prescribed indenter motions and the encoder covers optical tactile sensors. On USB insertion, holding the policy fixed and changing the sensor reduced success from 35% to 15% when trained on DIGIT and from 30% to 15% when trained on Mini. [Table 15](https://arxiv.org/html/2602.09617v1#S17.T15) · [Authors’ limitations](https://arxiv.org/pdf/2602.09617v1#page=36)

**Proposed check.** On matched initial chip poses, compare the full encoder with a shear-label ablation and record both peak force and intact transfers, to test whether better shear supervision changes how the gripper loads the chip.

### Related Papers

- [How Explicit Contact Fields align sensors in physical coordinates](/paper/p/2612.09141/)
- [Why GelSlim uses two exposures to estimate depth](/paper/p/2610.31334/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Optical tactile image 한 장으로 재질을 알아볼 수 있어도, 물체가 어느 방향으로 밀리는지 또는 접촉 하중이 막 증가하기 시작했는지는 모호할 수 있다.
- **기여.** ToucHD는 simulation, 실물 조작, force 계측 장치에서 label이 있는 접촉 시퀀스를 수집한다. AnyTouch 2는 optical sensor의 짧은 이력을 probe나 robot policy가 읽을 수 있는 feature로 바꾼다.
- **핵심 설계.** 두 가지 시간 기준을 쓴다. Image difference는 clip의 첫 frame을 기준으로, force increment는 직전 frame을 기준으로 계산한다. 여기에 같은 action을 찾는 matching을 더해 운동 방향에도 supervision을 준다.
- **검증.** GelSight Mini를 손끝에 단 실물 xArm 6에서, AnyTouch 2를 고정한 Diffusion Policy는 칩을 깨뜨리지 않고 17/20회 옮겼다. 같은 데이터로 학습한 Sparsh MAE는 14/20회로, 차이는 15%p다. [그림 4](https://arxiv.org/html/2602.09617v1#S5.F4)
- **한계.** Force label은 고정된 센서 위로 indenter를 움직여 얻었다. USB 삽입에서 시험 때 손끝 센서 기종을 바꾸면 어느 방향으로 교체해도 success rate는 15%였다. [부록 B.3](https://arxiv.org/pdf/2602.09617v1#page=20) · [표 15](https://arxiv.org/html/2602.09617v1#S17.T15)

{% assign overview_figure = page.figures[0] %}
{% include paper-figure.html figure=overview_figure lang="ko" %}

## 작동 원리

그리퍼가 얇은 칩에 닿으면 손끝 내부의 카메라는 눌린 gel의 변형을 찍는다. 외부 카메라에는 병이 보이지만, 칩을 집는 순간에는 그리퍼가 접촉 부위를 일부 가린다. Policy가 손가락을 얼마나 더 닫을지 결정하려면 막 닿은 상태와 이미 하중이 커지는 상태를 구별해야 한다. 이 차이를 가르치는 force supervision은 별도의 계측 장치에서 얻는다. [3절](https://arxiv.org/html/2602.09617v1#S3) · [Chip Moving 설정](https://arxiv.org/pdf/2602.09617v1#page=25)

1. **서로 다른 target을 수집한다.** ToucHD는 optical sensor 모델 다섯 종이 물체 1,043개와 접촉한 simulation 1,118,896 frame, 손으로 FastUMI를 조작한 실물 46개 task의 584,842 frame, touch–force pair 722,436개를 담는다. 마지막 subset에서는 xArm 6가 71종의 indenter를 고정된 optical sensor 다섯 종 위로 누르고 민다. 손목의 6축 계측기가 전단 두 축과 법선 한 축의 힘을 기록한다. 이 세 성분이 encoder의 pretraining target이다. [그림 1과 3절](https://arxiv.org/html/2602.09617v1#S1.F1) · [힘 수집 장치](https://arxiv.org/pdf/2602.09617v1#page=20)
2. **네 frame을 인코딩한다.** 먼저 각 frame에서 하중이 없을 때의 배경을 뺀다. 30 Hz 센서에서는 현재 시점 기준 −6, −4, −2, 0번째 frame을 쓰고, 약 18 Hz인 GelSight Mini에서는 연속 네 장을 쓴다. OpenCLIP-Base encoder에는 시공간 patch와 sensor token이 들어간다. 저자의 공개 예제는 영상을 224 × 224로 맞추고, projection 전에는 폭 768, 후에는 폭 512인 398개 token을 반환한다. Class token 1개, sensor token 5개, 두 시간 구간의 patch token 각 196개다. [부록 E](https://arxiv.org/pdf/2602.09617v1#page=24) · [저자 feature 추출 코드](https://github.com/GeWu-Lab/AnyTouch2/blob/82c5677d9cf0176d97a1fe04745f63cd02dd6f54/scripts/quick_start.py)
3. **공유 feature를 학습한다.** 시공간 입력의 75%를 masking한다. 두 decoder가 가려진 patch에서 각각 원래 RGB frame과 첫 frame 대비 차이를 복원하도록 제곱 오차를 최소화한다. Semantic supervision에는 짝지은 이미지·텍스트와의 contrastive alignment, 서로 다른 센서가 만진 *같은 물체*와 네 방향 sliding 등을 포함한 *같은 atomic action*을 가려내는 binary matching이 있다. Force label이 있는 clip에서는 두 head가 뒤 세 frame의 3축 힘과 각각의 직전 frame 대비 변화량을 예측해 절대 오차를 줄인다. 각 표본은 label이 있는 loss에만 기여한다. 전체 40 epoch 중 reconstruction을 먼저 시작하고, epoch 20에 matching과 force, epoch 30에 이미지·텍스트 alignment를 추가한다. 세 loss의 최종 가중치는 순서대로 0.02, 0.1, 1.0이다. [4.1–4.4절](https://arxiv.org/html/2602.09617v1#S4) · [부록 E](https://arxiv.org/pdf/2602.09617v1#page=24)
4. **칩을 다른 병으로 옮긴다.** Downstream policy에서는 tactile encoder와 외부 카메라용 ImageNet ResNet-50을 고정한다. 학습 가능한 query 30개가 cross-attention으로 tactile token을 압축한다. 압축한 token을 펼쳐 visual feature와 이어 붙인 뒤, task당 시연 50개 중 8개를 검증으로 빼고 U-Net Diffusion Policy를 학습한다. 실물 xArm 6는 칩에서 떨어진 위치에서 시작한다. Inference마다 RGB와 손끝 이력으로 action 8개를 예측하고, 앞 2개를 실행한 다음 새 observation을 읽는다. 부록 F에 보고된 action 예측 주파수는 3 Hz이며, 관절 또는 Cartesian 좌표 중 어떤 규약을 썼는지는 명시되지 않았다. 칩이 깨지지 않은 채 다른 병 위에 놓이면 성공이다. 옮기는 동안 policy는 학습한 feature를 계속 읽으며, 손목 힘 계측은 pretraining 데이터 수집에 쓰인다. [부록 F](https://arxiv.org/pdf/2602.09617v1#page=25)

{% assign setup_figure = page.figures[1] %}
{% include paper-figure.html figure=setup_figure lang="ko" %}

## 검증 결과

| 환경과 task | 비교 조건과 결과 |
| --- | --- |
| Offline · ToucHD Bench · DIGIT / GelSight Mini의 3D force | Pretraining에서 제외한 indenter 10종 중 7종으로 attentive probe를 학습하고 3종으로 시험한다. 같은 데이터로 학습한 Sparsh MAE의 force RMSE는 **1714.84 / 2467.42 mN**, AnyTouch 2는 **894.32 / 1051.03 mN**이다. AnyTouch 2에서 force prediction을 빼면 **1646.95 / 2008.38 mN**으로 올라간다. [표 1](https://arxiv.org/html/2602.09617v1#S5.T1) · [표 2](https://arxiv.org/html/2602.09617v1#S5.T2) |
| Offline · Object Bench 재질 분류와 Sparsh Bench slip detection | Touch and Go의 GelSight에서 AnyTouch 1의 accuracy는 **80.82%**, AnyTouch 2는 **76.97%**다. 반면 Sparsh Bench의 DIGIT slip F1은 각각 **40.60**, **86.66**이다. 어떤 속성을 읽느냐에 따라 개선 폭이 다르다. [표 1](https://arxiv.org/html/2602.09617v1#S5.T1) |
| 실물 · PiPER · 물체 잡기, 화이트보드 닦기, USB 삽입 | Figure 4에서 DIGIT, GelSight Mini 순으로 물체 잡기 **15/20·16/20회**, 닦기 **17/20·16/20회**, USB 삽입 **6/20·5/20회** 성공했다. USB task는 그리퍼가 잡고 있는 커넥터를 한 소켓에서 빼서 다른 소켓에 끼워야 끝난다. [그림 4](https://arxiv.org/html/2602.09617v1#S5.F4) · [Task별 판정](https://arxiv.org/pdf/2602.09617v1#page=25) |
| 실물 · xArm 6 · GelSight Mini로 칩 옮기기 | 주 비교는 AnyTouch 2 **17/20회**, 같은 데이터로 학습한 MAE **14/20회**다. Force 데이터에 대한 별도 ablation 표에서는 전체 모델 **80%**, shear label 제외 **75%**, force subset 전체 제외 **70%**다. 각 표와 그림 안에서의 full-model 기준값으로 읽었다. [그림 4](https://arxiv.org/html/2602.09617v1#S5.F4) · [표 10](https://arxiv.org/html/2602.09617v1#S16.T10) |

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

[SeeingTouch](/paper/p/2612.06044/)는 다른 로봇에서 이 encoder를 시험한다. 그 논문에서는 AnyTouch2에 rank-8 LoRA를 적용해 flow-matching policy의 baseline으로 썼다. 위 칩 옮기기 결과에는 고정한 encoder와 Diffusion Policy를 사용했다. [SeeingTouch 실험 설정](https://arxiv.org/html/2612.06044v1#S4)

## 추가 분석

Force와 그 증가량을 함께 예측하게 하면 같은 손끝 이력에 *지금 얼마나 힘이 걸리는지*와 *그 힘이 얼마나 빨리 변하는지*를 모두 가르칠 수 있다. 같은 데이터의 MAE 비교와 force loss 제거 실험은 이 target들을 추가로 계측할 가치가 있는지 판단할 근거를 준다. [표 1–2](https://arxiv.org/html/2602.09617v1#S5.T1)

**한계(저자).** Force 수집 장치는 정해진 indenter 동작을 다루고 encoder는 optical tactile sensor를 대상으로 한다. USB 삽입에서 policy를 고정한 채 센서를 바꾸면 DIGIT로 학습한 경우 35%에서 15%, Mini로 학습한 경우 30%에서 15%로 떨어졌다. [표 15](https://arxiv.org/html/2602.09617v1#S17.T15) · [저자의 한계 논의](https://arxiv.org/pdf/2602.09617v1#page=36)

**확인 제안.** 같은 칩 초기 자세에서 전체 encoder와 shear label을 제외한 encoder를 비교하고 peak force와 손상 없는 이송 성공을 함께 기록하면, shear supervision이 실제로 칩에 가하는 힘을 바꾸는지 확인할 수 있다.

### 관련 논문

- [Explicit Contact Fields가 물리 좌표에서 센서 간 차이를 줄이는 방법](/paper/p/2612.09141/)
- [GelSlim이 깊이를 추정할 때 노출이 다른 사진 두 장을 쓰는 이유](/paper/p/2610.31334/)
