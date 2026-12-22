---
layout: paper-brief
nav_exclude: true
section: paper
title: "Think Slow, Act Fast: Distilling Slow Frontier Agents for Dynamic Manipulation"
description: "TSAF pauses MuJoCo while a slow agent demonstrates a catch. Its distilled policy caught a rolling ball in 15 of 20 real trials. Direct control succeeded in none."
paper_id: "arxiv:2612.32909"
permalink: /paper/p/2612.32909/
comment_id: "paper-2612.32909"
date: 2026-12-22
published_on: 2026-12-20
language: en
comments: true
authors: ["Yu Chan", "Shao-Xiang Yuan", "Wen-Ai Ho", "Chen-Yu Lin", "Shao-Hua Sun"]
affiliations: ["National Taiwan University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.32909v1
aliases: ["TSAF", "Think Slow, Act Fast", "Adaptive freezing", "Rolling Ball", "Moving Basket", "Bouncing Ball", "AgileX PiPER"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.32909v1
  - label: Project and videos
    url: https://think-slow-act-fast.github.io/
summary: "An agent taking a median 5.6 seconds per decision taught a robot to catch a ball rolling at 60 cm/s. TSAF paused MuJoCo during reasoning and trained a policy on the resulting motions. The real arm caught and lifted the ball in 15 of 20 trials, against 0 of 20 under direct agent control."
summary_ko: "TSAF는 에이전트가 추론할 때 MuJoCo를 멈춰 초속 60 cm로 구르는 공을 잡는 시연을 모았다. 실물에서 에이전트가 직접 제어하면 20번 모두 실패했고, 학습한 policy는 15번 공을 잡아 들어 올렸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, contribution.method, artifact.policy, artifact.training-recipe, goal.control-responsiveness, goal.compute-efficiency, release.demo-video, repro.hyperparameters]
featured_tags: [system.rua, acceleration.policy-distillation, mechanism.flow-matching, transfer.sim-to-real, metric.real-robot-success-rate]
conditions:
  - label: "Rolling Ball · reconstruct MuJoCo from calibrated recordings and compare three views over 63 iterations"
    source: "§§III-A and V-C, Fig. 2, PDF pp. 2–3, 5"
    tags: [methodrole.proposed-method, transfer.real-to-sim, agent.code-generation, agent.tool-use, modality.language, cameraview.multi-view, sim.mujoco, protocol.offline-evaluation, datasource.real-world-data, dataunit.video-clip, dataquality.calibration]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.reference-measurement, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.reference-measurement, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "Codex with GPT-6.2 Astra · agent-chosen execution intervals and 20 successful demonstrations per task"
    source: "§§III-B and IV-B, Fig. 1, PDF pp. 2–4"
    tags: [methodrole.proposed-method, system.rua, modelscope.foundation-model, family.vlm, trainstage.training-free, agent.tool-use, role.controller, evalenv.simulation, sim.mujoco, execution.closed-loop, action.cartesian-pose, action.gripper-command, armcount.single-arm, eef.parallel-gripper, cameraview.multi-view, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.autonomous-collection, dataunit.trajectory, metric.latency, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.data-collection]
  - label: "Rolling Ball · adaptive versus seven fixed execution intervals · 20 simulated attempts each"
    source: "§V-C, Fig. 4, PDF p. 5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, system.rua, task.grasping, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, goal.compute-efficiency]
  - label: "Retargeting · perturb object motion and replay joint targets to expand 20 demonstrations to 1,000 per task"
    source: "§§III-C, IV-B and Fig. 1, PDF pp. 2–4"
    tags: [methodrole.proposed-method, sim.mujoco, datasource.simulation-data, datasource.synthetic-data, datasource.robot-demonstrations, collectionmethod.synthetic-generation, dataunit.trajectory, resourcerole.training-source, annotation.action-label, frame.object-frame, action.joint-position, metric.sample-count]
  - label: "ResNet-18 and flow matching · three RGB views at two times to 16 sets of joint and gripper targets"
    source: "§§III-D–E and IV-B, PDF pp. 3–4"
    tags: [methodrole.proposed-method, learning.imitation-learning, learning.behavior-cloning, transfer.distillation, acceleration.policy-distillation, family.action-model, backbone.cnn, mechanism.flow-matching, inference.multi-step, datasource.simulation-data, dataunit.trajectory, cameraview.multi-view, execution.action-chunking, action.joint-position, action.gripper-command]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-only]
  - label: "Real AgileX PiPER · full TSAF · Rolling Ball 15/20, Moving Basket 13/20, Bouncing Ball 9/20"
    source: "§§III-E, IV-A–B, Fig. 3 and Table I, PDF pp. 3–4"
    tags: [methodrole.proposed-method, transfer.sim-to-real, transfer.domain-adaptation, family.action-model, mechanism.flow-matching, acceleration.policy-distillation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, task.grasping, object.rigid-object, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, execution.temporal-ensembling, action.joint-position, action.gripper-command, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real PiPER · TSAF without trajectory augmentation · 10, 9 and 4 successes in 20 trials each"
    source: "Table I and §V-B, PDF pp. 4–5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, transfer.sim-to-real, armcount.single-arm, eef.parallel-gripper, task.grasping, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real PiPER · TSAF without background patching · 14, 9 and 0 successes in 20 trials each"
    source: "Table I and §V-B, PDF pp. 4–5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, transfer.sim-to-real, armcount.single-arm, eef.parallel-gripper, task.grasping, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real PiPER · direct frontier agent control · 0/20 on each task"
    source: "§§III-B, IV-C and V-A, Table I, PDF pp. 2–5"
    tags: [methodrole.baseline, system.rua, family.vlm, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, task.grasping, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Agentic RL · Moving Basket simulation · 37% at 1× and 95% at 3× the agent token budget"
    source: "§§IV-B–C and V-A, PDF pp. 4–5"
    tags: [methodrole.baseline, agent.code-generation, evalenv.simulation, sim.mujoco, modality.rgb, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Agentic RL · real PiPER · 1× and 3× token budgets · Moving Basket 10/20 and 1/20, both ball tasks 0/20"
    source: "§§IV-C and V-A, Table I, PDF pp. 4–5"
    tags: [methodrole.baseline, agent.code-generation, transfer.sim-to-real, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, modality.rgb, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Rolling Ball teleoperation · six experienced operators · mean success rate 38%"
    source: "§IV-A, PDF pp. 3–4"
    tags: [evalenv.human-study, protocol.user-study, collectionmethod.teleoperation, task.grasping, metric.success-rate]
figures:
  - image: /paper/p/2612.32909/images/tsaf-overview.webp
    alt:
      en: "The agent waits, reaches, catches and lifts in MuJoCo. Retargeted trajectories train the flow policy on the right."
      ko: "MuJoCo에서 기다리다가 손을 뻗어 공을 잡고 들어 올리는 시연과, 변형한 궤적으로 오른쪽의 flow policy를 학습하는 과정."
    caption:
      en: "Compare the two timelines in panel 2. The orange reasoning intervals disappear from the lower timeline, leaving the arm and ball moving together. Panel 3 shifts the gripper target with each new ball path."
      ko: "②의 두 시간축을 비교하면 아래쪽에는 주황색 추론 시간이 빠지고 팔과 공이 함께 움직인 시간만 남는다. ③에서는 공의 경로를 바꿀 때마다 gripper 목표도 옮긴다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.32909v1#page=2
  - image: /paper/p/2612.32909/images/tsaf-tasks.webp
    alt:
      en: "The same three tasks in simulation above and on a PiPER arm below, with successive object positions overlaid."
      ko: "위는 시뮬레이션, 아래는 실물 PiPER에서 수행한 세 과제다. 물체가 시간에 따라 이동한 위치가 겹쳐 보인다."
    caption:
      en: "In the middle column the arm releases a cube into a moving basket. In the right column the arm holds the basket and must move it under the ball before the second bounce."
      ko: "가운데 열에서는 팔이 이동하는 바구니로 큐브를 던진다. 오른쪽 열에서는 팔이 바구니를 들고 공이 두 번째로 튀기 전에 공 아래로 이동한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.32909v1#page=4
  - image: /paper/p/2612.32909/images/tsaf-intervals.webp
    alt:
      en: "Rolling Ball demonstration success and total token use at seven fixed intervals, with dashed lines for adaptive timing."
      ko: "Rolling Ball에서 고정 간격 일곱 개의 시연 성공률과 총 토큰 사용량을 실선으로, 간격을 매번 고른 결과를 점선으로 표시했다."
    caption:
      en: "Read both panels at 0.3 s. The fixed interval gives one more catch in 20 attempts than adaptive timing, at a higher total token cost. The horizontal axis is simulated motion per command."
      ko: "양쪽에서 가로축 0.3초 지점을 보면 간격을 고정했을 때 20회 중 한 번 더 성공했지만 토큰도 더 썼다. 가로축은 명령 한 번에 시뮬레이션을 진행한 시간이다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.32909v1#page=5
---

## At a Glance

- **Problem.** The agent takes a median 5.6 seconds to choose one command. A ball rolling at 60 cm/s can pass the interception point before the command arrives.
- **Contribution.** Think Slow, Act Fast (TSAF) lets the agent demonstrate the catch in MuJoCo and trains a visuomotor policy to perform it on a physical arm.
- **Novelty.** The agent chooses both the gripper motion and when to look again. Physics pauses during reasoning. The student learns to predict actions for the time its output will reach the robot.
- **Evidence.** In 20 real trials per task, the policy caught 15 rolling balls, landed 13 cubes in a moving basket and caught 9 bouncing balls. Direct agent control scored zero on all three tasks.
- **Limitation.** Each task needs a reconstruction of the moving object. On Bouncing Ball, removing the simulated background from the camera input cost all nine catches.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How can a missed catch teach a successful one?

The Rolling Ball recording can show a failed grasp or a stationary arm. What matters is where the ball goes and when it gets there. At a steady 60 cm/s, a 100 ms timing error puts the ball 6 cm from the expected point. [Introduction](https://arxiv.org/pdf/2612.32909v1#page=1) · [Task definition](https://arxiv.org/pdf/2612.32909v1#page=3)

A coding agent takes a short recording from calibrated cameras, the robot geometry and a task prompt. It writes and runs MuJoCo code, compares rendered views with the recording and revises the scene. For Rolling Ball it fits the motion first, then aligns the cameras. Mean structural similarity (SSIM) across three views rises from 0.685 to 0.849 in 63 iterations. The largest jump, from 0.715 to 0.840 at iteration 48, comes from matching color and exposure. Image similarity alone says little about the accuracy of the predicted arrival time. [Fig. 2](https://arxiv.org/pdf/2612.32909v1#page=3) · [§V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

Now Codex running GPT-6.2 Astra sees the camera images and the ball’s 3D position. It returns a target pose for the end effector, a gripper opening and an interval Δt in multiples of 20 ms. An inverse kinematics solver converts the pose to joint targets. The arm tracks them while the ball rolls for exactly Δt of simulated time. Both stop while the agent inspects the next observation. Its median 5.6 seconds of reasoning per decision leave no gap in the recorded trajectory. [§III-B](https://arxiv.org/pdf/2612.32909v1#page=2) · [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

In Fig. 1 the gripper waits, reaches, closes and lifts. The agent tends to choose long intervals while waiting, then shorter intervals to adjust the reach and time the closure. The paper gives no command-by-command timings. A successful catch requires lifting the ball clear of the table without dropping it. [Fig. 1](https://arxiv.org/pdf/2612.32909v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=3) · [§V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

### What changes when the ball rolls faster?

The authors collect **20 successful demonstrations per task**. They vary the rolling ball’s starting point within a 4 cm radius, heading by up to 8° and speed by up to 12%. A faster ball gets farther ahead as time passes. Shifting the entire reach by one fixed distance would align the fingers with it at only one instant.

TSAF therefore recomputes the gripper target at every time t using `T′EEF(t) = T′obj(t) Tobj(t)⁻¹ TEEF(t)`. The last two factors describe where the gripper was relative to the original object. The first carries that offset and orientation into the new scene. The system solves inverse kinematics again and executes the targets in simulation. Actual contact still depends on tracking accuracy. [§III-C](https://arxiv.org/pdf/2612.32909v1#page=3)

For Moving Basket the authors change the center and radius of the circular path by up to 3 cm and add smooth radial deviations up to 1 cm. For Bouncing Ball they keep the launch point fixed and sample a horizontal velocity perturbation uniformly within a disk of radius 0.10 m/s. This brings the dataset to **1,000 trajectories per task** without further agent calls. The authors omit the attempt count for the original 20 successes. [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

### Which prediction can still reach the robot?

The student learns from the recorded motion. Two frames per camera show how the ball moved. At deployment, the student receives neither the teacher’s 3D object position nor its reasoning. [§§III-D–E](https://arxiv.org/pdf/2612.32909v1#page=3) · [Training and execution](https://arxiv.org/pdf/2612.32909v1#page=4)

| Stage | Data and computation |
| --- | --- |
| Observe | Two RGB frames per camera, 0.1 s apart. Overhead and side views are 96 × 120 pixels each, wrist views 72 × 120. Robot state supplies six joint angles and the gripper opening. |
| Encode | Train ResNet-18 from scratch with GroupNorm and spatial softmax. Apply random crops and photometric changes during training. |
| Predict | Condition a flow model on vision and robot state. Ten Euler integration steps generate a 16 × 7 action chunk. Each row gives six joint targets and one gripper target at 30 Hz. |
| Train | Sample scenes uniformly with batch size 64. Rolling Ball and Moving Basket each get 20,000 updates, Bouncing Ball 10,000. |

Flow matching teaches the model a velocity field that moves samples toward demonstrated action sequences. Ten integration steps refine one prediction internally. Its sixteen rows describe motion in physical time. The paper omits the interpolation path, loss weighting and feature fusion details. [§III-D](https://arxiv.org/pdf/2612.32909v1#page=3)

For a training query at t, TSAF samples a delay per camera and uses only frames available by t. The target sequence starts at t plus the expected inference delay. On the real setup, camera delay is 40–70 ms and inference on an RTX 3090 takes about 110 ms. For example, with 50 ms of camera delay and 110 ms of inference, the ball travels 9.6 cm at 60 cm/s. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3) · [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

The robot requests a chunk every frame, with four requests in flight. Each chunk starts three frames, or 100 ms, after its request. If a chunk arrives after 110 ms, its first target was due 10 ms ago and the controller discards it. The controller averages overlapping predictions for each remaining timestamp. It streams motion-limited targets at 100 Hz, two frames ahead to compensate for tracking lag. Cameras still produce fresh images at 30 fps. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3) · [Real-time execution](https://arxiv.org/pdf/2612.32909v1#page=4)

Before encoding, TSAF compares RGB pixels with a reference image of the empty workspace. Differences below a threshold trigger replacement with simulated background pixels. Larger changes preserve the real arm and ball. This assumes a static background. The paper omits the threshold value. [Background patching](https://arxiv.org/pdf/2612.32909v1#page=3)

## Evidence

### What counted as a catch?

The authors ran their three tasks on a single six-axis AgileX PiPER arm with a parallel gripper, two external Logitech C270 cameras and a FIT0729 wrist camera. In Moving Basket the gripper starts with a cube. The cube must land and stay in the circling basket. In Bouncing Ball the gripper holds the basket. It must catch and retain the ball before the ball touches the table a second time. [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.32909v1#page=4)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

Each cell gives **physical successes in 20 trials**, calculated from the percentages in [Table I](https://arxiv.org/pdf/2612.32909v1#page=4). The direct agent kept its simulation observation and command interface while the real objects kept moving.

| Real PiPER | Rolling Ball | Moving Basket | Bouncing Ball |
| --- | ---: | ---: | ---: |
| Direct agent | 0 | 0 | 0 |
| Agentic RL, 1× tokens | 0 | 10 | 0 |
| Agentic RL, 3× tokens | 0 | 1 | 0 |
| TSAF without trajectory augmentation | 10 | 9 | 4 |
| TSAF without background patching | 14 | 9 | 0 |
| **Full TSAF** | **15 (75%)** | **13 (65%)** | **9 (45%)** |

Trajectory augmentation added 25, 20 and 25 percentage points respectively. Patching added only one catch on Rolling Ball but nine on Bouncing Ball. The authors point to moving shadows from a ball released overhead. The ablation changes the background treatment for the whole frame, so it cannot isolate the effect of shadows alone. Six experienced teleoperators averaged 38% on Rolling Ball in a separate test with no reported trial count. [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.32909v1#page=5)

### Does the best simulator result transfer?

In Agentic RL the frontier agent chooses a reinforcement learning algorithm, designs a reward and trains an RGB policy with access to privileged simulator state during development. Given the same token budget as the demonstrator, its Moving Basket policy waited at one spot to drop the cube. TSAF followed the basket and tossed the cube toward its future position. Both strategies can pass the same end condition. [§IV-C](https://arxiv.org/pdf/2612.32909v1#page=4) · [§V-A](https://arxiv.org/pdf/2612.32909v1#page=5)

Tripling the agent token budget raised simulated Moving Basket success from 37% to 95% while real success fell from 10/20 to 1/20. The authors suspect the policy exploited simulator details. They do not identify the specific discrepancy or report the simulation trial count. Matching agent tokens also leaves the cost of training the policies unconstrained. [§V-A](https://arxiv.org/pdf/2612.32909v1#page=5)

### Did shorter intervals produce better demonstrations?

In a separate MuJoCo experiment, each of seven fixed intervals and the adaptive rule got 20 Rolling Ball attempts. The agent succeeded 12 times at a fixed 0.3 s interval (60%) and 11 times with adaptive timing (55%). The graph shows about 6.6 million tokens at 0.3 s versus 5.83 million for adaptive timing. At 0.5 s the agent spent even fewer tokens but succeeded only 7 times. Adaptive timing came within one catch of the best fixed interval without manual tuning. The study leaves open whether this choice improves the student on hardware. [Fig. 4 and §V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

{% assign intervals = page.figures[2] %}
{% include paper-figure.html figure=intervals lang="en" %}

[RUABench’s moving egg carton](/paper/p/2612.25287/) illustrates how a pause can hide a missed deadline when evaluating a robot-use agent. TSAF uses that pause to create training examples. The physical test then puts the student under the actual deadline.

## Further Analysis

For a time-critical grasp, I would keep TSAF’s distinction between when an observation becomes available and when the resulting target is due. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3)

**Limitation (authors).** Deformable objects complicate reconstruction, and moving clutter or complex lighting can defeat the background test. [§VI](https://arxiv.org/pdf/2612.32909v1#page=5)

**Proposed check.** Train two policies on the same Rolling Ball trajectories with identical camera delays, starting the target chunk at the query time or three frames later. Compare the timing of gripper closure relative to ball arrival and the fraction of lifts that retain the ball at matched speeds.

### Related Papers

- [How Thinking Faster moves control into a Python function between simulated bicycle rides](/paper/p/2612.06920/)
- [How DEHP chooses when to observe again during policy execution (in Korean)](/paper/briefs/dehp/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 에이전트가 명령 하나를 고르는 데 걸린 시간의 중앙값은 5.6초다. 초속 60 cm로 구르는 공은 명령이 도착하기 전에 잡으려던 지점을 지나칠 수 있다.
- **기여.** Think Slow, Act Fast(TSAF)에서는 에이전트가 MuJoCo에서 공을 잡는 시연을 만들고, 그 동작을 학습한 visuomotor policy가 실물 로봇을 제어한다.
- **Novelty.** 추론 중에는 시뮬레이션을 멈춘다. 에이전트는 gripper의 동작과 다음에 관측할 시점을 함께 정한다. 학생 policy는 예측 결과가 로봇에 도착할 시점에 맞춰 동작을 학습한다.
- **검증.** 실물에서 과제마다 20회씩 시도해 구르는 공 잡기 15회, 이동하는 바구니에 큐브 넣기 13회, 튀는 공 받기 9회에 성공했다. 에이전트가 직접 제어하면 세 과제 모두 0회였다.
- **한계.** 과제마다 물체의 움직임을 시뮬레이션에 재현해야 한다. 실물 영상의 배경을 시뮬레이션 배경으로 바꾸지 않으면 튀는 공을 한 번도 받지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 공을 놓친 영상에서 어떻게 성공 시연을 얻을까?

Rolling Ball을 녹화할 때 로봇이 공을 놓쳐도 된다. 팔을 가만히 둔 채 공만 굴려도 된다. 중요한 것은 공이 테이블의 어느 지점을 언제 지나가느냐다. 초속 60 cm로 일정하게 구르는 공이라면 시점을 100 ms만 잘못 짚어도 위치가 6 cm 어긋난다. [서론](https://arxiv.org/pdf/2612.32909v1#page=1) · [과제 정의](https://arxiv.org/pdf/2612.32909v1#page=3)

코딩 에이전트는 보정한 카메라로 찍은 짧은 영상, 로봇의 형상 정보, 과제를 설명한 프롬프트를 받는다. MuJoCo에서 장면을 구성하는 코드를 작성해 실행하고, 렌더링한 화면과 실물 영상을 비교하면서 코드를 수정한다. Rolling Ball에서는 공이 구르는 경로를 먼저 맞추고 카메라 위치와 방향을 조정했다. 카메라 세 대에서 실물과 시뮬레이션 영상의 구조적 유사도(SSIM)를 평균한 값은 63회에 걸쳐 0.685에서 0.849로 올랐다. 가장 크게 오른 때는 색과 노출을 맞춘 48회차였다. 이때 0.715에서 0.840으로 뛰었다. SSIM만으로는 공의 도착 시각을 얼마나 정확히 재현했는지 알기 어렵다. [Fig. 2](https://arxiv.org/pdf/2612.32909v1#page=3) · [§V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

이제 GPT-6.2 Astra를 사용하는 Codex가 카메라 영상과 공의 3차원 위치를 보고 시연을 만든다. 한 번에 말단 장치의 목표 위치와 방향, gripper를 벌릴 폭, 다음 관측까지 진행할 시간 Δt를 정한다. Δt는 20 ms의 정수배다. 역기구학으로 말단의 목표 자세를 관절별 목표로 바꾸면 팔이 이를 따라가는 동안 공도 Δt만큼 구른다. 다음 관측을 보고 에이전트가 판단하는 동안에는 팔과 공이 함께 멈춘다. 한 번 판단하는 데 걸린 시간의 중앙값은 5.6초지만, 기록된 궤적에는 그만큼 기다리는 구간이 생기지 않는다. [§III-B](https://arxiv.org/pdf/2612.32909v1#page=2) · [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

Fig. 1 가운데 아래쪽 사진을 보면 처음에는 공을 기다리다가 손을 뻗고 gripper를 닫아 공을 들어 올린다. 에이전트는 대기 중에 Δt를 길게 잡다가 공이 가까워지면 간격을 줄여 손을 뻗을 위치와 gripper를 닫을 시점을 자주 조정했다. 명령별 Δt는 공개되지 않았다. 공을 테이블에서 들어 올리다가 놓치면 실패다. [Fig. 1](https://arxiv.org/pdf/2612.32909v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=3) · [§V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

### 공이 더 빨라지면 손의 경로를 어떻게 바꿀까?

저자들은 **과제별로 성공한 시연 20개**를 모았다. Rolling Ball은 출발점을 반경 4 cm 안에서 옮기고, 진행 방향을 최대 8°, 속도를 최대 12% 바꿨다. 공의 속도를 높이면 시간이 갈수록 원래 공보다 더 앞서 나간다. 손의 궤적 전체를 일정한 거리만큼 옮겨서는 한순간에만 위치가 맞는다.

그래서 TSAF는 매 시각 t에 gripper의 목표 자세를 다시 계산한다. 논문의 식은 `T′EEF(t) = T′obj(t) Tobj(t)⁻¹ TEEF(t)`다. 오른쪽 두 항을 곱하면 원래 공을 기준으로 본 gripper의 자세가 나온다. 여기에 왼쪽의 새 물체 자세를 곱하면 변경한 장면에서 gripper가 도달할 목표를 얻는다. 다시 역기구학을 풀어 관절별 목표를 구하고 시뮬레이션에서 실행한다. 실제 접촉은 팔이 이 목표를 얼마나 잘 따라가느냐에도 달렸다. [§III-C](https://arxiv.org/pdf/2612.32909v1#page=3)

Moving Basket에서는 바구니가 그리는 원의 중심과 반지름을 최대 3 cm 바꾸고, 반지름 방향으로 최대 1 cm씩 부드럽게 경로를 변형했다. Bouncing Ball에서는 공을 놓는 위치는 고정한 채 수평 초기 속도에 더할 값을 반경 0.10 m/s인 원판 안에서 균일하게 뽑았다. 이렇게 에이전트를 더 호출하지 않고 **과제당 궤적을 1,000개로** 늘렸다. 처음에 성공 시연 20개를 얻을 때까지 몇 번 시도했는지는 적혀 있지 않다. [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

### 예측이 도착했을 때 아직 실행할 수 있는 목표는 무엇일까?

학생 policy는 세 카메라에서 각각 두 프레임을 받아 그사이 공이 어떻게 움직였는지 본다. 시연에 기록한 로봇 동작이 학습 신호다. 시연을 만들 때 쓴 공의 3차원 좌표나 에이전트의 추론 과정은 실물 policy의 입력에서 빠진다. [§§III-D–E](https://arxiv.org/pdf/2612.32909v1#page=3) · [학습과 실행 설정](https://arxiv.org/pdf/2612.32909v1#page=4)

| 단계 | 입력과 계산 |
| --- | --- |
| 관측 | 카메라별로 0.1초 간격의 RGB 영상 두 장을 쓴다. 위와 옆에서 찍은 영상은 각각 96 × 120, 손목 영상은 72 × 120 픽셀이다. 로봇 상태로 관절 각도 6개와 gripper가 벌어진 폭을 받는다. |
| 인코딩 | GroupNorm과 spatial softmax를 사용하는 ResNet-18을 처음부터 학습한다. 학습 중 무작위로 영상을 잘라 쓰고 밝기 등 영상 특성을 바꾼다. |
| 예측 | 영상 특징과 로봇 상태를 조건으로 flow 모델이 Euler 적분 10회로 16 × 7 크기의 action chunk를 만든다. 각 행에는 30 Hz로 실행할 관절 목표 6개와 gripper 목표 1개가 들어 있다. |
| 학습 | 장면을 균일하게 뽑고 batch size는 64로 둔다. Rolling Ball과 Moving Basket은 각각 20,000회, Bouncing Ball은 10,000회 업데이트한다. |

Flow matching에서는 샘플을 시연의 동작 시퀀스 쪽으로 옮기기 위한 속도장을 학습한다. 적분 10회는 하나의 예측을 만드는 내부 계산이고, 출력의 16개 행은 로봇이 시간 순서대로 실행할 동작이다. 정확한 보간 경로, loss 가중치, 영상 특징과 로봇 상태를 결합하는 방식은 논문에 명시되지 않았다. [§III-D](https://arxiv.org/pdf/2612.32909v1#page=3)

학습 샘플에서 예측을 요청하는 시각을 t라고 하자. 카메라마다 지연 시간을 뽑고 t까지 도착했을 영상만 입력으로 쓴다. 정답으로 쓸 동작은 t에 예상 inference 시간을 더한 시점부터 가져온다. 실물에서 카메라 지연은 40–70 ms, RTX 3090에서 inference는 약 110 ms다. 예를 들어 카메라 지연이 50 ms라면 촬영부터 결과 도착까지 160 ms가 걸린다. 그동안 초속 60 cm로 계속 구르는 공은 9.6 cm 이동한다. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3) · [§IV-B](https://arxiv.org/pdf/2612.32909v1#page=4)

로봇은 프레임마다 새 action chunk를 요청하고 요청 네 건을 동시에 처리한다. 각 chunk의 첫 목표 시각은 요청으로부터 세 프레임 뒤인 100 ms다. 예측 결과가 110 ms 뒤에 도착하면 첫 목표의 실행 시각이 이미 10 ms 지났으므로 제어기는 그 목표를 버린다. 같은 시각에 쓸 목표가 여러 chunk에 있으면 예측값을 평균한다. 제어기는 움직임에 제한을 두고 목표를 100 Hz로 전송한다. 추종 지연을 보상하려고 두 프레임 앞서 보낸다. 카메라는 여전히 각각 30 fps로 촬영한다. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3) · [실시간 실행](https://arxiv.org/pdf/2612.32909v1#page=4)

실물 영상을 인코딩하기 전에는 각 픽셀의 RGB 값을 빈 작업대 영상의 같은 위치와 비교한다. 차이가 임계값보다 작으면 시뮬레이션 배경으로 바꾸고, 차이가 충분히 큰 곳에서는 실제 팔과 공의 모습을 남긴다. 작업대의 다른 부분은 움직이지 않는다는 가정이 필요하다. 논문에는 임계값의 수치가 없다. [Background patching](https://arxiv.org/pdf/2612.32909v1#page=3)

## 검증 결과

### 세 과제에서 무엇을 성공으로 셌을까?

저자들이 설계한 세 과제에는 6자유도 AgileX PiPER 팔 하나와 평행 gripper, 외부 Logitech C270 카메라 두 대, 손목에 단 FIT0729 한 대를 썼다. Moving Basket에서는 gripper가 큐브를 쥐고 시작한다. 원을 그리며 움직이는 바구니에 큐브가 떨어진 뒤 안에 남아야 한다. Bouncing Ball에서는 gripper가 바구니를 든다. 공이 두 번째로 테이블에 닿기 전에 바구니로 받고 놓치지 않아야 한다. [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.32909v1#page=4)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

각 칸은 [Table I](https://arxiv.org/pdf/2612.32909v1#page=4)의 백분율에서 환산한 **실물 20회 중 성공 횟수**다. 직접 제어 조건의 에이전트는 시뮬레이션에서 시연을 만들 때와 같은 관측과 명령 형식을 썼다. 판단하는 동안에도 실제 물체는 계속 움직였다.

| 실물 PiPER | Rolling Ball | Moving Basket | Bouncing Ball |
| --- | ---: | ---: | ---: |
| 에이전트 직접 제어 | 0 | 0 | 0 |
| Agentic RL, 토큰 1배 | 0 | 10 | 0 |
| Agentic RL, 토큰 3배 | 0 | 1 | 0 |
| TSAF에서 궤적 증강 제외 | 10 | 9 | 4 |
| TSAF에서 배경 교체 제외 | 14 | 9 | 0 |
| **TSAF 전체** | **15 (75%)** | **13 (65%)** | **9 (45%)** |

궤적 증강을 적용했을 때 success rate는 왼쪽부터 각각 25, 20, 25%p 높았다. 배경 교체로 늘어난 성공 횟수는 Rolling Ball에서 1회, Bouncing Ball에서 9회였다. 저자들은 위에서 떨어뜨린 공의 그림자가 움직이는 점에 주목한다. 이 실험에서는 화면 전체의 배경 처리 방식을 바꿨으므로 그림자만의 영향은 분리하기 어렵다. 별도 실험에서 숙련자 6명이 원격 조작으로 Rolling Ball을 수행했을 때 평균 성공률은 38%였다. 시도 횟수는 보고하지 않았다. [§IV-A](https://arxiv.org/pdf/2612.32909v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.32909v1#page=5)

### 시뮬레이션에서 더 잘하면 실물에서도 더 잘할까?

Agentic RL에서는 에이전트가 강화학습 알고리즘을 고르고 보상을 설계해 RGB 입력을 받는 policy를 학습한다. 개발 중에는 시뮬레이터 내부 상태에도 접근할 수 있다. TSAF의 시연 수집과 같은 토큰 예산을 줬을 때 Moving Basket에서 RL policy는 한곳에서 바구니를 기다리다 큐브를 떨어뜨렸다. TSAF는 바구니를 따라가면서 큐브가 떨어질 때 바구니가 있을 곳을 향해 던졌다. 두 전략 모두 최종 성공 조건을 충족할 수 있다. [§IV-C](https://arxiv.org/pdf/2612.32909v1#page=4) · [§V-A](https://arxiv.org/pdf/2612.32909v1#page=5)

에이전트의 토큰 예산을 세 배로 늘리자 Moving Basket의 시뮬레이션 성공률은 37%에서 95%로 올랐고, 실물에서는 20회 중 성공 횟수가 10회에서 1회로 줄었다. 저자들은 RL policy가 시뮬레이터에만 존재하는 특성을 이용했을 가능성을 제기했다. 어떤 차이가 원인이었는지와 시뮬레이션의 시행 횟수는 밝히지 않았다. 토큰 예산만으로는 policy 학습에 든 계산 비용까지 비교하기 어렵다. [§V-A](https://arxiv.org/pdf/2612.32909v1#page=5)

### 더 자주 판단하면 성공 시연을 더 많이 얻을까?

별도의 MuJoCo 실험에서 고정 간격 일곱 가지와 매번 간격을 고르는 방식을 두고 Rolling Ball을 각각 20회 시도했다. 간격을 0.3초로 고정했을 때 12회(60%), 에이전트가 간격을 직접 골랐을 때 11회(55%) 성공했다. 그래프에서 읽은 총 토큰 사용량은 0.3초 고정이 약 660만 개, 직접 고른 경우가 583만 개였다. 0.5초로 고정하면 토큰은 더 적게 들지만 7번만 성공했다. 에이전트가 매번 간격을 고르면 사전에 조정할 필요 없이 가장 좋은 고정 간격과 한 번 차이였다. 이 선택이 실물에서 학생 policy의 성공률도 높이는지는 확인되지 않았다. [Fig. 4와 §V-C](https://arxiv.org/pdf/2612.32909v1#page=5)

{% assign intervals = page.figures[2] %}
{% include paper-figure.html figure=intervals lang="ko" %}

[RUABench에서 달걀 포장판을 놓친 사례](/paper/p/2612.25287/)를 보면 로봇 에이전트를 평가할 때 추론 중 시뮬레이션을 멈추면 시간 제약이 어떻게 가려지는지 알 수 있다. TSAF는 시연을 만들 때 이 정지 구간을 활용한다. 학습한 policy가 제시간에 움직이는지는 실물에서 평가한다.

## 추가 분석

필자는 공을 제때 잡도록 policy를 학습할 때 관측이 도착한 시각과 그 관측으로 예측한 동작을 실행할 시각을 구분하는 TSAF의 설계를 활용하겠다. [§III-E](https://arxiv.org/pdf/2612.32909v1#page=3)

**한계(저자).** 변형되는 물체는 움직임을 재현하기 어렵고, 주변 물체가 많이 움직이거나 조명이 복잡하면 배경을 가려내기 어려워진다. [§VI](https://arxiv.org/pdf/2612.32909v1#page=5)

**확인 제안.** 같은 Rolling Ball 궤적과 카메라 지연을 쓰되 정답 chunk를 요청 시점부터 학습하는 조건과 세 프레임 뒤부터 학습하는 조건을 비교한다. 공의 속도를 맞추고 공이 도착한 시각과 gripper가 닫힌 시각의 차이, 공을 놓치지 않고 들어 올린 비율을 함께 측정한다.

### 관련 논문

- [Thinking Faster가 자전거 주행을 마친 뒤 Python 제어 코드를 고쳐 다음 주행에 쓰는 방식](/paper/p/2612.06920/)
- [DEHP가 policy 실행 중 다음 관측을 받을 시점을 정하는 방법](/paper/briefs/dehp/)
