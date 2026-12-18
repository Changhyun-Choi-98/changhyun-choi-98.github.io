---
layout: paper-brief
nav_exclude: true
section: paper
title: "GrimoDex: How Far Can Robot-Use Agents Reach in Cross-Embodiment Dexterous Manipulation?"
description: "GrimoDex reached 80.3% success on 26 simulated Bench2Dex tasks. See how a jigsaw grip can fool a tactile pad and why sharing the hammer load matters."
paper_id: arxiv:2612.28344
permalink: /paper/p/2612.28344/
comment_id: paper-2612.28344
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
authors: ["Wenhui Huang", "Tianyu Li", "Yuman Gao", "Daoyuan Zhu", "Jianfei Yang"]
affiliations: ["Sharpa Robotics", "Nanyang Technological University"]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.28344v1
aliases: [GrimoDex]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.28344v1
  - label: Project and videos
    url: https://oscarhuangwind.github.io/GrimoDex/
  - label: Bench2Dex leaderboard
    url: https://bench2dex.github.io/Bench2Dex-Leaderboard/
summary: "GrimoDex agents reused contact checks across hands and developed a new grip for each hand and object. The resulting programs completed 80.3% of simulated Bench2Dex trials without calling a language model during execution."
summary_ko: "GrimoDex의 agent는 손이 바뀌어도 접촉 확인 절차를 재사용하고, 손과 물체에 맞는 grasp는 다시 탐색했다. 이렇게 만든 프로그램은 실행 중 언어 모델을 호출하지 않고 Bench2Dex 시뮬레이션에서 80.3%의 success rate를 기록했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, contribution.empirical-analysis, artifact.policy, system.rua, system.code-as-policy, agent.code-generation, agent.skill-library, agent.episodic-memory, agent.tool-use, agent.self-verification, trainstage.training-free, goal.generalization]
featured_tags: [system.code-as-policy, topic.dexterous-manipulation, agent.skill-library, transfer.cross-embodiment-transfer, bench.bench2dex]
conditions:
  - label: "Exploration with Claude Code, primarily Opus 5.5 · evaluator feedback during development"
    source: "§§3.1–3.3, 4.1, Fig. 2, pp. 4–7"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, modality.language, modality.proprioception, action.policy-code, collectionmethod.policy-rollouts, annotation.success-label, protocol.automated-scoring]
    sensors:
      - [modality.rgb-d, origin.simulated]
      - [modality.touch, site.fingertip, origin.simulated]
  - label: "Frozen GrimoDex programs · 26 tasks, 12 arm–hand pairs, four perturbation conditions"
    source: "Figs. 1–3, §§3.1, 3.3, 4.1–4.4 and Table 1, pp. 2, 4–7. Bench2Dex README for the simulator"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, envframework.isaac-lab, sim.isaac-sim, armcount.bimanual, eef.dexterous-hand, modality.proprioception, action.joint-position, control.position-control, execution.closed-loop, execution.event-triggered-control, scenario.tabletop, scenario.multi-stage, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, unseen.unseen-pose, robust.object-perturbation, robust.visual-shift, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
      - [modality.touch, site.fingertip, site.finger-pad, granularity.per-finger, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "Panda and Allegro · ball cup sorting"
    source: "Fig. 1b,e, p. 2 and Fig. 3, task 64"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, armmodel.franka-panda, eefmodel.allegro-hand, task.pick-and-place, metric.success-rate]
  - label: "xArm7 and LEAP · cleaner box loading"
    source: "Fig. 1b, p. 2 and Figs. 3, 5, task 09"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, armmodel.xarm-7, eefmodel.leap-hand, task.pick-and-place, metric.success-rate]
  - label: "UR5 and Shadow · soup serving"
    source: "Fig. 1b,e, p. 2 and Fig. 3, task 76"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, task.tool-use, metric.success-rate]
  - label: "UR5 and Wuji · condiment box loading"
    source: "Fig. 1b,e, p. 2 and Fig. 3, task 21"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, task.pick-and-place, metric.success-rate]
  - label: "PyRUA-Dex · task-specific library and frozen code, all 26 tasks"
    source: "Table 1 and §4.2, pp. 6–7"
    tags: [methodrole.baseline, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, system.code-as-policy, action.policy-code, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.touch, origin.simulated]
  - label: "TouchWAM-preview and UniTacWAM · policies trained with Bench2Dex demonstrations"
    source: "Table 1 and §4.2, pp. 6–7"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.touch, origin.simulated]
  - label: "GPT-6 Astra · Full only, 10 trials at the standard budget or 3 at ten times the budget"
    source: "Table 1, p. 6, dagger footnote"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Task 73 · IIWA7 and Sharpa Wave, pinch verification and two-handed jigsaw assembly"
    source: "Figs. 1, 3, 6, §5 Insights 2 and 4, pp. 2, 7, 9–10"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, armmodel.kuka-lbr-iiwa, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.grasping, task.assembly, modality.proprioception, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, granularity.per-finger, origin.simulated, use.verifier-input, use.policy-input]
  - label: "Task 73 · held insertion versus release and push, 64 paired development scenes"
    source: "Fig. 4, Eq. 1, §5 Insight 4, pp. 8, 10"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.bench2dex, armmodel.kuka-lbr-iiwa, eefmodel.sharpa-wave, task.assembly, task.insertion, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Task 12 · UR5 and RH56DFX, joint deflection and hammer slip in observed grips"
    source: "Fig. 1a,e, §5 Insight 2, pp. 2, 9"
    tags: [methodrole.proposed-method, probe.error-analysis, evalenv.simulation, bench.bench2dex, eef.dexterous-hand, task.grasping, task.tool-use, control.position-control, metric.slip-rate]
    sensors:
      - [modality.proprioception, origin.simulated, stage.offline-assessment]
  - label: "Task 12 · hammer load on thumb alone or shared with hooked ring finger, 64 paired development scenes"
    source: "Fig. 4, Eq. 1 and §5 Insight 2, pp. 8–9"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.bench2dex, eef.dexterous-hand, task.tool-use, task.grasping, control.position-control, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Physical layer, joint limits, squeeze and hinge support · 64 paired development scenes per comparison"
    source: "Fig. 4, Eq. 1, §5 Insights 1–3, pp. 8–10"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.bench2dex, eef.dexterous-hand, task.grasping, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Contact stopping, surface measurement and orientation sweeps in later policies"
    source: "§3.2 and §5 Insight 1, Fig. 5, pp. 5, 8–9"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, modality.proprioception, execution.event-triggered-control, evalcoverage.multi-embodiment-evaluation]
