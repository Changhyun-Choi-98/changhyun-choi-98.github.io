---
layout: paper-brief
nav_exclude: true
section: paper
title: "SeeingTouch: Grounding Touch in Vision for Contact-Rich Manipulation"
description: "SeeingTouch shows fingertip contact on a gripper LED display for robot cameras. Predictive training raised success from 63 to 82 of 120 trials across six real tasks."
paper_id: arxiv:2612.06044
permalink: /paper/p/2612.06044/
comment_id: paper-2612.06044
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors: [Zhiyuan Zhang, Md Rakibul Islam Prince, Katherine Pesetski, Davood Soleymanzadeh, Bihao Zhang, Jiuzhou Lei, Yicong Wang, Parth Yadav, Adyaa Khera, Cyrus Chan, Beiwen Li, Xiao Liang, Minghui Zheng, Yu She]
affiliations: [Purdue University, Texas A&M University, University of Georgia]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06044v1
aliases: [SeeingTouch, SeeingTouch-WAM]
resource_links:
  - label: Project
    url: https://seeingtouch.github.io/
  - label: Code
    url: https://github.com/ZhangZhiyuanZhang/SeeingTouch
  - label: Demonstrations
    url: https://huggingface.co/datasets/ZhiyuanZhangZhiyuan/SeeingTouch
  - label: Weights
    url: https://huggingface.co/ZhiyuanZhangZhiyuan/SeeingTouch-Models
