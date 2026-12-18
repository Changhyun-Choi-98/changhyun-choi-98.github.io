---
layout: paper-brief
nav_exclude: true
section: paper
title: "Explicit Intelligence: Scaling Real-Time and Closed-Loop Code-as-Policies for Robot Deployments"
description: "Explicit Intelligence plans a shelf transfer in a median of 0.4 s versus 1.7 s phase by phase. See how wrist feedback and recovery work without a runtime LLM."
paper_id: arxiv:2612.26639
permalink: /paper/p/2612.26639/
comment_id: paper-2612.26639
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: [Jianfei Guo, Yufeng Jin, Weiran Liao, Qian Wang, Anrui Wang, Xiaogang Jia]
affiliations: [Chaser Robotics]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.26639v1"
aliases: ["Explicit Intelligence", "PickAndPlaceOne"]
resource_links:
  - {label: "Paper PDF", url: "https://arxiv.org/pdf/2612.26639v1"}
summary: "Explicit Intelligence plans an entire shelf transfer in a median of 0.4 s across 111 requests, compared with 1.7 s for separate phase plans. A wrist camera guides corrections while a statechart handles failures without calling a language model."
summary_ko: "Explicit Intelligence가 선반에서 상자를 옮길 경로를 한 번에 계획하는 데 걸린 시간은 요청 111건에서 중앙값 0.4초로, 단계별로 계획할 때의 1.7초보다 짧았다. 실행 중에는 언어 모델 호출 없이 손목 카메라로 경로를 보정하고 statechart로 실패에 대응한다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.failure-detection, contribution.system, artifact.policy, artifact.controller, system.code-as-policy, system.hierarchical-policy, agent.code-generation, agent.skill-library, agent.failure-recovery, trainstage.training-free, goal.control-responsiveness, goal.generalization, goal.robustness, goal.interpretability]
featured_tags: [system.code-as-policy, embodiment.mobile-manipulator, execution.closed-loop, agent.failure-recovery, metric.throughput]
conditions:
  - label: "Offline skill development · coding agent, physical checks and human review in a digital twin"
    source: "§§II–IV.C, Fig. 2, PDF pp. 2–6"
    tags: [methodrole.proposed-method, evalenv.simulation, family.llm, action.policy-code, role.verifier, agent.subgoal-planning, modality.language, protocol.automated-scoring, robust.sensor-noise, robust.latency-shift, transfer.real-to-sim, transfer.sim-to-real]
  - label: "Calibration · replayed suction contact, flexible gripper linkage and held-out joint recordings"
    source: "§III, Figs. 3–4, PDF pp. 3–4"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, dataquality.calibration, eef.suction-cup, eef.adaptive-gripper, metric.rmse, metric.latency, transfer.real-to-sim]
    sensors:
      - [modality.depth, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Frozen object pose tracker · images and object surface tokens at deployment"
    source: "§§III–IV.B, Fig. 6b, PDF pp. 2–6"
    tags: [methodrole.frozen-tool, role.state-estimator, taskgen.state-estimation, evalenv.real-robot, metric.pose-error]
    sensors:
      - [cameraview.head-camera, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "PickAndPlaceOne · physical flow rack, seven lanes and three baskets · whole-trip planning and execution"
    source: "Algorithm 1, §§IV.A–B, V.A–B, Figs. 1b, 4–5, 10, PDF pp. 1, 4–7"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.mobile-manipulator, eef.suction-cup, role.planner, role.executor, role.controller, task.grasping, task.pick-and-place, task.mobile-manipulation, object.rigid-object, scenario.multi-stage, action.cartesian-pose, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, transfer.sim-to-real, mechanism.iterative-refinement, agent.replanning, metric.latency, metric.throughput, metric.cycle-time]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Timing comparison · individual phase plans for shelf pick-and-place"
    source: "§V.A, PDF p. 6"
    tags: [methodrole.baseline, task.pick-and-place, role.planner, metric.latency]
  - label: "Physical shelf recovery · base out of range, blocked carry and invalid plan in one request"
    source: "§§IV.B and V.B, PDF pp. 5, 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.mobile-manipulator, task.pick-and-place, task.mobile-manipulation, execution.closed-loop, execution.event-triggered-control, agent.replanning, protocol.closed-loop-rollout, robust.recovery-trial, metric.cycle-time]
  - label: "Geometric prediction of pick success · 40 mm tolerance, varying image error"
    source: "Fig. 6a, §V.B, PDF pp. 6–7"
    tags: [protocol.offline-evaluation, task.grasping, probe.input-perturbation, robust.sensor-noise, metric.success-rate]
  - label: "Digital twin · approach with 30 mm initial error and wrist updates"
    source: "§§IV.B and V.B, PDF pp. 5, 7"
    tags: [methodrole.proposed-method, evalenv.simulation, task.reaching, robust.sensor-noise, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error]
  - label: "Digital twin · approach with 30 mm initial error and no refinement"
    source: "§V.B, PDF p. 7"
    tags: [methodrole.ablation, evalenv.simulation, task.reaching, robust.sensor-noise, execution.open-loop, metric.pose-error]
  - label: "Flow rack restocking · moving tray reproduced in the twin and two-handed fix"
    source: "§V.C, PDF p. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, transfer.real-to-sim, task.pick-and-place, scenario.multi-stage, action.policy-code, metric.pose-error, probe.error-analysis]
  - label: "Slanted reach · three photos plus seven sentences, five coding sessions"
    source: "Fig. 8, §V.C, PDF pp. 6–7"
    tags: [methodrole.proposed-method, evalenv.simulation, task.reaching, modality.language, action.policy-code, probe.controlled-ablation, ablation.compute-matched]
  - label: "Slanted reach · seven sentences alone or no guidance, five coding sessions per condition"
    source: "Fig. 8, §V.C, PDF pp. 6–7"
    tags: [methodrole.ablation, evalenv.simulation, task.reaching, action.policy-code, probe.controlled-ablation, ablation.compute-matched]
  - label: "Transfer in the twin · eight copies of the known shelf tested, then ten scenarios with a taller shelf"
    source: "Fig. 9a–b, §V.C, PDF pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.simulation, task.pick-and-place, execution.closed-loop, metric.success-rate, dataquality.transfer-evaluation]
  - label: "Transfer in the twin · parallel jaws replace suction across all 21 goals"
    source: "Fig. 9c, §§IV.C and V.C, PDF pp. 6–8"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.parallel-gripper, task.grasping, task.pick-and-place, execution.closed-loop, dataquality.transfer-evaluation]
  - label: "Kitchen twin · unload a dishwasher and set a table for two in 19 subtasks"
    source: "Fig. 1d, Fig. 7, §§V.C–D, PDF pp. 1, 6–8"
    tags: [methodrole.proposed-method, evalenv.simulation, scenario.long-horizon, scenario.multi-stage, task.pick-and-place, task.mobile-manipulation, object.articulated-object, execution.closed-loop, protocol.closed-loop-rollout, agent.subgoal-planning, action.discrete-skill, robust.recovery-trial, metric.cycle-time]
