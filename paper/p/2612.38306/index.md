---
layout: paper-brief
nav_exclude: true
section: paper
title: "WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model"
description: "Why does WorldRUA stop with 6 mm to spare? A book insertion shows how the robot chooses its next view. LIBERO-PRO reveals what that extra look costs."
paper_id: "arxiv:2612.38306"
permalink: /paper/p/2612.38306/
comment_id: "paper-2612.38306"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Guangyang Wu", "Zhibin Qin", "Wenting Luan", "Xiufeng Song", "Wenzhen Li", "Xinchao Wang", "Yongbin Zheng", "Xiaohong Liu"]
affiliations: ["Shanghai Jiao Tong University", "National University of Singapore", "National University of Defense Technology", "Shanghai Innovation Institute"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38306v1
aliases: ["WorldRUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38306v1
  - label: Project
    url: https://wuro-ai.github.io/WorldRUA/
summary: "WorldRUA checks a planned motion against the space the arm and its load need, then asks for a closer view if the gap is uncertain. With Opus 5.5 on RoboTwin 2.0 it completed 90.6% of episodes versus 85.0% for ORA, averaging 8.0 versus 12.7 minutes."
summary_ko: "WorldRUA는 팔과 손에 든 물체가 지나갈 공간을 미리 계산하고 간격이 불확실하면 해당 물체를 더 가까이서 관측하도록 요청한다. RoboTwin 2.0에서 Opus 5.5를 쓴 WorldRUA와 ORA의 성공률은 각각 90.6%와 85.0%, episode당 평균 시간은 8.0분과 12.7분이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.3d-perception, topic.contact-rich-manipulation, contribution.method, contribution.system, system.rua, system.code-as-policy, role.planner, role.executor, role.verifier, role.state-estimator, agent.tool-use, agent.code-generation, agent.replanning, agent.failure-recovery, agent.self-verification, evalcoverage.multi-embodiment-evaluation]
featured_tags: [system.rua, family.world-model, bench.robotwin-2-0, bench.libero-pro, evalenv.real-robot]
conditions:
  - label: "WorldRUA · Opus 5.5 and DeepSeek v4.1-Flash · Agilex-Aloha, 250 clean and 250 randomized episodes per model"
    source: "§§3.1–3.4 and 4.1–4.2, Tables 2, 4, 5 and 7, Appendices A and D"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, family.world-model, trainstage.training-free, inference.test-time-search, exposure.zero-shot, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, eef.parallel-gripper, modality.language, modality.proprioception, modality.point-cloud, cameraview.multi-view, frame.world-frame, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, object.partial-observability, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, probe.matched-baseline, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input, stage.inference-only]
  - label: "RoboTwin 2.0 · ORA and OpenRUA · official and substituted language models"
    source: "§4.1, Tables 2 and 8, Appendix D"
    tags: [methodrole.baseline, family.llm, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, modality.rgb-d, execution.closed-loop, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "RoboTwin 2.0 · additional Opus 5.5 baselines · CaP-X, VoxPoser and TiPToP"
    source: "Appendix D, Table 8"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, exposure.zero-shot, modality.rgb-d, modality.language, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "WorldRUA · Opus 5.5 and DeepSeek v4.1-Flash · LIBERO-10 position perturbation, 500 episodes per model"
    source: "§§3.1–3.4 and 4.1–4.2, Table 1, Fig. 3, Tables 9–10, Appendices A, D, E and F.1"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, family.world-model, trainstage.training-free, inference.test-time-search, exposure.zero-shot, evalenv.simulation, bench.libero-pro, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, modality.language, modality.proprioception, modality.point-cloud, cameraview.multi-view, frame.world-frame, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, robust.object-perturbation, probe.matched-baseline, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input, stage.inference-only]
  - label: "LIBERO-PRO · ORA and OpenRUA · official and substituted language models"
    source: "§4.1, Table 1, Fig. 3, Appendix D and Table 9"
    tags: [methodrole.baseline, family.llm, trainstage.training-free, evalenv.simulation, bench.libero-pro, armcount.single-arm, armmodel.franka-panda, modality.rgb-d, modality.language, execution.closed-loop, scenario.long-horizon, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "LIBERO-PRO · additional Opus 5.5 baselines · CaP-X, VoxPoser and TiPToP"
    source: "Appendix D, Table 9"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, exposure.zero-shot, armcount.single-arm, armmodel.franka-panda, modality.rgb-d, modality.language, scenario.long-horizon, robust.object-perturbation, metric.success-rate, metric.cycle-time]
  - label: "LIBERO-PRO · leaderboard results for OpenVLA, π0 and π0.5"
    source: "Table 1 and §4.1"
    tags: [methodrole.baseline, modelname.openvla, modelname.pi0, modelname.pi0-5, family.vla, evalenv.simulation, bench.libero-pro, scenario.long-horizon, robust.object-perturbation, metric.success-rate]
  - label: "LIBERO-PRO · retain rehearsal, disable camera moves and execute undecided steps"
    source: "Appendix E, Table 10"
    tags: [methodrole.ablation, family.world-model, evalenv.simulation, bench.libero-pro, armmodel.franka-panda, scenario.long-horizon, robust.object-perturbation, probe.controlled-ablation, metric.success-rate]
  - label: "LIBERO-PRO · direct control from RGB-D and robot state without a world model or rehearsal"
    source: "Appendix E, Table 10"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, armmodel.franka-panda, modality.rgb-d, modality.proprioception, scenario.long-horizon, robust.object-perturbation, probe.controlled-ablation, metric.success-rate]
  - label: "WorldRUA · ARX X5 with Opus 5.5 · pipetting, egg placement and block stacking, four trials each"
    source: "§§3.1, 4.1 and 4.3, Fig. 4, Tables 3, 4 and 11, Appendix F.2"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, family.world-model, trainstage.training-free, exposure.zero-shot, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, modality.language, modality.proprioception, modality.point-cloud, cameraview.multi-view, frame.world-frame, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, task.grasping, task.pick-and-place, task.insertion, task.tool-use, scenario.tabletop, scenario.multi-stage, object.fragile-object, object.tight-tolerance, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
  - label: "ARX X5 · ORA with DeepSeek and OpenRUA with Opus 5 · 12 trials each"
    source: "§4.3, Table 3, Appendix F.2 and Table 11"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, scenario.multi-stage, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured]
  - label: "ARX X5 · 20 checkout tasks with full scene memory"
    source: "§§3.5 and 5.3, Fig. 7, Tables 6 and 12, Appendices B and F.2"
    tags: [methodrole.proposed-method, evalenv.real-robot, family.world-model, agent.episodic-memory, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, scenario.multi-stage, execution.closed-loop, task.pick-and-place, protocol.closed-loop-rollout, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input]
  - label: "ARX X5 · same checkout sequence, keeping only measured joint limits or clearing all memory"
    source: "§5.3, Fig. 7 and Appendix F.2, Table 12"
    tags: [methodrole.ablation, evalenv.real-robot, armcount.bimanual, scenario.multi-stage, probe.controlled-ablation, metric.cycle-time]
