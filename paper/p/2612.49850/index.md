---
layout: paper-brief
nav_exclude: true
section: paper
title: "What Can a Robot Teach Itself in Simulation Between Real-World Trials?"
description: "Why did a robot stack 19 blocks but topple five? See how agents changed the assembly order in simulation and when the fix worked on a PiPER arm."
paper_id: "arxiv:2612.49850"
permalink: /paper/p/2612.49850/
comment_id: "paper-2612.49850"
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Jie Lu", "Wei Bai"]
affiliations: ["Motphys"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49850v1
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49850v1
summary: "A five-block overhang exposed a flaw that a 19-block tower missed. Agents taught a planner to place an upper block early as a counterweight or shift the supports, and two revised programs completed 7 of 12 at-risk builds on a PiPER arm."
summary_ko: "블록 19개로 탑을 쌓을 때는 드러나지 않던 결함을 블록 5개로 찾아내 위층 블록을 먼저 올리거나 받침 위치를 옮기도록 코드를 고쳤다. 수정한 두 프로그램은 실제 PiPER 로봇에서 조립 도중 무너지기 쉬운 구조를 12번 중 7번 완성했다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.empirical-analysis, artifact.controller, system.code-as-policy, role.planner, agent.code-generation, goal.generalization, goal.success-improvement]
featured_tags: [system.code-as-policy, task.assembly, transfer.sim-to-real, probe.controlled-ablation, evalenv.real-robot]
conditions:
  - label: "PiPER to MotrixSim · six-block tower command replay and held-out calibration check"
    source: "§3 and Appendix A, Fig. A1 and Table A1"
    tags: [evalenv.offline-replay, transfer.real-to-sim, datasource.real-world-data, dataunit.trajectory, dataquality.calibration, armcount.single-arm, task.assembly, action.joint-position, action.gripper-command, protocol.offline-evaluation, metric.pose-error, metric.rmse]
    sensors:
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "D3 and D4 · one or two gpt-6.3-astra agents design targets and edit Python code over four rounds in MotrixSim"
    source: "§3, Fig. 2, Table 1, Appendices B.1–B.3, C.1 and D.2–D.5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, agent.tool-use, action.policy-code, mechanism.iterative-refinement, trainstage.training-free, evalenv.simulation, task.assembly, object.rigid-object, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, probe.error-analysis, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.offline-assessment]
      - [origin.privileged, annotation.object-pose, stage.offline-assessment]
  - label: "D1 and D2 · preset or random practice with the same model and trial budgets"
    source: "§§3–4.1, Table 1, Appendix C.1, Table A3"
    tags: [methodrole.baseline, family.llm, action.policy-code, evalenv.simulation, task.assembly, probe.matched-baseline, metric.sample-count]
  - label: "MotrixSim · 13 frozen controllers on eight new routine tasks and four original benchmarks"
    source: "§4.1 and Appendix C.2"
    tags: [evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, task.assembly, armcount.single-arm, scenario.tabletop, metric.success-rate, metric.cycle-time, metric.pose-error]
  - label: "MotrixSim · D0 plus six preset or random controllers on four unfamiliar pairs"
    source: "§5.1, Table 2, Appendices B.3 and E, Table A7"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, task.assembly, armcount.single-arm, scenario.tabletop, exposure.held-out, unseen.unseen-layout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "MotrixSim · six frozen self-directed planners on four unfamiliar pairs"
    source: "§5.1, Fig. 4, Table 2, Appendices B.3, E and F.1, Tables A6–A7"
    tags: [methodrole.proposed-method, evalenv.simulation, role.controller, armcount.single-arm, scenario.tabletop, task.pick-and-place, task.assembly, object.rigid-object, action.joint-position, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, metric.success-rate, repro.seeds, repro.per-trial-results]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Two feet and Two rails · disable selection above the lowest unfinished layer while preserving relative offsets"
    source: "§5.2, Fig. 5, Table 3, Appendices F.1–F.2 and G.3"
    tags: [methodrole.ablation, evalenv.simulation, task.assembly, probe.controlled-ablation, probe.counterfactual-test, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Return overhang · restore nominal relative positions while preserving planned centroid and yaw"
    source: "§5.3, Fig. 6, Table 3, Appendices F.3 and G, Table A10"
    tags: [methodrole.ablation, evalenv.simulation, task.assembly, probe.controlled-ablation, probe.counterfactual-test, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "Physical PiPER · starting controller D0 on Two rails and Return overhang"
    source: "§6, Table 4 and Appendix H, Tables A11–A12"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.assembly, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.evaluation-only]
  - label: "Physical PiPER · unchanged D3-01 and D4-01 on Two rails and Return overhang"
    source: "§6, Table 4, Fig. 7, Appendix H, Tables A11–A12 and Fig. A3"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, task.assembly, task.pick-and-place, object.rigid-object, scenario.tabletop, action.joint-position, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.evaluation-only]
figures:
  - image: /paper/p/2612.49850/images/fig1-tower-overhang.png
    alt:
      en: "A tall tower stands. A five-block structure tips with the orange block first and stands with the blue block first."
      ko: "높은 탑은 서 있다. 블록 다섯 개로 만든 구조는 주황색 블록을 먼저 놓으면 기울고 파란색을 먼저 놓으면 서 있다."
    caption:
      en: "Follow the fourth placement on the right. The orange block projects beyond the support. The blue block can already rest on the inner block."
      ko: "오른쪽에서 네 번째로 놓는 블록을 비교해 보자. 주황색 블록은 받침 밖으로 튀어나온다. 파란색 블록은 이미 놓인 안쪽 블록 위에 얹을 수 있다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.49850v1#page=1
  - image: /paper/p/2612.49850/images/fig2-research-loop.png
    alt:
      en: "A motion replay calibrates the simulator before four rounds of task design, diagnosis, editing and testing."
      ko: "동작 기록으로 simulator를 보정한 뒤 과제 설계, 진단, 코드 수정, 시험을 네 라운드 반복한다."
    caption:
      en: "The arrows in the middle trace the agents’ work. Only the tested program moves to the independent trials at right."
      ko: "가운데 화살표는 에이전트가 개입하는 구간이다. 오른쪽 독립 평가로는 시험을 거친 프로그램만 넘어간다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.49850v1#page=3
  - image: /paper/p/2612.49850/images/fig-a2-load-center.png
    alt:
      en: "Three nominal load centers and measured tilt traces for layouts 111 and 116."
      ko: "세 배치에서 계산한 무게중심과 layout 111, 116에서 측정한 기울기 곡선."
    caption:
      en: "At left the dot must stay inside the black edge. At right the dashed and solid curves show separate simulation trials timed from the fourth opening command."
      ko: "왼쪽 점은 무게중심으로 검은 선 안쪽에 있어야 한다. 오른쪽 실선과 점선은 네 번째 gripper 열기 명령을 기준으로 시각을 맞춘 두 simulation 기록이다."
    locator: "Fig. A2"
    source: https://arxiv.org/pdf/2612.49850v1#page=15
  - image: /paper/p/2612.49850/images/fig4-paired-targets.png
    alt:
      en: "Four unfamiliar structures with corresponding side views of at-risk and control geometries."
      ko: "보지 못한 네 구조와 각각의 붕괴 위험 조건 및 대조 조건을 옆에서 본 모습."
    caption:
      en: "Read down a column to see what changes in each control. The arrows move the support in the first three columns and bring the top blocks together in the last."
      ko: "각 열을 위에서 아래로 읽으면 대조 조건에서 바꾼 위치를 알 수 있다. 앞 세 열에서는 받침을 옮기고 마지막 열에서는 맨 위 두 블록을 안쪽으로 당긴다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.49850v1#page=5
  - image: /paper/p/2612.49850/images/fig7-physical-trials.png
    alt:
      en: "Placement plans and PiPER wrist views of Two rails and Return overhang."
      ko: "Two rails와 Return overhang의 배치 계획 및 PiPER 손목 카메라 영상."
    caption:
      en: "Compare the fifth placement in the upper rows. The lower diagrams estimate the support margin from the commands. The wrist views record what followed."
      ko: "위 두 행에서는 다섯 번째 배치를 비교한다. 아래 도식은 명령값으로 계산한 support margin이며 손목 카메라 영상은 이후 실제 결과를 보여 준다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.49850v1#page=8
  - image: /paper/p/2612.49850/images/fig-a3-same-margin.png
    alt:
      en: "Attempts two and three with the same planned support margin diverge after the gripper opens."
      ko: "계획한 support margin이 같은 두 번째와 세 번째 시도가 gripper를 연 뒤 다른 결과로 이어진다."
    caption:
      en: "Both commands predict 5.6 mm inside the edge. The right column shows the difference 1.2 seconds after the opening command."
      ko: "두 명령에서 계산한 무게중심은 모두 받침 끝에서 5.6 mm 안쪽이다. 오른쪽 열은 열기 명령 1.2초 뒤의 차이를 보여 준다."
    locator: "Fig. A3"
    source: https://arxiv.org/pdf/2612.49850v1#page=21
---

## At a Glance

- **Problem.** A stack can balance when complete and tip before the robot can place its last block.
- **Contribution.** Language model agents designed simulated assemblies that exposed this problem, then edited a working Python controller to solve them.
- **Novelty.** The agents could check the stability of a finished design without receiving a build order. They discovered when to borrow a block from the next layer to balance the current one.
- **Evidence.** On unfamiliar structures at risk of collapse, six frozen programs succeeded in 15/24 simulated builds. The starting program and six others developed on preset or random tasks scored 0/28.
- **Limitation.** Only two revised programs went onto the physical arm. The same planned margin could lead to a collapse in one attempt and a stable stack in the next.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Which test would you keep?

In one round of practice a simulated arm built a ten-layer tower four times in four tries. It failed both attempts at a structure less than half as tall. The agent kept both tests. The tower checked whether the robot could still build high and how often it needed more blocks. The smaller structure exposed a decision that the controller could never make. [§1 and Fig. 1](https://arxiv.org/pdf/2612.49850v1#page=1) · [Appendix D.2](https://arxiv.org/pdf/2612.49850v1#page=15)

Picture a narrow foot supporting a beam. On layer three, one block sits over the foot and a second projects to the right. The projection gives this structure its name, the **overhang**. A fifth block, the **cap**, belongs on top of the inner block. Once that inner block is down, the cap has a place to sit. Can the gripper put it there before finishing layer three? The starting Python controller, D0, detects loose blocks in an overhead image, chooses a building site and grasps, avoids obstacles and ranks available spots by local support. It finishes each layer before moving up. [§§1–3](https://arxiv.org/pdf/2612.49850v1#page=2)

### What the simulator knew about the robot

The physical setup uses a six-axis PiPER arm with a gripper and identical wooden blocks measuring 78.1 × 25.7 × 15.0 mm. The authors replayed time-stamped commands from a six-block tower in MotrixSim, adjusted joint response times and reduced the added gripper delay from 84 to 44 ms. They also updated the scene appearance. Friction, block density and the grip force limit stayed fixed. On a separate tower recording, root mean squared tool position error fell from 4.045 to 3.485 mm. Neither recording contained an overhang. [§3](https://arxiv.org/pdf/2612.49850v1#page=2) · [Appendix A, Table A1](https://arxiv.org/pdf/2612.49850v1#page=12)

The source of practice tasks matters here. [RePract uses measured errors after assembly to select recovery exercises](/paper/p/2612.18043/). The tower logs in this study gave the agents no example of an overhang collapsing. The agents could read the working controller and look for a geometry that would expose a weakness in it. [Related work, §2](https://arxiv.org/pdf/2612.49850v1#page=2)

{% assign loop_figure = page.figures[1] %}{% include paper-figure.html figure=loop_figure lang="en" %}

### Who chooses the next build?

All four groups started from D0 and used the same language model, gpt-6.3-astra at xhigh effort. Each group carried out three independent runs of four rounds each. D1 repeated eight preset targets. D2 drew from four random structure families. In D3 one agent designed challenges and revised code. In D4 one agent designed the challenges and a second edited the code. They shared targets, notes and trial records. No group received a demonstration or a recipe for a counterweight. [§3](https://arxiv.org/pdf/2612.49850v1#page=3) · [Appendices B.2 and C.1](https://arxiv.org/pdf/2612.49850v1#page=13)

A target lists each block’s planar coordinates in millimeters and yaw in degrees, grouped into layers 15 mm apart. The agents could check a proposed design without spending a trial. The test shrinks the contact regions by 10%. A linear program then asks whether nonnegative vertical forces at their corners can balance the weight and moments on every block in the finished structure. That test leaves the order open. For the later analysis the authors separately tried every order that finishes one layer at a time, checking balance after each addition at the specified positions with full contact regions. The tower passed all 512 orders. The overhang failed both. [Appendix B.1](https://arxiv.org/pdf/2612.49850v1#page=13) · [§4.1](https://arxiv.org/pdf/2612.49850v1#page=3)

Each round allowed eight probes of the incoming code. After a trial the agent could inspect images, scores and block poses logged at 100 Hz. It submitted two targets, failure estimates and a note. The policy agent could spend up to 16 trials testing revisions on the targets or four common benchmarks. Keeping a revision required a scored trial of that exact source. Otherwise the incoming version carried over. After four rounds the authors froze the programs and withheld all independent evaluation scores from the agents. [§3 and Fig. 2](https://arxiv.org/pdf/2612.49850v1#page=3) · [Table A2](https://arxiv.org/pdf/2612.49850v1#page=13)

### The last empty spot on layer three

The tower and overhang came from round three of the first two-agent run, D4-01. By then the program checked balance from layer three onward whenever it had several spots to choose from. The last empty spot on a layer bypassed the balance check. Once the inner block was in place, the planner sent the gripper straight to the projecting spot. Even if every candidate failed the check, the old code would put them all back into consideration. [Appendix D.4](https://arxiv.org/pdf/2612.49850v1#page=16)

The challenge agent traced the failure to the fourth command to open the gripper. The right edge of the foot was at x = 4.75 mm. Because the blocks weigh the same, averaging the centers of the beam and the two blocks on it gives the horizontal position of their combined center of mass. With the projecting block in place, that average was (0 − 13 + 34.5) / 3 = 7.17 mm. The load would act about 2.4 mm beyond the edge. The two simulated trials measured 2.46 and 2.51 mm outside. [Appendix D.2](https://arxiv.org/pdf/2612.49850v1#page=15)

Putting the cap at x = −18 mm first changes the average to −10.33 mm. Adding the projecting block next brings it to +0.875 mm, still 3.875 mm inside the right edge. The cap stays in the finished structure. It does double duty as a counterweight while the gripper returns.

{% assign margin_figure = page.figures[2] %}{% include paper-figure.html figure=margin_figure lang="en" %}

The policy agent extended the check to the last spot. If no spot passed, the revised planner looked one layer up. An upper block needed all its supports in place and at least 8 mm of estimated release clearance in a grasp orientation for it and for each pending placement below. The planner checked that the stack would balance immediately after the upper block and again after at least one return move. If no upper candidate qualified, the planner fell back to the current layer, ranking candidates by obstruction and travel cost. [Code changes, Appendix D.4](https://arxiv.org/pdf/2612.49850v1#page=16)

The new layer sequence was **1 → 2 → 3 → 4 → 3**. At the start of withdrawal, 460 ms after the fourth opening command, the maximum tilt above the foot had been 16.35° and 16.86° on the two layouts. The first edit brought it down to 0.025° and 0.015° and passed both trials. The version saved at round end also changed pick priorities. The authors used a later, fourth-round version for the independent interventions. [Table A5](https://arxiv.org/pdf/2612.49850v1#page=15) · [Appendix D.5](https://arxiv.org/pdf/2612.49850v1#page=16)

## Findings

### Which practice tasks changed the planner?

Every preset or randomly drawn target allowed every layer-by-layer order. Of the 48 targets submitted by the self-directed agents, seven allowed only some orders and 13 allowed none. In all six runs, the first target with no feasible order of this kind appeared in the same round as the first saved program that allowed an early counterweight. This happened four times in round two and twice in round three. Counting repeated probes and targets the agents never submitted, self-directed practice exposed 105 failures in 192 probes. The preset and random groups saw nine failures in 192 probes. On new layouts of the loose blocks, the programs entering their respective rounds completed 8/48 submissions and the programs leaving them completed 48/48. These were familiar designs. [Table 1 and Fig. 3](https://arxiv.org/pdf/2612.49850v1#page=4) · [Table A4](https://arxiv.org/pdf/2612.49850v1#page=14)

Routine tests tell a different story. All 13 programs passed all eight unseen routine tasks and the four original benchmarks. On the eight new tasks, mean action time fell from 77.5 seconds for D0 to 60.9 for preset practice and 65.7 for random practice. The one-agent and two-agent groups took 78.3 and 74.9 seconds. A team selecting by speed on these tasks would have picked the preset group. [Appendix C.2](https://arxiv.org/pdf/2612.49850v1#page=14)

### Would the code change its mind if the support moved?

In the independent MotrixSim tests, each frozen program received target geometry, 640 × 480 overhead color frames, calibration, joint angles and jaw state. It could send joint trajectories at 100 Hz and command the gripper. The simulator kept its true block poses hidden. After withdrawal an independent scorer aligned the stack in the plane, matched the blocks and checked their supports, height, angles and position. Each block had to be within 6 mm in the plane and drift could not exceed 1 mm over the final half second. A stop, exception or timeout at 600 seconds counted as failure. [Appendix B.3](https://arxiv.org/pdf/2612.49850v1#page=13)

The authors designed four unfamiliar pairs. Each pair shared one starting layout of loose blocks. One geometric parameter changed between the at-risk target and its control. On Two rails, moving the foot from x = −7.75 to +2 mm made every layer-by-layer order statically feasible. Each program tried each target once, giving 13 × 8 = 104 trials. [Fig. 4 and Table 2](https://arxiv.org/pdf/2612.49850v1#page=5) · [Tables A6–A7](https://arxiv.org/pdf/2612.49850v1#page=17)

{% assign pairs_figure = page.figures[3] %}{% include paper-figure.html figure=pairs_figure lang="en" %}

| Simulation · initial transfer | D0–D2 at risk | D3 at risk | D4 at risk | All controls |
| --- | ---: | ---: | ---: | ---: |
| Two feet | 0/7 | 3/3 | 3/3 | 0/13 |
| Two rails | 0/7 | 2/3 | 3/3 | 13/13 |
| Return overhang | 0/7 | 2/3 | 2/3 | 13/13 |
| Split supports | 0/7 | 0/3 | 0/3 | 13/13 |
| [Total, Table 2](https://arxiv.org/pdf/2612.49850v1#page=5) | 0/28 | 7/12 | 8/12 | 39/52 |

The first results column pools D0 with three D1 and three D2 programs. They completed 0/28 at-risk builds. The six self-directed programs completed 15/24, a gap of 62.5 percentage points. The gap compares groups of programs on four structures, each tried on a single layout.

On Two feet and Two rails, an extra supporting block moved the critical choice to step five. All six self-directed planners put the cap first in all 12 at-risk trials and finished the lower layer first in all 12 controls. That reversal makes a fixed instruction to place the fourth block high an unlikely explanation. Yet every Two feet control tipped within 120–150 ms despite a positive static margin. On Split supports either top block would tip the beam. Moving both posts 5 mm and the right top block 4 mm in the opposite direction admits a static solution within tolerance. No planner completed it. [§5.1](https://arxiv.org/pdf/2612.49850v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.49850v1#page=17)

### Why did 15 out of 24 become 16 out of 18?

The authors kept the three pairs on which at least one planner succeeded at risk. They reran each of the six self-directed programs and a modified copy on the same scenes. Omitting Split supports removed six failures. One more outcome changed on replay. With D3-03 the Two rails stack tipped in the initial trial and stood in the rerun with the same picks, layer order and grasp classes. The initial overhead images differed slightly. The full programs reproduced 35 of 36 results across at-risk targets and controls. Their at-risk score on these three structures was 16/18, falling to 0/18 after the interventions. Both versions completed the same 12 of 18 controls. [Table 3](https://arxiv.org/pdf/2612.49850v1#page=6) · [Appendix G.3](https://arxiv.org/pdf/2612.49850v1#page=19)

| Matched simulation reruns | Change to the copy | At risk, full → copy | Control, full → copy |
| --- | --- | ---: | ---: |
| Two feet | Finish the lowest layer first | 6/6 → 0/6 | 0/6 → 0/6 |
| Two rails | Finish the lowest layer first | 6/6 → 0/6 | 6/6 → 6/6 |
| Return overhang | Restore relative positions | 4/6 → 0/6 | 6/6 → 6/6 |

For the first two structures, the authors left position adjustments active and restricted the next placement to the lowest unfinished layer. The modified programs placed the outer block fifth in all twelve at-risk trials. Maximum tilt passed 5° within 90–120 ms of opening. In the full runs it stayed below 0.22° for the next second. The restriction could also change earlier picks and grasps. One Two rails comparison diverged on the first pick. [Fig. 5](https://arxiv.org/pdf/2612.49850v1#page=6) · [Table A9](https://arxiv.org/pdf/2612.49850v1#page=18) · [Appendix G.3](https://arxiv.org/pdf/2612.49850v1#page=19)

On Return overhang the cap rests on the projecting block itself. The robot has to release that block first. Here the authors removed relative offsets while preserving the planned centroid and orientation. Both versions used the same pick order, placement order and grasp types. With offsets, D3-01 brought the support and load toward each other. At the fourth opening command the simulated load center lay 5.91 mm inside the edge, compared with 2.17 mm outside without offsets. This intervention also removed clearance adjustments. Of the 16 lost successes, 12 came from restricting the order and four from removing relative offsets. [Fig. 6](https://arxiv.org/pdf/2612.49850v1#page=7) · [Appendix F.3](https://arxiv.org/pdf/2612.49850v1#page=18) · [Table A10](https://arxiv.org/pdf/2612.49850v1#page=19)

### What survived the move to PiPER?

The authors deployed D0 and the final programs from the first D3 and D4 runs unchanged. The arm used the overhead camera and robot feedback. A wrist camera recorded the trials. No language model ran on the robot. Each program attempted each at-risk structure three times and each control once. The hardware criterion was that the completed structure stood after withdrawal. The paper reports no corresponding measurement of the 6 mm simulation tolerance on hardware. [§6 and Table 4](https://arxiv.org/pdf/2612.49850v1#page=7) · [Appendix H.1](https://arxiv.org/pdf/2612.49850v1#page=20)

| Physical PiPER · 24 trials | Two rails at risk | Return overhang at risk | Both controls |
| --- | ---: | ---: | ---: |
| Starting controller D0 | 0/3 | 0/3 | 2/2 |
| One agent D3-01 | 3/3 | 2/3 | 2/2 |
| Two agents D4-01 | 2/3 | 0/3 | 2/2 |

{% assign robot_figure = page.figures[4] %}{% include paper-figure.html figure=robot_figure lang="en" %}

Across both at-risk targets, D0 finished 0/6 builds and the two revised programs together finished 7/12, a gap of 58.3 percentage points. D3-01 supplied five of those successes, including both on Return overhang.

On Two rails, D4-01 executed layers 1 → 2 → 2 → 3 → 4 → 3 at risk and 1 → 2 → 2 → 3 → 3 → 4 on the control. On Return overhang, D3-01 commanded the foot and rails to move 4 mm each in opposite directions. With the rail midpoint as the origin, the foot center moved from −7.25 to +0.75 mm. Add half its width, 12.85 mm, then subtract the load position of 8 mm. The planned margin goes from −2.4 to +5.6 mm. [Appendix H.2](https://arxiv.org/pdf/2612.49850v1#page=20) · [Appendix H.3](https://arxiv.org/pdf/2612.49850v1#page=21)

On D3-01’s second attempt the stack fell at the fourth release. On attempt three it stayed up to receive the cap. Both commands predicted the same +5.6 mm margin. The authors did not measure where the blocks actually touched at release, leaving placement error and disturbance from the opening gripper as possible explanations. [Fig. A3](https://arxiv.org/pdf/2612.49850v1#page=21)

{% assign release_figure = page.figures[5] %}{% include paper-figure.html figure=release_figure lang="en" %}

## Further Analysis

To test whether a planner learned when to change order, I would give it two builds that differ only in the location of a support and record its choice even if the stack later falls.

**Limitation (authors).** Every preset and random target allowed layer-by-layer assembly. Each unfamiliar pair shared just one simulated layout. [Limitations](https://arxiv.org/pdf/2612.49850v1#page=8)

**Proposed check.** Give a fresh group a fixed set matched for the number of targets with no feasible layer-by-layer order, hold the model and trial budget constant, then compare order reversals and completed builds on several new layouts per support pair.

### Related Papers

- [How SCALPEL checks what the next action inherits after a change to the release code](/paper/p/2612.23648/)
- [How Recursive Sim-to-Real uses new joint logs to decide when to revise the simulator itself](/paper/p/2612.46234/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 다 쌓으면 안정적인 구조라도 마지막 블록을 올리기 전에 무너질 수 있다.
- **기여.** 언어 모델 에이전트가 이 문제가 드러나는 조립 과제를 시뮬레이션에서 직접 설계하고 기존 Python 제어 코드를 수정했다.
- **Novelty.** 완성된 구조의 균형만 검사할 수 있게 하고 조립 순서는 열어 뒀다. 에이전트는 위층 블록을 미리 가져와 아래층을 쌓는 동안 평형추로 쓸 수 있는 조건을 찾아냈다.
- **검증.** 처음 보는 구조 중 조립 도중 무너지기 쉬운 조건에서 수정 프로그램 6개가 시뮬레이션 24회 중 15회 성공했다. 초기 프로그램과 사전 지정·무작위 과제로 연습한 프로그램 6개는 28회 모두 실패했다.
- **한계.** 실제 로봇에는 수정 프로그램 중 2개만 옮겼다. 계획상 무게중심이 받침 안쪽에 같은 거리만큼 들어와도 한 번은 넘어지고 다음에는 버텼다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 어떤 시험을 남길까?

한 라운드에서 시뮬레이션 속 로봇은 10층 탑 쌓기에 네 번 도전해 모두 성공했다. 높이가 절반도 안 되는 다른 구조는 두 번 모두 실패했다. 에이전트는 두 시험을 다 남겼다. 높은 탑으로는 기존 능력을 유지하는지, 블록을 몇 번 더 공급해야 하는지 확인할 수 있었다. 작은 구조에서는 기존 제어기가 애초에 선택할 수 없는 동작이 드러났다. [§1과 Fig. 1](https://arxiv.org/pdf/2612.49850v1#page=1) · [부록 D.2](https://arxiv.org/pdf/2612.49850v1#page=15)

좁은 받침 위에 긴 블록 하나를 가로질러 보처럼 얹는다. 3층에 놓을 두 블록 중 하나는 받침 위쪽에 오고, 다른 하나는 오른쪽으로 길게 튀어나온다. 이렇게 한쪽이 받침 밖으로 뻗은 구조를 **overhang**이라고 한다. 마지막 블록인 **cap**은 3층 안쪽 블록 위에 올라간다. 안쪽 블록을 놓는 순간 이미 cap을 얹을 자리가 생긴다. 3층을 다 채우기 전에 cap을 올릴 수 있을까?

초기 Python 제어기 D0는 위쪽 카메라 영상에서 흩어진 블록을 찾고, 구조물을 세울 장소와 잡는 방법을 고르고, 장애물을 피한다. 한 층에 빈자리가 여러 곳이면 각 자리에서 블록을 얼마나 잘 받쳐 주는지 따져 우선순위를 정한다. 다음 층으로 올라가는 시점은 정해져 있다. 지금 쌓는 층을 다 채워야 한다. [§§1–3](https://arxiv.org/pdf/2612.49850v1#page=2)

### 시뮬레이션에 실제 로봇의 어떤 정보를 옮겼나

실험에는 gripper가 달린 6축 PiPER 로봇 팔과 크기가 78.1 × 25.7 × 15.0 mm로 같은 나무 블록을 썼다. 저자들은 블록 6개로 탑을 쌓을 때 실제 로봇에 보낸 명령을 기록한 시각에 맞춰 MotrixSim에서 재생했다. 관절 응답 시간을 조정하고 gripper에 추가한 지연을 84 ms에서 44 ms로 줄였다. 장면의 외관도 손봤다. 마찰과 블록 밀도, 파지력 상한은 고정했다. 별도로 남겨 둔 탑 기록에서 공구 중심점 위치의 RMSE는 4.045 mm에서 3.485 mm로 줄었다. 두 기록에 overhang은 한 번도 등장하지 않았다. [§3](https://arxiv.org/pdf/2612.49850v1#page=2) · [부록 A, Table A1](https://arxiv.org/pdf/2612.49850v1#page=12)

여기서 연습 과제를 어디서 얻느냐가 중요하다. [RePract는 조립 후 측정한 오차를 바탕으로 복구 연습을 설계한다](/paper/p/2612.18043/). 이 연구에서 보정에 쓴 탑 기록에는 overhang이 무너지는 사례가 없었다. 에이전트에게는 기존 제어 코드를 읽고 약점이 드러날 구조를 직접 찾을 기회가 있었다. [관련 연구 §2](https://arxiv.org/pdf/2612.49850v1#page=2)

{% assign loop_figure = page.figures[1] %}{% include paper-figure.html figure=loop_figure lang="ko" %}

### 다음에 무엇을 쌓을지 누가 정하나

네 그룹 모두 D0에서 시작하고 언어 모델은 gpt-6.3-astra, 추론 설정은 xhigh로 통일했다. 그룹마다 네 라운드로 구성된 실험을 독립적으로 세 번 진행했다. D1은 미리 정한 목표 8개를 반복했고 D2는 네 가지 구조 유형에서 무작위로 뽑았다. D3에서는 에이전트 하나가 과제 설계와 코드 수정을 함께 맡았다. D4에서는 두 에이전트가 일을 나눠 목표와 메모, 실행 기록을 공유했다. 시연이나 평형추를 쓰는 요령은 어느 그룹에도 주지 않았다. [§3](https://arxiv.org/pdf/2612.49850v1#page=3) · [부록 B.2와 C.1](https://arxiv.org/pdf/2612.49850v1#page=13)

목표는 층별로 블록의 평면 좌표를 mm 단위로, 회전각을 도 단위로 적은 목록이다. 한 층의 높이는 15 mm다. 에이전트는 목표를 제안하기 전에 시도 횟수를 쓰지 않고도 완성 상태를 검사할 수 있다. 접촉 영역을 10% 줄인 뒤 각 꼭짓점에 위로 미는 힘을 배분해 모든 블록에서 무게와 회전 모멘트의 평형을 맞출 수 있는지 선형계획법으로 푼다. 완성 상태가 검사를 통과해도 거기까지 갈 순서는 여전히 찾아야 한다.

저자들은 사후 분석에서 한 층씩 마치는 모든 순서를 열거했다. 이번에는 접촉 영역을 그대로 두고 설계 좌표에 블록을 하나씩 놓을 때마다 균형을 검사했다. 19개짜리 탑은 가능한 순서 512가지가 전부 통과했다. 5개짜리 overhang은 두 가지 순서가 모두 탈락했다. [부록 B.1](https://arxiv.org/pdf/2612.49850v1#page=13) · [§4.1](https://arxiv.org/pdf/2612.49850v1#page=3)

각 라운드에서 먼저 기존 코드로 최대 8번 시험할 수 있다. 시도가 끝나면 영상, 점수, 100 Hz로 기록한 블록의 위치와 자세를 읽고 목표 두 개와 예상 실패 가능성, 메모를 제출한다. 코드 수정을 맡은 에이전트는 제출한 목표나 공통 benchmark 네 가지에서 수정안을 최대 16번 시험한다. 수정한 소스 그대로 실행해 채점받은 기록이 있어야 다음 라운드로 넘길 수 있다. 이 조건을 충족하지 못하면 이전 코드가 남는다. 네 라운드 뒤에는 프로그램을 고정하고 독립 평가 점수를 에이전트에게 돌려주지 않았다. [§3과 Fig. 2](https://arxiv.org/pdf/2612.49850v1#page=3) · [Table A2](https://arxiv.org/pdf/2612.49850v1#page=13)

### 3층에 한 자리만 남았을 때

첫 사례의 탑과 overhang은 에이전트 둘이 협업한 첫 번째 실험 D4-01의 세 번째 라운드에서 나왔다. 이때는 코드가 이미 한 차례 이상 바뀌어 3층부터는 후보가 여럿일 때 블록을 올린 뒤의 평형을 검사했다. 한 층에 빈자리가 하나만 남으면 균형 검사를 건너뛰었다. 안쪽 블록을 놓는 순간 남은 후보는 바깥쪽 한 곳뿐이어서 gripper는 그대로 그곳으로 향했다. 후보가 여럿이어도 모두 평형 검사에서 떨어지면 전부 다시 후보로 살리는 예외 처리도 있었다. [부록 D.4](https://arxiv.org/pdf/2612.49850v1#page=16)

과제 설계 에이전트는 네 번째로 gripper를 열라는 명령을 보낸 시점을 살폈다. 받침의 오른쪽 끝은 x = 4.75 mm다. 블록마다 무게가 같으므로 받침 위의 보와 그 위 두 블록의 중심 좌표를 평균하면 이들이 함께 만드는 무게중심을 구할 수 있다. 바깥쪽 블록을 놓으면 (0 − 13 + 34.5) / 3 = 7.17 mm다. 받침 끝에서 약 2.4 mm 밖이다. 두 시뮬레이션에서 측정한 무게중심은 각각 2.46 mm, 2.51 mm 밖에 있었다. [부록 D.2](https://arxiv.org/pdf/2612.49850v1#page=15)

먼저 x = −18 mm에 cap을 얹으면 평균은 −10.33 mm가 된다. 그 뒤 바깥쪽 블록까지 놓아도 +0.875 mm라서 받침 오른쪽 끝보다 3.875 mm 안쪽이다. 완성된 구조에 남을 cap이 gripper가 돌아오는 동안 평형추 역할까지 해 준다.

{% assign margin_figure = page.figures[2] %}{% include paper-figure.html figure=margin_figure lang="ko" %}

코드를 고치는 에이전트는 마지막 빈자리까지 검사하도록 바꿨다. 안정적인 자리가 없으면 planner가 한 층 위를 살핀다. 위층 후보를 받칠 블록은 모두 놓여 있어야 한다. 위층 블록과 아래층에 남은 각 자리에는 적어도 한 방향으로 잡았을 때 블록을 놓을 여유 공간이 8 mm 이상 확보돼야 한다. 이어 위층 블록을 놓은 직후에도, 아래층에 돌아와 남은 자리 중 한 곳을 채운 뒤에도 균형을 유지할 수 있는지 확인한다. 위층에서 조건을 만족하는 후보를 찾지 못하면 현재 층의 후보를 복원해 장애물과 이동 비용을 따져 순위를 정한다. [코드 변경 내역, 부록 D.4](https://arxiv.org/pdf/2612.49850v1#page=16)

수정된 코드는 **1 → 2 → 3 → 4 → 3층** 순으로 블록을 놓았다. 네 번째 열기 명령을 보내고 460 ms 뒤 gripper가 물러나기 시작할 때, 기존 코드로는 받침 위 블록 중 가장 많이 기운 블록의 각도가 두 배치에서 16.35°와 16.86°였다. 첫 수정으로 0.025°와 0.015°까지 줄었고 두 시도 모두 성공했다. 라운드 끝에 저장한 버전은 어떤 블록을 먼저 집을지도 수정했다. 이후 독립 평가에서 특정 기능을 끄는 데 쓴 코드는 네 번째 라운드까지 마친 최종본이다. [Table A5](https://arxiv.org/pdf/2612.49850v1#page=15) · [부록 D.5](https://arxiv.org/pdf/2612.49850v1#page=16)

## 분석 결과

### 어떤 과제를 만났을 때 코드가 바뀌었나

사전 지정 과제와 무작위 과제는 모두 한 층씩 채우는 순서라면 어느 순서로 놓아도 평형 검사를 통과했다. 에이전트가 직접 설계해 제출한 48개 중 7개는 일부 순서만 가능했고 13개는 가능한 순서가 하나도 없었다. 독립 실험 여섯 번 모두에서 층별 조립이 불가능한 첫 과제가 나온 라운드와 위층 블록을 평형추로 쓸 수 있는 코드가 처음 저장된 라운드가 일치했다. 네 번은 두 번째, 두 번은 세 번째 라운드였다. 반복 시험과 제출하지 않은 과제까지 포함해 코드를 고치기 전 시험에서 실패를 만난 횟수는 과제를 직접 고른 그룹이 192회 중 105회, 사전 지정과 무작위 그룹을 합쳐 192회 중 9회였다.

같은 48개 목표를 두고 집어 올릴 블록들의 초기 배치만 새로 바꿨다. 각 목표를 제출한 라운드가 시작될 때의 코드는 8/48, 끝날 때의 코드는 48/48에 성공했다. 연습 중 한 번 본 구조를 다시 쌓은 결과다. [Table 1과 Fig. 3](https://arxiv.org/pdf/2612.49850v1#page=4) · [Table A4](https://arxiv.org/pdf/2612.49850v1#page=14)

일상적인 과제에서는 다른 장점이 드러났다. 처음 보는 기본 과제 8개와 기존 benchmark 4개를 프로그램 13개가 모두 통과했다. 새 기본 과제 8개에서 평균 동작 시간은 D0가 77.5초, 사전 지정 그룹이 60.9초, 무작위 그룹이 65.7초였다. 과제를 직접 고른 단일 에이전트와 두 에이전트 그룹은 각각 78.3초와 74.9초였다. 여기서 속도를 기준으로 골랐다면 사전 지정 그룹이 앞섰을 것이다. [부록 C.2](https://arxiv.org/pdf/2612.49850v1#page=14)

### 받침을 옮기면 같은 코드가 다른 결정을 내릴까?

MotrixSim 독립 평가에서 고정된 프로그램은 목표 구조, 위에서 본 640 × 480 컬러 영상, 보정 정보, 관절각, gripper 상태를 받는다. 관절 궤적을 100 Hz로 보내고 gripper를 열거나 닫을 수 있다. 시뮬레이터가 아는 블록의 실제 위치와 자세는 제공하지 않는다. gripper가 물러나면 독립 채점기가 완성된 구조를 평면에서 정렬하고 블록을 하나씩 대응시켜 지지 관계와 높이, 각도, 위치를 검사한다. 블록별 평면 위치 오차는 6 mm 이내여야 하고 마지막 0.5초 동안 움직인 거리는 1 mm 이하여야 한다. 중단, 예외, 600초 시간 초과도 실패에 포함한다. [부록 B.3](https://arxiv.org/pdf/2612.49850v1#page=13)

저자들은 처음 보는 구조 네 쌍을 설계했다. 한 쌍 안에서 바닥에 흩어진 블록의 초기 배치는 고정하고 목표 구조의 기하 변수 하나만 바꿔 붕괴 위험 조건과 대조 조건을 만들었다. 예를 들어 Two rails에서 받침을 x = −7.75 mm에서 +2 mm로 옮기면 한 층씩 채우는 모든 순서가 정적으로 가능해진다. 각 프로그램이 각 목표에 한 번씩 도전해 총 13 × 8 = 104회다. [Fig. 4와 Table 2](https://arxiv.org/pdf/2612.49850v1#page=5) · [Tables A6–A7](https://arxiv.org/pdf/2612.49850v1#page=17)

{% assign pairs_figure = page.figures[3] %}{% include paper-figure.html figure=pairs_figure lang="ko" %}

| 시뮬레이션 첫 평가 | D0–D2 위험 조건 | D3 위험 조건 | D4 위험 조건 | 전체 대조 조건 |
| --- | ---: | ---: | ---: | ---: |
| Two feet | 0/7 | 3/3 | 3/3 | 0/13 |
| Two rails | 0/7 | 2/3 | 3/3 | 13/13 |
| Return overhang | 0/7 | 2/3 | 2/3 | 13/13 |
| Split supports | 0/7 | 0/3 | 0/3 | 13/13 |
| [합계, Table 2](https://arxiv.org/pdf/2612.49850v1#page=5) | 0/28 | 7/12 | 8/12 | 39/52 |

첫 번째 결과 열은 D0 하나와 D1, D2 각 세 개를 합친 값이다. 위험 조건에서 이들이 0/28, 과제를 직접 설계한 여섯 프로그램이 15/24에 성공해 success rate 차이는 62.5%p다. 구조 네 가지마다 초기 배치 한 개씩을 두고 여러 프로그램을 비교한 수치다.

Two feet와 Two rails에서는 아래에 블록이 하나 더 들어가 결정적인 선택이 다섯 번째로 밀렸다. 과제를 직접 설계한 여섯 프로그램은 위험 조건 12회 모두 cap을 먼저 놓았고 대조 조건 12회 모두 아래층부터 마쳤다. 네 번째에는 무조건 위층으로 가라는 고정 규칙으로는 설명하기 어려운 결과다. 다만 Two feet의 대조 조건은 무게중심이 정적으로 받침 안쪽에 있었는데도 모두 120–150 ms 안에 기울었다.

Split supports에서는 맨 위 블록 둘 중 어느 쪽을 먼저 놓아도 보가 기운다. 기둥 두 개를 5 mm 옮기고 오른쪽 맨 위 블록을 반대로 4 mm 옮기면 허용 오차 안에서 정적 평형을 유지하는 해가 생긴다. 실제로 이 구조의 위험 조건을 완성한 프로그램은 하나도 없었다. [§5.1](https://arxiv.org/pdf/2612.49850v1#page=5) · [부록 E](https://arxiv.org/pdf/2612.49850v1#page=17)

### 15/24가 재실행에서 16/18이 된 이유

저자들은 위험 조건에서 하나 이상의 프로그램이 성공한 세 쌍만 남겼다. 과제를 직접 고른 프로그램 6개에 대해 각각 원본과 특정 기능을 끈 복사본을 같은 장면에서 실행했다. Split supports가 빠지면서 실패 여섯 건이 제외됐다. 다시 실행하자 결과 하나가 더 바뀌었다. D3-03으로 Two rails를 처음 쌓을 때는 구조물이 넘어졌다. 같은 블록을 같은 순서와 방식으로 잡아 같은 층 순서로 놓았는데 재실행에서는 성공했다. 초기 카메라 영상에 약간의 차이가 있었다. 위험 조건과 대조 조건을 합쳐 원본 프로그램의 첫 결과 36건 중 35건이 재현됐다. 이 세 구조의 위험 조건에서는 원본이 16/18에 성공하고 기능을 끈 복사본이 0/18에 그쳤다. 대조 조건에서는 두 버전 모두 같은 12/18에 성공했다. [Table 3](https://arxiv.org/pdf/2612.49850v1#page=6) · [부록 G.3](https://arxiv.org/pdf/2612.49850v1#page=19)

| 시뮬레이션 재실행 | 복사본에 준 제약 | 위험 조건 원본 → 복사본 | 대조 조건 원본 → 복사본 |
| --- | --- | ---: | ---: |
| Two feet | 아래층부터 완성 | 6/6 → 0/6 | 0/6 → 0/6 |
| Two rails | 아래층부터 완성 | 6/6 → 0/6 | 6/6 → 6/6 |
| Return overhang | 상대 위치를 설계값으로 복원 | 4/6 → 0/6 | 6/6 → 6/6 |

앞의 두 구조에서는 위치 조정 기능을 그대로 두고 다음 블록을 놓을 자리를 미완성 층 중 가장 낮은 층으로 제한했다. 복사본은 12회 모두 다섯 번째에 바깥쪽 블록을 놓았다. gripper를 여는 명령을 보낸 뒤 90–120 ms 안에 최대 기울기가 5°를 넘었다. 원본에서는 이후 1초 동안 0.22° 미만에 머물렀다. 순서를 제한하면 앞 단계에서 어떤 블록을 어떻게 집는지도 달라질 수 있다. Two rails의 한 비교에서는 첫 번째로 집은 블록부터 달랐다. [Fig. 5](https://arxiv.org/pdf/2612.49850v1#page=6) · [Table A9](https://arxiv.org/pdf/2612.49850v1#page=18) · [부록 G.3](https://arxiv.org/pdf/2612.49850v1#page=19)

Return overhang에서는 바깥으로 튀어나오는 블록 자체가 cap을 받친다. 그 블록부터 내려놔야 한다. 여기서는 계획한 전체 중심과 방향을 유지하면서 블록 사이의 상대 위치 조정값을 없앴다. 두 버전에서 집는 순서와 놓는 순서, 잡는 방식은 같았다. D3-01은 조정을 허용하면 받침과 하중을 서로 가까이 옮겼다. 네 번째 열기 명령 시점에 시뮬레이션에서 측정한 무게중심이 받침 끝의 5.91 mm 안쪽에 왔다. 조정을 없애면 2.17 mm 밖이었다. 이때 gripper에 여유 공간을 확보하는 위치 조정도 함께 제거됐다. 사라진 성공 16건 가운데 12건은 순서를 제한한 경우이고 4건은 상대 위치 조정을 없앤 경우다. [Fig. 6](https://arxiv.org/pdf/2612.49850v1#page=7) · [부록 F.3](https://arxiv.org/pdf/2612.49850v1#page=18) · [Table A10](https://arxiv.org/pdf/2612.49850v1#page=19)

### 실제 PiPER에서도 같은 판단을 내렸나

저자들은 초기 제어기 D0에 더해 D3와 D4의 첫 번째 실험에서 얻은 최종 프로그램을 재조정 없이 옮겼다. 위쪽 카메라 영상과 로봇의 피드백을 제어에 쓰고 손목 카메라로 실행을 기록했다. 로봇을 움직일 때 언어 모델을 호출하지 않았다. 각 프로그램은 구조마다 위험 조건에 세 번, 대조 조건에 한 번 도전했다. 실물에서는 gripper가 물러난 뒤 완성한 구조물이 서 있으면 성공으로 셌다. 시뮬레이션에서 적용한 6 mm 허용 오차를 실물에서도 측정했는지는 보고하지 않았다. [§6과 Table 4](https://arxiv.org/pdf/2612.49850v1#page=7) · [부록 H.1](https://arxiv.org/pdf/2612.49850v1#page=20)

| 실제 PiPER 총 24회 | Two rails 위험 조건 | Return overhang 위험 조건 | 두 대조 조건 |
| --- | ---: | ---: | ---: |
| 초기 제어기 D0 | 0/3 | 0/3 | 2/2 |
| 단일 에이전트 D3-01 | 3/3 | 2/3 | 2/2 |
| 두 에이전트 D4-01 | 2/3 | 0/3 | 2/2 |

{% assign robot_figure = page.figures[4] %}{% include paper-figure.html figure=robot_figure lang="ko" %}

두 구조의 위험 조건을 합치면 D0가 0/6, 수정 프로그램 두 개가 7/12에 성공해 success rate 차이는 58.3%p다. Return overhang에서 기록한 두 번을 포함해 일곱 번 중 다섯 번이 D3-01에서 나왔다.

Two rails에서 D4-01이 블록을 놓은 층 순서는 위험 조건에서 1 → 2 → 2 → 3 → 4 → 3, 대조 조건에서 1 → 2 → 2 → 3 → 3 → 4였다. Return overhang에서 D3-01은 받침과 레일을 반대 방향으로 각각 4 mm 옮기라고 명령했다. 레일의 중간점을 원점으로 보면 받침 중심이 −7.25 mm에서 +0.75 mm로 움직인다. 여기에 받침 폭의 절반인 12.85 mm를 더하고 하중의 중심 좌표 8 mm를 빼면 받침 끝에서 안쪽으로 얼마나 여유가 남는지 알 수 있다. 이렇게 명령값으로 계산한 **support margin**은 −2.4 mm에서 +5.6 mm로 커졌다. [부록 H.2](https://arxiv.org/pdf/2612.49850v1#page=20) · [부록 H.3](https://arxiv.org/pdf/2612.49850v1#page=21)

D3-01의 두 번째 시도에서는 네 번째 블록을 놓을 때 구조물이 무너졌다. 세 번째 시도에서는 cap을 올릴 때까지 버텼다. 두 번 모두 명령값으로 계산한 여유는 +5.6 mm였다. 저자들은 gripper를 여는 순간 블록이 실제로 어디에서 맞닿았는지 측정하지 않았다. 처음부터 위치가 어긋났는지, gripper가 열리며 블록을 건드렸는지 구분할 근거가 남아 있지 않다. [Fig. A3](https://arxiv.org/pdf/2612.49850v1#page=21)

{% assign release_figure = page.figures[5] %}{% include paper-figure.html figure=release_figure lang="ko" %}

## 추가 분석

필자라면 planner가 순서를 바꿀 조건을 익혔는지 확인하기 위해 받침 위치만 다른 구조를 쌍으로 시험하고, 구조물이 나중에 무너지더라도 어떤 순서를 선택했는지 따로 기록하겠다.

**한계(저자).** 사전 지정 과제와 무작위 과제는 전부 아래층부터 완성할 수 있었다. 시뮬레이션에서는 처음 보는 구조 한 쌍마다 초기 배치를 한 가지만 시험했다. [한계](https://arxiv.org/pdf/2612.49850v1#page=8)

**확인 제안.** 층별 조립이 불가능한 과제 수를 맞춘 고정 과제 묶음을 새 그룹에 주고 모델과 시도 횟수를 통일한 다음, 받침 위치가 다른 각 쌍을 여러 새 배치에서 시험해 순서를 바꾼 횟수와 완성 횟수를 비교해 보자.

### 관련 논문

- [SCALPEL이 물체를 내려놓는 코드를 고친 뒤 다음 동작에 넘길 상태를 검사하는 방법](/paper/p/2612.23648/)
- [Recursive Sim-to-Real이 새 관절 기록으로 시뮬레이터 자체를 고칠 시점을 판단하는 방법](/paper/p/2612.46234/)
