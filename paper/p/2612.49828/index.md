---
layout: paper-brief
nav_exclude: true
section: paper
title: "Read, Act, Check: A Code-Writing Robot Agent with Task Knowledge from Human Demonstrations"
description: "TermiAgent-RSI solved 27 of 34 RoboCasa365 validation tasks with notes from other tasks and 22 without notes. What did the robot learn about picking up a bowl?"
paper_id: arxiv:2612.49828
permalink: /paper/p/2612.49828/
comment_id: paper-2612.49828
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Sheng Wang", "Yong Yin", "Yiyang Yu", "Yanxi Lu", "Guangrui Shen", "Yingzhe Li", "Yuanjun Sun", "Guanxiong Sun", "Qing Yu"]
affiliations: ["Termitech", "Faculty of Information Science and Computing, University of Macau, Macau SAR, China", "School of Electrical Engineering and Computer Science, The University of Queensland", "Queen’s University Belfast"]
venue: "Technical Report, December 2026 (arXiv, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49828v1
aliases: ["TermiAgent-RSI", "GCWM 1.5", "Read, Act, Check", "RoboCasa365", "StackBowlsCabinet"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49828v1
  - label: RoboCasa365 leaderboard
    url: https://robocasa.ai/leaderboard.html
summary: "TermiAgent-RSI turns three human demonstrations per task into a page of advice that a robot can retrieve while writing code for a different task. On one RoboCasa365 validation seed it solved 27 of 34 tasks using only other tasks’ notes, compared with 22 without notes and 29 with the full collection."
summary_ko: "TermiAgent-RSI는 과제마다 사람의 시연 세 건을 한 쪽짜리 지침으로 정리해 로봇이 다른 과제의 실행 코드를 쓸 때도 찾아보게 한다. RoboCasa365의 한 validation seed에서 34개 과제 중 메모가 없으면 22개, 다른 과제의 메모만 주면 27개, 전체를 열어 두면 29개에 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, topic.failure-detection, contribution.method, contribution.system, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, goal.generalization, goal.success-improvement]
featured_tags: [system.code-as-policy, mechanism.retrieval, agent.failure-recovery, bench.robocasa365, trainstage.training-free]
conditions:
  - label: "Read · gpt-6.3-astra · three human demonstrations for each of 300 pretrain_human300 tasks"
    source: "§3.2, pp. 4–5, Fig. 1, Appendix B"
    tags: [methodrole.proposed-method, lineage.vlm, family.llm, family.vlm, trainstage.training-free, adapt.frozen-backbone, datasource.simulation-data, datasource.robot-demonstrations, datasource.human-demonstrations, collectionmethod.teleoperation, bench.robocasa365, dataunit.trajectory, dataunit.frame, dataunit.document, annotation.language-instruction, modality.language, modality.rgb, modality.proprioception, cameraview.multi-view, frame.robot-base-frame]
  - label: "SAM 3 and FoundationStereo · measurement from simulated color cameras"
    source: "§3.1, p. 4, Appendix B"
    tags: [methodrole.frozen-tool, evalenv.simulation, bench.robocasa365, sim.mujoco, topic.3d-perception, role.state-estimator, cameraview.multi-view, trainstage.training-free]
    sensors:
      - [modality.rgb, origin.simulated, stage.inference-only]
      - [modality.rgb, origin.simulated, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.inference-only]
      - [modality.depth, origin.estimated, use.planner-input, stage.inference-only]
  - label: "TermiAgent-RSI · PandaOmron · 18 Atomic-Seen and 16 Composite-Seen tasks, 30 seeds each"
    source: "§§2–4.1, pp. 3–7, Eqs. 1–3, Tables 1, 3, Appendix B"
    tags: [methodrole.proposed-method, lineage.vlm, family.llm, family.vlm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.executor, role.verifier, mechanism.retrieval, evalenv.simulation, bench.robocasa365, sim.mujoco, envframework.robosuite, embodiment.mobile-manipulator, armcount.single-arm, morphology.two-finger, task.mobile-manipulation, task.grasping, task.pick-and-place, task.regrasping, object.articulated-object, scenario.multi-stage, scenario.long-horizon, modality.language, cameraview.multi-view, action.policy-code, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, exposure.seen, split.episode-split, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.cycle-time, repro.environment-spec, repro.seeds]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.depth, origin.estimated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback]
      - [modality.proprioception, signal.slip, origin.derived, use.verifier-input]
  - label: "TermiAgent-RSI · PandaOmron · 16 Composite-Unseen tasks without their own demonstrations, 30 seeds each"
    source: "§§2–4.1, pp. 3–7, Eqs. 1–3, Tables 1, 3"
    tags: [methodrole.proposed-method, lineage.vlm, family.llm, family.vlm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.executor, role.verifier, mechanism.retrieval, evalenv.simulation, bench.robocasa365, sim.mujoco, envframework.robosuite, embodiment.mobile-manipulator, armcount.single-arm, morphology.two-finger, task.mobile-manipulation, task.grasping, task.pick-and-place, scenario.multi-stage, scenario.long-horizon, modality.language, cameraview.multi-view, action.policy-code, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, split.task-split, transfer.cross-task-transfer, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.cycle-time, repro.environment-spec, repro.seeds]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.depth, origin.estimated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback]
      - [modality.proprioception, signal.slip, origin.derived, use.verifier-input]
  - label: "Leaderboard reference · highest agentic entry from other teams as cited by the authors"
    source: "§4.1, p. 7, ref. 14"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, metric.success-rate]
  - label: "Leaderboard reference · highest trained policy as cited by the authors"
    source: "§4.1, p. 7, ref. 14"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, metric.success-rate]
  - label: "Read · full collection, own page removed or no notes · 34 seen tasks on seed 12"
    source: "Table 2 row 1, §4.2, p. 8"
    tags: [methodrole.ablation, mechanism.retrieval, evalenv.simulation, bench.robocasa365, sim.mujoco, exposure.seen, probe.controlled-ablation, probe.example-removal, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Check, contact guidance and higher reply limits together · 68 seen episodes on seeds 16–17"
    source: "Table 2 row 2, §4.2, p. 8"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, sim.mujoco, exposure.seen, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.proprioception, signal.slip, origin.derived, use.verifier-input]
  - label: "turn_part and shorter image history · five seen tasks on seeds 16–17"
    source: "§3.3, Table 2 caption and row 3, §4.2"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, sim.mujoco, exposure.seen, object.articulated-object, task.regrasping, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Default speed with empty gripper · slow arm steps over 15 selected validation episodes"
    source: "Table 2 row 4, §4.2, p. 8"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, sim.mujoco, exposure.seen, statistics.multiple-seeds, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2612.49828/images/fig1-read-act-check.png
    alt:
      en: "Six moments from a bowl demonstration above a Python program that stops at the fourth robot call."
      ko: "위에는 그릇을 옮기는 시연의 여섯 장면이, 아래에는 네 번째 로봇 호출에서 멈추는 Python 코드가 있다."
    caption:
      en: "The top row runs once per task. In the example below, a slip at the fourth call cancels the fifth, which would have opened the gripper. The program illustrates the mechanism."
      ko: "윗줄은 과제별로 한 번 거치는 과정이다. 아래 예시 코드에서 네 번째 호출 중 그릇이 미끄러지면 gripper를 여는 다섯 번째 호출을 건너뛴다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.49828v1#page=3
  - image: /paper/p/2612.49828/images/fig2-success-by-task.png
    alt:
      en: "Three groups of horizontal bars show the number of successes out of 30 episodes on each RoboCasa365 task."
      ko: "RoboCasa365의 세 과제군에서 과제마다 30회 중 성공한 횟수를 가로 막대로 나타냈다."
    caption:
      en: "Read down each column to see the spread within a group. In the middle column, stacking bowls succeeded 30 times and scrubbing a cutting board succeeded 13 times."
      ko: "각 열을 아래로 읽으면 같은 과제군 안에서 성적이 얼마나 달랐는지 보인다. 가운데 열에서 그릇 쌓기는 30회, 도마 문지르기는 13회 성공했다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.49828v1#page=7
