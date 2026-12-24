---
layout: paper-brief
nav_exclude: true
section: paper
title: "Exo-UMI: An In-the-Wild Robot Teaching System with Exoskeleton Tracking and the Action-Conditioned Tactile Expert"
description: "Exo-UMI uses predicted fingertip contact to revise unsent actions. On soft cubes, ACTE completed 18 of 20 stacks versus 15 with direct tactile feedback."
paper_id: "arxiv:2612.38187"
permalink: /paper/p/2612.38187/
comment_id: "paper-2612.38187"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Pengyu An", "Yancong Wei", "Yu Zhang", "Sicheng Liu", "Kangkang Dong", "Houde Liu"]
affiliations: ["Tsinghua Shenzhen International Graduate School", "Actibot Intelligence"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38187v1
aliases: ["Exo-UMI", "ACTE", "Action-Conditioned Tactile Expert", "TCCI", "Three-Channel Contact Image"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38187v1
summary: "Exo-UMI records hand-guided gripper motion and touch so a robot can learn what contact to expect during a planned movement. On soft cubes, the NERO arm completed 18 of 20 stacks with ACTE, 15 with direct tactile feedback and 13 without touch."
summary_ko: "Exo-UMI는 사람이 시연할 때 그리퍼의 움직임과 손끝 접촉을 함께 기록한다. 이 기록으로 동작에 따른 촉각을 예측하는 ACTE를 썼을 때 NERO는 부드러운 큐브 쌓기에 20회 중 18회 성공했고, 현재 촉각으로 직접 보정하면 15회, 촉각을 빼면 13회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.system, contribution.hardware, contribution.method, artifact.policy, artifact.encoder, goal.success-improvement, goal.control-responsiveness]
featured_tags: [family.vla, sensor.resistive, site.fingertip, execution.action-chunking, metric.real-robot-success-rate]
conditions:
  - label: "Exo-UMI handheld parallel gripper · MyController S570, AS5600, wrist RGB and two 5 × 6 fingertip arrays · 1,407 demonstrations in 479 minutes"
    source: "§III.A–B, Algorithm 1, Figs. 1 and 3, §V.A, Table I, Fig. 6"
    tags: [methodrole.proposed-method, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.in-the-wild, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.motion-capture, collectionmethod.instrumented-rig, dataunit.trajectory, dataunit.episode, alignment.time-synchronized, alignment.cross-embodiment, annotation.action-label, dataquality.calibration, metric.sample-count, metric.throughput, metric.latency, action.cartesian-delta, action.gripper-command, frame.end-effector-frame]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.measured, stage.data-collection]
      - [modality.proprioception, sensor.magnetic, origin.measured, stage.data-collection]
      - [modality.proprioception, reference.tcp, origin.derived, stage.data-collection]
  - label: "Tracking check · PiPER SDK reference with orientation compensation · RMS of three axis MAEs 3.6 mm"
    source: "§V.C, Figs. 7–8"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, dataquality.calibration, metric.pose-error]
    sensors:
      - [modality.proprioception, reference.tcp, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [modality.proprioception, sensor.magnetic, reference.tcp, origin.derived, use.evaluation-only, stage.offline-assessment]
  - label: "PiPER · toy duck 80%, parcel 90%, optical module 80%, hard cubes 70% · 20 trials per task"
    source: "§III.B, §V.A and C, Table I, Fig. 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, task.pick-and-place, task.insertion, object.rigid-object, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, metric.success-rate]
  - label: "NERO · soft cubes 90%, plugging in 70%, scooping food 80% · 20 trials per task"
    source: "§III.B, §V.A and C, Table I, Fig. 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, task.pick-and-place, task.insertion, task.tool-use, object.deformable-object, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, metric.success-rate]
  - label: "Stage 1 · π₀.₅ without touch · rank-16 LoRA on PaliGemma"
    source: "§IV.A, Eq. 3, Fig. 4, §V.A"
    base_model: modelname.paligemma
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.lora, learning.imitation-learning, trainstage.fine-tuning, modality.language, modality.proprioception, split.episode-split, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.training-and-inference]
  - label: "Stage 1 · full fine-tuning of the flow-matching Action Expert and projections · 50 actions with 10 valid dimensions"
    source: "§III.B, §IV.A, Eq. 3, §V.A"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, family.action-model, lineage.foundation-vla, mechanism.flow-matching, inference.multi-step, role.planner, adapt.full-fine-tuning, learning.imitation-learning, trainstage.fine-tuning, traincoverage.single-task-training, modality.language, modality.proprioception, execution.action-chunking, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, repro.hyperparameters]
  - label: "TCCI · magnitude, occupancy and change · three-layer CNN reconstruction pretraining"
    source: "§IV.C, Eq. 5, Fig. 5, §V.E"
    tags: [methodrole.proposed-method, family.tactile-encoder, backbone.cnn, objective.reconstruction, learning.self-supervised-learning, trainstage.pretraining]
    sensors:
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.measured, stage.training-only]
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, signal.contact-binary, origin.derived, use.training-target, stage.training-only]
  - label: "Held-out tactile prediction · probes of seven frozen Action Expert layers · MSE 0.327 for layer 4"
    source: "§IV.B, Eq. 4, §V.D, Table III"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, taskgen.representation-probing, taskgen.forecasting, protocol.offline-evaluation, exposure.held-out]
    sensors:
      - [modality.touch, site.fingertip, origin.derived, use.training-target, stage.offline-assessment]
  - label: "NERO · full ACTE on soft cubes · 18/20 with predicted and measured contact"
    source: "§IV.C–E, Eqs. 5–9, §V.A–B and E, Tables II and IV"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, family.tactile-encoder, lineage.foundation-vla, adapt.module-addition, adapt.input-extension, adapt.frozen-backbone, mechanism.flow-matching, backbone.cnn, backbone.transformer, system.reactive-policy, fusion.residual-adapter, acceleration.caching, learning.imitation-learning, objective.reconstruction, taskgen.forecasting, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, modality.proprioception, modality.language, execution.action-chunking, execution.closed-loop, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, object.deformable-object, evalcoverage.single-task-evaluation, probe.controlled-ablation, ablation.with-touch, ablation.data-matched, statistics.paired-trials, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.training-and-inference]
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [modality.touch, sensor.resistive, site.fingertip, signal.contact-binary, granularity.per-taxel, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, origin.derived, use.training-target, stage.training-only]
  - label: "NERO · soft cubes · frozen Stage 1 policy without Stage 2 · 13/20"
    source: "§IV.A, §V.A–B, Table II"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, adapt.frozen-backbone, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, object.deformable-object, execution.action-chunking, modality.proprioception, modality.language, probe.controlled-ablation, ablation.without-touch, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.training-and-inference]
  - label: "NERO · soft cubes · direct feedback from current touch and base plan · 15/20"
    source: "§V.A–B, Eq. 10, Table II"
    tags: [methodrole.baseline, methodrole.ablation, modelname.pi0-5, family.vla, family.tactile-encoder, adapt.frozen-backbone, system.reactive-policy, backbone.cnn, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, object.deformable-object, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, ablation.with-touch, ablation.data-matched, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.training-and-inference]
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
  - label: "NERO · soft cubes · ACTE with the same tactile encoder initialized at random · 17/20"
    source: "§V.A–B, Table II"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, family.tactile-encoder, adapt.frozen-backbone, backbone.cnn, backbone.transformer, system.reactive-policy, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, object.deformable-object, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, ablation.with-touch, ablation.data-matched, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.training-and-inference]
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
  - label: "Soft cubes · T-Dex-style CNN on magnitude heatmaps · 80% success and 88% completion"
    source: "§V.E, Table IV"
    tags: [methodrole.baseline, family.tactile-encoder, backbone.cnn, adapt.architecture-reuse, objective.reconstruction, evalenv.real-robot, armcount.single-arm, task.pick-and-place, object.deformable-object, ablation.data-matched, metric.success-rate, metric.task-score]
    sensors:
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.derived, use.policy-input, stage.training-and-inference]
  - label: "Soft cubes · PercepSkin-style Transformer on spatial taxel tokens · 85% success and 90% completion"
    source: "§V.E, Table IV"
    tags: [methodrole.baseline, family.tactile-encoder, backbone.transformer, adapt.architecture-reuse, objective.reconstruction, evalenv.real-robot, armcount.single-arm, task.pick-and-place, object.deformable-object, ablation.data-matched, metric.success-rate, metric.task-score]
    sensors:
      - [modality.touch, sensor.resistive, site.fingertip, granularity.per-taxel, origin.derived, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.38187/images/fig1-exo-umi.png
    alt:
      en: "Handheld Exo-UMI gripper, TCCI reconstruction through eight tokens and the ACTE policy."
      ko: "휴대용 Exo-UMI 그리퍼, 여덟 token으로 TCCI를 복원하는 과정과 ACTE policy."
    caption:
      en: "Follow the two fingertip arrays into the eight spatial tokens at the top. The policy below uses this learned representation to compare expected and observed contact."
      ko: "위쪽에서 두 손끝 센서의 측정값이 공간별 token 여덟 개로 바뀐다. 아래쪽 policy는 이 표현으로 예상한 접촉과 실제 접촉을 비교한다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.38187v1#page=2"
  - image: /paper/p/2612.38187/images/fig6f-soft-cubes.png
    alt:
      en: "Soft-cube demonstration at frame 186 with wrist image, left and right contact maps, jaw width and tool trajectory."
      ko: "부드러운 큐브 쌓기 시연의 186번째 프레임에서 기록한 손목 영상, 좌우 접촉 분포, 그리퍼 폭과 도구 궤적."
    caption:
      en: "At the red dot, the jaws are still 34 mm apart. Compare the lower rows of the two contact maps before the gripper opens."
      ko: "빨간 점에서 그리퍼 폭은 34 mm다. 그리퍼가 열리기 직전 두 손끝의 접촉 분포가 맨 아래 행에서 어떻게 다른지 볼 수 있다."
    locator: "Fig. 6f"
    source: "https://arxiv.org/pdf/2612.38187v1#page=6"
  - image: /paper/p/2612.38187/images/fig5-tcci.png
    alt:
      en: "A contact sample split into relative magnitude, binary mask and absolute change, then combined into TCCI."
      ko: "한 접촉 샘플의 상대 세기, 이진 마스크, 변화량의 절댓값과 세 채널을 합친 TCCI."
    caption:
      en: "The lower rows in (b) show contact while (c) is almost black. A finger can stay in contact with very little change between samples."
      ko: "(b)의 아래쪽에는 접촉이 뚜렷한데 (c)는 거의 검다. 접촉이 지속돼도 프레임 사이의 변화량은 작을 수 있다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.38187v1#page=5"
  - image: /paper/p/2612.38187/images/fig4-acte.png
    alt:
      en: "Frozen vision-language model and Action Expert feeding ACTE and a residual decoder that revises planned commands."
      ko: "동결한 vision-language model과 Action Expert의 출력으로 접촉을 예측하고 residual decoder로 명령을 보정하는 구조."
    caption:
      en: "The upper arrow carries the original actions. At the right, the corrector uses fresh touch alongside the prediction to adjust the commands still awaiting dispatch."
      ko: "위쪽 화살표는 처음 계획한 동작을 나타낸다. 오른쪽 보정기는 새로 측정한 촉각과 예측을 함께 읽어 전송 전인 명령을 고친다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.38187v1#page=5"
---

## At a Glance

- **Problem.** A handheld gripper can lose visual tracking under occlusion. Later, a robot copying the motion may have a poor view of the contact inside the jaws.
- **Contribution.** Exo-UMI tracks motion through exoskeleton joints and records both fingertips on the same clock as wrist video and jaw width.
- **Novelty.** The Action-Conditioned Tactile Expert (ACTE) predicts the fingertip signals a plan should produce. A second network compares that prediction with fresh touch and adjusts only commands the robot has yet to receive.
- **Evidence.** A real NERO arm completed 18 of 20 soft-cube stacks with ACTE, 15 with direct tactile feedback and 13 with the base π₀.₅ policy.
- **Limitation.** The authors deployed the system on seven tasks but tested ACTE components on one task with one training seed.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What the jaws feel at 34 mm

In the soft-cube demonstration, the gripper closes from about 74 mm to 34 mm and stays there. At frame 186, the wrist camera shows a blue mat with a sliver of green at the bottom. The bottom row shows contact on the left fingertip and is dark on the right. Soon the gripper opens. This is a human demonstration. The authors give no prediction or robot correction for this frame. [Fig. 6f](https://arxiv.org/pdf/2612.38187v1#page=6)

{% assign demo = page.figures[1] %}{% include paper-figure.html figure=demo lang="en" %}

Fading contact on one side makes sense during release. The same change while carrying the cube might call for a grip adjustment. To learn this distinction, ACTE needs each reading aligned to the motion that produced it.

The demonstrator moves a parallel gripper attached to a MyController S570 exoskeleton. Forward kinematics converts magnetic joint readings to endpoint pose even under occlusion. Calibration maps the AS5600 encoder angle to jaw width. The recorder timestamps those streams, a 140° wrist camera and two silicone-covered 5 × 6 piezoresistive arrays on one clock. It interpolates pose and width and accounts for camera and robot delay. The measured camera delay of 96 ms is nearly one 100 ms action interval. [§III.A](https://arxiv.org/pdf/2612.38187v1#page=2) · [§III.B](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5)

### Contact that persists and contact that changes

For each sensing element, or taxel, the authors subtract the baseline, suppress readings below 100 counts, use a common scale of 2,000 counts and filter over time. The resulting magnitude r lies between zero and one. A **Three-Channel Contact Image (TCCI)** stores r, a flag for r above 0.05, and the absolute change in r since the preceding frame. An increase and a decrease of equal size produce the same change value. A bright change alone cannot identify slip. [Eq. 5](https://arxiv.org/pdf/2612.38187v1#page=4)

{% assign channels = page.figures[2] %}{% include paper-figure.html figure=channels lang="en" %}

The two arrays form a 6 × 10 grid. Saving expands this to a 180 × 300 image with 8-bit channels. Loading restores the grid and swaps the last two channels. A three-layer CNN turns this into a 2 × 4 grid of 256-dimensional vectors, called tactile tokens. Reconstruction pretraining uses smooth L1 loss for magnitude and change and binary cross-entropy for contact. [§IV.C](https://arxiv.org/pdf/2612.38187v1#page=4)

### Predicting touch from the intended motion

For soft cubes, π₀.₅ reads two 224 × 224 wrist frames, an instruction and the robot state. In Stage 1, the authors fit rank-16 LoRA adapters on the PaliGemma vision-language model and fully update the Action Expert and its projections. The planner learns demonstrated actions without touch. Ten flow-matching steps generate an **action chunk** of 50 commands at 10 Hz. The horizon is five seconds. Replanning frequency is unspecified. [§IV.A](https://arxiv.org/pdf/2612.38187v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.38187v1#page=4) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5)

All actions share the tool center point (TCP) at the initial observation as their reference. Each row encodes translation (3), the first two rows of the relative rotation matrix (6) and jaw width (1). Padding to 32 dimensions preserves checkpoint compatibility. The loss ignores padding. [Algorithm 1](https://arxiv.org/pdf/2612.38187v1#page=3)

Which internal features of this plan predict contact? With the planner and tactile target encoder frozen, the authors train probes at seven Action Expert layers to predict pooled tactile features now and over the next eight steps. Layer index 4, counting from zero, gives the lowest held-out mean squared error, 0.327 against 1.135 at index 17. Projecting its 1,024 features to 256 dimensions gives **Action Plan Memory**. This offline probe leaves real stacking performance by layer unknown. [Eq. 4](https://arxiv.org/pdf/2612.38187v1#page=4) · [Table III](https://arxiv.org/pdf/2612.38187v1#page=7)

{% assign policy = page.figures[3] %}{% include paper-figure.html figure=policy lang="en" %}

In Stage 2 the planner stays frozen. A Transformer predicts tactile tokens from the memory, actions, execution offset and markers separating elapsed from editable actions. During training, only elapsed actions may come from the demonstration. The corrector sees synthetic errors in the editable actions on 70% of samples. The predictor still trains on the clean plan because the demonstration contains no measurement of what the perturbed motion would have felt like. [Eqs. 6–8](https://arxiv.org/pdf/2612.38187v1#page=4)

Each plan supplies four training offsets, 30% sampled uniformly and 70% biased toward first contact and large changes. The loss covers editable actions, correction size, tactile reconstruction and feature prediction for the current and next eight steps. Correction gradients reach the tactile encoder while the target features stay detached. Each stage takes 30,000 updates. [§IV.E and Eq. 9](https://arxiv.org/pdf/2612.38187v1#page=5)

### Which command can still change?

At deployment the robot caches the plan memory and expected touch once, using the entire generated plan. For each new reading, only the tactile encoder and residual decoder run. At the current offset, the decoder receives the plan context, measured and predicted tokens, and measured minus predicted values at matching positions. The predictor and decoder each have three Transformer layers with eight attention heads. The paper gives no measured correction frequency. [§IV.D–E](https://arxiv.org/pdf/2612.38187v1#page=4) · [Deployment](https://arxiv.org/pdf/2612.38187v1#page=5)

Consider an illustrative update while carrying the cube. Number the actions from zero. The delay-adjusted observation points to row 8, the arm has executed through row 7, and the controller has received through row 10. The decoder compares touch at row 8 and can first change row 11. Equation 8 takes the maximum of the observation offset and the two exclusive endpoints. Earlier commands retain any corrections already sent.

The decoder limits each correction to ±0.25 in normalized units, then clips each updated value to [−1, 1]. Suppose an unsent entry rises from 0.20 to 0.30. If still editable, a new correction of −0.04 gives **0.16**. Each update starts from the original plan. The robot reconstructs the rotation, composes the relative pose with the reference TCP and checks the workspace in base coordinates before applying inverse kinematics. Only a completed stack earns a success. A good grasp followed by a failed placement scores zero. [Eq. 8](https://arxiv.org/pdf/2612.38187v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.B](https://arxiv.org/pdf/2612.38187v1#page=6)

## Evidence

### Three more completed stacks

The authors recorded 201 demonstrations in 46 minutes for soft cubes, reserved 5% of episodes for validation and used training seed 42. The four policies shared the Stage 1 checkpoint, data split, deployment limits and 20 initial conditions on the seven-axis NERO. Trials ran in randomized blocks. [§V.A–B](https://arxiv.org/pdf/2612.38187v1#page=5) · [Table II](https://arxiv.org/pdf/2612.38187v1#page=7)

| NERO on soft cubes | How fingertip readings enter the policy | Complete stacks | Success rate |
| --- | --- | ---: | ---: |
| π₀.₅ after Stage 1 | No touch or Stage 2 | 13/20 | 65% |
| Direct feedback | Pretrained encoder, current touch and planned actions | 15/20 | 75% |
| ACTE without pretraining | Predicted and measured touch, randomly initialized encoder | 17/20 | 85% |
| Full ACTE | Predicted and measured touch, pretrained encoder | 18/20 | 90% |

Full ACTE gained 25 percentage points over π₀.₅ alone. The closer comparison is direct feedback, which uses the same tactile encoder, residual decoder capacity, training budget, action noise and correction limits. Adding foresight yielded three more completions, or 15 points. Removing foresight also removes the predicted tokens and their difference from measured touch. It changes which plan features enter the decoder and changes total model capacity. The three successes cannot be attributed to subtraction alone. [Eq. 10](https://arxiv.org/pdf/2612.38187v1#page=5) · [§V.B](https://arxiv.org/pdf/2612.38187v1#page=6)

Changing only the encoder initialization accounts for a one-trial difference in Table II. Table IV asks a broader question. With demonstrations, Stage 2 policy and optimization budget fixed, the authors compare three ways of producing eight 256-dimensional tokens. The T-Dex-style CNN and PercepSkin-style Transformer reconstruct fixed-scale magnitude heatmaps. Their success rates were 80% and 85% against 90% for TCCI with its CNN. Average fractions of task stages completed were 88%, 90% and 95%, respectively. Both channels and architectures vary, and the comparison uses adapted encoders with a shared reconstruction procedure. Table IV gives no separate trial count. [Table IV and §V.E](https://arxiv.org/pdf/2612.38187v1#page=7)

### Seven tasks and a separate tracking test

The authors recorded at 30 Hz and retained every third frame for control. Across their own real-robot suite, 1,407 demonstrations took 479 minutes. Each task had 201 demonstrations and 20 evaluation trials. The seven-task mean of 80% describes deployment across the two platforms. Both arms require their own mounting transform and inverse kinematics. The other six tasks lack a direct-feedback comparison. [§III.B](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5) · [Table I](https://arxiv.org/pdf/2612.38187v1#page=6)

| Arm | Success rate by task |
| --- | --- |
| PiPER, 6 DoF | Move toy duck 80%, reverse parcel 90%, insert optical module 80%, stack hard cubes 70% |
| NERO, 7 DoF | Stack soft cubes 90%, plug in module 70%, scoop food 80% |

For tracking, PiPER traced sinusoids in a 30 cm workspace. Its SDK supplied the reference pose and the orientation used to compensate a 172 mm offset. Each stream started from its own initial TCP. The authors used 501 samples from one run for x and z and 2,500 from another for y. The root mean square of the three axis mean absolute errors (4.2, 4.1 and 2.1 mm) is **3.6 mm**. This measures relative motion under that calibration. Different protocols preclude ranking it against the 3.5 mm VR and 15.6 mm T265 numbers in the plot. [Fig. 7](https://arxiv.org/pdf/2612.38187v1#page=6) · [Fig. 8 and §V.C](https://arxiv.org/pdf/2612.38187v1#page=7)

## Further Analysis

I would keep ACTE’s separate indices for the contact being explained and the first command still open to correction. The authors point out that training with synthetic plan errors leaves recovery from physical slip untested. [§VI](https://arxiv.org/pdf/2612.38187v1#page=7)

**Proposed check.** Hold the plan features, measured and predicted tokens, decoder size and training budget fixed, then train one decoder with the explicit difference and another with zeros in its place. Compare completed stacks on matched starts across several seeds to test whether providing the difference helps when both operands are already available.

### Related Papers

- [TacFRS decodes the next command at 30 Hz from a fixed encoding of the plan](/paper/p/2612.30045/). ACTE caches the expected contact and updates the remaining commands together.
- [TacInno uses unexpected tactile change as an auxiliary training target](/paper/p/2611.26405/). ACTE computes a discrepancy while the robot is moving.
- [ForceDuplex revokes an old command during a simulated insertion jam](/paper/p/2612.36391/). ACTE preserves submitted commands when updating its plan.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 휴대용 그리퍼로 시연을 기록할 때 카메라가 가려지면 위치를 놓치기 쉽다. 로봇이 동작을 재현할 때도 두 손끝 사이에서 일어나는 접촉은 영상으로 보기 어렵다.
- **기여.** Exo-UMI는 외골격 관절로 그리퍼 위치와 자세를 추적하고, 양쪽 손끝 촉각과 손목 영상, 그리퍼 폭을 같은 시계에 맞춰 기록한다.
- **Novelty.** Action-Conditioned Tactile Expert(ACTE)는 계획대로 움직일 때 손끝에 어떤 신호가 들어올지 예측한다. 보정기는 실측값을 예측과 비교해 로봇에 아직 보내지 않은 명령만 고친다.
- **검증.** 실물 NERO가 부드러운 큐브 쌓기에 성공한 횟수는 각 20회 중 ACTE 18회, 현재 촉각으로 직접 보정할 때 15회, 기본 π₀.₅만 쓸 때 13회였다.
- **한계.** 일곱 과제에서 시스템을 실행했지만 ACTE 구성별 비교는 한 과제와 하나의 학습 seed에 한정된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 그리퍼 폭이 34 mm일 때 두 손끝이 느끼는 것

큐브 쌓기 시연에서 그리퍼가 약 74 mm에서 34 mm까지 닫힌 뒤 한동안 그 폭을 유지한다. 186번 프레임에서 손목 영상 대부분은 파란 매트이고 화면 아래에 초록색 물체가 조금 보인다. 왼쪽 손끝은 맨 아래 행까지 접촉이 이어지고 오른쪽은 그 행이 검다. 잠시 후 그리퍼가 열린다. 사람이 시연한 이 장면에 대응하는 촉각 예측값이나 로봇의 보정량은 논문에 없다. [Fig. 6f](https://arxiv.org/pdf/2612.38187v1#page=6)

{% assign demo = page.figures[1] %}{% include paper-figure.html figure=demo lang="ko" %}

한쪽 손끝의 접촉이 약해진다고 하자. 큐브를 내려놓고 손을 벌릴 참이라면 자연스럽다. 아직 옮기는 중이라면 파지를 조정해야 할 수도 있다. ACTE가 이 차이를 배우려면 각 측정값을 어느 동작에서 얻었는지 알아야 한다.

시연자는 MyController S570 외골격에 연결한 평행 그리퍼를 움직인다. 카메라가 가려져도 자기식 관절 encoder 값으로 순기구학을 풀면 끝점의 위치와 자세를 구할 수 있다. AS5600이 측정한 각도는 미리 보정한 관계에 따라 그리퍼 폭으로 바꾼다. 이 두 신호와 화각 140°의 손목 영상, 실리콘으로 덮은 양쪽 손끝의 5 × 6 압저항 센서 신호를 같은 시계에 맞춰 기록한다. 변환 과정에서 위치와 자세, 폭을 보간하고 카메라와 로봇의 지연도 반영한다. 카메라에서 실측한 96 ms는 명령 한 주기인 100 ms에 가깝다. [§III.A](https://arxiv.org/pdf/2612.38187v1#page=2) · [§III.B](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5)

### 접촉이 이어질 때와 달라질 때

센서의 각 칸(taxel)에서 기준값을 빼고 100 count 미만의 신호를 억제한다. 공통 척도 2,000 count와 시간 필터를 적용하면 0과 1 사이의 상대 세기 r을 얻는다. **Three-Channel Contact Image(TCCI)**는 r, r이 0.05를 넘는지 나타내는 이진값, 직전 프레임 대비 r이 변한 크기를 따로 기록한다. 접촉이 같은 폭으로 세지거나 약해지면 세 번째 채널의 값은 같다. 이 값만으로는 미끄러짐을 판정할 수 없다. [식 5](https://arxiv.org/pdf/2612.38187v1#page=4)

{% assign channels = page.figures[2] %}{% include paper-figure.html figure=channels lang="ko" %}

두 배열을 합친 6 × 10 격자를 180 × 300 크기의 8비트 영상으로 확대해 저장한다. 읽을 때는 다시 taxel 단위로 줄이고 뒤 두 채널의 순서를 바꾼다. 3층 CNN이 256차원 벡터인 tactile token 여덟 개를 2 × 4 격자로 출력한다. 복원 사전학습에는 세기와 변화량에 smooth L1 loss, 접촉 여부에 binary cross-entropy를 쓴다. [§IV.C](https://arxiv.org/pdf/2612.38187v1#page=4)

### 동작 계획에서 촉각을 예측하는 법

부드러운 큐브 쌓기에서 π₀.₅는 224 × 224 손목 영상 두 장과 언어 지시, 로봇 상태를 받는다. Stage 1에서는 PaliGemma에 rank 16의 LoRA를 적용하고 Action Expert와 projection은 전체 가중치를 갱신한다. Planner는 촉각 없이 시연 동작을 학습한다. Flow matching 10단계로 생성하는 **action chunk**는 10 Hz로 실행할 명령 50개다. 한 번에 5초 앞까지 계획한다. 새 계획을 세우는 주기는 밝히지 않았다. [§IV.A](https://arxiv.org/pdf/2612.38187v1#page=3) · [식 3](https://arxiv.org/pdf/2612.38187v1#page=4) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5)

모든 명령의 기준은 chunk 시작 시 관측한 도구 중심점(TCP)이다. 세 값은 상대 이동량이고 여섯 값은 상대 회전행렬의 첫 두 행이다. 열 번째가 그리퍼 폭이다. 나머지 22차원은 기존 checkpoint의 32차원 형식을 유지하기 위해 0으로 채우고 loss에서 제외한다. [Algorithm 1](https://arxiv.org/pdf/2612.38187v1#page=3)

어느 층에서 접촉을 가장 잘 예측할까? Planner와 정답 촉각을 인코딩하는 모델을 고정하고 Action Expert의 일곱 층에 작은 예측기인 probe를 하나씩 붙인다. 목표는 현재와 이후 여덟 시점의 촉각 특징을 공간적으로 요약한 값이다. 0부터 세면 4번 층의 검증 평균제곱오차(MSE)가 0.327로 가장 낮고 마지막 17번 층은 1.135다. 4번 층의 1,024차원 특징을 256차원으로 줄여 **Action Plan Memory**로 쓴다. 이 offline 실험으로 층별 실물 성공률 순위는 알 수 없다. [식 4](https://arxiv.org/pdf/2612.38187v1#page=4) · [Table III](https://arxiv.org/pdf/2612.38187v1#page=7)

{% assign policy = page.figures[3] %}{% include paper-figure.html figure=policy lang="ko" %}

Stage 2에서는 planner를 동결한다. Transformer가 계획의 내부 특징과 동작, 실행 시점, 수정 가능 구간을 나타내는 표시를 받아 촉각을 예측한다. 학습 중에도 이미 지난 구간에만 시연 동작을 넣을 수 있다. 보정기를 학습할 때는 샘플의 70%에서 수정 가능한 구간에 오차를 넣는다. 바꾼 동작을 실행했다면 손끝에서 무엇을 느꼈을지 알 수 없어 촉각 예측기는 원래 계획으로 학습한다. [식 6–8](https://arxiv.org/pdf/2612.38187v1#page=4)

계획 하나에서 학습 시점 네 개를 뽑는다. 30%는 균일하게 뽑고 나머지 70%는 처음 닿거나 접촉이 크게 변하는 구간을 자주 뽑는다. Loss에는 수정 가능한 명령의 오차, 지나친 보정을 억제하는 항, 현재와 이후 여덟 시점의 촉각 예측 오차가 들어간다. 촉각 encoder는 계속 복원을 학습한다. 매번 정답으로 쓰는 특징에는 gradient를 차단하지만 실측 촉각을 인코딩하는 경로로는 보정 오차를 역전파한다. 두 단계 모두 3만 번씩 갱신했다. [§IV.E와 식 9](https://arxiv.org/pdf/2612.38187v1#page=5)

### 몇 번째 명령부터 고칠 수 있을까

실제 로봇에서는 처음 생성한 계획 전체를 이용해 예상 촉각과 계획의 내부 특징을 한 번 계산해 저장한다. 새 촉각이 들어오면 촉각 encoder와 residual decoder만 실행한다. Decoder는 현재의 실측 token과 예상 token, 같은 위치의 실측값에서 예측값을 뺀 차이, 계획의 내부 특징을 받는다. 촉각 예측기와 보정기는 각각 attention head 8개를 쓰는 3층 Transformer다. 초당 보정 횟수는 보고하지 않았다. [§IV.D–E](https://arxiv.org/pdf/2612.38187v1#page=4) · [실행 절차](https://arxiv.org/pdf/2612.38187v1#page=5)

설명용 예시로 큐브를 옮기는 명령을 0부터 세자. 지연을 반영한 관측 시점이 8번이고 로봇이 7번까지 실행했으며 제어기가 10번까지 받았다고 하자. 촉각을 비교하는 시점은 8번이지만 처음 고칠 수 있는 명령은 11번이다. 식 8은 관측 시점 8과 실행을 마친 구간의 다음 번호 8, 전송한 구간의 다음 번호 11 중 최댓값을 택한다. 이미 보낸 명령은 보정한 값까지 그대로 둔다.

유효한 각 성분의 보정량은 정규화한 단위로 ±0.25 이내다. 더한 결과는 [−1, 1]로 제한한다. 아직 보내지 않은 값이 처음에는 0.20이었다가 보정을 거쳐 0.30이 됐다고 하자. 다음 관측에서도 여전히 수정할 수 있고 새 보정량이 −0.04라면 결과는 **0.16**이다. 보정할 때마다 처음 계획한 값에서 다시 계산한다. 로봇은 회전행렬을 복원해 상대 자세를 기준 TCP와 합성한다. 로봇 기준 좌표계에서 작업 범위를 확인하고 역기구학으로 관절 명령을 구한다. 큐브 쌓기를 끝까지 마쳐야 성공으로 센다. 잘 집었더라도 올려놓기에 실패하면 0점이다. [식 8](https://arxiv.org/pdf/2612.38187v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.B](https://arxiv.org/pdf/2612.38187v1#page=6)

## 검증 결과

### 성공 세 번의 차이를 해석하는 법

부드러운 큐브를 쌓는 시연 201개를 모으는 데 46분이 걸렸다. 연구진은 episode의 5%를 검증용으로 남기고 학습 seed를 42로 고정했다. 네 policy에 같은 Stage 1 checkpoint와 데이터 분할, 실행 제약, 7자유도 NERO의 초기 조건 20개를 적용하고 블록별로 순서를 무작위화했다. [§V.A–B](https://arxiv.org/pdf/2612.38187v1#page=5) · [Table II](https://arxiv.org/pdf/2612.38187v1#page=7)

| NERO의 부드러운 큐브 쌓기 | 손끝 촉각을 쓰는 방식 | 성공 횟수 | Success rate |
| --- | --- | ---: | ---: |
| Stage 1의 π₀.₅ | 촉각과 Stage 2 생략 | 13/20 | 65% |
| 직접 보정 | 사전학습한 encoder로 현재 촉각을 읽고 계획과 함께 입력 | 15/20 | 75% |
| 사전학습을 뺀 ACTE | 무작위로 초기화한 encoder로 실측과 예측 비교 | 17/20 | 85% |
| 전체 ACTE | 사전학습한 encoder로 실측과 예측 비교 | 18/20 | 90% |

전체 ACTE는 기본 π₀.₅보다 25%p 높았다. 예측의 역할을 보려면 현재 촉각으로 직접 보정하는 조건과 비교하는 쪽이 더 적절하다. 두 조건은 촉각 encoder와 residual decoder의 용량, 학습량, 동작에 넣는 잡음, 보정 한도를 맞췄다. 촉각 예측을 추가했을 때 성공이 세 번, 비율로는 15%p 늘었다. 예측 경로를 제거하면 예측 token이 빠지고 실측값에서 예측값을 뺀 차이도 사라진다. 보정기에 전달하는 계획의 내부 특징과 모델 전체의 용량도 달라진다. 성공 세 번의 차이를 두 값을 빼는 연산만으로 설명하기는 어렵다. [식 10](https://arxiv.org/pdf/2612.38187v1#page=5) · [§V.B](https://arxiv.org/pdf/2612.38187v1#page=6)

Table II에서 같은 encoder의 초기화만 바꿨을 때는 성공 한 번 차이다. Table IV는 시연과 Stage 2 policy, 최적화 예산을 고정하고 256차원 token 여덟 개를 만드는 세 가지 방법을 비교한다. T-Dex 방식의 CNN과 PercepSkin 방식의 Transformer는 접촉 세기를 고정된 척도로 나타낸 heatmap을 복원하도록 바꿔 구현했다. 두 방식과 TCCI를 쓰는 CNN의 success rate는 각각 80%, 85%, 90%였다. 전체 과제 단계 중 어디까지 마쳤는지 평균을 낸 completion rate는 같은 순서로 88%, 90%, 95%다. 입력 채널과 encoder 구조가 함께 다르고 세 방법 모두 공통 복원 절차를 쓴다. Table IV는 별도 시행 횟수를 밝히지 않는다. [Table IV와 §V.E](https://arxiv.org/pdf/2612.38187v1#page=7)

### 일곱 가지 실물 과제와 위치 추적 검사

시연은 30 Hz로 수집하고 제어에는 세 프레임마다 하나를 썼다. 저자들이 설계한 일곱 과제에서 시연 1,407개를 모으는 데 479분이 걸렸다. 과제마다 시연 201개를 수집하고 20회씩 평가했다. 평균 80%는 두 팔의 장착 위치에 맞춰 각각 좌표계를 변환하고 기종별 역기구학을 적용해 얻은 성적이다. 나머지 여섯 과제에서는 촉각으로 직접 보정하는 조건과 비교하지 않았다. [§III.B](https://arxiv.org/pdf/2612.38187v1#page=3) · [§V.A](https://arxiv.org/pdf/2612.38187v1#page=5) · [Table I](https://arxiv.org/pdf/2612.38187v1#page=6)

| 로봇 팔 | 과제별 success rate |
| --- | --- |
| PiPER, 6자유도 | 장난감 오리 옮기기 80%, 소포 뒤집기 90%, 광모듈 삽입 80%, 단단한 큐브 쌓기 70% |
| NERO, 7자유도 | 부드러운 큐브 쌓기 90%, 모듈 꽂기 70%, 음식 뜨기 80% |

위치 추적 검사에서는 PiPER가 30 cm 작업 공간에서 사인파를 따라 움직였다. 기준 궤적은 PiPER SDK에서 얻었다. SDK의 회전 정보로 끝점과 TCP 사이의 172 mm 차이를 보상하고 두 궤적을 각각 초기 TCP 기준으로 바꿨다. x와 z는 한 번의 실험에서 얻은 501개, y는 다른 실험에서 얻은 2,500개 샘플로 계산했다. 축별 평균절대오차 4.2, 4.1, 2.1 mm를 각각 제곱해 평균을 내고 제곱근을 취하면 **3.6 mm**다. 이 값은 위와 같이 보상한 뒤의 상대 운동을 평가한다. 그림에 함께 실린 VR의 3.5 mm와 T265의 15.6 mm는 측정 절차가 달라 수치만으로 순위를 매기기 어렵다. [Fig. 7](https://arxiv.org/pdf/2612.38187v1#page=6) · [Fig. 8과 §V.C](https://arxiv.org/pdf/2612.38187v1#page=7)

## 추가 분석

필자가 ACTE에서 가져오고 싶은 설계는 접촉을 해석할 시점과 처음 수정할 수 있는 명령의 번호를 따로 관리하는 방식이다. 저자들도 계획에 오차를 넣은 훈련만으로는 실제 미끄러짐에 대응할 수 있는지 알 수 없다고 짚는다. [§VI](https://arxiv.org/pdf/2612.38187v1#page=7)

**확인 제안.** 계획의 내부 특징과 실측·예측 token, decoder 크기와 학습량을 맞추고 두 token의 차이를 직접 주는 조건과 그 자리에 0을 넣는 조건을 각각 학습한다. 같은 초기 조건에서 여러 seed로 쌓기를 반복해 두 값을 이미 알고 있을 때 차이까지 따로 주면 성공이 늘어나는지 비교한다.

### 관련 논문

- [TacFRS는 고정한 계획에서 다음 명령을 30 Hz로 복원한다](/paper/p/2612.30045/). ACTE는 예상 촉각을 저장해 두고 남은 명령을 한꺼번에 고친다.
- [TacInno는 예상하기 어려운 촉각 변화를 보조 학습 목표로 쓴다](/paper/p/2611.26405/). ACTE는 로봇이 움직이는 중에 예측과 실측의 차이를 구한다.
- [ForceDuplex는 시뮬레이션에서 삽입 도중 걸리면 이전 명령을 취소한다](/paper/p/2612.36391/). ACTE는 계획을 고칠 때 이미 보낸 명령을 유지한다.
