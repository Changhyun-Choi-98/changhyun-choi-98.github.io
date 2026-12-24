---
layout: paper-brief
nav_exclude: true
section: paper
title: "LATCH: Sim-to-Real Visual-Force Learning to Assemble a Terminal into a Connector Housing with Recovery"
description: "Can a robot free a jammed wire terminal? LATCH learned recovery in simulation and latched 15 of 15 times from three preset failures, up from 1 of 15."
paper_id: "arxiv:2612.38887"
permalink: /paper/p/2612.38887/
comment_id: paper-2612.38887
date: '2026-12-24'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Jaehyeok Oh", "Yongmyeong Kwon", "Joonhee Ryoo", "Minho Hwang"]
affiliations: ["DGIST", "Korea Cyber University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38887v1
aliases: ["LATCH", "Meca500", "AFT50", "Molex 5558", "One-step MeanFlow Policy", "Newton"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38887v1
summary: "LATCH learns how to free a wire terminal by keeping the images and forces leading up to a jam and imitating the correction. In real trials that began in three predefined failure states, adding simulated recovery demonstrations raised successful latches from 1/15 to 15/15."
summary_ko: "LATCH는 단자가 걸릴 때까지의 영상과 힘 이력을 보고, 걸린 단자를 빼내 다시 끼우는 동작을 배운다. 세 가지 실패 상태에서 시작한 실물 시험에서 simulation의 복구 시연을 학습에 넣자 체결 성공이 1/15회에서 15/15회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, goal.robustness, goal.success-improvement]
featured_tags: [task.insertion, transfer.sim-to-real, learning.imitation-learning, modality.force-torque, robust.recovery-trial]
conditions:
  - label: "Measured profiles for simulation · six insertions and recorded sensor noise, one AFT50 between each jaw and slide"
    source: "PDF pp. 3–5, §III-B2, Figs. 3–4 and §IV-A1"
    tags: [methodrole.proposed-method, transfer.real-to-sim, datasource.real-world-data, task.insertion, dataquality.calibration, morphology.two-finger]
    sensors:
      - [modality.force-torque, granularity.per-finger, origin.measured, use.reference-measurement, stage.data-collection]
      - [modality.force-torque, granularity.per-finger, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "Newton scripted teacher · terminal pose, depth and cable deformation guide 17 demonstration types"
    source: "PDF pp. 2–5, §§III-B–C and IV-A2, Figs. 2–3"
    tags: [methodrole.proposed-method, task.insertion, task.assembly, datasource.simulation-data, collectionmethod.scripted-collection, dataunit.episode, dataunit.trajectory, resourcerole.training-source, object.deformable-object, object.occlusion, split.episode-split, annotation.object-pose, annotation.action-label, annotation.force-label, annotation.success-label, metric.sample-count]
    sensors:
      - [signal.6d-wrench, reference.contact-point, origin.simulated, stage.data-collection]
      - [origin.privileged, use.controller-feedback, stage.data-collection]
  - label: "Shared visual encoder · RF-DETR Seg Nano initialization, DINOv2-based ViT-S and projector updated with the action policy"
    source: "PDF pp. 3–5, Fig. 2c and §III-D1–3, Eq. 3"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, lineage.vision-encoder, lineage.pretrained, family.vision-encoder, backbone.transformer, trainstage.fine-tuning, adapt.module-addition, cameraview.multi-view, annotation.object-pose, annotation.segmentation-mask, frame.end-effector-frame]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-only]
  - label: "Visual–force imitation · 3,424 simulated demonstrations, sum of filtered axial jaw forces, 16 predicted steps"
    source: "PDF pp. 3–5, Fig. 2b–d, §III-D, Eqs. 1–3 and §IV-A2"
    tags: [methodrole.proposed-method, learning.imitation-learning, learning.behavior-cloning, traincoverage.single-task-training, datasource.simulation-data, family.action-model, backbone.transformer, backbone.mixture-of-experts, backbone.mlp, fusion.cross-attention, objective.velocity-prediction, inference.single-step, task.insertion, action.cartesian-twist, execution.action-chunking, object.partial-observability, object.deformable-object, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-only]
      - [modality.force-torque, origin.simulated, granularity.end-effector, use.policy-input, use.training-target, stage.training-only]
  - label: "Separate completion head · frozen policy image features, force history, settled post-latch positives"
    source: "PDF pp. 3 and 5, Fig. 2c and §III-D4"
    tags: [methodrole.proposed-method, role.verifier, adapt.frozen-backbone, adapt.head-only-tuning, learning.supervised-learning, datasource.simulation-data, annotation.success-label, taskgen.classification, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.training-only]
      - [modality.rgb, origin.simulated, use.verifier-input, stage.training-only]
      - [modality.force-torque, origin.simulated, granularity.end-effector, use.verifier-input, use.training-target, stage.training-only]
  - label: "Newton · LATCH on 300 held-out seeds per difficulty, latch scored by slider closure and depth"
    source: "PDF pp. 5–7, §§IV-A–C, Tables I–II"
    tags: [methodrole.proposed-method, evalenv.simulation, task.insertion, task.assembly, metric.success-rate, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.receding-horizon, execution.action-chunking, action.cartesian-twist, control.velocity-control, exposure.held-out, statistics.multiple-seeds, cameraview.multi-view, ablation.with-force-torque]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.force-torque, origin.simulated, granularity.end-effector, use.policy-input]
  - label: "Newton · ACT conditional VAE replaces only the OMP generator on the same split"
    source: "PDF pp. 5–7, §IV-A2 and Table II"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, learning.imitation-learning, task.insertion, metric.success-rate, protocol.closed-loop-rollout, ablation.data-matched, probe.matched-baseline, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.force-torque, origin.simulated, granularity.end-effector, use.policy-input]
  - label: "Newton · omit axial force input and prediction"
    source: "PDF pp. 5–7, §IV-A2 and Table II"
    tags: [methodrole.ablation, evalenv.simulation, ablation.vision-only, ablation.without-force-torque, probe.controlled-ablation, task.insertion, metric.success-rate, protocol.closed-loop-rollout, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Newton · remove pose supervision, compare alignment from 64 shared starts and latching by difficulty"
    source: "PDF pp. 6–8, §IV-B3, Table II and Fig. 8a"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, task.insertion, metric.success-rate, metric.pose-error, protocol.closed-loop-rollout]
  - label: "Newton · bypass the expert router and feed observation tokens to OMP"
    source: "PDF pp. 5 and 7, §IV-A2 and Table II"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, task.insertion, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Newton · 0%, 5% or all recovery segments at fixed samples per epoch, 128 starts each for R1–R3"
    source: "PDF pp. 6–7, §§IV-B2 and IV-C2, Fig. 7 and Table II"
    tags: [methodrole.ablation, evalenv.simulation, robust.recovery-trial, ablation.data-matched, probe.controlled-ablation, task.insertion, metric.success-rate, metric.recovery-rate, protocol.closed-loop-rollout, object.deformable-object]
  - label: "Fixed validation images · substitute low-load force histories for 14 recovery cases"
    source: "PDF p. 7, §IV-C1"
    tags: [methodrole.proposed-method, probe.counterfactual-test, probe.input-perturbation, protocol.offline-evaluation, protocol.open-loop-prediction, datasource.simulation-data, task.insertion]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.offline-assessment]
      - [modality.rgb, origin.simulated, use.policy-input, stage.offline-assessment]
      - [modality.force-torque, origin.simulated, granularity.end-effector, use.policy-input, stage.offline-assessment]
  - label: "Meca500 · LATCH with front and side cameras and summed axial jaw force, 22 AWG approach and C1–C4 latching"
    source: "PDF pp. 3–7, Figs. 2, 4–5, §§III-D4 and IV-A–C, Table III"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, transfer.sim-to-real, scenario.tabletop, task.insertion, task.assembly, object.deformable-object, object.occlusion, cameraview.multi-view, ablation.with-force-torque, metric.success-rate, protocol.closed-loop-rollout, action.cartesian-twist, control.velocity-control, execution.closed-loop, execution.action-chunking, execution.receding-horizon, alignment.asynchronous-streams]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.rgb, origin.measured, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.force-torque, granularity.end-effector, origin.derived, use.policy-input, use.verifier-input, stage.inference-only]
  - label: "Meca500 · ACT generator with the shared observation pathway"
    source: "PDF pp. 5–7, §IV-A2 and Table III"
    tags: [methodrole.baseline, modelname.act, evalenv.real-robot, task.insertion, metric.success-rate, transfer.sim-to-real, learning.imitation-learning, protocol.closed-loop-rollout, ablation.data-matched, probe.matched-baseline, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [modality.force-torque, granularity.end-effector, origin.derived, use.policy-input, stage.inference-only]
  - label: "Meca500 · images alone for actions and stopping in C1–C4"
    source: "PDF pp. 5 and 7, §§III-D4 and IV-A2, Table III"
    tags: [methodrole.ablation, evalenv.real-robot, task.insertion, metric.success-rate, protocol.closed-loop-rollout, probe.controlled-ablation, ablation.without-force-torque, ablation.vision-only, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.rgb, origin.measured, use.policy-input, use.verifier-input, stage.inference-only]
  - label: "Meca500 · C1–C4 without MoE"
    source: "PDF p. 7, §IV-C1 and Table III"
    tags: [methodrole.ablation, evalenv.real-robot, task.insertion, metric.success-rate, protocol.closed-loop-rollout, probe.controlled-ablation]
  - label: "Meca500 · C1–C4 without pose losses"
    source: "PDF p. 8, §IV-C3 and Fig. 8b"
    tags: [methodrole.ablation, evalenv.real-robot, task.insertion, metric.success-rate, protocol.closed-loop-rollout, probe.controlled-ablation]
  - label: "Meca500 · matched recovery data comparison, five trials each for R1 roll jam, R2 cavity miss and R3 excessive bend"
    source: "PDF pp. 6–7, §IV-B2 and Fig. 7b"
    tags: [methodrole.ablation, evalenv.real-robot, ablation.data-matched, probe.controlled-ablation, robust.recovery-trial, transfer.sim-to-real, task.insertion, metric.success-rate, metric.recovery-rate, protocol.closed-loop-rollout, object.deformable-object]
  - label: "Meca500 · visual distractors around a fixed housing"
    source: "PDF pp. 6–7, Fig. 6 and §IV-C1"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.insertion, metric.success-rate, protocol.closed-loop-rollout, robust.visual-shift, object.clutter, probe.stress-test]
  - label: "Meca500 · 10 trials per wire gauge at an initial bend near 30 degrees"
    source: "PDF pp. 6–7, §§IV-B1 and IV-C1"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.insertion, object.deformable-object, metric.success-rate, protocol.closed-loop-rollout, robust.object-perturbation, probe.stress-test]
