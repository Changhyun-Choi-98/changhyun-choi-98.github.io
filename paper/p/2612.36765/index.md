---
layout: paper-brief
nav_exclude: true
section: paper
title: "CAFT: Unified Tactile Encoding with Contact-Anchored Force over Time"
description: "CAFT gives FTP-1 a history of fingertip forces. On UniVTAC, success rose from 66.67% to 95.33%. How much of that gain came from tactile pretraining?"
paper_id: arxiv:2612.36765
permalink: /paper/p/2612.36765/
comment_id: paper-2612.36765
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Yan Yang", "Tongyu Wei", "Siyuan Zhang", "Xuetao Xing", "Huaxia Xia"]
affiliations: ["Linkerbot (Beijing) Technology Co., Ltd., China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36765v1
aliases: ["CAFT", "Contact-Anchored Force over Time"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36765v1
summary: "On six simulated UniVTAC tasks, replacing the FTP-1 tactile input and tokenizers with CAFT raised mean success from 66.67% to 95.33%, with 93.50% attainable even without CAFT pretraining. On a real O6 hand, seven of the nine extra successes came from placing a bottle upright."
summary_ko: "UniVTAC 시뮬레이션 여섯 과제에서 FTP-1의 촉각 입력과 tokenizer를 CAFT로 바꾸면 평균 success rate가 66.67%에서 95.33%로 올랐다. CAFT pretraining을 생략해도 93.50%였고, 실물 O6에서 추가로 성공한 9회 중 7회는 병을 똑바로 세우는 과제에서 나왔다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, artifact.encoder, family.tactile-encoder, goal.success-improvement]
featured_tags: [family.tactile-encoder, modelname.ftp-1, signal.normal-force, bench.univtac, metric.real-robot-success-rate]
conditions:
  - label: "Pour Water pretraining · real O6 normal forces and G20 normal or three-axis estimates"
    source: "Sections 3.1–3.3, 4.4, Eqs. 1–10 and Table 8"
    tags: [methodrole.proposed-method, datasource.real-world-data, task.pouring, trainstage.pretraining, learning.self-supervised-learning, objective.reconstruction, backbone.cnn, backbone.transformer, fusion.concatenation, dataquality.calibration, dataquality.missingness]
    sensors:
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, signal.normal-force, origin.measured, use.training-target, stage.training-only]
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.normal-force, signal.3d-force, origin.estimated, use.training-target, stage.training-only]
  - label: "G20 calibration · per-fingertip ridge regression vs SDK force output · 164 training and 14 held-out episodes"
    source: "Section 4.2 and Appendix B.1, Table 7"
    tags: [methodrole.proposed-method, datasource.real-world-data, taskgen.force-estimation, mechanism.regression, learning.supervised-learning, protocol.offline-evaluation, dataquality.calibration, exposure.held-out, split.episode-split, metric.rmse, metric.r2]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, origin.measured, stage.offline-assessment]
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.3d-force, origin.estimated, stage.offline-assessment]
  - label: "Offline O6 Put Bottle · phase probe after O6 + G20 Pour Water pretraining, before and after adaptation"
    source: "Section 4.4 and Table 2"
    tags: [methodrole.proposed-method, taskgen.representation-probing, taskgen.classification, adapt.frozen-backbone, datasource.real-world-data, protocol.offline-evaluation, split.episode-split, exposure.held-out, transfer.cross-task-transfer, learning.self-supervised-learning]
    sensors: &o6_probe
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, signal.normal-force, origin.measured, stage.offline-assessment]
  - label: "Offline O6 Put Bottle · phase probe with O6-only pretraining and random initialization controls"
    source: "Section 4.4 and Table 2"
    tags: [methodrole.baseline, taskgen.representation-probing, taskgen.classification, adapt.frozen-backbone, datasource.real-world-data, protocol.offline-evaluation, split.episode-split, exposure.held-out]
    sensors: *o6_probe
  - label: "UniVTAC · six tasks · FTP-1 with sensor-specific tokenizers · mean 66.67%"
    source: "Sections 4.1, 4.3 and Tables 1, 3, 5–6"
    tags: [methodrole.baseline, modelname.ftp-1, evalenv.simulation, bench.univtac, eef.parallel-gripper, task.grasping, task.insertion, datasource.simulation-data, alignment.time-synchronized, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.data-matched, statistics.paired-trials, repro.seeds]
    sensors: &sim_images
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC · six tasks · CAFT + FTP-1 with two 9 × 8 force grids · mean 95.33%"
    source: "Figure 2, Tables 1, 3, 5–6 and Appendix A"
    base_model: modelname.ftp-1
    tags: [methodrole.proposed-method, adapt.module-addition, fusion.token-injection, evalenv.simulation, bench.univtac, eef.parallel-gripper, task.grasping, task.insertion, datasource.simulation-data, alignment.time-synchronized, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.data-matched, statistics.paired-trials, repro.seeds]
    sensors: &sim_forces
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.3d-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC · six tasks · UniVTAC-ACT* with rendered tactile images · mean 47.83%"
    source: "Tables 1, 5–6 and Appendix A"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, bench.univtac, eef.parallel-gripper, task.grasping, task.insertion, datasource.simulation-data, alignment.time-synchronized, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.data-matched, statistics.paired-trials, repro.seeds]
    sensors: *sim_images
  - label: "UniVTAC · six tasks · CAFT + UniVTAC-ACT* with temporal position embeddings · mean 60.00%"
    source: "Figure 2, Sections 3.2 and 4.1, Tables 1, 5–6"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, backbone.transformer, fusion.token-injection, evalenv.simulation, bench.univtac, eef.parallel-gripper, task.grasping, task.insertion, datasource.simulation-data, alignment.time-synchronized, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.data-matched, statistics.paired-trials, repro.seeds]
    sensors: *sim_forces
  - label: "UniVTAC · CAFT + FTP-1 without CAFT pretraining · mean 93.50%"
    source: "Section 4.5 and Table 3"
    tags: &sim_ablation [methodrole.ablation, modelname.ftp-1, evalenv.simulation, bench.univtac, eef.parallel-gripper, task.grasping, task.insertion, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, probe.controlled-ablation]
    sensors: *sim_forces
  - label: "UniVTAC · CAFT + FTP-1 without observation history · mean 85.67%"
    source: "Section 4.5 and Table 3"
    tags: *sim_ablation
    sensors: *sim_forces
  - label: "UniVTAC · FTP-1 with the image-specific sequence encoder in the no-force ablation · mean 83.67%"
    source: "Section 4.5, Table 3 and Appendix A.1"
    tags: *sim_ablation
    sensors: *sim_images
  - label: "Rokae arm and O6 · FTP-1 with head camera and wrist occlusion · Pour Water 8/20, Lift Bottle 1/20"
    source: "Sections 4.1, 4.6, Figure 5 and Tables 4, 10"
    tags: [methodrole.baseline, modelname.ftp-1, topic.dexterous-manipulation, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, task.grasping, object.occlusion, modality.proprioception, datasource.robot-demonstrations, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: &o6_head
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, signal.normal-force, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.head-camera, use.policy-input, stage.training-and-inference]
  - label: "Rokae arm and O6 · CAFT + FTP-1 with head camera and wrist occlusion · Pour Water 10/20, Lift Bottle 8/20"
    source: "Sections 4.1, 4.6, Figure 5 and Tables 4, 10"
    base_model: modelname.ftp-1
    tags: [methodrole.proposed-method, adapt.module-addition, topic.dexterous-manipulation, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, task.grasping, object.occlusion, modality.proprioception, datasource.robot-demonstrations, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_head
  - label: "Rokae arm and O6 · FTP-1 with chest camera · Blind grasp 14/20"
    source: "Sections 4.1, 4.6, Figure 3 and Tables 4, 10"
    tags: [methodrole.baseline, modelname.ftp-1, topic.dexterous-manipulation, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.grasping, task.pick-and-place, object.occlusion, modality.proprioception, datasource.robot-demonstrations, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: &o6_chest
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, signal.normal-force, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.egocentric, use.policy-input, stage.training-and-inference]
  - label: "Rokae arm and O6 · CAFT + FTP-1 with chest camera · Blind grasp 14/20"
    source: "Sections 4.1, 4.6, Figure 3 and Tables 4, 10"
    base_model: modelname.ftp-1
    tags: [methodrole.proposed-method, adapt.module-addition, topic.dexterous-manipulation, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.grasping, task.pick-and-place, object.occlusion, modality.proprioception, datasource.robot-demonstrations, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_chest
  - label: "Expanded O6 Pour Water · current observation · FTP-1 12/20"
    source: "Appendix C.2 and Tables 10–11"
    tags: [methodrole.baseline, modelname.ftp-1, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, object.occlusion, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_head
  - label: "Expanded O6 Pour Water · 9 frames at 30 Hz · CAFT + FTP-1 15/20"
    source: "Appendix C.2 and Tables 10–11"
    base_model: modelname.ftp-1
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.module-addition, trainstage.fine-tuning, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, object.occlusion, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_head
  - label: "Expanded O6 Pour Water · 16 frames at 30 Hz · frozen LingBot-Touch + FTP-1 14/20"
    source: "Appendix C.2 and Tables 9–11"
    tags: [methodrole.baseline, modelname.ftp-1, adapt.frozen-backbone, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, object.occlusion, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_head
  - label: "Expanded O6 Pour Water · 20 frames at 30 Hz · HTT + FTP-1 12/20"
    source: "Appendix C.2 and Tables 9–11"
    tags: [methodrole.baseline, modelname.ftp-1, trainstage.fine-tuning, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.pouring, object.occlusion, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, ablation.data-matched]
    sensors: *o6_head
figures:
  - image: /paper/p/2612.36765/images/fig2-encoder.png
    alt:
      en: "A shared spatial encoder maps force grids, masks and XYZ locations to tokens for FTP-1 or ACT."
      ko: "Force grid, mask, XYZ 위치를 받아 FTP-1 또는 ACT에 token을 넘기는 shared spatial encoder"
    caption:
      en: "Both masks lead to the same CNN. The diagram labels the first two columns t−1 and t−2. The chronological order in Eq. 9 puts older readings first. The policy uses one of the two branches."
      ko: "왼쪽의 두 mask에서 출발해 같은 CNN을 지나는 경로를 따라가 보자. 그림의 첫 두 열에는 t−1과 t−2가 차례로 적혀 있다. 식 9는 오래된 관측부터 배열하도록 명시한다. 마지막에는 두 policy 중 하나로 전달된다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.36765v1#page=4
  - image: /paper/p/2612.36765/images/fig5-robot.jpg
    alt:
      en: "O6 hand beside a bottle lying on a mat for Lift Bottle and an upright bottle beside a cup for Pour Water."
      ko: "왼쪽은 O6 손 앞에 병이 누워 있는 Lift Bottle, 오른쪽은 병과 컵이 나란히 선 Pour Water 실험 환경"
    caption:
      en: "Both tasks use the head camera with wrist occluders. In the left setup the final bottle orientation decides success. In the right one every drop must reach the cup."
      ko: "두 과제 모두 head camera를 쓰고 손목에 가림판을 단다. 왼쪽에서는 마지막에 병이 똑바로 서 있어야 하고, 오른쪽에서는 물을 흘리지 않고 컵에 전부 부어야 한다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.36765v1#page=13
  - image: /paper/p/2612.36765/images/fig4-phases.png
    alt:
      en: "Five O6 finger responses over time and a two-dimensional UMAP of one Pour Water episode colored by phase."
      ko: "O6 다섯 손가락의 시간별 반응과 Pour Water 한 episode의 feature를 phase별로 색칠한 2차원 UMAP"
    caption:
      en: "Match the green hold interval on the left to the curved group of green points on the right. Approach and release overlap in places. The colors were added after fitting the projection."
      ko: "왼쪽의 초록색 hold 구간이 오른쪽에서 휘어진 초록색 점 무리로 나타난다. Approach와 release는 일부 겹친다. 연구진은 projection을 학습한 뒤 phase별 색을 입혔다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.36765v1#page=8
---

## At a Glance

- **Problem.** A fingertip that measures only compression leaves two axes unknown. Filling them with zeros can tell a policy that the sensor actually measured zero shear.
- **Contribution.** CAFT lets one encoder read a history of forces from different sensors by recording where each reading came from and which components were available.
- **Novelty.** The encoder learns to reconstruct hidden measurements. A second mask keeps unavailable axes out of the loss, even when the entire latest frame is hidden.
- **Evidence.** Across six simulated UniVTAC tasks, FTP-1 averaged 66.67% success, CAFT + FTP-1 reached 95.33%, and the same integration without CAFT pretraining reached 93.50%.
- **Limitation.** The simulator supplies contact forces directly. On a real O6 hand, seven of the nine additional successes came from one task, setting a bottle upright.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can the hand tell about the bottle?

In **Pour Water**, a Rokae arm must lift a bottle and empty it into a cup. A plate at the wrist partly hides the contact between the fingers and bottle from the head camera. The policy still sees the scene, receives the robot’s own state and reads a piezoresistive array on each fingertip of the LinkerBot O6 hand. Suppose one sensing element goes from unloaded to compressed as the grasp closes. How much of that change can a second kind of sensor report in the same terms? [§4.1](https://arxiv.org/pdf/2612.36765v1#page=5) · [Appendix C.1](https://arxiv.org/pdf/2612.36765v1#page=13)

{% assign robot = page.figures[1] %}{% include paper-figure.html figure=robot lang="en" %}

For the O6, the manufacturer’s calibration returns a normal force in newtons for each sensing element, or **taxel**. CAFT writes the reading as (0, 0, fₙ), with compression positive. The contact normal defines z. Projecting the fingertip direction onto the tangent plane gives y, and x completes a right-handed frame. A separate position in meters identifies where the taxel sits relative to its own fingertip. This is the “anchor” in CAFT. Even if two taxels report equal loads, their positions distinguish where those loads act. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.36765v1#page=3)

The optical G20 sensor supplies another source of training examples. Each finger has a ridge regression that maps its entire normalized 12 × 12 × 3 deformation map to a force estimate with components Fx, Fy and the magnitude of Fz. A sample can expose the normal component alone or all three components. The dimensions describe the regression input. Reading them as 144 independent three-axis force measurements would overstate the resolution of the output. The physical robot trials use O6 touch throughout. [§3.3](https://arxiv.org/pdf/2612.36765v1#page=5) · [Appendix B.1](https://arxiv.org/pdf/2612.36765v1#page=12)

### Three meanings of zero

Consider an illustrative O6 taxel whose normal reading is exactly 0 N. The **availability mask** m records whether the hardware exposes each component and the measurement is valid. The **training mask** M hides a selected spatial cell. The encoder can see a component only where o = m × (1 − M). The distinction becomes clear if we follow that same reading through pretraining and deployment. [Eqs. 2–6](https://arxiv.org/pdf/2612.36765v1#page=4) · [Eq. 10](https://arxiv.org/pdf/2612.36765v1#page=5)

| Component at this taxel | m | M | o | What the model does |
| --- | ---: | ---: | ---: | --- |
| Unmeasured x or y during masking | 0 | 1 | 0 | Ignore the placeholder in both the input and loss |
| Measured z hidden in pretraining | 1 | 1 | 0 | Predict the hidden value, with zero as the target |
| Measured z during execution | 1 | 0 | 1 | Pass the features of a measured zero to the encoder |

CAFT divides force by a fixed scale Fref shared across sensors and clips the ratio to the interval from −1 to 1. It checks hardware saturation against each sensor’s own limit **before clipping**. The model divides fingertip coordinates by a fixed length scale. Force and position each get Fourier features, sine and cosine terms that let a network distinguish nearby values and locations. Multiplying the force features by o also suppresses the cosine terms that would otherwise survive at zero. The encoder sees the gated values, both m and o, the visible saturation flags and the position features. It gets no sensor ID. [§3.2](https://arxiv.org/pdf/2612.36765v1#page=4)

### How the latest force becomes a training target and then a policy input

The authors mix similar numbers of O6 and G20 windows from real Pour Water interactions. They hide each spatial cell in the earlier frames with probability 0.5 and hide the whole latest frame. A shared CNN processes each sensor’s native grid, preserving the layout of the taxels at its input. Adaptive average pooling and a linear projection turn each region into one fixed-width vector per time step. A causal Transformer processes each region’s sequence separately, so a token can use only its present and past. This leaves the latest token with location and availability information plus evidence from earlier contacts. [Eqs. 7–9](https://arxiv.org/pdf/2612.36765v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.36765v1#page=5)

A decoder for each sensor reconstructs its grid. Training minimizes the sum of squared errors on normalized components for which M × m equals one, divided by the number of those components. If the bottle loads an O6 taxel in the hidden frame, only the normal component contributes an error there. The authors discard both decoders after pretraining. During policy learning and execution, M is zero everywhere, so the newest valid force is visible again. [Eqs. 3 and 6](https://arxiv.org/pdf/2612.36765v1#page=4) · [Eq. 10](https://arxiv.org/pdf/2612.36765v1#page=5)

For L observations and R regions, the encoder returns an (L × R) × d array. Each row is a token of width d. It lists the oldest observation first and keeps regions in a fixed order within each observation. [The original FTP-1 assigns a tokenizer to each kind of sensor](/paper/p/2606.13102/). CAFT replaces those tokenizers. The tactile expert supplies keys and values to the action expert, and the policy can relate a changing load on one finger to the other fingers and the scene. In the alternative ACT integration, a projection and temporal position embeddings feed the policy Transformer. Each policy updates its copy of CAFT during a short warm-up, freezes it, then continues training the remaining parameters on the task demonstrations. [Fig. 2](https://arxiv.org/pdf/2612.36765v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.36765v1#page=11)

In the expanded Pour Water experiment, CAFT reads nine O6 frames sampled at 30 Hz. The oldest and newest readings span eight intervals, about 267 ms by my calculation. At the next policy observation the hand can supply the forces produced by the preceding motion. The paper leaves the interval between policy calls, action units and execution horizon unspecified. A 30 Hz tactile stream alone tells us little about how soon the robot can correct a tilt. [Appendix C.2](https://arxiv.org/pdf/2612.36765v1#page=14)

A trial counts only if the robot lifts the bottle and pours all the water into the cup without spilling. Even a secure grasp earns no credit if water remains in the bottle. CAFT + FTP-1 met the criterion in 15 of 20 trials in this expanded experiment. The authors report final outcomes without a breakdown of which failed attempts involved grasping, aiming or emptying the bottle. [Tables 10–11](https://arxiv.org/pdf/2612.36765v1#page=14)

## Evidence

### Why does Pour Water have two different scores?

The main hardware comparison uses the same 100 real demonstrations per task for both policies. The authors retrain on the robot data, match updates, batch size and checkpoint selection, and vary starting poses within a fixed workspace under matched conditions. Each cell counts successes in **20 real trials** with the Rokae arm and O6 fingertip arrays. The final column gives the change in percentage points. [§4.6, Table 4](https://arxiv.org/pdf/2612.36765v1#page=8) · [Trial protocol](https://arxiv.org/pdf/2612.36765v1#page=13) · [Table 10](https://arxiv.org/pdf/2612.36765v1#page=14)

| Physical task | Camera and required finish | FTP-1 | CAFT + FTP-1 | Change |
| --- | --- | ---: | ---: | ---: |
| Blind grasp | Chest, contents hidden · move the tennis ball to the target box | 14/20 | 14/20 | 0 pp |
| Pour Water | Head, wrist occluder · all water in cup, no spill | 8/20 | 10/20 | +10 pp |
| Lift Bottle | Head, wrist occluder · bottle ends upright | 1/20 | 8/20 | +35 pp |

The total rises from 23/60 (38.33%) to 32/60 (53.33%). Just lifting the bottle would fail the last row if it fell over on release. That row accounts for seven extra successes, leaving two across the other forty trials per policy. The authors call this comparison exploratory. Equal counts on the hidden ball leave the question of equivalence open. [Table 4 and §5](https://arxiv.org/pdf/2612.36765v1#page=8)

The expanded experiment uses **222 training episodes and 18 validation episodes** for Pour Water alone. All four policies start from the same FTP-1 checkpoint and use the checkpoint at update 30,000 with a global batch size of 64. They retain different tactile histories and training schedules. [Appendix C.2, Table 11](https://arxiv.org/pdf/2612.36765v1#page=14)

| O6 tactile pathway in FTP-1 | History at 30 Hz where applicable | Encoder treatment | Real successes |
| --- | --- | --- | ---: |
| Original | Current reading | Original pathway | 12/20 |
| CAFT | 9 frames | Joint warm-up, then frozen | 15/20 |
| LingBot-Touch | 16 frames | Frozen, estimated O6 geometry | 14/20 |
| HTT | 20 frames | Frozen for 500 updates, then fine-tuned at 0.1× learning rate | 12/20 |

The difference between CAFT and the original pathway here is 15 percentage points. The margin over LingBot-Touch is one trial. Both differences compare complete configurations, including their temporal context and pretrained encoders. Pooling these counts with the first experiment would mix policies trained on different demonstration sets.

### How much of the UniVTAC gain survives without pretraining?

In simulation, each GelSight Mini pad on a two-pad gripper has 52 surface nodes. Fixed bilinear weights distribute their simulated forces over a 9 × 8 grid while preserving the vector sum. A frame contains **2 × 9 × 8 × 3** values in newtons in the initial local frames of the pads. The simulator also renders marker images for the same frames, states and action targets. CAFT gets the nodal forces directly, bypassing the force estimation that a physical optical sensor would require. [Appendix A.1, Table 5](https://arxiv.org/pdf/2612.36765v1#page=11)

Within each policy family, the authors match training trajectories, update count and checkpoint selection. They reuse seeds 100000 through 100099 per task. Each task entry below counts successes out of 100 simulated episodes, and each mean weights all six tasks equally. The generalist reference rows in the paper have no such budget guarantee. [Table 1](https://arxiv.org/pdf/2612.36765v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.36765v1#page=11)

| UniVTAC simulation | FTP-1 | FTP-1 + CAFT | UniVTAC-ACT* | ACT + CAFT |
| --- | ---: | ---: | ---: | ---: |
| Lift Bottle | 97 | 98 | 64 | 65 |
| Pull-out Key | 48 | 99 | 51 | 48 |
| Lift Can | 65 | 97 | 26 | 32 |
| Put Bottle | 47 | 84 | 68 | 81 |
| Insert Hole | 64 | 97 | 22 | 35 |
| Insert Tube | 79 | 97 | 56 | 99 |
| Mean success rate | 66.67% | 95.33% | 47.83% | 60.00% |

Pull-out Key gains 51 percentage points with FTP-1 and loses three with ACT. ACT’s biggest gain comes on Insert Tube, up 43 points. Across the suite, the gains are 28.67 and 12.17 points respectively, calculated before rounding the means. The asterisk identifies the authors’ adapted ACT baseline. [§4.3](https://arxiv.org/pdf/2612.36765v1#page=7)

Now hold the FTP-1 policy family fixed. The following totals are my sums of the six task columns in [Table 3](https://arxiv.org/pdf/2612.36765v1#page=8). The last column returns to Pull-out Key, where the direction of the change depended on the policy family.

| UniVTAC tactile input and encoder | Successes | Mean | Pull-out Key |
| --- | ---: | ---: | ---: |
| Native FTP-1 | 400/600 | 66.67% | 48/100 |
| CAFT trained from scratch | 561/600 | 93.50% | 97/100 |
| CAFT without history | 514/600 | 85.67% | 73/100 |
| Raw images with a separate sequence encoder | 502/600 | 83.67% | 90/100 |
| Full CAFT | 572/600 | 95.33% | 99/100 |

With the CAFT architecture held fixed, tactile pretraining adds 11 successes across 600 simulated episodes, a gain of 1.83 percentage points. Removing history costs 58 successes, or 9.67 points, including 26 on Pull-out Key and none on Insert Tube. These are separate comparisons against the full system. Adding the differences would assume the effects are independent. Switching to raw images also changes the encoder, so the drop of 70 successes cannot be assigned to the force values alone. [§4.5](https://arxiv.org/pdf/2612.36765v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.36765v1#page=8)

### What did the physical sensors teach the encoder?

**Offline phase recognition.** After Pour Water pretraining, a linear classifier reads frozen features from ten held-out O6 Put Bottle episodes. The authors sample up to eight times per phase in each episode. They average the features in each window over time and fingers, standardize them and keep each episode in a single fold of five-fold cross-validation. They derive approach, grasp, hold and release labels from hand aperture and force, then check them manually. Balanced accuracy averages recall across those four phases. [§4.4, Table 2](https://arxiv.org/pdf/2612.36765v1#page=7)

Before adaptation, adding G20 to O6 pretraining raises balanced accuracy from 74.66% to 78.72%. After 1,000 masked reconstruction steps on Put Bottle, the scores are 73.09% and 76.19%, compared with 72.40% from a random start. The mixed-sensor model retains the lead even as its own score falls 2.53 points. This measures how easily a classifier can recover a phase that was itself labeled partly from force. A better score need not translate into a better pouring action.

{% assign phases = page.figures[2] %}{% include paper-figure.html figure=phases lang="en" %}

The plot shows a different task and aggregation. For Pour Water, the authors average over time within each finger and concatenate five vectors. They fit a two-dimensional UMAP projection to 4,303 windows from ten episodes and display 431 from one episode. The green arc illustrates structure during the hold. It has no random-initialization control. [Appendix D](https://arxiv.org/pdf/2612.36765v1#page=14)

**Hardware calibration.** G20 regression uses 164 calibration episodes and 14 held-out episodes. Mean absolute errors against the G20 SDK output are 0.053, 0.071 and 0.254 N for x, y and z. The validation set reaches only 11.174 N along z out of a nominal 30 N. Agreement with the same device’s software leaves absolute accuracy against an independent reference untested. [Table 7](https://arxiv.org/pdf/2612.36765v1#page=12)

## Further Analysis

For a sensor change, I would reuse the separation between what the hardware can measure and what the training procedure hides. It lets a single encoder learn from missing channels without penalizing a fingertip for failing to report shear.

**Limitation (my interpretation).** The history ablation leaves open whether the policy uses the order of force changes or simply benefits from more samples. [Table 3](https://arxiv.org/pdf/2612.36765v1#page=8)

**Proposed check.** On the expanded O6 Pour Water setup, hold the latest frame and policy fixed, shuffle only the preceding eight frames, and compare the first change in bottle tilt and spill-free completion across matched starts.

### Related Papers

- [How Explicit Contact Fields aligns sensors in two spatial dimensions and evaluates contact localization](/paper/p/2612.09141/)
- [How RoboTouch separates missing, saturated and delayed GelSight Mini images in FTP-1 bottle lifts](/paper/p/2612.24575/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 누르는 힘만 재는 손끝 센서에서는 두 접선 방향의 힘을 알 수 없다. 빈 두 칸을 0으로 채우면 policy가 실제로 전단력 0을 측정했다고 받아들일 수 있다.
- **기여.** CAFT는 힘을 어디에서 측정했는지, 어느 성분까지 관측할 수 있는지를 함께 기록해 하나의 encoder로 여러 센서의 힘 이력을 읽는다.
- **Novelty.** 최신 frame을 통째로 가리고 힘을 복원하도록 학습한다. 별도의 mask로 센서가 측정하지 못한 성분은 loss에서 제외한다.
- **검증.** UniVTAC 시뮬레이션 여섯 과제에서 평균 success rate는 FTP-1이 66.67%, CAFT + FTP-1이 95.33%였다. CAFT pretraining을 생략해도 93.50%였다.
- **한계.** 시뮬레이터가 접촉력을 직접 제공한다. 실물 O6에서 추가로 성공한 9회 중 7회는 병을 똑바로 세우는 한 과제에 집중됐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손끝으로 병의 어떤 상태를 읽을 수 있을까?

**Pour Water**에서 Rokae 로봇 팔은 병을 들어 컵에 물을 전부 부어야 한다. 손목의 가림판 때문에 head camera로는 손가락이 병에 닿는 부분이 일부 가려진다. Policy는 이 영상과 로봇 자신의 상태인 proprioception, LinkerBot O6 손의 각 손끝에 달린 압저항식 센서 배열을 함께 읽는다. 손을 오므리는 동안 한 측정점에 하중이 걸리기 시작했다고 하자. 원리가 다른 센서로도 이 변화를 같은 방식으로 표현하려면 어떤 정보가 필요할까? [§4.1](https://arxiv.org/pdf/2612.36765v1#page=5) · [부록 C.1](https://arxiv.org/pdf/2612.36765v1#page=13)

{% assign robot = page.figures[1] %}{% include paper-figure.html figure=robot lang="ko" %}

O6는 제조사가 제공한 calibration을 적용해 센서 배열의 각 측정점인 **taxel**에서 법선력을 뉴턴(N) 단위로 얻는다. CAFT는 압축 방향을 양으로 잡아 이 값을 (0, 0, fₙ)으로 적는다. 접촉면의 법선을 z축, 손끝 방향을 접평면에 투영한 방향을 y축으로 정하고 오른손 좌표계가 되도록 x축을 잡는다. 측정점의 위치는 해당 손끝을 기준으로 한 별도 좌표계에서 미터(m) 단위로 기록한다. 이 위치가 CAFT의 이름에 들어간 **anchor**다. 두 taxel에 똑같은 힘이 걸려도 손끝의 어느 부분을 눌렀는지 구별할 수 있다. [§3.1, 식 1](https://arxiv.org/pdf/2612.36765v1#page=3)

학습에는 광학식 G20에서 얻은 자료도 쓴다. 손가락마다 따로 맞춘 ridge regression이 정규화한 12 × 12 × 3 deformation map 전체를 읽고 Fx, Fy와 Fz의 절댓값을 추정한다. 샘플에 따라 법선 성분만 주어지거나 세 성분을 모두 쓸 수 있다. 12 × 12는 변형을 읽는 입력 격자의 크기다. 이를 독립적인 3축 힘 측정점 144개로 해석하면 측정 해상도를 과대평가하게 된다. 실제 로봇으로 물을 붓는 실험에서 손끝 촉각은 O6에서만 온다. [§3.3](https://arxiv.org/pdf/2612.36765v1#page=5) · [부록 B.1](https://arxiv.org/pdf/2612.36765v1#page=12)

### 같은 0이 세 가지 의미를 갖는 이유

설명을 위해 O6의 한 taxel이 법선력 0 N을 기록했다고 하자. **Availability mask** m은 센서가 해당 축의 힘을 제공하면서 측정값도 유효할 때 1이다. **Training mask** M은 학습을 위해 연구진이 일부러 가린 격자 칸에서 1이다. Encoder가 실제 값을 볼 수 있는지는 성분마다 o = m × (1 − M)으로 결정한다. 같은 taxel을 pretraining과 실행 시점에서 차례로 보면 두 mask가 맡은 역할이 드러난다. [식 2–6](https://arxiv.org/pdf/2612.36765v1#page=4) · [식 10](https://arxiv.org/pdf/2612.36765v1#page=5)

| 한 taxel의 성분과 조건 | m | M | o | 모델의 처리 |
| --- | ---: | ---: | ---: | --- |
| 원래 측정할 수 없는 x 또는 y를 가린 경우 | 0 | 1 | 0 | 자리를 채운 0을 입력과 loss 양쪽에서 제외 |
| Pretraining 중 측정한 z를 가린 경우 | 1 | 1 | 0 | 가린 값을 예측하고 실제 0을 정답으로 채점 |
| 실행 중 z가 0으로 측정된 경우 | 1 | 0 | 1 | 0을 측정했을 때의 feature를 encoder에 전달 |

CAFT는 모든 센서에 공통인 고정 기준값 Fref로 힘을 나누고 그 비율을 −1에서 1 사이로 자른다. 하드웨어 포화 여부는 **값을 자르기 전에** 각 센서 고유의 한계와 비교해 기록한다. 손끝 기준 위치도 고정된 길이 척도로 나눈다. 힘과 위치에는 가까운 값이나 지점을 구별할 수 있도록 사인과 코사인 항인 Fourier feature를 각각 붙인다. 힘이 0이어도 코사인 항은 남는다. 그래서 변환을 마친 힘 feature에 o를 곱해 관측할 수 없는 성분을 지운다. Encoder는 이렇게 처리한 힘과 m, o, 관측 가능한 축의 포화 여부, 위치 feature를 한꺼번에 받는다. 센서 ID는 주지 않는다. [§3.2](https://arxiv.org/pdf/2612.36765v1#page=4)

### 가장 최근의 힘이 학습 정답에서 policy 입력이 되기까지

연구진은 실제 Pour Water에서 수집한 O6와 G20의 관측 구간을 비슷한 개수로 섞었다. 과거 frame에서는 각 격자 칸을 0.5의 확률로 가리고 최신 frame은 전부 가린다. 센서 고유의 격자 배열을 유지한 채 공통 CNN을 통과시킨다. Adaptive average pooling과 linear projection을 거치면 시점마다 영역 하나가 고정 길이 벡터 하나로 바뀐다. 이어서 causal Transformer가 영역별로 시간 순서를 따라 읽는다. 각 token은 해당 시점과 그 이전의 관측만 참조할 수 있다. 최신 시점의 힘을 가려도 어느 위치에서 어느 축을 읽을 수 있는지와 그 전까지의 접촉 이력은 남는다. [식 7–9](https://arxiv.org/pdf/2612.36765v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.36765v1#page=5)

복원할 때는 센서별 decoder가 각자 원래 격자 크기에 맞춰 힘을 예측한다. M × m이 1인 성분에서만 정규화된 힘의 예측값과 실제 값 사이의 제곱오차를 더하고, 그 성분 수로 나눈 값을 최소화한다. 가려 둔 시점에 병이 O6의 한 taxel을 누르면 그 지점에서는 법선력의 예측 오차만 학습에 반영된다. Pretraining을 마치면 두 decoder를 모두 버린다. 이후 policy 학습과 실행에서는 모든 칸의 M을 0으로 두므로 최신 시점의 유효한 힘도 다시 볼 수 있다. [식 3, 6](https://arxiv.org/pdf/2612.36765v1#page=4) · [식 10](https://arxiv.org/pdf/2612.36765v1#page=5)

관측 시점이 L개이고 영역이 R개라면 policy가 받는 배열은 (L × R) × d 크기다. 한 행이 길이 d의 token 하나다. 오래된 시점부터 놓고 각 시점 안에서는 영역 순서를 고정한다. [기존 FTP-1은 센서 종류에 맞춰 서로 다른 tokenizer를 쓴다](/paper/p/2606.13102/). CAFT는 이 tokenizer 자리에 들어간다. Tactile expert가 action expert에 attention의 key와 value를 넘기면 policy는 한 손가락에 걸리는 힘의 변화를 다른 손가락의 상태와 장면에 연결할 수 있다. ACT에 붙일 때는 projection을 거치고 시간 위치를 나타내는 embedding을 더한 뒤 policy Transformer로 보낸다. 두 policy는 각각 같은 초기 CAFT를 가져와 짧은 warm-up 동안 함께 업데이트한다. 이후에는 encoder를 고정하고 나머지 학습 대상만 과제 시연에 맞춰 계속 업데이트한다. [그림 2](https://arxiv.org/pdf/2612.36765v1#page=4) · [표 6](https://arxiv.org/pdf/2612.36765v1#page=11)

시연 수를 늘린 Pour Water 추가 실험에서 CAFT는 30 Hz로 수집한 O6 관측 9장을 읽는다. 첫 관측과 마지막 관측 사이에는 여덟 간격이 있으므로 약 267 ms에 걸친 변화를 담는다(필자의 계산). 다음에 policy가 관측을 읽을 때는 직전 동작으로 바뀐 손끝 힘을 반영할 수 있다. 논문은 policy 호출 간격, action의 단위, 한 번에 예측하고 실행하는 길이를 명시하지 않았다. 촉각을 30 Hz로 읽는다는 사실만으로 병의 기울기를 얼마나 빨리 고칠 수 있는지는 알기 어렵다. [부록 C.2](https://arxiv.org/pdf/2612.36765v1#page=14)

로봇이 병을 들어 물을 한 방울도 흘리지 않고 컵에 전부 부어야 성공이다. 병을 안정적으로 쥐었어도 안에 물이 남았다면 점수를 얻지 못한다. 추가 실험에서 CAFT + FTP-1은 20회 중 15회 이 기준을 충족했다. 실패한 시도 중 병을 잡는 단계, 컵에 맞추는 단계, 병을 비우는 단계에서 각각 몇 번 문제가 생겼는지는 보고하지 않았다. [표 10–11](https://arxiv.org/pdf/2612.36765v1#page=14)

## 검증 결과

### Pour Water의 성공 횟수가 두 가지인 이유

본 실험에서는 두 policy가 과제마다 동일한 실물 시연 100개로 다시 학습했다. 연구진은 update 횟수, batch size, checkpoint 선택 규칙을 맞추고 고정된 작업 공간 안에서 초기 자세를 무작위로 바꾸되 두 policy의 시작 조건을 맞췄다. 아래는 Rokae 팔과 O6 손끝 센서로 과제와 policy 조합마다 **실물에서 20회** 시도한 결과다. 마지막 열은 success rate의 퍼센트포인트 차이다. [§4.6, 표 4](https://arxiv.org/pdf/2612.36765v1#page=8) · [실험 절차](https://arxiv.org/pdf/2612.36765v1#page=13) · [표 10](https://arxiv.org/pdf/2612.36765v1#page=14)

| 실물 과제 | 카메라와 최종 성공 조건 | FTP-1 | CAFT + FTP-1 | 차이 |
| --- | --- | ---: | ---: | ---: |
| Blind grasp | 가슴, 상자 안은 가려짐 · 테니스공을 목표 상자로 이동 | 14/20 | 14/20 | 0%p |
| Pour Water | 머리, 손목 가림판 · 흘리지 않고 컵에 전부 붓기 | 8/20 | 10/20 | +10%p |
| Lift Bottle | 머리, 손목 가림판 · 마지막에 병이 똑바로 서 있기 | 1/20 | 8/20 | +35%p |

합계는 23/60(38.33%)에서 32/60(53.33%)으로 올랐다. 마지막 행에서 병을 들어 올렸더라도 놓는 순간 넘어지면 실패다. 이 행에서만 성공 횟수가 7회 늘었고, 나머지 두 과제의 policy당 40회에서는 총 2회 늘었다. 저자들은 이번 비교를 탐색적 결과로 해석한다. 가려진 공을 꺼낸 횟수가 같아도 두 방법의 성능이 동등하다고 판정하기에는 표본이 작다. [표 4와 §5](https://arxiv.org/pdf/2612.36765v1#page=8)

추가 실험은 Pour Water에만 **학습 222개, 검증 18개 episode**를 썼다. 네 방법 모두 같은 FTP-1 checkpoint에서 출발해 global batch size 64로 30,000번 업데이트한 시점에 평가했다. 각 방법에서 원래 쓰던 촉각 이력 길이와 encoder 업데이트 방식은 서로 다르다. [부록 C.2, 표 11](https://arxiv.org/pdf/2612.36765v1#page=14)

| FTP-1의 O6 촉각 처리 방식 | 관측 길이(이력은 30 Hz) | Encoder 학습 조건 | 실물 성공 |
| --- | --- | --- | ---: |
| 기존 FTP-1 | 현재 관측 | 기존 경로 유지 | 12/20 |
| CAFT | 9장 | 함께 warm-up한 뒤 고정 | 15/20 |
| LingBot-Touch | 16장 | 고정, O6 측정점 위치 추정 | 14/20 |
| HTT | 20장 | 첫 500회 고정, 이후 학습률 0.1배로 fine-tuning | 12/20 |

이 조건에서 CAFT와 기존 FTP-1의 격차는 15%p이고 LingBot-Touch와는 한 번 차이다. 이 두 비교에는 관측 길이와 각자 가져온 pretrained encoder의 차이가 함께 들어 있다. 앞 표와 성공 횟수를 합치면 서로 다른 시연으로 학습한 policy의 결과를 섞게 된다.

### UniVTAC에서 pretraining을 빼도 얼마나 남을까?

시뮬레이션에서는 그리퍼 양쪽에 GelSight Mini 패드가 하나씩 있고 패드마다 표면 노드가 52개다. 고정된 bilinear 가중치로 노드의 힘을 9 × 8 격자에 분배하되 전체 힘의 벡터 합을 보존한다. 한 frame에 들어가는 **2 × 9 × 8 × 3**개 값은 각 패드의 초기 로컬 좌표계에서 표현한 힘이며 단위는 N이다. 같은 frame, 로봇 상태, action target에 맞춘 마커 영상도 렌더링한다. CAFT가 쓰는 힘은 시뮬레이터에서 직접 꺼낸다. 실물 광학식 센서를 쓸 때처럼 영상에서 힘을 추정하는 단계를 거치지 않는다. [부록 A.1, 표 5](https://arxiv.org/pdf/2612.36765v1#page=11)

연구진은 같은 policy 계열 안에서 학습 궤적, update 횟수, checkpoint 선택 규칙을 통제했다. 각 과제에서 100000부터 100099까지 같은 seed를 쓰고, 아래 각 칸에는 **시뮬레이션 100회 중 성공 횟수**를 기록했다. 마지막 행은 여섯 과제의 success rate에 같은 가중치를 준 평균이다. 원문에 참고용으로 함께 실린 다른 generalist policy까지 학습 예산을 맞춘 것은 아니다. [표 1](https://arxiv.org/pdf/2612.36765v1#page=6) · [표 6](https://arxiv.org/pdf/2612.36765v1#page=11)

| UniVTAC 시뮬레이션 | FTP-1 | FTP-1 + CAFT | UniVTAC-ACT* | ACT + CAFT |
| --- | ---: | ---: | ---: | ---: |
| Lift Bottle | 97 | 98 | 64 | 65 |
| Pull-out Key | 48 | 99 | 51 | 48 |
| Lift Can | 65 | 97 | 26 | 32 |
| Put Bottle | 47 | 84 | 68 | 81 |
| Insert Hole | 64 | 97 | 22 | 35 |
| Insert Tube | 79 | 97 | 56 | 99 |
| 평균 success rate | 66.67% | 95.33% | 47.83% | 60.00% |

Pull-out Key에서 CAFT를 붙이면 FTP-1은 51%p 오르지만 ACT는 3%p 떨어진다. ACT에서 가장 크게 개선된 과제는 43%p 오른 Insert Tube다. 반올림 전 평균으로 계산하면 여섯 과제 전체에서 FTP-1은 28.67%p, ACT는 12.17%p 올랐다. 별표는 저자들이 이 실험에 맞춰 조정한 ACT baseline을 뜻한다. [§4.3](https://arxiv.org/pdf/2612.36765v1#page=7)

이번에는 FTP-1으로 policy 계열을 고정한다. 아래 성공 횟수는 필자가 [표 3](https://arxiv.org/pdf/2612.36765v1#page=8)의 여섯 과제별 수치를 합산한 값이다. 마지막 열에는 앞에서 policy에 따라 변화 방향까지 뒤집힌 Pull-out Key를 따로 적었다.

| UniVTAC 촉각 입력과 encoder | 성공 횟수 | 평균 | Pull-out Key |
| --- | ---: | ---: | ---: |
| 기존 FTP-1 | 400/600 | 66.67% | 48/100 |
| CAFT를 처음부터 학습 | 561/600 | 93.50% | 97/100 |
| CAFT에서 관측 이력 제거 | 514/600 | 85.67% | 73/100 |
| 촉각 원영상과 별도 sequence encoder | 502/600 | 83.67% | 90/100 |
| 전체 CAFT | 572/600 | 95.33% | 99/100 |

CAFT 구조를 고정하고 촉각 pretraining을 추가하면 시뮬레이션 600회에서 성공 횟수가 11회 늘어 1.83%p 오른다. 전체 모델에서 이력을 빼면 성공 횟수가 58회 줄어 9.67%p 떨어진다. Pull-out Key에서만 26회가 줄었고 Insert Tube의 성공 횟수는 같았다. 두 차이는 각각 전체 모델과 비교한 값이다. 효과가 서로 독립적이라는 근거가 없으므로 둘을 더해 전체 개선 폭을 설명하기는 어렵다. 원영상을 쓰는 행은 encoder까지 바뀌어 성공 횟수가 70회 줄어든 원인을 힘의 유무 하나로 좁힐 수 없다. [§4.5](https://arxiv.org/pdf/2612.36765v1#page=7) · [표 3](https://arxiv.org/pdf/2612.36765v1#page=8)

### 실물 센서 두 종류로 학습한 효과는 어디에서 보일까?

**오프라인 phase 분류.** Pour Water로 pretraining을 마친 encoder를 고정하고, 따로 남겨 둔 O6 Put Bottle 10개 episode에서 뽑은 feature에 선형 분류기를 붙였다. 한 episode에서 동작 단계마다 최대 여덟 시점을 골랐다. 각 관측 구간의 feature를 시간과 손가락 두 축으로 평균 내고 표준화한 뒤, 한 episode의 샘플이 같은 fold에만 들어가도록 5-fold 교차 검증을 했다. 손을 벌린 정도와 촉각 힘으로 approach, grasp, hold, release를 나누고 사람이 검토했다. Balanced accuracy는 네 단계별 recall의 평균이다. [§4.4, 표 2](https://arxiv.org/pdf/2612.36765v1#page=7)

Put Bottle에 적응하기 전에는 O6 단독 pretraining의 74.66%에서 G20을 함께 쓴 78.72%로 올랐다. Put Bottle에서 masked reconstruction을 1,000번 더 학습한 뒤에는 각각 73.09%와 76.19%였고 무작위 초기화에서 시작한 경우는 72.40%였다. 두 센서를 함께 쓴 모델이 여전히 앞서지만 자기 자신의 적응 전 점수보다 2.53%p 낮아졌다. 이 평가는 정답을 정할 때부터 힘을 일부 활용한 동작 단계를 feature에서 얼마나 쉽게 읽을 수 있는지 본다. 분류 점수 상승이 곧 물을 더 잘 붓는다는 뜻은 아니다.

{% assign phases = page.figures[2] %}{% include paper-figure.html figure=phases lang="ko" %}

그림은 앞의 분류 실험과 과제도, feature를 합치는 방식도 다르다. Pour Water에서 손가락마다 시간축 평균을 내고 다섯 손가락의 벡터를 이어 붙인다. 열 개 episode의 관측 구간 4,303개로 2차원 UMAP projection을 맞춘 뒤 한 episode의 431개 구간을 표시했다. 초록색 곡선에서 병을 쥔 동안의 구조를 볼 수 있다. 무작위 초기화와 비교하는 대조군은 이 그림에 없다. [부록 D](https://arxiv.org/pdf/2612.36765v1#page=14)

**하드웨어 calibration.** G20의 회귀식을 맞출 때 164개 episode, 따로 검증할 때 14개를 썼다. G20 SDK 출력에 대한 평균 절대 오차는 x, y, z축 순서로 0.053, 0.071, 0.254 N이다. z축의 공칭 범위는 30 N까지지만 검증값은 최대 11.174 N이었다. 같은 장치의 소프트웨어 출력과 얼마나 일치하는지는 확인했지만 독립된 계측기를 기준으로 한 절대 정확도는 검증하지 않았다. [표 7](https://arxiv.org/pdf/2612.36765v1#page=12)

## 추가 분석

센서를 바꿔도 같은 encoder를 쓰고 싶다면 하드웨어가 측정할 수 있는 성분과 학습 중에 가린 성분을 나눠 기록하는 설계를 가져올 만하다. 전단력을 잴 수 없는 손끝에 전단력 예측 오차를 부과하지 않고도 다른 센서와 함께 학습할 수 있다.

**한계(필자의 판단).** 이력을 통째로 뺀 실험만으로는 policy가 힘이 변하는 순서를 활용했는지, 관측 수가 많아서 유리했는지 구분하기 어렵다. [표 3](https://arxiv.org/pdf/2612.36765v1#page=8)

**확인 제안.** 시연을 늘린 O6 Pour Water 조건에서 policy와 최신 frame을 고정하고 앞선 여덟 장의 순서만 섞어, 같은 시작 조건에서 병의 기울기가 처음 바뀌는 양과 물을 흘리지 않고 끝까지 부은 비율을 비교해 볼 수 있다.

### 관련 논문

- [Explicit Contact Fields가 센서를 2차원 공통 좌표에 맞추고 접촉 위치 오차를 재는 방법](/paper/p/2612.09141/)
- [RoboTouch가 FTP-1의 병 들기에서 GelSight Mini 영상의 누락·포화·지연을 나눠 시험한 방법](/paper/p/2612.24575/)