summary: "SeeingTouch puts a contact map on a gripper-mounted LED display so the policy reads touch through its cameras. Across six real tasks, the display policy succeeded in 63/120 trials, its predictively trained WAM variant in 82/120, and the strongest tactile-encoder baseline in 59/120."
summary_ko: "SeeingTouch는 접촉 분포를 그리퍼의 LED에 표시해 policy가 카메라로 촉각을 읽게 한다. 실물 여섯 과제에서 디스플레이를 사용한 policy는 63/120회, 미래 접촉을 예측하도록 함께 학습한 WAM은 82/120회, 가장 강한 tactile encoder baseline은 59/120회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.method, contribution.system, artifact.policy, learning.imitation-learning, system.end-to-end-policy, goal.success-improvement, goal.generalization, release.open-code, release.open-data, release.open-weights, release.training-code, release.evaluation-code, release.demo-video]
featured_tags: [topic.tactile-sensing, execution.receding-horizon, mechanism.flow-matching, unseen.unseen-sensor-model, metric.real-robot-success-rate]
conditions:
  - label: "Demonstrations · six tasks on reBot B601 · 100 teleoperated episodes per task in alternating blocks of ten with the physical LED on or off"
    source: "Section IV and Fig. 3"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.episode, split.episode-split, modality.proprioception]
    sensors:
      - [modality.rgb, cameraview.external-camera, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, stage.data-collection]
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, stage.data-collection]
  - label: "SeeingTouch deployment · DM-Tac deformation rendered on a physical 13-by-9 LED · shared ImageNet ResNet-18 plus 7-D state · 50 targets, execute 30"
    source: "Sections III-A–B, Eq. 2 and Fig. 2b"
    tags: [methodrole.proposed-method, lineage.vision-encoder, lineage.pretrained, backbone.cnn, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, inference.multi-step, cameraview.multi-view, modality.proprioception, action.joint-position, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop]
    sensors:
      - [modality.rgb, cameraview.external-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, stage.training-and-inference]
  - label: "SeeingTouch-WAM training · 15-frame future visual features from an EMA encoder and future tactile latent from a frozen DM-Tac VAE"
    source: "Section III-C, Eqs. 3–5 and Fig. 2c"
    tags: [methodrole.proposed-method, family.world-model, objective.forward-dynamics, objective.contrastive-learning, mechanism.regression, adapt.module-addition, stage.training-only]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, use.training-target, stage.training-only]
  - label: "Real · DM-Tac on one finger · Peg, Adapter, Clip, Gear, Plug and USB · display vs display plus WAM, 63/120 vs 82/120"
    source: "Table II, Fig. 3 and Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, modality.proprioception, task.insertion, task.assembly, taskname.peg-in-hole, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, stage.training-and-inference]
  - label: "Real · LED off · Vision baseline uses front and wrist RGB and state, 46/120"
    source: "Section IV and Table II"
    tags: [methodrole.baseline, ablation.vision-only, ablation.without-touch, evalenv.real-robot, protocol.closed-loop-rollout, backbone.cnn, task.insertion, task.assembly, metric.success-rate, modality.proprioception]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, use.policy-input, stage.training-and-inference]
  - label: "Real · LED off · CNN baseline adds a tactile ResNet-18 trained from scratch on deformation maps and their temporal differences, 52/120"
    source: "Section IV and Table II"
    tags: [methodrole.baseline, ablation.with-touch, evalenv.real-robot, protocol.closed-loop-rollout, family.tactile-encoder, backbone.cnn, task.insertion, task.assembly, metric.success-rate]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, use.policy-input, stage.training-and-inference]
  - label: "Real · LED off · T3, Sparsh and AnyTouch2 tactile encoders with rank-8 LoRA · AnyTouch2 reaches 59/120 over six tasks"
    source: "Section IV and Tables I–II"
    tags: [methodrole.baseline, evalenv.real-robot, family.tactile-encoder, adapt.lora, protocol.closed-loop-rollout, task.insertion, task.assembly, metric.success-rate]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, use.policy-input, stage.training-and-inference]
  - label: "Unseen GelSight Mini · DM-Tac-trained policy on Gear and Peg, 20 trials each · WAM 14/20 and 13/20 after height-map adaptation"
    source: "Section IV and Table V"
    tags: [methodrole.proposed-method, evalenv.real-robot, exposure.zero-shot, unseen.unseen-sensor-model, heldfrom.fine-tuning-holdout, dataquality.calibration, task.assembly, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.indentation-map, origin.derived, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.inference-only]
  - label: "Unseen FlexiTac · DM-Tac-trained policy on Gear and Peg, 20 trials each · WAM 12/20 and 13/20 after resistive taxel adaptation"
    source: "Section IV and Table V"
    tags: [methodrole.proposed-method, evalenv.real-robot, exposure.zero-shot, unseen.unseen-sensor-model, heldfrom.fine-tuning-holdout, dataquality.calibration, task.assembly, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, sensor.resistive, granularity.per-taxel, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.inference-only]
  - label: "Control rollouts · Gear and Peg · physical display vs fixed digital overlay and Vision+WAM · unpaired trials on independently collected demonstrations"
    source: "Table IV and Fig. 6"
    tags: [methodrole.ablation, evalenv.real-robot, protocol.closed-loop-rollout, probe.controlled-ablation, task.assembly, taskname.peg-in-hole, metric.success-rate, statistics.confidence-interval, issue.baseline-fairness]
  - label: "Offline · frozen visual features on matching held-out episodes · visible vs masked display, contact geometry and future-contact probes"
    source: "Figs. 4–5 and Table III"
    tags: [protocol.offline-evaluation, evalenv.offline-replay, taskgen.representation-probing, probe.input-perturbation, metric.r2, statistics.confidence-interval]
  - label: "Hardware timing · Gear checkpoints on RTX 5090 · 8.0 ms per action chunk for SeeingTouch-WAM vs 17.8 ms for the AnyTouch2 baseline"
    source: "Table I"
    tags: [metric.latency, metric.memory-footprint, execution.action-chunking]
