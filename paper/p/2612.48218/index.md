---
layout: paper-brief
nav_exclude: true
section: paper
title: "What Heuristic Learning Leaves Behind"
description: "In simulated pen spinning, a joint-angle selector gained 8 successes over a fixed routine. Switching routines could recover only 5 of the remaining 125 failures."
paper_id: "arxiv:2612.48218"
permalink: /paper/p/2612.48218/
comment_id: paper-2612.48218
date: 2026-12-31
published_on: 2026-12-30
language: en
comments: true
authors: ["Shuaizhi Cheng", "Huawei Zhang", "Jiayi Du", "Siyuan Li"]
affiliations: ["Harbin Institute of Technology", "University of Warwick", "Stanford Online High School", "Harbin Institute of Technology, Shenzhen"]
venue: "arXiv preprint (cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.48218v1
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.48218v1
  - label: Code and experimental data
    url: https://github.com/koriyoshi2041/heuristic-learning-experiments
summary: "A simulated hand appeared to sense pen friction before the catch because the experiment also changed friction between its fingers. With those contacts separated, choosing a motion after the catch raised success from 123 to 131 in 256 trials, mostly by preserving spins at ordinary friction."
summary_ko: "시뮬레이션에서 손이 펜을 받기도 전에 마찰 변화를 알아챈 것은 손가락 사이의 마찰도 함께 바뀌었기 때문이다. 두 접촉을 분리하고 펜을 받은 뒤 동작을 고르자 보통 마찰에서 원래 잘되던 회전을 지킬 수 있어 256회 중 성공이 123회에서 131회로 늘었다."
paper_format: analysis
paper_tags: [domain.machine-learning, domain.robotics, topic.robot-learning, topic.agentic-robotics, contribution.empirical-analysis, artifact.controller, goal.generalization, evalcoverage.multi-domain-evaluation, release.open-code, release.open-data]
featured_tags: [contribution.empirical-analysis, system.code-as-policy, task.in-hand-rotation, modality.proprioception, probe.counterfactual-test]
conditions:
  - label: "Pen spin · original, slower and revised motions under two whole-hand friction settings"
    source: "Fig. 7a, Appendix L, pp. 32–33, Table 10 panel I"
    tags: [evalenv.simulation, methodrole.baseline, topic.dexterous-manipulation, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, action.joint-position, metric.success-rate, statistics.paired-trials, statistics.significance-test, protocol.automated-scoring, exposure.held-out]
  - label: "Pen spin · 180 ms template choice applied to recorded 60 s trajectories"
    source: "§4.1, Fig. 7a, Appendix L p. 33 and Appendix Z p. 48"
    tags: [evalenv.simulation, evalenv.offline-replay, topic.dexterous-manipulation, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, role.router, action.discrete-skill, metric.success-rate, statistics.paired-trials, statistics.confidence-interval, exposure.held-out]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Pen spin · separate finger and pen contacts, count switches and test the original motion at 8 s"
    source: "Fig. 7b, Appendix X p. 46 and Appendix Z pp. 48–49"
    tags: [evalenv.simulation, methodrole.ablation, topic.dexterous-manipulation, eef.dexterous-hand, task.in-hand-rotation, probe.controlled-ablation, probe.counterfactual-test, auditoutcome.spurious-correlation, probe.error-analysis, metric.task-score]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Pen contact only · original and fixed revised continuations after the same 560 ms opening"
    source: "Appendix L p. 33, Table 10 panel S and Appendix X p. 46"
    tags: [evalenv.simulation, methodrole.baseline, topic.dexterous-manipulation, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, action.joint-position, probe.matched-baseline, metric.success-rate, statistics.paired-trials, exposure.held-out, protocol.automated-scoring]
  - label: "Pen contact only · classify friction from joint residuals at 560 ms and select a continuation"
    source: "§4.1, Appendix L p. 33, Appendix X.3 p. 47, Fig. 25a and Table 16"
    tags: [evalenv.simulation, methodrole.proposed-method, topic.dexterous-manipulation, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, role.router, action.discrete-skill, taskgen.classification, learning.supervised-learning, backbone.mlp, datasource.simulation-data, alignment.paired, robust.sensor-noise, metric.success-rate, statistics.paired-trials, statistics.confidence-interval, exposure.held-out, protocol.automated-scoring]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Pen contact only · matched switch counts, known friction and paired replay of both outcomes"
    source: "Appendix L p. 33, Appendix X p. 46 and Table 16"
    tags: [evalenv.offline-replay, datasource.simulation-data, methodrole.ablation, task.in-hand-rotation, eef.dexterous-hand, probe.counterfactual-test, probe.matched-baseline, ablation.oracle-state, statistics.paired-trials, metric.success-rate]
  - label: "Pen spin · estimate 0, 60 or 120 ms of command delay before catching the pen"
    source: "Appendix L p. 33 and Table 10 panel L"
    tags: [evalenv.simulation, topic.dexterous-manipulation, eef.dexterous-hand, task.in-hand-rotation, robust.latency-shift, role.controller, goal.robustness, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "FetchSlide-v4 · two practice hits or misses and a no-practice fixed map"
    source: "§4.3, Appendix H pp. 28–29, Table 7"
    tags: [evalenv.simulation, methodrole.baseline, topic.robot-manipulation, scenario.tabletop, action.discrete-skill, metric.success-rate, exposure.held-out, probe.matched-baseline]
  - label: "FetchSlide-v4 · two learned distance thresholds, 64 held-out tables"
    source: "Figs. 1 and 9, Table 7, Appendix X.1 and X.3"
    tags: [evalenv.simulation, methodrole.proposed-method, topic.robot-manipulation, scenario.tabletop, role.router, mechanism.retrieval, action.discrete-skill, probe.controlled-ablation, metric.success-rate, statistics.paired-trials, statistics.confidence-interval, exposure.held-out]
  - label: "FetchSlide · vary feedback to the coding agent across 18 submissions and two edits each"
    source: "§2.1, Fig. 3, Appendix Q pp. 36–37 and Appendix U.1 p. 40"
    tags: [evalenv.simulation, topic.robot-manipulation, scenario.tabletop, system.code-as-policy, family.llm, agent.code-generation, action.policy-code, execution.closed-loop, exposure.held-out, probe.controlled-ablation, statistics.significance-test, metric.success-rate]
  - label: "FetchPush · reuse the old grouping or pool the same four paired comparisons"
    source: "§3.2, Figs. 6 and 23, Appendix W pp. 43–45"
    tags: [evalenv.simulation, topic.robot-manipulation, scenario.tabletop, action.discrete-skill, probe.matched-baseline, issue.distribution-shift, metric.task-score, statistics.paired-trials, exposure.held-out]
  - label: "Web cache · swap site assignments while preserving scores for every traffic type"
    source: "§3.1, Fig. 5 and Appendix B"
    tags: [evalenv.software-benchmark, probe.counterfactual-test, issue.distribution-shift, metric.task-score]
figures:
  - image: /paper/p/2612.48218/images/fig7-pen-contacts.png
    alt:
      en: "One-minute pen spins under two whole-hand friction settings beside switches and sustained spins when the contacts change separately."
      ko: "손 전체 마찰에 따른 60초 성공 횟수와 두 접촉의 마찰을 따로 바꿨을 때의 전환 및 회전 유지 횟수."
    caption:
      en: "In (a) the selector chooses at 180 ms. Compare Pen only and Fingers in (b). The right column tests the original motion for eight seconds even when the selector would switch."
      ko: "(a)의 selector는 180 ms에 동작을 고른다. (b)의 Pen only와 Fingers 행을 비교해 보자. 오른쪽 열은 전환을 지시한 경우에도 원래 동작을 8초간 실행한 결과다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.48218v1#page=8
  - image: /paper/p/2612.48218/images/fig25a-friction-mix.png
    alt:
      en: "The advantage of choosing after contact over the best fixed routine falls below zero at either extreme of the friction mix."
      ko: "펜의 마찰이 두 배인 경우의 비중이 양 극단에 가까워지면 접촉 후 선택의 이득이 0 아래로 떨어지는 곡선."
    caption:
      en: "The dot marks a gain of 3.13 percentage points at equal weights. For each mix the comparison uses the better fixed routine. The band shows pointwise 95% bootstrap intervals."
      ko: "점은 두 조건의 비중이 같을 때의 이득 3.13%p를 가리킨다. 비중마다 더 나은 고정 동작을 비교 기준으로 삼았다. 음영은 각 지점의 95% bootstrap 구간이다."
    locator: "Fig. 25a · PDF p. 48"
    source: https://arxiv.org/pdf/2612.48218v1#page=48
  - image: /paper/p/2612.48218/images/fig1-practice-shots.png
    alt:
      en: "Two misses on each of two simulated tables give different distance bits and lead to different strokes for the same new shot."
      ko: "두 테이블 모두 연습 두 번에 실패했지만 거리 기준으로 얻은 두 비트가 달라 같은 다음 샷에서 서로 다른 타법을 선택한다."
    caption:
      en: "Follow Table A and Table B in (c). The green disk always scores a hit. Blue and orange circles change what the robot learns in practice. Open markers on the right are separate replays."
      ko: "(c)의 Table A와 B를 따라가 보자. 득점 범위는 초록색 원으로 같다. 파란색과 주황색 원이 연습에서 얻는 정보를 바꾼다. 오른쪽 빈 원은 다른 타법으로 다시 실행한 결과다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.48218v1#page=1
  - image: /paper/p/2612.48218/images/fig3-programmer-feedback.png
    alt:
      en: "Success rates for eighteen pairs of controller edits tested on new tables and the original table, grouped by feedback to the coding agent."
      ko: "코딩 에이전트가 본 정보에 따라 18개 세션의 1차·2차 수정본을 새 테이블과 원래 테이블에서 평가한 success rate."
    caption:
      en: "Each line follows one session from its first edit to its second. Compare the top two groups in (a), then check their final means on the original table in (b)."
      ko: "한 선이 한 세션의 1차와 2차 수정본을 잇는다. (a)의 위 두 집단을 비교한 다음 (b)에서 원래 테이블의 2차 수정본 평균을 확인해 보자."
    locator: "Fig. 3 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.48218v1#page=3
---

## At a Glance

- **Problem.** A simulated hand could tell that friction had changed while a falling pen was still in the air. What had the hand actually felt?
- **Contribution.** Cheng and colleagues separate what a programmer discovers while repairing a controller from what the finished code lets a robot discover on its next attempt.
- **Novelty.** The authors change the two contacts independently, then replay both possible movements from each start. That separates a misleading observation from a shortage of useful moves.
- **Evidence.** With only hand–pen friction varied, choosing after contact raised one-minute successes from 123 to 131 in 256 runs against the best fixed continuation. At doubled friction alone, the fixed routine won 26 to 23.
- **Limitation.** Both motions failed on 120 starts. A better choice between them could save at most five more runs in this simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### How did the hand know before the catch?

Freeze the simulation 180 ms after release. The fingers have brushed against one another. The 35 g pen, 16 mm across, has yet to touch them. A program reads 22 joint angles, rounds each to 0.001 rad and compares the pose with two recordings of the empty hand at the same point in its motion. One recording used ordinary friction and one used twice as much. The nearer pose decides how to continue. A tie keeps the original motion. [§4.1](https://arxiv.org/pdf/2612.48218v1#page=7) · [Appendix L](https://arxiv.org/pdf/2612.48218v1#page=33)

There is a good reason to want this decision early. In Weng’s pen simulator, derived from a Unitree hand model, the original routine cycles through eight postures, spending 120 ms in each. Under doubled sliding friction across the hand, it failed all 128 releases. Slowing each posture to 220 ms rescued two. After 23 generations of searching joint targets and timing, the developers chose a revision with 180 ms per posture. It passed 24 of 128 at doubled friction and zero at ordinary friction. Committing to that revision on every catch would sacrifice all 109 ordinary successes. [Appendix L, pp. 32–33](https://arxiv.org/pdf/2612.48218v1#page=32)

All routines share the opening observation and the first 180 ms of commands. The authors could therefore score the selector by looking up the recorded trajectory it chose on each release. In Fig. 7a it kept all 109 ordinary successes and picked up 17 at doubled friction. Why did this appear to work? Doubling sliding friction on the hand changed how fingers slid over one another as well as how the pen slid across them. Rolling and torsional friction stayed fixed. The empty hand could already reveal which setting the experimenter had chosen. [Fig. 7a](https://arxiv.org/pdf/2612.48218v1#page=8) · [Scoring details](https://arxiv.org/pdf/2612.48218v1#page=48)

### Change one contact at a time

Take the 16 development releases in Fig. 7b. The authors recorded whether the selector would switch at 180 ms. Then they ran the original motion even on releases where it would switch. To count as a sustained spin, the hand had to retain the pen through eight seconds and turn it forward more than 0.3 revolutions in the last two. This short test asks whether the old motion still works. [Appendix Z, pp. 48–49](https://arxiv.org/pdf/2612.48218v1#page=48)

Doubling only hand–pen friction caused zero switches and zero sustained spins. Doubling only friction between fingers caused 14 switches while the original motion still sustained 15 spins. With neither change the counts were zero and 15. With both changes they were 14 and zero. Read down one column at a time. The fingers determined when the program switched. The pen determined when the old motion stopped working. [Fig. 7b](https://arxiv.org/pdf/2612.48218v1#page=8) · [Appendix X](https://arxiv.org/pdf/2612.48218v1#page=46)

### Give the pen time to affect the reading

For a new experiment the authors left friction between fingers alone. They varied sliding friction only where hand and pen met. Both possible continuations now shared 560 ms of the original motion. Here is how a single catch produces a decision. [Appendix L, p. 33](https://arxiv.org/pdf/2612.48218v1#page=33)

1. **Read the joints during the catch.** From 200 through 560 ms, the program samples 22 angles every 20 ms with independent Gaussian noise of standard deviation 0.0015 rad. First contact falls between 200 and 330 ms. Some early samples can therefore precede contact.
2. **Compare with the empty hand.** At each sample the program subtracts the empty-hand trajectory aligned to the same starting phase. The differences and how they change supply 506 features. A finger can be flexing simply because the program told it to. The subtraction asks how much that movement changed while catching the pen.
3. **Choose once at 560 ms.** A classifier with 32 rectified hidden units predicts the friction condition. Its label says which friction was applied. The classifier never sees a label telling it which continuation would succeed on that release. The authors trained it on 2,304 paired releases and used another 512 pairs to choose features, timing and threshold. They froze the classifier and revised motion before testing. A prediction of ordinary friction keeps the original routine. A prediction of doubled friction selects the revision.
4. **Score the full minute.** The evaluator samples the pen axis at 200 Hz. It projects successive directions onto the horizontal plane, sums their signed cross products and divides the absolute total by 2π. Reversals cancel. A pass requires contact, a valid 60 s trajectory without floor contact and at least ten net effective turns at the end. In the earlier whole-hand test, 19 of the 43 revised runs that reached ten turns later dropped the pen. [Appendix L, p. 32](https://arxiv.org/pdf/2612.48218v1#page=32)

The distinction between a check and a useful check also comes up in [SEEK’s test lift after a coin grasp](/paper/p/2611.33915/). The coin itself keeps the gripper from closing fully. Lifting a little lets the robot see whether the coin comes along. Here the hand performs the same opening on every trial so that the effect of the pen has a reference.

## Findings

### Which spins did the selector save?

The authors ran both continuations on 128 fresh releases under each friction setting. Each pair shares a release. The decision point, revised motion and friction intervention belong to this experiment. Subtracting the 17 successes in Fig. 7a from the 23 below would mix two experiments. [Appendix L](https://arxiv.org/pdf/2612.48218v1#page=33) · [Table 10, panels I and S](https://arxiv.org/pdf/2612.48218v1#page=37)

| Simulated pen spin after the 560 ms opening | Ordinary / 128 | Doubled at the pen / 128 | Total / 256 |
| --- | ---: | ---: | ---: |
| Always continue the original motion | 109 | 0 | 109 |
| Always use the fixed revision selected in development | 97 | 26 | 123 |
| Choose from the joint history | 108 | 23 | 131 |
| Supply the friction setting and use the better motion for that setting | 109 | 26 | 135 |

Relative to the fixed revision, the selector gained eleven successes at ordinary friction and lost three at doubled friction. The net eight amount to 3.13 percentage points at equal weights. Resampling entire release pairs 20,000 times gave an interval of 0.39 to 5.86 points. A second control randomized which member of each pair got the switch while preserving the number of switches in that pair. The selector gained 6.45 points over this allocation, with an interval of 4.49 to 8.59. The same number of switches helped more when the readings determined where they went. [Appendix L](https://arxiv.org/pdf/2612.48218v1#page=33)

Knowing the friction gets the hand to 135. Knowing the outcome of each possible action in hindsight gets it to 136. Of the 125 failures after selection, the other motion succeeded on only five. Both motions failed on the remaining 120, including 102 at high friction. On one release only the less successful motion for that friction setting worked. The friction label alone cannot identify that exception. [Table 16](https://arxiv.org/pdf/2612.48218v1#page=48) · [Appendix X](https://arxiv.org/pdf/2612.48218v1#page=46)

{% assign mix = page.figures[1] %}{% include paper-figure.html figure=mix lang="en" %}

Suppose the fraction of catches at doubled friction is *p*. Against the original routine the selector loses one and gains 23 per 128 releases in the two conditions. Its weighted advantage turns positive when 23 × *p* exceeds 1 − *p*. Against the revision, it needs 11 × (1 − *p*) to exceed 3 × *p*. It beats both fixed choices only between **1/24 and 11/14** on these observed rates. The authors estimated both crossings from the same releases. A different collection of pens could put the hand outside that interval. [Appendix X.3](https://arxiv.org/pdf/2612.48218v1#page=47)

An early reading can still be useful for a different fault. Command delay affects an empty hand. In a separate simulation the program compared joint motion with commands by 140 ms and advanced subsequent commands. Under 120 ms delay it passed 22 of 24 releases, against 11 for the original and 15 for the best fixed advance. Contact came at 220–325 ms in this test. The timing error had already had a chance to move the joints. [Appendix L, command delay](https://arxiv.org/pdf/2612.48218v1#page=33)

### What can two misses teach a robot?

The pen experiment changes when a controller reads the joints. A second experiment changes the question a controller asks of an observation it already gets. In simulated FetchSlide-v4 the arm has two strokes. It can strike the puck directly or tap it, aim again and strike. It tries each once from the same start on a new table. Each practice shot returns one bit. Every scoring shot must finish step 50 less than 5 cm from the target. [§4.3](https://arxiv.org/pdf/2612.48218v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.48218v1#page=28)

{% assign practice = page.figures[2] %}{% include paper-figure.html figure=practice lang="en" %}

On Table A the two practice shots finish 14.9 and 6.4 cm away. On Table B they finish 11.6 and 12.6 cm away. A hit detector returns two misses on both tables. The authors searched thresholds on 40 earlier tables, leaving one table out at a time and counting later hits. The winning questions ask whether the direct shot came within 10 cm and the two-part shot within 8.5 cm. A now gives “no, yes” and B gives “no, no.” [Fig. 1c](https://arxiv.org/pdf/2612.48218v1#page=1)

The program retrieves old tables with the same two answers, falling back to the full archive for an unseen pair. For the current direction and range it weights nearby shots more heavily and favors the stroke with the better record. On the same new shot it taps first on A and finishes 1.3 cm away. On B it strikes directly and finishes 3.4 cm away. Replaying the alternatives gives 5.9 and 8.2 cm. Both alternatives miss. [Appendix H and Table 7](https://arxiv.org/pdf/2612.48218v1#page=29)

Across 64 new tables, each with 96 slots including two unscored trials, asking the distance questions raised hits from 4,113 to 4,363 out of 6,144. Both methods paid for the same practice. A fixed map could use all 96 slots for scoring. Against that map the learned questions gained 4.49 points at 96 slots but lost 3.22 at 16. The robot needs enough later shots to earn back the two it spent learning. [Fig. 9](https://arxiv.org/pdf/2612.48218v1#page=9) · [Appendix X.3](https://arxiv.org/pdf/2612.48218v1#page=47)

### What survives when an old answer is wrong?

A program can also inherit a way of grouping cases. In a web cache, the authors preserved each traffic type’s scores and changed which types had won together at the same site. After observing the same winner on one batch, the programs disagreed on eight of sixteen types. Which program fetched fewer pages depended on which grouping persisted at the new site. [§3.1](https://arxiv.org/pdf/2612.48218v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.48218v1#page=6)

In simulated FetchPush the old rule favored pushing a block one axis at a time near a coordinate axis and directly near a diagonal. Rotating physical starts and goals by 45° while keeping instructions fixed reversed the better move in each group. The robot tried both moves on four jobs. Pooling those scores kept the block within 5 cm of its target for 22.70 of 50 steps on average over 128 held-out jobs. Tallying the same scores separately by the old answer gave 27.97. A rule allowed simply to follow or reverse all the old choices reached 28.60. At 22.5° both groups favored the same action and the advantage of grouping disappeared. [Fig. 6](https://arxiv.org/pdf/2612.48218v1#page=6) · [Appendix W](https://arxiv.org/pdf/2612.48218v1#page=44)

### Who gets to see the trajectory?

In a separate FetchSlide study a coding agent could edit a controller twice. Six sessions per condition received twelve development shots and a replay after the first edit. One group saw starts and outcomes. A second also saw trajectories, commands and signed errors. A third also got an actuator description. At test time each program started each shot afresh. The agent’s observations could affect performance only through the Python function it had written. [§2.1](https://arxiv.org/pdf/2612.48218v1#page=3) · [Appendix Q](https://arxiv.org/pdf/2612.48218v1#page=36)

{% assign edits = page.figures[3] %}{% include paper-figure.html figure=edits lang="en" %}

On 240 shots across ten new tables the final versions averaged 52.92%, 95.07% and 89.31% success, respectively. Even the weakest first edit with trajectories hit 156 targets, against 150 for the strongest second edit with outcomes alone. Each coding session supplied one independent result per edit. With six blocks, both planned comparisons had a Holm-adjusted *p* of 0.0625. [Fig. 3](https://arxiv.org/pdf/2612.48218v1#page=3) · [Appendix U.1](https://arxiv.org/pdf/2612.48218v1#page=40)

All six second edits from outcomes alone gave the robot a way to compare progress against expectation. None of the twelve second edits with trajectories did. In submission w08 the arm already measured remaining distance to aim. The new function used the decrease in that distance to estimate progress and strengthened the final strike when the puck fell short of expectations. The authors spotted this pattern after reading the code. The scores compare whole programs, so they cannot isolate the effect of adding that check. [§2.1](https://arxiv.org/pdf/2612.48218v1#page=4) · [Appendix Q, w08](https://arxiv.org/pdf/2612.48218v1#page=37)

## Further Analysis

I would keep the two single-contact tests alongside the controller. They show a future programmer exactly when the old motion needs help and when the program merely thinks it does.

**Limitation (authors).** The researchers designed the interventions and supplied labeled releases, leaving open how often a coding agent would discover the same tests on its own. [§§8.1–8.3](https://arxiv.org/pdf/2612.48218v1#page=14)

**Proposed check.** Design a third motion for high friction and replay all three from fresh paired releases to count how often the new motion rescues a start both old routines lose.

### Related Papers

- [DexSkydive checks a simulated pen every 20 ms and tests upcoming transitions in copies of the simulator](/paper/p/2612.30130/)
- [TacMimic uses simulated contact forces during training and tracks a physical pen without tactile feedback](/paper/p/2612.30622/)
- [SCALPEL replays earlier successes and checks whether the next action can start after a code repair](/paper/p/2612.23648/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이션에서 손이 떨어지는 펜을 받기도 전에 마찰이 달라졌다고 판단했다. 손은 무엇을 감지했을까?
- **기여.** Cheng 등은 개발자가 controller를 고치면서 알아낸 사실과, 완성된 코드 덕분에 로봇이 다음 시도에서 직접 확인할 수 있게 된 사실을 구분한다.
- **Novelty.** 손가락끼리 닿는 곳과 손가락이 펜에 닿는 곳의 마찰을 따로 바꾼다. 같은 출발점에서 두 동작을 모두 실행해 보면 관측을 잘못 해석한 경우와 어느 동작도 통하지 않는 경우를 가릴 수 있다.
- **검증.** 손과 펜 사이의 마찰만 바꾸고 접촉 후 동작을 고르자 256회 중 60초 성공이 가장 좋은 고정 동작의 123회에서 131회로 늘었다. 마찰이 두 배일 때만 보면 고정 동작이 26 대 23으로 앞섰다.
- **한계.** 120회는 두 동작 모두 실패했다. 이 시뮬레이션에서 동작 선택만 개선해 살릴 수 있는 실패는 다섯 번이 한계다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 대조 조건

### 펜을 받기도 전에 어떻게 알았을까?

펜이 떨어지기 시작하고 180 ms가 지난 순간 시뮬레이션을 멈춰 보자. 손가락끼리는 이미 스쳤다. 무게 35 g, 지름 16 mm인 펜은 아직 손가락에 닿지 않았다. 프로그램이 이때 관절각 22개를 읽어 0.001 rad 단위로 반올림한다. 비교 대상은 빈손으로 같은 동작을 했을 때 같은 시점의 자세 두 개다. 하나는 보통 마찰에서, 하나는 마찰을 두 배로 높여 기록했다. 지금 자세가 어느 쪽에 더 가까운지 보고 이어서 할 동작을 고른다. 거리가 같으면 원래 동작을 유지한다. [§4.1](https://arxiv.org/pdf/2612.48218v1#page=7) · [부록 L](https://arxiv.org/pdf/2612.48218v1#page=33)

일찍 결정하고 싶은 이유가 있다. 이 실험은 Unitree 손 모델을 바탕으로 Weng이 만든 펜 돌리기 시뮬레이터를 쓴다. 원래 동작은 여덟 자세를 자세당 120 ms씩 반복한다. 손 전체의 미끄럼 마찰을 두 배로 높이니 128회 모두 실패했다. 시간을 자세당 220 ms로 늘리자 두 번 성공했다. 연구진은 관절별 목표 각도와 타이밍을 23세대에 걸쳐 탐색해 자세당 180 ms를 쓰는 수정 동작을 골랐다. 이 동작은 마찰이 두 배일 때 128회 중 24회 성공했지만 보통 마찰에서는 한 번도 성공하지 못했다. 무조건 수정 동작을 쓰면 보통 마찰에서 원래 성공하던 109회를 모두 잃는다. [부록 L, 32–33쪽](https://arxiv.org/pdf/2612.48218v1#page=32)

세 동작은 처음 받은 관측과 첫 180 ms 동안의 명령이 같다. 연구진은 같은 출발점에서 각 동작을 실행해 둔 뒤, 동작을 고르는 프로그램(selector)이 고른 동작의 기록을 찾아 점수를 매겼다. 그림 7a에서 selector는 보통 마찰의 성공 109회를 전부 지키고 마찰이 두 배인 조건에서 17회를 더 성공시켰다. 여기서 실험자가 무엇을 바꿨는지 돌아볼 필요가 있다. 손 전체의 미끄럼 마찰을 높이면 펜이 손가락 위에서 미끄러지는 정도와 손가락끼리 스치는 정도가 함께 바뀐다. 구름 마찰과 비틀림 마찰은 그대로였다. 빈손으로도 실험자가 어느 설정을 골랐는지 알 단서가 생긴 셈이다. [그림 7a](https://arxiv.org/pdf/2612.48218v1#page=8) · [채점 방식](https://arxiv.org/pdf/2612.48218v1#page=48)

### 한 번에 한쪽 마찰만 바꾸면

그림 7b는 개발용 시작 조건 16개로 이 단서를 확인한다. 먼저 180 ms에 selector가 동작을 바꾸라고 했는지 기록한다. 전환을 지시한 경우에도 원래 동작을 그대로 실행한다. 8초까지 펜을 떨어뜨리지 않고 마지막 2초 동안 정방향으로 0.3회를 초과해 돌려야 회전을 유지했다고 본다. 이 짧은 검사는 원래 동작이 여전히 통하는지를 묻는다. [부록 Z, 48–49쪽](https://arxiv.org/pdf/2612.48218v1#page=48)

손과 펜 사이의 마찰만 두 배로 높이면 전환도 0회, 회전 유지도 0회였다. 손가락 사이의 마찰만 두 배로 높이면 14회나 전환을 지시했는데도 원래 동작으로 15회 회전을 유지했다. 둘 다 그대로 두면 각각 0회와 15회, 둘 다 높이면 14회와 0회였다. 한 열씩 내려 읽어 보자. 전환 지시가 달라지는 쪽은 손가락 사이의 마찰이다. 원래 동작으로 회전을 이어 갈 수 있는지를 가르는 쪽은 펜과의 마찰이다. [그림 7b](https://arxiv.org/pdf/2612.48218v1#page=8) · [부록 X](https://arxiv.org/pdf/2612.48218v1#page=46)

### 펜이 관절 움직임을 바꿀 때까지 기다린다

새 실험에서는 손가락 사이의 마찰을 고정하고 손과 펜이 닿는 곳의 미끄럼 마찰만 바꿨다. 어느 동작으로 이어 가든 처음 560 ms는 원래 동작을 한다. 한 번 펜을 받아서 동작을 고르고 채점하기까지의 과정을 따라가 보자. [부록 L, 33쪽](https://arxiv.org/pdf/2612.48218v1#page=33)

1. **펜을 받는 동안 관절각을 읽는다.** 200 ms부터 560 ms까지 20 ms마다 관절각 22개를 읽는다. 각 측정값에는 표준편차가 0.0015 rad인 독립 Gaussian noise를 더한다. 첫 접촉은 200–330 ms 사이에 일어난다. 따라서 초반에 읽은 값 중에는 접촉 전 관측도 있을 수 있다.
2. **빈손일 때와 비교한다.** 같은 동작 위상에서 시작한 빈손의 관절 궤적을 각 시점의 관측에서 뺀다. 이 잔차와 잔차의 변화를 506개 특징으로 요약한다. 손가락은 굽히라는 명령을 받아도 굽혀진다. 빈손의 움직임을 빼면 펜을 받으면서 그 움직임이 얼마나 달라졌는지 볼 수 있다.
3. **560 ms에 한 번 고른다.** 은닉층에 ReLU 유닛 32개를 둔 분류기가 마찰 조건을 예측한다. 학습 정답은 실험에서 적용한 마찰 조건이다. 이번에 어떤 동작이 성공할지는 정답으로 주지 않는다. 2,304쌍으로 분류기를 학습하고 별도 512쌍으로 특징, 판단 시점, 임계값을 정했다. 시험 전에 분류기와 수정 동작을 모두 고정했다. 보통 마찰로 판단하면 원래 동작을 이어 가고 두 배로 판단하면 수정 동작을 택한다.
4. **60초가 끝날 때 채점한다.** 평가기는 200 Hz로 펜의 축 방향을 읽어 수평면에 투영한다. 연속한 두 방향의 외적을 부호까지 살려 더한 뒤 합의 절댓값을 2π로 나눈다. 반대로 돌면 앞서 돌린 양이 상쇄된다. 손과 펜이 접촉한 적이 있고 60초 내내 펜이 바닥에 닿지 않은 유효한 궤적에서 마지막에 순 유효 회전량이 10회 이상이어야 한다. 앞서 손 전체 마찰을 바꾼 실험에서 수정 동작으로 10회에 도달한 43회 중 19회는 이후에 펜을 떨어뜨렸다. [부록 L, 32쪽](https://arxiv.org/pdf/2612.48218v1#page=32)

무엇을 확인해야 할지는 [SEEK가 동전을 집고 조금 들어 보는 이유](/paper/p/2611.33915/)와도 연결된다. 동전이 끼면 오히려 그리퍼가 끝까지 닫히지 않는다. 살짝 들어 봐야 동전이 함께 올라오는지 알 수 있다. 펜 실험에서는 처음에 매번 같은 동작을 해서 펜이 움직임에 미친 영향을 가늠할 비교 기준을 만들었다.

## 실험 결과

### 어떤 회전을 살렸나?

연구진은 새로운 시작 조건 128개 각각에서 두 마찰 조건을 짝지어 시험했다. 각 조건에서 두 동작을 모두 실행했다. 여기서는 동작을 고르는 시점과 그때 이어지는 수정 동작, 마찰을 바꾼 부위까지 이 실험에 맞춰 정했다. 그림 7a의 성공 17회와 아래 표의 23회를 빼서 판단을 늦춘 효과로 해석하면 서로 다른 실험이 섞인다. [부록 L](https://arxiv.org/pdf/2612.48218v1#page=33) · [표 10의 I·S](https://arxiv.org/pdf/2612.48218v1#page=37)

| 시뮬레이션에서 560 ms 이후의 펜 돌리기 | 보통 / 128회 | 펜 접촉만 두 배 / 128회 | 합계 / 256회 |
| --- | ---: | ---: | ---: |
| 항상 원래 동작 유지 | 109 | 0 | 109 |
| 개발 단계에서 고른 수정 동작으로 고정 | 97 | 26 | 123 |
| 관절각 이력으로 선택 | 108 | 23 | 131 |
| 실제 마찰 조건을 알고 조건마다 더 좋은 동작 선택 | 109 | 26 | 135 |

수정 동작으로 고정했을 때와 비교하면 selector는 보통 마찰에서 11회를 더 성공시키고 마찰이 두 배인 조건에서 3회를 잃었다. 두 조건의 비중이 같으면 순증가 8회는 3.13%p다. 시작 조건별로 쌍을 통째로 20,000번 재표집한 구간은 0.39–5.86%p였다. 또 다른 대조군에서는 각 쌍에서 동작을 바꾼 횟수는 유지하고 쌍 안의 어느 쪽에서 바꿀지를 무작위로 정했다. 이때보다 selector가 6.45%p 앞섰고 구간은 4.49–8.59%p였다. 같은 횟수만큼 전환해도 관측을 보고 전환할 대상을 골랐을 때 도움이 더 컸다. [부록 L](https://arxiv.org/pdf/2612.48218v1#page=33)

마찰 조건을 정확히 알면 135회, 각 동작의 결과를 사후에 보고 고르면 136회까지 성공한다. selector가 실패한 125회 중 다른 동작이 성공한 경우는 다섯 번뿐이었다. 나머지 120회는 두 동작 모두 실패했고 그중 102회가 고마찰 조건이었다. 한 번은 해당 마찰 조건에서 평균적으로 불리한 동작만 성공했다. 마찰을 정확히 맞혀도 그 한 번을 가려낼 수는 없다. [표 16](https://arxiv.org/pdf/2612.48218v1#page=48) · [부록 X](https://arxiv.org/pdf/2612.48218v1#page=46)

{% assign mix = page.figures[1] %}{% include paper-figure.html figure=mix lang="ko" %}

마찰이 두 배인 펜을 받을 비중을 *p*라고 해 보자. 원래 동작과 비교하면 selector는 조건별 128회 중 보통 마찰에서 1회를 잃고 고마찰에서 23회를 얻는다. 23 × *p*가 1 − *p*보다 클 때 평균적으로 유리하다. 수정 동작과 비교하면 11 × (1 − *p*)가 3 × *p*보다 커야 한다. 관측된 성공 횟수로 계산할 때 두 고정 동작을 모두 앞서는 구간은 **1/24보다 크고 11/14보다 작을 때**다. 연구진은 같은 시험 결과로 두 경계값을 추정했다. 쓰는 펜의 구성이 달라지면 이 구간을 벗어날 수 있다. [부록 X.3](https://arxiv.org/pdf/2612.48218v1#page=47)

반대로 접촉 전에 이미 읽을 수 있는 문제도 있다. 명령 지연은 빈손의 움직임에도 영향을 준다. 별도 시뮬레이션에서 프로그램은 140 ms까지의 관절 움직임과 보낸 명령을 비교해 지연을 추정하고 이후 명령을 앞당겼다. 지연이 120 ms일 때 24회 중 원래 동작은 11회, 명령을 일정 시간 앞당기는 가장 좋은 고정 방식은 15회, 관측에 맞춰 보정한 경우는 22회 성공했다. 이 실험에서 첫 접촉은 220–325 ms였다. 그 전에 이미 명령 지연이 관절각에 드러났다. [부록 L의 명령 지연 실험](https://arxiv.org/pdf/2612.48218v1#page=33)

### 두 번 다 빗나간 연습에서 무엇을 배울 수 있을까?

펜 실험에서 관절각을 읽는 시점을 바꿨다면, 이번에는 이미 읽고 있던 값에 어떤 질문을 던질지 바꾼다. FetchSlide-v4 시뮬레이션에서 로봇 팔은 퍽을 바로 치거나 가볍게 건드려 놓고 다시 조준해 칠 수 있다. 새 테이블에서 같은 출발점으로 두 타법을 한 번씩 연습한다. 한 번에 받는 정보는 한 비트다. 본 경기에서는 항상 50번째 step이 끝날 때 목표까지 거리가 5 cm 미만이어야 득점한다. [§4.3](https://arxiv.org/pdf/2612.48218v1#page=8) · [부록 H](https://arxiv.org/pdf/2612.48218v1#page=28)

{% assign practice = page.figures[2] %}{% include paper-figure.html figure=practice lang="ko" %}

Table A에서 두 번 친 퍽은 각각 목표에서 14.9 cm, 6.4 cm 떨어진 곳에 멈췄다. Table B에서는 11.6 cm와 12.6 cm였다. 득점했는지만 물으면 양쪽 다 두 번 실패했다는 답이 온다. 연구진은 이전 테이블 40개에서 하나씩 빼 가며 이후 득점이 가장 많아지는 거리 기준을 찾았다. 바로 쳤을 때는 10 cm 안인지, 두 번에 나눠 쳤을 때는 8.5 cm 안인지 묻는다. 이제 A의 답은 ‘아니요, 예’이고 B의 답은 ‘아니요, 아니요’다. [그림 1c](https://arxiv.org/pdf/2612.48218v1#page=1)

프로그램은 두 답이 같은 과거 테이블을 모은다. 처음 보는 조합이면 전체 기록을 쓴다. 방향과 거리가 현재 샷과 비슷할수록 가중치를 크게 줘서 성적이 더 좋았던 타법을 고른다. 똑같은 다음 샷을 A에서는 두 번에 나눠 쳐서 1.3 cm, B에서는 바로 쳐서 3.4 cm까지 붙였다. 반대 타법으로 다시 실행하면 각각 5.9 cm와 8.2 cm다. 둘 다 빗나간다. [부록 H와 표 7](https://arxiv.org/pdf/2612.48218v1#page=29)

새 테이블 64개에서 테이블당 기회 96회에 점수를 주지 않는 연습 두 번을 포함했다. 6,144회 중 득점은 성공 여부를 물었을 때 4,113회, 거리 기준을 달리했을 때 4,363회였다. 둘 다 연습 비용은 같다. 반면 연습 없이 방향과 거리만으로 타법을 정해 둔 경우에는 96회를 전부 득점에 쓸 수 있다. 이 고정 방식과 비교하면 거리 기준을 학습한 쪽이 기회가 96회일 때는 4.49%p 앞섰고 16회일 때는 3.22%p 뒤졌다. 연습에 쓴 두 번을 만회하려면 그만큼 이후에 칠 기회가 필요하다. [그림 9](https://arxiv.org/pdf/2612.48218v1#page=9) · [부록 X.3](https://arxiv.org/pdf/2612.48218v1#page=47)

### 예전 답이 틀려도 남는 것

프로그램은 어떤 경우를 한데 묶을지 정하는 기준도 물려받을 수 있다. 웹 캐시 실험에서 연구진은 트래픽 유형별로 각 정책의 성적을 보존한 채, 같은 사이트에서 어떤 유형들이 함께 같은 정책을 선호했는지만 바꿨다. 두 프로그램이 첫 요청 묶음에서 똑같은 승자를 관찰하고도 16개 유형 중 8개에서 다른 정책을 골랐다. 어느 프로그램이 페이지를 더 적게 가져왔는지는 새 사이트에서 어느 쪽의 묶음이 유지됐는지에 달려 있었다. [§3.1](https://arxiv.org/pdf/2612.48218v1#page=5) · [그림 5](https://arxiv.org/pdf/2612.48218v1#page=6)

FetchPush 시뮬레이션의 기존 규칙은 목표 방향이 좌표축에 가까우면 블록을 한 축씩 나눠 밀고, 대각선에 가까우면 바로 밀었다. 지시는 그대로 두고 실제 시작점과 목표점을 함께 45° 돌리자 두 집단 모두 유리한 동작이 뒤바뀌었다. 로봇은 네 과제에서 두 동작을 각각 시험했다. 네 과제의 점수를 합쳐서 고르면 별도 128개 과제에서 블록이 목표 5 cm 안에 머문 시간은 50 step 중 평균 22.70 step이었다. 예전 규칙이 같은 답을 내던 과제끼리 나눠 똑같은 점수를 집계하면 27.97 step이었다. 예전 답을 전부 따르거나 전부 뒤집을 수만 있게 해도 28.60 step까지 올랐다. 22.5°만 돌리자 양쪽에서 같은 동작이 유리해져 나눠 집계할 이점이 사라졌다. [그림 6](https://arxiv.org/pdf/2612.48218v1#page=6) · [부록 W](https://arxiv.org/pdf/2612.48218v1#page=44)

### 궤적을 보는 쪽은 누구인가?

별도 FetchSlide 실험에서는 코딩 에이전트가 controller를 두 번 고칠 수 있었다. 조건마다 여섯 세션에서 개발용 샷 12개의 결과를 받고 첫 수정 뒤에 다시 실행한 결과를 받았다. 첫 집단은 출발점과 성패를 봤다. 둘째 집단에는 궤적과 명령, 오차의 방향을 알 수 있게 부호를 붙인 값도 보여 줬다. 셋째 집단에는 구동기 동작 설명까지 줬다. 시험에서는 샷마다 프로그램이 새로 시작한다. 에이전트가 봤던 정보가 로봇에 전달되는 경로는 에이전트가 작성한 Python 함수뿐이다. [§2.1](https://arxiv.org/pdf/2612.48218v1#page=3) · [부록 Q](https://arxiv.org/pdf/2612.48218v1#page=36)

{% assign edits = page.figures[3] %}{% include paper-figure.html figure=edits lang="ko" %}

새 테이블 10개의 샷 240개에서 2차 수정본의 평균 success rate는 차례로 52.92%, 95.07%, 89.31%였다. 궤적을 본 둘째 집단의 1차 수정본 중 가장 저조한 것도 156개를 맞혔다. 성패만 본 집단의 2차 수정본 중 최고 기록은 150개다. 독립적인 반복 단위는 코딩 세션이다. 여섯 블록에서 미리 정한 두 비교 모두 Holm 보정 후 *p*값은 0.0625였다. [그림 3](https://arxiv.org/pdf/2612.48218v1#page=3) · [부록 U.1](https://arxiv.org/pdf/2612.48218v1#page=40)

성패만 본 집단의 2차 수정본 여섯 개에는 로봇이 직접 퍽의 이동량을 예상과 비교하는 코드가 모두 들어갔다. 궤적을 본 두 집단의 2차 수정본 열두 개에는 한 번도 들어가지 않았다. 예를 들어 w08에서 로봇 팔은 조준을 위해 이미 목표까지 남은 거리를 재고 있었다. 새 함수는 이 거리가 얼마나 줄었는지로 퍽의 이동량을 추정하고 예상보다 덜 갔으면 마지막에 더 세게 쳤다. 연구진은 제출된 코드를 읽고 나서 이 패턴을 발견했다. 점수는 프로그램 전체를 비교했으므로 이 검사 하나를 추가한 효과는 따로 알 수 없다. [§2.1](https://arxiv.org/pdf/2612.48218v1#page=4) · [부록 Q의 w08](https://arxiv.org/pdf/2612.48218v1#page=37)

## 추가 분석

필자라면 두 접촉의 마찰을 따로 바꾸는 시험을 controller와 함께 남기겠다. 다음 개발자가 원래 동작을 바꿔야 할 때와 프로그램이 그렇게 판단만 한 때를 구분할 수 있다.

**한계(저자).** 연구진이 직접 실험에 가할 변화를 설계하고 마찰 조건을 표시한 학습 자료를 제공했다. 코딩 에이전트가 스스로 같은 검사를 얼마나 자주 찾아낼지는 열려 있다. [§§8.1–8.3](https://arxiv.org/pdf/2612.48218v1#page=14)

**확인 제안.** 고마찰용 세 번째 동작을 만든 뒤 새로운 시작 조건마다 세 동작을 모두 실행해, 기존 두 동작이 모두 실패하는 경우에 새 동작은 몇 번 성공하는지 세어 보자.

### 관련 논문

- [DexSkydive가 20 ms마다 모사 펜의 상태를 읽고 동작을 전환하기 전에 시뮬레이터 사본으로 시험하는 방법](/paper/p/2612.30130/)
- [TacMimic이 학습 중 모사 접촉력을 활용하고 실행 중에는 tactile feedback 없이 실물 펜을 추적하는 조건](/paper/p/2612.30622/)
- [SCALPEL이 제어 코드를 고친 뒤 이전 성공 사례를 다시 실행하고 다음 동작에 들어갈 수 있는지 확인하는 방법](/paper/p/2612.23648/)
