---
layout: paper-brief
nav_exclude: true
section: paper
title: "Camera is All You Need: Teaching VLA Contact-rich Manipulation without Force Sensors"
description: "ExTra estimates external torque from arm motion and motor effort. See why separating motion from contact raised π₀.₅ success from 40% to 85% on four KUKA tasks."
paper_id: "arxiv:2612.24864"
permalink: /paper/p/2612.24864/
comment_id: paper-2612.24864
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["Wenrui Xie", "Ziyu Wan", "Jialong Li", "Davide Tateo", "Maj Stenmark", "Lin Zhao", "Volker Krueger"]
affiliations: ["Lund University", "National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24864v1
aliases: ["ExTra", "External-Torque Residual Adaptation", "Command–reach disparity"]
resource_links:
  - label: "PDF with supplementary material"
    url: https://arxiv.org/pdf/2612.24864v1
summary: "ExTra learns how far to command a compliant arm past the position it can reach, using joint motion and motor effort to estimate contact. On a real UR5e, π₀.₅ switched the button in 17 of 20 trials, up from 8 with direct command supervision."
summary_ko: "ExTra는 관절 움직임과 모터 구동 신호로 접촉을 추정하고, 순응 제어에서 팔이 도달할 수 있는 위치보다 얼마나 더 밀도록 명령할지 학습한다. 실물 UR5e에서 π₀.₅는 명령을 직접 학습했을 때 20회 중 8회, ExTra를 적용했을 때 20회 중 17회 버튼을 작동시켰다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, family.vla, goal.success-improvement, learning.imitation-learning]
featured_tags: [topic.contact-rich-manipulation, modelname.pi0-5, action.joint-position, control.impedance-control, control.admittance-control]
conditions:
  - label: "Quest2ROS2 demonstrations · commands and reached positions at each step, 60 episodes per task and robot"
    source: "pp. 2–3, §3.1 Eq. 1 and p. 5 §4.1"
    tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, annotation.action-label, annotation.language-instruction, action.joint-position, dataunit.trajectory, dataunit.episode, resourcerole.fine-tuning-source, modality.proprioception, modality.language, cameraview.multi-view]
  - label: "Single-task π₀.₅ · LoRA for reached motion, then fit ExTra to cached predictions"
    source: "pp. 3–5 §§3.2–3.3 and 4.1, pp. 16–17 Table D.1 and Eq. D.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, traincoverage.single-task-training, trainstage.fine-tuning, adapt.lora, mechanism.flow-matching, inference.sampling, action.joint-position, execution.action-chunking, learning.behavior-cloning, modality.language, modality.proprioception, repro.hyperparameters]
  - label: "ExTra residual · freeze the fitted policy and regress 20 offsets with an auxiliary 10-frame torque prediction"
    source: "p. 4 §3.3 Eqs. 6–8, pp. 16–17 Table D.1 and Eq. D.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, backbone.mlp, mechanism.regression, fusion.concatenation, fusion.residual-adapter, objective.action-regression, learning.supervised-learning, split.episode-split, metric.training-time, action.joint-position]
    sensors:
      - [modality.force-torque, origin.estimated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, origin.estimated, use.training-target, stage.training-only]
  - label: "KUKA iiwa 7 with Hand-E · π₀.₅ + ExTra on Plug, USB and Button using commanded torque and motion"
    source: "pp. 5–6 §§3.4, 4.1, Fig. 3 and Table 1, p. 8 Table 4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, armmodel.kuka-lbr-iiwa, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, morphology.two-finger, control.impedance-control, action.joint-position, action.gripper-command, task.insertion, task.button-pressing, object.sustained-contact, modality.language, modality.proprioception, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.receding-horizon, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "KUKA iiwa 7 · π₀.₅ + ExTra on Unplug, one arm braces the strip"
    source: "pp. 5–6 §4.1, Fig. 3 and Table 1, p. 16 Appendix D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, armcount.bimanual, armmodel.kuka-lbr-iiwa, eef.parallel-gripper, morphology.two-finger, action.joint-position, action.gripper-command, control.impedance-control, execution.receding-horizon, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, origin.estimated, use.policy-input]
  - label: "UR5e · π₀.₅ + ExTra on Plug and Button using motor current and motion"
    source: "pp. 5–6 §§3.4, 4.1, Fig. 3 and Table 1, p. 17 Fig. D.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, armmodel.ur5e, armcount.single-arm, embodiment.fixed-base-arm, control.admittance-control, action.joint-position, action.gripper-command, task.insertion, task.button-pressing, modality.language, modality.proprioception, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.receding-horizon, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "KUKA · per-task π₀.₅, direct command baseline on all four tasks"
    source: "pp. 5–6 §4.1 and Table 1, p. 16 Appendix D"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.lora, armmodel.kuka-lbr-iiwa, control.impedance-control, task.insertion, task.button-pressing, ablation.without-force-torque, action.joint-position, protocol.closed-loop-rollout, evalenv.real-robot, metric.success-rate, statistics.significance-test]
  - label: "UR5e · per-task π₀.₅, direct command baseline on Plug and Button"
    source: "pp. 5–6 §4.1 and Table 1, p. 17 Fig. D.1"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.lora, armmodel.ur5e, control.admittance-control, armcount.single-arm, task.insertion, task.button-pressing, ablation.without-force-torque, action.joint-position, protocol.closed-loop-rollout, evalenv.real-robot, metric.success-rate]
  - label: "KUKA · command-trained TA-VLA with sensor-based external joint torque"
    source: "pp. 5–7 §4.1 and Tables 1–2"
    tags: [methodrole.baseline, modelname.pi0, adapt.lora, armmodel.kuka-lbr-iiwa, control.impedance-control, evalenv.real-robot, metric.success-rate]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, use.policy-input]
  - label: "KUKA · command-trained FACT (Joint) with sensor-based external joint torque"
    source: "pp. 5–7 §4.1 and Tables 1–2"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.lora, armmodel.kuka-lbr-iiwa, control.impedance-control, evalenv.real-robot, metric.success-rate]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, use.policy-input]
  - label: "KUKA · FACT (Joint) + ExTra with estimated external joint torque"
    source: "pp. 5–6 §4.1 and Table 1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, armmodel.kuka-lbr-iiwa, control.impedance-control, evalenv.real-robot, metric.success-rate]
    sensors:
      - [modality.force-torque, origin.estimated, use.policy-input]
  - label: "KUKA · command-trained FACT (Wrench) with a reconstructed flange wrench"
    source: "pp. 5–7 §4.1 and Tables 1–2, p. 16 Appendix D"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.lora, armmodel.kuka-lbr-iiwa, control.impedance-control, evalenv.real-robot, metric.success-rate]
    sensors:
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, frame.end-effector-frame, origin.derived, use.policy-input]
  - label: "UR5e · command-trained FACT (Wrench) with a measured wrist wrench"
    source: "pp. 5–6 §4.1 and Table 1, p. 16 Appendix D"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.lora, armmodel.ur5e, control.admittance-control, task.insertion, task.button-pressing, evalenv.real-robot, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input]
  - label: "UR5e · command-trained TA-VLA with motor current"
    source: "pp. 5–6 §4.1 and Table 1"
    tags: [methodrole.baseline, modelname.pi0, adapt.lora, armmodel.ur5e, control.admittance-control, task.insertion, task.button-pressing, modality.proprioception, evalenv.real-robot, metric.success-rate]
  - label: "TA-VLA + ExTra · estimated external torque also enters the base"
    source: "pp. 5–6 §4.1 and Table 1, p. 16 Appendix D"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, evalenv.real-robot, metric.success-rate, evalcoverage.multi-embodiment-evaluation]
    sensors:
      - [modality.force-torque, origin.estimated, use.policy-input]
  - label: "FACT (Wrench) + ExTra · reconstruct the flange wrench from estimated external torque"
    source: "pp. 5–6 §4.1 and Table 1, p. 16 Appendix D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.module-addition, evalenv.real-robot, metric.success-rate, evalcoverage.multi-embodiment-evaluation]
    sensors:
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, frame.end-effector-frame, origin.estimated, use.policy-input]
  - label: "KUKA · shared π₀.₅, per-task or shared residual across four tasks"
    source: "p. 6 Table 1 and p. 17 Appendix E"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.full-fine-tuning, adapt.module-addition, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, armmodel.kuka-lbr-iiwa, control.impedance-control, evalenv.real-robot, metric.success-rate]
  - label: "KUKA · Cmd or Next labels and presence of residual on Plug, USB and Button"
    source: "p. 7 Tables 2–3, p. 17 Appendix D"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, annotation.action-label, armcount.single-arm, armmodel.kuka-lbr-iiwa, task.insertion, task.button-pressing, evalenv.real-robot, metric.success-rate, statistics.significance-test]
  - label: "KUKA · sensor-based raw or external joint torque for a residual on the same Next π₀.₅"
    source: "p. 8 Table 4 and p. 17 Appendix D"
    tags: [methodrole.ablation, modelname.pi0-5, probe.controlled-ablation, armcount.single-arm, armmodel.kuka-lbr-iiwa, evalenv.real-robot, ablation.with-force-torque, metric.success-rate, statistics.significance-test]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, use.policy-input]
  - label: "KUKA · remove torque from the residual on Plug"
    source: "p. 15 Appendix C, Torque input"
    tags: [methodrole.ablation, modelname.pi0-5, armmodel.kuka-lbr-iiwa, task.insertion, evalenv.real-robot, ablation.without-force-torque, metric.success-rate]
  - label: "KUKA · held-out demonstration replay and offset recovery on proximal joints"
    source: "pp. 15–16 Appendix C, Tables C.1–C.3, Eq. D.1"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, armmodel.kuka-lbr-iiwa, exposure.held-out, metric.rmse, metric.r2, statistics.multiple-seeds]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "KUKA · evaluate the observer against external joint torque on 223 recordings"
    source: "pp. 12–13 Appendix A, Tables A.1–A.3"
    tags: [role.state-estimator, armmodel.kuka-lbr-iiwa, evalenv.offline-replay, protocol.offline-evaluation, taskgen.force-estimation]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "UR5e · evaluate the observer against a measured wrist wrench mapped to joint torque on 120 recordings"
    source: "pp. 12–13 Appendix A, Tables A.1–A.3"
    tags: [role.state-estimator, armmodel.ur5e, evalenv.offline-replay, protocol.offline-evaluation, taskgen.force-estimation]
    sensors:
      - [site.wrist, modality.force-torque, signal.6d-wrench, origin.measured, use.reference-measurement, stage.offline-assessment]
