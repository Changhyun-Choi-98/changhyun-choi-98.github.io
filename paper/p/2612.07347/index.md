---
layout: paper-brief
nav_exclude: true
section: paper
title: "TouchHub: Tactile Retargeting from Human Gloves to Dexterous Hands without Retraining"
description: "TouchHub maps glove readings to robot touch through a shared hand model. Training with human and robot data yielded 90–100% success in six real settings."
paper_id: arxiv:2612.07347
permalink: /paper/p/2612.07347/
comment_id: paper-2612.07347
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Junhao Gong, Jiawei Lin, Chenze Yu, Chuqiao Lyu, Xiaojun Liang, Wenbo Ding]
affiliations: [Tsinghua University, Peng Cheng Laboratory, Harbin Institute of Technology]
venue: "arXiv, 2026"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07347v1
aliases: [TouchHub, Touch Hub, tactile retargeting]
resource_links:
  - {label: Project, url: "https://touchhub2027.github.io/"}
summary: "TouchHub converts tactile-glove recordings into a robot hand's own taxel readings: it registers both sensor layouts on a shared MANO hand surface, restores the blurred contact footprint with a transformer trained inside each sensor and matches response scale with a monotone 1D calibrator. Policies co-trained with the converted human demonstrations reached 90–100% success in six real-robot settings on XHand 1 Pro and Sharpa W01, against 0–100% with robot demonstrations alone and 50–87% with human touch masked."
summary_ko: "TouchHub는 tactile glove와 robot skin의 taxel layout을 공통 MANO hand surface에 register하고, sensor 내부에서 학습한 transformer로 번진 contact footprint를 복원하며, monotone 1D calibrator로 response scale을 맞춰 glove 기록을 robot hand 고유의 taxel reading으로 바꾼다. 변환한 human demonstration으로 co-training한 policy는 XHand 1 Pro와 Sharpa W01의 real robot setting 6개에서 success rate 90–100%를 기록했고, robot demonstration만 쓰면 0–100%, human touch를 mask하면 50–87%였다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.method, modality.touch, alignment.cross-sensor, alignment.unpaired, transfer.cross-embodiment-transfer, goal.success-improvement, goal.sample-efficiency, release.demo-video]
featured_tags: [alignment.cross-sensor, datasource.human-demonstrations, signal.pressure-map, unseen.unseen-sensor-model, metric.real-robot-success-rate]
conditions:
  - label: "TouchHub converter · geodesic transport on MANO, within-sensor footprint transformer and monotone scale ODE · pretrained on unlabeled recordings from four resistive skins"
    source: "Sections 3–4, Appendix C, Algorithms 1–2 and Table 5"
    tags: [methodrole.proposed-method, backbone.transformer, fusion.film, mechanism.iterative-refinement, mechanism.flow-matching, objective.reconstruction, objective.velocity-prediction, inference.multi-step, learning.self-supervised-learning, trainstage.pretraining, datasource.real-world-data, embodiment.wearable, metric.latency, metric.training-time]
    sensors:
      - [modality.touch, sensor.resistive, site.fingertip, site.finger-link, site.palm, granularity.per-taxel, granularity.whole-hand, signal.pressure-map, origin.measured, use.training-target, stage.training-only]
  - label: "Tracked-stylus rig · 12 transfer directions among four resistive skins · TouchHub · 10 mm accuracy 0.731, false activation 0.076, log-reading error 0.60"
    source: "Table 1 and Appendix B"
    tags: [methodrole.proposed-method, evalenv.physical-test-rig, embodiment.test-rig, collectionmethod.instrumented-rig, protocol.offline-evaluation, exposure.held-out, statistics.multiple-seeds, dataquality.transfer-evaluation]
    sensors: &rig_skin
      - [modality.touch, sensor.resistive, site.fingertip, site.finger-link, site.palm, granularity.per-taxel, granularity.whole-hand, signal.pressure-map, origin.measured, stage.offline-assessment]
  - label: "Tracked-stylus rig · geometric transport only, no learned weights · 0.743, false activation 0.534, log-reading error 1.54"
    source: "Tables 1 and 4"
    tags: [methodrole.ablation, trainstage.training-free, probe.controlled-ablation, evalenv.physical-test-rig, embodiment.test-rig, protocol.offline-evaluation, statistics.multiple-seeds]
    sensors: *rig_skin
  - label: "Tracked-stylus rig · authors' taxel-space adaptations: FACT-style 0.173, OpenTac-style 0.620, DFM 0.074, CycleGAN 0.215, threshold 0.679"
    source: "Tables 1 and 6"
    tags: [methodrole.baseline, evalenv.physical-test-rig, embodiment.test-rig, protocol.offline-evaluation, statistics.multiple-seeds]
    sensors: *rig_skin
  - label: "Tracked-stylus rig · ablations · no restoration: false activation 0.444 · no scale calibration: 0.235 · restoration trained across sensors: 10 mm accuracy 0.115"
    source: "Table 4 and Section 5.5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.physical-test-rig, embodiment.test-rig, protocol.offline-evaluation, statistics.multiple-seeds]
    sensors: *rig_skin
  - label: "Held-out rig skins · both knitted Matrix skins unseen, trained on film gloves only · false activation 0.568 to 0.062"
    source: "Table 2 and Section 5.3"
    tags: [methodrole.proposed-method, evalenv.physical-test-rig, embodiment.test-rig, protocol.offline-evaluation, exposure.held-out, exposure.zero-shot, unseen.unseen-sensor-model, heldfrom.pretraining-holdout, split.sensor-model-split]
    sensors: *rig_skin
  - label: "New devices with frozen networks · XHand 1 Pro, Sharpa W01 and three public glove corpora · centroid drift and false activation without paired ground truth"
    source: "Table 2, Section 5.3 and Appendix A"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, exposure.zero-shot, unseen.unseen-sensor-model, heldfrom.pretraining-holdout, eef.dexterous-hand, eefmodel.sharpa-wave, embodiment.wearable, resourcerole.evaluation-source]
    sensors:
      - [modality.touch, sensor.capacitive, granularity.per-taxel, signal.pressure-map, stage.offline-assessment]
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-taxel, signal.pressure-map, origin.derived, stage.offline-assessment]
  - label: "Contact-onset reader pretrained on 1,200 HumanTouch Matrix episodes · three unseen gloves, 20 labeled episodes each · TouchHub 0.481, FTP-1-style zone encoder 0.444, target glove only 0.426"
    source: "Fig. 7b and Section 5.3"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, taskgen.classification, exposure.few-shot, transfer.few-shot-adaptation, unseen.unseen-sensor-model, embodiment.wearable]
    sensors:
      - [modality.touch, sensor.resistive, granularity.per-taxel, signal.pressure-map, origin.measured, stage.offline-assessment]
  - label: "Real robot · XHand 1 Pro · paper cup 100%, whiteboard 90%, light bulb 90% · Diffusion Policy co-trained on robot demonstrations and TouchHub-converted glove demonstrations"
    source: "Table 3, Table 7 and Appendix D"
    tags: [methodrole.proposed-method, modelname.diffusion-policy, mechanism.diffusion, backbone.transformer, inference.multi-step, execution.closed-loop, execution.action-chunking, execution.receding-horizon, action.cartesian-delta, action.joint-position, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, traincoverage.single-task-training, trainstage.co-training, learning.imitation-learning, datasource.real-world-data, datasource.robot-demonstrations, datasource.human-demonstrations, collectionmethod.motion-capture, alignment.cross-embodiment, dataquality.downstream-utility, eef.dexterous-hand, morphology.five-finger, modality.rgb, modality.proprioception, cameraview.external-camera, scenario.tabletop, task.wiping, task.grasping, object.occlusion, ablation.with-touch]
    sensors:
      - &xhand_skin [modality.touch, sensor.capacitive, site.fingertip, site.finger-link, site.palm, granularity.per-taxel, granularity.whole-hand, signal.pressure-map, origin.measured, use.policy-input, stage.training-and-inference]
      - &glove_source [modality.touch, sensor.resistive, granularity.per-taxel, signal.pressure-map, origin.measured, stage.data-collection]
      - &retargeted_touch [modality.touch, granularity.per-taxel, signal.pressure-map, origin.estimated, use.policy-input, stage.training-only]
  - label: "Real robot · Sharpa W01 · paper cup 90%, whiteboard 97%, light bulb 93% (28/30) · same co-training recipe · input is an 8 × 8 force-field-norm grid per fingertip, not a 6D wrench"
    source: "Table 3, Table 7 and Appendix D"
    tags: [methodrole.proposed-method, modelname.diffusion-policy, mechanism.diffusion, backbone.transformer, inference.multi-step, execution.closed-loop, execution.action-chunking, execution.receding-horizon, action.cartesian-delta, action.joint-position, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, statistics.significance-test, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, traincoverage.single-task-training, trainstage.co-training, learning.imitation-learning, datasource.real-world-data, datasource.robot-demonstrations, datasource.human-demonstrations, collectionmethod.motion-capture, alignment.cross-embodiment, dataquality.downstream-utility, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, modality.rgb, modality.proprioception, cameraview.external-camera, scenario.tabletop, task.wiping, task.grasping, object.occlusion, ablation.with-touch]
    sensors:
      - &sharpa_grid [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-taxel, signal.pressure-map, origin.derived, use.policy-input, stage.training-and-inference]
      - *glove_source
      - *retargeted_touch
  - label: "Real robot · both hands · robot demonstrations only · XHand 50/55/60%, Sharpa 0/100/40%"
    source: "Table 3"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, eef.dexterous-hand, eefmodel.sharpa-wave, datasource.robot-demonstrations, ablation.with-touch]
    sensors:
      - *xhand_skin
      - *sharpa_grid
  - label: "Real robot · both hands · co-training with human touch masked and its auxiliary touch loss dropped · XHand 55/55/60%, Sharpa 60/87/50%"
    source: "Table 3 and Appendix D"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, modelname.diffusion-policy, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, eef.dexterous-hand, eefmodel.sharpa-wave, trainstage.co-training, datasource.robot-demonstrations, datasource.human-demonstrations]
    sensors:
      - *xhand_skin
      - *sharpa_grid
  - label: "Real robot · both hands · co-training with thresholded transport · XHand 35/40/30%, Sharpa 100/50/47%"
    source: "Table 3"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, eef.dexterous-hand, eefmodel.sharpa-wave, trainstage.co-training, datasource.human-demonstrations, ablation.with-touch]
    sensors:
      - *xhand_skin
      - *sharpa_grid
  - label: "Real robot · both hands · FTP-1-style zone encoder rebuilt in the authors' policy backbone, no FTP-1 weights · XHand 60/60/70%, Sharpa 57/80/47%"
    source: "Table 3 and Appendix A"
    tags: [methodrole.baseline, modelname.ftp-1, adapt.architecture-reuse, modelname.diffusion-policy, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, eef.dexterous-hand, eefmodel.sharpa-wave, trainstage.co-training, datasource.human-demonstrations, ablation.with-touch]
    sensors:
      - *xhand_skin
      - *sharpa_grid
  - label: "Real robot · both hands · human demonstrations only · XHand 35/25/30%, Sharpa 0/0/30%"
    source: "Table 3"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, eef.dexterous-hand, eefmodel.sharpa-wave, datasource.human-demonstrations]
  - label: "XHand 1 Pro light bulb · 15, 40 and 79 robot demonstrations, 10 rollouts each · TouchHub 80/80/90% vs robot only 60/50/60% · pooled 25/30 vs 17/30"
    source: "Fig. 7a, Table 3 and Appendix D"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, dataquality.data-scaling, statistics.confidence-interval, statistics.significance-test, eef.dexterous-hand, trainstage.co-training]
    sensors:
      - *xhand_skin
  - label: "Held-out robot contact frames · touch frames shuffled at test time · contact-action L1 error +32.9% on XHand cup and +6.9% on Sharpa bulb under TouchHub"
    source: "Section 5.4 and Appendix D"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, protocol.open-loop-prediction, probe.input-perturbation, ablation.shuffled-touch, exposure.held-out, eef.dexterous-hand, eefmodel.sharpa-wave]
    sensors:
      - *xhand_skin
      - *sharpa_grid
