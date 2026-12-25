---
layout: paper-brief
nav_exclude: true
section: paper
title: "ProDigi: Towards Generalized Dexterous Manipulation with Agentic Policies"
description: "ProDigi lets GPT-6.3 Astra write its own control code for a 57-joint two-handed robot. Without that preparation it solved 91 of 120 simulated tasks, not 113."
paper_id: arxiv:2612.41434
permalink: /paper/p/2612.41434/
comment_id: paper-2612.41434
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Sooyoung Kim", "Nicolas Dickenmann", "Sai Haneesh Allu", "Daniel Wu", "Jack Xu", "Ankit Goyal"]
affiliations: ["Proception AI"]
venue: "arXiv preprint (cs.RO), technical report"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41434v1
aliases: ["ProDigi", "RoboLab-Dex"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41434v1
  - label: "Repository (video; code pending)"
    url: https://github.com/Proception-AI/pro-digi
summary: "ProDigi gives a coding agent a one-time preparation phase to write and test its own perception, planning and grasping code, then has it plan each second of motion for all 57 joints of a two-handed robot. It solved 113 of 120 simulated RoboLab-Dex tasks with preparation and 91 without, and 12 of 15 trials on the physical robot succeeded."
summary_ko: "ProDigi는 과제를 보기 전에 agent가 perception·motion planning·grasping 코드를 직접 쓰고 시험하게 한 뒤, 양손 로봇의 관절 57개가 1초 동안 따를 목표를 매번 계획하게 한다. 시뮬레이션 RoboLab-Dex 120개 과제에서 준비를 거치면 113개, 준비 없이는 91개를 풀었고 실물 로봇에서는 15회 중 12회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.dexterous-manipulation, topic.robot-manipulation, contribution.method, contribution.benchmark, contribution.empirical-analysis, artifact.policy, artifact.benchmark-suite, family.vlm, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.self-verification, agent.replanning, trainstage.training-free, goal.generalization]
featured_tags: [system.rua, eef.dexterous-hand, armcount.bimanual, agent.code-generation, probe.controlled-ablation]
conditions:
  - label: "ProDigi baseline · GPT-6.3 Astra, medium effort · simulated Proception 1 (two arms, two ProHands, 3-joint waist) · RoboLab-Dex, 120 tasks × 1 episode, seed 0 · Newton physics, Isaac Sim rendering"
    source: "§§2–3.2, Figs. 2–4, Table 1, Appendices A–C"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, agent.skill-library, evalenv.simulation, sim.isaac-sim, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.pick-and-place, modality.language, cameraview.multi-view, action.joint-position, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.forearm, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "ProDigi · physical Proception 1 · five tasks × 3 recorded trials, zero-shot · 12/15"
    source: "§3.2, Table 2, Fig. 1"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, scenario.multi-stage, task.pick-and-place, task.insertion, object.articulated-object, modality.language, cameraview.multi-view, action.joint-position, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.forearm, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Ablation · no preparation with the full toolset (91/120) and preparation with reduced tools (109/120)"
    source: "§4, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, agent.skill-library, agent.code-generation, agent.tool-use, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Ablation · latest observation sample only, head camera only, both wrist cameras only"
    source: "§4, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.sensor-dropout, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.forearm, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Ablation · three waist targets fixed at zero (69/120) · onion, banana and mustard episodes"
    source: "§4, Table 3, Fig. 7, Appendix E"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.pick-and-place, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Ablation · action horizon of 32 steps (2.13 s) instead of 15 steps (1.00 s)"
    source: "§4, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, action.joint-position, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Controller access · agent-written code run by execute_controller, fixed 15 or flexible 1–30 commands · lime grasp check at a 44 mm fingertip gap"
    source: "§2.4, Fig. 6, §4, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, action.policy-code, role.controller, execution.closed-loop, execution.event-triggered-control, agent.code-generation, agent.self-verification, agent.failure-recovery, agent.replanning, task.grasping, task.regrasping, task.pick-and-place, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Model version (Astra 6, 6.2, 6.3 at medium effort) and reasoning effort (low, medium, high with Astra 6.3) · each setup prepared separately"
    source: "§4.1, Table 4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "ProDigi on the RoboLab Franka Panda · control code newly prepared by GPT-6.3 Astra · same 120 tasks, 67/120"
    source: "§4.2, Table 5, Fig. 8"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Published RoboLab-120 entries, default instructions · silos-0 89.2%, AMP1 86.0%, Astranomy Agentic 74.8%, CamUVA-Cosmos3-Nano 66.8%, TG-WGI-RSI 61.0%, Cosmos3-Nano + ARC 48.8% · single Franka Panda, trial counts vary"
    source: "Table 1 and its footnote"
    tags: [methodrole.baseline, modelname.cosmos, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Scoring review · three baseline episodes marked failed by RoboLab corrected (110 → 113 of 120) · same three tasks reviewed in every configuration"
    source: "§3.1, §3.2, Table 1 footnote"
    tags: [probe.re-evaluation, protocol.manual-rating, protocol.automated-scoring, issue.metric-validity, evalenv.simulation, metric.success-rate]
  - label: "Bowl stacking on the physical robot · clearance check of 33 poses before a reach · planned 18.6 mm, recorded 30.8 mm"
    source: "§2.3, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.pick-and-place, agent.tool-use, agent.self-verification, protocol.qualitative-demo]
  - label: "Shape sorting on the physical robot · agent messages after a missed grasp and a stuck cube"
    source: "§5, Fig. 9, Appendix D"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.insertion, task.regrasping, agent.failure-recovery, agent.replanning, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.41434/images/prodigi-fig2-overview.png
    alt:
      en: "Two-panel diagram. In the top panel Codex turns a robot model and predefined tools into a workspace with custom tools. In the bottom panel it reads three camera views and 57 joint angles and sends movements to the robot."
      ko: "위 칸에서 Codex가 로봇 모델과 기본 도구로 자체 도구를 만들어 workspace에 저장하고, 아래 칸에서 카메라 영상 세 개와 관절 각 57개를 받아 로봇에 동작을 보내는 구성도."
    caption:
      en: "Read the top panel first. Preparation runs once per configuration and leaves a workspace holding files the agent wrote, such as grasp.py and vision.py. The bottom panel is the loop that repeats during a task. The external view on the right is hidden from the agent."
      ko: "위 칸부터 읽는다. 준비는 설정마다 한 번 실행되고, grasp.py와 vision.py처럼 agent가 직접 쓴 파일이 workspace에 남는다. 아래 칸은 과제 중에 반복되는 순환이다. 오른쪽의 외부 시점 영상은 agent에게 보이지 않는다."
    locator: "Fig. 2"
    source: https://arxiv.org/html/2612.41434v1#S2.F2
  - image: /paper/p/2612.41434/images/prodigi-fig4-action-space.png
    alt:
      en: "Six poses of the robot during the banana episode above a grid showing how strongly each of seven joint groups moved in each of 87 commands."
      ko: "바나나 episode에서 로봇의 자세 여섯 개와, 명령 87개 각각에서 관절 묶음 일곱 개가 얼마나 움직였는지 나타낸 격자."
    caption:
      en: "Each column is one of the 87 commands, and a stronger teal means a larger change in commanded angle. Compare the Right hand row with the rows around it. The 20 hand joints move mainly in Reach, late in Close and at the very end of Release, while the arm and waist carry the rest."
      ko: "열 하나가 명령 87개 중 하나이고 청록색이 짙을수록 명령한 각도의 변화가 크다. Right hand 행을 위아래 행과 비교해 보자. 손 관절 20개는 주로 Reach, Close의 후반, Release의 맨 끝에서 움직이고 나머지 구간은 팔과 허리가 맡는다."
    locator: "Fig. 4"
    source: https://arxiv.org/html/2612.41434v1#S2.F4
  - image: /paper/p/2612.41434/images/prodigi-fig6-lime-grasp-check.png
    alt:
      en: "Four moments of a simulated lime pickup above a plot of fingertip gap over time, with a dashed limit at 44 mm and two marked checks at 32.5 mm and 75.3 mm."
      ko: "시뮬레이션에서 라임을 집는 네 장면과, 44 mm 점선 한계와 32.5 mm·75.3 mm 두 검사 지점이 표시된 손끝 간격의 시간 그래프."
    caption:
      en: "The dashed line is the 44 mm limit, and the code compares the gap with it only at the two dots. Check 1 falls below the line and stops the movement. Check 2 sits above it, and the gap then stays near 75 mm until the fingers open over the plate."
      ko: "점선이 44 mm 한계이고 코드는 두 점에서만 간격을 한계와 비교한다. Check 1은 선 아래에 있어 동작을 멈춘다. Check 2는 선 위에 있고, 이후 간격은 접시 위에서 손가락이 벌어질 때까지 75 mm 근처에 머문다."
    locator: "Fig. 6"
    source: https://arxiv.org/html/2612.41434v1#S2.F6
  - image: /paper/p/2612.41434/images/prodigi-fig7-waist-onion.png
    alt:
      en: "Two rows of five frames from the onion task. The upper row has a movable waist and ends in success. The lower row has a fixed waist and ends with fruit scattered across the table."
      ko: "양파 과제의 장면 다섯 개씩 두 줄. 위는 허리가 움직여 성공하는 실행이고 아래는 허리를 고정해 과일이 탁자에 흩어지는 실행."
    caption:
      en: "Both rows show the same task and the same number of decisions, ten. In the upper row the robot bends forward and reaches the onion. In the lower row the waist is fixed, the hand takes the plate instead and the fruit scatters."
      ko: "두 줄은 같은 과제이고 결정 수도 10번으로 같다. 위에서는 로봇이 허리를 숙여 양파에 닿는다. 아래에서는 허리가 고정되어 손이 양파 대신 접시를 잡고 과일이 흩어진다."
    locator: "Fig. 7"
    source: https://arxiv.org/html/2612.41434v1#S4.F7
---

## At a Glance

- **Problem.** Coding agents that act as robot policies have mostly been shown on arms with parallel grippers. A two-handed robot with dexterous hands asks the agent to coordinate fingers, arms and a waist, and controlled tests of that case are scarce.
- **Contribution.** ProDigi plans motion for all 57 joints of the Proception 1 robot from camera images and joint angles. RoboLab-Dex puts the same robot into the 120 simulated tasks of RoboLab-120 so that versions of the agent can be compared.
- **Novelty.** Before it sees any task, the agent gets a one-time preparation phase. From a robot model, camera calibration and seven supplied tools, it writes and tests its own code for perception, motion planning and grasping.
- **Evidence.** With one simulated episode per task, ProDigi solved 113 of 120 tasks after three scoring corrections and 110 as scored by the benchmark. It solved 91 without preparation and 69 with the waist locked. On the physical robot, 12 of 15 trials succeeded.
- **Limitation.** The simulator pauses while the agent reasons, a median of 4 min 30 s per episode. Each configuration ran once per task with a single seed, and the 89.2% it is compared with was measured on a different robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Take one task from RoboLab-Dex: “Pick up the banana and place it in the bowl.” ProDigi runs GPT-6.3 Astra, a general-purpose model, inside the Codex coding agent. The model reads images and numbers, writes Python and calls tools, and what finally reaches the robot is a table of joint angles. The report describes no demonstrations and no change to the model’s weights. [§1][intro] · [§2][method]

### What the agent writes before it sees a task

In preparation the agent is told that it will control a robot and may build and test helpers for future tasks. It receives a model of the robot, the starting pose, the joint order and limits, and calibration for the head and wrist cameras. It can run shell commands and reach the public internet, and it gets no task instruction and no live image. [§2.1][prep] · [Appendix A][app-a]

Seven tools come with the harness, the software between the model and the robot. `triangulate_point` estimates a 3D point from matching pixels in calibrated views. Three checkers test wrist reachability, kinematic feasibility along a trajectory, and clearance between the moving robot and boxes that the agent supplies. `joint_feedback` compares measured joint angles with the previous commands, `submit_actions` sends a trajectory and waits for the next observation, and `finish_episode` asks for an early stop. With these the agent writes files of its own, and the report prints excerpts from seven. [Appendix A][app-a] · [Appendix B][app-b]

| File written by the agent | What the excerpt does |
| --- | --- |
| `bot.py` | Checks each row of 57 targets against joint limits, speed limits and feasible waist motion |
| `grasp.py` | Turns a requested pinch gap in millimetres into hand joint angles by interpolating a table |
| `profile_fit.py` | Fits the hand pose to a requested gap from points on the fingertip collision surfaces |
| `vision.py` | For a pixel in one camera, lists where the same point would fall in a second view at heights from −0.15 m to 0.25 m |
| `modelinfo.py` | Computes body and camera poses from joint angles with MuJoCo |
| `test_helpers.py` | Asserts that each hand reaches a top-down grasp within 1 mm of its target in the model |
| `QUICK.md` | Notes to itself on the coordinate system and camera views |

A later grasp can therefore start from a function that the agent fitted to the hand model before it had seen any object. The baseline agent finished preparation in 8 min 40 s. The authors saved its workspace and conversation, and each of the 120 tasks starts from a fresh copy, so the agent reuses its tools while nothing from one episode reaches the next. [§2.1][prep]

### One decision: four snapshots in, fifteen rows out

| Part of the cycle | What it contains |
| --- | --- |
| Observation | Four samples spaced four control ticks apart at 15 Hz, covering 0.8 s. Each holds a 640 × 360 head image, two 640 × 480 wrist images and 57 measured joint angles |
| Action | 15 rows sent at 15 Hz, one second of motion. Each row sets 57 joint targets: 5 arm, 2 wrist and 20 hand joints on each side, and 3 at the waist |
| Execution | ProDigi checks the targets and passes them to the controller. The robot runs the whole sequence before the agent sees anything new |
| Clock | The simulation pauses while the agent thinks. The banana task allows 50 simulated seconds from reset |
| End | RoboLab stops the episode when it detects success. The agent calls `finish_episode` only if it cannot safely continue |

Each wrist camera sits on its forearm, upstream of the two wrist joints, and keeps a close view of the hand. In the observation the report shows, the banana lies outside the head camera’s view and is clearly visible from the left wrist. The authors call the number of commands in a sequence the action horizon. Nothing is re-planned inside a sequence, so if an object slips partway through, the remaining commands still run. [§2.2][exec] · [Fig. 3][fig3] · [Appendix C][app-c]

{% assign banana = page.figures[1] %}{% include paper-figure.html figure=banana lang="en" %}

The banana episode took six decisions, labeled Reach, Align, Close, Lift, Transfer and Release, and 87 commands. The lower half of the figure shows which joint groups each decision moved. Reach moves the waist, both arms and the right hand together. Align is mostly the right arm. In Close the arm and wrist settle first, and the 20 joints of the right hand move in the second half. Lift uses the right arm and wrist, Transfer brings the waist back in, and the hand opens only in the last commands of Release. RoboLab registered success at 6.33 s of simulated time. [Fig. 4][fig4] · [Fig. 11a][fig11]

Six full sequences would make 90 commands, so the last one ended three short, as expected when RoboLab stops an episode on success (my calculation). The 6.33 s is simulated time only, and the time the model spends thinking between decisions is counted separately.

### Two checks the agent ran on itself

The first check happens before a movement, in a trial on the physical robot. After stacking three bowls, the robot had to reach past the stack for the last blue bowl. The agent estimated the position and size of the stack, modeled it as a box and ran the clearance tool on 33 poses along the planned reach. It predicted that the right palm would come within 18.6 mm of the box at the end. The recorded joint angles later put the palm 30.8 mm from the box, and the authors estimate that it was about 5 cm from the real rim of the top bowl. The first two distances are measured to the box that the agent itself estimated. [§2.3][verify] · [Fig. 5][fig5]

The second check happens during a movement. A separate tool, `execute_controller`, runs Python written by the agent while the robot moves. The code reads observations at 15 Hz and can adjust the next command or stop the movement so that the agent plans again. The example is a RoboLab episode in which the agent picks up a lime and places it on a plate, taken from the run where it could also choose its sequence length and observation samples. [§2.4][closed-loop] · [§4][ablation]

{% assign lime = page.figures[2] %}{% include paper-figure.html figure=lime lang="en" %}

The agent wrote a check that runs once, at the end of each lift. It measures the gap between the thumb and the index and middle fingertips. A gap under 44 mm indicates that the fingers have probably closed on nothing, and the controller then stops the movement. The first grasp came at 1.4 s. At 2.1 s the check read 32.5 mm, below the limit, so the controller stopped the movement and reported that the grip may be empty. The report says the agent adjusted its grasp, and the curve shows the fingers opening and closing again. At 4.1 s the second check read 75.3 mm, above the limit, and the movement continued. The gap stayed near 75 mm while the hand held the lime and widened as the fingers released it over the plate, which the figure marks at 6.4 s. [Fig. 6][fig6]

The report does not say how the gap is computed. Joint angles are the only hand-side measurement in an observation, so forward kinematics on those angles is the likely source (my reading). The check has a narrow job, one number against one limit at one moment per lift, and in this episode that was enough to tell an empty hand from a full one. [AgenDexGrasp’s frozen grasp controller](/paper/p/2612.37328/) watches the object instead, storing the centre of its point cloud in wrist coordinates at grip time and checking the drift every six control ticks. Neither system reads fingertip force.

## Evidence

### One episode per task, and two scores

RoboLab-120 is a simulated benchmark of 120 manipulation tasks that normally uses a single Franka Panda arm with a two-finger gripper. RoboLab-Dex keeps the tasks and instructions and swaps in a simulated Proception 1, with Newton simulating the physics and Isaac Sim rendering the camera images. The authors run one episode per task with seed 0. The baseline is GPT-6.3 Astra at medium reasoning effort with full preparation, all three cameras, four samples per observation, 15 commands per decision and a movable waist. [§3.1][setup] · [§4][ablation]

| Setting | Robot and sample | Result |
| --- | --- | --- |
| RoboLab-Dex simulation, ProDigi | Simulated Proception 1, 120 tasks × 1 episode | 110/120 (91.7%) as scored by RoboLab and 113/120 (94.2%) after three corrections. [Table 1][table1] |
| RoboLab-120 leaderboard, other methods | Single Franka Panda with a two-finger gripper, trial counts vary | silos-0 89.2%, AMP1 86.0%, Astranomy Agentic 74.8%, CamUVA-Cosmos3-Nano 66.8%, TG-WGI-RSI 61.0%, Cosmos3-Nano + ARC 48.8%. [Table 1][table1] |
| RoboLab tasks, ProDigi on the Franka Panda | Same 120 tasks × 1 episode, control code newly prepared by GPT-6.3 Astra | 67/120 (55.8%). [Table 5][table5] |
| Physical Proception 1, ProDigi | Five tasks × 3 recorded trials, zero-shot | 12/15. Sort waste 2/3, stack bowls 3/3, can in a drawer 2/3, banana in a bowl 3/3, insert blocks by shape 2/3. [Table 2][table2] |

The two scores in the first row differ by three episodes that RoboLab marked as failures. In two, utensils stuck out above the rim of their container, and in the third RoboLab registered both carton placements without marking the task complete. The authors reviewed the same three tasks in every configuration, and the counts below use the corrected scoring. [§3.1][setup] · [§3.2][main]

The leaderboard row is context, since its entries ran on a different robot with varying trial counts, as the footnote to the table says. The third row is the closest the report comes to a matched comparison, though trial counts still differ. On the robot the leaderboard uses, this agent scored 55.8%, below five of the six published entries. So 94.2% against 89.2% describes an agent and a body together. [Table 1][table1] · [§4.2][embodiment]

### Which change costs the most tasks?

Each ablation changes one component of the baseline and reruns the same 120 tasks. Agent wait is the total time per episode that the simulation stays paused while the agent reasons, and a decision is one submitted sequence or one controller call. Both are medians over the 120 episodes, and a dash marks a value the report does not give. [Table 3][table3] · [Table 4][table4]

| Change from the baseline | Solved of 120 | Median agent wait | Median decisions |
| --- | ---: | ---: | ---: |
| None | 113 (94.2%) | 4 min 30 s | 12.5 |
| Preparation kept, supplied control software removed | 109 (90.8%) | 5 min 01 s | 14.5 |
| No preparation, all tools kept | 91 (75.8%) | 4 min 37 s | 11 |
| Latest observation sample only | 107 (89.2%) | — | — |
| Head camera only | 107 (89.2%) | — | — |
| Both wrist cameras only | 113 (94.2%) | — | — |
| Waist fixed at zero | 69 (57.5%) | 10 min 39 s | 28 |
| 32 commands per decision, 2.13 s | 112 (93.3%) | 3 min 45 s | 9 |
| Controller tool added, 15 commands | 114 (95.0%) | 5 min 04 s | 11 |
| Controller tool, 1 to 30 commands and chosen samples | 111 (92.5%) | 5 min 24 s | 12 |
| Astra 6 instead of Astra 6.3 | 62 (51.7%) | 15 min 44 s | 36 |
| Astra 6.2 instead of Astra 6.3 | 86 (71.7%) | 7 min 18 s | 22.5 |
| Low reasoning effort | 97 (80.8%) | 3 min 41 s | 12.5 |
| High reasoning effort | 114 (95.0%) | 5 min 45 s | 14.5 |

**Preparation mattered more than the supplied tools.** Without preparation the agent received its first task immediately and kept every tool, and it solved 22 fewer tasks, an 18.3-point drop. With preparation but without the authors’ control software it had to build its own from the robot model, calibration, initial pose and joint limits, and it lost 4. The report does not list which of the seven tools remain in that row. [In the Robo-Pi harness study](/paper/p/2612.38661/), removing spatial helpers inside each task cost GPT-6.1 Sol 4 of 54 RoboDojo tasks and Gemini 12, with depth and calibration still available. There the model rewrote its geometry code inside each task’s time limit, while ProDigi’s agent wrote and tested its replacements beforehand. Models, robots and benchmarks all differ between the two studies, so the parallel is only suggestive (my reading).

**Locking the waist was the largest loss.** With all three waist targets fixed at zero the agent solved 44 fewer tasks, a 36.7-point drop, and the median wait and median decisions both more than doubled. The authors note that the waist changes both the reach of the arms and the view of the head camera. The row with both wrist cameras and no head camera still solved 113, so the lost view alone is an unlikely explanation (my reading).

{% assign onion = page.figures[3] %}{% include paper-figure.html figure=onion lang="en" %}

In the onion task the robot bent forward 44° at the waist and succeeded in 9.73 s after 10 decisions and 138 commands. With the waist fixed it grabbed the plate instead, scattered the fruit and failed after 10.53 s. Where a fixed-waist run did succeed, it paid in decisions. The banana took 50 decisions and 740 commands and finished at 49.87 s of the 50 simulated seconds its instructions allow, against 6 decisions and 6.33 s with the waist free. [Fig. 7][fig7] · [Appendix E][app-e]

**Differences of a few tasks should be read loosely.** Sending 32 commands per decision solved one task fewer and cut the median wait by 45 s. The two controller rows landed at 114 and 111, and the authors conclude that success stayed about the same. Passing only the latest sample or only the head camera cost six tasks each. The authors attribute the first to losing the comparison across samples that reveals a slip, and the second to losing the close view of the grasp from the wrists. With one episode per task, gaps this small are hard to tell apart from run-to-run variation, which the report does not measure (my reading). The authors motivate the controller with the physical robot, where an object can slip before the agent decides on its next action. A benchmark that pauses during reasoning removes that pressure, so the two controller rows say little about what the tool is worth on a physical robot (my reading). [§1][intro] · [Table 3][table3]

**A newer model helped more than more reasoning.** Moving from Astra 6.2 to Astra 6.3 added 27 tasks, while raising the effort from low to high added 17, nearly all of it by medium. Each setup ran its own preparation, and the authors note that these rows reflect both the code each model wrote and its decisions during execution. The comparison also runs entirely on the paused clock. [In RUABench](/paper/p/2612.25287/), raising GPT-6.2 Astra from low to xhigh effort gained 12.33 percentage points when the simulation paused for inference and 0.28 in real time, on the same 1,095 scenes. Here the baseline’s median wait of 4 min 30 s over a median of 12.5 decisions comes to roughly 22 s of reasoning for each one-second sequence (my calculation from two medians). [§4.1][model]

### The same agent in a different body

The authors also ran ProDigi on the Franka Panda of the original benchmark, for which GPT-6.3 Astra prepared new control code. It solved 67 of the same 120 tasks, 46 fewer than on Proception 1, though it solved three that Proception 1 missed, including putting a whiteboard marker in a mug. Faced with a sugar box, the Franka tipped it over and struggled to lift it, while Proception 1 held it from both sides and lifted it into the bin. [§4.2][embodiment] · [Table 5][table5] · [Fig. 8][fig8]

The two robots differ in arms, hands and reach at once, and the authors state that the scores do not show which difference matters most. One other row offers a hint. Proception 1 with its waist locked solved 69 tasks, close to the Franka’s 67, although it still had two arms and two hands. That is consistent with reach carrying a large share of the gap and does not establish it (my reading). [CurrentDojo’s tests on four physical robots](/paper/p/2612.19531/) could not separate a dexterous hand from the tasks given to it, because no task ran on two robots. ProDigi runs identical tasks on two bodies, a step closer, and still changes several things together.

### Fifteen trials on the physical robot

On the physical Proception 1 the authors recorded three trials of each of five tasks, zero-shot, and 12 of 15 succeeded. One trial failed in each of three tasks, and the report does not describe how. The agent’s messages from one shape-sorting trial show the pace. At 01:41 it noted that the cylinder had slid during the first grasp and planned to close more gradually, at 03:55 the cylinder was through its slot, and at 12:33 it left a cube lodged in the square opening and moved on to the pentagon. The manufacturer’s preliminary specifications list tactile skin on the hands and a depth camera on the head. The report lists three camera images and 57 measured joint angles as the agent’s inputs and mentions no tactile or depth reading among them. [§3.2][main] · [Table 2][table2] · [Fig. 9][fig9] · [Product page, read 2026-12-25][robot-page]

## Further Analysis

ProDigi asks whether a coding agent can run a robot with dexterous hands without task-specific training, and its new ingredient is time to write and test tools before any task arrives. On this benchmark that time was worth 22 tasks, while the authors’ own control software was worth 4 (my calculation). For someone building a harness, the practical reading is to give the agent a robot model, calibration and a way to test motions, and time to use them before the first task. [Table 3][table3]

**Limitation (authors).** ProDigi spends much more time reasoning than moving, and the physical robot has to wait between movements. Objects slip, grasps fail and the agent cannot always recover, and the authors suggest that direct tactile feedback could expose such failures earlier. In some simulated grasps the fingers pass into an object and stick to it as the hand opens, which the authors suspect comes from their Newton contact settings and accounts for most baseline failures. [§6][limits]

**Limitation (my reading).** Every count rests on one episode per task, one seed and one preparation, so only the large gaps for preparation, waist, model version and body can be ranked with confidence. The scoring corrections came from reviewing failures, which can only raise a score, and the report does not say whether successes were also audited. The promised code was not yet public on 2026-12-25, when the repository held a README and a video. [§3.1][setup] · [Repository at the commit read][repo]

**Proposed check.** Give Astra 6.2 the workspace and conversation that Astra 6.3 saved, and the reverse, and rerun the 120 tasks. If Astra 6.2 recovers most of the 27-task gap with the borrowed workspace, the gain sits in the prepared code, and otherwise in decisions made during the episode.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 코드를 쓰는 agent가 로봇 policy 역할을 맡는 연구는 대부분 parallel gripper를 단 팔에서 검증됐다. Dexterous hand를 단 양손 로봇에서는 agent가 손가락과 두 팔, 허리를 함께 움직여야 하는데, 이 경우를 통제된 조건에서 평가한 연구는 드물다.
- **기여.** ProDigi는 카메라 영상과 관절 각을 보고 Proception 1 로봇의 관절 57개 전체의 동작을 계획한다. RoboLab-Dex는 같은 로봇을 RoboLab-120의 시뮬레이션 과제 120개에 넣어 agent의 여러 설정을 같은 과제에서 비교할 수 있게 한다.
- **Novelty.** Agent는 과제를 하나도 보기 전에 준비 단계를 한 번 거친다. 로봇 모델, 카메라 보정값, 제공된 도구 일곱 개를 가지고 perception, motion planning, grasping에 쓸 코드를 직접 쓰고 시험한다.
- **검증.** 시뮬레이션에서 과제마다 episode 하나를 실행했을 때 ProDigi는 채점 세 건을 정정한 기준으로 120개 중 113개를, benchmark가 채점한 그대로는 110개를 풀었다. 준비 단계를 없애면 91개, 허리를 고정하면 69개였다. 실물 로봇에서는 15회 중 12회 성공했다.
- **한계.** Agent가 추론하는 동안 시뮬레이터가 멈추고, 그렇게 멈춘 시간의 중앙값은 episode당 4분 30초다. 모든 설정을 과제당 한 번, seed 하나로 실행했으며 비교 대상인 89.2%는 다른 로봇에서 측정한 값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

RoboLab-Dex의 과제 하나를 따라가 보자. 지시문은 “Pick up the banana and place it in the bowl”이다. ProDigi는 범용 모델인 GPT-6.3 Astra를 coding agent인 Codex 안에서 실행한다. 모델은 영상과 숫자를 읽고 Python 코드를 쓰고 도구를 호출하며, 마지막에 로봇으로 가는 것은 관절 각을 적은 표 하나다. 보고서에는 시연 데이터도, 모델 가중치를 바꾸는 과정도 나오지 않는다. [§1][intro] · [§2][method]

### 과제를 보기 전에 agent가 써 두는 것

준비 단계에서 agent는 앞으로 로봇을 제어하게 되며 이후 과제에 쓸 보조 코드를 만들고 시험해도 된다는 안내를 받는다. 로봇 모델, 시작 자세, 관절 순서와 가동 범위, 머리 카메라와 손목 카메라의 보정값이 주어진다. Shell 명령을 실행하고 공개 인터넷에 접근할 수 있지만 과제 지시문과 실시간 영상은 받지 않는다. [§2.1][prep] · [부록 A][app-a]

모델과 로봇 사이에서 코드를 실행하고 명령을 전달하는 소프트웨어를 harness라고 하며, 이 harness가 도구 일곱 개를 제공한다. `triangulate_point`는 보정된 여러 영상에서 서로 대응하는 픽셀로 3D 점의 위치를 추정한다. 검사 도구 세 개는 손목이 요청한 각도에 닿는지, 궤적이 기구학적으로 실행 가능한지, 움직이는 로봇과 agent가 지정한 상자 사이의 여유 거리(clearance)가 얼마인지 확인한다. `joint_feedback`은 측정된 관절 각을 직전 명령과 비교하고, `submit_actions`는 궤적을 보낸 뒤 다음 관측을 기다리며, `finish_episode`는 조기 종료를 요청한다. Agent는 이 도구들을 가지고 직접 파일을 작성하며, 보고서에는 그중 일곱 개의 발췌가 실려 있다. [부록 A][app-a] · [부록 B][app-b]

| Agent가 쓴 파일 | 발췌된 코드가 하는 일 |
| --- | --- |
| `bot.py` | 목표 57개로 이루어진 각 행이 관절 범위, 속도 한계, 허리 동작의 실행 가능성을 지키는지 검사 |
| `grasp.py` | 요청한 pinch 간격(mm)을 표에서 보간해 손 관절 각으로 변환 |
| `profile_fit.py` | 손끝 collision 표면의 점들로 요청한 간격에 맞는 손 자세를 fitting |
| `vision.py` | 한 카메라의 픽셀 하나를 받아, 같은 점이 높이 −0.15 m에서 0.25 m 사이에 있을 때 다른 카메라 영상의 어디에 보일지 나열 |
| `modelinfo.py` | MuJoCo로 관절 각에서 몸체와 카메라의 자세를 계산 |
| `test_helpers.py` | 모델 안에서 각 손이 위에서 내려 잡는 자세로 목표 지점에 1 mm 이내로 도달하는지 확인 |
| `QUICK.md` | 좌표계와 카메라 시점을 스스로 정리해 둔 메모 |

따라서 이후 과제의 파지는 agent가 물체를 하나도 보기 전에 손 모델에 맞춰 둔 함수에서 출발할 수 있다. Baseline agent는 준비를 8분 40초에 마쳤다. 저자들은 그 workspace와 대화를 저장했고 120개 과제는 각각 그 사본에서 새로 시작한다. 그래서 agent는 만들어 둔 도구를 다시 쓰지만 한 episode에서 얻은 것은 다음 episode로 넘어가지 않는다. [§2.1][prep]

### 결정 한 번에 들어가는 관측과 나오는 15행

| 순환의 단계 | 내용 |
| --- | --- |
| 관측 | 15 Hz 제어 tick 기준으로 4 tick 간격인 표본 네 개, 합쳐서 0.8초 구간. 표본마다 640 × 360 머리 카메라 영상 한 장, 640 × 480 손목 카메라 영상 두 장, 측정된 관절 각 57개 |
| Action | 15 Hz로 보내는 15행, 즉 1초 분량의 동작. 각 행은 관절 목표 57개로, 좌우 각각 팔 5개, 손목 2개, 손 20개에 허리 3개 |
| 실행 | ProDigi가 목표를 검사해 controller로 넘긴다. 로봇이 sequence를 끝까지 실행한 뒤에야 agent는 새 관측을 받는다 |
| 시간 | Agent가 생각하는 동안 시뮬레이션이 멈춘다. 바나나 과제에는 reset부터 시뮬레이션 시간 50초가 주어진다 |
| 종료 | RoboLab이 성공을 감지하면 episode를 끝낸다. Agent는 안전하게 계속할 수 없을 때만 `finish_episode`를 호출한다 |

손목 카메라는 손목 관절 두 개보다 몸통 쪽인 전완에 달려 있어 손 주변을 가까이서 비춘다. 보고서에 실린 관측 예시에서 바나나는 머리 카메라의 시야 밖에 있고 왼쪽 손목 카메라에는 또렷이 보인다. 저자들은 한 sequence에 담긴 명령 수를 action horizon이라고 부른다. Sequence 안에서는 계획을 다시 세우지 않으므로 물체가 도중에 미끄러져도 남은 명령은 그대로 실행된다. [§2.2][exec] · [Fig. 3][fig3] · [부록 C][app-c]

{% assign banana = page.figures[1] %}{% include paper-figure.html figure=banana lang="ko" %}

바나나 episode는 결정 여섯 번과 명령 87개로 끝났다. 저자들은 여섯 결정에 Reach, Align, Close, Lift, Transfer, Release라는 이름을 붙였다. 그림 아래쪽은 각 결정에서 어느 관절 묶음이 움직였는지 보여 준다. Reach에서는 허리와 두 팔, 오른손이 함께 움직인다. Align은 거의 오른팔만 쓴다. Close에서는 팔과 손목이 먼저 자리를 잡고 후반에 오른손의 관절 20개가 움직인다. Lift는 오른팔과 손목이 맡고, Transfer에서 허리가 다시 움직이며, 손은 Release의 마지막 몇 명령에서야 펴진다. RoboLab은 시뮬레이션 시간 6.33초에 성공을 기록했다. [Fig. 4][fig4] · [Fig. 11a][fig11]

Sequence 여섯 개를 모두 채우면 명령은 90개이므로 마지막 sequence는 세 개를 남기고 끝난 셈이고, RoboLab이 성공을 감지하면 episode를 끝낸다는 규칙과 들어맞는다(필자의 계산). 6.33초는 시뮬레이션 시간만 잰 값이고, 결정 사이에 모델이 생각하는 시간은 따로 센다.

### Agent가 스스로 실행한 두 가지 검사

첫 번째 검사는 움직이기 전에 이뤄지며 실물 로봇 실험에서 나왔다. 그릇 세 개를 쌓은 뒤 로봇은 그 더미 너머로 손을 뻗어 마지막 파란 그릇을 집어야 했다. Agent는 더미의 위치와 크기를 추정해 상자 하나로 모델링하고, 계획한 동작 위의 자세 33개에 clearance 도구를 실행했다. 그 결과 동작의 끝에서 오른손바닥이 상자에 18.6 mm까지 다가갈 것으로 예측했다. 나중에 기록된 관절 각으로 보면 손바닥은 상자에서 30.8 mm 떨어져 있었고, 저자들은 맨 위 그릇의 실제 테두리에서는 약 5 cm 떨어져 있었다고 추정한다. 앞의 두 거리는 agent가 스스로 추정한 상자까지 잰 값이다. [§2.3][verify] · [Fig. 5][fig5]

두 번째 검사는 움직이는 도중에 이뤄진다. 별도의 도구 `execute_controller`는 로봇이 움직이는 동안 agent가 쓴 Python 코드를 실행한다. 이 코드는 15 Hz로 관측을 읽고 다음 명령을 고치거나 동작을 멈춰 agent가 계획을 다시 세우게 할 수 있다. 예시는 agent가 라임을 집어 접시에 올려놓는 RoboLab episode이고, agent가 sequence 길이와 관측 표본까지 고를 수 있었던 실행에서 나왔다. [§2.4][closed-loop] · [§4][ablation]

{% assign lime = page.figures[2] %}{% include paper-figure.html figure=lime lang="ko" %}

Agent는 들어 올리는 동작이 끝날 때마다 한 번 실행되는 검사를 썼다. 검사는 엄지 끝과 검지·중지 끝 사이의 간격을 잰다. 간격이 44 mm보다 작으면 손가락이 아무것도 잡지 못하고 닫혔을 가능성이 높다고 보고 controller가 동작을 멈춘다. 첫 파지는 1.4초에 이뤄졌다. 2.1초에 잰 값은 한계보다 작은 32.5 mm였고, controller는 동작을 멈추고 손이 비었을 수 있다고 보고했다. 보고서에 따르면 agent는 파지를 조정했고, 곡선에서도 손가락이 다시 벌어졌다가 닫힌다. 4.1초에 두 번째로 잰 값은 한계보다 큰 75.3 mm였고 동작은 계속됐다. 손이 라임을 쥐고 있는 동안 간격은 75 mm 근처에 머물렀고, 그림에 6.4초로 표시된 시점에 손가락이 접시 위에서 라임을 놓으면서 벌어졌다. [Fig. 6][fig6]

보고서는 이 간격을 어떻게 계산하는지 밝히지 않는다. 관측에서 손에 관한 측정값은 관절 각뿐이므로 그 각도에 forward kinematics를 적용했을 가능성이 높다(필자의 판단). 이 검사가 하는 일은 좁다. 들어 올릴 때마다 한 시점에서 숫자 하나를 한계 하나와 비교하며, 이 episode에서는 그것으로 빈손과 물체를 쥔 손을 가를 수 있었다. [AgenDexGrasp의 고정된 파지 controller](/paper/p/2612.37328/)는 손 대신 물체를 본다. 파지 시점에 물체 point cloud의 중심을 손목 좌표계로 저장하고 제어 tick 여섯 번마다 그 중심이 얼마나 벗어났는지 확인한다. 두 시스템 모두 손끝 힘은 읽지 않는다.

## 검증 결과

### 과제당 한 번의 실행과 두 가지 점수

RoboLab-120은 조작 과제 120개로 이루어진 시뮬레이션 benchmark이고, 원래는 two-finger gripper를 단 Franka Panda 팔 하나를 쓴다. RoboLab-Dex는 과제와 지시문을 그대로 두고 로봇만 시뮬레이션한 Proception 1로 바꿨다. 물리는 Newton이 계산하고 카메라 영상은 Isaac Sim이 렌더링한다. 저자들은 과제마다 seed 0으로 episode 하나를 실행한다. Baseline은 reasoning effort를 medium으로 둔 GPT-6.3 Astra이며, 준비 단계를 모두 거치고 카메라 세 대, 관측 표본 네 개, 결정당 명령 15개, 움직이는 허리를 쓴다. [§3.1][setup] · [§4][ablation]

| 환경 | 로봇과 평가 규모 | 결과 |
| --- | --- | --- |
| RoboLab-Dex 시뮬레이션, ProDigi | 시뮬레이션한 Proception 1, 120과제 × episode 1회 | RoboLab이 채점한 그대로 110/120(91.7%), 세 건을 정정하면 113/120(94.2%). [Table 1][table1] |
| RoboLab-120 leaderboard, 다른 방법들 | Two-finger gripper를 단 Franka Panda 한 대, 시도 횟수는 방법마다 다름 | silos-0 89.2%, AMP1 86.0%, Astranomy Agentic 74.8%, CamUVA-Cosmos3-Nano 66.8%, TG-WGI-RSI 61.0%, Cosmos3-Nano + ARC 48.8%. [Table 1][table1] |
| RoboLab 과제, Franka Panda를 제어한 ProDigi | 같은 120과제 × episode 1회, GPT-6.3 Astra가 제어 코드를 새로 준비 | 67/120(55.8%). [Table 5][table5] |
| 실물 Proception 1, ProDigi | 다섯 과제 × 기록한 시도 3회, zero-shot | 12/15. 쓰레기 분류 2/3, 그릇 쌓기 3/3, 캔을 서랍에 넣기 2/3, 바나나를 그릇에 넣기 3/3, 모양에 맞춰 블록 끼우기 2/3. [Table 2][table2] |

첫 행의 두 점수는 RoboLab이 실패로 표시한 episode 세 건에서 갈린다. 두 건은 식기가 용기 테두리 위로 튀어나온 경우였고, 나머지 한 건에서는 RoboLab이 종이팩 두 개를 놓은 것을 모두 인식하고도 과제를 완료로 표시하지 않았다. 저자들은 같은 세 과제를 모든 설정에서 다시 확인했고, 아래의 개수는 정정한 채점을 따른다. [§3.1][setup] · [§3.2][main]

Leaderboard 행은 참고용이다. 표의 각주가 밝히듯 다른 로봇에서 얻은 값이고 시도 횟수도 방법마다 다르다. 보고서에서 조건을 맞춘 비교에 가장 가까운 것은 셋째 행이지만 시도 횟수는 여전히 다르다. Leaderboard가 쓰는 로봇에서 이 agent의 success rate는 55.8%로, 공개된 여섯 방법 가운데 다섯보다 낮다. 그러므로 94.2% 대 89.2%는 agent와 몸체가 함께 만든 차이다. [Table 1][table1] · [§4.2][embodiment]

### 무엇을 바꾸면 과제를 가장 많이 잃는가

Ablation은 baseline의 구성 요소를 한 번에 하나씩 바꾸고 같은 120개 과제를 다시 실행한다. Agent wait는 한 episode에서 agent가 추론하는 동안 시뮬레이션이 멈춰 있던 시간의 합이고, 결정은 제출한 sequence 하나 또는 controller 호출 한 번이다. 둘 다 120개 episode의 중앙값이며, 줄표(—)는 보고서가 값을 싣지 않은 칸이다. [Table 3][table3] · [Table 4][table4]

| Baseline에서 바꾼 것 | 120개 중 해결 | Agent wait 중앙값 | 결정 수 중앙값 |
| --- | ---: | ---: | ---: |
| 없음 | 113 (94.2%) | 4분 30초 | 12.5 |
| 준비는 유지, 제공된 제어 소프트웨어 제거 | 109 (90.8%) | 5분 01초 | 14.5 |
| 준비 없음, 도구는 모두 유지 | 91 (75.8%) | 4분 37초 | 11 |
| 가장 최근 관측 표본만 | 107 (89.2%) | — | — |
| 머리 카메라만 | 107 (89.2%) | — | — |
| 양쪽 손목 카메라만 | 113 (94.2%) | — | — |
| 허리를 0으로 고정 | 69 (57.5%) | 10분 39초 | 28 |
| 결정당 명령 32개, 2.13초 | 112 (93.3%) | 3분 45초 | 9 |
| Controller 도구 추가, 명령 15개 | 114 (95.0%) | 5분 04초 | 11 |
| Controller 도구, 명령 1–30개와 관측 표본 선택 | 111 (92.5%) | 5분 24초 | 12 |
| Astra 6.3 대신 Astra 6 | 62 (51.7%) | 15분 44초 | 36 |
| Astra 6.3 대신 Astra 6.2 | 86 (71.7%) | 7분 18초 | 22.5 |
| Reasoning effort low | 97 (80.8%) | 3분 41초 | 12.5 |
| Reasoning effort high | 114 (95.0%) | 5분 45초 | 14.5 |

**제공한 도구보다 준비 단계의 영향이 컸다.** 준비 단계를 없애면 agent는 도구를 모두 가진 채 곧바로 첫 과제를 받는데, 이때 푼 과제는 22개 줄고 success rate는 18.3%p 내려갔다. 준비는 하되 저자들의 제어 소프트웨어를 빼면 agent는 로봇 모델, 보정값, 초기 자세, 관절 범위만으로 제어 코드를 직접 만들어야 했고 4개를 잃었다. 이 행에서 일곱 도구 중 무엇이 남았는지는 보고서에 나오지 않는다. [Robo-Pi의 harness 연구](/paper/p/2612.38661/)에서는 과제를 수행하는 중에 공간 계산 도구를 빼자 RoboDojo 54개 과제에서 GPT-6.1 Sol이 4개, Gemini가 12개를 잃었고, depth와 보정값은 그대로 제공한 조건이었다. 그 실험에서 모델은 과제마다 주어진 시간 제한 안에서 기하 계산 코드를 다시 써야 했고, ProDigi의 agent는 과제가 시작되기 전에 대체 코드를 쓰고 시험했다. 두 연구는 모델, 로봇, benchmark가 모두 달라서 이 대비는 참고할 만한 정황일 뿐이다(필자의 판단).

**허리를 고정했을 때 가장 많이 잃었다.** 허리 목표 세 개를 모두 0으로 고정하면 푼 과제가 44개 줄고 success rate는 36.7%p 내려갔으며, agent wait와 결정 수의 중앙값은 모두 두 배를 넘겼다. 저자들은 허리가 팔이 닿는 범위와 머리 카메라의 시야를 함께 바꾼다고 설명한다. 머리 카메라 없이 양쪽 손목 카메라만 쓴 행에서도 113개를 풀었으므로, 시야를 잃은 것만으로 이 감소를 설명하기는 어렵다(필자의 판단).

{% assign onion = page.figures[3] %}{% include paper-figure.html figure=onion lang="ko" %}

양파 과제에서 로봇은 허리를 앞으로 44° 숙였고 결정 10번과 명령 138개를 거쳐 9.73초에 성공했다. 허리를 고정하자 양파 대신 접시를 잡아 과일을 흩뜨렸고 10.53초 뒤 실패했다. 허리를 고정하고도 성공한 실행은 결정 수로 값을 치렀다. 바나나는 결정 50번과 명령 740개가 필요했고, 지시문이 허용한 시뮬레이션 시간 50초 가운데 49.87초에 끝났다. 허리가 움직일 때는 결정 6번, 6.33초였다. [Fig. 7][fig7] · [부록 E][app-e]

**과제 몇 개의 차이는 느슨하게 읽어야 한다.** 결정당 명령을 32개로 늘리면 과제 하나를 덜 풀었고 agent wait 중앙값은 45초 줄었다. Controller를 쓴 두 행은 114개와 111개였고, 저자들은 success rate가 거의 그대로라고 결론짓는다. 가장 최근 표본 하나만 주거나 머리 카메라만 쓰면 각각 6개를 잃었다. 저자들은 앞의 결과를 표본을 서로 비교해 미끄러짐을 알아챌 수 없게 된 탓으로, 뒤의 결과를 손목에서 파지를 가까이 보는 시야를 잃은 탓으로 설명한다. 과제당 episode가 하나이므로 이 정도 차이는 실행 간 변동과 구별하기 어렵고, 보고서는 그 변동을 측정하지 않았다(필자의 판단). 저자들이 controller를 둔 이유는 실물 로봇에 있다. 실물에서는 agent가 다음 action을 정하기 전에 물체가 미끄러질 수 있다. 추론하는 동안 멈추는 benchmark에서는 그런 압력이 사라지므로, controller를 쓴 두 행으로는 이 도구가 실물 로봇에서 얼마나 도움이 되는지 알기 어렵다(필자의 판단). [§1][intro] · [Table 3][table3]

**추론을 늘리는 것보다 새 모델의 효과가 컸다.** Astra 6.2에서 Astra 6.3으로 바꾸면 27개가 늘었고, reasoning effort를 low에서 high로 올리면 17개가 늘었는데 그 대부분은 medium에서 이미 얻었다. 설정마다 준비 단계를 따로 실행했고, 저자들은 이 행들에 각 모델이 쓴 코드와 실행 중 결정이 함께 반영된다고 적는다. 이 비교도 전부 시뮬레이션이 멈추는 조건에서 이뤄졌다. [RUABench](/paper/p/2612.25287/)에서는 같은 1,095개 장면에서 GPT-6.2 Astra의 reasoning effort를 low에서 xhigh로 올렸을 때 추론 중 시뮬레이션이 멈추면 success rate가 12.33%p 올랐고 실시간에서는 0.28%p 올랐다. 여기서 baseline의 agent wait 중앙값 4분 30초를 결정 수 중앙값 12.5로 나누면 1초 분량의 sequence 하나에 추론이 약 22초 든 셈이다(두 중앙값으로 구한 필자의 계산). [§4.1][model]

### 같은 agent, 다른 몸체

저자들은 원래 benchmark의 Franka Panda에서도 ProDigi를 실행했고, 이때 GPT-6.3 Astra가 준비 단계에서 제어 코드를 새로 썼다. 같은 120개 과제에서 67개를 풀어 Proception 1보다 46개 적었지만, 화이트보드 마커를 머그잔에 넣는 과제를 포함해 Proception 1이 놓친 과제 세 개를 풀었다. 설탕 상자를 집을 때 Franka는 상자를 넘어뜨린 뒤 들어 올리는 데 애를 먹었고, Proception 1은 양쪽에서 잡아 통에 넣었다. [§4.2][embodiment] · [Table 5][table5] · [Fig. 8][fig8]

두 로봇은 팔, 손, 닿는 범위가 한꺼번에 다르고, 저자들도 이 점수만으로는 어느 차이가 가장 중요한지 알 수 없다고 적는다. 다른 행 하나가 단서를 준다. 허리를 고정한 Proception 1은 두 팔과 두 손을 그대로 가지고도 69개를 풀어 Franka의 67개와 비슷했다. 닿는 범위가 격차의 큰 부분을 차지한다는 해석과 맞지만 그것을 입증하지는 않는다(필자의 판단). [CurrentDojo의 실물 로봇 네 종 평가](/paper/p/2612.19531/)에서는 두 로봇에서 함께 실행한 과제가 하나도 없어서 dexterous hand의 효과와 그 손에 맡긴 과제의 영향을 분리할 수 없었다. ProDigi는 같은 과제를 두 몸체에서 실행해 한 걸음 더 나아갔지만 여전히 여러 요소가 함께 바뀐다.

### 실물 로봇에서의 15회

실물 Proception 1에서 저자들은 다섯 과제를 각각 세 번, zero-shot으로 기록했고 15회 중 12회 성공했다. 세 과제에서 한 번씩 실패했는데 보고서는 어떻게 실패했는지 설명하지 않는다. 모양 맞추기 실험 한 건에서 agent가 남긴 메시지는 진행 속도를 보여 준다. 01:41에 agent는 첫 파지에서 원기둥이 밀렸다고 적고 더 천천히 닫겠다고 계획했다. 03:55에는 원기둥이 구멍을 통과해 있었고, 12:33에는 네모난 구멍에 낀 정육면체를 그대로 두고 오각형 블록으로 넘어갔다. 제조사의 잠정 사양에는 손의 tactile skin과 머리의 depth camera가 있다. 보고서가 드는 agent의 입력은 카메라 영상 세 장과 측정된 관절 각 57개이고, tactile이나 depth 측정값은 거기에 나오지 않는다. [§3.2][main] · [Table 2][table2] · [Fig. 9][fig9] · [제품 페이지, 2026-12-25 확인][robot-page]

## 추가 분석

ProDigi가 묻는 것은 과제별 학습 없이 coding agent가 dexterous hand를 단 로봇을 움직일 수 있는가이고, 새로 더한 요소는 과제가 오기 전에 도구를 쓰고 시험할 시간이다. 이 benchmark에서 그 시간은 과제 22개만큼의 차이를 냈고 저자들이 만든 제어 소프트웨어는 4개만큼이었다(필자의 계산). Harness를 만드는 사람에게 주는 실용적인 시사점은 agent에게 로봇 모델과 보정값, 동작을 시험할 수단을 주고 첫 과제 전에 그것을 써 볼 시간도 주라는 것이다. [Table 3][table3]

**한계(저자).** ProDigi는 움직이는 시간보다 추론하는 시간이 훨씬 길고, 실물 로봇은 동작과 동작 사이에 기다려야 한다. 물체가 미끄러지거나 파지가 실패해도 agent가 항상 복구하지는 못하며, 저자들은 직접적인 tactile feedback이 이런 실패를 더 일찍 드러낼 수 있다고 본다. 시뮬레이션의 일부 파지에서는 손가락이 물체 안으로 파고들었다가 손을 펼 때 달라붙는데, 저자들은 자신들이 쓴 Newton의 접촉 설정을 원인으로 의심하며 baseline 실패의 대부분이 여기서 나왔다고 본다. [§6][limits]

**한계(필자의 판단).** 모든 개수는 과제당 episode 하나, seed 하나, 준비 한 번에서 나왔으므로 준비 단계, 허리, 모델 버전, 몸체처럼 격차가 큰 항목만 확신을 갖고 순서를 매길 수 있다. 채점 정정은 실패 사례를 검토해서 나왔고 이런 검토는 점수를 올리는 방향으로만 작용하는데, 성공 사례도 점검했는지는 보고서에 없다. 공개하겠다고 한 코드는 2026-12-25 기준으로 아직 올라오지 않았고 저장소에는 README와 영상이 있었다. [§3.1][setup] · [확인한 commit의 저장소][repo]

**확인 제안.** Astra 6.3이 저장한 workspace와 대화를 Astra 6.2에 주고 반대로도 준 다음 120개 과제를 다시 실행한다. Astra 6.2가 빌려 온 workspace로 27개 격차의 대부분을 회복한다면 향상은 준비된 코드에 있고, 그렇지 않다면 episode 안에서 내린 결정에 있다.

[intro]: https://arxiv.org/html/2612.41434v1#S1
[method]: https://arxiv.org/html/2612.41434v1#S2
[prep]: https://arxiv.org/html/2612.41434v1#S2.SS1
[exec]: https://arxiv.org/html/2612.41434v1#S2.SS2
[verify]: https://arxiv.org/html/2612.41434v1#S2.SS3
[closed-loop]: https://arxiv.org/html/2612.41434v1#S2.SS4
[fig3]: https://arxiv.org/html/2612.41434v1#S2.F3
[fig4]: https://arxiv.org/html/2612.41434v1#S2.F4
[fig5]: https://arxiv.org/html/2612.41434v1#S2.F5
[fig6]: https://arxiv.org/html/2612.41434v1#S2.F6
[setup]: https://arxiv.org/html/2612.41434v1#S3.SS1
[main]: https://arxiv.org/html/2612.41434v1#S3.SS2
[table1]: https://arxiv.org/html/2612.41434v1#S3.T1
[table2]: https://arxiv.org/html/2612.41434v1#S3.T2
[ablation]: https://arxiv.org/html/2612.41434v1#S4
[table3]: https://arxiv.org/html/2612.41434v1#S4.T3
[fig7]: https://arxiv.org/html/2612.41434v1#S4.F7
[model]: https://arxiv.org/html/2612.41434v1#S4.SS1
[table4]: https://arxiv.org/html/2612.41434v1#S4.T4
[embodiment]: https://arxiv.org/html/2612.41434v1#S4.SS2
[table5]: https://arxiv.org/html/2612.41434v1#S4.T5
[fig8]: https://arxiv.org/html/2612.41434v1#S4.F8
[fig9]: https://arxiv.org/html/2612.41434v1#S5.F9
[limits]: https://arxiv.org/html/2612.41434v1#S6
[app-a]: https://arxiv.org/html/2612.41434v1#A1
[app-b]: https://arxiv.org/html/2612.41434v1#A2
[app-c]: https://arxiv.org/html/2612.41434v1#A3
[app-e]: https://arxiv.org/html/2612.41434v1#A5
[fig11]: https://arxiv.org/html/2612.41434v1#A5.F11
[robot-page]: https://www.proception.ai/product/pro/gen1
[repo]: https://github.com/Proception-AI/pro-digi/tree/e4c6340a0bceb7b7bc44655822c2aad4d211c4e8
