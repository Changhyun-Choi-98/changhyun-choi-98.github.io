---
layout: paper-brief
nav_exclude: true
section: paper
title: "Obs2Act: Co-Evolving Reusable Tools and Task Experience from Structured Execution Feedback"
description: "Obs2Act sends a robot’s failures to code repairs or written lessons. Real USB insertion rose from 0/5 with text memory to 4/5. Which component earned that?"
paper_id: arxiv:2612.40783
permalink: /paper/p/2612.40783/
comment_id: paper-2612.40783
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Weiyao Zhang", "Guojin Zhong", "Yue Han", "Qirong Wen", "Yunbo Tao", "Shikun Yang", "Conghan Yue", "Xingsong Ye", "Zhineng Chen"]
affiliations: ["Institute of Trustworthy Embodied AI, Fudan University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40783v1
aliases: ["Obs2Act", "Structured Blackboard"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40783v1
summary: "Obs2Act keeps a robot agent’s strategy as text and compiles repeated perception steps into Python tools that check their own output. After three rounds on a real Flexiv Rizon arm it succeeded in 14 of 15 trials against 8 of 15 for a text-memory agent, with USB insertion at 4/5 against 0/5."
summary_ko: "Obs2Act는 로봇 agent의 전략은 글로 남기고, 반복되는 perception 계산은 출력이 유효한지까지 스스로 보고하는 Python tool로 만든다. 실물 Flexiv Rizon 팔에서 세 round를 거친 뒤 15회 중 14회 성공했고 text memory만 쓰는 agent는 8회였으며, USB insertion은 4/5 대 0/5였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, topic.embodied-ai, contribution.method, family.vlm, system.rua, agent.tool-use, agent.code-generation, agent.skill-library, agent.episodic-memory, agent.subgoal-planning, agent.self-verification, agent.failure-recovery, trainstage.training-free, goal.success-improvement, goal.compute-efficiency, goal.generalization]
featured_tags: [system.rua, agent.tool-use, agent.episodic-memory, task.insertion, evalenv.real-robot]
conditions:
  - label: "Obs2Act · GPT-6 Astra at low effort, stores frozen after three rounds · Flexiv Rizon arm, three tasks × 5 trials"
    source: "§§3.1–3.4, 4.1–4.2, Figs. 2–4"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, scenario.multi-stage, scenario.long-horizon, task.insertion, task.pick-and-place, object.articulated-object, modality.language, action.cartesian-delta, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, exposure.seen, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.force-torque, use.verifier-input, stage.inference-only]
  - label: "RPent (Harness VLA) · three rounds of persistent text memory with fixed primitives · same three real tasks × 5 trials"
    source: "§4.1.1, Fig. 4"
    tags: [methodrole.baseline, evalenv.real-robot, agent.episodic-memory, task.insertion, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.cycle-time]
  - label: "Initial configuration · round 0 with raw primitives only · same three real tasks × 5 trials"
    source: "§4.1.1, Fig. 4"
    tags: [methodrole.baseline, evalenv.real-robot, task.insertion, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Lemon in drawer · rim collision in subtask 3 traced back to the drawer opening of subtask 1"
    source: "§§3.2–3.3, Fig. 2"
    tags: [methodrole.proposed-method, task.pick-and-place, object.articulated-object, scenario.multi-stage, probe.error-analysis, protocol.qualitative-demo]
  - label: "USB port localization · tool versions 1 to 3 revised from failed-insertion records"
    source: "§3.4, §4.2"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.insertion, probe.error-analysis, protocol.qualitative-demo]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Frozen Obs2Act stores · breakfast preparation under camera shift and object shift · 5 trials per condition, compared with RPent"
    source: "§4.2, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.pick-and-place, scenario.multi-stage, robust.visual-shift, robust.object-perturbation, goal.robustness, exposure.zero-shot, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "RoboDojo · five capability tasks × three layouts · round 0 versus three rounds of same-task evolution with GPT-6 Astra"
    source: "§§4.1.2, 4.2, Table 1a"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, task.insertion, exposure.seen, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "UniVTAC · one frozen patch-geometry tool evolved on inclined-hole insertion · zero-shot tube insertion and key extraction, seeds 0–4"
    source: "§§4.1.2, 4.2, Table 1b"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.univtac, task.insertion, transfer.cross-task-transfer, exposure.zero-shot, exposure.held-out, unseen.unseen-task, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.touch, origin.simulated, use.policy-input, stage.inference-only]
  - label: "RPent · two 5-seed batches on UniVTAC tube insertion and key extraction"
    source: "Table 1b"
    tags: [methodrole.baseline, evalenv.simulation, bench.univtac, task.insertion, agent.episodic-memory, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "Qwen3.8 Flash Next as executor · UniVTAC tube insertion at round 0 and round 3, seeds 0–4"
    source: "§§3.4, 4.2, Table 2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.univtac, task.insertion, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.touch, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Offline handoff ablation · ten archived RoboDojo checkpoints · raw history, history text, Blackboard records or current views only"
    source: "§4.2, Table 3"
    tags: [methodrole.ablation, evalenv.offline-replay, bench.robodojo, protocol.offline-evaluation, probe.controlled-ablation, probe.error-analysis, object.occlusion]
    sensors:
      - [cameraview.multi-view, origin.simulated, stage.offline-assessment]
figures:
  - image: /paper/p/2612.40783/images/obs2act-fig1-coevolution-loop.png
    alt:
      en: "A loop from observation through a tool-using model to robot actions, a tool maker that fills a tool list and a list of written experience, and three bar charts of success rates."
      ko: "관측에서 tool을 쓰는 모델을 거쳐 로봇 동작으로 이어지는 흐름, tool 목록과 글로 된 경험을 채우는 tool maker, 성공률 막대그래프 세 개."
    caption:
      en: "Start at Act and follow the arrows. Execution feedback goes to the tool maker, which fills two boxes, executable tools on the left and written experience in the middle. The bars on the right read 8/15 against 14/15 on the real robot, 5/15 against 8/15 in RoboDojo and 6/10 against 10/10 under scene shifts."
      ko: "Act에서 시작해 화살표를 따라간다. Execution feedback이 tool maker로 가고, tool maker가 왼쪽의 실행 가능한 tool과 가운데의 글로 된 경험을 채운다. 오른쪽 막대는 실물 8/15 대 14/15, RoboDojo 5/15 대 8/15, 장면을 옮긴 조건 6/10 대 10/10이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/html/2612.40783v1#S0.F1
  - image: /paper/p/2612.40783/images/obs2act-fig2-lemon-drawer-blackboard.png
    alt:
      en: "Four lemon-in-drawer subtasks, the tool chain used to place the lemon, the Blackboard record of subtask 3 ending in a rim collision, and the review that traces the failure back to subtask 1."
      ko: "Lemon in drawer의 subtask 네 개, 레몬을 놓을 때 쓰는 tool chain, 테두리 충돌로 끝난 subtask 3의 Blackboard record, 실패를 subtask 1까지 거슬러 올라가는 review."
    caption:
      en: "Read panel c from the top. S1 carries a check and the note ‘too narrow?’, S3 ends with ‘gripper hit the drawer rim’, and the dashed red arrow traces the failure back to S1. In panel d the Failure branch ends in the lesson ‘open drawer wider’. Panel b shows move_near_target() replacing a three-step chain with one call."
      ko: "c 패널을 위에서부터 읽는다. S1에는 완료 표시와 ‘too narrow?’라는 메모가 있고, S3는 ‘gripper hit the drawer rim’으로 끝나며, 빨간 점선이 이 실패를 S1까지 거슬러 올라간다. d 패널의 Failure 갈래는 ‘open drawer wider’라는 lesson으로 끝난다. b 패널에서는 move_near_target()이 세 단계 chain을 호출 한 번으로 바꾼다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.40783v1#S3.F2
  - image: /paper/p/2612.40783/images/obs2act-fig3-real-robot-tasks.png
    alt:
      en: "Four stages each of USB insertion, lemon in drawer and breakfast preparation, performed by a single robot arm with a camera near the gripper."
      ko: "그리퍼 옆에 카메라를 단 로봇 팔 하나가 수행하는 USB insertion, lemon in drawer, breakfast preparation의 실행 단계 네 개씩."
    caption:
      en: "Each row shows one task with its instruction and four execution stages. Row a is the precision task. Rows b and c are the two multi-stage tasks."
      ko: "각 행은 한 task의 지시문과 실행 단계 네 개다. a가 정밀 삽입 task이고 b와 c가 multi-stage task 둘이다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/html/2612.40783v1#S4.F3
  - image: /paper/p/2612.40783/images/obs2act-fig4-real-robot-results.png
    alt:
      en: "Bar charts of success, tokens per trial, tokens per success and completion time for Initial, RPent and Obs2Act on the USB, lemon and breakfast tasks."
      ko: "USB, lemon, breakfast task에서 Initial, RPent, Obs2Act의 성공률, 시도당 token, 성공당 token, 완료 시간을 비교한 막대그래프."
    caption:
      en: "In panel a the USB bars read 0, 0 and 4/5, and the lemon bars for RPent and Obs2Act are both 5/5. Compare the Overall bars of panel b, 1.83 and 1.78, with panel c’s 3.43 and 1.91. The saving per success comes mostly from the success count. Hatched bars in panel d are failed or timed-out USB runs."
      ko: "a 패널에서 USB 막대는 0, 0, 4/5이고 lemon은 RPent와 Obs2Act 모두 5/5다. b 패널의 Overall 막대 1.83과 1.78을 c 패널의 3.43과 1.91에 견주어 본다. 성공당 절감의 대부분은 성공 횟수에서 나온다. d 패널의 빗금 막대는 실패했거나 시간 한도에 걸린 USB 실행이다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/html/2612.40783v1#S4.F4
  - image: /paper/p/2612.40783/images/obs2act-fig5-frozen-shifts.png
    alt:
      en: "Success rates and online tokens of RPent and frozen Obs2Act on breakfast preparation in the original scene, under a camera shift and under an object shift."
      ko: "원래 장면, camera shift, object shift에서 breakfast preparation을 수행한 RPent와 고정된 Obs2Act의 성공률과 online token."
    caption:
      en: "The red line stays at 5/5 while the gray line dips to 2/5 under the camera shift. On the right, RPent’s tokens rise from 1.72M to 1.92M under that shift and Obs2Act’s fall from 1.26M to 1.12M. Each point is five trials."
      ko: "빨간 선은 세 조건 모두 5/5이고 회색 선은 camera shift에서 2/5로 내려간다. 오른쪽에서 RPent의 token은 camera shift에서 1.72M에서 1.92M으로 늘고 Obs2Act는 1.26M에서 1.12M으로 준다. 점 하나가 5회 시도다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/html/2612.40783v1#S4.F5
---

## At a Glance

- **Problem.** A robot agent that keeps written lessons can remember to open a drawer wider. A sentence cannot compute a USB port’s insertion axis from depth or tell from force whether the plug has seated.
- **Contribution.** Obs2Act keeps strategy as text in an Experience Memory and turns repeated perception routines into Python tools that report whether their own output is valid.
- **Novelty.** Each subtask leaves a five-field record. After an episode, a review of those records decides whether a failure leads to a code repair or a written lesson, and a revised tool is kept only after validation.
- **Evidence.** After three rounds on a real Flexiv Rizon arm with GPT-6 Astra, Obs2Act succeeded in 14 of 15 trials across three tasks against 8 of 15 for the text-memory agent RPent. USB insertion went 4/5 against 0/5.
- **Limitation.** Each real-robot condition has five trials, and no run separates the tools, the memory and the records. Two of five RoboDojo tasks got worse, and a tool acts only when the model takes a turn.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The instruction is to put a lemon in a drawer. The robot opens the drawer, picks up the lemon and moves in to place it. The gripper hits the drawer rim, and the episode ends before the drawer is closed. Two different faults could have produced that collision. The drawer may not have been pulled out far enough two subtasks earlier, or the localization tool may have sampled depth inside a gap and returned a wrong target. The first calls for a sentence of advice and the second for a change to code. The authors argue that an agent looking only at the final failing step, or at a raw transcript with dozens of images, rarely tells the two apart. It then overwrites a tool that worked or adds a vague reminder for what is really a code defect. [§1][intro] · [Fig. 2][fig2]

### Two stores and three rounds

Obs2Act runs on a **frozen multimodal model**, and no step updates weights. What changes between attempts is the content of two stores. The **Tool Library** holds executable perception functions, the code that turns images and depth into 3D quantities the robot can act on. The **Experience Memory** holds text. Its entries are task strategies, preconditions and lessons from failures, split into global and task-specific ones. In round k the agent runs the task with the current library and memory, and a review afterward produces the next version of both. The experiments use three rounds, then freeze both stores for deployment. The paper does not state how many episodes a round contains. [§3.1][s31] · [Fig. 2b][fig2]

### One subtask, one record

Given the instruction, the agent retrieves the relevant memory entries and splits the task into ordered subtasks. For the lemon these are Open drawer, Grasp lemon, Place lemon and Close drawer. At each turn it can receive RGB images, depth maps, tactile readings and force or proprioceptive measurements. The memory supplies preconditions to enforce, such as centering above a receptacle before release, and the tools supply geometry. If an evolved tool fits the need, the agent calls it. Otherwise it composes raw queries itself, namely 2D segmentation, a depth lookup and back-projection to 3D. Figure 2b shows such a chain collapsing into one call, `move_near_target()`, which bundles the perception with the motion. To move, the agent commands end-effector pose increments, moves to a computed target pose, or hands compliant contact to a frozen VLA or world-action model (WAM) policy that the paper does not name. After each action it checks the intended physical state against fresh observations, for example whether the drawer opening can take the object, and retries locally if the check fails. [§3.2][s32]

**When a subtask ends, the agent writes one record to a shared Blackboard.** The record has five fields.

| Field | What it stores | Subtask 3 of the lemon episode (Fig. 2c) |
| --- | --- | --- |
| g, goal | The goal of the subtask | Place lemon |
| O, observation | Pointers to key observations and the measurements extracted from them | “drawer open, lemon held in the gripper” |
| D, decision | How the agent read the state and what it decided | “place it into the drawer cavity” |
| A, action | Tool calls with their arguments and outputs, and the robot actions executed | `move_near_target("drawer")`, `set_gripper(open)` |
| Y, outcome | Verification checks and the physical result | “gripper hit the drawer rim” |

The next subtask receives these compact records and the current live observations. It does not receive the raw transcript of earlier subtasks or their images. Context therefore grows with the number of subtasks and not with the number of exploratory camera views. Quantities needed later, such as how far the drawer actually travelled or how the object sits in the hand, move forward as explicit fields, and the review after the episode reads those same fields. The figure shows the record in words only, so measured values for this episode, such as the drawer travel, are not in the paper. [§3.2][s32] · [Fig. 2c][fig2]

{% assign blackboard = page.figures[1] %}{% include paper-figure.html figure=blackboard lang="en" %}

### Where a failure goes after the episode

A single success-or-failure bit for the whole episode says little about what to change. After each episode GPT-6 Astra reads the full sequence of records together with that bit and sends each finding down one of three paths. [§3.3][s33] · [Fig. 2d][fig2]

| Path | Evidence in the records | What changes |
| --- | --- | --- |
| Tool consolidation | The same chain of raw queries recurs across subtasks or episodes, for example segmentation, depth cropping, frame transformation and approach-offset calculation. This path applies even when the episode succeeded. | The review specifies one callable tool that replaces the chain. |
| Tool repair and refinement | Comparing O, A and Y shows that a tool returned corrupted geometry, missed an edge case or forced repeated re-queries. | The tool maker revises the tool’s outlier filtering, validation or recovery logic. |
| Experience update | Tracing backward from a failed record leads to an earlier planning choice or to a completion check that passed too easily. | A planning rule or verification criterion enters the Experience Memory. |

In the lemon episode the bit is 0, and the fourth subtask was never reached. The review traces back from the third record to the first. Open drawer carries a check mark, so the subtask had been accepted as complete, and the figure flags it with the question ‘too narrow?’. The cause is assigned to that subtask, where the drawer was not opened far enough. The finding takes the third path. The lesson ‘open the drawer wider’ enters the Experience Memory, and the caption reports no tool repair for this episode. By design, the agent retrieves such entries before it plans in the next round. The paper does not show which values in the first record supported the routing, and the authors treat every finding as a hypothesis grounded in evidence, not as a guaranteed cause. [§3.3][s33] · [Fig. 2c–d][fig2]

### How a tool is repaired at the USB port

The second path is easiest to follow in USB insertion. Every perception tool has the interface (p, v) = f(x, q). The input x is sensor data, for example aligned RGB-D frames with camera intrinsics and extrinsics, and q is a query. The output p is a quantity the robot can act on in its own frame, such as a 3D position, a surface normal or an insertion axis. The second output v is a **validity report** with confidence scores, inlier counts or a diagnostic reason for failure. The tool maker is GPT-6 Astra again. It writes or revises Python functions from the review findings, the relevant records and the existing tool code. [§3.4][s34]

1. **Version 1 fitted a plane through contaminated samples.** The tool sampled depth at several image points around the detected port face to estimate the face plane and the slot edges. Records from failed insertions showed that samples falling inside the recessed slot introduced depth discontinuities, and these tilted the fitted plane.
2. **Version 2 refused bad sample sets.** It added a coplanarity check that rejected any set of samples inconsistent with a single plane. Later records showed the cost. Each rejection threw away the whole call and made the agent sample again, which added interaction turns.
3. **Version 3 repairs the estimate inside the call.** It filters the recessed-slot outliers internally and re-estimates the port pose from the remaining inliers. It asks for new samples only when too few inliers survive.

These version numbers count revisions of the tool and are separate from the three evolution rounds. A candidate replaces the active library entry only if it runs without runtime or interface errors and either resolves the failure mode it targeted or lowers interaction turns and token cost without reducing task success. Otherwise the last validated version stays. The paper gives no numerical thresholds, no account of how many validation runs decide this, and no tool code or prompts. [§3.4][s34]

Once frozen, a tool still computes poses from live sensor data and the camera parameters available at run time. It does not memorize pixel coordinates, which is the authors’ reason to expect it to survive a moved camera or object. [SEEK also grows executable code between attempts, and its authors name the fixed perception tools as a limitation](/paper/p/2611.33915/). Obs2Act revises exactly that part and leaves strategy as text. [§3.4][s34]

## Evidence

The physical setup is a Flexiv Rizon arm with a wrist-mounted RealSense D435 RGB-D camera and the arm’s built-in force sensing. The paper names neither the Rizon variant nor the gripper and lists no tactile sensor on the real robot. USB insertion has a 1,200 s limit. Lemon in drawer and breakfast preparation have limits of 2,000 s and 200 turns. All real-robot runs use GPT-6 Astra at low effort with five trials per condition. Three systems are compared under what the authors call matched model backbones and interaction budgets. **Initial** is round 0 with raw primitives only. **RPent**, the open-source release of Harness VLA, accumulates persistent text memory for three rounds while its sensing and control primitives stay fixed. **Obs2Act** evolves tools and memory for three rounds and is then frozen. [§4.1][s411] · [Fig. 3][fig3]

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="en" %}

