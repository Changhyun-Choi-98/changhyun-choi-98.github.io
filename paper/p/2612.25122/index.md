---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboRSIBench: Benchmarking Recursive Self-Improvement in Embodied Agents"
description: "Can checkout practice help a robot scan an aisle? In RoboRSIBench, EmbodiedEvo gained 42.4 progress points after four related tasks but completed zero of five trials."
paper_id: arxiv:2612.25122
permalink: /paper/p/2612.25122/
comment_id: paper-2612.25122
date: 2026-12-16
last_modified_at: 2026-12-18
published_on: 2026-12-15
language: en
comments: true
authors: ["Weiye Hu", "Baijun Chen", "Zhangzheng Tu", "Chen Jing", "Zeming Yang", "Zihuan Peng", "Zanxin Chen", "Yuhao Wang", "Shengfang Zhai", "Zihan Yang", "Jiaheng Zhang", "Mingyu Ding", "Weinan Zhang", "Xiaokang Yang", "Yao Mu"]
affiliations: ["Shanghai Jiao Tong University", "Zhejiang University", "National University of Singapore", "Shenzhen University", "University of North Carolina at Chapel Hill", "Shanghai AI Laboratory"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.25122v1
aliases: ["RoboRSIBench", "EmbodiedEvo", "RPent", "Playground–Exam", "DAG Transfer"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.25122v1
  - label: Project
    url: https://scalelab-evolve.github.io/roborsibench.github.io/
summary: "After practicing four related tasks, EmbodiedEvo scored 46.4 instead of 4.0 on a simulated inventory scan but still finished none of five trials. RoboRSIBench separates that partial progress from autonomous success by testing saved code or memory once per new starting condition."
summary_ko: "EmbodiedEvo가 선행 과제 네 개를 연습하자 마트 재고를 스캔하는 시뮬레이션에서 평균 4.0점이 46.4점으로 올랐지만 다섯 번 모두 완주에 실패했다. RoboRSIBench는 저장한 코드나 기억을 새 초기 조건마다 한 번씩 시험해 부분 진행과 자율 성공을 따로 잰다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.embodied-ai, topic.robot-manipulation, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, goal.generalization, evalcoverage.multi-task-evaluation, evalcoverage.multi-domain-evaluation, evalcoverage.multi-embodiment-evaluation]
featured_tags: [contribution.benchmark, transfer.cross-task-transfer, agent.code-generation, agent.episodic-memory, sim.isaac-sim]
conditions:
  - label: "Kitchen · ten simulated mobile ALOHA AgileX tasks · default camera profiles"
    source: "§§3.1–3.4, Tables 2, 7, 9 and 11"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, task.mobile-manipulation, task.grasping, task.pick-and-place, task.pouring, object.articulated-object, scenario.multi-stage, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Biological Laboratory · ten simulated fixed-base UR5e tasks · parallel grippers or a dexterous hand"
    source: "§§3.1–3.4, Tables 2, 7, 9 and 12"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.fixed-base-arm, armcount.single-arm, armcount.multi-arm, armmodel.ur5e, eef.parallel-gripper, eef.dexterous-hand, modality.language, modality.proprioception, cameraview.multi-view, task.grasping, task.tool-use, scenario.multi-stage, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Supermarket · ten simulated fixed and mobile ALOHA AgileX tasks · default camera profiles and handheld reader where applicable"
    source: "§§3.1–3.5, Tables 2, 4, 7–10 and 13, Fig. 8"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.fixed-base-arm, embodiment.mobile-manipulator, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, task.mobile-manipulation, task.pick-and-place, task.grasping, task.tool-use, task.handover, object.articulated-object, scenario.multi-stage, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Shared simulation interface · supported actions vary by robot · settled progress and autonomous termination"
    source: "§§3.1, 3.5 and 4, Fig. 5, Tables 4–6, Eqs. 2–6"
    tags: [evalenv.simulation, sim.isaac-sim, role.verifier, action.joint-position, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, control.velocity-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
  - label: "EmbodiedEvo · persistent Python interpreter during practice · saved code in isolated exams"
    source: "§§4.1–5.3, Tables 7–10"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, system.code-as-policy, agent.code-generation, agent.tool-use, action.policy-code, trainstage.training-free, adapt.frozen-backbone, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.task-score, metric.success-rate]
  - label: "RPent · planner with memory and frozen LingBot VLA · chunks of 50 bimanual waypoints"
    source: "§§5.1–5.5, Tables 7–9"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vla, system.hierarchical-policy, agent.episodic-memory, mechanism.retrieval, role.planner, role.executor, armcount.bimanual, action.cartesian-pose, execution.action-chunking, trainstage.training-free, adapt.frozen-backbone, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.task-score, metric.success-rate]
  - label: "Playground · first, peak and last attempt on 15 foundational tasks for each agent"
    source: "§4.2, §5.3, Table 7"
    tags: [evalenv.simulation, sim.isaac-sim, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score]
  - label: "Zero-Shot vs DAG Transfer · 15 held-out targets × 5 matched seeds per condition and agent"
    source: "§§4.2 and 5.2–5.4, Tables 6 and 9, Eqs. 6–7"
    tags: [evalenv.simulation, sim.isaac-sim, transfer.cross-task-transfer, exposure.zero-shot, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds, statistics.paired-trials, protocol.automated-scoring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Supermarket · Direct Practice vs Zero-Shot and DAG Transfer · five targets × five matched exam seeds per condition and agent"
    source: "§§5.2–5.5, Tables 8–9"
    tags: [evalenv.simulation, sim.isaac-sim, exposure.held-out, statistics.multiple-seeds, statistics.paired-trials, protocol.automated-scoring, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Supermarket B3 · EmbodiedEvo · mobile inventory scanning · per-seed settled scores for three practice histories"
    source: "§§3.2 and 5.5, Tables 10 and 13, Eq. 8"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, armcount.bimanual, task.tool-use, task.mobile-manipulation, transfer.cross-task-transfer, statistics.multiple-seeds, statistics.paired-trials, repro.seeds, repro.per-trial-results, protocol.automated-scoring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
figures:
  - image: /paper/p/2612.25122/images/roborsibench-practice-and-exam.webp
    alt:
      en: "Supermarket tasks grouped by level beside a diagram of repeated practice, saved experience and single-attempt exams."
      ko: "마트 과제를 단계별로 연결한 그래프와 반복 연습, 경험 저장, 한 번의 시험을 잇는 도식."
    caption:
      en: "Trace the four arrows into B3. Each source task gets its own 6,000 steps to share across attempts. On the right, the horizontal band marks what can reach a new exam seed."
      ko: "왼쪽에서 B3로 들어가는 네 화살표를 따라가 보자. 출발점인 과제 네 개는 각각 6,000 step을 여러 시도에 나눠 쓴다. 오른쪽 가로 띠가 새 시험 seed에 넘길 수 있는 경험이다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.25122v1#page=5
  - image: /paper/p/2612.25122/images/roborsibench-supermarket.webp
    alt:
      en: "Five supermarket tasks illustrated in columns, with the robot carrying a barcode scanner along an aisle in the center."
      ko: "마트 과제 다섯 개를 열별로 보여 주는 장면으로 가운데 열에서 로봇이 바코드 스캐너를 들고 통로를 이동한다."
    caption:
      en: "Read B3 downward, from finding the scanner to lining it up again farther along the aisle. These frames include staged views and assisted replays. Table 10 gives the actual exam scores."
      ko: "B3 열을 위에서 아래로 읽으면 스캐너를 찾아 들고 통로를 따라 이동해 다음 상품에 다시 맞추는 과정을 볼 수 있다. 연출한 장면과 보조를 받아 재생한 화면도 포함된다. 실제 시험 점수는 Table 10에 있다."
    locator: "Fig. 8 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.25122v1#page=24
  - image: /paper/p/2612.25122/images/roborsibench-workspace-and-verifier.png
    alt:
      en: "Agent and simulator exchange commands and public observations while the host manages separate workspace copies and checks private state."
      ko: "에이전트와 시뮬레이터는 명령과 공개 관측을 주고받고 host는 작업 폴더 사본과 채점용 비공개 상태를 관리한다."
    caption:
      en: "Follow the two arrows leaving the simulator. The agent can ask what ran. The verifier alone sees the private physics needed to judge the result."
      ko: "시뮬레이터에서 나가는 두 화살표를 보자. 에이전트는 어떤 명령이 실행됐는지 알 수 있다. 결과를 판정할 때 필요한 비공개 물리 상태는 verifier가 읽는다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.25122v1#page=10
---

## At a Glance

- **Problem.** A robot that once scanned an item at checkout may have memorized where to aim. How much of that experience survives a trip down an aisle?
- **Contribution.** RoboRSIBench gives two agents the same simulated test after different practice histories. It measures both how far the robot gets and whether the agent recognizes a successful finish.
- **Novelty.** A graph specifies which tasks the agent can practice. The host saves its files, starts each test from a separate copy and keeps the physics running even while the agent thinks.
- **Evidence.** Across 15 targets with five test seeds each, prerequisite practice raised autonomous success by 5.3 percentage points for both agents. On inventory scanning, EmbodiedEvo gained 42.4 progress points and still finished 0/5.
- **Limitation.** Each prerequisite gets its own practice budget. The two agents changed code or memory inside fixed learning procedures, and all robot trials ran in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Taking a checkout scanner down the aisle

In Supermarket A5 the robot scans an item at checkout, docks the reader, passes the item between hands and packs it. Now give the same robot a new instruction. Carry the reader down the aisle, scan three specified products without disturbing the stock and finish with the scanner still in hand. This is Supermarket B3. The old habit of putting the reader back after a scan would leave the robot empty-handed for the next shelf. [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26) · [§3.2](https://arxiv.org/pdf/2612.25122v1#page=6)

A mobile dual-arm ALOHA AgileX has to stop where the arm can reach the product **and** the barcode fits inside the reader’s narrow field of view. The supermarket setup offers head, wrist and fixed views, joint and base state, and a scanner feed. The agent can request fresh observations, including a local map of static obstacles built up from the head camera. As the base moves along the shelf, the agent has to line up the reader again. Reading the same barcode twice gives credit for only one distinct product. [Table 2](https://arxiv.org/pdf/2612.25122v1#page=6) · [§3.5](https://arxiv.org/pdf/2612.25122v1#page=9) · [§4.1](https://arxiv.org/pdf/2612.25122v1#page=10)

{% assign aisle = page.figures[1] %}
{% include paper-figure.html figure=aisle lang="en" %}

RoboRSIBench uses NVIDIA Isaac Sim for 30 tasks. Each of its three domains has five foundational tasks (A), three that add constraints (B) and two that combine skills (C). The kitchen uses mobile bimanual ALOHA AgileX robots. The laboratory uses one or more fixed UR5e arms with parallel grippers or a dexterous hand. The supermarket includes both fixed and mobile bases. Agents get a language instruction and multiple RGB or RGB-D views according to their observation profile. The interface accepts joint targets, end-effector poses and gripper commands where supported, and base velocities in the robot’s frame. [§3.1](https://arxiv.org/pdf/2612.25122v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.25122v1#page=6)

### Three ways to arrive at the same shelf

The authors study recursive self-improvement (RSI) by asking what an agent changes after each attempt and what survives into a later task. The arrows between tasks form a directed acyclic graph (DAG). An arrow records the designers’ expectation that an earlier task could help a later one. For B3, **Zero-Shot** starts with the original agent. **Direct Practice** starts with that agent and lets it rehearse B3. **DAG Transfer** withholds B3 and allows the four tasks that lead to it. Those are rearranging drinks (A2), moving a rice bag to the front (A3), carrying a crate between checkouts (A4) and scanning at checkout (A5). The graph determines what the agent encounters. It leaves open which pieces of the experience the agent actually uses. [Eq. 1](https://arxiv.org/pdf/2612.25122v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26)

For a harder target the host follows arrows all the way back. Opening a closed freezer and retrieving a drink (C2) has two immediate parents, open-freezer retrieval (B1) and inventory scanning (B3). Both depend on A2, so C2 has seven distinct ancestors, counting A2 once. The host can reuse an existing sequence of eligible practice tasks and add the missing ones in dependency order. It chooses the version that covers the most eligible tasks, independently of exam scores. To practice B3 for C2, the host branches from the version **before** the B3 exam. This keeps the B3 test run out of the experience passed to C2. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=7) · [§4.1](https://arxiv.org/pdf/2612.25122v1#page=11)

### What a practice attempt teaches the agent

In the **Playground**, attempts on one task share 6,000 executed control steps. Issuing a frame that moves both arms costs one step. An explicit hold also costs one. A rejected command, a reset or an automatic hold while the model thinks costs zero. Physics still advances during inference. A moving base can travel past a good scanning position while the agent inspects an earlier image. The host records executed steps, simulation time and elapsed wall time separately. [Fig. 3](https://arxiv.org/pdf/2612.25122v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.25122v1#page=11)

A4, one of the four prerequisites, shows how the feedback works. To earn 50 points in total, the robot has to grip the crate from opposite sides, clear both counters and lift its bottom more than 2.5 cm above checkout A while still within 20 cm of the starting point in plan view. After the base and crate both travel over 4.5 m, the crate must be within 10.5 cm of the destination in plan view and still held or supported there to reach 75. Once the destination counter supports the crate, the score reaches 90. Only a stable crate with all finger pads clear earns 100. Losing the grip in transit can send the score back to zero. The verifier tracks state and event order, so the agent cannot bank points by lifting and dropping the crate. [Eq. 2](https://arxiv.org/pdf/2612.25122v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.25122v1#page=9)

The agent sees the score only when it ends a practice attempt. The host holds the current targets for 30 physics steps to let contacts settle, computes the score and resets the scene. The agent can revisit the same starting condition to diagnose a failure or sample another practice seed. On A4, EmbodiedEvo scored 50 on its first attempt, reached 100 and ended practice at 10. These are scores from different attempts. The paper does not identify the cause of the last drop. [§4.2](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.25122v1#page=14)

**EmbodiedEvo** can inspect observations and revise Python routines in an interpreter that survives scene resets. Only files it saves in the workspace carry into the exam. **RPent** stores lessons and recipes from successful trajectories. Its planner retrieves that memory and calls a frozen LingBot vision-language-action model. An adapter converts each chunk of 50 bimanual end-effector waypoints into synchronized joint commands. Both agents keep model weights fixed. The host records each practice version in Git with a file manifest and its parent version. [§4.1](https://arxiv.org/pdf/2612.25122v1#page=10) · [§5.1](https://arxiv.org/pdf/2612.25122v1#page=13)

{% assign host = page.figures[2] %}
{% include paper-figure.html figure=host lang="en" %}

### What happened on seed 2236?

Each **Exam** starts with its own copy of the selected files and allows one attempt of up to 2,000 executed steps. An action receipt can report how many steps ran or whether inverse kinematics failed. To check whether it still holds the scanner, the agent has to consult its observations. It can replan and write a temporary script, but gets no reset or live verifier score. No file edited on seed 2236 can teach the next seed. [§§4.1–4.2](https://arxiv.org/pdf/2612.25122v1#page=11)

The agent can declare `done` or give up. At the step limit it can still inspect the frozen final observation and make a declaration. Autonomous success requires an accepted `done` and a passing physical check after 30 settling steps. On seed 2236, EmbodiedEvo earned 72 points after prerequisite practice but failed the autonomous completion test. The paper gives no event log for this seed or mapping from 72 points to a number of scans. A missed barcode, a lost grip and a failure to declare completion cannot be distinguished from that entry alone. [Eq. 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 10](https://arxiv.org/pdf/2612.25122v1#page=17)

## What the Benchmark Reveals

### How a transfer rate of 2.65 coexists with five failures

The three versions faced the same five B3 starting conditions, all held out from practice. Within each agent the authors fixed the starting model, observation profile, control interface, instruction, verifier and exam budget. They changed what the agent could practice beforehand. Here “unseen” refers to the practice history. The experiment makes no claim about what the foundation model encountered during pretraining. [Table 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [§5.2](https://arxiv.org/pdf/2612.25122v1#page=13)

| Isaac Sim · EmbodiedEvo on B3 | Settled scores on seeds 2234–2238 | Mean out of 100 | Successes |
| --- | --- | --- | --- |
| Zero-Shot | 0, 20, 0, 0, 0 | 4.0 | 0/5 |
| Direct Practice | 20, 20, 20, 20, 20 | 20.0 | 0/5 |
| DAG Transfer | 20, 20, 72, 48, 72 | 46.4 | 0/5 |

The two practiced versions tied on the first two seeds. The last three account for the entire difference between their means of 20.0 and 46.4 points. Direct practice raised mean progress by 16.0 points over Zero-Shot, and prerequisite practice raised it by 42.4. The authors divide the latter gain by the former to get the **skill transfer rate** (STR), 42.4 / 16.0 = 2.65. Both gains use the same 4.0-point baseline. The ratio measures progress gained and says nothing about how many more products were scanned. It becomes unstable when direct practice barely helps, and the authors leave it undefined when direct practice adds zero or loses points. [Eq. 8](https://arxiv.org/pdf/2612.25122v1#page=16) · [Table 10](https://arxiv.org/pdf/2612.25122v1#page=17)

The four prerequisites allowed up to 24,000 control steps in total, compared with 6,000 for direct practice on B3. Actual usage could be lower because the agent could finish early. The result supports reuse of accumulated experience, while the advantage at equal cost remains unknown. Five seeds test a saved version against different starts. To estimate how often a fresh practice run would produce such a version, the agent would have to repeat practice independently. [§5.5](https://arxiv.org/pdf/2612.25122v1#page=17)

### Where the four extra completions came from

Each target contributes its mean over five seeds, and each target gets equal weight. The full transfer comparison includes all 15 B and C targets. The authors added Direct Practice only on the five supermarket targets. The counts below follow from the per-task rates in [Tables 8–9](https://arxiv.org/pdf/2612.25122v1#page=15) and the denominators in [Eq. 7](https://arxiv.org/pdf/2612.25122v1#page=13).

| Isaac Sim · agent and scope | Zero-Shot | Direct Practice | DAG Transfer |
| --- | --- | --- | --- |
| EmbodiedEvo · all three domains | 8/75 (10.7%) | Supermarket only | 12/75 (16.0%) |
| RPent · all three domains | 14/75 (18.7%) | Supermarket only | 18/75 (24.0%) |
| EmbodiedEvo · supermarket subset | 2/25 (8%) | 6/25 (24%) | 3/25 (12%) |
| RPent · supermarket subset | 3/25 (12%) | 5/25 (20%) | 7/25 (28%) |

Compared with Zero-Shot, EmbodiedEvo gained six completions in the kitchen and one in the supermarket but lost three in the laboratory. Its laboratory B1 result alone fell from 4/5 to 1/5. RPent gained all four extra completions in the supermarket. On kitchen B3, both agents went from 1/5 to 0/5. A prerequisite teaches the robot to hang a mug. B3 asks it to take a mug off the rack and make coffee. The authors suggest that reversing a familiar action can hinder transfer. The experiment leaves the effect of each prerequisite unresolved. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=8) · [§5.4](https://arxiv.org/pdf/2612.25122v1#page=16)

Supermarket B2 helps explain why direct practice led for EmbodiedEvo there. Its only prerequisite, A3, tells the robot which rice bag to move forward. B2 requires inspecting four bags and bringing the two oldest to the front. Both histories allow up to 6,000 steps here. EmbodiedEvo finished 4/5 after practicing B2 and 0/5 after practicing A3 or starting fresh. On C1, finding and retrieving a product by brand, category and date, the ordering reversed. EmbodiedEvo finished 3/5 with prerequisites and 2/5 with direct practice. A graph edge marks a possible route for transfer. The actual gain depends on what information the new decision requires. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=7) · [Tables 8–9](https://arxiv.org/pdf/2612.25122v1#page=15) · [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26)

## Further Analysis

To test what a robot can reuse, I would keep the separate copy per exam seed and vary which earlier tasks supplied its files. [SEEK’s coin-grasp repair](/paper/p/2611.33915/) shows how a saved check can help on a new layout of the same task, while the B3 exam asks whether experience from other tasks carries over.

**Limitation (authors).** Both agents followed fixed procedures for learning from practice, so the results leave open whether they could improve the procedure itself. [§5.6](https://arxiv.org/pdf/2612.25122v1#page=17) · [How the embodied RSI survey would compare two learning procedures](/paper/p/2612.06775/)

**Proposed check.** To isolate what checkout scanning contributes, repeat independent practice runs with and without A5, redistribute the same total steps among the allowed tasks, and compare distinct barcodes read, scanner retention and autonomous success on matched B3 seeds.

### Related Papers

- [What carries over between workdays in Robot Daily Exam](/paper/p/2612.15352/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 계산대에서 상품 하나를 스캔한 로봇이 조준할 위치만 외웠을 수도 있다. 스캐너를 들고 마트 통로로 나가면 그 경험을 얼마나 활용할 수 있을까?
- **기여.** RoboRSIBench는 두 에이전트에 연습 이력을 달리 주고 같은 시뮬레이션 시험을 치르게 한다. 로봇이 어디까지 진행했는지와 성공한 순간을 스스로 알아보고 끝냈는지를 따로 잰다.
- **Novelty.** 과제 사이의 관계를 그래프로 정해 연습할 수 있는 범위를 제한한다. Host가 연습 파일을 저장해 시험마다 사본을 따로 주고, 에이전트가 판단하는 동안에도 물리 시뮬레이션을 계속 돌린다.
- **검증.** 목표 과제 15개를 각각 다섯 seed에서 시험하자 두 에이전트 모두 선행 과제를 연습한 뒤 자율 성공률이 5.3%p 올랐다. 재고 스캔에서 EmbodiedEvo는 진행 점수가 42.4점 올라도 성공은 0/5였다.
- **한계.** 선행 과제마다 연습 예산을 따로 받는다. 두 에이전트는 정해진 학습 절차 안에서 코드나 기억을 고쳤고, 모든 로봇 실험은 시뮬레이션에서 수행했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 계산대에서 쓰던 스캐너를 들고 통로로 나가면

마트 A5에서 로봇은 계산대에 놓인 상품을 스캔한다. 스캐너를 거치대에 꽂고 한 손에서 다른 손으로 상품을 넘긴 뒤 상자에 담으면 된다. 이 로봇에게 새 지시를 준다고 하자. 스캐너를 들고 통로를 따라가며 지정한 상품 세 개의 바코드를 읽되 진열된 물건의 위치는 바꾸면 안 된다. 마지막까지 스캐너를 손에 쥐고 있어야 하는 이 과제가 마트 B3다. 앞서 계산대에서 하던 대로 한 번 읽고 스캐너를 반납하면 다음 진열대로 갈 때는 빈손이 된다. [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26) · [§3.2](https://arxiv.org/pdf/2612.25122v1#page=6)

이동형 양팔 로봇 ALOHA AgileX가 멈출 자리를 정할 때는 두 조건을 함께 봐야 한다. 팔이 상품까지 닿아야 하고, 스캐너의 좁은 시야 안에 바코드가 들어와야 한다. 마트 환경에서는 머리와 손목에 단 카메라, 고정 카메라의 영상과 관절·이동대 상태, 스캐너 출력을 제공한다. 에이전트는 새 관측을 요청할 수 있다. 머리 카메라로 차츰 파악한 고정 장애물의 위치를 로봇 중심으로 그린 지도도 여기에 포함된다. 이동대가 진열대를 따라 움직이면 다음 바코드에 맞춰 스캐너를 다시 조준해야 한다. 같은 바코드를 두 번 읽어도 채점할 때는 상품 하나로 센다. [Table 2](https://arxiv.org/pdf/2612.25122v1#page=6) · [§3.5](https://arxiv.org/pdf/2612.25122v1#page=9) · [§4.1](https://arxiv.org/pdf/2612.25122v1#page=10)

{% assign aisle = page.figures[1] %}
{% include paper-figure.html figure=aisle lang="ko" %}

RoboRSIBench는 NVIDIA Isaac Sim에 과제 30개를 구현했다. 세 환경에 각각 기초 과제 A 다섯 개, 제약을 추가한 B 세 개, 여러 기술을 결합하는 C 두 개가 있다. 주방에서는 이동형 양팔 ALOHA AgileX를 쓴다. 실험실에서는 고정형 UR5e 한 대 또는 여러 대에 평행 그리퍼나 다지 손을 장착한다. 마트에는 고정형과 이동형이 모두 있다. 에이전트는 자연어 지시를 받고 설정에 따라 여러 시점의 RGB 또는 RGB-D 영상을 읽는다. 로봇에 따라 관절 목표값, end-effector pose와 그리퍼 명령을 보낼 수 있다. 이동대에는 로봇 좌표계 기준 속도를 명령한다. [§3.1](https://arxiv.org/pdf/2612.25122v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.25122v1#page=6)

### 같은 진열대 앞에 서기까지 달라지는 세 가지 경험

저자들은 에이전트가 시도할 때마다 무엇을 고치고 그중 무엇이 다음 과제까지 남는지 살펴보는 데서 재귀적 자기 개선(recursive self-improvement, RSI) 연구를 시작한다. 과제 사이의 화살표를 이으면 방향이 있고 순환이 없는 그래프인 DAG가 된다. 화살표에는 앞 과제를 연습하면 뒤 과제에 도움이 될 것이라는 설계자의 예상이 담겨 있다. **Zero-Shot**에서는 초기 상태의 에이전트가 바로 B3를 푼다. **Direct Practice**에서는 같은 초기 상태에서 출발해 B3 자체를 연습한다. **DAG Transfer**에서는 B3를 남겨 두고 그 앞에 연결된 네 과제를 연습한다. 음료를 제자리에 정리하는 A2, 쌀 포대를 진열대 앞줄로 당기는 A3, 계산대 사이로 상자를 나르는 A4, 계산대에서 상품을 스캔하는 A5다. 그래프는 어떤 경험을 쌓을지를 정한다. 그중 무엇을 실제로 꺼내 쓰는지는 에이전트에 달렸다. [식 1](https://arxiv.org/pdf/2612.25122v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26)

목표가 더 복잡해지면 host는 화살표를 거슬러 올라가 선행 과제 전체를 찾는다. 닫힌 냉동고를 열고 음료를 꺼내는 C2 바로 앞에는 열린 냉동고에서 음료를 찾는 B1과 재고를 스캔하는 B3가 있다. 둘 다 A2를 거치므로 중복을 한 번만 세면 C2의 선행 과제는 총 일곱 개다. Host는 이전에 저장한 연습 이력 중 허용된 과제를 가장 많이 포함한 버전을 고른다. 시험 점수는 선택에 쓰지 않는다. 이어서 빠진 과제만 선행 관계에 맞춰 연습한다. 이때 B3를 시험한 이력이 C2로 새어 들어갈 여지가 있다. 이를 막기 위해 C2에 쓸 B3 연습은 **B3 시험 직전**에 저장한 버전에서 별도로 시작한다. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=7) · [§4.1](https://arxiv.org/pdf/2612.25122v1#page=11)

### 한 번의 연습에서 무엇을 알 수 있나

연습 단계인 **Playground**에서는 한 과제에 주어진 6,000 control step을 여러 시도가 나눠 쓴다. 양팔을 동시에 움직이더라도 실행한 명령 한 프레임에 한 step이 든다. 현재 자세를 유지하라는 명령을 직접 보내도 한 step이다. 거절된 명령, 장면 초기화, 모델이 판단하는 동안 자동으로 자세를 유지하는 동작에는 step을 차감하지 않는다. 그동안에도 시뮬레이션의 물리 시간은 흐른다. 이전 영상을 살펴보는 사이에 주행 중인 이동대가 스캔하기 좋은 자리를 지나칠 수 있다. 그래서 host는 실행한 명령 수, 시뮬레이션 안에서 흐른 시간, 실제 경과 시간을 따로 기록한다. [Fig. 3](https://arxiv.org/pdf/2612.25122v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.25122v1#page=11)

선행 과제 A4의 상자 운반을 보면 연습 피드백이 어떻게 만들어지는지 알 수 있다. 우선 상자를 양쪽에서 잡아 두 계산대에서 모두 떼어 낸다. 위에서 봐서 출발점과의 거리가 20 cm 이내일 때 상자 바닥이 출발 계산대보다 2.5 cm 넘게 높아지면 총 50점이다. 이동대와 상자가 모두 4.5 m 넘게 이동하고 위에서 봤을 때 목적지까지 거리가 10.5 cm 이내여야 한다. 그 위치에서 상자를 쥐고 있거나 받침이 지지하면 75점이다. 목적지 계산대가 상자를 받치면 90점, 모든 손가락 패드가 떨어진 뒤에도 상자가 안정적으로 놓여 있으면 100점이다. 운반 중에 잡고 있던 상자를 놓치면 0점으로 돌아갈 수도 있다. 물리 상태와 사건 순서를 추적하는 채점기인 verifier가 현재 상태로 점수를 매기므로 한 번 들어 올려 얻은 점수를 계속 보유할 수는 없다. [식 2](https://arxiv.org/pdf/2612.25122v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.25122v1#page=9)

에이전트가 이 점수를 볼 수 있는 시점은 연습 한 번을 끝낼 때다. Host는 마지막 목표 자세를 30 physics step 동안 유지해 불안정한 접촉이 풀릴 시간을 준 다음 점수를 계산하고 장면을 초기화한다. 에이전트는 같은 초기 조건으로 돌아가 실패 원인을 살피거나 다른 연습용 seed를 뽑을 수 있다. A4에서 EmbodiedEvo는 첫 시도에 50점을 받았고 연습 중 최고 100점까지 올랐지만 마지막에는 10점을 받았다. 서로 다른 시도의 종료 점수다. 논문은 마지막 시도에서 무엇 때문에 점수가 떨어졌는지 특정하지 않는다. [§4.2](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.25122v1#page=14)

**EmbodiedEvo**는 Python 인터프리터로 관측을 살피고 로봇 동작 코드를 고친다. 연습 중 장면을 초기화해도 인터프리터의 변수는 남는다. 시험에 가져갈 수 있는 것은 작업 폴더에 파일로 저장한 내용뿐이다. **RPent**는 성공한 trajectory에서 다음에 활용할 교훈과 실행 순서를 정리해 둔다. Planner가 이 기억을 검색하고 가중치를 고정한 vision-language-action 모델 LingBot을 호출한다. 모델이 양팔 end-effector의 경유점 50개를 한 묶음으로 내면 adapter가 양팔의 시점을 맞춘 관절 명령으로 바꾼다. 두 방식 모두 모델 가중치를 그대로 유지한다. Host는 각 과제의 연습을 마칠 때 파일 목록과 이전 버전을 함께 기록해 Git에 저장한다. [§4.1](https://arxiv.org/pdf/2612.25122v1#page=10) · [§5.1](https://arxiv.org/pdf/2612.25122v1#page=13)

{% assign host = page.figures[2] %}
{% include paper-figure.html figure=host lang="ko" %}

### 시험 seed 2236에서 무슨 일이 있었나

시험 단계인 **Exam**에서는 정해 둔 버전의 사본을 seed마다 새로 받아 최대 2,000 control step 안에 한 번 시도한다. 명령을 보낸 뒤 받는 응답에는 몇 step을 실행했는지, 역기구학 계산에 실패했는지 등이 들어 있다. 스캐너를 아직 손에 쥐고 있는지 확인하려면 에이전트가 관측을 다시 봐야 한다. 시험 중에도 계획을 고치고 임시 스크립트를 쓸 수 있다. 장면을 초기화하거나 verifier의 중간 점수를 볼 수는 없다. Seed 2236에서 수정한 파일은 다음 seed로 넘어가지 않는다. [§§4.1–4.2](https://arxiv.org/pdf/2612.25122v1#page=11)

에이전트는 완료를 뜻하는 `done`을 선언하거나 포기할 수 있다. Step 한도를 다 썼다면 마지막 관측을 고정해 보여 주고 종료 여부를 선언할 기회를 준다. 자율 성공으로 인정받으려면 `done` 선언이 접수되고 30 physics step 동안 상태가 안정된 뒤에도 물리적 완료 조건을 충족해야 한다. Seed 2236에서 선행 과제를 연습한 EmbodiedEvo는 72점을 받았지만 자율 성공으로 기록되지는 않았다. 논문에는 이 seed의 사건 기록이나 72점이 바코드 몇 개에 해당하는지를 알려 줄 채점표가 없다. 바코드를 빠뜨렸는지, 스캐너를 놓쳤는지, 완료 선언을 못 했는지 이 점수만으로는 구별할 수 없다. [식 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [Table 10](https://arxiv.org/pdf/2612.25122v1#page=17)

## 벤치마크에서 드러난 차이

### 다섯 번 모두 실패했는데 전이 비율은 왜 2.65일까

세 버전은 연습용과 겹치지 않는 동일한 B3 시험 seed 다섯 개를 받았다. 저자들은 에이전트별로 출발 모델, 관측 설정, 제어 인터페이스, 지시문, verifier, 시험 step 한도를 고정하고 사전에 연습할 수 있는 과제를 바꿨다. 논문에서 과제를 처음 접한다고 할 때의 기준은 이 연습 이력이다. Foundation model의 사전학습 데이터에 같은 과제가 있었는지는 이 실험으로 확인할 수 없다. [Table 6](https://arxiv.org/pdf/2612.25122v1#page=12) · [§5.2](https://arxiv.org/pdf/2612.25122v1#page=13)

| Isaac Sim · EmbodiedEvo의 B3 시험 | Seed 2234–2238 순서의 종료 점수 | 평균 (100점 만점) | 성공 |
| --- | --- | --- | --- |
| Zero-Shot | 0, 20, 0, 0, 0 | 4.0 | 0/5 |
| Direct Practice | 20, 20, 20, 20, 20 | 20.0 | 0/5 |
| DAG Transfer | 20, 20, 72, 48, 72 | 46.4 | 0/5 |

두 연습 조건은 처음 두 seed에서 동점이었다. 평균이 20.0점과 46.4점으로 갈린 이유는 마지막 세 seed에서 점수 차이가 났기 때문이다. 연습 없이 얻은 4.0점을 기준으로 B3를 직접 연습하면 평균 진행 점수가 16.0점 올랐고, 선행 과제를 연습하면 42.4점 올랐다. 저자들이 정의한 **skill transfer rate(STR)**는 선행 과제에서 얻은 향상 폭을 직접 연습의 향상 폭으로 나눈 값이다. 이 경우 42.4 / 16.0 = 2.65다. 이 비율로 스캔한 상품 수가 몇 배 늘었는지는 알 수 없다. 직접 연습의 효과가 작으면 분모가 0에 가까워져 seed 하나에도 비율이 크게 출렁인다. 직접 연습 후 점수가 그대로이거나 내려가면 저자들은 비율을 정의하지 않는다. [식 8](https://arxiv.org/pdf/2612.25122v1#page=16) · [Table 10](https://arxiv.org/pdf/2612.25122v1#page=17)

선행 과제 네 개에 허용된 연습량은 총 24,000 control step이고 B3를 직접 연습할 때의 한도는 6,000 step이다. 에이전트가 일찍 끝낼 수 있으므로 이는 각각 사용 가능한 최대치다. 앞서 모은 경험을 다시 활용한 효과는 관찰됐지만, 비용을 맞춰도 같은 이득이 남을지는 알 수 없다. 또 다섯 seed는 저장된 한 버전이 초기 조건의 변화에 얼마나 잘 대응하는지를 보여 준다. 처음부터 다시 연습해도 이만큼 좋은 버전이 얼마나 자주 나오는지 알려면 연습 과정 자체를 독립적으로 반복해야 한다. [§5.5](https://arxiv.org/pdf/2612.25122v1#page=17)

### 두 에이전트에서 각각 늘어난 네 번의 성공은 어디서 왔나

한 과제는 다섯 seed의 평균으로 집계하고 전체 과제에는 같은 가중치를 준다. 전이 평가 전체에는 세 환경의 B와 C 과제 15개가 들어간다. 목표를 직접 연습하는 조건은 이 중 마트의 다섯 과제에만 추가했다. 아래 성공 횟수는 [Tables 8–9](https://arxiv.org/pdf/2612.25122v1#page=15)의 과제별 성공률과 [식 7](https://arxiv.org/pdf/2612.25122v1#page=13)의 시행 수로 환산했다.

| Isaac Sim · 에이전트와 평가 범위 | Zero-Shot | Direct Practice | DAG Transfer |
| --- | --- | --- | --- |
| EmbodiedEvo · 세 환경 전체 | 8/75 (10.7%) | 마트만 평가 | 12/75 (16.0%) |
| RPent · 세 환경 전체 | 14/75 (18.7%) | 마트만 평가 | 18/75 (24.0%) |
| EmbodiedEvo · 마트만 | 2/25 (8%) | 6/25 (24%) | 3/25 (12%) |
| RPent · 마트만 | 3/25 (12%) | 5/25 (20%) | 7/25 (28%) |

Zero-Shot과 비교해 선행 과제를 연습한 EmbodiedEvo는 주방에서 성공이 여섯 번, 마트에서 한 번 늘고 실험실에서 세 번 줄었다. 실험실 B1 한 과제에서 4/5가 1/5로 떨어졌다. RPent에서 늘어난 네 번의 성공은 모두 마트에서 나왔다. 주방 B3에서는 두 에이전트 모두 1/5에서 0/5로 내려갔다. 선행 과제에서는 머그잔을 걸이에 걸어야 하는데 B3에서는 걸린 잔을 꺼내 커피를 만들어야 한다. 저자들은 익숙한 상호작용을 거꾸로 수행해야 하는 점이 전이를 방해했을 수 있다고 해석한다. 선행 과제 하나하나의 효과는 이 실험에서 분리하지 않았다. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=8) · [§5.4](https://arxiv.org/pdf/2612.25122v1#page=16)

마트에서 EmbodiedEvo가 목표를 직접 연습했을 때 성공률이 높았던 이유는 B2를 보면 드러난다. 유일한 선행 과제 A3에서는 어느 쌀 포대를 앞으로 당겨야 하는지 위치로 정해 준다. B2에서는 쌀 포대 네 개에 인쇄된 날짜를 비교해 가장 오래된 두 개를 앞줄로 옮겨야 한다. B2를 직접 연습하든 A3만 연습하든 한도는 6,000 step으로 같다. EmbodiedEvo는 B2를 직접 연습하면 4/5, A3만 연습하거나 연습 없이 시작하면 0/5를 기록했다. 반대로 브랜드와 종류, 날짜를 맞춰 상품을 꺼내는 C1에서는 선행 과제를 연습하면 3/5, 직접 연습하면 2/5였다. 그래프의 화살표는 전이가 가능할 경로를 표시한다. 그 경험이 실제로 도움이 되는지는 새 판단에 어떤 정보가 필요한지에 따라 달라진다. [§3.3](https://arxiv.org/pdf/2612.25122v1#page=7) · [Tables 8–9](https://arxiv.org/pdf/2612.25122v1#page=15) · [Table 13](https://arxiv.org/pdf/2612.25122v1#page=26)

## 추가 분석

로봇이 어떤 경험을 다시 쓸 수 있는지 확인할 때는 시험 seed마다 독립된 사본을 주고, 그 파일을 만든 선행 과제 조합을 바꾸는 설계를 가져올 만하다. [SEEK의 동전 파지 판정 수정 사례](/paper/p/2611.33915/)는 같은 과제의 새 배치에서 저장한 판정 절차가 어떻게 도움이 되는지 보여 주고, B3 시험은 다른 과제에서 쌓은 경험도 활용할 수 있는지 묻는다.

**한계(저자).** 두 에이전트는 연습 결과를 검토하고 다음 시도에 남길 내용을 고르는 절차가 고정돼 있어 그 절차 자체를 개선할 수 있는지는 열린 문제다. [§5.6](https://arxiv.org/pdf/2612.25122v1#page=17) · [Embodied RSI survey가 제안한 두 학습 절차의 비교 방법](/paper/p/2612.06775/)

**확인 제안.** 계산대 스캔 경험의 몫을 알아보려면 A5를 넣고 뺀 두 조건에서 총 step 수를 맞춰 연습을 독립적으로 반복한 뒤, 같은 B3 시험 seed에서 읽은 서로 다른 바코드 수, 스캐너를 끝까지 쥔 비율, 자율 성공률을 비교해 볼 수 있다.

### 관련 논문

- [Robot Daily Exam에서 다음 작업일까지 남는 기록과 기술](/paper/p/2612.15352/)
