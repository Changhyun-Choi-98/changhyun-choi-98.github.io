---
layout: paper-brief
nav_exclude: true
section: paper
title: "ForceSteer: Force-Guided Noise and Compliance Steering for Real-World VLA Reinforcement Learning"
description: "ForceSteer raised USB insertion success from 12/30 to 30/30 with a frozen VLA. Why did peak force rise on insertion but fall on assembly?"
paper_id: arxiv:2612.37085
permalink: /paper/p/2612.37085/
comment_id: paper-2612.37085
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Yuxuan Xiao", "Changtong Chen", "Yao Li", "Shuai Shao", "Weikai Shi", "Zhimeng Zhao", "Meng Wang", "Ruoyu Pang", "Jianmin Ji", "Yanyong Zhang"]
affiliations: ["University of Science and Technology of China", "Southern Illinois University-Edwardsville", "Suzhou Institute for Advanced Research, University of Science and Technology of China", "Tianyi Transportation Technology Co., Ltd."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37085v1
aliases: ["ForceSteer", "ForceVLA", "TA-VLA", "Force-guided noise steering", "Adaptive compliance control"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37085v1
summary: "ForceSteer uses wrist force and torque history to choose the starting noise of a frozen VLA and adjust how the arm yields during motion. On USB insertion it raised success from 12/30 to 30/30 while the average peak force rose from 18.6 to 20.1 N."
summary_ko: "ForceSteer는 손목에서 읽은 힘과 토크 이력으로 고정된 VLA의 초기 noise를 고르고, 동작 중에는 팔이 접촉에 반응하는 정도를 조절한다. USB 삽입에서 성공 횟수는 30회 중 12회에서 30회로, 평균 peak force는 18.6 N에서 20.1 N으로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, artifact.controller, goal.success-improvement, goal.control-responsiveness, goal.contact-safety, goal.sample-efficiency]
featured_tags: [family.vla, learning.online-rl, signal.measured-wrist-6d-wrench, control.admittance-control, metric.real-robot-success-rate]
conditions:
  - label: "ForceSteer on frozen ForceVLA · Install Gear, Assemble Gear and Assemble Part · zero target wrench"
    source: "Fig. 2, §§III-A–C and IV-A, Fig. 3 and Table I, PDF pp. 3–6"
    tags: [methodrole.proposed-method, family.vla, lineage.pretrained, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, trainstage.post-training, mechanism.flow-matching, mechanism.autoregression, inference.sampling, backbone.transformer, backbone.cnn, fusion.concatenation, modality.proprioception, modality.language, cameraview.multi-view, armcount.bimanual, armmodel.xarm-7, control.admittance-control, action.cartesian-pose, execution.action-chunking, execution.closed-loop, task.assembly, scenario.tabletop, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.peak-force]
    sensors: &steering
      - [modality.force-torque, site.wrist, granularity.end-effector, signal.6d-wrench, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [cameraview.wrist-camera, modality.rgb-d, stage.data-collection]
      - [cameraview.head-camera, stage.data-collection]
  - label: "ForceSteer on frozen TA-VLA · Insert USB and Insert Plug · predicted force target"
    source: "Fig. 2, §§III-A–C and IV-A, Fig. 3 and Table I, PDF pp. 3–6"
    tags: [methodrole.proposed-method, family.vla, lineage.pretrained, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, trainstage.post-training, mechanism.flow-matching, mechanism.autoregression, inference.sampling, backbone.transformer, backbone.cnn, fusion.concatenation, modality.proprioception, modality.language, cameraview.multi-view, armcount.bimanual, armmodel.xarm-7, control.admittance-control, action.cartesian-pose, execution.action-chunking, execution.closed-loop, task.insertion, object.sustained-contact, scenario.tabletop, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.peak-force]
    sensors: *steering
  - label: "Real-world Soft Actor-Critic training · policy rollouts and teleoperated interventions in separate buffers"
    source: "Fig. 2, §§III-B–E and IV-A, PDF pp. 3–5"
    tags: [methodrole.proposed-method, family.vla, learning.online-rl, trainstage.post-training, adapt.frozen-backbone, role.critic, role.controller, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.teleoperation, dataunit.trajectory, execution.action-chunking, control.admittance-control, armmodel.xarm-7]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input, use.controller-feedback, stage.data-collection]
  - label: "Base ForceVLA · three assembly tasks"
    source: "§§II and IV-A, Table I, PDF pp. 2, 5–6"
    tags: [methodrole.baseline, family.vla, backbone.mixture-of-experts, learning.imitation-learning, evalenv.real-robot, armmodel.xarm-7, task.assembly, metric.success-rate, metric.peak-force, protocol.closed-loop-rollout]
    sensors: &base
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.reference-measurement]
  - label: "Base TA-VLA · USB and plug insertion"
    source: "§IV-A and Table I, PDF pp. 5–6"
    tags: [methodrole.baseline, family.vla, learning.imitation-learning, evalenv.real-robot, armmodel.xarm-7, task.insertion, object.sustained-contact, metric.success-rate, metric.peak-force, protocol.closed-loop-rollout]
    sensors: *base
  - label: "Assemble Part and Insert USB · π₀ imitation baseline"
    source: "§IV-A and Table II, PDF pp. 5–6"
    tags: [methodrole.baseline, family.vla, modelname.pi0, learning.imitation-learning, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · π₀.₅ imitation baseline"
    source: "§IV-A and Table II, PDF pp. 5–6"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, learning.imitation-learning, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · HIL-SERL"
    source: "§IV-A and Table II, PDF pp. 5–6"
    tags: [methodrole.baseline, learning.online-rl, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · DSRL with π₀"
    source: "§IV-A and Table II, PDF pp. 5–6"
    tags: [methodrole.baseline, family.vla, modelname.pi0, learning.online-rl, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · DSRL with ForceVLA"
    source: "§IV-B, Table II, PDF pp. 5–6"
    tags: &dsrl [methodrole.baseline, family.vla, learning.online-rl, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · DSRL with TA-VLA"
    source: "§IV-B, Table II, PDF pp. 5–6"
    tags: *dsrl
  - label: "Assemble Part and Insert USB · RLT with π₀.₅"
    source: "§IV-B, Table II, PDF pp. 5–6"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, learning.online-rl, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Assemble Part and Insert USB · remove autoregressive prediction"
    source: "§IV-C, Table III, PDF p. 6"
    tags: [methodrole.ablation, family.vla, probe.controlled-ablation, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, control.admittance-control, metric.success-rate, metric.peak-force]
    sensors: *steering
  - label: "Assemble Part and Insert USB · replace the steering Transformer with an MLP"
    source: "§IV-C, Table III, PDF p. 6"
    tags: [methodrole.ablation, family.vla, backbone.mlp, probe.controlled-ablation, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, control.admittance-control, metric.success-rate, metric.peak-force]
    sensors: *steering
  - label: "Assemble Part and Insert USB · omit force history from noise steering"
    source: "§IV-C, Table III, PDF p. 6"
    tags: [methodrole.ablation, family.vla, mechanism.autoregression, probe.controlled-ablation, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, control.admittance-control, metric.success-rate, metric.peak-force]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.controller-feedback]
  - label: "Assemble Part and Insert USB · remove compliance control"
    source: "§IV-C, Table IV, PDF p. 7"
    tags: [methodrole.ablation, family.vla, mechanism.autoregression, probe.controlled-ablation, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, metric.success-rate, metric.peak-force]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input]
  - label: "Assemble Part and Insert USB · hold damping fixed"
    source: "§IV-C, Table IV, PDF p. 7"
    tags: &reg [methodrole.ablation, family.vla, mechanism.autoregression, probe.controlled-ablation, evalenv.real-robot, armmodel.xarm-7, task.assembly, task.insertion, control.admittance-control, metric.success-rate, metric.peak-force]
    sensors: *steering
  - label: "Assemble Part and Insert USB · remove force-aware reward regularization"
    source: "§IV-C, Table IV, PDF p. 7"
    tags: *reg
    sensors: *steering
figures:
  - image: /paper/p/2612.37085/images/forcesteer-fig1-overview.png
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.37085v1#page=2
    alt:
      en: "A diagram adds force history to noise prediction and a feedback loop at execution. The photos show a failed first contact, retreat and insertion."
      ko: "초기 noise를 정할 때 힘 이력을 읽고 실행 중에는 힘을 다시 읽는 구조와, 첫 접촉 후 물러났다가 다시 꽂는 사진이다."
    caption:
      en: "Follow the two yellow boxes in the lower row. On the right the robot backs away after a small force peak and completes the insertion during a larger one."
      ko: "아래쪽 노란 상자 두 곳이 힘을 쓰는 시점이다. 오른쪽 예시에서는 작은 peak 뒤에 물러났다 더 큰 peak가 나타나는 구간에 삽입을 마친다."
  - image: /paper/p/2612.37085/images/forcesteer-fig2-architecture.png
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.37085v1#page=3
    alt:
      en: "A causal Transformer builds the starting noise. A damping network feeds an admittance controller. Two critics connect replay data to both updates."
      ko: "Causal Transformer는 초기 noise를 만들고 damping network는 admittance controller에 계수를 보낸다. 아래 두 critic은 replay 데이터로 두 모듈을 학습한다."
    caption:
      en: "The purple blocks supply the frozen action expert with one noise vector. The green branch can change damping at each control step while the same chunk runs."
      ko: "보라색 block을 이어 붙여 고정된 action expert에 noise vector 하나를 보낸다. 같은 chunk를 실행하는 동안에도 초록색 경로에서는 매 control step마다 damping을 바꿀 수 있다."
  - image: /paper/p/2612.37085/images/forcesteer-fig3-tasks.png
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.37085v1#page=6
    alt:
      en: "The five real tasks show gear installation, gear assembly, part assembly, USB insertion and plug insertion from wrist and scene views."
      ko: "기어 설치와 조립, 부품 조립, USB와 플러그 삽입을 손목과 작업대 쪽에서 본 실물 task 다섯 가지다."
    caption:
      en: "The three assemblies on the left reward careful alignment with little load. The two insertions on the right need sustained force once the connector lines up."
      ko: "왼쪽 세 조립 task는 부품에 큰 힘을 주지 않고 정렬해야 한다. 오른쪽 두 삽입 task는 단자가 정렬된 뒤에도 힘을 유지해야 한다."
  - image: /paper/p/2612.37085/images/forcesteer-fig4-damping.png
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37085v1#page=7
    alt:
      en: "Gravity-compensated axial force and predicted damping along the insertion axis over the same sequence of control steps."
      ko: "한 삽입 시행에서 중력을 보상한 축 방향 힘과 같은 축의 예측 damping을 시간 순으로 나란히 그렸다."
    caption:
      en: "Compare the early and late peaks of axial force above with changes in damping below. The plots share the step axis and show no numerical tick labels."
      ko: "위 그래프에서 이른 시점과 늦은 시점에 나타난 축 방향 힘의 peak를 아래 damping 변화와 비교해 보자. 두 그래프는 가로축을 공유하며 눈금에 수치는 없다."
---

## At a Glance

- **Problem.** A connector can strike the rim just after a vision-language-action model (VLA) has planned several steps. Waiting for the next plan lets the arm keep pressing in the wrong place.
- **Contribution.** ForceSteer leaves the VLA frozen. Two small policies learn from real robot interactions to influence the next motion and adjust the one already underway.
- **Novelty.** Recent wrist force and torque guide a sequence of noise blocks that starts action generation. A separate network updates six damping coefficients at every control step.
- **Evidence.** Mean success across five physical tasks rose from 47.3% to 81.3%. On three assembly tasks the mean peak force also fell from 25.0 to 11.2 N. [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)
- **Limitation.** Both insertion tasks reached higher peak forces with ForceSteer. Completing an insertion can take sustained pressure after alignment, so a peak alone cannot tell whether contact was useful.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### When the USB connector first touches the socket

A connector that hits the rim should have room to move away and approach again. A connector that has entered the slot may need the arm to keep pushing against friction. Both events can look like a rise in load at the wrist. The example in Fig. 1 shows an imperfect approach, a retreat and a successful second attempt. The question is what the robot can still change if the first contact comes midway through an action chunk, a short sequence of commands generated together. [Fig. 1](https://arxiv.org/pdf/2612.37085v1#page=2) · [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4)

On the authors’ Monte robot, the head camera looks at the work area and the active arm carries a wrist RGB-D camera. A six-axis sensor at the end-effector flange measures a *wrench*, three forces and three torques. After gravity compensation, the latest 20 readings form a 20 × 6 history. This preserves the difference between a brief impact that just ended and a load that has stayed high. The authors give the sensor location but leave the wrench coordinate frame and the gripper model unspecified. [§III-B](https://arxiv.org/pdf/2612.37085v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

### How the robot chooses a motion

A flow-matching VLA transforms an initial array of noise into a trajectory. Different starting points can lead to different motions with the same instruction and image. That gives reinforcement learning (RL) a way to change the approach to the socket while preserving the pretrained mapping from noise to action. In this task TA-VLA supplies that mapping. The instruction reaches its vision-language model, while the noise policy has its own inputs. [Fig. 2 and Eq. 1](https://arxiv.org/pdf/2612.37085v1#page=3)

| When | Computation | What gets passed on |
| --- | --- | --- |
| Start of a decision | Run a temporal convolution over the wrench window. Concatenate its feature with visual features and the current proprioceptive state. | One observation shared across the noise blocks. |
| Before the arm moves | A causal Transformer samples each fixed-size block from that observation and the blocks already sampled. Its mask hides later blocks. | Concatenate the blocks in order to form the full starting noise. |
| VLA call | The frozen action expert generates a horizon of 32 steps with 32 dimensions per step. | The first 20 steps supply the reference trajectory for this chunk. |
| Each control step | A second network reads the latest wrench window and predicts three translational and three rotational damping coefficients. | The controller uses those six values to correct the current reference pose. |

The 20 readings cover the past and the 20 commands cover the future. The initial noise spans the entire prediction horizon, which works out to 32 × 32 = 1,024 values. Predicting a block at a time reduces the size of each decision while allowing later blocks to depend on earlier ones. The paper gives no block count or mapping from the 32 model dimensions to physical actuator channels. At 30 Hz the controller can respond 20 times in the roughly 0.67 seconds an uninterrupted chunk lasts. [§§III-A–B](https://arxiv.org/pdf/2612.37085v1#page=3) · [Implementation details](https://arxiv.org/pdf/2612.37085v1#page=5)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

### What changes before the next VLA call?

The admittance controller converts a discrepancy in wrench into motion. For the current reference pose `x_ref`, the corrected pose `x` follows `M ẍ + B ẋ + K(x − x_ref) = w − w_target`. Virtual inertia M resists acceleration, stiffness K draws the tool toward the reference and damping B resists motion. The network supplies the diagonal of B. On USB insertion, TA-VLA predicts the force component of the target wrench. The controller can therefore tolerate a deliberate pushing force once the connector lines up. For the three low-contact assemblies, the authors use ForceVLA and set the entire target wrench to zero. [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

Suppose the connector catches on the rim. The next sensor reading changes both the wrench error and the window used for damping. The arm can yield as the reference advances. The authors propose moderate damping during probing to absorb a disturbance while leaving room for retreat, and higher damping during insertion to suppress oscillations. The network learns the coefficients from experience. Figure 1 illustrates a retry, but the paper gives no programmed force threshold for initiating one. The next chunk uses a fresh observation. [§III-A](https://arxiv.org/pdf/2612.37085v1#page=3) · [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4)

### How a human correction reaches the noise policy

During real-world training an operator can take over if the attempt stalls or becomes unsafe. The robot immediately follows the operator and discards every unexecuted command in the current chunk. When the operator lets go, the steering policy reads the latest observation and starts a new chunk. Replaying the old suffix could send the realigned connector back toward the rim. The paper leaves open whether an operator intervened in the retry pictured in Fig. 1. [§III-E](https://arxiv.org/pdf/2612.37085v1#page=5)

That correction creates a learning problem. A human can supply an action without knowing which initial noise would have made the frozen model generate it. ForceSteer stores autonomous transitions in an online buffer and corrections in a demonstration buffer, recording the robot action and corresponding damping in both. The action critic estimates the expected return for an observation, action and damping vector using both sources. A second critic learns to reproduce the first critic’s value for the noise that generates an action. Its Transformer encoder reads the sampled block sequence. Thus a corrected action improves the value estimate without requiring an inverse map from human motion to noise. Soft Actor-Critic (SAC) uses the resulting noise value to improve both the noise policy and damping network. The two critics learn alongside them. [Fig. 2](https://arxiv.org/pdf/2612.37085v1#page=3) · [§§III-B–C](https://arxiv.org/pdf/2612.37085v1#page=4) · [Replay buffers](https://arxiv.org/pdf/2612.37085v1#page=5)

Inserting the USB connector earns a terminal task reward of 0. Every preceding step costs −1, as does a failed ending, favoring early completion. The remaining terms subtract the squared excess of force and torque norms above separate thresholds, squared changes in force and torque between frames, and squared jerk, the third time derivative of the corrected pose. A steady push below threshold incurs no magnitude penalty. A sudden push of the same size can still incur a change penalty. The paper gives the equations without numerical weights or thresholds. [Eqs. 2–5](https://arxiv.org/pdf/2612.37085v1#page=4)

## Evidence

### Where did higher success coincide with less force?

The authors tested their own five tasks on a physical Monte system with two seven-degree-of-freedom xArms. Methods shared the robot, sensing setup and success criteria. Each condition had 30 trials per task. Success meant completing the specified objective within the trial. The paper gives no numeric seating depth or trial timeout for USB. For MaxF, take the largest gravity-compensated force magnitude measured at the flange in each trial, then average those peaks over **all** trials, including failures. [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="en" %}

The table converts reported percentages to counts using 30 trials. Gains in percentage points use those counts before rounding. Both arrows run from the indicated base to ForceSteer. [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)

| Physical task | Base | Successes out of 30 | Gain | MaxF (N) |
| --- | --- | ---: | ---: | ---: |
| Install Gear | ForceVLA | 24 → 30 | +20.0 | 18.0 → 7.2 |
| Assemble Gear | ForceVLA | 6 → 15 | +30.0 | 22.9 → 11.7 |
| Assemble Part | ForceVLA | 7 → 18 | +36.7 | 34.1 → 14.6 |
| Insert USB | TA-VLA | 12 → 30 | +60.0 | 18.6 → 20.1 |
| Insert Plug | TA-VLA | 22 → 29 | +23.3 | 16.7 → 20.3 |

Mean assembly success rose from 41.1% to 70.0%. Assemble Part alone gained eleven completions while the average peak load fell by 19.5 N. Both insertions went the other way on force. An unsuccessful approach can end before the robot ever presses against insertion friction. This makes the mix of completed and failed attempts relevant to MaxF. The published averages cannot separate that effect from changes in contact within successful trials. [§IV-B](https://arxiv.org/pdf/2612.37085v1#page=5) · [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)

### How much does execution contribute beyond steering?

Table II compares other ways to improve a VLA on two tasks. DSRL also steers latent noise. With ForceVLA as the common base on Assemble Part, DSRL completed 12/30 and ForceSteer 18/30, a 20-point gap. With TA-VLA on USB, DSRL completed 9/30 and ForceSteer 30/30, a 70-point gap. The strongest competing USB result, 22/30, came from RLT with π₀.₅. Matching the base removes one difference, but ForceSteer also changes noise generation, execution and reward together. [Table II](https://arxiv.org/pdf/2612.37085v1#page=6)

The ablations below compare individual changes to ForceSteer. Each cell pairs completions in 30 trials with MaxF in newtons. [Table III](https://arxiv.org/pdf/2612.37085v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.37085v1#page=7)

| Variant | Assemble Part | Insert USB |
| --- | ---: | ---: |
| No autoregressive prediction | 15/30 · 16.0 | 25/30 · 19.2 |
| MLP in place of Transformer | 13/30 · 15.0 | 24/30 · 23.2 |
| Omit force history from steering | 16/30 · 14.2 | 27/30 · 20.5 |
| Remove compliance control | 6/30 · 24.1 | 13/30 · 15.8 |
| Hold damping fixed | 7/30 · 18.6 | 19/30 · 22.0 |
| Remove reward regularization | 12/30 · 15.3 | 25/30 · 18.4 |
| Full method | 18/30 · 14.6 | 30/30 · 20.1 |

Removing history from the noise policy still leaves force feedback at execution. That change cost three USB successes. Removing compliance control cost seventeen USB successes even though the average peak force fell from 20.1 to 15.8 N. With fixed damping, the robot reached a higher average peak of 22.0 N and still missed eleven insertions. That puts the full method between the two alternatives in peak force and ahead of both in completion. These changes come from separate ablations and their effects cannot simply be added. [§IV-C](https://arxiv.org/pdf/2612.37085v1#page=7)

{% assign damping = page.figures[3] %}{% include paper-figure.html figure=damping lang="en" %}

In one insertion the authors attribute the first rise in axial force to misalignment and a later one to friction. Damping along the insertion axis rises on both occasions. This trace shows how the coefficient changes within one attempt. It gives neither numerical gains nor a response latency, and axial force here is only one component of the force used for MaxF. [Fig. 4 and §IV-D](https://arxiv.org/pdf/2612.37085v1#page=7)

## Further Analysis

ForceSteer uses a wrist reading both to plan an insertion and to correct it. Updating damping inside each chunk lets the arm react to a new load while it follows a trajectory planned before contact.

**Limitation (my reading).** The paper leaves the fixed damping value and the amount of robot interaction and operator assistance per variant unspecified, which limits the comparison with a well-tuned fixed controller. [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5) · [Table IV](https://arxiv.org/pdf/2612.37085v1#page=7)

**Proposed check.** Match initial offsets and training budgets, tune fixed damping on separate trials, then compare it with adaptive damping on USB using first-contact force, force after alignment and seating depth on every attempt.

### Related Papers

- [How ForceVLA routes a single wrench estimate through experts before action generation](/paper/p/2505.22159/)
- [How TACT uses fingertip feedback to interpolate between five motion candidates inside a chunk](/paper/p/2612.14276/)
- [How WrenchVLA learns to command forces and torques directly from demonstrated motion](/paper/p/2612.12116/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language-action model(VLA)이 여러 동작을 한꺼번에 정하고 나서 단자가 포트 가장자리에 걸리면, 다음 호출까지 팔이 엉뚱한 곳을 계속 누를 수 있다.
- **기여.** ForceSteer는 VLA를 고정한 채 다음 동작을 고르는 policy와 지금 실행하는 동작을 조절하는 policy를 실물 로봇에서 학습한다.
- **Novelty.** 손목의 힘과 토크 이력으로 동작 생성에 쓸 초기 noise를 여러 block에 걸쳐 예측한다. 별도 network는 매 control step마다 damping 계수 여섯 개를 갱신한다.
- **검증.** 실물 다섯 task의 평균 success rate가 47.3%에서 81.3%로 올랐다. 조립 세 과제에서는 평균 peak force도 25.0 N에서 11.2 N으로 낮아졌다. [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)
- **한계.** 삽입 두 과제에서는 오히려 peak force가 커졌다. 정렬을 마치고도 힘을 계속 줘야 하는 작업에서는 최고치만 보고 쓸모 있는 접촉이었는지 알기 어렵다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### USB 단자가 포트에 처음 닿는 순간

단자가 포트 가장자리를 눌렀다면 팔이 살짝 물러나 다시 접근할 여유가 있어야 한다. 단자가 이미 포트 안으로 들어갔다면 마찰을 이기고 끝까지 밀어야 할 수 있다. 손목에서는 둘 다 힘이 올라가는 순간으로 보인다. Fig. 1의 예시에서도 위치가 맞지 않아 물러났다가 두 번째 시도에서 삽입에 성공한다. 첫 접촉이 한 번에 생성해 둔 짧은 동작열인 action chunk 도중에 일어났다면, 로봇은 아직 무엇을 바꿀 수 있을까? [Fig. 1](https://arxiv.org/pdf/2612.37085v1#page=2) · [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4)

저자들이 사용한 Monte 로봇은 머리의 카메라로 작업대를 보고, 작업하는 팔의 손목에 있는 RGB-D 카메라로 단자 주변을 본다. 말단 플랜지의 6축 센서는 세 방향의 힘과 세 축의 토크를 묶은 6D wrench를 측정한다. 중력을 보상한 뒤 최근 20개를 모으면 20 × 6 크기의 이력이 된다. 짧은 충격이었는지, 큰 힘이 한동안 계속 걸렸는지가 이력에 남는다. 논문에는 센서의 부착 위치가 나오지만 wrench의 좌표계와 그리퍼 기종은 명시되지 않았다. [§III-B](https://arxiv.org/pdf/2612.37085v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

### 포트로 접근할 동작을 고르는 과정

Flow matching을 쓰는 VLA는 처음에 받은 noise를 점차 동작 궤적으로 바꾼다. 같은 지시와 영상에서도 이 출발점이 달라지면 다른 동작이 나올 수 있다. 따라서 noise를 동작으로 바꾸는 사전학습 모델을 보존하면서도 reinforcement learning(RL)으로 접근 동작을 바꿀 수 있다. USB 삽입에서는 TA-VLA가 이 변환을 맡는다. 언어 지시는 TA-VLA의 vision-language model에 들어가며, noise를 고르는 policy의 입력은 따로 구성한다. [Fig. 2와 Eq. 1](https://arxiv.org/pdf/2612.37085v1#page=3)

| 시점 | 계산 | 다음 단계로 넘기는 값 |
| --- | --- | --- |
| 한 번의 결정을 시작할 때 | Wrench 이력에 시간축 convolution을 적용한다. 나온 feature에 영상 feature와 현재 로봇의 proprioceptive state를 이어 붙인다. | 모든 noise block이 공유할 관측 하나 |
| 팔이 움직이기 전 | Causal Transformer가 현재 관측과 앞서 뽑은 block을 보고 고정 크기 block을 하나씩 sampling한다. Mask로 뒤쪽 block을 가린다. | 순서대로 이어 붙인 전체 초기 noise |
| VLA를 호출할 때 | 고정된 action expert가 step당 32차원인 32 step 길이의 동작을 생성한다. | 앞 20 step을 이번 chunk의 기준 궤적으로 사용 |
| 매 control step | 별도 network가 가장 최근 wrench 이력으로 병진 세 축과 회전 세 축의 damping 계수를 예측한다. | Controller가 현재 기준 pose를 보정하는 데 쓰는 계수 여섯 개 |

센서 이력 20개는 과거를, chunk의 동작 20개는 미래를 가리킨다. 초기 noise는 예측 구간 전체를 덮으므로 논문에 나온 크기로 계산하면 32 × 32, 총 1,024개 값이다. Block 단위로 나누면 한 번에 고를 값의 수를 줄이면서 앞에서 고른 값에 맞춰 뒤를 정할 수 있다. Block 수와 모델의 32차원이 실제 구동 명령에 어떻게 대응하는지는 보고하지 않았다. 30 Hz에서 중단 없이 20 step을 실행하면 약 0.67초다. 그사이 controller는 접촉 변화에 20번 대응할 수 있다. [§§III-A–B](https://arxiv.org/pdf/2612.37085v1#page=3) · [구현 조건](https://arxiv.org/pdf/2612.37085v1#page=5)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

### VLA를 다시 부르기 전에 무엇을 바꿀 수 있을까?

Admittance controller는 측정한 wrench와 목표 wrench 사이의 차이를 움직임으로 바꾼다. 기준 pose가 `x_ref`일 때 보정한 pose `x`는 `M ẍ + B ẋ + K(x − x_ref) = w − w_target`을 따른다. 가상 관성 M은 가속에 저항하고, 강성 K는 말단을 기준 위치와 자세로 되돌리며, damping B는 움직이는 속도에 비례해 저항한다. Network가 정하는 값은 B의 대각 성분이다. USB 삽입에서는 TA-VLA가 예측한 힘을 목표 wrench의 힘 성분으로 둔다. 단자가 정렬된 뒤 의도적으로 미는 힘을 목표에 반영할 수 있다. 큰 힘을 피해야 하는 세 조립 과제에서는 ForceVLA를 쓰고 목표 wrench의 여섯 성분을 모두 0으로 둔다. [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

단자가 걸렸다고 하자. 다음 센서 값이 들어오면 wrench 오차도, damping을 정할 때 읽는 이력도 바뀐다. 기준 궤적이 계속 앞으로 가더라도 팔은 접촉에 밀려 물러날 수 있다. 저자들은 탐색 중에는 중간 정도의 damping이 충격을 흡수하면서 물러날 여지를 주고, 삽입 중에는 더 큰 damping이 진동을 줄인다고 설명한다. 실제 계수는 network가 경험을 통해 학습한다. Fig. 1에는 재시도 예시가 있지만 특정한 힘을 넘으면 재시도를 시작한다는 규칙은 제시되지 않았다. 다음 chunk를 정할 때는 바뀐 상태를 다시 관측한다. [§III-A](https://arxiv.org/pdf/2612.37085v1#page=3) · [§III-C](https://arxiv.org/pdf/2612.37085v1#page=4)

### 사람이 고친 동작을 noise policy가 배우는 과정

실물 RL 학습 중에 삽입이 더 진행되지 않거나 위험해지면 사람이 조작권을 넘겨받을 수 있다. 이때 로봇은 즉시 사람의 명령을 따르고 현재 chunk에서 아직 실행하지 않은 동작을 모두 버린다. 사람이 조작을 마치면 steering policy가 최신 관측을 읽고 새 chunk를 만든다. 이전 chunk의 남은 동작을 재생하면 방금 정렬한 단자를 다시 포트 가장자리로 보낼 수도 있기 때문이다. Fig. 1의 재시도에 사람이 개입했는지는 원문에 나오지 않는다. [§III-E](https://arxiv.org/pdf/2612.37085v1#page=5)

사람은 동작을 바로잡을 수 있지만 고정된 VLA에 어떤 초기 noise를 넣어야 그 동작이 나올지 알기 어렵다. ForceSteer는 자율 실행 기록은 online buffer에, 사람이 바로잡은 기록은 demonstration buffer에 저장한다. 둘 다 로봇 동작과 당시의 damping을 함께 기록한다. Action critic은 두 출처의 기록으로 관측, 동작, damping의 조합이 앞으로 얼마만큼의 보상을 얻을지 추정한다. Noise critic은 그 동작을 생성하는 noise에 대해 첫 번째 critic의 평가값을 재현하도록 학습한다. 이때 Transformer encoder가 뽑힌 block의 순서를 읽는다. 덕분에 사람의 동작에서 초기 noise를 역산하지 않고도 교정 경험을 가치 추정에 쓸 수 있다. Soft Actor-Critic(SAC)은 이 noise 평가값을 사용해 noise policy와 damping network를 함께 개선한다. 두 critic도 함께 학습한다. [Fig. 2](https://arxiv.org/pdf/2612.37085v1#page=3) · [§§III-B–C](https://arxiv.org/pdf/2612.37085v1#page=4) · [Replay buffer](https://arxiv.org/pdf/2612.37085v1#page=5)

USB를 꽂는 데 성공한 마지막 step의 task reward는 0이다. 진행 중인 매 step과 실패로 끝난 마지막 step에는 −1을 주므로 빨리 마칠수록 유리하다. 여기에서 힘과 토크의 크기가 각자 허용치를 초과한 양의 제곱, 연속된 두 시점 사이에 힘과 토크가 변한 양의 제곱, 보정된 pose를 시간에 대해 세 번 미분한 jerk의 제곱에 각각 가중치를 곱해 뺀다. 허용치 아래에서 일정한 힘으로 밀면 힘의 크기에는 벌점이 없다. 같은 크기라도 갑자기 힘을 올리면 변화량에는 벌점이 붙을 수 있다. 논문에는 식만 있고 가중치와 허용치의 수치는 없다. [Eqs. 2–5](https://arxiv.org/pdf/2612.37085v1#page=4)

## 검증 결과

### 힘을 덜 주면서 더 많이 성공한 과제는 무엇이었나?

저자들은 팔마다 7자유도 xArm을 장착한 양팔 Monte에서 직접 구성한 다섯 과제를 시험했다. 모든 방법에 로봇과 센서 구성, 성공 기준을 동일하게 적용했다. 과제마다 조건별로 30회씩 시행했고, 한 시행 안에 목적을 달성하면 성공으로 셌다. USB가 들어가야 하는 깊이나 제한 시간의 수치는 명시하지 않았다. MaxF는 플랜지에서 측정해 중력을 보상한 힘의 크기에서 매 시행의 최고치를 뽑은 뒤, **실패까지 포함한 전체 시행**에 걸쳐 평균한 값이다. [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5)

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="ko" %}

아래 표의 성공 횟수는 논문의 success rate를 30회 기준으로 환산했다. 증가 폭은 이 횟수로 계산한 뒤 반올림했다. 두 화살표는 모두 base model에서 ForceSteer로 바꾼 결과다. [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)

| 실물 과제 | Base model | 30회 중 성공 횟수 | 증가 폭(%p) | MaxF (N) |
| --- | --- | ---: | ---: | ---: |
| 기어 설치 | ForceVLA | 24 → 30 | +20.0 | 18.0 → 7.2 |
| 기어 조립 | ForceVLA | 6 → 15 | +30.0 | 22.9 → 11.7 |
| 부품 조립 | ForceVLA | 7 → 18 | +36.7 | 34.1 → 14.6 |
| USB 삽입 | TA-VLA | 12 → 30 | +60.0 | 18.6 → 20.1 |
| 플러그 삽입 | TA-VLA | 22 → 29 | +23.3 | 16.7 → 20.3 |

세 조립 과제의 평균 success rate는 41.1%에서 70.0%로 올랐다. 부품 조립만 보면 성공이 11회 늘면서 평균 peak force는 19.5 N 줄었다. 삽입 두 과제에서는 힘의 변화 방향이 반대다. 접근 단계에서 실패한 시행은 삽입 마찰을 이기려고 힘을 주는 구간에 도달하기도 전에 끝날 수 있다. MaxF만으로는 성공과 실패가 섞인 비율이 바뀐 효과와 성공한 시행 안에서 접촉이 달라진 효과를 분리할 수 없다. [§IV-B](https://arxiv.org/pdf/2612.37085v1#page=5) · [Table I](https://arxiv.org/pdf/2612.37085v1#page=6)

### Noise를 바꾸는 것 외에 실행 중 보정은 얼마나 기여했나?

Table II는 두 과제에서 VLA를 개선하는 다른 방법들과 비교한다. DSRL도 latent noise를 조정한다. 부품 조립에서 ForceVLA를 공통 기반으로 썼을 때 DSRL은 12/30, ForceSteer는 18/30으로 차이는 20%p다. USB 삽입에서 TA-VLA로 맞추면 각각 9/30과 30/30으로 70%p 차이다. USB 비교군 중 가장 높은 22/30은 π₀.₅를 쓰는 RLT가 기록했다. Base model을 맞추면 차이 하나는 줄지만, ForceSteer는 noise 생성과 실행 방식, 보상을 함께 바꾼다. [Table II](https://arxiv.org/pdf/2612.37085v1#page=6)

아래 ablation은 ForceSteer의 구성 요소를 하나씩 바꾼 경우다. 각 칸은 30회 중 성공 횟수와 MaxF(N)를 순서대로 표시한다. [Table III](https://arxiv.org/pdf/2612.37085v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.37085v1#page=7)

| 변경 조건 | 부품 조립 | USB 삽입 |
| --- | ---: | ---: |
| Autoregressive prediction 제거 | 15/30 · 16.0 | 25/30 · 19.2 |
| Transformer를 MLP로 교체 | 13/30 · 15.0 | 24/30 · 23.2 |
| Noise를 정할 때 힘 이력 제외 | 16/30 · 14.2 | 27/30 · 20.5 |
| Compliance control 제거 | 6/30 · 24.1 | 13/30 · 15.8 |
| Damping 고정 | 7/30 · 18.6 | 19/30 · 22.0 |
| Reward regularization 제거 | 12/30 · 15.3 | 25/30 · 18.4 |
| 전체 방법 | 18/30 · 14.6 | 30/30 · 20.1 |

Noise policy에서 힘 이력을 빼도 실행 중 힘 피드백은 남는다. 이때 USB 성공은 3회 줄었다. Compliance control을 빼면 평균 peak force가 20.1 N에서 15.8 N으로 낮아졌는데도 USB 성공은 17회 줄었다. Damping을 고정하면 평균 peak force가 22.0 N으로 더 커졌지만 여전히 11회 실패했다. 전체 방법은 힘의 최고치로 보면 두 조건 사이에 있고 완료 횟수로는 양쪽을 앞선다. 서로 다른 ablation에서 얻은 차이라서 각 효과를 단순히 더할 수는 없다. [§IV-C](https://arxiv.org/pdf/2612.37085v1#page=7)

{% assign damping = page.figures[3] %}{% include paper-figure.html figure=damping lang="ko" %}

저자들은 한 삽입 시행의 축 방향 힘이 처음에 커진 이유를 정렬 오차로, 나중에 커진 이유를 마찰로 해석한다. 삽입 축의 damping은 두 시점 모두 올라간다. 이 그래프로 한 시행 안에서 계수가 바뀌는 모습은 알 수 있다. 계수의 수치나 반응 지연을 읽기는 어렵고, 이때 본 축 방향 힘은 MaxF를 계산하는 힘 벡터의 한 성분뿐이다. [Fig. 4와 §IV-D](https://arxiv.org/pdf/2612.37085v1#page=7)

## 추가 분석

ForceSteer는 삽입 동작을 계획할 때와 실행 중에 보정할 때 모두 손목 측정값을 쓴다. Chunk 안에서 damping을 갱신하면 접촉 전에 세운 궤적을 따라가면서도 팔이 새로 걸리는 힘에 반응할 수 있다.

**한계(필자의 판단).** 고정 damping의 실제 값과 조건별 로봇 상호작용 및 사람의 개입량을 밝히지 않아, 충분히 조정한 고정 계수로도 어느 정도까지 성공할지 판단하기 어렵다. [§IV-A](https://arxiv.org/pdf/2612.37085v1#page=5) · [Table IV](https://arxiv.org/pdf/2612.37085v1#page=7)

**확인 제안.** 초기 위치 오차와 학습 예산을 맞추고 별도 시행에서 고정 damping을 조정한 뒤, USB를 꽂을 때마다 첫 접촉의 힘과 정렬 후 힘, 최종 삽입 깊이를 기록해 adaptive damping과 비교해 보자.

### 관련 논문

- [ForceVLA가 한 시점의 wrench 추정값을 여러 expert에 전달해 동작을 생성하는 과정](/paper/p/2505.22159/)
- [TACT가 chunk 도중 손끝 피드백으로 다섯 동작 후보 사이를 보간하는 방법](/paper/p/2612.14276/)
- [WrenchVLA가 시연 동작에서 힘과 토크를 직접 명령하는 법을 배우는 과정](/paper/p/2612.12116/)
