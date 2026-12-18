---
layout: paper-brief
nav_exclude: true
section: paper
title: "Act, Observe, Evolve: Dynamics-Grounded Real2Sim2Real for Adaptive Deformable Manipulation"
description: "How does AOE decide whether to change a simulator or robot program? A blocked rope grasp and a rejected cloth model help explain the rise from 36/52 to 44/52."
paper_id: "arxiv:2612.28265"
permalink: /paper/p/2612.28265/
comment_id: "paper-2612.28265"
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
authors: ["Jingchen Nie", "Ningyue Wang", "Rongjin Zheng", "Guangqi Jiang", "Yuxuan Xu", "Kunqi Xu", "Mengdi Xu", "Mingyu Ding", "Xueyan Zou"]
affiliations: ["Tsinghua University", "University of North Carolina at Chapel Hill"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.28265v1
aliases: ["AOE", "Act, Observe, Evolve"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.28265v1
  - label: Project and demos
    url: https://tsingqingyun.github.io/AOE-Act-Observe-Evolve/
summary: "AOE replays measured robot motions to test a deformable object model and rehearses alternative actions from a recorded state to revise the robot program. After one round of real feedback, two arms completed 44 of 52 trials across four tasks, up from 36."
summary_ko: "AOE는 실제 로봇의 움직임을 재생해 변형체 모델을 검증하고, 기록해 둔 상태에서 다른 행동을 연습해 제어 프로그램을 고친다. 실물 피드백을 한 차례 반영한 뒤 양팔 로봇이 네 과제에서 성공한 횟수는 52회 중 36회에서 44회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.method, artifact.policy, object.deformable-object, goal.success-improvement, goal.generalization]
featured_tags: [system.code-as-policy, object.deformable-object, transfer.real-to-sim, agent.failure-recovery, metric.real-robot-success-rate]
conditions:
  - label: "AOE · synchronized surface tracks and measured arm motion for two ropes, cloth and plush"
    source: "§§3.1 and 4.1, Fig. 5, Appendix S1, Table S1, Fig. S1"
    tags: [methodrole.proposed-method, armcount.bimanual, armmodel.xarm-7, embodiment.fixed-base-arm, transfer.real-to-sim, datasource.real-world-data, dataunit.trajectory, alignment.time-synchronized, split.episode-split, dataquality.calibration, objective.forward-dynamics]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, cameraview.external-camera, origin.measured, stage.data-collection, use.reference-measurement]
      - [modality.proprioception, origin.measured, stage.data-collection, use.reference-measurement]
      - [modality.point-cloud, origin.derived, use.training-target, stage.training-only]
  - label: "Newton replay · AOE held-out rope and plush, validation cloth, and Deform360 sleeve revision"
    source: "§4.1, Tables 2–3, Appendix S1.1–S1.2"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.open-loop-prediction, protocol.offline-evaluation, transfer.real-to-sim, exposure.held-out, probe.error-analysis, objective.reconstruction, dataquality.calibration]
  - label: "Offline replay · initial assets, PhysTwin, PGND and EMPM"
    source: "§4.1, Table 2"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, objective.reconstruction, transfer.real-to-sim]
  - label: "AOE · GPT-6 Astra revises GaP skills and graph transitions between Newton rehearsals"
    source: "§§3.2–3.3, Fig. 2, Appendices S2.1 and S2.3"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, system.code-as-policy, agent.tool-use, agent.code-generation, agent.failure-recovery, mechanism.iterative-refinement, action.policy-code, action.discrete-skill, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, probe.counterfactual-test]
    sensors:
      - [origin.privileged, stage.training-only, use.reference-measurement]
  - label: "AOE · frozen R0 and R1 on four nominal tasks, layout changes and material changes"
    source: "Table 4, Tables S3–S4, Appendix S2, Appendix S3.2"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.regrasping, task.folding, task.pick-and-place, scenario.tabletop, scenario.multi-stage, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-layout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.rmse]
  - label: "Original GaP · default and calibrated assets in simulation"
    source: "Tables 4 and S3, Appendix S2.3"
    tags: [methodrole.baseline, evalenv.simulation, system.code-as-policy, family.llm, action.policy-code, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-task-evaluation, metric.success-rate, metric.rmse]
  - label: "ACT · 20-step joint and gripper targets for four tasks at 12 Hz"
    source: "Table 4, Appendix S2.3"
    tags: [methodrole.baseline, evalenv.simulation, modelname.act, backbone.cnn, learning.imitation-learning, execution.action-chunking, action.joint-position, action.gripper-command, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, use.policy-input]
      - [modality.proprioception, use.policy-input]
  - label: "Physics MPPI · one skill ahead on a frozen asset"
    source: "Table 4, Appendix S2.3"
    tags: [methodrole.baseline, evalenv.simulation, control.mpc, execution.closed-loop, execution.receding-horizon, action.discrete-skill, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Routing · dynamics summaries and physical tools crossed on eight development and sixteen new layouts"
    source: "§4.2, Table 5, Appendix S2.3"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, agent.tool-use, exposure.held-out, unseen.unseen-layout, evalcoverage.single-task-evaluation, metric.success-rate]
  - label: "Routing and Cloth · dynamics summaries with matched starting graphs and training conditions"
    source: "Table S5, Appendix S2.2"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, probe.matched-baseline, statistics.paired-trials, task.folding, exposure.in-distribution, metric.success-rate, metric.rmse]
  - label: "Measured actions · response prediction and decision-dependent weighting of rope clearance errors"
    source: "§3.3, Tables S6 and S8"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, transfer.real-to-sim, dataquality.calibration, probe.counterfactual-test, probe.error-analysis]
  - label: "Routing · reference and updated rods crossed with initial and revised programs on three starts"
    source: "Table S7, Fig. S6, Appendix S3.1"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, statistics.paired-trials, evalcoverage.single-task-evaluation, metric.success-rate]
  - label: "Routing · direct grasp and middle regrasp on three obstructed starts from a recorded scene"
    source: "§4.3, Appendix S3.2, Figs. 6 and S8"
    tags: [methodrole.ablation, evalenv.simulation, probe.counterfactual-test, statistics.paired-trials, task.grasping, task.regrasping, agent.failure-recovery, robust.recovery-trial, evalcoverage.single-task-evaluation, metric.success-rate, metric.recovery-rate]
  - label: "AOE · two xArm 7 arms with G2 grippers, 13 independent hardware trials per task and frozen policy"
    source: "§§4 and 4.3, Figs. 5–6, Appendices S2.1, S2.3 and S3.2, project demos"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armmodel.xarm-7, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, system.code-as-policy, action.discrete-skill, action.gripper-command, execution.closed-loop, agent.failure-recovery, protocol.closed-loop-rollout, task.grasping, task.regrasping, task.folding, task.pick-and-place, scenario.tabletop, scenario.multi-stage, transfer.sim-to-real, evalcoverage.multi-task-evaluation, metric.success-rate, release.demo-video]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.point-cloud, origin.derived, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Original GaP · default and calibrated assets on the physical four-task suite"
    source: "§4.3, Fig. 5, Appendix S2.3"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armmodel.xarm-7, armcount.bimanual, eef.parallel-gripper, system.code-as-policy, transfer.sim-to-real, evalcoverage.multi-task-evaluation, task.folding, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.28265/images/dynamics-and-policy.webp
    alt:
      en: "Measured lifts feed deformable object models in Newton. A policy graph uses those models to test actions and returns to the robot."
      ko: "들어 올리는 동작으로 Newton의 변형체 모델을 보정하고, 모델에서 여러 행동을 시험한 policy graph를 실물 로봇에 적용하는 과정."
    caption:
      en: "Follow the two arrows from the bottom center. Measured motion tests predictions on the left. A saved decision lets the agent try a different action on the right."
      ko: "맨 아래 가운데에서 나가는 두 화살표를 보자. 왼쪽은 실측 동작을 재생해 예측을 검사하고, 오른쪽은 저장한 시점에서 다른 행동을 시험한다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.28265v1#page=5
  - image: /paper/p/2612.28265/images/surface-tracks.webp
    alt:
      en: "Four RGB-D views, a reconstructed point, a cloth triangle and a plot of observed and predicted height over time."
      ko: "네 방향의 RGB-D 영상, 복원한 점의 좌표와 천의 삼각형, 시간에 따른 실제 높이와 예측 높이."
    caption:
      en: "The orange point keeps its location within one mesh triangle as the cloth folds. The graph compares its measured height with the trajectory predicted from robot motion."
      ko: "천을 접어도 주황색 점은 mesh를 이루는 같은 삼각형 안에 고정된다. 오른쪽 그래프는 그 점의 실측 높이와 로봇 동작으로 예측한 높이를 비교한다."
    locator: "Fig. S1 · PDF p. 20"
    source: https://arxiv.org/pdf/2612.28265v1#page=20
  - image: /paper/p/2612.28265/images/middle-regrasp.webp
    alt:
      en: "The rope tail lies near the blue pillar. A new middle-grasp branch loops back after release if the tail remains blocked."
      ko: "파란 기둥 옆에 놓인 밧줄 끝과 중간 부분을 집었다 놓은 뒤 끝을 잡기 어려우면 되돌아가는 분기."
    caption:
      en: "Panel c shows a simulated training continuation with 6.45 mm tip error. Panel d shows the physical robot after it used the same branch. The number belongs to panel c."
      ko: "(c)는 끝점 오차가 6.45 mm였던 학습용 시뮬레이션이다. (d)는 같은 분기를 실행한 실물 로봇의 최종 상태다. 수치는 (c)에 해당한다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.28265v1#page=13
  - image: /paper/p/2612.28265/images/blocked-approach.webp
    alt:
      en: "The blocked direct approach beside pillar B and a successful simulated continuation with an intermediate grasp."
      ko: "기둥 B에서 바로 집으려다 막힌 경우와 시뮬레이션에서 중간 부분을 잡아 경로를 완성한 경우."
    caption:
      en: "The left panel ends at rejection. In the other branch the orange dot moves from the middle of the rope to a grasp near B. The free tip in green settles inside the dashed goal."
      ko: "왼쪽은 충돌 검사에서 접근이 거절된 상태로 끝난다. 오른쪽 세 장에서 주황색 점은 밧줄 중간에서 B 부근으로 옮겨 가고 초록색 끝점은 점선 안에 멈춘다."
    locator: "Fig. S8 · PDF p. 29"
    source: https://arxiv.org/pdf/2612.28265v1#page=29
  - image: /paper/p/2612.28265/images/pillar-crossing.webp
    alt:
      en: "The same revised program routes two simulated rods past the blue pillar but crosses the red pillar correctly only on the right."
      ko: "같은 수정 프로그램으로 두 밧줄 모델을 시험한 결과. 파란 기둥은 양쪽 모두 통과했고 빨간 기둥은 오른쪽만 통과했다."
    caption:
      en: "Look at the red pillar near the top. The margin changes sign when the authors switch the rod model. The endpoint meets tolerance on both sides."
      ko: "위쪽 빨간 기둥을 보자. 밧줄 모델을 바꾸면 통과 여유를 나타내는 값의 부호가 바뀐다. 끝점은 두 경우 모두 허용 범위에 들어왔다."
    locator: "Fig. S6 · PDF p. 28"
    source: https://arxiv.org/pdf/2612.28265v1#page=28
  - image: /paper/p/2612.28265/images/hardware-trials.webp
    alt:
      en: "Two xArm robots with G2 grippers and four RealSense cameras next to task success rates for two GaP and two AOE conditions."
      ko: "G2 그리퍼를 단 xArm 두 대와 RealSense 카메라 네 대, GaP와 AOE를 각각 두 조건에서 평가한 과제별 success rate."
    caption:
      en: "Each bar represents 13 trials. Compare the last two groups by color. Cloth gains four completions while Plush loses one. The orange line averages all four tasks."
      ko: "막대 하나당 13회다. 마지막 두 묶음에서 같은 색끼리 비교하면 천 접기는 4회 늘고 봉제 인형 놓기는 1회 줄었다. 주황색 선은 네 과제 평균이다."
    locator: "Fig. 5 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.28265v1#page=12
