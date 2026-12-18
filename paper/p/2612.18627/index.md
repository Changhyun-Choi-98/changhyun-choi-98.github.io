---
layout: paper-brief
nav_exclude: true
section: paper
title: "Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces"
description: "Lento 1.0 completed 33 of 40 Franka trials. What does 0.89 s per action measure, and what changes when a person moves the target during a reach?"
paper_id: arxiv:2612.18627
permalink: /paper/p/2612.18627/
comment_id: paper-2612.18627
date: '2026-12-14'
last_modified_at: 2026-12-18
published_on: '2026-12-11'
language: en
comments: true
authors: ["Yixian Zhang", "Yi Nie", "Zuojun Li", "Huanming Zhang", "Jing Wei", "Zhipeng Hu", "Wenbo Li", "Jiakai Zhou", "Ke Cheng", "Xu Fu", "Zhijun Chen", "Chunyang Zhu", "Xin Xu", "Jiaji Rao", "Xi Luo", "Lei Ke", "Wenhao Tang", "Qiuyi Gu", "Xu Chen", "Rui Ao", "Kangyu Li", "Minhang Huang", "Chao Chen", "Yuzhuo Miao", "Jialin Zhang", "Baodong Wu", "Quanlu Zhang", "Boxun Li", "Wenbo Ding", "Yu Wang", "Feng Gao", "Chao Yu"]
affiliations: ["Tsinghua University", "Striding AI", "Infinigence", "Zhongguancun Academy"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18627v1
aliases: ["Lento", "Lento 1.0", "Minimal-Complete Agent-Robot Interface", "Min ARI", "RUAInfer"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18627v1
  - label: Project
    url: https://lento-1.github.io/
  - label: Model weights
    url: https://huggingface.co/RLinf/Lento-1.0
  - label: RPent
    url: https://github.com/RLinf/RPent
  - label: RUAInfer
    url: https://github.com/RLinf/RUAInfer
  - label: RLark
    url: https://github.com/RLinf/RLark
summary: "Lento learned to write short Python programs in simulation and completed 33 of 40 physical Franka trials, averaging 0.89 s per action after observations reached the server. In a separate test with human disturbances, monitoring shortened mean episode time while success stayed at 8/10."
summary_ko: "시뮬레이션에서 짧은 Python 코드로 로봇을 제어하도록 학습한 Lento는 실물 Franka에서 40회 중 33회 성공했고, 서버가 관측을 받은 뒤 명령을 준비하는 데 평균 0.89초가 걸렸다. 사람이 물체를 옮기는 별도 실험에서는 동작 중 감시를 켜자 평균 수행 시간이 줄었고 성공 횟수는 10회 중 8회로 같았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, contribution.model, contribution.system, artifact.policy, artifact.training-recipe, artifact.toolkit, modelscope.generalist-model, family.vlm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.self-verification, agent.replanning, agent.failure-recovery, goal.generalization, goal.control-responsiveness, goal.inference-acceleration]
featured_tags: [system.rua, agent.failure-recovery, adapt.lora, transfer.sim-to-real, armmodel.franka-research-3]
conditions:
  - label: "Qwen3.8-27B · supervised adaptation on Python cells from LIBERO-130, RoboTwin, RoboCasa and RoboPainter"
    source: "§§4.1–4.2, Eq. 3, Appendix B, Tables 8–9 and 11"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, trainstage.fine-tuning, adapt.lora, learning.supervised-learning, learning.imitation-learning, mechanism.autoregression, objective.next-token-prediction, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, resourcerole.fine-tuning-source, bench.libero, action.policy-code, modality.language, modality.proprioception, annotation.action-label, release.open-weights, repro.hyperparameters]
  - label: "Qwen vision tower · held fixed during robot training"
    source: "§4.2 and Appendix D, Table 11"
    tags: [methodrole.proposed-method, family.vision-encoder, adapt.frozen-backbone, datasource.simulation-data]
  - label: "Frozen MolmoPoint · target pixel and calibrated depth for a world-frame reach"
    source: "§4.1, Appendix C.2, Eq. 5 and Table 10"
    tags: [methodrole.frozen-tool, topic.3d-perception, frame.camera-frame, frame.world-frame, modality.rgb, modality.depth, action.cartesian-pose, modality.language]
  - label: "GPT-6 Astra · interface restrictions on LIBERO-Pro, RoboTwin and RoboCasa"
    source: "§2.1, Fig. 3a and Appendix E.1"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, bench.libero-pro, exposure.zero-shot, evalcoverage.multi-embodiment-evaluation, metric.success-rate, statistics.multiple-seeds]
  - label: "LIBERO-only training · target representation, coding freedom and supervision changes"
    source: "§4.3, Table 4 and Appendices B.1 and D"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, bench.libero, bench.libero-pro, bench.vlabench, probe.controlled-ablation, datasource.simulation-data, statistics.multiple-seeds, metric.success-rate]
  - label: "Lento · held-out LIBERO episodes and zero-shot LIBERO-Pro on Franka Panda"
    source: "Tables 1 and 12, Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, embodiment.fixed-base-arm, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, statistics.multiple-seeds, cameraview.multi-view, metric.success-rate, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Lento · unseen four-camera VLABench and 120 unseen RoboLab tasks"
    source: "Tables 1 and 12, Fig. 7 and Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.vlabench, armcount.single-arm, cameraview.multi-view, protocol.closed-loop-rollout, exposure.zero-shot, unseen.unseen-task, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
  - label: "Lento · randomized dual-arm RoboTwin episodes"
    source: "Tables 1 and 12 and Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.bimanual, exposure.held-out, protocol.closed-loop-rollout, cameraview.multi-view, statistics.multiple-seeds, metric.success-rate]
  - label: "Lento · two arms on the unseen AgiBot G1 in RoboColiseum"
    source: "Tables 1 and 12 and Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.bimanual, evalcoverage.multi-embodiment-evaluation, exposure.zero-shot, unseen.unseen-robot, protocol.closed-loop-rollout, cameraview.multi-view, statistics.multiple-seeds, metric.task-score]
  - label: "Lento · seen and unseen RoboCasa mobile kitchen tasks"
    source: "Tables 1, 10 and 12 and Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.mobile-manipulator, task.mobile-manipulation, armcount.single-arm, modality.language, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
  - label: "Lento · RoboPainter brush trajectories scored by canvas mean IoU"
    source: "Tables 1 and 12 and Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.tool, action.cartesian-pose, task.tool-use, metric.task-score, exposure.held-out, statistics.multiple-seeds]
  - label: "Lento · seven simulated benchmarks scored for task completion after execution errors"
    source: "Table 2, Appendix E.2, Eq. 7 and Table 15"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, probe.error-analysis, metric.recovery-rate]
  - label: "RUAInfer · time between actions on LIBERO-10 using A800, H100 or B300 GPUs"
    source: "§5.1.3, Fig. 12, Appendices F.1.3–F.1.4 and Tables 17–18"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, execution.closed-loop, acceleration.caching, acceleration.quantization, acceleration.speculative-decoding, acceleration.compilation, metric.latency, release.open-code]
  - label: "Franka Research 3 · Lento on four physical tabletop suites, ten episodes per suite"
    source: "§3.4, Table 3, Fig. 9 and Appendix G, Table 19"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.grasping, task.pick-and-place, modality.language, modality.proprioception, cameraview.multi-view, scenario.tabletop, object.clutter, robust.visual-shift, action.policy-code, action.cartesian-pose, action.cartesian-delta, action.gripper-command, frame.world-frame, execution.closed-loop, transfer.sim-to-real, exposure.zero-shot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Franka Research 3 · Base Qwen with Min ARI on the four tabletop suites"
    source: "§3.4, Table 3 and Appendix G.2"
    tags: [methodrole.baseline, modelname.qwen, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, exposure.zero-shot, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.cycle-time]
  - label: "Franka Research 3 · GPT-6 Astra with unconstrained code on the four tabletop suites"
    source: "§3.4, Table 3 and Appendices E.1 and G.2"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, exposure.zero-shot, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.cycle-time]
  - label: "LIBERO-Dynamic · Lento with and without in-motion monitoring during continuous object drift"
    source: "§5.1.1, Table 5 and Fig. 11"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, robust.object-perturbation, probe.controlled-ablation, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, metric.success-rate, metric.cycle-time]
  - label: "LIBERO-Dynamic · PEAR-27B and GPT-6 Astra without the Observer"
    source: "§5.1.1 and Table 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Physical Franka · human disturbances with synchronous feedback alone"
    source: "§5.1.1, Table 6, Appendix F.1.2"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, task.pick-and-place, robust.object-perturbation, robust.recovery-trial, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.cycle-time]
  - label: "Physical Franka · human disturbances with the Observer and mid-motion stops"
    source: "Tables 6 and 16, Appendix F.1.2, Eq. 8 and Appendix G.1"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, role.verifier, armcount.single-arm, task.pick-and-place, robust.object-perturbation, robust.recovery-trial, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input, stage.inference-only]
  - label: "Physical Franka · observation upload after stopping or during arm settling"
    source: "§5.2, Table 7 and Appendix F.2"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, probe.controlled-ablation, metric.latency]
  - label: "Physical ARX X5 and YAM ABC Box · two-arm demonstrations on unseen hardware"
    source: "§3.4, Figs. 10 and 15 and Appendix G"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, cameraview.multi-view, exposure.zero-shot, unseen.unseen-robot, transfer.sim-to-real, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, protocol.qualitative-demo, task.pick-and-place]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