| Setting and sample | Comparison | Measured outcome |
| --- | --- | --- |
| Real Flexiv Rizon arm, wrist RGB-D and built-in force sensing. Three author-defined tasks × 5 trials | Initial, RPent and Obs2Act with GPT-6 Astra at low effort. RPent and Obs2Act after three rounds | Success **6/15, 8/15, 14/15** (40.0%, 53.3%, 93.3%), where 6/15 is my sum of the per-task counts. USB insertion 0/5, 0/5, 4/5. [Fig. 4][fig4] |
| Same robot, breakfast preparation with frozen stores. Original scene, camera shift and object shift × 5 trials | RPent versus frozen Obs2Act | RPent 3/5, 2/5, 4/5. Obs2Act **5/5** in all three. Tokens per trial 1.72M vs. 1.26M, 1.92M vs. 1.12M, 1.64M vs. 1.24M. [Fig. 5][fig5] |
| RoboDojo simulation. Five tasks × three layouts | GPT-6 Astra. Round 0 versus three rounds on the same task | Success **5/15 → 8/15**. Mean cost of successful runs rose, 4.79M → 6.20M tokens and 865 → 1,548 s, which the authors explain by harder layouts being solved. [Table 1a][table1] |
| UniVTAC visuotactile simulation. Tube insertion and key extraction, seeds 0–4 | GPT-6 Astra at high effort. Obs2Act with one frozen tool evolved on inclined-hole insertion versus two RPent batches | Obs2Act **8/10**. RPent 6/10 and 8/10, 70.0% pooled. Tokens per run 0.68M vs. 0.91M. [Table 1b][table1] |
| UniVTAC tube insertion, seeds 0–4 | Qwen3.8 Flash Next as the executor. Round 0 versus round 3 | **0/5 → 3/5**. Successful trials averaged 1.09M tokens and 1,047.6 s. [Table 2][table2] |
| Offline question answering on ten archived RoboDojo checkpoints | GPT-6 Astra at high effort. Four kinds of handoff input | Blackboard records plus three current views matched the raw history at 7/7 and 3/3 with 84.1% and 81.2% fewer input tokens. [Table 3][table3] |

