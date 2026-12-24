---
layout: paper-brief
nav_exclude: true
section: paper
title: "Selection, Not Compression: Adaptive Context Management for Embodied Agents in Long-Horizon Manipulation"
description: "How does SKIM choose which camera frames to keep? On a 12-item Dual-Franka task, success rose from 3/10 to 7/10. The 76.6% token saving covers paired successes."
paper_id: arxiv:2612.39037
permalink: /paper/p/2612.39037/
comment_id: paper-2612.39037
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Jiaji Rao", "Shengbang Liu", "Yixian Zhang", "Xinyu Shi", "Chang Ge", "Yuyang Yan", "Yufan Chen", "Zhilong Wan", "Wenbo Li", "Wenhao Tang", "Yang Zhao", "Gongyue Teng", "Feng Gao", "Ziyu Xiong", "Guanghui Ren", "Maoqing Yao", "Yu Wang", "Wenbo Ding", "Chao Yu"]
affiliations: ["Tsinghua University", "AGIBOT", "Zhejiang University", "Sun Yat-sen University", "Peking University", "Shanghai Jiao Tong University", "Striding AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39037v1
aliases: ["SKIM", "Selective Key Information Management", "SKIM-Zero", "SKIM-Adapt", "Dual-Franka", "YAM", "AGIBOT G2"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.39037v1
  - label: Project
    url: https://rpent-skim.github.io/
summary: "SKIM keeps the current view intact and ranks earlier images, plans and action feedback separately so a robot can check a placement even after the gripper blocks the view. On a 12-item packing task, Dual-Franka succeeded in 7 of 10 trials with SKIM-Zero and 3 of 10 with full history, using 76.6% fewer input tokens on paired successes."
summary_ko: "SKIM은 현재 관측을 그대로 보여 주고 과거 영상, 계획, 행동 결과를 따로 골라 그리퍼가 시야를 가린 뒤에도 물체를 어디에 놓았는지 확인할 수 있게 한다. 물체 12개를 상자에 담는 Dual-Franka 실험에서 전체 이력을 주면 10회 중 3회, SKIM-Zero를 쓰면 7회 성공했고 양쪽이 모두 성공한 쌍에서 입력 토큰은 76.6% 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, contribution.method, agent.tool-use, agent.episodic-memory, scenario.long-horizon, scenario.multi-stage, goal.inference-acceleration, goal.compute-efficiency, goal.success-improvement]
featured_tags: [topic.agentic-robotics, agent.episodic-memory, acceleration.pruning, acceleration.caching, metric.real-robot-success-rate]
conditions:
  - label: "SKIM-Zero · per-channel score coverage with a fixed prefix and an intact current observation"
    source: "Fig. 3, §§III-A–B, Eqs. 1–2 and Appendix A"
    tags: [methodrole.proposed-method, modelscope.foundation-model, adapt.frozen-backbone, trainstage.training-free, mechanism.retrieval, acceleration.caching, acceleration.pruning, modality.language, modality.proprioception, agent.failure-recovery, execution.closed-loop]
  - label: "Occluded basket · simulated packing of cream cheese and butter"
    source: "Fig. 4a"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.qualitative-demo, task.pick-and-place, object.occlusion, object.partial-observability, scenario.tabletop]
  - label: "Occluded tray · physical tabletop sorting"
    source: "Fig. 4b"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.qualitative-demo, task.pick-and-place, object.occlusion, object.partial-observability, scenario.tabletop]
  - label: "LIBERO-PRO · Harness-VLA with RLinf-Pi05-LIBERO-130-fullshot-SFT · SKIM-Zero"
    source: "Table I, Appendix C.2, Tables V–VI"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, role.executor, system.hierarchical-policy, agent.subgoal-planning, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, repro.seeds, metric.success-rate, metric.latency]
  - label: "RoboCasa365 · Harness-VLA with rldx-1-ft-rc365 · SKIM-Zero on Atomic and Composite-seen"
    source: "Table I, Appendix C.2, Tables V and VII"
    tags: [methodrole.proposed-method, family.vla, adapt.frozen-backbone, role.executor, system.hierarchical-policy, agent.subgoal-planning, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, repro.seeds, metric.success-rate, metric.latency]
  - label: "GPT as Policy · SKIM-Zero before direct command generation"
    source: "Table I, Appendix C.2, Tables V–VIII"
    tags: [methodrole.proposed-method, system.rua, role.controller, evalenv.simulation, bench.libero-pro, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "PyRUA · SKIM-Zero before each Python cell"
    source: "Table I, Appendix C.2, Tables V–VIII"
    tags: [methodrole.proposed-method, system.rua, system.code-as-policy, agent.code-generation, action.policy-code, evalenv.simulation, bench.libero-pro, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO · Full History with Harness-VLA, GPT as Policy or PyRUA"
    source: "Table I, Appendix C.2, Tables V–VI"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, system.hierarchical-policy, system.rua, system.code-as-policy, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "RoboCasa365 · Full History with Harness-VLA, GPT as Policy or PyRUA"
    source: "Table I, Appendix C.2, Tables V and VII"
    tags: [methodrole.baseline, family.vla, system.hierarchical-policy, system.rua, system.code-as-policy, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO · Policy Orchestration · SKIM-Zero with 0.10 coverage on 16 configurations"
    source: "Fig. 5 and Table IX"
    tags: [methodrole.proposed-method, system.hierarchical-policy, evalenv.simulation, bench.libero-pro, trainstage.training-free, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO · Full History, 64k Sliding Window and 64k Agent Self-Summarization on the same 16 configurations"
    source: "Fig. 5 and Table IX"
    tags: [methodrole.baseline, system.hierarchical-policy, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.latency]
  - label: "Dual-Franka · Clear Workspace Easy and Hard · Policy Orchestration with SKIM-Zero"
    source: "Fig. 6, Appendix C.3 and Tables X–XI"
    tags: [methodrole.proposed-method, trainstage.training-free, family.vla, system.hierarchical-policy, armcount.bimanual, cameraview.multi-view, scenario.tabletop, task.pick-and-place, unseen.unseen-object, heldfrom.fine-tuning-holdout, evalenv.real-robot, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: &orchestration
      - [origin.measured, use.planner-input, use.policy-input, stage.inference-only]
      - [origin.measured, cameraview.wrist-camera, site.wrist, use.planner-input, use.policy-input, stage.inference-only]
      - [origin.measured, cameraview.wrist-camera, site.wrist, use.planner-input, use.policy-input, stage.inference-only]
  - label: "Dual-Franka · Clear Workspace Easy and Hard · Full History"
    source: "Fig. 6, Appendix C.3 and Tables X–XI"
    tags: [methodrole.baseline, family.vla, system.hierarchical-policy, armcount.bimanual, cameraview.multi-view, scenario.tabletop, task.pick-and-place, unseen.unseen-object, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *orchestration
  - label: "Dual-Franka · Arrange Objects with 6 or 12 items · Agent-as-Policy with SKIM-Zero"
    source: "§IV-C, Fig. 6, Appendix C.3 and Tables X–XI"
    tags: [methodrole.proposed-method, trainstage.training-free, system.rua, armcount.bimanual, cameraview.multi-view, scenario.tabletop, task.pick-and-place, task.grasping, evalenv.real-robot, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: &direct
      - [origin.measured, use.policy-input, stage.inference-only]
      - [origin.measured, cameraview.wrist-camera, site.wrist, use.policy-input, stage.inference-only]
      - [origin.measured, cameraview.wrist-camera, site.wrist, use.policy-input, stage.inference-only]
  - label: "Dual-Franka · Arrange Objects with 6 or 12 items · Full History"
    source: "Fig. 6, Appendix C.3 and Tables X–XI"
    tags: [methodrole.baseline, system.rua, armcount.bimanual, cameraview.multi-view, scenario.tabletop, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *direct
  - label: "AGIBOT G2 · Organize Tabletop · Agent-as-Policy with SKIM-Zero"
    source: "Fig. 6, Appendix C.3 and Table XI"
    tags: [methodrole.proposed-method, trainstage.training-free, system.rua, cameraview.multi-view, scenario.tabletop, task.pick-and-place, object.articulated-object, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *direct
  - label: "AGIBOT G2 · Organize Tabletop · Full History"
    source: "Fig. 6, Appendix C.3 and Table XI"
    tags: [methodrole.baseline, system.rua, cameraview.multi-view, scenario.tabletop, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *direct
  - label: "YAM · Sort Bottles · Agent-as-Policy with SKIM-Zero"
    source: "Fig. 6, Appendix C.3 and Table XI"
    tags: [methodrole.proposed-method, trainstage.training-free, system.rua, cameraview.multi-view, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *direct
  - label: "YAM · Sort Bottles · Full History"
    source: "Fig. 6, Appendix C.3 and Table XI"
    tags: [methodrole.baseline, system.rua, cameraview.multi-view, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors: *direct
  - label: "SKIM-Adapt · train the threshold policy on LIBERO-10 Task 2 using historical episodes and online rollouts"
    source: "§III-C, Appendix B, Tables III and XII"
    tags: [methodrole.proposed-method, role.critic, backbone.mlp, learning.offline-rl, learning.online-rl, traincoverage.single-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, agent.failure-recovery, repro.hyperparameters]
  - label: "SKIM-Adapt · frozen actor at update 80 · Task 2 and nine unseen LIBERO-10 tasks"
    source: "Fig. 7, Table II, Appendix C.4, Table XII"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, transfer.cross-task-transfer, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-task, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "SKIM-Zero · fixed coverage at 0.01 or 0.20 on the same LIBERO-10 tasks"
    source: "Table II, Appendix C.4, Table XII"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, trainstage.training-free, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO · retaining a full channel or moving fixed content after the changing history"
    source: "Fig. 8, Appendix C.5 and Tables XIII–XV"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, probe.controlled-ablation, acceleration.caching, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "GPT-6 Astra · repeated identical requests with no tool execution"
    source: "Appendix C.6 and Table XVI"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, acceleration.caching, metric.latency]
figures:
  - image: /paper/p/2612.39037/images/skim-selection.png
    alt:
      en: "Four rows of scores feed ranked records to a prompt builder, then a frozen agent chooses an action."
      ko: "네 채널에서 기록에 점수를 매겨 입력을 구성하고 가중치를 고정한 에이전트가 행동을 고르는 구조."
    caption:
      en: "Read the blue row from Score to Keep. Images 2 and 4 survive. The green text row selects different steps. The arrows on the right restore time order before the next decision."
      ko: "파란색 영상 행에서 2번과 4번이 남는다. 초록색 텍스트 행에서는 다른 시점이 뽑힌다. 오른쪽 화살표를 따라가면 다음 판단에 앞서 기록을 시간순으로 다시 배열하는 과정이 보인다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.39037v1#page=3
  - image: /paper/p/2612.39037/images/skim-occlusion.jpeg
    alt:
      en: "An occluded basket in simulation and a partially hidden tray on a real table, with the images, plans and actions kept in each case."
      ko: "시뮬레이션의 바구니와 실물 탁자 위 트레이가 가려졌을 때 남겨 둔 영상, 계획과 행동 기록."
    caption:
      en: "Follow the check marks in the lower panel. The earlier images and the release and withdrawal records help establish where the first bowl ended up. The agent can now target the blue bowl."
      ko: "아래쪽 체크 표시를 보면 첫 그릇이 어디에 놓였는지 확인할 수 있는 과거 영상과 그리퍼를 열고 뒤로 뺀 기록이 남는다. 에이전트가 다음에 집을 대상으로 파란 그릇을 고른다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.39037v1#page=5
  - image: /paper/p/2612.39037/images/skim-real-world.png
    alt:
      en: "Six physical settings with Full History in blue and SKIM-Zero in red, comparing success rate, input tokens and elapsed seconds."
      ko: "실물 여섯 조건에서 파란색 Full History와 빨간색 SKIM-Zero의 성공률, 입력 토큰, 경과 시간을 비교한 그래프."
    caption:
      en: "Read down the Arrange Objects (Hard) column. The success bars include all ten trials per method. The two cost plots below use only eligible pairs of successful runs."
      ko: "Arrange Objects (Hard) 열을 위에서 아래로 읽으면 성공률 막대에는 방법별 10회가 모두 들어가고, 아래 두 비용 그래프에는 양쪽이 성공하고 각 지표의 요건을 충족한 쌍만 들어간다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.39037v1#page=6
---

## At a Glance

- **Problem.** A gripper can block the view just when the robot needs to check a placement. Replaying every camera view makes each decision increasingly expensive.
- **Contribution.** Selective Key Information Management (SKIM) keeps the current observation intact and supplies a frozen agent with selected records from the past.
- **Novelty.** Each channel has its own score and coverage target. SKIM-Zero fixes the targets. SKIM-Adapt learns when to change them. Both put stable instructions first so the model can reuse earlier computation.
- **Evidence.** Across six physical task settings, mean success rose from 58.3% with Full History to 71.7% with SKIM-Zero. On matched successes, mean per-task savings reached 73.0% in input tokens and 55.0% in elapsed time.
- **Limitation.** The robots repeated a fixed layout for each task. On unseen simulation tasks, one fixed setting solved more trials than the learned selector.

{% assign selection = page.figures[0] %}{% include paper-figure.html figure=selection lang="en" %}

## Mechanism

### Why reach for the blue bowl?

A robot sorting a table has just worked on a green bowl. A blue bowl is visible, but part of the tray is hidden. An earlier plan to line up the arm over the green bowl tells us where the arm meant to go. What evidence would let the robot count that placement as done?

In the physical example below, SKIM drops the alignment instruction and a reminder to check the remaining items. It keeps earlier views, a record that the bowl is inside the tray and the actions that released it and drew the gripper back. With the tray placement verified, the agent chooses to grasp the blue bowl. The figure ends at that choice. It gives no outcome for the new grasp. [Fig. 4b](https://arxiv.org/pdf/2612.39037v1#page=5)

{% assign occlusion = page.figures[1] %}{% include paper-figure.html figure=occlusion lang="en" %}

In the simulated example above, SKIM keeps the lift and withdrawal. A retained note records that the basket supports the butter. The agent can proceed with the cream cheese even though its view into the basket is now obstructed. The authors assume a fixed goal and a scene that usually reveals the effect of completed actions. History fills in exceptions like these. [§I](https://arxiv.org/pdf/2612.39037v1#page=2)

### How much history does one decision need?

Before each request, SKIM scores four lists independently. The current observation bypasses the ranking. SKIM can keep an image and skip the action record from the same step. A striking visual change may come from an ordinary move, while a failed grasp may leave two images looking almost identical. [§III-A](https://arxiv.org/pdf/2612.39037v1#page=3)

| Record | Score | What raises it |
| --- | --- | --- |
| Image | (R + V) / 2 | The accompanying command matches the goal, or this view differs from earlier frames from the same camera. |
| Plan | (R + E + R × V) / 3 | Goal relevance, an explicit reference to success, failure or error feedback, or a new idea weighted by its relevance. |
| Action feedback | (Δ + E) / 2 | A change in command or robot state, a failure, a terminal event or a change in what the gripper holds. |
| Experience memory | R | A match to the latest stage and next step, falling back to the latest plan and then the goal. |

R uses cosine similarity between normalized 384-dimensional MiniLM text embeddings, clipped to [0, 1]. For visual novelty V, each 9 × 8 grayscale thumbnail gives 64 left-to-right brightness comparisons. The smallest fraction of bits differing from any earlier same-camera frame sets novelty. For text, V is one minus the closest earlier plan similarity. The first record has zero novelty. Δ averages available command and state changes. E is a binary event flag. [Eq. 1](https://arxiv.org/pdf/2612.39037v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.39037v1#page=12)

**Coverage measures a fraction of the total score.** The four image scores in Fig. 3 sum to 2.3. For an illustrative target of 0.70, the cutoff is 1.61. Image 2 contributes 0.9 and image 4 adds 0.8. Together they reach 1.7, so selection stops after two images. A tie favors the newer record. A target of zero selects nothing and one keeps everything. With an intermediate target and all scores zero, the image, plan and feedback channels each keep their entire list. [Eq. 2](https://arxiv.org/pdf/2612.39037v1#page=4) · [Boundary cases](https://arxiv.org/pdf/2612.39037v1#page=12)

In the main comparison SKIM-Zero uses 0.10 for those three channels in simulation and 0.01 on hardware. Where present, prior task memory stays fixed and fully visible. The full external history survives each selection, so a skipped record can return later. [Settings](https://arxiv.org/pdf/2612.39037v1#page=5) · [Memory](https://arxiv.org/pdf/2612.39037v1#page=13)

Compare [PEAR-Go’s rule for keeping turns since the last large change in gripper width](/paper/p/2612.29072/) and [DrillMem’s search through video to count two separate pours](/paper/p/2612.06747/).

### From selection to execution

The request starts with instructions, tool definitions and the goal, followed by memory. Keeping this prefix stable lets the model reuse cached attention keys and values. SKIM restores the selected interactions to time order, pairs calls with results by ID and removes repeated arguments. An image kept alone carries its camera and step IDs. The current view and immediate failure feedback go last. [§III-B](https://arxiv.org/pdf/2612.39037v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.39037v1#page=12)

The agent can dispatch a policy, command motion directly or write code. After execution, the old observation and returned feedback enter history. The new observation becomes the unfiltered input to the next decision. A failed grasp can therefore appear immediately and later earn an event flag. The agent decides how to recover. [Fig. 3](https://arxiv.org/pdf/2612.39037v1#page=3)

**SKIM-Adapt learns three coverage targets.** Before each request a small network reads history counts, previous thresholds and coverage, score summaries and stage or recovery cues. A successful episode earns one point plus 0.4 times each fractional saving in tokens and time against task references, each saving clipped to [−1, 1]. Failures and intermediate steps earn zero. Historical trajectories first train two value estimators. Soft Actor-Critic then trains the selector, adding new rollouts to replay. The robot agent stays frozen. [Eq. 3](https://arxiv.org/pdf/2612.39037v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.39037v1#page=13)

## Evidence

### Why ten trials yield at most three timing pairs

In the authors’ tabletop tests on three physical platforms, the agent sees one main view and two wrist views. Dual-Franka uses two arms, Robotiq grippers and RealSense D435 cameras. The researchers reset the objects and robot posture between runs. Each episode allows 7,200 seconds and 200 model requests. The agent reports completion and a human scores the predefined requirements. [Appendix C.3](https://arxiv.org/pdf/2612.39037v1#page=15) · [Table XI](https://arxiv.org/pdf/2612.39037v1#page=16)

| Physical setting | Task | Full History | SKIM-Zero |
| --- | --- | ---: | ---: |
| Dual-Franka, policy orchestration | Clear Workspace, move objects absent from VLA fine-tuning to a plate | 7/10 | 8/10 |
| Same, hard | Also help the VLA finish tidying | 3/10 | 3/10 |
| Dual-Franka, direct commands | Arrange Objects, six items into a box | 8/10 | 10/10 |
| Same, hard | Twelve items into the box | 3/10 | 7/10 |
| AGIBOT G2, direct commands | Sort pens and tissues, close laptop, stand pen holder upright | 4/10 | 5/10 |
| YAM, direct commands | Bag two bottles by label presence | 3/3 | 3/3 |

The authors weight the six rows equally to get 58.3% and 71.7%. Pooling trials gives 28/53 and 36/53 by my count. The three perfect bottle trials carry less weight in that calculation. [Fig. 6](https://arxiv.org/pdf/2612.39037v1#page=6)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="en" %}

On the twelve-item task, success rose by 40 percentage points. Only three Full History runs succeeded, so at most three pairs could enter the timing comparison. Both runs must succeed to prevent early failures from looking fast. Token comparisons also require complete usage logs for both runs, counting cached inputs across all requests and excluding outputs. The paper gives no exact eligible pair count here. Mean time fell from 3,101.33 to 1,370.43 seconds and mean input from 18.54 to 4.33 million tokens, saving 55.8% and 76.6%. [Table IV](https://arxiv.org/pdf/2612.39037v1#page=14) · [§IV-C](https://arxiv.org/pdf/2612.39037v1#page=6)

The **97.7%** figure measures bytes. The authors took the last request before the human verdict in each of three successful runs and reconstructed its size before and after selection. Including encoded images, those requests shrank from 128.55–138.27 MB to 2.96–3.25 MB before HTTP compression. Each request serves as its own control. [Appendix C.3](https://arxiv.org/pdf/2612.39037v1#page=15)

### Does selection beat a recent window?

On 16 simulated LIBERO-PRO configurations with policy orchestration, seed 0 and a shared planner interface, Full History solved 10, self-summarization 12, a sliding window 13 and SKIM-Zero 14. The window and summarizer each used an estimated 64k input budget. The window kept the newest complete interactions. The planner summarized older groups in up to 512 tokens, with that extra call charged to the episode. SKIM used score coverage. Its advantage over the window amounts to one completion under different budget rules. [Fig. 5](https://arxiv.org/pdf/2612.39037v1#page=6) · [Table IX](https://arxiv.org/pdf/2612.39037v1#page=15)

The larger simulation comparison pairs identical seeds and uses the task verdict to score success. Each arrow runs from Full History to SKIM-Zero. The two counts on the right show how many pairs qualified for each cost metric. [Table I](https://arxiv.org/pdf/2612.39037v1#page=4) · [Tables VI–VII](https://arxiv.org/pdf/2612.39037v1#page=14)

| Simulation and agent | Successes | Change, points | Token / time pairs |
| --- | ---: | ---: | ---: |
| LIBERO-10 · Harness-VLA delegates skills | 37/60 → 44/60 | +11.67 | 29 / 31 |
| LIBERO-10 · GPT as Policy commands motion | 48/60 → 48/60 | 0 | 43 / 44 |
| LIBERO-10 · PyRUA writes Python | 31/60 → 39/60 | +13.33 | 26 / 28 |
| LIBERO-PRO Spatial · Harness-VLA | 56/60 → 51/60 | −8.33 | 50 / 50 |
| RoboCasa365 Composite-seen · PyRUA | 30/80 → 28/80 | −2.50 | 15 / 15 |

The first three rows give the reported 8.3-point average gain on LIBERO-10. Mean input fell 53.0% and time fell 24.4%. On Composite-seen, PyRUA took 49.91% less time on paired successes while losing two completions overall.

### Which part benefits from learning or caching?

After 80 actor updates on LIBERO-10 Task 2, mean coverage reached 0.159 for images, 0.296 for plans and 0.253 for feedback. The frozen selector and fixed 0.20 each solved 3/3 training-task trials. Across nine unseen tasks with three seeds each, fixed 0.01, learned thresholds and fixed 0.20 solved 15, 17 and 18 of 27. Adapt was fastest at 241.91 seconds on the 13 starts all three solved. [Table II](https://arxiv.org/pdf/2612.39037v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.39037v1#page=13)

In a separate 15-configuration LIBERO-PRO ablation, costs were compared on 13 starts. SKIM-Zero saved 60.8% of input tokens compared with keeping every image. Moving fixed instructions behind changing history also increased model calls. The 40.5% time saving from putting them first includes this change in behavior. Both layouts allowed caching. Repeating each of three fixed inputs with GPT-6 Astra and no tool execution saved 20.3–47.5% in request time. [Fig. 8](https://arxiv.org/pdf/2612.39037v1#page=7) · [Appendix C.5](https://arxiv.org/pdf/2612.39037v1#page=15) · [Table XVI](https://arxiv.org/pdf/2612.39037v1#page=16)

## Further Analysis

I would keep the original record of a release available for later inspection, even when the current decision needs only the next object.

**Limitation (authors).** The experiments keep the goal fixed throughout each tabletop task. [§V](https://arxiv.org/pdf/2612.39037v1#page=7)

**Proposed check.** Change the destination after the first placement and compare rescoring the full archive against keeping only previously selected records. Count correct first moves after the change, repeated placements and final successes.

### Related Papers

- [How Reasoning on Call uses stalled progress to decide when to ask an agent for help](/paper/p/2611.26341/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 물체를 제대로 놓았는지 확인하려는 순간에 그리퍼가 시야를 가릴 수 있다. 매번 과거 영상을 전부 다시 보여 주면 판단에 드는 비용이 계속 늘어난다.
- **기여.** Selective Key Information Management(SKIM)는 현재 관측을 그대로 두고 과거 기록을 골라 가중치를 고정한 에이전트에 전달한다.
- **Novelty.** 채널마다 기록에 점수를 매기고 전체 점수의 몇 퍼센트까지 남길지 따로 정한다. SKIM-Zero는 목표값을 고정하고 SKIM-Adapt는 언제 바꿀지 학습한다. 두 방법 모두 고정된 지시문을 앞에 두어 이전 계산을 재사용한다.
- **검증.** 실물 여섯 조건의 평균 성공률은 Full History 58.3%에서 SKIM-Zero 71.7%로 올랐다. 양쪽이 모두 성공한 쌍에서 과제별 절감률을 평균하면 입력 토큰은 73.0%, 경과 시간은 55.0% 줄었다.
- **한계.** 실물에서는 과제마다 초기 배치를 고정했다. 시뮬레이션의 미학습 과제에서는 고정 임계값 중 하나가 학습한 선택기보다 더 많이 성공했다.

{% assign selection = page.figures[0] %}{% include paper-figure.html figure=selection lang="ko" %}

## 작동 원리

### 파란 그릇을 집어도 되는 이유

탁자를 정리하는 로봇이 방금 초록 그릇을 옮겼다. 파란 그릇은 잘 보이지만 트레이 한쪽은 가려져 있다. 앞서 세운 계획에는 초록 그릇 위에 팔을 맞추라고 적혀 있다. 이 지시를 보면 팔이 어디로 가려 했는지 알 수 있다. 그릇을 트레이에 잘 놓았다는 판단에는 어떤 기록이 필요할까?

아래 실물 사례에서 SKIM은 팔을 맞추라는 지시와 남은 물건을 확인하라는 메모를 뺀다. 과거 영상과 그릇이 트레이 안에 놓였다는 기록, 그리퍼를 열고 뒤로 뺀 두 동작은 남긴다. 트레이에 그릇을 놓았다는 근거를 확인한 에이전트는 다음에 집을 대상으로 파란 그릇을 고른다. 그림은 이 결정에서 끝난다. 실제로 파란 그릇을 집는 데 성공했는지는 알 수 없다. [Fig. 4b](https://arxiv.org/pdf/2612.39037v1#page=5)

{% assign occlusion = page.figures[1] %}{% include paper-figure.html figure=occlusion lang="ko" %}

위쪽 시뮬레이션 사례에서는 들어 올리기와 뒤로 빼기가 남았다. 버터가 바구니 안에 안정적으로 놓였다는 기록도 있다. 이제 바구니 안이 가려져도 크림치즈를 넣는 단계로 넘어갈 수 있다. 저자들은 작업 목표가 고정돼 있고 이미 한 동작의 결과는 대부분 현재 장면에서 볼 수 있다고 가정한다. 과거 기록은 이렇게 지금 보이지 않는 부분을 보충한다. [§I](https://arxiv.org/pdf/2612.39037v1#page=2)

### 한 번 판단할 때 얼마나 남길까?

SKIM은 모델에 요청을 보낼 때마다 과거 기록을 네 목록으로 나눠 각각 점수를 매긴다. 현재 관측은 점수를 매기지 않고 그대로 전달한다. 같은 시점의 영상과 행동 결과가 꼭 함께 뽑히지는 않는다. 단순히 팔을 움직여도 화면은 크게 달라질 수 있고, 파지에 실패하면 앞뒤 화면이 거의 같아 보일 수도 있다. [§III-A](https://arxiv.org/pdf/2612.39037v1#page=3)

| 기록 | 점수 | 어떤 경우에 점수가 오르나 |
| --- | --- | --- |
| 영상 | (R + V) / 2 | 영상과 연결된 명령이 목표와 관련 있거나 같은 카메라의 과거 영상과 다르다. |
| 계획 | (R + E + R × V) / 3 | 목표와 관련 있거나 성공·실패·오류에 관한 피드백을 직접 언급한다. 새로운 내용에는 관련도만큼 가중치를 준다. |
| 행동 결과 | (Δ + E) / 2 | 명령이나 로봇 상태가 달라지거나 실행 실패, 종료, 그리퍼의 물체 보유 상태 변화가 발생한다. |
| 경험 메모리 | R | 최근의 작업 단계와 다음 행동에 부합한다. 이 설명이 없으면 최신 계획, 그마저 없으면 목표와 비교한다. |

관련도 R은 텍스트를 MiniLM으로 384차원 벡터로 바꿔 정규화한 뒤 cosine similarity를 [0, 1] 범위로 제한한 값이다. 영상의 새로움 V를 구할 때는 9 × 8로 줄인 흑백 영상에서 좌우로 이웃한 픽셀의 밝기를 비교해 64비트를 만든다. 같은 카메라의 과거 프레임마다 다른 비트의 비율을 구하고 그중 최솟값을 쓴다. 계획의 V는 1에서 이전 계획과의 최대 유사도를 뺀 값이다. 비교 대상이 없는 첫 기록의 V는 0이다. Δ는 비교 가능한 명령과 상태의 변화량을 평균한 값이고 E는 사건이 있으면 1, 없으면 0이다. [식 1](https://arxiv.org/pdf/2612.39037v1#page=4) · [부록 A](https://arxiv.org/pdf/2612.39037v1#page=12)

**Coverage는 선택한 기록이 전체 점수에서 차지하는 비율이다.** Fig. 3의 영상 네 장은 점수 합이 2.3이다. 설명을 위해 목표 비율을 0.70으로 두면 1.61점이 필요하다. 가장 높은 2번 영상이 0.9점이고 다음인 4번 영상이 0.8점이다. 두 장만으로 1.7점에 도달해 선택을 멈춘다. 동점이면 최신 기록이 먼저다. 목표가 0이면 하나도 고르지 않고 1이면 전부 남긴다. 목표가 그 사이인데 점수 합이 0이면 영상·계획·행동 결과는 해당 채널을 통째로 남긴다. [식 2](https://arxiv.org/pdf/2612.39037v1#page=4) · [예외 처리](https://arxiv.org/pdf/2612.39037v1#page=12)

주요 비교 실험에서 SKIM-Zero는 이 세 채널의 목표를 시뮬레이션에서 0.10, 실물에서 0.01로 둔다. 이전 실행에서 만든 경험 메모리를 쓸 때는 평가 전에 내용을 고정하고 전부 보여 준다. 이번에 빠진 기록도 외부 이력에는 남아 다음에 다시 뽑힐 수 있다. [실험 설정](https://arxiv.org/pdf/2612.39037v1#page=5) · [경험 메모리](https://arxiv.org/pdf/2612.39037v1#page=13)

[PEAR-Go가 그리퍼 폭이 크게 달라진 마지막 시점 이후를 남기는 방식](/paper/p/2612.29072/)과 [DrillMem이 소스를 두 번 부었는지 동영상에서 찾는 방식](/paper/p/2612.06747/)도 함께 볼 만하다.

### 선택한 기록이 다음 동작으로 이어지는 과정

입력 맨 앞에 지시문, 도구 정의, 목표를 두고 그 뒤에 경험 메모리를 붙인다. 앞부분이 그대로여야 모델이 이전 요청에서 계산한 attention의 key와 value를 KV cache에서 다시 쓸 수 있다. 선택한 기록은 시간순으로 되돌리고 도구 호출과 반환값은 같은 ID로 묶는다. 반복되는 인자는 지운다. 영상만 남는 경우에도 카메라와 실행 시점의 ID를 붙인다. 현재 관측과 직전 실패 피드백은 맨 뒤에 놓는다. [§III-B](https://arxiv.org/pdf/2612.39037v1#page=4) · [부록 A.2](https://arxiv.org/pdf/2612.39037v1#page=12)

에이전트는 하위 policy를 호출하거나 동작을 직접 지시하거나 코드를 쓸 수 있다. 실행이 끝나면 방금 사용한 관측과 돌아온 피드백을 이력에 넣는다. 새로 들어온 관측은 다음 판단에 그대로 쓴다. 그래서 파지 실패는 직후에 바로 전달되고 이후에도 중요한 사건으로 점수를 받을 수 있다. 어떻게 복구할지는 에이전트가 정한다. [Fig. 3](https://arxiv.org/pdf/2612.39037v1#page=3)

**SKIM-Adapt는 세 채널의 목표 비율을 학습한다.** 요청을 보내기 전 작은 신경망이 기록 수, 직전 임계값과 실제 coverage, 점수 통계, 작업 단계와 복구 단서를 읽는다. 성공하면 기본 보상 1에 토큰과 시간의 절감률을 각각 0.4배 해 더한다. 각 절감률은 과제별 기준 비용과 비교하고 [−1, 1]로 제한한다. 중간 단계와 실패의 보상은 0이다. 과거 실행 기록으로 두 critic을 먼저 학습한 뒤 Soft Actor-Critic으로 선택기를 학습하면서 새 실행 기록도 replay buffer에 넣는다. 로봇을 조작하는 에이전트의 가중치는 그대로 둔다. [식 3](https://arxiv.org/pdf/2612.39037v1#page=5) · [부록 B](https://arxiv.org/pdf/2612.39037v1#page=13)

## 검증 결과

### 10번씩 실행했는데 시간은 왜 최대 세 쌍만 비교할까?

저자들이 설계한 탁상 과제에서는 실물 플랫폼 세 종류 모두 주 카메라 한 대와 손목 카메라 두 대의 영상을 쓴다. Dual-Franka는 팔 두 개에 Robotiq 그리퍼와 RealSense D435 카메라를 갖췄다. 매번 물체 배치와 로봇 자세를 처음 상태로 되돌린다. 한 episode의 상한은 7,200초와 모델 요청 200회다. 에이전트가 완료 여부를 보고하면 사람이 미리 정한 기준에 따라 최종 판정한다. [부록 C.3](https://arxiv.org/pdf/2612.39037v1#page=15) · [Table XI](https://arxiv.org/pdf/2612.39037v1#page=16)

| 실물 조건 | 과제 | Full History | SKIM-Zero |
| --- | --- | ---: | ---: |
| Dual-Franka, policy 호출 | Clear Workspace, VLA 미세조정 때 없던 물체를 접시로 옮기기 | 7/10 | 8/10 |
| 같은 구성, 어려운 조건 | 이어서 VLA가 나머지 정리를 마치도록 돕기 | 3/10 | 3/10 |
| Dual-Franka, 직접 제어 | Arrange Objects, 물체 6개를 상자에 담기 | 8/10 | 10/10 |
| 같은 구성, 어려운 조건 | 상자에 물체 12개 담기 | 3/10 | 7/10 |
| AGIBOT G2, 직접 제어 | 펜과 휴지 정리, 노트북 닫기, 펜꽂이 세우기 | 4/10 | 5/10 |
| YAM, 직접 제어 | 라벨 유무에 따라 병 두 개를 각각 가방에 넣기 | 3/3 | 3/3 |

여섯 행의 성공률에 같은 가중치를 두면 논문의 58.3%와 71.7%가 나온다. 필자가 전체 시도 횟수를 분모로 다시 계산하면 28/53과 36/53이다. 이때는 세 번 모두 성공한 병 분류 과제의 비중이 작아진다. [Fig. 6](https://arxiv.org/pdf/2612.39037v1#page=6)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="ko" %}

물체 12개를 담을 때 성공률은 40%p 올랐다. Full History가 세 번만 성공했으므로 시간 비교에 들어갈 수 있는 쌍은 최대 세 쌍이다. 일찍 실패한 실행이 빠르다고 평가받지 않도록 두 방법이 모두 성공한 경우에만 시간을 비교한다. 토큰 비교에는 양쪽 모두 모든 요청의 사용량 기록이 있어야 한다. 캐시된 입력까지 합산하고 출력은 뺀다. 이 과제에서 각 조건을 만족한 정확한 쌍의 수는 공개하지 않았다. 평균 시간은 3,101.33초에서 1,370.43초로 55.8%, 평균 입력은 1,854만 토큰에서 433만 토큰으로 76.6% 줄었다. [Table IV](https://arxiv.org/pdf/2612.39037v1#page=14) · [§IV-C](https://arxiv.org/pdf/2612.39037v1#page=6)

**97.7%는 바이트 단위로 잰 절감률이다.** 저자들은 따로 세 번의 성공 사례에서 사람이 성공 판정을 내리기 직전 마지막 요청을 하나씩 골랐다. 각 요청에서 기록을 고르기 전과 후의 크기를 복원했다. 인코딩된 영상을 포함해 HTTP 압축 전에 128.55–138.27 MB였던 요청이 2.96–3.25 MB로 줄었다. 각 요청을 그대로 두고 그 안에서 선택 전후를 비교한 수치다. [부록 C.3](https://arxiv.org/pdf/2612.39037v1#page=15)

### 최근 기록부터 남기면 얼마나 차이 날까?

LIBERO-PRO 시뮬레이션에서 하위 policy를 호출하는 구성으로 16개 조건을 비교했다. Seed는 0으로 고정하고 planner 인터페이스를 맞췄다. Full History가 10개, 자체 요약이 12개, sliding window가 13개, SKIM-Zero가 14개를 풀었다. 자체 요약과 sliding window에는 추정 입력 한도 64k를 적용했다. Sliding window는 최신 상호작용 묶음부터 통째로 남긴다. 자체 요약은 같은 planner가 오래된 묶음을 최대 512토큰으로 요약하며 추가 호출 비용도 집계한다. SKIM은 점수 비율로 고른다. 이렇게 서로 다른 한도를 적용했을 때 SKIM과 sliding window의 차이는 한 건이었다. [Fig. 5](https://arxiv.org/pdf/2612.39037v1#page=6) · [Table IX](https://arxiv.org/pdf/2612.39037v1#page=15)

더 큰 시뮬레이션 실험에서는 같은 seed의 실행끼리 짝지었고 환경의 과제 판정으로 성공 여부를 정했다. 화살표는 Full History에서 SKIM-Zero로 바꾼 결과다. 오른쪽 두 숫자는 각 비용 지표를 계산할 수 있었던 쌍의 수다. [Table I](https://arxiv.org/pdf/2612.39037v1#page=4) · [Tables VI–VII](https://arxiv.org/pdf/2612.39037v1#page=14)

| 시뮬레이션과 에이전트 | 성공 횟수 | 변화(%p) | 토큰 / 시간 비교 쌍 |
| --- | ---: | ---: | ---: |
| LIBERO-10 · Harness-VLA가 하위 policy 호출 | 37/60 → 44/60 | +11.67 | 29 / 31 |
| LIBERO-10 · GPT as Policy가 동작 지시 | 48/60 → 48/60 | 0 | 43 / 44 |
| LIBERO-10 · PyRUA가 Python 작성 | 31/60 → 39/60 | +13.33 | 26 / 28 |
| LIBERO-PRO Spatial · Harness-VLA | 56/60 → 51/60 | −8.33 | 50 / 50 |
| RoboCasa365 Composite-seen · PyRUA | 30/80 → 28/80 | −2.50 | 15 / 15 |

첫 세 행의 변화량을 평균하면 논문에서 보고한 LIBERO-10 성공률 상승 폭 8.3%p가 나온다. 입력 토큰은 평균 53.0%, 시간은 24.4% 줄었다. Composite-seen에서 PyRUA는 양쪽이 성공한 쌍의 시간이 49.91% 줄었지만 전체 성공 횟수도 두 건 줄었다.

### 학습과 캐시가 각각 바꾼 것

LIBERO-10 Task 2에서 actor를 80회 업데이트하자 평균 목표 비율은 영상 0.159, 계획 0.296, 행동 결과 0.253이 됐다. 학습을 마친 선택기와 0.20으로 고정한 방법 모두 학습 과제에서 3회 전부 성공했다. 처음 보는 아홉 과제에 seed를 세 개씩 썼더니 27회 중 고정값 0.01은 15회, 학습한 선택기는 17회, 고정값 0.20은 18회 성공했다. 세 방법이 모두 성공한 13개 초기 조건에서는 SKIM-Adapt가 241.91초로 가장 빨랐다. [Table II](https://arxiv.org/pdf/2612.39037v1#page=7) · [부록 C.1](https://arxiv.org/pdf/2612.39037v1#page=13)

별도로 LIBERO-PRO 15개 조건에서 구성 요소를 하나씩 바꿔 보고 13개 초기 조건에서 비용을 비교했다. 영상 채널에만 모든 기록을 남겼을 때보다 SKIM-Zero에서 입력 토큰이 60.8% 줄었다. 고정 지시문을 매번 바뀌는 이력 뒤로 옮기면 모델 호출 횟수도 늘었다. 지시문을 앞에 둘 때의 시간 절감률 40.5%에는 이런 호출 횟수 차이도 반영됐다. 양쪽 모두 캐시는 켜 뒀다. 따로 GPT-6 Astra에 입력 세 개를 각각 그대로 반복해서 보내고 도구를 실행하지 않은 실험에서는 요청 시간이 20.3–47.5% 줄었다. [Fig. 8](https://arxiv.org/pdf/2612.39037v1#page=7) · [부록 C.5](https://arxiv.org/pdf/2612.39037v1#page=15) · [Table XVI](https://arxiv.org/pdf/2612.39037v1#page=16)

## 추가 분석

필자라면 지금 당장은 다음 물체만 확인하면 되더라도 그리퍼가 앞선 물체를 놓은 순간의 원본 기록을 나중에 다시 조회할 수 있게 남겨 두겠다.

**한계(저자).** 실험한 탁상 조작 과제에서는 실행 도중 목표가 바뀌지 않았다. [§V](https://arxiv.org/pdf/2612.39037v1#page=7)

**확인 제안.** 첫 물체를 놓은 뒤 목적지를 바꾸고 전체 이력에 다시 점수를 매기는 조건과 직전에 선택한 기록만 남기는 조건을 비교해 보자. 목표 변경 직후 올바른 첫 동작을 고른 횟수, 이미 끝낸 배치를 반복한 횟수와 최종 성공 횟수를 세면 된다.

### 관련 논문

- [Reasoning on Call이 진행 정체를 감지해 에이전트에게 도움을 요청할 시점을 정하는 방식](/paper/p/2611.26341/)