figures:
  - image: "/paper/p/2612.26639/images/statechart.png"
    alt:
      en: "A coding agent and digital twin feed a nested statechart. A vision monitor and motion refinement loop feed back into different levels."
      ko: "Coding agent와 digital twin으로 만든 중첩 statechart에 vision monitor와 동작 보정 loop가 서로 다른 층에서 연결된다."
    caption:
      en: "Read the two arrows from the right. The lower arrow moves the upcoming waypoints. The upper arrow reports a fact, such as a dropped object, that can change which skill runs next. The dashed path across the top goes back to development."
      ko: "오른쪽에서 들어오는 아래쪽 화살표는 앞으로 지날 waypoint를 바꾼다. 위쪽 화살표는 상자를 떨어뜨렸다는 사실처럼 다음 skill을 바꿀 수 있는 정보를 전달한다. 맨 위 점선은 개발 단계로 되돌아가는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.26639v1#page=3"
  - image: "/paper/p/2612.26639/images/shelf-goals.png"
    alt:
      en: "Seven lanes, three baskets, eight motion phases and two example paths with corresponding photographs of the real robot."
      ko: "선반의 일곱 lane과 바구니 세 개, 여덟 동작 단계, 두 경로에 대응하는 실물 로봇 사진."
    caption:
      en: "Follow the solid path from lane 7 to basket 3, then the dashed path from lane 6 to basket 2. The lift height and duration change even though the program and the 27° insertion slope agree."
      ko: "실선은 7번 lane에서 3번 바구니로, 점선은 6번 lane에서 2번 바구니로 이어진다. 프로그램과 진입 각도 27°는 그대로인데 상자를 들어 올리는 높이와 소요 시간은 달라진다."
    locator: "Fig. 5 · PDF p. 5"
    source: "https://arxiv.org/pdf/2612.26639v1#page=5"
  - image: "/paper/p/2612.26639/images/pose-error.png"
    alt:
      en: "Predicted pick success versus image error at left and measured pose error versus camera distance at right."
      ko: "왼쪽은 영상 오차에 따른 pick 성공 확률 예측, 오른쪽은 카메라 거리에 따라 측정한 pose 오차."
    caption:
      en: "Distances decrease to the right in panel b. As the wrist camera approaches, its pose error in millimetres falls. Panel a uses a geometric model to estimate how often the tool would finish within 40 mm."
      ko: "오른쪽 패널은 오른쪽으로 갈수록 물체가 카메라에 가깝다. 손목 카메라가 다가가면서 mm 단위 pose 오차가 작아진다. 왼쪽 패널은 도구가 40 mm 이내에 도달할 확률을 기하 모델로 계산한 값이다."
    locator: "Fig. 6 · PDF p. 6"
    source: "https://arxiv.org/pdf/2612.26639v1#page=6"
  - image: "/paper/p/2612.26639/images/basket-guidance.png"
    alt:
      en: "Hand photographs, written instructions and three simulated outcomes of a reaching task in a narrow basket."
      ko: "손 사진과 글로 적은 지시, 좁은 바구니 안으로 팔을 넣는 simulation의 세 가지 결과."
    caption:
      en: "Compare the two points of contact in the bottom row. The box clips the rim on the left. The forearm meets the rail in the middle. Hand photographs help the agent find an angle that clears both on the right."
      ko: "아래 왼쪽에서는 상자가 바구니 턱에, 가운데서는 팔뚝이 위쪽 레일에 닿는다. 손 사진을 함께 받은 오른쪽 예에서는 두 곳을 모두 피하는 각도로 접근한다."
    locator: "Fig. 8 · PDF p. 6"
    source: "https://arxiv.org/pdf/2612.26639v1#page=6"
