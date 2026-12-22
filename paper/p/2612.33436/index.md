---
layout: paper-brief
nav_exclude: true
section: paper
title: "Demo2Eval: From a Single Demonstration to Faithful Real-World Robot Policy Evaluation"
description: "Demo2Eval kept a simulated conveyor moving during inference. For π₀.₅, predicted success rose from 9% to 25%, close to 26.7% on the real YAM robot."
paper_id: "arxiv:2612.33436"
permalink: /paper/p/2612.33436/
comment_id: "paper-2612.33436"
date: 2026-12-22
published_on: 2026-12-20
language: en
comments: true
authors: ["Kaifeng Zheng", "Yiyang Jin", "Ziyang Gong", "Yun Hong", "Guantian Huang", "Xue Yang", "Minghuan Liu"]
affiliations: ["Shanghai Innovation Institute", "Shanghai Jiao Tong University", "Fudan University", "Tongji University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.33436v1"
aliases: ["Demo2Eval", "DROID-10", "RoboDojo", "YAM", "OpenWAM", "Xiaomi-Robotics-1", "XR1"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.33436v1
  - label: Code
    url: https://github.com/SII-LiuLab/Demo2Eval
summary: "Keeping the simulated conveyor in motion during inference brought π₀.₅’s success rate from 9% to 25%, close to the real robot’s 26.7%. Across five YAM tasks and two policies, the mean absolute error fell from 11.44 to 8.64 percentage points."
summary_ko: "π₀.₅가 다음 동작을 계산하는 동안에도 가상 컨베이어를 움직이자 success rate가 9%에서 25%로 올라 실물의 26.7%에 가까워졌다. 양팔 YAM의 다섯 과제와 두 policy에 걸쳐 실물 대비 평균 절대 오차는 11.44%p에서 8.64%p로 줄었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.system, contribution.method, contribution.empirical-analysis, artifact.evaluation-protocol, transfer.real-to-sim, evalcoverage.multi-task-evaluation, repro.environment-spec]
featured_tags: [transfer.real-to-sim, execution.asynchronous-inference, bench.robodojo, modelname.pi0-5, metric.real-robot-success-rate]
conditions:
  - label: "Scene Architect and Method Engineer · one recording per scene and fixed-case checks of proposed revisions"
    source: "Figs. 1–2, §III, pp. 1–4, Appendix B, pp. 12–14, Table VI"
    tags: [methodrole.proposed-method, agent.tool-use, agent.skill-library, agent.self-verification, role.verifier, mechanism.iterative-refinement, datasource.robot-demonstrations, datasource.real-world-data, dataunit.trajectory, dataunit.scene, dataquality.calibration, alignment.time-synchronized, cameraview.multi-view, evalenv.offline-replay, protocol.offline-evaluation]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.reference-measurement, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement, stage.data-collection]
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "DROID-10 · Demo2Eval scene fidelity and recorded-command replay on ten scenes"
    source: "Table I and Fig. 3, p. 4, Figs. 8–9, p. 12, Appendix C-A–B, p. 15"
    tags: [methodrole.proposed-method, datasetname.droid, resourcerole.evaluation-source, evalenv.offline-replay, evalenv.simulation, dataunit.scene, dataunit.image-pair, dataunit.trajectory, task.grasping, action.gripper-command, protocol.offline-evaluation, protocol.automated-scoring, metric.success-rate, metric.pose-error, metric.rmse, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.evaluation-only, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "DROID-10 · published WorldMirror comparison with recorded-command replay"
    source: "Table I, p. 4, baseline values as reported by WorldMirror"
    tags: [methodrole.baseline, datasetname.droid, resourcerole.evaluation-source, evalenv.offline-replay, evalenv.simulation, protocol.offline-evaluation, metric.pose-error, metric.success-rate]
  - label: "RoboDojo · π₀.₅ and OpenWAM under native Sync · 27 tasks per model"
    source: "Tables II and V, pp. 5 and 9, Appendix A-B–C, p. 8"
    tags: [methodrole.baseline, bench.robodojo, evalenv.simulation, family.vla, family.wam, modelname.pi0-5, action.joint-position, action.cartesian-pose, action.gripper-command, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, ablation.frozen-policy, probe.matched-baseline]
  - label: "RoboDojo · π₀.₅ Async · absolute joint targets at 25 Hz"
    source: "Tables II and V, pp. 5 and 9, Appendix A-A–D, pp. 7–11"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.simulation, sim.isaac-sim, sim.physx, family.vla, modelname.pi0-5, action.joint-position, action.gripper-command, execution.action-chunking, execution.asynchronous-inference, alignment.asynchronous-streams, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, ablation.frozen-policy, task.pick-and-place, task.folding, task.pouring, task.insertion, object.clutter, scenario.tabletop, robust.visual-shift]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo · OpenWAM Async · absolute end-effector targets at 25 Hz with per-row IK"
    source: "Tables II and V, pp. 5 and 9, Appendix A-A–D, pp. 7–11"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.simulation, sim.isaac-sim, sim.physx, family.wam, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.asynchronous-inference, alignment.asynchronous-streams, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, ablation.frozen-policy, task.pick-and-place, task.folding, task.pouring, task.insertion, object.clutter, scenario.tabletop, robust.visual-shift]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "RoboDojo · refresh observations, pause after chunk exhaustion, or do both"
    source: "Fig. 4 and Table III, p. 5, Appendix A-B–D and Table V, pp. 8–11"
    tags: [methodrole.ablation, probe.counterfactual-test, probe.controlled-ablation, bench.robodojo, evalenv.simulation, family.vla, family.wam, modelname.pi0-5, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, ablation.frozen-policy, auditoutcome.sensitivity]
  - label: "Physical YAM · π₀.₅ and XR1 · 30 independent trials for each of ten task–policy pairs"
    source: "Fig. 1, p. 1, Table IV and §IV-D, p. 6, Fig. 10 and Appendix B-C, p. 13"
    tags: [evalenv.real-robot, armcount.bimanual, modelname.pi0-5, family.vla, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.handover, task.insertion, task.button-pressing, object.tight-tolerance, execution.action-chunking, protocol.closed-loop-rollout, collectionmethod.policy-rollouts, metric.success-rate, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Reconstructed YAM · Sync · π₀.₅ and XR1 · 100 rollouts per pair"
    source: "Table IV and §IV-D, p. 6, Appendix B-C, p. 13"
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, family.vla, modelname.pi0-5, scenario.tabletop, task.grasping, task.pick-and-place, task.handover, task.insertion, task.button-pressing, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, ablation.frozen-policy, probe.matched-baseline, metric.success-rate]
  - label: "Reconstructed YAM · Async · π₀.₅ and XR1 · 100 rollouts per pair"
    source: "Fig. 2, §III-B, p. 3, Table IV, Fig. 5 and §IV-D, p. 6, Appendix A-A, p. 7, Appendix C-C, p. 16"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, sim.physx, armcount.bimanual, family.vla, modelname.pi0-5, scenario.tabletop, task.grasping, task.pick-and-place, task.handover, task.insertion, task.button-pressing, execution.action-chunking, execution.asynchronous-inference, alignment.asynchronous-streams, protocol.closed-loop-rollout, protocol.automated-scoring, ablation.frozen-policy, probe.matched-baseline, metric.success-rate, auditoutcome.ranking-reversal, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Physical YAM · π₀.₅ Async versus Real-Time Chunking on three tasks · 30 trials per setting"
    source: "Appendix C-D, Table VII, p. 16"
    tags: [evalenv.real-robot, armcount.bimanual, modelname.pi0-5, family.vla, execution.asynchronous-inference, execution.action-chunking, protocol.closed-loop-rollout, task.button-pressing, task.pick-and-place, metric.success-rate]
  - label: "Reconstructed YAM · π₀.₅ Async versus Real-Time Chunking · 100 rollouts per setting"
    source: "Appendix C-D, Table VII, p. 16"
    tags: [evalenv.simulation, armcount.bimanual, modelname.pi0-5, family.vla, execution.asynchronous-inference, execution.action-chunking, protocol.closed-loop-rollout, task.button-pressing, task.pick-and-place, metric.success-rate]
