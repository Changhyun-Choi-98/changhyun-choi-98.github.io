---
layout: paper-brief
nav_exclude: true
section: paper
title: "FARVLA: A Force-Aligned Real2Sim2Real Pipeline with Residual Reinforcement Learning for Force-Aware VLA Models"
description: "FARVLA adjusts each motion between VLA calls. On four real robot tasks, success averaged 72% with a learned gate, 67.5% without correction and 31% at full weight."
paper_id: "arxiv:2612.43532"
permalink: /paper/p/2612.43532/
comment_id: paper-2612.43532
date: 2026-12-29
published_on: 2026-12-27
language: en
comments: true
authors: ["Jiawei Gu", "Yao Li", "Shikun Lyu", "Yuxuan Xiao", "Yanyong Zhang"]
affiliations: ["University of Science and Technology of China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.43532v1
aliases: ["FARVLA", "FH-VLA", "TA-VLA", "ForceVLA", "Real2Sim2Real", "Residual RL", "USB-A insertion"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.43532v1
summary: "FARVLA learns in simulation how much to revise each command from a frozen VLA. Across four real robot tasks, mean success reached 72% with the learned gate, compared with 67.5% for the base policy alone and 31% when every correction had full weight."
summary_ko: "FARVLA는 동결한 VLA가 내놓은 명령을 매 순간 얼마나 고칠지 simulation에서 배운다. 실물 네 과제의 평균 success rate는 학습한 gate를 쓰면 72%, 기본 policy만 쓰면 67.5%, 매번 보정 후보를 그대로 쓰면 31%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, artifact.policy, artifact.encoder, artifact.controller, goal.precision, goal.success-improvement, goal.contact-safety]
featured_tags: [lineage.pi0-based, transfer.sim-to-real, signal.3d-force, fusion.gating, metric.real-robot-success-rate]
conditions:
  - label: "Franka Research 3 · 150 teleoperated demonstrations paired with Isaac Sim replays, 145 replays retained for adaptation"
    source: "PDF pp. 5–6 and 11, §4.1, §§A.1–A.3, Table 6 and Fig. 7"
    tags: [methodrole.proposed-method, transfer.real-to-sim, sim.isaac-sim, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, datasource.real-world-data, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.teleoperation, dataunit.trajectory, alignment.paired, alignment.time-synchronized, metric.sample-count, annotation.action-label, cameraview.multi-view]
    sensors:
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.estimated, stage.data-collection]
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, origin.measured, stage.data-collection]
  - label: "Dual-timescale force encoders · five future real samples from real or replayed histories, 116 training and 29 validation replays"
    source: "PDF pp. 4, 7 and 11–13, §3.2, Fig. 4, Table 4, §§B.1–B.2"
    tags: [methodrole.proposed-method, topic.time-series, taskgen.forecasting, backbone.cnn, fusion.concatenation, objective.reconstruction, mechanism.regression, learning.supervised-learning, transfer.domain-adaptation, traincoverage.multi-domain-training, datasource.real-world-data, datasource.simulation-data, alignment.paired, annotation.force-label, split.episode-split, protocol.offline-evaluation, metric.rmse, repro.hyperparameters]
    sensors:
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.estimated, use.training-target, stage.training-only]
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.simulated, stage.training-only]
  - label: "TA-VLA architecture · π₀ adapted per task with balanced real and replay batches and frozen force encoders"
    source: "PDF pp. 3–6 and 11, Fig. 2b, §3.3, Eq. 5, §3.5, Table 2 and §A.2"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, family.vlm, lineage.foundation-vla, adapt.lora, adapt.module-addition, adapt.input-extension, adapt.architecture-reuse, fusion.token-injection, learning.imitation-learning, trainstage.co-training, trainstage.fine-tuning, traincoverage.single-task-training, traincoverage.multi-domain-training, mechanism.flow-matching, datasource.real-world-data, datasource.simulation-data, modality.proprioception, modality.language, action.joint-position, action.gripper-command, execution.action-chunking, cameraview.multi-view]
    sensors:
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.estimated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "USB insertion and plate sliding · frozen GeoNet ensemble estimates pose errors and uncertainty from two cameras"
    source: "PDF pp. 14–15, §B.4 and Eq. 17"
    tags: [methodrole.proposed-method, role.state-estimator, taskgen.state-estimation, backbone.cnn, mechanism.regression, learning.supervised-learning, datasource.simulation-data, annotation.object-pose, cameraview.multi-view, task.insertion]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, origin.measured, use.controller-feedback, stage.inference-only]
      - [origin.privileged, use.training-target, stage.training-only]
  - label: "Isaac Sim · per-task rule-based teacher, distillation and PPO with a frozen nominal policy and a privileged critic"
    source: "PDF pp. 4–5 and 13–15, §§3.4–3.5, §§B.3–B.4, Eqs. 15–18 and Table 7"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, role.critic, role.controller, system.reactive-policy, backbone.mlp, fusion.gating, learning.imitation-learning, learning.online-rl, trainstage.post-training, transfer.distillation, traincoverage.single-task-training, objective.action-regression, sim.isaac-sim, datasource.simulation-data, collectionmethod.policy-rollouts, action.cartesian-delta, metric.policy-frequency, repro.hyperparameters]
    sensors:
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, origin.simulated, stage.training-only]
      - [origin.privileged, use.critic-input, stage.training-only]
  - label: "Isaac Sim · FARVLA on single-peg, dual-peg, USB-A and plate sliding, 50 trials per task"
    source: "PDF pp. 5–6 and 11–12, Fig. 3, Table 1 and §§A.3–A.4"
    tags: [methodrole.proposed-method, family.vla, sim.isaac-sim, evalenv.simulation, task.insertion, taskname.peg-in-hole, object.tight-tolerance, object.sustained-contact, scenario.tabletop, armcount.single-arm, eef.parallel-gripper, modality.proprioception, modality.language, execution.closed-loop, execution.action-chunking, execution.receding-horizon, action.cartesian-delta, action.joint-position, action.gripper-command, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, fusion.gating, cameraview.multi-view]
    sensors: &simulated
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input]
  - label: "Franka Research 3 · FARVLA on single-peg, dual-peg, USB-A and plate sliding, 50 trials per task"
    source: "PDF pp. 5–6, 11–12 and 15, Fig. 3, Table 1, §§A.1–A.4 and §B.4"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, modality.proprioception, modality.language, task.insertion, taskname.peg-in-hole, object.tight-tolerance, object.sustained-contact, execution.closed-loop, execution.action-chunking, execution.receding-horizon, action.cartesian-delta, action.joint-position, action.gripper-command, control.position-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.policy-frequency, fusion.gating, cameraview.multi-view]
    sensors: &physical
      - [modality.force-torque, signal.3d-force, frame.robot-base-frame, origin.estimated, use.policy-input, use.controller-feedback]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.measured, use.policy-input]
  - label: "Isaac Sim · π₀ and π₀.₅ baselines on the primary and additional tasks"
    source: "PDF pp. 6 and 16–18, Tables 1 and 10, §D.1"
    tags: [methodrole.baseline, family.vla, modelname.pi0, modelname.pi0-5, sim.isaac-sim, evalenv.simulation, task.insertion, task.assembly, modality.rgb, modality.proprioception, modality.language, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Franka Research 3 · π₀ and π₀.₅ baselines on the primary and additional tasks"
    source: "PDF pp. 6, 11 and 16–18, Tables 1 and 10, §§A.1 and D.1"
    tags: [methodrole.baseline, family.vla, modelname.pi0, modelname.pi0-5, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, task.assembly, modality.rgb, modality.proprioception, modality.language, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Isaac Sim · ForceVLA and TA-VLA baselines, 50 trials per task"
    source: "PDF pp. 6 and 16–18, Tables 1 and 10, §D.1"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.isaac-sim, task.insertion, task.assembly, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, origin.simulated, use.policy-input]
  - label: "Franka Research 3 · ForceVLA and TA-VLA baselines, 50 trials per task"
    source: "PDF pp. 6, 11 and 16–18, Tables 1 and 10, §§A.1 and D.1"
    tags: [methodrole.baseline, family.vla, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, task.assembly, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, origin.estimated, use.policy-input]
  - label: "Isaac Sim · force encoder and residual RL ablations on both architectures, fixed gate at 0, 0.5 or 1 for the primary tasks"
    source: "PDF pp. 6–7, 16 and 18, Tables 2–3 and 11, §C.2"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vla, sim.isaac-sim, evalenv.simulation, fusion.gating, task.insertion, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Franka Research 3 · component ablations on both architectures and fixed gates for primary tasks"
    source: "PDF pp. 6–7, 16 and 18, Tables 2–3 and 11, §C.2"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vla, evalenv.real-robot, armmodel.franka-research-3, fusion.gating, task.insertion, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Isaac Sim · USB-A contact analysis, 25 matched starts for FH-VLA and FARVLA, 23 pairs crossing 0.15 N in both runs"
    source: "PDF pp. 8 and 15, Table 5, Fig. 5 and §C.1"
    tags: [methodrole.proposed-method, probe.matched-baseline, family.vla, sim.isaac-sim, evalenv.simulation, task.insertion, protocol.closed-loop-rollout, metric.success-rate, metric.peak-force, metric.pose-error, statistics.paired-trials, statistics.standard-deviation, statistics.standard-error]
    sensors:
      - [modality.force-torque, origin.simulated, use.evaluation-only]
  - label: "Franka Research 3 · USB-A contact analysis, 25 trials per method, estimated external force"
    source: "PDF pp. 8 and 11, Table 5, §§4.5 and A.1"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, protocol.closed-loop-rollout, metric.success-rate, metric.peak-force, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, origin.estimated, use.evaluation-only]
  - label: "Isaac Sim · USB encoder variants on 50 held-out cases and teacher distillation on 25 separate trials per method"
    source: "PDF pp. 15–16, Tables 8–9, Fig. 8, §§C.1–C.2"
    tags: [methodrole.ablation, probe.controlled-ablation, sim.isaac-sim, evalenv.simulation, task.insertion, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate, transfer.distillation]
  - label: "Franka Research 3 · USB FH-VLA encoder variants, 45 in-domain and five out-of-domain runs per variant"
    source: "PDF p. 15, Table 8 and §C.1"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vla, evalenv.real-robot, armmodel.franka-research-3, task.insertion, exposure.in-distribution, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *physical
  - label: "Isaac Sim · L-slot sliding, shaped peg and sleeve on post, 50 cases each with nominal or shifted fixtures"
    source: "PDF pp. 16–18, §§D.1–D.3 and Table 10"
    tags: [methodrole.proposed-method, family.vla, sim.isaac-sim, evalenv.simulation, task.insertion, task.assembly, robust.object-perturbation, statistics.paired-trials, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: *simulated
  - label: "Franka Research 3 · L-slot sliding, shaped peg and sleeve on post, 50 trials per additional task"
    source: "PDF pp. 11 and 16–18, §§A.1 and D.1–D.3, Fig. 9 and Table 10"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, task.insertion, task.assembly, transfer.sim-to-real, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: *physical
figures:
  - image: /paper/p/2612.43532/images/farvla-architecture.png
    alt:
      en: "FARVLA training in three stages above the deployed VLA, force encoder, geometry estimator and residual actor."
      ko: "FARVLA의 세 학습 단계와 실물에서 쓰는 VLA, force encoder, geometry estimator, residual actor의 연결."
    caption:
      en: "Follow the two outputs of the orange actor in panel d. The six pose increments define a candidate, and α sets how far the command moves from the blue VLA’s target toward it. The teacher appears only in panel c."
      ko: "d의 주황색 actor에서 나오는 두 출력을 따라가 보자. 여섯 축의 pose 변화량으로 후보를 만들고, 파란색 VLA가 정한 목표에서 그 후보 쪽으로 얼마나 옮길지는 α로 정한다. Teacher는 c의 학습 단계에만 있다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.43532v1#page=3
  - image: /paper/p/2612.43532/images/farvla-tasks.png
    alt:
      en: "Single peg, dual peg, USB plug and sliding plate above sequences of the Franka arm performing each task."
      ko: "핀 한 개와 두 개를 끼우고 USB를 꽂고 판을 미는 Franka의 과제별 장면."
    caption:
      en: "The third strip shows the arm bringing a grasped USB plug to the port. Each trial begins with the part already in the gripper. The plate on the right must stay in contact as it slides through the guide."
      ko: "세 번째 열 아래에서 팔이 쥐고 있던 USB 플러그를 포트로 가져간다. 네 과제 모두 물체를 gripper로 잡은 상태에서 시작한다. 맨 오른쪽은 접촉을 유지하며 판을 가이드 사이로 밀어야 한다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.43532v1#page=5
  - image: /paper/p/2612.43532/images/farvla-usb-contact.png
    alt:
      en: "Simulated USB insertion curves for cumulative peak force, intervention weight and joint command changes."
      ko: "USB 삽입 simulation의 누적 peak force, 개입 비중, joint target 차이 곡선."
    caption:
      en: "Each curve averages 25 simulated trials including failures, from 20% to 100% of each rollout. The purple gate in b levels off while the command gap in c keeps changing. Both curves are smoothed. Shading shows one standard error on each side."
      ko: "실패를 포함한 simulation 25회씩을 각 rollout 길이의 20~100% 구간에서 평균했다. b의 보라색 gate가 거의 일정해진 뒤에도 c의 명령 차이는 계속 변한다. b와 c는 평활화했고 음영은 평균 위아래로 표준오차 하나씩이다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.43532v1#page=8
---

## At a Glance

- **Problem.** A USB plug can catch on the rim between two calls to a vision-language-action model (VLA). A correction learned in simulation may misfire when the robot feels a different load.
- **Contribution.** FARVLA uses recorded robot demonstrations to train a force-aware VLA, then learns to revise its commands through reinforcement learning (RL) entirely in simulation.
- **Novelty.** Two encoders learn to predict the same future forces on the real robot. A separate policy proposes a pose and decides how strongly to favor it at each step.
- **Evidence.** On four physical tasks with 50 trials each, mean success went from 66% with TA-VLA to 72% with FARVLA. Giving the proposed pose full weight at every step brought success down to 31%.
- **Limitation.** The gripper already holds the object at the start. Each task has its own teacher and correction policy, so the seven-task total leaves transfer to an unfamiliar insertion untested.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### When holding still takes an intervention

Imagine the USB plug is seated, but the next command would push it farther down. The robot could keep sending the last position it accepted. In FARVLA, that can mean **turning intervention on and asking for zero additional motion**. Turning intervention off would let the planned push through. The difference comes from where the controller starts each candidate move. [Eq. 7](https://arxiv.org/pdf/2612.43532v1#page=5) · [USB teacher](https://arxiv.org/pdf/2612.43532v1#page=13)

The Franka Research 3 holds a plug in a parallel gripper. A fixed RealSense camera sees the work area and another on the wrist sees the gripper. Both send 640 × 480 RGB at about 10 Hz. The arm estimates an external wrench at its stiffness frame, expressed in robot base coordinates. FARVLA takes just the three forces in newtons and drops the three torques. In Isaac Sim the input comes from the translational part of a simulated link wrench, also in base coordinates. Even if the arm follows the same path, a brief collision can produce quite different signals. [Appendix A.1–A.3](https://arxiv.org/pdf/2612.43532v1#page=11)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

### How a replay teaches the model what the arm will feel

The authors replayed 150 teleoperated demonstrations in a reconstructed workspace. Of 40 USB replays, 39 passed validation. Across the four tasks, 145 replays made it into VLA adaptation alongside the 150 real demonstrations. A replay preserves a link to the original recording. If replay speed changes, a saved frame index locates the corresponding instant in the real trajectory. A fractional index calls for linear interpolation. Targets beyond the end of a continuous recording are masked out. [Table 6](https://arxiv.org/pdf/2612.43532v1#page=11) · [Appendix B.2](https://arxiv.org/pdf/2612.43532v1#page=13)

For a plug pressing against an edge, a sustained load and the instant it struck the edge can both be useful. Each encoder normalizes up to 32 past and current three-axis readings with its own domain’s statistics. An exponential moving average with a 0.3 s time constant tracks the load. Subtracting it from the signal leaves the transient. Both streams learn to help predict the next real readings. The simulation encoder can still represent a different impact waveform. [Eqs. 9–11](https://arxiv.org/pdf/2612.43532v1#page=12) · [Eqs. 12–14](https://arxiv.org/pdf/2612.43532v1#page=13)

| Stage | Computation | What it preserves |
| --- | --- | --- |
| Encode each history | Feed one causal temporal convolutional network the trend, its first difference and the sample interval divided by 0.1 s. Feed another the transient, the difference of the original normalized signal and the same interval. | Two 16-dimensional outputs form one 32-dimensional force vector. Separate decoders reconstruct the last 16 samples. |
| Train on the real arm’s recordings | A shared prediction head maps 32 features through 64 hidden units to 15 outputs. Score the next five real three-axis samples, their first differences and peaks. | A representation that anticipates changes in the load. Reconstruction and spectral losses also retain details of the observed signal. |
| Adapt to replay | Initialize the simulation encoder from the real one. Freeze the real encoder and predictor. Backpropagate the same real prediction error through the predictor to the simulation encoder. | An extra loss matches trend features averaged over 4, 8 and 16 steps and their first differences. Only the slow branch receives this direct alignment loss. |

Both encoders now stay frozen. The VLA reads the instruction, images and robot state. Its action expert also receives the ten latest force vectors as projected tokens. The authors adapt pretrained π₀ separately for each task with low-rank updates (LoRA), giving the real and simulated flow-matching losses equal weight over 30,000 updates. The training targets are joint offsets. At inference, adding the current joint positions gives 50 steps of absolute seven-joint targets with gripper commands. The arm executes the first ten steps at 10 Hz before requesting a new plan. [§§3.2–3.3](https://arxiv.org/pdf/2612.43532v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.43532v1#page=11)

### How the teacher decides to lift, descend or hold

During that second a smaller policy, the residual actor, can change each of the ten commands. It learns first from a rule-based teacher that can see exact geometry in simulation. For USB, three consecutive valid observations must put the lateral error below 8 mm, planar uncertainty below 2 mm and tip height between −30 and 20 mm relative to the opening. The teacher then centers the plug and corrects its angle. [Appendix B.3](https://arxiv.org/pdf/2612.43532v1#page=13)

With lateral error below 0.3 mm and angular error below 0.03 rad, or the tip already more than 0.8 mm inside, the teacher advances 0.15 mm per step. A load above 10 N calls for a 0.15 mm lift. Above 12 N it also cuts sideways correction to one fifth. Five reliable estimates in a row with depth above 11.8 mm and lateral error below 0.8 mm trigger a hold. The teacher keeps the intervention label at one and sets all six pose increments to zero. A reliable depth below 9.8 mm or lateral error above 1.2 mm brings correction back. [USB teacher rules](https://arxiv.org/pdf/2612.43532v1#page=13)

That hold contributes to both training losses. Squared error on the six increments counts only where the teacher intervenes, including the zero increments during a hold. Binary cross-entropy on the gate counts every observation. The imitation loss adds 0.15 times the gate loss to the motion loss. USB distillation uses about 600,000 simulated transitions. Proximal policy optimization (PPO) then reduces the imitation weight from 0.17 to 0.02 over one million transitions. Its reward favors progress and completion and penalizes abrupt corrections and loads above 5 N, using the largest tared wrist force magnitude over 12 physics steps at 120 Hz per decision. That penalty starts before the teacher’s lift threshold. [Eqs. 15–16 and Table 7](https://arxiv.org/pdf/2612.43532v1#page=14)

### What controls the plug on the real robot

The VLA, force encoders and geometry estimators stay frozen during PPO. The critic gets nine privileged simulator features. The actor trains with geometry perturbed to mimic visual estimation errors. On the robot, a pair of GeoNet models uses a front crop around the tool, a wrist view and a wrist crop around the object, plus robot and calibration features. The resulting geometry observation describes relative position, rotation and two uncertainties. The robot runs without the teacher or critic. [Appendix B.4](https://arxiv.org/pdf/2612.43532v1#page=14) · [Eq. 17](https://arxiv.org/pdf/2612.43532v1#page=15)

At each step the actor gets 128 values, including the eight geometry entries, a 32-dimensional force vector, joint state, gripper width, past corrections and differences between targets. Five future seven-joint targets relative to the current planned target contribute 35 entries. Three hidden layers of 256 units yield six bounded increments and a sigmoid gate α between zero and one. Typical per-axis scales are 0.6, 0.6 and 0.35 mm in translation and 0.002 rad in rotation. [Actor inputs](https://arxiv.org/pdf/2612.43532v1#page=13) · [Networks](https://arxiv.org/pdf/2612.43532v1#page=14) · [Eq. 18](https://arxiv.org/pdf/2612.43532v1#page=15)

The controller adds the translation increment to the previous accepted command to form the candidate. It moves a fraction α from the current VLA target toward that candidate and interpolates orientation on the rotation group SO(3). During a hold the candidate repeats the previous pose. For example, suppose the VLA plans to push another 0.2 mm and the actor proposes zero increment with α = 0.9. The blended target advances just 0.02 mm before execution checks. These values illustrate the calculation. If inverse kinematics cannot realize the correction, the controller falls back to the nominal target. Workspace, joint, speed, acceleration and tracking limits still apply. The next step reads updated feedback. [Appendix B.4](https://arxiv.org/pdf/2612.43532v1#page=15)

The simulator scores USB insertion separately from the teacher’s hold rule. It requires at least 11.3 mm of insertion, tilt below 3°, a valid fit between shell and socket tongue, and a stable grasp and seating for 0.5 s. A safety interruption or a 60 s timeout before completion counts as failure. The physical goal is insertion into the designated port while keeping the grasp. The authors specify the numerical fit checks for simulation. [Appendix A.4](https://arxiv.org/pdf/2612.43532v1#page=12)

## Evidence

### Did peak force fall because the plug missed the port?

The authors ran a separate USB contact study with 25 trials per method in each environment. FH-VLA is the nominal VLA with the learned force encoder. FARVLA adds the trained residual controller. The arrows below run from FH-VLA to FARVLA. Peak force is the mean of trial maxima, including failures. The two environments measure different forces, so the useful comparisons run across each row. [Table 5](https://arxiv.org/pdf/2612.43532v1#page=8)

| USB contact study | Successes | Gain in percentage points | Mean peak force |
| --- | ---: | ---: | ---: |
| Isaac Sim, object against fixture | 7/25 → 17/25 | +40 | 3.55 → 1.99 N |
| Franka Research 3, estimated external force | 17/25 → 21/25 | +16 | 12.47 → 10.58 N |

Two simulated FARVLA trials stayed below 0.15 N. A miss could lower the average without making any actual contact gentler. The authors held the nominal policy fixed and ran both methods from each of 25 starting conditions. In the 23 pairs where both methods crossed the contact threshold, mean peak force fell from 3.51 to 2.17 N. Across all 25 pairs, eleven succeeded only with FARVLA and one only with FH-VLA. Median final horizontal error fell from 3.52 to 0.48 mm. The two low-load trials alone cannot explain the force result. The paper reports this paired check for simulation. [Appendix C.1](https://arxiv.org/pdf/2612.43532v1#page=15)

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="en" %}

In the middle plot, the average gate approaches 0.9 about halfway through the rollout. On the right, the distance between commanded and nominal joint targets continues to vary. A high gate can favor a candidate that is already close to the VLA target. On another robot, [ForceSteer chooses the VLA’s initial noise and varies damping](/paper/p/2612.37085/). In that experiment USB success rose along with mean peak force. A peak by itself cannot distinguish pressing on the rim from pressing through friction after alignment.

### How much did the gate contribute?

The main evaluation uses the authors’ single-peg, dual-peg, USB and plate tasks. Each method gets 50 trials per task per environment. The four success rates carry equal weight. TA-VLA has the strongest baseline mean among π₀, π₀.₅, ForceVLA and TA-VLA. The original [ForceVLA combines a six-axis wrench with visual and language tokens](/paper/p/2505.22159/). All scores below come from the FARVLA authors’ setup. [Tables 1–2](https://arxiv.org/pdf/2612.43532v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.43532v1#page=7)

| Four-task mean success | TA-VLA | FH-VLA, α = 0 | Fixed 0.5 | Fixed 1 | Learned α |
| --- | ---: | ---: | ---: | ---: | ---: |
| Isaac Sim | 63.5% | 65.0% | 70.0% | 18.0% | **86.0%** |
| Franka Research 3 | 66.0% | 67.5% | 63.5% | 31.0% | **72.0%** |

The authors kept the trained motion actor and set its gate to 0.5 or 1 at inference. Half weight gained five points over FH-VLA in simulation and lost four on the robot. The best tested constant on hardware was zero. Learning the gate and corrections together gained 4.5 points over that condition and six over TA-VLA. The full system’s real USB result here is 41/50 (82%), separate from the 84% in the contact study. [Appendix C.2](https://arxiv.org/pdf/2612.43532v1#page=16) · [Table 1](https://arxiv.org/pdf/2612.43532v1#page=6)

The gap between environments is particularly clear on dual-peg insertion. In simulation FARVLA seated both pegs in all 50 trials. ForceVLA, the best baseline on this task, managed 25/50. On the robot the lead amounted to one success, 29/50 against TA-VLA’s 28/50. Adding L-slot sliding, shaped-peg insertion and sleeve assembly brings FARVLA to 295/350 in simulation and 247/350 on hardware. Each additional task had its own training demonstrations, teacher and residual policy. [Table 1](https://arxiv.org/pdf/2612.43532v1#page=6) · [Appendices D.1–D.3](https://arxiv.org/pdf/2612.43532v1#page=16) · [Seven-task totals](https://arxiv.org/pdf/2612.43532v1#page=17)

### Which parts of training survived the transfer?

On validation data the error in predicting five future real force samples was 0.848 N RMSE from real history and 1.187 N from simulated history. To test how much that objective mattered to control, the authors trained a separate FH-VLA for each encoder. On 45 in-domain physical USB trials, removing shared prediction dropped success from 36 to 21. Removing trend alignment cost one success on the robot, from 36 to 35, despite a drop from 82% to 26% on 50 simulated cases. Only five out-of-domain robot trials were available per variant. FH-VLA with the full encoder completed two. [Table 4](https://arxiv.org/pdf/2612.43532v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.43532v1#page=15)

The teacher comparison also depends on the test set. During PPO the run without distillation never succeeded at a recorded checkpoint on the 12 validation cases. On a separate set of 25 simulated USB trials it succeeded eight times, against 17 with distillation and seven for FH-VLA. [Fig. 8 and Table 9](https://arxiv.org/pdf/2612.43532v1#page=16)

## Further Analysis

A useful design for stopping a planned push is to predict how to move from the last accepted pose separately from how much to trust that alternative.

**Limitation (my reading).** The [fixed-gate comparison](https://arxiv.org/pdf/2612.43532v1#page=16) tests how much the trained actor depends on its gate. An actor trained from the start at a constant weight could learn different increments.

**Proposed check.** Train another actor with α fixed at 0.5 using the same demonstration and PPO budgets, then compare both on matched USB starts for successful seating, peak load after first contact and extra travel after seating.

### Related Papers

- [LATCH keeps the force history leading up to a jam and teaches the robot how to withdraw a wire terminal](/paper/p/2612.38887/)
- [TacFRS uses touch to weight training targets and revises commands from a frozen VLA at 30 Hz](/paper/p/2612.30045/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language-action model(VLA)이 다음 계획을 내기 전에 USB 플러그가 포트 가장자리에 걸릴 수 있다. Simulation에서 잘 통하던 보정도 실제 로봇에 걸리는 힘이 다르면 개입 시점을 잘못 고를 수 있다.
- **기여.** FARVLA는 실물 시연을 활용해 힘을 읽는 VLA를 학습한 뒤, 그 명령을 수정하는 강화학습(RL)은 전부 simulation에서 진행한다.
- **Novelty.** 실물과 simulation의 두 encoder가 실제 팔에 앞으로 걸릴 힘을 공통으로 예측한다. 별도 policy가 매 step마다 pose 후보를 제시하고 그 후보를 얼마나 반영할지 정한다.
- **검증.** 실물 네 과제를 각각 50회 평가한 평균 success rate는 TA-VLA 66%, FARVLA 72%였다. 매번 보정 후보를 100% 반영하자 31%로 떨어졌다.
- **한계.** 평가를 시작할 때 gripper가 이미 물체를 쥐고 있다. 과제마다 teacher와 보정 policy를 따로 두었으므로 일곱 과제의 합계만으로는 낯선 삽입 과제로의 전이를 알 수 없다.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 가만히 있으려면 왜 개입해야 할까

USB 플러그가 끝까지 들어갔는데 다음 명령은 더 아래로 누르라고 한다고 하자. 로봇은 직전에 받아들인 위치 명령을 한 번 더 보내면 된다. FARVLA에서는 이 동작을 가르칠 때 **개입하라는 표시를 켜고 추가로 움직일 양은 0으로 둔다.** 개입을 끄면 원래 계획에 있던 누르기가 그대로 실행된다. 이 차이는 controller가 보정 후보를 만들 때 어디서부터 출발하는지에 달려 있다. [식 7](https://arxiv.org/pdf/2612.43532v1#page=5) · [USB teacher](https://arxiv.org/pdf/2612.43532v1#page=13)

Franka Research 3는 parallel gripper로 플러그를 쥔다. 고정된 RealSense 카메라가 작업대 전체를, 손목의 RealSense 카메라가 gripper 주변을 본다. 두 카메라 모두 약 10 Hz로 640 × 480 RGB 영상을 보낸다. 팔은 stiffness frame에 걸리는 외부 wrench를 추정해 로봇 base 좌표계로 표현한다. FARVLA는 여기서 힘 세 성분만 N 단위로 가져오고 torque 세 성분은 제외한다. Isaac Sim에서는 link wrench에서 같은 좌표계의 힘 세 성분을 가져온다. 팔이 같은 경로를 따라가도 모서리에 순간적으로 부딪힐 때 두 신호는 크게 다를 수 있다. [부록 A.1–A.3](https://arxiv.org/pdf/2612.43532v1#page=11)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

### 시연을 재생해 실제 팔에 걸릴 힘을 예측하는 법

저자들은 작업 공간을 simulation에 복원하고 원격 조작으로 수집한 실물 시연 150개를 하나씩 재생했다. USB 시연을 재생한 40개 중 39개가 검증을 통과했다. 네 과제를 합쳐 실물 시연 150개와 검증을 통과한 replay 145개를 VLA 학습에 썼다. 재생 속도가 달라진 구간은 저장해 둔 원본 frame 번호로 실물 기록의 어느 시점에 해당하는지 찾는다. 두 frame 사이에 걸치면 값을 선형 보간하고, 연속으로 기록한 구간을 벗어나는 미래 target은 loss 계산에서 뺀다. [표 6](https://arxiv.org/pdf/2612.43532v1#page=11) · [부록 B.2](https://arxiv.org/pdf/2612.43532v1#page=13)

플러그가 가장자리를 누르고 있다면 처음 부딪힌 순간의 충격과 이후에도 계속 걸리는 하중이 모두 단서다. 각 encoder는 현재를 포함해 과거로 최대 32개 시점의 3축 힘을 가져와 각 domain의 통계로 정규화한다. 시간 상수가 0.3초인 지수이동평균으로 느리게 변하는 추세를 구하고, 원래 신호에서 그 추세를 빼 순간적인 성분을 얻는다. 두 domain 모두 같은 실물 힘을 예측하면서도 충격의 모양은 서로 다르게 표현할 수 있다. [식 9–11](https://arxiv.org/pdf/2612.43532v1#page=12) · [식 12–14](https://arxiv.org/pdf/2612.43532v1#page=13)

| 단계 | 계산 | 학습에 쓰는 정보 |
| --- | --- | --- |
| 힘 이력 인코딩 | 첫 번째 causal temporal convolutional network에는 추세, 추세의 1차 차분, 표본 간격을 0.1초로 나눈 값을 준다. 두 번째에는 순간 성분, 정규화한 원 신호의 차분, 같은 시간 간격 정보를 준다. | 16차원 출력 둘을 합쳐 32차원 force vector를 만든다. 별도 decoder들이 최근 16개 표본을 복원한다. |
| 실물 기록 학습 | 공용 prediction head는 32차원 입력을 받아 hidden unit 64개를 거쳐 15개 값을 출력한다. 다음 다섯 시점의 실물 3축 힘, 시점 간 차이와 peak를 기준으로 오차를 잰다. | 하중이 어떻게 달라질지 예측하는 데 필요한 특징을 배운다. Reconstruction loss와 spectral loss로 이미 관측한 신호의 세부 변화도 보존한다. |
| Replay에 적응 | 실물 encoder로 simulation encoder를 초기화한다. 실물 encoder와 predictor는 동결하고, 같은 실물 힘에 대한 예측 오차를 predictor를 통해 simulation encoder로 역전파한다. | 4·8·16 step씩 평균한 추세 특징과 그 차분을 서로 맞추는 loss를 더한다. 느린 변화를 다루는 경로에만 이 정렬 항을 직접 적용한다. |

이제 두 encoder를 모두 동결한다. VLA에는 지시문과 영상, 로봇 상태를 주고, 최근 10개의 force vector는 token으로 변환해 action expert에 넣는다. 저자들은 사전학습한 π₀를 과제마다 LoRA로 30,000회 업데이트하면서 실물과 simulation의 flow-matching loss를 절반씩 반영했다. 학습 target은 현재 관절 위치에서 얼마나 움직일지 나타내는 joint offset이다. Inference 때는 현재 관절 위치를 더해 7개 관절의 절대 목표 위치와 gripper 명령을 50 step 길이로 얻는다. 팔은 앞에서부터 10개를 10 Hz로 실행한 뒤 새 계획을 요청한다. [§§3.2–3.3](https://arxiv.org/pdf/2612.43532v1#page=4) · [부록 A.2](https://arxiv.org/pdf/2612.43532v1#page=11)

### Teacher가 플러그를 들거나 내리거나 멈추는 기준

새 계획을 받기까지 약 1초 동안 작은 보정 policy인 residual actor가 10개 명령을 하나씩 고칠 수 있다. 이 actor는 먼저 simulation에서 정확한 위치와 방향을 볼 수 있는 규칙 기반 teacher를 모방한다. USB의 경우 유효한 관측이 세 번 연속으로 다음 조건을 충족하면 teacher가 개입한다. 옆으로 빗나간 거리가 8 mm 미만이고 평면 위치의 불확실성이 2 mm 미만이며 플러그 끝의 높이가 포트 입구 기준 −30~20 mm 안에 들어와야 한다. 그때부터 플러그 중심을 맞추고 각도를 고친다. [부록 B.3](https://arxiv.org/pdf/2612.43532v1#page=13)

옆으로 빗나간 거리가 0.3 mm 미만이고 각도 오차가 0.03 rad 미만이면 한 step에 0.15 mm씩 내린다. 끝이 이미 입구보다 0.8 mm 넘게 들어갔을 때도 내린다. 힘이 10 N을 넘으면 0.15 mm 들어 올리고, 12 N을 넘으면 옆으로 고치는 양도 5분의 1로 줄인다. 신뢰할 수 있는 추정에서 삽입 깊이가 11.8 mm를 넘고 옆으로 빗나간 거리가 0.8 mm 미만인 상태가 다섯 번 연속으로 확인되면 현재 자세를 유지한다. 이때 teacher는 개입 label을 1로 유지하고 여섯 축의 pose 변화량을 모두 0으로 둔다. 이후 신뢰할 수 있는 추정에서 깊이가 9.8 mm 아래로 내려가거나 옆으로 1.2 mm 넘게 빗나가면 다시 보정한다. [USB teacher 규칙](https://arxiv.org/pdf/2612.43532v1#page=13)

자세를 유지하는 이 표본은 두 loss에 모두 들어간다. 여섯 축의 변화량에 대한 제곱 오차는 teacher가 개입한 표본에서만 계산하므로 변화량이 0인 유지 동작까지 학습한다. 개입 여부에 대한 gate의 binary cross-entropy는 모든 관측에서 구한다. 두 번째 loss에 0.15를 곱해 첫 번째에 더한 것이 imitation loss다. USB의 teacher distillation에는 simulation에서 약 60만 회의 상태 전이를 썼다. 이어서 proximal policy optimization(PPO)을 100만 회의 상태 전이에 걸쳐 진행하며 imitation loss의 비중을 0.17에서 0.02로 줄인다. 과제 진행과 완료에는 보상을 주고 급격한 보정과 과도한 힘에는 벌점을 준다. 물리 연산은 120 Hz로 돌아가므로 10 Hz로 한 번 판단하는 사이에 12 step이 지난다. 이 구간에서 영점을 보정한 손목 힘의 크기가 가장 컸을 때를 기준으로 벌점을 매긴다. 5 N을 넘으면 벌점이 생기므로 teacher가 들어 올리는 기준인 10 N보다 일찍 비용이 발생한다. [식 15–16과 표 7](https://arxiv.org/pdf/2612.43532v1#page=14)

### 실제 팔에서는 누가 플러그를 제어하나

PPO 동안 VLA와 force encoder, geometry estimator는 동결한다. Critic은 simulation에서만 알 수 있는 특징 아홉 개를 더 받는다. Actor는 영상 기반 추정 오차를 흉내 내 위치와 방향에 오차를 더한 상태에서 학습한다. 실물에서는 GeoNet 두 개가 정면 영상에서 공구 주변을 자른 화면, 손목 영상, 손목 영상에서 물체 주변을 자른 화면에 로봇과 카메라 보정 정보를 더해 쓴다. 이렇게 얻은 geometry 관측에는 상대 위치와 회전, 두 가지 불확실성이 담긴다. 실행할 때는 teacher와 critic이 빠진다. [부록 B.4](https://arxiv.org/pdf/2612.43532v1#page=14) · [식 17](https://arxiv.org/pdf/2612.43532v1#page=15)

매 step마다 actor가 받는 값은 128개다. 위의 geometry 8차원, force vector 32차원, 관절 상태와 gripper 폭, 직전 보정 이력과 목표 간 차이 등이 들어간다. 앞으로 다섯 step 동안 각 관절의 목표가 이번 목표에서 얼마나 달라지는지 나타내는 값만 5 × 7 = 35개다. Actor는 각각 256개 unit으로 구성된 hidden layer 세 개를 거쳐 크기를 제한한 변화량 여섯 개와 0에서 1 사이의 sigmoid gate α를 낸다. 축별 변화량의 대표적인 크기 상한은 평행 이동에서 0.6, 0.6, 0.35 mm이고 회전에서 각각 0.002 rad이다. [Actor 입력](https://arxiv.org/pdf/2612.43532v1#page=13) · [Network](https://arxiv.org/pdf/2612.43532v1#page=14) · [식 18](https://arxiv.org/pdf/2612.43532v1#page=15)

Controller는 직전에 받아들인 위치 명령에 이번 이동량을 더해 후보를 만든다. VLA가 이번에 계획한 위치에서 후보까지의 거리에 α를 곱한 만큼 후보 쪽으로 옮기고, 회전은 회전군 SO(3) 위에서 보간한다. 앞서 본 자세 유지 동작에서는 후보가 직전 자세와 같다. 계산 예로 VLA가 0.2 mm 더 누르려 하는데 actor가 이동량 0에 α = 0.9를 냈다고 하자. 실행 전 검사를 거치기 직전의 목표는 0.02 mm만 더 누르는 위치다. 보정한 자세의 inverse kinematics를 풀 수 없으면 VLA의 원래 목표로 돌아간다. 최종 명령에는 작업 공간, 관절, 속도, 가속도, 추종 오차의 제한이 적용된다. 다음 step에서는 다시 최신 관측을 읽는다. [부록 B.4](https://arxiv.org/pdf/2612.43532v1#page=15)

Simulation에서 삽입 성공을 판정하는 기준은 teacher의 자세 유지 기준과 다르다. USB가 적어도 11.3 mm 들어가고, 축 기울기는 3° 미만이어야 한다. 플러그 외피와 포트 안쪽 돌기가 제대로 맞물린 채로 삽입 상태와 파지가 0.5초 동안 안정적이어야 한다. 완료 전에 안전상 중단되거나 60초를 넘기면 실패다. 실물 목표는 플러그를 계속 쥔 채 지정된 포트에 꽂는 것이다. 저자들이 수치로 명시한 맞물림 판정은 simulation에 해당한다. [부록 A.4](https://arxiv.org/pdf/2612.43532v1#page=12)

## 검증 결과

### 플러그가 포트에 닿지 않아 peak force가 작아졌을까

저자들은 USB의 접촉을 따로 분석하기 위해 환경별로 각 방법을 25회씩 평가했다. FH-VLA는 학습한 force encoder를 쓰는 기본 VLA이고, FARVLA는 여기에 학습한 residual controller를 붙인다. 표의 화살표는 FH-VLA에서 FARVLA로 바꾼 결과다. 실패까지 포함해 각 시도에서 힘의 최댓값을 구한 뒤 평균했다. 두 환경에서 측정하는 힘이 다르므로 각 행 안에서 두 방법을 비교해야 한다. [표 5](https://arxiv.org/pdf/2612.43532v1#page=8)

| USB 접촉 실험 | 성공 횟수 | Success rate 차이(%p) | 평균 peak force |
| --- | ---: | ---: | ---: |
| Isaac Sim, 물체와 고정구 사이의 접촉력 | 7/25 → 17/25 | +40 | 3.55 → 1.99 N |
| Franka Research 3, 로봇이 추정한 외력 | 17/25 → 21/25 | +16 | 12.47 → 10.58 N |

FARVLA로 실행한 simulation 25회 중 두 번은 힘이 0.15 N에 미치지 못했다. 포트를 아예 비껴가도 평균은 내려가므로, 실제로 닿았을 때도 힘이 줄었는지 확인할 필요가 있다. 저자들은 기본 policy를 고정하고 같은 초기 조건 25개에서 두 방법을 한 쌍씩 비교했다. 두 방법 모두 접촉 기준을 넘긴 23쌍에서도 평균 peak force는 3.51 N에서 2.17 N으로 낮아졌다. 전체 25쌍 중 FARVLA만 성공한 경우는 11번, FH-VLA만 성공한 경우는 한 번이었다. 마지막 수평 위치 오차의 중앙값도 3.52 mm에서 0.48 mm로 줄었다. 하중이 작았던 두 번만으로는 힘의 감소를 설명할 수 없다. 저자들은 두 방법을 같은 초기 조건에서 짝지어 분석한 결과를 simulation에 대해서만 보고했다. [부록 C.1](https://arxiv.org/pdf/2612.43532v1#page=15)

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="ko" %}

가운데 그림에서는 실행 시간의 절반쯤에 평균 gate가 0.9에 가까워진다. 오른쪽을 보면 실제로 보낸 joint target과 원래 목표의 차이는 그 뒤에도 계속 변한다. Gate 값이 크더라도 후보가 VLA의 원래 목표와 이미 가까우면 명령은 조금만 바뀐다. 다른 로봇에서 [ForceSteer는 VLA의 초기 noise를 고르고 동작 중 damping을 바꾼다](/paper/p/2612.37085/). 그 실험에서는 USB 삽입의 success rate와 평균 peak force가 함께 올랐다. 최댓값만으로는 입구 가장자리를 눌렀는지, 정렬을 마치고 마찰을 이겨 내며 밀었는지 구분하기 어렵다.

### Gate가 기여한 폭은 얼마인가

본 평가에는 저자들이 구성한 single-peg 삽입, dual-peg 삽입, USB 삽입, 판 밀기 네 과제를 썼다. 환경별로 각 방법을 과제당 50회씩 평가하고 네 success rate를 같은 비중으로 평균했다. π₀, π₀.₅, ForceVLA, TA-VLA 중 평균이 가장 높은 baseline은 TA-VLA였다. 원래 [ForceVLA는 6D wrench를 시각·언어 token과 결합한다](/paper/p/2505.22159/). 아래 수치는 모두 FARVLA 연구진의 실험에서 나왔다. [표 1–2](https://arxiv.org/pdf/2612.43532v1#page=6) · [표 3](https://arxiv.org/pdf/2612.43532v1#page=7)

| 네 과제 평균 success rate | TA-VLA | FH-VLA, α = 0 | 0.5 고정 | 1 고정 | 학습한 α |
| --- | ---: | ---: | ---: | ---: | ---: |
| Isaac Sim | 63.5% | 65.0% | 70.0% | 18.0% | **86.0%** |
| Franka Research 3 | 66.0% | 67.5% | 63.5% | 31.0% | **72.0%** |

0.5와 1로 고정한 조건에서는 학습을 마친 동일한 actor가 이동량을 내고 inference 때 gate만 상수로 바꿨다. 절반만 반영했을 때 FH-VLA에 비해 simulation에서는 5%p 올랐지만 실물에서는 4%p 낮아졌다. 실물에서 시험한 상수 중 가장 나은 값은 0이었다. Gate와 보정량을 함께 학습하면 이 조건보다 4.5%p, TA-VLA보다 6%p 높았다. 본 평가에서 FARVLA는 실물 USB 삽입 50회 중 41회(82%) 성공했다. 앞선 접촉 분석 25회에서 나온 84%와는 별도 결과다. [부록 C.2](https://arxiv.org/pdf/2612.43532v1#page=16) · [표 1](https://arxiv.org/pdf/2612.43532v1#page=6)

두 환경의 차이는 핀 두 개를 동시에 끼울 때 뚜렷하다. Simulation에서 FARVLA는 50/50회, 이 과제의 가장 강한 baseline인 ForceVLA는 25/50회 성공했다. 실물에서는 FARVLA 29/50회와 TA-VLA 28/50회로 한 번 차이였다. L자 홈 따라 밀기, 십자형 핀 삽입, 기둥에 슬리브 끼우기까지 합치면 FARVLA는 simulation 295/350회, 실물 247/350회 성공했다. 추가 과제에도 각각 별도 학습 시연과 teacher, residual policy가 있었다. [표 1](https://arxiv.org/pdf/2612.43532v1#page=6) · [부록 D.1–D.3](https://arxiv.org/pdf/2612.43532v1#page=16) · [일곱 과제 합계](https://arxiv.org/pdf/2612.43532v1#page=17)

### 학습의 어떤 부분이 실물에서도 효과가 있었나

Validation set에서 다음 다섯 시점의 실물 힘을 예측한 RMSE는 실물 이력을 넣으면 0.848 N, simulation 이력을 넣으면 1.187 N이었다. 저자들은 이 학습 목표가 제어에 얼마나 중요한지 보려고 encoder 조건마다 FH-VLA를 새로 학습했다. 실물 USB의 in-domain 45회에서 두 encoder가 공유하던 예측 목표를 빼면 성공이 36회에서 21회로 줄었다. 추세 정렬을 뺀 효과는 simulation 50회에서 82%가 26%로 떨어진 데 비해 실물에서는 36회에서 35회로 한 번 차이였다. 실물 out-of-domain 평가는 조건당 다섯 번뿐이었고 전체 encoder를 쓴 FH-VLA가 그중 두 번 성공했다. [표 4](https://arxiv.org/pdf/2612.43532v1#page=7) · [표 8](https://arxiv.org/pdf/2612.43532v1#page=15)

Teacher의 역할도 평가 집합을 구분해야 보인다. Distillation을 생략했을 때는 PPO 학습 중 기록한 모든 checkpoint에서 validation 결과가 12회 중 0회였다. 그런데 별도 USB simulation 25회에서는 이 방법도 여덟 번 성공했다. Distillation을 적용한 FARVLA는 17번, FH-VLA는 일곱 번 성공했다. [그림 8과 표 9](https://arxiv.org/pdf/2612.43532v1#page=16)

## 추가 분석

이미 계획된 누르기를 멈추려면 직전의 명령에서 어디로 움직일지와 그 후보를 얼마나 신뢰할지를 따로 예측하는 설계를 활용할 수 있다.

**한계(필자의 판단).** [Gate를 고정한 비교](https://arxiv.org/pdf/2612.43532v1#page=16)는 학습을 마친 actor가 자신의 gate에 얼마나 의존하는지 보여준다. 처음부터 일정한 비중으로 학습했다면 actor가 다른 이동량을 배웠을 가능성이 있다.

**확인 제안.** 시연 수와 PPO 학습량을 맞춰 α를 처음부터 0.5로 고정한 actor를 추가로 학습한 뒤, 같은 USB 초기 조건에서 체결 성공, 첫 접촉 이후의 peak force, 체결 후 더 움직인 거리를 두 방식 간에 비교해 볼 수 있다.

### 관련 논문

- [걸리기 직전의 힘 이력을 남겨 단자를 빼내는 동작을 가르치는 LATCH](/paper/p/2612.38887/)
- [TacFRS가 촉각으로 학습 target에 시연을 반영할 비중을 정하고 동결한 VLA의 명령을 30 Hz로 수정하는 방법](/paper/p/2612.30045/)