figures:
  - image: /paper/p/2612.38887/images/latch-policy.png
    alt:
      en: "A scripted teacher supplies insertions and corrections to a visual–force policy. A second path predicts when to stop."
      ko: "Scripted teacher가 만든 삽입과 복구 시연으로 visual–force policy와 별도의 완료 판정기를 학습하는 구조."
    caption:
      en: "Trace the two branches in panel c. The upper branch predicts 16 rows of motion and force. In panel d the arm takes four steps, then fresh observations reach both the policy and the done head."
      ko: "c의 위쪽 경로는 속도와 힘을 16단계 예측한다. d에서 팔이 네 번 움직인 뒤 새 관측이 policy와 done head 양쪽으로 돌아간다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.38887v1#page=3
  - image: /paper/p/2612.38887/images/latch-meca500.png
    alt:
      en: "Meca500 arm holding the cable above a Molex housing, alongside the exploded view of its custom gripper."
      ko: "Molex housing 위에 케이블을 든 Meca500과 자체 제작 gripper의 분해도."
    caption:
      en: "Find sensor d between the slide and jaw f on each side. Only the sum of the two axial components reaches the policy. In the photo on the left, the terminal hangs below the jaws."
      ko: "오른쪽의 각 slide와 턱 f 사이에 센서 d가 들어간다. 각 센서가 읽은 축 방향 성분을 더한 값 하나가 policy로 들어간다. 왼쪽 사진에서 턱 아래에 매달린 단자를 볼 수 있다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.38887v1#page=5
  - image: /paper/p/2612.38887/images/latch-latching-force.png
    alt:
      en: "A crimp terminal spreads two spring-loaded sliders and passes them. The chart shows summed axial force against gripper travel."
      ko: "압착 단자가 양쪽 slider를 벌리고 통과하는 세 장면과 gripper 변위에 따른 축 방향 힘의 합."
    caption:
      en: "The sliders open widest at b. Follow the blue simulated median and dashed measured median through c, keeping in mind that the simulation incorporates measured forces here."
      ko: "b에서 slider가 가장 크게 벌어진다. c까지 파란 실선이 simulation 중앙값이고 검은 점선이 실측 중앙값이다. 이 구간의 simulation에는 실측 힘이 들어갔다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.38887v1#page=4
  - image: /paper/p/2612.38887/images/latch-recovery.png
    alt:
      en: "Roll jam, missed cavity and bent cable before and during recovery, with simulation and robot success rates."
      ko: "Roll이 틀어져 걸린 단자, 입구를 놓친 단자, 심하게 휜 케이블과 각 상태의 simulation 및 실물 복구 결과."
    caption:
      en: "Compare the gray bars for 5% recovery data. For R3 the simulated policy latches in 75.8% of starts, while the physical robot latches in zero of five. Blue uses all recovery demonstrations."
      ko: "복구 데이터를 5% 넣은 회색 막대를 보면 R3의 simulation 체결 성공률은 75.8%이고 실물은 0/5회다. 파란색은 복구 시연을 전부 학습한 결과다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.38887v1#page=7