figures:
  - image: /paper/p/2612.24864/images/extra-architecture.png
    alt:
      en: "A frozen VLA supplies a motion plan. The external torque observer feeds a residual network whose offsets enter the joint controller."
      ko: "고정한 VLA의 motion plan에 external torque observer를 거친 residual의 보정값을 더해 관절 제어기로 보내는 구조."
    caption:
      en: "Follow the blue motion plan and the orange torque estimate to the purple residual. The diagram uses H for the plan. Table D.1 specifies which steps the implementation corrects."
      ko: "파란색 motion plan과 주황색 torque 추정치가 보라색 residual로 모인다. 그림은 계획 길이를 H로 표시한다. 구현에서 보정하는 구간은 Table D.1에 따로 나온다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.24864v1#page=4
  - image: /paper/p/2612.24864/images/ur5e-button.jpg
    alt:
      en: "Scene and wrist views of a UR5e pressing and leaving a power strip switch beside a separate attempt that fails to toggle it."
      ko: "UR5e가 멀티탭 스위치를 눌렀다 떠나는 과정을 scene과 wrist camera로 찍은 영상과 오른쪽의 별도 실패 사례."
    caption:
      en: "Read each column as two views at one policy call. The red pair shows a different trial with command-trained π₀.₅. The finger reached the switch but left it unchanged."
      ko: "각 열은 같은 policy 호출 시점의 두 시야다. 빨간 테두리는 명령을 직접 학습한 π₀.₅의 별도 시행이다. 그리퍼가 스위치에 닿고도 작동시키지 못했다."
    locator: "Fig. D.1 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.24864v1#page=17
  - image: /paper/p/2612.24864/images/command-reach.png
    alt:
      en: "Command–reach disparity and a stiffness-based prediction during plug insertion on KUKA and UR5e, with pooled contact frames on the right."
      ko: "KUKA와 UR5e의 플러그 삽입 중 command–reach disparity와 강성 기반 예측의 시계열 및 오른쪽의 접촉 frame 분포."
    caption:
      en: "In panel b both the failed attempt in orange and the successful one in teal produce a gap. The clouds in c and f compare the gap to a prediction made from reference torque and controller stiffness."
      ko: "b의 주황색 실패 구간과 청록색 성공 구간 모두에서 차이가 생긴다. c와 f는 이 차이를 기준 torque와 제어기 강성으로 예측한 값과 비교한다."
    locator: "Fig. B.1 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.24864v1#page=14