figures:
  - image: /paper/p/2612.06044/images/seeingtouch-policy-training.png
    alt:
      en: "Three policy diagrams show tactile feature fusion, a physical LED viewed by cameras, and the auxiliary world model used to train SeeingTouch-WAM."
      ko: "Tactile feature fusion, 카메라로 보는 물리 LED, 그리고 SeeingTouch-WAM 학습에 쓰이는 보조 world model을 나란히 보인 architecture."
    caption:
      en: "Follow the arrows into the policy in (b) and (c). At deployment the camera already sees the LED. The shaded lower branch in (c) uses future RGB and touch to teach the shared visual encoder during training."
      ko: "(b)와 (c)에서 policy로 들어가는 화살표를 따라가면, 실행 시점에는 LED가 이미 카메라 영상 안에 있다. (c) 아래 음영 영역은 학습 중 미래 RGB와 touch로 공유 visual encoder를 지도하는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.06044v1#page=3
  - image: /paper/p/2612.06044/images/seeingtouch-robot-tasks.png
    alt:
      en: "The reBot B601 arm, front and wrist cameras, finger-mounted sensor and gripper display, with placements and camera views for six tasks."
      ko: "reBot B601, 전방·손목 카메라, 손가락 센서와 그리퍼 LED의 배치 및 실물 여섯 task의 시험 위치와 카메라 영상."
    caption:
      en: "In the wrist views along the bottom, the display moves with the gripper. The overlays above show the fixture placements used to score each task. Clip removal varies both position and orientation."
      ko: "아래 손목 영상에서 LED는 그리퍼와 함께 움직인다. 위의 중첩 영상은 task를 채점할 때 쓴 fixture 위치이며, Clip Removal은 위치와 방향을 함께 바꾼다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.06044v1#page=5
  - image: /paper/p/2612.06044/images/seeingtouch-sensor-transfer.png
    alt:
      en: "Front and wrist views of completed Gear and Peg rollouts for the training sensor DM-Tac, unseen GelSight Mini, and unseen FlexiTac."
      ko: "DM-Tac과 처음 평가한 GelSight Mini·FlexiTac에서 Gear와 Peg를 완료한 rollout의 전방·손목 영상."
    caption:
      en: "Read across a row to compare the same task with a different sensor driving the display. These are completed runs. Table V reports how often each configuration succeeded over 20 attempts."
      ko: "같은 행을 가로로 읽으면 동일 task에서 서로 다른 센서가 같은 LED를 구동한 모습을 볼 수 있다. 그림은 완료 사례이고, 조건별 20회 시도의 success rate는 표 V에 있다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.06044v1#page=8
---

## At a Glance

