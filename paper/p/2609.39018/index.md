---
layout: paper-brief
nav_exclude: true
section: paper
title: "Make Code as Policy Great Again: Frontier Agents Write, Call, and Evolve Robot Tools"
description: "In RoboDojo’s block displacement test, URAI agents selecting tools online succeeded in 23 of 40 trials. Programs using the same tools scored 0 of 40."
paper_id: "arxiv:2609.39018"
permalink: /paper/p/2609.39018/
comment_id: "paper-2609.39018"
date: '2026-12-29'
published_on: '2026-09-30'
language: en
comments: true
authors: ["Shijia Ge", "Alex Zhou", "Jianshu Zeng", "Yexing Wan", "Di Wu", "Zelin Zheng", "Yazhe Wang", "Zhiqi Jia", "Xuan Shangguan", "Jay Zhu", "Yijun Liu", "Lingyu He", "Sihang Wu", "Xiao He", "Hongcheng Gao"]
affiliations: ["Hexafuture Inc.", "Peking University", "Beijing Institute of Technology", "Tsinghua University"]
venue: "ICLR 2027 (acceptance reported by the authors in arXiv v2)"
paper_version: v2
paper_url: "https://arxiv.org/abs/2609.39018v2"
aliases: ["URAI", "Universal Robot–Agent Interface"]
resource_links:
  - {label: "PDF (v2, 2026-12-25)", url: "https://arxiv.org/pdf/2609.39018v2"}
  - {label: "Code", url: "https://github.com/HexaFuture/URAI"}
  - {label: "Project and videos", url: "https://hexafuture.github.io/URAI/"}
summary: "URAI lets a robot finish a whole transfer locally before the model decides what comes next. In a RoboDojo test with an unexpected block shift, online tool selection succeeded in 23 of 40 episodes, compared with zero for programs using the same tools."
summary_ko: "URAI에서는 로봇이 블록 하나를 집어 옮기는 동작을 마칠 때마다 모델이 다음 행동을 고른다. RoboDojo에서 예고 없이 블록 위치를 바꾸는 실험을 하자 같은 도구를 쓰는 사전 작성 프로그램은 40회 모두 실패했고, 매번 모델이 도구를 고르면 23회 성공했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.system, contribution.method, contribution.tool, artifact.policy, artifact.toolkit, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.skill-library, trainstage.training-free, goal.success-improvement, goal.compute-efficiency, goal.control-responsiveness, release.open-code, release.demo-video]
featured_tags: [system.code-as-policy, agent.skill-library, agent.failure-recovery, bench.robodojo, armcount.bimanual]
conditions:
  - label: "Programming agent · tool code and calling strategy validated between episodes"
    source: "§§3.1–3.2, Fig. 2, §4.3, Appendices D.3–D.5, Tables 7–9"
    tags: [methodrole.proposed-method, modelscope.foundation-model, family.llm, action.policy-code, mechanism.iterative-refinement, modality.language, probe.error-analysis, evalenv.simulation, bench.robodojo, goal.compute-efficiency]
  - label: "RoboDojo · URAI with four frozen agents on five tasks, initial layouts 0–4 and held-out layouts 15–19"
    source: "§4.1, Tables 1–3, Appendices B and C.1, pp. 16–20"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, modelscope.foundation-model, adapt.frozen-backbone, system.hierarchical-policy, role.planner, role.executor, agent.replanning, agent.failure-recovery, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, action.discrete-skill, action.cartesian-pose, frame.world-frame, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, statistics.paired-trials, statistics.significance-test, evalcoverage.multi-task-evaluation, task.pick-and-place, task.button-pressing, task.grasping, task.pouring, task.folding, object.rigid-object, object.deformable-object, scenario.tabletop, scenario.multi-stage, metric.success-rate, metric.cycle-time, repro.seeds]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo · direct fingertip and gripper targets, four execution agents"
    source: "§4.1, Tables 1–3, Appendix C.1, pp. 19–20"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, armcount.bimanual, action.cartesian-pose, frame.world-frame, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo · one Python program per scene with observation, depth queries and the same frozen tools"
    source: "§4.1, Tables 1 and 3, Appendix C.1, pp. 19–20"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, armcount.bimanual, action.policy-code, action.discrete-skill, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.planner-input]
  - label: "RoboDojo · stage-by-stage execution or complete motion with fixed planner, Astra and Opus"
    source: "Table 3 and Appendix D.1, p. 22"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, probe.controlled-ablation, agent.replanning, protocol.closed-loop-rollout, metric.cycle-time, metric.success-rate]
  - label: "RoboDojo · SAM 3 available to prewritten programs on layouts 0–4"
    source: "Table 3 and Appendix D.1, p. 22"
    tags: [methodrole.ablation, methodrole.frozen-tool, evalenv.simulation, bench.robodojo, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · online URAI selection during unannounced 6 cm displacements in Stack Blocks and Swap Blocks"
    source: "§4.1 and Appendix D.1, p. 22"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, task.pick-and-place, agent.replanning, agent.failure-recovery, object.rigid-object, robust.object-perturbation, probe.stress-test, statistics.paired-trials, goal.robustness, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · same-tool programs in the block displacement test, Astra and DeepSeek"
    source: "§4.1 and Appendix D.1, p. 22"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, task.pick-and-place, object.rigid-object, robust.object-perturbation, probe.stress-test, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · retain Pour Balls experience in task notes, execution memory or tool code"
    source: "§4.3, Appendix D.3, Table 7"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, task.pouring, agent.episodic-memory, probe.controlled-ablation, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · URAI across fifteen additional tasks, including tools that failed acceptance"
    source: "Appendix D.4 and Table 8, pp. 23–24"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, task.insertion, task.assembly, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · direct-control reference on the fifteen additional tasks"
    source: "Table 8, p. 24"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, metric.success-rate]
  - label: "AgileX PiPER-X · seven physical tabletop tasks with GPT-6 Astra and four RealSense D435 cameras"
    source: "§4.2, Table 4, Fig. 3, Appendices B and C.2, pp. 17, 20–21"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, evalcoverage.multi-task-evaluation, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, role.controller, action.discrete-skill, action.cartesian-pose, action.joint-position, control.position-control, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.pouring, task.folding, object.rigid-object, object.deformable-object, metric.success-rate, metric.cycle-time, metric.task-score]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Published GPT-Policy reference · R3 cap removal and R8 tic-tac-toe"
    source: "Table 4, Appendix C.2, p. 21"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, metric.success-rate, metric.cycle-time]
  - label: "Published Robocurve reference · YAM block placement at a 25% speed cap"
    source: "Table 4, Appendix C.2, p. 21"
    tags: [methodrole.baseline, evalenv.real-robot, action.cartesian-pose, cameraview.multi-view, modality.proprioception, task.pick-and-place, metric.success-rate, metric.cycle-time]