figures:
  - image: "/paper/p/2612.33436/images/fig-2-runtime.png"
    alt:
      en: "Scene reconstruction and replay on the right, with separate clocks for physics, sensors, inference and control on the left"
      ko: "오른쪽의 장면 복원과 replay 절차, 왼쪽의 물리 계산·센서·inference·제어 시점"
    caption:
      en: "Start on the right with the recording. Follow the reconstructed task to the left and look at Hold. Physics steps and camera captures continue between action chunks."
      ko: "오른쪽에서 시연으로 복원한 장면을 왼쪽 simulator에 넘긴다. 아래 Hold 구간에도 물리 계산과 카메라 촬영은 계속된다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.33436v1#page=3"
  - image: "/paper/p/2612.33436/images/fig-10-yam.png"
    alt:
      en: "Four moments in each YAM demonstration, from bottle placement to the rotating alarm clock"
      ko: "병 옮기기부터 회전하는 시계의 버튼 누르기까지 YAM의 다섯 시연을 네 장면씩 보여주는 사진"
    caption:
      en: "Read the fourth row from release to lift. Scoring continues past the last picture until the right gripper has released the cube and it has settled beyond the belt."
      ko: "네 번째 줄은 왼손이 큐브를 놓고 오른손이 집어 올리는 과정이다. 마지막 사진 이후 오른손이 큐브를 놓고 벨트 밖에 안착할 때까지 채점이 이어진다."
    locator: "Fig. 10"
    source: "https://arxiv.org/pdf/2612.33436v1#page=13"
  - image: "/paper/p/2612.33436/images/fig-5-agreement.png"
    alt:
      en: "Real and simulated YAM scenes beside a scatterplot of measured and predicted success for π₀.₅ and XR1"
      ko: "실물과 복원한 YAM 장면, π₀.₅와 XR1의 실물 및 비동기 simulation success rate 산점도"
    caption:
      en: "The horizontal axis gives physical success. In the blue conveyor pair, the cross for π₀.₅ sits near the diagonal and the square for XR1 sits at zero simulated successes."
      ko: "가로축은 실물 success rate다. 컨베이어를 표시한 파란 점 중 π₀.₅의 십자는 대각선 가까이에 있지만 XR1의 사각형은 simulation success rate가 0%인 위치에 있다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.33436v1#page=6"