figures:
  - image: /paper/p/2612.07347/images/touchhub-retargeting-pipeline.png
    alt:
      en: "A Matrix glove press is projected onto the Juqiao layout, sharpened by a four-block local-attention network over four Euler steps, scaled by a monotone calibration map through a shared scale, and multiplied into the Juqiao target reading. Lower panels show an unseen XHand 1 Pro supplying its 3D taxel layout and touch recordings, and a local-attention block limited to a 15 mm geodesic radius."
      ko: "Matrix glove에서 누른 contact를 Juqiao layout에 project하고, 4-block local-attention network가 Euler 4 step으로 footprint를 복원하며, monotone calibration map이 shared scale을 거쳐 intensity를 바꾼 뒤 둘을 곱해 Juqiao target reading을 만드는 과정. 아래쪽에는 3D taxel layout과 touch 기록만 제공하는 unseen XHand 1 Pro와 15 mm geodesic radius로 제한한 local-attention block이 있다."
    caption:
      en: "Follow the upper blue path for where the contact goes and the lower brown path for how strongly it reads. (a) projects a Matrix press onto the Juqiao layout, (b) restores the blurred footprint in four Euler steps, (c) maps intensity through a shared scale, and the two are multiplied at ⊗. Snowflakes mark frozen networks. (d) shows that an unseen target such as XHand 1 Pro supplies only a 3D taxel layout and casual touch recordings."
      ko: "위쪽 파란 경로는 contact의 위치를, 아래쪽 갈색 경로는 reading의 intensity를 옮긴다. (a)는 Matrix에서 누른 contact를 Juqiao layout에 project하고, (b)는 번진 footprint를 Euler 4 step으로 복원하며, (c)는 intensity를 shared scale을 거쳐 target 값으로 바꾼다. 두 결과는 ⊗에서 곱해진다. 눈송이는 freeze한 network다. (d)는 XHand 1 Pro 같은 unseen target이 3D taxel layout과 일상적인 touch 기록만 제공한다는 점을 보여 준다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.07347v1#page=5
  - image: /paper/p/2612.07347/images/touchhub-demo-budgets.png
    alt:
      en: "Two line charts. Left: XHand light-bulb success rate against 15, 40 and 79 robot demonstrations for TouchHub, FTP-1-style zone encoder, threshold, human touch masked and robot only. Right: first-contact finger accuracy against 5, 10 and 20 labeled episodes per glove for TouchHub, zone encoder, threshold and target glove only."
      ko: "선 그래프 두 개. 왼쪽은 robot demonstration 15, 40, 79개에서 XHand light bulb task의 success rate를 TouchHub, FTP-1-style zone encoder, threshold, human touch masked, robot only로 비교한다. 오른쪽은 glove당 labeled episode 5, 10, 20개에서 처음 닿는 finger를 맞히는 accuracy를 TouchHub, zone encoder, threshold, target glove only로 비교한다."
    caption:
      en: "In (a), compare the solid blue line with the gray lines at each robot-demonstration budget for XHand bulb screwing. Each point is 10 rollouts, and every co-trained policy adds the same 150 Juqiao demonstrations. In (b), the y-axis is the accuracy of naming the finger that touches first, averaged over three gloves the pretrained reader had not seen, as labeled episodes per glove grow from 5 to 20."
      ko: "(a)에서는 XHand bulb screwing의 robot demonstration 수마다 파란 실선과 회색 선을 비교한다. 점 하나는 rollout 10회이고, co-training한 policy는 모두 같은 Juqiao demonstration 150개를 더해 학습했다. (b)의 y축은 처음 닿는 finger를 맞히는 accuracy이며, pretrained reader가 보지 못한 glove 3종의 평균을 glove당 labeled episode 5개에서 20개까지 보여 준다."
    locator: Fig. 7
    source: https://arxiv.org/pdf/2612.07347v1#page=7
---

## At a Glance