- **Problem.** A visuotactile policy that fuses features from a particular tactile encoder can lose its contact cues when a replacement sensor produces a different kind of signal.
- **Contribution.** SeeingTouch shows the position and magnitude of contact on a small display attached to the gripper. The robot observes the pattern in its front and wrist images alongside the workpiece.
- **Novelty.** A fixed renderer gives each adapted sensor the same visual vocabulary. SeeingTouch-WAM also trains the visual encoder to predict half a second ahead and align its prediction to a frozen tactile teacher.
- **Evidence.** Over six real tasks with 20 trials each, SeeingTouch succeeded in **63/120** trials (52.5%) and SeeingTouch-WAM in **82/120** (68.3%), a 15.8-percentage-point increase. The strongest tactile-encoder baseline, AnyTouch2, scored **59/120** (49.2%). [Table II](https://arxiv.org/html/2612.06044v1#S5.T2)
- **Limitation.** Each new sensor needed a calibrated adapter. The physical display and fixed digital overlay were evaluated with distinct demonstrations and unpaired trials, which leaves the contribution of the physical display itself unresolved. [Section IV](https://arxiv.org/html/2612.06044v1#S4) · [Table IV](https://arxiv.org/html/2612.06044v1#S5.T4)

{% assign overview_figure = page.figures[0] %}
{% include paper-figure.html figure=overview_figure lang="en" %}

## Mechanism

Consider a peg pressing against the rim of a hole. Its position in the front camera says where the gripper is, while the pattern on the fingertip changes as the peg presses against the rim. SeeingTouch makes that second observation available to the same visual encoder that tracks the peg. The apparatus is a six-axis reBot B601 with a parallel gripper, one DM-Tac optical tactile sensor on a finger, an Intel RealSense D415 facing the scene and a D405 on the wrist. [Fig. 3 and Section IV](https://arxiv.org/html/2612.06044v1#S4.F3)

1. **Turn one contact into light.** The training sensor supplies a deformation map. An adapter places it in a nonnegative 240 × 320 map in the DM-Tac layout. A fixed blue-to-red lookup table and spatial downsampling give a 9 × 13 × 3 RGB array for the LED. The scale stays fixed between frames, so a stronger press can change the color at the same location. The wrist camera sees the display near the bottom of its field of view. [Section III-A](https://arxiv.org/html/2612.06044v1#S3.SS1)
2. **Turn observations into motion.** A shared ImageNet ResNet-18 encodes the two 224 × 224 RGB views. Attention pooling gives 16 tokens per view. The policy also receives a token for the seven-component state (six joint positions and gripper). A four-layer Transformer learns flow matching over 50 × 7 target values. For a demonstrated chunk A and noise ε, the training sample is τε + (1 − τ)A and the velocity target is ε − A. At inference, ten Euler steps integrate from noise toward the action chunk. The output commands the joints in the dataset’s degree convention plus the gripper channel. [Section III-B, Eq. 2](https://arxiv.org/html/2612.06044v1#S3.SS2) · [Released data schema](https://github.com/ZhangZhiyuanZhang/SeeingTouch/blob/7161242cceaec2672e1390f994a5b006be41256a/docs/DATASET.md)
3. **Give the visual encoder a future contact to predict.** During WAM training, a predictor reads the current visual features, state and demonstrated actions. It predicts the two cameras’ 7 × 7 feature grids 15 frames ahead (0.5 s). A location-wise cosine loss aligns them with stop-gradient features from an exponential-moving-average visual encoder. A frozen tactile VAE encodes the DM-Tac map at that future instant. A symmetric contrastive loss pulls the predicted wrist representation and the matching tactile latent together in 128 dimensions, excluding adjacent or very similar contacts from the negatives. A smooth-L1 head also regresses the tactile latent. The total is flow-matching loss plus 0.1 × visual prediction, 0.05 × alignment and 0.05 × tactile regression. The predictor, teacher and auxiliary heads finish their work at training time. [Section III-C, Eqs. 3–5](https://arxiv.org/html/2612.06044v1#S3.SS3)
4. **Finish the insertion.** On the robot, the display updates from the live fingertip sensor. The policy takes two RGB views and state, executes the first 30 targets of its chunk at 30 Hz, then samples fresh views and state to plan again. A contact change during that sequence can influence the next chunk. The trial counts as a success when the peg is fully seated. With the training sensor, the WAM policy seated it in 18/20 trials, compared with 15/20 for the display-only policy and 13/20 for the [AnyTouch2 encoder](/paper/p/2602.09617/) baseline. [Experimental protocol](https://arxiv.org/html/2612.06044v1#S4) · [Table II](https://arxiv.org/html/2612.06044v1#S5.T2)

{% assign setup_figure = page.figures[1] %}
{% include paper-figure.html figure=setup_figure lang="en" %}

## Evidence

The authors recorded 600 teleoperated demonstrations, 100 per task. LED-on and LED-off collection alternated in blocks of ten. Each condition used 45 demonstrations for training and five for validation per task. All seven main methods share the visual backbone, action head and horizon. The pretrained tactile baselines T3, Sparsh and AnyTouch2 use rank-8 LoRA. The real-robot trial counts are 840 for the six-task comparison, 480 for sensor transfer and 80 additional control trials. [Section IV](https://arxiv.org/html/2612.06044v1#S4)

| Setting | Comparison and result |
| --- | --- |
| Real robot · DM-Tac · six tasks | Vision **46/120**, AnyTouch2 **59/120**, SeeingTouch **63/120**, WAM **82/120**. WAM scored 18/20 Peg, 10/20 Adapter, 18/20 Clip, 17/20 Gear, 14/20 Plug and 5/20 USB. USB was an exception to the average gain, with 7/20 for SeeingTouch alone. [Table II](https://arxiv.org/html/2612.06044v1#S5.T2) |
| Real robot · sensor swap · Gear and Peg | DM-Tac-trained policies were evaluated on GelSight Mini and resistive FlexiTac, 20 trials per task–sensor pair. WAM scored **14/20 and 12/20** on Gear, **13/20 and 13/20** on Peg, or **52/80 (65.0%)**. SeeingTouch scored **45/80**, AnyTouch2 **15/80**. All methods received the same adapted contact map as the source of their tactile information. [Table V](https://arxiv.org/html/2612.06044v1#S5.T5) |
| Real robot · controls on Gear and Peg | Each method had 40 trials. Vision scored **18/40**, Vision+WAM with the display off at execution **27/40**, fixed digital overlay **22/40**, physical display **30/40**, and physical display plus WAM **35/40**. [Table IV](https://arxiv.org/html/2612.06044v1#S5.T4) |
| Offline · held-out visual features | On the same recordings, making the LED visible to SeeingTouch reduced contact-center error from **37.8 to 24.8 px**. Future-contact AUROC was **0.803** for SeeingTouch and **0.884** for WAM. [Fig. 4](https://arxiv.org/html/2612.06044v1#S5.F4) · [Table III](https://arxiv.org/html/2612.06044v1#S5.T3) |
| Hardware timing · Gear checkpoint on an RTX 5090 | WAM used **14.9M** deployed parameters and **8.0 ms/chunk**, versus **102.6M** and **17.8 ms/chunk** for AnyTouch2. [Table I](https://arxiv.org/html/2612.06044v1#S4.T1) · [Table II](https://arxiv.org/html/2612.06044v1#S5.T2) |

Sensor transfer keeps the learned policy fixed but requires one-time setup. GelSight Mini uses a reconstructed height map, subtracts the average of 30 unloaded frames, then applies a dead band, gain and clipping. FlexiTac subtracts the median of 60 unloaded frames per taxel, thresholds at 10 counts, then scales and places a 12 × 13 region into the canonical map. The gain for each adapter matches the median peak from firm presses to the training sensor. The common map expresses relative contact magnitude and position. [Section IV](https://arxiv.org/html/2612.06044v1#S4)

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

The display and the tactile teacher can be tested independently. A policy that will have live touch can read it through its cameras, while the Vision+WAM control shows that tactile supervision during demonstrations can also improve a policy that will have only RGB and robot state at execution. [Table IV](https://arxiv.org/html/2612.06044v1#S5.T4)

**Limitation (authors).** On Gear and Peg the physical display led the fixed overlay by 20 percentage points, but independently recorded demonstrations and unpaired trials prevent attribution of that gap to physical rendering. [Section V-C and Fig. 6](https://arxiv.org/html/2612.06044v1#S5.SS3)

**Proposed check.** Train the two renderers on the same time-aligned demonstrations, match the overlay to the display’s pose, scale and visibility, then compare them from paired initial fixture placements. That would test whether the physical display adds value once the camera cues are matched.

### Related Papers

- [How THING encodes touch as visual tokens for a frozen policy](/paper/p/2612.09138/)
- [How CIVI renders force measurements as image changes](/paper/p/2612.13510/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 특정 tactile encoder의 feature를 결합한 policy는 센서를 교체해 신호 형식이 달라지면, 학습 때 쓰던 접촉 단서를 잃을 수 있다.
- **기여.** SeeingTouch는 그리퍼에 작은 디스플레이를 달고 접촉 위치와 크기를 표시한다. 로봇은 전방·손목 카메라에서 물체와 이 패턴을 함께 관측한다.
- **핵심 설계.** 센서별 출력을 공통 맵에 맞추고 같은 renderer로 표시한다. SeeingTouch-WAM은 반초 뒤 visual feature를 예측하고 이를 고정된 tactile teacher와 정렬하도록 visual encoder를 함께 학습한다.
- **검증.** 실물 여섯 task를 각각 20회 시험했다. SeeingTouch는 **63/120회**(52.5%), SeeingTouch-WAM은 **82/120회**(68.3%) 성공해 15.8%p 차이가 났다. 가장 강한 tactile encoder baseline인 AnyTouch2는 **59/120회**(49.2%)였다. [표 II](https://arxiv.org/html/2612.06044v1#S5.T2)
- **한계.** 새 센서마다 adapter 보정이 필요했다. 물리 디스플레이와 고정 digital overlay는 서로 다른 시연으로 학습하고 독립 시행으로 평가해, 물리 디스플레이 자체의 기여는 아직 분명하지 않다. [IV절](https://arxiv.org/html/2612.06044v1#S4) · [표 IV](https://arxiv.org/html/2612.06044v1#S5.T4)

{% assign overview_figure = page.figures[0] %}
{% include paper-figure.html figure=overview_figure lang="ko" %}

## 작동 원리

Peg 끝이 구멍 가장자리를 누르는 순간을 생각해 보자. 전방 카메라에는 그리퍼의 위치가 보이고, 손끝 센서에는 가장자리에 힘이 실리면서 접촉 패턴이 바뀐다. SeeingTouch에서는 peg를 관측하는 visual encoder가 이 접촉 변화도 읽을 수 있다. 실험 장비는 6축 reBot B601, 평행 그리퍼의 한 손가락에 단 DM-Tac optical tactile sensor, 전방 Intel RealSense D415와 손목 D405다. [그림 3과 IV절](https://arxiv.org/html/2612.06044v1#S4.F3)

1. **한 번의 접촉을 빛으로 표시한다.** 학습 센서가 내놓는 deformation map을 DM-Tac 배치에 맞춘 240 × 320 비음수 맵으로 받는다. 공간 방향으로 downsampling하고 고정된 파랑–빨강 색상표를 적용해 LED에 보낼 9 × 13 × 3 RGB 배열을 만든다. Frame이 바뀌어도 척도를 유지하므로 같은 위치를 더 세게 누르면 색이 변할 수 있다. 디스플레이는 손목 카메라 시야 아래쪽에 들어온다. [III-A절](https://arxiv.org/html/2612.06044v1#S3.SS1)
2. **Observation을 관절 명령으로 바꾼다.** 공유 ImageNet ResNet-18이 224 × 224 RGB 영상 두 장을 인코딩하고, attention pooling이 카메라마다 token 16개를 만든다. 여기에 6개 관절 위치와 gripper 상태를 담은 7차원 state token 하나를 붙인다. 4층 Transformer는 50 × 7개의 목표값에 flow matching을 학습한다. 시연 action chunk A와 noise ε를 섞은 τε + (1 − τ)A를 입력하고 velocity target ε − A를 맞춘다. Inference에서는 noise에서 action 방향으로 Euler 적분을 10회 수행한다. 출력은 데이터셋의 degree 단위 관절 목표와 gripper 명령이다. [III-B절 식 2](https://arxiv.org/html/2612.06044v1#S3.SS2) · [공개 데이터 명세](https://github.com/ZhangZhiyuanZhang/SeeingTouch/blob/7161242cceaec2672e1390f994a5b006be41256a/docs/DATASET.md)
3. **미래 접촉으로 visual encoder를 지도한다.** WAM 학습에서는 현재 visual feature, state, 시연 action을 받은 predictor가 15 frame(0.5초) 뒤 두 카메라의 7 × 7 feature grid를 예측한다. 위치별 cosine loss로 지수이동평균(EMA) encoder가 실제 미래 영상에서 추출한 stop-gradient target에 맞춘다. 같은 미래 시점의 DM-Tac 맵은 고정된 tactile VAE가 latent로 바꾼다. 대칭 contrastive loss가 예측한 손목 feature를 대응하는 tactile latent와 128차원 공간에서 가깝게 만든다. 시간상 이웃하거나 접촉이 매우 비슷한 표본은 negative에서 제외한다. 별도 head는 smooth-L1으로 그 tactile latent를 회귀한다. 전체 loss는 flow-matching loss에 visual prediction 0.1배, alignment 0.05배, tactile regression 0.05배를 더한 값이다. Predictor와 teacher, 보조 head는 학습까지만 사용한다. [III-C절 식 3–5](https://arxiv.org/html/2612.06044v1#S3.SS3)
4. **Peg를 끝까지 삽입한다.** 실행 중 LED는 손가락의 실시간 측정값을 표시한다. Policy는 RGB 두 장과 state를 읽고, 예측한 chunk의 앞 30개 관절 목표를 30 Hz로 실행한 뒤 새 영상과 state를 받아 재계획한다. 그 사이에 접촉이 바뀌면 다음 chunk에 반영할 수 있다. Peg가 끝까지 들어가야 성공이다. 학습 센서 조건에서 WAM은 18/20회, 디스플레이만 쓴 policy는 15/20회, [AnyTouch2 encoder](/paper/p/2602.09617/) baseline은 13/20회 성공했다. [실험 프로토콜](https://arxiv.org/html/2612.06044v1#S4) · [표 II](https://arxiv.org/html/2612.06044v1#S5.T2)

{% assign setup_figure = page.figures[1] %}
{% include paper-figure.html figure=setup_figure lang="ko" %}

## 검증 결과

저자는 원격조작 시연 600개를 task당 100개씩 수집했다. LED를 켜고 끄는 조건을 시연 10개마다 번갈아 수집하고, task·조건당 45개를 학습, 5개를 검증에 썼다. 주 비교의 일곱 방법은 visual backbone, action head, horizon이 같다. Pretrained tactile baseline인 T3, Sparsh, AnyTouch2에는 rank-8 LoRA를 적용했다. 실물 평가는 여섯 task 비교 840회, 센서 교체 480회, 추가 대조 실험 80회다. [IV절](https://arxiv.org/html/2612.06044v1#S4)

| 환경 | 비교 조건과 결과 |
| --- | --- |
| 실물 · DM-Tac · 여섯 task | Vision **46/120회**, AnyTouch2 **59/120회**, SeeingTouch **63/120회**, WAM **82/120회**. WAM은 Peg 18/20, Adapter 10/20, Clip 18/20, Gear 17/20, Plug 14/20, USB 5/20회였다. USB는 디스플레이만 쓴 SeeingTouch가 7/20회로 평균 경향과 달랐다. [표 II](https://arxiv.org/html/2612.06044v1#S5.T2) |
| 실물 · 센서 교체 · Gear와 Peg | DM-Tac으로 학습하고 GelSight Mini와 저항식 FlexiTac으로 바꿔 task·센서당 20회 시험했다. WAM은 Gear에서 각각 **14/20·12/20회**, Peg에서 **13/20·13/20회**, 합계 **52/80회(65.0%)** 성공했다. SeeingTouch는 **45/80회**, AnyTouch2는 **15/80회**였다. 모든 방법에 동일한 adapter 출력 맵을 촉각 정보의 출처로 제공했다. [표 V](https://arxiv.org/html/2612.06044v1#S5.T5) |
| 실물 · Gear와 Peg 대조 실험 | 방법당 40회 중 Vision **18회**, 실행 시 디스플레이를 끈 Vision+WAM **27회**, 고정 digital overlay **22회**, 물리 디스플레이 **30회**, 물리 디스플레이와 WAM을 함께 쓴 경우 **35회**였다. [표 IV](https://arxiv.org/html/2612.06044v1#S5.T4) |
| Offline · 보류한 영상의 visual feature | 같은 영상에서 LED를 보이게 하자 SeeingTouch의 접촉 중심 추정 오차가 **37.8 px에서 24.8 px**로 줄었다. 미래 접촉 AUROC는 SeeingTouch **0.803**, WAM **0.884**였다. [그림 4](https://arxiv.org/html/2612.06044v1#S5.F4) · [표 III](https://arxiv.org/html/2612.06044v1#S5.T3) |
| 하드웨어 시간 측정 · RTX 5090의 Gear checkpoint | WAM은 실행 파라미터 **14.9M**, **8.0 ms/chunk**였고 AnyTouch2 baseline은 **102.6M**, **17.8 ms/chunk**였다. [표 I](https://arxiv.org/html/2612.06044v1#S4.T1) · [표 II](https://arxiv.org/html/2612.06044v1#S5.T2) |

센서를 교체할 때 policy는 고정하고 adapter를 한 번 설정한다. GelSight Mini는 복원한 height map에서 무접촉 30 frame 평균을 빼고 dead band, gain, clipping을 적용한다. FlexiTac은 taxel마다 무하중 60 frame의 중앙값을 빼고 10 count로 thresholding한 뒤, 값을 스케일링해 12 × 13 영역을 공통 맵에 배치한다. 센서별 gain은 세게 눌렀을 때 peak 값의 중앙값이 학습 센서와 맞도록 정한다. 이 공통 맵이 나타내는 값은 상대적인 접촉 세기와 위치다. [IV절](https://arxiv.org/html/2612.06044v1#S4)

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

디스플레이의 기여와 tactile teacher의 기여는 독립적으로 시험할 수 있다. 실행 때 촉각을 쓸 수 있다면 카메라로 이를 읽는 경로를 둘 수 있고, 실행 입력이 RGB와 로봇 state로 한정돼도 시연의 촉각을 supervision으로 쓰는 효과는 Vision+WAM 대조군에서 확인할 수 있다. [표 IV](https://arxiv.org/html/2612.06044v1#S5.T4)

**한계(저자).** Gear와 Peg에서 물리 디스플레이가 고정 overlay보다 20%p 높았지만, 별도 시연으로 학습하고 독립 시행으로 비교했기 때문에 그 차이를 물리 렌더링의 효과로 귀속할 수 없다. [V-C절과 그림 6](https://arxiv.org/html/2612.06044v1#S5.SS3)

**확인 제안.** 시간 정렬된 동일 시연으로 두 renderer의 policy를 학습하고, overlay의 자세·크기·가려짐을 실제 LED와 맞춘 뒤 같은 fixture 초기 배치에서 짝지어 시험할 수 있다. 이렇게 하면 카메라에 주어지는 단서가 같을 때도 물리 디스플레이의 이점이 남는지 평가할 수 있다.

### 관련 논문

- [THING이 고정된 정책에 전달할 시각 토큰으로 촉각을 바꾸는 방식](/paper/p/2612.09138/)
- [CIVI가 힘 측정값을 카메라 영상의 변화로 표현하는 방법](/paper/p/2612.13510/)