---

## At a Glance

- **Problem.** A simulator that stops a conveyor whenever a policy thinks gives the gripper time the real robot never gets.
- **Contribution.** Demo2Eval builds an interactive scene from one demonstration and tests how closely a trained policy’s simulated success predicts its performance on hardware.
- **Novelty.** Recorded commands expose errors in the reconstructed contacts. Once the scene is fixed, cameras, physics and control keep running on their own schedules during inference.
- **Evidence.** For two policies on five bimanual YAM tasks, asynchronous simulation cut the mean absolute error from 11.44 to 8.64 percentage points. Spearman rank correlation rose from 0.804 to 0.957.
- **Limitation.** The same timing change that brought π₀.₅ close to the physical conveyor result took XR1 farther away. The average covers ten task–policy pairs.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### When does the conveyor pickup count?

The left arm of a YAM robot puts a cube on a moving belt. The right gripper must intercept it, lift it and set it on the table. Look at the fourth row in Figure 10. The final photograph shows the lift. Two tests still matter at that point. Is the cube steady in the gripper, and where does it land after release?

The cube must stay stable relative to the right gripper for half a second at least 6 cm above the belt. The authors define stability by limits of 2 cm/s on linear speed and 0.1 rad/s on angular speed. After release, the cube must rest on the table for one second at least 2 cm beyond the right edge of the belt. A cube that slips back onto the belt earns zero. The simulator checks its own state against the task rule even when the policy is looking at an older image. [Appendix B-C, Fig. 10](https://arxiv.org/pdf/2612.33436v1#page=13) · [Appendix A-A](https://arxiv.org/pdf/2612.33436v1#page=7)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

### How does one recording become a test?

One demonstration supplies three camera streams, including overhead and wrist views for YAM, together with robot states and actions. The system also needs the robot and camera specifications and a task definition. The demonstration serves to reconstruct the scene. The policies under test already learned from physical demonstrations. [Fig. 1](https://arxiv.org/pdf/2612.33436v1#page=1) · [§III-A](https://arxiv.org/pdf/2612.33436v1#page=2)

The Scene Architect places the cameras and support surfaces in the robot base frame and fits the object poses to silhouettes across views. Each movable object gets a mesh for rendering and a separate shape for collision detection. A field of 3D Gaussians represents the static surroundings. The controller replays the timestamped arm and gripper commands. Gravity and contact determine where the cube actually goes, so a misplaced collision surface can turn a recorded pickup into a miss. [§III-C](https://arxiv.org/pdf/2612.33436v1#page=4) · [Appendix B-A](https://arxiv.org/pdf/2612.33436v1#page=12)

The first frame where the replay diverges guides the repair. If the fingers miss, the agent checks their measured positions against the commands before changing the collision surfaces. If the grasp holds but the object looks wrong, the agent can change the visible mesh while preserving the contact geometry. Figure 8 gives a concrete example from DROID. At frame 58 the wrist camera reveals the hole missing from a solid disk. The sixth reconstruction shows a ring. A reviewer compares matched views, while the host scores the task and keeps the previous version on a tie. [Figs. 8–9](https://arxiv.org/pdf/2612.33436v1#page=12) · [Table VI](https://arxiv.org/pdf/2612.33436v1#page=13)

For recurring errors, a second agent, the Method Engineer, specifies when to use a repair and when to reject it. The host tests the revision against its parent on fixed cases from at least two recordings. It checks progress, task completion, image similarity, joint tracking and peak penetration between objects. Later reconstructions get the revision only if it improves the target measure and keeps the others within tolerance. [Appendix B-D](https://arxiv.org/pdf/2612.33436v1#page=13)

### Where can the cube move during inference?

With the scene fixed, a separate process runs the policy. Each sensor packet has a capture time and a time when it becomes readable. At a query the policy gets the newest available packet from each stream. The wrist image may show the cube farther upstream than its current position, and the joint state may already describe a later pose. Subtracting capture time from query time gives the age of each observation. [§III-B, Fig. 2](https://arxiv.org/pdf/2612.33436v1#page=3)

The policy returns an action chunk, a sequence of targets. The controller completes the interpolation and hold for the current target before switching to a new chunk. If the old chunk runs out first, the controller holds its final target while the belt keeps moving. The server acknowledges completion after the last physics step. At the next query the policy sees whatever has arrived by then. On YAM, about one second of simulated physics elapsed per second of inference. The two simulation modes used the same time budget and termination rules. [Appendix A-A](https://arxiv.org/pdf/2612.33436v1#page=7) · [§IV-D](https://arxiv.org/pdf/2612.33436v1#page=6)

## Operating Conditions

### Can the simulator predict physical success?

The authors fixed each reconstruction, camera viewpoint, policy checkpoint, low-level controller, starting protocol and scoring rule. Sync freezes physics during inference. Async lets the simulation advance and supplies observations as they become available. Each entry below is the success rate for **π₀.₅ / Xiaomi-Robotics-1 (XR1)** in percent. The physical trials form the independent reference. [Table IV](https://arxiv.org/pdf/2612.33436v1#page=6)

| YAM evaluation · trials per policy and task | Conveyor | Alarm clock | Block stacking | Bottle placement | Coin deposit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Real robot · 30 | 26.7 / 10 | 23.3 / 50 | 70 / 86.7 | 50 / 20 | 20 / 6.7 |
| Simulation · Sync · 100 | 9 / 3 | 37 / 68 | 62 / 70 | 37 / 25 | 9 / 11 |
| Simulation · Async · 100 | 25 / 0 | 33 / 54 | 60 / 65 | 33 / 22 | 10 / 7 |

On the conveyor, the absolute error for π₀.₅ fell from 17.7 to 1.7 percentage points, while the error for XR1 rose from 7 to 10 points. On the rotating alarm clock both estimates moved down toward the real rates. That task requires tracking the same button after 0.05 rad of rotation and pressing it at least 3 mm with at least 0.1 N for 30 ms. A visually plausible approach can miss the moving button. [Appendix B-C](https://arxiv.org/pdf/2612.33436v1#page=13)

{% assign agreement = page.figures[2] %}{% include paper-figure.html figure=agreement lang="en" %}

Averaging the ten absolute errors equally gives the reported 11.44 and 8.64 points. Ranking the same ten entries gives Spearman correlations of 0.804 and 0.957. Consider the two coin deposits. Sync put XR1 ahead 11% to 9%. Async put π₀.₅ ahead 10% to 7%, restoring the physical order while still underestimating π₀.₅ by ten points. The authors also measured each entry’s largest physical success margin over which an ordering went wrong. Averaging those penalties on a zero-to-one scale gives a mean maximum rank violation of 0.133 under Sync and 0.040 under Async. [Table IV](https://arxiv.org/pdf/2612.33436v1#page=6) · [Appendix C-C](https://arxiv.org/pdf/2612.33436v1#page=16)

### What does the drop on the RoboDojo conveyor measure?

RoboDojo uses a separate simulated task and takes Sync as its reference. The authors kept physics at 250 Hz and commands at 25 Hz. Each command spans eight interpolation steps and two hold steps. π₀.₅ sends joint targets. OpenWAM sends end-effector targets that require inverse kinematics at each command. For both policies, the runtime requests a fresh chunk only after the previous one physically finishes. There is no added network delay. [Appendix A-B](https://arxiv.org/pdf/2612.33436v1#page=8)

**Align** refreshes images and state together at the inference request. **Pause** freezes physics and scoring while the controller waits with no commands left. The authors toggled each independently in Async. Each cell counts successful Conveyor pickup rollouts out of 100. [Fig. 4](https://arxiv.org/pdf/2612.33436v1#page=5) · [Table V](https://arxiv.org/pdf/2612.33436v1#page=9)

| RoboDojo simulation | Sync | Async | Async + Align | Async + Pause | Async + both |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀.₅ | 21 | 8 | 8 | 12 | 21 |
| OpenWAM | 40 | 22 | 29 | 44 | 40 |

Refreshing the image alone leaves time for the cube to move during inference. Pausing alone can preserve an already outdated observation. Together the switches recover the synchronous count for both policies. The YAM experiment supplies a physical reference for its own setup. These counts alone cannot explain why the direction of the shift differs between the two conveyors.

Selection matters too. Tables II and III keep tasks with at least 6% synchronous success for π₀.₅ or 10% for OpenWAM, then take the 15 largest absolute shifts per model. Across those subsets the mean absolute distance to Sync falls from 7.64 to 5.64 points with both switches. Across all 27 tasks it falls from 4.92 to 4.36. Even on a static table, Build tower shifts by −13 points for π₀.₅ and +11 for OpenWAM under Async. A single average success rate hides such reversals. [Appendix A-C](https://arxiv.org/pdf/2612.33436v1#page=8) · [Table V](https://arxiv.org/pdf/2612.33436v1#page=9)

### What does a successful replay establish?

On DROID-10 the recorded commands completed all ten reconstructed tasks. WorldMirror also reached 100% replay success. Demo2Eval reduced mean motion direction error from 10.90° to 5.21°, while displacement length error was slightly larger at 1.89 versus 1.79 cm. These checks reuse the recording that guided reconstruction. A new policy can place its fingers elsewhere and encounter contacts that replay never tested. [Table I](https://arxiv.org/pdf/2612.33436v1#page=4) · [Appendix C-B](https://arxiv.org/pdf/2612.33436v1#page=15)

## Further Analysis

Holding the scene fixed makes the clock a variable an evaluator can test before spending more time on visual refinement.

**Limitation (my reading).** The two timing modes both underestimate XR1 block stacking, and their shared error leaves the respective contributions of reconstruction and contact physics unresolved. [§IV-D](https://arxiv.org/pdf/2612.33436v1#page=6)

**Proposed check.** Replay a second physical stacking trajectory in the frozen scene and compare the first block slip, finger position and contact timing across both schedules before adjusting the collision geometry.

### Related Papers

- [How InSpatio-R2S2R calibrates finger closure before generating simulated training data](/paper/p/2612.21930/)
- [How REPEAT compares two chunk schedules over hundreds of physical cube trials](/paper/p/2612.30665/)
- [How an SO101 study accounts for ten commands already elapsed during inference](/paper/p/2612.12567/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Policy가 다음 동작을 계산할 때마다 가상 컨베이어를 멈추면 실제로는 이미 지나갔을 큐브를 gripper가 잡을 기회가 생긴다.
- **기여.** Demo2Eval은 시연 하나로 물체를 조작할 수 있는 장면을 복원하고, 이미 학습한 policy의 simulation success rate가 실물 결과와 얼마나 가까운지 검증한다.
- **Novelty.** 기록한 명령을 재생해 접촉이 달라진 곳을 찾는다. 장면을 확정한 뒤에는 inference 중에도 카메라와 물리 계산, 제어가 제각각의 주기로 계속 돌아간다.
- **검증.** 양팔 YAM의 다섯 과제에서 두 policy를 시험했다. 비동기 simulation을 쓰자 실물 대비 평균 절대 오차가 11.44%p에서 8.64%p로 줄고 Spearman 순위 상관계수는 0.804에서 0.957로 올랐다.
- **한계.** 컨베이어에서 π₀.₅의 예측은 실물에 가까워졌지만 XR1의 예측은 오히려 더 멀어졌다. 평균은 과제와 policy를 조합한 열 가지 조건에 걸쳐 계산했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 컨베이어에서 큐브를 어디까지 옮겨야 성공일까?

양팔 로봇 YAM의 왼팔이 움직이는 벨트 위에 큐브를 올려놓는다. 오른쪽 gripper는 다가오는 큐브를 낚아채 들어 올린 뒤 테이블에 내려놓아야 한다. 아래 Figure 10의 네 번째 줄을 보면 마지막 사진은 큐브가 공중에 떠 있는 순간이다. 여기까지 도달해도 놓칠 수 있는 조건이 두 가지 남았다. 들어 올린 상태에서 큐브가 손 안에서 얼마나 움직이는지, 손을 편 뒤 큐브가 어디에 멈추는지다.

먼저 벨트에서 6 cm 이상 띄운 상태로 0.5초 동안 오른쪽 gripper를 기준으로 큐브가 안정적이어야 한다. 저자가 정한 안정 조건은 선속도 2 cm/s 이하, 각속도 0.1 rad/s 이하다. 손을 편 뒤에는 벨트의 오른쪽 끝에서 바깥으로 2 cm 이상 떨어진 테이블 위에 큐브가 1초간 정지해 있어야 한다. 잡아서 들어 올렸더라도 큐브가 벨트 위로 다시 미끄러지면 그 시도의 점수는 0이다. Policy가 전에 찍힌 영상을 보고 있을 때도 simulator는 현재 물체의 실제 위치와 운동 상태를 읽어 성공 여부를 판정한다. [부록 B-C, Fig. 10](https://arxiv.org/pdf/2612.33436v1#page=13) · [부록 A-A](https://arxiv.org/pdf/2612.33436v1#page=7)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

### 시연 한 번으로 어떻게 평가 환경을 만드나?

시연 한 번에는 카메라 세 대가 같은 동작을 서로 다른 각도에서 촬영한 영상과 그 시간에 로봇이 어떤 상태였고 어떤 명령을 받았는지가 들어 있다. YAM 영상에는 작업대를 위에서 내려다본 장면과 손목 카메라로 본 장면이 담긴다. 이 기록에 로봇과 카메라 사양, 수행할 과제의 정의도 필요하다. 여기서 시연 하나가 필요한 단계는 장면 복원이다. 평가 대상인 policy는 앞서 실물 시연으로 학습을 마친 상태다. [Fig. 1](https://arxiv.org/pdf/2612.33436v1#page=1) · [§III-A](https://arxiv.org/pdf/2612.33436v1#page=2)

장면을 만드는 에이전트인 Scene Architect는 로봇 베이스를 기준으로 카메라와 물체를 받치는 면의 위치를 맞춘다. 여러 카메라에서 본 물체의 윤곽으로 초기 위치와 방향을 정한다. 움직이는 물체마다 카메라에 보일 겉모양을 그리는 mesh와 물리 엔진이 충돌을 판정할 때 쓰는 형상을 따로 둔다. 고정된 주변 공간은 3D Gaussian으로 나타낸다. 이제 controller가 시연 당시의 시간 간격에 맞춰 팔과 gripper 명령을 재생한다. 큐브가 실제로 어디로 움직일지는 중력과 접촉으로 결정하므로, 충돌면 위치가 조금만 달라도 시연에서 잡힌 큐브를 재생 중에는 놓칠 수 있다. [§III-C](https://arxiv.org/pdf/2612.33436v1#page=4) · [부록 B-A](https://arxiv.org/pdf/2612.33436v1#page=12)

무엇을 고칠지는 원본과 replay가 처음 달라진 프레임에서 찾는다. 손가락이 물체를 놓쳤다면 충돌면에 손대기 전에 손가락 위치가 명령을 제대로 따라갔는지부터 확인한다. 반대로 안정적으로 잡았는데 생김새만 다르면 접촉에 쓰는 형상은 보존하고 화면에 보이는 mesh를 수정한다. DROID의 도넛을 복원한 Figure 8이 좋은 예다. 프레임 58의 손목 영상에서 첫 복원본은 가운데가 막힌 원판으로 보인다. 여섯 번째 복원본에는 구멍이 있어 실제 도넛처럼 고리 모양을 이룬다. Reviewer는 카메라와 시각을 맞춰 수정 전후 영상을 비교하고, 실행을 관리하는 프로그램은 별도로 과제 성공을 판정한다. 동점이면 이전 버전을 유지한다. [Figs. 8–9](https://arxiv.org/pdf/2612.33436v1#page=12) · [Table VI](https://arxiv.org/pdf/2612.33436v1#page=13)

같은 유형의 문제가 반복되면 다른 에이전트인 Method Engineer가 어떤 관측에서 해당 수정 절차를 쓰고 어떤 결과가 나오면 기각할지 정한다. 실행 프로그램은 최소 두 개의 기록에서 고정한 사례에 기존 절차와 새 절차를 모두 적용한다. 복원 진척도, 과제 성공, 영상 유사도, 관절 추종 오차, 두 물체가 서로 파고든 최대 깊이를 확인한다. 목표 지표가 개선되면서 나머지도 허용 범위를 지켜야 그 절차를 다음 장면에 쓸 수 있다. [부록 B-D](https://arxiv.org/pdf/2612.33436v1#page=13)

### Policy가 계산하는 동안 큐브는 얼마나 더 움직일까?

장면이 확정되면 별도 프로세스에서 policy를 실행한다. 카메라 영상 한 장에는 촬영 시각과 전송·처리를 마쳐 policy가 읽을 수 있게 된 시각이 따로 있다. 로봇 상태에도 같은 구분이 있다. Policy가 관측을 요청하면 각 센서에서 그때까지 도착한 가장 최근 값을 돌려준다. 손목 영상에는 큐브가 조금 전 벨트의 출발점 쪽에 있던 모습이 남아 있고, 관절 값은 그보다 뒤에 움직인 팔의 자세를 나타낼 수 있다. 요청 시각에서 촬영 시각을 빼면 그 영상이 얼마나 오래됐는지 알 수 있다. [§III-B, Fig. 2](https://arxiv.org/pdf/2612.33436v1#page=3)

Policy는 여러 시점의 목표값을 묶은 action chunk를 출력한다. Controller는 현재 목표까지 보간하고 정해진 시간 동안 유지한 뒤에야 새 chunk로 전환한다. 이전 명령이 먼저 소진되면 마지막 목표값을 유지한다. 그 사이에도 벨트는 계속 움직인다. 서버는 마지막 물리 계산까지 끝나야 명령 실행이 완료됐다고 알린다. 다음 관측 요청에는 그때까지 새로 도착한 값이 반영된다. YAM 실험에서 실제로 inference에 1초가 흐르면 simulation 안에서도 약 1초가 흘렀다. 동기와 비동기 평가에 허용한 과제 수행 시간과 종료 규칙은 같았다. [부록 A-A](https://arxiv.org/pdf/2612.33436v1#page=7) · [§IV-D](https://arxiv.org/pdf/2612.33436v1#page=6)

## 실행 조건과 결과

### 실물에서 성공할 확률을 얼마나 잘 맞췄나?

저자들은 복원한 장면, 카메라 시점, policy checkpoint, 하위 제어기, 시작 조건을 정하는 절차와 성공 기준을 고정했다. Sync는 inference 중에 물리 계산을 멈춘다. Async는 그동안에도 simulation을 진행하고 센서 값이 도착한 시점에 맞춰 policy에 관측을 제공한다. 아래 표는 별도로 수행한 실물 시험과 두 방식의 예측을 비교한다. 각 칸은 **π₀.₅ / Xiaomi-Robotics-1(XR1)** 순서이며 단위는 %다. [Table IV](https://arxiv.org/pdf/2612.33436v1#page=6)

| YAM 평가 · 과제별 각 policy 시도 수 | 컨베이어 | 알람 시계 | 블록 쌓기 | 병 옮기기 | 동전 넣기 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 실물 · 30회 | 26.7 / 10 | 23.3 / 50 | 70 / 86.7 | 50 / 20 | 20 / 6.7 |
| Simulation · Sync · 100회 | 9 / 3 | 37 / 68 | 62 / 70 | 37 / 25 | 9 / 11 |
| Simulation · Async · 100회 | 25 / 0 | 33 / 54 | 60 / 65 | 33 / 22 | 10 / 7 |

컨베이어에서 π₀.₅의 절대 오차는 17.7%p에서 1.7%p로 줄었지만 XR1의 오차는 7%p에서 10%p로 커졌다. 회전하는 알람 시계에서는 두 policy 모두 예측한 성공률이 내려가면서 실물 결과에 가까워졌다. 시계가 0.05 rad 회전한 뒤에도 같은 버튼을 추적해 0.1 N 이상의 힘으로 3 mm 이상 누른 상태를 30 ms 동안 유지해야 한다. 화면에서 버튼에 정확히 접근했더라도 그 사이 이동한 버튼을 놓칠 수 있다. [부록 B-C](https://arxiv.org/pdf/2612.33436v1#page=13)

{% assign agreement = page.figures[2] %}{% include paper-figure.html figure=agreement lang="ko" %}

열 가지 조건에서 실물 대비 절대 오차를 같은 비중으로 평균한 값이 논문에 보고된 11.44%p와 8.64%p다. 같은 열 가지 조건을 성공률 순서로 나열하면 Spearman 순위 상관계수는 0.804에서 0.957로 오른다. 동전 넣기만 보자. Sync에서 XR1은 11%, π₀.₅는 9%로 XR1이 앞섰다. Async에서는 π₀.₅가 10%, XR1이 7%로 실물과 같은 순서가 됐다. 그래도 π₀.₅의 성공률은 실물보다 10%p 낮게 예측했다. 순서를 맞춰도 성공률 추정에는 이만큼의 오차가 남는다.

저자들은 순서를 틀렸을 때 실물에서 얼마나 큰 차이를 뒤집었는지도 계산했다. 각 조건마다 순위 비교가 어긋난 다른 조건들을 모아 실물 성공률 차이가 가장 큰 값을 택한다. 이를 0에서 1 사이의 비율로 나타내 열 가지 조건에 걸쳐 평균한 mean maximum rank violation은 Sync에서 0.133, Async에서 0.040이었다. [Table IV](https://arxiv.org/pdf/2612.33436v1#page=6) · [부록 C-C](https://arxiv.org/pdf/2612.33436v1#page=16)

### RoboDojo의 컨베이어에서 성공률이 떨어졌다는 건 어떤 의미일까?

RoboDojo는 별개의 simulation 과제를 쓰며 비교 기준이 Sync다. 저자들은 두 실행 방식 모두 물리 계산을 250 Hz, 명령 실행 주파수를 25 Hz로 맞췄다. 명령 하나에 할당된 40 ms 동안 여덟 번 보간하고 두 번 목표값을 유지한다. π₀.₅는 관절 목표값을 직접 보내고 OpenWAM은 end effector의 목표 자세를 보내므로 명령마다 inverse kinematics로 관절 목표값을 구한다. 두 경우 모두 실행 시스템이 이전 chunk의 마지막 명령까지 수행된 뒤에만 새 chunk를 요청한다. 네트워크 지연을 인위적으로 추가하지 않았다. [부록 A-B](https://arxiv.org/pdf/2612.33436v1#page=8)

**Align**은 inference를 요청하는 순간 영상과 로봇 상태를 함께 새로 읽는다. **Pause**는 실행할 명령이 떨어져 다음 응답을 기다리는 동안 물리 계산과 채점을 멈춘다. 저자들은 Async에서 두 조건을 하나씩 바꾸거나 함께 적용했다. 각 칸은 Conveyor pickup을 100회씩 실행했을 때 성공한 횟수다. [Fig. 4](https://arxiv.org/pdf/2612.33436v1#page=5) · [Table V](https://arxiv.org/pdf/2612.33436v1#page=9)

| RoboDojo simulation | Sync | Async | Async + Align | Async + Pause | 둘 다 적용 |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀.₅ | 21 | 8 | 8 | 12 | 21 |
| OpenWAM | 40 | 22 | 29 | 44 | 40 |

영상만 새로 찍으면 그 뒤 inference가 진행되는 동안 큐브가 이동한다. 물리 계산만 멈추면 처음부터 오래된 영상을 읽었을 가능성이 남는다. 두 조건을 함께 적용했을 때 두 policy 모두 Sync에서 성공한 횟수와 정확히 같아졌다. 이 실험에서 알 수 있는 것은 각 조작이 동기 평가와의 차이를 얼마나 줄였는지다. 앞의 YAM 실험에는 그 장비에서 얻은 실물 기준값이 있다. 두 컨베이어에서 변화의 방향이 다른 원인을 이 성공 횟수만으로 특정할 수는 없다.

어떤 과제를 골랐는지에 따라서도 차이의 크기가 달라진다. Tables II와 III는 Sync 성공률이 π₀.₅에서 6% 이상, OpenWAM에서 10% 이상인 과제를 각각 남긴 뒤, Async와의 차이가 큰 순서로 모델마다 15개를 골랐다. 이 과제에서 Sync 대비 절대 차이를 모델별로 평균하고 두 모델에 같은 비중을 주면 두 조건을 함께 적용했을 때 7.64%p에서 5.64%p로 줄었다. 27개 전체에서는 4.92%p에서 4.36%p로 줄었다. 벨트가 없는 Build tower에서도 Sync를 Async로 바꾸자 π₀.₅는 13%p 떨어지고 OpenWAM은 11%p 올랐다. 성공률부터 평균하면 이렇게 반대 방향으로 바뀐 결과가 서로 상쇄된다. [부록 A-C](https://arxiv.org/pdf/2612.33436v1#page=8) · [Table V](https://arxiv.org/pdf/2612.33436v1#page=9)

### 시연 재생에 모두 성공하면 무엇을 확인한 셈일까?

DROID-10에서 기록한 명령을 재생하면 복원한 열 장면 모두에서 과제를 완수했다. WorldMirror도 replay 성공률은 100%였다. 물체가 이동한 방향의 평균 오차는 WorldMirror의 10.90°에서 Demo2Eval의 5.21°로 줄었지만, 이동 거리의 오차는 각각 1.79 cm와 1.89 cm로 Demo2Eval 쪽이 약간 컸다. 여기서 재생한 동작은 복원할 때 참고한 바로 그 기록에 들어 있다. 새로운 policy가 다른 위치에 손가락을 대면 재생 단계에서 한 번도 시험하지 않은 접촉이 생길 수 있다. [Table I](https://arxiv.org/pdf/2612.33436v1#page=4) · [부록 C-B](https://arxiv.org/pdf/2612.33436v1#page=15)

## 추가 분석

장면을 고정해 두면 영상의 외관을 더 정교하게 다듬기 전에 센서와 제어의 시간 관계만 바꿔 예측 오차가 줄어드는지 시험할 수 있다.

**한계(필자의 판단).** XR1의 블록 쌓기 성공률은 두 방식 모두 실물보다 낮게 예측했고, 남은 차이 중 얼마가 장면 복원에서 왔고 얼마가 접촉 물리에서 왔는지는 구분하기 어렵다. [§IV-D](https://arxiv.org/pdf/2612.33436v1#page=6)

**확인 제안.** 충돌 형상을 조정하기 전에 별도로 기록한 블록 쌓기 동작을 같은 장면에 재생하고, 블록이 처음 미끄러진 순간과 손가락 위치, 접촉 시각을 두 실행 방식에서 비교해 보자.

### 관련 논문

- [InSpatio-R2S2R가 simulation 학습 데이터를 만들기 전에 손가락이 닫히는 시간을 맞추는 방법](/paper/p/2612.21930/)
- [REPEAT가 수백 회의 실물 큐브 조작으로 두 가지 chunk 실행 방식을 비교한 결과](/paper/p/2612.30665/)
- [실물 SO101에서 inference 중 이미 지나간 명령 열 개를 처리하는 방법](/paper/p/2612.12567/)