---

## At a Glance

- **Problem.** A gripper can touch a switch and leave it off. When an arm yields under load, the position it reaches can hide how hard the operator kept pressing.
- **Contribution.** External-Torque Residual Adaptation (ExTra) learns the motion and the small extra displacement that sustains a press separately. The controller still receives joint positions.
- **Novelty.** A frozen vision-language-action model (VLA) predicts where the arm will arrive. A second network learns the gap from that prediction to the demonstrated command using external torque estimated from joint motion and motor effort.
- **Evidence.** On four physical KUKA tasks with 20 trials each, task-specific π₀.₅ policies rose from 32/80 successes with command supervision to 68/80 with ExTra. The largest gain came on USB insertion.
- **Limitation.** The method needs both action records, a compliant controller and a model of the arm's dynamics. The UR5e experiment uses its own demonstrations and calibration.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### A finger on a switch

Look at the wrist view at the far right of Figure D.1. A UR5e gripper finger has found the power strip's button. It gets close enough to touch, yet the switch stays in its original state. In the successful sequence the robot approaches, presses and lifts away. Both attempts put the finger in roughly the right place. The evaluator gives credit only for actuating the switch. What target could teach a policy to keep pushing when the arm barely moves? [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. D.1](https://arxiv.org/pdf/2612.24864v1#page=17)

{% assign button = page.figures[1] %}{% include paper-figure.html figure=button lang="en" %}