figures:
  - image: /paper/p/2612.28344/images/fig2-program.webp
    alt:
      en: "Explorers test grasps in simulation. Physical constraints and reusable functions feed a Python program for a pair of arms and hands."
      ko: "시뮬레이션에서 grasp를 시험하는 explorer와 손의 물리적 제약, 공통 함수가 양손 제어용 Python 프로그램으로 이어지는 구조."
    caption:
      en: "In panel e the wrist planner is shared, the hook grip comes from exploration and the program locates the hammer again at execution. Panel a labels 1/13 as opposed fingers. Section 5 reports 1/8 for ring finger support. The paper does not specify the overlap."
      ko: "패널 e에서 손목 경로를 짜는 함수는 공통 도구이고 hook grip은 탐색 결과다. 망치 위치는 실행 때 다시 잰다. 패널 a의 대립 손가락 조건은 1/13, §5의 약지 분담 조건은 1/8이며 두 표본의 관계는 명시되지 않았다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.28344v1#page=5
  - image: /paper/p/2612.28344/images/fig6-jigsaw.webp
    alt:
      en: "Six jigsaw development sessions, a red and green pair joined into a row, the finished puzzle and contact maps from both hands."
      ko: "퍼즐 탐색 6개 세션의 success rate, 빨간 조각과 초록 조각을 이은 행, 완성된 퍼즐과 양손 접촉 분포."
    caption:
      en: "Compare the joined pair in b with the final arrangement in c. Panel d shows index, middle and ring fingers during the push. The earlier grasp check uses different fingers. The bars in a track development sessions."
      ko: "b에서 미리 이은 두 조각을 c의 완성 배치와 비교해 보자. d는 밀 때의 검지·중지·약지 접촉을 보여 준다. 앞서 grasp를 확인할 때 보는 손가락과 다르다. a의 막대는 개발 세션별 결과다."
    locator: "Fig. 6 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.28344v1#page=10
  - image: /paper/p/2612.28344/images/fig4-trials.webp
    alt:
      en: "Paired success counts and confidence intervals for six changes to knowledge, grasp and manipulation strategy."
      ko: "손에 대한 정보와 grasp, 조작 전략을 바꾼 여섯 대조의 성공 횟수와 신뢰구간."
    caption:
      en: "Each gray and purple pair uses the same 64 starting scenes. The hammer row varies load sharing. The jigsaw row changes how the piece enters the puzzle. Neither row switches the tactile stream off."
      ko: "행마다 회색과 보라색 조건에 같은 초기 장면 64개를 썼다. 망치 행은 하중 분담을, 퍼즐 행은 조각을 끼우는 방법을 바꿨다. 두 행 모두 촉각 입력을 끄는 대조는 없다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.28344v1#page=8
  - image: /paper/p/2612.28344/images/fig5-reuse.webp
    alt:
      en: "Colored bands connect common gestures, contact stops, surface measurements and orientation sweeps to the hands and tasks that reused them."
      ko: "공통 gesture, 접촉 정지, 표면 측정, 방향 탐색 도구가 어느 손과 과제에서 쓰였는지 연결한 그림."
    caption:
      en: "Follow the green band from baking tray preparation to task 73 through Sharpa Wave. Band width counts policies that use a tool. It cannot tell us how often those policies succeeded."
      ko: "베이킹 트레이 준비에서 Sharpa Wave를 거쳐 73번 퍼즐로 가는 초록색 띠를 따라가 보자. 띠의 두께는 도구를 쓴 policy 수를 나타내며 성공 횟수는 알 수 없다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.28344v1#page=9
---

## At a Glance

- **Problem.** A fingertip can register contact on top of a puzzle piece while missing its side. A hammer handle can load a finger outside its sensing pad.
- **Contribution.** GrimoDex gives coding agents physical details of each hand and lets them test grasp strategies in simulation. Each task ends up with a standalone Python policy.
- **Novelty.** Agents can share procedures for measuring contact and stopping motion. They work out the grip, its verification rule and its release point for each object and hand.
- **Evidence.** Across 26 bimanual Bench2Dex tasks, GrimoDex reached 80.3% success, TouchWAM-preview 69.3% and PyRUA-Dex 60.6%. In a separate jigsaw comparison, releasing and pushing the pieces succeeded in 23 of 64 trials. Holding them during insertion succeeded in none.
- **Limitation.** The experiments cover 12 simulated arm–hand pairs. Exploration consumed about 12.3 billion tokens, and a hint from a public demonstration helped the jigsaw search.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can a program know before it touches the puzzle?

