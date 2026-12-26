---
layout: paper-brief
nav_exclude: true
section: paper
title: "GroundedRUA: Local Physical Grounding for Long-Horizon Robot-Use Agents"
description: "GroundedRUA adds reach previews, stall diagnosis and controller guards to a frozen model in simulated BEHAVIOR-1K. Which part lifted a 20-task ablation from 6 to 15?"
paper_id: arxiv:2612.41331
permalink: /paper/p/2612.41331/
comment_id: paper-2612.41331
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Yuanshuai Li", "Yuping Yan", "Yunqi Zhao", "Jiaqi Cheng", "Bingxun Guo", "Yaochu Jin"]
affiliations: ["Westlake University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41331v1
aliases: ["GroundedRUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41331v1
summary: "GroundedRUA lets a frozen model check whether an arm pose is reachable before moving, tells it why a motion stopped short, and keeps grasps and the base steady while one fault is repaired. With one model it completed 212 of 300 simulated BEHAVIOR-1K episodes, and in a 20-task ablation the full interface finished 15 tasks against 6 for a camera-and-status interface."
summary_ko: "GroundedRUA는 고정된 모델이 움직이기 전에 팔이 목표 자세에 닿는지 확인하게 하고, 동작이 목표에 못 미치면 원인을 알려 주며, 한 가지 실패를 고치는 동안 쥐고 있던 물체와 베이스를 controller가 지키게 한다. 모델 하나로 simulation의 BEHAVIOR-1K episode 300개 중 212개를 완료했고, 20과제 ablation에서는 전체 구성이 15개, 영상과 도달 여부만 주는 구성이 6개를 끝냈다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.system, contribution.empirical-analysis, artifact.controller, system.rua, agent.tool-use, agent.failure-recovery, agent.self-verification, agent.replanning, task.mobile-manipulation, scenario.long-horizon, trainstage.training-free, goal.robustness, goal.success-improvement]
featured_tags: [system.rua, agent.failure-recovery, topic.failure-detection, task.mobile-manipulation, probe.controlled-ablation]
conditions:
  - label: "BEHAVIOR-1K · simulated Galaxea R1 Pro · GroundedRUA, GPT-6.2-Sol Medium · 100 tasks on instance 301 · 63.0% SR, mean Q 0.731"
    source: "§§2.1–2.4 and 3.1–3.2, Table 1, Fig. 3, Appendix A.1, Tables S1–S2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, role.controller, topic.3d-perception, evalenv.simulation, bench.behavior-1k, embodiment.mobile-manipulator, armcount.bimanual, eef.parallel-gripper, modality.language, cameraview.multi-view, frame.robot-base-frame, action.cartesian-pose, action.joint-position, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.head-camera, modality.rgb-d, origin.simulated, use.policy-input, use.planner-input, use.controller-feedback, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb-d, origin.simulated, use.policy-input, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "BEHAVIOR-1K · GroundedRUA, GPT-6.2-Sol Max · 300 episodes on instances 301, 306 and 308 · 70.7% SR, 78.0% Pass@2"
    source: "§3.2, Table 1, Fig. 3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.behavior-1k, embodiment.mobile-manipulator, armcount.bimanual, eef.parallel-gripper, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "BEHAVIOR-1K · MobileRUA (GPT-6.2-Sol Medium) and RoboHarness V2 (GPT-6 Astra Medium) reported runs · instance 301 · 42.0% and 26.0% SR"
    source: "§3.2, Table 1, Fig. 3"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.behavior-1k, embodiment.mobile-manipulator, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "BEHAVIOR-1K · trained, routed and self-improving entries on their reported splits · HiPhys-RSI 48.2% SR, GPT-Ada 60.8% SR"
    source: "Table 1"
    tags: [methodrole.baseline, family.vla, family.wam, evalenv.simulation, bench.behavior-1k, metric.success-rate, metric.task-score]
  - label: "S20 ablation · Full GroundedRUA, GPT-6.2-Sol Max · 20 paired tasks, instance 301, seed 0 · 15/20, mean Q 0.860"
    source: "§3.3, Table 2, Figs. 4–5, Appendix A.2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.behavior-1k, embodiment.mobile-manipulator, armcount.bimanual, probe.controlled-ablation, ablation.compute-matched, statistics.paired-trials, statistics.significance-test, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
  - label: "S20 ablation · five reduced interfaces without guards, local 3D, motion options or feedback · 6/20 to 14/20"
    source: "§3.3, Table 2, Figs. 4–5, Appendix A.2"
    tags: [methodrole.ablation, evalenv.simulation, bench.behavior-1k, embodiment.mobile-manipulator, armcount.bimanual, probe.controlled-ablation, ablation.compute-matched, statistics.paired-trials, statistics.significance-test, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
  - label: "Trajectory audit · 300 GroundedRUA Max episodes · controller arrival versus object effect, regrasps within eight actions, stall causes, restored placements"
    source: "§3.4, Table 3, Figs. 4c and 5b, Appendix A.2"
    tags: [evalenv.simulation, protocol.offline-evaluation, probe.error-analysis, auditoutcome.failure-mode, datasource.simulation-data, dataunit.trajectory, task.grasping, task.regrasping, task.pick-and-place, metric.recovery-rate]
  - label: "Fixed-context decision probes · 1,780 continuations at 120 stall points and 58 grasp-warning points · diagnosis kept or withheld"
    source: "§3.4"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, probe.counterfactual-test, statistics.significance-test]
  - label: "Galaxea R1 Lite · real robot, GPT-6.3-Astra · traces of flower insertion, garment loading, cloth lifting and a 63 min 38 s household run · no success rate"
    source: "§3.5, Fig. 7, Appendix B, Figs. S1–S8"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, transfer.cross-embodiment-transfer, exposure.zero-shot, protocol.qualitative-demo, scenario.multi-stage, object.deformable-object, object.articulated-object, task.insertion, task.pick-and-place, task.regrasping, frame.robot-base-frame, execution.closed-loop, metric.pose-error]
    sensors:
      - [cameraview.head-camera, modality.rgb-d, origin.measured, use.policy-input, use.planner-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb-d, origin.measured, use.policy-input, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, use.controller-feedback, stage.inference-only]
figures:
  - image: /paper/p/2612.41331/images/figure-1.png
    alt:
      en: "Left, a pose marked reached with no lift. Center, a floor plan with two robot routes and three numbered inset events. Right, bar charts of benchmark and ablation results."
      ko: "왼쪽은 자세에 도달했지만 물체가 들리지 않은 예, 가운데는 평면도 위 로봇의 두 이동 경로와 번호가 붙은 세 장면, 오른쪽은 benchmark와 ablation 결과 막대그래프."
    caption:
      en: "Follow the solid blue route in the center panel. It is the plate trip. The three numbered insets are its interruptions, each shown with the action the agent took next."
      ko: "가운데 평면도의 파란 실선이 접시를 나르는 두 번째 이동이다. 번호가 붙은 세 장면이 이 길에서 생긴 중단이고, 장면마다 에이전트가 이어서 고른 행동이 표시돼 있다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.41331v1#page=2
  - image: /paper/p/2612.41331/images/figure-2.png
    alt:
      en: "A frozen VLM exchanges queries, commands and feedback with an execution layer. Three panels show checks before acting, guards during motion and diagnosis after acting."
      ko: "고정된 VLM이 실행 계층과 query, 명령, feedback을 주고받는 구조. 아래 세 칸은 동작 전 확인, 동작 중 보호 장치, 동작 후 진단을 보여준다."
    caption:
      en: "Read panels (a) to (c) as before, during and after one command. The bottom bar shows one robot model serving both the preview, from the current state, and the diagnosis, from the state saved before the motion."
      ko: "(a)–(c)를 명령 하나의 실행 전, 실행 중, 실행 후로 읽는다. 맨 아래 띠는 같은 로봇 모델이 현재 상태에서의 미리보기와, 동작 전에 저장한 상태에서의 사후 진단에 함께 쓰인다는 뜻이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.41331v1#page=4
  - image: /paper/p/2612.41331/images/figure-6.png
    alt:
      en: "Three simulated recoveries. A left hand regrasps fallen pliers while the right hand holds a toolbox lid. A robot regrasps one of two boards. A robot tips over in a doorway in one run, then stops and backs up in another."
      ko: "Simulation의 복구 장면 세 가지. 오른손이 공구상자 뚜껑을 잡은 채 왼손이 떨어진 펜치를 다시 잡는 장면, 판자 두 장 중 한 장을 다시 잡는 장면, 문을 지나다 넘어지는 실행과 멈춘 뒤 후진하는 실행."
    caption:
      en: "In rows (a) and (b), watch the hand that is not being corrected. It keeps the lid open or the second board raised. Row (c) compares the same doorway with progress continuity disabled and with the full layer."
      ko: "(a)와 (b)에서는 복구에 쓰이지 않는 쪽 손을 본다. 그 손은 뚜껑을 계속 열어 두고, 두 번째 판자를 든 채로 있다. (c)는 같은 문 앞에서 progress continuity를 끈 실행과 전체 구성의 실행을 비교한다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.41331v1#page=10
  - image: /paper/p/2612.41331/images/figure-4.png
    alt:
      en: "Bar charts of completion and mean progress for four interfaces, their counts of stalled arm motions and blocked drives, and regrasp rates for three lift outcomes."
      ko: "네 가지 구성의 완료율과 평균 Q, 멈춘 팔 동작 수와 막힌 주행 수, 들어 올리기 결과 세 가지에 따른 regrasp 비율을 나타낸 막대그래프."
    caption:
      en: "In (b), compare which bars shrink. Arm stalls fall only in the two interfaces with 3D tools and feedback. Blocked drives vanish only in the two with guards, which the axis labels abbreviate as Cont. Panel (c) counts all 300 benchmark episodes."
      ko: "(b)에서 어느 막대가 줄어드는지 본다. 멈춘 팔 동작은 3D 도구와 feedback이 있는 두 구성에서만 줄고, 막힌 주행은 보호 장치가 있는 두 구성에서만 0이 된다. 축 이름의 Cont.는 보호 장치를 묶어 부르는 progress continuity를 줄인 말이다. (c)는 benchmark episode 300개 전체를 집계한 값이다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.41331v1#page=8
  - image: /paper/p/2612.41331/images/figure-7.png
    alt:
      en: "Camera views from a real two-arm robot inserting a flower into a vase, loading a garment into a washer drum and lifting a blue cloth with both hands."
      ko: "실제 양팔 로봇이 꽃을 꽃병에 꽂고, 세탁기 드럼에 옷을 넣고, 파란 천을 두 손으로 들어 올리는 동안의 카메라 영상."
    caption:
      en: "Row (c) is the hardware version of a reached motion without its effect. In the third column both arms report errors near 1.5 mm, yet the circled left fingers are empty."
      ko: "(c)는 자세에는 도달했지만 효과가 없었던 경우를 실제 로봇에서 보여준다. 세 번째 열에서 두 팔의 위치 오차는 약 1.5 mm인데 노란 원 안의 왼쪽 손가락에는 천이 없다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.41331v1#page=11
---

## At a Glance

- **Problem.** A robot controller reports that a hand reached its target. It does not report whether the plate came up with the hand, or whether repairing one grasp disturbed the other.
- **Contribution.** GroundedRUA places an execution layer between a frozen vision-language model and a wheeled two-arm robot. The layer uses only onboard cameras and joint state. It needs no map and no training.
- **Novelty.** One kinematic model of the robot answers two questions. Can the arm reach this pose from here? Why did the last motion stop short? Controller guards keep the other hand, the held object and the base steady during a repair.
- **Evidence.** With GPT-6.2-Sol it completed 212 of 300 simulated BEHAVIOR-1K episodes. On 20 tasks with the same model, the full layer finished 15 and a camera-and-status interface finished 6.
- **Limitation.** The 20-task comparison ran each interface once. Removing only the kinematic feedback cost one of those tasks. The two physical robots appear as execution traces with no success rate.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Two plates, three interruptions

Task T85 in BEHAVIOR-1K asks a robot to put the dirty bowls and plates in the sink. The robot is a simulated Galaxea R1 Pro. Its base can drive in any direction, its torso has four joints, and each of its two seven-joint arms ends in a parallel gripper. A frozen GPT-6.2-Sol model receives RGB images from the head and both wrists, together with joint angles, gripper openings and base velocity. Every position it reads or commands is in the frame of the robot base at that moment, in metres, with x forward, y left and z up. The model gets no map, no global pose and no object coordinates from the simulator. The first trip, for the bowls, covers 41.3 m and includes a search. The second, for the plates, follows a 16.0 m route with one plate in each gripper. That trip is interrupted three times. [Fig. 1, p. 2](https://arxiv.org/pdf/2612.41331v1#page=2) · [§2.1, p. 3](https://arxiv.org/pdf/2612.41331v1#page=3) · [§3.1, p. 6](https://arxiv.org/pdf/2612.41331v1#page=6) · [Appendix A.1, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15)

At the first interruption, both arms report that they reached their lift targets. Only the left plate rose. An arrival flag describes where the hand is. It says nothing about whether the object came along. The agent regrasps the right plate alone. While the right arm works, the controller holds the left hand at the pose it had before the motion started, so the plate already lifted stays in its gripper. The figure does not say which signal exposed the missed lift. The layer provides one automatic route. After any action other than a grasp or release, it checks each gripper that was commanded to stay closed. If the measured opening has dropped from held open to fully shut, the fingers have closed on nothing. The layer then tells the model to inspect that wrist camera and leaves the repair to the model. Figure 2 shows such a message, with the opening going from 0.23 to 0.00. [Fig. 1, p. 2](https://arxiv.org/pdf/2612.41331v1#page=2) · [§§2.2–2.3, Eqs. 3–4, p. 5](https://arxiv.org/pdf/2612.41331v1#page=5)

At the second interruption, the agent orders a diagonal drive and the base is blocked. Two guards watch every drive. One brakes when the base stops making progress. The other estimates the floor plane from the depth image of the head camera and stops the drive before the robot can tip. During any base or torso motion the controller also keeps each gripper at its last commanded opening. The controller halts the base on its own, both plates stay in the grippers, and the next command from the agent is a straight drive. [Fig. 1, p. 2](https://arxiv.org/pdf/2612.41331v1#page=2) · [§2.3, p. 5](https://arxiv.org/pdf/2612.41331v1#page=5)

At the sink, the right arm stops 11.4 cm short of its target. The controller status for this is the same word, incomplete, whatever the cause, and each cause needs a different fix. Before executing any command the layer saves the robot state. When an arm motion stops short, it solves inverse kinematics (IK) again from that saved state, without moving the robot. If no arm configuration reaches the target with the torso where it was, the target was out of reach. A second solve over torso and arm together then proposes torso joint targets or says that the base must move. If the target was reachable and the controller hit a joint limit on the straight path, or stopped because the other arm halted, the advice is an intermediate waypoint or a single-arm move. If the target was reachable and no limit fired, the likely cause is contact with the scene, and the advice is to retract or reroute. The layer has no collision map and no torque sensing. It infers contact from the absence of a kinematic explanation. Across 6,553 incomplete single-arm moves in the benchmark runs, it assigned 42.9% to the first cause, 23.1% to the second and 33.9% to the third. [§2.2, p. 4](https://arxiv.org/pdf/2612.41331v1#page=4) · [§3.4, p. 9](https://arxiv.org/pdf/2612.41331v1#page=9)

In T85 the solve confirms that the sink target is reachable, which rules out the first cause. The caption does not say which of the other two was reported. Both plates are still held, and the agent adjusts its reach and places them without regrasping. Figure 2 shows the contact branch in another task. A hand reaching into a refrigerator stops 18.2 cm short of a reachable target. The controller flags possible contact, the model chooses a higher approach, and the cabbage is lifted. [Fig. 1, p. 2](https://arxiv.org/pdf/2612.41331v1#page=2) · [Fig. 2, p. 4](https://arxiv.org/pdf/2612.41331v1#page=4)

{% assign loop = page.figures[1] %}{% include paper-figure.html figure=loop lang="en" %}

### What the model can ask before it moves

The solver that explains a stop is also available before the motion. Read-only tools run without advancing the simulation. `capture_scene` freezes aligned RGB, depth and camera calibration into a snapshot, and `locate` and `measure` turn pixels or a segmentation mask from it into 3D coordinates and object extents in the base frame. Calling `move` with `dry_run=true` solves IK from the current joints, first with the torso fixed and, if that fails, over torso and arm together. It returns whether the pose is reachable, the pose residual, the joints near their limits and a candidate torso posture. Figure 2 labels one preview with 200.6 mm for the fixed torso and 3.3 mm after a torso shift. A `drive` can be previewed the same way and returns the predicted final base pose. A preview models only the kinematic chain of the robot, so obstacles are left for the model to judge from the images. The checks are switched on at startup only if forward kinematics on the robot description file (URDF) matches the measured hand poses within 5 mm and 0.02 rad. Nothing in the layer is trained. [§2.2, p. 4](https://arxiv.org/pdf/2612.41331v1#page=4) · [Appendix A.1, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15) · [Tables S1–S2, p. 16](https://arxiv.org/pdf/2612.41331v1#page=16)

### What runs on every command

A real command is one of a few primitives. `move` sends one or both hands to an absolute target given as x, y, z, roll, pitch and yaw, and `arc` sweeps a grasped handle along a circular arc. `grasp` and `release` close and open the grippers, `drive` displaces the base, `set_trunk` moves the torso joints and `hold` waits in place. Around each one the controller applies five guards and two diagnostics that the model never has to request. The paper groups the five guards under the name progress continuity. [Tables S1–S2, p. 16](https://arxiv.org/pdf/2612.41331v1#page=16) · [§2.3, p. 5](https://arxiv.org/pdf/2612.41331v1#page=5)

| When | What the controller does on its own | Added to the report |
| --- | --- | --- |
| One arm moves | Holds the other hand at its pre-motion pose | None described |
| The base or torso moves | Keeps each gripper at its last commanded opening | None described |
| The base drives | Brakes when base progress stays below 50% of speed for five ticks | Stop reason |
| The base drives | Stops when floor tilt estimated from head depth exceeds 8.0°, or 5.0° above the starting tilt if the drive began tilted | Stop reason |
| A gripper releases | Retreats 80 mm in a straight line, unless that would lower the hand or the opening is incomplete | None described |
| An arm move stops short | Solves IK again from the saved pre-motion state | Reach limit, joint or paired-arm stop, or likely contact |
| Any action other than grasp or release ends | Flags a gripper commanded at or below 0.03 whose measured opening fell from above 0.05 to 0.03 or less (0 closed, 1 open) | Cue to check the wrist camera |

One turn then runs as follows. The model reads the latest images, the state and the receipt, which is the controller report with an arrival flag, a pose residual and a stop reason. It may issue any number of read-only queries, and then it sends one command. The controller saves the pre-motion state, executes under the guards and returns the new state, the receipt and any diagnosis or cue. The reply carries RGB only, and depth enters when the model asks for a snapshot. A `move` runs for at most 120 control steps and ends early when progress stalls for at least four, which hands a blocked arm back to the model. Task memory lives only in the context of the model. Geometry is recomputed in the base frame of the moment whenever it is needed, and no map is stored. The episode ends when the model calls `finish` or the step budget runs out, and the benchmark then checks its goal conditions. [Algorithm 1, p. 5](https://arxiv.org/pdf/2612.41331v1#page=5) · [§2.4, pp. 5–6](https://arxiv.org/pdf/2612.41331v1#page=5) · [Appendix A.1, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15) · [Table S2, p. 16](https://arxiv.org/pdf/2612.41331v1#page=16)

Figure 6 shows the guards in three other tasks. In T19 the pliers slip while the right hand holds a toolbox lid open. The left hand regrasps them and the lid stays open. In T15 the left hand misses a board while the right hand already holds another. A look through the left wrist camera confirms the miss, and only the left arm retries. T65 compares two runs. With progress continuity disabled, a blocked drive through a doorway tips the robot to 92.6 degrees. With the full layer, the drive halts at an estimated tilt of 8.22 degrees, the robot backs up 19 cm and then delivers the bag to the sofa. [Fig. 6, p. 10](https://arxiv.org/pdf/2612.41331v1#page=10) · [§3.4, p. 9](https://arxiv.org/pdf/2612.41331v1#page=9)

{% assign recoveries = page.figures[2] %}{% include paper-figure.html figure=recoveries lang="en" %}

## Evidence

### 100 tasks, and which rows can be compared

The main test gives all 100 BEHAVIOR-1K household tasks to the same agent with no demonstrations, seed 0 and the step budgets set by the benchmark. Success rate (SR) counts an episode only when every goal condition holds at the end, and Q is the official progress score between 0 and 1. The Medium reasoning setting ran once per task on public instance 301. The Max setting ran on instances 301, 306 and 308, for 300 episodes. [§3.1, p. 6](https://arxiv.org/pdf/2612.41331v1#page=6)

| BEHAVIOR-1K · 100 tasks | Model or approach | Episodes | SR | Mean Q |
| --- | --- | --- | ---: | ---: |
| RoboHarness V2 | GPT-6 Astra, Medium | Instance 301 | 26.0% | 0.457 |
| MobileRUA | GPT-6.2-Sol, Medium | Instance 301 | 42.0% | 0.549 |
| GroundedRUA | GPT-6.2-Sol, Medium | Instance 301, 100 episodes | 63.0% | 0.731 |
| GroundedRUA | GPT-6.2-Sol, Max | Three instances, 300 episodes | 70.7% | 0.809 |
| GroundedRUA, Pass@2 | GPT-6.2-Sol, Max | Same 300, one retry after each failure | 78.0% | 0.872 |
| HiPhys-RSI | Physical self-improvement | Its reported split | 48.2% | 0.683 |
| GPT-Ada | Frontier model | Instances not specified | 60.8% | Not reported |

MobileRUA is the closest row. It used the same model at the same reasoning effort on the same instance. GroundedRUA finished 63 tasks to its 42, and mean Q is higher by 0.182. On the 20 tasks with the largest step budgets the counts are 12 and 6. [MobileRUA gives the model an online map, reach masks on the image and notes distilled from demonstrations](/paper/p/2612.14377/). GroundedRUA uses none of the three. The two numbers still come from two separate systems, each with its own tools and prompts, so the gap of 21.0 percentage points measures the whole package. For the trained and self-improving entries, the authors list what each team reported on its own split and state that the rows are not directly paired. HiPhys-RSI, for example, [refines a program for each task on ten initial configurations drawn from the training environments](/paper/p/2612.35965/). [Table 1, p. 7](https://arxiv.org/pdf/2612.41331v1#page=7) · [§3.2 and Fig. 3, pp. 6–7](https://arxiv.org/pdf/2612.41331v1#page=6)

At Max the agent completed 212 of 300 episodes, with SR of 72.0%, 69.0% and 71.0% on the three instances. Fifty-five tasks succeeded on all three instances, 16 on two, 15 on one and 14 on none. So 31 tasks (my calculation) succeeded on some instances and failed on others, a spread that one instance per task would hide. Pass@2 gives each failed episode one independent retry and counts either success. It reaches 234 of 300 episodes and 91 distinct tasks. Each retry is a fresh episode, so this is a two-attempt score. Task length did not erode completion. When the tasks are sorted into five groups of 20 by step budget, incomplete single-arm motions rise from 6.7 to 44.3 per episode, while single-attempt completion stays between 65.0% and 76.7%. [§3.2 and Fig. 3, pp. 6–7](https://arxiv.org/pdf/2612.41331v1#page=6)

### The 20-task ablation: which part moves completion?

The 100-task table cannot separate the interface from everything else. For that the authors fix the model at GPT-6.2-Sol Max and rerun 20 tasks, called S20, under six interfaces. The 20 are the first tasks in a shuffled pool of 50. The pool was chosen because baseline runs on those tasks showed reach limits, arm stalls and grasp-loss cues. Selection did not use success or Q, and one pilot task, T26, was placed first in the shuffle. Each interface ran every task once on instance 301 with seed 0. In the table below, local 3D stands for the snapshot tools that return 3D coordinates, feedback for the reach preview before a motion together with the stall diagnosis and grasp cue after it, and guards for the five controller rules of progress continuity. [§3.1, p. 6](https://arxiv.org/pdf/2612.41331v1#page=6) · [Appendix A.2, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15) · [Table 2, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8)

| Interface | Local 3D | Feedback | Guards | Completed | Mean Q | Stalled arm reaches | Blocked drives |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: |
| Minimal RGB, no guards | No | No | No | 6/20 | 0.595 | 2,275 | 70 |
| Minimal RGB | No | No | Yes | 12/20 | 0.738 | 2,367 | 0 |
| Minimal local 3D | Yes | No | Yes | 11/20 | 0.719 | 1,692 | 0 |
| Without guards | Yes | Yes | No | 10/20 | 0.743 | 789 | 27 |
| Without feedback | Yes | No | Yes | 14/20 | 0.834 | 919 | 0 |
| Full GroundedRUA | Yes | Yes | Yes | 15/20 | 0.860 | 687 | 0 |

Start with the two ends of the table. The full layer completed 15 tasks and the camera-and-status interface completed 6. That is 75.0% against 30.0%, a gap of 45.0 percentage points. Nine tasks succeeded only with the full layer and none only without it, which an exact paired test puts at p = 0.004. The two interfaces used almost the same amount of model inference, 10,145 against 10,253 requests and 2.14 billion against 2.18 billion tokens. The gain did not come from calling the model more often. [§3.3, p. 7](https://arxiv.org/pdf/2612.41331v1#page=7) · [Appendix A.2, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15)

The middle rows show where the gain came from. Adding four guards to the minimal interface doubled completions from 6 to 12 and took blocked drives from 70 to 0. Stalled arm reaches did not improve, at 2,367 with the guards against 2,275 without. Taking all five guards away from the full system cost five completions and brought back 27 blocked drives and three tilts of 45 degrees or more. The 3D tools and the feedback, which the paper together calls action-level grounding, behave the other way. With both of them and no guards, stalled reaches fell from 2,275 to 789, yet only 10 tasks were completed. [Table 2 and §3.3, pp. 7–8](https://arxiv.org/pdf/2612.41331v1#page=8)

The feedback moves completion far less than the guards do. Removing only the feedback cost one task of 20, while removing the guards from the full system cost five. The text adds a count from the wider 50-task pool, 32 of 49 against 29 of 49. Read in the order of the sentence, that is three more tasks with the feedback, but the paper does not label the two numbers or say why 49 tasks are counted. What the feedback clearly changes is waste. Without it, stalled reaches rise by 33.8% and the control steps spent in stalls rise by 41.7%. One more step in the table, from 11 to 14 completions, separates two rows with identical marks. By the descriptions in the text, the 14-task interface keeps execution options that the minimal local 3D interface lacks, and the paper does not say which options those are. [Table 2 and §3.3, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8)

Twenty tasks run once each set the resolution of all these numbers. A difference of one task, such as 15 against 14 or 12 against 11, is a single paired outcome. The pool was also chosen for tasks where reach limits and stalls occur, so the effect sizes describe that kind of task. [Table 2, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8) · [Appendix A.2, p. 15](https://arxiv.org/pdf/2612.41331v1#page=15)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="en" %}

### Does the agent follow the flag or the outcome?

The authors also audited all 300 Max episodes against the simulator record of object motion. Of the 212 solved episodes, 198 contained at least one incomplete single-arm motion, with a median of 11. Controller status and physical result disagreed in both directions. Among single-arm lifts reported as reached, 10.9% did not raise the object by 4 cm (231 of 2,128). Among those reported as incomplete, 60.7% did (359 of 591). Table 3 shows the same two-way mismatch for bimanual lifts, loaded transport and release. [§3.4 and Table 3, pp. 8–9](https://arxiv.org/pdf/2612.41331v1#page=9)

Right after a grasp, the agent tried a nearby regrasp within eight actions in 54 of 128 cases where the hand arrived and the object did not rise. It did so in 12 of 814 cases where the object rose, and in 1 of 82 where the arm stopped short and the object rose anyway. Retries follow the outcome. Because this is the behavior of the complete system, the counts do not show which input told the model about the outcome, the camera image or the automatic cue. [§3.4, p. 9](https://arxiv.org/pdf/2612.41331v1#page=9) · [Fig. 4c, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8)

A separate probe isolates the diagnosis text. The authors replay a fixed history up to a stall or a grasp warning, with and without the diagnosis, and sample five continuations for each condition, 1,780 in total. At 80 obstructed stalls, which combine contact and joint-limit stops, the share of continuations that reroute the target rises from 18.0% to 23.5%. Weighted by task, the gain is 6.41 percentage points with p = 0.009. For unreachable targets, plans to adjust the body rise from 7.5% to 12.5%. For true slips, an immediate inspection or repair rises from 88.9% to 93.2%. The authors call these last two directional. The diagnosis moves decisions by a few points, which is consistent with its one-task effect in the ablation. [§3.4, p. 10](https://arxiv.org/pdf/2612.41331v1#page=10)

### Two real robots, shown as traces

The same layer was bound to two physical wheeled two-arm robots, a Galaxea R1 Lite and a Unitree G1-D, by supplying a URDF, camera calibration and motion primitives for each. On hardware the model was GPT-6.3-Astra, chosen for lower latency per turn. The paper reports no success rate for either robot, and the figures and appendix traces all come from the R1 Lite. Its binding adds a finger clearance check for two-arm commands. [§3.5, p. 10](https://arxiv.org/pdf/2612.41331v1#page=10) · [Appendix B, p. 17](https://arxiv.org/pdf/2612.41331v1#page=17)

Three R1 Lite traces mirror the simulated cases. While the left wrist rose 114 mm to bring a flower stem and a vase rim into one view, the right hand holding the flower moved 3.4 mm. Before a two-arm reach that carried a garment into a washer drum, the check predicted that the fingers would collide and stopped the command with both hands still holding the garment. The agent reoriented the grippers and widened the spacing between the two targets from 151 to 195 mm, and the revised reach succeeded. In a two-hand cloth lift, the controller reported position errors of 1.53 mm and 1.54 mm, yet the left fingers were empty. The agent retried with the left hand only. One uninterrupted run lasted 63 min 38 s over 289 tool calls, and its final report marks five of six household objectives complete. The flower stayed out of the vase because the vase lay on its side and the prompt forbade moving it. [Fig. 7 and §3.5, p. 11](https://arxiv.org/pdf/2612.41331v1#page=11) · [Appendix B.3, pp. 21–24](https://arxiv.org/pdf/2612.41331v1#page=21)

{% assign hardware = page.figures[4] %}{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

The design to carry over is the split of work. The model keeps every decision about what to do next. The controller answers narrow geometric questions with one solver and freezes whatever the current command is not meant to change. In the 20-task test, that freezing and the motion options account for most of the completions, and the kinematic feedback mainly saves wasted arm motion. [Table 2, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8)

**Limitation (authors).** Fourteen of the 100 tasks failed on all three instances. Most involve fine deformable manipulation, state that stays hidden across several steps, or several goal conditions that must hold together. The layer needs calibrated kinematics and onboard RGB-D, and its turn-by-turn loop does not replace a high-frequency controller for dynamic or contact-rich dexterous skills. Calling a frontier model at every turn is also slow, as the 64-minute physical run shows. [§5, p. 12](https://arxiv.org/pdf/2612.41331v1#page=12)

**Limitation (my reading).** The ablation ran 20 selected tasks once per interface, so differences of one task cannot be ranked. Contact is inferred whenever kinematics cannot explain a stop, with no force sensing and no reported check against simulator contact. [Table 2, p. 8](https://arxiv.org/pdf/2612.41331v1#page=8) · [§2.2, p. 4](https://arxiv.org/pdf/2612.41331v1#page=4)

**Proposed check.** Rerun the full and feedback-free interfaces on all 50 pool tasks with several seeds and report wins in each direction. Score every stall label against the contact log of the simulator.

### Related Papers

- [Robo-Pi verifies a completed lift by measuring from wrist depth how far the jar lid actually rose](/paper/p/2612.38661/)
- [Diagnosis-guided recovery checks which physical condition changed, then reuses an operation, calls a skill or rewrites the code](/paper/p/2611.04226/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Controller는 손이 목표 자세에 도달했다고 알려 준다. 접시가 손과 함께 올라왔는지, 한쪽 파지를 고치는 동안 반대쪽 손의 물체가 흔들렸는지는 알려 주지 않는다.
- **기여.** GroundedRUA는 고정된 vision-language model과 바퀴 달린 양팔 로봇 사이에 실행 계층을 둔다. 이 계층은 로봇에 달린 카메라와 관절 상태만 쓰며 지도와 학습이 필요 없다.
- **Novelty.** 로봇의 kinematic model 하나로 두 질문에 답한다. 지금 자세에서 이 목표에 닿는가, 방금 동작은 왜 목표에 못 미쳤는가. Controller의 보호 장치는 복구하는 동안 반대쪽 손, 쥐고 있는 물체, 베이스를 그대로 유지한다.
- **검증.** GPT-6.2-Sol로 simulation의 BEHAVIOR-1K episode 300개 중 212개를 완료했다. 같은 모델로 실행한 20과제에서는 전체 구성이 15개, 영상과 도달 여부만 주는 구성이 6개를 끝냈다.
- **한계.** 20과제 비교는 구성마다 한 번씩만 실행했다. Kinematic feedback만 뺐을 때 잃은 과제는 한 개였다. 실제 로봇 두 대는 success rate 없이 실행 기록으로만 제시된다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 접시 두 장을 나르는 길에 생긴 세 번의 중단

BEHAVIOR-1K의 T85는 더러운 그릇과 접시를 싱크대에 넣는 과제다. 로봇은 simulation의 Galaxea R1 Pro다. 베이스는 어느 방향으로든 주행할 수 있고, 몸통에는 관절이 네 개 있으며, 7자유도 팔 두 개의 끝에는 parallel gripper가 달려 있다. 학습 없이 고정한 GPT-6.2-Sol은 머리와 양 손목의 RGB 영상, 관절 각도, 그리퍼가 벌어진 정도, 베이스 속도를 받는다. 모델이 읽거나 명령하는 위치는 모두 그 순간의 로봇 베이스를 기준으로 한 좌표다. 단위는 미터이고 x는 앞, y는 왼쪽, z는 위를 가리킨다. 지도와 전역 위치, 시뮬레이터가 아는 물체 좌표는 모델에 주어지지 않는다. 그릇을 옮기는 첫 번째 이동은 탐색을 포함해 41.3 m였다. 접시를 옮기는 두 번째 이동에서는 양쪽 그리퍼에 한 장씩 들고 16.0 m 경로를 따라갔다. 이 길에서 로봇은 세 번 멈춘다. [Fig. 1, 2쪽](https://arxiv.org/pdf/2612.41331v1#page=2) · [§2.1, 3쪽](https://arxiv.org/pdf/2612.41331v1#page=3) · [§3.1, 6쪽](https://arxiv.org/pdf/2612.41331v1#page=6) · [부록 A.1, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15)

첫 번째 중단에서 두 팔은 모두 들어 올리기 목표 자세에 도달했다고 보고했다. 실제로 올라온 것은 왼쪽 접시뿐이었다. 도달 표시(arrival flag)는 손이 어디에 있는지 알려 줄 뿐, 물체가 따라왔는지는 알려 주지 않는다. 에이전트는 오른쪽 접시만 다시 잡는다. 오른팔이 움직이는 동안 controller는 왼손을 동작 시작 전의 자세에 고정하므로, 이미 들어 올린 접시는 왼쪽 그리퍼에 그대로 남는다. 이 장면에서 어떤 신호로 실패를 알아챘는지는 그림에 나와 있지 않다. 다만 실행 계층이 자동으로 제공하는 경로가 하나 있다. Grasp나 release가 아닌 동작이 끝날 때마다, 닫힌 상태를 유지하라는 명령을 받은 그리퍼를 검사한다. 측정한 벌어짐이 물체를 쥐고 있던 값에서 완전히 닫힌 값으로 떨어졌다면 손가락이 빈 채로 닫힌 것이다. 이때 계층은 그 손목 카메라를 확인하라고 모델에 알리고, 복구 방법은 모델에 맡긴다. Figure 2에는 벌어짐이 0.23에서 0.00으로 바뀐 예시 메시지가 나온다. [Fig. 1, 2쪽](https://arxiv.org/pdf/2612.41331v1#page=2) · [§§2.2–2.3, Eq. 3–4, 5쪽](https://arxiv.org/pdf/2612.41331v1#page=5)

두 번째 중단에서는 에이전트가 대각선 주행을 명령했는데 베이스가 막혔다. 주행 중에는 보호 장치 두 개가 항상 작동한다. 하나는 베이스가 더 나아가지 못하면 제동한다. 다른 하나는 머리 카메라의 depth 영상에서 바닥 평면을 추정하고, 로봇이 넘어지기 전에 주행을 멈춘다. 베이스나 몸통이 움직이는 동안에는 controller가 각 그리퍼를 마지막 명령의 열림 값으로 유지한다. Controller가 스스로 베이스를 멈췄고 접시 두 장은 그리퍼에 남았다. 에이전트의 다음 명령은 직진 주행이었다. [Fig. 1, 2쪽](https://arxiv.org/pdf/2612.41331v1#page=2) · [§2.3, 5쪽](https://arxiv.org/pdf/2612.41331v1#page=5)

싱크대 앞에서는 오른팔이 목표보다 11.4 cm 못 미친 곳에서 멈췄다. Controller의 상태 표시는 원인이 무엇이든 똑같이 미완료(incomplete)이고, 원인에 따라 필요한 대응은 다르다. 실행 계층은 명령을 실행하기 직전의 로봇 상태를 저장한다. 팔이 목표에 못 미치면 로봇을 움직이지 않은 채 저장한 상태에서 inverse kinematics(IK)를 다시 푼다. 몸통이 그 자세일 때 어떤 팔 관절 조합으로도 목표에 닿지 않는다면 목표가 도달 범위 밖에 있었던 것이다. 이 경우 몸통과 팔을 함께 푸는 두 번째 계산이 몸통 관절 목표를 제안하거나 베이스를 옮겨야 한다고 알린다. 목표에 닿을 수 있었는데 직선 경로에서 관절 한계에 걸렸거나 반대쪽 팔이 멈춰 함께 멈췄다면, 중간 경유점을 두거나 한 팔만 움직이라고 안내한다. 닿을 수 있었고 한계에도 걸리지 않았다면 주변 물체와 접촉했을 가능성이 높으므로 팔을 빼거나 경로를 바꾸라고 안내한다. 이 계층에는 collision map도 torque sensing도 없다. Kinematics로 설명되지 않는 정지를 접촉으로 추정한다. Benchmark 실행 전체의 미완료 한 팔 동작 6,553건 가운데 42.9%가 첫 번째, 23.1%가 두 번째, 33.9%가 세 번째 원인으로 분류됐다. [§2.2, 4쪽](https://arxiv.org/pdf/2612.41331v1#page=4) · [§3.4, 9쪽](https://arxiv.org/pdf/2612.41331v1#page=9)

T85에서는 IK가 싱크대의 목표에 닿을 수 있다고 확인했으므로 첫 번째 원인은 제외된다. 나머지 둘 중 무엇이 보고됐는지는 캡션에 없다. 접시 두 장은 여전히 손에 있었고, 에이전트는 팔을 뻗는 위치를 조정해 다시 잡는 일 없이 두 장을 내려놓았다. Figure 2에는 다른 과제에서 접촉으로 진단한 예가 나온다. 냉장고 안으로 뻗은 손이 닿을 수 있는 목표보다 18.2 cm 앞에서 멈춘다. Controller가 접촉 가능성을 알리자 모델은 더 높은 경로로 접근했고 양배추를 들어 올렸다. [Fig. 1, 2쪽](https://arxiv.org/pdf/2612.41331v1#page=2) · [Fig. 2, 4쪽](https://arxiv.org/pdf/2612.41331v1#page=4)

{% assign loop = page.figures[1] %}{% include paper-figure.html figure=loop lang="ko" %}

### 움직이기 전에 모델이 물어볼 수 있는 것

정지 원인을 설명하는 solver는 동작 전에도 쓸 수 있다. 읽기 전용 도구들은 simulation을 진행시키지 않는다. `capture_scene`은 같은 시점의 RGB, depth, camera calibration을 snapshot 하나로 고정하고, `locate`와 `measure`는 그 안의 픽셀이나 segmentation mask를 베이스 기준 3D 좌표와 물체 크기로 바꾼다. `move`를 `dry_run=true`로 호출하면 현재 관절에서 IK를 푼다. 먼저 몸통을 고정하고, 닿지 않으면 몸통과 팔을 함께 푼다. 결과로 도달 가능 여부, 자세 오차, 한계에 가까운 관절, 몸통 자세 후보를 돌려준다. Figure 2의 미리보기 예시에는 몸통을 고정했을 때 200.6 mm, 몸통을 옮긴 뒤 3.3 mm라는 값이 붙어 있다. `drive`도 같은 방식으로 미리 계산해 예상 도착 자세를 돌려받을 수 있다. 미리보기는 로봇의 kinematic chain만 계산하므로, 주변 장애물은 모델이 영상을 보고 판단해야 한다. 이 기능들은 시작할 때 로봇 기술 파일(URDF)로 계산한 forward kinematics가 측정한 손 자세와 5 mm, 0.02 rad 이내로 일치할 때만 켜진다. 실행 계층에는 학습하는 부분이 없다. [§2.2, 4쪽](https://arxiv.org/pdf/2612.41331v1#page=4) · [부록 A.1, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15) · [Table S1–S2, 16쪽](https://arxiv.org/pdf/2612.41331v1#page=16)

### 명령마다 자동으로 실행되는 것

실제 명령은 몇 가지 primitive 중 하나다. `move`는 한 손 또는 두 손을 x, y, z, roll, pitch, yaw로 지정한 절대 목표로 보내고, `arc`는 잡은 손잡이를 원호를 따라 움직인다. `grasp`와 `release`는 그리퍼를 닫고 열며, `drive`는 베이스를 현재 위치 기준으로 이동시키고, `set_trunk`는 몸통 관절을 움직이고, `hold`는 자세를 유지한 채 기다린다. Controller는 이 명령들을 실행하면서 모델이 요청하지 않아도 보호 장치 다섯 개와 진단 두 개를 적용한다. 논문은 이 보호 장치 다섯 개를 묶어 progress continuity라고 부른다. [Table S1–S2, 16쪽](https://arxiv.org/pdf/2612.41331v1#page=16) · [§2.3, 5쪽](https://arxiv.org/pdf/2612.41331v1#page=5)

| 시점 | Controller가 스스로 하는 일 | 보고에 추가되는 내용 |
| --- | --- | --- |
| 한 팔만 움직일 때 | 반대쪽 손을 동작 전의 자세에 고정 | 원문에 없음 |
| 베이스나 몸통이 움직일 때 | 각 그리퍼를 마지막 명령의 열림 값으로 유지 | 원문에 없음 |
| 베이스 주행 | 베이스의 진행이 속도의 50% 미만인 상태가 다섯 주기(tick) 이어지면 제동 | 정지 사유 |
| 베이스 주행 | 머리 depth로 추정한 바닥 기울기가 8.0°를 넘으면 정지. 기운 상태에서 출발했다면 출발 기울기보다 5.0° 클 때 정지 | 정지 사유 |
| 그리퍼를 열 때 | 직선으로 80 mm 후퇴. 손이 아래로 내려가는 방향이거나 열림이 끝나지 않았으면 생략 | 원문에 없음 |
| 팔 동작이 목표에 못 미칠 때 | 저장한 동작 전 상태에서 IK를 다시 계산 | 도달 범위 초과, 관절 한계 또는 반대쪽 팔 정지, 접촉 가능성 중 하나 |
| Grasp·release가 아닌 동작이 끝날 때 | 명령값이 0.03 이하인 그리퍼의 측정 벌어짐이 0.05 초과에서 0.03 이하로 줄었는지 검사(0은 닫힘, 1은 열림) | 손목 카메라를 확인하라는 신호 |

한 turn은 다음 순서로 진행된다. 모델은 최신 영상과 상태, 그리고 receipt를 읽는다. Receipt는 도달 표시, 자세 오차, 정지 사유를 담은 controller의 보고다. 모델은 읽기 전용 질의를 원하는 만큼 보낸 뒤 명령 하나를 내린다. Controller는 동작 전 상태를 저장하고, 보호 장치를 적용해 실행한 다음 새 상태와 receipt, 진단이나 확인 신호를 돌려준다. 응답에 붙는 영상은 RGB뿐이고, depth는 모델이 snapshot을 요청할 때 쓰인다. `move`는 최대 120 제어 step 동안 실행하며 네 step 이상 진전이 거의 없으면 일찍 끝나므로, 팔이 막히면 결정권이 곧 모델로 돌아온다. 과제에 관한 기억은 모델의 context에만 남는다. 기하 계산은 필요할 때마다 그 순간의 베이스 좌표계에서 다시 수행하고, 지도는 저장하지 않는다. Episode는 모델이 `finish`를 호출하거나 step 한도를 다 쓰면 끝나고, 그때 benchmark가 목표 조건을 검사한다. [Algorithm 1, 5쪽](https://arxiv.org/pdf/2612.41331v1#page=5) · [§2.4, 5–6쪽](https://arxiv.org/pdf/2612.41331v1#page=5) · [부록 A.1, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15) · [Table S2, 16쪽](https://arxiv.org/pdf/2612.41331v1#page=16)

Figure 6은 다른 세 과제에서 보호 장치가 작동한 장면이다. T19에서는 오른손이 공구상자 뚜껑을 열어 잡고 있는 동안 펜치가 미끄러져 떨어진다. 왼손이 펜치를 다시 잡는 동안 뚜껑은 열린 채로 유지된다. T15에서는 오른손이 이미 판자 한 장을 들고 있는데 왼손이 다른 판자를 들어 올리지 못한다. 왼쪽 손목 카메라로 실패를 확인한 뒤 왼팔만 다시 시도한다. T65는 두 실행의 비교다. Progress continuity를 끈 실행에서는 문을 지나던 주행이 막히면서 로봇이 92.6도까지 기울어 넘어진다. 전체 구성의 실행에서는 기울기 추정값 8.22도에서 주행이 멈추고, 로봇은 19 cm 후진한 뒤 가방을 소파까지 옮긴다. [Fig. 6, 10쪽](https://arxiv.org/pdf/2612.41331v1#page=10) · [§3.4, 9쪽](https://arxiv.org/pdf/2612.41331v1#page=9)

{% assign recoveries = page.figures[2] %}{% include paper-figure.html figure=recoveries lang="ko" %}

## 검증 결과

### 100과제 결과에서 서로 비교할 수 있는 행

주평가는 BEHAVIOR-1K의 가정 과제 100개를 demonstration 없이 같은 에이전트에 맡긴다. Seed는 0이고 step 한도는 benchmark가 정한 값을 쓴다. Success rate(SR)는 episode가 끝날 때 모든 목표 조건이 동시에 만족된 경우만 세고, Q는 0에서 1 사이의 공식 진행 점수다. Reasoning effort가 Medium인 구성은 공개 instance 301에서 과제당 한 번 실행했다. Max 구성은 instance 301, 306, 308에서 실행해 episode가 300개다. [§3.1, 6쪽](https://arxiv.org/pdf/2612.41331v1#page=6)

| BEHAVIOR-1K · 100과제 | 모델 또는 방식 | Episode | SR | 평균 Q |
| --- | --- | --- | ---: | ---: |
| RoboHarness V2 | GPT-6 Astra, Medium | Instance 301 | 26.0% | 0.457 |
| MobileRUA | GPT-6.2-Sol, Medium | Instance 301 | 42.0% | 0.549 |
| GroundedRUA | GPT-6.2-Sol, Medium | Instance 301, 100개 | 63.0% | 0.731 |
| GroundedRUA | GPT-6.2-Sol, Max | Instance 세 개, 300개 | 70.7% | 0.809 |
| GroundedRUA, Pass@2 | GPT-6.2-Sol, Max | 같은 300개, 실패마다 재시도 한 번 | 78.0% | 0.872 |
| HiPhys-RSI | Physical self-improvement | 해당 팀이 보고한 split | 48.2% | 0.683 |
| GPT-Ada | Frontier model | Instance 미공개 | 60.8% | 보고되지 않음 |

가장 가까운 비교 대상은 MobileRUA다. 같은 모델을 같은 reasoning effort로, 같은 instance에서 썼다. GroundedRUA는 63개, MobileRUA는 42개 과제를 끝냈고 평균 Q는 GroundedRUA가 0.182 높다. Step 한도가 가장 큰 20과제에서는 12개 대 6개다. [MobileRUA는 online map, 영상 위의 reachability mask, demonstration에서 정리한 사전 정보를 모델에 준다](/paper/p/2612.14377/). GroundedRUA는 셋 다 쓰지 않는다. 다만 두 수치는 도구와 prompt가 각기 다른 두 시스템이 따로 낸 결과이므로, 21.0%p는 시스템 전체의 차이다. 학습하거나 스스로 개선하는 방식의 결과에 대해서는 저자들도 각 팀이 자기 split에서 보고한 값을 실었고 직접 짝지은 비교가 아니라고 밝힌다. 예를 들어 [HiPhys-RSI는 과제마다 훈련 환경에서 뽑은 초기 구성 열 개로 프로그램을 고친다](/paper/p/2612.35965/). [Table 1, 7쪽](https://arxiv.org/pdf/2612.41331v1#page=7) · [§3.2와 Fig. 3, 6–7쪽](https://arxiv.org/pdf/2612.41331v1#page=6)

Max에서는 300개 중 212개를 완료했고 instance별 SR은 72.0%, 69.0%, 71.0%였다. 세 instance 모두 성공한 과제가 55개, 두 번 성공이 16개, 한 번 성공이 15개, 모두 실패가 14개다. 즉 31개 과제(필자의 계산)는 instance에 따라 성공과 실패가 갈렸고, 과제당 instance 하나만 보면 이 차이가 드러나지 않는다. Pass@2는 실패한 episode마다 독립된 재시도를 한 번 허용하고 둘 중 하나라도 성공하면 센다. 이렇게 세면 300개 중 234개, 과제로는 91개다. 재시도는 처음부터 다시 실행하는 새 episode이므로 이 값은 두 번 시도했을 때의 점수다. 과제가 길어져도 완료율은 떨어지지 않았다. 과제를 step 한도 순으로 20개씩 다섯 묶음으로 나누면 episode당 미완료 한 팔 동작은 6.7회에서 44.3회로 늘어나지만, 단일 시도 완료율은 65.0%와 76.7% 사이에 머문다. [§3.2와 Fig. 3, 6–7쪽](https://arxiv.org/pdf/2612.41331v1#page=6)

### 20과제 ablation에서 완료 수를 움직인 부분

100과제 표로는 interface의 효과를 나머지 요인과 분리할 수 없다. 이를 위해 저자들은 모델을 GPT-6.2-Sol Max로 고정하고 S20이라 부르는 20과제를 여섯 가지 interface로 다시 실행했다. 이 20개는 순서를 섞은 50과제 pool의 앞 20개다. Pool은 baseline 실행에서 도달 한계, 팔 정지, grasp-loss 신호가 나타난 과제로 골랐다. 선정에 성공 여부나 Q는 쓰지 않았고, pilot으로 쓴 과제 T26은 섞은 순서의 맨 앞에 두었다. 각 interface는 instance 301, seed 0에서 과제마다 한 번 실행했다. 아래 표에서 local 3D는 3D 좌표를 돌려주는 snapshot 도구들을, feedback은 동작 전의 도달 미리보기와 동작 후의 정지 진단 및 grasp 확인 신호를, 보호 장치는 progress continuity에 속한 controller 규칙 다섯 개를 가리킨다. [§3.1, 6쪽](https://arxiv.org/pdf/2612.41331v1#page=6) · [부록 A.2, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15) · [Table 2, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8)

| Interface | Local 3D | Feedback | 보호 장치 | 완료 | 평균 Q | 멈춘 팔 동작 | 막힌 주행 |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: |
| Minimal RGB, 보호 장치 없음 | 없음 | 없음 | 없음 | 6/20 | 0.595 | 2,275 | 70 |
| Minimal RGB | 없음 | 없음 | 있음 | 12/20 | 0.738 | 2,367 | 0 |
| Minimal local 3D | 있음 | 없음 | 있음 | 11/20 | 0.719 | 1,692 | 0 |
| 보호 장치 제거 | 있음 | 있음 | 없음 | 10/20 | 0.743 | 789 | 27 |
| Feedback 제거 | 있음 | 없음 | 있음 | 14/20 | 0.834 | 919 | 0 |
| 전체 GroundedRUA | 있음 | 있음 | 있음 | 15/20 | 0.860 | 687 | 0 |

표의 양 끝부터 본다. 전체 구성은 15개, 영상과 도달 여부만 주는 interface는 6개를 완료했다. 비율로는 75.0% 대 30.0%이고 차이는 45.0%p다. 전체 구성에서만 성공한 과제가 9개, 반대의 경우는 0개였고, 짝지은 exact test의 p 값은 0.004다. 두 interface가 쓴 model inference의 양은 거의 같다. 요청 수는 10,145회 대 10,253회, token은 21.4억 개 대 21.8억 개다. 모델을 더 자주 호출해서 얻은 차이가 아니다. [§3.3, 7쪽](https://arxiv.org/pdf/2612.41331v1#page=7) · [부록 A.2, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15)

가운데 행들을 보면 차이가 어디서 왔는지 알 수 있다. Minimal interface에 보호 장치 네 개를 더하자 완료 수가 6개에서 12개로 두 배가 됐고 막힌 주행은 70회에서 0회가 됐다. 멈춘 팔 동작은 보호 장치를 더한 뒤 2,367회, 더하기 전 2,275회로 나아지지 않았다. 전체 구성에서 보호 장치 다섯 개를 모두 빼면 완료 수가 다섯 개 줄고, 막힌 주행 27회와 45도 이상의 기울어짐 3회가 다시 나타났다. 논문이 action-level grounding이라고 묶어 부르는 3D 도구와 feedback은 반대로 작용한다. 이 둘은 있고 보호 장치는 없는 구성에서 멈춘 팔 동작은 2,275회에서 789회로 줄었지만 완료한 과제는 10개에 그쳤다. [Table 2와 §3.3, 7–8쪽](https://arxiv.org/pdf/2612.41331v1#page=8)

Feedback이 완료 수에 미친 영향은 보호 장치보다 훨씬 작다. Feedback만 빼면 20과제 중 한 개를 잃었고, 전체 구성에서 보호 장치를 빼면 다섯 개를 잃었다. 본문에는 더 넓은 50과제 pool의 결과로 49개 중 32개 대 49개 중 29개라는 수치가 함께 나온다. 문장에 나온 순서대로 읽으면 feedback이 있을 때 세 과제를 더 완료했다는 뜻이다. 다만 두 값이 각각 어느 interface의 것인지, 왜 49과제만 셌는지는 적혀 있지 않다. Feedback이 분명하게 바꾸는 것은 낭비되는 동작이다. Feedback이 없으면 멈춘 팔 동작이 33.8%, 멈춘 채로 쓴 제어 step이 41.7% 늘어난다. 표에는 11개에서 14개로 올라가는 단계가 하나 더 있는데, 이 두 행은 세 열의 표시가 똑같다. 본문의 설명에 따르면 14개를 완료한 interface에는 minimal local 3D에 없는 실행 옵션이 있지만, 어떤 옵션인지는 나와 있지 않다. [Table 2와 §3.3, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8)

이 수치들의 해상도는 20과제를 한 번씩 실행했다는 조건이 정한다. 15개 대 14개, 12개 대 11개 같은 한 과제 차이는 짝지은 결과 하나에 해당한다. Pool도 도달 한계와 정지가 나타나는 과제로 골랐으므로, 효과의 크기는 그런 종류의 과제에 대한 값이다. [Table 2, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8) · [부록 A.2, 15쪽](https://arxiv.org/pdf/2612.41331v1#page=15)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="ko" %}

### 에이전트는 도달 표시와 실제 결과 중 무엇을 따르는가

저자들은 Max episode 300개 전체를 시뮬레이터에 기록된 물체의 움직임과 대조했다. 성공한 212개 중 198개에 미완료 한 팔 동작이 한 번 이상 있었고 중앙값은 11회였다. Controller의 상태와 실제 결과는 양쪽 방향으로 어긋났다. 도달로 보고된 한 팔 들어 올리기 가운데 10.9%(2,128건 중 231건)는 물체를 4 cm 이상 올리지 못했다. 미완료로 보고된 것 가운데 60.7%(591건 중 359건)는 물체를 들어 올렸다. Table 3에는 양팔 들어 올리기, 물체를 든 채 이동하기, 놓기에서도 같은 양방향 불일치가 나온다. [§3.4와 Table 3, 8–9쪽](https://arxiv.org/pdf/2612.41331v1#page=9)

Grasp 직후의 행동을 보면, 손은 목표에 도달했지만 물체가 올라오지 않은 128건 중 54건에서 에이전트가 동작 여덟 번 안에 근처를 다시 잡으려 했다. 물체가 올라온 814건에서는 12건, 팔이 목표에 못 미쳤지만 물체는 올라온 82건에서는 1건이었다. 재시도는 실제 결과를 따른다. 다만 전체 시스템에서 관찰한 행동이므로, 모델이 그 결과를 카메라 영상으로 알았는지 자동 신호로 알았는지는 이 수치로 구분되지 않는다. [§3.4, 9쪽](https://arxiv.org/pdf/2612.41331v1#page=9) · [Fig. 4c, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8)

진단 문구의 효과만 분리한 실험이 따로 있다. 저자들은 정지 또는 grasp 경고가 나온 시점까지의 기록을 고정하고, 진단을 넣은 경우와 뺀 경우 각각에서 이어질 결정을 다섯 번씩 sampling했다. 모두 1,780건이다. 접촉과 관절 한계로 인한 정지를 합친 80개 시점에서 목표를 바꿔 우회하려는 결정의 비율은 18.0%에서 23.5%로 올랐다. 과제별 가중으로는 6.41%p 상승이고 p 값은 0.009다. 도달 범위 밖 목표에서는 몸의 자세를 조정하려는 결정이 7.5%에서 12.5%로, 실제로 물체를 놓친 경우에는 즉시 확인하거나 복구하는 결정이 88.9%에서 93.2%로 올랐다. 저자들은 뒤의 두 결과를 방향만 확인된 것으로 표현한다. 진단은 결정을 몇 %p 움직이며, ablation에서 과제 한 개에 그친 효과와 어긋나지 않는다. [§3.4, 10쪽](https://arxiv.org/pdf/2612.41331v1#page=10)

### 실제 로봇 두 대는 실행 기록으로 제시된다

같은 계층을 바퀴 달린 실제 양팔 로봇 두 대, Galaxea R1 Lite와 Unitree G1-D에 연결했다. 로봇마다 URDF, camera calibration, 동작 primitive를 제공하는 방식이다. 실물 실험의 모델은 turn당 지연을 줄이기 위해 고른 GPT-6.3-Astra다. 두 로봇 모두 success rate는 보고되지 않았고, 그림과 부록의 실행 기록은 전부 R1 Lite의 것이다. R1 Lite 쪽에는 양팔 명령에 대한 손가락 간섭 검사가 추가됐다. [§3.5, 10쪽](https://arxiv.org/pdf/2612.41331v1#page=10) · [부록 B, 17쪽](https://arxiv.org/pdf/2612.41331v1#page=17)

R1 Lite의 실행 기록 세 가지는 simulation의 사례와 대응한다. 꽃줄기 끝과 꽃병 입구를 한 화면에 담으려고 왼쪽 손목이 114 mm 올라가는 동안, 꽃을 쥔 오른손은 3.4 mm 움직였다. 세탁기 드럼 안으로 두 팔을 뻗기 전에는 검사가 손가락끼리 부딪힐 것을 예측했고, 두 손이 옷을 쥔 상태 그대로 명령을 멈췄다. 에이전트가 그리퍼의 방향을 바꾸고 두 목표 사이의 간격을 151 mm에서 195 mm로 넓히자 수정한 동작이 성공했다. 두 손으로 천을 들어 올릴 때는 controller가 보고한 위치 오차가 1.53 mm와 1.54 mm였는데 왼쪽 손가락은 비어 있었다. 에이전트는 왼손만 다시 시도했다. 중단 없이 이어진 한 번의 실행은 63분 38초 동안 도구 호출 289회로 진행됐고, 최종 보고에는 가사 목표 여섯 개 중 다섯 개가 완료로 기록됐다. 꽃은 꽃병에 꽂지 못했다. 꽃병이 내내 옆으로 누워 있었고 prompt가 꽃병을 옮기지 못하게 했기 때문이다. [Fig. 7과 §3.5, 11쪽](https://arxiv.org/pdf/2612.41331v1#page=11) · [부록 B.3, 21–24쪽](https://arxiv.org/pdf/2612.41331v1#page=21)

{% assign hardware = page.figures[4] %}{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

다른 연구로 가져갈 만한 설계는 역할의 분담이다. 다음에 무엇을 할지는 전부 모델이 정한다. Controller는 solver 하나로 좁은 기하 질문에 답하고, 현재 명령이 바꾸려는 대상이 아닌 것은 모두 그대로 고정한다. 20과제 실험에서 완료 수의 대부분은 이 고정과 실행 옵션에서 나왔고, kinematic feedback은 주로 낭비되는 팔 동작을 줄였다. [Table 2, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8)

**한계(저자).** 100과제 중 14개는 세 instance 모두에서 실패했다. 대부분 변형되는 물체의 섬세한 조작, 여러 단계에 걸쳐 가려진 상태의 추적, 여러 목표 조건을 동시에 유지해야 하는 과제다. 이 계층에는 보정된 kinematics와 로봇에 달린 RGB-D가 필요하고, turn 단위의 loop는 동적이거나 contact-rich한 dexterous skill에 쓰는 고주파 controller를 대체하지 못한다. Turn마다 frontier model을 호출하므로 실제 로봇의 64분짜리 실행에서 보듯 시간도 오래 걸린다. [§5, 12쪽](https://arxiv.org/pdf/2612.41331v1#page=12)

**한계(필자의 판단).** Ablation은 골라낸 20과제를 interface마다 한 번씩 실행했으므로 과제 한 개 차이로는 순서를 정할 수 없다. 접촉은 kinematics로 정지를 설명할 수 없을 때 추정하는 값이고, force sensing도 시뮬레이터의 접촉 기록과 대조한 결과도 없다. [Table 2, 8쪽](https://arxiv.org/pdf/2612.41331v1#page=8) · [§2.2, 4쪽](https://arxiv.org/pdf/2612.41331v1#page=4)

**확인 제안.** 전체 구성과 feedback을 뺀 구성을 50과제 pool 전체에서 여러 seed로 다시 실행해 방향별 승패 수를 보고한다. 정지마다 붙은 원인 분류는 시뮬레이터의 접촉 기록과 대조해 채점한다.

### 관련 논문

- [Robo-Pi는 그리퍼가 끝냈다고 보고한 들어 올리기를 손목 depth로 잰 뚜껑의 상승 높이로 확인한다](/paper/p/2612.38661/)
- [Diagnosis-guided recovery는 어떤 물리 조건이 바뀌었는지 확인한 뒤 기존 동작 재사용, skill 호출, 코드 수정 중에서 고른다](/paper/p/2611.04226/)