figures:
  - image: /paper/p/2612.38306/images/book-rehearsal.png
    alt:
      en: "A book approaches a rack, with one branch to a camera view and another to the robot."
      ko: "책을 책장에 넣기 전 clearance에 따라 카메라 관측과 로봇 실행으로 갈라지는 과정."
    caption:
      en: "Follow the blue arrow down from the clearance check in panel c. A fresh view changes the model before the next test. The orange arrow shows a possible execution in this rendering. The example report in Appendix A.6 stops before insertion."
      ko: "패널 c에서 clearance 판정 아래로 향하는 파란 화살표를 따라가면 관측으로 모델을 갱신한 뒤 다시 검사한다. 주황색 화살표는 실행 가능한 경우를 그린 것이다. 부록 A.6의 예시 보고서는 삽입 직전에 멈춘다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.38306v1#page=3
  - image: /paper/p/2612.38306/images/pipette-and-egg.png
    alt:
      en: "Python programs alongside synchronized model and camera views of a pipette and an egg on the ARX X5."
      ko: "ARX X5로 피펫과 달걀을 다루는 Python 코드와 같은 시점의 모델 및 카메라 영상."
    caption:
      en: "Compare columns 3 and 4 in the lower sequence. The right wrist first sees the egg in the left gripper and then looks into the bin. The last column shows the release."
      ko: "아래쪽 3열과 4열을 보면 오른손목 카메라가 왼쪽 gripper에 든 달걀을 확인한 뒤 상자 안을 본다. 마지막 열에서 달걀을 내려놓는다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.38306v1#page=7
  - image: /paper/p/2612.38306/images/wrist-views.png
    alt:
      en: "Success by touch count, surface uncertainty by clearance, and the ratio of uncertainty after a wrist view to uncertainty before it."
      ko: "접촉 횟수별 성공률, clearance에 따른 표면 위치 불확실성, 손목 관측 전후의 불확실성 비율."
    caption:
      en: "In panel c, a ratio of 0.5 means the reported uncertainty halved. Blue circles start with a fixed view. Orange diamonds start with a previous wrist view, so the new observation adds less."
      ko: "패널 c에서 0.5는 불확실성 추정치가 절반이 됐다는 뜻이다. 고정 카메라로만 봤던 경우가 파란 원이다. 이미 손목으로 본 주황색 마름모는 추가 관측의 효과가 작다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.38306v1#page=7
  - image: /paper/p/2612.38306/images/scene-memory.png
    alt:
      en: "Time for each of 20 consecutive checkout tasks with three levels of memory on a physical robot."
      ko: "실물 로봇에서 세 가지 scene memory 조건으로 계산대 작업 20개를 이어서 수행한 시간."
    caption:
      en: "Read the right half, tasks 11 to 20. Grey squares start fresh, orange triangles retain measured joint limits, and blue circles also keep the workspace and object geometry."
      ko: "오른쪽의 11~20번째 작업을 비교하자. 회색 사각형은 매번 초기화하고 주황색 삼각형은 실측 관절 범위를 남긴다. 파란 원은 작업대와 물체 형상까지 유지한다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.38306v1#page=8
---

## At a Glance

