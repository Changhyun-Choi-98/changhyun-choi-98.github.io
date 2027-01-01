---
layout: paper-brief
nav_exclude: true
section: paper
title: "Emerge-ICL: A Unified Interaction Context for Robot Use Agent System"
description: "How does Emerge-ICL catch a missed grasp? On RoboDojo, success held at 30/50 episodes without the path overlay and fell to 23/50 without preview or review."
paper_id: arxiv:2612.22199
permalink: /paper/p/2612.22199/
comment_id: paper-2612.22199
date: '2027-01-01'
published_on: '2026-12-14'
language: en
comments: true
authors: ["Ziyang Chen", "Longfei Li", "Fan Du", "Qingchi Yu", "Xinrun Xu", "Bin Qian", "Lu Enqiao", "Du Qiang", "Zhirui Fang", "Shuyan Li", "Weijian Deng", "Xiu Li"]
affiliations: ["Tsinghua University", "Southern University of Science and Technology", "The Chinese University of Hong Kong, Shenzhen", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: "https://arxiv.org/abs/2612.22199v2"
aliases: ["Emerge-ICL", "RUA-ICL"]
resource_links:
  - label: PDF
    url: "https://arxiv.org/pdf/2612.22199v2"
  - label: Project
    url: "https://emerge-policy.github.io/EMERGE-ICL/"
  - label: Code
    url: "https://github.com/EMERGE-Policy/EMERGE-ICL"
summary: "Emerge-ICL uses wrist images to check a grasp and a preview to see where a frozen VLA would release the object. On RoboDojo the full system completed 30 of 50 episodes, the same count as when the agent saw the geometry as numbers alone."
summary_ko: "Emerge-ICL은 손목 영상으로 물체가 잡혔는지 확인하고, frozen VLA의 동작을 미리 그려 어디서 물체를 놓을지 살핀다. RoboDojo 50회 중 30회 성공했고 경로를 그리지 않고 기하 정보를 수치로만 줬을 때도 30회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.embodied-ai, topic.failure-detection, contribution.method, contribution.system, artifact.controller, system.rua, goal.success-improvement]
featured_tags: [agent.self-verification, agent.failure-recovery, agent.episodic-memory, modelname.pi0-5, bench.robodojo]
conditions:
  - label: "RUA-ICL · frozen GPT6 Astra with reference demonstrations and online interaction cycles"
    source: "Fig. 2, §§3.1–3.4 and 4.1, pp. 4–7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, role.verifier, role.planner, role.controller, system.hierarchical-policy, agent.tool-use, agent.episodic-memory, agent.failure-recovery, agent.self-verification, mechanism.retrieval, modality.language, dataunit.trajectory, collectionmethod.policy-rollouts, execution.closed-loop, action.cartesian-pose, action.cartesian-delta, action.gripper-command, release.open-code]
  - label: "G1/P1 · frozen pi05_robodojo and geometric control · 10 simulated tasks, 5 starts each"
    source: "§§4.1–4.3, Tables 1 and 3–4, Figs. 3–6, pp. 6–13 and 16"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, family.vlm, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.executor, role.verifier, agent.self-verification, agent.failure-recovery, agent.episodic-memory, evalenv.simulation, bench.robodojo, armcount.bimanual, cameraview.multi-view, modality.language, action.cartesian-delta, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, scenario.tabletop, scenario.multi-stage, task.grasping, task.regrasping, task.folding, task.pick-and-place, object.rigid-object, object.deformable-object, metric.task-score, metric.success-rate, metric.latency, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "RoboDojo · direct π0.5 reference scores"
    source: "Table 1, p. 8"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "RoboDojo · GPT-as-Policy Hybrid with π0.5 and GPT-6 Astra"
    source: "Table 1, p. 8 and Table 6, p. 17"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, family.vlm, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "RoboDojo · one-shot RoboICL, including a reused zero-shot result on language classification"
    source: "Table 1 and its footnote, p. 8"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, exposure.one-shot, metric.task-score]
  - label: "RoboDojo G2 · fixed prefix without preview or separate review · 50 episodes"
    source: "§§4.3.1 and 4.5, Table 1 and Table 5"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.task-score, metric.success-rate, metric.latency]
  - label: "RoboDojo G3 · default VLA candidate with preview and review · 50 episodes"
    source: "§4.3.1 and Table 1, pp. 7–8"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, family.vla, modelname.pi0-5, agent.self-verification, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.task-score, metric.success-rate]
  - label: "RoboDojo P2 · review with numerical geometry and no overlay · 50 episodes"
    source: "§4.3.1 and Table 1, pp. 7–9"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, agent.self-verification, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.task-score, metric.success-rate]
  - label: "RoboDojo P3 · review with raw actions and no derived geometry · 50 episodes"
    source: "§4.3.1 and Table 1, pp. 7–9"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, agent.self-verification, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.task-score, metric.success-rate]
  - label: "RUA-ICL · frozen pi05_libero · 2,000 standard LIBERO episodes in four suites"
    source: "§§3.4, 4.1–4.2 and Table 2, pp. 6–8"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vlm, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, agent.self-verification, agent.replanning, agent.episodic-memory, evalenv.simulation, bench.libero, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, control.operational-space-control, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, scenario.long-horizon, metric.success-rate, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "LIBERO · listed π0.5 reference across the four standard suites"
    source: "Table 2, p. 8"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RUA-ICL · physical towel folding · 100 trials"
    source: "Fig. 7a and §4.4.1, pp. 14–15"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, agent.failure-recovery, agent.self-verification, evalenv.real-robot, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, task.grasping, task.folding, scenario.tabletop, scenario.multi-stage, object.deformable-object, metric.success-rate]
  - label: "RUA-ICL · physical transfer of two test tubes · 100 trials, inconsistent headline rates"
    source: "Figs. 1 and 7b, §4.4.1, pp. 1 and 14–15"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, agent.failure-recovery, agent.self-verification, evalenv.real-robot, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, task.insertion, scenario.tabletop, scenario.multi-stage, object.rigid-object, metric.success-rate]
  - label: "Physical towel folding and test-tube transfer · direct π0.5"
    source: "§4.4.1, p. 15"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.real-robot, task.folding, task.insertion, metric.success-rate]
  - label: "Physical robustness · size, camera view and initial placement · 100 trials per condition"
    source: "§4.4.2 and Fig. 8, p. 15"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.folding, task.insertion, robust.object-perturbation, robust.visual-shift, probe.input-perturbation, metric.success-rate]
