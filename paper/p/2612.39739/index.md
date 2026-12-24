---
layout: paper-brief
nav_exclude: true
section: paper
title: "The Harness: One Agent Harness for Anything that Acts"
description: "When should a robot hand control to a VLA? One note in The Harness raised a stripped-down agent’s score on RoboDojo’s toast task from 16.2 to 52.5."
paper_id: arxiv:2612.39739
permalink: /paper/p/2612.39739/
comment_id: paper-2612.39739
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Sihan Xu", "Zilin Wang", "Hui Shen", "Zhengjie Xu", "Weiyang Jin", "Yuwei Niu", "Ye Li", "Jiechen Zhang", "Yinpei Dai", "Yunhao Luo", "Wenhao Chai", "Xuweiyi Chen", "Ziwei Liu", "Stella X. Yu"]
affiliations: ["University of Michigan", "Nanyang Technological University", "EPFL", "Princeton University", "University of Virginia", "LMMs-Lab"]
venue: "arXiv preprint (cs.AI, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39739v1
aliases: ["The Harness", "HarnessTree"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.39739v1
  - label: Code
    url: https://github.com/EvolvingLMMs-Lab/the-harness
summary: "A robot that cannot locate a toaster slot can still use a trained policy if it hands over control before moving. One note about that choice lifted a stripped-down agent’s score on make_toast from 16.2 to 52.5, while the full agent already knew the rule."
summary_ko: "토스터 투입구를 찾기 어려우면 팔을 움직이기 전에 학습된 policy에 작업을 맡긴다. 이 메모 한 개로 전략 지침을 뺀 agent의 토스트 만들기 점수가 16.2에서 52.5로 올랐지만 기본 Fast에는 이미 비슷한 지침이 있었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, contribution.system, artifact.toolkit, evalcoverage.multi-domain-evaluation, release.open-code, release.evaluation-code]
featured_tags: [system.rua, system.code-as-policy, agent.skill-library, bench.robodojo, execution.event-triggered-control]
conditions:
  - label: "Fast · DeepSeek V4.1 Flash writes Python, verifies results and routes skills under a 30-call budget"
    source: "Sections 3.1–3.4, Fig. 2, Tables 3 and 11, Apps. B–G"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, system.rua, system.hierarchical-policy, system.code-as-policy, action.policy-code, agent.code-generation, agent.tool-use, agent.self-verification, agent.replanning, role.planner, role.router, execution.closed-loop]
  - label: "RoboDojo simulation · Fast with Simate-beta · 42 tasks, seed 0"
    source: "Tables 4, 11 and 14–17, Apps. B, E and F"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, system.rua, family.vla, role.executor, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, scenario.tabletop, scenario.long-horizon, task.grasping, task.folding, task.pouring, task.insertion, task.button-pressing, task.pick-and-place]
    sensors: &robot_views
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "RoboDojo simulation · Simate-beta checkpoint as an episode-long skill from the start pose"
    source: "Sections 3.2 and 5, Table 11, Apps. B and F"
    tags: [methodrole.frozen-tool, evalenv.simulation, bench.robodojo, family.vla, role.controller, action.joint-position, action.gripper-command, datasource.robot-demonstrations]
  - label: "RoboDojo simulation · Simate-beta alone, published leaderboard average over three packs"
    source: "Tables 4, 14, 15 and 17, App. I"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
  - label: "RoboDojo simulation · Max, frozen Python skills with external SAM 3 and no runtime LLM or VLA · 34 non-Open tasks, seed 3"
    source: "Tables 5, 11, 18 and 19, Apps. B and E"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, system.code-as-policy, agent.skill-library, role.controller, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, scenario.long-horizon, task.folding, task.pouring, task.insertion, task.button-pressing]
    sensors: *robot_views
  - label: "RoboDojo simulation · R1 fixed skill menu with the learned policy · eight tasks, layouts 0–7"
    source: "Section 4.4, Tables 8 and 12, App. B"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, family.llm, family.vla, action.discrete-skill, agent.tool-use, metric.task-score, probe.controlled-ablation]
  - label: "RoboDojo simulation · R2 analytic programs without learned skills · eight tasks, layouts 0–7"
    source: "Section 4.4, Tables 8 and 12, App. B"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, family.llm, agent.code-generation, system.code-as-policy, metric.task-score, probe.controlled-ablation]
  - label: "RoboDojo simulation · weak Fast with and without a frozen note on insertion · 20 unseen layouts"
    source: "Section 4.6, Tables 10 and 12, App. O"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, role.router, agent.skill-library, probe.controlled-ablation, statistics.paired-trials, exposure.held-out, unseen.unseen-layout, task.insertion, task.grasping, task.button-pressing, metric.task-score]
  - label: "RoboDojo simulation · full Fast with and without two retained notes · 35 paired layouts"
    source: "Section 4.6 and Table 10"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, agent.skill-library, probe.controlled-ablation, statistics.paired-trials, exposure.held-out, unseen.unseen-layout, metric.task-score]
  - label: "RoboDojo simulation · scripted gripper descent with and without a stationary-motion guard"
    source: "Section 4.7 and Table 13"
    tags: [evalenv.simulation, bench.robodojo, eef.parallel-gripper, role.controller, execution.event-triggered-control, system.reactive-policy, goal.control-responsiveness, metric.latency, metric.cycle-time]
  - label: "Ubuntu virtual machine · OSWorld-Verified, Fast with GUI-Owl-1.5-32B · 361 tasks"
    source: "Sections 4.1–4.2, Tables 4 and 22, App. A"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, family.llm, agent.code-generation, agent.tool-use, protocol.automated-scoring, metric.success-rate]
  - label: "OSWorld-Verified · GUI-Owl-1.5-32B alone"
    source: "Tables 12 and 22"
    tags: [methodrole.baseline, evalenv.software-benchmark, protocol.automated-scoring, metric.success-rate]
  - label: "OSWorld-Verified · R2 programs without GUI policy"
    source: "Tables 8, 12 and 22"
    tags: [methodrole.ablation, evalenv.software-benchmark, agent.code-generation, protocol.automated-scoring, metric.success-rate]
  - label: "Minecraft · one full run on an unseen seed and a separate five-hazard reflex tree test"
    source: "Section 4.3, Tables 6 and 7, App. N"
    tags: [evalenv.software-benchmark, system.reactive-policy, execution.event-triggered-control, execution.asynchronous-inference, goal.control-responsiveness, scenario.long-horizon, metric.latency]