- **Problem.** A book can shift between the fingers after pickup. A path that fit the shelf a moment ago can now clip the rack.
- **Contribution.** WorldRUA tests a robot program in a 3D model, runs the approved steps and checks the remaining ones again after a new observation.
- **Novelty.** The available space determines how precisely the robot must locate each nearby object. The agent can ask for a better view of just that object.
- **Evidence.** With Opus 5.5 on 500 simulated RoboTwin 2.0 episodes, WorldRUA reached 90.6% success versus 85.0% for ORA. Mean task time fell from 12.7 to 8.0 minutes.
- **Limitation.** The clearance test excludes the object a step is meant to touch. A path can pass even when the fingers will fail to hold the book.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The robot is holding a book. Its planned path into the rack leaves 6 mm of space at the narrowest point. A camera has just checked the book in the gripper. Should the arm move? In the example report from Guangyang Wu and colleagues, the robot stops and asks for a better measurement of the rack. The reason becomes clear if we follow what the model knew before and after the fingers closed. [Fig. 2](https://arxiv.org/pdf/2612.38306v1#page=3) · [Appendix A.6](https://arxiv.org/pdf/2612.38306v1#page=15)

### How a camera frame becomes a motion plan

A robot-use agent writes code to operate a robot. In [OpenRUA’s ketchup bottle example](/paper/p/2610.02459/), the agent uses a wrist view to find the bottle after the first grasp knocks it over. WorldRUA gives the agent an earlier chance to revise the approach. The software between the agent and the robot, called the *harness*, can test the same Python program it will later execute. The language model gets a task and a common manual. No robot demonstrations, training loss or weight updates enter this loop. What changes is the program and a geometric world model called W. [§§3.1–3.2](https://arxiv.org/pdf/2612.38306v1#page=4) · [Appendix A.7](https://arxiv.org/pdf/2612.38306v1#page=15)

One overhead RGB-D frame starts W. Camera calibration puts depth pixels into a common world frame. A new view removes old points along rays that now pass through empty space, discards points on the robot and merges the observed surfaces. The system removes the support plane and groups nearby points. If one SAM 2 mask covers two neighboring clusters, it joins them. Overlap with the previous map preserves object identity. The book and the rack now each have a name, observed points, a pose and an estimate of how far the surface might be from its modeled position. Points on a held object travel with the hand. [Appendix A.2](https://arxiv.org/pdf/2612.38306v1#page=14)

The program calls three interfaces. The **model** supplies poses from the current scene. **arms** takes a tool center point pose or a gripper command. **look** fuses a chosen camera frame into W. In particular, the agent can ask for a grasp without writing fixed coordinates. At each sampled point the grasp solver tests 25 approach directions, checks that the open fingers have room and prefers positions that a camera has seen to be empty. The cuRobo solver handles inverse kinematics and free motion. A placement query searches over arm, grasp and rotation about the target axis, then returns an approach pose and a final pose for a straight insertion. [Table 4](https://arxiv.org/pdf/2612.38306v1#page=14) · [Appendix A.5](https://arxiv.org/pdf/2612.38306v1#page=15)

### Why a 6 mm gap stops the robot

For each object along a candidate path, **clearance** h is the smallest gap to the moving arm or anything it carries. Declaring an intended contact with `touch` removes that object from this test for this step. The approach can touch the book while the rack remains an obstacle. For the rack, the required **margin** is twice the sum of three position uncertainties, all in millimeters. The terms cover the rack, the arm and the held object. A negative clearance indicates a collision. In the rule drawn in Fig. 2, the path passes if every gap meets its margin. A smaller nonnegative gap leaves the step *undecided* if no collision is predicted. Among alternative paths the solver prefers a pass, then an undecided path, then one with a collision. [Eq. 1](https://arxiv.org/pdf/2612.38306v1#page=4) · [Appendices A.4–A.5](https://arxiv.org/pdf/2612.38306v1#page=15)

The camera contribution to uncertainty grows with the square of the closest viewing distance recorded for the object. The model adds 4 mm of uncertainty when the fingers close and 3 mm when they open. A new look uses iterative closest point (ICP) to align the observed surfaces and replaces that contact term with the remaining alignment error. A pinched book can pivot, so the alignment starts from several rotations around the axis along which the gripper closes. The arm term stays at 0.1 mm in the paper. [Eq. 2](https://arxiv.org/pdf/2612.38306v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.38306v1#page=14)

| Moment in the [example report](https://arxiv.org/pdf/2612.38306v1#page=15) | Required margin to the rack | Smallest gap and decision |
| --- | --- | --- |
| Approach with empty fingers | 2 × (3.3 + 0.1 + 0) = 6.8 mm | 31.0 mm. The arm may approach. |
| Forecast insertion after grasp | 2 × (3.3 + 0.1 + 7.3) = 21.4 mm | 6.0 mm. The forecast depends on the next view. |
| Recheck after looking at the held book | 2 × (3.3 + 0.1 + 1.2) = 9.2 mm | 6.0 mm. Insertion is still undecided. |

The report has separate rehearsal and execution records. The harness restores W to its starting state after rehearsal. The robot then approaches the book, closes the gripper and takes a look. That observation reduces the book’s uncertainty from 7.3 to 1.2 mm. The rack still accounts for 3.3 mm, more than half the available gap on its own. The robot stops after three of five steps, before inserting the book or opening its fingers.

Solving the margin equation for the rack gives a target of 6.0 ÷ 2 − 0.1 − 1.2 = **1.7 mm**. The report asks for that precision on the rack. It ends at the request, leaving the outcome of a further look unknown. For the authors, a model is precise enough for a step when its remaining uncertainty cannot change the decision. Under this rule, called *plan sufficiency*, a distant object can stay coarse. If even a close view cannot resolve a gap, the agent can seek a roomier path. In unseen space a guarded move stops on resistance. A missed grasp also interrupts the program, and the agent revises it from the robot’s actual state. [§§3.2–3.4, Eq. 3](https://arxiv.org/pdf/2612.38306v1#page=4) · [Report and stopping rules](https://arxiv.org/pdf/2612.38306v1#page=15)

### How the second arm helps

In a physical run the left gripper picks up an egg after the right wrist camera locates it. That camera checks the egg again after the lift. The left arm moves over the bin, then the right arm points its camera into the bin. Only now does the program query the placement poses, descend with the bin declared as the contact target, release the egg and withdraw. The second look at the egg and the inspection of the bin answer different questions, just as the book and the rack needed separate measurements. This sequence accounts for one egg. A complete trial requires four. [Fig. 4b](https://arxiv.org/pdf/2612.38306v1#page=7) · [Table 11](https://arxiv.org/pdf/2612.38306v1#page=18)

{% assign run = page.figures[1] %}{% include paper-figure.html figure=run lang="en" %}

## Evidence

### What changes with the same language model?

The authors ran two simulations with task instructions and RGB-D observations. Each benchmark scored its own tasks. Timeouts counted as failures, and mean time includes failed episodes but excludes simulator overhead. The scene model and notebook started empty for each episode. Both ORA and WorldRUA ran with Opus 5.5 and with DeepSeek v4.1-Flash. [§4.1](https://arxiv.org/pdf/2612.38306v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.38306v1#page=16) · [Appendix F.1](https://arxiv.org/pdf/2612.38306v1#page=18)

| Simulation and budget per system | Model | Success rate, ORA → WorldRUA | Mean minutes per episode |
| --- | --- | --- | --- |
| RoboTwin 2.0 · two six-joint Agilex-Aloha arms · 500 episodes, 30 min limit · [Table 2](https://arxiv.org/pdf/2612.38306v1#page=6) | Opus 5.5 | 85.0% → 90.6% (+5.6 points) | 12.7 → 8.0 |
| Same RoboTwin protocol | DeepSeek | 73.4% → 77.0% (+3.6 points) | 16.7 → 9.5 |
| LIBERO-PRO · seven-joint Franka Panda · 500 episodes, 40 min limit · [Table 1 and Fig. 3](https://arxiv.org/pdf/2612.38306v1#page=5) | Opus 5.5 | 80.6% → 82.0% (+1.4 points) | 9.8 for WorldRUA, ORA time unreported |
| Same LIBERO-PRO protocol | DeepSeek | 66.4% → 71.4% (+5.0 points) | 19.2 → 12.9 |

RoboTwin uses 50 tasks with five fixed seeds each in clean and randomized scenes. With Opus, the gain is 7.6 percentage points on the 250 clean episodes (88.8% to 96.4%) and 3.6 points on the 250 randomized episodes (81.2% to 84.8%). That gives 19 and nine additional successes respectively, calculated from Table 2. The comparison holds the agent model fixed and changes the whole harness. It cannot allocate those 28 successes to wrist views alone. [§4.2](https://arxiv.org/pdf/2612.38306v1#page=6)

Across those 500 WorldRUA episodes, 323 of 26,000 rehearsed steps were undecided. They occurred in 177 episodes, so even a 1.2% rate per step can affect more than a third of episodes. Only 844 of 4,672 observations required moving an arm to aim a wrist camera. Some views check the outcome of a grasp or release. Counting each camera move as a response to an undecided step would conflate these uses. The authors report that a first wrist view roughly halves the estimated uncertainty for objects seen only from above. [Table 7](https://arxiv.org/pdf/2612.38306v1#page=16) · [Fig. 5](https://arxiv.org/pdf/2612.38306v1#page=7) · [§5.1](https://arxiv.org/pdf/2612.38306v1#page=8)

{% assign looks = page.figures[2] %}{% include paper-figure.html figure=looks lang="en" %}

### Why does disabling camera moves save steps?

LIBERO-PRO relocates the objects in ten long-horizon LIBERO-10 tasks, each run 50 times. One environment step covers 40 ms of simulated control, including waiting and settling. With DeepSeek, switching from ORA to WorldRUA reduces mean environment steps from 2,533 to 1,061 (58%) while model requests fall from 65.7 to 54.9 (16%). Those two counts measure different costs. [Fig. 3](https://arxiv.org/pdf/2612.38306v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.38306v1#page=6) · [Metric definitions](https://arxiv.org/pdf/2612.38306v1#page=18)

The authors then change WorldRUA itself. Each cell gives success rate and mean environment steps per episode under the same position perturbation. [Table 10](https://arxiv.org/pdf/2612.38306v1#page=17)

| LIBERO-PRO variant | Opus 5.5 | DeepSeek |
| --- | ---: | ---: |
| Full WorldRUA | 82.0% / 966 | 71.4% / 1,061 |
| Keep rehearsal, disable camera moves and execute undecided steps | 80.4% / 858 | 69.4% / 915 |
| Remove W and rehearsal, control from current RGB-D and robot state | 78.6% / 1,692 | 65.2% / 2,495 |

With Opus, disabling active perception saves 108 steps per episode and costs 1.6 percentage points of success. With DeepSeek it saves 146 steps and costs 2.0 points. The robot can no longer move a camera to inspect the scene, and it now executes undecided steps using the current estimate. A book insertion like the one above could proceed despite the unresolved gap. This comparison measures the combined effect of moving to look and waiting for a decision. [Appendix E](https://arxiv.org/pdf/2612.38306v1#page=18)

Removing the model and rehearsal together adds 726 steps with Opus and 1,434 with DeepSeek, while success falls by 3.4 and 6.2 points. The authors interpret this pattern as more trial and error reaching the robot. Episode length alone can mislead. In the same benchmark TiPToP averages just 831 steps with Opus and succeeds in none of the 500 episodes. [Tables 9–10](https://arxiv.org/pdf/2612.38306v1#page=17)

### What survived a full trial on hardware?

The physical ARX X5 had two arms with parallel grippers, a fixed overhead RealSense D435 and a D405 on each wrist. All three cameras supplied RGB and 16-bit depth. The authors ran each of three tasks four times. Success required four stages without intervention. After a failed stage the researchers reset the scene to score the remaining stages, so each agent still received 48 stage scores. [§4.3](https://arxiv.org/pdf/2612.38306v1#page=6) · [Appendix F.2](https://arxiv.org/pdf/2612.38306v1#page=18)

| Physical system · [Table 3](https://arxiv.org/pdf/2612.38306v1#page=7) | Pipette | Eggs | Blocks | Complete trials | Successful stages |
| --- | ---: | ---: | ---: | ---: | ---: |
| OpenRUA · Opus 5 | 1/4 | 1/4 | 1/4 | 3/12 | 27/48 |
| ORA · DeepSeek | 2/4 | 1/4 | 2/4 | 5/12 | 32/48 |
| WorldRUA · Opus 5.5 | 3/4 | 2/4 | 3/4 | 8/12 | 43/48 |

WorldRUA placed the first and third eggs in all four trials and the second and fourth in three each. That makes 14 successful placements in 16 attempts, yet only two trials finished all four. Pipetting required a first transfer, refill, second transfer and tool return. Stacking required aligning four colored pieces with their pegs. Each task accounts for one additional complete trial over ORA, with a different language model in each system. [Tables 3](https://arxiv.org/pdf/2612.38306v1#page=7) and [11](https://arxiv.org/pdf/2612.38306v1#page=18)

### What can the next task reuse?

In a separate checkout sequence the robot opens a bag, picks up, scans and bags six items one at a time, then closes and moves the bag. That makes 20 tasks in one workspace. A single overhead frame checks the previous model. An unchanged object keeps its identity and measurements. A moved one keeps its name but gets a new pose and fitted features. The agent adds new objects and receives a report of missing ones. It can also retain notes about grasps and camera views. [§3.5](https://arxiv.org/pdf/2612.38306v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.38306v1#page=16) · [Table 12](https://arxiv.org/pdf/2612.38306v1#page=18)

On tasks 11 through 20, mean time was 8.3 minutes starting fresh, 6.5 keeping only measured joint limits and 4.8 also keeping workspace and object geometry. The first saving has a physical explanation. The forearm can meet the upper arm inside the nominal joint range, and a guarded calibration records the actual limit. The final comparison concerns time in a familiar workspace. It gives no estimate of how much the notebook alone helps or whether that map would transfer to a new checkout counter. [§5.3](https://arxiv.org/pdf/2612.38306v1#page=8)

{% assign memory = page.figures[3] %}{% include paper-figure.html figure=memory lang="en" %}

## Further Analysis

I would keep the precision request in the robot’s execution log alongside the predicted clearance, so a failed insertion can be traced back to the object the system decided to inspect.

**Limitation (my assessment).** A small alignment residual can still leave an unseen surface poorly located, and a declared contact bypasses the clearance test for that object. [Appendices A.2–A.4](https://arxiv.org/pdf/2612.38306v1#page=14)

**Proposed check.** Starting from the same undecided states in simulation, keep the stopping rule and observation budget fixed, compare a targeted wrist view with a fresh fixed view and count both correct decisions and collisions against simulator geometry.

### Related Papers

- [How Ma and colleagues’ similarly named HERON-WorldRUA-Preview detects a dropped pen during motion](/paper/p/2612.29099/)
- [How Uni-MapX estimates the tip of a plug from moving RGB cameras without a depth stream](/paper/p/2612.22483/)
- [How RehearseBot checks for lost progress throughout a simulated grasp](/paper/p/2612.24939/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 책을 집는 순간 손가락 사이에서 책이 돌아갈 수 있다. 집기 전에 계산한 경로대로 움직이면 책이 책장에 걸릴 수 있다.
- **기여.** WorldRUA는 3D 모델에서 로봇 프로그램을 미리 시험하고 통과한 동작부터 실행한다. 새 관측이 들어오면 남은 동작을 다시 검사한다.
- **핵심 설계.** 경로에 남는 공간을 기준으로 주변 물체의 위치를 얼마나 정확히 알아야 하는지 계산한다. Agent는 필요한 물체만 골라 더 가까이서 볼 수 있다.
- **검증.** RoboTwin 2.0 시뮬레이션 500회에서 같은 Opus 5.5를 쓴 ORA와 WorldRUA의 성공률은 각각 85.0%와 90.6%였다. Episode당 평균 시간은 12.7분에서 8.0분으로 줄었다.
- **한계.** 해당 동작에서 의도적으로 접촉할 물체는 간격 검사에서 제외한다. 경로가 검사를 통과해도 손가락이 책을 제대로 잡는다는 보장은 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

로봇이 책을 들고 있다. 책장에 꽂을 때 가장 좁은 곳에서도 계산상 6 mm가 남는다. 방금 카메라로 손에 든 책의 위치도 확인했다. 이제 팔을 움직여도 될까? Guangyang Wu 연구진이 부록에 실은 예시 보고서에서 로봇은 여기서 멈추고 책장을 더 정확히 측정해 달라고 요청한다. 손가락을 닫기 전과 후에 모델이 책과 책장의 위치를 얼마나 정확히 알고 있었는지 따라가 보자. [Fig. 2](https://arxiv.org/pdf/2612.38306v1#page=3) · [부록 A.6](https://arxiv.org/pdf/2612.38306v1#page=15)

### 카메라 영상 한 장에서 경로를 얻기까지

Robot-use agent는 로봇을 움직이는 코드를 직접 작성한다. [OpenRUA가 케첩 병을 다시 집는 사례](/paper/p/2610.02459/)에서는 첫 시도에 병을 넘어뜨린 뒤 손목 카메라로 병의 위치를 찾는다. WorldRUA는 팔이 움직이기 전에도 접근 방법을 바꿀 기회를 준다. Agent와 로봇을 잇는 소프트웨어인 *harness*가 로봇에서 실행할 Python 프로그램을 먼저 시험해 볼 수 있기 때문이다. 언어 모델은 작업 지시와 모든 과제에 공통으로 쓰는 매뉴얼을 받는다. 로봇 시연으로 학습하는 과정이나 새 loss, 가중치 갱신은 없다. 실행 중에 바뀌는 것은 프로그램과 장면의 기하를 기록한 world model W다. [§§3.1–3.2](https://arxiv.org/pdf/2612.38306v1#page=4) · [부록 A.7](https://arxiv.org/pdf/2612.38306v1#page=15)

W는 위에서 내려다본 RGB-D 영상 한 장에서 시작한다. 카메라의 내부 파라미터와 자세를 이용해 depth 픽셀을 공통 world frame의 3D 점으로 바꾼다. 새 영상에서 카메라와 관측 표면 사이가 비어 있으면 그곳에 남아 있던 과거의 점을 지운다. 로봇 자체의 점도 빼고 관측한 표면을 합친다. 물체를 받치는 평면을 제거한 뒤 가까운 점끼리 묶고, 이웃한 두 묶음이 SAM 2의 같은 mask에 들어가면 하나로 합친다. 이전 지도와 겹치는 부분을 기준으로 물체의 식별자를 이어받는다. W는 책과 책장의 이름, 관측점, 자세를 따로 저장한다. 실제 표면이 추정 위치에서 얼마나 벗어날 수 있는지도 각각 기록한다. 손에 든 물체의 점들은 손을 따라 이동한다. [부록 A.2](https://arxiv.org/pdf/2612.38306v1#page=14)

프로그램이 호출하는 인터페이스는 셋이다. **model**은 현재 장면에서 필요한 자세를 계산한다. **arms**는 공구 중심점의 자세나 gripper 명령을 받는다. **look**은 지정한 카메라의 영상을 W에 합친다. 예를 들어 agent가 책을 잡을 위치를 물으면 grasp solver는 표면에서 뽑은 점마다 25개 접근 방향을 시험한다. 펼친 손가락이 들어갈 공간이 있는지 확인하고 카메라가 이미 빈 곳으로 확인한 위치를 우선한다. 역기구학과 자유 이동 경로 계산은 cuRobo가 맡는다. 책을 꽂을 때는 어느 팔로 어떻게 잡고 목표 축을 중심으로 얼마나 돌릴지 탐색한 뒤, 마지막에 축을 따라 직진할 수 있는 접근 자세와 최종 자세를 돌려준다. [Table 4](https://arxiv.org/pdf/2612.38306v1#page=14) · [부록 A.5](https://arxiv.org/pdf/2612.38306v1#page=15)

### 간격이 6 mm나 남았는데 왜 멈출까

경로를 따라 팔과 손에 든 물체가 주변 물체에 가장 가까워질 때의 거리를 물체별로 구한다. 이를 **clearance** h라고 한다. 동작에 `touch`로 접촉 대상을 지정하면 그 동작에서만 해당 물체를 검사에서 뺀다. 책을 집으러 갈 때 책에는 닿아도 되지만 책장까지 건드려서는 안 된다. 책장과 확보해야 할 최소 간격인 **margin**은 책장, 팔, 손에 든 물체의 세 가지 위치 오차 추정치를 mm 단위로 더한 뒤 두 배로 잡는다. [Eq. 1](https://arxiv.org/pdf/2612.38306v1#page=4)

한 물체라도 clearance가 음수면 모델상 충돌이다. Fig. 2의 표기대로 모든 간격이 각각의 margin 이상이면 통과한다. 충돌이 예상되지는 않지만 margin보다 좁은 곳이 남으면 판단을 보류한다. 논문의 *undecided*가 이 경우다. 같은 목표에 도달하는 경로가 여럿이라면 통과한 경로를 먼저 택하고, 그다음으로 판단을 보류한 경로, 마지막으로 충돌이 예상되는 경로 순으로 평가한다. [Fig. 2](https://arxiv.org/pdf/2612.38306v1#page=3) · [부록 A.4–A.5](https://arxiv.org/pdf/2612.38306v1#page=15)

오차 중 카메라에 해당하는 항은 지금까지 물체를 관측한 가장 가까운 거리의 제곱에 따라 커진다. 여기에 손가락을 닫을 때 4 mm, 열 때 3 mm를 접촉에 따른 오차로 더한다. 물체를 다시 보면 두 점군의 표면을 맞추는 iterative closest point(ICP)를 적용하고, 맞춘 뒤 남은 오차로 접촉 항을 교체한다. 집은 책이 손가락 사이에서 돌아갈 수 있으므로 gripper가 닫히는 축을 중심으로 초기 각도를 여러 개 두고 정합을 시도한다. 논문에서 팔의 기구학과 보정 오차는 0.1 mm로 고정했다. [Eq. 2](https://arxiv.org/pdf/2612.38306v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.38306v1#page=14)

| [예시 보고서](https://arxiv.org/pdf/2612.38306v1#page=15)의 시점 | 책장에 필요한 margin | 최소 간격과 판정 |
| --- | --- | --- |
| 빈손으로 접근 | 2 × (3.3 + 0.1 + 0) = 6.8 mm | 31.0 mm가 남아 접근 가능 |
| 책을 집은 뒤 삽입 경로를 미리 계산 | 2 × (3.3 + 0.1 + 7.3) = 21.4 mm | 6.0 mm가 남지만 다음 관측에 따라 달라질 예측값 |
| 손에 든 책을 다시 보고 판정 | 2 × (3.3 + 0.1 + 1.2) = 9.2 mm | 6.0 mm는 필요한 9.2 mm에 못 미쳐 삽입을 보류 |

보고서에는 예행연습과 실제 실행이 따로 기록된다. Harness는 예행연습을 끝내면 W를 연습 전 상태로 되돌린다. 로봇은 책에 접근하고 gripper를 닫고 책을 다시 본다. 이 관측으로 책의 위치 불확실성은 7.3 mm에서 1.2 mm로 줄어든다. 책장 쪽 오차는 여전히 3.3 mm로, 이것만으로도 남은 간격의 절반을 넘는다. 로봇은 다섯 단계 중 세 단계만 실행하고 책을 꽂거나 손가락을 열기 전에 멈춘다.

Margin 식을 책장 쪽 오차에 대해 풀면 6.0 ÷ 2 − 0.1 − 1.2 = **1.7 mm**가 나온다. 보고서는 책장의 오차를 이 수준까지 줄여 달라는 요청에서 끝난다. 한 번 더 본 결과나 삽입 성공 여부는 나오지 않는다. 저자들이 말하는 *plan sufficiency*는 지금 남은 오차가 해당 동작의 판정을 바꿀 수 없는 정도까지 모델을 정밀하게 만드는 것이다. 그래서 멀리 있는 물체는 대략적인 형상만 남겨도 된다. 가까이서 관측해도 목표 오차를 달성하기 어렵다면 더 넓은 경로를 찾을 수 있다. 카메라가 보지 못한 공간에 진입할 때는 저항이 감지되면 멈추는 guarded move를 쓴다. 파지에 실패해도 프로그램을 중단한다. 그때 agent는 실제로 도달한 상태에서 프로그램을 고쳐 이어 간다. [§§3.2–3.4, Eq. 3](https://arxiv.org/pdf/2612.38306v1#page=4) · [중단 규칙과 보고서](https://arxiv.org/pdf/2612.38306v1#page=15)

### 반대편 팔이 맡은 두 가지 관측

실물 실험에서는 오른손목 카메라로 달걀의 위치를 찾은 뒤 왼쪽 gripper로 집는다. 들어 올린 달걀을 오른손목 카메라로 다시 본다. 왼팔을 상자 위로 옮기면 오른팔은 카메라를 상자 안쪽으로 향한다. 이때 비로소 프로그램이 달걀을 놓을 자세를 계산한다. 상자를 접촉 대상으로 지정한 뒤 왼팔을 내려 달걀을 놓고 물러난다. 책과 책장에 각각 측정이 필요했듯이, 손에 든 달걀을 다시 확인하는 일과 상자 안을 보는 일은 서로 다른 위치 오차를 줄인다. 여기까지가 달걀 하나를 옮긴 과정이다. 한 trial을 끝내려면 네 개를 모두 옮겨야 한다. [Fig. 4b](https://arxiv.org/pdf/2612.38306v1#page=7) · [Table 11](https://arxiv.org/pdf/2612.38306v1#page=18)

{% assign run = page.figures[1] %}{% include paper-figure.html figure=run lang="ko" %}

## 검증 결과

### 같은 언어 모델에서 성능이 얼마나 달라질까

두 시뮬레이션에서 agent는 작업 지시와 RGB-D 관측을 받았고 각 benchmark가 자체 기준으로 성공 여부를 판정했다. 제한 시간에 도달하면 실패다. 평균 시간에는 실패한 episode도 포함하며 시뮬레이터 자체의 처리 비용은 뺀다. 각 episode는 빈 장면 모델과 빈 노트에서 시작했다. ORA와 WorldRUA 모두 Opus 5.5와 DeepSeek v4.1-Flash 두 조건으로 실행했다. [§4.1](https://arxiv.org/pdf/2612.38306v1#page=5) · [부록 D](https://arxiv.org/pdf/2612.38306v1#page=16) · [부록 F.1](https://arxiv.org/pdf/2612.38306v1#page=18)

| 시뮬레이션과 시스템별 평가 조건 | 모델 | 성공률, ORA → WorldRUA | Episode당 평균 시간 |
| --- | --- | --- | --- |
| RoboTwin 2.0 · 각각 6관절인 Agilex-Aloha 양팔 · 500회, 회당 30분 제한 · [Table 2](https://arxiv.org/pdf/2612.38306v1#page=6) | Opus 5.5 | 85.0% → 90.6% (+5.6%p) | 12.7분 → 8.0분 |
| 같은 RoboTwin 조건 | DeepSeek | 73.4% → 77.0% (+3.6%p) | 16.7분 → 9.5분 |
| LIBERO-PRO · 7관절 Franka Panda · 500회, 회당 40분 제한 · [Table 1, Fig. 3](https://arxiv.org/pdf/2612.38306v1#page=5) | Opus 5.5 | 80.6% → 82.0% (+1.4%p) | WorldRUA 9.8분, ORA 미보고 |
| 같은 LIBERO-PRO 조건 | DeepSeek | 66.4% → 71.4% (+5.0%p) | 19.2분 → 12.9분 |

RoboTwin은 50개 과제마다 기본 장면과 무작위 장면에서 각각 고정 seed 5개를 썼다. Opus를 쓰면 기본 장면 250회에서는 88.8%에서 96.4%로 7.6%p, 무작위 장면 250회에서는 81.2%에서 84.8%로 3.6%p 높아졌다. Table 2를 횟수로 환산하면 각각 19회와 9회를 더 성공했다. 언어 모델을 고정하고 harness 전체를 바꾼 비교라서 추가 성공 28회 중 손목 관측 덕분에 성공한 건이 몇 건인지는 알 수 없다. [§4.2](https://arxiv.org/pdf/2612.38306v1#page=6)

WorldRUA가 이 500회 동안 미리 시험한 26,000개 동작 가운데 323개에서 판단을 보류했다. 동작 단위로는 1.2%지만 이런 동작이 한 번이라도 등장한 episode는 177회로 전체의 3분의 1을 넘는다. 관측은 4,672회였고 이 중 팔을 움직여 손목 카메라의 시점을 바꾼 경우는 844회였다. 접촉 직후 물체를 제대로 집었는지, 놓았는지 확인하는 관측도 있으므로 팔을 움직인 횟수를 보류 판정에 대응한 횟수로 해석하면 두 용도가 섞인다. 저자들은 위에서만 보았던 물체를 손목 카메라로 처음 보면 불확실성 추정치가 대략 절반으로 줄었다고 보고했다. [Table 7](https://arxiv.org/pdf/2612.38306v1#page=16) · [Fig. 5](https://arxiv.org/pdf/2612.38306v1#page=7) · [§5.1](https://arxiv.org/pdf/2612.38306v1#page=8)

{% assign looks = page.figures[2] %}{% include paper-figure.html figure=looks lang="ko" %}

### 손목 카메라 이동을 막으면 왜 step이 줄어들까

LIBERO-PRO에서는 여러 단계를 거쳐야 하는 LIBERO-10 과제 10개의 물체 위치를 바꾸고 과제마다 50회 실행했다. Environment step 하나는 40 ms의 시뮬레이션 제어에 해당한다. 기다리는 시간과 물체가 안정되는 시간도 센다. DeepSeek로 ORA에서 WorldRUA로 바꾸면 평균 environment step은 2,533회에서 1,061회로 58% 줄었고 모델 호출은 65.7회에서 54.9회로 16% 줄었다. 두 횟수는 서로 다른 비용을 측정한다. [Fig. 3](https://arxiv.org/pdf/2612.38306v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.38306v1#page=6) · [지표 정의](https://arxiv.org/pdf/2612.38306v1#page=18)

이어서 저자들은 WorldRUA의 일부 기능을 끄는 ablation을 수행했다. 같은 위치 교란 조건에서 각 칸은 성공률과 episode당 평균 environment step을 나타낸다. [Table 10](https://arxiv.org/pdf/2612.38306v1#page=17)

| LIBERO-PRO 실험 조건 | Opus 5.5 | DeepSeek |
| --- | ---: | ---: |
| 전체 WorldRUA | 82.0% / 966 | 71.4% / 1,061 |
| 예행연습은 유지하고 카메라 이동을 막은 뒤 판단을 보류한 동작도 실행 | 80.4% / 858 | 69.4% / 915 |
| W와 예행연습을 빼고 현재 RGB-D와 로봇 상태로 직접 제어 | 78.6% / 1,692 | 65.2% / 2,495 |

Opus에서 능동 관측을 빼면 episode당 108 step을 아끼고 성공률은 1.6%p 낮아진다. DeepSeek에서는 146 step을 아끼고 성공률은 2.0%p 낮아진다. 이 조건에서는 카메라를 옮겨 볼 수 없고 판단을 보류한 동작도 현재 추정값으로 실행한다. 앞의 책장 사례라면 간격의 불확실성이 남은 채로 삽입을 시도할 수 있다. 따라서 이 비교에는 카메라를 옮겨 관측하는 효과와 판정이 날 때까지 실행을 미루는 효과가 함께 들어 있다. [부록 E](https://arxiv.org/pdf/2612.38306v1#page=18)

반면 W와 예행연습을 함께 빼면 전체 모델보다 Opus는 726 step, DeepSeek는 1,434 step을 더 쓰고 성공률도 각각 3.4%p와 6.2%p 낮아진다. 저자들은 로봇이 직접 시행착오를 겪는 일이 늘었다고 해석한다. 여기서 step 수만 보면 오판할 수 있다. 같은 benchmark에서 Opus를 쓴 TiPToP은 평균 831 step밖에 쓰지 않았지만 500회 중 한 번도 성공하지 못했다. [Tables 9–10](https://arxiv.org/pdf/2612.38306v1#page=17)

### 실물 로봇이 네 단계를 모두 끝낸 횟수

실물 ARX X5는 두 팔에 평행 gripper를 달고 위쪽에 고정한 RealSense D435 한 대와 양쪽 손목의 D405 두 대로 관측했다. 세 카메라 모두 RGB와 16비트 depth를 제공한다. 저자들은 세 가지 과제를 각각 네 번씩 실행했다. 사람의 개입 없이 네 단계를 모두 마쳐야 한 trial을 성공으로 센다. 한 단계에서 실패하면 남은 단계도 채점할 수 있도록 연구진이 장면을 재설정했다. 그래서 단계별 시도는 agent마다 48회로 같다. [§4.3](https://arxiv.org/pdf/2612.38306v1#page=6) · [부록 F.2](https://arxiv.org/pdf/2612.38306v1#page=18)

| 실물 시스템 · [Table 3](https://arxiv.org/pdf/2612.38306v1#page=7) | 피펫 | 달걀 | 블록 | 전체 완료 | 단계별 성공 |
| --- | ---: | ---: | ---: | ---: | ---: |
| OpenRUA · Opus 5 | 1/4 | 1/4 | 1/4 | 3/12 | 27/48 |
| ORA · DeepSeek | 2/4 | 1/4 | 2/4 | 5/12 | 32/48 |
| WorldRUA · Opus 5.5 | 3/4 | 2/4 | 3/4 | 8/12 | 43/48 |

WorldRUA는 첫 번째와 세 번째 달걀을 각각 네 번 모두 옮겼고 두 번째와 네 번째는 세 번씩 옮겼다. 낱개로는 16번 중 14번 성공했지만 네 개를 연속으로 옮긴 trial은 두 번이다. 피펫 과제는 첫 이송, 비커에서 다시 채우기, 두 번째 이송, 피펫 반납으로 구성했다. 블록 과제에서는 색이 다른 네 조각을 각각 기둥에 맞춰 끼운다. ORA보다 과제마다 한 번씩 더 완주했지만 두 시스템이 쓴 언어 모델도 달랐다. [Table 3](https://arxiv.org/pdf/2612.38306v1#page=7) · [Table 11](https://arxiv.org/pdf/2612.38306v1#page=18)

### 다음 작업은 무엇을 물려받나

별도 계산대 실험에서는 종이봉투를 연 뒤 여섯 물건을 하나씩 집고, 스캔하고, 담는다. 마지막에는 봉투를 닫아 전달할 위치로 옮긴다. 같은 공간에서 모두 20개 작업을 이어 간다. 새 작업을 시작할 때 위에서 찍은 영상 한 장으로 직전 모델을 점검한다. 그대로 있는 물체는 식별자와 측정값을 유지한다. 움직인 물체는 이름을 남기고 자세와 형상 파라미터를 다시 맞춘다. 새 물체는 추가하고 사라진 물체는 agent에게 알린다. 파지 방법이나 카메라별 시야에 관한 메모도 남길 수 있다. [§3.5](https://arxiv.org/pdf/2612.38306v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.38306v1#page=16) · [Table 12](https://arxiv.org/pdf/2612.38306v1#page=18)

11~20번째 작업에서 매번 초기화하면 평균 8.3분, 관절의 실측 가동 범위만 남기면 6.5분, 작업 공간과 물체 형상까지 남기면 4.8분이 걸렸다. 첫 번째 단축에는 장비 특성이 작용했다. 명목상 관절 범위 안에서도 아래팔과 위팔이 닿을 수 있는데, 저항이 감지되면 멈추도록 설정하고 점검하면 실제로 가능한 범위를 기록할 수 있다. 마지막 비교는 익숙한 작업 공간에서 소요 시간이 얼마나 줄어드는지 보여 준다. 메모만의 효과나 다른 계산대에서 같은 지도를 재사용했을 때의 효과는 따로 측정하지 않았다. [§5.3](https://arxiv.org/pdf/2612.38306v1#page=8)

{% assign memory = page.figures[3] %}{% include paper-figure.html figure=memory lang="ko" %}

## 추가 분석

필자라면 경로에서 예상한 최소 간격과 물체별 요구 정밀도를 실행 기록에 함께 남기겠다. 삽입에 실패했을 때 로봇이 어떤 물체를 다시 보기로 했는지 추적할 수 있다.

**한계(필자의 판단).** 정합 오차가 작아도 가려진 표면의 위치는 부정확할 수 있고, 의도한 접촉으로 지정한 물체는 해당 동작의 간격 검사에서 빠진다. [부록 A.2–A.4](https://arxiv.org/pdf/2612.38306v1#page=14)

**확인 제안.** 시뮬레이션에서 판단을 보류한 동일한 상태로 돌아가 중단 규칙과 관측 횟수를 고정하고, 필요한 물체를 손목 카메라로 보는 조건과 고정 카메라로 다시 보는 조건을 비교하자. 시뮬레이터의 실제 형상을 기준으로 판정이 맞은 횟수와 충돌 횟수를 함께 세면 된다.

### 관련 논문

- [이름이 비슷한 Ma 연구진의 HERON-WorldRUA-Preview는 이동 중에 펜을 놓친 순간을 어떻게 감지할까](/paper/p/2612.29099/)
- [Uni-MapX가 depth 입력 없이 이동하는 RGB 카메라로 플러그 끝을 찾는 방법](/paper/p/2612.22483/)
- [RehearseBot이 시뮬레이션에서 파지를 시험하며 앞서 달성한 조건이 깨지는지 확인하는 방법](/paper/p/2612.24939/)