### Where the 40 points come from

The headline gap is six trials (my count from the per-task bars). RPent succeeded in 8 of 15 and Obs2Act in 14 of 15. Four of the six come from USB insertion, where RPent failed all five trials even after three rounds of text memory and Obs2Act succeeded in four. Two come from breakfast preparation, 3/5 against 5/5. Lemon in drawer contributes none, because both systems reached 5/5 and the Initial configuration already reached 4/5. The authors’ reading is that a text reminder can say where to align, but the model still misjudges the 3D offset when depth samples fall inside the recessed slot. The evolved `locate_port()` filters those samples in code, and a force check confirms socket contact. [§4.2][s42] · [Fig. 4a][fig4]

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="en" %}

The cost figures need the same breakdown. The 44.3% drop in tokens per successful trial, from 3.43M to 1.91M, divides all tokens spent over 15 trials by the number of successes. Mean tokens per trial were almost equal, 1.83M for RPent and 1.78M for Obs2Act, a 2.7% difference (my calculation), so the headline saving mostly restates the success count. On the two multi-stage tasks Obs2Act did use fewer tokens per trial, 1.44M against RPent’s 1.87M on lemon in drawer and 1.26M against 1.72M on breakfast, and finished successful runs 11.3% and 31.0% sooner. On USB insertion it used more, 2.64M against 1.89M, which the authors attribute to complete, force-checked insertions as opposed to runs that terminated early. These are online costs of the evaluation trials. The paper reports no token or time cost for the evolution rounds, the reviews or the tool writing. [Fig. 4b–d][fig4]