figures:
  - image: /paper/p/2612.18627/images/lento-min-ari.webp
    alt:
      en: "Five Min ARI operations and a Python cell branching on the result of a reach."
      ko: "Min ARI의 기본 동작 다섯 개와 접근 결과에 따라 다음 동작을 고르는 Python cell."
    caption:
      en: "Follow the return arrow on the right. Line 6 checks whether the reach completed before line 7 can change the gripper. Line 9 gives the program a way to move away when the reach fails."
      ko: "오른쪽의 되돌아가는 화살표를 따라가 보자. 6행에서 접근 동작이 끝났는지 확인한 뒤 7행에서 gripper를 제어한다. 접근에 실패하면 9행의 상대 이동으로 물러날 수 있다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.18627v1#page=6
  - image: /paper/p/2612.18627/images/lento-grasp-recovery.webp
    alt:
      en: "A simulated arm reorients to extract a book, and a physical Franka grasps a corn cob on its second approach."
      ko: "시뮬레이션에서 각도를 바꿔 책을 꺼내는 팔과 두 번째 접근에서 옥수수를 집는 실물 Franka."
    caption:
      en: "In the bottom row the gripper rises empty in the second frame. The next approach centers the cob between the fingers. The top row shows a different correction on a tight VLABench shelf."
      ko: "아래 둘째 장면에서 빈 gripper가 올라온다. 다음 접근에서는 두 손가락 사이에 옥수수가 오도록 위치를 옮긴다. 위쪽 VLABench 책장에서는 진입 각도를 바꾼다."
    locator: "Fig. 7 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.18627v1#page=10
  - image: /paper/p/2612.18627/images/lento-ruainfer.webp
    alt:
      en: "RUAInfer shares observations across the policy, Observer and tools and can interrupt an active trajectory."
      ko: "Policy와 Observer, 시각 도구가 카메라 영상을 공유하고 실행 중인 경로를 중단할 수 있는 RUAInfer."
    caption:
      en: "At the cross in panel b the Observer interrupts a motion. The dashed row shows how long the arm would keep moving toward the old goal before replanning. Panel a shows the different histories each role needs."
      ko: "b의 × 지점에서 Observer가 동작을 중단시킨다. 점선은 중단하지 않으면 이전 목표로 계속 움직이고 나서야 다시 계획하는 순서다. a에서는 각 역할이 보관하는 이력을 비교할 수 있다."
    locator: "Fig. 11 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.18627v1#page=17
  - image: /paper/p/2612.18627/images/lento-franka.webp
    alt:
      en: "Physical Franka rollouts in clutter, colored light, on patterned cloth and with a person moving objects."
      ko: "여러 물체, 색 조명, 무늬가 있는 식탁보, 사람의 개입을 각각 보여 주는 실물 Franka 시연."
    caption:
      en: "The bottom row shows a person moving both the cob and the plate. These are selected demonstrations. Appendix G.2 specifies which objects and commands entered the four scored suites in Table 3."
      ko: "맨 아래에서 사람이 옥수수와 접시를 모두 옮긴다. 각 행은 저자가 고른 시연이며 표 3에서 실제로 채점한 물체와 지시의 조합은 부록 G.2에 따로 나온다."
    locator: "Fig. 9 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.18627v1#page=12
---

## At a Glance