figures:
  - image: /paper/p/2609.39018/images/urai-decision-boundaries.png
    alt:
      en: "URAI connects the agent writing tools with the agent selecting them, with three timelines for model decisions and arm motion."
      ko: "도구를 작성하는 agent와 선택하는 agent를 잇는 URAI의 구조와 세 가지 제어 방식의 모델 호출 시점."
    caption:
      en: "Follow the blue arrows in (a) from a request to a new observation. The dots in (b) mark when the model decides again. The 50 Hz label belongs to local execution on the physical arms."
      ko: "(a)의 파란 화살표를 따라가면 도구 요청 후 새 관측을 받는 시점이 보인다. (b)의 점은 모델이 다시 판단하는 시점이다. 50 Hz는 로컬 제어기가 실물 팔에 명령을 보내는 빈도다."
    locator: "Fig. 1 · PDF p. 2"
    source: "https://arxiv.org/pdf/2609.39018v2#page=2"
  - image: /paper/p/2609.39018/images/urai-tool-arguments.png
    alt:
      en: "Two strokes in the URAI interface specify a sausage transfer and a cup pour, with the selected tool’s parameters on the right."
      ko: "URAI 화면에서 소시지를 접시로 옮기는 선과 컵을 기울여 붓는 선, 오른쪽의 도구별 parameter."
    caption:
      en: "Compare the endpoints at marker 4 and the settings at 6. Pouring adds tilt, hold time and rim clearance. The authors translated the interface labels into English."
      ko: "두 화면에서 4번 표시 근처의 선 양 끝과 6번의 설정을 비교해 보자. 컵을 기울일 때는 기울기, 유지 시간, 컵 가장자리의 여유 높이가 추가된다. 화면의 영어 표기는 저자들이 번역했다."
    locator: "Fig. 4 · PDF p. 18"
    source: "https://arxiv.org/pdf/2609.39018v2#page=18"
  - image: /paper/p/2609.39018/images/urai-agilex-rollouts.png
    alt:
      en: "Six frames for each of seven physical tasks on a pair of AgileX arms, including a cap twist, a block toss and a shirt fold."
      ko: "AgileX 양팔로 병뚜껑 풀기, 블록 던지기, 셔츠 접기 등 실물 task 일곱 가지를 수행하는 과정을 여섯 프레임씩 담은 그림."
    caption:
      en: "Read each row from the initial scene to the end. Pick-and-place appears in four rows. The folding row comes from the demonstration video and the other six from scored trials."
      ko: "각 행의 왼쪽부터 초기 장면과 마지막 장면을 따라가면 네 가지 task에서 pick-and-place를 재사용한다. 옷 접기 행은 시연 영상이고 나머지 여섯 행은 채점한 trial이다."
    locator: "Fig. 3 · PDF p. 9"
    source: "https://arxiv.org/pdf/2609.39018v2#page=9"
---

## At a Glance

- **Problem.** Asking a model where to move the gripper at every step takes time. A program written before motion can read sensors, but its author has to anticipate what to check.
- **Contribution.** The Universal Robot–Agent Interface (URAI) lets a model pick one complete motion at a time and inspect the outcome before choosing again.
- **Novelty.** One agent writes and tests reusable tools. Another chooses their arguments from the current scene. Local code handles the path, timing and gripper events.
- **Evidence.** In a test of unannounced 6 cm displacements on two RoboDojo tasks, online selection succeeded in **23/40** episodes and prewritten programs in **0/40** with the same tools.
- **Limitation.** A separate model pairing on five tasks with new starting layouts and no imposed disturbance yielded **22/50 versus 18/50**. The gain came from Swap Blocks.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## System Design

### Why the fifth call left the simulator at step 328