**What this comparison holds fixed** is the model, its effort setting, the tasks and the trial count. What changes is the whole system. RPent is a separate agent with its own text memory and fixed primitives, while Obs2Act brings evolving tools, its own memory and the handoff records. No real-robot run removes one of these while keeping the others. The same framework before any round, the Initial row, reached 6/15. The result shows that this combination beats a text-memory agent on these three tasks. It does not show how much of the gain belongs to the tools alone.

### Uneven gains in RoboDojo

RoboDojo is where the gain is uneven. RPent was not run on this benchmark, so the comparison is with the Initial configuration only. Insert tubes and Align blocks went from 1/3 to 3/3 and Cover blocks from 0/3 to 1/3. Stack bowls fell from 2/3 to 1/3 and Put bottles from 1/3 to 0/3, which the authors attribute to grasp slip and collisions in clutter. They conclude that tools acting at deliberation turns settle the geometry before contact but cannot react to a fast disturbance during contact. With three layouts per task, each change here is one or two trials. [§4.2][s42] · [Table 1a][table1]

### What survives freezing

The frozen-store test repeats breakfast preparation after moving the camera or the objects, by an amount the paper does not give. Under the camera shift RPent fell to 2/5 and spent more tokens, while Obs2Act stayed at 5/5 with a reported 41.7% fewer tokens than RPent. The authors explain that text memory tied to the original viewpoint triggers extra exploratory camera queries, whereas a tool recomputes poses from the camera parameters at run time. Under the object shift the gap is one trial, 4/5 against 5/5. [§4.2][s42] · [Fig. 5][fig5]

{% assign shifts = page.figures[4] %}{% include paper-figure.html figure=shifts lang="en" %}

On UniVTAC the claim is transfer to tasks the tool never saw. One patch-geometry tool, evolved on inclined-hole insertion, is frozen and run on tube insertion and key extraction, where Obs2Act reached 4/5 on each. RPent’s two batches gave 4/5 and 3/5 on tube insertion and 2/5 and 5/5 on key extraction, so Obs2Act’s 8/10 equals RPent’s repeat batch and beats its first. The clearer difference is cost, 0.68M tokens per run against a pooled 0.91M with failed runs included, a reported 25.8% reduction. The authors say the tool removes RPent’s batch variance, but Obs2Act itself ran as a single batch, so its own variation was not measured. The paper does not say which sensor stream this tool reads. [TouchICL was tested on this benchmark with a local tactile monitor that can cancel the rest of a planned action chunk before the next model call](/paper/p/2612.37035/). An Obs2Act tool runs only when the model calls it. [Table 1b][table1]

The lighter-executor test swaps the model that calls the tools, which the narrow tool interface makes possible. With Qwen3.8 Flash Next on UniVTAC tube insertion, success went from 0/5 at round 0 to 3/5 at round 3, with GPT-6 Astra still writing the tools. The paper does not say whether the three rounds ran with Qwen as the executor or were carried over from the Astra runs, and there is no RPent row with the same executor. The authors conclude that the lighter model is limited less by subtask planning than by multi-turn 3D and tactile interpretation of raw observations. [§3.4][s34] · [Table 2][table2]

### What the record carries

The last experiment tests the handoff record by itself, offline. Independent GPT-6 Astra sessions at high effort receive one of four inputs built from archived RoboDojo checkpoints. For seven failed trajectories they must name the failure mode and the object or arm involved. For three Cover blocks runs, queried once all three covers are in place, they must give the order of left, middle and right covers that reveals the hidden blocks in red, green, blue sequence.

| Handoff input | Failure attribution (n = 7) | Input tokens | Uncovering order (n = 3) | Input tokens |
| --- | --- | --- | --- | --- |
| Raw history + 10 images | 7/7 | 582,069 | 3/3 | 207,507 |
| History text + current 3 views | 6/7 | 564,039 (−3.1%) | not reported | not reported |
| Blackboard records + current 3 views | 7/7 | 92,453 (−84.1%) | 3/3 | 38,989 (−81.2%) |
| Current 3 views only | 2/7 | 86,027 (−85.2%) | 0/3, abstained on all three | 36,414 (−82.5%) |

The records add fewer than 1,000 tokens per checkpoint on top of the live views and recover every answer the full history gave. Current views alone identified the two static misalignments in Align blocks and none of the five failures that unfold over time, such as incomplete retraction, toppling after release and slip in transit. History text with current views misread a cover dropped in transit as a failed grasp. This table is the direct evidence for the record format, and it is offline evidence from ten checkpoints. No online run replaces the records with raw transcripts and measures task success. [SKIM handles the same context growth by scoring earlier images, plans and action feedback and keeping a subset, and it measured the effect in online rollouts](/paper/p/2612.39037/). [§4.2][s42] · [Table 3][table3]

## Further Analysis

The reusable idea is the routing rule. Advice a person could follow stays in text, and a computation whose error shows up in its own inputs becomes code that returns a validity report. The per-subtask record makes that choice possible because it keeps an earlier subtask’s outcome next to the later failure. [§1][intro] · [§3.3][s33]