During teleoperation, the authors log the joint target sent at step t and the joint angles reached **one control interval later**. Call these labels Cmd and Next. Subtract Next from Cmd to get the command–reach disparity Δ, a vector in radians. An operator can command a target beyond the button even while the finger rests against it. A compliant controller acts like a spring, pulling the arm toward that target. Copy only the reached position and a perfectly accurate prediction can bring the finger to rest with little left to drive the press. Copy the entire command and a single model has to preserve a millimetre-scale adjustment while learning a centimetre-scale approach. [§1](https://arxiv.org/pdf/2612.24864v1#page=2) · [§3.1, Eqs. 1–4](https://arxiv.org/pdf/2612.24864v1#page=3)

When the command changes slowly and the arm is nearly stationary, the environment's torque balances the controller's restoring torque. This gives **Δ ≈ −K⁻¹τₑₓₜ** with joint stiffness K set to 1,000 N·m/rad. As a numerical illustration, an external torque of −5 N·m on one joint corresponds to a positive 5 mrad offset. During motion, the command itself advances between frames. Tracking lag and friction can leave a gap even in free space. The approximation motivates the input to a learned correction. Using it as an unconditional conversion from position error to force would misread some ordinary movements as contact. [§3.4](https://arxiv.org/pdf/2612.24864v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.24864v1#page=13)

### Learning the missing part of the command

For the UR5e Button policy the authors use 60 demonstrations. They fine-tune π₀.₅ with LoRA for 30,000 steps on Next, freeze it and run it again on the training episodes. One flow-matching sample per frame, drawn with a fixed seed, supplies a cached prediction for every future step in the action chunk. The residual target is the **demonstrated command minus this frozen prediction**. Add and subtract the true reached position and the target splits into Δ plus the base model's motion prediction error. That second term is why training on the recorded disparity alone would change the objective. [§3.3, Eq. 8](https://arxiv.org/pdf/2612.24864v1#page=4) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

At execution the robot has neither the demonstrator's command nor the next reached position. A momentum observer estimates the load using joint position and velocity together with measured motor current on the UR5e or commanded joint torque on the KUKA. The authors first fit drive gains, inertia, gravity, friction and bias terms to contact-free motion, 10.3 minutes on the UR5e and 12.5 on the KUKA. At 100 Hz the observer compares momentum computed from joint motion with momentum predicted by integrating the dynamics. It feeds the discrepancy back into the prediction and uses the resulting correction as external joint torque. It needs no joint acceleration input. The UR5e gains have a common scale ambiguity that standardizing the residual input cancels. [§3.4, Eqs. 9–11](https://arxiv.org/pdf/2612.24864v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.24864v1#page=12)

### What happens at one policy call?

The scene and wrist images, instruction, six joint angles and gripper state go to π₀.₅. Its arm plan contains 50 future six-joint positions. Figure 2 uses a generic horizon H throughout. Appendix D specifies a shorter window for the implemented residual. On the UR5e the residual reads the first 20 rows of the 50-step plan, adds a six-joint correction to each and sends only the first ten corrected targets for execution. [Fig. 2](https://arxiv.org/pdf/2612.24864v1#page=4) · [Table D.1](https://arxiv.org/pdf/2612.24864v1#page=16)

| Residual input on the UR5e | Computation | Output width |
| --- | --- | --- |
| Current state | Six angles and one gripper value pass through a two-layer network | 32 |
| Relative plan | Subtract the current angles from each row and flatten 20 × 6 values | 64 |
| Torque history | Encode each of 31 frames with the same network, then compress 31 × 32 features in time order | 64 |
| Predicted torque | Use the 160 features above to forecast ten six-joint torque vectors, stop the gradient at the prediction and encode it | 64 |

Missing history at the start repeats the first torque frame. The head combines 224 features in three hidden layers of width 512 with SiLU activations. A zero-initialized output layer initially leaves the plan intact. The auxiliary forecast uses its own supervision, so the correction loss cannot tune the forecast by backpropagating through its output. At execution the head uses that same prediction, which requires no future observations. The residual has 1,003,508 parameters on the UR5e and 1,020,274 on one KUKA arm. [§3.3](https://arxiv.org/pdf/2612.24864v1#page=4) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

The loss divides each joint's offset error by the training target's RMS before squaring. The first ten rows receive weight 1, the next ten receive 0.3 and rows beyond the episode receive zero. The weighted mean plus 0.5 times the forecast MSE trains the network. The forecast target is the standardized future torque from the same source without the input noise. AdamW runs for 3,000 steps at batch size 256 with a peak learning rate of 0.001. The reported four minutes on one A100 cover residual fitting after the base predictions are cached. [§3.3](https://arxiv.org/pdf/2612.24864v1#page=4) · [Eq. D.2](https://arxiv.org/pdf/2612.24864v1#page=16) · [Optimization](https://arxiv.org/pdf/2612.24864v1#page=17)

Back at the button, the UR5e's joint admittance controller adjusts the servo target under load. The robot executes ten commands at 15 Hz while π₀.₅ supplies the gripper actions directly. Both networks then run again with fresh observations and an updated torque history. The five columns at 10, 16, 24, 26 and 30 seconds show selected calls spanning approach, pressure and withdrawal. The authors give the success criterion but leave the automatic stopping logic unspecified. The failed trial on the right used a command-trained policy. In Figure 4 the comparison changes to a Next policy running alone. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.24864v1#page=8) · [Fig. D.1](https://arxiv.org/pdf/2612.24864v1#page=17)

A useful comparison is [how WrenchVLA learns to command a press](/paper/p/2612.12116/). Its dynamics loss trains a predictor of three forces and three torques at the end effector. ExTra uses an estimate of the load on the joints to modify a position target. This distinction determines which controller can consume the output. The two papers use separate evaluations.

## Evidence

### What changed on the robots?

The authors' suite uses two seven-joint KUKA LBR iiwa 7 arms with Robotiq Hand-E grippers and joint impedance control. The second arm braces the power strip only for Unplug. A scene camera and cameras on both wrists cover the setup. The UR5e uses one arm, a gripper and two views. For each task on each robot, targets vary within the same 30 × 20 cm region used in the 60 demonstrations. Every trial starts from the same arm configuration. Each policy uses one training seed and gets 20 trials per task. Repeated table entries reuse trials. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. 3 and Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=17)

| Real robot and success criterion | π₀.₅ Cmd | π₀.₅ Next + ExTra | Gain in percentage points |
| --- | --- | --- | --- |
| KUKA Plug, fully seated | 7/20 | 15/20 | +40 |
| KUKA USB, fully inserted | 7/20 | 20/20 | +65 |
| KUKA Button, switch actuated | 12/20 | 15/20 | +15 |
| KUKA Unplug, plug separated from strip | 6/20 | 18/20 | +60 |
| UR5e Plug, fully seated | 9/20 | 16/20 | +35 |
| UR5e Button, switch actuated | 8/20 | 17/20 | +45 |

The KUKA mean moves from 40% to 85%, a gain of 45 percentage points. The UR5e mean moves from 42.5% to 82.5% across two tasks. With one fully fine-tuned π₀.₅ shared across all four KUKA tasks, the command baseline reaches 45%. A separate residual per task on the shared Next base reaches 76.3%, and a shared residual reaches 77.5%. The latter sees both arms and a one-hot task ID. On single-arm tasks only the first arm receives corrections. [Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.24864v1#page=17)

On KUKA the authors also reimplement TA-VLA with a π₀ backbone and FACT with π₀.₅. The command-trained variants take measured external joint torque or, for FACT (Wrench), a flange wrench reconstructed from it. Their ExTra versions use the observer estimate throughout. TA-VLA rises from 65% to 85%, FACT (Joint) from 51.3% to 80% and FACT (Wrench) from 47.5% to 78.8% over the same four tasks. On the UR5e, FACT (Wrench) can read a wrist sensor directly. That baseline gets 31/40, rising to 36/40 when ExTra reconstructs the wrench from estimated joint torque and changes the learning targets. The measurements and training procedure change together in these comparisons. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

### Can a torque input replace a missing target?

Table 2 holds observations fixed within each policy on KUKA Plug, USB and Button. TA-VLA gets measured external joint torque under both labels. It succeeds in 36/60 trials with Cmd and 0/60 with Next alone. In Table 3 every torque input comes from the observer. With the same residual design on π₀.₅, training the base on Cmd gives 27/60 successes and training it on Next gives 50/60. Next alone gets 4/60. On USB specifically the two residual systems score 5/20 and 20/20. A weak standalone Next policy becomes a strong base once the second network is responsible for recovering the missing offset. [Tables 2–3](https://arxiv.org/pdf/2612.24864v1#page=7)

The authors check that explanation offline by supplying recorded observations at every step. Contact-force recovery (CFR) projects the predicted command's displacement from the demonstrated reached position onto the demonstrated disparity. It pools the first ten predicted steps in contact over joints A1–A4. A value of 1 recovers the demonstrated component, and values above 1 are possible. The command-trained policy scores 0.89 on USB validation episodes held out only from residual training. On 43 USB recordings unseen by either network it scores 0.58, or 0.67 after residual training. Next with ExTra reaches 0.81 there. These ratios measure agreement along a particular direction in the log. They cannot tell us whether a physical connector seated. [Table C.1](https://arxiv.org/pdf/2612.24864v1#page=15) · [Eq. D.1](https://arxiv.org/pdf/2612.24864v1#page=16)

{% assign disparity = page.figures[2] %}{% include paper-figure.html figure=disparity lang="en" %}

The physical approximation also has limits. On KUKA contact frames, using the controller stiffness directly gives R² of 0.93 for Plug and 0.90 for USB, falling to 0.70 for Button because the command keeps moving during a press. On UR5e Button the value is 0.78. The authors attribute part of the discrepancy on that arm to lag in the admittance response. [Table B.1](https://arxiv.org/pdf/2612.24864v1#page=14)

### What does the sensor comparison establish?

Keeping the same Next π₀.₅ on the three single-arm KUKA tasks, a residual reading raw joint torque gets 35/60 successes. Removing the robot's own dynamics matters because the motors also have to accelerate the arm and support its weight. The sensor-based external torque and the observer estimate tie on Plug and Button at 15/20 each. All three extra successes with the observer come from USB, where it scores 20/20 against 17/20 with sensor-based external torque. The pooled comparison is 50/60 versus 47/60 with a two-sided Fisher exact test of p = 0.64. These results support using the estimate here and leave its superiority or statistical equivalence unresolved. Removing torque from the residual altogether gives 8/20 on Plug, between the base alone at 2/20 and ExTra at 15/20. [Table 4](https://arxiv.org/pdf/2612.24864v1#page=8) · [Appendix C](https://arxiv.org/pdf/2612.24864v1#page=15) · [Statistics](https://arxiv.org/pdf/2612.24864v1#page=17)

A separate observer test uses 223 KUKA recordings and 120 UR5e recordings. The references come from KUKA joint sensors and the UR5e wrist wrench mapped into joint space. For reporting in N·m, the authors scale UR5e estimates against that reference. In free motion the estimated proximal torque norm exceeds 3 N·m on 0% of KUKA samples and 39.8% of UR5e samples. The 17/20 successes on Button therefore coexist with frequent false detections when a single threshold is applied to this estimator. [Appendix A, Table A.1](https://arxiv.org/pdf/2612.24864v1#page=12)

## Further Analysis

The part of ExTra I would adopt first is the logging convention. Keeping each command paired with the next reached position makes it possible to change the division of labor between the policy and its correction without repeating the demonstrations.

**Limitation (authors).** The one-hot residual has only seen its four training tasks, and sharing one residual across robots remains open. [Limitations](https://arxiv.org/pdf/2612.24864v1#page=9)

**Proposed check.** On the same physical switch, vary controller stiffness with a fixed policy and compare the learned offset against an offset multiplied by the original stiffness divided by the new stiffness, measuring actuation and peak force at each setting.

### Related Papers

- [How fingertip contact calibrates joint torque sensors in a robot hand](/paper/p/2612.06487/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 그리퍼가 스위치에 닿아도 스위치는 그대로일 수 있다. 하중을 받으면 뒤로 밀리는 팔에서는 실제 도달 위치만 보고 시연자가 얼마나 더 누르려 했는지 알기 어렵다.
- **기여.** External-Torque Residual Adaptation(ExTra)은 접근 동작과 누르는 힘을 유지하는 작은 변위를 나눠 학습한다. 제어기에는 두 출력을 더한 관절 위치를 보낸다.
- **Novelty.** 학습 후 고정한 vision-language-action model(VLA)이 도달 위치를 예측한다. 별도 신경망은 관절 움직임과 모터 구동 신호로 추정한 외부 토크를 이용해 이 예측과 시연 명령 사이의 차이를 학습한다.
- **검증.** 실물 KUKA 네 과제를 각각 20회씩 시험했다. 과제별 π₀.₅가 명령을 직접 학습하면 80회 중 32회, ExTra를 적용하면 68회 성공했다. 차이가 가장 큰 과제는 USB 삽입이었다.
- **한계.** 시연 명령과 도달 위치를 모두 기록해야 하며 순응 제어기와 로봇 동역학 모델이 필요하다. UR5e 실험에는 이 로봇에서 별도로 수집한 시연과 보정 데이터를 썼다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 스위치에 닿은 그리퍼가 멈춘 이유

Figure D.1 맨 오른쪽의 wrist camera 영상을 보자. UR5e의 그리퍼 한쪽이 멀티탭 버튼을 정확히 찾아 닿았다. 그런데 스위치는 처음 상태 그대로다. 왼쪽의 성공 사례에서는 그리퍼가 접근해 버튼을 누르고 다시 올라온다. 두 시도 모두 버튼 위치는 대체로 맞췄다. 성공으로 인정받으려면 스위치가 실제로 작동해야 한다. 팔이 거의 멈춘 순간에도 계속 미는 동작을 가르치려면 어떤 값을 학습 목표로 남겨야 할까? [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. D.1](https://arxiv.org/pdf/2612.24864v1#page=17)

{% assign button = page.figures[1] %}{% include paper-figure.html figure=button lang="ko" %}

저자들은 원격 조작 중 시점 t에 제어기로 보낸 목표 관절각과 **한 제어 구간 뒤** 실제 도달한 관절각을 기록했다. 논문에서 두 label을 각각 Cmd와 Next라고 부른다. Cmd에서 Next를 뺀 값이 command–reach disparity Δ다. 각 관절에 남은 차이를 rad 단위로 나타낸 벡터다. 시연자는 손가락이 버튼에 막힌 뒤에도 버튼 표면 너머를 목표로 삼을 수 있다. 순응 제어기는 스프링처럼 팔을 그 목표 쪽으로 당긴다. 도달한 위치만 모방하면 예측이 정확할수록 버튼에 닿았을 때 더 밀어 줄 차이가 사라질 수 있다. 명령 전체를 모방하면 한 모델이 수 cm를 이동하는 접근 동작을 배우면서 수 mm 수준의 작은 보정까지 보존해야 한다. [§1](https://arxiv.org/pdf/2612.24864v1#page=2) · [§3.1, Eqs. 1–4](https://arxiv.org/pdf/2612.24864v1#page=3)

명령이 천천히 변하고 팔도 거의 정지한 접촉 구간에서는 환경이 팔에 가하는 토크와 제어기의 복원 토크가 균형을 이룬다. 이 조건에서 **Δ ≈ −K⁻¹τₑₓₜ**로 근사할 수 있다. 두 로봇의 관절 강성 K는 모두 1,000 N·m/rad다. 계산 예로 한 관절에 외부 토크가 −5 N·m 걸리면 그 관절의 차이는 +5 mrad에 해당한다. 팔이 빠르게 움직일 때는 한 frame 사이에도 목표 자체가 달라진다. 공중에서 움직여도 추종 지연과 마찰 때문에 차이가 생길 수 있다. 따라서 위치 차이를 그대로 힘으로 환산하면 평범한 움직임을 접촉으로 오인하기 쉽다. 저자들은 이 근사식에서 보정 모듈의 입력으로 외부 토크를 고를 근거를 얻었다. [§3.4](https://arxiv.org/pdf/2612.24864v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.24864v1#page=13)

### 시연 명령에서 무엇을 빼야 할까

UR5e Button에는 시연 60개를 썼다. 먼저 Next를 목표로 π₀.₅를 30,000스텝 동안 LoRA로 fine-tuning한다. 이제 가중치를 고정하고 학습에 쓴 episode를 다시 입력한다. 고정한 seed로 frame마다 flow matching 표본을 한 번 뽑아 미래 시점별 예측이 담긴 action chunk를 저장한다. 보정 모듈인 residual이 맞혀야 할 값은 **시연 명령에서 이 고정 모델의 예측을 뺀 값**이다. 실제 도달 위치를 한 번 빼고 더하면 식이 두 항으로 나뉜다. 하나는 시연자가 남긴 Δ이고 다른 하나는 실제 도달 위치와 모델이 예측한 도달 위치의 차이다. 시연에서 계산한 Δ만 정답으로 쓰면 이 두 번째 오차를 보정할 학습 신호가 빠진다. [§3.3, Eq. 8](https://arxiv.org/pdf/2612.24864v1#page=4) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

실행 중에는 시연자가 보낼 명령도 다음 순간의 도달 위치도 알 수 없다. 대신 momentum observer가 관절의 위치·속도와 구동 신호를 받아 팔에 걸리는 하중을 추정한다. 구동 신호로 UR5e에서는 실측 모터 전류, KUKA에서는 제어기가 명령한 관절 토크를 쓴다. 먼저 접촉 없이 팔을 움직인 기록으로 구동 이득, 관성, 중력, 마찰, 편향을 설명할 계수를 구한다. UR5e에서 10.3분, KUKA에서 12.5분을 기록했다. 실행 시 observer는 관절 운동으로 계산한 운동량과 동역학 모델을 적분해 예측한 운동량을 100 Hz로 비교한다. 이 차이로 예측을 계속 보정하며 보정에 쓰인 토크를 외부 관절 토크의 추정치로 삼는다. 관절 가속도를 따로 입력할 필요가 없다. UR5e에서는 전류를 토크로 바꾸는 계수의 절대 배율이 정해지지 않지만, residual에 넣기 전에 표준화하면 공통 배율은 상쇄된다. [§3.4, Eqs. 9–11](https://arxiv.org/pdf/2612.24864v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.24864v1#page=12)

### Policy를 한 번 호출하면 어디까지 움직일까

장면을 비추는 카메라와 손목 카메라의 영상, 지시문, 여섯 관절각과 그리퍼 상태가 π₀.₅에 들어간다. 모델은 미래 50스텝에서 도달할 관절각 여섯 개씩을 예측한다. Figure 2에서는 계획 길이를 H로 통일해 표현했다. 실제 구현에서 residual이 처리하는 범위는 Appendix D에 따로 나온다. UR5e의 residual은 50스텝 계획에서 앞 20개만 읽고 각 스텝에 여섯 관절의 보정값을 더한 뒤 처음 10개만 실행에 넘긴다. [Fig. 2](https://arxiv.org/pdf/2612.24864v1#page=4) · [Table D.1](https://arxiv.org/pdf/2612.24864v1#page=16)

| UR5e residual의 입력 | 계산 방법 | 출력 차원 |
| --- | --- | --- |
| 현재 상태 | 관절각 여섯 개와 그리퍼 값 하나를 두 층의 신경망에 넣는다 | 32 |
| 상대 계획 | 각 시점의 예측에서 현재 관절각을 빼고 20 × 6개 값을 펼친다 | 64 |
| 토크 이력 | 31개 frame에 같은 encoder를 적용한 뒤 31 × 32개 특징을 시간 순서대로 모아 압축한다 | 64 |
| 미래 토크 예측 | 위의 특징 160개로 미래 열 시점의 관절별 토크를 예측하고, 예측값에서 gradient 전달을 끊은 뒤 인코딩한다 | 64 |

실행 초기에는 이력이 부족한 만큼 첫 토크 frame을 반복해 채운다. 출력 head는 224차원 특징을 합쳐 폭 512의 은닉층 세 개로 처리하고 SiLU를 쓴다. 마지막 층은 0으로 초기화해 학습 전에는 기본 계획을 그대로 통과시킨다. 미래 토크를 예측하는 보조 모듈에는 별도 학습 목표가 있다. 보정 오차가 예측값을 거슬러 이 모듈을 바꾸는 경로는 차단한다. 실행 중에도 head는 같은 방식으로 예측을 받으므로 실제 미래 관측이 들어오기를 기다리지 않는다. Residual의 파라미터 수는 UR5e에서 1,003,508개, KUKA 단팔에서 1,020,274개다. [§3.3](https://arxiv.org/pdf/2612.24864v1#page=4) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

Loss를 계산할 때 관절별 보정 오차를 해당 관절의 학습 목표 RMS로 나눈 뒤 제곱한다. 앞 10스텝의 가중치는 1, 다음 10스텝은 0.3이며 episode가 끝난 뒤의 시점은 제외한다. 가중 평균에 미래 토크 예측 MSE의 0.5배를 더한다. 보조 학습의 정답은 입력과 같은 경로에서 얻은 미래 토크를 표준화한 값으로, 입력에 쓰는 잡음을 섞지 않는다. AdamW로 batch size 256, 최대 learning rate 0.001에서 3,000스텝 학습한다. 저자가 A100 한 장에서 약 4분 걸렸다고 한 범위는 기본 모델의 예측을 미리 저장한 뒤 진행하는 residual 학습이다. [§3.3](https://arxiv.org/pdf/2612.24864v1#page=4) · [Eq. D.2](https://arxiv.org/pdf/2612.24864v1#page=16) · [최적화 조건](https://arxiv.org/pdf/2612.24864v1#page=17)

버튼으로 돌아가 보자. UR5e의 joint admittance controller는 하중에 따라 서보 목표를 조절한다. 로봇이 보정된 명령 10개를 15 Hz로 실행하는 동안 그리퍼 동작은 π₀.₅가 직접 맡는다. 10개를 실행하고 나면 새 영상과 상태, 갱신된 토크 이력으로 두 모델을 다시 호출한다. 그림의 10·16·24·26·30초 열은 접근부터 누르기, 떨어지기까지 여러 호출 중 다섯 시점을 골라 보여준다. 논문은 성공 판정 기준을 공개했지만 자동으로 동작을 끝내는 세부 규칙은 밝히지 않았다. 오른쪽 실패 사례의 비교군은 명령을 직접 학습한 policy다. 본문 Figure 4에는 Next만 학습하고 residual을 쓰지 않은 별도 비교군이 나온다. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.24864v1#page=8) · [Fig. D.1](https://arxiv.org/pdf/2612.24864v1#page=17)

출력에 주목하면 [WrenchVLA가 누르는 동작을 학습하는 방식](/paper/p/2612.12116/)과 비교할 수 있다. WrenchVLA는 dynamics loss를 이용해 말단에서 명령할 힘 세 성분과 토크 세 성분을 예측한다. ExTra는 관절에 걸리는 하중을 추정해 위치 목표를 수정한다. 이 차이에 따라 출력을 받을 수 있는 제어기가 달라진다. 두 논문의 평가는 각각 별도로 진행됐다.

## 검증 결과

### 실물 로봇에서 무엇이 달라졌나

저자들은 7관절 KUKA LBR iiwa 7 두 대에 Robotiq Hand-E 그리퍼를 달고 joint impedance control을 적용했다. 둘째 팔은 Unplug에서만 멀티탭을 잡아 지지한다. 외부 카메라 한 대와 양 손목의 카메라가 이 장면을 본다. UR5e에는 팔 하나와 그리퍼, 두 시야를 썼다. 로봇별로 과제마다 시연 60개를 모은 30 × 20 cm 범위 안에서 평가 대상의 위치를 무작위로 바꿨다. 시작 관절 자세는 매번 같다. 각 policy는 하나의 seed로 학습하고 과제당 20회 시험했다. 여러 표에 중복 기재된 조건은 같은 시행을 재사용했다. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Fig. 3 및 Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=17)

| 실물 로봇과 성공 기준 | π₀.₅ Cmd | π₀.₅ Next + ExTra | 성공률 차이 |
| --- | --- | --- | --- |
| KUKA Plug, 플러그 완전 삽입 | 7/20 | 15/20 | +40%p |
| KUKA USB, USB 완전 삽입 | 7/20 | 20/20 | +65%p |
| KUKA Button, 스위치 작동 | 12/20 | 15/20 | +15%p |
| KUKA Unplug, 멀티탭에서 플러그 분리 | 6/20 | 18/20 | +60%p |
| UR5e Plug, 플러그 완전 삽입 | 9/20 | 16/20 | +35%p |
| UR5e Button, 스위치 작동 | 8/20 | 17/20 | +45%p |

KUKA 평균은 40%에서 85%로 45%p 상승했다. UR5e의 두 과제 평균은 42.5%에서 82.5%가 됐다. KUKA 네 과제를 하나의 π₀.₅에 모아 full fine-tuning한 실험에서 명령을 직접 학습한 baseline의 평균은 45%였다. 도달 위치를 학습한 공유 모델 위에 과제별 residual을 붙이면 76.3%, residual까지 공유하면 77.5%였다. 공유 residual은 양팔의 신호와 one-hot 과제 ID를 받는다. 단팔 과제에서는 첫째 팔에만 보정값을 적용한다. [Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.24864v1#page=17)

저자들은 KUKA에서 π₀ 기반 TA-VLA와 π₀.₅ 기반 FACT도 다시 구현했다. Cmd를 학습하는 모델은 센서로 구한 외부 관절 토크를 받으며, FACT (Wrench)는 이 토크로 복원한 flange wrench를 받는다. ExTra를 적용할 때는 기본 모델까지 포함해 모든 토크 입력을 추정치로 바꿨다. 같은 네 과제에서 TA-VLA는 65%에서 85%, FACT (Joint)는 51.3%에서 80%, FACT (Wrench)는 47.5%에서 78.8%로 상승했다. UR5e의 FACT (Wrench)는 손목 센서 값을 바로 받을 수 있다. 이 baseline은 31/40회 성공했고 ExTra가 추정 관절 토크로 wrench를 복원하고 학습 목표도 바꾼 조건에서는 36/40회 성공했다. 이 비교에서는 신호를 얻는 방식과 학습 절차가 함께 달라진다. [§4.1](https://arxiv.org/pdf/2612.24864v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.24864v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.24864v1#page=16)

### 정답에서 빠진 정보를 입력 토크로 채울 수 있을까

Table 2는 KUKA의 단팔 과제인 Plug·USB·Button에서 각 policy의 관측을 고정했다. TA-VLA는 두 label 조건 모두 실측 기반 외부 관절 토크를 받는다. Cmd로 학습하면 60회 중 36회, Next만 학습하면 60회 중 0회 성공했다. Table 3은 모든 토크 입력을 observer의 추정치로 통일했다. 같은 설계의 residual을 π₀.₅에 붙였을 때 기본 모델이 Cmd를 배우면 27/60회, Next를 배우면 50/60회 성공했다. Next만 쓰면 4/60회다. USB만 떼어 보면 두 residual 시스템의 차이는 5/20회 대 20/20회로 벌어진다. 혼자 실행했을 때 성적이 낮았던 Next가 누락된 변위를 복원할 별도 모델과 짝을 이루면 더 좋은 출발점이 된다. [Tables 2–3](https://arxiv.org/pdf/2612.24864v1#page=7)

저자들은 매 시점에 기록된 관측을 넣어 이 설명을 오프라인에서도 확인했다. Contact-force recovery(CFR)는 예측한 명령에서 시연의 도달 위치를 뺀 벡터를 시연의 Δ 방향으로 투영해 얼마만큼 복원됐는지 계산한다. 앞 10스텝 중 접촉한 시점의 A1–A4 관절을 모아 계산한다. 1이면 해당 방향의 시연 성분을 되살린 것이고 지나치게 밀면 1을 넘을 수도 있다. 기본 모델 학습에는 쓰고 residual 학습에서만 제외한 USB 검증 episode에서 Cmd 모델의 CFR은 0.89였다. 두 모델 모두 학습에 쓰지 않은 USB 기록 43개에서는 0.58, 여기에 residual을 붙여도 0.67이었다. 같은 기록에서 Next와 ExTra의 조합은 0.81이었다. 이 비율은 기록된 특정 방향으로 명령이 얼마나 일치하는지 알려준다. 실제 커넥터의 삽입 성공 여부는 실물 시험에서 따로 확인해야 한다. [Table C.1](https://arxiv.org/pdf/2612.24864v1#page=15) · [Eq. D.1](https://arxiv.org/pdf/2612.24864v1#page=16)

{% assign disparity = page.figures[2] %}{% include paper-figure.html figure=disparity lang="ko" %}

물리적 근사식이 맞는 정도도 과제에 따라 달랐다. KUKA 접촉 frame에서 제어기 강성을 그대로 대입해 Δ를 예측한 R²는 Plug 0.93, USB 0.90이었다. Button은 누르는 중에도 명령이 계속 바뀌어 0.70까지 내려갔다. UR5e Button에서는 0.78이었다. 저자들은 이 팔에서 생기는 오차의 일부를 admittance 응답의 지연으로 설명한다. [Table B.1](https://arxiv.org/pdf/2612.24864v1#page=14)

### 토크 센서와 비교해 알 수 있는 범위

KUKA 단팔 세 과제에서 동일한 Next π₀.₅를 고정하고 residual에 가공 전 관절 토크를 넣으면 35/60회 성공했다. 모터는 팔을 가속하고 무게를 지탱할 때도 토크를 내므로 로봇 자체의 동역학 성분을 걷어 내는 과정이 중요하다. 센서에서 구한 외부 토크와 observer가 추정한 외부 토크는 Plug와 Button에서 각각 15/20회로 동률이었다. 추정치를 썼을 때 추가로 성공한 세 번은 모두 USB에서 나왔고, 이 과제에서 추정치는 20/20회, 센서 기반 외부 토크는 17/20회 성공했다. 합산 50/60회와 47/60회의 차이에 대한 양측 Fisher exact test는 p = 0.64다. 이 조건에서 추정치를 쓸 근거는 있지만, 우월성이나 통계적 동등성을 확정할 수는 없다. Plug에서 토크 입력을 아예 뺀 residual은 8/20회로 기본 모델만 쓴 2/20회와 ExTra의 15/20회 사이였다. [Table 4](https://arxiv.org/pdf/2612.24864v1#page=8) · [Appendix C](https://arxiv.org/pdf/2612.24864v1#page=15) · [통계 검정](https://arxiv.org/pdf/2612.24864v1#page=17)

Observer 자체의 평가는 KUKA 기록 223개와 UR5e 기록 120개에서 별도로 진행했다. 기준값은 KUKA 관절 센서로 구한 외부 토크와 UR5e의 wrist wrench를 관절 공간으로 옮긴 값이다. UR5e 추정치를 N·m로 보고할 때는 이 기준값에 맞춰 배율을 정했다. 비접촉 상태인데도 몸통에 가까운 관절들의 추정 토크 벡터 크기가 3 N·m를 넘긴 표본은 KUKA에서 0%, UR5e에서 39.8%였다. UR5e가 버튼을 20회 중 17회 작동시켰더라도 같은 추정치에 단일 임계값을 적용해 접촉을 판별하면 오탐이 잦을 수 있다. [Appendix A, Table A.1](https://arxiv.org/pdf/2612.24864v1#page=12)

## 추가 분석

필자가 ExTra에서 먼저 가져올 부분은 시연을 기록하는 방식이다. 매 명령을 그다음 도달 위치와 짝지어 보관하면 시연을 다시 수집하지 않고도 기본 policy와 보정 모듈 사이에서 학습할 범위를 바꿔 볼 수 있다.

**한계(저자).** One-hot 입력을 쓰는 공유 residual은 학습한 네 과제에서만 검증했고, 로봇 사이에서 residual 하나를 공유하는 문제도 남아 있다. [한계와 후속 연구](https://arxiv.org/pdf/2612.24864v1#page=9)

**확인 제안.** 같은 스위치에서 policy를 고정하고 제어기 강성을 바꿔 가며, 학습한 보정값을 그대로 쓸 때와 기존 강성을 새 강성으로 나눈 비율을 곱할 때의 스위치 작동률과 최대 힘을 함께 비교해 볼 수 있다.

### 관련 논문

- [손끝 접촉을 이용한 로봇 손 관절 토크 센서 보정](/paper/p/2612.06487/)