figures:
  - image: "/paper/p/2612.39739/images/fig2-control.png"
    alt:
      en: "Decision timelines for a learned policy, direct LLM control, a skill menu and The Harness"
      ko: "학습된 policy, LLM 직접 제어, skill 선택, The Harness에서 각 시점의 제어 주체를 비교한 그림"
    caption:
      en: "Read the strips from left to right. In (c) each skill needs a fresh LLM decision in black. In (d) the gray program and dotted policy can each run for many steps between decisions."
      ko: "시간 순서대로 검은 구간을 따라가 보자. (c)는 skill을 고를 때마다 LLM이 판단한다. (d)에서는 회색의 프로그램과 점무늬의 policy가 각각 여러 step을 맡을 수 있다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.39739v1#page=3"
  - image: "/paper/p/2612.39739/images/fig3-number-tiles.png"
    alt:
      en: "Arrows trace four tiles to the pads spelling 8510 above two code excerpts and the Simate-β timeline"
      ko: "숫자 타일 네 개로 8510을 만드는 화살표, 두 번의 LLM 응답과 Simate-β 실행 시간"
    caption:
      en: "The arrows mark placement times after handover. The simulator pauses for model calls, so the dotted policy interval uses a different clock. This example takes route C where Appendix B describes route B for Fast."
      ko: "화살표의 시간은 policy가 제어를 넘겨받은 뒤 타일을 놓은 시점이다. 모델을 호출하면 simulation이 멈추므로 점무늬 구간은 별도의 로봇 시간으로 읽는다. 이 예시는 C를 택하지만 부록 B의 Fast는 같은 과제를 B로 처리한다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.39739v1#page=7"
---

## At a Glance

- **Problem.** A robot policy can pour a liquid yet struggle to read a numbered card. Asking a language model to choose every motion makes each correction wait for a reply.
- **Contribution.** The Harness gives programs, learned policies and a language model distinct jobs on a robot, a desktop and in a game.
- **Novelty.** Programs decide when to delegate. Local rules can interrupt a skill, and an independent filter checks every command. Development runs can change the rules before evaluation.
- **Evidence.** In RoboDojo simulation, Fast scored 39.59 across 42 tasks against 33.95 for its learned policy alone. Both averaged 14.00 on making toast.
- **Limitation.** The much higher 72.12 belongs to Max, a different configuration tested on 34 tasks with one seed. Default Fast wrote no robot guards during evaluation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Why the first motion matters