- **Problem.** Hand motion in a human demonstration can be retargeted to a robot hand, but touch stays tied to the glove that recorded it. A tactile glove and a robot skin differ in taxel layout, coverage and response curve, so a policy that reads the robot's own skin cannot take glove readings directly. Earlier bridges need the same hardware on both sides, a force-calibration rig, paired contacts or a separate encoder per sensor.
- **Contribution.** TouchHub converts an 8-frame glove window into the readings the robot skin would give, one scalar per taxel. Conversion runs once, offline, before policy training, and a new glove or robot hand is connected from its 3D taxel layout and unlabeled recordings with no gradient step.
- **Novelty.** Where a press lands is treated as geometry, and how strongly it reads as a property of the sensor. Location is carried across a shared MANO hand surface with no learned weights, a transformer trained inside each sensor gathers the blurred contact footprint, and a monotone 1D calibrator matches the response scale.
- **Evidence.** Across 12 transfer directions among four resistive skins on a tracked-stylus rig, false activation on untouched fingers fell from 0.534 to 0.076 while 10 mm localization accuracy was 0.731 against 0.743 for geometry alone. On real XHand 1 Pro and Sharpa W01 hands, policies co-trained with converted glove demonstrations reached 90–100% success on three tasks with 10–30 rollouts per setting, against 0–100% with robot demonstrations alone and 50–87% with human touch masked.
- **Limitation.** The signal is one scalar per taxel in sensor units. Shear, moments and force in Newtons are out of scope, and the Sharpa W01 input is a pooled force-magnitude grid, not a 6D wrench. On the two robot hands the conversion was checked only by drift and false activation, and a baseline scored higher in two of the six real-robot settings.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

TouchHub is an offline converter that sits between data collection and policy training. It turns each 8-frame window of glove readings into a window in the robot skin's own channels, and the robot never runs it. The walk-through below follows one case from the paper from recording to scoring: light-bulb screwing on an XHand 1 Pro, with human demonstrations recorded on a Juqiao glove. [Section 3](https://arxiv.org/pdf/2612.07347v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

**Terms.** A *taxel* is one sensing element of a tactile skin. *MANO* is a parametric model of the human hand, and its 778-vertex mesh is the common surface on which every glove and robot skin is registered. *Geodesic* distance is measured along that surface instead of through the air between fingers. A *footprint* is a window's readings divided by their sum, so it says where and when contact occurs but not how strong it is.

**1. What is recorded.**

| Stream | Human demonstration | Robot demonstration |
| --- | --- | --- |
| Touch | Juqiao glove, 256 resistive film taxels. One uncalibrated scalar per taxel. | XHand 1 Pro: 165 capacitive slots, 143 active, on fingertips, phalanges and palm. Sharpa W01: the SDK gives a 60 × 60 × 3 force field per fingertip, and the policy input is its Euclidean norm block-averaged to an 8 × 8 grid, 320 channels with 300 active. |
| Vision | Raw overhead RGB of the human hand from the shared workspace camera. | Overhead RGB at 240 × 320 (XHand) or 240 × 427 (Sharpa). |
| Motion | 6-DoF wrist-tracker deltas and fingertip-IK joint targets from Manus/EMF tracking. | Proprioception and action, 28-D (7 + 21) on XHand and 29-D (7 + 22) on Sharpa. |
| Episodes | 150 bulb episodes kept after speed filtering. | 79 bulb episodes on XHand. |