**Limitation (authors).** The tools run at deliberation turns and not at servo frequency. The authors say the method remains constrained on rapid slip recovery, dynamic force modulation and in-hand reorientation, and they propose coupling the tools with high-frequency reactive visuotactile and force controllers. [§5][s5]

**Limitation (my reading).** The real-robot comparison changes the whole system at once, and the paper does not spell out the primitive set of each system. It is therefore unclear whether RPent could run the kind of force check that Obs2Act used to confirm socket contact. Each cell has five trials on the robot and three in RoboDojo. [§4.1][s411] · [Table 1][table1]

**Proposed check.** Rerun USB insertion on the same arm and budget with the tools frozen at round 0 while the memory evolves, with the tools evolving from an empty memory, and with raw transcripts passed between subtasks in place of records. Ten or more trials per condition would show which part carries the change from 0/5 to 4/5.

### Related Papers

- [How R²SI removes four written manipulation guides while its executable tools stay fixed, and what that cost on held-out RoboDojo tasks](/paper/p/2612.11024/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 글로 남긴 교훈은 로봇 agent에게 서랍을 더 넓게 열라고 알려 줄 수 있다. 하지만 문장으로는 depth에서 USB port의 insertion axis를 계산할 수 없고, force를 보고 plug가 제대로 꽂혔는지 판정할 수도 없다.
- **기여.** Obs2Act는 전략을 Experience Memory에 글로 남기고, 반복되는 perception 절차는 자기 출력이 유효한지 함께 보고하는 Python tool로 바꾼다.
- **Novelty.** Subtask마다 다섯 항목의 record를 남긴다. Episode가 끝나면 이 record를 검토해 실패를 code 수리로 보낼지 글로 된 lesson으로 보낼지 정하고, 고친 tool은 validation을 통과해야 남는다.
- **검증.** 실물 Flexiv Rizon 팔에서 GPT-6 Astra로 세 round를 거친 뒤, Obs2Act는 세 task 15회 중 14회 성공했고 text memory만 쓰는 RPent는 8회였다. USB insertion은 4/5 대 0/5였다.
- **한계.** 실물 조건당 시도는 5회이고, tool·memory·record를 따로 떼어 본 실행이 없다. RoboDojo 다섯 task 중 둘은 오히려 나빠졌고, tool은 모델이 차례를 가질 때만 동작한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

지시는 레몬을 서랍에 넣으라는 것이다. 로봇이 서랍을 열고, 레몬을 집고, 내려놓으러 다가간다. 그때 그리퍼가 서랍 테두리에 부딪히고, 서랍을 닫기 전에 episode가 끝난다. 이 충돌의 원인은 서로 다른 두 가지일 수 있다. 두 단계 앞에서 서랍을 충분히 빼지 않았을 수도 있고, 위치를 구하는 tool이 틈 안쪽의 depth를 읽어 잘못된 목표를 돌려줬을 수도 있다. 앞의 경우에는 조언 한 문장이 필요하고, 뒤의 경우에는 code를 고쳐야 한다. 저자들은 마지막 실패 단계만 보거나 영상 수십 장이 섞인 원본 대화 기록을 보면 둘을 가려내기 어렵다고 말한다. 원인을 잘못 짚은 agent는 멀쩡한 tool을 덮어쓰거나, code 결함에 막연한 메모만 덧붙인다. [§1][intro] · [Fig. 2][fig2]

### 두 저장소와 세 번의 round

Obs2Act는 **frozen multimodal model** 위에서 동작하고, 어느 단계에서도 weight를 갱신하지 않는다. 시도 사이에 바뀌는 것은 두 저장소의 내용이다. **Tool Library**에는 실행할 수 있는 perception 함수, 곧 영상과 depth를 로봇이 바로 쓸 3D 값으로 바꾸는 code가 들어 있다. **Experience Memory**에는 글이 들어 있다. Task 전략, precondition, 실패에서 얻은 lesson이고, global 항목과 task별 항목으로 나뉜다. Round k에서 agent는 그 시점의 library와 memory로 task를 실행하고, 실행 뒤의 review가 둘의 다음 버전을 만든다. 실험에서는 세 round를 돈 뒤 두 저장소를 고정해 배포했다. 한 round가 episode 몇 개로 이루어지는지는 논문에 적혀 있지 않다. [§3.1][s31] · [Fig. 2b][fig2]

### Subtask 하나에 record 하나

지시를 받으면 agent는 관련된 memory 항목을 꺼내고 task를 순서가 있는 subtask로 나눈다. 레몬 task에서는 Open drawer, Grasp lemon, Place lemon, Close drawer다. 매 turn에 받을 수 있는 관측은 RGB 영상, depth map, tactile 값, force 또는 proprioception 측정값이다. Memory는 지켜야 할 precondition을 준다. 놓기 전에 그릇 위 한가운데로 옮기라는 식이다. 기하 계산은 tool이 맡는다. 필요에 맞는 evolved tool이 있으면 그것을 부르고, 없으면 2D segmentation, depth 조회, 3D back-projection 같은 raw query를 직접 엮는다. Figure 2b에서는 이런 chain이 `move_near_target()` 호출 한 번으로 줄어든다. 이 tool은 perception 계산과 동작 실행을 한데 묶은 것이다. 움직일 때는 end-effector pose 증분을 명령하거나, 계산한 목표 pose로 이동하거나, compliant contact가 필요한 구간을 frozen VLA 또는 world-action model(WAM) policy에 맡긴다. 이 policy의 이름은 논문에 없다. 동작을 할 때마다 agent는 새 관측으로 의도한 물리 상태가 됐는지 확인한다. 예를 들면 서랍이 물체가 들어갈 만큼 열렸는지다. 확인에 실패하면 그 자리에서 다시 시도한다. [§3.2][s32]

**Subtask가 끝나면 agent는 공유 Blackboard에 record 하나를 쓴다.** Record는 다섯 항목이다.

| 항목 | 담는 내용 | 레몬 episode의 subtask 3 (Fig. 2c) |
| --- | --- | --- |
| g, goal | Subtask의 목표 | Place lemon |
| O, observation | 핵심 관측의 색인과 거기서 뽑은 측정값 | “drawer open, lemon held in the gripper” |
| D, decision | Agent가 상태를 어떻게 해석했고 무엇을 하기로 했는지 | “place it into the drawer cavity” |
| A, action | 인자와 출력을 포함한 tool 호출, 실제 실행한 로봇 동작 | `move_near_target("drawer")`, `set_gripper(open)` |
| Y, outcome | 확인 절차와 물리적 결과 | “gripper hit the drawer rim” |

다음 subtask는 이 압축된 record들과 지금의 관측만 받는다. 앞선 subtask의 원본 대화 기록과 영상은 받지 않는다. 그래서 context는 탐색하며 찍은 camera view의 수가 아니라 subtask 수에 비례해 늘어난다. 서랍이 실제로 얼마나 움직였는지, 물체가 손 안에서 얼마나 치우쳤는지처럼 뒤에서 필요한 물리량은 명시적인 항목으로 전달되고, episode 뒤의 review도 같은 항목들을 읽는다. 그림은 record를 문장으로만 보여준다. 이 episode에서 서랍이 실제로 얼마나 열렸는지 같은 측정값은 논문에 없다. [§3.2][s32] · [Fig. 2c][fig2]

{% assign blackboard = page.figures[1] %}{% include paper-figure.html figure=blackboard lang="ko" %}

### Episode가 끝난 뒤 실패는 어디로 가나

Episode 전체의 성공·실패를 나타내는 비트 하나로는 무엇을 고칠지 알기 어렵다. Episode가 끝날 때마다 GPT-6 Astra가 모든 record와 이 비트를 함께 읽고, 발견한 내용을 세 경로 중 하나로 보낸다. [§3.3][s33] · [Fig. 2d][fig2]

| 경로 | Record에서 찾는 근거 | 바뀌는 것 |
| --- | --- | --- |
| Tool consolidation | Segmentation, depth crop, 좌표계 변환, 접근 offset 계산 같은 raw query chain이 여러 subtask나 episode에서 반복된다. Episode가 성공했어도 적용한다. | Review가 그 chain을 대신할 호출 가능한 tool 하나를 명세한다. |
| Tool repair and refinement | O, A, Y를 대조하니 tool이 오염된 기하 값을 돌려줬거나, 예외 상황을 놓쳤거나, 같은 query를 반복하게 만들었다. | Tool maker가 그 tool의 outlier filtering, validation, recovery logic을 고친다. |
| Experience update | 실패한 record에서 거슬러 올라가니 앞선 record의 계획 선택이나 너무 쉽게 통과시킨 완료 확인에 닿는다. | 계획 규칙이나 확인 기준이 Experience Memory에 들어간다. |

레몬 episode에서 이 비트는 0이고 네 번째 subtask에는 도달하지 못했다. Review는 세 번째 record에서 첫 번째 record로 거슬러 올라간다. Open drawer에는 완료 표시가 있으니 당시에는 완료된 subtask로 받아들여졌고, 그림은 여기에 ‘too narrow?’라는 물음을 달아 두었다. 원인은 이 subtask로 돌아간다. 서랍을 충분히 열지 않았다는 것이다. 이 발견은 세 번째 경로를 탄다. ‘open the drawer wider’라는 lesson이 Experience Memory에 들어가고, 캡션은 이 episode에 대해 tool 수리를 보고하지 않는다. 설계대로라면 다음 round에서 agent는 계획을 세우기 전에 이런 항목을 꺼낸다. 첫 record의 어떤 값이 이 판정을 뒷받침했는지는 논문에 나오지 않는다. 저자들도 review의 발견을 확정된 원인이 아니라 근거에 기반한 가설로 다룬다고 적었다. [§3.3][s33] · [Fig. 2c–d][fig2]

### USB port에서 tool을 고치는 과정

두 번째 경로는 USB insertion에서 가장 잘 보인다. 모든 perception tool은 (p, v) = f(x, q)라는 interface를 따른다. 입력 x는 센서 자료다. 예를 들면 정렬된 RGB-D frame과 camera intrinsics·extrinsics다. q는 query다. 출력 p는 robot frame에서 바로 동작에 쓸 수 있는 값으로, 3D 위치, surface normal, insertion axis 같은 것이다. 또 하나의 출력 v는 **validity report**이고 confidence score, inlier 수, 실패 원인 진단을 담는다. Tool maker도 GPT-6 Astra다. Review의 발견, 관련 record, 기존 tool code를 받아 Python 함수를 새로 쓰거나 고친다. [§3.4][s34]

1. **첫 버전은 오염된 표본으로 평면을 맞췄다.** 검출한 port 면 주변의 여러 영상 점에서 depth를 읽어 면의 평면과 slot 가장자리를 추정했다. 삽입에 실패한 record를 보니, 움푹 들어간 slot 안에 떨어진 표본이 depth 불연속을 만들어 맞춘 평면을 기울였다.
2. **둘째 버전은 나쁜 표본 집합을 거부했다.** 한 평면에 놓이지 않는 표본 집합을 걸러내는 coplanarity check를 넣었다. 이후 record에서 비용이 드러났다. 거부할 때마다 호출 전체를 버리고 agent가 다시 표본을 뽑아야 해서 interaction turn이 늘었다.
3. **셋째 버전은 호출 안에서 추정을 고친다.** Slot 안쪽의 outlier를 tool 내부에서 걸러내고 남은 inlier로 port pose를 다시 추정한다. Inlier가 너무 적게 남을 때만 새 표본을 요청한다.

이 버전 번호는 tool을 고친 횟수이고 세 번의 evolution round와는 별개다. 후보 tool이 library의 현재 항목을 대체하려면 runtime 오류나 interface 오류 없이 실행되어야 한다. 그리고 겨냥한 failure mode를 해결하거나, task success를 낮추지 않으면서 interaction turn과 token 비용을 줄여야 한다. 그렇지 못하면 마지막으로 검증된 버전을 유지한다. 통과 기준의 수치, validation을 몇 번 돌려 판정하는지, tool code와 prompt는 공개되지 않았다. [§3.4][s34]

고정된 뒤에도 tool은 실행 시점의 센서 값과 camera parameter로 pose를 계산한다. 픽셀 좌표를 외워 두는 것이 아니다. 저자들은 이 점을 camera나 물체가 옮겨져도 tool이 유효할 근거로 든다. [SEEK도 시도 사이에 실행 code를 키우지만 저자들은 perception tool이 고정된 점을 한계로 적었다](/paper/p/2611.33915/). Obs2Act는 바로 그 부분을 고치고 전략은 글로 남긴다. [§3.4][s34]

## 검증 결과

실물 장비는 Flexiv Rizon 팔, 손목에 단 RealSense D435 RGB-D camera, 팔에 내장된 force sensing이다. 논문은 Rizon의 세부 모델과 그리퍼 이름을 밝히지 않았고, 실물 로봇의 tactile sensor는 적혀 있지 않다. USB insertion은 1,200초 한도, lemon in drawer와 breakfast preparation은 2,000초와 200 turn 한도다. 실물 실행은 모두 GPT-6 Astra의 low effort를 쓰고 조건당 5회 시도했다. 비교한 시스템은 셋이고, 저자들은 model backbone과 interaction budget을 맞췄다고 적었다. **Initial**은 raw primitive만 가진 round 0이다. **RPent**는 Harness VLA의 공개 구현으로, sensing·control primitive를 고정한 채 세 round 동안 persistent text memory를 쌓는다. **Obs2Act**는 세 round 동안 tool과 memory를 함께 고친 뒤 고정한다. [§4.1][s411] · [Fig. 3][fig3]

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="ko" %}