A robot needs to put bread in a toaster. Its cameras show the appliance, but the segmentation tool cannot reliably locate the narrow slot. Should the robot keep looking for the opening, move the bread closer, or let a trained policy attempt the whole task? In The Harness, picking up the bread first can rule out delegation. Simate-β, the vision-language-action policy used in **Fast**, learned complete tasks from RoboDojo demonstrations. The runtime requires both arms at their starting pose and the original instruction for a fresh policy run. [§3.2](https://arxiv.org/pdf/2612.39739v1#page=7) · [Appendix B](https://arxiv.org/pdf/2612.39739v1#page=23)

The simulated ARX-X5 has two arms with parallel grippers. At 25 Hz the agent receives three RGB views from the head and both wrists, measured joint positions, both terminal link poses and the last gripper commands. Each side contributes six arm joints and one gripper joint to a 14-dimensional state. Commands also specify 14 joint targets. Camera calibration is available, while depth, simulator state, the task name and the success checker stay hidden. [Appendices A–B](https://arxiv.org/pdf/2612.39739v1#page=23) · [Robot profile](https://arxiv.org/pdf/2612.39739v1#page=26)

Fast gives DeepSeek V4.1 Flash up to 30 calls per episode. The language model writes Python using the instruction, recent views, a fresh state report, earlier programs, traces and unresolved events. Each skill runs within a region and a time limit until a stopping condition holds. Its trace includes the reason it ended, such as timeout or a rejected command. A local handler gets the first chance to resolve an event. A program ending or an unresolved event can prompt another model decision. [§§3.1–3.2](https://arxiv.org/pdf/2612.39739v1#page=6) · [Event handling](https://arxiv.org/pdf/2612.39739v1#page=8)

Before the first motion, the program can inspect the scene. The runtime checks the strategy against the instruction text and corrects choices that violate the routing rules. [Skill API](https://arxiv.org/pdf/2612.39739v1#page=25) · [Fast prompt and trace](https://arxiv.org/pdf/2612.39739v1#page=28)

- **B keeps the program in charge.** For a counted button press, the program can read a card and call `press` with the count. After a contact operation the cell ends and the agent gets a new measurement. The next decision can use the new scene to select another action, request verification or finish.
- **A or C hands both arms to Simate-β.** The handover cell can use the remaining episode budget of up to 5,400 seconds. Ordinary cells get 1,800. Later motion requests in the program are refused. Once the arms have moved, five seconds of stalling can end the initial run. If the episode remains active, the driver continues the policy with that stall check disabled. The language model gets no further turn. A finish request returns the arms home as required for most tasks. [Appendices A–B](https://arxiv.org/pdf/2612.39739v1#page=23)

### What a failed insertion can teach

The authors removed strategy advice, rules and the detailed policy description from Fast, cutting its prompt from roughly 31,000 to 10,000 characters. The models, tools, services and call budget stayed in place. On four development layouts this weaker agent never delegated the toast task and scored zero. In one exploration episode it spent its budget probing for the slot. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=16) · [Appendix O](https://arxiv.org/pdf/2612.39739v1#page=35)

The note that came out of this failure recommends using pick-and-place tools for a loose object the agent can locate. If insertion requires a slot that segmentation cannot resolve, it recommends handing over early. The note describes a failed attempt to get above the target as a warning sign. That advice can change the first motion on a later layout, when the arms are still at home. [Retained note](https://arxiv.org/pdf/2612.39739v1#page=36)

After each exploration episode that took at least one step the model could propose one addition, from a prompt note to executable code. A candidate had to produce at least two extra successes on six paired validation layouts. Across three rounds on three tasks in pack 0, only the toaster note survived out of 18 candidates. The authors froze the library by content hash before testing on pack 1. The insertion controller stayed fixed. Only the prompt gained a new instruction. [Validation procedure](https://arxiv.org/pdf/2612.39739v1#page=35) · [Table 10](https://arxiv.org/pdf/2612.39739v1#page=18)

### Which route did the number tiles take?

In one illustrated episode the model reads 8, 0, 1 and 5, computes 8510 and writes a program to locate the tiles. Its second call selects C. Simate-β places the digits at 3, 10, 14 and 20 seconds of robot time. The simulation pauses during the model calls. Yet the v1 Fast prompt and comparison protocol assign this very task to B. The paper does not explain the discrepancy, so the trace alone cannot account for Fast’s 25.30 points on this task. [Fig. 3](https://arxiv.org/pdf/2612.39739v1#page=7) · [Appendix B](https://arxiv.org/pdf/2612.39739v1#page=24) · [Appendix G](https://arxiv.org/pdf/2612.39739v1#page=28) · [Table 17](https://arxiv.org/pdf/2612.39739v1#page=31)

{% assign tiles = page.figures[1] %}
{% include paper-figure.html figure=tiles lang="en" %}

## Operating Conditions

### How much of the missing knowledge came back?

RoboDojo gives partial credit for progress on a 0–100 scale called Score. Success rate measures completion separately. The authors tested the weaker Fast with and without its frozen note and the full Fast on the same 20 unseen layouts of pack 1. The final column measures the fraction of the gap between weak and full Fast closed by adding the note. [Scoring](https://arxiv.org/pdf/2612.39739v1#page=10) · [Table 10](https://arxiv.org/pdf/2612.39739v1#page=18)

| Simulated task | Weak | With note | Full Fast | Gap closed |
| --- | ---: | ---: | ---: | ---: |
| Make toast | 16.2 | 52.5 | 57.5 | 88% |
| Press by number | 0.0 | 0.0 | 100.0 | 0% |
| General pickup | 60.0 | 70.0 | 70.0 | 100% |
| Mean Score | 25.4 | 40.8 | 75.8 | 31% |

On toast, the note recovered 36.3 of the missing 41.3 points. Model calls fell from 24.1 to 13.4 per episode. For the buttons, the critical rule was to confirm after each card. Waiting until the last card left the sequence wrong even with the correct counts. The authors had written that rule into full Fast. None of six proposals from failed attempts recovered it. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=17)

Starting from full Fast, the authors retained two notes and ran a separate comparison on 35 paired layouts. Mean Score moved from 37.4 to 37.6, with five improvements and seven regressions. The 75.8 in the table comes from a different sample. The leaderboard run used no added library. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=17)

### What changes between Fast and Max?

RoboDojo averages the capability categories equally, with 50 episodes per task in the full protocol. Fast used seed 0. The published Simate-β baseline averages three packs on the maintainers’ hardware. [Protocol](https://arxiv.org/pdf/2612.39739v1#page=10) · [Appendix I](https://arxiv.org/pdf/2612.39739v1#page=28)

| Evaluation | Comparison | Score and success rate |
| --- | --- | --- |
| Simulation, 42 tasks in five categories | Simate-β alone → Fast | 33.95 → 39.59 and 27.96% → 33.54%. Fast averaged 3.3 model calls per episode. [Tables 14–15](https://arxiv.org/pdf/2612.39739v1#page=29) |
| Simulation, 34 tasks excluding Open | Fast → Max, seed 3 for Max | 45.35 → 72.12 and 37.95% → 64.58%. [Table 5](https://arxiv.org/pdf/2612.39739v1#page=12) |

Across 42 tasks, Fast gained on 12 and tied on 30. The score for pressing by number rose from 0.67 to 88.00, while making toast stayed at 14.00 for both. The toast result in the library experiment measures recovery from removing instructions on a separate sample. [Table 17](https://arxiv.org/pdf/2612.39739v1#page=31)

On eight selected tasks Simate-β scored 41.6 and Fast 46.0 under the full protocol, with success rates of 30.7% and 33.8%. Programs without learned skills scored 10.7, including zeros on toast, pouring and packing. That last configuration used only layouts 0–7 of pack 0. The 35.3-point difference mixes a change of interface with a change of sample. [§4.4](https://arxiv.org/pdf/2612.39739v1#page=15) · [Table 8](https://arxiv.org/pdf/2612.39739v1#page=16)

Max uses the evaluator’s detailed instruction to select a frozen Python program. It still requests SAM 3 masks from an external service and controls joints in closed loop. The 26.77-point lead over Fast bundles all these changes with the removal of both runtime LLM and VLA calls. On toast its success rate fell from 28% on 25 standard layouts to 4% on 25 randomized layouts. The authors flag program selection, private early stopping and calibration priors as unresolved issues for Agent Track eligibility. [Table 11](https://arxiv.org/pdf/2612.39739v1#page=24) · [Table 18](https://arxiv.org/pdf/2612.39739v1#page=32) · [§5](https://arxiv.org/pdf/2612.39739v1#page=19)

### When a local response matters

A guard can stop a motion when its condition holds. It must finish in 20 ms without querying a model. A separate fixed shield rejects invalid commands such as a joint jump over 0.3 rad and passes valid ones unchanged. With no force sensing it cannot bound contact force. In a scripted descent the guard watched for two ticks without downward motion. It stopped the open gripper within two ticks of contact on all nine layouts. Without it, ten layouts ended on a blocked arm, a median 14 ticks later. Default Fast wrote no guards, so this test measures a capability outside its benchmark gains. [§3.2](https://arxiv.org/pdf/2612.39739v1#page=8) · [Table 13](https://arxiv.org/pdf/2612.39739v1#page=26) · [Shield limits](https://arxiv.org/pdf/2612.39739v1#page=27) · [Finding 2](https://arxiv.org/pdf/2612.39739v1#page=16)

On Ubuntu, programs could edit files directly. Across 361 OSWorld tasks, GUI-Owl alone earned 46.4%, programs alone 56.6% and Fast 59.4%. Fast used the GUI policy in only five episodes. [Table 22](https://arxiv.org/pdf/2612.39739v1#page=34) · [GUI calls](https://arxiv.org/pdf/2612.39739v1#page=13)

In one Minecraft run the median interval between reflex checks was 47 ms. The median model reply took 2.25 seconds. Across five hazards tested separately, the agent survived 0/50 trials with an empty tree, 23/50 with hand-written rules and 39/50 with rules developed during practice. Even the last tree lost all ten lava trials. [Game run](https://arxiv.org/pdf/2612.39739v1#page=14) · [Table 7](https://arxiv.org/pdf/2612.39739v1#page=15)

## Further Analysis

Logging the first decision alongside a failed insertion reveals whether the robot ever gave its existing controller a chance.

**Limitation (my reading).** The two library experiments differ in starting instructions, retained notes and evaluation layouts. How much would the same note help an agent that already has good advice? [Table 10](https://arxiv.org/pdf/2612.39739v1#page=18)

**Proposed check.** Run both starting prompts with and without the same toaster note on identical unseen layouts, recording handover before motion, calls and completion for each pair.

### Related Papers

- [How SEEK revises a grasp check during a RoboDojo attempt and retains the procedure](/paper/p/2611.33915/)
- [How InteractVLA lets an agent inspect a policy’s projected motion before revising its target](/paper/p/2611.22584/)
- [How BennuFork tests code revisions before freezing a controller that runs without an LLM](/paper/p/2612.07080/)
- [How Tripwire interrupts a moving policy and lets the agent rewrite the trigger](/paper/p/2611.27182/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 액체를 잘 따르는 policy도 카드에 적힌 숫자를 읽고 그만큼 버튼을 누르는 데는 약할 수 있다. 매 동작을 언어 모델이 고르면 작은 오차를 고칠 때도 응답을 기다려야 한다.
- **기여.** The Harness는 로봇, 데스크톱, 게임에서 프로그램과 학습된 policy, 언어 모델이 각각 어떤 판단을 맡을지 정한다.
- **Novelty.** 프로그램이 policy에 제어를 넘길 시점을 정한다. 상황에 따라 동작을 멈출 수 있는 규칙과 모든 명령을 검사하는 필터를 분리했다. 개발 중에는 실패 기록을 근거로 규칙을 보완할 수 있다.
- **검증.** RoboDojo simulation 42개 과제에서 Fast는 39.59점, Fast에 연결한 policy 단독 실행은 33.95점이었다. 토스트 만들기에서는 둘 다 14.00점이었다.
- **한계.** 72.12점은 설정이 다른 Max를 한 seed에서 34개 과제로 평가한 결과다. 기본 Fast는 로봇 평가 중 직접 guard를 작성하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 첫 동작이 중요한 이유

로봇이 식빵을 토스터에 넣어야 한다. 카메라에 토스터는 보이는데 물체의 영역을 찾는 segmentation 도구로는 좁은 투입구가 정확히 어디인지 알아내기 어렵다. 입구를 더 찾아볼까, 일단 식빵을 집어서 가까이 가져갈까, 아니면 처음부터 학습된 policy에 작업을 맡길까? The Harness에서 식빵부터 옮기면 세 번째 선택지가 사라질 수 있다. 기본 설정인 **Fast**에 연결한 vision-language-action policy Simate-β는 RoboDojo 시연에서 과제를 처음부터 끝까지 수행하는 법을 배웠다. 그래서 두 팔이 시작 자세에 있고 원래 지시문을 그대로 쓸 때만 이 policy를 새로 실행할 수 있다. [§3.2](https://arxiv.org/pdf/2612.39739v1#page=7) · [부록 B](https://arxiv.org/pdf/2612.39739v1#page=23)

Simulation에 쓰인 ARX-X5는 두 팔에 각각 parallel gripper가 달려 있다. 25 Hz로 머리와 양쪽 손목의 RGB 영상 세 장, 관절 위치 측정값, 양팔 끝 링크의 pose, 직전 gripper 명령을 받는다. 팔 하나당 관절 여섯 개와 gripper 관절 하나를 합쳐 전체 관절 상태는 14차원이다. 매번 내보내는 관절 목표값도 14차원이다. 카메라 보정값은 제공하지만 depth, simulator 내부 상태, 과제 이름과 성공 판정기는 agent가 볼 수 없다. [부록 A–B](https://arxiv.org/pdf/2612.39739v1#page=23) · [로봇 구성](https://arxiv.org/pdf/2612.39739v1#page=26)

Fast는 한 episode에서 DeepSeek V4.1 Flash를 최대 30번 호출한다. 모델은 지시문, 최근 영상과 새로 측정한 상태, 이전에 쓴 프로그램과 실행 기록, 아직 처리하지 못한 사건을 읽고 Python 코드를 쓴다. 프로그램 안에서 각 skill은 허용한 공간과 시간 안에서 종료 조건을 만날 때까지 동작한다. 시간이 다 됐는지, 명령이 거부됐는지 등 종료 이유가 실행 기록에 남는다. 사건이 생기면 우선 프로그램에 등록한 함수가 대응한다. 그 함수가 처리하지 못했거나 프로그램이 끝나면 모델에 다음 판단을 요청할 수 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.39739v1#page=6) · [사건 처리](https://arxiv.org/pdf/2612.39739v1#page=8)

첫 동작 전에 프로그램은 장면을 살펴볼 수 있다. 실행을 관리하는 runtime은 프로그램이 택한 전략을 지시문과 대조해 규칙에 어긋나는 선택을 바로잡는다. [Skill API](https://arxiv.org/pdf/2612.39739v1#page=25) · [Fast의 prompt와 실행 기록](https://arxiv.org/pdf/2612.39739v1#page=28)

- **B를 택하면 프로그램이 제어를 계속 맡는다.** 정해진 횟수만큼 버튼을 눌러야 한다면 카드에서 읽은 수를 `press`에 전달할 수 있다. 물체에 접촉하는 작업 한 번을 마치면 코드 실행을 끝내고 장면을 다시 관측한다. 다음 판단에서는 바뀐 장면을 보고 다른 동작을 고르거나, 검증을 요청하거나, 과제를 끝낼 수 있다.
- **A나 C를 택하면 양팔을 Simate-β에 맡긴다.** 일반 코드의 실행 시간은 1,800초로 제한되지만 policy에 넘기는 코드는 최대 5,400초인 episode의 남은 시간을 모두 쓸 수 있다. 이때 같은 프로그램에서 뒤이어 요청한 동작은 거부된다. 팔이 움직이기 시작한 다음 5초간 멈춰 있으면 첫 실행이 끝날 수 있다. 이때 episode가 남아 있으면 그 정지 조건을 해제하고 같은 policy를 계속 실행한다. 언어 모델이 다시 개입할 기회는 없다. 종료를 요청하면 대부분의 과제에서 요구하는 대로 양팔이 시작 자세로 돌아간다. [부록 A–B](https://arxiv.org/pdf/2612.39739v1#page=23)

### 투입구를 찾다 실패한 기록에서 무엇을 배웠을까?

저자들은 Fast의 prompt에서 전략 지침과 규칙, policy가 잘하는 일에 관한 설명을 덜어냈다. 약 31,000자였던 prompt가 10,000자 정도로 줄었다. 모델, 도구, 서비스와 호출 한도는 유지했다. 이 상태로 개발용 장면 네 개에서 토스트 만들기를 시키자 한 번도 policy에 맡기지 않았고 점수는 0이었다. 탐색 과정에서 한 번은 토스터 입구가 있을 법한 픽셀을 하나씩 짚어보다 호출 기회를 다 썼다. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=16) · [부록 O](https://arxiv.org/pdf/2612.39739v1#page=35)

이 실패에서 나온 메모는 두 가지 상황을 구별한다. 집어서 옮길 물체가 따로 놓여 있고 위치를 알아낼 수 있으면 기존 pick-and-place 도구를 쓴다. 반면 좁은 틈에 물체를 끼워 넣어야 하는데 segmentation으로 그 위치를 알기 어렵다면 일찍 policy에 맡긴다. 목표 지점 바로 위로 접근할 수 없다는 오류가 이런 문제의 단서다. 이 조언이 다음 시도에 영향을 줄 수 있는 시점은 두 팔이 아직 시작 자세에 있을 때다. [채택된 메모 전문](https://arxiv.org/pdf/2612.39739v1#page=36)

탐색 중 한 step이라도 실행한 episode가 끝나면 모델은 prompt에 넣을 메모부터 실행 가능한 코드까지 후보 한 개를 제안할 수 있다. 후보를 채택하려면 같은 검증 장면 여섯 개에서 기존 버전보다 적어도 두 번 더 성공해야 했다. Pack 0에서 세 과제로 세 차례 검증한 후보 18개 중 토스터 메모 하나만 남았다. 저자들은 내용의 해시를 기록해 library를 고정하고 pack 1에서 시험했다. 삽입 동작을 제어하는 controller는 그대로 두고 prompt에 지침 하나만 추가한 셈이다. [검증 절차](https://arxiv.org/pdf/2612.39739v1#page=35) · [표 10](https://arxiv.org/pdf/2612.39739v1#page=18)

### 숫자 타일은 누가 옮겼을까?

원문 그림 3에서 모델은 8, 0, 1, 5를 읽고 만들 수 있는 가장 큰 수가 8510이라고 판단한 뒤 타일 위치를 찾는 코드를 쓴다. 두 번째 호출에서 C를 선택한다. Simate-β가 타일을 차례로 놓은 시점은 로봇 시간으로 3초, 10초, 14초, 20초다. 모델을 호출하는 동안 simulation은 멈춘다. 그런데 v1의 Fast prompt와 비교 실험 설정은 이 과제를 프로그램이 맡는 B로 분류한다. 설명이 엇갈리는 이유는 밝히지 않아 이 장면만으로 Fast의 평균 25.30점을 설명하기 어렵다. [그림 3](https://arxiv.org/pdf/2612.39739v1#page=7) · [부록 B](https://arxiv.org/pdf/2612.39739v1#page=24) · [부록 G](https://arxiv.org/pdf/2612.39739v1#page=28) · [표 17](https://arxiv.org/pdf/2612.39739v1#page=31)

{% assign tiles = page.figures[1] %}
{% include paper-figure.html figure=tiles lang="ko" %}

## 실행 조건과 결과

### 지침을 뺀 뒤 벌어진 격차를 얼마나 줄였나?

RoboDojo는 과제 진행 정도에 따라 부분 점수를 주고 평균을 0–100점 척도의 Score로 표시한다. 과제를 끝까지 성공한 비율은 success rate로 따로 집계한다. 저자들은 지침을 줄인 Fast, 여기에 메모를 추가한 버전, 기본 Fast를 비교했다. 세 조건 모두 개발에 쓰지 않은 pack 1의 같은 장면 20개를 사용했다. 마지막 열은 메모를 추가해 기본 Fast와의 점수 차이를 얼마나 줄였는지 나타낸다. [채점 방식](https://arxiv.org/pdf/2612.39739v1#page=10) · [표 10](https://arxiv.org/pdf/2612.39739v1#page=18)

| Simulation 과제 | 지침 축소 | 메모 추가 | 기본 Fast | 격차 해소율 |
| --- | ---: | ---: | ---: | ---: |
| 토스트 만들기 | 16.2 | 52.5 | 57.5 | 88% |
| 숫자대로 버튼 누르기 | 0.0 | 0.0 | 100.0 | 0% |
| 지정 물체 집기 | 60.0 | 70.0 | 70.0 | 100% |
| 평균 Score | 25.4 | 40.8 | 75.8 | 31% |

토스트 만들기에서 메모 하나로 41.3점의 격차 중 36.3점을 만회했다. 모델 호출도 episode당 24.1회에서 13.4회로 줄었다. 버튼 과제에서는 카드 한 장을 처리할 때마다 확인 버튼을 눌러야 한다. 횟수를 정확히 세도 마지막 카드까지 기다렸다가 한 번만 확인하면 순서가 틀린다. 저자들은 이 규칙을 기본 Fast에 직접 적어 두었다. 실패 기록에서 나온 후보 여섯 개는 모두 이 규칙을 찾아내지 못했다. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=17)

기본 Fast에서 출발한 별도 실험에서는 메모 두 개를 남기고 장면 35개에서 메모 유무를 짝지어 비교했다. 평균 Score는 37.4에서 37.6으로 바뀌었다. 다섯 장면에서 점수가 올랐고 일곱 장면에서는 내려갔다. 이 35쌍은 위 표에서 75.8점을 받은 조건과 표본이 다르다. Leaderboard 평가에는 추가로 만든 library를 쓰지 않았다. [§4.6](https://arxiv.org/pdf/2612.39739v1#page=17)

### Fast에서 Max로 바꾸면 무엇이 달라지나?

RoboDojo 전체 평가에서는 과제당 50개 episode를 실행하고 각 평가 영역에 같은 가중치를 준다. Fast는 seed 0 결과다. Simate-β 단독 실행 수치는 benchmark 운영진의 장비에서 세 pack을 평가한 공개 평균이다. [평가 절차](https://arxiv.org/pdf/2612.39739v1#page=10) · [부록 I](https://arxiv.org/pdf/2612.39739v1#page=28)

| 평가 환경 | 비교 | Score와 success rate |
| --- | --- | --- |
| Simulation, 5개 영역 42개 과제 | Simate-β 단독 → Fast | 33.95 → 39.59점, 27.96% → 33.54%. Fast는 episode당 모델을 평균 3.3회 호출했다. [표 14–15](https://arxiv.org/pdf/2612.39739v1#page=29) |
| Simulation, Open을 제외한 34개 과제 | Fast → Max, Max는 seed 3 | 45.35 → 72.12점, 37.95% → 64.58%. [표 5](https://arxiv.org/pdf/2612.39739v1#page=12) |

42개 과제 중 Fast가 앞선 과제는 12개, 동점인 과제는 30개였다. 숫자대로 버튼 누르기는 0.67에서 88.00점으로 올랐고 토스트 만들기는 둘 다 14.00점이었다. 앞의 메모 실험은 별도 표본에서 지침을 제거해 낮아진 점수를 얼마나 회복하는지 측정했다. [표 17](https://arxiv.org/pdf/2612.39739v1#page=31)

따로 고른 여덟 과제의 전체 평가 평균은 Simate-β 단독 41.6점, Fast 46.0점이었다. Success rate는 각각 30.7%, 33.8%였다. 학습된 skill을 뺀 프로그램은 10.7점이었고 토스트 만들기, 따르기, 포장하기에서 0점을 받았다. 이 마지막 조건은 pack 0의 0–7번 장면만 사용했다. 35.3점의 격차에는 실행 방식과 평가 표본의 차이가 함께 들어 있다. [§4.4](https://arxiv.org/pdf/2612.39739v1#page=15) · [표 8](https://arxiv.org/pdf/2612.39739v1#page=16)

Max는 평가기가 주는 상세 지시문에 따라 미리 고정한 Python 프로그램을 고른다. 외부 서비스에서 SAM 3의 mask를 받아 관절을 closed loop로 제어한다. 평가 중 LLM과 VLA 호출은 모두 0회다. Fast와의 26.77점 차이에는 이 변화들이 함께 반영됐다. 토스트 만들기의 success rate는 기본 장면 25개에서 28%, 무작위 장면 25개에서 4%였다. 저자들은 과제별 프로그램을 선택하는 방식, 자체 조기 종료 조건과 사전 보정 정보가 Agent Track 기준에 부합하는지는 검증하지 못했다고 밝혔다. [표 11](https://arxiv.org/pdf/2612.39739v1#page=24) · [표 18](https://arxiv.org/pdf/2612.39739v1#page=32) · [§5](https://arxiv.org/pdf/2612.39739v1#page=19)

### 모델 응답을 기다리지 않고 멈출 수 있는 조건

Guard는 현재 관측이 정해 둔 조건을 만족하면 동작을 멈춘다. 모델을 호출하지 않고 20 ms 안에 판단을 마쳐야 한다. 별도의 고정 필터인 shield는 한 번에 관절 목표가 0.3 rad 넘게 뛰는 등의 명령을 거부하고 유효한 명령은 그대로 통과시킨다. 힘을 측정하지 않아 접촉력이 한도 안에 있는지는 보장할 수 없다. 열린 gripper를 내리는 별도 실험에서는 두 제어 주기 동안 더 내려가지 않으면 멈추도록 guard를 설정했다. 아홉 장면 모두 접촉 후 두 주기 안에 멈췄다. Guard가 없는 열 장면에서는 팔이 막혔다고 판정할 때까지 중앙값으로 14주기 더 걸렸다. 기본 Fast가 로봇 평가에서 작성한 guard는 없으므로 이 실험의 효과를 benchmark 점수 상승으로 연결할 수 없다. [§3.2](https://arxiv.org/pdf/2612.39739v1#page=8) · [표 13](https://arxiv.org/pdf/2612.39739v1#page=26) · [Shield 설정](https://arxiv.org/pdf/2612.39739v1#page=27) · [Finding 2](https://arxiv.org/pdf/2612.39739v1#page=16)

Ubuntu에서는 프로그램이 파일을 직접 편집할 수 있다. OSWorld 361개 과제에서 GUI-Owl 단독은 46.4%, 프로그램만 쓴 조건은 56.6%, Fast는 59.4%였다. Fast가 GUI policy를 호출한 건 다섯 episode뿐이었다. [표 22](https://arxiv.org/pdf/2612.39739v1#page=34) · [GUI 호출](https://arxiv.org/pdf/2612.39739v1#page=13)

Minecraft 한 판에서 위험에 반응하는 규칙을 모은 reflex tree가 상황을 확인하는 주기는 중앙값 47 ms, 모델 응답은 중앙값 2.25초였다. 다섯 종류의 위험을 따로 시험했을 때 규칙이 비어 있으면 50번 중 생존한 경우가 없었다. 사람이 작성한 규칙으로는 23번, 연습 중 보완한 규칙으로는 39번 생존했다. 마지막 조건도 용암에 빠진 열 번은 모두 실패했다. [게임 실행 기록](https://arxiv.org/pdf/2612.39739v1#page=14) · [표 7](https://arxiv.org/pdf/2612.39739v1#page=15)

## 추가 분석

삽입에 실패했을 때 최종 결과와 첫 동작을 고른 이유를 함께 기록해 두면, 기존 controller에 작업을 맡길 기회가 있었는지부터 확인할 수 있다.

**한계(필자의 판단).** 두 library 실험은 시작 지침과 채택한 메모, 평가 장면이 모두 다르다. 이미 지침이 충분한 agent에게 같은 메모를 주면 얼마나 도움이 될까? [표 10](https://arxiv.org/pdf/2612.39739v1#page=18)

**확인 제안.** 두 시작 지침에 각각 같은 토스터 메모를 넣고 뺀 네 조건을 처음 보는 동일한 장면에서 비교하고, 첫 동작 전 제어를 넘겼는지와 모델 호출 수, 과제 성공 여부를 짝지어 기록해 보자.

### 관련 논문

- [SEEK가 RoboDojo 실행 중 파지 판정 규칙을 고쳐 다음 시도에 쓰는 과정](/paper/p/2611.33915/)
- [InteractVLA가 예상 동작을 영상에 투영해 agent가 목표를 수정하는 방식](/paper/p/2611.22584/)
- [BennuFork가 LLM 없이 실행할 controller를 고정하기 전에 코드 수정안을 검증하는 방법](/paper/p/2612.07080/)
- [Tripwire가 실행 중인 policy를 멈추고 agent가 중단 조건을 다시 쓰는 과정](/paper/p/2611.27182/)
