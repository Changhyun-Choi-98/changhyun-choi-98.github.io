---
layout: paper-brief
nav_exclude: true
section: paper
title: "TANDEM: An MLLM-Guided Policy for Tactile-Informed Manipulation Beyond Demonstrations"
description: "TANDEM lets GPT-6 Astra redirect a tactile policy before it moves. On a real robot, live touch reduced chip fractures from four in ten trials to zero."
paper_id: "arxiv:2612.51071"
permalink: /paper/p/2612.51071/
comment_id: paper-2612.51071
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Chang Su", "Shuhe Huang", "Zeyu Xia", "Xiaolong Liu", "Ranyi Yu", "Dangdang Li", "Chenyang Guo", "Yifei Zhan", "Hang Su", "Daolin Ma", "Jun Zhu"]
affiliations: ["Department of Computer Science and Technology, Tsinghua-Bosch Joint Center for ML, Tsinghua University", "School of Ocean & Civil Engineering, Shanghai Jiao Tong University", "Xense Robotics", "Li Auto Inc.", "AstrAlive Intelligence"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.51071v1
aliases: ["TANDEM", "RDT2", "GPT-6 Astra", "Goal-Conditioned Model Coordination"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.51071v1
summary: "TANDEM lets GPT-6 Astra change the goal before a tactile policy commits to a grasp. Across five real tasks under changed conditions it averaged 58% success, including 80% on cup transfer and 0% on the tweezers task."
summary_ko: "TANDEM에서는 촉각 policy가 물체를 잡기 전에 GPT-6 Astra가 동작 계획을 검토하고 목표를 수정할 수 있다. 실물 과제 다섯 개의 조건을 바꿨을 때 평균 성공률은 58%였고, 컵 옮기기에서는 80%, 핀셋으로 젤리 옮기기에서는 0%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.agentic-robotics, contribution.method, contribution.model, artifact.policy, goal.generalization, goal.success-improvement, goal.contact-safety]
featured_tags: [system.hierarchical-policy, sensormodel.xense, armmodel.ur5e, mechanism.flow-matching, metric.real-robot-success-rate]
conditions:
  - label: "TANDEM · continued pretraining on about 1,800 hours from handheld UMI grippers, then per-task robot teleoperation"
    source: "§4.4, Apps. C.1–C.3, Tables 4–6, Eqs. 15–19"
    tags: [methodrole.proposed-method, family.vla, family.action-model, lineage.pretrained, trainstage.pretraining, trainstage.post-training, traincoverage.single-task-training, adapt.module-addition, adapt.input-extension, learning.imitation-learning, learning.supervised-learning, datasource.real-world-data, datasource.human-demonstrations, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, annotation.action-label, annotation.force-label, taskgen.forecasting, mechanism.flow-matching, objective.velocity-prediction, backbone.transformer, fusion.gating, fusion.cross-attention, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [modality.touch, signal.tactile-rgb, origin.measured, stage.data-collection]
      - [modality.force-torque, signal.6d-wrench, granularity.per-finger, origin.derived, use.training-target, stage.training-only]
  - label: "TANDEM · frozen RDT2-VQ and Wan2.2 VAE, learned CNN and coupled action and tactile experts"
    source: "§4.3, Fig. 2, Apps. C.1–C.2, Table 4, Eq. 18"
    tags: [methodrole.proposed-method, family.vlm, family.tactile-encoder, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, backbone.cnn, backbone.transformer, fusion.cross-attention, inference.multi-step, inference.sampling, mechanism.flow-matching, modality.language]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, sensormodel.xense, site.fingertip, signal.tactile-rgb, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, sensormodel.xense, site.fingertip, signal.6d-wrench, granularity.per-finger, origin.derived, use.training-target, stage.training-only]
  - label: "TANDEM · GPT-6 Astra reviews four points, accepts a proposal, asks for a new plan or moves directly"
    source: "§4.2, Eq. 12, Apps. A.1, C.4 and F.3"
    tags: [methodrole.proposed-method, family.vlm, system.hierarchical-policy, role.planner, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, evalenv.real-robot, armmodel.ur5e, armcount.bimanual]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, reference.tcp, origin.measured, use.planner-input, stage.inference-only]
  - label: "TANDEM · five physical tasks, 10 trials each per setting · 80% ID and 58% OOD mean success"
    source: "§§5.1–5.2, Table 1, Apps. A–B, Figs. 5–6"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vla, role.executor, embodiment.fixed-base-arm, armcount.bimanual, armmodel.ur5e, eef.parallel-gripper, morphology.two-finger, modality.language, modality.proprioception, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, frame.robot-base-frame, execution.action-chunking, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.tool-use, object.fragile-object, object.deformable-object, object.clutter, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-layout, unseen.unseen-pose, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.xense, site.fingertip, signal.tactile-rgb, granularity.per-finger, origin.derived, use.policy-input]
  - label: "Direct GPT-6 Astra with RoboProbe · 5 trials per task per setting"
    source: "Table 1, Apps. B.6, C.4, D and F.2"
    tags: [methodrole.baseline, family.vlm, agent.tool-use, action.cartesian-pose, action.gripper-command, modality.language, modality.proprioception, cameraview.multi-view, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Tactile execution policy without the MLLM · 10 trials per task per setting"
    source: "Table 1 and Apps. B.6 and D"
    tags: [methodrole.ablation, family.vla, execution.action-chunking, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, sensormodel.xense, site.fingertip, signal.tactile-rgb, origin.derived, use.policy-input]
  - label: "RDT2-FM · no touch or MLLM goals, extra gripper drive output · 20 trials per task per setting"
    source: "Table 1 and Apps. B.6 and D"
    tags: [methodrole.baseline, family.action-model, adapt.module-addition, action.gripper-command, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
  - label: "FoAR · right wrist and two right-hand force/torque histories · 20 trials per task per setting"
    source: "Table 1 and Apps. B.6 and D"
    tags: [methodrole.baseline, system.reactive-policy, fusion.gating, execution.action-chunking, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, sensormodel.xense, site.fingertip, signal.6d-wrench, granularity.per-finger, origin.derived, use.policy-input]
  - label: "FTP-1 · four raw Xense streams and two wrist views · 10 trials per task per setting"
    source: "Table 1 and Apps. B.6 and D"
    tags: [methodrole.baseline, modelname.ftp-1, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, sensormodel.xense, site.fingertip, signal.tactile-rgb, origin.measured, use.policy-input]
  - label: "RDP · 24 force/torque channels and 32-step predictions · 10 trials per task per setting"
    source: "Table 1 and Apps. B.6 and D"
    tags: [methodrole.baseline, modelname.rdp, trainstage.fine-tuning, modality.proprioception, mechanism.diffusion, execution.action-chunking, armmodel.ur5e, evalenv.real-robot, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, sensormodel.xense, site.fingertip, signal.6d-wrench, granularity.per-finger, origin.derived, use.policy-input]
  - label: "ID Chip Transfer · live differences versus initial frame held fixed, with or without guidance"
    source: "§5.3, Table 3, Apps. B.3 and B.6"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, armmodel.ur5e, eef.parallel-gripper, task.pick-and-place, object.fragile-object, evalenv.real-robot, exposure.in-distribution, protocol.closed-loop-rollout, metric.success-rate, metric.slip-rate]
    sensors:
      - [modality.touch, sensormodel.xense, site.fingertip, signal.tactile-rgb, origin.derived, use.policy-input, stage.inference-only]
  - label: "ID Tweezers · proposal selection, fixed confidence and direct control ablations"
    source: "§5.3, Table 2, Apps. B.4, B.6 and C.1"
    tags: [methodrole.ablation, probe.controlled-ablation, armmodel.ur5e, eef.parallel-gripper, evalenv.real-robot, exposure.in-distribution, protocol.closed-loop-rollout, task.tool-use, task.pick-and-place, metric.success-rate, metric.slip-rate]
  - label: "TANDEM · ID Tweezers recovery after losing the tool"
    source: "Appendix E.4 and Fig. 13"
    tags: [methodrole.proposed-method, armmodel.ur5e, evalenv.real-robot, exposure.in-distribution, agent.failure-recovery, task.tool-use, task.regrasping, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.51071/images/coordination.png
    alt:
      en: "An MLLM reviews a reference trajectory above the two networks predicting actions and changes in contact."
      ko: "위쪽은 MLLM이 제안된 경로를 검토하는 과정이고 아래쪽은 행동과 접촉 변화를 함께 예측하는 두 네트워크다."
    caption:
      en: "Follow the reference arrow up to the MLLM and the goal back down to the policy. In panel b the two experts exchange information while generating the next sequence. The robot receives the action output on the left."
      ko: "위쪽에서 reference를 따라 MLLM으로 올라간 뒤 목표가 policy로 돌아오는 경로를 보자. 아래쪽에서는 두 expert가 정보를 주고받으며 다음 구간을 생성한다. 로봇에는 왼쪽의 action 출력이 전달된다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.51071v1#page=6
  - image: /paper/p/2612.51071/images/cup-transfer.png
    alt:
      en: "Six frames show a gripper approaching the side of a transparent cup, holding it and carrying it to the plate."
      ko: "투명한 컵 옆으로 그리퍼가 접근해 컵을 잡고 접시로 옮기는 여섯 장면."
    caption:
      en: "Panel 1 captures the review before any retreat. The first revised approach ends in panel 2. It takes several more adjustments to reach the grasp in panel 4. The insets show the right wrist."
      ko: "1번은 후퇴 제안을 검토하는 시점이다. 첫 수정 동작은 2번까지 이어지고, 여러 차례 정렬을 거쳐 4번에서야 컵을 잡는다. 작은 화면은 오른쪽 손목 시점이다."
    locator: "Fig. 12 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.51071v1#page=21
  - image: /paper/p/2612.51071/images/chip-inputs.png
    alt:
      en: "Two wrist views and a fixed view above the raw images from all four Xense fingertips while the robot holds a chip."
      ko: "칩을 잡은 시점의 양 손목과 고정 카메라 영상, Xense 손끝 센서 네 개의 원본 영상."
    caption:
      en: "The right wrist shows the chip between the jaws. The MLLM sees the three camera views. The execution policy sees the two wrist views and uses the bottom row after subtracting each sensor’s initial frame."
      ko: "오른쪽 손목 영상에서 칩이 두 손가락 사이에 보인다. MLLM은 위쪽 세 시점을 본다. 실행 policy는 두 손목 시점과 아래 네 영상에서 각각 첫 프레임을 뺀 값을 사용한다."
    locator: "Fig. 4 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.51071v1#page=12
  - image: /paper/p/2612.51071/images/tweezers-retry.png
    alt:
      en: "After the tweezers end up on a plate, the gripper returns, picks them up and lifts the candy on a second attempt."
      ko: "접시에 핀셋을 놓친 그리퍼가 돌아와 핀셋을 다시 잡고 젤리를 들어 올리는 과정."
    caption:
      en: "The first two frames bracket the loss. In frame 3 direct control brings the gripper back. Learned control takes over for the new grasp. All six frames come from one in-distribution trial."
      ko: "첫 두 장면 사이에 핀셋을 놓쳤다. 3번에서는 직접 제어로 다시 접근하고, 재파지는 학습한 policy가 맡는다. 여섯 장면은 모두 같은 ID 시행에서 나왔다."
    locator: "Fig. 13 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.51071v1#page=22
---

## At a Glance

- **Problem.** A robot can reach a cup from above and still spill the water. A policy trained to grasp the sides has little experience interpreting contact at the rim.
- **Contribution.** TANDEM lets GPT-6 Astra review a proposed motion before the robot moves. A tactile policy can regenerate the approach and decide how to close the jaws.
- **Novelty.** Training varies the precision of a suggested endpoint while keeping the demonstrated motion fixed. Two networks learn to generate that motion and predict how contact will change.
- **Evidence.** Across five physical tasks under changed conditions, TANDEM averaged 58% success, direct GPT-6 Astra 32% and the tactile policy alone 0%.
- **Limitation.** With the plates reversed and distractors added, TANDEM grasped the tweezers in all ten trials but never completed the candy transfer.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### The retreat that never happened

In the demonstrations a transparent cup of water sits to the right of a plate. For the test in Figure 12 the authors swap their positions and cover the table in white. The gripper is near a good starting point for a side grasp. Its first proposed motion would take it **66.9 mm away along positive Y**. In the fixed camera view, positive Y runs to the viewer’s right. [Appendix B.2](https://arxiv.org/pdf/2612.51071v1#page=11) · [Appendix E.2](https://arxiv.org/pdf/2612.51071v1#page=17) · [Coordinates](https://arxiv.org/pdf/2612.51071v1#page=23)

Why keep this policy in charge of grasping? In a separate example, direct intervention brought the gripper down onto the rim. That left a small area of contact, and the transparent cup made it hard to see when the plate had taken its weight. The learned policy usually held the cup by its sides. Given the unfamiliar contact at the rim, it struggled to time the release. The cup tipped and spilled. [§3.2 and Fig. 1](https://arxiv.org/pdf/2612.51071v1#page=4)

Each of the two six-joint UR5e arms has a wrist camera and a Zhixing parallel gripper with two Xense fingertip sensors. The execution policy reads both wrist views, all four tactile streams and the task instruction. It first generates an **action chunk**, a sequence of 24 future commands, without a goal from the multimodal large language model (MLLM). The system caches the sequence. GPT-6 Astra sees four sampled points along it, both wrist views, a fixed camera view, the instruction, measured tool poses, jaw openings and tool feedback. The context keeps the two latest interaction rounds. Tactile images go to the execution policy. [Appendix A](https://arxiv.org/pdf/2612.51071v1#page=11) · [Appendix C.4](https://arxiv.org/pdf/2612.51071v1#page=16)

| Astra’s choice | What the robot can execute |
| --- | --- |
| Accept | The complete cached sequence, with no second policy call. |
| Guide | A new sequence from the same weights, conditioned on a target pose, jaw opening and estimates of their precision. |
| Direct | A motion planner takes absolute targets for alignment, recovery or stable transport. During transport the gripper keeps its opening and drive setting. |

In the cup trial Astra chose an approach with open jaws and a side grasp orientation. Astra rejected the 66.9 mm retreat and the policy generated an approach ending 14.5 mm along negative Y from the same starting pose. Those two distances describe alternative predictions from the same observation. The robot executed the approach. Further guided motions interleaved with direct alignment brought the jaws around the cup. The deployment prompt reserves the final grasp closure for the learned controller. The robot then carried the cup to the plate and released it. Success requires a grasp across the body, no visible spill and a stable cup after the gripper withdraws. [Eq. 12](https://arxiv.org/pdf/2612.51071v1#page=5) · [Fig. 12](https://arxiv.org/pdf/2612.51071v1#page=21) · [Control rules](https://arxiv.org/pdf/2612.51071v1#page=25) · [Scoring](https://arxiv.org/pdf/2612.51071v1#page=12)

{% assign cup = page.figures[1] %}{% include paper-figure.html figure=cup lang="en" %}

### How the policy learns to interpret an approximate goal

The authors start with a released RDT checkpoint trained on handheld gripper demonstrations. They continue training on about 1,800 hours of their own tactile-equipped UMI recordings, then adapt a separate policy to each task using robot teleoperation. Bottle, cup and chip get 2,000 updates each, tweezers and dropper 5,000 each. The vision-language encoder and Wan2.2 VAE stay frozen. Training updates the execution backbone, tactile expert, adapters and goal modules. [§4.4](https://arxiv.org/pdf/2612.51071v1#page=6) · [Appendix C.2](https://arxiv.org/pdf/2612.51071v1#page=15) · [Table 5 and Appendix C.3](https://arxiv.org/pdf/2612.51071v1#page=16)

Each training window supplies its own goal from the last demonstrated command. For each arm, draw independent noise scales between zero and one for pose and opening. A pose scale of 0.5 gives Gaussian standard deviations of 15 mm per translation axis and 5 degrees per rotation-vector component. At the same opening scale, the standard deviation is 0.15 on the normalized range from closed to open. Clip the perturbed opening to that range. The target motion stays unchanged. Dropping the whole goal in 15% of samples leaves the current openings available and trains the first, unguided prediction. [Eq. 15](https://arxiv.org/pdf/2612.51071v1#page=5) · [Tables 5–6](https://arxiv.org/pdf/2612.51071v1#page=16)

Astra supplies the four scales at deployment. A smaller value indicates a more precise estimate. For instance, it can express confidence in where to hold the cup while leaving the opening uncertain. A network maps the scales to 1,024 sigmoid gates. Each gate blends one channel of an embedding of the current openings with its counterpart in an embedding that also includes the goals. Each arm contributes three relative position values, six relative rotation values and one absolute opening to the goals. With the two current openings this makes 22 inputs. Both experts receive the blended representation and flow time through adaptive layer normalization. [Table 4 and Appendix C.1](https://arxiv.org/pdf/2612.51071v1#page=15) · [Scale interpretation](https://arxiv.org/pdf/2612.51071v1#page=27)

### Why the two contact signals use different reference frames

The policy joins the two 384 × 384 wrist images side by side for RDT2-VQ. Each 700 × 400 tactile image and its reference are resized to 352 × 208. The policy subtracts the **first image of the trial** from the current one and normalizes the difference. The VAE and a shared convolutional network turn each difference into four tokens. The Action Expert reads these 16 tokens after attending to the vision-language features. [Appendix A.1](https://arxiv.org/pdf/2612.51071v1#page=11) · [Appendix C.1](https://arxiv.org/pdf/2612.51071v1#page=14)

The Tactile Expert has a different reference. A rule-based algorithm derives three force and three torque components from each raw fingertip image. The target at future step k is that vector at step k minus its value **now**. Four fingers yield 24 values for each of 24 future steps. At action layers 2, 4, 6 and 8, counted from zero, the two experts exchange information through attention. The current tactile tokens remain fixed as both predictions evolve. [Eq. 16](https://arxiv.org/pdf/2612.51071v1#page=5) · [Eq. 18](https://arxiv.org/pdf/2612.51071v1#page=15) · [Fig. 2](https://arxiv.org/pdf/2612.51071v1#page=6)

For either normalized sequence x, flow matching mixes data and independent Gaussian noise ε as r x + (1 − r) ε. The two branches share r and learn the velocity x − ε. The loss adds the action mean squared velocity error to half the contact error, masking invalid components. Five Euler updates from noise generate both sequences. Only the 24 × 22 action array goes to the robot. Each arm gets translation, the first two columns of a rotation matrix, opening and grip drive. The adapter composes every relative pose with the same tool center point (TCP) pose measured at the start of the chunk to produce absolute base-frame targets. [Eq. 19](https://arxiv.org/pdf/2612.51071v1#page=16) · [Eq. 17](https://arxiv.org/pdf/2612.51071v1#page=11)

The policy reads fresh frames after all 24 commands execute. A distant goal can span several chunks in one tool call. On the next turn Astra gets fresh feedback and a new proposal. A completed call establishes that the planned chunks ran. Astra checks the grasp using the images and measured state. If the tool for reporting completion is available, the prompt asks Astra to call it after visual confirmation, release and any required retraction. For a different use of contact predictions, [Exo-UMI revises unsent commands within a plan](/paper/p/2612.38187/) using the difference between predicted and observed touch. [Appendix A.3](https://arxiv.org/pdf/2612.51071v1#page=11) · [Completion](https://arxiv.org/pdf/2612.51071v1#page=23) · [Tool instructions](https://arxiv.org/pdf/2612.51071v1#page=26)

## Evidence

### Which part of the task survived a change of scene?

The authors ran their own five tasks on the real UR5e pair without human intervention. In-distribution (ID) trials follow the demonstrations. Out-of-distribution (OOD) trials keep each task and change its conditions. A trial earns 0, 0.3, 0.6 or 1.0 for completing zero through three cumulative stages. Only all three count as success. Each task contributes equally to the mean. I converted the reported percentages to counts using the trial totals in Appendix B.6. [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7) · [Appendix B.6](https://arxiv.org/pdf/2612.51071v1#page=13)

| Task and OOD change | TANDEM ID | TANDEM OOD | Direct Astra OOD |
| --- | ---: | ---: | ---: |
| Bottle, rotated and heavier | 10/10 | 8/10 | 3/5 |
| Cup, reversed layout and white covering | 10/10 | 8/10 | 1/5 |
| Chip, white destination plate moved right | 8/10 | 6/10 | 2/5 |
| Tweezers, reversed plates and extra candies | 6/10 | 0/10 | 1/5 |
| Dropper, opaque cups | 6/10 | 7/10 | 1/5 |
| Mean full success | 80% | 58% | 32% |

The 26 percentage point OOD advantage over direct Astra includes a 60-point gap on the cup. TANDEM secured the cup in 10/10 attempts and completed 8/10. Direct Astra reached those stages in 2/5 and 1/5. The unguided tactile policy never secured it in ten attempts. Both Astra conditions use the same model and reasoning effort. The baseline uses [RoboProbe’s direct motion interface](/paper/p/2609.24170/), while TANDEM also exposes a proposed trajectory and the learned executor. [§5.2](https://arxiv.org/pdf/2612.51071v1#page=7) · [Appendix C.4](https://arxiv.org/pdf/2612.51071v1#page=16)

Across all five tasks the unguided policy averaged 56% ID and 0% OOD. RDT2 without touch scored 39% and 2%, and FoAR with right-hand force and torque scored 67% and 0%, each with 20 trials per task per setting. RDP and FTP-1 had ten each and averaged 20% and 24% ID respectively, both 0% OOD. All learned methods shared task demonstrations and cleaning rules. Initializations differed. For example, the authors adapted FTP-1 to four raw Xense streams using its GelSightMini encoder weights. The original [FTP-1 transfer study trained a new sensor encoder from scratch](/paper/p/2606.13102/). [Appendix D](https://arxiv.org/pdf/2612.51071v1#page=16) · [Baseline settings](https://arxiv.org/pdf/2612.51071v1#page=17)

### Which failures disappeared with live touch?

For ID Chip Transfer the robot carries a chip from the blue plate to the white one. It must first hold the chip between opposing fingers, then keep it intact and finally release it onto the destination. The frozen condition holds each tactile image at the initial frame, making the input difference zero throughout. The authors describe changing the input and report no change to the contact prediction branch. [Appendix B.3](https://arxiv.org/pdf/2612.51071v1#page=12) · [Table 3](https://arxiv.org/pdf/2612.51071v1#page=8)

{% assign chip = page.figures[2] %}{% include paper-figure.html figure=chip lang="en" %}

| ID Chip Transfer, ten trials per row | Success | Slip | Fracture | Other |
| --- | ---: | ---: | ---: | ---: |
| Unguided, frozen | 4 | 3 | 3 | 0 |
| Unguided, live | 7 | 2 | 0 | 1 |
| Guided, frozen | 4 | 2 | 4 | 0 |
| Guided, live | 8 | 2 | 0 | 0 |

With guidance enabled, live touch brought fractures down from four to zero while slips stayed at two in each group of ten. This accounts for the 40 percentage point gap in success at the group level. Without guidance the gain was 30 points. In the OOD layout, FoAR kept the chip intact in 20/20 attempts but completed 0/20 transfers. A stable grasp solves only part of the problem when the destination moves. [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.51071v1#page=8)

### How a trial with a slip can still succeed

On ID Tweezers, Propose-and-Select lets Astra accept the proposed motion or replace it directly. It lifted the candy in 4/10 trials and finished 3/10. TANDEM lifted and delivered it in 6/10, a 30-point gain in completion. Fixing all four noise scales at 0.6 gave 3/10 pickups and 2/10 completions. Removing direct control gave 4/10 completions. Direct moves cover alignment and transport as well as recovery, so this last comparison mixes all three uses. [Table 2](https://arxiv.org/pdf/2612.51071v1#page=8) · [Fixed confidence](https://arxiv.org/pdf/2612.51071v1#page=15)

The tool still slipped in 5/10 TANDEM trials. Slippage counts even if the robot recovers. In Figure 13 the tweezers lie on the plate. Astra uses direct control to bring the empty gripper back to them. The policy regrips the tool, lifts the candy and releases it on the black plate while keeping the tweezers. With the plates reversed and distractors present, only one of ten grasps led to a candy pickup and none to delivery. [Appendix E.4](https://arxiv.org/pdf/2612.51071v1#page=17) · [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7)

{% assign retry = page.figures[3] %}{% include paper-figure.html figure=retry lang="en" %}

## Further Analysis

I would keep the option to revise a goal before the robot moves and leave the grasp closure to the policy that learned the contact sequence.

**Limitation.** In my reading, the [frozen-image comparison](https://arxiv.org/pdf/2612.51071v1#page=8) shows the value of current touch for chip transfer but leaves the contribution of training on future contact unresolved.

**Proposed check.** Train matched policies with the contact loss weight set to 0 or 0.5, keeping both experts, live inputs, demonstrations and update budgets fixed. Compare fracture, slip and delivery rates from matched chip placements under the same guidance protocol.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 위에서 컵 가장자리를 잡으면 목적지까지 가더라도 물을 쏟을 수 있다. 컵 옆면을 잡는 시연으로 학습한 policy는 가장자리에 닿았을 때의 촉각에 익숙하지 않다.
- **기여.** TANDEM은 로봇이 움직이기 전에 GPT-6 Astra가 동작 제안을 검토하게 한다. 촉각 policy는 새 목표에 맞춰 접근 경로를 다시 만들고 그리퍼를 어떻게 닫을지 결정한다.
- **Novelty.** 시연 동작을 정답으로 고정한 채 목표의 정밀도를 바꿔 학습한다. 두 네트워크가 동작을 생성하면서 앞으로 접촉이 어떻게 바뀔지도 함께 예측한다.
- **검증.** 실물 과제 다섯 개의 조건을 바꿨을 때 평균 성공률은 TANDEM 58%, GPT-6 Astra 직접 제어 32%, 촉각 policy 단독 0%였다.
- **한계.** 접시 배치를 뒤집고 주변에 다른 젤리를 놓자 TANDEM은 10회 모두 핀셋을 잡았지만 젤리를 옮기는 데는 한 번도 성공하지 못했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 로봇이 실제로는 후퇴하지 않은 이유

시연에서는 물이 든 투명한 컵이 접시 오른쪽에 놓여 있었다. Figure 12의 실험에서 저자들은 컵과 접시의 위치를 바꾸고 탁자에 흰 덮개를 깔았다. 그리퍼는 컵을 옆으로 잡기에 괜찮은 위치까지 와 있다. 그런데 policy가 처음 제안한 동작을 따르면 **Y축 양의 방향으로 66.9 mm** 물러나게 된다. 고정 카메라로 탁자를 바라볼 때 관찰자의 오른쪽이 Y축 양의 방향이다. [부록 B.2](https://arxiv.org/pdf/2612.51071v1#page=11) · [부록 E.2](https://arxiv.org/pdf/2612.51071v1#page=17) · [좌표계](https://arxiv.org/pdf/2612.51071v1#page=23)

이런 동작을 제안하는 policy에 왜 계속 컵 잡기를 맡길까? 별도의 실패 사례를 보면 상위 모델이 직접 개입해 그리퍼를 위에서 내려 컵 가장자리를 잡았다. 두 손가락이 닿는 면적이 좁고, 투명한 컵이라 접시가 컵의 무게를 받기 시작하는 시점도 영상만으로 판단하기 어렵다. 시연에서 주로 컵 옆면을 잡았던 policy에 제어를 돌려줘도 가장자리에서 느껴지는 낯선 접촉으로는 놓을 때를 가늠하기 어려웠다. 결국 컵이 기울어져 물을 쏟았다. [§3.2, Fig. 1](https://arxiv.org/pdf/2612.51071v1#page=4)

실험 장비는 각각 관절이 여섯 개인 UR5e 두 대다. 팔마다 Zhixing 평행 그리퍼와 손목 카메라가 하나씩 있고, 그리퍼의 두 손가락 끝에 Xense 센서가 하나씩 달려 있다. 실행 policy는 양쪽 손목 영상, 촉각 영상 네 개, 과제 지시문을 읽는다. 먼저 multimodal large language model(MLLM)이 목표를 주지 않은 상태에서 향후 24개 명령을 한 묶음으로 예측한다. 이 묶음을 **action chunk**라고 한다. 시스템은 전체를 저장해 두고 그중 네 지점만 골라 GPT-6 Astra에 보여준다. Astra는 두 손목 영상과 고정 카메라 영상, 지시문, 실제 측정한 도구 위치와 자세, 그리퍼 벌림, 도구 호출 결과를 받는다. 최근 두 차례의 상호작용이 문맥에 남는다. 촉각 영상을 읽는 쪽은 실행 policy다. [부록 A](https://arxiv.org/pdf/2612.51071v1#page=11) · [부록 C.4](https://arxiv.org/pdf/2612.51071v1#page=16)

| Astra의 선택 | 로봇이 실행할 동작 |
| --- | --- |
| Accept | 저장한 24개 명령을 모두 실행한다. policy를 다시 호출할 필요가 없다. |
| Guide | 같은 가중치의 policy에 목표 위치·자세와 그리퍼 벌림, 각각의 정밀도를 주어 새 구간을 생성한다. |
| Direct | motion planner에 절대 좌표로 목표를 주어 정렬하거나 실패 상태에서 복귀하거나 안정적으로 잡은 물체를 옮긴다. 운반할 때는 그리퍼 벌림과 구동력을 유지한다. |

컵 실험에서 Astra는 그리퍼를 벌리고 컵 옆면을 잡을 수 있는 자세로 접근하라는 목표를 줬다. Astra가 66.9 mm 후퇴하는 제안을 거절하자 실행 policy는 같은 시작점에서 Y축 음의 방향으로 14.5 mm 접근하는 동작을 새로 만들었다. 두 거리는 같은 관측에서 나온 서로 다른 예측이다. 로봇이 실제로 실행한 것은 접근 동작이다. 이어서 목표를 받아 다시 움직이는 과정에 직접 제어로 정렬하는 과정이 몇 차례 섞이면서 두 손가락이 컵 양옆에 왔다. 배포용 프롬프트는 물체를 잡기 위해 마지막으로 그리퍼를 닫는 동작을 학습한 제어기에만 허용한다. 로봇은 컵을 잡아 접시로 옮긴 뒤 놓았다. 컵 몸통을 양쪽에서 잡고, 눈에 보이게 물을 쏟지 않아야 하며, 그리퍼가 빠진 뒤에도 컵이 접시 위에 안정적으로 남아야 성공이다. [식 12](https://arxiv.org/pdf/2612.51071v1#page=5) · [Fig. 12](https://arxiv.org/pdf/2612.51071v1#page=21) · [제어 규칙](https://arxiv.org/pdf/2612.51071v1#page=25) · [채점](https://arxiv.org/pdf/2612.51071v1#page=12)

{% assign cup = page.figures[1] %}{% include paper-figure.html figure=cup lang="ko" %}

### 부정확한 목표를 어느 정도 따를지 학습하는 방법

저자들은 사람이 손에 들고 움직이는 그리퍼의 시연으로 학습한 공개 RDT checkpoint에서 시작한다. 직접 수집한 촉각 센서 부착 UMI 시연 약 1,800시간으로 추가 사전학습을 하고, 실제 로봇을 원격 조작한 시연으로 과제마다 별도의 policy를 학습한다. 병·컵·칩은 각각 2,000번, 핀셋과 스포이트는 각각 5,000번 업데이트한다. 시각·언어 encoder와 Wan2.2 VAE는 고정하고 실행 backbone, Tactile Expert, adapter, 목표를 처리하는 모듈을 학습한다. [§4.4](https://arxiv.org/pdf/2612.51071v1#page=6) · [부록 C.2](https://arxiv.org/pdf/2612.51071v1#page=15) · [Table 5, 부록 C.3](https://arxiv.org/pdf/2612.51071v1#page=16)

시연에서 24개 명령을 잘라 마지막 명령의 위치·자세와 그리퍼 벌림을 목표로 삼는다. 각 팔의 pose와 벌림에 대해 0과 1 사이에서 noise scale을 독립적으로 뽑는다. 예를 들어 pose의 값이 0.5라면 위치는 축마다 표준편차 15 mm, 회전 벡터는 성분마다 표준편차 5도인 Gaussian noise를 더한다. 벌림도 0.5라면 완전히 닫힌 상태를 0, 열린 상태를 1로 정규화한 값에 표준편차 0.15의 잡음을 더하고 범위를 벗어나면 잘라낸다. 이렇게 목표를 흐려도 복원할 정답 동작은 원래 시연 그대로다. 표본의 15%에서는 양팔의 목표를 통째로 지우되 현재 벌림은 남긴다. 배포 시 처음에 목표 없이 동작을 제안하는 법도 이때 배운다. [식 15](https://arxiv.org/pdf/2612.51071v1#page=5) · [Tables 5–6](https://arxiv.org/pdf/2612.51071v1#page=16)

실행할 때는 Astra가 네 개의 scale을 보낸다. 값이 작을수록 해당 목표를 정밀하게 추정했다는 뜻이다. 컵을 잡을 위치는 잘 보이지만 얼마나 벌려야 할지 불확실하면 서로 다른 값을 줄 수 있다. 네 값을 받은 작은 네트워크는 sigmoid로 1,024개 채널마다 혼합 비율을 정한다. 한쪽에는 현재 두 그리퍼의 벌림만 담은 embedding이 있고, 다른 쪽에는 목표까지 포함한 embedding이 있다. 목표는 팔마다 상대 위치 3개, 상대 회전 6개, 절대 벌림 1개다. 양팔의 목표에 현재 벌림 두 개를 더해 입력이 22개가 된다. 섞은 결과와 flow time을 adaptive layer normalization으로 두 expert에 모두 전달한다. [Table 4, 부록 C.1](https://arxiv.org/pdf/2612.51071v1#page=15) · [scale 해석](https://arxiv.org/pdf/2612.51071v1#page=27)

### 촉각 입력과 예측 정답은 기준 시점이 다르다

손목 영상은 각각 384 × 384로 맞춰 좌우로 붙인 뒤 RDT2-VQ에 넣는다. 촉각 영상은 현재 영상과 기준 영상 모두 700 × 400에서 352 × 208로 줄인다. 현재 영상에서 **해당 시행의 첫 영상**을 뺀 뒤 차이를 정규화한다. VAE와 공유 CNN을 거치면 각 차이 영상에서 토큰 네 개가 나온다. Action Expert는 시각·언어 특징을 읽은 다음 이 토큰 16개를 읽는다. [부록 A.1](https://arxiv.org/pdf/2612.51071v1#page=11) · [부록 C.1](https://arxiv.org/pdf/2612.51071v1#page=14)

Tactile Expert가 예측하는 값의 기준은 **현재 시점**이다. 규칙 기반 알고리즘으로 손끝마다 촉각 원본 영상에서 힘 세 성분과 토크 세 성분을 구한다. 미래 k번째 시점의 이 벡터에서 지금 벡터를 뺀 값이 정답이다. 손가락이 네 개이므로 미래 24개 시점마다 24개 값이 있다. 0부터 센 Action Expert의 2·4·6·8번째 층에서 두 expert가 attention으로 정보를 주고받는다. 동작과 접촉 예측이 바뀌는 동안 현재 촉각 토큰은 그대로 유지한다. [식 16](https://arxiv.org/pdf/2612.51071v1#page=5) · [식 18](https://arxiv.org/pdf/2612.51071v1#page=15) · [Fig. 2](https://arxiv.org/pdf/2612.51071v1#page=6)

Flow matching은 정규화한 각 시퀀스 x에 독립적인 Gaussian noise ε를 섞어 r x + (1 − r) ε를 만든다. 두 분기는 같은 r을 쓰고 속도 x − ε를 학습한다. 유효한 성분만 남긴 뒤 동작 속도의 평균제곱오차에 접촉 변화에 대한 속도 오차의 절반을 더한 값이 loss다. 추론에서는 잡음에서 시작해 Euler 방식으로 다섯 번 업데이트하면 두 시퀀스가 나온다. 로봇에는 24 × 22 크기의 action만 보낸다. 팔마다 위치 이동량, 회전행렬의 앞 두 열, 벌림, 그리퍼 구동력이 들어 있다. 모든 상대 pose는 구간 시작 때 측정한 같은 tool center point(TCP) pose에 합성해 로봇 베이스 좌표계의 절대 목표로 바꾼다. [식 19](https://arxiv.org/pdf/2612.51071v1#page=16) · [식 17](https://arxiv.org/pdf/2612.51071v1#page=11)

실행 policy는 24개 명령을 모두 실행한 뒤 최신 영상을 읽는다. 먼 목표는 한 번의 도구 호출 안에서도 여러 구간으로 나뉠 수 있다. 다음 턴에는 Astra가 새 피드백과 새 동작 제안을 받는다. 호출 완료 표시는 계획한 구간이 실행됐다는 뜻이다. 실제로 잡았는지는 영상과 측정 상태를 다시 봐야 한다. 프롬프트는 종료를 알리는 도구가 제공된 경우, 필요한 놓기와 후퇴가 끝나고 영상으로 과제 완료를 확인한 뒤 도구를 호출하라고 지시한다. 접촉 예측을 쓰는 시점을 비교하려면 [Exo-UMI가 실행 중 아직 보내지 않은 명령을 고치는 방식](/paper/p/2612.38187/)을 볼 만하다. 이 방식은 예측한 촉각과 새로 읽은 촉각의 차이를 보정에 쓴다. [부록 A.3](https://arxiv.org/pdf/2612.51071v1#page=11) · [종료 조건](https://arxiv.org/pdf/2612.51071v1#page=23) · [도구 호출 규칙](https://arxiv.org/pdf/2612.51071v1#page=26)

## 검증 결과

### 배치가 바뀌자 어느 단계에서 차이가 벌어졌나

저자들은 실물 UR5e 두 대로 자체 설계한 다섯 과제를 평가했다. 시행 중 사람이 개입할 수 없다. In-distribution(ID)은 시연 조건을 따르고, out-of-distribution(OOD)은 과제는 유지하면서 조건을 바꾼다. 앞 단계에 성공해야 다음 단계의 점수를 인정한다. 완료한 단계가 0·1·2·3개일 때 각각 0·0.3·0.6·1.0점을 주고, 성공률에는 세 단계를 모두 끝낸 시행만 포함한다. 전체 평균에서 각 과제의 가중치는 같다. 아래 횟수는 필자가 부록 B.6의 시행 수를 바탕으로 원문의 백분율에서 환산했다. [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7) · [부록 B.6](https://arxiv.org/pdf/2612.51071v1#page=13)

| 과제와 OOD에서 바꾼 조건 | TANDEM ID | TANDEM OOD | Astra 직접 제어 OOD |
| --- | ---: | ---: | ---: |
| 병 세우기, 병의 방향과 물의 양 변경 | 10/10 | 8/10 | 3/5 |
| 컵 옮기기, 위치를 맞바꾸고 흰 덮개 추가 | 10/10 | 8/10 | 1/5 |
| 칩 옮기기, 흰색 목표 접시를 오른쪽으로 이동 | 8/10 | 6/10 | 2/5 |
| 핀셋 조작, 접시 순서를 바꾸고 다른 젤리 추가 | 6/10 | 0/10 | 1/5 |
| 스포이트 조작, 불투명 컵으로 교체 | 6/10 | 7/10 | 1/5 |
| 전체 과제 평균 성공률 | 80% | 58% | 32% |

OOD에서 직접 제어와의 차이는 평균 26%p였고 컵에서는 60%p였다. TANDEM은 10회 모두 컵을 잡았고 8회 끝까지 옮겼다. Astra가 직접 제어하면 5회 중 2회 잡고 1회 끝까지 옮겼다. 촉각 policy만 쓰면 10회 모두 컵을 잡는 단계에서 막혔다. Astra를 쓴 두 조건의 모델과 reasoning effort는 같다. 비교군은 [RoboProbe에서 Astra가 동작 목표를 직접 지정하는 방식](/paper/p/2609.24170/)을 쓴다. TANDEM에서는 Astra가 실행기의 제안을 볼 수 있고 실행기에 새 경로를 요청할 수도 있다. [§5.2](https://arxiv.org/pdf/2612.51071v1#page=7) · [부록 C.4](https://arxiv.org/pdf/2612.51071v1#page=16)

다섯 과제에서 촉각 policy 단독의 평균은 ID 56%, OOD 0%였다. 과제와 조건마다 20회씩 평가한 RDT2는 촉각 없이 각각 39%와 2%, FoAR는 오른손 손끝의 힘과 토크를 써서 67%와 0%였다. 10회씩 평가한 RDP와 FTP-1은 ID에서 각각 20%와 24%, OOD에서는 둘 다 0%였다. 학습 기반 방법끼리는 과제별 시연과 데이터 정제 규칙을 맞췄지만 초기화는 달랐다. 예를 들어 저자들은 FTP-1의 GelSightMini encoder 가중치에서 시작해 Xense 원본 영상 네 개를 입력받도록 적응시켰다. [FTP-1 원 논문의 새 센서 전이 실험](/paper/p/2606.13102/)에서는 새 센서의 입력 encoder를 처음부터 학습했다. [부록 D](https://arxiv.org/pdf/2612.51071v1#page=16) · [비교군 설정](https://arxiv.org/pdf/2612.51071v1#page=17)

### 실시간 촉각을 켜자 어떤 실패가 사라졌나

ID Chip Transfer에서는 파란 접시의 칩을 흰 접시로 옮긴다. 두 손가락 사이에 칩을 잡고, 부러뜨리지 않고 유지한 다음, 목표 접시 위에 온전히 놓아야 한다. Frozen 조건은 손끝마다 촉각 영상을 첫 프레임에 고정해서 입력 차이를 계속 0으로 만든다. 저자들이 보고한 조작은 입력 영상을 바꾼 것이며 접촉 예측 분기를 바꿨다는 설명은 없다. [부록 B.3](https://arxiv.org/pdf/2612.51071v1#page=12) · [Table 3](https://arxiv.org/pdf/2612.51071v1#page=8)

{% assign chip = page.figures[2] %}{% include paper-figure.html figure=chip lang="ko" %}

| ID Chip Transfer, 각 행 10회 | 성공 | 미끄러짐 | 파손 | 기타 |
| --- | ---: | ---: | ---: | ---: |
| MLLM 없이 첫 프레임 고정 | 4 | 3 | 3 | 0 |
| MLLM 없이 실시간 입력 | 7 | 2 | 0 | 1 |
| MLLM 사용, 첫 프레임 고정 | 4 | 2 | 4 | 0 |
| MLLM 사용, 실시간 입력 | 8 | 2 | 0 | 0 |

MLLM을 켠 상태에서 실시간 촉각을 쓰자 파손은 4회에서 0회로 줄었고 미끄러짐은 두 조건 모두 10회 중 2회였다. 집단별로 보면 성공률 40%p 차이는 파손 횟수 차이와 일치한다. MLLM 없이도 실시간 촉각을 쓰자 성공률이 30%p 올랐다. 한편 OOD 배치에서 FoAR는 20회 모두 칩을 온전하게 잡고도 목표 접시에 옮기는 데 한 번도 성공하지 못했다. 목적지가 바뀌면 안정적인 파지만으로는 과제를 해결하기 어렵다. [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.51071v1#page=8)

### 핀셋이 미끄러진 시행도 성공할 수 있다

ID 핀셋 과제의 Propose-and-Select 조건에서는 Astra가 제안된 동작을 받아들이거나 직접 개입해 대체할 수 있다. 10회 중 4회 젤리를 들었고 3회 옮기는 데 성공했다. TANDEM은 10회 중 6회 젤리를 들어 모두 목적지에 놓았다. 최종 성공률이 30%p 높다. 네 가지 noise scale을 모두 0.6으로 고정했을 때는 10회 중 3회 들어 2회 완료했다. 직접 제어를 끄면 10회 중 4회 완료했다. 직접 제어를 정렬과 운반, 실패 후 복귀에 모두 쓰기 때문에 이 비교에는 세 역할의 효과가 섞여 있다. [Table 2](https://arxiv.org/pdf/2612.51071v1#page=8) · [고정 조건](https://arxiv.org/pdf/2612.51071v1#page=15)

TANDEM에서도 10회 중 5회 핀셋이 미끄러졌다. 회복에 성공해도 미끄러짐은 별도로 센다. Figure 13에서는 핀셋이 접시에 남고 그리퍼가 비자 직접 제어로 다시 접근한다. 학습한 policy가 핀셋을 다시 잡고 젤리를 들어 검은 접시에 놓을 때도 핀셋은 계속 쥐고 있다. 반면 접시 위치를 바꾸고 다른 젤리를 추가한 조건에서는 핀셋을 잡은 10회 중 한 번만 젤리를 들어 올렸고, 옮기기까지 마친 경우는 없었다. [부록 E.4](https://arxiv.org/pdf/2612.51071v1#page=17) · [Table 1](https://arxiv.org/pdf/2612.51071v1#page=7)

{% assign retry = page.figures[3] %}{% include paper-figure.html figure=retry lang="ko" %}

## 추가 분석

필자라면 접근 방향이 어긋났을 때 로봇이 움직이기 전에 목표를 수정할 기회를 주고, 마지막으로 그리퍼를 닫는 일은 접촉 과정을 학습한 policy에 맡기겠다.

**한계(필자의 판단).** [첫 프레임에 고정한 실험](https://arxiv.org/pdf/2612.51071v1#page=8)은 칩을 옮길 때 현재 촉각이 주는 이점을 보여준다. 미래의 접촉 변화를 예측하도록 학습한 효과는 아직 분리하기 어렵다.

**확인 제안.** 두 expert와 실시간 입력, 시연, 학습 횟수를 같게 두고 접촉 loss의 가중치만 0과 0.5로 나눠 학습한다. 같은 조건에서 목표를 제시하고 칩의 시작 위치를 맞춰 파손, 미끄러짐, 운반 성공률을 비교할 수 있다.