| 환경과 표본 | 비교 조건 | 측정 결과 |
| --- | --- | --- |
| 실물 Flexiv Rizon 팔, 손목 RGB-D와 내장 force sensing. 저자 자체 3 task × 5회 | GPT-6 Astra low effort의 Initial, RPent, Obs2Act. RPent와 Obs2Act는 세 round 뒤 | 성공 **6/15, 8/15, 14/15**(40.0%, 53.3%, 93.3%). 6/15는 task별 횟수를 더한 필자의 계산이다. USB insertion 0/5, 0/5, 4/5. [Fig. 4][fig4] |
| 같은 로봇, 저장소를 고정한 breakfast preparation. 원래 장면, camera shift, object shift × 5회 | RPent와 고정된 Obs2Act | RPent 3/5, 2/5, 4/5. Obs2Act는 세 조건 모두 **5/5**. 시도당 token 1.72M 대 1.26M, 1.92M 대 1.12M, 1.64M 대 1.24M. [Fig. 5][fig5] |
| RoboDojo simulation. 5 task × 3 layout | GPT-6 Astra. Round 0과 같은 task에서 세 round를 거친 뒤 | 성공 **5/15 → 8/15**. 성공한 실행의 평균 비용은 4.79M → 6.20M token, 865 → 1,548초로 올랐고, 저자들은 더 어려운 layout을 풀게 된 결과로 설명한다. [Table 1a][table1] |
| UniVTAC visuotactile simulation. Tube insertion과 key extraction, seed 0–4 | GPT-6 Astra high effort. Inclined-hole insertion에서 만든 tool 하나를 고정해 쓴 Obs2Act와 RPent의 두 batch | Obs2Act **8/10**. RPent 6/10과 8/10, 합산 70.0%. 실행당 token 0.68M 대 0.91M. [Table 1b][table1] |
| UniVTAC tube insertion, seed 0–4 | Executor를 Qwen3.8 Flash Next로 교체. Round 0과 round 3 | **0/5 → 3/5**. 성공한 시도의 평균은 1.09M token, 1,047.6초. [Table 2][table2] |
| 보관된 RoboDojo checkpoint 10개에 대한 offline 질의응답 | GPT-6 Astra high effort. Handoff 입력 네 종류 | Blackboard record와 현재 view 세 장을 주면 원본 history와 같은 7/7, 3/3을 얻었고 입력 token은 84.1%, 81.2% 적었다. [Table 3][table3] |