- **Problem.** A robot can finish a reach exactly as commanded and still miss a plate that has moved. A long program gives the model fewer chances to see that change, while calling the model for every small correction costs time.
- **Contribution.** Lento 1.0 learns five core operations in simulation and combines them in short Python programs. Its runtime, RUAInfer, can interrupt the program while the arm is moving.
- **Novelty.** The policy names a target, a pointing model locates it, and the controller returns a structured result. Training retains the branches that check those results and recover from failed motions.
- **Evidence.** On four physical Franka suites, Lento completed 33/40 episodes, versus 12/40 for Base Qwen and 39/40 for GPT-6 Astra. Lento averaged 0.89 s from receipt of the full observation on the server to a ready action packet, excluding the first action.
- **Limitation.** In separate trials with human disturbances, switching on the Observer reduced mean episode time from 88.3 to 78.9 s. Both settings succeeded in 8/10 trials.

{% assign interface_figure = page.figures[0] %}
{% include paper-figure.html figure=interface_figure lang="en" %}

## Mechanism

### What a completed reach tells the robot

A Franka arm closes its gripper just off the center of a corn cob. It lifts an empty gripper, comes back down, centers the cob between the fingers and this time carries it to a pink plate. Look at the second frame below. An arm controller could have executed the lift perfectly. The cob is still on the table. This is the difference between completing a command and achieving its intended effect. [Fig. 7](https://arxiv.org/pdf/2612.18627v1#page=10)

{% assign recovery_figure = page.figures[1] %}
{% include paper-figure.html figure=recovery_figure lang="en" %}

On this workstation a seven-axis Franka Research 3 carries a Robotiq parallel gripper with an 85 mm opening. Franky controls a Cartesian trajectory for the point centered at the finger pads. A motion ends when the trajectory finishes, the controller is idle and all joint speeds are at most 0.01 rad/s. The system logs pose error separately. Even a small error at the fingertips says little about whether the cob came along. [Table 19](https://arxiv.org/pdf/2612.18627v1#page=47)

The Agent-Robot Interface (ARI) determines what the model can ask the robot to do and what it learns from each attempt. In the authors’ Minimal-Complete ARI, the Qwen3.8-27B policy receives the instruction, API and earlier code with its execution results. The live input adds the current gripper and arm state, an estimated object map and two 512 × 512 RGB views from a fixed Orbbec Femto and a wrist RealSense D435. FastSAM-x and SigLIP2 supply candidate regions and categories for the map. The policy can use a region as a clue, then request a precise target in the current image. [Eq. 2](https://arxiv.org/pdf/2612.18627v1#page=6) · [Appendix C.3](https://arxiv.org/pdf/2612.18627v1#page=34)

Each decision produces one Python cell. Its calls run sequentially, so a later line can check the preceding result before the model needs another turn. The table illustrates how the five operations could implement the retry seen in the figure. [Table 10 and Eq. 5](https://arxiv.org/pdf/2612.18627v1#page=33)

| Operation | What the robot can do on a second attempt |
| --- | --- |
| `ground` | Locate the middle of the cob in a chosen view while the arm stays still. |
| `move_pose` | Approach a target specified by words, camera and a world-frame offset. |
| `move_delta` | Adjust the current pose by a translation in meters or a rotation in radians about world axes. |
| `set_gripper` | Hold the tool pose and open (−1), close (+1) or maintain the grip (0). |
| `finish` | Report success or a stuck state. In simulation the environment checks a success claim against its own task condition. |

For an absolute reach, frozen MolmoPoint converts the description to a pixel. The runtime checks that the image is current and the pixel has valid aligned depth. It projects that depth along the camera ray, transforms the surface point into world coordinates and adds the requested offset. For the wrist view the camera pose depends on the current arm pose. Missing depth produces a `localization_failed` result before the arm moves. A successful motion returns a different kind of evidence, including the achieved pose and gripper state. [Appendices C.1–C.3](https://arxiv.org/pdf/2612.18627v1#page=33)

The paper gives a concrete branch. After a relative move of 3 cm along x and 3 cm down, the code closes the gripper only on `completed`. Otherwise it backs up 10 cm along z. At the next turn the policy sees the new images and a structured record of each call, or *receipt*. Printing a result only writes an audit log. The policy gets the receipt directly and can keep trying until it verifies completion or exhausts its budget. [§4.1](https://arxiv.org/pdf/2612.18627v1#page=15) · [Prompt](https://arxiv.org/pdf/2612.18627v1#page=35)

### When someone moves the plate during transport

Now take one of the authors’ disturbance tests. The cob starts to the left of a red plate. The operator slides the plate left while the robot is carrying the cob. A check after releasing it would come too late to prevent a drop at the old destination. The following sequence reconstructs the protocol. The paper reports outcomes for the group without individual traces for the two leftward shifts. [Appendix F.1.2](https://arxiv.org/pdf/2612.18627v1#page=43)

RUAInfer shares the policy weights with an Observer. The policy caches earlier code and receipts and replaces the images on each turn. The Observer compares views taken before the movement with live views, using the intended gripper command and finger gap for context. It skips nearly unchanged frames. For a visual problem that the controller has yet to report, two consecutive positive checks trigger an interrupt. [§5.1.2](https://arxiv.org/pdf/2612.18627v1#page=19) · [Interrupt logic](https://arxiv.org/pdf/2612.18627v1#page=42) · [Eq. 8](https://arxiv.org/pdf/2612.18627v1#page=44)

Stopping the arm alone would leave the next line of code free to open the gripper over the old location. Terminating the Python worker alone would let a motion already sent to the controller continue. RUAInfer stops both, cancels any obsolete generation and returns an interrupted receipt. On the next turn the policy can locate the plate again in the new images and change its destination before releasing the cob. The trial succeeds if the cob ends up inside the plate. [Appendix F.1.2 and Table 16](https://arxiv.org/pdf/2612.18627v1#page=43)

{% assign runtime_figure = page.figures[2] %}
{% include paper-figure.html figure=runtime_figure lang="en" %}

### How the policy learns to check its work

The authors collected simulated trajectories with models including GPT-6 Astra and Claude Opus 5.5, audited execution and removed prose reasoning while keeping failed steps and the branches that recovered from them. LIBERO-130, RoboTwin and RoboCasa supplied 5,815 episodes that ultimately passed their simulators’ success tests. RoboPainter added 769 brush trajectories evaluated by overlap with reference strokes. Of 6,584 episodes and 108,251 cells, 6,253 episodes with 102,865 cells went into training and the rest into validation. No physical demonstrations or reinforcement learning entered this stage. [Appendix B](https://arxiv.org/pdf/2612.18627v1#page=29) · [Table 9](https://arxiv.org/pdf/2612.18627v1#page=31)

Supervised fine-tuning (SFT) increases the probability of the next code token given the current context and earlier tokens in the cell. The loss averages negative log likelihood over the current cell, masking the prompt, images, state and history. A conditional test and its recovery command therefore receive direct supervision. The vision encoder stays fixed. For five epochs the optimizer updates rank-64 LoRA adapters on the language model’s query, key, value and output projections. The authors merge the adapters into the model for deployment. [Eq. 3](https://arxiv.org/pdf/2612.18627v1#page=15) · [Table 11](https://arxiv.org/pdf/2612.18627v1#page=36)

## Evidence

### How much freedom should the code have?

With too few operations, even a capable model struggles. Across LIBERO-Pro, RoboTwin and RoboCasa, the authors weight the three suites by 45%, 27.5% and 27.5%. GPT-6 Astra scores 63.5% with unconstrained code and 61.3% with Min ARI. Keeping the ability to locate an object but removing the command that reaches it drops the score to 41.2%. Issuing one open-loop program scores 18.1%. [Fig. 3](https://arxiv.org/pdf/2612.18627v1#page=5)

The other side of the tradeoff appears when learning from finite data. Table 4 uses **LIBERO-only SFT** and takes a simple average across LIBERO, LIBERO-Pro, RoboLab and VLABench over three seeds. For the coding comparison, Qwen keeps the same backbone, LoRA settings, frozen pointing model and disabled reasoning mode. The change is how the training trajectories express the motion. [Table 4](https://arxiv.org/pdf/2612.18627v1#page=16) · [Appendix D](https://arxiv.org/pdf/2612.18627v1#page=35)

| Simulation comparison | Four-suite mean success | VLABench alone |
| --- | --- | --- |
| Qwen SFT, unconstrained code → Min ARI | 24.45% → 51.00% | 22.50% → 16.00% |
| Direct pixel prediction → semantic query with MolmoPoint | 29.46% → 51.00% | 16.00% → 16.00% |
| Compiled demonstrations → closed-loop trajectories | 14.08% → 51.00% | 2.50% → 16.00% |

The 51.00% in all three comparisons comes from the same model. The gains cannot be added. The authors argue that fewer ways to express the same action help a small training set go further. The four-camera VLABench exception matters. The interface restriction costs 6.5 percentage points there. With the full four-source corpus, Lento reaches 65.50% on VLABench, a separate result that also changes the training data. [Table 1](https://arxiv.org/pdf/2612.18627v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.18627v1#page=38)

Even the compiled demonstrations contain controller errors. What differs is how the program uses them. Across the audited LIBERO collections, zero of 88,984 compiled cells contain an explicit conditional branch, versus 4,564 of 20,632 curated cells. The median cell also shrinks from 120 to 54 tokens and the mix of operations changes. This comparison supports the full trajectory recipe while leaving the contribution of branching alone unresolved. [Appendix B.1](https://arxiv.org/pdf/2612.18627v1#page=31)

### What the 0.89 seconds cover

On the physical Franka the authors matched initial conditions and cameras across models. Each suite has ten trials. The robot picks each of five objects twice, picks a purple gum container under five lighting colors, picks a green bowl on three table surfaces, or distinguishes two identical red blocks by their neighbors and places the requested block at one of five locations. On the last test SFT raised success from 1/10 to 8/10. Across all 40 trials, Lento gained 52.5 percentage points over Base Qwen and trailed Astra by 15 points. [Table 3](https://arxiv.org/pdf/2612.18627v1#page=12) · [Appendix G.2](https://arxiv.org/pdf/2612.18627v1#page=47)

| Physical Franka | Objects / light / surface / instruction (10 each) | Total | Mean per action | Mean per episode |
| --- | --- | --- | --- | --- |
| Base Qwen, Min ARI | 7 / 2 / 2 / 1 | 12/40 (30.0%) | 2.53 s | 83.4 s |
| Lento, Min ARI | 10 / 7 / 8 / 8 | 33/40 (82.5%) | 0.89 s | 70.8 s |
| GPT-6 Astra, unconstrained | 10 / 10 / 10 / 9 | 39/40 (97.5%) | 11.10 s | 165.9 s |

The per-action clock skips each episode’s first action. For Qwen and Lento on eight H100s it starts when the cloud has the complete observation and stops when the action packet is ready. For Astra the authors subtract the measured mean image upload of 1.143 s and retain the model round trip. Episode time includes planning, perception and arm motion through termination, including failed trials. Lento’s 12.5-fold advantage over Astra per action shrinks to about 2.3-fold per episode. Astra also finishes more trials and takes fewer retries. The bimanual ARX X5 and YAM demonstrations are separate from the 40 trials per model. [Timing protocol](https://arxiv.org/pdf/2612.18627v1#page=48) · [Fig. 10 and §3.4](https://arxiv.org/pdf/2612.18627v1#page=13)

RUAInfer also starts sending camera images while the arm settles. The cloud can prepare visual features in parallel and wait for just the final robot pose. On the physical Franka this reduces the wait **before policy inference begins** from 1,380 to 97 ms. The authors also report 0.57 s for LIBERO-10 simulation on one B300. That is the median gap between the end of one action and the start of the next. [Fig. 12 and Table 7](https://arxiv.org/pdf/2612.18627v1#page=20)

{% assign trials_figure = page.figures[3] %}
{% include paper-figure.html figure=trials_figure lang="en" %}

### Does interrupting a motion rescue more trials?

In ordinary turn-based simulation, physics pauses during inference. LIBERO-Dynamic keeps objects moving at 3 cm/s across 40 tasks. A two-second decision lets a target drift 6 cm. A human moving the plate once creates a different problem. In that physical test each configuration gets two trials of each intervention. The operator moves the cob forward or backward during approach, shifts the plate left or backward during transport, or removes the cob after placement. [Appendix E.1](https://arxiv.org/pdf/2612.18627v1#page=36) · [Appendix F.1.2](https://arxiv.org/pdf/2612.18627v1#page=43)

| Lento with RUAInfer, Observer off → on | Task success | Timing measure | Episode time |
| --- | --- | --- | --- |
| Simulation · LIBERO-Dynamic, one B300 · [Table 5](https://arxiv.org/pdf/2612.18627v1#page=18) | 44.2 ± 2.9% → 49.2 ± 5.8% | Cumulative LLM time per episode 23.5 → 22.6 s | 207.6 → 194.9 s |
| Physical Franka · five human interventions · [Table 6](https://arxiv.org/pdf/2612.18627v1#page=18) | 8/10 → 8/10 | Median per action including transport 2.03 → 1.74 s | Mean 88.3 → 78.9 s |

The 5.0 percentage point gain in simulation varies by task. The Goal subset rises from 50.0% to 63.3%, while Long stays at 33.3%. The [PEAR baseline trains on terminal rewards for reasoning and motion](/paper/p/2611.18562/). Its 36.7% and 249.8 s of cumulative model time in Table 5 describe another policy. Comparing Lento to itself isolates the monitoring change more closely. [§5.1.1](https://arxiv.org/pdf/2612.18627v1#page=18)

The physical medians include robot–cloud transport over 130 actions without monitoring and 110 with it, after excluding each trial’s first action. Subtracting 0.89 s from 1.74 s would mix tasks, timing boundaries and summary statistics. The arm traveled less per episode, from 1.609 to 1.438 m. Yet median episode duration edged up from 72.66 to 73.49 s even as the mean fell. The improvement in the mean alone tells us little about a typical trial. [Physical telemetry](https://arxiv.org/pdf/2612.18627v1#page=43)

## Further Analysis

The useful design choice is to let the code handle reported failures and reserve visual interruption for changes the controller cannot see.

**Limitation (authors).** The five operations target kinematic control with parallel jaws and a stable network link. Force-sensitive assembly and multifingered manipulation may require richer feedback. [§6](https://arxiv.org/pdf/2612.18627v1#page=20)

**Proposed check.** Repeat the same timed plate shifts with monitoring on and off, interleave stationary trials, and report unnecessary stops alongside the distribution of time from a real shift to a corrected reach. That would reveal when early interruption saves time and what it costs on an undisturbed path.

### Related Papers

- [How Fast-RUA shortens the time to a robot tool call](/paper/p/2612.06021/)
- [What SPAR-9B includes in its JSON action latency](/paper/p/2612.22941/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 팔이 명령대로 정확히 움직여도 그사이 접시가 옮겨지면 물체를 엉뚱한 곳에 내려놓을 수 있다. 한 번에 긴 프로그램을 실행하면 변화를 확인할 기회가 줄고, 작은 보정마다 모델을 호출하면 시간이 든다.
- **기여.** Lento 1.0은 시뮬레이션에서 기본 동작 다섯 개를 짧은 Python 코드로 조합하는 법을 배운다. 실행 시스템 RUAInfer는 팔이 움직이는 도중에도 코드를 중단할 수 있다.
- **핵심 설계.** Policy가 원하는 대상을 말로 지목하면 pointing model이 영상에서 위치를 찾고, 제어기는 동작을 실행한 결과를 정해진 형식으로 돌려준다. 학습 데이터에는 결과를 확인하고 실패에 대응하는 조건문까지 남긴다.
- **검증.** 실물 Franka의 네 실험에서 Lento는 33/40회, Base Qwen은 12/40회, GPT-6 Astra는 39/40회 성공했다. 각 시행의 첫 동작을 제외하면 Lento가 서버에서 관측을 모두 받은 뒤 명령을 준비하는 데 평균 0.89초가 걸렸다.
- **한계.** 사람이 물체를 옮기는 별도 실험에서 Observer를 켜자 평균 수행 시간이 88.3초에서 78.9초로 줄었다. 성공 횟수는 두 조건 모두 10회 중 8회였다.

{% assign interface_figure = page.figures[0] %}
{% include paper-figure.html figure=interface_figure lang="ko" %}

## 작동 원리

### 팔이 명령대로 움직였다면 옥수수도 따라 올라왔을까

Franka가 옥수수 한쪽에 치우친 채 gripper를 닫는다. 빈손으로 올라왔다가 다시 내려가 이번에는 두 손가락 사이로 옥수수의 가운데를 잡고 분홍색 접시까지 옮긴다. 아래 그림의 둘째 장면에 주목해 보자. 제어기가 들어 올리라는 명령을 완벽하게 수행했더라도 옥수수는 여전히 탁자 위에 있다. 한 동작을 끝냈는지와 그 동작으로 목적을 달성했는지를 구분해야 하는 이유다. [그림 7](https://arxiv.org/pdf/2612.18627v1#page=10)

{% assign recovery_figure = page.figures[1] %}
{% include paper-figure.html figure=recovery_figure lang="ko" %}

실험에 쓴 7축 Franka Research 3에는 최대 85 mm까지 벌어지는 Robotiq 평행 gripper가 달려 있다. Franky가 양쪽 손가락 패드 사이의 중심점을 기준으로 Cartesian 경로를 실행한다. 정해진 경로를 다 지나고 제어기가 대기 상태에 들어가며 모든 관절의 속도가 0.01 rad/s 이하로 떨어져야 한 동작이 끝난다. 최종 pose 오차는 별도로 기록한다. 손끝의 위치 오차가 작다는 사실만으로는 옥수수까지 따라 올라왔는지 판단하기 어렵다. [표 19](https://arxiv.org/pdf/2612.18627v1#page=47)

모델이 로봇에 어떤 명령을 내릴 수 있고 그 결과로 무엇을 돌려받는지 정하는 규약이 Agent-Robot Interface(ARI)다. 저자가 제안한 Minimal-Complete ARI에서는 Qwen3.8-27B policy가 작업 지시, API 명세, 이전에 실행한 코드와 결과를 읽는다. 여기에 현재 팔과 gripper 상태, 물체의 대략적인 위치를 나타낸 지도, 고정식 Orbbec Femto와 손목의 RealSense D435에서 얻은 512 × 512 RGB 영상 두 장을 붙인다. FastSAM-x와 SigLIP2가 지도에 넣을 영역과 물체 종류를 추정한다. Policy는 이 지도를 단서로 삼아 지금 보이는 영상에서 원하는 부분의 위치를 다시 요청할 수 있다. [식 2](https://arxiv.org/pdf/2612.18627v1#page=6) · [부록 C.3](https://arxiv.org/pdf/2612.18627v1#page=34)

모델이 한 번 판단할 때마다 실행 가능한 Python 코드 한 묶음인 cell 하나를 출력한다. 각 함수가 순서대로 실행되므로 같은 cell 안에서도 앞선 호출의 결과를 보고 다음 줄을 실행할 수 있다. 아래 표는 원문 영상에 보이는 재시도 과정을 API 명세에 따라 어떤 호출로 구성할 수 있는지 풀어 쓴 예다. [표 10과 식 5](https://arxiv.org/pdf/2612.18627v1#page=33)

| 기본 동작 | 옥수수를 다시 잡을 때 할 수 있는 일 |
| --- | --- |
| `ground` | 팔을 움직이지 않고 선택한 카메라 영상에서 옥수수의 가운데를 찾는다. |
| `move_pose` | 말로 지목한 대상과 카메라, world frame 기준 offset을 주고 원하는 위치로 접근한다. |
| `move_delta` | 현재 pose에서 이동할 거리(m)나 world frame의 축을 기준으로 회전할 각도(rad)를 지정한다. |
| `set_gripper` | 손끝의 기준점을 유지한 채 gripper를 열거나(−1), 닫거나(+1), 현재 잡는 상태를 유지한다(0). |
| `finish` | 성공했거나 더 진행하기 어렵다고 보고한다. 시뮬레이션에서는 환경이 자체 성공 조건으로 모델의 성공 판정을 확인한다. |

목표 위치를 지정해 접근할 때는 가중치를 고정한 MolmoPoint가 설명에 맞는 픽셀을 찾는다. 실행기는 지금 받은 영상이 맞는지, 해당 픽셀에 유효한 depth가 있는지 확인한다. 카메라 내부 파라미터로 구한 광선 위에 depth를 적용해 물체 표면의 한 점을 구하고, world frame으로 변환한 뒤 요청한 offset을 더한다. 손목 카메라는 팔의 현재 pose에 따라 카메라 위치와 방향도 달라진다. Depth를 얻지 못하면 팔을 움직이기 전에 `localization_failed`가 돌아온다. 움직였다면 실제 도달한 pose와 gripper 상태까지 확인할 수 있다. [부록 C.1–C.3](https://arxiv.org/pdf/2612.18627v1#page=33)

원문에는 조건문 한 개가 동작 순서를 어떻게 바꾸는지 보여 주는 예가 있다. x축으로 3 cm, 아래로 3 cm 이동한 뒤 `completed`를 받았을 때만 gripper를 닫는다. 그렇지 않으면 z축으로 10 cm 물러난다. 다음 턴에 policy는 새 영상과 함께 각 호출이 어떻게 끝났는지를 담은 기록인 *receipt*를 읽는다. 코드에서 결과를 출력하면 그 내용은 실행을 점검하기 위한 로그에만 남는다. Policy에는 실행기가 receipt를 직접 전달하므로 작업이 끝났는지 확인하거나 허용된 횟수를 다 쓸 때까지 다시 시도할 수 있다. [§4.1](https://arxiv.org/pdf/2612.18627v1#page=15) · [실제 prompt](https://arxiv.org/pdf/2612.18627v1#page=35)

### 옥수수를 운반하는 동안 사람이 접시를 옮기면

이번에는 저자들이 사람의 개입을 시험한 조건 중 하나를 따라가 보자. 처음에 옥수수는 빨간 접시 왼쪽에 있다. 로봇이 옥수수를 집어 옮기던 중 사람이 접시를 왼쪽으로 민다. 옥수수를 내려놓고 나서 결과를 확인하면 이미 원래 접시가 있던 자리에 떨어뜨린 뒤다. 아래는 이때 실행기가 어떻게 대응하는지 실험 절차를 토대로 재구성한 것이다. 논문은 여러 조건을 합친 결과를 제시했으며, 왼쪽으로 민 두 시행의 개별 실행 기록은 싣지 않았다. [부록 F.1.2](https://arxiv.org/pdf/2612.18627v1#page=43)

RUAInfer에서 동작을 계획하는 policy와 동작 중 변화를 감시하는 Observer는 같은 모델 가중치를 쓴다. Policy는 과거 코드와 receipt를 캐시에 남기고 매 턴 영상을 교체한다. Observer는 동작 직전과 현재의 카메라 영상을 비교하고, gripper에 내린 명령과 손가락 사이 간격을 참고한다. 화면에 변화가 거의 없으면 모델 호출을 건너뛴다. 제어기가 아직 오류로 보고하지 않은 문제가 영상에서 두 번 연속 확인되면 동작을 중단시킨다. [§5.1.2](https://arxiv.org/pdf/2612.18627v1#page=19) · [중단 조건](https://arxiv.org/pdf/2612.18627v1#page=42) · [식 8](https://arxiv.org/pdf/2612.18627v1#page=44)

팔만 멈추면 코드의 다음 줄이 실행되면서 원래 접시가 있던 자리에서 gripper를 열 수 있다. Python 실행 프로세스만 끝내면 제어기가 이미 전달받은 동작을 계속한다. 그래서 RUAInfer는 둘을 함께 멈추고, 이전 관측을 바탕으로 생성 중이던 명령도 취소한 뒤 중단 사실을 receipt에 담아 돌려준다. 다음 턴에 policy는 새 영상에서 접시 위치를 다시 찾아 목적지를 바꾼 뒤 옥수수를 내려놓을 수 있다. 마지막에 옥수수가 접시 안에 있어야 성공이다. [부록 F.1.2와 표 16](https://arxiv.org/pdf/2612.18627v1#page=43)

{% assign runtime_figure = page.figures[2] %}
{% include paper-figure.html figure=runtime_figure lang="ko" %}

### 실행 결과를 확인하는 법은 어떻게 학습했나

저자들은 GPT-6 Astra와 Claude Opus 5.5 등을 시뮬레이션에서 실행해 데이터를 모았다. 실행 결과를 점검하고 문장으로 풀어 쓴 추론은 제거하되, 중간에 실패한 동작과 다시 성공으로 이끈 조건문은 보존했다. LIBERO-130, RoboTwin, RoboCasa에서는 최종적으로 시뮬레이터의 성공 조건을 만족한 5,815개 episode를 모았다. RoboPainter에서는 기준 획과 실제 그림의 겹침 정도로 평가하는 붓 경로 769개를 더했다. 총 6,584개 episode와 108,251개 cell 중 학습에는 6,253개 episode와 102,865개 cell을 쓰고 나머지는 검증에 썼다. 이 단계에서 실물 시연이나 강화학습은 사용하지 않았다. [부록 B](https://arxiv.org/pdf/2612.18627v1#page=29) · [표 9](https://arxiv.org/pdf/2612.18627v1#page=31)

지도 미세조정(SFT)은 현재 관측과 같은 cell 안에서 앞서 나온 코드가 주어졌을 때 다음 코드 token을 맞힐 확률을 높인다. Prompt, 영상, 상태, 과거 이력은 loss 계산에서 제외하고 이번 cell의 token별 음의 로그우도를 평균한다. 이 때문에 조건을 검사하는 코드와 실패했을 때 물러나는 코드가 모두 직접적인 학습 대상이다. Vision encoder는 고정하고 언어 모델 attention의 query, key, value, output projection에 붙인 rank 64 LoRA만 5 epoch 동안 갱신한다. 배포할 때는 학습한 LoRA를 모델 가중치에 합친다. [식 3](https://arxiv.org/pdf/2612.18627v1#page=15) · [표 11](https://arxiv.org/pdf/2612.18627v1#page=36)

## 검증 결과

### 코드를 작성할 때 얼마만큼의 자유가 필요할까

쓸 수 있는 명령이 너무 적으면 성능이 좋은 모델도 어려움을 겪는다. 저자들은 LIBERO-Pro, RoboTwin, RoboCasa 세 환경에 각각 45%, 27.5%, 27.5%의 가중치를 줬다. GPT-6 Astra가 자유롭게 코드를 쓸 때의 가중 평균 성공률은 63.5%, Min ARI를 쓸 때는 61.3%다. 물체의 위치를 찾는 기능을 남겨 두고 그 위치로 바로 접근하는 명령만 빼도 41.2%로 떨어진다. 첫 턴에 프로그램을 한 번만 제출하고 이후 결과는 받지 않는 조건에서는 18.1%였다. [그림 3](https://arxiv.org/pdf/2612.18627v1#page=5)

데이터가 한정된 상태에서 코드를 학습할 때는 자유도가 높아도 문제가 생긴다. 표 4에서는 **LIBERO 데이터로만 SFT**를 진행하고 seed 세 개로 평가했다. 이번 평균은 LIBERO, LIBERO-Pro, RoboLab, VLABench 네 환경의 성공률을 같은 비중으로 계산한 값이다. 코드 형식을 비교할 때는 Qwen backbone과 LoRA 설정을 맞추고 똑같이 가중치를 고정한 MolmoPoint를 쓰며 두 조건 모두 명시적 추론을 껐다. 바꾼 것은 학습 데이터에서 같은 동작을 코드로 표현하는 방식이다. [표 4](https://arxiv.org/pdf/2612.18627v1#page=16) · [부록 D](https://arxiv.org/pdf/2612.18627v1#page=35)

| 시뮬레이션 비교 조건 | 네 환경 평균 성공률 | VLABench만 비교 |
| --- | --- | --- |
| Qwen SFT에서 자유 코드 → Min ARI | 24.45% → 51.00% | 22.50% → 16.00% |
| 픽셀 직접 예측 → 말로 지목한 위치를 MolmoPoint로 탐색 | 29.46% → 51.00% | 16.00% → 16.00% |
| 기존 시연을 변환한 코드 → 실행 결과에 따라 분기하는 궤적 | 14.08% → 51.00% | 2.50% → 16.00% |

세 비교에서 공통으로 등장하는 평균 51.00%는 같은 모델의 결과다. 세 개선 폭을 합산할 수 없는 이유다. 저자들은 같은 동작을 표현하는 방식이 적을수록 소량의 데이터로도 학습하기 쉽다고 해석한다. 다만 카메라가 네 대인 VLABench에서는 코드 형식을 제한했을 때 오히려 6.5%p 하락했다. 네 출처의 학습 데이터를 모두 사용한 Lento의 VLABench 성공률은 65.50%다. 이때는 학습에 쓴 데이터도 함께 바뀐다. [표 1](https://arxiv.org/pdf/2612.18627v1#page=8) · [표 12](https://arxiv.org/pdf/2612.18627v1#page=38)

기존 시연을 변환한 코드에도 실행 중 제어기 오류는 기록돼 있다. 차이는 프로그램이 그 오류를 어떻게 활용하는지에 있다. 저자들이 비교에 쓴 두 LIBERO 데이터셋을 조사한 결과 기존 시연에서 변환한 88,984개 cell 중 명시적인 조건문이 들어간 것은 0개였다. 직접 수집한 20,632개 cell 중에는 4,564개에 조건문이 있다. 두 자료에서 cell당 token 수 중앙값도 120개에서 54개로 줄고, 기본 동작별 사용 비율도 달라졌다. 따라서 세 번째 비교에서 확인한 것은 데이터 수집과 가공 방식을 함께 바꿨을 때의 효과다. 조건문만 추가했을 때의 기여도는 따로 알기 어렵다. [부록 B.1](https://arxiv.org/pdf/2612.18627v1#page=31)

### 0.89초는 어디서부터 어디까지 잰 시간인가

실물 Franka에서는 세 모델의 초기 조건과 카메라 위치를 맞췄다. 네 실험을 각각 열 번씩 진행했다. 첫 실험은 물체 다섯 개를 두 번씩 골라 집는다. 둘째는 다섯 가지 색 조명 아래에서 보라색 껌 통을, 셋째는 표면이 다른 세 종류의 탁자 환경에서 초록색 그릇을 집는다. 마지막은 똑같이 생긴 빨간 블록 둘 중 주변 물체를 기준으로 하나를 골라 다섯 위치 중 지시받은 곳에 놓는다. 마지막 실험에서 SFT 전후 성공 횟수는 10회 중 1회에서 8회로 늘었다. 40회 전체로 보면 Lento의 성공률은 Base Qwen보다 52.5%p 높고 Astra보다 15%p 낮다. [표 3](https://arxiv.org/pdf/2612.18627v1#page=12) · [부록 G.2](https://arxiv.org/pdf/2612.18627v1#page=47)

| 실물 Franka | 물체 / 조명 / 표면 / 지시 (각 10회) | 전체 | 동작당 평균 | Episode당 평균 |
| --- | --- | --- | --- | --- |
| Base Qwen, Min ARI | 7 / 2 / 2 / 1 | 12/40 (30.0%) | 2.53초 | 83.4초 |
| Lento, Min ARI | 10 / 7 / 8 / 8 | 33/40 (82.5%) | 0.89초 | 70.8초 |
| GPT-6 Astra, 자유 코드 | 10 / 10 / 10 / 9 | 39/40 (97.5%) | 11.10초 | 165.9초 |

동작당 시간에서는 각 episode의 첫 동작을 뺐다. H100 여덟 장에서 실행한 Qwen과 Lento는 클라우드가 관측을 모두 받았을 때부터 명령 패킷을 준비할 때까지 잰다. Astra는 측정한 평균 이미지 업로드 시간 1.143초를 차감하고 모델 호출의 왕복 시간은 포함한다. Episode당 시간에는 실패한 시행까지 포함해 처음 관측한 뒤 종료할 때까지 계획, 지각, 팔 이동에 걸린 시간을 모두 넣는다. Lento가 Astra보다 동작 하나를 준비할 때는 약 12.5배 빠르지만 전체 시행 시간의 차이는 약 2.3배로 좁혀진다. 저자들은 Astra가 동작을 다시 시도하는 횟수가 적다는 점을 한 이유로 든다. 양팔 ARX X5와 YAM 시연은 이 40회에 포함되지 않는다. [측정 절차](https://arxiv.org/pdf/2612.18627v1#page=48) · [그림 10과 §3.4](https://arxiv.org/pdf/2612.18627v1#page=13)

RUAInfer는 팔이 감속해 멈추는 동안 미리 카메라 영상을 보낸다. 클라우드는 영상 특징을 미리 계산해 두고 팔이 멈추면 최종 pose만 받는다. 실물 Franka에서 이렇게 줄인 것은 **policy가 추론을 시작하기 전 대기 시간**으로, 1,380 ms에서 97 ms로 짧아졌다. 원문에 함께 나오는 0.57초는 B300 한 장에서 돌린 LIBERO-10 시뮬레이션에서 한 동작을 마치고 다음 동작을 시작할 때까지 걸린 시간의 중앙값이다. [그림 12와 표 7](https://arxiv.org/pdf/2612.18627v1#page=20)

{% assign trials_figure = page.figures[3] %}
{% include paper-figure.html figure=trials_figure lang="ko" %}

### 움직이던 팔을 멈추면 더 자주 성공할까

일반적인 턴 단위 시뮬레이션에서는 모델이 추론하는 동안 물리 계산을 멈춘다. 반면 LIBERO-Dynamic의 40개 과제에서는 물체가 계속 초당 3 cm씩 움직인다. 모델이 판단하는 데 2초가 걸리면 이미 목표가 6 cm 밀려난다. 사람이 한 번 접시를 옮기는 실물 실험과는 상황이 다르다. 실물에서는 Observer를 끈 조건과 켠 조건에서 각각 다섯 가지 개입을 두 번씩 시험했다. 로봇이 접근할 때 옥수수를 앞이나 뒤로 밀고, 옮기는 도중에는 접시를 왼쪽이나 뒤로 밀었다. 마지막 유형은 이미 내려놓은 옥수수를 꺼내 접시 왼쪽으로 되돌리는 것이다. [부록 E.1](https://arxiv.org/pdf/2612.18627v1#page=36) · [부록 F.1.2](https://arxiv.org/pdf/2612.18627v1#page=43)

| Lento와 RUAInfer, Observer 끔 → 켬 | 성공률 | 측정한 시간 | Episode 시간 |
| --- | --- | --- | --- |
| 시뮬레이션 · LIBERO-Dynamic, B300 한 장 · [표 5](https://arxiv.org/pdf/2612.18627v1#page=18) | 44.2 ± 2.9% → 49.2 ± 5.8% | Episode당 누적 LLM 시간 23.5 → 22.6초 | 207.6 → 194.9초 |
| 실물 Franka · 사람이 다섯 방식으로 개입 · [표 6](https://arxiv.org/pdf/2612.18627v1#page=18) | 8/10 → 8/10 | 전송을 포함한 동작당 중앙값 2.03 → 1.74초 | 평균 88.3 → 78.9초 |

시뮬레이션에서 전체 성공률은 5.0%p 올랐지만 과제별 양상은 달랐다. Goal 과제군은 50.0%에서 63.3%로 올랐고 Long은 33.3%로 같았다. 비교군인 [PEAR는 마지막에 받은 보상으로 추론과 동작을 학습한다](/paper/p/2611.18562/). 표 5에서 PEAR의 성공률 36.7%와 누적 모델 시간 249.8초는 policy까지 달라진 조건의 결과다. 감시 기능 자체의 효과를 보려면 같은 Lento에서 기능을 켜고 끈 두 행을 비교하는 편이 적절하다. [§5.1.1](https://arxiv.org/pdf/2612.18627v1#page=18)

실물에서 동작당 중앙값을 계산할 때는 매 시행의 첫 동작을 제외하고 감시를 끈 조건에서 130개, 켠 조건에서 110개 동작을 집계했으며 로봇과 클라우드 사이의 전송 시간도 포함했다. 1.74초에서 0.89초를 빼면 과제와 측정 구간, 대표 통계량이 모두 다른 값을 섞게 된다. 시행당 손끝 기준점의 이동 거리는 1.609 m에서 1.438 m로 줄었다. 평균 수행 시간은 줄었는데 중앙값은 오히려 72.66초에서 73.49초로 조금 늘었다. 평균만으로는 보통의 시행에서 체감할 차이를 알기 어렵다. [실물 동작 기록](https://arxiv.org/pdf/2612.18627v1#page=43)

## 추가 분석

제어기가 보고한 오류는 코드에서 처리하고, 제어기가 알아채기 어려운 변화가 영상에 잡히면 Observer가 동작을 중단시키는 역할 분담을 다른 로봇에도 적용해 볼 만하다.

**한계(저자).** 다섯 동작은 통신이 안정적인 환경에서 평행 gripper의 위치와 자세를 제어하도록 구성했다. 힘을 조절해야 하는 조립이나 여러 손가락을 쓰는 조작에는 더 다양한 피드백이 필요할 수 있다. [§6](https://arxiv.org/pdf/2612.18627v1#page=20)

**확인 제안.** Observer를 켜고 끈 상태에서 같은 시점에 접시를 옮기는 시행과 그대로 두는 시행을 섞고, 불필요한 중단 횟수와 접시가 움직인 순간부터 경로를 수정해 접근할 때까지의 시간 분포를 함께 기록해 보자. 그러면 일찍 멈춰 시간을 아끼는 조건과 방해가 없을 때 드는 비용을 함께 판단할 수 있다.

### 관련 논문

- [Fast-RUA가 로봇 도구를 호출하는 데 걸리는 시간을 줄이는 방법](/paper/p/2612.06021/)
- [SPAR-9B가 JSON 명령을 내릴 때 측정한 지연의 범위](/paper/p/2612.22941/)