---

## At a Glance

- **Problem.** A coding agent can locate two bowls and still miss a useful shortcut. If the bowls nest securely, one trip to the cabinet will do. How can the agent learn that before its first attempt?
- **Contribution.** TermiAgent-RSI builds a fixed collection of 300 pages from human teleoperation recordings. An instruction retrieves three pages even when nobody demonstrated that exact task.
- **Novelty.** The pages describe choices the robot can check with its tools. A shared prompt guides code generation, and a monitor can stop the program between robot calls when the gripper loses its hold or a motion falls short.
- **Evidence.** In RoboCasa365 simulation the agent succeeded in 1,398 of 1,500 episodes, including 448 of 480 on 16 tasks missing from the demonstration set.
- **Limitation.** The comparison that removes the notes covers one validation seed on 34 seen tasks. The authors did not run that comparison on the 16 unseen tasks.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### One trip to the shelf or two?

Two bowls sit on a counter below an open cabinet. The smaller bowl needs to end up inside the larger one on the shelf. If the robot stacks them on the counter, it can carry both by the larger rim. But what happens if the smaller bowl covers the very edge the fingers need to pinch? In that case, the advice in [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12) is to put the large bowl away first and come back for the small one. An unstable stack calls for the same change of plan.

That decision appears on the page for StackBowlsCabinet. Its author was a language model reading three recordings. In [HexaShell, an agent drafts task instructions from previous attempts for a person to review](/paper/p/2610.23479/). TermiAgent-RSI borrows the interface for moving and measuring, then supplies its own prompts, task notes and execution loop. The evaluation uses four modules of the authors’ larger GCWM 1.5 system for knowledge extraction, storage, planning and execution feedback. Learning from the robot’s own attempts remains future work. [§1](https://arxiv.org/pdf/2612.49828v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.49828v1#page=4)

### What survives from the recordings

Read takes three demonstrations from each task in `pretrain_human300`, which covers 65 atomic and 235 composite tasks. For a list of length *n*, it rounds the positions `0`, `n/3` and `2n/3` to the nearest integers. The bowl page came from recordings 0, 34 and 69. Each recording contains images, states and actions at 20 Hz. Read selects up to 12 moments, keeping the beginning and end, gripper openings and closings, and switches between driving the base and moving the arm. [§3.2](https://arxiv.org/pdf/2612.49828v1#page=4)

At each moment the writer sees a stitched image from three cameras, the distance and turn of the base since the preceding moment, the hand position relative to the base and the finger gap **half a second later**. The delay gives a closing command some context. The bowl page suggests looking for a gap of about 1.4–2.7 cm after pinching the bowl wall. Fingers that close almost all the way may have missed it. Those numbers are advice for this grasp. The robot still needs to check the lift in its camera views. [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12)

One request to `gpt-6.3-astra` at high reasoning effort includes all three instructions and timelines, the pictures and the full system prompt that the robot will use. The writer can therefore recommend specific tools such as `rim_pick`. It records how the layout may vary, which operation to try first and what to inspect afterward. The 300 pages, each 2,638–3,467 characters long, receive no human edits or simulator success labels. No model parameters change. The pages stay fixed throughout evaluation. [§3.2](https://arxiv.org/pdf/2612.49828v1#page=5)

At the start of an episode, Read scores the current instruction against the distinct demonstration instructions attached to each page. BM25 measures the match through the words in the instructions. Each page gets the **highest** score among its instructions. The three pages with the best scores enter the conversation. The ranking never needs a task ID. A task missing from the collection can still find advice through a shared object, fixture or action. [Eq. 1](https://arxiv.org/pdf/2612.49828v1#page=5)

### From a measured rim to a robot call

Act receives the instruction, the initial poses of the hand and base, three starting images and limits on control steps, replies and time. The retrieved pages follow in a second message. The same model now uses xhigh reasoning effort and up to 8,192 output tokens per reply. It can run a program in a persistent Python session or call `finish`. A shared system prompt, the three pages and the conversation so far guide each program. The starting images stay in context as older intermediate views drop out. [Eq. 2](https://arxiv.org/pdf/2612.49828v1#page=5) · [Implementation](https://arxiv.org/pdf/2612.49828v1#page=7)

To decide which bowl is larger, the page asks the robot to measure both rim diameters. The nearer bowl can look larger in a picture. The robot gets calibrated color views from both shoulders and the wrist. SAM 3 finds the named objects. FoundationStereo estimates depth from the left and right images, and the interface projects it into the wrist view. With an empty gripper the hand can also move sideways a few centimeters for a second wrist image. The robot uses its own joint readings and model to mask its body. The simulator supplies no depth or segmentation to the agent. [§3.1](https://arxiv.org/pdf/2612.49828v1#page=4)

On the one-trip route, one finger goes inside the small bowl and the other outside. The pinch holds a single wall, so the fingers sit off center. The page tells the agent to use the measured offset between the pinch and the bowl center to line up the two **bowl centers**. After lowering and releasing the small bowl, it must check that the bowl settled inside instead of balancing on the rim. A new measurement guides the next pick, this time with `outer=True` on the bottom bowl. Both bowls should rise together. Before moving inward, the bottom of the stack must clear the shelf lip. A shoulder view can confirm that the large bowl rests fully on the shelf, the smaller one sits inside it and the gripper holds neither. [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12)

### What happens if the bowl slips?

An image requested in Python normally reaches the planner only when the program returns. The planner therefore ends a stage where it needs visual confirmation. Even within one stage, a failed motion can invalidate several lines of code. In the illustrative program in [Fig. 1](https://arxiv.org/pdf/2612.49828v1#page=3), the first two calls measure the bowls. The third picks up the smaller bowl by its rim. The fourth calls `goto` with 0.12 added to the vertical coordinate of the larger bowl’s center. The fifth would open the gripper.

The fourth call reports a slip, so Check stops the program before the fingers open. The skipped call consumes no control steps. The planner receives the name of the failed call, the reason, the measurements, a fresh wrist image and the remaining budget. It can back away, measure the rim again and change its approach in a new program. The paper gives the recovery rule and the sample code separately. It does not trace a particular test episode through that retry. [§3.3](https://arxiv.org/pdf/2612.49828v1#page=5) · [§3.4 and Eq. 3](https://arxiv.org/pdf/2612.49828v1#page=6)

The underlying interface already raises exceptions for a lost object or an impossible motion. It can also return normally while reporting that the arm stopped short or that the object turned in the fingers. Check inspects the state after each motion or gripper call and stops on the first deviation. Joint positions and commands provide this signal. The wrist image then helps the planner choose a response. [Tripwire lets the agent write an interrupt that runs before each control step](/paper/p/2611.27182/). Here the fixed check runs at robot call boundaries, and a call can take many steps. [§3.4](https://arxiv.org/pdf/2612.49828v1#page=7)

A separate primitive handles doors, lids and knobs locally. `turn_part` follows the hinge in arcs of at most 30° and checks the finger gap after each arc. A narrowing of at least 3 mm or a lost handle triggers release, retreat, a fresh measurement and a new grasp, with up to two such retries. If the primitive returns before completing the requested angle, Check hands control back to the planner. The 3 mm rule belongs to this primitive. [§§3.3–3.4](https://arxiv.org/pdf/2612.49828v1#page=6)

## Evidence

### Which pages helped?

The authors tested Read by running each of the 34 seen tasks once per condition on the same validation seed. The authors kept the rest of the agent fixed and changed which pages it could retrieve. With the full collection, the task’s own page came first in 33 of 34 cases. Removing it before retrieval forced the same search to draw on other tasks. [Table 2, row 1 and §4.2](https://arxiv.org/pdf/2612.49828v1#page=8)

| RoboCasa365 simulation · seed 12 | Successes | Success rate | Gain over no notes |
| --- | ---: | ---: | ---: |
| No notes | 22/34 | 64.7% | — |
| Other tasks’ pages only | 27/34 | 79.4% | 14.7 percentage points |
| Full collection | 29/34 | 85.3% | 20.6 percentage points |

With the full collection the agent solved seven more tasks than it did without notes. Even after removing the page for each target task, the agent solved five more tasks than it did without notes. The totals do not identify which individual tasks changed outcome. They support the idea that advice can travel across tasks. The experiment still used 34 tasks the team had available during development. It leaves open how much the notes contributed on the 16 held-out tasks.

### How did the complete agent perform?

The test used RoboCasa 1.0.1 on robosuite and MuJoCo. Each seed starts a fresh simulator and conversation in a kitchen from the pretraining scenes. A PandaOmron mobile manipulator executes 12-dimensional actions at 20 Hz through the interface’s inverse kinematics. [PLAMI can hand a RoboCasa365 instruction to a frozen policy and inspect its action chunks](/paper/p/2612.19034/). Here the planner writes calls to the robot interface directly. The reported 20 Hz describes the controller. A model reply can span a sequence of motions. [§2](https://arxiv.org/pdf/2612.49828v1#page=3) · [§3.4](https://arxiv.org/pdf/2612.49828v1#page=6)

RoboCasa checks success after every control step and ends an episode as soon as the goal holds. The planner never sees the score. Atomic tasks allow 450–1,050 steps and composite tasks 1,200–4,350, with additional limits on time and replies. Development used seeds 0–19. Test seeds 20–49 give each task equal weight with 30 trials apiece. [Table 1 and §4.1](https://arxiv.org/pdf/2612.49828v1#page=7)

| RoboCasa365 test group | Tasks | Successes | Success rate | Mean episode duration (min) |
| --- | ---: | ---: | ---: | ---: |
| Atomic-Seen | 18 | 509/540 | 94.26% | 7.2 |
| Composite-Seen | 16 | 441/480 | 91.88% | 14.6 |
| Composite-Unseen | 16 | 448/480 | 93.33% | 17.7 |
| Overall | 50 | 1,398/1,500 | 93.20% | — |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

The agent stacked bowls successfully in all 30 trials. It succeeded only 13 times on ScrubCuttingBoard in the same group. Different tasks make up the two composite groups, so their similar averages leave room for large differences in difficulty. Unseen refers to absence from the demonstration set. All three groups use the same pool of pretraining kitchens. The authors’ overall 95% interval of 92.06–94.34% treats episodes within each task as independent. [§2](https://arxiv.org/pdf/2612.49828v1#page=3) · [Table 3](https://arxiv.org/pdf/2612.49828v1#page=11)

The authors cite 77.1% for the highest scoring agent from another team and 69.2% for the best trained policy on the leaderboard they consulted in December 2026. The corresponding gaps are 16.1 and 24.0 percentage points. These comparisons cover complete systems with different models and tools. The report gives no matched run that attributes either gap to retrieval alone. [§4.1](https://arxiv.org/pdf/2612.49828v1#page=7) · [Ref. 14](https://arxiv.org/pdf/2612.49828v1#page=9)

### What else changed during development?

The authors recorded 84 drops in 390 validation grasps. The next three checks address losses during transport, handles slipping during turns and the cost of slow motion. Each uses a different subset of validation episodes. [Table 2, rows 2–4 and §4.2](https://arxiv.org/pdf/2612.49828v1#page=8)

| Change in simulation | Episodes | Without → with |
| --- | --- | --- |
| Check, contact guidance and a higher reply limit | 34 seen tasks, seeds 16–17 | 57/68 → 60/68 successes |
| `turn_part` and fewer images kept in context | Five tasks with articulated parts, seeds 16–17 | 7/10 → 9/10 successes |
| Default speed with an empty hand | 15 selected episodes, seeds 16–19 | 5,303 → 2,506 slow arm steps |

The three extra successes in the first row amount to a gain of 4.4 percentage points. Better grasp instructions or more chances to replan could also explain that gain. The second comparison changes image history along with the primitive. The last counts only the steps the arm spent moving slowly with an empty gripper. It gives no direct estimate of total time saved.

## Further Analysis

I would keep the distinction between a transferable decision and a fresh measurement. A page can say when to carry two bowls together, while the robot measures whether the fingers have room to grip the larger rim in this kitchen.

**Limitation (authors).** Most remaining failures exhausted an episode budget, and testing on a physical robot remains future work. [§5](https://arxiv.org/pdf/2612.49828v1#page=8)

**Proposed check.** On the same 16 held-out tasks and seeds, compare the retrieved pages with unrelated pages of matched length and with no pages, keeping the planner, feedback and budgets fixed to test whether matching the instruction adds value.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 코드를 쓰는 에이전트가 그릇 두 개의 위치를 찾아도, 두 그릇을 포개서 선반까지 한꺼번에 옮겨도 될지 판단하기는 어렵다. 첫 시도 전에 이런 요령을 어디서 배울 수 있을까?
- **기여.** TermiAgent-RSI는 사람이 원격으로 로봇을 조작한 기록을 300쪽의 메모로 정리해 평가 내내 그대로 쓴다. 해당 과제의 시연이 없어도 지시문을 바탕으로 세 쪽을 찾아온다.
- **Novelty.** 메모에는 로봇이 도구로 확인할 수 있는 선택 기준을 적는다. 공통 prompt를 바탕으로 코드를 쓰고, 물체를 놓치거나 목표 위치까지 움직이지 못하면 다음 호출 전에 실행을 중단한다.
- **검증.** RoboCasa365 simulation에서 1,500회 중 1,398회 성공했다. 그중 시연 데이터에 없는 16개 과제에서는 480회 중 448회 성공했다.
- **한계.** 메모를 제거하는 비교는 한 validation seed에서 시연이 있는 34개 과제에만 실시했다. 시연이 없는 16개 과제에서는 같은 비교를 하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 선반까지 한 번에 옮길까, 두 번에 나눌까?

열린 찬장 아래 조리대에 그릇 두 개가 놓여 있다. 로봇은 찬장 선반에 큰 그릇을 놓고 그 안에 작은 그릇이 들어가게 해야 한다. 조리대에서 미리 포개면 큰 그릇의 테두리를 집어 둘을 한 번에 옮길 수 있다. 그런데 작은 그릇이 손가락으로 집어야 할 바로 그 부분을 가려 버리면 어떻게 할까? [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12)의 지침은 큰 그릇을 먼저 선반에 올린 뒤 작은 그릇을 따로 가져오라고 한다. 포갠 상태가 불안정해 보여도 두 번에 나눠 옮긴다.

이 판단 기준은 StackBowlsCabinet 과제에 해당하는 한 쪽짜리 메모에 들어 있다. 사람이 조작한 기록 세 건을 읽고 언어 모델이 쓴 글이다. [HexaShell에서는 에이전트가 앞선 시도에서 과제별 지침을 뽑아 초안을 쓰고 사람이 검토한다](/paper/p/2610.23479/). TermiAgent-RSI는 이 시스템에서 물체를 측정하고 로봇을 움직이는 인터페이스를 가져왔다. 여기에 자체 prompt와 과제 메모, 실행 절차를 결합했다. 이번 평가는 GCWM 1.5에서 지식 추출과 저장, 계획 수립, 실행 피드백을 담당하는 네 모듈을 사용했다. 로봇 자신이 시도한 결과를 새 지식으로 축적하는 일은 후속 과제로 남았다. [§1](https://arxiv.org/pdf/2612.49828v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.49828v1#page=4)

### 시연에서 어떤 정보를 남기는가

Read는 단일 과제 65개와 복합 과제 235개가 있는 `pretrain_human300`에서 과제마다 시연 세 건을 고른다. 과제별 목록의 길이가 *n*이면 `0`, `n/3`, `2n/3`을 각각 반올림한 위치에서 뽑는다. 그릇을 쌓는 과제에서는 0번, 34번, 69번 시연을 썼다. 각 시연에는 영상과 로봇 상태, action이 20 Hz로 기록돼 있다. Read는 시연의 시작과 끝, gripper를 열고 닫는 순간, 이동 베이스를 운전하다가 팔을 움직이거나 그 반대로 전환하는 순간을 골라 시연당 최대 12개 시점을 남긴다. [§3.2](https://arxiv.org/pdf/2612.49828v1#page=4)

각 시점에는 카메라 세 대의 영상을 한 장으로 합친 그림과 직전 시점부터 베이스가 이동한 거리와 회전량, 베이스를 기준으로 본 손의 위치가 들어간다. 손가락 간격은 **0.5초 뒤에 측정한 값**을 기록한다. 손을 닫으라는 명령을 내린 뒤 실제로 손가락 사이에 얼마만큼의 틈이 남았는지도 읽을 수 있다. 그릇 메모에서는 한쪽 벽을 집은 뒤 간격이 보통 1.4–2.7 cm 정도이고, 거의 0이라면 헛집었을 수 있다고 설명한다. 이 수치는 그릇을 집을 때 참고하는 값이다. 들어 올린 뒤 손목과 어깨 쪽 카메라로 그릇이 따라 올라왔는지 확인하는 절차가 이어진다. [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12)

메모를 쓸 때는 `gpt-6.3-astra`의 reasoning effort를 high로 둔다. 세 시연의 지시문과 주요 시점의 기록, 각 시점의 이미지에 로봇이 실행할 때 쓸 system prompt 전체를 붙여 한 번에 요청한다. 덕분에 메모에는 `rim_pick`처럼 실제로 호출할 수 있는 도구 이름이 들어간다. 주방마다 물체의 배치가 어떻게 달라지는지, 어떤 작업을 먼저 할지, 한 단계가 끝나면 무엇을 확인할지도 적는다. 이렇게 쓴 300쪽은 한 쪽에 2,638–3,467자다. 사람이 고치거나 simulator의 성공 판정을 붙이는 과정 없이 작성한다. 모델의 파라미터는 갱신하지 않고 평가 중에도 메모를 수정하지 않는다. [§3.2](https://arxiv.org/pdf/2612.49828v1#page=5)

Episode가 시작될 때 Read는 현재 지시문을 각 메모에 연결된 시연의 지시문들과 대조한다. 한 과제에서 같은 지시문이 반복되면 한 번만 남긴다. 검색 방식인 BM25는 양쪽 지시문에 등장하는 단어를 바탕으로 일치도를 점수로 매긴다. 각 메모에 연결된 여러 지시문 중 **가장 높은 점수**를 그 메모의 점수로 삼고, 전체 메모 중 상위 세 쪽을 대화에 넣는다. 이 순위를 정하는 데 과제 ID는 필요 없다. 해당 과제의 메모가 없어도 같은 물체나 설비, 동작을 언급한 다른 과제의 지침을 가져올 수 있다. [Eq. 1](https://arxiv.org/pdf/2612.49828v1#page=5)

### 테두리를 측정한 뒤 로봇을 어떻게 움직이는가

Act가 처음 받는 메시지에는 지시문, 손과 베이스의 초기 자세, 시작 이미지 세 장, 사용할 수 있는 제어 스텝 수와 응답 횟수, 제한 시간이 들어 있다. 앞에서 찾은 메모 세 쪽이 두 번째 메시지로 이어진다. 같은 모델이 이번에는 reasoning effort를 xhigh로 설정하고 한 번에 최대 8,192개 토큰을 출력한다. 매 응답에서 이전 상태가 남아 있는 Python 세션에 프로그램을 보내거나 `finish`를 호출해 episode를 끝낼 수 있다. 모든 과제에 공통으로 주는 system prompt와 검색된 메모, 지금까지 작성한 코드와 관측을 담은 대화가 다음 프로그램의 입력이다. 대화가 길어지면 중간에 찍은 사진 중 오래된 것부터 지우되 처음 받은 세 장은 끝까지 유지한다. [Eq. 2](https://arxiv.org/pdf/2612.49828v1#page=5) · [Implementation](https://arxiv.org/pdf/2612.49828v1#page=7)

가까이 있는 그릇은 사진에서 더 커 보일 수 있다. 메모는 두 그릇의 테두리 지름을 따로 측정해 크기를 판별하라고 한다. 로봇은 양쪽 어깨와 손목에서 촬영한 RGB 이미지와 카메라 보정 정보를 받는다. SAM 3가 이름으로 지정한 물체의 영역을 찾고, FoundationStereo가 좌우 이미지에서 depth를 추정한다. 인터페이스는 이 결과를 손목 카메라 시점으로 옮긴다. 빈손으로 물체를 측정할 때는 손을 옆으로 몇 cm 움직여 손목 카메라에서도 한 쌍의 이미지를 얻는다. 화면 속 로봇의 몸을 가릴 때는 관절값과 로봇 모델로 mask를 그린다. Simulator는 에이전트에 정답 depth나 segmentation을 제공하지 않는다. [§3.1](https://arxiv.org/pdf/2612.49828v1#page=4)

한 번에 옮기기로 했다면 손가락 하나를 작은 그릇 안쪽에, 다른 하나를 바깥에 넣어 그릇 벽 한쪽만 집는다. 이때 손가락은 그릇 중심에서 벗어나 있다. 메모는 집은 지점과 그릇 중심 사이의 거리를 측정 결과에서 구해 **두 그릇의 중심**이 서로 포개지도록 옮기라고 한다. 작은 그릇을 내려놓고 손을 연 뒤에는 한쪽 테두리에 걸쳐 있는지, 큰 그릇 안에 안착했는지 확인한다. 다시 위치를 측정하고 이번에는 아래쪽 큰 그릇을 `outer=True`로 집어 두 그릇이 함께 올라오는지 본다. 그릇 바닥이 선반 앞턱보다 높이 올라온 뒤 찬장 안쪽으로 이동한다. 마지막에는 어깨 쪽 카메라에서 큰 그릇 바닥이 선반에 온전히 얹혀 있고 작은 그릇은 그 안에 들어갔으며 손에는 아무것도 남지 않았는지 확인할 수 있다. [Appendix B](https://arxiv.org/pdf/2612.49828v1#page=12)

### 옮기는 도중 그릇이 미끄러지면 어떻게 되는가

Python 코드에서 요청한 이미지는 일반적으로 프로그램 실행이 끝나야 planner에게 전달된다. 따라서 동작 결과를 눈으로 확인해야 하는 지점에서 일단 프로그램을 끝내도록 단계를 나눈다. 그래도 한 프로그램 안에서 앞 동작 하나가 어긋나면 뒤에 적힌 여러 줄이 무의미해질 수 있다. [Fig. 1](https://arxiv.org/pdf/2612.49828v1#page=3)의 예시 코드가 이 상황을 보여 준다. 첫 두 호출로 그릇을 하나씩 측정하고 세 번째 호출로 작은 그릇의 테두리를 집는다. 네 번째 호출에서는 큰 그릇 중심의 높이 좌표에 0.12를 더한 지점으로 `goto`를 보낸다. 다섯 번째가 gripper를 열 차례다.

네 번째 호출에서 그릇이 미끄러졌다는 신호가 들어오자 Check는 손가락을 열기 전에 프로그램을 멈춘다. 건너뛴 호출은 제어 스텝을 소모하지 않는다. Planner는 문제가 생긴 호출과 이유, 그때의 측정값, 방금 찍은 손목 이미지와 남은 실행 예산을 받는다. 새 프로그램에서는 손을 뒤로 빼고 테두리를 다시 측정한 뒤 접근 방식을 바꿀 수 있다. 원문은 복구 원칙과 예시 코드를 각각 제시한다. 이 코드대로 멈췄다가 재시도한 개별 시험의 전 과정은 공개하지 않았다. [§3.3](https://arxiv.org/pdf/2612.49828v1#page=5) · [§3.4와 Eq. 3](https://arxiv.org/pdf/2612.49828v1#page=6)

기존 인터페이스도 물체를 완전히 놓쳤거나 실행 자체가 불가능한 동작이면 예외를 발생시킨다. 다만 팔이 목표 지점에 못 미쳤거나 물체가 손가락 사이에서 돌아갔을 때는 호출 결과에 이 정보만 남기고 다음 줄로 넘어갈 수 있다. Check는 이동이나 gripper 호출이 끝날 때마다 로봇 상태를 확인해 처음으로 이상이 감지된 지점에서 멈춘다. 관절 위치와 명령이 이 신호의 근거다. 이후 손목 이미지를 보고 planner가 대응을 고른다. [Tripwire에서는 에이전트가 제어 스텝마다 다음 action 직전에 실행할 중단 조건을 직접 작성한다](/paper/p/2611.27182/). 여기서는 여러 제어 스텝이 걸릴 수 있는 로봇 호출이 끝날 때 공통 규칙으로 판정한다. [§3.4](https://arxiv.org/pdf/2612.49828v1#page=7)

문이나 뚜껑, 손잡이를 돌릴 때는 `turn_part`라는 별도 동작 함수가 일부 복구를 직접 맡는다. 한 번에 최대 30°씩 경첩을 따라 움직이고 각 구간 끝에서 손가락 간격을 읽는다. 간격이 3 mm 이상 좁아지거나 손잡이가 빠져나가면 손을 풀고 물러나 달라진 손잡이 위치를 측정한 뒤 다시 잡는다. 이 재시도는 최대 두 번까지 가능하다. 요청한 각도를 다 돌지 못한 채 함수가 끝나면 Check가 제어권을 planner에 돌려준다. 3 mm라는 기준은 이 함수 안에서 손잡이를 다시 잡을 때 쓰는 값이다. [§§3.3–3.4](https://arxiv.org/pdf/2612.49828v1#page=6)

## 검증 결과

### 어떤 메모가 도움이 됐나

Read의 역할을 가장 직접적으로 살펴본 실험은 시연이 있는 34개 과제마다 validation seed 하나로 주방을 정해 한 번씩 실행한 비교다. 에이전트의 나머지 조건을 고정하고 검색할 수 있는 메모의 범위를 바꿨다. 전체 메모를 허용하면 34회 중 33회에서 지금 풀어야 할 과제의 메모가 검색 1위였다. 검색 전에 이 한 쪽을 빼면 같은 방식으로 검색하더라도 다른 과제의 메모만 가져오게 된다. [Table 2 첫 행과 §4.2](https://arxiv.org/pdf/2612.49828v1#page=8)

| RoboCasa365 simulation · seed 12 | 성공 횟수 | 성공률 | 메모가 없을 때와의 차이 |
| --- | ---: | ---: | ---: |
| 메모 없음 | 22/34 | 64.7% | — |
| 다른 과제의 메모만 허용 | 27/34 | 79.4% | 14.7%p |
| 전체 메모 허용 | 29/34 | 85.3% | 20.6%p |

메모가 없을 때보다 전체 메모를 주면 7개 과제를 더 풀었다. 해당 과제의 메모를 빼고 다른 과제의 메모만 남겨도 메모가 없을 때보다 5개 과제를 더 풀었다. 각 조건에서 어느 과제의 성공 여부가 바뀌었는지는 합계만으로 알 수 없다. 다른 과제의 조언을 가져와 활용할 수 있다는 해석을 뒷받침하는 결과다. 다만 이 비교에 참여한 34개 과제는 개발 중에도 시험할 수 있었던 과제들이다. 시연이 없는 16개 과제에서 메모 덕분에 몇 번 더 성공했는지는 남은 질문이다.

### 전체 에이전트의 시험 성적은 어땠나

시험 환경은 robosuite와 MuJoCo 위에서 실행되는 RoboCasa 1.0.1이다. 매번 simulator와 대화를 새로 시작하고 pretraining 장면에 속하는 주방을 seed에 따라 고른다. 이동형 조작 로봇 PandaOmron은 인터페이스의 inverse kinematics를 이용해 12차원 action을 20 Hz로 실행한다. [PLAMI는 RoboCasa365에서 고정된 policy에 지시를 맡기고 action chunk의 실행 결과를 확인할 수 있다](/paper/p/2612.19034/). TermiAgent-RSI는 planner가 로봇 인터페이스의 함수를 호출하는 코드를 직접 쓴다. 20 Hz는 로봇 제어 주파수다. 모델의 응답 한 번에 여러 동작을 실행하는 코드가 담길 수 있다. [§2](https://arxiv.org/pdf/2612.49828v1#page=3) · [§3.4](https://arxiv.org/pdf/2612.49828v1#page=6)

RoboCasa는 제어 스텝마다 성공 여부를 확인해 목표가 충족되는 즉시 episode를 끝낸다. 이 판정값은 planner에 알려 주지 않는다. 단일 과제에는 450–1,050스텝, 복합 과제에는 1,200–4,350스텝을 허용하며 응답 횟수와 시간에도 한도가 있다. 개발에는 seed 0–19를, 시험에는 20–49를 썼다. 과제마다 30회씩 시험한 성공률을 구한 뒤 각 과제에 같은 가중치를 주어 평균한다. [Table 1과 §4.1](https://arxiv.org/pdf/2612.49828v1#page=7)

| RoboCasa365 시험 과제군 | 과제 수 | 성공 횟수 | 성공률 | Episode당 평균 소요 시간 |
| --- | ---: | ---: | ---: | ---: |
| Atomic-Seen | 18 | 509/540 | 94.26% | 7.2분 |
| Composite-Seen | 16 | 441/480 | 91.88% | 14.6분 |
| Composite-Unseen | 16 | 448/480 | 93.33% | 17.7분 |
| 전체 | 50 | 1,398/1,500 | 93.20% | — |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

앞에서 살펴본 그릇 쌓기는 30회 모두 성공했다. 같은 과제군에서 도마를 문지르는 ScrubCuttingBoard는 13회 성공했다. 두 복합 과제군은 서로 다른 과제로 구성돼 있어서 평균이 가까워도 개별 과제의 난이도는 크게 다를 수 있다. 여기서 Unseen은 해당 과제가 시연 데이터에 없었다는 뜻이다. 세 과제군 모두 pretraining에 사용된 주방 집합에서 평가했다. 저자가 제시한 전체 성공률의 95% 구간은 92.06–94.34%로, 각 과제 안에서 episode들이 서로 독립이라는 가정을 쓴다. [§2](https://arxiv.org/pdf/2612.49828v1#page=3) · [Table 3](https://arxiv.org/pdf/2612.49828v1#page=11)

저자가 2026년 12월에 확인한 leaderboard에서 다른 팀 에이전트의 최고 성적은 77.1%, 학습한 policy의 최고 성적은 69.2%였다. TermiAgent-RSI와의 차이는 각각 16.1%p와 24.0%p다. 모델과 도구 구성이 다른 시스템 전체를 비교한 수치다. 해당 시스템들의 조건을 맞추고 메모 검색만 바꿔 이 차이를 설명하는 실험은 보고하지 않았다. [§4.1](https://arxiv.org/pdf/2612.49828v1#page=7) · [참고문헌 14](https://arxiv.org/pdf/2612.49828v1#page=9)

### 개발 중 함께 바뀐 조건은 무엇인가

저자들이 검증 과정에서 기록한 grasp 390건 중 84건은 물체를 떨어뜨리며 끝났다. 아래 세 비교는 물체를 옮길 때의 실패, 회전 도중 손잡이를 놓치는 문제, 빈손으로 천천히 움직이느라 소모하는 스텝을 각각 다룬다. 행마다 사용한 검증 episode의 범위가 다르다. [Table 2의 2–4행과 §4.2](https://arxiv.org/pdf/2612.49828v1#page=8)

| Simulation에서 바꾼 조건 | 과제와 seed | 적용 전 → 적용 후 |
| --- | --- | --- |
| Check, 접촉 시 행동 지침, 더 높은 응답 횟수 한도 | 시연이 있는 34개 과제, seed 16–17 | 57/68 → 60/68회 성공 |
| `turn_part` 추가와 대화에 유지하는 이미지 수 축소 | 회전 동작이 있는 5개 과제, seed 16–17 | 7/10 → 9/10회 성공 |
| 빈손일 때 기본 속도로 이동 | 선별한 15회, seed 16–19 | 느리게 움직인 팔의 스텝 수 5,303 → 2,506 |

첫 행에서 성공이 3건 늘어 성공률이 4.4%p 올랐다. 여기에는 더 구체적인 파지 지침이나 다시 계획할 기회가 많아진 점도 기여했을 수 있다. 두 번째 행에서는 동작 함수와 함께 이미지 이력의 길이도 달라졌다. 마지막 행에서는 빈손으로 천천히 움직인 스텝만 센다. 이 수치로 episode 전체 시간이 얼마나 단축됐는지 계산할 수는 없다.

## 추가 분석

필자가 가져오고 싶은 설계는 다른 과제에도 통하는 판단 기준과 매번 새로 측정할 값을 분리하는 방식이다. 두 그릇을 함께 들어도 되는 조건은 메모에 남길 수 있지만 그 조건에 맞게 테두리를 잡을 여유가 있는지는 지금 주방에서 로봇이 직접 재야 한다.

**한계(저자).** 남은 실패의 대부분은 episode에 허용된 예산을 소진하며 끝났고 실물 로봇 검증은 후속 과제로 남았다. [§5](https://arxiv.org/pdf/2612.49828v1#page=8)

**확인 제안.** 시연이 없는 16개 과제에서 같은 seed와 planner, 실행 피드백, 예산을 유지한 채 검색한 메모와 길이를 맞춘 무관한 메모, 메모가 없는 조건을 비교하면 지시문에 맞춰 검색하는 과정의 기여를 확인할 수 있다.