### 40%p는 어디서 나왔나

대표 수치의 차이는 시도 6회다(task별 막대에서 센 필자의 계산). RPent는 15회 중 8회, Obs2Act는 14회 성공했다. 여섯 중 넷은 USB insertion에서 나왔다. RPent는 세 round의 text memory를 쌓고도 5회 모두 실패했고 Obs2Act는 4회 성공했다. 둘은 breakfast preparation의 3/5 대 5/5에서 나왔다. Lemon in drawer는 차이에 기여하지 않는다. 두 시스템 모두 5/5였고 Initial도 이미 4/5였다. 저자들의 해석은 이렇다. 글로 된 메모는 어디에 맞춰야 하는지는 말해 주지만, depth 표본이 움푹한 slot 안에 떨어지면 모델은 여전히 3D offset을 잘못 판단한다. Evolved `locate_port()`는 그런 표본을 code로 걸러내고, force check가 socket 접촉을 확인한다. [§4.2][s42] · [Fig. 4a][fig4]

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="ko" %}

비용 수치도 같은 방식으로 나눠 봐야 한다. 성공 1회당 token이 3.43M에서 1.91M으로 44.3% 줄었다는 값은 15회 시도에 쓴 token 전체를 성공 횟수로 나눈 것이다. 시도당 평균 token은 RPent 1.83M, Obs2Act 1.78M으로 거의 같고 차이는 2.7%다(필자의 계산). 따라서 대표 절감률은 대부분 성공 횟수의 차이를 다시 말한 것이다. Multi-stage task 둘에서는 Obs2Act가 시도당 token을 실제로 덜 썼다. Lemon in drawer에서 Obs2Act 1.44M 대 RPent 1.87M, breakfast에서 1.26M 대 1.72M이고, 성공한 실행의 완료 시간도 11.3%, 31.0% 짧았다. USB insertion에서는 2.64M 대 1.89M으로 더 썼다. 저자들은 일찍 끝난 실행이 아니라 force check까지 마친 삽입이었기 때문이라고 설명한다. 이 값들은 평가 시도의 online 비용이다. Evolution round, review, tool 작성에 든 token과 시간은 보고되지 않았다. [Fig. 4b–d][fig4]

**이 비교에서 고정된 것은** 모델, effort 설정, task, 시도 횟수다. 바뀌는 것은 시스템 전체다. RPent는 자체 text memory와 고정된 primitive를 가진 별개의 agent이고, Obs2Act는 evolving tool, 자체 memory, handoff record를 함께 가져온다. 실물 실험에는 이 중 하나만 빼고 나머지를 유지한 실행이 없다. 같은 framework가 round를 거치기 전인 Initial 행은 6/15였다. 이 결과는 이 조합이 세 task에서 text memory agent보다 낫다는 것을 보여준다. 개선분 중 얼마가 tool만의 몫인지는 보여주지 않는다.

### RoboDojo에서의 고르지 않은 개선

RoboDojo에서는 개선이 고르지 않다. RPent는 이 benchmark에서 실행하지 않았으므로 비교 대상은 Initial뿐이다. Insert tubes와 Align blocks는 1/3에서 3/3으로, Cover blocks는 0/3에서 1/3으로 올랐다. Stack bowls는 2/3에서 1/3으로, Put bottles는 1/3에서 0/3으로 내려갔고, 저자들은 grasp slip과 clutter 속 충돌을 원인으로 든다. 저자들의 결론은 deliberation turn에 동작하는 tool이 접촉 전의 기하 정렬은 해결하지만 접촉 중의 빠른 교란에는 반응하지 못한다는 것이다. Task마다 layout이 셋이므로 여기서의 변화는 모두 시도 한두 회다. [§4.2][s42] · [Table 1a][table1]

### 고정한 뒤에도 유지되는 것

저장소를 고정한 시험에서는 camera나 물체를 옮긴 뒤 breakfast preparation을 다시 했다. 얼마나 옮겼는지는 논문에 없다. Camera shift에서 RPent는 2/5로 내려가고 token을 더 썼으며, Obs2Act는 5/5를 유지하면서 저자 보고로 RPent보다 token을 41.7% 적게 썼다. 저자들의 설명은 이렇다. 원래 시점에 묶인 text memory는 시점이 바뀌면 탐색용 camera query를 더 부르고, tool은 실행 시점의 camera parameter로 pose를 다시 계산한다. Object shift에서의 차이는 4/5 대 5/5로 시도 1회다. [§4.2][s42] · [Fig. 5][fig5]

{% assign shifts = page.figures[4] %}{% include paper-figure.html figure=shifts lang="ko" %}

