---
layout: paper-brief
nav_exclude: true
section: paper
title: "Who Decides the Next Move? Phase-Aware Decision Allocation for Efficient Robot-Use Agents"
description: "PhaseRUA cut mean time by 29.66% against Robo-Harness K1 on LIBERO-PRO. Why did adding its placement skill save reasoning tokens yet take 20 seconds longer?"
paper_id: arxiv:2612.48877
permalink: /paper/p/2612.48877/
comment_id: paper-2612.48877
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Jinghong Xu", "Shengdong Du", "Xiuwen Yi", "Jie Hu", "Yan Yang", "Tianrui Li"]
affiliations: ["School of Computing and Artificial Intelligence, Southwest Jiaotong University", "Engineering Research Center of Sustainable Urban Intelligent Transportation, Ministry of Education, Chengdu, China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.48877v1"
aliases: ["PhaseRUA", "Who Decides the Next Move? Phase-Aware Decision Allocation for Robot-Use Agents"]
resource_links:
  - label: PDF
    url: "https://arxiv.org/pdf/2612.48877v1"
summary: "PhaseRUA lets a local skill lower a bowl and check for support, then asks a vision-language model whether to let go. On 120 matched LIBERO-PRO starts it recorded 113 successes against Robo-Harness K1’s 112 and cut mean episode time from 10:55 to 7:41."
summary_ko: "PhaseRUA에서는 그릇을 내리며 바닥이 그릇을 받치는지 확인하는 일은 로봇의 placement skill이 맡고, 그리퍼를 열지는 vision-language model이 결정한다. LIBERO-PRO에서 초기 상태를 맞춘 120회 중 PhaseRUA는 113회, Robo-Harness K1은 112회 성공했고 평균 소요 시간은 10분 55초에서 7분 41초로 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.3d-perception, contribution.method, contribution.system, artifact.controller, system.rua, family.vlm, agent.tool-use, goal.inference-acceleration, goal.compute-efficiency]
featured_tags: [system.rua, agent.skill-library, agent.self-verification, bench.libero-pro, metric.latency]
conditions:
  - label: "PhaseRUA · DeepSeek-V4.1-Flash-1214, low effort · 60 LIBERO-PRO tasks, initial states 0 and 1"
    source: "§§3.1–3.4 and 4.1–4.2, Fig. 2, Tables 1–2, Appendix A.3"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, system.hierarchical-policy, role.planner, role.controller, role.executor, role.verifier, agent.subgoal-planning, agent.skill-library, agent.self-verification, agent.failure-recovery, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, exposure.zero-shot, transfer.cross-task-transfer, modality.language, cameraview.multi-view, action.discrete-skill, action.cartesian-pose, action.cartesian-delta, action.gripper-command, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, task.grasping, task.pick-and-place, scenario.multi-stage, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.point-cloud, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, granularity.end-effector, reference.tcp, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "Robo-Harness K1 · same VLM and effort · 120 paired LIBERO-PRO starts"
    source: "§1, Fig. 1a, §§4.1–4.2, Tables 1–2"
    tags: [methodrole.baseline, role.planner, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, exposure.zero-shot, task.grasping, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Initial state 0 · K1 versus phases with no learned skills · 60 starts per configuration"
    source: "§4.3, Fig. 1b, Tables 3–4"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, agent.subgoal-planning, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Initial state 0 · phases plus grasp skill · 60 starts"
    source: "§§3.3.1 and 4.3, Tables 3–4"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, agent.skill-library, task.grasping, mechanism.regression, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Initial state 0 · phases plus placement skill using geometry cached at K1 closure · 60 starts"
    source: "§§3.3.2 and 4.3, Tables 3–4"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, agent.skill-library, task.pick-and-place, inference.reranking, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Initial state 0 · PhaseRUA with both skills · 60 starts reused from the main experiment"
    source: "§4.3, Fig. 1b, Tables 3–4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, agent.skill-library, task.grasping, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Grasp-point regression · 2,024 retained examples from randomized MuJoCo scenes"
    source: "§3.3.1, Eq. 4, Appendix A.1"
    tags: [methodrole.proposed-method, task.grasping, morphology.two-finger, sim.mujoco, datasource.synthetic-data, datasource.simulation-data, collectionmethod.synthetic-generation, mechanism.regression, fusion.concatenation, backbone.cnn, backbone.mlp, learning.supervised-learning, annotation.action-label, frame.world-frame, split.object-split, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Placement scorer · four-DoF gripper in MuJoCo · 36,696 candidate records"
    source: "§3.3.2, Eqs. 5–6, Appendix A.2, Eq. A1"
    tags: [methodrole.proposed-method, task.pick-and-place, sim.mujoco, frame.end-effector-frame, frame.world-frame, datasource.simulation-data, datasource.synthetic-data, collectionmethod.synthetic-generation, learning.supervised-learning, backbone.mlp, inference.reranking, annotation.success-label, annotation.preference-label, repro.hyperparameters]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Separate cost estimation · 7,488 MuJoCo simulations with seven-axis Panda dynamics from robosuite"
    source: "§3.3.2, Appendix A.2"
    tags: [methodrole.proposed-method, task.pick-and-place, sim.mujoco, envframework.robosuite, armmodel.franka-panda, armcount.single-arm, datasource.simulation-data, datasource.synthetic-data, collectionmethod.synthetic-generation]
  - label: "Auxiliary reference pose scorer · eight candidates per synthetic grasp across 3,180 initial states"
    source: "§3.3.2, Appendix A.3"
    tags: [methodrole.proposed-method, task.pick-and-place, datasource.synthetic-data, collectionmethod.synthetic-generation, learning.supervised-learning, annotation.preference-label, inference.reranking]
figures:
  - image: /paper/p/2612.48877/images/figure-2.png
    alt:
      en: "Scene and wrist views, an eight-phase plan for placing a bowl on a plate and the sequence of controller, skill and model decisions."
      ko: "그릇을 접시에 놓는 장면과 손목 영상, 여덟 단계의 계획, controller와 skill, 모델 사이에서 판단을 주고받는 순서."
    caption:
      en: "Trace the lower row from Align and grasp to Held? and from Place to Release? The plan and camera views come from recorded episodes. The colored paths illustrate which component should act."
      ko: "아래에서 Align and grasp가 Held?로, Place가 Release?로 이어지는 지점을 보자. 계획과 영상은 기록된 episode에서 가져왔고 색으로 구분한 경로는 각 구간을 누가 맡는지 설명한다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.48877v1#page=4"
  - image: /paper/p/2612.48877/images/figure-1.png
    alt:
      en: "A recorded Robo-Harness K1 grasp with six model calls, a skill illustration and a plot of reasoning tokens per call against calls per episode."
      ko: "모델을 여섯 번 호출한 Robo-Harness K1의 grasp 실행 기록, skill의 동작 예시, episode당 호출 수와 호출당 추론 토큰을 비교한 그래프."
    caption:
      en: "In panel b, follow the blue arrow down and to the right. Introducing phases increases the call count while reducing reasoning per call. The plotted means match the initial-state-0 ablation in Table 4."
      ko: "오른쪽 그래프에서 파란 화살표는 오른쪽 아래로 향한다. 단계를 나누면 호출은 늘어도 한 번에 쓰는 추론 토큰이 줄어든다. 좌표는 Table 4의 초기 상태 0 실험 평균과 일치한다."
    locator: "Fig. 1 · PDF p. 2"
    source: "https://arxiv.org/pdf/2612.48877v1#page=2"
---

## At a Glance

- **Problem.** A robot can call a vision-language model (VLM) six times just to grasp a bowl. Deciding when to let go poses a harder question. Is the bowl resting on the basket floor or caught on the rim?
- **Contribution.** PhaseRUA lets a controller correct motion and two learned skills handle grasping and placement. The VLM chooses the target and reviews the evidence before release.
- **Novelty.** The executor groups actions that share an objective and restricts the available tools. One skill can align, close and test the grip using vision and robot state alone.
- **Evidence.** Across 120 paired LIBERO-PRO simulations, PhaseRUA succeeded 113 times and Robo-Harness K1 succeeded 112 times. Mean episode time fell from 10 minutes 55 seconds to 7 minutes 41 seconds.
- **Limitation.** The evaluation covers two starts per task. It leaves open how reliably a physical gripper could distinguish support from a snag.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where should a grasp end?

A gripper closes on the lip of a bowl and rises. Should the arm start moving sideways? The fingers may have slid off on the way up. In the sequence recorded for Robo-Harness K1, the agent called the VLM six times just to get this far. It measured depth twice, aligned the gripper, lowered it, closed it and tried a short lift. PhaseRUA gives the VLM two jobs around that sequence. It identifies the bowl and then checks whether the bowl came up with the fingers. [§1](https://arxiv.org/pdf/2612.48877v1#page=1) · [Fig. 1a](https://arxiv.org/pdf/2612.48877v1#page=2)

The destination in Fig. 2 is a plate. Using the instruction, views of the scene and from the wrist, and perception tool outputs, the VLM records the regions it can identify and any unresolved references. It proposes an ordered plan. Each phase has an operation, an objective with roles such as bowl and plate, an execution mode assigned by the executor, and a condition for advancing. Alignment and grasp share a single *execution interval*. Both serve the last objective in that interval, a secure hold. Placement ends its own interval because the decision to let go needs evidence collected while lowering the bowl. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.48877v1#page=3)

At each decision the executor considers the interval objective, whether the gripper holds an object, the skills tried so far and the remaining motion budget. It offers the VLM a subset of tools. A perception query can update the observation without moving anything. One grasp call can run up to 220 control steps. After three consecutive queries fail to produce a valid current region, the VLM gains access to the standard tools for fine adjustments. [Fig. 2 and Eq. 2](https://arxiv.org/pdf/2612.48877v1#page=4) · [Appendix A.3](https://arxiv.org/pdf/2612.48877v1#page=8)

### From a region ID to a test lift

The grasp skill receives the bowl’s region ID. If the arm partly hides the bowl and its identity is clear, the skill supplements the visible points with a point cloud saved before approach. It centers a local frame on the bounding rectangle of the upper contour and sets the origin height at the 97.5th percentile of point heights. The fingers close along the short axis of that rectangle. A nearly circular rim gives little guidance, so the controller keeps its current closing direction. [§3.3.1](https://arxiv.org/pdf/2612.48877v1#page=5)

| Input to the grasp network | Representation |
| --- | --- |
| 256 target points and 384 scene points | Separate pointwise networks use mean and max pooling to produce 48 values each. |
| Wrist RGB image at 32 × 32 pixels | Two convolutions and global averaging produce 24 values. |
| Shape and gripper state | Another 14 values bring the total to 134. |
| Prediction | Hidden layers of width 96 and 64 produce three normalized coordinates. |

In randomized MuJoCo scenes, a geometric expert attempted 2,048 grasps. The authors kept 2,024 examples. In the last ten steps the gripper had to stay closed and hold the object at least 30 mm above its starting height. Both fingers had to touch it in at least eight steps. Smooth L1 loss fits the expert point from the observation before the grasp. At execution, the predicted horizontal coordinates scale by the contour half-widths and rotate into the world frame. The vertical coordinate scales by 25 mm. The executor chooses the grasp side. [Eq. 4](https://arxiv.org/pdf/2612.48877v1#page=5) · [Appendix A.1](https://arxiv.org/pdf/2612.48877v1#page=7)

The controller aligns the midpoint of the finger pads, descends, closes and lifts to 66 mm above the grasp point. The VLM compares images and measurements from before closure, after closure and after the lift. An empty grasp calls for recovery. A secure grasp permits transport. For a concrete way of measuring that difference, see [how Robo-Pi checks the change in jar height at three wrist-camera pixels](/paper/p/2612.38661/). PhaseRUA leaves the VLM’s exact visual test unspecified. [§§3.3–3.4](https://arxiv.org/pdf/2612.48877v1#page=5)

During transport the VLM supplies a waypoint. By default the controller checks the latest tool center point against the target on the designated axes, with a 20 mm phase tolerance. A miss allows one correction of up to 30 mm per axis and 12 control steps. With the episode active and no grasp alarm, the executor advances even if some error remains. Now the placement skill has to work from where the bowl actually is. [Eq. 3](https://arxiv.org/pdf/2612.48877v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.48877v1#page=5) · [Appendix A.3](https://arxiv.org/pdf/2612.48877v1#page=8)

### How far off center should the gripper go?

Consider the paper’s second destination, a basket. Holding the bowl by its lip puts the center of the bowl to one side of the fingers. The skill uses the pose of the finger pads before closure to express the earlier point cloud in the gripper frame. It repeats that calculation with the current pose and point cloud. Matching surfaces give a horizontal offset from the midpoint of the pads to the object center. For each candidate yaw, the skill rotates that offset into world coordinates and subtracts it from the desired bowl position. If the bowl center lies 40 mm east of the fingers at the chosen yaw, the fingers should aim 40 mm west of the desired center. This distance illustrates the calculation. [§3.3.2, Eq. 5](https://arxiv.org/pdf/2612.48877v1#page=5)

The skill scores 231 poses spanning different wrist angles and offsets along the main axes of the target. Each gets 44 features, including projections along 16 horizontal directions, clearances, opening width and motion parameters. A network predicts a stability score **s**, a stricter score **q** and motion cost **c**. Its utility is **s × (0.8 + 0.2q) × (1 − 0.32c)**. A pose with low predicted stability has little to gain from cheap motion. [Eq. 6](https://arxiv.org/pdf/2612.48877v1#page=5)

To learn these scores, the authors reset a four-degree-of-freedom gripper in MuJoCo to the same grasp before trying each of 12 candidates. Across 3,058 starts this produced 36,696 records. The stable label requires support before release and a stable object in the target after retraction. The strict label also limits tilt before release to 10° and horizontal drift to 5 mm both just after opening and after retraction. To estimate joint-limit risk, drift and duration for the cost label, the authors ran 7,488 separate simulations using seven-axis Panda dynamics from robosuite. [Appendix A.2](https://arxiv.org/pdf/2612.48877v1#page=8)

Binary cross-entropy fits the three labels with weights 1, 0.75 and 0.8. Within a grasp, the authors also compare pairs whose target utilities differ by more than 0.015. A ranking loss penalizes the model for scoring the better candidate below the worse one. Each pair gets weight 0.25 plus the target gap. The normalized ranking term enters the loss with coefficient 0.32. This lets two stable placements teach the model which motion costs less. [Eq. A1](https://arxiv.org/pdf/2612.48877v1#page=8)

At deployment the full clearance test requires at least 3 mm each for the object, gripper and obstacles. A separate scorer chooses a reference from 45 poses. A qualifying reference caps how far the wrist may turn. If all poses fall short, alternatives must respect the reference rotation and avoid worsening any clearance deficit. The executor retains the reference if no alternative qualifies. Among near ties, smaller rotations, shorter travel and wider clearances help. These estimates cover the visible surfaces. [Appendix A.3, Eq. A2](https://arxiv.org/pdf/2612.48877v1#page=8)

### The bowl stops descending. Can the fingers open?

Placement has a budget of 240 control steps. Before probing, horizontal and vertical errors must each be within 3 mm and yaw error within 0.028 radians. The gripper stays closed.

The first downward probe requests 3 mm. A response below one quarter of the request reduces the next request to 0.6 mm. For example, descents of 0.5 mm and 0.1 mm fall below their respective thresholds of 0.75 mm and 0.15 mm. After two consecutive low responses, the controller checks that the pads lie between 6 mm below and 12 mm above the estimated contact height. If so, it applies a light preload once and checks that height changes by at most 1.2 mm. Horizontal position and gripper opening must pass too. [§3.4](https://arxiv.org/pdf/2612.48877v1#page=6) · [Appendix A.3](https://arxiv.org/pdf/2612.48877v1#page=8) · [Height check](https://arxiv.org/pdf/2612.48877v1#page=9)

Only an inconclusive probe with an *inside* goal triggers another geometric test. The controller estimates the basket opening from its upper rim and projects the bowl onto a horizontal plane. The smallest convex polygon enclosing those points is the bowl’s projected hull. The controller divides the part of that area inside the opening by the entire hull area. It also subtracts the estimated height of the bowl bottom from the rim height. Both checks use existing observations, so the arm can stay still. [Eq. 7](https://arxiv.org/pdf/2612.48877v1#page=6) · [Opening estimation](https://arxiv.org/pdf/2612.48877v1#page=9)

Try a reliable opening estimate with 96% overlap and the bowl bottom 4 mm below the rim. These illustrative values clear the 95% and 3 mm thresholds. The skill reports partial entry and returns control with the gripper closed because support from the basket floor is still uncertain. If the geometry check fails, the VLM can make fine adjustments with standard tools. [§3.4](https://arxiv.org/pdf/2612.48877v1#page=6)

In either case the VLM can inspect the latest view and support evidence. To advance from placement to release it submits the current frame ID and evidence. Opening requires a separate command. If the task remains unfinished, the VLM can attempt recovery. The simulator makes the final success call. [Fig. 2](https://arxiv.org/pdf/2612.48877v1#page=4) · [Confirmation and recovery](https://arxiv.org/pdf/2612.48877v1#page=6)

## Evidence

### What changed over 120 paired starts?

Robo-Harness K1 and PhaseRUA ran the Spatial, Object and Goal suites of LIBERO-PRO in simulation. The authors paired episodes by task and initial state, using states 0 and 1 for each of 60 tasks. Both agents used DeepSeek-V4.1-Flash-1214 at low reasoning effort. Each episode allowed 1,200 control steps, 400 VLM calls and one hour. Stopping or reaching any limit before the simulator signaled success counted as a failure. [§§4.1–4.2](https://arxiv.org/pdf/2612.48877v1#page=6)

The VLM and both skill networks stayed fixed. The randomized scenes used for skill training excluded LIBERO-PRO scenes, object assets and trajectories. PhaseRUA used scene and wrist views, point clouds and gripper feedback. Simulator contacts and true object poses were reserved for supervision and offline evaluation. The paper names the Panda for cost estimation and leaves the benchmark arm model unspecified. [§3.3](https://arxiv.org/pdf/2612.48877v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.48877v1#page=8)

| LIBERO-PRO simulation | Successes | Mean time, all | Mean time, successes | Calls per episode | Reasoning tokens per episode |
| --- | ---: | ---: | ---: | ---: | ---: |
| Robo-Harness K1 | 112/120 | 10:55 | 9:01 | 44.68 | 99,359 |
| PhaseRUA | 113/120 | 7:41 | 6:22 | 36.13 | 43,946 |

The two agents solved 108 of the same starts. PhaseRUA alone solved five, K1 alone solved four and both failed on three. The difference in success rate is 0.83 percentage points. The 29.66% reduction in mean elapsed time includes failures. The second time column uses each agent’s own successes. The paper gives no separate mean for the 108 starts both agents solved. Times are in minutes and seconds. [Table 1 and §4.2](https://arxiv.org/pdf/2612.48877v1#page=6)

The K1 token counts are difficult to reconcile. The authors define reasoning tokens per call as total reasoning tokens divided by total calls. Under that definition, multiplying by mean calls per episode should recover mean reasoning tokens per episode. For K1, I get 44.68 × 2,328 ≈ 104,015, well above the reported 99,359. For PhaseRUA, 36.13 × 1,216 ≈ 43,934 is close to 43,946. The reported episode totals imply a 55.77% reduction. The K1 discrepancy leaves the exact split between fewer calls and less reasoning per call unresolved. [§4.1 and Table 2](https://arxiv.org/pdf/2612.48877v1#page=6)

### Which change saved time?

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

The ablation reuses only the 60 initial-state-0 runs for each of the two agents above. Three new configurations use the phase plan with neither skill, with grasp alone or with placement alone. In the last case the agent saves object geometry when K1 closes the gripper. All means below include failed episodes. [§4.3](https://arxiv.org/pdf/2612.48877v1#page=6) · [Tables 3–4](https://arxiv.org/pdf/2612.48877v1#page=7)

| LIBERO-PRO · state 0 | Successes | Mean time | Calls per episode | Reasoning tokens per call | Reasoning tokens per episode |
| --- | ---: | ---: | ---: | ---: | ---: |
| Robo-Harness K1 | 55/60 | 12:50 | 46.55 | 2,753 | 128,161 |
| Phases only | 54/60 | 11:35 | 49.75 | 1,461 | 72,662 |
| Phases + grasp | 57/60 | 7:00 | 33.87 | 1,316 | 44,568 |
| Phases + placement | 56/60 | 9:04 | 42.43 | 1,384 | 58,725 |
| PhaseRUA with both | 57/60 | 7:20 | 34.37 | 1,211 | 41,605 |

Adding phases cost 3.20 extra calls per episode. Planning and checking handoffs still take turns. But after a test lift, the model already knows which question to answer and which tools it can use. Reasoning per call fell by 46.95%. The comparison also changes the prompt and context, so it cannot isolate the effect of filtering tools. [§4.3](https://arxiv.org/pdf/2612.48877v1#page=6)

Adding grasp alone to the phase plan saved 15.88 calls per episode. Adding placement alone saved 7.32. What does placement add once grasp is available? Compare the third and fifth rows. Both configurations solved 57 of 60 starts. Adding placement reduced mean reasoning tokens per episode from 44,568 to 41,605 while increasing mean time from 7:00 to 7:20. Of the extra 20.4 seconds measured by the authors, 10.0 came from API requests and 10.4 from the rest of execution. The breakdown does not isolate how long pose scoring took. [Tables 3–4 and timing breakdown](https://arxiv.org/pdf/2612.48877v1#page=7)

## Further Analysis

For a robot carrying a bowl, I would let a skill report how far the bowl entered and keep the decision to open separate. [LongRua-Mech distinguishes a missing observation from a measured violation](/paper/p/2612.36158/) before applying a release rule.

**Limitation (my assessment).** The whole-episode comparison leaves the value of the final VLM review open because both the motion and the evidence available at release can change. [§3.4 and §4.3](https://arxiv.org/pdf/2612.48877v1#page=6)

**Proposed check.** Save the simulated state at each partial-entry report, branch into immediate opening and VLM review with identical remaining budgets, and compare drops, successful placements and extra time to completion.

### Related Papers

- [How LazyRUA uses the latest measurement to decide whether a local program can continue after a lift](/paper/p/2612.42814/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 그릇 하나를 잡기까지 vision-language model(VLM)을 여섯 번 부르기도 한다. 정작 그리퍼를 열기 직전에는 그릇이 바구니 가장자리에 걸렸는지 한 번 더 살펴야 한다.
- **기여.** PhaseRUA에서는 controller가 이동 오차를 보정하고, 학습한 두 skill이 그릇을 잡고 내려놓는다. VLM은 대상을 지정하고 마지막에 그리퍼를 열어도 될지 판단한다.
- **Novelty.** 실행기는 목표를 공유하는 동작을 한 구간으로 묶고 그때 쓸 수 있는 도구를 제한한다. 정렬부터 그리퍼를 닫고 시험 삼아 들어 보는 과정까지는 한 skill이 영상과 로봇 상태만 보고 처리한다.
- **검증.** LIBERO-PRO simulation에서 초기 상태를 맞춘 120회 중 PhaseRUA는 113회, Robo-Harness K1은 112회 성공했다. 평균 소요 시간은 10분 55초에서 7분 41초로 줄었다.
- **한계.** 과제마다 두 가지 초기 상태로 평가했다. 실제 그리퍼에서 그릇이 바닥에 닿았을 때와 가장자리에 걸렸을 때를 얼마나 잘 구별하는지는 남은 문제다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 그릇을 잡는 일은 어디까지일까?

그리퍼가 그릇 가장자리를 집고 올라왔다. 이제 팔을 옆으로 옮겨도 될까? 들어 올리다 그릇을 놓쳤다면 빈 그리퍼만 옆으로 움직일 것이다. Robo-Harness K1의 실행 기록을 보면 여기까지 오는 데 VLM을 여섯 번 호출했다. 깊이를 두 번 재고, 그리퍼 방향을 맞추고, 아래로 내리고, 닫은 뒤, 조금 들어 봤다. PhaseRUA는 이 동작의 앞뒤에서 VLM에게 각각 한 가지 판단을 맡긴다. 처음에는 어떤 그릇을 잡을지 고르고 마지막에는 그릇이 손가락을 따라 올라왔는지 확인한다. [§1](https://arxiv.org/pdf/2612.48877v1#page=1) · [Fig. 1a](https://arxiv.org/pdf/2612.48877v1#page=2)

Fig. 2에서 그릇을 놓을 곳은 접시다. VLM은 지시문, 장면 전체와 손목에서 찍은 영상, 인식 도구의 출력을 보고 어떤 영역이 무엇인지 기록한다. 지시문에서 아직 대상을 찾지 못한 표현도 남겨 둔다. 그다음 동작 순서를 짠다. 각 단계에는 동작 종류, 그릇과 접시처럼 역할이 정해진 대상과 목표, 실행기가 지정하는 동작 방식, 다음 단계로 넘어갈 조건이 들어간다. [§3.1, 식 1](https://arxiv.org/pdf/2612.48877v1#page=3)

이때 정렬과 grasp는 하나의 실행 구간으로 묶인다. 구간의 마지막 목표인 ‘그릇을 안정적으로 잡기’만 확인하면 정렬까지 제대로 됐는지 따로 묻는 절차를 줄일 수 있다. 그릇을 내리는 placement가 끝나면 구간도 끝난다. 그릇을 내리면서 얻은 정보가 있어야 그리퍼를 여는 release를 결정할 수 있기 때문이다.

실행기는 현재 구간의 목표, 물체를 쥐고 있는지, 이미 어떤 skill을 시도했는지, 얼마나 더 움직일 수 있는지에 따라 VLM에게 보여 줄 도구를 추린다. 인식 도구를 부르면 팔을 움직이지 않고도 관측을 갱신할 수 있다. Grasp skill을 한 번 부르면 최대 220 control step까지 실행한다. 세 번 연속 영역을 조회해도 지금 유효한 대상이 없으면 VLM이 기본 도구로 조금씩 자세를 조정하며 잡을 수 있게 한다. [Fig. 2와 식 2](https://arxiv.org/pdf/2612.48877v1#page=4) · [부록 A.3](https://arxiv.org/pdf/2612.48877v1#page=8)

### 영역을 지정하면 어디를 잡을까?

Grasp skill이 VLM으로부터 받는 것은 그릇의 영역 ID다. 팔이 다가오면서 그릇을 일부 가려도 같은 그릇임을 확실히 알 수 있으면 접근 전에 저장한 point cloud로 형상을 보완한다. 위에서 본 윤곽을 감싸는 직사각형의 중심에 로컬 좌표계의 원점을 두고, 높이는 점들의 높이 분포에서 97.5백분위에 맞춘다. 손가락은 직사각형의 짧은 축을 따라 닫는다. 그릇 테두리가 원에 가까워 축을 정하기 어려우면 지금 방향을 유지한다. [§3.3.1](https://arxiv.org/pdf/2612.48877v1#page=5)

| Grasp network가 받는 정보 | 처리 과정 |
| --- | --- |
| 대상에서 뽑은 점 256개, 장면에서 뽑은 점 384개 | 두 network가 각각 점별 특징을 계산하고 평균과 최댓값을 모아 48차원씩 만든다. |
| 32 × 32로 줄인 손목 RGB 영상 | 두 convolution layer를 거쳐 공간 전체의 평균을 내면 24차원이 된다. |
| 물체 형상과 그리퍼 상태 | 14개 값을 더해 입력을 총 134차원으로 만든다. |
| 예측 결과 | 폭이 96, 64인 두 hidden layer를 거쳐 정규화한 좌표 세 개가 나온다. |

저자들은 MuJoCo에서 장면을 무작위로 바꾸며 기하 정보로 잡을 점을 정하는 프로그램을 2,048번 실행해 2,024개 예제를 남겼다. 마지막 10 step 내내 그리퍼가 닫힌 채 물체를 처음보다 적어도 30 mm 높이 들어 올린 상태를 유지해야 했다. 그중 8 step 이상은 양쪽 손가락이 모두 물체에 닿아 있어야 했다. 잡기 전 관측으로 프로그램이 선택한 점을 맞히도록 정규화한 좌표에 smooth L1 loss를 적용했다. [부록 A.1](https://arxiv.org/pdf/2612.48877v1#page=7)

실행할 때는 수평 예측값 두 개에 각각 윤곽의 가로와 세로 길이의 절반을 곱한 뒤 world frame의 방향에 맞게 회전해 원점에 더한다. 높이 예측값에는 25 mm를 곱해 원점 높이에 더한다. 어느 쪽에서 잡을지는 실행기가 정한다. Controller는 손가락 패드 사이의 중점과 닫히는 축을 맞추고, 내려가서 그리퍼를 닫은 다음 잡을 점보다 66 mm 높은 곳까지 들어 본다. [식 4](https://arxiv.org/pdf/2612.48877v1#page=5)

VLM은 그리퍼를 닫기 전, 닫은 직후, 시험 삼아 들어 본 뒤의 영상과 측정값을 대조한다. 손이 비었다면 다시 잡아야 하고 제대로 들었다면 옮길 수 있다. 이 차이를 수치로 재는 예로 [Robo-Pi가 손목 영상의 세 픽셀에서 병의 높이 변화를 확인한 과정](/paper/p/2612.38661/)을 볼 수 있다. PhaseRUA 논문은 VLM이 영상에서 무엇을 어느 기준으로 판별하는지까지 정해 두지는 않았다. [§§3.3–3.4](https://arxiv.org/pdf/2612.48877v1#page=5)

물체를 옮길 때 VLM은 경유점을 지정한다. Controller는 기본 설정에서 가장 최근에 측정한 tool center point가 지정된 축에서 목표와 20 mm 이내인지 확인한다. 벗어났다면 한 번만 보정할 수 있다. 한 축에서 최대 30 mm를 움직일 수 있고 보정에는 12 control step까지 쓸 수 있다. Episode가 계속 진행 중이고 그릇을 놓쳤다는 경보가 없으면 오차가 남아도 다음 단계로 넘어간다. 이제 placement skill은 그릇이 실제로 도착한 위치에서 시작한다. [식 3](https://arxiv.org/pdf/2612.48877v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.48877v1#page=5) · [부록 A.3](https://arxiv.org/pdf/2612.48877v1#page=8)

### 그리퍼를 중심에서 얼마나 비켜 놓아야 할까?

논문에서 든 또 다른 목적지인 바구니로 바꿔 보자. 그릇을 가장자리에서 쥐면 그릇 중심과 두 손가락 사이의 중점이 어긋난다. Placement skill은 그리퍼를 닫기 전과 현재의 패드 자세로 두 시점의 point cloud를 각각 그리퍼 좌표계로 옮긴다. 같은 표면을 찾아 합치면 손가락 중점에서 그릇 중심까지의 수평 변위를 추정할 수 있다. [§3.3.2, 식 5](https://arxiv.org/pdf/2612.48877v1#page=5)

손목을 돌리면 그 변위가 가리키는 방향도 바뀐다. 후보 자세마다 회전각을 반영해 변위를 world frame으로 옮기고, 그릇을 놓고 싶은 지점에서 이 값을 뺀다. 예를 들어 선택한 각도에서 그릇 중심이 손가락보다 동쪽으로 40 mm 떨어져 있다면 손가락은 목표점의 서쪽 40 mm를 향해야 한다. 계산을 설명하기 위해 든 거리다.

Skill은 손목을 돌리는 각도와 목표 영역의 주축을 따라 이동할 거리를 바꿔 자세 후보 231개를 평가한다. 수평 16방향으로 투영한 물체와 목표 영역의 형상, 물체가 주변과 얼마나 떨어져 있는지, 그리퍼가 벌어진 폭, 이동 조건 등을 합친 44차원 특징이 입력이다. Network는 안착 점수 **s**, 더 엄격한 조건을 만족하는 정도 **q**, 이동 비용 **c**를 예측한다. 후보의 가치는 **s × (0.8 + 0.2q) × (1 − 0.32c)**로 계산한다. 안착할 가능성이 작으면 이동 비용이 아무리 낮아도 좋은 점수를 받기 어렵다. [식 6](https://arxiv.org/pdf/2612.48877v1#page=5)

이 점수를 학습시키기 위해 저자들은 MuJoCo에서 4자유도 그리퍼가 물체를 쥔 동일한 상태로 매번 되돌아가며 후보 12개를 시험했다. 초기 상태 3,058개에서 총 36,696건을 얻었다. 손을 열기 전에 지지를 받고, 손을 뺀 뒤에도 목표 영역 안에서 안정적이어야 기본 안착 조건을 통과한다. 엄격한 조건은 손을 열기 전 기울기가 10° 이하여야 한다. 그리퍼를 연 직후와 손을 뺀 뒤에 물체의 위치를 다시 잰다. 두 번 다 물체가 그리퍼를 열기 전 위치에서 수평으로 5 mm 이내에 있어야 한다. [부록 A.2](https://arxiv.org/pdf/2612.48877v1#page=8)

이동 비용을 계산할 때는 관절이 가동 범위 한계에 다다를 위험, 수평으로 밀리는 정도, 소요 시간을 따로 추정했다. robosuite의 7축 Panda 팔 동역학을 사용해 MuJoCo에서 7,488번 모사한 결과다. 모델을 학습할 때는 세 출력의 binary cross-entropy loss에 차례로 1, 0.75, 0.8을 곱한다. 같은 자세로 쥔 상태에서 목표 가치의 차이가 0.015를 넘는 후보 쌍은 순위도 학습한다. 더 나은 후보를 낮게 평가하면 손실이 커진다. 각 쌍의 가중치는 목표 가치의 차이에 0.25를 더한 값이다. 정규화한 ranking loss에 0.32를 곱해 앞의 손실에 더한다. 이 덕분에 두 후보 모두 안정적으로 놓을 수 있어도 어느 쪽으로 움직이는 편이 더 경제적인지 학습할 수 있다. [식 A1](https://arxiv.org/pdf/2612.48877v1#page=8)

실행 시에는 물체, 그리퍼, 장애물에 대해 추정한 여유 거리가 각각 3 mm 이상이어야 기본 조건을 통과한다. 별도의 모델이 후보 45개 중 고른 기준 자세도 통과하면 손목을 그보다 많이 돌리는 후보는 제외한다. 모든 후보가 여유 거리 검사에서 탈락하면 기준 자세보다 손목을 더 돌리지 않으면서 세 항목 각각의 부족분도 늘지 않는 대안을 찾는다. 마땅한 대안이 없으면 기준 자세를 유지한다. 점수가 비슷한 후보끼리는 회전량과 이동 거리가 작고 여유가 넓을수록 유리하다. 이 여유 거리는 카메라에 보이는 표면에서 추정한 값이다. [부록 A.3, 식 A2](https://arxiv.org/pdf/2612.48877v1#page=8)

### 그릇이 더 내려가지 않으면 놓아도 될까?

Placement에는 최대 240 control step을 쓸 수 있다. 아래로 조금씩 내려 보기 전에 수평과 수직 오차를 각각 3 mm 이내, 회전각 오차를 0.028 rad 이내로 맞춘다. 그리퍼는 계속 닫아 둔다.

처음에는 3 mm를 내리도록 명령한다. 실제 이동 거리가 요청한 값의 4분의 1에 못 미치면 다음에는 0.6 mm만 요청한다. 예를 들어 두 번에 걸쳐 각각 0.5 mm와 0.1 mm를 움직였다면 기준인 0.75 mm와 0.15 mm를 모두 밑돈다. 이처럼 두 번 연속 덜 내려갔을 때 패드 높이가 예상 접촉점보다 6 mm 낮은 곳부터 12 mm 높은 곳 사이에 있으면 한 번 가볍게 눌러 본다. 누른 뒤 높이가 1.2 mm 이내로 변하고 수평 위치와 그리퍼가 벌어진 폭도 검사를 통과해야 지지를 받는다고 보고한다. [§3.4](https://arxiv.org/pdf/2612.48877v1#page=6) · [부록 A.3](https://arxiv.org/pdf/2612.48877v1#page=8) · [높이 검사](https://arxiv.org/pdf/2612.48877v1#page=9)

이렇게 해도 지지 여부가 모호하고 목표가 용기 *안에* 넣는 것일 때만 추가로 형상을 확인한다. 바구니 위쪽 테두리로 입구를 추정하고 그릇을 수평면에 투영한다. 투영된 점들을 빈틈없이 감싸는 가장 작은 볼록다각형을 그린 뒤, 이 다각형의 전체 면적 중 입구 안에 든 면적이 몇 퍼센트인지 계산한다. 바구니 테두리 높이에서 그릇 밑면 높이도 뺀다. 이미 얻은 관측만으로 계산할 수 있어 그릇을 더 내릴 필요가 없다. [식 7](https://arxiv.org/pdf/2612.48877v1#page=6) · [입구 추정](https://arxiv.org/pdf/2612.48877v1#page=9)

입구를 신뢰할 만하게 추정했고 면적의 96%가 겹치며 밑면은 테두리보다 4 mm 아래라고 가정해 보자. 설명을 위해 든 두 값은 각각 기준인 95%와 3 mm를 넘는다. 그래도 바구니 바닥이 그릇을 받치는지는 알 수 없어 skill은 부분 진입으로 보고하고 그리퍼를 닫은 채 VLM에 판단을 넘긴다. 이 형상 검사도 통과하지 못하면 VLM이 기본 도구로 자세를 조금씩 조정한다. [§3.4](https://arxiv.org/pdf/2612.48877v1#page=6)

어느 쪽이든 VLM은 새 영상과 지지 여부를 보여 주는 근거를 확인할 수 있다. Placement에서 release로 넘어가려면 현재 프레임 ID와 판단 근거를 제출한다. 그리퍼를 열 때는 별도의 명령을 내려야 한다. 아직 목표를 이루지 못했다면 VLM이 복구를 시도할 수 있고, 최종 성공은 시뮬레이터가 판정한다. [Fig. 2](https://arxiv.org/pdf/2612.48877v1#page=4) · [실행 확인과 복구](https://arxiv.org/pdf/2612.48877v1#page=6)

## 검증 결과

### 초기 상태를 맞춘 120회에서 무엇이 달라졌나?

저자들은 LIBERO-PRO의 Spatial, Object, Goal 세 영역에서 60개 과제를 골라 초기 상태 0과 1로 각각 실행했다. Robo-Harness K1과 PhaseRUA 모두 DeepSeek-V4.1-Flash-1214를 쓰고 reasoning effort를 low로 맞췄다. 한 episode에 허용한 한도는 제어 1,200 step, VLM 호출 400회, 경과 시간 1시간이다. 시뮬레이터가 성공을 알리기 전에 에이전트가 멈추거나 이 중 어느 한도에든 도달하면 실패로 셌다. [§§4.1–4.2](https://arxiv.org/pdf/2612.48877v1#page=6)

VLM과 두 skill의 가중치는 평가 내내 고정했다. Skill 학습에 쓴 무작위 장면에는 LIBERO-PRO의 장면, 물체 모델, 궤적이 들어가지 않았다. PhaseRUA가 실행 중 사용하는 정보는 장면과 손목 영상, point cloud, 그리퍼 상태 등이다. 시뮬레이터가 아는 접촉 여부와 물체의 실제 자세는 학습용 정답을 만들거나 오프라인으로 평가할 때만 썼다. 논문에서 Panda는 비용을 추정하는 실험에 등장하며 benchmark에서 평가한 팔의 기종은 따로 밝히지 않았다. [§3.3](https://arxiv.org/pdf/2612.48877v1#page=5) · [부록 A.2](https://arxiv.org/pdf/2612.48877v1#page=8)

| LIBERO-PRO simulation | 성공 | 전체 평균 시간 | 성공 시 평균 시간 | episode당 호출 | episode당 추론 토큰 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Robo-Harness K1 | 112/120 | 10:55 | 9:01 | 44.68 | 99,359 |
| PhaseRUA | 113/120 | 7:41 | 6:22 | 36.13 | 43,946 |

두 방법이 모두 성공한 경우가 108회다. PhaseRUA만 5회, K1만 4회 성공했고 둘 다 실패한 경우가 3회다. 성공률 차이는 0.83%p다. 평균 시간이 29.66% 줄었다는 결과는 실패까지 포함한 것이다. 표의 ‘성공 시 평균 시간’은 각 방법이 성공한 경우만 따로 평균을 구한 값이다. 두 방법이 공통으로 성공한 108회에서 시간을 얼마나 아꼈는지는 알 수 없다. 표의 시간은 분과 초로 표시했다. [Table 1과 §4.2](https://arxiv.org/pdf/2612.48877v1#page=6)

토큰 수를 해석할 때는 한 가지 짚어 둘 점이 있다. 저자들은 추론 토큰 총수를 전체 호출 수로 나눈 값을 호출당 추론 토큰으로 정의했다. 그렇다면 여기에 episode당 평균 호출 수를 곱하면 episode당 평균 추론 토큰이 나와야 한다. K1의 표기값으로 필자가 계산하면 44.68 × 2,328 ≈ 104,015로 표의 99,359와 차이가 크다. 반면 PhaseRUA의 36.13 × 1,216 ≈ 43,934는 보고된 43,946에 가깝다. 표에 실린 episode당 토큰 수끼리 비교하면 55.77% 줄었다. 다만 호출 횟수와 한 번에 쓰는 토큰이 각각 얼마나 기여했는지 정확히 나누려면 K1의 집계값부터 확인해야 한다. [§4.1과 Table 2](https://arxiv.org/pdf/2612.48877v1#page=6)

### 어느 단계에서 시간을 아꼈나?

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

구성 요소를 하나씩 바꾼 실험에서는 위 두 방법의 결과 중 초기 상태 0에서 실행한 60회씩만 다시 사용했다. 여기에 동작 단계만 나눈 경우, 단계를 나누고 grasp skill만 쓴 경우, placement skill만 쓴 경우를 추가했다. 마지막 조건에서는 K1 방식으로 잡다가 그리퍼를 닫는 순간 물체 형상을 저장해 placement에 쓴다. 아래 평균에는 모두 실패가 포함된다. [§4.3](https://arxiv.org/pdf/2612.48877v1#page=6) · [Tables 3–4](https://arxiv.org/pdf/2612.48877v1#page=7)

| LIBERO-PRO · 초기 상태 0 | 성공 | 평균 시간 | episode당 호출 | 호출당 추론 토큰 | episode당 추론 토큰 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Robo-Harness K1 | 55/60 | 12:50 | 46.55 | 2,753 | 128,161 |
| 단계만 구분 | 54/60 | 11:35 | 49.75 | 1,461 | 72,662 |
| 단계 구분 + grasp | 57/60 | 7:00 | 33.87 | 1,316 | 44,568 |
| 단계 구분 + placement | 56/60 | 9:04 | 42.43 | 1,384 | 58,725 |
| PhaseRUA 두 skill 모두 사용 | 57/60 | 7:20 | 34.37 | 1,211 | 41,605 |

단계만 나누자 한 episode에 VLM을 평균 3.20회 더 불렀다. 계획을 세우고 구간을 넘어갈 조건을 확인할 때에도 VLM을 불러야 한다. 대신 그릇을 들어 본 직후라면 무엇을 확인해야 하고 어느 도구를 쓸 수 있는지가 이미 정해져 있다. 호출당 추론 토큰은 46.95% 줄었다. 이 비교에서는 prompt와 문맥도 함께 달라지므로 도구를 추린 효과만 분리할 수는 없다. [§4.3](https://arxiv.org/pdf/2612.48877v1#page=6)

단계만 나눈 조건에서 grasp를 추가하면 episode당 호출이 15.88회, placement를 추가하면 7.32회 줄었다. 그렇다면 grasp를 이미 쓰고 있을 때 placement까지 맡기는 효과는 어떨까? 표의 세 번째 행과 다섯 번째 행을 비교하면 된다. 두 조건 모두 60회 중 57회 성공했다. Placement를 추가하자 episode당 평균 추론 토큰은 44,568개에서 41,605개로 줄었지만 평균 시간은 7분에서 7분 20초로 늘었다. 저자들이 측정한 증가분 20.4초 중 10.0초는 API 요청에서, 10.4초는 나머지 실행에서 발생했다. 자세 후보의 점수를 계산하는 데만 몇 초가 들었는지는 따로 나오지 않는다. [Tables 3–4와 시간 분석](https://arxiv.org/pdf/2612.48877v1#page=7)

## 추가 분석

필자라면 그릇이 바구니 안으로 얼마나 들어갔는지까지 skill이 보고하게 하고, 그리퍼를 열지 결정하는 절차는 따로 두겠다. [LongRua-Mech의 그리퍼 열기 규칙](/paper/p/2612.36158/)도 관측이 빠진 경우와 측정값이 조건을 위반한 경우를 구분해 적용한다.

**한계(필자의 판단).** 전체 과제의 결과만 비교하면 그릇을 내리는 동작과 손을 열기 전에 얻는 근거가 함께 달라질 수 있어 마지막 VLM 확인의 효과만 가려내기 어렵다. [§3.4와 §4.3](https://arxiv.org/pdf/2612.48877v1#page=6)

**확인 제안.** 부분 진입을 보고한 순간의 상태를 저장하고, 바로 그리퍼를 여는 경우와 VLM이 한 번 더 판단하는 경우를 같은 실행 한도로 시험해 낙하 횟수, 안착 성공률, 추가 소요 시간을 비교해 볼 수 있다.

### 관련 논문

- [LazyRUA가 물체를 들어 올린 뒤 새 측정값으로 로컬 프로그램의 실행을 이어 갈지 결정하는 과정](/paper/p/2612.42814/)
