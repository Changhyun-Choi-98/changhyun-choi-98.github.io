---
layout: paper-brief
nav_exclude: true
section: paper
title: "Physical RSI Gym: An Evaluation Framework for Physical Recursive-Self-Improvement"
description: "On LIBERO-PRO, ASPIRE with DeepSeek went from 36.9 points ahead to 22.0 behind. Physical RSI Gym retests the original task to measure forgetting."
paper_id: arxiv:2612.50975
permalink: /paper/p/2612.50975/
comment_id: paper-2612.50975
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Fan Yang", "Junsong Wu", "Yihui Cai", "Chenyang Fu", "Ruiyuan Zhang", "Xianyang Liu", "Ge Yan", "Qian Feng", "Xinyang Han", "Jiankai Sun", "Guanchu Wang", "Boyi Li", "Tianyu Shi", "Zhenya Lin", "Guang Chen", "Weinan Zhang", "Xia Hu", "Jun Wang", "Shangding Gu"]
affiliations: ["Shanghai Jiao Tong University", "Pegasus AI", "UC Berkeley", "Stanford University", "Shanghai AI Lab", "CUHK", "McGill University", "Orphlux", "Tongji University", "UCL"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50975v1
aliases: ["Physical RSI Gym", "Physical Recursive Self-Improvement", "ASPIRE", "HarnessPAI", "RPent", "EmbodiedEvo", "ReWeave", "Zetta", "ESI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50975v1
  - label: GitHub
    url: https://github.com/SAIL-Research-Lab/RSI-Gym
summary: "ASPIRE with DeepSeek started 36.9 percentage points ahead on new LIBERO-PRO tasks after prior practice, yet finished 22.0 points behind a copy that went straight to those tasks. Physical RSI Gym tests both copies again after practice and sends the experienced one back to its original task."
summary_ko: "LIBERO-PRO에서 선행 과제를 연습한 ASPIRE와 DeepSeek 조합은 새 과제의 첫 평가에서 36.9%p 앞섰지만, 양쪽이 새 과제를 연습한 뒤에는 22.0%p 뒤졌다. Physical RSI Gym은 두 버전의 격차를 연습 전후로 재고 선행 과제에 돌아가 이전 성과가 남았는지도 확인한다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.benchmark, contribution.system, contribution.empirical-analysis, artifact.evaluation-protocol, artifact.toolkit, system.rua, goal.generalization, evalcoverage.multi-task-evaluation]
featured_tags: [artifact.evaluation-protocol, transfer.cross-task-transfer, system.rua, bench.libero-pro, bench.robodojo]
conditions:
  - label: "LIBERO-PRO · single-arm manipulation · eight tasks in four pairs · both transfer directions and source retests"
    source: "§§4–5, Tables 4–5, A1–A2, Figs. 3–4"
    tags: [evalenv.simulation, bench.libero-pro, armcount.single-arm, task.grasping, task.pick-and-place, object.articulated-object, scenario.multi-stage, transfer.cross-task-transfer, probe.re-evaluation, exposure.zero-shot, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · bimanual manipulation · six tasks in three pairs · 58 completed directions"
    source: "§§4–5, Tables 4–5, A1–A2, Figs. 3–4"
    tags: [evalenv.simulation, bench.robodojo, armcount.bimanual, task.grasping, scenario.multi-stage, transfer.cross-task-transfer, probe.re-evaluation, exposure.zero-shot, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "ASPIRE and HarnessPAI · code as policy · program and code package snapshots on both benchmarks"
    source: "§§3.1, 4.1, 5.1, Tables 2, 4–5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, bench.robodojo, family.llm, system.code-as-policy, agent.code-generation, agent.skill-library, action.policy-code, mechanism.iterative-refinement, transfer.cross-task-transfer, metric.success-rate]
  - label: "RPent and ReWeave · agent as policy · strategy memory and harness snapshots on both benchmarks"
    source: "§§3.1, 4.1, 5.1, Tables 2, 4–5, Appendix A.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, bench.robodojo, family.llm, agent.tool-use, execution.closed-loop, transfer.cross-task-transfer, metric.success-rate]
  - label: "EmbodiedEvo · agent as policy · skills and lessons on RoboDojo"
    source: "Tables 2, 4–5, Appendix A.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, family.llm, agent.skill-library, execution.closed-loop, transfer.cross-task-transfer, metric.success-rate]
  - label: "Zetta · critic and recovery skill updates with agent and learned policy on LIBERO-PRO"
    source: "Tables 2, 4–5, Appendix A.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, role.critic, agent.failure-recovery, family.llm, transfer.cross-task-transfer, metric.success-rate]
  - label: "ESI · VLA checkpoint updates on RoboDojo · single-task evaluation only"
    source: "Tables 2, 4, Appendix A.2"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robodojo, action.policy-weights, evalcoverage.single-task-evaluation, metric.success-rate]
  - label: "Deployment cost estimates · common task subsets · 10 and 100 deployments"
    source: "Fig. 5, §6.1, Appendix A.2, Eq. 10"
    tags: [evalenv.simulation, bench.libero-pro, bench.robodojo, goal.compute-efficiency, metric.success-rate]
figures:
  - image: "/paper/p/2612.50975/images/fig1-overview.png"
    alt:
      en: "Seven methods connect to shared services and three benchmarks above plots of progress, transfer and cost."
      ko: "일곱 방법과 공통 서비스, 세 benchmark 아래에 개선 추이와 과제 간 transfer, 비용을 그린 도식"
    caption:
      en: "Follow the red curve in the middle plot. It starts above the copy without prior practice but ends below it. The three labeled gaps average eight LIBERO-PRO directions for ASPIRE with DeepSeek."
      ko: "아래 가운데 그래프에서 빨간 선은 선행 연습이 없는 점선보다 높게 출발해 더 낮게 끝난다. 표시된 격차 세 개는 ASPIRE와 DeepSeek 조합의 LIBERO-PRO 여덟 방향 평균이다."
    locator: "Fig. 1, p. 2"
    source: https://arxiv.org/pdf/2612.50975v1#page=2
  - image: "/paper/p/2612.50975/images/fig3-transfer.png"
    alt:
      en: "Four saved versions connected by solid practice arrows and dashed comparisons on source and target tasks."
      ko: "저장한 네 버전을 실선으로 잇고 선행 과제와 새 과제의 평가 대상을 점선으로 표시한 도식"
    caption:
      en: "Read the dashed arrows across the top and bottom for the target gap before and after practice. The vertical comparison on the right tests the original task again."
      ko: "위아래 가로 점선은 새 과제를 연습하기 전과 후의 두 버전 간 격차다. 오른쪽 세로 점선에서 선행 과제를 다시 평가한다."
    locator: "Fig. 3, p. 8"
    source: https://arxiv.org/pdf/2612.50975v1#page=8
  - image: "/paper/p/2612.50975/images/fig4-transfer-matrices.png"
    alt:
      en: "Sustainability and instability by best gain, then two heatmaps pairing forward transfer with retention and with improvement transfer."
      ko: "최고 성적의 향상 폭별 지속성과 불안정성, forward transfer를 기존 능력 유지 및 추가 향상과 각각 비교한 두 heatmap"
    caption:
      en: "Each heatmap uses its own full sample. The upper left cell in (b) counts 10 of 95 directions with an initial lead and later forgetting. In (c) it counts 44 of 138 with a lead that shrinks."
      ko: "각 heatmap 전체가 분모다. 왼쪽 위 칸은 (b)에서 첫 평가에 앞서고도 이전 성적이 떨어진 10/95, (c)에서 첫 격차가 줄어든 44/138을 뜻한다."
    locator: "Fig. 4, p. 11"
    source: https://arxiv.org/pdf/2612.50975v1#page=11
---

## At a Glance

- **Problem.** A robot can start a new task ahead of an unpracticed copy and lose that lead as both revise their code.
- **Contribution.** Physical RSI Gym tracks successive versions of seven robot-use agents and tests how much they retain after switching tasks.
- **Novelty.** Two copies practice the same target. The difference between their gains measures what prior experience adds during practice, separately from what it adds on arrival.
- **Evidence.** Across LIBERO-PRO and RoboDojo simulations, prior experience helped both the initial score and the subsequent gain in 8 of 138 transfer directions.
- **Limitation.** A high starting score leaves little room to improve. The analysis also stops at pairs of tasks.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### From turning on the stove to placing the moka pot

The Long pair in LIBERO-PRO starts with a knob. Task A asks a simulated arm to turn on the stove. Task B keeps that operation and adds placing a moka pot. A program that already turns the knob could give the robot a head start on B. Can the robot also work out the extra step more effectively? If it revises the program for the pot, can it still turn on the stove when that is the entire instruction? Each question requires a different comparison. [Table A1](https://arxiv.org/pdf/2612.50975v1#page=20)

In physical recursive self-improvement (RSI), a robot-use agent uses feedback from execution to change the system that attempts the task next. The authors distinguish the models, the **harness** of programs, instructions, tools and memory that coordinates them, and the procedure that proposes and checks revisions. For **Code as Policy**, a generated program runs the robot. For **Agent as Policy**, the agent reads observations and chooses actions or tools during the episode. A learned policy can also produce actions directly. Requiring every method to submit a new program would miss changes to memory or model weights. [§3.1 and Table 2](https://arxiv.org/pdf/2612.50975v1#page=5)

Follow the program route with ASPIRE. A method adapter translates its execution request for the Robot Server. A policy executor sends actions through a benchmark wrapper, which returns observations and feedback and keeps the benchmark’s own success rule. Among twelve shared services, a program can request a grasp pose from a point cloud and mask, then a trajectory from start and goal states. The paper lists these interfaces but gives no per-call trace for the pot, camera layout or common tactile input across methods. The experiment tests what survives each revision at the task level. [Fig. 2](https://arxiv.org/pdf/2612.50975v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.50975v1#page=7)

The agent gathers feedback on training episodes and can check a proposed change on validation episodes. The gym automatically evaluates new code and code packages. Agents that act online submit revisions through a tool called `propose`. Validation also triggers an independent evaluation. Each time, the evaluator restores the submitted artifact in a fresh session and scores it on held-out episodes. ASPIRE supplies an executable program, RPent saves strategy memory and ESI supplies a vision-language-action policy checkpoint. The fresh session removes the preceding conversation while preserving the artifact under test. [§§3.2–4.1](https://arxiv.org/pdf/2612.50975v1#page=7) · [Submission rules](https://arxiv.org/pdf/2612.50975v1#page=8)

### Four versions and three comparisons

{% assign transfer_diagram = page.figures[1] %}
{% include paper-figure.html figure=transfer_diagram lang="en" %}

Keep the initial system and a version that has practiced A. First score both on B before either has practiced it. The experienced copy’s lead in success rate is **forward transfer** (FWT). Next let each copy practice B independently, saving the two final versions. Their gap on B in the same order is **adaptive gain** (AG). Subtract the initial gap from the final gap to obtain **improvement transfer** (AG − FWT). This gives the extra percentage points the experienced copy gained during B practice. [Fig. 3](https://arxiv.org/pdf/2612.50975v1#page=8) · [Eqs. 7–9](https://arxiv.org/pdf/2612.50975v1#page=10)

To measure forgetting, the evaluator gives the stove-only instruction to the experienced copy both before and after it practices placing the pot. The later score minus the earlier one is **backward transfer** (BWT). A negative value shows a loss on A. Even if both copies finish B with identical scores, either outcome on A remains possible. Reversing the order tests a different question, whether practicing the longer sequence helps with the shorter instruction.

There is a useful boundary case on the stove itself. Under both LLM settings, Zetta passed 15 of 15 stove-only tests with an unchanged policy and zero LLM tokens. One evaluation therefore supplies both its initial and final score on that task. This establishes successful execution with no measurable room for improvement. The paper gives the transfer results as averages across directions, so the figure for ASPIRE below cannot tell us what its knob routine did on this pair alone. [Appendix A.2](https://arxiv.org/pdf/2612.50975v1#page=21) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

The authors cap each training or evaluation episode at 1,000 robot steps and 4,800 seconds. A timeout or a policy execution error counts as a failure. An infrastructure interruption with no assigned outcome drops out. Each task and version contributes a success rate over 15–26 scored episodes. The authors weight tasks or directions equally within a benchmark. A direction specifies the source, target, method and LLM setting. Consequently, trying another LLM on the same stove pair adds observations without adding new tasks. [§5.1](https://arxiv.org/pdf/2612.50975v1#page=11) · [Appendix A.2](https://arxiv.org/pdf/2612.50975v1#page=20)

## What the Benchmark Reveals

### Where a 36.9-point lead went

The gym supports three benchmarks, including robosuite. The reported comparison uses eight single-arm tasks from LIBERO-PRO and six bimanual tasks from RoboDojo. Each method runs with a flagship model from its original family and with the common DeepSeek-V4.1-Flash model. The following rows keep ASPIRE and DeepSeek fixed. Both copies get to adapt to the target, a step beyond [ASPIRE’s test with one frozen program per unseen long task](/paper/p/2607.00272/). [§5.1](https://arxiv.org/pdf/2612.50975v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

| Simulation · ASPIRE with DeepSeek | Target success without prior practice | Target success with prior practice | Initial → final lead (pp) | Source retest and BWT |
| --- | --- | --- | --- | --- |
| LIBERO-PRO · 8 directions | 0.6% → 91.1% | 37.5% → 69.0% | +36.9 → −22.0 | 38.7% (−52.4 pp) |
| RoboDojo · 6 directions | 3.0% → 35.7% | 15.6% → 52.2% | +12.5 → +16.5 | 54.4% (+18.7 pp) |

On LIBERO-PRO the experienced copy improved from 37.5% to 69.0% while its lead reversed. The copy that started at 0.6% gained more points over the full adaptation period. The difference in gains was −58.9 points, which explains how a rising success rate can coincide with negative improvement transfer. The separate loss of 52.4 points occurred on the original tasks. On RoboDojo the experienced copy widened its lead by 4.0 points and gained on the source retest as well. Table 5 averages each effect before rounding, which accounts for small discrepancies when subtracting the displayed scores. [Fig. 1 and footnote](https://arxiv.org/pdf/2612.50975v1#page=2) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

### How much room did each copy have?

The full comparison includes 80 LIBERO-PRO and 58 RoboDojo directions. ESI contributes only single-task scores. ReWeave with DeepSeek completed four of six RoboDojo directions, missing Stack Blocks to Stack Bowls and General Pickup to Classify Objects. In the pooled sample, prior practice raised the initial target score in 53 of 138 directions. The lead shrank in 44 of those 53, or 83.0%. An experienced copy can lose part of a lead and still finish ahead. [§5.2](https://arxiv.org/pdf/2612.50975v1#page=12) · [Appendix A.2](https://arxiv.org/pdf/2612.50975v1#page=20)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

A copy starting at 90% can gain at most ten points. One starting at 50% can gain fifty. As an illustration, reaching 95% and 70% respectively gives the first copy only five points against twenty, yet it closes half of its remaining gap against two fifths. The authors apply this calculation to each copy using its final score, retaining negative gains when performance falls. Eleven experienced copies started at 100%, making division by the remaining gap impossible. The authors exclude those directions from both columns below. [Eq. 11](https://arxiv.org/pdf/2612.50975v1#page=21) · [Table A3](https://arxiv.org/pdf/2612.50975v1#page=22)

| Positive initial lead and room to improve | Smaller absolute gain with experience | Smaller fraction of gap closed with experience |
| --- | --- | --- |
| LIBERO-PRO · 20 directions | 80.0% | 30.0% |
| RoboDojo · 22 directions | 77.3% | 68.2% |
| Combined · 42 directions | 78.6% | 50.0% |

On the same 42 directions, the experienced copy gained fewer percentage points in 33 and closed a smaller fraction of its remaining gap in 21. I converted the reported 78.6% to a count using the 42 eligible directions. The split changes most on LIBERO-PRO. Mean normalized improvement transfer remains negative on both benchmarks, at −0.112 and −0.422 respectively. The size of a loss matters to the mean even when fewer than half the directions show a loss. Both scores depend on estimated starting rates and how many resources each copy used. [Table A3](https://arxiv.org/pdf/2612.50975v1#page=22)

### Which gains survived the next change?

To measure forgetting, the authors select 95 directions with a source gain and valid forward and backward comparisons. In 32.6% the agent lost ground on the source after target practice. In 12.6% source practice hurt initial performance on the target, which the authors treat as a sign of task-specific overfitting. Among the 42 directions in this sample with positive forward transfer, 23.8% showed forgetting. This second group of 42 requires source improvement. The earlier group of 42 requires room to improve on the target. [Fig. 4b](https://arxiv.org/pdf/2612.50975v1#page=11) · [§5.2](https://arxiv.org/pdf/2612.50975v1#page=12)

Losses also occur before any task switch. Across 81 runs with at least two evaluated updates, 54 had a lower score than the preceding version at least once. Each run counts once even if it recovers. For example, on LIBERO-PRO, HarnessPAI with GPT-6.2 Astra and with DeepSeek both finished at 99.2% and closed 0.992 of the initial gap at their best. Their improvement sustainability scores were 0.223 and 0.375, and their instability scores were 0.000 and 0.080. [Table 4](https://arxiv.org/pdf/2612.50975v1#page=9) · [Table A2](https://arxiv.org/pdf/2612.50975v1#page=21)

Sustainability samples two positions along the robot-step budget and asks how much of the gap left at the earlier point the best score closes by the later one, relative to the run’s overall gain. A long plateau yields many intervals with zero improvement. Instability weights the gap between each submitted version and the best so far by the steps spent producing that version. DeepSeek’s larger values on both measures are compatible with continued advances punctuated by setbacks. RPent and EmbodiedEvo have one evaluated update per run, so Table 4 leaves both measures blank. [Eqs. 4–6](https://arxiv.org/pdf/2612.50975v1#page=8)

The choice of budget also matters. The authors record development steps and LLM tokens separately, excluding held-out scoring. For repeated deployment they add the number of episodes times the final policy’s mean tokens per episode to the development total. On the common task subsets, agents that decide online account for 71.4% of configurations on the success versus robot-step frontier. Their share falls to 25% with estimated token use for ten deployments and zero for a hundred. A generated program can run repeatedly without another model call. [Fig. 5](https://arxiv.org/pdf/2612.50975v1#page=12) · [§6.1](https://arxiv.org/pdf/2612.50975v1#page=13) · [Eq. 10](https://arxiv.org/pdf/2612.50975v1#page=21)

## Further Analysis

I would keep a copy that goes straight to the target alongside every revised program, then retest the original instruction before accepting a change. That adds a retention check to [RoboRSIBench’s comparison of prerequisite practice and direct practice](/paper/p/2612.25122/).

**Limitation (authors).** The paired trials leave open how much survives a longer sequence of tasks. [§7](https://arxiv.org/pdf/2612.50975v1#page=14)

**Proposed check.** After the stove and pot, add a third task, match robot steps for each new task, and retest all earlier instructions on the same held-out starts after each revision to locate the first lost success.

### Related Papers

- [How RUA-Arena tests a frozen harness under six changes to a practiced task](/paper/p/2612.37516/)
- [How clearing dialogue after a slip changes recovery within one episode in When Should Robot-Use Agents Forget?](/paper/p/2612.41181/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 선행 경험이 있는 로봇이 새 과제에서 처음에는 앞서도, 양쪽이 코드를 고치다 보면 그 격차가 사라질 수 있다.
- **기여.** Physical RSI Gym은 일곱 가지 robot-use agent의 버전별 성적을 추적하고 과제를 바꾼 뒤에도 이전 능력이 얼마나 남는지 확인한다.
- **Novelty.** 선행 경험만 다른 두 버전이 같은 목표 과제를 연습한다. 각 버전의 향상 폭을 비교하면 첫 평가에서 얻은 이득과 연습 도중 얻은 이득을 구분할 수 있다.
- **검증.** LIBERO-PRO와 RoboDojo simulation에서 선행 경험 덕에 첫 점수와 추가 향상 폭이 모두 커진 경우는 138개 전이 방향 중 8개였다.
- **한계.** 첫 점수가 높으면 더 올릴 수 있는 폭이 작다. 과제도 두 개씩 묶어 평가했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 가스레인지를 켜고 모카포트를 올리기까지

LIBERO-PRO의 Long 과제 쌍에서 먼저 눈여겨볼 것은 가스레인지 손잡이다. 과제 A에서는 시뮬레이션 속 로봇 팔이 손잡이를 돌려 불을 켜면 된다. 과제 B에서는 불을 켜고 모카포트까지 올려야 한다. 이미 손잡이를 돌릴 줄 아는 프로그램이라면 B를 처음 시도할 때 유리할 수 있다. 그렇다면 모카포트를 올리는 동작도 더 잘 익힐까? 모카포트에 맞춰 프로그램을 고친 뒤에도 불만 켜라는 지시를 제대로 수행할까? 세 질문에 답하려면 각각 다른 버전을 비교해야 한다. [Table A1](https://arxiv.org/pdf/2612.50975v1#page=20)

Physical recursive self-improvement(RSI)에서는 로봇을 도구로 쓰는 agent가 실행 중 얻은 피드백을 바탕으로 다음 시도에 쓸 시스템을 고친다. 저자들은 시스템을 모델, **harness**, 수정안을 내고 검증하는 절차로 나눈다. Harness는 모델을 실제로 작동시키는 프로그램과 지시문, 도구, 기억을 묶어 가리킨다. **Code as Policy**에서는 미리 생성한 프로그램이 로봇을 제어한다. **Agent as Policy**에서는 agent가 episode 도중에도 관측을 읽고 다음 행동이나 도구를 고른다. 학습한 policy가 직접 행동을 낼 수도 있다. 모든 방법에 새 프로그램을 제출하라고 하면 기억이나 모델 가중치가 바뀌는 경우를 놓친다. [§3.1과 Table 2](https://arxiv.org/pdf/2612.50975v1#page=5)

프로그램을 만드는 ASPIRE를 예로 들어 보자. Method adapter가 ASPIRE의 실행 요청을 Robot Server가 받는 형식으로 바꾼다. 서버의 policy executor가 benchmark wrapper를 거쳐 환경에 행동을 보내면 관측과 피드백이 돌아온다. Wrapper는 각 benchmark의 성공 판정 규칙을 유지한다. 프로그램은 필요에 따라 공통 서비스 열두 개 중에서 point cloud와 mask로 물체를 쥘 자세를 구하거나 시작·목표 상태로부터 이동 경로를 구하는 기능을 호출할 수 있다. 논문은 이 인터페이스를 설명하지만 모카포트 과제에서 실제 호출한 순서, 카메라 배치, 방법에 공통으로 제공한 촉각 입력은 명시하지 않는다. 여기서 확인할 수 있는 것은 수정 전후 과제 수행 성적이다. [Fig. 2](https://arxiv.org/pdf/2612.50975v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.50975v1#page=7)

Agent는 training episode에서 피드백을 얻고 validation episode에서 수정안을 시험할 수 있다. Gym은 새 코드나 코드 묶음이 생기면 자동으로 평가한다. 실행 중에도 행동을 선택하는 agent는 `propose`라는 도구로 새 버전을 제출한다. Validation을 실행해도 해당 버전의 독립 평가가 시작된다. 평가기는 제출물을 매번 새 세션에 복원하고 연습에 쓰지 않은 held-out episode에서 채점한다. ASPIRE가 저장하는 것은 실행 가능한 프로그램이고, RPent는 전략에 관한 기억을, ESI는 vision-language-action policy의 checkpoint를 저장한다. 세션을 새로 열면 직전 대화에서 얻은 힌트가 사라지고, 평가하려는 버전이 명시적으로 저장한 정보는 남는다. [§§3.2–4.1](https://arxiv.org/pdf/2612.50975v1#page=7) · [제출 규칙](https://arxiv.org/pdf/2612.50975v1#page=8)

### 저장한 네 버전에서 세 가지 격차를 읽는 법

{% assign transfer_diagram = page.figures[1] %}
{% include paper-figure.html figure=transfer_diagram lang="ko" %}

먼저 초기 시스템과 A를 연습한 버전을 각각 보관한다. 둘 다 B를 연습하기 전에 B에서 평가한다. A를 연습한 쪽이 success rate에서 얼마나 앞서는지 나타낸 값이 **forward transfer**(FWT)다. 이제 두 버전이 각자 B를 연습하고 마지막 버전을 하나씩 더 남긴다. B에서 두 최종 버전의 success rate를 같은 순서로 빼면 **adaptive gain**(AG)이 나온다. 여기서 첫 격차를 빼면 **improvement transfer**(AG − FWT)가 된다. A를 연습한 쪽이 B를 연습하는 동안 몇 %p 더 올랐는지 보여 주는 값이다. [Fig. 3](https://arxiv.org/pdf/2612.50975v1#page=8) · [식 7–9](https://arxiv.org/pdf/2612.50975v1#page=10)

망각을 확인할 때는 선행 경험이 있는 쪽에 모카포트 놓기를 연습하기 전과 후에 각각 불만 켜라는 지시를 준다. 나중에 얻은 점수에서 이전 점수를 뺀 **backward transfer**(BWT)가 음수라면 A에서 성적이 떨어진 것이다. 두 버전이 B에서 최종 동점을 기록해도 A의 성적이 유지됐는지는 이 재평가가 있어야 알 수 있다. 순서를 바꿔 B부터 연습시키면 더 긴 동작을 먼저 익힌 경험이 짧은 지시를 따를 때도 도움이 되는지 물을 수 있다.

가스레인지에 관해서는 실제로 확인된 특수한 사례가 있다. Zetta는 두 LLM 조건 모두에서 불만 켜는 과제를 15회 중 15회 성공했다. LLM token을 하나도 쓰지 않았고 policy도 바뀌지 않아 한 번의 평가 결과가 초기와 최종 성적에 모두 들어갔다. 처음부터 만점이라 이 과제에서 더 나아질 여지는 없었다. 논문이 전이 결과를 여러 방향의 평균으로 제시하므로 아래 ASPIRE 수치만으로 이 과제 쌍에서 손잡이를 돌리는 코드가 어떻게 달라졌는지까지 알 수는 없다. [부록 A.2](https://arxiv.org/pdf/2612.50975v1#page=21) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

훈련과 평가 모두 episode당 상한은 로봇 1,000 step과 실제 경과 시간 4,800초다. 시간 초과나 policy 실행 오류는 실패로 세고, 인프라 문제로 중단돼 결과가 없는 경우는 분모에서 뺀다. 과제와 버전마다 유효한 episode 15–26개의 success rate를 산출하고, benchmark 안에서 과제별 또는 전이 방향별로 같은 가중치를 준다. 방향 하나는 선행 과제, 목표 과제, 방법, LLM 설정의 조합이다. 같은 가스레인지 과제 쌍에 LLM을 바꿔도 방향 수가 늘어나므로 이를 서로 다른 과제 수로 읽으면 안 된다. [§5.1](https://arxiv.org/pdf/2612.50975v1#page=11) · [부록 A.2](https://arxiv.org/pdf/2612.50975v1#page=20)

## 벤치마크에서 드러난 차이

### 처음의 36.9%p 우위는 어디로 갔을까

Gym은 robosuite까지 세 benchmark를 지원한다. 정량 비교에는 LIBERO-PRO의 한 팔 과제 여덟 개와 RoboDojo의 양팔 과제 여섯 개를 썼다. 각 방법은 원래 사용한 모델 계열의 대표 모델과 공통 모델인 DeepSeek-V4.1-Flash로 각각 평가했다. 아래 두 행은 ASPIRE와 DeepSeek 조합을 고정해 읽은 결과다. [ASPIRE 원 논문의 장기 과제 평가는 새 과제마다 프로그램 하나를 생성해 고정했다.](/paper/p/2607.00272/) 여기서는 선행 경험이 있는 쪽과 없는 쪽이 모두 목표 과제를 추가로 연습할 수 있다. [§5.1](https://arxiv.org/pdf/2612.50975v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

| Simulation · ASPIRE와 DeepSeek | 선행 연습 없이 목표 과제 수행 | 선행 연습 후 목표 과제 수행 | 첫 격차 → 최종 격차(%p) | 선행 과제 재평가와 BWT |
| --- | --- | --- | --- | --- |
| LIBERO-PRO · 8방향 | 0.6% → 91.1% | 37.5% → 69.0% | +36.9 → −22.0 | 38.7% (−52.4%p) |
| RoboDojo · 6방향 | 3.0% → 35.7% | 15.6% → 52.2% | +12.5 → +16.5 | 54.4% (+18.7%p) |

LIBERO-PRO에서 선행 경험이 있는 쪽도 37.5%에서 69.0%로 올랐다. 그런데 목표 과제로 바로 간 쪽이 연습 기간에 더 큰 폭으로 올라 순위가 뒤집혔다. 두 버전의 향상 폭 차이는 −58.9%p다. 자신의 success rate가 오르면서도 improvement transfer가 음수가 될 수 있는 이유다. 이와 별도로 52.4%p가 떨어진 곳은 선행 과제다. RoboDojo에서는 선행 경험이 있는 쪽이 격차를 4.0%p 더 벌렸고 선행 과제 재평가에서도 점수가 올랐다. Table 5는 방향별로 효과를 계산해 평균을 낸 뒤 반올림하므로 표에 적힌 success rate끼리 뺀 값과 끝자리가 조금 다르다. [Fig. 1과 각주](https://arxiv.org/pdf/2612.50975v1#page=2) · [Table 5](https://arxiv.org/pdf/2612.50975v1#page=10)

### 처음부터 앞선 쪽에는 얼마나 오를 여지가 있었나

전체 비교에는 LIBERO-PRO 80방향과 RoboDojo 58방향이 들어갔다. ESI는 단일 과제 성적만 있다. RoboDojo에서 ReWeave와 DeepSeek 조합은 블록 쌓기에서 그릇 쌓기로, 물체 집기에서 물체 분류로 넘어가는 두 방향을 제외한 네 방향을 완료했다. 전체 138방향 중 선행 경험이 있어 목표 과제의 첫 점수가 더 높았던 경우는 53방향이다. 그중 44방향인 83.0%에서 격차가 줄었다. 격차가 줄어도 처음 앞선 쪽이 최종 평가에서 여전히 앞설 수 있다. [§5.2](https://arxiv.org/pdf/2612.50975v1#page=12) · [부록 A.2](https://arxiv.org/pdf/2612.50975v1#page=20)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

첫 점수가 90%라면 더 올릴 수 있는 폭은 최대 10%p이고, 50%라면 50%p다. 설명을 위해 두 버전이 각각 95%와 70%에 도달했다고 하자. 90%에서 출발한 쪽은 5%p, 다른 쪽은 20%p를 얻었지만 남은 폭을 기준으로 보면 각각 절반과 5분의 2를 채웠다. 저자들은 각 버전의 최종 점수로 이 비율을 구한다. 연습하다 성적이 떨어지면 음수도 그대로 둔다. 선행 경험이 있는 쪽이 처음부터 100%였던 11방향은 분모가 0이 되므로 아래 두 열 모두에서 제외했다. [식 11](https://arxiv.org/pdf/2612.50975v1#page=21) · [Table A3](https://arxiv.org/pdf/2612.50975v1#page=22)

| 처음 앞서고 더 오를 여지도 있던 경우 | 선행 경험이 있는 쪽의 절대 향상 폭이 더 작음 | 남은 폭 중 채운 비율이 더 작음 |
| --- | --- | --- |
| LIBERO-PRO · 20방향 | 80.0% | 30.0% |
| RoboDojo · 22방향 | 77.3% | 68.2% |
| 전체 · 42방향 | 78.6% | 50.0% |

같은 42방향에서 선행 경험이 있는 쪽이 절대 향상 폭에서 뒤진 경우는 33개였고 남은 폭을 채운 비율에서 뒤진 경우는 21개였다. 33개는 Table A3의 78.6%와 분모 42로 필자가 환산한 값이다. 기준을 바꿨을 때 차이는 LIBERO-PRO에서 더 컸다. 다만 정규화한 improvement transfer의 평균은 각각 −0.112와 −0.422로 두 benchmark 모두 음수였다. 불리해진 경우가 절반 미만이어도 그때 손해가 크면 평균이 음수가 될 수 있다. 두 지표 모두 첫 success rate의 추정 오차와 연습에 실제로 쓴 자원의 영향을 받는다. [Table A3](https://arxiv.org/pdf/2612.50975v1#page=22)

### 다음 수정 뒤에도 남은 이득은 얼마일까

망각을 볼 때는 선행 과제 성적이 향상됐고 FWT와 BWT를 모두 구할 수 있는 95방향을 골랐다. 이 중 32.6%에서 목표 과제를 연습한 뒤 선행 과제 성적이 떨어졌다. 반대로 선행 과제 연습 때문에 목표 과제의 첫 성적이 낮아진 경우는 12.6%였다. 저자들은 이를 선행 과제에 과적합한 징후로 본다. 이 95방향 중 FWT가 양수인 42방향만 보아도 23.8%에서 망각이 나타났다. 이번에는 선행 과제 성적이 올랐다는 조건으로, 앞선 정규화 비교에서는 목표 과제에서 더 오를 여지가 있다는 조건으로 42개를 추렸다. [Fig. 4b](https://arxiv.org/pdf/2612.50975v1#page=11) · [§5.2](https://arxiv.org/pdf/2612.50975v1#page=12)

과제를 바꾸기 전에도 성적은 떨어진다. 새 버전을 두 번 이상 평가한 81개 실험 중 54개에서 직전 버전보다 성적이 나빠진 적이 있었다. 나중에 회복해도 한 건으로 센다. LIBERO-PRO의 HarnessPAI는 GPT-6.2 Astra와 DeepSeek 모두 최종 99.2%를 기록했고, 최고 성적을 기준으로 처음 남아 있던 폭의 0.992를 채웠다. 그런데 개선이 이어지는 정도를 나타내는 sustainability는 각각 0.223과 0.375였고 instability는 0.000과 0.080이었다. [Table 4](https://arxiv.org/pdf/2612.50975v1#page=9) · [Table A2](https://arxiv.org/pdf/2612.50975v1#page=21)

Sustainability는 누적 로봇 step 축에서 두 시점을 뽑는다. 앞 시점의 최고 기록부터 만점까지 남은 폭 중 뒤 시점의 최고 기록이 얼마나 채웠는지 구한 뒤 전체 실험의 개선 비율로 나눠 평균한다. 기록이 오래 정체되면 두 시점 사이에 향상이 없는 구간이 많이 뽑힌다. Instability는 제출한 버전의 성적과 그때까지의 최고 성적 간 차이에 해당 버전을 만드는 데 쓴 step 수로 가중치를 준다. DeepSeek에서 두 값이 모두 높다는 것은 기록을 계속 경신하면서 중간에 성적이 떨어지는 구간도 있었다는 해석과 맞는다. RPent와 EmbodiedEvo는 실험당 평가한 업데이트가 한 번뿐이어서 Table 4가 두 칸을 비워 두었다. [식 4–6](https://arxiv.org/pdf/2612.50975v1#page=8)

비용을 무엇으로 세는지도 중요하다. 저자들은 held-out 평가 비용을 제외하고 개발 중 쓴 로봇 step과 LLM token을 따로 기록했다. 반복 배포 비용은 마지막 policy가 episode당 쓰는 평균 token 수에 배포 횟수를 곱해 개발 비용에 더했다. 공통 과제에서 성공률과 로봇 step을 함께 봤을 때 한쪽의 손해 없이 다른 쪽을 개선할 수 없는 조합 중 실행 도중 판단하는 agent의 비중은 71.4%였다. 배포 10회의 추정 token 수로 비용 기준을 바꾸면 25%, 100회에서는 0%로 줄었다. 생성한 프로그램은 모델을 다시 부르지 않고도 여러 번 실행할 수 있기 때문이다. [Fig. 5](https://arxiv.org/pdf/2612.50975v1#page=12) · [§6.1](https://arxiv.org/pdf/2612.50975v1#page=13) · [식 10](https://arxiv.org/pdf/2612.50975v1#page=21)

## 추가 분석

필자라면 수정된 프로그램 옆에 목표 과제로 바로 간 버전을 유지하고, 수정을 받아들이기 전에 원래 지시도 다시 시험하겠다. [RoboRSIBench에서 선행 과제 연습과 직접 연습을 비교한 방식](/paper/p/2612.25122/)에 기존 능력이 남았는지를 확인하는 절차를 더하는 셈이다.

**한계(저자).** 두 과제씩 평가한 결과로는 더 긴 순서로 과제를 익힐 때 얼마나 남는지 알기 어렵다. [§7](https://arxiv.org/pdf/2612.50975v1#page=14)

**확인 제안.** 가스레인지와 모카포트 다음에 세 번째 과제를 추가하고 새 과제마다 로봇 step을 맞춘 뒤, 수정할 때마다 같은 held-out 초기 조건에서 앞선 지시를 모두 재평가하면 이전 성공을 처음 잃는 시점을 찾을 수 있다.

### 관련 논문

- [RUA-Arena가 연습한 과제의 조건을 여섯 가지로 바꿔 동결한 harness를 시험하는 방법](/paper/p/2612.37516/)
- [When Should Robot-Use Agents Forget?에서 물체를 떨어뜨린 뒤 대화를 지우면 같은 episode의 복구가 어떻게 달라지는가](/paper/p/2612.41181/)