figures:
  - image: "/paper/p/2612.22199/images/figure-2.png"
    alt:
      en: "The top row runs from observation through review to execution. The bottom row links reference and online records in the same format."
      ko: "위쪽에는 관측에서 검토와 실행으로 이어지는 순서가, 아래쪽에는 같은 형식으로 묶은 시연과 현재 episode 기록이 보인다."
    caption:
      en: "Read the two checks in purple separately. The hand still holds the digit, yet the proposed release would miss the target. The next image enters the record after the five-step correction."
      ko: "보라색 칸의 두 판단을 따로 읽어 보자. 숫자는 손에 남아 있지만 이대로 놓으면 목표를 벗어난다. 다섯 step을 보정한 뒤의 영상이 기록에 추가된다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.22199v2#page=4"
  - image: "/paper/p/2612.22199/images/figure-4.png"
    alt:
      en: "Two robot arms fold a red garment. Wrist views show the right fingers closing on empty space and later pinching a fold of fabric."
      ko: "양팔 로봇이 빨간 옷을 접는다. 손목 영상에 오른쪽 손가락이 빈 채로 닫혔다가 다시 천을 집는 모습이 보인다."
    caption:
      en: "Follow the lower row from S1 to S4. The visible hem moves into the gap while the right fingers are open. Only the last review sends control back to the VLA."
      ko: "아래쪽 S1부터 S4까지 오른쪽 손가락이 벌어진 사이로 옷자락이 들어오는 과정을 보자. 마지막 검토에서 VLA가 다시 동작을 맡는다."
    locator: "Fig. 4 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.22199v2#page=10"
  - image: "/paper/p/2612.22199/images/figure-5.png"
    alt:
      en: "Scene and wrist views of a gripper carrying the digit 6 over a row of pads, without a waypoint preview above and with one below."
      ko: "숫자 6을 받침대로 옮기는 장면과 손목 영상. 위쪽은 경로 표시가 없는 조건, 아래쪽은 표시가 있는 조건이다."
    caption:
      en: "In (d), the digit lies between the first two pads. In (g) and (h), compare the corrected position above the first pad and the grip that the wrist camera still sees."
      ko: "(d)에서는 숫자가 첫 두 받침대 사이에 있다. (g)와 (h)를 함께 보면 첫 받침대 위로 보정된 위치와 손목 영상에 남은 물체를 확인할 수 있다."
    locator: "Fig. 5 · PDF p. 11"
    source: "https://arxiv.org/pdf/2612.22199v2#page=11"
  - image: "/paper/p/2612.22199/images/figure-7.png"
    alt:
      en: "Physical robot sequences show a purple towel folded twice and two test tubes moved from a rack to a holder."
      ko: "실물 로봇이 보라색 수건을 두 번 접고 시험관 두 개를 옮기는 실행 기록."
    caption:
      en: "Find frames 07 above and 03 below. The agent corrects the second grasp on the towel and the approach of the first tube. The final column records the return home."
      ko: "위쪽 07과 아래쪽 03에서 수건을 두 번째로 집는 위치와 첫 시험관의 삽입 경로를 각각 보정한다. 마지막 열은 로봇이 시작 자세로 돌아온 시점이다."
    locator: "Fig. 7 · PDF p. 14"
    source: "https://arxiv.org/pdf/2612.22199v2#page=14"
---

## At a Glance

- **Problem.** A policy can start moving both arms to fold a shirt while one hand is empty. Even a correctly executed close command leaves the grasp uncertain.
- **Contribution.** Emerge-ICL lets a frozen multimodal agent inspect a proposed motion, shorten it or switch to a local repair. The next observation tells the agent whether to resume.
- **Novelty.** One record links a demonstration or live observation to the proposal, preview, decision, commands that actually ran and what the cameras saw next.
- **Evidence.** Across ten simulated RoboDojo tasks, mean progress reached 69.90 out of 100 against 62.60 for GPT-as-Policy Hybrid. The robot completed 30 of 50 episodes.
- **Limitation.** Removing the path drawing alone left the success rate at 60%. The largest drop came when the authors also removed the separate review and fixed how far each motion ran.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The right hand closes twice