---

## At a Glance

- **Problem.** A robot can avoid waiting for a language model by running code written in advance. It still needs a plan when the destination changes and a way to respond when the box slips.
- **Contribution.** One program plans all 21 lane and basket combinations at a shelf. A coding agent revises the program in a digital twin before deployment.
- **Novelty.** The program solves all eight motion phases together. A camera on the wrist guides local corrections, while a nested state machine chooses among recovery actions.
- **Evidence.** Planning took a median of 0.4 s over 111 requests, versus 1.7 s for separate phase plans. The authors report 240 transfers per hour on a real mobile manipulator. [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6)
- **Limitation.** The authors specified the set of 21 goals in advance. A taller shelf required changes to the shared planner, and the 19-part table-setting task ran in simulation. [§§V.C–D](https://arxiv.org/pdf/2612.26639v1#page=8)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Why did the tray move?

A robot restocking a shelf pushed a box into a lane with one hand. It worked in simulation. On the real rack, the paper tray underneath rolled into the lane with the box. The box missed its intended position. Even a perfect estimate of the box position at the start would leave a question unanswered. What else will move once the hand starts pushing? [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

In the original digital twin the paper tray could never move. The authors fitted the rolling resistance of the lane to one real recording. Now the simulated tray moved too, and the one-handed push failed in the twin. Four photos of a person restocking with both hands gave the coding agent a remedy. It added four states to brace the tray, push the box, withdraw and release. [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

The change took two iterations in the twin, two human corrections, 55,000 tokens and 50 lines of code. The planner stayed intact. The authors report that unplanned contacts fell from 115 to zero and placement offset from 32.2 to 14.5 mm. The same program restocked three more lanes. The paper gives no trial breakdown for the contact counts, so they describe this repair without establishing a failure rate per lane. [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

### What the coding agent can change

A *statechart* is a state machine in which one state can expand into another state machine. Here a placement can contain a sequence of small programs, or *atomic skills*, such as bracing and pushing. Each node specifies its inputs, what must hold before entry and during motion, what counts as completion and which outcomes can trigger a transition. One can replace the steps inside a node while keeping its interface to the rest of the task. [§II](https://arxiv.org/pdf/2612.26639v1#page=2)

During development, the agent runs the code in the twin across the specified goals, varying uncertainties such as friction, calibration and timing. A checker scores collisions, grip, placement, joint limits and smoothness. The agent revises code from those scores. A person reviews the result and can add criteria before giving approval. The shelf robot then runs that program without another language model call. For comparison, [RESET uses a successful robot demonstration to check the reconstructed scene](/paper/p/2611.31894/). Here a recording of a failure helps constrain the physics before a person supplies a new strategy. [§III](https://arxiv.org/pdf/2612.26639v1#page=3) · [§IV.C](https://arxiv.org/pdf/2612.26639v1#page=5) · [Related work](https://arxiv.org/pdf/2612.26639v1#page=8)

The twin represents each asset separately, with geometry for rendering, planning and physical contact. To check suction, the authors replayed measured joint motion and let the simulated pump, leakage and airflow through the box determine whether the cup held. The median pressure difference over one replay was 1.2 kPa. Wrist depth images showed how far a carried object leaned, allowing a fit of the cup’s bending stiffness. These checks can reveal why a load moves even if the commanded arm path is correct. [Fig. 3](https://arxiv.org/pdf/2612.26639v1#page=3)

### From lane 7 to basket 3

Now reverse the direction of travel. The main speed experiment takes boxes **out** of the rack and puts them into baskets. The caller gives the program a lane and a basket. Beforehand, the team prepares the robot’s reachability map, inverse kinematics, collision geometry and motion limits. At the time of the request, the program still has to compute the trajectory. [Algorithm 1 and Eq. 1](https://arxiv.org/pdf/2612.26639v1#page=4)

1. **Locate both openings.** A tracker with frozen weights reads a camera image and a representation of the object surface. Together with robot localization it supplies the current state. For each opening, the skill reads a coordinate frame at its mouth, the slope of its floor, the sill height, the outer edge and the ceiling. It considers pairs of tool poses for first contact and set-down in order of cost.
2. **Build the path for a candidate.** Reach to just outside lane 7, enter on a downward slope and hold until the cup reports a seal. Extract the box high enough to clear the sill. Carry it in an arc toward basket 3, then insert at the shallowest angle that clears the opening within the allowed slope. Release the box, wait for confirmation and retreat along the approach line.
3. **Check the whole trip.** Choose a base stance and a single branch of inverse kinematics, a consistent way of bending the arm throughout the eight phases. Check clearance for the entire body and assign speeds within the limits. If a candidate fails, try the next pair. If none works, return the failed condition. A valid solution gives the arm a joint trajectory over time, and each state executes its own segment. [§IV.A](https://arxiv.org/pdf/2612.26639v1#page=5)

In the lane 7 example the robot lifts the box 68 mm and takes 16.3 s. Changing the request to lane 6 and basket 2 gives a 62 mm lift and a 17.8 s trip. Both use a 27° insertion angle. The trip with less lift takes longer overall. Lift height alone cannot predict the duration of the other phases. The shared program expresses each waypoint relative to the object and the openings, so translating the entire arrangement translates the candidate waypoints too. The robot still has to pass the reach and clearance checks. [Fig. 5](https://arxiv.org/pdf/2612.26639v1#page=5) · [Eq. 1](https://arxiv.org/pdf/2612.26639v1#page=4)

{% assign shelf = page.figures[1] %}
{% include paper-figure.html figure=shelf lang="en" %}

### Which changes can the arm absorb in motion?

As the wrist moves closer, the same pixel error corresponds to a smaller distance on the box. Once the wrist camera gets a close view, the inner loop updates the remaining waypoints every 0.1 s. It keeps the grasp choice, base stance and arm configuration branch. The new segment starts at the currently commanded position, velocity and acceleration. If it cannot join smoothly, the skill replans the trip. [§IV.B](https://arxiv.org/pdf/2612.26639v1#page=5)

Dropping the box changes which actions are possible. The outer vision monitor reads camera images alongside the execution trace and reports what happened. The statechart decides what to do. Entry to placement requires a held object. If that fact is unknown, the statechart waits for evidence. A confirmed drop can send the robot to retrieve the box from the floor before resuming. Adding this branch took a sentence of guidance, two iterations in the twin and 44 lines of code. That work happened during development. [§II](https://arxiv.org/pdf/2612.26639v1#page=2) · [§IV.B](https://arxiv.org/pdf/2612.26639v1#page=5) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

## Operating Conditions

### How much does the closer view help?

At an image error of 10% of the frame width, the geometric model predicts a 24% chance of finishing within 40 mm of the target in open loop and 75% in closed loop. Both predictions use the same error fraction and tolerance. The first keeps the estimate from 0.63 m away. The second updates the pose through the wrist camera every 0.1 s until the camera is 0.17 m away. The gap of 51 percentage points reflects both the closer view and the use of updated estimates. The model gives no count of successful physical grasps. [Fig. 6a](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7)

{% assign error_plot = page.figures[2] %}
{% include paper-figure.html figure=error_plot lang="en" %}

| Test in the authors’ shelf setup | What changes | What the result measures |
| --- | --- | --- |
| Real head and wrist camera recordings · [Fig. 6b](https://arxiv.org/pdf/2612.26639v1#page=6) | Camera distance to the box | Pose error falls as the camera gets closer. The head camera’s error along the viewing direction is about 3.4% of that distance. |
| Geometric model · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | Image errors of 5%, 10% and 20%, same 40 mm tolerance | Predicted probabilities are 46%, 24% and 12% with the first estimate, versus 98%, 75% and 43% with updates. |
| Digital twin · 30 approaches · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | Start 30 mm off target, disable or enable refinement | Final error stays at 30 mm in open loop and ends within 1.7 mm with refinement. |
| Real mobile manipulator · one approach · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | Wrist feedback enabled | The skill made 85 corrections during one pick. The paper gives no matched trial with updates disabled. |

An initial miss of 30 mm already falls inside the model’s 40 mm tolerance. Applying that threshold to the twin would hide the improvement in endpoint accuracy. The 30 approaches answer how far the tool finishes from its target. The real pick shows that the system can repeatedly update a moving arm. Neither supplies the missing real-world comparison of grasp success.

### From planning time to boxes per hour

For the shelf requests, planning the whole trip took a median of **0.4 s across 111 records**. Planning separately by phase took 1.7 s. On the real robot the pause to look and plan between transfers was under a second. The authors report about 15 s per transfer and **240 per hour** in continuous operation. The 21 lane and basket pairs count distinct goals. The paper gives no total number of attempts or observation window from which to estimate sustained reliability. [Fig. 1b](https://arxiv.org/pdf/2612.26639v1#page=1) · [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6)

The arm keeps moving between camera updates because the robot can play back a planned trajectory locally. Interpreting one statechart step takes a median of 0.16 ms. The policy host ticks every 20 ms. Across a network with 14 ms delay and peaks of 38 ms, the robot receives plans and plays them back on a 2 ms tick. The control board takes 1.4 ms plus signal shaping. On one physical trip the arm paused 0.6 s for suction and stopped again at release. In free motion the fastest joint relative to its own limit reached a commanded 99.5% of that limit. [§II](https://arxiv.org/pdf/2612.26639v1#page=2) · [Fig. 4](https://arxiv.org/pdf/2612.26639v1#page=4) · [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6) · [Fig. 10](https://arxiv.org/pdf/2612.26639v1#page=7)

One autonomous request took **88 s**. The base started out of reach, the carry path was blocked and the plan became invalid. The robot moved its base, backed out along its path and replanned before placing the box. Counting only the final placement would lose the cost of those recoveries. [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7)

### What does it cost to add a skill?

The authors gave the coding agent five sessions per condition to reach diagonally into a narrow basket in the twin. Each session allowed 1.5 million tokens. Without guidance, none succeeded. Seven sentences brought success to two of five sessions. Adding three hand photographs to those same sentences brought it to five of five. The reported cost to first success fell from about 750,000 tokens and 650 changed lines to 40,000 tokens and 70 lines. Each success counts a coding session that found a solution. It says little about how often the resulting program would work on a real rack. [Fig. 8](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

{% assign guidance = page.figures[3] %}
{% include paper-figure.html figure=guidance lang="en" %}

The authors also varied the equipment in simulation. With 18 copies of the familiar shelf, three configuration values changed and all eight tested shelves yielded a placement. A taller shelf with longer lanes left the skill unchanged but cost four iterations, 743,000 tokens and 33 lines added and nine deleted in the shared planner. The robot succeeded in 8 of 10 scenarios. Replacing suction with parallel jaws changed the child of the hold state through one configuration line. That version ran all 21 goals in the twin. [Fig. 9](https://arxiv.org/pdf/2612.26639v1#page=7) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=8)

In the kitchen twin, pulling the dishwasher handle stalled at 43°. Human guidance led the agent to add four states after release so the arm could withdraw and press the door down. The full task reused 35 atomic skills across 19 subtasks to empty the dishwasher and set a table for two. Recovering a fallen fork, yielding to a person and retrying a knife pick added 30 s to the 9.7-minute run. [Fig. 7](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.D](https://arxiv.org/pdf/2612.26639v1#page=8)

## Further Analysis

For a repetitive task, the useful distinction is whether a new observation moves the target or invalidates the next action. The authors identify fine manipulation and arbitrary deformable objects as hard cases for the state estimator, leaving both decisions uncertain. [§VII](https://arxiv.org/pdf/2612.26639v1#page=8)

**Proposed check.** Run the same shelf requests with matched initial pose offsets and a fixed set of recovery branches, alternating between a single pose estimate and wrist updates. Record first-attempt seals, final placements and time including retries to see whether better alignment increases throughput.

### Related Papers

- [How ARP separates visual control from task planning](/paper/p/2611.05155/)
- [How FlashRUA queues motions and monitors them locally](/paper/p/2612.13580/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 코드를 미리 작성해 두면 로봇이 언어 모델의 응답을 기다릴 필요가 없다. 그래도 목적지가 바뀌면 새 경로를 구해야 하고, 옮기던 상자를 떨어뜨리면 다음 행동을 바꿔야 한다.
- **기여.** 선반에서 상자를 꺼내 바구니에 넣는 21가지 조합을 프로그램 하나로 계획한다. 배포 전에 coding agent가 실물 환경을 재현한 digital twin에서 프로그램을 고친다.
- **Novelty.** 여덟 단계의 동작을 한 번에 계획한다. 손목 카메라로 경로를 조금씩 보정하고, 실패하면 중첩된 상태 기계인 statechart가 복구 동작을 고른다.
- **검증.** 요청 111건에서 전체 경로를 계획한 시간은 중앙값 0.4초였고 단계별로 계획하면 1.7초가 걸렸다. 실물 mobile manipulator의 처리량은 시간당 240회였다. [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6)
- **한계.** 저자들이 21가지 목표를 사전에 정했다. 더 높은 선반에서는 공통 planner를 수정해야 했고, 하위 과제 19개로 구성한 식탁 차리기는 simulation에서 실행했다. [§§V.C–D](https://arxiv.org/pdf/2612.26639v1#page=8)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 상자를 밀었는데 받침이 왜 따라 들어갔을까?

선반에 상품을 채우는 로봇이 한 손으로 상자를 진열대 안쪽으로 밀었다. Simulation에서는 잘 들어갔다. 실물에서는 상자 밑의 종이 받침이 상자와 함께 안쪽으로 굴러 들어가 배치에 실패했다. 처음에 상자가 어디 있는지 정확히 알더라도 한 가지 문제가 남는다. 손으로 밀기 시작하면 상자 외에 무엇이 함께 움직일까? [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

처음 만든 digital twin에서는 종이 받침을 고정해 두었다. 저자들은 실물 기록 한 건에 맞춰 선반에서 받침이 굴러갈 때의 저항을 조정했다. 이제 simulation에서도 받침이 움직여 한 손으로 밀면 실패했다. 사람이 두 손으로 상품을 채우는 사진 네 장을 본 coding agent는 받침을 지지하고, 상자를 밀고, 손을 빼고, 지지를 푸는 네 상태를 추가했다. [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

Twin에서 두 번 반복하고 사람이 두 번 교정하는 동안 5만 5천 token을 썼고 코드 50줄이 바뀌었다. Planner는 그대로였다. 저자들이 보고한 의도치 않은 접촉은 115건에서 0건으로, 배치 위치 오차는 32.2 mm에서 14.5 mm로 줄었다. 같은 프로그램으로 다른 세 줄에도 상품을 채웠다. 논문은 접촉 건수를 시행별로 나눠 보고하지 않아 이 숫자에서 선반 한 줄당 실패율을 구할 수는 없다. [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

### Coding agent가 고칠 수 있는 단위

*Statechart*는 한 상태 안에 또 다른 상태 기계를 넣을 수 있다. 앞서 본 배치 상태 안에는 받치기나 밀기처럼 작은 프로그램인 *atomic skill*이 순서대로 들어간다. 각 node는 입력, 진입 전에 성립해야 할 조건, 동작 내내 유지할 조건, 완료 기준, 다음 전이를 일으킬 수 있는 결과를 명시한다. 이 약속을 지키면 한 node 안의 세부 동작을 바꿔도 다른 단계와 연결하는 방식은 유지할 수 있다. [§II](https://arxiv.org/pdf/2612.26639v1#page=2)

개발 중에는 마찰과 calibration 오차, 지연 등을 바꿔 가며 미리 정한 목표 각각에 대해 프로그램을 twin에서 실행한다. Checker는 충돌 여부, 물체를 단단히 잡았는지, 배치가 정확한지, 관절 한계를 지켰는지, 동작이 매끄러운지를 평가한다. Agent는 그 결과를 읽고 코드를 수정한다. 사람이 검사 기준을 추가할 수 있고 최종 결과도 승인한다. 실물 로봇은 이후 언어 모델을 호출하지 않고 그 프로그램을 실행한다. [RESET이 로봇의 성공 시연으로 복원한 환경을 점검하는 과정](/paper/p/2611.31894/)과 비교해 볼 만하다. 이 선반에서는 먼저 실패 기록으로 물리 모델을 보정한 다음 사람이 새 동작의 단서를 제공했다. [§III](https://arxiv.org/pdf/2612.26639v1#page=3) · [§IV.C](https://arxiv.org/pdf/2612.26639v1#page=5) · [관련 연구](https://arxiv.org/pdf/2612.26639v1#page=8)

Twin은 물체마다 렌더링과 경로 계획, 물리적 접촉에 사용할 형상을 따로 둔다. 흡착을 확인할 때 저자들은 실물에서 기록한 관절 동작을 재생했다. 상자가 붙어 있을지는 펌프의 유량, 흡착컵 가장자리의 공기 누출, 상자 표면을 통과하는 공기를 모델링한 결과로 결정했다. 한 번의 재생에서 실측 압력과 simulation 압력의 차이는 중앙값 1.2 kPa였다. 손목 카메라의 depth 영상에서 들어 올린 물체가 얼마나 기우는지 측정해 흡착컵의 굽힘 강성도 맞췄다. 팔이 명령한 경로를 정확히 따라가도 물체가 움직일 수 있는 이유를 이렇게 따져 볼 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.26639v1#page=3)

### 7번 lane에서 3번 바구니까지

이번에는 상자가 반대 방향으로 움직인다. 처리 속도를 잰 주 실험에서는 선반의 한 줄인 **lane에서 상자를 꺼내** 바구니에 넣는다. 프로그램을 호출할 때는 출발 lane과 목적지 바구니를 지정한다. 로봇이 도달할 수 있는 범위를 표시한 지도, inverse kinematics 해법, 충돌 검사에 쓸 형상과 동작 한계는 미리 준비한다. 구체적인 trajectory는 요청이 들어올 때 계산한다. [Algorithm 1과 Eq. 1](https://arxiv.org/pdf/2612.26639v1#page=4)

1. **두 입구의 위치와 형상을 읽는다.** 가중치를 고정한 tracker가 카메라 영상과 물체 표면을 표현한 token을 입력받는다. 물체 추적 결과와 로봇 자신의 위치 추정치를 합쳐 현재 상태를 얻는다. Skill은 출발지와 목적지 각각에서 입구의 좌표계, 바닥 경사, 턱 높이, 바깥 모서리와 천장 위치를 읽는다. 상자에 처음 닿을 때와 내려놓을 때의 도구 pose를 쌍으로 묶고 비용 순으로 검토한다.
2. **후보 하나에 대해 경로를 만든다.** 7번 lane 입구 앞까지 팔을 뻗고 아래로 기울여 들어간 뒤 흡착컵이 밀착됐다는 신호를 기다린다. 턱을 넘을 만큼 상자를 들어 꺼내고 원호를 따라 3번 바구니 쪽으로 옮긴다. 허용된 각도 범위에서 입구에 걸리지 않는 가장 완만한 경사로 진입한다. 상자를 놓고 분리됐는지 확인한 뒤 들어온 방향을 따라 물러난다.
3. **여덟 단계 모두 실행할 수 있는지 확인한다.** Base 위치와 자세를 정하고 전체 경로에서 팔을 일관되게 구부릴 수 있는 inverse kinematics 해의 가지 하나를 고른다. 로봇 몸체 전체가 주변 물체와 충분히 떨어져 있는지 확인한 뒤 허용 범위 안에서 속도를 정한다. 실패하면 다음 pose 쌍을 검토한다. 모두 실패하면 어느 조건을 만족하지 못했는지 반환한다. 성공하면 시간에 따른 관절 trajectory가 나오고, 각 상태는 그중 자기 구간을 실행한다. [§IV.A](https://arxiv.org/pdf/2612.26639v1#page=5)

7번 lane 사례에서는 상자를 68 mm 들어 올리고 전체 이동에 16.3초가 걸린다. 6번 lane에서 2번 바구니로 옮기도록 요청을 바꾸면 62 mm와 17.8초가 된다. 두 경우 모두 진입 각도는 27°다. 들어 올리는 동작은 전체 경로의 일부여서, 조금 덜 들어 올린 두 번째 사례에서 전체 시간은 오히려 길었다. 프로그램은 경유점인 waypoint를 물체와 입구 기준으로 표현한다. 선반과 바구니를 통째로 평행 이동하면 후보 waypoint도 똑같이 이동한다. 로봇이 거기까지 닿는지, 가는 길에 걸리는 곳은 없는지는 여전히 검사해야 한다. [Fig. 5](https://arxiv.org/pdf/2612.26639v1#page=5) · [Eq. 1](https://arxiv.org/pdf/2612.26639v1#page=4)

{% assign shelf = page.figures[1] %}
{% include paper-figure.html figure=shelf lang="ko" %}

### 팔을 움직이면서 어디까지 고칠 수 있을까?

손목이 가까워지면 영상에서 같은 수의 pixel이 어긋나도 상자 위에서 벗어나는 거리는 짧아진다. 손목 카메라가 가까이에서 물체를 보기 시작하면 inner loop는 0.1초마다 남은 waypoint를 갱신한다. 선택한 grasp와 base 자세, 팔의 inverse kinematics 해의 가지는 유지한다. 새 구간은 현재 명령한 위치·속도·가속도에서 시작한다. 매끄럽게 연결할 수 없으면 skill이 전체 경로를 다시 계획한다. [§IV.B](https://arxiv.org/pdf/2612.26639v1#page=5)

옮기던 상자를 떨어뜨리면 이제 할 수 있는 행동 자체가 달라진다. Outer loop의 vision monitor는 카메라 영상과 실행 이력을 함께 보며 어떤 일이 일어났는지 알린다. 다음 행동은 statechart가 고른다. 물체를 잡고 있어야 배치 상태에 들어갈 수 있다. 잡고 있는지 불분명하면 추가 관측을 기다린다. 떨어뜨린 사실이 확인되면 바닥에서 다시 집어 작업을 이어 가는 분기로 들어갈 수 있다. 이 분기를 개발할 때는 한 문장의 지시와 twin에서의 반복 두 번, 코드 44줄의 변경이 필요했다. [§II](https://arxiv.org/pdf/2612.26639v1#page=2) · [§IV.B](https://arxiv.org/pdf/2612.26639v1#page=5) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

## 작동 조건과 실험 결과

### 가까이서 다시 보면 얼마나 달라질까?

영상 오차가 화면 너비의 10%일 때 도구가 목표에서 40 mm 이내에 도달할 확률을 기하 모델은 open loop에서 24%, closed loop에서 75%로 예측했다. 두 조건의 영상 오차 비율과 허용 거리는 같다. 전자는 0.63 m 거리에서 얻은 첫 추정치를 계속 쓴다. 후자는 카메라가 0.17 m까지 다가가는 동안 손목 영상으로 0.1초마다 pose를 갱신한다. 51%p 차이에는 거리가 가까워지는 효과와 새 관측을 반영하는 효과가 함께 들어 있다. 이 모델에서 실물 grasp가 몇 번 성공했는지는 알 수 없다. [Fig. 6a](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7)

{% assign error_plot = page.figures[2] %}
{% include paper-figure.html figure=error_plot lang="ko" %}

| 저자들의 선반 실험 | 바꾼 조건 | 측정한 결과 |
| --- | --- | --- |
| 실물 머리·손목 카메라 기록 · [Fig. 6b](https://arxiv.org/pdf/2612.26639v1#page=6) | 카메라와 상자 사이 거리 | 가까이 갈수록 pose 오차가 작아진다. 머리 카메라에서 시선 방향 오차는 거리의 약 3.4%다. |
| 기하 모델 · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | 영상 오차 5%, 10%, 20%에 허용 거리 40 mm 고정 | 첫 추정치만 쓰면 각각 46%, 24%, 12%, 갱신하면 98%, 75%, 43%로 예측했다. |
| Digital twin · 접근 30회 · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | 초기 오차 30 mm에서 보정을 끄거나 켠다 | 최종 오차는 open loop에서 30 mm로 유지됐고 보정하면 1.7 mm 이내였다. |
| 실물 mobile manipulator · 접근 한 번 · [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7) | 손목 영상 feedback 사용 | 한 번 집으러 가는 동안 85회 보정했다. 같은 조건에서 보정을 끈 실물 대조 시행은 보고하지 않았다. |

초기 오차 30 mm는 이미 기하 모델의 허용 거리 40 mm 안에 들어온다. Twin에 그 기준을 적용해 성공 여부만 세면 최종 위치가 얼마나 정확해졌는지 놓치게 된다. 접근 30회는 도구가 목표에서 얼마나 떨어져 멈추는지 보여준다. 실물 한 번의 사례에서는 팔이 움직이는 중에 여러 번 보정할 수 있음을 확인했다. 실물 grasp 성공률이 얼마나 높아지는지는 별도로 비교해야 한다.

### 계획 시간과 시간당 처리량은 어떻게 이어질까?

선반에서 전체 경로를 한 번에 계획한 시간은 **요청 111건에서 중앙값 0.4초**였다. 단계마다 따로 계획하면 1.7초가 걸렸다. 실물에서 상자 하나를 옮긴 뒤 다음 작업을 위해 관측하고 계획하는 시간은 1초 미만이었다. 저자들이 보고한 연속 작업 속도는 한 번에 약 15초, **시간당 240회**다. Lane과 바구니 조합 21개는 서로 다른 목표의 수다. 장시간 작업의 신뢰도를 추정할 전체 시도 횟수와 관찰 기간은 공개되지 않았다. [Fig. 1b](https://arxiv.org/pdf/2612.26639v1#page=1) · [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6)

로봇은 이미 계획한 trajectory를 자체적으로 재생하므로 다음 손목 영상이 들어오기 전까지도 팔이 계속 움직인다. Statechart 한 단계를 해석하는 데 걸리는 시간은 중앙값 0.16 ms다. Policy host는 20 ms마다 동작한다. 네트워크 지연은 14 ms이고 최대 38 ms였다. 로봇의 수신기는 전달받은 계획을 2 ms 주기로 재생한다. 제어 보드는 1.4 ms에 신호를 다듬는 시간이 더 든다. 실물 사례에서 팔은 흡착컵이 밀착될 때 0.6초 동안 멈추고 상자를 놓을 때 다시 멈췄다. 자유롭게 움직이는 구간에서 자기 속도 한계에 가장 가까운 관절은 한계의 99.5%에 이르는 속도 명령을 받았다. [§II](https://arxiv.org/pdf/2612.26639v1#page=2) · [Fig. 4](https://arxiv.org/pdf/2612.26639v1#page=4) · [§V.A](https://arxiv.org/pdf/2612.26639v1#page=6) · [Fig. 10](https://arxiv.org/pdf/2612.26639v1#page=7)

한 자율 실행에서는 요청을 받고 상자를 놓기까지 **88초**가 걸렸다. 처음에 base가 너무 멀었고, 운반 경로가 막혔고, 계획이 더는 유효하지 않은 상황도 생겼다. 로봇은 각각 base 위치를 바꾸고, 지나온 경로를 따라 물러나고, 다시 계획한 끝에 상자를 놓았다. 최종 배치 성공만 집계하면 세 번의 복구에 든 시간을 놓치게 된다. [§V.B](https://arxiv.org/pdf/2612.26639v1#page=7)

### 새 skill을 추가하는 비용은 얼마일까?

좁은 바구니 안으로 비스듬히 팔을 넣는 동작을 twin에서 개발하도록 coding agent에 조건당 다섯 세션을 주었다. 세션당 예산은 150만 token이었다. 안내가 없으면 성공한 세션이 없었다. 설명 일곱 문장을 주면 다섯 번 중 두 번, 같은 설명에 손 사진 세 장을 더하면 다섯 번 모두 성공했다. 처음 성공하기까지 들어간 비용은 약 75만 token과 코드 650줄 변경에서 4만 token과 70줄 변경으로 줄었다. 여기서 성공 한 건은 해법을 찾은 코딩 세션 하나다. 그 프로그램을 실물에서 반복하면 얼마나 자주 성공할지는 따로 확인해야 한다. [Fig. 8](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=7)

{% assign guidance = page.figures[3] %}
{% include paper-figure.html figure=guidance lang="ko" %}

저자들은 simulation에서 장비도 바꿔 보았다. 익숙한 선반을 18개 복제해 배치했을 때는 설정값 세 개를 바꿨고, 검사한 여덟 선반 모두에서 상자를 옮겼다. 높이가 더 높고 lane이 더 긴 새 선반에서는 skill을 그대로 두고 공통 planner에 33줄을 추가하고 9줄을 지웠다. 반복 네 번에 74만 3천 token을 썼고 10개 시나리오 중 8개에서 성공했다. 흡착컵을 parallel-jaw gripper로 바꿀 때는 설정 한 줄을 수정해 hold 상태의 하위 동작을 교체했다. 이 버전은 twin에서 21개 목표를 모두 실행했다. [Fig. 9](https://arxiv.org/pdf/2612.26639v1#page=7) · [§V.C](https://arxiv.org/pdf/2612.26639v1#page=8)

주방 twin에서 식기세척기 손잡이를 당기자 문이 43°에서 멈췄다. 사람의 설명을 받은 agent는 손잡이를 놓은 다음에 팔을 빼고 문을 아래로 누를 수 있도록 상태 네 개를 추가했다. 식기세척기를 비우고 두 사람의 식탁을 차리는 전체 작업은 하위 과제 19개에 atomic skill 35개를 재사용했다. 미끄러져 떨어진 포크를 다시 챙기고, 사람에게 길을 양보하고, 나이프 집기를 재시도하느라 걸린 30초를 포함해 9.7분이 걸렸다. [Fig. 7](https://arxiv.org/pdf/2612.26639v1#page=6) · [§V.D](https://arxiv.org/pdf/2612.26639v1#page=8)

## 추가 분석

반복 작업에 가져올 만한 설계는 새 관측이 목표 위치를 바꿀 때와 다음 행동의 전제 자체를 무너뜨릴 때를 구분하는 것이다. 저자들이 상태 추정의 한계로 꼽은 정밀 조작과 다양한 변형 물체에서는 두 판단 모두 불확실해진다. [§VII](https://arxiv.org/pdf/2612.26639v1#page=8)

**확인 제안.** 실물 선반에서 초기 pose 오차와 복구 분기를 동일하게 두고 같은 요청에 첫 추정치만 쓰는 조건과 손목 영상으로 갱신하는 조건을 번갈아 적용해 볼 수 있다. 첫 시도에서 흡착이 된 횟수, 최종 배치 횟수, 재시도까지 포함한 시간을 함께 재면 더 정확한 정렬이 처리량 증가로 이어지는지 알 수 있다.

### 관련 논문

- [ARP가 시각 제어와 과제 계획의 주기를 분리하는 방식](/paper/p/2611.05155/)
- [FlashRUA가 동작을 미리 쌓고 로봇에서 실행을 감시하는 방식](/paper/p/2612.13580/)