Suppose the ring finger and little finger have both touched a jigsaw piece. The robot wants to lift it between those fingers and the thumb. If the two fingers landed on the top face, closing them could just press the piece into the table. A programmer needs to know which surfaces the fingers can reach, where the fingertips actually stopped and when the table could help with the next motion. Each answer comes from a different part of GrimoDex. [§5, Insight 2, p. 9](https://arxiv.org/pdf/2612.28344v1#page=9)

Task 73 pairs IIWA7 arms with Sharpa Wave hands. In this simulator each arm has seven active degrees of freedom and each hand has twenty. Before a task begins, an offline script reads the arm geometry and joint limits from the robot description file, or URDF. It uses hand kinematics and collision meshes to identify which fingers can oppose one another, the opening widths available for different grips and the surfaces covered by tactile pads. A fixed program then tries grasps on standard objects. It records which holds work, when a pad responds and which joints fall short of their target as load builds or a grasp starts to slip. Switching hands means recomputing the geometry and repeating these trials. [Fig. 1b,e, p. 2](https://arxiv.org/pdf/2612.28344v1#page=2) · [§3.3, pp. 5–6](https://arxiv.org/pdf/2612.28344v1#page=6)

The coding agent reads these results in a handbook. It can call the same functions for opening the hand, making a power grip or pinching across robot models. A query returns fingertip positions for a batch of candidate joint configurations without moving the hand. The agent can use those predictions to select a starting shape, then specify how the fingers close and squeeze. During closure a designated pad can trigger a stop. Another option is to stop when a selected joint lags behind its commanded position under load. This second option matters when the contact falls outside a pad. [Fig. 2b–c, p. 5](https://arxiv.org/pdf/2612.28344v1#page=5) · [§3.3, p. 6](https://arxiv.org/pdf/2612.28344v1#page=6)

### Where the grasp check can reject a plausible contact

At the start of each episode, the program registers observed depth against the robot surface to locate the fixed cameras. It fits a plane to the table and estimates object locations and dimensions from the initial view. The explorer and its program have access to the instruction, RGB-D, proprioception and touch. Only the explorer can query the evaluator for stage progress and episode success during development. The evaluator implementation, random seed and true scene layout stay hidden. [§3.1, p. 4](https://arxiv.org/pdf/2612.28344v1#page=4)

For the jigsaw grasp, the two fingers opposite the thumb should descend below the top face before closing on the side. The program checks their pads for contact. It then uses the measured joint configuration and hand kinematics to locate the fingertips after closure. If the ring and little fingertips finish noticeably above the planned height, the program rejects the grip even when their pads register contact. A precomputed fingertip position tells the agent where a pose would put the finger in free space. The second calculation tells the running policy where the object actually stopped it. The paper leaves the numerical tolerance and the retry sequence after rejection unspecified. [§5, Insight 2, p. 9](https://arxiv.org/pdf/2612.28344v1#page=9)

The agent can change the program after seeing a failed rollout. Explorers try variants in parallel, freeze a candidate and rehearse it without the coding model. A lead agent preserves task-specific findings for the next round. An implementer can put a useful function into the shared library, subject to review, static checks and regression tests on previously accepted tasks. A new handbook entry remains unverified until another task uses it. The final program cannot read the exploration memory. It must already contain the joint targets, thresholds and branches that turn fresh observations into wrist movements and finger commands. There is no policy training loss in this loop. [§3 and §3.2, pp. 4–5](https://arxiv.org/pdf/2612.28344v1#page=5)

### Why two pieces moved together

The explorer initially judged from images that a tab looked wider than its opening. It tried inserting from above and moving sideways while holding the piece. In all four lateral attempts the authors inspected, the hand dragged the piece with the pinch still closed. Across the first three sessions, about 250 attempts and 600 million tokens produced no complete assembly. The failures left an important question open. Could a piece slide into place under a fingertip push if the hand released it onto the table first? A short hint drawn from a public demonstration video suggested that change. Session four reached 3.8% success. [§5, Insight 4, p. 10](https://arxiv.org/pdf/2612.28344v1#page=10)

A push could seat one seam, but a corner piece needed to engage two seams at right angles. The agent changed the order of assembly. The hands joined two pieces into a row first, then slid the whole row along parallel seams. The hint supplied the release step. The agent found the row strategy during further exploration. Development success rose from 4.5% in session five to 46.2% in session six. Figure 6d shows the index, middle and ring fingers during a push, a later phase than the pinch check. [Fig. 6, p. 10](https://arxiv.org/pdf/2612.28344v1#page=10)

{% assign puzzle = page.figures[1] %}
{% include paper-figure.html figure=puzzle lang="en" %}

The [public Bench2Dex evaluator for task 73](https://github.com/Bench2Dex/Bench2Dex/blob/1ef5581a0559526c87e923b4f7e1751840c57d94/success/custom/task_73_jigsaw_puzzle_assembly.py#L61-L77) illustrates the gap between a good pinch and a finished puzzle. Each of four movable pieces must lie within 20 mm of its planar target and within 10 mm of the fixed piece in height. All five pieces must also pass the motion check. These tolerances belong to the benchmark code at the linked revision. The paper does not identify its exact evaluator revision, and the policy estimates the scene from its sensors. [§3.1, p. 4](https://arxiv.org/pdf/2612.28344v1#page=4)

## Evidence

### What changed when the hammer stopped slipping?

In task 12 a UR5 and RH56DFX setup sometimes lost the hammer during or just after a strike. The handle touched the hand outside the fingertip pads. Under position control, the authors used the gap between commanded and actual joint angles to infer which fingers bore weight. In one development evaluation, the hammer slipped in 9 of 11 grips classified as thumb-loaded and in 1 of 8 where a hooked ring finger helped support it. These are observed slips per grip. The joint angles give indirect evidence about load distribution and do not measure force in newtons. [Fig. 1a,e, p. 2](https://arxiv.org/pdf/2612.28344v1#page=2) · [§5, Insight 2, p. 9](https://arxiv.org/pdf/2612.28344v1#page=9)

The explorer changed the starting posture of the thumb so the hooked ring finger could share the load. In a separate comparison, the researchers ran both variants on the same 64 initial scenes, matching the setting and random seed. The thumb-only grip led to one successful episode and the shared grip to 44. That difference of 43 successes in 64 trials amounts to 67.2 percentage points. This comparison changes how the fingers support the handle and leaves the independent contribution of tactile sensing unresolved. The [public task 12 scorer](https://github.com/Bench2Dex/Bench2Dex/blob/1ef5581a0559526c87e923b4f7e1751840c57d94/success/custom/task_12_screwdriver_box_and_hammer.py#L184-L198) also checks for a strike and the final placement of both screwdrivers and the hammer in the box. A retained hammer alone cannot earn full credit. [Fig. 4, p. 8](https://arxiv.org/pdf/2612.28344v1#page=8) · [Grip revision, p. 9](https://arxiv.org/pdf/2612.28344v1#page=9)

{% assign trials = page.figures[2] %}
{% include paper-figure.html figure=trials lang="en" %}

Every row in Figure 4 uses 16 development seeds in each of four conditions. For the jigsaw, insertion with the pinch held succeeded in 0/64 episodes and placing, releasing and pushing in 23/64. That comparison bundles several actions together. It cannot assign a gain to the hint alone. For cans, moving the two supporting fingers just 2.8° away from their abduction limits cut successes from 54 to 36. A hinged lid illustrates the converse choice. Letting the hinge guide a push from below succeeded in 60 trials versus 42 for grasping the lid. [§5, pp. 8–10](https://arxiv.org/pdf/2612.28344v1#page=9)

The error bars are 95% Wilson intervals for individual success rates. The two-sided exact McNemar test counts paired scenes where only one variant succeeded and asks whether those wins favor one side. All six contrasts pass the Bonferroni threshold of approximately 0.0083, including the wine bottle squeeze comparison at 0.0063. Matching scenes makes the strategy comparisons informative within each task. The test cannot separate factors that changed together. [Eq. 1 and Fig. 4, p. 8](https://arxiv.org/pdf/2612.28344v1#page=8)

### How far the frozen programs travel

The official evaluation uses unseen assets in the [Bench2Dex simulation environment](https://github.com/Bench2Dex/Bench2Dex), with 50 episodes per task in each of four conditions. None keeps the reference scene. Equi. changes geometry including object pose and table height. Inv. varies appearance and camera pose. Full combines the changes. That gives 200 episodes per task and 5,200 across 26 tasks, each limited to 1.5 times the expert trajectory length. The [benchmark protocol](https://bench2dex.github.io/Bench2Dex-Leaderboard/#protocol-notes) gives equal weight to tasks and conditions. Stable success rate (SR) measures completion. Latched stage completion rate (LSCR) retains credit for stages reached with their prerequisites satisfied. Efficiency compares expert and policy step counts on successful runs. [§4.1 and Table 1, p. 6](https://arxiv.org/pdf/2612.28344v1#page=6)

| Bench2Dex simulation · 26 bimanual tasks | Development and execution | SR | LSCR | Efficiency | Score |
| --- | --- | --- | --- | --- | --- |
| GrimoDex | Cross-task tools, tactile feedback, frozen code | 80.3% | 91.6% | 0.904 | 86.4 |
| PyRUA-Dex | Task-specific library, tactile feedback, frozen code | 60.6% | 82.3% | 0.859 | 72.9 |
| TouchWAM-preview | Demonstrations and touch, learned policy | 69.3% | 85.1% | 0.954 | 79.0 |
| UniTacWAM | Demonstrations and touch, learned policy | 65.4% | 83.5% | 0.985 | 76.9 |

The 11.0 percentage point advantage over TouchWAM-preview in SR coexists with higher efficiency for UniTacWAM on successes. GrimoDex scored 79.5%, 80.0%, 82.1% and 79.8% across the four conditions in order. Recalibration is the authors’ proposed explanation for that small spread. The paper reports a different protocol for GPT-6 Astra, with only Full evaluated and either ten episodes per task at the standard budget or three at ten times that budget. Neither run supplies a four-condition mean. [Table 1, p. 6](https://arxiv.org/pdf/2612.28344v1#page=6) · [§§4.2–4.4, p. 7](https://arxiv.org/pdf/2612.28344v1#page=7)

Across 200 official episodes per task, the final jigsaw policy reached 52.5% versus 9.0% for the best baseline, a 43.5 percentage point gap. The hammer task reversed the order at 79.5% versus 88.0%. On wine glass balancing, GrimoDex reached 31.5% versus 77.0%, often losing the arrangement while adding the third glass or trying to keep all three in place. The method led outright on 14 tasks and tied for first on two. [Fig. 3 and §4.3, p. 7](https://arxiv.org/pdf/2612.28344v1#page=7)

A closer comparison is [how PyRUA-Dex selects and repairs stage functions within a task](/paper/p/2611.33144/). Both systems use touch and run code without an online language model. Neither uses the benchmark demonstration dataset, though the jigsaw hint matters when interpreting that statement. GrimoDex also shares tools across tasks. Its explorer sessions used Claude Code, mainly Opus 5.5, at an estimated $7,600 in list prices. The study does not match exploration budgets or switch off sharing across the full suite, so the 19.7 percentage point SR gap cannot be credited to the shared library alone. [§§4.1–4.2, p. 7](https://arxiv.org/pdf/2612.28344v1#page=7)

{% assign reuse = page.figures[3] %}
{% include paper-figure.html figure=reuse lang="en" %}

The clearest evidence of transfer comes from tracing code. Explorers placing cans detected contact from a joint falling behind its target. The implementer made that stop available on any scheduled motion segment. Six later tasks across five hand models used it. The development records contain no case of a grip designed for one object on one hand traveling to a different hand. Even with shared tools, supplying the physical layer mattered on citrus plate loading, with 63/64 successes versus 27/64 without it. [Fig. 4 and Insight 1, p. 8](https://arxiv.org/pdf/2612.28344v1#page=8) · [Fig. 5, p. 9](https://arxiv.org/pdf/2612.28344v1#page=9)

## Further Analysis

To reuse a grasp check across hands, I would keep the question about contact location in the common code and recompute the expected fingertip positions from each hand model.

**Limitation (my reading).** The jigsaw example shows why contact can be ambiguous, but the [six paired tests](https://arxiv.org/pdf/2612.28344v1#page=8) leave the value of each verification signal open. The [authors leave physical trials to future work](https://arxiv.org/pdf/2612.28344v1#page=11).

**Proposed check.** On matched puzzle layouts, keep the grasp trajectory and retry budget fixed, vary the decision rule among pad contact alone, height alone and both together, and count false acceptance of top contacts alongside completed assemblies.

### Related Papers

- [How AGenCode tests hand control programs on unseen objects](/paper/p/2612.20951/)
- [How AgentDexSpan represents skills in object coordinates](/paper/p/2612.10606/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 퍼즐 조각의 윗면을 잘못 눌러도 손끝 센서는 반응한다. 반대로 망치 손잡이가 패드 밖에 닿으면 손가락이 하중을 받고 있어도 센서로는 확인하기 어렵다.
- **기여.** GrimoDex는 coding agent에 손마다 다른 구조와 움직임의 범위를 알려 주고 시뮬레이션에서 grasp를 시험하게 한다. 과제마다 독립적으로 실행할 수 있는 Python policy가 남는다.
- **핵심 설계.** 손이 바뀌어도 접촉을 확인하고 동작을 멈추는 절차는 공유한다. 손과 물체에 맞는 grasp, 성공 판정 기준, 손을 놓을 시점은 탐색으로 정한다.
- **검증.** Bench2Dex 양손 과제 26개의 success rate는 GrimoDex 80.3%, TouchWAM-preview 69.3%, PyRUA-Dex 60.6%였다. 별도 퍼즐 대조에서는 조각을 집은 채 끼우면 64회 모두 실패했고, 놓고 밀면 23회 성공했다.
- **한계.** 시뮬레이션의 팔·손 12개 조합에서 평가했다. 전체 탐색에 약 123억 token을 썼고 퍼즐에서는 공개 시연 영상에서 얻은 힌트가 탐색 방향을 바꿨다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 퍼즐 조각을 만지기 전에 손에 대해 알 수 있는 것

약지와 소지의 손끝에 모두 퍼즐 조각이 닿았다고 하자. 로봇은 이 두 손가락을 엄지와 마주 보게 해서 조각을 집어 올리려 한다. 그런데 두 손가락이 조각 윗면에 걸린 상태라면 손을 오므릴수록 조각을 테이블에 눌러 버릴 수 있다. 옆면까지 손가락이 내려갈 수 있는지, 실제로 어디서 멈췄는지, 그다음에는 언제 테이블에 조각을 맡겨도 되는지 판단해야 한다. GrimoDex는 이 세 질문에 필요한 정보를 서로 다른 단계에서 얻는다. [§5 Insight 2, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9)

73번 퍼즐 과제에는 IIWA7 팔과 Sharpa Wave 손을 쓴다. Bench2Dex에서 활성화한 자유도는 팔 하나에 7개, 손 하나에 20개다. 과제를 시작하기 전 offline script가 로봇의 구조를 기술한 URDF에서 팔의 관절 가동 범위와 관절이 이어지는 순서를 읽는다. 손의 기구학과 충돌 검사에 쓰는 표면 형상으로 어느 손가락끼리 마주 볼 수 있는지, 잡는 자세에 따라 손을 얼마나 벌릴 수 있는지, 어느 표면에 촉각 패드가 있는지 구한다. [Fig. 1b,e, 2쪽](https://arxiv.org/pdf/2612.28344v1#page=2) · [§3.3, 5쪽](https://arxiv.org/pdf/2612.28344v1#page=5)

이렇게 계산한 정보만으로는 물체를 들었을 때 어느 관절이 밀릴지 알기 어렵다. 시뮬레이터에서 미리 작성한 프로그램으로 표준 물체들을 잡아 본다. 어떤 자세로 어떤 물체를 들 수 있는지, 패드가 언제 반응하는지, 하중이 걸리거나 미끄러지기 직전에 어느 관절이 목표 각도에 미치지 못하는지 기록한다. 새 손으로 바뀌면 구조에 따른 계산과 표준 물체 실험을 다시 하고 그 결과를 handbook의 해당 기종 항목에 넣는다. [§3.3, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6)

Coding agent는 이 기록을 읽고 손을 펴는 open, 감싸 쥐는 power, 두 쪽에서 집는 pinch 같은 공통 자세를 출발점으로 삼는다. 손을 움직이기 전에 여러 관절각 후보를 fingertip query에 한꺼번에 넣어 각 자세에서 손끝이 어디에 올지 받아 볼 수 있다. 이렇게 접근할 때의 손 모양을 정한 뒤 어느 손가락부터 얼마나 닫고 조일지 구체화한다. 닫는 동안에는 지정한 손끝 패드가 반응할 때 멈추게 하거나, 하중 때문에 특정 관절이 명령 각도를 따라오지 못할 때 멈추게 할 수 있다. 두 번째 방법은 패드 밖에서 물체가 손가락에 걸릴 때도 쓸 수 있다. [Fig. 2b–c, 5쪽](https://arxiv.org/pdf/2612.28344v1#page=5) · [§3.3, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6)

### 접촉 신호가 정상이어도 grasp를 거부하는 순간

매 episode가 시작되면 프로그램은 관측한 depth를 로봇 표면 형상에 정합해 고정 카메라의 위치와 방향을 구한다. 테이블에 평면을 맞추고 최초 관측에서 물체의 위치와 크기를 추정한다. 탐색하는 agent인 explorer와 실행 프로그램 모두 과제 지시, RGB-D, 관절 상태를 포함한 proprioception, 촉각 신호를 받는다. 개발 중인 explorer는 추가로 evaluator에 어느 단계까지 도달했는지와 episode의 성공 여부를 물을 수 있다. 채점 코드와 난수 seed, 장면의 정답 배치는 볼 수 없다. [§3.1, 4쪽](https://arxiv.org/pdf/2612.28344v1#page=4)

퍼즐 조각을 집을 때는 엄지 건너편의 두 손가락이 조각 윗면보다 아래까지 내려간 다음 옆면을 물어야 한다. 프로그램은 약지와 소지의 패드에 접촉이 들어왔는지 확인한다. 이어 손을 닫은 뒤 측정한 관절각을 손의 기구학에 넣어 손끝 위치를 다시 계산한다. 약지와 소지의 끝이 계획보다 눈에 띄게 높은 곳에서 멈췄다면 두 패드가 모두 반응했어도 그 grasp를 거부한다. 접근 전의 계산으로는 손가락을 막는 것이 없을 때 목표 자세가 손끝을 어디로 보낼지 알 수 있다. 닫은 뒤 다시 계산하면 물체에 막혀 실제로 어느 높이에서 멈췄는지가 드러난다. 논문에는 허용하는 높이 오차의 수치나 거부한 직후 재시도하는 순서까지는 나오지 않는다. [§5 Insight 2, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9)

실패한 rollout을 보면 explorer가 코드를 고친다. 여러 환경에서 후보를 병렬로 시험하고 한 후보를 고정하면 coding agent를 빼고 다시 실행해 본다. Lead agent가 그 과제에서 얻은 교훈과 근거를 다음 회차에 쓸 수 있게 남긴다. 여러 과제에서 쓸 만한 함수는 구현 담당 agent가 공통 라이브러리에 넣는다. 검토자 승인과 정적 검사를 거치고 기존에 채택한 과제의 개발 성적이 떨어지지 않는지 확인한다. Handbook에 새로 적은 절차는 다른 과제가 써 보기 전까지 미검증 상태로 남는다. [§3 및 §3.2, 4–5쪽](https://arxiv.org/pdf/2612.28344v1#page=5)

이 과정에는 policy 가중치를 갱신하는 학습 loss가 없다. 탐색을 끝내면 고정된 프로그램은 개발 때 쌓은 기억도 읽지 못한다. 따라서 실행에 필요한 관절 목표값과 임계값, 관측에 따라 어느 동작으로 넘어갈지를 정하는 분기까지 코드에 담아야 한다. 코드가 같아도 매번 카메라와 테이블을 다시 측정해 손목 경로를 잡고, 손을 닫는 도중에는 손끝이나 관절에서 읽은 값에 따라 멈추는 시점이 달라진다. [Fig. 2e 및 §3.2, 5쪽](https://arxiv.org/pdf/2612.28344v1#page=5) · [§3.3, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6)

### 두 조각을 미리 이어 한 줄로 민 이유

처음에 explorer는 영상에서 퍼즐의 돌기가 맞물릴 홈보다 넓어 보인다고 판단했다. 위에서 끼우는 방법과 옆으로 이동하는 방법을 모두 시도했지만 그동안 손은 계속 조각을 집고 있었다. 저자들이 검토한 네 번의 측면 이동도 모두 집은 채 끌었다. 처음 세 세션에서 약 250회 시도하고 약 6억 token을 쓰는 동안 한 번도 퍼즐을 완성하지 못했다. 그래도 한 가지 가능성은 남았다. 일단 조각을 테이블에 놓고 손을 편 다음 손끝으로 밀면 옆에서 미끄러져 들어갈 수도 있었다. 공개 시연 영상에서 얻은 짧은 힌트가 이 방법을 제안했고, 네 번째 세션의 success rate는 3.8%가 됐다. [§5 Insight 4, 10쪽](https://arxiv.org/pdf/2612.28344v1#page=10)

한 번 밀어서 한쪽 이음새는 맞출 수 있었다. 문제는 서로 직각을 이루는 두 이음새를 동시에 맞춰야 할 때였다. Explorer는 조립 순서를 바꿨다. 먼저 두 조각을 옆으로 이어 한 줄을 만들고, 그 줄 전체를 나란한 이음새 방향으로 밀어 넣었다. 힌트가 알려 준 것은 조각을 놓고 밀어 보라는 데까지였다. 두 조각을 미리 잇는 순서는 이후 탐색에서 찾았다. 다섯 번째 세션에 4.5%였던 개발 success rate가 여섯 번째에 46.2%로 올랐다. Fig. 6d의 검지·중지·약지 접촉 분포는 이때 양손으로 미는 장면이다. 앞에서 약지와 소지로 조각을 제대로 집었는지 확인하던 시점과 구분해야 한다. [Fig. 6, 10쪽](https://arxiv.org/pdf/2612.28344v1#page=10)

{% assign puzzle = page.figures[1] %}
{% include paper-figure.html figure=puzzle lang="ko" %}

[Bench2Dex의 73번 공개 채점 코드](https://github.com/Bench2Dex/Bench2Dex/blob/1ef5581a0559526c87e923b4f7e1751840c57d94/success/custom/task_73_jigsaw_puzzle_assembly.py#L61-L77)를 보면 grasp를 제대로 하는 것부터 퍼즐 완성까지 얼마나 더 가야 하는지 알 수 있다. 움직이는 네 조각 각각이 평면에서 목표점까지 20 mm 이내에 들고 고정 조각과의 높이 차이도 10 mm 이내여야 한다. 다섯 조각 모두 움직임이 충분히 작아졌는지도 검사한다. 이 허용치는 링크한 공개 코드 버전의 채점 기준이다. 논문은 평가에 사용한 정확한 코드 버전을 밝히지 않았고 policy는 센서에서 장면을 직접 추정한다. [§3.1, 4쪽](https://arxiv.org/pdf/2612.28344v1#page=4)

## 검증 결과

### 망치가 덜 미끄러졌을 때 달라진 것은 무엇인가

12번 과제의 UR5와 RH56DFX 조합에서는 똑같이 손가락을 갈고리처럼 걸어도 내리치는 도중이나 직후에 망치를 놓치곤 했다. 손잡이가 닿는 자리는 손끝 패드 밖이었다. 저자들은 위치 제어에서 명령한 관절각과 실제 관절각의 차이를 보고 어느 손가락에 하중이 실렸는지 추정했다. 한 개발 평가에서 엄지에만 하중이 실렸다고 분류한 grasp 11건 중 9건에서 미끄러졌다. 갈고리처럼 걸린 약지가 함께 받친 경우는 8건 중 1건이었다. 여기서 센 것은 grasp마다 미끄러졌는지다. 관절각 오차는 하중 분포를 유추할 단서이며 여기서 힘의 크기를 뉴턴 단위로 얻을 수는 없다. [Fig. 1a,e, 2쪽](https://arxiv.org/pdf/2612.28344v1#page=2) · [§5 Insight 2, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9)

Explorer는 약지가 함께 받칠 수 있도록 손을 닫기 전 엄지 자세를 고쳤다. 연구진은 별도 대조에서 실험 조건과 난수 seed를 맞춰 같은 초기 장면 64개에 두 버전을 각각 실행했다. 엄지에만 하중이 실리는 자세로 과제를 끝까지 성공한 횟수는 1회였고 약지가 하중을 나누는 자세에서는 44회였다. 64회 중 43회의 차이를 success rate로 환산하면 67.2%p다. 이 대조에서 바꾼 것은 손가락이 손잡이를 받치는 방식이므로 촉각 신호만의 기여는 분리할 수 없다. [12번 과제의 공개 채점 코드](https://github.com/Bench2Dex/Bench2Dex/blob/1ef5581a0559526c87e923b4f7e1751840c57d94/success/custom/task_12_screwdriver_box_and_hammer.py#L184-L198)는 타격을 확인하고 마지막에 드라이버 두 개와 망치가 모두 상자 안에 있는지도 검사한다. 망치를 놓치지 않고 들고 있어도 나머지 단계를 마쳐야 성공으로 센다. [Fig. 4, 8쪽](https://arxiv.org/pdf/2612.28344v1#page=8) · [엄지 자세 수정, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9)

{% assign trials = page.figures[2] %}
{% include paper-figure.html figure=trials lang="ko" %}

Fig. 4의 각 행은 네 조건마다 개발용 seed 16개를 썼다. 퍼즐에서 집은 채 끼우면 0/64, 조각을 내려놓고 손을 편 뒤 밀면 23/64였다. 여러 동작을 함께 바꿨으므로 이 수치로 힌트 하나의 효과를 계산할 수는 없다. 통조림을 잡을 때는 지지하는 두 손가락을 바깥으로 벌릴 수 있는 한계에서 2.8°만 안쪽으로 옮겨도 성공이 54회에서 36회로 줄었다. 반대로 뚜껑을 여는 과제에서는 손이 계속 붙잡을 필요가 없었다. 경첩이 회전 방향을 정해 주므로 아래에서 밀어 올릴 때 60회, 뚜껑을 잡을 때 42회 성공했다. [§5 Insights 2–3, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9) · [뚜껑 및 퍼즐 결과, 10쪽](https://arxiv.org/pdf/2612.28344v1#page=10)

그림의 오차 막대는 각 success rate의 95% Wilson 신뢰구간이다. 두 버전의 차이는 같은 장면에서 한쪽만 성공한 쌍을 따로 세고 어느 쪽의 단독 성공이 더 많은지 양측 exact McNemar 검정으로 평가했다. 여섯 번의 비교를 고려해 Bonferroni 보정으로 유의수준을 약 0.0083으로 낮춰도 와인병을 조여 잡는 조건의 p값 0.0063을 포함해 모두 이 기준을 통과했다. 이 검정은 출발 장면이 같은 두 전략의 성공 여부가 얼마나 일관되게 달라지는지 보여 준다. 함께 바꾼 요소들의 효과를 따로 추정해 주지는 않는다. [식 1과 Fig. 4, 8쪽](https://arxiv.org/pdf/2612.28344v1#page=8)

### 고정한 프로그램은 어디까지 통했나

공식 평가는 [Bench2Dex 시뮬레이션](https://github.com/Bench2Dex/Bench2Dex)에서 개발 때 보지 않은 asset으로 진행한다. 과제마다 네 조건에서 각각 50회씩 실행한다. None은 기준 장면이고 Equi.는 물체 자세와 테이블 높이 같은 기하 조건을, Inv.는 외관과 카메라 자세 같은 시각 조건을 바꾼다. Full은 둘을 함께 바꾼다. 과제당 200회, 26개 과제 전체로는 5,200회다. 한 episode에 허용한 step은 전문가 궤적 길이의 1.5배다. [§4.1과 Table 1, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6)

[공식 평가 지표](https://bench2dex.github.io/Bench2Dex-Leaderboard/#protocol-notes)는 과제와 조건에 같은 가중치를 둔다. Stable success rate(SR)는 안정적인 성공 상태까지 간 비율이다. Latched stage completion rate(LSCR)는 선행 조건을 충족하고 도달한 단계에 점수를 남기므로 마지막에 실패해도 중간까지의 진척을 볼 수 있다. Efficiency는 성공한 시행에서 전문가와 policy가 완료까지 쓴 step 수를 비교한다. [Table 1, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6)

| Bench2Dex 시뮬레이션 · 양손 26개 과제 | 개발·실행 조건 | SR | LSCR | Efficiency | Score |
| --- | --- | --- | --- | --- | --- |
| GrimoDex | 과제 간 도구 공유, 촉각 피드백, 고정 코드 | 80.3% | 91.6% | 0.904 | 86.4 |
| PyRUA-Dex | 과제별 라이브러리, 촉각 피드백, 고정 코드 | 60.6% | 82.3% | 0.859 | 72.9 |
| TouchWAM-preview | 시연과 촉각을 사용한 학습 policy | 69.3% | 85.1% | 0.954 | 79.0 |
| UniTacWAM | 시연과 촉각을 사용한 학습 policy | 65.4% | 83.5% | 0.985 | 76.9 |

GrimoDex의 SR은 TouchWAM-preview보다 11.0%p 높았다. 성공한 실행에 한정한 효율은 UniTacWAM이 더 높았다. GrimoDex의 네 조건별 SR은 앞서 설명한 순서대로 79.5%, 80.0%, 82.1%, 79.8%였다. 저자들은 매번 장면을 다시 측정하는 절차가 조건별 편차를 줄였을 가능성을 제시한다. 같은 표의 GPT-6 Astra는 Full에서만 평가했고 기본 step 예산으로 과제당 10회, 10배 예산으로 과제당 3회 실행했다. 두 결과 모두 네 조건 평균과 바로 비교하기 어렵다. [Table 1, 6쪽](https://arxiv.org/pdf/2612.28344v1#page=6) · [§§4.2–4.4, 7쪽](https://arxiv.org/pdf/2612.28344v1#page=7)

과제당 200회의 공식 평가에서 최종 퍼즐 policy는 52.5%, 가장 높은 baseline은 9.0%로 43.5%p 차이가 났다. 망치에서는 GrimoDex 79.5%, 최고 baseline 88.0%로 순서가 뒤집혔다. 와인 잔의 균형을 잡는 과제는 31.5% 대 77.0%였다. 세 번째 잔을 놓거나 세 잔을 모두 제자리에 유지하는 단계에서 실패가 잦았다. GrimoDex가 단독 선두인 과제는 14개, 공동 선두는 2개였다. [Fig. 3과 §4.3, 7쪽](https://arxiv.org/pdf/2612.28344v1#page=7)

개발 방법을 비교하려면 [PyRUA-Dex가 한 과제 안에서 단계별 함수를 고르고 실패한 단계를 수정하는 과정](/paper/p/2611.33144/)을 함께 볼 만하다. 두 방법 모두 촉각을 쓰며 실행 중 언어 모델 호출 없이 코드로 동작한다. 둘 다 벤치마크의 시연 데이터셋을 쓰지 않았지만 GrimoDex의 퍼즐 탐색에는 공개 영상에서 얻은 힌트가 들어갔다. GrimoDex는 과제 사이에 도구도 공유한다. 전체 탐색은 주로 Opus 5.5를 붙인 Claude Code로 진행했고 저자들이 API 정가로 환산한 비용은 약 7,600달러다. 탐색 예산을 맞추거나 26개 과제 전체에서 공유만 끈 비교가 없어 SR 차이 19.7%p를 공통 라이브러리의 효과로 돌릴 수는 없다. [§§4.1–4.2, 7쪽](https://arxiv.org/pdf/2612.28344v1#page=7)

{% assign reuse = page.figures[3] %}
{% include paper-figure.html figure=reuse lang="ko" %}

어떤 절차가 다른 손으로 옮겨 갔는지는 코드 사용 기록에서 가장 잘 드러난다. 통조림을 내려놓을 때 explorer는 관절이 목표 각도를 따라오지 못하는 순간을 접촉으로 해석했다. 구현 담당 agent가 어떤 동작 구간에도 이 정지 조건을 붙일 수 있게 만들었다. 이후 다섯 손 기종의 여섯 과제가 이 기능을 썼다. 반면 특정 물체에 맞춰 한 손에서 찾은 grasp를 다른 손에 그대로 쓴 기록은 없었다. 공통 도구가 있어도 손별 정보는 중요했다. 감귤을 접시에 담을 때 physical layer가 있으면 64회 중 63회, 빼면 27회 성공했다. [Fig. 4와 Insight 1, 8쪽](https://arxiv.org/pdf/2612.28344v1#page=8) · [Fig. 5, 9쪽](https://arxiv.org/pdf/2612.28344v1#page=9)

## 추가 분석

다른 손에도 grasp 확인 절차를 쓰려면 의도한 위치에 접촉했는지 묻는 코드는 공유하고 예상 손끝 좌표는 손마다 기구학으로 다시 계산하는 설계를 가져올 만하다.

**한계(필자의 판단).** 퍼즐 사례는 접촉 신호가 왜 모호한지 보여 주지만 [여섯 가지 대조](https://arxiv.org/pdf/2612.28344v1#page=8)로는 판정에 쓰는 각 신호의 기여를 분리할 수 없다. [저자들은 실물 검증을 후속 과제로 남겼다](https://arxiv.org/pdf/2612.28344v1#page=11).

**확인 제안.** 같은 퍼즐 배치에서 grasp 궤적과 재시도 예산을 고정하고 패드 접촉만, 높이만, 둘을 함께 쓰는 세 판정 규칙을 비교해 윗면 접촉을 잘못 승인한 횟수와 퍼즐을 완성한 횟수를 함께 세어 보자.

### 관련 논문

- [AGenCode가 새로운 물체에서 손 제어 코드의 일반화를 평가하는 방식](/paper/p/2612.20951/)
- [AgentDexSpan이 물체 좌표계에 기술을 저장하는 방식](/paper/p/2612.10606/)