UniVTAC에서 주장하는 것은 tool이 본 적 없는 task로의 전이다. Inclined-hole insertion에서 만든 patch-geometry tool 하나를 고정해 tube insertion과 key extraction에 썼고, Obs2Act는 두 task 모두 4/5였다. RPent의 두 batch는 tube insertion에서 4/5와 3/5, key extraction에서 2/5와 5/5였으므로, Obs2Act의 8/10은 RPent의 반복 batch와 같고 첫 batch보다 높다. 더 분명한 차이는 비용이다. 실패한 실행까지 포함한 실행당 token이 0.68M 대 합산 0.91M이고, 저자 보고로 25.8% 줄었다. 저자들은 tool이 RPent의 batch 간 변동을 없앤다고 적었다. 그런데 Obs2Act는 batch 하나만 실행했으므로 그 자체의 변동은 측정되지 않았다. 이 tool이 어떤 센서 신호를 읽는지도 논문에 없다. [TouchICL은 같은 benchmark에서 다음 모델 호출 전에 계획된 action chunk의 나머지를 취소할 수 있는 local tactile monitor를 시험했다](/paper/p/2612.37035/). Obs2Act의 tool은 모델이 부를 때만 실행된다. [Table 1b][table1]

가벼운 executor 시험은 tool을 부르는 모델을 바꾼다. Tool의 interface가 좁아서 가능한 일이다. UniVTAC tube insertion에서 Qwen3.8 Flash Next의 성공은 round 0의 0/5에서 round 3의 3/5가 됐고, tool은 계속 GPT-6 Astra가 썼다. 세 round를 Qwen executor로 돌렸는지 Astra 실행에서 만든 저장소를 옮겨 왔는지는 적혀 있지 않고, 같은 executor를 쓴 RPent 행도 없다. 저자들은 가벼운 모델의 병목이 subtask 계획보다 raw 관측에서 여러 turn에 걸쳐 3D와 tactile을 해석하는 데 있다고 결론짓는다. [§3.4][s34] · [Table 2][table2]

### Record가 전달하는 것

마지막 실험은 handoff record만 따로 떼어 offline으로 시험한다. 서로 독립된 GPT-6 Astra high effort 세션이 보관된 RoboDojo checkpoint로 만든 네 가지 입력 중 하나를 받는다. 실패 trajectory 7개에서는 failure mode와 관련된 물체 또는 팔을 맞혀야 한다. Cover blocks 실행 3개에서는 덮개 셋을 모두 덮은 시점에 묻는다. 가려진 블록이 red, green, blue 순으로 드러나려면 왼쪽·가운데·오른쪽 덮개를 어떤 순서로 열어야 하는지 답해야 한다.

| Handoff 입력 | Failure attribution (n = 7) | 입력 token | Uncovering order (n = 3) | 입력 token |
| --- | --- | --- | --- | --- |
| Raw history + 영상 10장 | 7/7 | 582,069 | 3/3 | 207,507 |
| History text + 현재 view 3장 | 6/7 | 564,039 (−3.1%) | 보고 없음 | 보고 없음 |
| Blackboard record + 현재 view 3장 | 7/7 | 92,453 (−84.1%) | 3/3 | 38,989 (−81.2%) |
| 현재 view 3장만 | 2/7 | 86,027 (−85.2%) | 0/3, 세 번 모두 답을 보류 | 36,414 (−82.5%) |

Record는 현재 view에 checkpoint당 1,000 token 미만을 더할 뿐인데 전체 history가 준 답을 모두 되찾았다. 현재 view만으로는 Align blocks의 정적인 정렬 오류 2건만 맞혔고, 불완전한 retraction, 놓은 뒤 넘어짐, 운반 중 slip처럼 시간에 걸쳐 일어난 실패 5건은 하나도 맞히지 못했다. History text에 현재 view를 더한 입력은 운반 중에 떨어뜨린 덮개를 grasp 실패로 잘못 분류했다. 이 표가 record 형식에 대한 직접 근거이고, checkpoint 10개에서 얻은 offline 근거다. Record를 원본 대화 기록으로 바꿔 task success를 재는 online 실행은 없다. [SKIM은 같은 context 증가 문제를 이전 영상·계획·action feedback에 점수를 매겨 일부만 남기는 방식으로 다루고 그 효과를 online rollout에서 쟀다](/paper/p/2612.39037/). [§4.2][s42] · [Table 3][table3]

## 추가 분석

가져갈 만한 설계는 분류 규칙이다. 사람이 읽고 따를 수 있는 조언은 글로 남기고, 자기 입력에서 오류가 드러나는 계산은 validity report를 돌려주는 code로 만든다. 둘 중 어느 쪽인지 가를 수 있는 것은 subtask별 record가 앞선 subtask의 결과를 뒤의 실패와 나란히 남기기 때문이다. [§1][intro] · [§3.3][s33]

**한계(저자).** Tool은 servo 주파수가 아니라 deliberation turn에 실행된다. 저자들은 빠른 slip recovery, 동적인 force 조절, in-hand reorientation에서 제약이 남는다고 밝히고, 고주파 reactive visuotactile·force controller와 결합하는 방향을 제안한다. [§5][s5]

**한계(필자의 판단).** 실물 비교는 시스템 전체를 한꺼번에 바꾸고, 각 시스템이 가진 primitive 구성도 논문에 구체적으로 나오지 않는다. 그래서 Obs2Act가 socket 접촉 확인에 쓴 것과 같은 종류의 force check를 RPent가 쓸 수 있었는지 알 수 없다. 표본은 실물에서 칸당 5회, RoboDojo에서 3회다. [§4.1][s411] · [Table 1][table1]

**확인 제안.** 같은 팔과 예산으로 USB insertion에 세 조건을 더해 본다. Tool은 round 0에 고정하고 memory만 고치는 조건, 빈 memory에서 tool만 고치는 조건, subtask 사이에 record 대신 원본 대화 기록을 넘기는 조건이다. 조건당 10회 이상이면 0/5에서 4/5로의 변화를 어느 부분이 만들었는지 볼 수 있다.

[intro]: https://arxiv.org/html/2612.40783v1#S1
[s31]: https://arxiv.org/html/2612.40783v1#S3.SS1
[s32]: https://arxiv.org/html/2612.40783v1#S3.SS2
[s33]: https://arxiv.org/html/2612.40783v1#S3.SS3
[s34]: https://arxiv.org/html/2612.40783v1#S3.SS4
[s411]: https://arxiv.org/html/2612.40783v1#S4.SS1
[s42]: https://arxiv.org/html/2612.40783v1#S4.SS2
[s5]: https://arxiv.org/html/2612.40783v1#S5
[fig2]: https://arxiv.org/html/2612.40783v1#S3.F2
[fig3]: https://arxiv.org/html/2612.40783v1#S4.F3
[fig4]: https://arxiv.org/html/2612.40783v1#S4.F4
[fig5]: https://arxiv.org/html/2612.40783v1#S4.F5
[table1]: https://arxiv.org/html/2612.40783v1#S4.T1
[table2]: https://arxiv.org/html/2612.40783v1#S4.T2
[table3]: https://arxiv.org/html/2612.40783v1#S4.T3

### 관련 논문

- [R²SI가 실행 tool을 고정한 채 글로 된 manipulation guide 네 개를 뺀 실험과 held-out RoboDojo task에서 치른 비용](/paper/p/2612.11024/)