---

## At a Glance

- **Problem.** After a wire terminal disappears into a connector, pushing harder can bend the cable while the terminal stays put.
- **Contribution.** LATCH learns to insert the terminal and recover from jams with one policy trained on 3,424 simulated demonstrations.
- **Novelty.** A teacher deliberately causes failures. The policy sees the images and forces that led to each failure and learns the motions that follow it.
- **Evidence.** With the same number of training samples per epoch, adding the full set of recovery examples raised successful latches on a Meca500 from 1/15 to 15/15 across three predefined failure states.
- **Limitation.** Each failure state has five physical trials per policy on one connector design. The simulator also uses force measurements from six real insertions.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### The tip is already inside. Why pull back?

In the roll jam test, the metal terminal starts 11–14 mm inside the correct opening, twisted 20–30° about the insertion axis. It can catch on an internal feature. The Meca500 holds the wire 20 mm behind the crimp, the joint where the terminal grips the wire. The arm can keep descending as the wire bows and the tip barely moves. To finish, the locking wing on the Molex 5558 terminal must pass a ledge inside one of the two cavities of a 5559-02P housing and spring back. [Task, §III-A](https://arxiv.org/pdf/2612.38887v1#page=2) · [R1, §IV-B2](https://arxiv.org/pdf/2612.38887v1#page=6)

{% assign robot = page.figures[1] %}{% include paper-figure.html figure=robot lang="en" %}

A scripted teacher in the Newton simulator can inspect the hidden tip. It draws a straight line between the ends of the free wire and tracks the largest sideways deviation of the wire’s centerline from that line. An increase of at least 1 mm since pressing began flags a possible jam. **Depth determines the next move.** Near the rim, a sideways shift can clear the edge. Farther inside, the teacher backs off to unload the contact, corrects roll about the tip and inserts again. Near the ledge it keeps the terminal inside and straightens the wire. If the wire retains a bend, the gripper swings around the crimp to bend it past straight in the opposite direction. [Teacher, §III-C2](https://arxiv.org/pdf/2612.38887v1#page=4)

To obtain examples, the teacher sometimes keeps pressing a blocked terminal. Other episodes start partway through insertion to sample rare contacts. Each imitation target spans 16 commands. If even one command deliberately induced a failure, the entire target window is discarded. The next valid target can still be paired with an observation history that includes images and forces from that push. The learner can thus see how the load built up immediately before the teacher withdrew. The 1 mm rule belongs to the teacher. At deployment the policy has to choose a velocity from two camera views and one force history. [Inducing jams, §III-C1](https://arxiv.org/pdf/2612.38887v1#page=3) · [Excluding errors, §III-C3](https://arxiv.org/pdf/2612.38887v1#page=4)

### Making a latch visible to the teacher and felt by the policy

Newton models the free cable as a rod with Dahl friction to retain some curvature after unloading. A ramp on the terminal spreads two spring-loaded sliders. They close when the ramp passes, but they also close if the terminal backs out. The teacher counts a latch only when the tip at closure is at least as deep as its deepest point while the sliders were open. This depth check keeps a withdrawal during recovery from earning a success label. [Simulated latch, §III-B1](https://arxiv.org/pdf/2612.38887v1#page=2)

{% assign force = page.figures[2] %}{% include paper-figure.html figure=force lang="en" %}

A grasp model distributes the simulated load between the jaws. For each jaw the authors align six real force traces at peak compression, take the median at each displacement and smooth the curve. They blend it into the simulated axial force during final insertion, add recorded 100 Hz noise, apply the robot’s filter and sum the two axial components into **Fz**. Figure 3 shows the result of that calibration. The real traces supply a force profile while the simulator supplies all the action demonstrations. The authors also vary cable properties, free length, initial bend, camera viewpoint, lighting and nearby objects. [Force model and randomization, §III-B2–3](https://arxiv.org/pdf/2612.38887v1#page=3)

### From a loaded cable to four commands

1. **Read the history.** Each 30 Hz camera contributes the current frame and frames from 0.5 and 1 second ago. A shared DINOv2-based ViT-S and convolutional projector start from RF-DETR Seg Nano weights and train with the policy. A learned query pools each frame into one token. A six-axis AFT50 between each jaw and its slide measures force at 100 Hz. At each point on a 60 Hz grid the robot takes the latest filtered reading available by that time. It maps 90 summed samples over 1.5 seconds from −2 to 10 N into [−1, 1], clipping outliers. An MLP produces one token per sample.
2. **Predict a sequence.** With time and modality embeddings, six image tokens and 90 force tokens feed 32 learned queries through cross-attention. A router selects two of eight experts for this window. A Transformer attends to their weighted outputs. In one step the One-step MeanFlow Policy (OMP) predicts 16 rows of seven values each. The first six specify three linear and three angular velocities for the gripper. The seventh predicts Fz immediately after the command. [Fig. 2c](https://arxiv.org/pdf/2612.38887v1#page=3) · [Encoding and outputs, §III-D1–2](https://arxiv.org/pdf/2612.38887v1#page=4)

Training applies the OMP loss to the six velocity channels and adds 0.2 times the mean squared error on the force channel’s MeanFlow target. Rare ranges of peak force and velocity change get extra weight. Before fusion, auxiliary heads learn terminal tilt, horizontal tip offset, depth, roll as a sine-cosine pair and tip observability from simulator labels. Tilt and offset use the gripper frame. A hidden tip can still count as observable when the terminal body remains visible. These targets give the image encoder a reason to track the terminal as well as the cable. The loss also includes router balancing and entropy terms and an auxiliary completion classifier. [Eqs. 2–3](https://arxiv.org/pdf/2612.38887v1#page=4) · [Visibility rules](https://arxiv.org/pdf/2612.38887v1#page=5)

For each velocity component the authors divide by its standard deviation, apply asinh and scale by the largest absolute transformed value. Fast approach samples enter the final scale but are excluded from the vertical standard deviation to preserve small insertion corrections. The controller clips predictions to [−1, 1], reverses the transform to recover mm/s and degrees/s, executes the first four commands at 60 Hz and replans. After backing off, the next observation can show whether the load has eased before the arm continues turning or pressing. [Eq. 1 and execution](https://arxiv.org/pdf/2612.38887v1#page=4)

A separate **done head** stops the real arm. After freezing the policy, the authors train this head on image features and Fz with weighted binary cross-entropy and a smooth L1 loss for future force. Positive labels start after the post-latch press has finished and the gripper has settled. Deliberately induced errors supply negatives. The controller stops after consecutive completion predictions meet a threshold. The paper leaves the threshold and count unspecified. [§III-D4](https://arxiv.org/pdf/2612.38887v1#page=5)

## Evidence

### What does more recovery practice buy?

Of 3,606 simulated demonstrations, 182 went to validation. Of the remaining 3,424, there were 3,236 episodes with a failure or recovery motion. Within each scenario, the authors kept 0%, 5% or 100% of the episodes as sources of recovery and reinsertion segments. That gave them 0, 163 or 3,236 such episodes in total. They added nominal insertions from new seeds to keep the number of samples per epoch constant. All three variants had to latch in the target cavity within 50 seconds. [Split, §IV-A2](https://arxiv.org/pdf/2612.38887v1#page=5) · [Recovery protocol, §IV-B2](https://arxiv.org/pdf/2612.38887v1#page=6)

| Starting state and test | 0% | 5% | All |
| --- | ---: | ---: | ---: |
| Newton, 128 starts each for R1–R3 | 4.4% | 37.5% | 89.8% |
| Meca500, R1 roll jam | 1/5 | 2/5 | 5/5 |
| Meca500, R2 tip outside housing | 0/5 | 0/5 | 5/5 |
| Meca500, R3 excessive bend | 0/5 | 0/5 | 5/5 |
| [Physical total, Fig. 7](https://arxiv.org/pdf/2612.38887v1#page=7) | 1/15 | 2/15 | 15/15 |

{% assign recovery = page.figures[3] %}{% include paper-figure.html figure=recovery lang="en" %}

R2 requires lifting the tip above the housing and finding the opening again. R3 starts 10–12 mm inside and requires straightening the cable to a minimum bend radius of at least 25 mm. With 5% recovery data, simulated R3 success reached 75.8%, yet none of five physical R3 trials succeeded. Using all recovery data gained 85.4 percentage points in simulation and 93.3 points on hardware over the zero-recovery condition across R1–R3. Those gains measure the effect of changing demonstration content on selected starts. The experiment leaves open how often each failure arises during ordinary insertion. [Fig. 7 and §IV-C2](https://arxiv.org/pdf/2612.38887v1#page=7)

### When does force change the decision?

The clearest input test kept the validation images fixed. Substituting a low-load force history changed the predicted motion from upward to downward in eight of fourteen recovery cases. This tests the direction chosen by the trained policy on recorded observations. Separate rollout tests measure how often each policy completes the insertion. [Force intervention, §IV-C1](https://arxiv.org/pdf/2612.38887v1#page=7)

For the authors’ physical insertion test, the Meca500 held 22 AWG wire and the housing stayed fixed. Five trials each used a straight aligned wire (C1), bend alone (C2), roll error alone (C3) or both (C4). The separate approach test moved the housing to 15 positions and scored entry alone. LATCH entered at all 15. Its sole latching failure was a wrong-way roll correction in C3. [Setup and C1–C4, §IV-B1](https://arxiv.org/pdf/2612.38887v1#page=6)

| Meca500, C1–C4 | Physical latches | Confirmed by done head |
| --- | ---: | ---: |
| LATCH, two views and jaw Fz | 19/20 | 19/20 |
| Images only | 3/20 | 0/20 |
| Without mixture of experts | 17/20 | 17/20 |
| [ACT generator, Table III](https://arxiv.org/pdf/2612.38887v1#page=7) | 0/20 | 0/20 |

LATCH gained 80 percentage points over the image-only variant in physical engagement. The image-only head missed all three successful latches. Removing force changes both the action and completion paths, including force prediction. A robot can therefore finish mechanically and still lack a reliable stop signal. ACT replaced only the OMP generator with a similarly sized conditional VAE. The authors observed commands near zero just above the cavity, so many failures occurred before the latch could matter. [Policy variants](https://arxiv.org/pdf/2612.38887v1#page=5) · [Table III and §IV-C1](https://arxiv.org/pdf/2612.38887v1#page=7)

In Newton the evaluator used slider position and depth, with the done head disabled. The 1,200 Hz physics simulation paused during inference. Each difficulty used the same 300 held-out seeds across policies, averaged over three or four runs. In Hard, the free length was 21.3–24 mm, the bend 25–35° and the roll error 15–25°. Latching fell from 88.7% to 80.7% without force and to 21.7% without recovery data. Removing the pose losses gave 55.0%. In 64 matched alignment trials this last change raised mean orientation error from 6.49° to 13.55° at 5 mm depth. Even the expert router had mixed effects. Bypassing it improved Extreme, which includes roll errors up to 35°, from 68.0% to 71.3%, while physical C4 fell from 5/5 to 2/5. [Table I and protocol](https://arxiv.org/pdf/2612.38887v1#page=5) · [Tables II–III](https://arxiv.org/pdf/2612.38887v1#page=7) · [Fig. 8](https://arxiv.org/pdf/2612.38887v1#page=8)

## Further Analysis

Keeping the buildup of load in the observation history gives a learner evidence for when to withdraw, even when the push that caused the jam has been excluded from imitation.

**Limitation (my reading).** The [force ablation](https://arxiv.org/pdf/2612.38887v1#page=7) changes several training targets and both deployed branches, so it cannot assign the gain to either branch alone.

**Proposed check.** On matched starts, switch force input on or off independently for the action policy and the done head. Score physical engagement, missed latches and premature stops in each of the four combinations.

### Related Papers

- [FINEST varies exploratory demonstrations and wrist force feedback independently during connector insertion](/paper/p/2612.04960/)
- [SHEAR lets a human demonstrator feel resistance while choosing a correction for a sticking peg](/paper/p/2612.16675/)
- [RePract uses laser inspection after release to select assembly failures for a separate recovery program](/paper/p/2612.18043/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 커넥터 안으로 단자가 들어가면 끝이 가려진다. 단자가 걸린 채로 계속 누르면 전선만 휠 수 있다.
- **기여.** LATCH는 simulation 시연 3,424개로 단자를 끼우다가 막히면 스스로 복구하는 하나의 policy를 학습한다.
- **Novelty.** 교사가 일부러 실패를 유도한다. Policy는 실패까지 이어진 영상과 힘 이력을 보면서 그 뒤에 나오는 복구 동작을 배운다.
- **검증.** Epoch당 학습 sample 수를 맞춘 채 복구 시연을 전부 넣자, 세 가지 실패 상태에서 출발한 Meca500의 체결 성공이 1/15회에서 15/15회로 늘었다.
- **한계.** 한 종류의 커넥터에서 각 실패 상태를 policy별로 다섯 번씩 시험했다. Simulator에는 실물 삽입 여섯 번에서 얻은 힘 측정값도 들어간다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 단자가 이미 들어갔는데 왜 다시 빼야 할까?

논문의 첫 번째 복구 시험인 R1에서는 금속 단자가 목표 구멍 안으로 이미 11–14 mm 들어가 있다. 문제는 삽입축 주위로 20–30° 돌아가 있다는 점이다. 이 회전 오차를 **roll error**라고 한다. 각도가 어긋나면 단자가 안쪽 구조물에 걸린다. Meca500은 단자와 전선을 압착한 부위에서 전선을 따라 20 mm 떨어진 곳을 잡고 있다. 팔이 계속 내려가도 전선만 휘고 끝은 거의 움직이지 않을 수 있다. 5559-02P 하우징에는 구멍이 두 개 있다. Molex 5558 단자의 잠금 날개가 목표 구멍 안의 걸림턱을 넘어 제자리로 돌아와야 체결이 끝난다. [과제 정의, §III-A](https://arxiv.org/pdf/2612.38887v1#page=2) · [R1, §IV-B2](https://arxiv.org/pdf/2612.38887v1#page=6)

{% assign robot = page.figures[1] %}{% include paper-figure.html figure=robot lang="ko" %}

Newton simulator에서 정해진 규칙으로 시연을 만드는 **scripted teacher**는 가려진 단자 끝의 위치를 직접 읽는다. 교사는 자유롭게 휘는 전선 구간의 양 끝을 직선으로 잇고 전선 중심선이 그 직선에서 옆으로 가장 멀리 벗어난 거리를 추적한다. 누르기 시작한 시점보다 이 거리가 1 mm 이상 늘면 단자가 걸렸을 가능성이 있다고 본다. **다음 동작은 단자의 깊이에 따라 달라진다.** 입구에 걸렸으면 옆으로 비켜 가장자리를 피한다. 안쪽에서 걸렸으면 먼저 뒤로 물러나 접촉 하중을 줄이고 단자 끝을 중심으로 roll을 바로잡은 뒤 다시 삽입한다. 잠금 날개가 걸림턱에 가까우면 단자를 구멍 안에 둔 채 전선을 편다. 전선이 여전히 휘어 있으면 gripper가 압착부를 중심으로 원호를 그리며 반대 방향으로 조금 더 구부린다. [교사의 복구 규칙, §III-C2](https://arxiv.org/pdf/2612.38887v1#page=4)

이런 사례를 얻기 위해 교사는 단자가 걸린 뒤에도 일부러 계속 누른다. 드문 접촉 상태를 더 자주 만나도록 이미 단자가 어느 정도 들어간 상태에서 시연을 시작하기도 한다. 모방할 동작의 단위는 연속된 명령 16개다. 실패를 유도한 명령이 하나라도 섞여 있으면 그 묶음 전체를 학습 대상에서 뺀다. 그래도 다음 유효한 묶음의 관측 이력에는 일부러 눌렀을 때의 영상과 힘이 남는다. 덕분에 policy는 교사가 물러서기 직전에 하중이 어떻게 쌓였는지 볼 수 있다. 1 mm 기준을 쓰는 쪽은 교사다. 실물에서 policy는 두 방향의 영상과 힘 이력 하나로 속도를 골라야 한다. [실패 유도, §III-C1](https://arxiv.org/pdf/2612.38887v1#page=3) · [오류 제외, §III-C3](https://arxiv.org/pdf/2612.38887v1#page=4)

### 교사가 체결을 확인하는 방법과 policy가 느끼는 힘

Newton은 전선의 자유 구간을 휘어지는 막대로 모델링하고 하중을 풀어도 굽은 모양이 일부 남도록 Dahl friction을 쓴다. 단자의 경사면이 스프링이 달린 slider 두 개를 벌린다. 단자가 통과하면 slider가 닫히는데, 단자를 도로 빼도 닫힌다. 그래서 교사는 닫히는 순간의 단자 끝 깊이가 열려 있던 동안의 최대 깊이 이상일 때만 체결로 인정한다. 이 조건 덕분에 복구하려고 단자를 뒤로 뺀 순간에 성공 표시가 붙는 일을 피할 수 있다. [체결 모델, §III-B1](https://arxiv.org/pdf/2612.38887v1#page=2)

{% assign force = page.figures[2] %}{% include paper-figure.html figure=force lang="ko" %}

Grasp model은 simulation에서 계산한 하중을 두 턱에 나누어 준다. 저자들은 실물에서 여섯 번 삽입하며 얻은 각 턱의 힘 곡선을 압축력이 가장 큰 지점에 맞춘다. Gripper 변위별 중앙값을 구해 매끄럽게 만든 뒤 마지막 체결 구간의 모사 축력에 섞는다. 여기에 100 Hz로 기록한 센서 잡음을 더하고 로봇과 같은 필터를 거쳐 양쪽 턱의 축 방향 성분을 합한 값이 **Fz**다. 그림 3은 이렇게 보정한 결과다. 힘 곡선은 실물에서 얻었고, 동작 시연은 전부 simulator에서 만들었다. 시연마다 전선의 물성, 자유 구간의 길이, 초기 굽힘, 카메라 시점, 조명과 주변 물체도 바꿨다. [힘 모델과 조건 변화, §III-B2–3](https://arxiv.org/pdf/2612.38887v1#page=3)

### 전선에 하중이 쌓인 뒤 실행할 네 번의 명령

1. **관측 이력을 읽는다.** 30 Hz로 촬영하는 전면과 측면 카메라에서 각각 현재, 0.5초 전, 1초 전 영상을 꺼낸다. 두 카메라가 공유하는 DINOv2 기반 ViT-S와 convolutional projector를 RF-DETR Seg Nano 가중치로 초기화하고 policy와 함께 학습한다. 학습 가능한 query가 각 프레임의 특징을 토큰 하나로 모은다. 각 턱과 slide 사이의 6축 AFT50 센서가 100 Hz로 힘을 측정한다. 실물에서는 60 Hz 시간 격자의 각 시각까지 들어온 필터링된 측정값 중 가장 최근 값을 쓴다. 1.5초 동안 얻은 축력 합 90개를 −2~10 N에서 [−1, 1]로 선형 변환하고 범위를 벗어난 값은 자른다. MLP가 이 값 하나당 토큰을 하나씩 만든다.
2. **동작을 예측한다.** 영상 토큰 6개와 힘 토큰 90개에 시간과 입력 종류를 나타내는 embedding을 더한다. 학습 가능한 query 32개가 cross-attention으로 이들 토큰을 읽는다. Router가 expert 8개 중 이번 관측을 처리할 2개를 고르면 Transformer가 두 출력의 가중합을 참조한다. One-step MeanFlow Policy(OMP)가 한 번에 16행 7열을 예측한다. 한 행에는 gripper의 병진 속도와 각속도가 세 성분씩 들어가고 마지막 한 칸에는 명령 직후의 Fz 예측값이 들어간다. [Fig. 2c](https://arxiv.org/pdf/2612.38887v1#page=3) · [입력과 출력, §III-D1–2](https://arxiv.org/pdf/2612.38887v1#page=4)

학습할 때는 여섯 속도 성분의 OMP loss에 힘 채널의 MeanFlow target에 대한 평균제곱오차를 0.2배 해서 더한다. 드물게 나타나는 최대 힘과 속도 변화 범위에는 가중치를 더 준다. 영상과 힘을 합치기 전에는 별도 head들이 simulator의 정답을 이용해 단자의 기울기, 끝의 수평 위치 오차, 깊이, roll의 사인과 코사인, 끝을 관측할 수 있는지를 배운다. 기울기와 수평 오차는 gripper 좌표계를 쓴다. 끝이 구멍에 가려져도 단자 몸체가 보이면 끝을 관측할 수 있다고 표시한다. 전선 모양에만 의존하지 않고 단자의 자세까지 영상에서 파악하도록 학습시키기 위해서다. 전체 loss에는 router의 부하 균형 및 엔트로피 항과 보조 완료 분류기의 손실도 들어간다. [식 2–3](https://arxiv.org/pdf/2612.38887v1#page=4) · [관측 가능성 기준](https://arxiv.org/pdf/2612.38887v1#page=5)

각 속도 성분을 해당 표준편차로 나눈 뒤 asinh를 취하고 변환한 값의 최대 절댓값으로 나눈다. 빠르게 접근할 때의 속도는 마지막 최댓값에 반영하되 수직 속도의 표준편차를 구할 때는 뺀다. 삽입 중에 생기는 작은 속도 차이를 살리기 위해서다. Controller는 예측을 [−1, 1]로 제한하고 역변환해 mm/s와 도/초 단위의 속도를 복원한다. 앞의 명령 네 개를 60 Hz로 실행한 뒤 다시 관측한다. 걸린 단자에서 뒤로 물러났다면 다음에 돌리거나 누르기 전에 하중이 줄었는지 새 입력에서 확인할 기회가 생긴다. [식 1과 실행, §III-D2](https://arxiv.org/pdf/2612.38887v1#page=4)

실물 팔을 멈추는 것은 따로 학습한 **done head**다. Policy의 가중치를 고정한 후 영상 특징과 Fz를 받는 이 head에 완료 여부의 weighted binary cross-entropy와 미래 힘 예측의 smooth L1 loss를 적용한다. 체결 후 추가로 누르고 gripper가 안정된 시점부터 양성으로 표시한다. 교사가 일부러 실패를 유도한 구간은 음성으로 쓴다. 완료 확률이 정해 둔 횟수만큼 연속으로 임계값에 도달하면 멈춘다. 임계값과 연속 횟수의 구체적인 값은 논문에 없다. [§III-D4](https://arxiv.org/pdf/2612.38887v1#page=5)

## 검증 결과

### 복구 시연의 비중을 늘리면 언제 도움이 될까?

Simulation 시연 3,606개 중 182개를 validation에 썼다. 학습용 3,424개 중 실패나 복구 동작이 있는 episode는 3,236개다. 저자들은 각 시나리오에서 이들 episode의 0%, 5%, 100%를 골라 복구와 재삽입 구간을 가져왔다. 조건별로 총 0개, 163개, 3,236개에서 가져온 셈이다. 줄어든 분량은 다른 seed에서 정상적으로 삽입한 시연으로 채워 epoch당 sample 수를 맞췄다. 세 조건 모두 목표 구멍에서 50초 안에 체결해야 성공이다. [데이터 분할, §IV-A2](https://arxiv.org/pdf/2612.38887v1#page=5) · [복구 시험, §IV-B2](https://arxiv.org/pdf/2612.38887v1#page=6)

| 시작 상태와 시험 환경 | 0% | 5% | 전부 |
| --- | ---: | ---: | ---: |
| Newton, R1–R3 각각 128개 초기 조건 | 4.4% | 37.5% | 89.8% |
| Meca500, R1 roll 오차로 걸림 | 1/5 | 2/5 | 5/5 |
| Meca500, R2 하우징 밖에서 시작 | 0/5 | 0/5 | 5/5 |
| Meca500, R3 과도한 굽힘 | 0/5 | 0/5 | 5/5 |
| [실물 합계, Fig. 7](https://arxiv.org/pdf/2612.38887v1#page=7) | 1/15 | 2/15 | 15/15 |

{% assign recovery = page.figures[3] %}{% include paper-figure.html figure=recovery lang="ko" %}

R2에서는 단자 끝을 하우징보다 높게 올린 다음 입구를 다시 찾아야 한다. R3에서는 단자가 10–12 mm 들어간 채로 시작해 전선의 최소 굽힘 반경이 25 mm 이상이 되도록 펴야 한다. 복구 시연을 5% 넣으면 R3의 simulation 성공률은 75.8%에 이르지만 실물에서는 다섯 번 모두 실패했다. R1–R3 전체에서 복구 시연을 뺀 조건에 비해 전부 쓴 조건의 성공률이 simulation에서 85.4%p, 실물에서 93.3%p 높았다. 정해진 실패 상태에서 시연 내용을 바꾼 효과다. 평상시 삽입 중 각 실패가 얼마나 자주 발생하는지는 이 시험으로 알 수 없다. [Fig. 7과 §IV-C2](https://arxiv.org/pdf/2612.38887v1#page=7)

### 힘이 다음 동작을 바꾸는 순간

힘 입력이 동작에 미치는 영향을 가장 직접적으로 본 시험에서는 validation 영상을 고정했다. 하중이 작은 구간의 힘 이력으로 바꾸자 복구 사례 14개 중 8개에서 예측한 동작 방향이 위에서 아래로 바뀌었다. 이미 기록한 관측에서 학습된 policy가 어느 방향을 선택하는지 살핀 결과다. 각 policy가 실제로 얼마나 자주 체결까지 마치는지는 별도의 rollout 시험에서 확인한다. [힘 이력 교체, §IV-C1](https://arxiv.org/pdf/2612.38887v1#page=7)

저자들의 실물 삽입 시험에서는 하우징을 고정하고 Meca500이 22 AWG 전선을 잡았다. 전선이 곧고 각도도 맞는 경우(C1), 전선만 굽힌 경우(C2), roll만 어긋난 경우(C3), 둘 다 바꾼 경우(C4)를 다섯 번씩 시험했다. 이와 별개로 하우징 위치를 15곳으로 바꾸며 끝이 구멍에 들어가기만 하면 성공으로 보는 접근 시험도 했다. LATCH는 15곳에서 모두 진입했다. 체결 시험에서 한 번 실패한 경우는 C3에서 잘못된 방향으로 roll을 보정한 때였다. [실험 구성과 C1–C4, §IV-B1](https://arxiv.org/pdf/2612.38887v1#page=6)

| Meca500, C1–C4 | 실제 체결 | Done head가 확인한 체결 |
| --- | ---: | ---: |
| LATCH, 두 영상과 양쪽 턱의 Fz 합 | 19/20 | 19/20 |
| 영상만 사용 | 3/20 | 0/20 |
| Mixture of experts 제거 | 17/20 | 17/20 |
| [ACT generator, Table III](https://arxiv.org/pdf/2612.38887v1#page=7) | 0/20 | 0/20 |

LATCH와 영상만 쓴 조건 사이의 80%p 차이는 물리적으로 체결한 비율에서 나온다. 영상만 받은 완료 판정기는 실제로 체결된 세 번을 모두 놓쳤다. 힘을 빼면 동작을 만드는 경로와 완료를 판정하는 경로에서 힘 입력과 예측이 함께 달라진다. 조립을 끝내고도 멈출 시점을 놓칠 수 있다는 뜻이다. ACT 비교에서는 OMP generator만 비슷한 크기의 conditional VAE로 바꿨다. 저자들이 확인한 속도 명령은 구멍 바로 위에서 이미 0에 가까워졌다. 체결 단계까지 가지 못한 경우가 많았다. [비교 조건](https://arxiv.org/pdf/2612.38887v1#page=5) · [Table III와 §IV-C1](https://arxiv.org/pdf/2612.38887v1#page=7)

Newton에서는 done head를 끄고 slider 위치와 단자 끝 깊이로 성공을 판정했다. 1,200 Hz로 동작하는 물리 simulation은 추론 중에 멈췄다. 난이도별로 학습에서 제외한 동일한 seed 300개를 각 policy에 쓰고 3–4회 실행한 결과를 평균했다. Hard에서는 전선의 자유 구간이 21.3–24 mm, 굽힘이 25–35°, roll 오차가 15–25°였다. 체결 성공률은 LATCH 88.7%, 힘 제외 80.7%, 복구 시연 제외 21.7%였다. 자세에 대한 보조 손실을 빼면 55.0%였다. 초기 상태 64개를 맞춘 별도 정렬 시험에서 이 손실을 빼자 깊이 5 mm 지점의 평균 방향 오차가 6.49°에서 13.55°로 늘었다. Expert 선택 단계의 효과는 조건에 따라 달랐다. 이 단계를 건너뛰면 roll 오차가 최대 35°인 Extreme에서는 성공률이 68.0%에서 71.3%로 올랐지만 실물 C4에서는 5/5회에서 2/5회로 떨어졌다. [Table I과 평가 방법](https://arxiv.org/pdf/2612.38887v1#page=5) · [Tables II–III](https://arxiv.org/pdf/2612.38887v1#page=7) · [Fig. 8](https://arxiv.org/pdf/2612.38887v1#page=8)

## 추가 분석

삽입 중 걸린 단자를 계속 누른 명령을 모방 대상에서 빼도 하중이 쌓인 과정을 관측에 남기면 언제 물러나야 할지 배울 단서가 생긴다.

**한계(필자의 판단).** [힘을 제거한 비교](https://arxiv.org/pdf/2612.38887v1#page=7)에서는 여러 학습 목표와 두 실행 경로가 함께 바뀌어 각 경로가 성공률을 얼마나 높였는지 분리하기 어렵다.

**확인 제안.** 같은 초기 상태에서 action policy와 done head에 힘을 입력할지 각각 독립적으로 바꿔 보자. 네 조건에서 실제 체결, 체결 감지 누락, 조기 정지를 따로 센다.

### 관련 논문

- [FINEST가 커넥터 삽입에서 탐색 시연과 손목 힘 입력의 유무를 독립적으로 바꾼 방법](/paper/p/2612.04960/)
- [SHEAR에서 시연자가 걸린 peg를 움직일 방향을 고를 때 손으로 저항을 느끼는 방법](/paper/p/2612.16675/)
- [RePract가 부품을 놓은 뒤 레이저로 검사해 별도 복구 프로그램이 연습할 실패를 고르는 방법](/paper/p/2612.18043/)