---

## At a Glance

- **Problem.** A rope can pass the first pillar correctly and leave no room to grasp the tail at the second. The final error alone says little about which move to change.
- **Contribution.** Act, Observe, Evolve (AOE) uses the robot's recorded motion to check a simulator and its difficult decisions to design a better control program.
- **Novelty.** The agent branches from a saved state to try another action. When that change repeatedly rescues a failure, the corresponding physical response gets more weight in the next model fit.
- **Evidence.** After one round of hardware feedback, frozen programs completed 44/52 real trials across four tasks, up from 36/52. Cloth folding gained four successes with the same cloth model.
- **Limitation.** The authors crossed old and new programs with old and new rope models on three simulated starts. The hardware comparison measures the combined revision.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What can a robot learn from a motion it never made?

After wrapping a rope around pillar A, the robot needs to grasp the loose end and route it past pillar B. The planned grasp lies 46.66 mm from the center of B. The hand needs to stay outside a radius of 57 mm. The planner checks both wrist orientations and rejects both. The rejection pinpoints a decision worth revisiting. It has no measurement of how the rope would have moved under that grasp. [Fig. 6](https://arxiv.org/pdf/2612.28265v1#page=13) · [Appendix S3.2](https://arxiv.org/pdf/2612.28265v1#page=28)

That distinction determines what AOE can do with a log. In **factual replay**, the system drives a candidate model with the movements the arms actually made, such as the preceding wrap. In **decision-state rehearsal**, the system reconstructs the moment before a choice, keeps the current grasps and goals, and lets the agent test other actions. A rejected plan is enough to launch the second procedure. [§3.3, Eqs. 5–6](https://arxiv.org/pdf/2612.28265v1#page=7)

### How the simulator learns what a pull will do

The hardware consists of two seven-axis xArm robots with G2 grippers and four synchronized RealSense RGB-D cameras. A slow lift and a fast lift along the same nominal path make different properties visible. With geometry and mass fixed, the shape during a hold helps constrain stiffness. Lag and the way motion dies away help constrain damping. Changing where the robot grasps reveals how far the effect of the lift travels. [§3.1](https://arxiv.org/pdf/2612.28265v1#page=5) · [Hardware, Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12)

SAM2 segments the object and grippers in each view. CoTracker follows image points. Depth and camera calibration map each visible point into the task's 3D coordinates. At the start of a recording, the system attaches each point to a rod segment with a local offset, or to a triangle on a cloth or plush surface with fixed interpolation weights. A point that moves during a fold keeps its identity even if another layer of cloth comes closer to its old position. The fit scores visible, depth-checked samples. [Appendix S1, Eqs. S1–S2](https://arxiv.org/pdf/2612.28265v1#page=20)

{% assign tracks = page.figures[1] %}{% include paper-figure.html figure=tracks lang="en" %}

Newton runs inside RoboSimStudio. Each rope has 24 connected segments and a model of how past bending affects the present shape. Cloth has 800 triangles. The plush monkey has 62,125 tetrahedra. At 120 Hz control, the rope solver uses 16 substeps with 20 iterations each. For each new recording the system estimates the starting shape, velocity, support, grasp and relevant bending history. Measured joints determine the gripper paths. Commands and jaw widths indicate when each grasp starts and ends. Later camera frames score the rollout without steering it back toward the recording. [Table S1](https://arxiv.org/pdf/2612.28265v1#page=20) · [Solver and replay](https://arxiv.org/pdf/2612.28265v1#page=21)

One set of material coefficients must explain multiple recordings of an object. AOE minimizes a robust penalty on 3D position errors for ropes and displacement errors for cloth and plush. It balances frames and views by visibility, gives recordings equal weight and searches positive coefficients in log space. The split assigns four interactions to fitting, one to validation and one to testing per object. AOE can now reset the calibrated object to try a different maneuver while keeping the material fixed. [§3.1, Eq. 3](https://arxiv.org/pdf/2612.28265v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.28265v1#page=8)

### Giving the gripper a second approach

Within an episode, a fixed **policy graph** decides when to observe, plan, execute a skill or recover. In Routing, the program reads the rope curve, pillar positions and gripper poses, then selects an arm, grasp point and target. A planner checks reachability and collision. After each move, a fresh observation determines whether to advance or retry. Between rehearsals GPT-6 Astra edits skill arguments, their order and the conditions on transitions. Its network weights stay fixed. [§3.2](https://arxiv.org/pdf/2612.28265v1#page=6) · [Appendix S2.1](https://arxiv.org/pdf/2612.28265v1#page=24) · [Graph baselines](https://arxiv.org/pdf/2612.28265v1#page=27)

The agent gets a trace for each skill. It includes the request, execution status, displacement of the grasped region and regions to protect, and task features such as clearance from a pillar. At release, withdrawal and settling it checks whether a relation that held before release survives every required sample. Missing observations leave that check unresolved. Simulation can expose occluded material points to the agent during rehearsal. The deployed program must choose using observations, robot state and execution outcomes. [§3.2, Eq. 4](https://arxiv.org/pdf/2612.28265v1#page=6)

To revisit the blocked grasp, the agent restores the state after the first wrap, including the active grasp, controller state, graph node and observation history. The alternative branch takes hold of a visible middle segment and shifts the loose end away from B while preserving the wrap at A. The gripper releases the middle segment and observes the rope again before deciding whether to grasp the tail or repeat the preparation move. Once the tail is accessible, the program grasps it and continues around B. [Branch construction](https://arxiv.org/pdf/2612.28265v1#page=7) · [Appendix S3.2](https://arxiv.org/pdf/2612.28265v1#page=29)

{% assign regrasp = page.figures[2] %}{% include paper-figure.html figure=regrasp lang="en" %}

In a separate simulation ablation, the authors created three obstructed starts from one recording. Direct grasping reached the tail on none of them. The middle regrasp recovered access on all three, yet only one route finished successfully. The other two exceeded a 5 mm gap limit at final placement. On the successful start the authors had shifted the tail 8 mm inward. The right gripper took the middle at 3.6 s, reached the grasp near B at 11.4 s and left a settled tip error of 8.02 mm. [Fig. S8](https://arxiv.org/pdf/2612.28265v1#page=29)

{% assign access = page.figures[3] %}{% include paper-figure.html figure=access lang="en" %}

The agent also removed a redundant drag and rehearsed two programs on three training starts each. On separate starts from the same scene, the selected graph completed two full routes without using the new branch. A continuation from just after A used it once. All three passed the checks at 0.5, 1 and 3 seconds after release. In the main evaluation, the left gripper must keep its hold while the right has released, the rope must cross each pillar once on the prescribed side, meet the height limit and avoid self-intersection, and the endpoint must finish within 40 mm. [§4.3](https://arxiv.org/pdf/2612.28265v1#page=12) · [Task criteria](https://arxiv.org/pdf/2612.28265v1#page=26) · [Held-out starts](https://arxiv.org/pdf/2612.28265v1#page=29)

On the robot, the revised program did use the middle regrasp to keep the first wrap and reach the tail. Figure 6d shows the result. The authors do not report how many of the 13 hardware trials invoked that branch. [Transfer of the revised policy](https://arxiv.org/pdf/2612.28265v1#page=30)

### Which motion deserves a better model?

For an executed maneuver, AOE subtracts the measured change in clearance from the simulated change. A constant offset cancels, so it also checks the errors at both ends of the interval. The clearance term averages absolute response errors with weights of **1 + n/N**. Here N counts development layouts and n counts layouts where the original continuation failed and an alternative succeeded from the same state. Both must satisfy contact constraints and first diverge in that interval or at the very next decision. Each layout contributes at most once per interval. The fit adds the mean of clearance, visible position and post-action height errors to the original tracking objective, all in millimeters. [§3.3](https://arxiv.org/pdf/2612.28265v1#page=8)

A separate white-rope experiment makes that rule concrete. After lowering the rope at A, checking the route immediately succeeded on all three layouts. Dragging farther failed on all three. Lowering therefore received weight 2. For a clearing move, paired states were unavailable, leaving its weight at 1. Rescoring the same 14 replays across seven candidates changed the winning model. The new choice cut lowering error from 1.760 to 0.172 mm while increasing clearing error from 22.216 to 23.457 mm. The policy changed which prediction mattered most. [Table S8](https://arxiv.org/pdf/2612.28265v1#page=30)

## Evidence

### When the better prediction loses

On recorded interactions, surface agreement and task success answer different questions. Table 2 pools the two ropes. Calibration reduced their held-out Chamfer distance, the mean nearest-surface discrepancy in both directions, from 10.83 to 9.67 mm. Plush stayed at 13.89 mm. Cloth improved from 93.00 to 29.12 mm on validation recording EP16, where EMPM reached 23.71 mm. The designated cloth test recording failed initial grasp registration by a large margin, 102.94 mm against a 45 mm limit, so it received no rollout score. [Table 2](https://arxiv.org/pdf/2612.28265v1#page=9) · [Appendix S1](https://arxiv.org/pdf/2612.28265v1#page=21)

After deployment, the authors separately chose the model to use for rehearsal and the program to send to the robot. For Routing, an updated rod reduced mean absolute error (MAE) in the response to recorded motions from 10.24 to 6.44 mm. Rope S also improved, from 5.69 to 5.06 mm. The team used that rod to rehearse both tasks. For Cloth, the candidate reduced response MAE on one fold from 10.07 to 6.29 mm, but its surface MAE over the full validation recording rose from 39.48 to 119.01 mm. The authors kept the reference sheet and limited the program's placement corrections and release clearance. [Table S6](https://arxiv.org/pdf/2612.28265v1#page=27)

A separate simulation crossed each Routing graph with both rods on the same three development starts. The initial graph scored 0/3 with either rod. The revised graph scored 1/3 with the reference rod and 2/3 with the update. On the decisive start both tips were within 40 mm, at 33.37 and 23.59 mm, and both passed B. The signed margin at A went from −28.98 to +5.69 mm. That crossing changed the verdict. The update changed stiffness, damping and bending history parameters together. [Table S7 and Fig. S6](https://arxiv.org/pdf/2612.28265v1#page=28)

{% assign crossing = page.figures[4] %}{% include paper-figure.html figure=crossing lang="en" %}

### How quickly did the agent find a repair?

In another simulated Routing study, four agents began with the same graph and solved 2/8 development layouts. The authors varied access to motion summaries and to tools for inspecting trajectories and simulating alternatives. They froze the best graph for each condition, preferring the later revision in a tie. Here the planar tip tolerance was 25 mm. [Table 5](https://arxiv.org/pdf/2612.28265v1#page=11) · [Appendix S2.3](https://arxiv.org/pdf/2612.28265v1#page=26)

| Routing in simulation | After one edit | First perfect revision | Frozen graph on new layouts |
| --- | ---: | ---: | ---: |
| Neither addition | 0/8 | Never in four | 2/16 |
| Dynamics feedback only | 0/8 | 4 | 15/16 |
| Physical tools only | 8/8 | 1 | 15/16 |
| Both | 7/8 | 2 | 16/16 |

The two single additions tied on new layouts but took very different paths. Tools let the agent test whether a shortcut left the next grasp reachable. In one such test, skipping a repositioning move preserved both crossings but put the rope out of reach, so the agent kept the move. Each row represents one revision history. In a separate matched experiment with the same starting graph, physical model, skills, training conditions, allowed edits and selection rule, adding motion summaries and settled measurements raised Routing from 5/13 to 6/13. Both Cloth programs completed 13/13. [§4.2](https://arxiv.org/pdf/2612.28265v1#page=11) · [Table S5](https://arxiv.org/pdf/2612.28265v1#page=25)

The main simulation comparison used a different protocol. In fixed-model training for Rope S, Routing and Cloth, the authors ran an initial program and three revisions on disjoint batches of 3, 3, 3 and 4 conditions. They picked the highest training success rate, favored later edits in a tie and checked the selected program on five validation conditions. Both original GaP and AOE used GPT-6 Astra, but GaP built its own starting graphs. On the same calibrated assets, GaP and AOE R0 tied on Rope S, Routing and Cloth. The entire nominal advantage of R0 came from Plush, where it reused a previously trained program and scored 13/13 against 11/13. This makes the matched feedback experiment particularly useful for assessing what the extra measurements contributed. [Tables 4 and 5](https://arxiv.org/pdf/2612.28265v1#page=11) · [Appendix S2.2](https://arxiv.org/pdf/2612.28265v1#page=25)

### What transferred to the two arms?

The authors tested four tasks of their own design. Rope S measures the settled curve, Routing checks the two crossings, Cloth requires autonomous release and a single fold with root mean square error at most 40 mm and 95th-percentile error at most 70 mm at termination and three seconds after release, and Plush checks whether the monkey stays in a frame with limited torso drift. Cloth and Plush use up to 6,000 surface points fused in 4 mm voxels. The physical evaluation used 13 independent trials per method and task, separate from adaptation. R0 is the initial AOE program. R1 incorporates one round of real feedback. Both can branch during a trial while the code stays fixed. Changing a rod in simulation can affect which program gets selected for deployment. The authors kept the reference materials fixed across the hardware tests. [Appendix S2.1](https://arxiv.org/pdf/2612.28265v1#page=24) · [Completion criteria](https://arxiv.org/pdf/2612.28265v1#page=26)

| Setting and comparison | Before | After | Source |
| --- | ---: | ---: | --- |
| Two xArms, four RGB-D views · original GaP, default to calibrated assets | 53.8% of 52 | 67.3% of 52 | [Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12) |
| Same hardware · AOE R0 to R1, four tasks | 36/52 | 44/52 | [§4.3](https://arxiv.org/pdf/2612.28265v1#page=12) |
| Newton · nominal conditions, R0 to R1 | 46/52 | 47/52 | [Table 4](https://arxiv.org/pdf/2612.28265v1#page=11) |
| Newton · layout or dynamics shifts, R0 to R1 | 54/104 | 59/104 | [Appendix S3.2](https://arxiv.org/pdf/2612.28265v1#page=30) |

{% assign hardware = page.figures[5] %}{% include paper-figure.html figure=hardware lang="en" %}

Hardware success rose by 15.4 percentage points. Cloth went from 6/13 to 10/13, Routing from 8/13 to 11/13 and Rope S from 10/13 to 12/13. Plush slipped from 12/13 to 11/13. In nominal simulation Routing went the other way, from 9/13 to 8/13. These tests used the nominal rod even though the team had rehearsed R1 on the updated rod. Under shifts, R1 completed 17/52 trials with changed starting states or layouts and 42/52 with changed dynamics. A single average conceals how sensitive the program was to starting geometry. [Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12) · [Table S4](https://arxiv.org/pdf/2612.28265v1#page=25) · [Evaluation conditions](https://arxiv.org/pdf/2612.28265v1#page=28) · [Transfer](https://arxiv.org/pdf/2612.28265v1#page=30)

## Further Analysis

[RePract uses the measured pose of a released part](/paper/p/2612.18043/) to choose assembly failures to practice. AOE's blocked grasp shows why it is also worth saving the state just before a rejected command, when the robot can still change the next grasp.

**Limitation (authors).** Severe occlusion can hide deformation and contact history, so replaying a visible shape may miss the internal state that determines the next move. [§5](https://arxiv.org/pdf/2612.28265v1#page=13)

**Proposed check.** Give two agents the same recorded starts and editing budget, let each rehearse on a different rod model, then compare their frozen programs on fresh physical layouts, counting recovered grasps and completed routes separately.

### Related Papers

- [How Cléo rebuilds a scene to generate robot training data](/paper/p/2612.07934/)
- [How InSpatio-R2S2R trains a dual-arm policy for changing light](/paper/p/2612.21930/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 첫 번째 기둥을 제대로 감아도 다음 기둥 옆에 밧줄 끝을 집을 공간이 없을 수 있다. 마지막에 끝점이 얼마나 빗나갔는지만 보고는 어느 동작을 고쳐야 할지 알기 어렵다.
- **기여.** Act, Observe, Evolve(AOE)는 로봇이 실제로 움직인 기록으로 시뮬레이터를 검증하고, 다음 행동을 결정하기 어려웠던 장면을 다시 만들어 제어 프로그램을 고친다.
- **Novelty.** 저장한 상태에서 다른 행동을 시도한다. 원래 실패하던 상황을 대안 행동으로 여러 번 해결했다면 다음번 물성 보정에서 해당 구간의 움직임을 더 정확히 맞추도록 가중치를 높인다.
- **검증.** 실물 피드백 한 차례를 반영한 뒤 프로그램을 고정해 네 과제를 평가하자 성공 횟수가 36/52에서 44/52로 늘었다. 천 접기는 같은 천 모델을 쓰고도 4회 더 성공했다.
- **한계.** 밧줄 모델과 제어 프로그램을 각각 수정 전후로 나눠 교차한 실험은 시뮬레이션의 초기 상태 세 개에서 진행했다. 실물 성적에는 두 수정의 효과가 함께 들어 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 실행하지 못한 동작에서도 무엇을 배울 수 있을까

기둥 A에 밧줄을 감은 로봇이 이제 밧줄 끝을 집어 기둥 B를 돌아가야 한다. 집으려는 지점에서 B의 중심까지 거리는 46.66 mm다. 그리퍼는 기둥 중심에서 반경 57 mm 안으로 들어갈 수 없다. 경로 계획기가 손목 방향을 두 가지로 바꾸어 검사해도 모두 충돌할 것으로 예측한다. 어느 지점에서 행동을 다시 선택해야 할지는 분명하다. 다만 그리퍼가 밧줄을 집었을 때 밧줄이 어떻게 움직였을지 알려 줄 관측은 없다. [Fig. 6](https://arxiv.org/pdf/2612.28265v1#page=13) · [부록 S3.2](https://arxiv.org/pdf/2612.28265v1#page=28)

AOE는 이렇게 한 번의 실행에서 남은 기록을 두 가지 용도로 나눠 쓴다. **Factual replay**에서는 기둥 A를 감은 동작처럼 팔이 실제로 움직인 경로를 후보 모델에서 그대로 재생한다. **Decision-state rehearsal**에서는 로봇이 행동을 선택할 순간을 복원한다. 현재 잡고 있는 지점과 남은 목표를 유지한 채 다른 행동을 시험한다. 충돌 검사에서 거절된 계획도 두 번째 실험의 출발점이 된다. [§3.3, 식 5–6](https://arxiv.org/pdf/2612.28265v1#page=7)

### 같은 밧줄에 여러 동작을 시도하려면

실험 장비는 G2 그리퍼를 단 7축 xArm 두 대와 시간을 동기화한 RealSense RGB-D 카메라 네 대다. 같은 경로를 따라 물체를 천천히 들어 올릴 때와 빠르게 들어 올릴 때를 비교하면 물성에 관한 서로 다른 단서를 얻는다. 형상과 질량이 정해져 있을 때 공중에 가만히 들고 있는 동안의 모양은 강성을 추정하는 단서다. 그리퍼보다 물체가 늦게 움직이는 정도와 흔들림이 잦아드는 과정에서는 감쇠를 추정할 수 있다. 집는 위치를 바꾸면 들어 올린 영향이 물체의 어느 부분까지 전달되는지도 알 수 있다. [§3.1](https://arxiv.org/pdf/2612.28265v1#page=5) · [실험 장비, Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12)

각 카메라 영상에서 SAM2가 물체와 그리퍼를 구분하고 CoTracker가 점들을 따라간다. 각 점의 깊이와 카메라 보정값으로 작업 좌표계에서의 3차원 위치를 구한다. 녹화 첫 시점에 밧줄 위의 점은 막대 구간 하나를 기준으로 상대 위치를 정한다. 천이나 봉제 인형 위의 점은 표면을 이루는 삼각형 하나를 고르고 꼭짓점 세 개에 대한 보간 가중치를 고정한다. 천을 접는 중에 다른 겹이 원래 자리로 더 가까이 다가와도 처음 잡아 둔 점을 계속 추적할 수 있다. 실제 오차 계산에는 시야에 들어오고 깊이 검사를 통과한 점만 쓴다. [부록 S1, 식 S1–S2](https://arxiv.org/pdf/2612.28265v1#page=20)

{% assign tracks = page.figures[1] %}{% include paper-figure.html figure=tracks lang="ko" %}

물리 계산은 RoboSimStudio 안에서 Newton이 맡는다. 밧줄 하나를 막대 24개로 연결하고, 이전에 구부린 이력이 현재 모양에 미치는 영향까지 모델링한다. 천은 삼각형 800개로, 원숭이 인형은 사면체 62,125개로 표현한다. 밧줄의 경우 120 Hz 제어 주기 하나를 16단계로 나눠 단계마다 20회씩 반복 계산한다. 녹화마다 시작 형상과 속도, 물체를 받치는 곳과 잡은 곳, 밧줄이 휘어 있던 이력을 따로 추정한다. 측정한 관절 위치로 그리퍼 경로를 구하고, 명령과 그리퍼가 벌어진 폭으로 언제 집고 놓았는지 판별한다. 이후 카메라 영상은 예측을 채점할 때 사용한다. 재생 중에 관측값으로 물체를 맞춰 놓는 과정은 없다. [Table S1](https://arxiv.org/pdf/2612.28265v1#page=20) · [물리 계산과 재생](https://arxiv.org/pdf/2612.28265v1#page=21)

한 물체를 찍은 여러 영상은 같은 물성 계수로 설명해야 한다. 밧줄은 3차원 위치, 천과 인형은 첫 시점부터의 변위가 실측과 얼마나 다른지 구하고 이상치의 영향을 줄이는 loss를 적용한다. 각 영상 안에서는 관측 가능한 점을 기준으로 시점과 카메라별 기여를 조정하고, 녹화 기록끼리는 같은 가중치를 준다. 양수인 계수는 로그 공간에서 탐색한다. 물체마다 상호작용 네 건을 보정에, 한 건을 검증에, 한 건을 시험에 배정했다. 이렇게 물성을 고정하고 나면 같은 물체를 원하는 상태로 되돌린 뒤 다른 동작을 시도할 수 있다. [§3.1, 식 3](https://arxiv.org/pdf/2612.28265v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.28265v1#page=8)

### 기둥 B 옆으로 그리퍼가 들어갈 공간 만들기

한 episode 안에서 관측, 계획, 동작 실행, 복구를 언제 할지는 고정된 **policy graph**가 정한다. 밧줄을 두 기둥에 감는 Routing에서는 프로그램이 밧줄의 곡선, 기둥 위치, 그리퍼 자세를 읽어 어느 팔로 어디를 잡고 어디까지 옮길지 정한다. 계획기가 도달 가능성과 충돌 여부를 검사한다. 한 번 움직일 때마다 새로 관측해 다음 단계로 갈지 다시 시도할지 결정한다. 시뮬레이션 연습이 끝나고 다음 연습을 시작하기 전에는 GPT-6 Astra가 skill에 전달할 값과 실행 순서, 분기 조건을 편집한다. 이때 모델의 가중치는 고정한다. [§3.2](https://arxiv.org/pdf/2612.28265v1#page=6) · [부록 S2.1](https://arxiv.org/pdf/2612.28265v1#page=24) · [Graph 비교군](https://arxiv.org/pdf/2612.28265v1#page=27)

Agent는 skill마다 요청한 동작과 실행 상태, 잡은 부분과 움직이면 안 되는 부분의 변위, 기둥과의 간격 같은 과제별 측정값을 읽는다. 잡고 있을 때 만족하던 조건이 손을 놓고, 그리퍼가 물러나고, 물체가 멈출 때까지 모든 필수 시점에서 유지되는지 확인한다. 관측이 빠진 시점이 있으면 판단을 보류한다. 시뮬레이션 연습 중에는 카메라에 가려진 점도 따라갈 수 있다. 실물에서 동작을 정하는 프로그램에는 실제 관측과 로봇 상태, 동작을 실행한 결과만 주어진다. [§3.2, 식 4](https://arxiv.org/pdf/2612.28265v1#page=6)

막혔던 동작을 다시 검토하기 위해 agent는 A를 감은 직후로 돌아간다. 어느 곳을 잡고 있는지, 제어기와 policy graph가 어디까지 진행됐는지, 지금까지 무엇을 관측했는지를 함께 복원한다. 새로 만든 분기에서는 눈에 보이는 밧줄 중간을 집는다. A를 감은 상태를 유지하면서 밧줄 끝이 B에서 멀어지도록 당긴다. 그리퍼가 밧줄 중간을 놓은 다음 다시 관측해서 끝을 바로 집을 수 있는지, 중간을 다시 잡고 한 번 더 옮겨야 하는지 결정한다. 접근할 공간이 생기면 밧줄 끝을 집고 B를 돌아간다. [분기 실험, §3.2](https://arxiv.org/pdf/2612.28265v1#page=7) · [부록 S3.2](https://arxiv.org/pdf/2612.28265v1#page=29)

{% assign regrasp = page.figures[2] %}{% include paper-figure.html figure=regrasp lang="ko" %}

별도 ablation에서는 녹화 한 건을 바탕으로 밧줄 끝을 잡기 어려운 초기 상태 세 개를 시뮬레이션에 만들었다. 바로 집는 방법은 세 번 모두 접근에 실패했다. 중간을 다시 잡는 방법은 세 번 모두 끝을 집을 수 있게 됐지만 경로까지 완성한 경우는 한 번이었다. 나머지 두 번은 마지막에 내려놓을 때 간격이 허용치 5 mm를 넘었다. 성공한 사례는 처음에 밧줄 끝을 안쪽으로 8 mm 옮겨 둔 경우다. 오른쪽 그리퍼가 3.6초에 중간을 잡고 11.4초에 B 근처를 잡았다. 밧줄이 멈춘 뒤 끝점 오차는 8.02 mm였다. [Fig. S8](https://arxiv.org/pdf/2612.28265v1#page=29)

{% assign access = page.figures[3] %}{% include paper-figure.html figure=access lang="ko" %}

Agent는 불필요하게 밧줄을 더 끄는 동작도 제거하고 프로그램 두 개를 각각 세 초기 상태에서 연습했다. 같은 장면에서 따로 남겨 둔 초기 상태로 시험하자 선정한 프로그램은 처음부터 시작한 두 번 모두 새 분기를 쓰지 않고 경로를 완성했다. A를 감은 직후부터 시작한 경우에는 새 분기를 한 번 썼다. 세 경우 모두 놓은 뒤 0.5초, 1초, 3초에 검사를 통과했다. 본 평가에서는 왼쪽 그리퍼가 계속 잡고 있고 오른쪽은 놓은 상태여야 한다. 밧줄이 각 기둥의 지정된 쪽을 한 번씩 지나고 높이 제한을 지켜야 하며, 자기 자신과 교차해도 안 된다. 끝점 오차는 40 mm 이내여야 한다. [§4.3](https://arxiv.org/pdf/2612.28265v1#page=12) · [과제 채점 기준](https://arxiv.org/pdf/2612.28265v1#page=26) · [별도 초기 상태](https://arxiv.org/pdf/2612.28265v1#page=29)

실물에서도 수정한 프로그램이 밧줄 중간을 다시 잡아 A를 감은 상태를 유지하면서 끝을 잡을 공간을 확보했다. 그 결과가 Fig. 6(d)다. 실물 13회 중 몇 회에서 이 분기를 호출했는지는 보고되지 않았다. [수정한 프로그램의 실물 전이](https://arxiv.org/pdf/2612.28265v1#page=30)

### 어느 구간의 예측에 더 큰 가중치를 줄까

실제로 팔이 움직인 구간에서는 기둥과 밧줄 사이 간격이 얼마나 변했는지 구한다. 시뮬레이션의 변화량에서 실측 변화량을 빼면 처음부터 끝까지 일정하게 어긋난 오차는 사라지므로 구간 양 끝의 오차도 따로 본다. 각 구간의 변화량 오차에 절댓값을 취하고 **1 + n/N**을 가중치로 써서 평균을 낸다. N은 개발용 배치 수, n은 같은 상태에서 원래 방법이 실패하고 대안이 성공한 배치 수다. 두 방법 모두 접촉 조건을 지키고 해당 구간이나 바로 다음 결정에서 처음으로 행동이 달라져야 한다. 한 배치는 구간마다 최대 한 번 센다. 이 간격 오차와 보이는 점의 위치 오차, 동작 후 높이 오차를 모두 mm로 구해 세 값의 평균을 기존 추적 loss에 더한다. [§3.3](https://arxiv.org/pdf/2612.28265v1#page=8)

흰 밧줄을 이용한 별도 실험을 보자. A에서 밧줄을 내려놓고 바로 경로를 확인하면 세 배치 모두 성공했고, 더 끌면 세 배치 모두 실패했다. 따라서 내려놓는 구간의 가중치는 2가 된다. 장애물을 벗어나는 구간은 짝지어 비교할 수 있는 저장 상태가 없어 가중치가 1로 남았다. 후보 모델 일곱 개에 걸쳐 같은 재생 기록 14개를 새 가중치로 다시 채점하니 선택되는 모델이 바뀌었다. 새 모델은 내려놓을 때의 오차를 1.760 mm에서 0.172 mm로 줄였지만 장애물을 벗어날 때의 오차는 22.216 mm에서 23.457 mm로 키웠다. 어떤 예측을 더 중요하게 볼지를 행동 실험의 결과로 정한 셈이다. [Table S8](https://arxiv.org/pdf/2612.28265v1#page=30)

## 검증 결과

### 한 동작을 더 잘 예측하고도 탈락한 모델

녹화한 동작을 재생하면서 실제 표면과 얼마나 잘 맞는지부터 확인했다. Table 2는 두 종류의 밧줄을 합쳐 보고한다. 한 표면의 점에서 다른 표면의 가장 가까운 점까지 거리를 양방향으로 구해 평균한 값이 Chamfer distance다. 보정 후 별도로 남겨 둔 시험 영상에서 밧줄의 오차는 10.83 mm에서 9.67 mm로 줄었다. 인형은 13.89 mm로 같았다. 천은 검증 영상 EP16에서 93.00 mm에서 29.12 mm로 줄었고 같은 조건에서 EMPM은 23.71 mm였다. 원래 시험용으로 지정한 천 영상은 시작할 때 잡은 위치를 맞추는 과정에서 오차가 102.94 mm로 허용치 45 mm를 넘어 채점에서 제외됐다. [Table 2](https://arxiv.org/pdf/2612.28265v1#page=9) · [부록 S1](https://arxiv.org/pdf/2612.28265v1#page=21)

실물 피드백을 받은 뒤 저자들은 연습에 쓸 물체 모델과 로봇에서 실행할 프로그램을 따로 선정했다. Routing에서 밧줄 모델을 바꾸자 기록한 동작에 따른 변화량의 평균 절대 오차(MAE)가 10.24 mm에서 6.44 mm로 줄었다. Rope S에서도 5.69 mm에서 5.06 mm로 줄어 두 과제 모두 이 모델로 연습했다. 천의 후보 모델은 한 번 접을 때의 변화량 MAE를 10.07 mm에서 6.29 mm로 줄였지만, 검증 영상 전체의 표면 MAE는 39.48 mm에서 119.01 mm로 키웠다. 저자들은 기존 천 모델을 유지하고 프로그램에서 내려놓을 위치를 보정하는 범위와 손을 놓을 때의 간격을 제한했다. [Table S6](https://arxiv.org/pdf/2612.28265v1#page=27)

Routing에서는 시뮬레이션의 초기 상태 세 개를 고정한 뒤 밧줄 모델 두 개와 프로그램 두 개를 교차했다. 처음 프로그램은 어느 모델을 써도 0/3이었다. 수정한 프로그램은 기존 모델에서 1/3, 새 모델에서 2/3이었다. 판정이 갈린 첫 번째 초기 상태에서 끝점 오차는 각각 33.37 mm와 23.59 mm로 모두 40 mm 안에 들었고 기둥 B도 통과했다. 판정을 바꾼 것은 기둥 A였다. 정해진 쪽을 지났는지 나타내는 값이 −28.98 mm에서 +5.69 mm로 바뀌었다. 두 모델 사이에는 굽힘 강성과 감쇠, 굽힘 이력을 반영하는 계수의 차이가 함께 있다. [Table S7과 Fig. S6](https://arxiv.org/pdf/2612.28265v1#page=28)

{% assign crossing = page.figures[4] %}{% include paper-figure.html figure=crossing lang="ko" %}

### Agent는 몇 번 만에 해결책을 찾았나

별도의 Routing 시뮬레이션에서 각 조건의 agent가 모두 같은 프로그램으로 출발해 개발용 배치 8개 중 2개를 해결했다. 저자들은 물체의 움직임을 요약한 피드백을 제공할지, 궤적을 살피고 대안 동작을 시뮬레이션할 도구를 제공할지를 각각 바꿨다. 조건마다 개발 성적이 가장 좋은 프로그램을 골라 고정하고, 동점일 때는 나중에 수정한 버전을 택했다. 이 실험의 평면상 끝점 허용 오차는 25 mm다. [Table 5](https://arxiv.org/pdf/2612.28265v1#page=11) · [부록 S2.3](https://arxiv.org/pdf/2612.28265v1#page=26)

| 시뮬레이션 Routing | 첫 수정 후 | 8개 모두 성공한 첫 시점 | 고정 후 새 배치 |
| --- | ---: | ---: | ---: |
| 둘 다 없음 | 0/8 | 4회까지 미달 | 2/16 |
| Dynamics feedback만 제공 | 0/8 | 4회차 | 15/16 |
| 물리 실험 도구만 제공 | 8/8 | 1회차 | 15/16 |
| 둘 다 제공 | 7/8 | 2회차 | 16/16 |

하나씩만 제공한 두 조건은 새 배치에서 성적이 같았지만 해결책을 찾는 속도는 달랐다. 도구가 있으면 특정 동작을 생략한 뒤에도 다음 위치를 잡을 수 있는지 시험할 수 있다. 실제로 밧줄 위치를 조정하는 동작을 생략해 보니 두 기둥을 지나는 조건은 유지됐지만 그리퍼가 밧줄에 닿지 않았다. Agent는 이 동작을 남겼다. 표의 각 행은 한 번의 수정 과정에서 나온 결과다. 별도 실험에서는 시작 프로그램과 물체 모델, skill, 학습 조건, 허용한 수정 범위와 선정 기준을 맞췄다. 동작별 움직임과 물체가 멈춘 뒤의 측정값을 추가하자 Routing은 5/13에서 6/13으로 늘었고 천 접기는 두 조건 모두 13/13이었다. [§4.2](https://arxiv.org/pdf/2612.28265v1#page=11) · [Table S5](https://arxiv.org/pdf/2612.28265v1#page=25)

본 시뮬레이션 비교에는 다른 조건이 적용됐다. Rope S, Routing, 천 접기에서 물체 모델을 고정하고 연습할 때는 초기 프로그램과 세 차례 수정한 버전을 서로 겹치지 않는 조건 3개, 3개, 3개, 4개에서 각각 실행했다. 학습 중 success rate가 가장 높고 동점이면 더 나중에 만든 프로그램을 골라 검증 조건 5개에서 확인했다. 기존 GaP와 AOE는 둘 다 GPT-6 Astra를 썼지만 GaP는 자체적으로 초기 프로그램을 만들었다. 같은 보정 모델을 쓴 기존 GaP와 AOE의 R0는 Rope S, Routing, 천 접기에서 동률이었다. 기준 조건에서 R0가 앞선 차이는 전부 인형에서 나왔다. 이 과제에서 R0는 이전에 학습한 프로그램을 재사용해 13/13, GaP는 11/13을 기록했다. 움직임 측정값을 더 준 효과를 판단하려면 앞서 초기 프로그램까지 맞춘 실험을 함께 봐야 하는 이유다. [Tables 4–5](https://arxiv.org/pdf/2612.28265v1#page=11) · [부록 S2.2](https://arxiv.org/pdf/2612.28265v1#page=25)

### 양팔 로봇에서 무엇이 달라졌나

저자들이 설계한 과제는 네 개다. Rope S는 밧줄이 멈춘 뒤 S자 곡선을 얼마나 잘 따르는지, Routing은 두 기둥을 제대로 돌아갔는지 확인한다. 천을 한 번 접은 뒤 로봇이 스스로 손을 놓아야 한다. 종료 시점과 놓은 지 3초 뒤에 모두 천의 모양 오차가 RMS 기준 40 mm, 95백분위수 기준 70 mm 이내여야 한다. 원숭이 인형은 몸통이 지나치게 밀리지 않으면서 정해진 틀 안에 들어가야 한다. 천과 인형은 4 mm 크기의 voxel에 표면의 점을 최대 6,000개까지 모아 사용한다. 실물 평가는 프로그램을 수정할 때 쓴 기록과 별개로 각 방법과 과제마다 독립적으로 13회씩 진행했다. R0는 AOE의 초기 프로그램이고 R1은 실물 피드백을 한 차례 반영한 버전이다. 둘 다 평가 중 코드는 고정하고 관측에 따라 다른 분기를 실행할 수 있다. 시뮬레이션에서 밧줄 모델을 바꾸면 실물로 가져갈 프로그램이 달라질 수 있다. 실물 평가에서는 기준 재료를 고정했다. [부록 S2.1](https://arxiv.org/pdf/2612.28265v1#page=24) · [완료 조건](https://arxiv.org/pdf/2612.28265v1#page=26)

| 환경과 비교 조건 | 변경 전 | 변경 후 | 근거 |
| --- | ---: | ---: | --- |
| xArm 두 대와 RGB-D 카메라 네 대 · 기존 GaP의 기본 모델과 보정 모델 | 52회 중 53.8% | 52회 중 67.3% | [Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12) |
| 같은 장비 · 네 과제에서 AOE R0와 R1 | 36/52 | 44/52 | [§4.3](https://arxiv.org/pdf/2612.28265v1#page=12) |
| Newton · 기준 조건에서 R0와 R1 | 46/52 | 47/52 | [Table 4](https://arxiv.org/pdf/2612.28265v1#page=11) |
| Newton · 초기 배치 또는 물성을 바꿔 R0와 R1 평가 | 54/104 | 59/104 | [부록 S3.2](https://arxiv.org/pdf/2612.28265v1#page=30) |

{% assign hardware = page.figures[5] %}{% include paper-figure.html figure=hardware lang="ko" %}

실물 success rate는 15.4%p 올랐다. 천 접기는 6/13에서 10/13, Routing은 8/13에서 11/13, Rope S는 10/13에서 12/13으로 늘었고 인형은 12/13에서 11/13으로 줄었다. 반면 기준 조건의 시뮬레이션에서 Routing은 9/13에서 8/13으로 줄었다. R1을 연습할 때는 새 밧줄 모델을 썼지만 이 평가에서는 두 프로그램 모두 기준 모델을 썼다. 조건을 바꾼 시험에서도 R1은 초기 상태나 배치를 바꾸면 17/52, 물성을 바꾸면 42/52였다. 평균만 보면 시작할 때 물체가 어디에 어떤 모양으로 놓였는지에 따라 성적이 얼마나 갈렸는지 놓치기 쉽다. [Fig. 5](https://arxiv.org/pdf/2612.28265v1#page=12) · [Table S4](https://arxiv.org/pdf/2612.28265v1#page=25) · [시험 조건](https://arxiv.org/pdf/2612.28265v1#page=28) · [실물 전이](https://arxiv.org/pdf/2612.28265v1#page=30)

## 추가 분석

[RePract는 손을 놓은 뒤 측정한 부품 자세](/paper/p/2612.18043/)로 어떤 조립 실패를 연습할지 정한다. AOE에서 밧줄 끝을 집지 못한 사례를 보면, 다음에 잡을 곳을 바꿔 볼 수 있도록 명령이 거절되기 직전의 상태도 저장할 가치가 있다.

**한계(저자).** 물체가 심하게 가려지면 그동안의 변형과 접촉을 관찰하기 어려워 보이는 모양을 복원해도 다음 움직임을 결정할 내부 상태를 놓칠 수 있다. [§5](https://arxiv.org/pdf/2612.28265v1#page=13)

**확인 제안.** 같은 초기 상태 기록과 수정 기회를 두 agent에 주고 각각 다른 밧줄 모델에서 연습시킨 뒤, 프로그램을 고정하고 새로운 실물 배치에서 막힌 파지를 복구한 횟수와 전체 경로를 완성한 횟수를 따로 비교해 보자.

### 관련 논문

- [Cléo가 실제 장면을 재구성해 로봇 학습 데이터를 만드는 과정](/paper/p/2612.07934/)
- [InSpatio-R2S2R가 조명 변화에 대응하는 양팔 정책을 학습하는 과정](/paper/p/2612.21930/)
