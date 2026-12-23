---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexDual: Coordination-Aware and Contact-Guided Action Generation for High-DoF Bimanual Dexterous Manipulation"
description: "DexDual denoises selected fingers first. On five simulated DexJoCo tasks, success rose from 53.87% to 56.67% with contact weighting already in place."
paper_id: "arxiv:2612.36161"
permalink: /paper/p/2612.36161/
comment_id: "paper-2612.36161"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Di Wu", "Hongqing Liu", "Jiahao Zhu", "Wei Chai", "Xuetao Xing", "Huaxia Xia"]
affiliations: ["Linkerbot EvoLabs", "Southeast University", "Beihang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36161v1
aliases: ["DexDual", "Bimanual Collaboration Pattern Embedding", "Contact-Prediction-Guided Asynchronous Flow Matching"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36161v1
summary: "DexDual predicts when a finger will touch an object and starts denoising its motion earlier at those steps. With hand roles and contact weighting already in place, this schedule raised mean success from 53.87% to 56.67% on five simulated DexJoCo tasks under object randomization."
summary_ko: "DexDual은 손가락이 물체에 닿을 시점을 예측해 그때 필요한 관절 동작의 noise를 먼저 줄인다. 이미 양손의 역할과 접촉에 따른 loss 가중치를 반영한 모델에 이 순서를 적용하자 물체를 무작위화한 DexJoCo 시뮬레이션 5개 과제에서 평균 success rate가 53.87%에서 56.67%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, goal.success-improvement, evalcoverage.multi-embodiment-evaluation]
featured_tags: [armcount.bimanual, mechanism.flow-matching, granularity.per-finger, bench.dexjoco, metric.real-robot-success-rate]
conditions:
  - label: "DexDual · VLM, motion history and a five-pattern recognizer feed a two-hand action expert"
    source: "Fig. 2, §§III-A–B, pp. 2–3"
    tags: [methodrole.proposed-method, family.vla, family.vlm, backbone.transformer, backbone.mlp, adapt.module-addition, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, armcount.bimanual, eef.dexterous-hand, learning.imitation-learning, learning.supervised-learning, datasource.robot-demonstrations, dataunit.frame, collectionmethod.human-annotation]
    sensors:
      - [cameraview.egocentric, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
  - label: "DexDual · predicted finger contacts select local flow times for wrist and finger coordinates"
    source: "Fig. 2, §§III-D–E, Eqs. 2–3, pp. 3–4"
    tags: [methodrole.proposed-method, family.vla, mechanism.flow-matching, objective.velocity-prediction, inference.multi-step, inference.sampling, execution.action-chunking, armcount.bimanual, eef.dexterous-hand, granularity.per-finger, adapt.module-addition]
  - label: "DexJoCo · DexDual on five bimanual tasks with object or full randomization"
    source: "Fig. 1a, §§III-D and IV-A–B, Table I, ref. 17, pp. 1, 4–5, 7"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, sim.mujoco, bench.dexjoco, armcount.bimanual, eef.dexterous-hand, eefmodel.allegro-hand, morphology.four-finger, task.assembly, task.button-pressing, object.articulated-object, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, datasource.simulation-data, annotation.contact-label, mechanism.flow-matching]
    sensors:
      - [granularity.per-finger, signal.contact-binary, origin.simulated, use.training-target, stage.training-only]
  - label: "DexJoCo · published π₀.₅ results for object and full randomization"
    source: "Table I, π₀.₅ [13], p. 5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.dexjoco, armcount.bimanual, eefmodel.allegro-hand, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "DexJoCo · published Coordi-π, DP-T, ARPG and PointWAM reference rows with different task coverage"
    source: "Table I, pp. 4–5"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, armcount.bimanual, eefmodel.allegro-hand, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo · contact and non-contact gradient directions during π₀.₅ training"
    source: "§III-C, Eq. 1 and Fig. 3, pp. 3–4"
    tags: [methodrole.baseline, modelname.pi0-5, bench.dexjoco, datasource.simulation-data, probe.error-analysis, mechanism.flow-matching, objective.velocity-prediction]
  - label: "DexJoCo Obj · authors’ Coordi-π reproduction before adding the three components"
    source: "§IV-E, Table III, first row, p. 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, armcount.bimanual, eefmodel.allegro-hand, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo Obj · per-finger contact, role embeddings and asynchronous schedules"
    source: "§IV-E, Table III, rows 2–5, p. 5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.dexjoco, armcount.bimanual, eefmodel.allegro-hand, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, mechanism.flow-matching]
  - label: "DexJoCo-X · DexDual with LinkerHand on Microwave, Photo and iPad Unlock"
    source: "§IV-C, Table II, p. 5"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, mechanism.flow-matching]
  - label: "DexJoCo-X · reproduced Ego-Pi and Coordi-π with LinkerHand"
    source: "§IV-C, Table II, p. 5"
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Bench2Dex · DexDual on Fridge Wine Interhand Pour and Fridge Fruit Shelf Sorting"
    source: "§IV-D and Fig. 4, p. 5"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, scenario.multi-stage, task.pouring, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, mechanism.flow-matching]
  - label: "Bench2Dex · leaderboard π₀.₅ on the same two tasks"
    source: "§IV-D, Fig. 4 and ref. 1, pp. 5–6"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, bench.bench2dex, armcount.bimanual, scenario.multi-stage, task.pouring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Offline action reconstruction · synchronous, Contact First and Non-contact First"
    source: "§IV-F and Fig. 5, pp. 5–6"
    tags: [methodrole.ablation, protocol.offline-evaluation, probe.error-analysis, frame.wrist-frame, mechanism.flow-matching, annotation.contact-label, granularity.per-finger]
  - label: "Real demonstrations · VLM contact labels with human review"
    source: "§III-D, p. 4"
    tags: [methodrole.proposed-method, family.vlm, datasource.real-world-data, annotation.contact-label, collectionmethod.human-annotation]
    sensors:
      - [granularity.per-finger, signal.contact-binary, origin.estimated, use.training-target, stage.training-only]
  - label: "Real robot · DexDual on toy packing and cup stacking, 30 trials each"
    source: "§IV-G, Fig. 6, Table IV, p. 6"
    tags: [methodrole.proposed-method, family.vla, mechanism.flow-matching, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.pick-and-place, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Real robot · π₀.₅ on toy packing and cup stacking, 30 trials each"
    source: "§IV-G, Table IV, p. 6"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.36161/images/fig1a-contacts.png
    alt:
      en: "Microwave door angle and hand roles over time beside contact frequencies for eight Allegro fingers on five simulated tasks."
      ko: "전자레인지 문 각도와 양손의 역할 변화, 시뮬레이션 5개 과제에서 Allegro Hand 양쪽 손가락 8개의 접촉 빈도."
    caption:
      en: "Follow the changing roles as the microwave door opens, then read the Photograph row across hands. The two index fingers touch an object in 30.6% and 2.0% of frames."
      ko: "왼쪽에서는 전자레인지 문이 열릴 때 양손 역할이 바뀌는 순서를, 오른쪽 Photograph 행에서는 왼손과 오른손 검지가 물체에 닿은 frame 비율 30.6%와 2.0%를 비교해 보자."
    locator: "Fig. 1(a) · PDF p. 1"
    source: https://arxiv.org/pdf/2612.36161v1#page=1
  - image: /paper/p/2612.36161/images/fig2-dexdual.png
    alt:
      en: "A temporal MLP mixes hand-specific embeddings and an action expert branches into contact and velocity predictions for a 30-step chunk."
      ko: "Temporal MLP가 양손의 embedding을 조합하고 action expert가 30개 시점의 contact와 velocity를 예측하는 구조."
    caption:
      en: "Trace the two embedding tables into the interleaved action tokens. On the right, the contact head supplies joint weights for learning and assigns a local time to each group during generation."
      ko: "왼쪽 두 embedding 표에서 출발해 양손 action token에 더하는 경로를 보자. 오른쪽 contact head의 예측은 학습할 때 관절별 가중치를 정하고, 동작을 생성할 때 그룹별 local time을 정한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.36161v1#page=3
  - image: /paper/p/2612.36161/images/fig5-reconstruction.png
    alt:
      en: "Bar charts compare normalized action MSE and wrist-frame fingertip error for synchronous and two asynchronous denoising strategies."
      ko: "동기식과 두 가지 비동기식 denoising에서 normalized action MSE와 손목 좌표계의 fingertip error를 비교한 막대그래프."
    caption:
      en: "Both vertical axes have breaks. Read the labels above the two orange bars in the All group on the right to compare opposite orders, 11.86 and 11.61 mm."
      ko: "두 세로축 모두 중간 구간이 생략됐다. 오른쪽 All에서 생성 순서가 다른 두 주황색 막대 위의 수치를 읽으면 11.86 mm와 11.61 mm다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.36161v1#page=6
  - image: /paper/p/2612.36161/images/fig6-robot.png
    alt:
      en: "Paired robot hands place a toy in a box and lower the lid in the top row, then nest paper cups in the bottom row."
      ko: "위쪽은 두 로봇 손으로 장난감을 상자에 넣고 뚜껑을 덮는 장면이고 아래쪽은 종이컵을 포개는 장면이다."
    caption:
      en: "The middle frame in the lower row shows one hand supporting the stack as the other brings a cup down. Table IV counts complete trials for each task."
      ko: "아래 가운데에서 한 손은 포갠 컵을 받치고 다른 손은 컵을 내려놓는다. Table IV의 집계 단위는 과제별 trial 전체다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.36161v1#page=6
---

## At a Glance

- **Problem.** One hand can hold a camera for many frames while the other index finger touches the shutter briefly. Standard Flow Matching gives all joints equal weight and denoises them at the same pace.
- **Contribution.** DexDual estimates how the hands are working together now and which fingers will make contact at each future control step.
- **Novelty.** The two hands draw different embeddings from the same role probabilities. Predicted contact then controls both the cost of a joint error and how soon the model refines that joint.
- **Evidence.** On five simulated DexJoCo tasks under object randomization, changing the denoising schedule raised mean success from 53.87% to 56.67%. On a real robot, the complete policy stacked cups in 25/30 trials against 8/30 for π₀.₅.
- **Limitation.** The hardware trials compare entire policies. The test that reverses which fingers go first measures reconstruction error offline.

{% assign contact_map = page.figures[0] %}{% include paper-figure.html figure=contact_map lang="en" %}

## Mechanism

### Which hand holds the camera?

In the simulated Taking a Photo task, the left thumb touches an object in 30.9% of frames. The right index finger does so in just 2.0%. A policy that used those frequencies as fixed weights would give the index finger little influence even at the instant of the shutter press. What matters at that instant is whether the finger is about to touch, while the supporting hand keeps the camera steady. The heatmap gives frequencies over frames. The shutter example in the paper illustrates the decision the model has to make within one movement. [Fig. 1a](https://arxiv.org/pdf/2612.36161v1#page=1) · [§II and the shutter example](https://arxiv.org/pdf/2612.36161v1#page=3)

At a policy call, the vision-language model encodes an egocentric image, both wrist views, the instruction and robot state. The action expert receives cached attention keys and values. A second path takes pooled features over recent observations into a temporal MLP. A softmax assigns probabilities to five ways of using the hands. They can move an object together, have one hand stabilize it while the other operates it, act in sequence, work independently or leave one hand idle. A Gaussian mixture model supplies frame labels from demonstrations using motion clusters, relative poses, finger motion, activity across hands and the order of operations. People check the resulting assignments. [§III-B and Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3)

As the hands go from positioning the camera to pressing the shutter, more probability can shift toward Fix-and-Operate. Each hand has its own table of five learned vectors. Weighting both tables by the same distribution gives two vectors, one for each side. The model adds each vector and a hand identity embedding to the projected noisy action for that side. The Transformer receives the tokens in the order R₀, L₀, R₁, L₁ and so on. The same estimate of the task phase can thus condition the two hands differently. The mapping from pattern to motion is learned. [§II-A](https://arxiv.org/pdf/2612.36161v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

### How a finger gets a larger share of the loss

The illustrated output is a chunk of 30 control steps with 44 coordinates each. Flow Matching trains the expert to predict a velocity field that carries a noisy chunk toward a demonstrated action sequence. A contact head reads the same final-layer features as the velocity head. It predicts a probability for each finger at each future step. With two four-finger Allegro Hands this gives eight predictions per step. The simulator supplies finger–object contact labels. For real demonstrations a vision-language model labels images and people verify the labels. The inference diagram lists no measured fingertip force input. [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3) · [§III-D](https://arxiv.org/pdf/2612.36161v1#page=4)

At each step the model compares a finger's probability with the mean for its own hand. It scales the deviation by 0.5, increasing the weight above the mean and decreasing it below. All four joints of a finger share the adjustment. Equation 2 averages the weighted squared differences between predicted and target velocities over 44 × 30 entries and adds 0.1 times the binary cross-entropy for contact. The regression term updates the expert with gradients stopped at the weights. This blocks a shortcut in which the contact head could reduce the penalty on a badly predicted joint by lowering its probability. Contact classification still updates the head and the shared expert. [Eq. 2](https://arxiv.org/pdf/2612.36161v1#page=4)

The authors found a reason to distinguish those errors when training π₀.₅ on DexJoCo. On the same samples they computed separate update directions for joints of contacting and free fingers. At seven training checkpoints, 19–30% of comparable batches had negative cosine similarity between these directions. In such a batch a small step to improve one objective can hurt the other. This diagnostic leaves open which weighting works best. [Eq. 1](https://arxiv.org/pdf/2612.36161v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.36161v1#page=4)

### When does the index finger go first?

Consider illustrative right-hand probabilities of 0.1, 0.4, 0.2 and 0.1 for thumb through ring as the shutter approaches. Assume the left thumb already scores 0.8. The right index finger at 0.4 receives extra loss weight because its hand averages 0.2, yet it follows the left thumb during denoising. At a later step in the same chunk, a predicted 0.8 for the index puts its four joints in the leading group with both wrists. A finger joins that group at a contact probability of 0.5 or higher. If every finger on both hands falls below it at a step, all coordinates at that step denoise together. [§§III-D–E](https://arxiv.org/pdf/2612.36161v1#page=4)

The control step identifies a row of the chunk. Flow time measures progress in generating that row, running from 1 at pure noise to 0 at the target. For each row the expert's first pass on pure noise determines the groups. Training samples a global time u and uses the two local times below to construct a state with different noise levels. A second pass predicts velocities from that state. A sinusoidal encoding and a two-layer MLP feed the local time into the Transformer's adaptive normalization. [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.36161v1#page=4)

| Global time u, decreasing | Leading time | Following time |
| --- | --- | --- |
| 1 to 0.4 | u | min(1, u + 0.1) |
| 0.4 to 0.3 | 0.4u + 0.24 | 1.4u − 0.06 |
| 0.3 to 0 | 1.2u | 1.2u |

At inference the initial prediction sets the schedule for the chunk. Each Euler update multiplies a coordinate's predicted velocity by the change between consecutive local times. As u goes from 1 to 0.9, the local time for the pressing finger changes by −0.1 while a following finger stays at 1. From 0.4 to 0.3 the leader moves from 0.40 to 0.36 while the follower moves from 0.50 to 0.36. Both finish together at zero. While generating the other fingers, the network can use a more refined estimate of the pressing motion. An earlier update inside the model leaves the intended shutter press in its original row of the command sequence. [§III-E](https://arxiv.org/pdf/2612.36161v1#page=4)

DexJoCo scores whether the robot satisfies the task criterion in closed loop. Predicting contact with the shutter cannot by itself earn a success. The paper leaves the exact shutter test, how many rows execute before the next observation, the control frequency and any retry rule unspecified. It also omits the wrist command frame and units, the exact VLM checkpoint and which encoder weights were frozen. [§IV-A](https://arxiv.org/pdf/2612.36161v1#page=4)

## Evidence

### What did the schedule add on the camera task?

Table III starts with the authors’ reproduction of Coordi-π. Each row covers Tower of Hanoi, Taking a Photo, iPad Unlocking, Assembly and Microwave in DexJoCo simulation with object randomization. The last two rows show how often the policy actually completes the photo task. Both models have the hand embeddings, contact supervision and contact-dependent loss weights. The final row also changes flow time during training and sampling. [§IV-E and Table III](https://arxiv.org/pdf/2612.36161v1#page=5)

| DexJoCo Obj configuration | Photo | Assembly | Mean over five tasks |
| --- | ---: | ---: | ---: |
| Reproduced Coordi-π | 56.67% | 6.00% | 46.00% |
| Add finger contact alone | 59.33% | 2.00% | 50.53% |
| Add coordination alone | 62.67% | 0.67% | 51.33% |
| Both, synchronous | 63.33% | 8.00% | 53.87% |
| Both, asynchronous | 68.00% | 10.00% | 56.67% |

With contact weighting and coordination held fixed, asynchronous generation raised Photo success from 63.33% to 68.00% and the five-task mean by 2.80 percentage points. All five tasks improved in that comparison. Assembly shows why adding the separate gains can mislead. Each module alone scored below the reproduced baseline, yet together they reached 8% before the schedule changed. The paper gives no trial counts for the simulation results or uncertainty for these ablation rows. [Table III](https://arxiv.org/pdf/2612.36161v1#page=5)

### Would reversing the order also help?

The offline reconstruction test uses per-finger annotations to group both wrists and contacting joints together. It compares three schedules and computes fingertip positions by forward kinematics in the wrist frame. This frame lets a finger be close to its demonstrated position relative to the palm even if the entire hand would miss the camera. [§IV-F](https://arxiv.org/pdf/2612.36161v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.36161v1#page=6)

{% assign reconstruction = page.figures[2] %}{% include paper-figure.html figure=reconstruction lang="en" %}

Across all coordinates, normalized action MSE was 0.100 with synchronous updates, 0.086 with free fingers first and 0.083 with contact first. The authors report a 16.8% reduction for Contact First using the synchronous reference. Fingertip error fell from 12.95 to 11.61 mm, a 1.34 mm gain. Reversing the order also brought it down to 11.86 mm. Choosing which group leads accounts for a difference of 0.25 mm between the two asynchronous results. The paper gives no closed-loop success rate for the reversed order. [§IV-F and Fig. 5](https://arxiv.org/pdf/2612.36161v1#page=6)

### Where does the full policy succeed?

| Environment and task | Reference success | DexDual success | Source |
| --- | --- | --- | --- |
| Simulation, DexJoCo Allegro, five tasks, Obj / Full | π₀.₅ 31.9% / 18.3%, Coordi-π 51.3% / 32.3% | 56.67% / 41.73% | [Table I and §IV-B](https://arxiv.org/pdf/2612.36161v1#page=5) |
| Simulation, DexJoCo-X LinkerHand, three tasks | Ego-Pi 66.00%, Coordi-π 39.11% | 73.33% | [Table II](https://arxiv.org/pdf/2612.36161v1#page=5) |
| Simulation, Bench2Dex, wine pouring / fruit sorting | π₀.₅ 8.5% / 6.0% | 25.0% / 9.0% | [Fig. 4](https://arxiv.org/pdf/2612.36161v1#page=5) |
| Real robot, toy packing | π₀.₅ 5/30 (16.7%) | 16/30 (53.3%) | [Table IV](https://arxiv.org/pdf/2612.36161v1#page=6) |
| Real robot, cup stacking | π₀.₅ 8/30 (26.7%) | 25/30 (83.3%) | [Table IV](https://arxiv.org/pdf/2612.36161v1#page=6) |

Under object and full randomization, DexDual gains 24.77 and 23.43 percentage points over π₀.₅. Against the published Coordi-π row in Table I the gains narrow to 5.37 and 9.43 points. That reference differs from the reproduction in Table III. Its Photo score under object randomization is 72.0%, four points above DexDual. Under full randomization the order switches, 28.7% versus 35.3%. The largest DexDual gain over that reference comes on iPad Unlocking, from 28.0% to 44.7% under full randomization. With LinkerHand, Ego-Pi leads on iPad Unlock despite its lower average, 56.67% versus 51.33%. Whether the same weights transfer to a different hand remains open. [Abstract](https://arxiv.org/pdf/2612.36161v1#page=1) · [Tables I–II](https://arxiv.org/pdf/2612.36161v1#page=5)

Bench2Dex combines nominal, equivariant, invariant and combined settings for each of two multistage tasks. The π₀.₅ reference comes from a leaderboard snapshot. On hardware, packing yielded 11 additional successes in 30 attempts, about 36.7 percentage points using counts. Stacking yielded 17 more, about 56.7 points. Those gains apply to the complete policy. The authors give no hardware ablation of the schedule or model names for the physical arms and hands. [Fig. 4](https://arxiv.org/pdf/2612.36161v1#page=5) · [Fig. 6, Table IV and ref. 1](https://arxiv.org/pdf/2612.36161v1#page=6)

{% assign hardware = page.figures[3] %}{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

A useful design to borrow for brief contacts is the separation between a continuous loss weight and a discrete decision about when to refine a joint. The shutter finger can benefit from extra supervision even before it qualifies to lead.

**Limitation (authors).** The 0.5 threshold and the two schedules are fixed, and the authors leave their suitability across different tasks open. [§V](https://arxiv.org/pdf/2612.36161v1#page=6)

**Proposed check.** On identical camera layouts, train and evaluate both priority orders with the same demonstrations, contact predictor and number of Euler steps, then score shutter contact, camera stability and task completion separately.

### Related Papers

- [How HanToken shares four-step joint predictions across hands on DexJoCo](/paper/p/2612.12561/)
- [How EvoDex plans a contact for each finger and checks object motion after execution](/paper/p/2612.32395/)
- [How TACT uses measured fingertip forces to adjust the grip within a chunk](/paper/p/2612.14276/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 한 손이 카메라를 오래 잡고 있는 동안 반대편 검지는 잠깐 셔터에 닿는다. 일반적인 Flow Matching은 모든 관절의 오차에 같은 가중치를 주고 같은 속도로 noise를 걷어 낸다.
- **기여.** DexDual은 지금 양손이 어떻게 협력하고 있는지, 앞으로 각 제어 시점에 어떤 손가락이 물체에 닿을지 예측한다.
- **Novelty.** 양손이 같은 역할 확률을 받아 각자 다른 embedding을 만든다. 손가락별 접촉 예측으로 관절 오차의 가중치와 해당 관절을 먼저 처리할지 여부를 정한다.
- **검증.** 물체를 무작위화한 DexJoCo 시뮬레이션 5개 과제에서 denoising 순서를 바꾸자 평균 success rate가 53.87%에서 56.67%로 올랐다. 실물 로봇으로 컵을 쌓을 때 전체 모델은 30회 중 25회, π₀.₅는 8회 성공했다.
- **한계.** 실물에서는 완성된 policy끼리 비교했다. 어느 손가락을 먼저 처리할지 뒤집어 본 실험은 offline에서 동작 복원 오차를 측정했다.

{% assign contact_map = page.figures[0] %}{% include paper-figure.html figure=contact_map lang="ko" %}

## 작동 원리

### 어느 손이 카메라를 받치나

시뮬레이션의 Taking a Photo 과제에서 왼손 엄지가 물체에 닿은 frame은 전체의 30.9%다. 오른손 검지는 2.0%에 불과하다. 이 빈도를 그대로 고정 가중치로 쓰면 정작 셔터를 누르는 순간에도 검지의 오차가 학습에 거의 반영되지 않는다. 카메라를 받치는 손이 흔들리지 않는 동안 검지가 곧 물체에 닿을지 알아야 한다. 그림의 비율은 여러 frame에 걸쳐 집계한 통계다. 논문은 한 동작 안에서 매 순간 어떤 판단이 필요한지 보여 주려고 셔터를 예로 든다. [Fig. 1a](https://arxiv.org/pdf/2612.36161v1#page=1) · [§II와 셔터 사례](https://arxiv.org/pdf/2612.36161v1#page=3)

Policy를 호출하면 vision-language model이 1인칭 영상, 양쪽 손목에서 본 영상, 지시문과 로봇 상태를 인코딩한다. Action expert는 이때 저장한 attention의 key와 value를 받는다. 다른 경로에서는 최근 관측마다 추린 feature를 시간 순으로 temporal MLP에 넣는다. Softmax를 거치면 양손의 협력 방식 다섯 가지에 대한 확률이 나온다. 두 손으로 물체를 함께 옮기거나, 한 손으로 고정한 채 다른 손으로 조작하거나, 순서대로 일하거나, 서로 독립적으로 움직이거나, 한 손만 쓰는 경우다. 학습용 시연에서는 동작 군집, 상대 자세, 손가락 움직임, 양손의 활동 관계와 작업 순서를 바탕으로 Gaussian mixture model이 frame별 역할을 분류한다. 사람이 그 결과가 실제 시연과 맞는지 검토한다. [§III-B와 Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3)

양손으로 카메라의 위치를 맞추다가 셔터를 누를 때가 되면 한 손이 고정하고 다른 손이 조작하는 Fix-and-Operate의 확률이 높아질 수 있다. 모델은 양손에 각각 다섯 개의 학습 가능한 벡터를 둔다. 확률은 양손이 공유한다. 이 확률로 왼손 표와 오른손 표에서 따로 가중합을 구하면 벡터가 두 개 나온다. 각 손의 noisy action을 투영한 값에 왼손과 오른손을 구분하는 embedding과 방금 구한 벡터를 더한다. Transformer가 받는 순서는 R₀, L₀, R₁, L₁처럼 시점마다 두 손을 번갈아 배치한 형태다. 같은 협력 단계에서도 왼손과 오른손은 서로 다른 조건을 받는다. 각 역할에서 구체적으로 어떻게 움직일지는 모델이 학습한다. [§II-A](https://arxiv.org/pdf/2612.36161v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

### 어떤 손가락의 오차를 더 크게 반영하나

그림의 action chunk는 제어 시점 30개에 시점당 44차원이다. Flow Matching에서는 noise가 섞인 chunk를 시연 동작으로 옮길 때 어느 방향으로 얼마나 바꿀지 나타내는 velocity field를 학습한다. Action expert 마지막 층의 feature를 velocity head와 contact head가 함께 읽는다. Contact head는 미래의 각 시점에 손가락별로 접촉 확률을 하나씩 낸다. 네 손가락인 Allegro Hand 두 개를 쓰면 시점당 예측이 여덟 개다. 시뮬레이션에서는 물리 엔진이 손가락과 물체 사이의 접촉 label을 준다. 실물 시연은 vision-language model이 영상에서 접촉 여부를 분류하고 사람이 확인한다. 논문의 inference 입력에는 손끝에서 실측한 힘이 등장하지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3) · [§III-D](https://arxiv.org/pdf/2612.36161v1#page=4)

모델은 시점마다 각 손가락의 접촉 확률을 **같은 손의 평균**과 비교한다. 평균에서 벗어난 정도에 계수 0.5를 적용해 평균보다 높으면 가중치를 키우고 낮으면 줄인다. 한 손가락에 속한 관절 네 개의 가중치는 같다. 식 2에서는 예측 velocity와 목표 velocity의 차이를 제곱해 이 가중치를 곱한 뒤 44 × 30개 항목에 걸쳐 평균을 낸다. 여기에 접촉 분류용 binary cross-entropy의 0.1배를 더한다. 회귀 항의 gradient는 가중치에서 끊고 action expert를 갱신한다. 이러면 예측하기 어려운 관절의 접촉 확률부터 낮춰 회귀 오차에 붙는 벌점을 줄이는 길이 막힌다. 접촉 분류 loss는 contact head와 두 head가 공유하는 action expert를 모두 갱신한다. [식 2](https://arxiv.org/pdf/2612.36161v1#page=4)

접촉 유무에 따라 오차를 나눠 본 이유는 저자들이 DexJoCo에서 π₀.₅를 학습하며 관찰한 현상에 있다. 같은 표본에서 물체에 닿은 손가락과 닿지 않은 손가락의 관절을 나누고, 두 오차를 줄이려면 공통 파라미터를 각각 어느 방향으로 갱신해야 하는지 계산했다. 학습 도중 일곱 시점에서 두 방향의 cosine similarity가 음수인 경우는 비교 가능한 batch의 19~30%였다. 이런 batch에서는 한쪽 오차를 줄이는 방향으로 조금 움직이면 다른 쪽 오차가 커질 수 있다. 어떤 가중치가 가장 좋은지는 이 진단만으로 결정할 수 없다. [식 1](https://arxiv.org/pdf/2612.36161v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.36161v1#page=4)

### 검지는 언제 먼저 처리되나

셔터에 다가갈 때 오른손 엄지부터 약지까지의 예측값을 순서대로 0.1, 0.4, 0.2, 0.1로 놓아 보자. 왼손 엄지의 예측값은 이미 0.8이라고 가정한다. 모두 과정을 설명하기 위한 예시다. 오른손 검지의 확률 0.4는 오른손 평균 0.2보다 높아 loss 가중치가 커지지만, denoising에서는 왼손 엄지를 뒤따른다. 같은 chunk 안에서 나중에 셔터를 누를 시점의 검지 확률이 0.8이면 검지 관절 네 개도 양쪽 손목과 함께 먼저 처리된다. 선두 그룹에 들어가는 기준은 접촉 확률 0.5 이상이다. 양손의 모든 손가락에서 접촉 확률이 0.5 미만인 시점에는 모든 차원의 noise를 같은 속도로 걷어 낸다. [§§III-D–E](https://arxiv.org/pdf/2612.36161v1#page=4)

제어 시점은 chunk 안에서 몇 번째 행의 동작인지 나타낸다. 반면 flow time은 그 행을 얼마나 생성했는지 나타내며 순수한 noise일 때 1에서 목표 동작에 도달할 때 0으로 줄어든다. 학습 중에는 먼저 action expert에 순수한 noise를 넣어 각 행에서 어느 관절을 먼저 처리할지 정한다. 이어 전체에 공통으로 쓸 시각 u를 하나 뽑고 아래 식으로 두 그룹의 local time을 구한다. 이 값에 따라 관절마다 다른 양의 noise를 섞은 상태를 구성해 action expert를 다시 통과시키면 velocity 예측이 나온다. Local time은 사인과 코사인으로 인코딩하고 두 층의 MLP를 거쳐 Transformer의 adaptive normalization에 전달한다. [Fig. 2](https://arxiv.org/pdf/2612.36161v1#page=3) · [식 3](https://arxiv.org/pdf/2612.36161v1#page=4)

| 전체 시각 u가 줄어드는 구간 | 선두 그룹의 local time | 후속 그룹의 local time |
| --- | --- | --- |
| 1에서 0.4까지 | u | min(1, u + 0.1) |
| 0.4에서 0.3까지 | 0.4u + 0.24 | 1.4u − 0.06 |
| 0.3에서 0까지 | 1.2u | 1.2u |

Inference에서는 처음 나온 접촉 예측으로 chunk의 시간표를 정한다. Euler 방식으로 각 좌표를 갱신할 때는 예측한 velocity에 그 좌표의 다음 local time과 현재 값 사이의 차이를 곱한다. u가 1에서 0.9로 줄어들 때 셔터를 누를 검지의 시간 변화량은 −0.1이고 뒤따르는 손가락의 시간은 1에 머문다. u가 0.4에서 0.3으로 줄어드는 구간에서는 선두가 0.40에서 0.36까지 움직일 동안 후속 그룹은 0.50에서 0.36까지 따라잡는다. 이후 두 그룹은 함께 0에 도달한다. 모델은 다른 손가락의 동작을 생성하면서 noise가 더 적은 검지 동작을 참조할 수 있다. 모델 안에서 검지를 먼저 갱신해도 로봇에 보낼 동작열에서 셔터를 누르는 행은 그대로다. [§III-E](https://arxiv.org/pdf/2612.36161v1#page=4)

DexJoCo에서는 로봇을 closed loop로 실행해 과제의 성공 조건을 만족했는지 채점한다. 검지가 셔터에 닿으리라는 예측만으로는 성공으로 집계되지 않는다. 논문은 셔터를 눌렀다고 판정하는 세부 조건, 몇 행을 실행한 뒤 다시 관측하는지, 제어 주기와 재시도 규칙을 밝히지 않았다. 손목 명령의 좌표계와 단위, 정확한 VLM checkpoint와 encoder 가중치의 고정 범위도 명시하지 않았다. [§IV-A](https://arxiv.org/pdf/2612.36161v1#page=4)

## 검증 결과

### 사진 찍기에서 생성 순서를 바꾼 효과는 얼마인가

Table III의 출발점은 저자들이 직접 재현한 Coordi-π다. 물체를 무작위화한 DexJoCo 시뮬레이션에서 하노이의 탑, 사진 찍기, iPad 잠금 해제, 조립, 전자레인지의 다섯 과제를 공통으로 평가했다. 생성 순서가 사진 찍기 과제의 완료에 얼마나 보탬이 되는지 보려면 마지막 두 행을 비교하면 된다. 양쪽 모두 손별 embedding, 접촉 supervision과 접촉에 따른 loss 가중치를 이미 쓴다. 마지막 행에서는 학습과 sampling에서 그룹마다 flow time을 달리한다. [§IV-E와 Table III](https://arxiv.org/pdf/2612.36161v1#page=5)

| DexJoCo Obj 조건 | 사진 찍기 | 조립 | 5개 과제 평균 |
| --- | ---: | ---: | ---: |
| 저자들이 재현한 Coordi-π | 56.67% | 6.00% | 46.00% |
| 손가락별 접촉만 추가 | 59.33% | 2.00% | 50.53% |
| 양손 협력 정보만 추가 | 62.67% | 0.67% | 51.33% |
| 둘 다 적용하고 동기식으로 생성 | 63.33% | 8.00% | 53.87% |
| 둘 다 적용하고 비동기식으로 생성 | 68.00% | 10.00% | 56.67% |

접촉에 따른 가중치와 양손 협력 정보를 유지한 채 비동기식으로 바꾸자 사진 찍기의 success rate는 63.33%에서 68.00%로 올랐고, 5개 과제 평균은 2.80%p 높아졌다. 이 비교에서는 다섯 과제가 모두 개선됐다. 조립을 보면 각 모듈의 효과를 단순히 더할 수 없는 이유가 드러난다. 하나씩 넣었을 때는 둘 다 재현한 기준 모델보다 낮았지만 함께 쓰면 생성 순서를 바꾸기 전에도 8%까지 올라갔다. 논문은 시뮬레이션의 trial 수와 이 ablation의 불확실성 범위를 보고하지 않았다. [Table III](https://arxiv.org/pdf/2612.36161v1#page=5)

### 순서를 뒤집어도 오차가 줄어들까

Offline 동작 복원 실험에서는 손가락별 접촉 annotation을 사용해 양쪽 손목과 물체에 닿은 손가락의 관절을 한 그룹으로 묶었다. 세 가지 시간표를 비교하고 forward kinematics로 손목 좌표계에서의 손끝 위치를 계산했다. 이 좌표계에서는 손 전체가 카메라를 빗나갈 만큼 이동해도 손바닥 기준으로 손가락 자세가 시연과 비슷하면 손끝 오차가 작을 수 있다. [§IV-F](https://arxiv.org/pdf/2612.36161v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.36161v1#page=6)

{% assign reconstruction = page.figures[2] %}{% include paper-figure.html figure=reconstruction lang="ko" %}

전체 좌표의 normalized action MSE는 동기식 0.100, 접촉하지 않는 손가락부터 처리하면 0.086, 접촉하는 쪽부터 처리하면 0.083이었다. 저자들은 동기식 대비 Contact First의 감소율을 16.8%로 보고했다. 손끝 오차는 12.95 mm에서 11.61 mm로 1.34 mm 줄었다. 순서를 뒤집어도 11.86 mm까지 줄었다. 어느 그룹을 먼저 처리할지에 따른 두 비동기식 결과의 차이는 0.25 mm다. 순서를 뒤집은 조건의 closed-loop success rate는 보고하지 않았다. [§IV-F와 Fig. 5](https://arxiv.org/pdf/2612.36161v1#page=6)

### 전체 policy가 성공한 조건은 어디까지인가

| 환경과 과제 | 비교군 success rate | DexDual success rate | 근거 |
| --- | --- | --- | --- |
| 시뮬레이션, DexJoCo Allegro, 5개 과제, 물체 / 전체 무작위화 | π₀.₅ 31.9% / 18.3%, Coordi-π 51.3% / 32.3% | 56.67% / 41.73% | [Table I과 §IV-B](https://arxiv.org/pdf/2612.36161v1#page=5) |
| 시뮬레이션, DexJoCo-X LinkerHand, 3개 과제 | Ego-Pi 66.00%, Coordi-π 39.11% | 73.33% | [Table II](https://arxiv.org/pdf/2612.36161v1#page=5) |
| 시뮬레이션, Bench2Dex, 와인 따르기 / 과일 정리 | π₀.₅ 8.5% / 6.0% | 25.0% / 9.0% | [Fig. 4](https://arxiv.org/pdf/2612.36161v1#page=5) |
| 실물 로봇, 장난감 포장 | π₀.₅ 5/30 (16.7%) | 16/30 (53.3%) | [Table IV](https://arxiv.org/pdf/2612.36161v1#page=6) |
| 실물 로봇, 컵 쌓기 | π₀.₅ 8/30 (26.7%) | 25/30 (83.3%) | [Table IV](https://arxiv.org/pdf/2612.36161v1#page=6) |

물체 무작위화와 전체 무작위화에서 DexDual이 π₀.₅보다 앞선 폭은 각각 24.77%p와 23.43%p다. Table I이 인용한 Coordi-π와 비교하면 5.37%p와 9.43%p로 좁혀진다. 이 비교군은 Table III에서 저자들이 재현한 모델과 구분해야 한다. 물체를 무작위화한 사진 찍기에서 기존 논문의 Coordi-π는 72.0%로 DexDual보다 4%p 높다. 전체 무작위화에서는 28.7% 대 35.3%로 순서가 바뀐다. 이 비교군에 비해 DexDual이 가장 크게 앞선 과제는 iPad 잠금 해제로, 전체 무작위화에서 28.0%에서 44.7%로 올랐다. 그러나 LinkerHand에서는 평균이 더 낮은 Ego-Pi가 iPad 잠금 해제만 보면 56.67%로 DexDual의 51.33%보다 높다. 재학습 없이 다른 손에 전이할 수 있는지는 이 실험만으로 판단하기 어렵다. [초록](https://arxiv.org/pdf/2612.36161v1#page=1) · [Tables I–II](https://arxiv.org/pdf/2612.36161v1#page=5)

Bench2Dex에서는 여러 단계를 거치는 두 과제에서 각각 기본 조건, equivariant, invariant, 두 변화를 합친 조건의 결과를 집계했다. π₀.₅ 결과는 leaderboard의 특정 시점 기록에서 가져왔다. 실물 실험에서는 각 방법으로 30회씩 시도할 때 포장 성공이 11회, 컵 쌓기 성공이 17회 더 많았다. 횟수로 계산하면 각각 약 36.7%p, 56.7%p 차이다. 이는 전체 policy 간의 차이다. 저자들은 실물에서 생성 순서만 바꾼 실험이나 사용한 팔과 손의 모델명은 보고하지 않았다. [Fig. 4](https://arxiv.org/pdf/2612.36161v1#page=5) · [Fig. 6, Table IV와 참고문헌 1](https://arxiv.org/pdf/2612.36161v1#page=6)

{% assign hardware = page.figures[3] %}{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

짧은 접촉이 중요한 과제에 가져갈 만한 설계는 연속적으로 바뀌는 loss 가중치와 관절을 먼저 처리할지 정하는 이산적인 결정을 분리한 점이다. 셔터를 누를 검지가 선두 그룹에 들어갈 정도로 접촉 확률이 높아지기 전부터 학습에서 그 오차를 더 반영할 수 있다.

**한계(저자).** 접촉 기준 0.5와 두 그룹의 시간표는 고정돼 있으며 어떤 과제에서 이 설정이 효과적인지는 후속 연구로 남겨 두었다. [§V](https://arxiv.org/pdf/2612.36161v1#page=6)

**확인 제안.** 시연 데이터, 접촉 예측기와 Euler step 수를 맞춰 두 가지 우선순위로 학습하고 같은 카메라 배치에서 실행한 뒤 셔터 접촉, 카메라 자세 유지, 과제 완료를 따로 채점해 보자.

### 관련 논문

- [HanToken이 DexJoCo에서 관절별 네 시점의 동작을 예측하는 층을 양손에 공유하는 방법](/paper/p/2612.12561/)
- [EvoDex가 손가락마다 접촉할 지점을 계획하고 실행 뒤 물체의 움직임을 확인하는 방법](/paper/p/2612.32395/)
- [TACT가 손끝에서 측정한 힘으로 action chunk 실행 도중 쥐는 힘을 조절하는 방법](/paper/p/2612.14276/)