Two blocks sit on three pads. The robot has to swap them, moving one block at a time and pressing a button after every transfer. Both arms have to come home. On layout 15 of RoboDojo’s Swap Blocks, the left pad starts empty. GPT-6 Astra uses it to park the middle block. After two transfers and two presses the last block needs to go from left to right. The fifth request fails. The robot still has the block on the left and exactly the same number of simulator steps to spend. [Appendix D.2](https://arxiv.org/pdf/2609.39018v2#page=22) · [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

The key to that outcome is what the robot checks **before it starts moving**. At each decision the execution agent has the instruction, history, a 640 × 480 head-camera image, views from both wrists, both arms’ state and the remaining budget. A depth query gives the world coordinates of a head-camera pixel. The agent reads the tool’s argument names, ranges and defaults. It sends a tool name, the current observation ID, an arm, pixels and any additional settings. URAI rejects an ID after 120 seconds or as soon as the robot moves, whichever comes first. [Appendix B](https://arxiv.org/pdf/2609.39018v2#page=16) · [Appendix C.1](https://arxiv.org/pdf/2609.39018v2#page=19)

A pixel and its depth locate the visible surface. The backend projects the camera ray out to that depth and transforms the point into world coordinates. This fixes the top of a block but leaves a separate decision about how high to carry it. A human can adjust a path in a side view reconstructed from depth. A program can send control points and motion settings to the same planner. The two interfaces also share higher-level tools. Drawing from a sausage to a plate selects grasp and release points. Drawing from a cup to a container with the pouring tool also allows a tilt angle and a dwell time. [Eq. 3 and Appendix B](https://arxiv.org/pdf/2609.39018v2#page=17) · [Fig. 4](https://arxiv.org/pdf/2609.39018v2#page=18)

{% assign gui = page.figures[1] %}
{% include paper-figure.html figure=gui lang="en" %}

The code specifies a 3D path, an orientation along it, a speed profile, gripper events and tolerances. Path progress runs from zero to one. On a translating segment, dividing a short distance along the path by the requested speed gives its nominal duration. A turn in place or a stationary hold needs a separate timing rule. For ordinary placement the gripper waits for arrival before opening. A toss schedules release from progress along the path and a calibrated delay. The planner checks every stage, including the approach from the current pose, against motion and geometry limits. A rejected plan identifies the failed stage and costs zero simulator steps. The model still spends time making the request. [§3.3, Eqs. 1–2](https://arxiv.org/pdf/2609.39018v2#page=4) · [Appendix B](https://arxiv.org/pdf/2609.39018v2#page=17)

### Same two pixels, different clearance

Here is the unperturbed run. Each row in the authors’ log starts with a fresh observation. The robot uses a placement tool and a separate button tool. [Appendix D.2](https://arxiv.org/pdf/2609.39018v2#page=22) · [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

| Calls | What the robot does | Cumulative simulator steps |
| --- | --- | --- |
| 1–2 | Left arm moves the middle block to the left pad, then presses the button. | 87 → 161 |
| 3–4 | Right arm moves the right block to the middle. Left arm presses the button. | 254 → 328 |
| 5 | Astra asks the left arm to move a block from pixel (260, 280) to (378, 285). The planner rejects the carry. | 328 |
| 6 | The same arm transfers the block to the right pad. | 480 |
| 7 and a home command | The last press succeeds. The arm stops responding on return. Astra observes again and sends the arms home. | 554 → 561 |

Astra kept the same arm and both pixels but let the clearance fall from 6 cm to the 3 cm default. That change let the transfer run for 152 steps. The paper identifies the rejected stage and the successful retry, leaving the exact violated constraint unspecified. After the last press, repeating the tool would have requested another press. The tool reports completed stages, so Astra could request just the return. RoboDojo recorded success at step **561 of 700**. Direct control used 36 motion commands on this layout and ran out of steps. [Appendix D.2](https://arxiv.org/pdf/2609.39018v2#page=22)

One transfer can hide considerable work. In the first call, approach, grasp, lift, carry, placement, retraction and return took 15, 14, 9, 12, 14, 9 and 14 steps. The local executor handled all 87. When an agent judges the task complete or impossible, runs short of steps for another motion or reaches 100 commands, it sends the arms home for terminal scoring. Partial progress earns no success. A model waiting on a command can also poll it. Seven tool calls therefore need not mean seven model responses. [Appendix C.1](https://arxiv.org/pdf/2609.39018v2#page=19) · [Counting polls](https://arxiv.org/pdf/2609.39018v2#page=20) · [Appendix D.2](https://arxiv.org/pdf/2609.39018v2#page=22)

### What can change between episodes?

Changing clearance is a decision about one scene. Changing the way a gripper releases folded cloth requires a different intervention. During development a programming agent can revise the library, the executable code or the instructions for calling it. People can steer that work. The agent tests the changes and freezes validated versions. In scored RoboDojo runs the execution agent can read the schema but cannot read or edit the implementation. Both roles use fixed model weights. The original five tasks expose the same 13 tool names, with task-specific implementations for pouring balls and folding. [Fig. 2](https://arxiv.org/pdf/2609.39018v2#page=5) · [Appendix C.1](https://arxiv.org/pdf/2609.39018v2#page=20)

The original pick-and-place tool rejected the shirt as an oversized rigid object. Seven revisions introduced local thickness checks, synchronized transport, wrist tilt and vertical release. Taking the local 90th percentile of layer heights from depth in place of the median lets the fingers open above a fold. The input arguments stayed the same. Across ten layouts per version, Astra scored zero successes in each of the first four versions, then **2, 1, 4 and 2**. A better release still leaves a grasp problem. Agents often aimed so close to a sleeve tip that the fingers closed on air. [§4.3](https://arxiv.org/pdf/2609.39018v2#page=8) · [Appendix D.3](https://arxiv.org/pdf/2609.39018v2#page=23)

## Operating Conditions

### Who chooses the next tool?

The five simulated tasks cover pouring liquid, pouring balls, folding clothes, swapping blocks and stacking blocks. The agents share the same camera and depth access. Direct control specifies fingertip poses and gripper commands. In the program condition the model can inspect the scene, probe depth and test plans without motion. It writes one Python file. During execution the file can obtain fresh observations and branch on depth, remaining steps and tool replies, much like [the position checks in Code as Policies](/paper/p/2209.07753/). Only the online condition brings the model back to choose each successive tool. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=5) · [Appendix C.1](https://arxiv.org/pdf/2609.39018v2#page=19)

| RoboDojo simulation | Comparison per layout group | Full successes, baseline → online URAI |
| --- | --- | --- |
| Five tasks, layouts 0–4 | Direct control, four models × five tasks × five layouts | **18/100 → 53/100**, +35 percentage points. [Table 1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| Five tasks, layouts 15–19 | Same direct comparison on held-out layouts | **17/100 → 41/100**, +24 points. [Table 3](https://arxiv.org/pdf/2609.39018v2#page=7) |
| Five tasks, layouts 0–4 | Same tools, prewritten programs by Claude Opus 5.5 and GPT-6 Astra | **12/50 → 28/50**, +32 points. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| Five tasks, layouts 15–19 | Same two models and tools on held-out layouts | **18/50 → 22/50**, +8 points, paired p = 0.454. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| Stack Blocks and Swap Blocks, both layout groups | Same tools, programs by Astra and DeepSeek-V4-Flash, displacement after the first subgoal | **0/40 → 23/40**, +57.5 points. [Appendix D.1](https://arxiv.org/pdf/2609.39018v2#page=22) |

Claude Fable 5.1 and DeepSeek join Opus and Astra in the four-model rows. Some initial layouts informed tool development. In the held-out program comparison, online selection gained eight successes on Swap Blocks and lost four across the other tasks combined. The authors also fixed a simulator reset bug that left the spring button at 79% of its travel when scoring required a return above 90%. They applied the fix to every condition and reran affected trials. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) · [Appendix C.1](https://arxiv.org/pdf/2609.39018v2#page=20)

The last row changes the scene **after planning**. Without warning, the simulator shifts the third stacking block or the block still on its original pad by 6 cm. This distance describes the displacement of an object, separate from the clearance in the earlier example. Both denominators include episodes that failed before the simulator could move a block. The shift actually occurred in 34 online runs and 30 program runs. Online success was 13/20 on the initial layouts and 10/20 on the held-out layouts. Among pairs that both reached the trigger, only online selection succeeded in 11 pairs on the initial layouts and nine on held-out layouts. No pair went the other way. This is the clearest evidence for reconsidering the next call when a target moves. [Appendix D.1](https://arxiv.org/pdf/2609.39018v2#page=22)

### Which part saves time?

Holding the planner and stage parameters fixed, the authors required a separate call to advance each stage. That permitted another look or a new plan even mid-transfer. Success went from 27/50 with separate calls to 28/50 with whole tools. Mean model responses per episode fell from 53 to 28 for Opus and from 70 to 54 for Astra, saving 1.6 and 0.9 minutes respectively. Grouping the stages chiefly saved interaction time. In a separate test, letting programs query the SAM 3 segmentation model raised their initial score from 12/50 to 19/50. What a program can perceive also matters. [Table 3](https://arxiv.org/pdf/2609.39018v2#page=7) · [Appendix D.1](https://arxiv.org/pdf/2609.39018v2#page=22)

Time includes failures and, for programs, both planning and execution. Direct control had 60 minutes, URAI 45 and programs 45 overall with at most 30 for execution. Astra averaged 13.8 minutes under direct control, 9.4 online and 7.0 with a program. Across four agents and the five original tasks, URAI saved 10,200 output tokens per episode relative to direct control. Developing those tools used about 4.05 million output tokens. At that task mix the authors estimate roughly **400 episodes** to recover output tokens and **2,600** for input tokens. Folding and stacking each cost more tokens with URAI. Human development time is excluded. [Table 1](https://arxiv.org/pdf/2609.39018v2#page=6) · [Appendix D.5](https://arxiv.org/pdf/2609.39018v2#page=23) · [Table 9](https://arxiv.org/pdf/2609.39018v2#page=24)

On 15 further simulated tasks, direct control scored 14/225 and URAI 74/225. Each task had ten trials on initial layouts split between Astra and DeepSeek and five on held-out layouts with Astra. Six tasks remained unsolved by both methods. In a separate Pour Balls test, the authors held the original tool and failure records fixed at the start of development. Running Astra and DeepSeek on both layout groups gave 1/20 successes without revision and 10/20 each with task notes, execution memory or revised tool code. Several ways of keeping experience worked equally often here. [Table 7](https://arxiv.org/pdf/2609.39018v2#page=23) · [Table 8](https://arxiv.org/pdf/2609.39018v2#page=24)

### Seven tasks on two physical arms

Two six-axis AgileX PiPER-X arms carry parallel grippers with 70 mm travel. Four RealSense D435 RGB-D cameras watch from the wrists, overhead and in front. The local controller sends joint position references at a nominal 50 Hz. The gripper closes to contact under an effort limit. The setup lacks active force regulation. [Appendix B](https://arxiv.org/pdf/2609.39018v2#page=17) · [Appendix C.2](https://arxiv.org/pdf/2609.39018v2#page=21)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

| Physical task with GPT-6 Astra | Published reference | URAI on AgileX |
| --- | --- | --- |
| Unscrew a cap | GPT-Policy R3, 3/3 in 17.9 min on average | 3/3 in 5.1 min. The first trial omits diagnosis and repair. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |
| Tic-tac-toe, win or draw | GPT-Policy R8, 3/3 in 13.6 min | 3/3 in 5.0 min, including the human’s moves. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |
| Block into bowl | Robocurve YAM, 19/20 in 2.5 min at a 25% speed cap | 3/3 in 61.3 s on average at 1× speed. The last two reuse the first script. [§4.2](https://arxiv.org/pdf/2609.39018v2#page=8) |
| Four additional tasks | No same-task reference | Serve hot dogs 10/10, toss blocks 7/10, pour blocks 10/10, fold clothes 8/10. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |

Tossing requires all six blocks in the bowl. Average progress reached 91.7% across ten trials, while only seven trials cleared that requirement. Costs for each of the four additional tasks cover the first three trials. URAI counts model responses including polls and recovery, whereas GPT-Policy counts robot-tool requests. Subtracting one count from the other would mix two units. [Appendix C.2](https://arxiv.org/pdf/2609.39018v2#page=21)

## Further Analysis

A useful design to borrow is the report of the last completed stage. A rejected carry and an interrupted return need different retries even when both tools report trouble. [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

**Limitation (authors).** Hardware, speed and accounting differ across the physical systems, so the timing gaps cannot isolate the effect of URAI. [§5](https://arxiv.org/pdf/2609.39018v2#page=9)

**Proposed check.** On matched block layouts with and without displacement, compare calling the model after every tool with calling it only on a rejected plan, an interruption or a detected target shift, and record missed shifts, total time and full successes.

### Related Papers

- [How ReCaP checks which phase to resume after a dropped cube](/paper/p/2612.17848/)
- [How Explicit Intelligence updates a shelf transfer from the wrist camera during motion](/paper/p/2612.26639/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** gripper를 어디로 움직일지 매 단계 모델에 물으면 시간이 걸린다. 미리 작성한 프로그램도 센서를 읽을 수 있지만 어떤 변화를 확인할지는 코드를 짤 때 예상해야 한다.
- **기여.** Universal Robot–Agent Interface(URAI)에서는 모델이 블록 하나를 집어 옮기는 단위로 동작을 선택하고, 그 결과를 본 뒤 다음 행동을 정한다.
- **Novelty.** 한 agent가 재사용할 도구를 작성하고 검증한다. 다른 agent는 현재 장면에 맞춰 도구에 넘길 값을 고른다. 경로와 속도, gripper를 열고 닫을 시점은 로봇 쪽 코드가 처리한다.
- **검증.** RoboDojo의 두 task에서 예고 없이 블록을 6 cm 옮기는 실험을 했다. 같은 도구를 써도 실행 중 모델이 다음 도구를 고르면 **23/40**, 미리 작성한 프로그램이 고르면 **0/40** 성공했다.
- **한계.** 모델 조합을 바꿔 다섯 task에 새 초기 배치를 주고 도중에 개입하지 않은 별도 실험에서는 **22/50 대 18/50**이었다. 이득은 Swap Blocks에 집중됐다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 시스템 설계

### 다섯 번째 요청 뒤에도 왜 328 step에 머물렀을까

패드 세 곳에 블록 두 개가 놓여 있다. 빈 패드를 거쳐 두 블록의 자리를 바꾸되 한 번에 하나씩 옮기고, 매번 옮길 때마다 버튼을 눌러야 한다. 마지막에는 두 팔을 원위치로 돌려야 한다. RoboDojo의 Swap Blocks 중 15번 배치에서는 왼쪽 패드가 비어 있다. GPT-6 Astra가 가운데 블록을 여기에 잠시 둔다. 블록을 두 번 옮기고 버튼도 두 번 누른 뒤, 왼쪽에 남겨 둔 블록을 오른쪽으로 옮기라는 다섯 번째 요청이 실패한다. 블록은 여전히 왼쪽에 있고 남은 simulator step 수는 그대로다. [부록 D.2](https://arxiv.org/pdf/2609.39018v2#page=22) · [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

이유를 알려면 로봇이 **움직이기 전에 확인하는 것**부터 살펴봐야 한다. 다음 행동을 고르는 execution agent는 지시문과 실행 이력, 640 × 480 해상도의 head camera 영상, 양쪽 wrist camera 영상, 두 팔의 상태와 남은 step 수를 받는다. head camera 영상에서 한 픽셀을 지정해 depth를 조회하면 그 점의 world 좌표를 얻는다. agent는 도구가 받는 인자의 이름과 범위, 기본값을 읽는다. 이어서 도구 이름, 현재 관측의 ID, 사용할 팔과 픽셀, 추가 설정을 전송한다. 관측한 지 120초가 지나거나 그 전에 로봇이 한 번이라도 움직이면 해당 ID는 만료된다. [부록 B](https://arxiv.org/pdf/2609.39018v2#page=16) · [부록 C.1](https://arxiv.org/pdf/2609.39018v2#page=19)

픽셀과 depth로 알 수 있는 것은 눈에 보이는 표면의 위치다. 카메라에서 해당 픽셀로 향하는 광선을 depth에 맞춰 3차원 점으로 복원한 뒤 world 좌표계로 변환한다. 블록 윗면이 어디인지는 정해지지만, 블록을 집어 얼마나 높이 들어 옮길지는 따로 정해야 한다. 사람은 depth로 복원한 측면도에서 경로 높이를 바꿀 수 있다. 프로그램은 같은 planner에 제어점과 동작 설정을 전송한다. 사람과 프로그램이 쓸 수 있는 상위 도구도 같다. 예를 들어 소시지에서 접시까지 선을 그으면 양 끝이 집을 점과 놓을 점이 된다. 붓기 도구로 컵과 용기를 이으면 컵을 기울일 각도와 그 자세를 유지할 시간도 지정할 수 있다. [식 3과 부록 B](https://arxiv.org/pdf/2609.39018v2#page=17) · [Fig. 4](https://arxiv.org/pdf/2609.39018v2#page=18)

{% assign gui = page.figures[1] %}
{% include paper-figure.html figure=gui lang="ko" %}

코드는 3차원 경로와 경로를 따라 바뀌는 자세, 속도, gripper 동작 시점, 허용 오차를 정한다. 경로 진행도는 0에서 1까지다. 이동하는 구간에서는 경로를 짧게 나눠 각 구간의 길이를 요청 속도로 나눈 값이 그 구간의 기준 시간이 된다. 제자리 회전이나 정지 상태를 유지하는 구간에는 별도 시간 규칙이 필요하다. 보통 물체를 놓을 때는 목표 자세에 도달한 것을 확인한 뒤 gripper를 연다. 던질 때는 경로 진행도에 미리 측정한 해제 지연을 반영해 여는 시점을 정한다. planner는 현재 자세에서 시작점으로 접근하는 구간부터 모든 단계를 검사해 팔이 움직일 수 있는 범위와 공간 제약을 지키는지 확인한다. 거절하면 어느 단계가 문제인지 돌려준다. 이때 simulator step은 소모하지 않지만 모델이 요청을 만드는 시간은 든다. [§3.3, 식 1–2](https://arxiv.org/pdf/2609.39018v2#page=4) · [부록 B](https://arxiv.org/pdf/2609.39018v2#page=17)

### 두 픽셀은 그대로 두고 여유 높이를 바꾸다

저자들이 남긴 15번 배치의 실행 기록에는 외부 교란이 없다. 원문 표의 각 호출은 새 관측에서 출발한다. 패드에 블록을 놓는 도구와 버튼을 누르는 도구를 별도로 썼다. [부록 D.2](https://arxiv.org/pdf/2609.39018v2#page=22) · [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

| 호출 | 로봇의 동작 | 누적 simulator step |
| --- | --- | --- |
| 1–2 | 왼팔이 가운데 블록을 왼쪽 패드로 옮긴 뒤 버튼을 누른다. | 87 → 161 |
| 3–4 | 오른팔이 오른쪽 블록을 가운데로 옮기고 왼팔이 버튼을 누른다. | 254 → 328 |
| 5 | 왼팔로 픽셀 (260, 280)에서 (378, 285)까지 옮기도록 요청한다. planner가 운반 단계를 거절한다. | 328 |
| 6 | 같은 팔로 블록을 오른쪽 패드까지 옮긴다. | 480 |
| 7과 복귀 명령 | 마지막 버튼은 눌렀지만 돌아오던 팔이 응답을 멈춘다. Astra가 다시 관측하고 두 팔에 복귀 명령을 보낸다. | 554 → 561 |

Astra는 같은 팔과 두 픽셀을 유지하면서 운반 시 여유 높이를 6 cm에서 기본값인 3 cm로 되돌렸다. 이번에는 152 step을 들여 블록을 옮겼다. 논문은 어느 단계가 거절됐고 어떻게 재시도했는지 밝히지만 정확히 어떤 제약에 걸렸는지까지 설명하지는 않는다. 마지막 버튼을 누르고 돌아오다 멈췄을 때 똑같은 도구를 다시 부르면 버튼을 한 번 더 누르라는 요청이 된다. 도구가 어디까지 끝냈는지 알려 주므로 Astra는 복귀만 따로 요청할 수 있었다. RoboDojo는 허용된 **700 step 중 561번째**에 성공을 기록했다. 같은 배치에서 direct control은 동작 명령을 36번 보내고 허용 step을 모두 쓴 뒤 실패했다. [부록 D.2](https://arxiv.org/pdf/2609.39018v2#page=22)

한 번 옮길 때 로봇이 하는 일을 더 잘게 들여다보자. 첫 호출에서는 접근, 잡기, 들어 올리기, 운반, 놓기, 뒤로 빼기, 복귀에 각각 15, 14, 9, 12, 14, 9, 14 step이 들었다. 이 87 step은 모두 로봇 쪽 코드가 실행했다. agent가 성공했거나 더 진행할 수 없다고 판단할 때, 남은 step으로 다음 동작을 할 수 없을 때, 명령 100회에 도달했을 때는 두 팔을 복귀시키고 최종 상태로 채점한다. 일부만 끝내면 성공으로 세지 않는다. 모델이 이미 요청한 동작의 진행 상황만 다시 물어볼 수도 있으므로 표의 도구 호출 일곱 번과 모델의 응답 횟수는 구분해야 한다. [부록 C.1](https://arxiv.org/pdf/2609.39018v2#page=19) · [진행 상황 조회 집계](https://arxiv.org/pdf/2609.39018v2#page=20) · [부록 D.2](https://arxiv.org/pdf/2609.39018v2#page=22)

### 한 episode가 끝나면 무엇을 바꿀 수 있나

블록을 얼마나 높이 들어 옮길지는 그 장면에서 결정할 수 있다. 반면 접어 놓은 옷감 위에서 gripper를 여는 방식을 바꾸려면 도구 자체를 손봐야 한다. 개발 중에는 programming agent가 도구 목록, 실행 코드, 호출 지침을 고친다. 사람이 자연어로 방향을 제시할 수도 있다. 수정안을 시험하고 검증을 통과한 판본을 고정한다. RoboDojo 채점 중에 execution agent가 볼 수 있는 것은 호출 규격까지다. 내부 코드 열람과 수정은 허용하지 않는다. 두 역할 모두 모델 가중치는 고정한다. 처음 다섯 task에서 공개한 도구 이름은 13개로 같지만, 공 붓기와 옷 접기는 각 task에 맞게 고친 코드를 쓴다. [Fig. 2](https://arxiv.org/pdf/2609.39018v2#page=5) · [부록 C.1](https://arxiv.org/pdf/2609.39018v2#page=20)

처음 pick-and-place 도구는 셔츠를 너무 큰 강체로 판단해 요청을 거절했다. 일곱 번 고치면서 집을 곳 주변의 두께를 확인하고 두 팔의 운반 시점을 맞췄다. 손목을 기울이고 옷감을 수직으로 내려놓는 동작도 추가했다. depth로 구한 주변 옷감 높이의 중앙값을 쓰던 자리에 90번째 백분위수를 쓰면 이미 접혀 두툼해진 부분 위에서 손가락을 벌릴 수 있다. 도구에 넘기는 인자는 그대로다. Astra가 판본마다 배치 열 개씩 시험했을 때 처음 네 판은 모두 0회, 이어서 **2회, 1회, 4회, 2회** 성공했다. 놓는 동작이 좋아져도 집는 지점은 여전히 문제였다. agent가 소매 맨 끝을 골라 손가락이 허공에서 닫히는 일이 잦았다. [§4.3](https://arxiv.org/pdf/2609.39018v2#page=8) · [부록 D.3](https://arxiv.org/pdf/2609.39018v2#page=23)

## 작동 조건과 실험 결과

### 다음 도구를 누가 고르나

RoboDojo simulation에서 액체 붓기, 공 붓기, 옷 접기, 블록 자리 바꾸기, 블록 쌓기를 평가했다. 모든 조건에서 같은 카메라와 depth 조회 기능을 제공했다. direct control에서는 모델이 손끝의 목표 자세와 gripper 명령을 지정한다. 프로그램 조건에서는 모델이 먼저 장면을 보고 depth를 조회하고 움직임 없이 계획을 시험한 뒤 Python 파일 하나를 쓴다. 실행 중에도 프로그램은 새 관측을 요청하고 depth, 남은 step과 도구의 응답에 따라 분기할 수 있다. [Code as Policies에서 물체 위치를 다시 확인하는 방식](/paper/p/2209.07753/)이 그 예다. 온라인 선택 조건에서는 도구가 끝날 때마다 모델을 다시 불러 다음 도구를 고른다. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=5) · [부록 C.1](https://arxiv.org/pdf/2609.39018v2#page=19)

| RoboDojo simulation | 배치 묶음별 비교 조건 | 완전 성공 횟수, 비교군 → 온라인 URAI |
| --- | --- | --- |
| 다섯 task, 배치 0–4 | direct control, 모델 4개 × task 5개 × 배치 5개 | **18/100 → 53/100**, +35%p. [Table 1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| 다섯 task, 배치 15–19 | 개발에서 제외한 배치로 같은 direct control 비교 | **17/100 → 41/100**, +24%p. [Table 3](https://arxiv.org/pdf/2609.39018v2#page=7) |
| 다섯 task, 배치 0–4 | 같은 도구로 Claude Opus 5.5와 GPT-6 Astra가 미리 작성한 프로그램 | **12/50 → 28/50**, +32%p. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| 다섯 task, 배치 15–19 | 개발에서 제외한 배치에 같은 두 모델과 도구 적용 | **18/50 → 22/50**, +8%p, 짝지은 검정 p = 0.454. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) |
| Stack Blocks와 Swap Blocks, 두 배치 묶음 모두 | Astra와 DeepSeek-V4-Flash가 같은 도구로 미리 짠 프로그램, 첫 하위 목표 뒤 블록 이동 | **0/40 → 23/40**, +57.5%p. [부록 D.1](https://arxiv.org/pdf/2609.39018v2#page=22) |

네 모델을 비교한 행에는 Opus와 Astra에 Claude Fable 5.1과 DeepSeek가 더해진다. 초기 배치 중 일부는 도구 개발에 쓰였다. 개발에서 제외한 배치에서는 온라인 선택이 미리 작성한 프로그램보다 Swap Blocks에서 여덟 번 더 성공했고 나머지 네 task를 합치면 네 번 덜 성공했다. 블록 교환 실험에는 simulator 수정도 필요했다. 초기화 후 버튼이 전체 이동 거리의 79% 지점에 머물렀는데 채점 기준은 90%를 넘겨 복귀하는 것이었다. 저자들은 모든 조건에 같은 수정을 적용하고 영향을 받은 실험을 다시 했다. [§4.1](https://arxiv.org/pdf/2609.39018v2#page=6) · [부록 C.1](https://arxiv.org/pdf/2609.39018v2#page=20)

마지막 행은 **계획을 세운 뒤** 장면이 달라지는 경우다. 첫 하위 목표를 달성하면 simulator가 쌓을 세 번째 블록이나 원래 패드 위에 아직 남은 블록을 예고 없이 6 cm 옮긴다. 여기서 6 cm는 앞 사례의 운반 여유 높이와 별개로 물체가 이동한 거리다. 두 조건의 분모에는 블록이 움직이기도 전에 실패한 시도까지 들어간다. 실제 교란은 온라인 선택에서 34회, 프로그램에서 30회 일어났다. 온라인 선택은 초기 배치에서 13/20, 새 배치에서 10/20 성공했다. 양쪽 다 교란 시점까지 도달한 쌍 중 온라인 선택만 성공한 경우가 초기 배치에서 11쌍, 새 배치에서 9쌍이었다. 반대로 프로그램만 성공한 쌍은 없었다. 목표물이 옮겨 갔을 때 다음 호출을 다시 판단하는 이점이 가장 뚜렷하게 드러나는 비교다. [부록 D.1](https://arxiv.org/pdf/2609.39018v2#page=22)

### 어느 부분에서 시간을 아꼈나

planner와 단계별 설정을 고정하고 한 단계씩 호출해야만 다음 단계로 넘어갈 수 있게 바꿨다. 블록을 옮기는 도중에도 다시 관측하거나 계획을 새로 짤 수 있다. 단계별 호출에서 27/50, 도구 하나로 동작 전체를 실행할 때 28/50 성공했다. 한 번에 실행하자 episode당 평균 모델 응답 횟수가 Opus는 53회에서 28회로, Astra는 70회에서 54회로 줄었다. 각각 1.6분과 0.9분을 아꼈다. 동작을 묶었을 때 가장 뚜렷한 효과는 모델과 주고받는 시간의 절감이었다. 별도 실험에서 프로그램이 영상에서 물체 영역을 구하는 segmentation 모델 SAM 3를 쓰게 하자 초기 배치의 성공 횟수도 12/50에서 19/50으로 늘었다. 프로그램이 무엇을 볼 수 있는지도 결과에 영향을 준다. [Table 3](https://arxiv.org/pdf/2609.39018v2#page=7) · [부록 D.1](https://arxiv.org/pdf/2609.39018v2#page=22)

평균 시간에는 실패한 시도와 프로그램을 짜는 시간도 들어간다. direct control에는 60분, URAI에는 45분, 프로그램에는 계획과 실행을 합쳐 45분을 주되 실행은 30분까지 허용했다. Astra의 평균은 direct control 13.8분, 온라인 선택 9.4분, 프로그램 7.0분이다. 네 모델과 처음 다섯 task의 평균을 내면 URAI가 direct control보다 episode당 출력 토큰 10,200개를 아꼈다. 이 도구들을 개발할 때 쓴 출력 토큰은 약 405만 개다. 저자들은 같은 비율로 task를 반복할 때 개발에 쓴 출력 토큰을 상쇄하는 데 약 **400 episode**, 입력 토큰은 약 **2,600 episode**가 필요하다고 추산했다. 옷 접기와 블록 쌓기는 URAI를 쓸 때 토큰이 더 들었다. 사람이 개발에 쓴 시간은 이 계산에서 빠져 있다. [Table 1](https://arxiv.org/pdf/2609.39018v2#page=6) · [부록 D.5](https://arxiv.org/pdf/2609.39018v2#page=23) · [Table 9](https://arxiv.org/pdf/2609.39018v2#page=24)

추가 simulation task 15개에서 direct control은 14/225, URAI는 74/225 성공했다. task마다 초기 배치에서 Astra와 DeepSeek가 다섯 번씩, 개발에서 제외한 배치에서 Astra가 다섯 번씩 시도했다. 두 방식 모두 한 번도 풀지 못한 task도 여섯 개였다. 별도 Pour Balls 실험에서는 같은 초기 도구와 같은 실패 기록으로 개발을 시작했다. Astra와 DeepSeek로 두 배치 묶음을 평가했을 때 아무것도 고치지 않으면 1/20 성공했고, 지침에 메모를 넣거나 실행 경험을 기억에 남기거나 도구 코드를 고치면 세 조건 모두 10/20 성공했다. 여기서는 경험을 여러 형태로 남겨도 성공 횟수가 같았다. [Table 7](https://arxiv.org/pdf/2609.39018v2#page=23) · [Table 8](https://arxiv.org/pdf/2609.39018v2#page=24)

### 실물 양팔로 수행한 일곱 가지 task

6자유도 AgileX PiPER-X 두 대에 개폐 폭 70 mm의 평행 gripper를 달았다. RealSense D435 RGB-D 카메라 네 대가 양 손목과 작업대 위, 정면에서 장면을 본다. 로컬 제어기는 명목상 50 Hz로 관절 위치 명령을 보내고 gripper는 구동력 상한을 둔 채 물체에 닿을 때까지 닫힌다. 접촉력을 목표값에 맞추는 능동적인 force control은 쓰지 않았다. [부록 B](https://arxiv.org/pdf/2609.39018v2#page=17) · [부록 C.2](https://arxiv.org/pdf/2609.39018v2#page=21)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

| GPT-6 Astra 실물 task | 기존 공개 실험 | AgileX에서 실행한 URAI |
| --- | --- | --- |
| 병뚜껑 풀기 | GPT-Policy R3, 3/3, 평균 17.9분 | 3/3, 평균 5.1분. 첫 trial의 진단과 수정 시간은 제외했다. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |
| 틱택토에서 이기거나 비기기 | GPT-Policy R8, 3/3, 평균 13.6분 | 3/3, 평균 5.0분. 사람이 수를 두는 시간도 포함했다. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |
| 블록을 그릇에 넣기 | Robocurve YAM, 속도 상한 25%, 19/20, 평균 2.5분 | 1배속에서 3/3, 평균 61.3초. 두 번째부터 첫 번째 스크립트를 재사용했다. [§4.2](https://arxiv.org/pdf/2609.39018v2#page=8) |
| 추가 task 네 개 | 같은 task의 공개 비교군 없음 | 핫도그 차리기 10/10, 블록 던지기 7/10, 블록 붓기 10/10, 옷 접기 8/10. [Table 4](https://arxiv.org/pdf/2609.39018v2#page=8) |

던지기는 블록 여섯 개가 전부 그릇에 들어가야 성공이다. 열 번에 걸쳐 그릇 안에 들어간 블록 비율은 평균 91.7%였지만 여섯 개를 모두 넣은 trial은 일곱 번이었다. 추가 task 네 개의 시간과 토큰은 각각 처음 세 trial에서만 측정했다. URAI는 진행 상황을 묻거나 실패를 복구하는 과정까지 모델 응답을 모두 세고, GPT-Policy는 로봇 도구에 보낸 요청을 센다. 두 수치를 그대로 비교해 호출이 얼마나 줄었다고 계산하기 어렵다. [부록 C.2](https://arxiv.org/pdf/2609.39018v2#page=21)

## 추가 분석

다른 시스템에도 적용해 볼 만한 설계는 도구가 마지막으로 끝낸 단계를 알려 주는 것이다. 운반 계획이 거절됐을 때와 버튼을 누른 뒤 복귀하다 멈췄을 때는 재시도해야 하는 동작이 다르다. [Table 6](https://arxiv.org/pdf/2609.39018v2#page=23)

**한계(저자).** 실물 실험은 장비, 속도 설정, 집계 방식이 달라 시간 차이에서 URAI만의 효과를 분리할 수 없다. [§5](https://arxiv.org/pdf/2609.39018v2#page=9)

**확인 제안.** 같은 배치에 교란 유무를 각각 적용하고, 매번 도구 실행 뒤 모델을 부르는 조건과 계획 거절·실행 중단·목표 이동 감지 때만 부르는 조건에서 놓친 이동 횟수, 전체 시간, 완전 성공 횟수를 비교해 보자.

### 관련 논문

- [ReCaP이 떨어뜨린 큐브를 다시 집고 어느 단계부터 재개할지 확인하는 방법](/paper/p/2612.17848/)
- [Explicit Intelligence가 선반에서 물체를 옮기는 도중 손목 카메라로 경로를 보정하는 방법](/paper/p/2612.26639/)