At step 246 of a RoboDojo clothes-folding episode, the right gripper is closed. The next motion would lift both corners of the hem and carry them toward the shoulders. The left wrist camera shows fabric between the fingers. The right wrist camera shows the corner just outside them. Carrying on would pull the shirt by one corner. Twenty-two control steps later, both grippers are closed again and the agent approves the fold. What changed? [Fig. 4](https://arxiv.org/pdf/2612.22199v2#page=10) · [Table 3](https://arxiv.org/pdf/2612.22199v2#page=12)

The title calls the system Emerge-ICL. The paper uses **RUA-ICL** for the framework in its methods and tables. A robot-use agent, GPT6 Astra, decides when to use a vision-language-action policy, π0.5, and when to command a movement directly. Both models stay frozen. In-context learning here means that the agent gets examples and evidence from the current episode each time it decides. The policy keeps getting the original task instruction and current observations, even when the agent is pursuing a smaller goal such as recovering one corner. [§§3.1–3.2](https://arxiv.org/pdf/2612.22199v2#page=4) · [§4.1](https://arxiv.org/pdf/2612.22199v2#page=6)

### What the agent can know before it moves

A decision round can cover several low-level control steps. On RoboDojo the agent sees one head view and two wrist views, arm, end-effector and gripper state, the step count and the environment's success or termination status. The system adds the task rules, action meanings, selected demonstrations and records of earlier rounds. Each record identifies its source and position in the trajectory. A demonstration can establish which item to pick first. To decide whether that item is still in hand, the agent needs evidence from this run. The input budget gives priority to recent execution evidence and the current candidate. The authors leave the exact rule for selecting older records open. [§§3.2–3.3](https://arxiv.org/pdf/2612.22199v2#page=5) · [§4.1](https://arxiv.org/pdf/2612.22199v2#page=7)

The first agent call requests a candidate. With `prepare_only`, the controller returns the parameters and the environment stays still. The VLA offers a sequence of translation and rotation increments and gripper commands. Geometric tools can instead move the hand along a line, target a pose or change the gripper opening. Code uses the robot geometry to draw the proposed path and gripper events over the current image. This deterministic **preview** takes no extra model call. It can show where the fingers would open. The fate of the cloth after opening depends on contact and must be observed. [Fig. 2 and Eq. 1](https://arxiv.org/pdf/2612.22199v2#page=4) · [§3.4](https://arxiv.org/pdf/2612.22199v2#page=6)

The second call gets the same context plus the candidate and preview. The agent judges the last move from the new observation and the proposed move from its fit to the scene. It must cite a prior failure or a mismatch to justify intervening. If it accepts a prefix, the controller executes the first part of the very sequence the agent saw. Sampling a fresh sequence here could change the moment of release. On RoboDojo a normal prefix spans 1–15 control steps. Geometric moves and corrections take 1–5, with local corrections limited to 5 cm of translation and 0.35 rad of rotation. The environment can end execution early. [§§3.4–4.1](https://arxiv.org/pdf/2612.22199v2#page=6) · [RoboDojo limits](https://arxiv.org/pdf/2612.22199v2#page=7)

The controller returns a **receipt** listing executed commands, step count and why execution stopped. A partial prefix and a complete one can leave different states even with the same proposal. The system pairs that receipt with the next observation and saves the cycle for later use. This is where the agent can discover an empty grasp or, several decisions later, a slip during transport. [Eq. 2](https://arxiv.org/pdf/2612.22199v2#page=5)

### Why the agent takes just seven steps after the second grasp

{% assign cloth = page.figures[1] %}{% include paper-figure.html figure=cloth lang="en" %}

The sleeves are already folded. At step 241 the right corner looks close to the fingers, but it is unclear whether it will rise with the hand. The next VLA sequence would briefly relax the right grip. The agent keeps the proposed arm motion and commands both grippers to stay closed for a five-step test. This short lift reveals the empty right grasp at step 246. The controller has carried out the request to close. The wrist image supplies the evidence that the grasp failed. [Table 3, reviews 41 and 43](https://arxiv.org/pdf/2612.22199v2#page=12)

| RoboDojo control steps | Evidence at the start of the interval | What the agent allows |
| --- | --- | --- |
| 246–251 | The left corner is secure and the right is outside the fingers. | Hold the left side still and open only the right gripper. |
| 251–256 | The missed corner lies ahead of the open fingers. | Move the right hand by (−25, +25, −35) mm with fingers open. |
| 256–261 | The hem now crosses the gap between the fingers. | Close the right hand while holding both poses. |
| 261–268 | Fabric is visible in both grips. The first seven proposed steps keep both closed. | Lift briefly and stop before swinging the hem forward. |
| 268–283 | Both wrist images still show fabric after the lift. | Run 15 steps of the fold and pause before release to inspect alignment. |

The move at step 251 has length √(25² + 25² + 35²) ≈ 49.7 mm, just inside the 50 mm bound. The agent marks the grasp as recovered at step 261 and spends the next seven steps checking whether the cloth rises with both hands. Only at step 268 does it authorize the folding sweep. This is a recovery within one episode. The printed trace ends before the release check. The final task scores come from a separate table. [Table 3, reviews 45–51](https://arxiv.org/pdf/2612.22199v2#page=12) · [Table 4](https://arxiv.org/pdf/2612.22199v2#page=16)

### The digit is secure. Where will it land?

{% assign digit = page.figures[2] %}{% include paper-figure.html figure=digit lang="en" %}

In the number task the robot must put 6 upright on the first pad, ahead of 4, 3 and 0. Without a preview, a 12-step transfer accepted at step 60 leaves the digit between two pads at step 72. The next proposal would carry it farther right. The agent commands a 40 mm move left at the same height. In the other run, the preview at step 65 already places the intended opening about 6 cm right of the target. The agent offsets the VLA motion 50 mm left over five steps with the fingers closed. At step 70 it sees that the digit is still held and the new opening point falls on the first pad. It approves 15 steps including descent and release. [§4.3.2](https://arxiv.org/pdf/2612.22199v2#page=10) · [Decisions](https://arxiv.org/pdf/2612.22199v2#page=13)

The two illustrated segments take 62 and 55 control steps. The 11.3% reduction describes this pair of motions. It excludes inference time. A related choice arises in [RoboVerify's comparison of five possible ways to pick up a digit](/paper/p/2611.40769/). Its verifier selects an existing action. Here the agent can edit the proposed transfer itself. [Fig. 3](https://arxiv.org/pdf/2612.22199v2#page=9)

A preview also needs a target. In a sorting task, the demonstration starts with a black device, followed by a phone, a watch, a yellow vehicle and a plush toy. At step 515 the fingers would close on the vehicle. That could be a perfectly good grasp taken out of turn. The agent uses four moves of five steps each with the fingers open. At step 535 it approves a new 15-step VLA prefix to close on the device and start lifting. Transport waits for a grasp check. [Fig. 6](https://arxiv.org/pdf/2612.22199v2#page=11) · [§4.3.2](https://arxiv.org/pdf/2612.22199v2#page=13)

## Evidence

### Which part of the review explains seven extra completions?

The authors fixed five initial states for each of ten simulated RoboDojo tasks. Each variant ran 50 episodes. Progress gives equal weight to each task on a 0–100 scale. Success requires the benchmark's completion criterion. The full system scored 69.90 against 24.43 for π0.5 alone, 60.60 for one-shot RoboICL and 62.60 for GPT-as-Policy Hybrid. The 7.30-point lead over Hybrid describes partial progress as well as completed tasks. [§4.1](https://arxiv.org/pdf/2612.22199v2#page=6) · [Table 1](https://arxiv.org/pdf/2612.22199v2#page=8)

| RoboDojo variant | What changes at decision time | Progress | Success |
| --- | --- | ---: | ---: |
| G1 / P1 | Full proposal, numerical geometry, overlay and review | 69.90 | 60% (30/50) |
| G2 | Execute a fixed prefix without preview or a separate review call | 52.00 | 46% (23/50) |
| G3 | Start review with the default VLA candidate in place of the proposal call | 66.40 | 52% (26/50) |
| P2 | Keep numerical geometry and review, omit the drawing | 69.70 | 60% (30/50) |
| P3 | Review the original action without derived geometric information | 69.60 | 52% (26/50) |

The seven extra completions over G2 came with changes to both the information available and the rule for how much motion to execute. Removing only the drawing in P2 left the total at 30 successes, even though progress on clothes folding fell from 100 to 52 and language classification rose from 44 to 88. Equal totals can hide different outcomes. From P2 to P3, removing the numerical geometry cost just 0.10 progress points yet four completions, an eight-percentage-point difference. The counts for G3, P2 and P3 follow from the reported rates and 50 episodes each. [§4.3.1](https://arxiv.org/pdf/2612.22199v2#page=7) · [Preview variants](https://arxiv.org/pdf/2612.22199v2#page=8)

The shirt episode gives a useful warning about the scope of an example. Both G1 and G2 finished all five clothes-folding episodes. On number arrangement G1 finished two of five and G2 finished none. A trace can show exactly how a repair worked without telling us how often the robot needed it. I use Table 1 for G3 throughout this ten-task comparison. The separate three-task study lists different G3 scores for tower building and object classification, 80 and 49 in place of 82 and 76. [Tables 4–5](https://arxiv.org/pdf/2612.22199v2#page=16) · [Table 6](https://arxiv.org/pdf/2612.22199v2#page=17)

### Did more calls take more time?

Per RoboDojo episode, G1 used 209.3 model calls and 3.869 million tokens on average, against 123.7 calls and 2.066 million tokens for G2. Yet the authors report 39.54 versus 60.6 minutes of model time and 48.3 versus 70.2 minutes of total time. The bottle task reverses the ordering despite five successes in each condition. G1 took 25.05 minutes per episode there and G2 took 17.54, an exception to the text's claim of lower times on all ten tasks. The tables leave the reason for the difference in time per call unresolved. [§4.5 and Tables 4–5](https://arxiv.org/pdf/2612.22199v2#page=16)

### How often does the agent check LIBERO?

On standard LIBERO in simulation, the external and wrist RGB images are 256 × 256 pixels and the VLA receives images resized to 224 × 224. The agent reviews the first proposal of a window lasting up to 100 control steps. After the approved prefix, π0.5 replans every ten steps from fresh observations without another high-level review inside that window. The window ends on cancellation, termination or exhaustion of its budget. Geometric adjustments use the native operational-space controller. [§4.1](https://arxiv.org/pdf/2612.22199v2#page=7)

Across 2,000 episodes, mean success over the four suites was 98.3%, compared with the listed π0.5 baseline of 96.8%. The largest difference was on Long, 95.6% versus 92.4%, or 3.2 percentage points. EMERGE-Policy reached 98.8% overall. These comparisons leave open how much of the gain over π0.5 came from retaining earlier interactions. [Table 2](https://arxiv.org/pdf/2612.22199v2#page=8)

### Where the physical results disagree

{% assign physical = page.figures[3] %}{% include paper-figure.html figure=physical lang="en" %}

On the physical platform the robot corrects the reach for the folded edge of a purple towel by −5 cm along x over five steps, completes the second fold and returns home. In the other task the agent spots a tilted first tube, adjusts the approach and proceeds to the second tube. The paper shows camera views and gripper actions but leaves the physical arm model, sensor configuration and exact scoring procedure unspecified. [Fig. 7](https://arxiv.org/pdf/2612.22199v2#page=14)

| Physical task, 100 trials each | Direct π0.5 | RUA-ICL in §4.4.1 | RUA-ICL in Fig. 1 |
| --- | ---: | ---: | ---: |
| Fold the towel twice | 82% | 91% | 91% |
| Transfer two tubes into a holder | 78% | 83% | 92% |

The towel gain is nine percentage points. The two tube rates imply gains of five or fourteen points. In the separate robustness tests, with 100 trials per condition, the tube rates for size, viewpoint and placement changes are 84%, 87% and 85%. Reading the reported drops of eight, five and seven as percentage points gives a 92% reference in all three cases. That arithmetic alone cannot settle which nominal trial count the authors intended. The 88% bar for tube insertion is a stage measurement. [Fig. 1](https://arxiv.org/pdf/2612.22199v2#page=1) · [Fig. 8 and §4.4](https://arxiv.org/pdf/2612.22199v2#page=15)

## Further Analysis

I would keep the short test lift as a separate decision point whenever a robot must carry two corners together. It gives the next review evidence that both corners moved with the hands.

**Limitation (my assessment).** The comparison between G1 and G2 leaves the contribution of this extra observation unresolved because it also changes the preview and the review call. [§4.3.1](https://arxiv.org/pdf/2612.22199v2#page=7)

**Proposed check.** From identical simulated states just after regrasping, let both arms lift for seven steps, then compare continuing the saved fold with pausing for review under the same remaining control budget, measuring dropped corners, completed folds and elapsed time.

### Related Papers

- [PhaseRUA gives the test lift to a local grasp skill and hands the before-and-after views to a vision-language model before transport.](/paper/p/2612.48877/)
- [When Should Robot-Use Agents Forget? tests whether an earlier grasp confirmation hurts recovery by keeping or clearing the dialogue after a simulated slip.](/paper/p/2612.41181/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 옷자락 한쪽을 놓쳤는데도 policy는 양팔을 움직여 옷을 접으려 할 수 있다. 그리퍼가 명령대로 닫혔다는 기록만으로 천이 잡혔는지 알기 어렵다.
- **기여.** Emerge-ICL에서는 frozen multimodal agent가 다음 동작을 살핀 뒤 실행 구간을 줄이거나 직접 위치를 보정한다. 이후 관측을 보고 원래 동작을 재개할지 결정한다.
- **Novelty.** 시연과 현재 episode를 같은 형식으로 기록한다. 관측마다 동작 후보, 경로 미리보기, 실행 결정, 실제로 수행한 명령과 다음 영상을 연결한다.
- **검증.** RoboDojo 시뮬레이션 10개 과제에서 평균 progress는 100점 만점에 69.90점으로 GPT-as-Policy Hybrid의 62.60점보다 높았다. 50회 중 30회 과제를 완료했다.
- **한계.** 경로 표시만 없애면 success rate는 60%로 같았다. 가장 큰 하락은 경로 미리보기와 별도 검토를 함께 빼고 실행 길이도 고정했을 때 나타났다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 오른손을 두 번 닫은 이유

RoboDojo의 옷 접기 과제에서 246번째 control step에 오른쪽 그리퍼가 닫혀 있다. 다음 동작은 양쪽 옷자락을 들어 어깨 쪽으로 넘기는 것이다. 왼쪽 손목 영상에는 손가락 사이에 천이 모여 있다. 오른쪽 손목 영상에서는 옷자락 끝이 손가락 바로 바깥에 보인다. 이대로 팔을 움직이면 한쪽만 잡아당기게 된다. 22 step이 지난 뒤 양쪽 그리퍼가 다시 닫혀 있을 때는 agent가 옷을 접어도 된다고 판단한다. 그 사이 무엇을 확인했을까? [Fig. 4](https://arxiv.org/pdf/2612.22199v2#page=10) · [Table 3](https://arxiv.org/pdf/2612.22199v2#page=12)

제목은 Emerge-ICL이고 본문과 표에서는 이 framework를 **RUA-ICL**로 부른다. 로봇의 도구를 호출하는 robot-use agent인 GPT6 Astra가 vision-language-action policy인 π0.5에 동작을 맡길 시점과 직접 로봇을 움직일 시점을 정한다. 두 모델의 가중치는 고정한다. 여기서 in-context learning은 결정을 내릴 때마다 agent가 시연과 지금까지의 실행 기록을 읽어 다음 행동을 조정하는 방식이다. agent가 오른쪽 옷자락을 다시 집는 일에 집중하는 동안에도 π0.5는 원래 과제 지시문과 현재 관측을 받는다. [§§3.1–3.2](https://arxiv.org/pdf/2612.22199v2#page=4) · [§4.1](https://arxiv.org/pdf/2612.22199v2#page=6)

### 움직이기 전에 확인할 수 있는 것

agent가 한 번 결정하면 로봇은 여러 control step을 실행할 수 있다. RoboDojo에서 판단에 쓰는 정보는 머리 카메라 영상 한 장과 양쪽 손목 영상 각 한 장, 팔과 말단 장치 및 그리퍼의 상태, 지금까지 실행한 step 수와 환경의 성공·종료 신호다. 여기에 과제 규칙, 각 명령의 의미, 시연과 이전 실행 기록 중 일부를 붙인다. 기록에는 출처와 전체 동작 중 어느 시점에 해당하는지도 남긴다. 무엇을 먼저 집을지는 시연을 보고 알 수 있다. 방금 집은 물체가 손에 남아 있는지는 이번 실행에서 확인해야 한다. 모델이 한 번에 읽을 수 있는 양이 제한되므로 최근에 실행한 결과와 지금 검토할 후보를 우선한다. 더 오래된 기록을 어떤 기준으로 고르는지는 구체적으로 밝히지 않았다. [§§3.2–3.3](https://arxiv.org/pdf/2612.22199v2#page=5) · [§4.1](https://arxiv.org/pdf/2612.22199v2#page=7)

첫 번째 호출에서 agent는 동작 후보를 요청한다. `prepare_only`로 요청하면 controller가 명령에 필요한 값만 돌려주고 환경은 그대로 둔다. VLA가 내놓는 일련의 동작, 즉 action chunk에는 매 step의 이동량, 회전량과 그리퍼 명령이 들어 있다. 기하 제어 도구를 쓰면 직선으로 이동하거나 목표 자세로 팔을 움직이거나 그리퍼가 벌어진 정도만 바꿀 수도 있다. 이 후보와 로봇의 기하 구조를 이용해 코드가 현재 영상 위에 경로와 그리퍼를 여닫는 지점을 그린다. 이 **preview**를 만드는 데 모델을 한 번 더 부를 필요는 없다. 손가락을 어디서 열지는 미리 알 수 있다. 그때 접촉이 풀리면서 천이 어떻게 움직일지는 실제로 열어 본 뒤에 확인한다. [Fig. 2와 식 1](https://arxiv.org/pdf/2612.22199v2#page=4) · [§3.4](https://arxiv.org/pdf/2612.22199v2#page=6)

두 번째 호출에서는 첫 호출의 입력에 후보와 preview가 추가된다. agent는 방금 끝난 동작의 결과를 최신 관측으로 판단하고, 앞으로 실행할 후보가 장면에 맞는지도 판단한다. 후보를 수정하려면 직전 동작의 실패나 현재 후보의 어긋남을 뒷받침할 근거를 대야 한다. agent가 후보의 앞부분인 prefix를 승인하면 controller는 검토한 동작을 그대로 그 길이만큼 실행한다. 여기서 다시 샘플링하면 검토했던 시점과 다른 때에 손이 열릴 수 있다. RoboDojo에서 일반 VLA prefix는 1–15 step, 기하 제어와 보정은 1–5 step이다. 국소 보정의 상한은 이동 5 cm, 회전 0.35 rad이다. 환경에서 종료 신호가 오면 그 전에 멈춘다. [§§3.4–4.1](https://arxiv.org/pdf/2612.22199v2#page=6) · [RoboDojo 실행 조건](https://arxiv.org/pdf/2612.22199v2#page=7)

실행이 끝나면 controller가 실제 명령, 실행한 step 수와 멈춘 이유를 적은 **receipt**를 돌려준다. 같은 후보를 승인해도 도중에 멈췄는지 끝까지 실행했는지에 따라 로봇이 도달한 상태가 달라질 수 있다. 시스템은 이 기록에 다음 관측을 붙여 한 번의 실행 주기를 완성한다. 다음 검토에서 빈손을 발견할 수도 있고, 몇 번 더 움직인 뒤에야 운반 중 물체가 미끄러졌다는 사실을 알 수도 있다. [식 2](https://arxiv.org/pdf/2612.22199v2#page=5)

### 옷자락을 다시 집고 일곱 step만 들어 올린 이유

{% assign cloth = page.figures[1] %}{% include paper-figure.html figure=cloth lang="ko" %}

양쪽 소매는 이미 안쪽으로 접혀 있다. 241번째 step에서 오른쪽 옷자락 끝이 손가락 가까이에 보이지만 손을 들 때 같이 올라올지는 불확실하다. VLA가 제안한 동작대로라면 오른쪽 그리퍼가 잠시 벌어진다. agent는 팔 경로를 그대로 두고 양쪽 그리퍼를 닫은 채 다섯 step만 들어 올려 보도록 명령한다. 이렇게 잠깐 들어 올리자 246번째 step에 빈 오른손이 보였다. 그리퍼를 닫으라는 요청은 이행됐다. 그 요청의 목적을 이루지 못했다는 근거는 손목 영상에서 나왔다. [Table 3, Review 41·43](https://arxiv.org/pdf/2612.22199v2#page=12)

| RoboDojo control step | 시작할 때 확인한 관측 | agent가 허용한 동작 |
| --- | --- | --- |
| 246–251 | 왼쪽은 천을 잡았고 오른쪽은 옷자락이 손가락 밖에 있다. | 왼쪽을 고정하고 오른쪽 그리퍼만 연다. |
| 251–256 | 놓친 모서리가 열린 손가락 앞에 있다. | 오른손을 연 채 (−25, +25, −35) mm 이동한다. |
| 256–261 | 오른쪽 손가락 사이로 옷자락이 가로질러 보인다. | 양쪽 팔 자세를 유지하며 오른손을 닫는다. |
| 261–268 | 양쪽에 천이 보인다. 다음 후보의 첫 일곱 step 동안 그리퍼가 닫혀 있다. | 짧게 들어 올리고 옷자락을 앞으로 넘기기 직전에 멈춘다. |
| 268–283 | 들어 올린 뒤에도 양쪽 손목 영상에 천이 남아 있다. | 옷자락을 넘기는 동작을 15 step 실행하고 놓기 전에 멈춰 정렬을 확인한다. |

251번째 step에서 요청한 이동 거리는 √(25² + 25² + 35²) ≈ 49.7 mm다. 보정 상한인 50 mm 안에 들어온다. 261번째 step에서 agent는 파지가 복구됐다고 기록하고 이어지는 일곱 step 동안 양손을 따라 천이 올라오는지 확인한다. 양팔로 옷자락을 넘겨도 된다고 승인한 시점은 268번째 step이다. 이 사례는 한 episode 안에서 파지를 복구한 과정이다. 공개된 기록은 손을 열고 결과를 확인하기 전에 끝난다. 전체 과제의 성적은 별도 표에서 확인할 수 있다. [Table 3, Review 45–51](https://arxiv.org/pdf/2612.22199v2#page=12) · [Table 4](https://arxiv.org/pdf/2612.22199v2#page=16)

### 숫자를 잘 잡았다면 어디서 놓게 될까?

{% assign digit = page.figures[2] %}{% include paper-figure.html figure=digit lang="ko" %}

숫자를 가장 크게 배열하는 과제에서는 6을 첫 받침대에 세워 놓고 그 뒤에 4, 3, 0을 놓아야 한다. preview가 없을 때는 60번째 step에서 운반 동작을 12 step 승인한다. 72번째 step에 두 받침대 사이로 숫자가 옮겨졌고 다음 후보대로라면 오른쪽으로 더 간다. agent는 높이를 유지하며 왼쪽으로 40 mm 옮기라고 지시한다. preview가 있는 실행에서는 65번째 step에 이미 그리퍼를 열 지점이 목표보다 약 6 cm 오른쪽에 찍힌다. agent는 손을 닫은 채 다섯 step에 걸쳐 VLA 경로를 왼쪽으로 50 mm 보정한다. 70번째 step에 손목 영상으로 숫자가 여전히 잡혀 있음을 확인하고 새 preview에서 첫 받침대 위에 그리퍼가 열릴 지점을 확인한다. 이제 내려놓고 손을 여는 15 step을 승인한다. [§4.3.2](https://arxiv.org/pdf/2612.22199v2#page=10) · [실행 결정 기록](https://arxiv.org/pdf/2612.22199v2#page=13)

그림의 두 구간은 각각 62 step과 55 step이 걸렸다. 11.3% 감소는 이 두 구간에서 로봇이 실행한 step 수에 해당하며 모델의 추론 시간은 빠져 있다. [RoboVerify가 숫자를 집을 동작 후보 다섯 개를 비교하는 사례](/paper/p/2611.40769/)에서도 손을 여닫는 시점이 판단의 근거가 된다. 그 연구의 verifier는 주어진 후보 중 하나를 고른다. 여기서는 agent가 이동 경로 자체를 수정할 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.22199v2#page=9)

경로를 미리 봐도 목표가 무엇인지 알아야 판단할 수 있다. 물건을 정해진 순서로 옮기는 과제의 시연에는 검은 기기, 휴대폰, 시계, 노란 자동차, 봉제 인형이 차례로 등장한다. 515번째 step의 후보는 노란 자동차 위에서 손을 닫는다. 자동차를 잘 집더라도 순서가 틀리는 상황이다. agent는 그리퍼를 열어 둔 채 다섯 step짜리 이동을 네 번 수행한다. 535번째 step에 검은 기기를 집어 살짝 들어 올리는 새 VLA prefix를 15 step 승인하고, 파지를 확인할 때까지 운반은 미룬다. [Fig. 6](https://arxiv.org/pdf/2612.22199v2#page=11) · [§4.3.2](https://arxiv.org/pdf/2612.22199v2#page=13)

## 검증 결과

### 어떤 조건을 바꿨을 때 일곱 번 더 성공했을까?

저자들은 RoboDojo 시뮬레이션에서 10개 과제마다 초기 상태 다섯 개를 고정해 조건별로 50회씩 실행했다. progress는 과제별로 진행도를 0–100점으로 매긴 뒤 같은 가중치로 평균한다. success는 환경이 정한 과제 완료 기준을 충족해야 얻는다. 전체 구성은 평균 69.90점을 기록했다. π0.5 단독은 24.43점, one-shot RoboICL은 60.60점, GPT-as-Policy Hybrid는 62.60점이다. Hybrid보다 앞선 7.30점에는 과제를 끝내지 못한 채 일부 단계까지 진행한 결과도 반영된다. [§4.1](https://arxiv.org/pdf/2612.22199v2#page=6) · [Table 1](https://arxiv.org/pdf/2612.22199v2#page=8)

| RoboDojo 조건 | 실행 결정 단계의 차이 | Progress | Success |
| --- | --- | ---: | ---: |
| G1 / P1 | 후보 요청, 수치 기하 정보, 경로 표시와 별도 검토를 모두 사용 | 69.90 | 60% (30/50) |
| G2 | preview와 별도 검토 호출을 빼고 고정 길이의 prefix 실행 | 52.00 | 46% (23/50) |
| G3 | 후보 요청 호출을 기본 VLA 후보로 대체한 뒤 검토 | 66.40 | 52% (26/50) |
| P2 | 수치 기하 정보와 검토를 유지하고 영상 위의 경로 표시만 제거 | 69.70 | 60% (30/50) |
| P3 | 파생 기하 정보까지 없애고 원래 동작 후보를 검토 | 69.60 | 52% (26/50) |

G2보다 일곱 번 더 성공한 전체 구성에서는 검토할 수 있는 정보와 동작을 어디까지 실행할지 정하는 규칙이 함께 바뀌었다. 경로 표시만 없앤 P2에서는 성공 횟수가 30회로 같았지만 옷 접기의 진행도는 100점에서 52점으로 떨어졌고 언어 지시에 따른 분류는 44점에서 88점으로 올랐다. 합계가 같아도 과제별로 방향이 엇갈린다. P2에서 수치 기하 정보까지 뺀 P3로 가면 평균 진행도는 0.10점만 낮아지는데 과제 완료는 네 번 줄어 success rate가 8%p 낮아졌다. G3와 P2, P3의 성공 횟수는 저자가 보고한 비율과 조건당 50회로 계산했다. [§4.3.1](https://arxiv.org/pdf/2612.22199v2#page=7) · [Preview 조건별 결과](https://arxiv.org/pdf/2612.22199v2#page=8)

옷 접기 사례를 읽을 때는 G1과 G2가 각각 다섯 번 모두 성공했다는 점도 함께 볼 필요가 있다. 가장 큰 수를 만드는 과제에서는 다섯 번 중 G1이 두 번 성공했고 G2는 한 번도 성공하지 못했다. 실행 기록은 파지 복구가 어떤 순서로 이뤄지는지 보여 준다. 그 기록으로 전체 실험에서 복구가 몇 번 필요했는지 추정하기는 어렵다. 이 글의 G3 비교에는 열 과제를 함께 집계한 Table 1을 썼다. 세 과제만 다룬 별도 실험의 Table 6에는 탑 쌓기와 물체 분류 점수가 Table 1의 82점, 76점과 다른 80점, 49점으로 실려 있다. [Tables 4–5](https://arxiv.org/pdf/2612.22199v2#page=16) · [Table 6](https://arxiv.org/pdf/2612.22199v2#page=17)

### 호출 횟수가 늘면 시간도 늘었을까?

RoboDojo에서 episode당 평균 모델 호출 횟수와 토큰 사용량은 G1이 209.3회와 386.9만 개, G2가 123.7회와 206.6만 개였다. 그런데 모델에 쓴 시간은 G1이 39.54분, G2가 60.6분이었다. 전체 시간도 48.3분과 70.2분으로 G1이 짧았다. 두 조건에서 다섯 번씩 모두 성공한 병 버리기 과제에서는 순서가 바뀐다. G1은 한 번에 25.05분, G2는 17.54분이 걸렸다. G1이 열 과제 전부에서 더 빨랐다는 본문 서술에는 이 예외가 있다. 호출당 소요 시간이 달라진 이유는 표만으로 알 수 없다. [§4.5와 Tables 4–5](https://arxiv.org/pdf/2612.22199v2#page=16)

### LIBERO에서는 얼마나 자주 확인했을까?

표준 LIBERO 시뮬레이션에서는 외부와 손목 카메라의 256 × 256 RGB 영상을 VLA에 넣을 때 224 × 224로 줄인다. 최대 100 control step으로 정한 실행 구간에서 agent는 첫 후보를 검토한다. 승인된 prefix를 실행한 뒤에는 π0.5가 열 step마다 새 관측으로 경로를 다시 정하고 이 구간 안에서는 상위 agent를 매번 호출하지 않는다. 취소나 환경 종료 신호가 오거나 정해진 step을 다 쓰면 구간이 끝난다. 기하 보정은 환경이 제공하는 operational-space controller로 말단 장치를 움직여 수행한다. [§4.1](https://arxiv.org/pdf/2612.22199v2#page=7)

총 2,000회 실행에서 네 suite의 평균 success rate는 98.3%였다. 표에 실린 π0.5의 96.8%보다 높고 차이가 가장 컸던 Long에서는 95.6%와 92.4%로 3.2%p 벌어졌다. EMERGE-Policy의 전체 평균은 98.8%였다. 이 비교로는 π0.5 대비 향상분 중 얼마가 오래된 실행 기록을 유지한 효과인지 구분하기 어렵다. [Table 2](https://arxiv.org/pdf/2612.22199v2#page=8)

### 실물 시험관 과제에서 두 수치가 엇갈린다

{% assign physical = page.figures[3] %}{% include paper-figure.html figure=physical lang="ko" %}

실물 로봇은 반으로 접은 보라색 수건의 모서리를 다시 집기 전에 다섯 step에 걸쳐 x 방향으로 −5 cm 보정하고 두 번째 접기를 끝낸 뒤 시작 자세로 돌아온다. 다른 과제에서는 첫 시험관이 기운 것을 보고 삽입 경로를 보정한 뒤 두 번째 시험관으로 넘어간다. 원문에는 카메라 영상과 그리퍼 동작이 보이지만 실물 팔의 모델명과 센서 구성, 세부 채점 절차는 명시하지 않았다. [Fig. 7](https://arxiv.org/pdf/2612.22199v2#page=14)

| 실물 과제별 100회 | π0.5 단독 | §4.4.1의 RUA-ICL | Fig. 1의 RUA-ICL |
| --- | ---: | ---: | ---: |
| 수건 두 번 접기 | 82% | 91% | 91% |
| 시험관 두 개를 홀더에 옮기기 | 78% | 83% | 92% |

수건 접기에서는 9%p 개선됐다. 시험관 옮기기는 어느 쪽을 쓰느냐에 따라 개선 폭이 5%p 또는 14%p가 된다. 조건마다 100회씩 별도로 수행한 강건성 실험에서 물체 크기, 카메라 시점, 초기 배치를 바꿨을 때 시험관 과제의 성공률은 각각 84%, 87%, 85%였다. 본문에 적힌 감소 폭을 각각 8%p, 5%p, 7%p로 해석해 더하면 셋 다 기준값이 92%가 된다. 이 계산만으로 기본 조건에서 실제로 몇 번 성공했는지 확정할 수는 없다. 그림에 따로 있는 88%는 시험관 삽입 단계에서 집계한 값이다. [Fig. 1](https://arxiv.org/pdf/2612.22199v2#page=1) · [Fig. 8과 §4.4](https://arxiv.org/pdf/2612.22199v2#page=15)

## 추가 분석

필자라면 양쪽 모서리를 함께 옮기는 작업에서 짧게 들어 올려 보는 단계를 별도의 판단 지점으로 두겠다. 그래야 양손을 따라 두 모서리가 모두 움직였는지 다음 검토에서 확인할 수 있다.

**한계(필자의 판단).** G1과 G2 사이에는 preview와 검토 호출도 함께 달라져 이때 얻은 관측이 성공률에 얼마나 기여했는지 구분하기 어렵다. [§4.3.1](https://arxiv.org/pdf/2612.22199v2#page=7)

**확인 제안.** 다시 집은 직후의 같은 시뮬레이션 상태에서 양손을 일곱 step 들어 올린 뒤 남은 control step 수를 맞추고, 저장해 둔 접기 동작을 이어 가는 조건과 멈춰서 검토하는 조건의 모서리 이탈 횟수, 접기 완료 횟수와 경과 시간을 비교한다.

### 관련 논문

- [PhaseRUA는 짧게 들어 올리는 검사를 로컬 grasp skill에 맡기고 운반하기 전에 전후 영상을 vision-language model에 보여 준다.](/paper/p/2612.48877/)
- [When Should Robot-Use Agents Forget?은 물체가 미끄러진 뒤 대화 기록을 유지하거나 지워 이전의 파지 확인 기록이 복구를 방해하는지 실험한다.](/paper/p/2612.41181/)