Tactile windows are 8 frames at 60 Hz and the policy data are at 30 Hz. How the two rates are aligned is not specified in the paper. The paper also does not name the robot arm or its low-level controller, say how the robot demonstrations were collected, explain the 7 + 21 split, or give the unit and frame of the Sharpa force field. Neither hand feeds a 6D wrench to the policy. [Table 5](https://arxiv.org/pdf/2612.07347v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.07347v1#page=15)

**2. Conversion, step by step.** Each sensor first gets three statistics from its unlabeled recordings: a per-channel resting median ρ, a per-channel idle noise floor η (the 90th percentile of idle readings) and a high-load range q (the 99.9th percentile of contact). [Section 3.1](https://arxiv.org/pdf/2612.07347v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.07347v1#page=14)

| Step | Receives | Does | Passes on |
| --- | --- | --- | --- |
| Denoise | Raw glove window, 8 × 256 | Subtracts ρ and zeroes values that do not exceed η. | Active readings |
| Surface transport, no learned weights | Active readings divided by q, and both layouts registered on MANO | Splats each glove taxel onto mesh vertices with a geodesic Gaussian kernel (σ = 3 mm), then averages the vertices in each target taxel's patch. Target taxels outside the glove's coverage stay at zero. | Initial footprint s<sub>0</sub> on the XHand layout, summing to 1 |
| Scale calibration ω<sub>φ</sub> | Source log intensity ℓ<sub>a</sub> = log(1 + I), where I is the per-frame mean of the summed active readings in the region both sensors cover, plus each sensor's (μ, σ, γ) | Sends ℓ<sub>a</sub> to a shared scale through the inverse of the glove's map and back out through the XHand's map. Both are read from a cached 256-point monotone grid. | Target intensity I<sub>b</sub> = exp(ℓ<sub>b</sub>) − 1 |
| Footprint restoration f<sub>θ</sub> | s<sub>0</sub>, ℓ<sub>b</sub> and the XHand layout | Four Euler steps of a local-attention transformer pull the blurred mass back into a compact contact. | Restored footprint ŝ<sub>b</sub>, summing to 1 |
| Recombine | I<sub>b</sub>, ŝ<sub>b</sub>, and the XHand's ρ and η | Multiplies 8 · I<sub>b</sub> · ŝ<sub>b</sub>, zeroes values below η and adds ρ. A window with no contact in the shared region returns ρ alone. | 8-frame window in the XHand's 165 native channels |

Here (μ, σ, γ) are the median, the interdecile spread Q<sub>0.9</sub> − Q<sub>0.1</sub> and the asymmetry (Q<sub>0.9</sub> + Q<sub>0.1</sub> − 2Q<sub>0.5</sub>)/σ of the active log intensities. Transport alone already places 74.3% of single presses within 10 mm, but it spreads a press that natively covers 4.9 taxels over 62.6 target channels. A linear gain also overestimates strong contact: at the 90th percentile of the bulb recordings it gives 2.78 times the measured XHand contact total, against 1.09 times for TouchHub. The two networks exist to remove these two errors. [Fig. 3](https://arxiv.org/pdf/2612.07347v1#page=3) · [Section 4](https://arxiv.org/pdf/2612.07347v1#page=4)

**3. How the two networks are trained.** Both are trained on unlabeled recordings from four resistive skins and then frozen: Matrix (444 episodes, 77 min), a Wuji 2 robot hand wearing a Matrix skin (679 episodes, 332 min), Juqiao (587 episodes, 54 min) and Crocket (714 episodes, 47 min). Pretraining runs 20k steps at batch size 256 with AdamW at 10⁻³ and takes about 35 minutes per seed. [Algorithm 1](https://arxiv.org/pdf/2612.07347v1#page=14) · [Table 5](https://arxiv.org/pdf/2612.07347v1#page=12)

- *Footprint network f<sub>θ</sub>, self-supervised inside one sensor.* A clean footprint s<sub>1</sub> recorded on sensor d is transported to another layout d′ and back. The round trip reproduces the blur of cross-layout resampling while s<sub>1</sub> stays the exact target. Training adds 5% neighbor crosstalk and, on one third of samples, masks a random anatomical segment so the model learns to tell a blurred tail from an uninstrumented hole. The layout d′ can be a synthetic Poisson-disk layout sampled on MANO, so no second real glove is needed. For t drawn uniformly from 0 to 1, the network sees s<sub>t</sub> = (1 − t)s<sub>0</sub> + t·s<sub>1</sub> and predicts the clean endpoint, with an L1 loss against s<sub>1</sub> on covered channels. It has four local-attention blocks of width 128 with 4 heads. Each taxel is a token built from its 8-frame state, a coverage mask, its layout (Fourier 3D position, surface normal, MANO segment weights, log neighbor density), ℓ and t, and it attends only within 15 mm of geodesic distance, so opposing fingertips in a pinch cannot exchange signal.
- *Scale network ω<sub>φ</sub>, a scalar ODE.* Four FiLM blocks of width 256 (FiLM modulates a layer's features with a conditioning input) standardize ℓ by (μ, σ) and modulate the velocity dℓ/dt by γ and t. Training is conditional flow matching: for a sensor's standardized log intensity u and the pooled center e of its phase bucket, the network regresses the velocity u − e at the point (1 − t)e + t·u. A bucket groups windows by task, hand, progress bin and intensity band. Trajectories of a 1D ODE cannot cross, so the map from the shared scale to a sensor's intensity is strictly increasing and invertible, and weak-to-strong ordering is kept without paired presses.
- *Why shape is not matched across sensors.* Within one bucket, contact centroids on two different sensors lie 45–48 mm apart in 1-Wasserstein distance, against 8 mm between two halves of the same glove's data. Any map that matches the two distributions must therefore move contacts by at least that distance on average. The same buckets explain 95–98% of the variance of scalar log intensity, so distribution matching is used for intensity only. [Section 3.2](https://arxiv.org/pdf/2612.07347v1#page=4)

**4. Connecting a sensor that was not in pretraining.** The XHand and the Sharpa hand were connected with both networks frozen. The steps are to register the vendor CAD layout on MANO, extract ρ, η and q from unlabeled recordings, compute the shared-region quantiles and cache the grid. No paired contacts, scripted calibration motions or gradient steps are used. The only XHand and Sharpa recordings in the paper's device table are the robot policy demonstrations (245 and 166 episodes). How a robot hand's CAD is fitted to the human-shaped MANO surface is not specified beyond the use of raw vendor CAD or layout files. Conversion takes 0.12 ms per window on one L20 GPU. [Section 4.3](https://arxiv.org/pdf/2612.07347v1#page=4) · [Algorithm 2](https://arxiv.org/pdf/2612.07347v1#page=14)

**5. Policy training.** One Diffusion Policy is trained per hand and task. A Diffusion Policy produces a short sequence of future actions, an action chunk, by denoising it over several steps. [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

- *Inputs.* Overhead RGB goes through a GroupNorm ResNet-18. The 8-frame touch window goes through a per-channel temporal MLP (8 → 32 → 8) and a two-layer MLP (→ 256 → 128), with 10% channel dropout and gating at the 99th percentile of quiet windows. Proprioception is the third input.
- *Network and output.* A 6-layer Transformer of width 256 with 4 heads runs 10 denoising steps and predicts a 32-step chunk of relative wrist deltas and joint targets. An auxiliary head predicts the robot's touch 8 and 16 frames ahead with loss weight 0.5.
- *Co-training.* Robot and human samples are mixed 2 to 1 in batches of 96. For the bulb task this means 79 robot episodes (or 15 or 40 in the low-budget runs) and 150 converted Juqiao episodes. Human episodes use the raw human-hand video, wrist-tracker and fingertip-IK actions, and TouchHub's output as touch. Modality dropout is 40% for the camera, 10% for wrist state and 15% for tactile tokens. Training runs 235k–430k steps until validation plateaus, about 12–24 h on one RTX 4090.
- *Trained and frozen.* TouchHub's two networks stay frozen. The policy, its tactile input layer and the ResNet are trained (learning rate 10⁻⁴ for the policy and 10⁻⁵ for the ResNet). Whether the ResNet starts from pretrained weights is not specified.

**6. Running on the robot.** At deployment the policy reads only the robot's own skin, camera and proprioception. Because conversion happened before training, the authors state that deployment adds no network module and no runtime latency. Control is closed loop at 30 Hz on XHand and 15 Hz on Sharpa. Each prediction covers 32 steps and 16 are executed before the next one. The demonstration data are at 30 Hz, and the paper does not say how the 15 Hz Sharpa loop maps onto them. Rollouts start from a shared randomized distribution of initial poses, and the bulb task is to seat and rotate a threaded bulb until it lights. The paper does not specify policy inference latency, a time limit or stopping rule, the success criteria for the cup and whiteboard tasks, who judged success, or any recovery or human intervention during a rollout. On Sharpa, trials aborted by a pre-contact safety stop or sensor initialization were excluded and the first 30 valid trials were kept. The number excluded is not reported. [Table 7](https://arxiv.org/pdf/2612.07347v1#page=15) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=16)

## Evidence

The paper evaluates three things separately: signal fidelity on a physical rig, offline transfer to devices and datasets the networks had not seen, and closed-loop success on two real robot hands. There is no simulation. Baselines taken from earlier work are the authors' own adaptations to their taxel space or policy backbone, which the paper marks with "-style". [Section 5.1](https://arxiv.org/pdf/2612.07347v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.07347v1#page=12)

| Setting | Task and protocol | Comparison | Key result |
| --- | --- | --- | --- |
| **Physical rig, offline.** A 3D-printed rest-pose MANO right hand wears each of four resistive skins (Matrix 460 taxels, Wuji 2 320, Juqiao 256, Crocket 300) among three tracking cameras. | A tracked 16 mm stylus presses 144 sites. 12 ordered transfer directions, 1,140 test pairs plus composed two-finger pinches, 3 seeds. | Geometric transport alone and five adapted baselines. | False activation 0.534 → **0.076**, log-reading error 1.54 → **0.60**, 10 mm accuracy 0.743 → 0.731. [Table 1](https://arxiv.org/pdf/2612.07347v1#page=5) |
| **Same rig, unseen skins.** | Both knitted Matrix skins are held out and the networks are trained on the film gloves Juqiao and Crocket only. | Geometric transport. | 10 mm accuracy 0.745 → 0.729, false activation 0.568 → **0.062**, reading error 2.10 → **0.69**. [Table 2](https://arxiv.org/pdf/2612.07347v1#page=6) |
| **New devices, offline, no paired ground truth.** XHand 1 Pro, Sharpa W01 and the public glove data TouchScale, EgoExplorer and HumanTouch. | Frozen networks, vendor CAD and unlabeled recordings. Metrics are source-to-target 3D centroid drift and false activation. | Geometric transport. | XHand: drift 14.8 → 13.9 mm, false activation 0.399 → 0.081. Sharpa: 14.9 → 10.4 mm, 0.418 → 0.058. [Table 2](https://arxiv.org/pdf/2612.07347v1#page=6) |
| **Glove-to-reader transfer, offline.** | A contact-onset reader pretrained on 1,200 HumanTouch Matrix episodes is adapted to Juqiao, Crocket and ModuTech with 5, 10 or 20 labeled episodes per glove. The metric is accuracy in naming the finger that touches first. | Target glove only, thresholding and an FTP-1-style zone encoder. | At 20 episodes: TouchHub **0.481**, zone encoder 0.444, target glove only 0.426. [Fig. 7b](https://arxiv.org/pdf/2612.07347v1#page=7) |
| **Real robot, closed loop.** XHand 1 Pro (capacitive skin, 143 active taxels) and Sharpa W01 (fingertip force-norm grid, 300 active cells), overhead RGB. | Paper-cup unstacking, whiteboard wiping and light-bulb screwing. One Diffusion Policy per hand and task. | Five policies in the same backbone, listed below. | TouchHub **90–100%** in the six full-budget settings. [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) |

On the rig, 10 mm accuracy is the share of presses whose transferred contact centroid lands within 10 mm of the stylus tip, and the two-finger score requires both centroids of a pinch to do so. False activation is measured on live demonstrations for fingers that 12 tracked Manus joints show to have more than 15 mm of clearance. Log-reading error is the median absolute log difference between retargeted and measured readings for presses matched within 3 mm and by intensity rank, so it tests relative response without a load cell. The exact formula for false activation is not given in the paper. [Appendix B](https://arxiv.org/pdf/2612.07347v1#page=13)

| Rig method, 12 directions | 10 mm accuracy ↑ | Two-finger accuracy ↑ | False activation ↓ | Log-reading error ↓ |
| --- | --- | --- | --- | --- |
| Geometric transport | 0.743 | 0.388 | 0.534 | 1.54 |
| Transport + threshold | 0.679 | 0.282 | 0.102 | 0.93 |
| OpenTac-style | 0.620 | 0.288 | 0.082 | 0.86 |
| FACT-style | 0.173 | 0.046 | 0.546 | 1.42 |
| Transport + DFM | 0.074 | 0.122 | 0.678 | 2.83 |
| Transport + CycleGAN | 0.215 | 0.096 | 0.420 | 1.60 |
| TouchHub | 0.731 | 0.377 | **0.076** | **0.60** |
| Same-skin split-half reference | 0.775 | 0.438 | not reported | 0.17 |

TouchHub does not improve localization over plain geometry. Its gain is in spillover and scale, and its reading error of 0.60 remains above the same-skin reference of 0.17. The two distribution-matching baselines, DFM and CycleGAN, move contacts to other fingers. [Table 1](https://arxiv.org/pdf/2612.07347v1#page=5)

The real-robot table gives success rates in percent. Robot only trains on robot demonstrations, with robot touch as an input. Human only trains on human demonstrations. Human touch masked co-trains on both but masks the tactile tokens of human demonstrations and drops their auxiliary touch loss. Touch thresholding co-trains with human touch converted by surface transport with a fixed threshold in place of the two networks. The FTP-1-style zone encoder gives each glove and robot hand its own zone encoder without cross-sensor translation. It is rebuilt inside the authors' policy and is not the pretrained FTP-1 model. Co-trained policies share the same human demonstrations: 132 or 131 Crocket episodes for the cup, 133 or 132 Matrix episodes for the whiteboard and 150 Juqiao episodes for the bulb, on XHand or Sharpa. [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

| Policy | XHand 1 Pro: cup / board / bulb | Sharpa W01: cup / board / bulb |
| --- | --- | --- |
| Robot demonstrations | 82 / 84 / 79 | 44 / 62 / 60 |
| Rollouts per policy | 20 / 20 / 10 | 30 / 30 / 30 |
| Robot only | 50 / 55 / 60 | 0 / **100** / 40 |
| Human only | 35 / 25 / 30 | 0 / 0 / 30 |
| Human touch masked | 55 / 55 / 60 | 60 / 87 / 50 |
| Touch thresholding | 35 / 40 / 30 | **100** / 50 / 47 |
| FTP-1-style zone encoder | 60 / 60 / 70 | 57 / 80 / 47 |
| TouchHub | **100** / **90** / **90** | 90 / 97 / **93** |

TouchHub is above Human touch masked and the zone encoder in all six settings. It is not the top row on the Sharpa cup, where thresholding reached 100% against 90%, or on the Sharpa whiteboard, where Robot only reached 100% against 97%.

- **Intervals.** The paper reports 95% Wilson intervals. Examples are 100% [84–100] for TouchHub on the XHand cup, 90% [60–98] on the XHand bulb with 10 rollouts and 93% [79–98] on the Sharpa bulb.
- **Fewer robot demonstrations.** On the XHand bulb with 15, 40 and 79 robot demonstrations, TouchHub reached 80, 80 and 90%. Robot only reached 60, 50 and 60%, Human touch masked 50, 60 and 60%, thresholding 40, 60 and 30%, and the zone encoder 60, 60 and 70%. Pooled over the three budgets TouchHub succeeded in 25 of 30 rollouts, against 19 of 30 for the zone encoder (p = 0.14), 17 of 30 for Human touch masked and for Robot only (p = 0.047 each) and 13 of 30 for thresholding (p = 0.0028), by two-sided Fisher exact tests.
- **Sharpa bulb.** TouchHub succeeded in 28 of 30 rollouts, against 15 for Human touch masked (p = 3.7 × 10⁻⁴), 14 for thresholding and for the zone encoder, 12 for Robot only and 9 for Human only.
- **Does the policy use touch?** On held-out robot contact frames (341 for the XHand cup, 4,827 for the Sharpa bulb), shuffling the touch frames raised the contact-action L1 error by 32.9% and 6.9% for the TouchHub policy, by 8.8% and 4.4% for thresholding and by 6.0% and 0.4% for Robot only. This test is offline.
- **Ablations on the rig.** Without footprint restoration, false activation was 0.444 and reading error 1.37. Without scale calibration they were 0.235 and 0.68, and the full model gave 0.076 and 0.60. One Euler step instead of four gave a false activation of 0.151. Restoration trained across unpaired gloves dropped 10 mm accuracy to 0.115, while restoration trained with synthetic layouts only gave 0.729, 0.075 and 0.58. With 20 unlabeled contact windows the calibrator's reading error was 0.67, against 1.12 for a 1001-knot quantile table and 0.75 for linear log scaling. [Table 4](https://arxiv.org/pdf/2612.07347v1#page=8)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

TouchHub addresses the step that motion retargeting leaves open, which is making glove touch readable by a policy whose tactile input layer is the robot's own skin. The design to reuse is the split: carry contact location by geometry on a shared hand surface and confine learned distribution matching to a 1D intensity, because matching spatial distributions across sensors moved contacts to other fingers (10 mm accuracy 0.074 for DFM and 0.115 for cross-sensor restoration).

**Limitations stated by the authors.** Registration assumes a rest-pose hand, calibration matches the grasp-load distributions of two corpora and not force in Newtons, and the signal is scalar normal touch without shear.

**Limitations (my reading).** Every policy, including Robot only, reads robot touch, so Table 3 measures the value of converted human touch and not of touch itself, and on the two robot hands the conversion has no paired ground truth. [Section 5.6](https://arxiv.org/pdf/2612.07347v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.07347v1#page=8)

**Proposed check.** Human touch masked removes two things at once, the human tactile tokens and their auxiliary touch loss. On Sharpa bulb screwing, where the gap is largest (28 of 30 against 15 of 30), two more co-trained policies would separate them: one that takes converted human touch as input without the auxiliary loss on human episodes, and one that masks the input but keeps converted touch as the auxiliary target. [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

### Related Papers

- [What TouchScale learns from human hand pressure and video](/paper/p/2610.10288/)
- [How MT-HOI aligns human motion, touch and first-person video](/paper/p/2612.07365/)
- [How DexFIT transfers motion and pressure from a glove](/paper/p/2612.10136/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Human demonstration의 hand motion은 robot hand로 retargeting할 수 있지만 touch는 그것을 기록한 glove에 묶여 있다. Tactile glove와 robot skin은 taxel layout, coverage, response curve가 달라서, robot 자신의 skin을 읽는 policy에 glove reading을 그대로 넣을 수 없다. 기존 방법은 양쪽에 같은 hardware를 달거나 force calibration rig, paired contact, sensor별 encoder를 필요로 했다.
- **기여.** TouchHub는 8-frame glove window를 robot skin이 냈을 taxel별 scalar reading으로 바꾼다. 변환은 policy 학습 전에 offline으로 한 번만 하고, 새 glove나 robot hand는 3D taxel layout과 label 없는 기록만으로 gradient step 없이 연결한다.
- **Novelty.** Contact가 어디에 닿았는지는 geometry로, 얼마나 세게 읽히는지는 sensor의 특성으로 나눠 다룬다. 위치는 공통 MANO hand surface 위에서 학습 weight 없이 옮기고, sensor 내부에서만 학습한 transformer가 번진 contact footprint를 다시 모으며, monotone 1D calibrator가 response scale을 맞춘다.
- **검증.** Tracked stylus rig에서 resistive skin 4종 사이의 transfer 방향 12개를 평가했을 때, 닿지 않은 finger의 false activation이 0.534에서 0.076으로 줄었고 10 mm localization accuracy는 0.731로 geometry만 쓴 0.743과 비슷했다. Real robot인 XHand 1 Pro와 Sharpa W01에서는 변환한 glove demonstration으로 co-training한 policy가 세 task에서 success rate 90–100%를 기록했다(setting당 rollout 10–30회). Robot demonstration만 쓰면 0–100%, human touch를 mask하면 50–87%였다.
- **한계.** 다루는 signal은 sensor 단위로 된 taxel별 scalar 하나다. Shear, moment, Newton 단위의 force는 범위 밖이고, Sharpa W01의 input도 force magnitude를 pooling한 grid이지 6D wrench가 아니다. 두 robot hand에서는 변환 결과를 drift와 false activation으로만 확인했고, real robot setting 6개 중 2개에서는 baseline이 더 높았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

TouchHub는 data 수집과 policy 학습 사이에서 offline으로 실행하는 converter다. 8-frame glove window를 robot skin의 channel로 된 window로 바꾸며, robot은 TouchHub를 실행하지 않는다. 아래에서는 논문의 사례 하나를 기록부터 채점까지 따라간다. Juqiao glove로 기록한 human demonstration을 더해 XHand 1 Pro가 전구를 돌려 끼우는 light-bulb screwing이다. [Section 3](https://arxiv.org/pdf/2612.07347v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

**용어.** *Taxel*은 tactile skin의 sensing element 하나다. *MANO*는 사람 손의 parametric model이고, vertex 778개로 된 MANO mesh가 모든 glove와 robot skin을 register하는 공통 surface가 된다. *Geodesic* distance는 finger 사이의 허공을 가로지르지 않고 surface를 따라 잰 거리다. *Footprint*는 window의 reading을 그 합으로 나눈 값이어서, contact가 언제 어디에 있는지를 나타내고 세기는 담지 않는다.

**1. 무엇을 기록하는가.**

| Stream | Human demonstration | Robot demonstration |
| --- | --- | --- |
| Touch | Juqiao glove, resistive film taxel 256개. Taxel마다 calibration하지 않은 scalar 하나. | XHand 1 Pro: capacitive slot 165개 중 active 143개가 fingertip, phalanx, palm에 있다. Sharpa W01: SDK가 fingertip마다 60 × 60 × 3 force field를 주고, policy input은 그 Euclidean norm을 8 × 8 grid로 block-average한 값이다. 320 channel 중 active는 300개다. |
| Vision | 공용 workspace camera로 찍은 human hand의 overhead RGB를 그대로 쓴다. | Overhead RGB, 240 × 320(XHand) 또는 240 × 427(Sharpa). |
| Motion | 6-DoF wrist tracker의 delta와, Manus/EMF tracking에서 fingertip IK로 구한 joint target. | Proprioception과 action. XHand는 28-D(7 + 21), Sharpa는 29-D(7 + 22). |
| Episode | Speed filtering 뒤에 남긴 bulb episode 150개. | XHand의 bulb episode 79개. |

Tactile window는 60 Hz의 8 frame이고 policy data는 30 Hz다. 두 rate를 어떻게 맞췄는지는 논문에 명시되지 않았다. Robot arm의 model과 low-level controller, robot demonstration의 수집 방법, 7 + 21의 구성, Sharpa force field의 단위와 frame도 명시되지 않았다. 두 hand 모두 policy에 6D wrench를 넣지 않는다. [Table 5](https://arxiv.org/pdf/2612.07347v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.07347v1#page=15)

**2. 변환의 각 step.** 먼저 sensor마다 label 없는 기록에서 통계 세 가지를 구한다. Channel별 resting median ρ, channel별 idle noise floor η(idle reading의 90th percentile), high-load range q(contact의 99.9th percentile)다. [Section 3.1](https://arxiv.org/pdf/2612.07347v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.07347v1#page=14)

| Step | 받는 값 | 하는 일 | 넘기는 값 |
| --- | --- | --- | --- |
| Denoise | Raw glove window, 8 × 256 | ρ를 빼고 η를 넘지 않는 값은 0으로 만든다. | Active reading |
| Surface transport, 학습 weight 없음 | q로 나눈 active reading과 MANO에 register한 두 layout | Geodesic Gaussian kernel(σ = 3 mm)로 glove taxel을 mesh vertex에 splat한 뒤, target taxel의 patch마다 vertex 값을 평균한다. Glove의 coverage 밖에 있는 target taxel은 0으로 둔다. | XHand layout 위의 initial footprint s<sub>0</sub>, 합은 1 |
| Scale calibration ω<sub>φ</sub> | Source log intensity ℓ<sub>a</sub> = log(1 + I). I는 두 sensor가 함께 덮는 영역에서 active reading을 더한 값의 frame 평균이다. 여기에 sensor별 (μ, σ, γ)를 더한다. | Glove map의 inverse로 ℓ<sub>a</sub>를 shared scale에 보낸 뒤 XHand map으로 다시 꺼낸다. 두 map은 cache해 둔 256-point monotone grid에서 읽는다. | Target intensity I<sub>b</sub> = exp(ℓ<sub>b</sub>) − 1 |
| Footprint restoration f<sub>θ</sub> | s<sub>0</sub>, ℓ<sub>b</sub>, XHand layout | Local-attention transformer가 Euler 4 step으로 번진 mass를 좁은 contact로 다시 모은다. | 복원한 footprint ŝ<sub>b</sub>, 합은 1 |
| Recombine | I<sub>b</sub>, ŝ<sub>b</sub>, XHand의 ρ와 η | 8 · I<sub>b</sub> · ŝ<sub>b</sub>를 계산하고 η보다 작은 값은 0으로 만든 뒤 ρ를 더한다. Shared region에 contact가 없는 window는 ρ만 돌려준다. | XHand의 native channel 165개로 된 8-frame window |

여기서 (μ, σ, γ)는 active log intensity의 median, interdecile spread Q<sub>0.9</sub> − Q<sub>0.1</sub>, asymmetry (Q<sub>0.9</sub> + Q<sub>0.1</sub> − 2Q<sub>0.5</sub>)/σ다. Transport만으로도 single press의 74.3%가 10 mm 안에 놓이지만, 원래 taxel 4.9개를 덮는 press가 target channel 62.6개로 번진다. Linear gain은 강한 contact를 과대평가한다. Bulb 기록의 90th percentile에서 linear gain은 실측한 XHand contact total의 2.78배를 내고, TouchHub는 1.09배를 낸다. 두 network는 이 두 error를 없애려고 둔 것이다. [Fig. 3](https://arxiv.org/pdf/2612.07347v1#page=3) · [Section 4](https://arxiv.org/pdf/2612.07347v1#page=4)

**3. 두 network의 학습.** 두 network 모두 resistive skin 4종의 label 없는 기록으로 학습한 뒤 freeze한다. Matrix(444 episode, 77분), Matrix skin을 씌운 Wuji 2 robot hand(679 episode, 332분), Juqiao(587 episode, 54분), Crocket(714 episode, 47분)이다. Pretraining은 batch size 256, AdamW 10⁻³으로 20k step이며 seed당 약 35분이 걸린다. [Algorithm 1](https://arxiv.org/pdf/2612.07347v1#page=14) · [Table 5](https://arxiv.org/pdf/2612.07347v1#page=12)

- *Footprint network f<sub>θ</sub>, sensor 하나 안에서의 self-supervised learning.* Sensor d에서 기록한 깨끗한 footprint s<sub>1</sub>을 다른 layout d′로 transport했다가 되돌린다. 이 round trip은 layout 사이의 resampling blur를 재현하고, s<sub>1</sub>은 정확한 target으로 남는다. 학습 중에는 5% neighbor crosstalk를 넣고, sample의 3분의 1에서는 anatomical segment 하나를 무작위로 mask해서 model이 번진 꼬리와 sensor가 없는 구멍을 구분하게 한다. d′는 MANO 위에서 sampling한 synthetic Poisson-disk layout이어도 되므로 두 번째 실제 glove가 필요 없다. 0과 1 사이에서 균등하게 뽑은 t에 대해 network는 s<sub>t</sub> = (1 − t)s<sub>0</sub> + t·s<sub>1</sub>을 받아 깨끗한 endpoint를 예측하고, covered channel에서 s<sub>1</sub>과의 L1 loss로 학습한다. 구조는 width 128, 4 head의 local-attention block 4개다. Taxel 하나가 token 하나이고, 8-frame state, coverage mask, layout(Fourier 3D position, surface normal, MANO segment weight, log neighbor density), ℓ, t로 만든다. Attention은 geodesic distance 15 mm 안에서만 일어나므로 pinch에서 마주 보는 fingertip끼리 signal이 섞이지 않는다.
- *Scale network ω<sub>φ</sub>, scalar ODE.* Width 256의 FiLM block 4개(FiLM은 conditioning input으로 layer의 feature를 조절하는 방식이다)가 ℓ을 (μ, σ)로 standardize하고 velocity dℓ/dt를 γ와 t로 조절한다. 학습은 conditional flow matching이다. Sensor의 standardized log intensity u와 그 phase bucket의 pooled center e에 대해, network는 (1 − t)e + t·u 지점에서 velocity u − e를 regression한다. Bucket은 window를 task, hand, progress bin, intensity band로 묶은 것이다. 1D ODE의 trajectory는 서로 교차하지 않으므로 shared scale에서 sensor intensity로 가는 map은 strictly increasing이고 invertible하다. 그래서 paired press 없이도 약한 contact와 강한 contact의 순서가 유지된다.
- *Shape를 sensor 사이에서 맞추지 않는 이유.* 같은 bucket 안에서 서로 다른 두 sensor의 contact centroid 분포는 1-Wasserstein distance로 45–48 mm 떨어져 있고, 같은 glove의 data를 둘로 나누면 8 mm다. 따라서 두 분포를 맞추는 map은 contact를 평균적으로 적어도 그 거리만큼 옮기게 된다. 반면 같은 bucket이 scalar log intensity variance의 95–98%를 설명하므로 distribution matching은 intensity에만 쓴다. [Section 3.2](https://arxiv.org/pdf/2612.07347v1#page=4)

**4. Pretraining에 없던 sensor를 연결하기.** XHand와 Sharpa hand는 두 network를 freeze한 채로 연결했다. Vendor CAD layout을 MANO에 register하고, label 없는 기록에서 ρ, η, q를 뽑고, shared-region quantile을 계산해 grid를 cache하면 된다. Paired contact, scripted calibration motion, gradient step은 쓰지 않는다. 논문의 device table에 있는 XHand와 Sharpa 기록은 robot policy demonstration뿐이다(245 episode와 166 episode). 사람 손 모양인 MANO surface에 robot hand의 CAD를 어떻게 맞추는지는 raw vendor CAD나 layout file을 쓴다는 것 외에 명시되지 않았다. 변환은 L20 GPU 한 대에서 window당 0.12 ms가 걸린다. [Section 4.3](https://arxiv.org/pdf/2612.07347v1#page=4) · [Algorithm 2](https://arxiv.org/pdf/2612.07347v1#page=14)

**5. Policy 학습.** Hand와 task마다 Diffusion Policy 하나를 학습한다. Diffusion Policy는 짧은 미래 action sequence인 action chunk를 여러 step의 denoising으로 만든다. [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

- *Input.* Overhead RGB는 GroupNorm ResNet-18을 거친다. 8-frame touch window는 channel별 temporal MLP(8 → 32 → 8)와 2-layer MLP(→ 256 → 128)를 거치며, 10% channel dropout과 quiet window의 99th percentile gating을 적용한다. 세 번째 input은 proprioception이다.
- *Network와 output.* Width 256, 4 head의 6-layer Transformer가 denoising 10 step으로 relative wrist delta와 joint target의 32-step chunk를 예측한다. Auxiliary head는 8 frame과 16 frame 뒤의 robot touch를 예측하며 loss weight는 0.5다.
- *Co-training.* Robot sample과 human sample을 2 대 1로 섞고 batch size는 96이다. Bulb task에서는 robot episode 79개(low-budget 실험에서는 15개 또는 40개)와 변환한 Juqiao episode 150개를 쓴다. Human episode는 human hand video를 그대로 쓰고, action은 wrist tracker와 fingertip IK에서, touch는 TouchHub의 output에서 가져온다. Modality dropout은 camera 40%, wrist state 10%, tactile token 15%다. 학습은 validation이 plateau에 이를 때까지 235k–430k step이고 RTX 4090 한 대로 약 12–24시간이 걸린다.
- *학습하는 부분과 freeze하는 부분.* TouchHub의 두 network는 freeze한다. Policy, tactile input layer, ResNet은 학습한다(learning rate는 policy 10⁻⁴, ResNet 10⁻⁵). ResNet이 pretrained weight에서 시작하는지는 명시되지 않았다.

**6. Robot에서의 실행.** Deployment에서 policy는 robot 자신의 skin, camera, proprioception만 읽는다. 변환이 학습 전에 끝났으므로 deployment에 추가되는 network module과 runtime latency가 없다고 저자들은 밝힌다. Control은 closed loop이고 XHand는 30 Hz, Sharpa는 15 Hz다. 한 번에 32 step을 예측하고 16 step을 실행한 뒤 다시 예측한다. Demonstration data는 30 Hz인데, 15 Hz인 Sharpa의 loop가 여기에 어떻게 대응하는지는 명시되지 않았다. Rollout은 공유하는 randomized initial-pose distribution에서 시작하고, bulb task는 나사산이 있는 전구를 socket에 앉혀 불이 켜질 때까지 돌리는 것이다. Policy inference latency, 시간 제한이나 종료 규칙, cup과 whiteboard task의 성공 기준, 성공을 판정한 주체, rollout 중의 recovery나 사람의 개입은 논문에 명시되지 않았다. Sharpa에서는 contact 전의 safety stop이나 sensor initialization으로 중단된 trial을 빼고 처음 30개의 valid trial을 썼다. 제외한 trial의 수는 보고되지 않았다. [Table 7](https://arxiv.org/pdf/2612.07347v1#page=15) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=16)

## 검증 결과

논문은 세 가지를 따로 평가한다. Physical rig에서 잰 signal fidelity, network가 보지 못한 device와 dataset으로의 offline transfer, 그리고 real robot hand 두 종에서의 closed-loop success rate다. Simulation은 없다. 기존 연구에서 가져온 baseline은 저자들이 자신의 taxel space나 policy backbone에 맞춰 다시 구현한 것이고, 논문은 이를 "-style"로 표기한다. [Section 5.1](https://arxiv.org/pdf/2612.07347v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.07347v1#page=12)

| Setting | Task와 protocol | 비교 조건 | 핵심 결과 |
| --- | --- | --- | --- |
| **Physical rig, offline.** 3D print한 rest-pose MANO 오른손에 resistive skin 4종(Matrix 460 taxel, Wuji 2 320, Juqiao 256, Crocket 300)을 차례로 씌우고 tracking camera 3대로 본다. | Optical tracking한 16 mm stylus로 144개 site를 누른다. Transfer 방향 12개, test pair 1,140개와 합성한 two-finger pinch, seed 3개. | Geometric transport만 쓴 경우와 다시 구현한 baseline 5종. | False activation 0.534 → **0.076**, log-reading error 1.54 → **0.60**, 10 mm accuracy 0.743 → 0.731. [Table 1](https://arxiv.org/pdf/2612.07347v1#page=5) |
| **같은 rig, unseen skin.** | Knit 방식의 Matrix skin 2종을 모두 held-out으로 두고 film glove인 Juqiao와 Crocket만으로 network를 학습한다. | Geometric transport. | 10 mm accuracy 0.745 → 0.729, false activation 0.568 → **0.062**, reading error 2.10 → **0.69**. [Table 2](https://arxiv.org/pdf/2612.07347v1#page=6) |
| **새 device, offline, paired ground truth 없음.** XHand 1 Pro, Sharpa W01, 공개 glove data인 TouchScale, EgoExplorer, HumanTouch. | Freeze한 network, vendor CAD, label 없는 기록. Metric은 source-to-target 3D centroid drift와 false activation이다. | Geometric transport. | XHand: drift 14.8 → 13.9 mm, false activation 0.399 → 0.081. Sharpa: 14.9 → 10.4 mm, 0.418 → 0.058. [Table 2](https://arxiv.org/pdf/2612.07347v1#page=6) |
| **Glove-to-reader transfer, offline.** | HumanTouch Matrix episode 1,200개로 pretraining한 contact-onset reader를 Juqiao, Crocket, ModuTech에 glove당 labeled episode 5, 10, 20개로 적응시킨다. Metric은 처음 닿는 finger를 맞히는 accuracy다. | Target glove only, thresholding, FTP-1-style zone encoder. | 20 episode에서 TouchHub **0.481**, zone encoder 0.444, target glove only 0.426. [Fig. 7b](https://arxiv.org/pdf/2612.07347v1#page=7) |
| **Real robot, closed loop.** XHand 1 Pro(capacitive skin, active taxel 143개)와 Sharpa W01(fingertip force-norm grid, active cell 300개), overhead RGB. | Paper-cup unstacking, whiteboard wiping, light-bulb screwing. Hand와 task마다 Diffusion Policy 하나. | 같은 backbone의 policy 5종. 아래 표에 있다. | Full-budget setting 6개에서 TouchHub **90–100%**. [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) |

Rig에서 10 mm accuracy는 transfer한 contact centroid가 stylus tip에서 10 mm 안에 놓인 press의 비율이고, two-finger accuracy는 pinch의 두 centroid가 모두 그 조건을 만족해야 한다. False activation은 실제 demonstration에서, tracking한 Manus joint 12개로 clearance가 15 mm를 넘는다고 확인한 finger에 대해 잰다. Log-reading error는 3 mm 안에서 intensity rank까지 맞춘 press 쌍에 대해 retargeting한 reading과 실측 reading의 log 차이 절댓값의 median이다. 그래서 load cell 없이 상대적인 response를 본다. False activation의 정확한 계산식은 논문에 명시되지 않았다. [Appendix B](https://arxiv.org/pdf/2612.07347v1#page=13)

| Rig method, 12개 방향 | 10 mm accuracy ↑ | Two-finger accuracy ↑ | False activation ↓ | Log-reading error ↓ |
| --- | --- | --- | --- | --- |
| Geometric transport | 0.743 | 0.388 | 0.534 | 1.54 |
| Transport + threshold | 0.679 | 0.282 | 0.102 | 0.93 |
| OpenTac-style | 0.620 | 0.288 | 0.082 | 0.86 |
| FACT-style | 0.173 | 0.046 | 0.546 | 1.42 |
| Transport + DFM | 0.074 | 0.122 | 0.678 | 2.83 |
| Transport + CycleGAN | 0.215 | 0.096 | 0.420 | 1.60 |
| TouchHub | 0.731 | 0.377 | **0.076** | **0.60** |
| Same-skin split-half reference | 0.775 | 0.438 | 보고되지 않음 | 0.17 |

TouchHub는 geometry만 쓴 경우보다 localization을 높이지 않는다. 개선되는 것은 spillover와 scale이고, reading error 0.60은 same-skin reference인 0.17보다 여전히 크다. Distribution matching baseline인 DFM과 CycleGAN은 contact를 다른 finger로 옮긴다. [Table 1](https://arxiv.org/pdf/2612.07347v1#page=5)

Real robot 표의 값은 success rate(%)다. Robot only는 robot demonstration으로만 학습하며 robot touch는 input으로 쓴다. Human only는 human demonstration으로만 학습한다. Human touch masked는 둘 다로 co-training하되 human demonstration의 tactile token을 mask하고 그 auxiliary touch loss도 뺀다. Touch thresholding은 두 network 대신 surface transport에 고정 threshold를 적용해 변환한 human touch로 co-training한다. FTP-1-style zone encoder는 cross-sensor translation 없이 glove와 robot hand마다 별도의 zone encoder를 둔다. 저자들의 policy 안에 다시 구현한 것이고 pretrained FTP-1 model이 아니다. Co-training한 policy는 같은 human demonstration을 쓴다. XHand와 Sharpa 순서로 cup은 Crocket episode 132개와 131개, whiteboard는 Matrix episode 133개와 132개, bulb는 Juqiao episode 150개다. [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

| Policy | XHand 1 Pro: cup / board / bulb | Sharpa W01: cup / board / bulb |
| --- | --- | --- |
| Robot demonstration 수 | 82 / 84 / 79 | 44 / 62 / 60 |
| Policy당 rollout 수 | 20 / 20 / 10 | 30 / 30 / 30 |
| Robot only | 50 / 55 / 60 | 0 / **100** / 40 |
| Human only | 35 / 25 / 30 | 0 / 0 / 30 |
| Human touch masked | 55 / 55 / 60 | 60 / 87 / 50 |
| Touch thresholding | 35 / 40 / 30 | **100** / 50 / 47 |
| FTP-1-style zone encoder | 60 / 60 / 70 | 57 / 80 / 47 |
| TouchHub | **100** / **90** / **90** | 90 / 97 / **93** |

TouchHub는 setting 6개 모두에서 Human touch masked와 zone encoder보다 높다. 다만 Sharpa cup에서는 thresholding이 100%로 TouchHub의 90%보다 높았고, Sharpa whiteboard에서는 Robot only가 100%로 97%보다 높았다.

- **Interval.** 논문은 95% Wilson interval을 함께 보고한다. 예를 들어 XHand cup의 TouchHub는 100% [84–100], rollout 10회인 XHand bulb는 90% [60–98], Sharpa bulb는 93% [79–98]이다.
- **Robot demonstration이 적을 때.** XHand bulb에서 robot demonstration 15, 40, 79개로 학습하면 TouchHub는 80, 80, 90%였다. Robot only는 60, 50, 60%, Human touch masked는 50, 60, 60%, thresholding은 40, 60, 30%, zone encoder는 60, 60, 70%였다. 세 budget을 합치면 TouchHub는 rollout 30회 중 25회 성공했고, zone encoder는 19회(p = 0.14), Human touch masked와 Robot only는 각각 17회(p = 0.047), thresholding은 13회(p = 0.0028)였다. 검정은 two-sided Fisher exact test다.
- **Sharpa bulb.** TouchHub는 rollout 30회 중 28회 성공했다. Human touch masked는 15회(p = 3.7 × 10⁻⁴), thresholding과 zone encoder는 각각 14회, Robot only는 12회, Human only는 9회였다.
- **Policy가 touch를 쓰는가.** Held-out robot contact frame(XHand cup 341개, Sharpa bulb 4,827개)에서 touch frame의 순서를 섞으면 contact-action L1 error가 TouchHub policy에서 32.9%와 6.9%, thresholding에서 8.8%와 4.4%, Robot only에서 6.0%와 0.4% 늘었다. 이 test는 offline이다.
- **Rig에서의 ablation.** Footprint restoration을 빼면 false activation 0.444, reading error 1.37이었다. Scale calibration을 빼면 0.235와 0.68이고 전체 model은 0.076과 0.60이다. Euler step을 4번에서 1번으로 줄이면 false activation이 0.151이었다. Restoration을 unpaired glove 사이에서 학습하면 10 mm accuracy가 0.115로 떨어지고, synthetic layout만으로 학습하면 0.729, 0.075, 0.58이었다. Label 없는 contact window 20개만 쓸 때 calibrator의 reading error는 0.67로, 1001-knot quantile table의 1.12와 linear log scaling의 0.75보다 낮았다. [Table 4](https://arxiv.org/pdf/2612.07347v1#page=8)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

TouchHub가 겨냥한 것은 motion retargeting이 남겨 둔 단계, 즉 tactile input layer가 robot 자신의 skin인 policy가 glove touch를 읽을 수 있게 만드는 일이다. 가져갈 설계는 contact 위치를 공통 hand surface 위의 geometry로 옮기고 학습하는 distribution matching을 1D intensity에만 쓰는 분리인데, sensor 사이에서 spatial distribution을 맞추면 contact가 다른 finger로 옮겨 갔기 때문이다(10 mm accuracy가 DFM 0.074, cross-sensor restoration 0.115).

**저자가 밝힌 한계.** Registration은 rest-pose hand를 가정하고, calibration은 Newton 단위의 force가 아니라 두 corpus의 grasp-load distribution을 맞추며, signal은 shear가 없는 scalar normal touch다.

**한계(필자의 판단).** Robot only를 포함한 모든 policy가 robot touch를 읽으므로 Table 3은 touch 자체가 아니라 변환한 human touch의 가치를 잰 것이고, 두 robot hand에서는 변환 결과를 대조할 paired ground truth가 없다. [Section 5.6](https://arxiv.org/pdf/2612.07347v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.07347v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.07347v1#page=8)

**확인 제안.** Human touch masked는 human tactile token과 그 auxiliary touch loss를 한꺼번에 뺀다. 차이가 가장 큰 Sharpa bulb screwing(30회 중 28회와 15회)에서 co-training policy 두 개를 더 학습하면 둘을 가를 수 있다. 하나는 변환한 human touch를 input으로 받되 human episode의 auxiliary loss를 빼고, 다른 하나는 input은 mask하되 변환한 touch를 auxiliary target으로 남긴다. [Appendix D](https://arxiv.org/pdf/2612.07347v1#page=15)

### 관련 논문

- [TouchScale이 사람 손의 압력과 영상에서 학습한 정보](/paper/p/2610.10288/)
- [MT-HOI가 사람 동작과 촉각, 1인칭 영상의 시점을 맞추는 방법](/paper/p/2612.07365/)
- [DexFIT이 장갑의 움직임과 압력을 로봇 손으로 전달하는 원리](/paper/p/2612.10136/)
