---
layout: paper-brief
nav_exclude: true
section: paper
title: "One More Look and It'll Explode: LLM-Controlled Robots Lose Reachable Goals Before They Look Again"
description: "Why can a robot fail before it gets feedback? In two-command MuJoCo trials, iKUN changed selected first moves and raised LLM success from 49.1% to 62.0%."
paper_id: arxiv:2612.18240
permalink: /paper/p/2612.18240/
comment_id: paper-2612.18240
date: 2026-12-14
last_modified_at: 2026-12-15
published_on: 2026-12-11
language: en
comments: true
authors: ["Ruotong Wang"]
affiliations: ["Rutgers University–New Brunswick"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18240v1
aliases: ["One More Look", "iKUN", "Intervene to Keep goals reachable Until the Next observation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18240v1
  - label: "Author’s repository"
    url: https://github.com/mikamikasuki/One-More-Look-and-It-ll-Explode
summary: "A robot can push toward the correct slot and still leave no way to finish in one more move. In four simulated tasks, iKUN checked first moves against earlier runs and raised success across three LLMs from 106 to 134 of 216 episodes."
summary_ko: "로봇이 홈이 있는 쪽으로 밀어도 남은 한 번의 동작으로는 삽입을 끝낼 수 없는 경우가 있다. 네 가지 시뮬레이션 과제에서 iKUN이 이전 실행 결과를 근거로 첫 명령을 선별해 바꾸자 세 LLM의 성공 횟수가 216회 중 106회에서 134회로 늘었다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, domain.control-theory, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.audit, contribution.empirical-analysis, contribution.theory, contribution.method, artifact.controller, artifact.theorem, artifact.evaluation-protocol, family.llm, system.rua, scenario.short-horizon, object.partial-observability]
featured_tags: [topic.agentic-robotics, contribution.audit, task.insertion, contribution.theory, metric.intervention-rate]
conditions:
  - label: "Delayed information, the decision horizon and preservation in finite worlds"
    source: "§§2–3, Proposition 1, Theorems 1–3 and Appendix A"
    tags: [protocol.theoretical-proof, goal.interpretability]
  - label: "Checkpoint audit · 20 by 20 command pairs in each hidden world"
    source: "Fig. 2, §§B.7, C.1 and D.2–D.5, Table A1"
    tags: [evalenv.simulation, sim.mujoco, protocol.offline-evaluation, protocol.automated-scoring, probe.counterfactual-test, probe.error-analysis, audittarget.model-audit, auditoutcome.failure-mode, annotation.success-label, dataunit.episode, datasource.simulation-data, evalcoverage.multi-task-evaluation]
  - label: "Direct LLM · insertion with a hidden guide offset"
    source: "§5, Tables A1, A2 and A4, Figs. 4 and A5"
    tags: [methodrole.baseline, role.controller, evalenv.simulation, sim.mujoco, task.insertion, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.paired-trials]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Direct LLM · hinge motion with a hidden stop"
    source: "§5, Tables A1, A2 and A4, Figs. 4 and A5"
    tags: [methodrole.baseline, role.controller, evalenv.simulation, sim.mujoco, object.articulated-object, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.paired-trials]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "iKUN · insertion with a hidden guide offset"
    source: "§4, §B.1 and Tables A1, A4 and A6"
    tags: [methodrole.proposed-method, role.controller, mechanism.retrieval, evalenv.simulation, sim.mujoco, task.insertion, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, metric.intervention-rate, statistics.paired-trials, goal.success-improvement]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "iKUN · hinge motion with a hidden stop"
    source: "§4, §B.1 and Tables A1, A4 and A6"
    tags: [methodrole.proposed-method, role.controller, mechanism.retrieval, evalenv.simulation, sim.mujoco, object.articulated-object, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, metric.intervention-rate, statistics.paired-trials, goal.success-improvement]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Direct LLM · door opening with hidden friction"
    source: "§5, Tables A1, A2 and A4"
    tags: [methodrole.baseline, role.controller, evalenv.simulation, sim.mujoco, envframework.robosuite, object.articulated-object, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.paired-trials]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Direct LLM · nut grasp and placement with hidden friction"
    source: "§5, Tables A1, A2 and A4"
    tags: [methodrole.baseline, role.controller, evalenv.simulation, sim.mujoco, envframework.robosuite, task.grasping, task.pick-and-place, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.paired-trials]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "iKUN · door opening with hidden friction"
    source: "§4, §B.1 and Tables A1, A4 and A6"
    tags: [methodrole.proposed-method, role.controller, mechanism.retrieval, evalenv.simulation, sim.mujoco, envframework.robosuite, object.articulated-object, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, metric.intervention-rate, statistics.paired-trials, goal.success-improvement]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "iKUN · nut grasp and placement with hidden friction"
    source: "§4, §B.1 and Tables A1, A4 and A6"
    tags: [methodrole.proposed-method, role.controller, mechanism.retrieval, evalenv.simulation, sim.mujoco, envframework.robosuite, task.grasping, task.pick-and-place, action.discrete-skill, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, metric.intervention-rate, statistics.paired-trials, goal.success-improvement]
    sensors:
      - [origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Lookahead planner and LLM correction · 36 layouts shared with direct and iKUN branches"
    source: "§5, Fig. 5d, Table A13"
    tags: [methodrole.baseline, role.planner, evalenv.simulation, sim.mujoco, envframework.robosuite, evalcoverage.multi-task-evaluation, probe.matched-baseline, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, metric.intervention-rate, statistics.paired-trials, statistics.significance-test]
  - label: "Immediate, delayed or absent reading · 32 held-out layouts per native task"
    source: "Figs. 3 and A3, §D.3"
    tags: [evalenv.simulation, sim.mujoco, task.insertion, exposure.held-out, unseen.unseen-layout, protocol.offline-evaluation, probe.controlled-ablation, probe.counterfactual-test, metric.success-rate]
  - label: "Shared calls and early termination · direct vs gated over 72 layouts per model"
    source: "§E.6, Tables A2 and A9, Fig. 6c"
    tags: [evalenv.simulation, sim.mujoco, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.latency, metric.throughput, statistics.confidence-interval, goal.compute-efficiency]
  - label: "Replay · passive waits, more commands and a denser menu on the native tasks"
    source: "§§E.5, F and H.5, Tables A8 and A11, Fig. A16"
    tags: [evalenv.offline-replay, evalenv.simulation, sim.mujoco, task.insertion, probe.counterfactual-test, protocol.offline-evaluation, robust.latency-shift, metric.recovery-rate]
  - label: "GPT and Claude · recoverability prompt on 16 follow-up layouts"
    source: "§§C.2 and E.7, Fig. A10, Table A10"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, issue.prompt-sensitivity, probe.controlled-ablation, auditoutcome.negative-result]
  - label: "Development layouts, changed physics and noisy observation packets in replay"
    source: "§§E.3–E.4, Table A5, Figs. A7 and A8"
    tags: [methodrole.ablation, evalenv.offline-replay, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, probe.input-perturbation, probe.stress-test, robust.sensor-noise, issue.distribution-shift, auditoutcome.sensitivity]
figures:
  - image: /paper/p/2612.18240/images/figure-1.png
    alt:
      en: "Two observations bracket a first command. A diagram shows the iKUN vote and the outcomes for three LLMs."
      ko: "첫 명령 전후의 두 관측, iKUN의 명령 교체 기준과 LLM 세 종의 실행 결과."
    caption:
      en: "Follow the red line in (a). More information arrives after reachability has dropped to zero. Panel (c) places the decision to keep or change a proposal before the stroke."
      ko: "(a)의 빨간 선을 보면 도달 가능성이 0이 된 뒤에도 정보는 늘어난다. (c)에서 iKUN이 제안을 바꿀지 결정하는 시점은 첫 동작을 실행하기 전이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.18240v1#page=2
  - image: /paper/p/2612.18240/images/figure-2.png
    alt:
      en: "Two slot positions give different winning cells in the grids of first and second commands."
      ko: "홈의 위치에 따라 첫 명령과 두 번째 명령의 조합 중 성공하는 칸이 달라지는 두 행렬."
    caption:
      en: "Scan across a row in (a) to try every correction after a given first command. In the left world I01 has a winning cell at I06. The orange row for I19 has none."
      ko: "(a)에서 한 행을 가로로 읽으면 첫 명령을 고정하고 모든 보정 동작을 시험한 결과가 보인다. 홈이 왼쪽인 경우 I01 행에는 I06이라는 해법이 있고 주황색 I19 행에는 성공한 칸이 없다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.18240v1#page=3
  - image: /paper/p/2612.18240/images/figure-a12.png
    alt:
      en: "Four key trajectories compare a successful intervention, a harmful one, a missed opportunity and a longer recovery sequence."
      ko: "개입이 성공한 사례, 실패를 만든 사례, 개입을 놓친 사례와 명령을 더 써서 복구한 사례의 키 궤적."
    caption:
      en: "Horizontal position gives insertion depth and the vertical axis gives lateral displacement. Solid dots mark success. Compare the green path in (a) with the green path in (b), both starting with I16."
      ko: "가로축은 삽입 깊이, 세로축은 좌우 변위다. 속이 찬 점이 성공을 뜻한다. (a)와 (b)의 초록색 궤적은 모두 I16으로 시작하지만 도착점이 다르다."
    locator: "Fig. A12 · PDF p. 28"
    source: https://arxiv.org/pdf/2612.18240v1#page=28
  - image: /paper/p/2612.18240/images/figure-3.png
    alt:
      en: "Delaying the observation changes the number of reachable worlds in insertion and leaves the count unchanged on hinge."
      ko: "관측을 한 동작 늦췄을 때 삽입과 힌지 과제에서 성공할 수 있는 세계의 수."
    caption:
      en: "In (b) each green cell marks a first command that leaves a way to finish. The two insertion rows have no green column in common. The door example has ten."
      ko: "(b)의 초록색 칸은 나중에 성공할 방법이 남는 첫 명령이다. 삽입은 두 행에 동시에 초록색인 열이 없고, 문 열기 예시에는 열 개가 있다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.18240v1#page=5
  - image: /paper/p/2612.18240/images/figure-5.png
    alt:
      en: "Paired first-step and terminal results with an intervention count for each model and a separate comparison with lookahead."
      ko: "모델별 첫 단계 손실과 최종 성공의 변화, 명령 교체 횟수, 별도 표본에서의 lookahead 비교."
    caption:
      en: "Panel (a) counts losses over 63 reachable starts per model and successes over all 72 starts. Panel (d) uses the 36 layouts that also ran the planner."
      ko: "(a)의 모델별 분모는 첫 단계 손실의 경우 도달 가능한 63개, 최종 성공의 경우 전체 72개다. (d)는 planner까지 실행한 36개 배치만 비교한다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18240v1#page=7
---

## At a Glance

- **Problem.** A controller may get a clear view of an insertion error after it has used up its last chance to correct it.
- **Contribution.** Wang replays every legal continuation from simulator checkpoints to identify the command that first put the goal out of reach.
- **Novelty.** The iKUN gate checks an LLM’s first proposal against runs on similar layouts. It intervenes only if an alternative has support from at least two more layouts.
- **Evidence.** On four simulated tasks, first-step losses fell from 57 to 20 in 189 initially solvable episodes. Final successes rose from 106 to 134 across all 216 episodes.
- **Limitation.** The exact verdict depends on a menu of 20 choices and a two-command limit. A longer sequence can reopen a route to the goal.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Audit Design

### Could a better second move have saved the insertion?

Gemini pushes a key toward a slot and then drives it forward with command I07. The insertion fails. In another run on the same layout, Gemini again chooses I07 and succeeds. The difference lies in the position from which that final push begins. How can we tell whether the first run was already lost by the time Gemini saw the result of its first move? [Fig. 4c](https://arxiv.org/pdf/2612.18240v1#page=6) · [Fig. A12a](https://arxiv.org/pdf/2612.18240v1#page=28)

Wang builds a pair of simulated worlds for each layout. The geometry and goal are fixed, but a hidden guide can be offset to either side. A scripted opening motion produces the first observation. The LLM receives a JSON packet containing the task, goal, quantized object pose, public history, remaining budget and a menu of 20 parameterized motions. The position of a contact can give away the offset. The packet omits forces, the world label and the evaluator’s success flag. The model returns one command ID without tools. [§2](https://arxiv.org/pdf/2612.18240v1#page=2) · [§§C.1–C.2](https://arxiv.org/pdf/2612.18240v1#page=17) · [Insertion physics note](https://arxiv.org/pdf/2612.18240v1#page=19)

The opening costs no decision. Each chosen insertion stroke runs for 2.51 simulated seconds. If it succeeds, the episode can end early. Otherwise the simulator sends the resulting packet to a fresh model call for one last command, the **renewal**. The same motion ID can lead to different outcomes because contact changes the state. For comparison, [JustRUA caps a planned move at 20 control steps](/paper/p/2611.16009/) to get fresh feedback during a longer task. Here a full stroke finishes before the next decision. [Tables A1–A2](https://arxiv.org/pdf/2612.18240v1#page=17)

### Scan an entire row to locate a loss

The auditor restores the state after the opening, executes a first command and saves another checkpoint. From there it tries all 20 renewals, resetting to that checkpoint each time. Repeating for every first command gives 400 pairs per world in 420 individual executions. A winning cell anywhere means the start is reachable. A first command is **live** if its row contains at least one win. An empty row on a reachable layout is a first-step loss. A failed cell in a live row puts the error at the renewal. With the menu and deadline fixed, a lost goal stays lost. Any winning sequence found later, together with the intervening commands, would also give a solution at the earlier checkpoint. [§B.7](https://arxiv.org/pdf/2612.18240v1#page=16)

{% assign grid = page.figures[1] %}
{% include paper-figure.html figure=grid lang="en" %}

On layout ins12, all 20 corrections failed after Gemini’s I04, while I07 succeeded after iKUN changed the first command to I16. Both strokes point toward the slot. Figure 4c shows the motion parameters for these same two sequences. I04 requests 16 mm of lateral motion. I16 requests 21 mm sideways and backs off 7 mm in depth before the 86 mm forward stroke. The resulting path leaves room for I07. I04 followed by that same push goes too deep in the replay. In the audit of ins12, I03 followed by I07 also works. Only one of these alternatives needs to work to establish that the original start was solvable. [Fig. 4b–c](https://arxiv.org/pdf/2612.18240v1#page=6) · [Table A11a and Fig. A12a](https://arxiv.org/pdf/2612.18240v1#page=28)

### What iKUN can know before it acts

The auditor sees both worlds. The controller sees one packet and iKUN uses a separate bank of results built in about 45 CPU minutes on 16 development layouts. It selects nearby layouts of the same task using the public packet. Wang calls them *shadows*. There are four for insertion or hinge, three for door or nut. The gate never receives the test layout’s win table. [§4](https://arxiv.org/pdf/2612.18240v1#page=5) · [§C.1](https://arxiv.org/pdf/2612.18240v1#page=18)

For each candidate first move, hold one shadow out. Choose the correction with the highest mean success on the other shadows, then check whether that correction wins on the one left out. Repeat for each shadow and count wins. A row with a rare winning correction can receive no vote if the other layouts suggest a different correction. Indeed, 296 of 5,040 shadow entries were reachable but received no support. [§B.1](https://arxiv.org/pdf/2612.18240v1#page=14)

In the separate GPT example in Figure 1c, the proposed command gets two votes and the best alternative gets four. The difference meets the threshold of two, so the alternative runs. A lead of one would keep the proposal. Ties among replacements favor the better fixed open-loop plan, then the lower ID. The rule was frozen before the formal runs. The LLM still chooses the renewal from the new packet. On ins16, replacing GPT’s winning I20 with I16 actually eliminated every winning correction. [Fig. 1c](https://arxiv.org/pdf/2612.18240v1#page=2) · [Proposition A3](https://arxiv.org/pdf/2612.18240v1#page=14) · [Fig. A12b](https://arxiv.org/pdf/2612.18240v1#page=28)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="en" %}

### How much can a late observation save?

Fix the public history. Let **P** be the probability of success for an ideal controller that knows the hidden world now. Let **W(k)** be the best success probability if it must issue k commands blind and then learns the world perfectly. The model assumes finitely many worlds with a known prior, finite public menus, a fixed deadline, deterministic restorable dynamics and success that remains credited. Observations depend on state and noise independent of the world. The actual policy can use only the public history. If its chosen move preserves success in worlds of total probability q, then P − W(1) measures the unavoidable cost of acting before the next reading. W(1) − q measures what a better choice could have saved with the same information. [§2, S1–S4](https://arxiv.org/pdf/2612.18240v1#page=2) · [Proposition 1](https://arxiv.org/pdf/2612.18240v1#page=3)

Each blind sequence covers the worlds where a winning continuation remains. Assign nonnegative weights to sequences so every initially solvable world receives total weight at least one. The smallest sum of weights is the fractional cover number τ⁎. For P above zero, **W(k) ≥ P / τ⁎**. With two equally likely solvable worlds, a shared first move keeps both. If the sets of live moves are disjoint, even perfect information one step later can save only half. The last k for which a single sequence covers all solvable worlds is the information deadline. At sufficiently large budgets, one more command extends this deadline by one if there is a neutral action that can precede any winning sequence without spoiling it. [Theorems 1–2](https://arxiv.org/pdf/2612.18240v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.18240v1#page=11)

Maximizing the probability mass left reachable is optimal when every possible subsequent history lets a public policy attain the remaining physical ceiling. A counterexample shows why. With three equally likely worlds, one move preserves all three but reveals nothing. Each needs a different last command, so success is 1/3. A probe preserves two and identifies which one remains, yielding 2/3. The ability to choose a correction matters as much as its existence. [Theorem A3](https://arxiv.org/pdf/2612.18240v1#page=13)

## Findings

### A late reading adds one win over a blind plan

In a separate enumeration of 32 held-out insertion layouts, an optimal public policy reached 61 of 64 layout–world pairs with the packet available before the first command. In 28 layouts both worlds were solvable but required incompatible first moves. Moving the packet past that decision lost one world per such layout, leaving 33. A plan with no observations already solved 32. Thus a late packet retained 33 of 61 attainable wins yet added just one of the 29 wins that an early packet added over acting blind. On 32 hinge layouts, both orders gave 38/64. [Fig. 3](https://arxiv.org/pdf/2612.18240v1#page=5) · [§D.3](https://arxiv.org/pdf/2612.18240v1#page=22)

{% assign timing = page.figures[3] %}
{% include paper-figure.html figure=timing lang="en" %}

Elapsed time has a separate control. In replay on 36 formal insertion and hinge layouts, a 30-second passive hold changed just 9 of 14,400 command-pair outcomes. With the world known first, 28 layouts were reachable without the hold and 27 with it. Choosing a command before learning the world left 18.9 reachable on average over tied choices even with no wait. That comparison concerns the particular dynamics of these simulated scenes. [Table 1](https://arxiv.org/pdf/2612.18240v1#page=6) · [§H.5](https://arxiv.org/pdf/2612.18240v1#page=31)

### From the first decision to the final score

The formal evaluation uses 18 layouts per task. Custom insertion and hinge run in MuJoCo 3.17.0 with a 2 ms step. The hinge hides the side of a mechanical stop. In robosuite 1.5.2 the hidden variable is friction, nominal or scaled by 0.72. Door pairs a handle press with a pull, and nut pairs a grasp with placement. All four tasks use simulated state readings. The paper’s “real” label means an LLM actually ran in the simulator. No physical robot or tactile sensor was tested. [Table A1](https://arxiv.org/pdf/2612.18240v1#page=17) · [§C.3](https://arxiv.org/pdf/2612.18240v1#page=19)

For each layout the auditor can compute the best policy that uses only public observations. Across both worlds it matched the physical ceiling at 126/144, even with just the opening packet. This is a reference computed from the layout’s own results. It establishes that the information available at the first decision sufficed. Each LLM ran in just one selected world per layout. Of the 72 starts, 63 were solvable. Only these can lose reachability, giving 189 first decisions across three models. All 216 episodes count for terminal success, including the 27 with no route from the start. The gate and direct branches share a proposal and reuse the episode if the gate keeps it. [Fig. 2](https://arxiv.org/pdf/2612.18240v1#page=3) · [Fig. A3](https://arxiv.org/pdf/2612.18240v1#page=20) · [§G.1](https://arxiv.org/pdf/2612.18240v1#page=29)

| Simulation, direct → iKUN | First-step losses | Final successes | First commands changed |
| --- | --- | --- | --- |
| gpt-6.2-sol | 22 → 7 of 63 | 35 → 45 of 72 | 35 of 72 |
| gemini-4-neon-high | 16 → 6 of 63 | 38 → 44 of 72 | 23 of 72 |
| claude-opus-5-5 | 19 → 7 of 63 | 33 → 45 of 72 | 39 of 72 |
| **Pooled** | **57 → 20 of 189** | **106 → 134 of 216** | **97 of 216** |

[Table A2, model identifiers](https://arxiv.org/pdf/2612.18240v1#page=18) · [Table A4, outcomes by task](https://arxiv.org/pdf/2612.18240v1#page=19)

The gate rescued 39 first moves and spoiled two, so 37 more episodes still had a winning continuation. Of the 39 rescues, 28 ended in success and 11 failed at the renewal. The overall net gain of 28 has a separate accounting. Across all paired episodes, 35 failures became wins and seven wins became failures. Renewal misses rose from 26/132 to 35/169 as more episodes reached that stage with a chance to win. [Table A6](https://arxiv.org/pdf/2612.18240v1#page=24) · [§H.2](https://arxiv.org/pdf/2612.18240v1#page=30)

The theoretical bound on harmful interventions uses the shadow score on both sides and assumes that the test case and shadows are exchangeable and the proposal is non-adaptive. Wang rejects exchangeability for the three-shadow setting. The two harmful replacements above are empirical counts based on actual reachability. [Theorem 4](https://arxiv.org/pdf/2612.18240v1#page=5) · [§B.3](https://arxiv.org/pdf/2612.18240v1#page=15)

Wang resampled layouts, keeping the three model outcomes together. First-step loss fell by 19.6 percentage points. Pooled success rose from 49.1% to 62.0%, a gain of 13.0 percentage points before rounding the rates. The 98.33% bootstrap interval for the gain was 6.0 to 19.9 points. The original protocol named GPT and Gemini, whose pooled gain was 11.1 points. Claude was a later replication. Gemini alone gained eight wins and lost two, with a Holm-adjusted exact p-value of 0.11. The pooled improvement also has exceptions. On the hard subset, first-step losses rose from eight to nine of 27 reachable starts. [§§C.3–D.1](https://arxiv.org/pdf/2612.18240v1#page=20) · [§5, Q3](https://arxiv.org/pdf/2612.18240v1#page=6) · [Table A12](https://arxiv.org/pdf/2612.18240v1#page=29)

{% assign outcomes = page.figures[4] %}
{% include paper-figure.html figure=outcomes lang="en" %}

### What does changing more commands buy?

On 36 layouts a lookahead planner chose the first move from the best two-command plan on the same shadows. The LLM still chose the second move. Out of 108 episodes, direct control solved 54, iKUN 69 and lookahead 67. The two-win gap between iKUN and lookahead was inconclusive (exact p = 0.50). The clearer difference was how often they changed the proposal, 54 versus 90 times. On the full evaluation, accounting for early stops, success per model call rose from 106/429 to 134/431. This amounts to 26% more successes per call. The gate itself took a median 2.8 ms in CPU replay. [Table A13](https://arxiv.org/pdf/2612.18240v1#page=30) · [Fig. 5d](https://arxiv.org/pdf/2612.18240v1#page=7) · [Table A9](https://arxiv.org/pdf/2612.18240v1#page=27)

On ins11, Claude’s I20 followed by I19 failed. With two moves left after I20, exhaustive search found I01 followed by I13. Across 25 distinct losing first moves paired with their insertion or hinge layouts, two further moves recovered 22. The last three could be recovered with two moves from a larger menu of 40 or three moves from the original 20. No LLM ran with a third call. On the 36 insertion and hinge layouts, the two-command replay gave 30/84 first-step losses for direct control and 15/84 for iKUN. Allowing three commands increased the reachable starts across the three models from 84 to 96. Direct control then lost 5/96, and the gate still tuned for two lost 7/96. These counts describe the options left by a recorded first move under each budget. [Fig. A12d and Table A11d](https://arxiv.org/pdf/2612.18240v1#page=28) · [Table A8](https://arxiv.org/pdf/2612.18240v1#page=27)

## Further Analysis

The most useful record for debugging a failed correction is the set of corrections that could have worked from the same checkpoint. It can separate a poor first stroke from a missed opportunity at the second.

**Limitation (author).** Sampling 16 continuations per prefix misplaced the decisive step in 37–44% of failed, initially reachable episodes, a warning for audits that cannot enumerate the menu. [§B.7](https://arxiv.org/pdf/2612.18240v1#page=17)

**Follow-up experiment.** This brief covers v1. I reproduced two of the four-lane layouts added in [v2, Appendix J.1](https://arxiv.org/pdf/2612.18240v2#page=30) and varied the physics. On C-F1, waiting cost the robot every chance to finish. With 50% heavier pucks, it could wait, learn the world and finish in a single push in all four worlds. In [How Much Can a Better First Move Recover?](/work-log/one-more-look/) I measured how much of the loss on new layouts I could recover by choosing a different opening.

**Proposed check.** Give the LLM exactly the support counts used by iKUN and compare advice alone with enforced replacement on matched layouts, tracking lost first moves and final wins separately. [§E.7](https://arxiv.org/pdf/2612.18240v1#page=26)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 삽입 오차를 정확히 알아챈 시점에 이미 남은 한 번의 동작으로는 오차를 바로잡을 수 없을 때가 있다.
- **기여.** Wang은 시뮬레이터에 저장한 상태에서 허용된 후속 동작을 모두 실행해 처음으로 성공할 길이 사라진 시점을 찾았다.
- **Novelty.** iKUN은 LLM의 첫 명령을 비슷한 환경에서의 실행 기록과 대조한다. 다른 명령을 지지하는 사례가 두 건 이상 더 많을 때만 제안을 바꾼다.
- **검증.** 네 가지 시뮬레이션 과제에서 처음에 성공할 수 있었던 189회 중 첫 단계에서 기회를 잃은 경우가 57회에서 20회로 줄었다. 전체 216회 중 최종 성공은 106회에서 134회로 늘었다.
- **한계.** 매번 20개 후보 중 하나를 고르고 총 두 번 명령하는 조건에서 내린 판정이다. 동작을 더 허용하면 다시 성공할 길이 생긴다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 검증 설계

### 두 번째 동작을 잘 골랐다면 삽입에 성공했을까?

Gemini가 홈 쪽으로 키를 옮긴 뒤 I07을 골라 앞으로 민다. 삽입에 실패한다. 같은 배치에서 다시 실행했을 때 Gemini는 마지막에 똑같이 I07을 고르고 이번에는 삽입에 성공한다. 두 번의 차이는 마지막으로 밀기 시작한 위치에 있다. 첫 시도에서 Gemini가 첫 동작의 결과를 관측했을 때 이미 성공할 방법이 사라졌다는 사실을 어떻게 확인할 수 있을까? [Fig. 4c](https://arxiv.org/pdf/2612.18240v1#page=6) · [Fig. A12a](https://arxiv.org/pdf/2612.18240v1#page=28)

Wang은 물체 배치 하나에 시뮬레이션 환경을 두 개씩 만든다. 논문에서는 각각을 하나의 세계라고 부른다. 삽입 과제에서는 기본 형상과 목표를 고정하고 숨겨 둔 가이드가 왼쪽으로 치우쳤는지 오른쪽으로 치우쳤는지만 바꾼다. 미리 정한 준비 동작을 실행하면 첫 관측이 나온다. LLM은 과제와 목표, 일정 간격으로 반올림한 물체 pose, 지금까지의 명령과 관측, 쓸 수 있는 명령 횟수, 동작 후보 20개를 JSON packet으로 받는다. 접촉한 위치에 가이드 방향을 짐작할 단서가 있다. 접촉력, 어느 세계인지 알려 주는 정답, 채점기의 성공 판정은 입력에서 빠진다. LLM은 도구를 쓰지 않고 명령 ID 하나만 반환한다. [§2](https://arxiv.org/pdf/2612.18240v1#page=2) · [§§C.1–C.2](https://arxiv.org/pdf/2612.18240v1#page=17) · [삽입 과제의 접촉 설명](https://arxiv.org/pdf/2612.18240v1#page=19)

준비 동작은 두 번의 선택 기회에 포함되지 않는다. 삽입 명령 하나를 끝까지 실행하면 시뮬레이션 시간으로 2.51초가 걸린다. 첫 동작으로 성공하면 바로 종료할 수 있다. 그렇지 않으면 바뀐 상태를 새 packet에 담아 모델을 한 번 더 호출한다. 이때 고르는 마지막 보정 명령이 논문에서 말하는 **renewal**이다. 같은 ID를 골라도 앞선 접촉으로 상태가 바뀌면 결과가 달라진다. 관측 시점을 조절하는 다른 예로 [JustRUA는 계획한 동작을 최대 20 control step까지만 실행한다](/paper/p/2611.16009/). 긴 동작 도중에도 새 관측을 받을 수 있는 방식이다. 이 연구에서는 한 동작을 마쳐야 다음 판단을 내릴 수 있다. [Tables A1–A2](https://arxiv.org/pdf/2612.18240v1#page=17)

### 한 행을 끝까지 읽으면 실패 시점이 보인다

검증할 때는 준비 동작이 끝난 상태로 돌아가 첫 명령 하나를 실행하고 그 결과를 checkpoint로 저장한다. 여기서 가능한 보정 명령 20개를 하나씩 실행하되 매번 같은 checkpoint로 되돌린다. 첫 명령 20개에 이 과정을 반복하면 한 세계에서 명령을 420번 실행해 400쌍의 성패를 표로 만들 수 있다. 표 전체에서 성공한 칸이 하나라도 있으면 처음에는 목표에 도달할 수 있었다. 특정 행에 성공한 칸이 있으면 그 행의 첫 명령을 **live**라고 부른다. 처음에는 해법이 있었는데 선택한 행에서 20개가 모두 실패하면 첫 단계에서 도달 가능성을 잃은 것이다. 성공할 칸이 있는 행에서 실패한 칸을 골랐다면 두 번째 판단에서 기회를 놓쳤다. 후보와 종료 시점을 고정하면 한 번 사라진 가능성이 돌아올 수 없다. 나중에 성공할 수 있다면 그때까지의 동작과 나머지 해법을 이어 붙여 앞선 checkpoint에서도 성공할 수 있기 때문이다. [§B.7](https://arxiv.org/pdf/2612.18240v1#page=16)

{% assign grid = page.figures[1] %}
{% include paper-figure.html figure=grid lang="ko" %}

ins12에서 Gemini가 고른 I04 뒤에는 보정 명령 20개가 모두 실패했고, iKUN이 첫 명령을 I16으로 바꾸자 I07로 삽입에 성공했다. 두 경우 모두 첫 동작의 방향은 홈이 있는 쪽이다. 같은 두 명령쌍을 재생한 Fig. 4c에서 I04는 옆으로 16 mm 이동하는 명령이다. I16은 옆으로 21 mm 옮기면서 깊이 방향으로 7 mm 물러난다. 이 위치에서 I07로 86 mm 전진하면 목표에 도달할 수 있다. 반대로 I04 뒤에 같은 I07을 쓰면 키가 너무 깊이 들어간다. ins12의 전수 재생 결과를 보면 I03 뒤에 I07을 써도 성공했다. 어느 쪽이든 성공하는 조합이 하나만 있으면 시작할 때 해법이 있었다는 근거가 된다. [Fig. 4b–c](https://arxiv.org/pdf/2612.18240v1#page=6) · [Table A11a와 Fig. A12a](https://arxiv.org/pdf/2612.18240v1#page=28)

### 첫 동작을 실행하기 전 iKUN이 아는 것

검증 단계에서는 두 세계의 상태를 모두 볼 수 있다. 실행 중인 제어기에는 공개 packet 한 개가 주어진다. iKUN은 이와 별개로 개발용 배치 16개에서 CPU 시간 약 45분을 들여 미리 만든 명령쌍별 결과표를 쓴다. 같은 과제에서 공개 packet을 기준으로 가까운 배치를 찾는다. 저자가 *shadow*라고 부르는 이 비교 사례를 삽입과 힌지에는 각각 네 개, 문과 너트에는 각각 세 개 쓴다. 평가 중인 배치의 정답표는 iKUN에 전달하지 않는다. [§4](https://arxiv.org/pdf/2612.18240v1#page=5) · [§C.1](https://arxiv.org/pdf/2612.18240v1#page=18)

첫 명령 후보 하나를 고정하고 shadow 하나를 빼 둔다. 나머지 shadow에서 평균 성공률이 가장 높은 보정 명령을 찾아 빼 둔 사례에 적용한다. 여기서 성공하면 첫 명령에 한 표를 준다. 빼 두는 사례를 바꿔 가며 얻은 표의 합이 **support**다. 어떤 행에서 드물게 성공하는 보정 명령이 있더라도 다른 배치에서 고른 보정 명령으로 실패하면 표를 받지 못한다. 실제로 shadow와 첫 명령을 조합한 5,040건 중 296건은 성공할 방법이 있었는데도 이 기준에서는 점수를 얻지 못했다. [§B.1](https://arxiv.org/pdf/2612.18240v1#page=14)

Fig. 1c의 별도 GPT 사례에서는 제안한 명령이 두 표, 최다 득표한 후보가 네 표를 얻었다. 두 표 차이이므로 명령을 바꾼다. 한 표 차이라면 원래 제안을 유지한다. 교체할 후보가 공동 1위라면 미리 두 동작을 정해 놓고 실행했을 때의 성공률이 더 높은 쪽, 그래도 같으면 ID가 작은 쪽을 고른다. 이 규칙은 본 실험 전에 고정했다. 다음 관측을 보고 마지막 명령을 고르는 역할은 여전히 LLM에 남는다. 잘못된 개입도 있었다. ins16에서는 원래 GPT가 I20으로 시작해 성공했는데 I16으로 바꾸면서 가능한 보정 명령이 전부 사라졌다. [Fig. 1c](https://arxiv.org/pdf/2612.18240v1#page=2) · [Proposition A3](https://arxiv.org/pdf/2612.18240v1#page=14) · [Fig. A12b](https://arxiv.org/pdf/2612.18240v1#page=28)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="ko" %}

### 관측이 한 번 늦어지면 얼마나 살릴 수 있을까?

지금까지 공개된 정보가 같다고 하자. **P**는 어느 세계인지 지금 아는 이상적인 제어기의 최대 성공 확률이다. **W(k)**는 추가 관측 없이 k개 명령을 먼저 내리고 나서야 세계를 정확히 알게 될 때 얻을 수 있는 최대 성공 확률이다. 이론에서는 가능한 세계가 유한하고 사전확률을 안다고 가정한다. 명령 목록도 공개된 유한 집합이며 종료 시점이 정해져 있다. 같은 세계에서 상태를 복원해 같은 동작을 하면 결과가 같고, 한 번 성공하면 판정이 유지된다. 관측은 물리 상태와 노이즈에 따라 달라지며 노이즈는 어느 세계인지와 독립이다. 실제 policy는 공개된 이력만 참고한다. 선택한 명령으로 여전히 도달 가능한 세계들의 확률 합을 q라 하자. P − W(1)은 다음 관측을 받기 전에 행동해야 해서 어쩔 수 없이 잃는 몫이다. W(1) − q는 같은 정보로도 더 좋은 선택을 했다면 지킬 수 있던 몫이다. [§2, S1–S4](https://arxiv.org/pdf/2612.18240v1#page=2) · [Proposition 1](https://arxiv.org/pdf/2612.18240v1#page=3)

관측 없이 실행할 명령열마다 실행한 뒤에도 성공할 수 있는 세계를 묶는다. 각 명령열에 0 이상의 가중치를 주되 처음에 성공할 수 있던 세계마다 자신을 포함하는 명령열들의 가중치 합이 1 이상이어야 한다. 이 조건을 만족하는 전체 가중치 합의 최솟값이 fractional cover number τ⁎다. P가 양수이면 **W(k) ≥ P / τ⁎**가 성립한다. 확률이 같은 두 세계에서 각각 해법이 있다고 하자. 공통으로 쓸 첫 동작이 있으면 두 세계를 모두 살릴 수 있다. 가능한 첫 동작이 전혀 겹치지 않으면 한 번 움직인 뒤에 정확한 정보를 얻어도 절반만 살릴 수 있다. 명령열 하나로 처음에 가능했던 모든 세계를 유지할 수 있는 마지막 k가 관측을 미뤄도 되는 한계다. 명령 횟수가 충분히 넉넉하고 성공할 모든 명령열 앞에 붙여도 결과가 유지되는 중립 동작이 있으면, 명령을 한 번 더 허용할 때 이 시점도 정확히 한 번 뒤로 밀린다. [Theorems 1–2](https://arxiv.org/pdf/2612.18240v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.18240v1#page=11)

다음 관측 때까지 도달 가능한 세계의 확률 합을 최대화하는 전략은 이후 가능한 모든 관측 이력에서 공개 정보만으로 남은 물리적 상한을 달성할 수 있을 때 최적이다. 저자의 반례를 보자. 확률이 같은 세계가 세 개이고 각 세계에서 서로 다른 마지막 명령이 필요하다. 첫 동작으로 세 세계를 모두 살려도 아무 정보도 얻지 못하면 마지막에 맞힐 확률은 1/3이다. 반면 탐색 동작으로 두 세계만 살리더라도 어느 쪽인지 구분할 수 있으면 성공 확률은 2/3이다. 해법을 남겨 두고 그중 무엇을 써야 할지 알아낼 수 있어야 한다. [Theorem A3](https://arxiv.org/pdf/2612.18240v1#page=13)

## 검증 결과

### 늦은 관측 덕분에 추가로 성공한 경우는 한 건이다

본 실험과 분리한 삽입 배치 32개를 전수 조사했다. 첫 명령 전에 packet을 주면 공개 정보를 최적으로 활용하는 policy가 배치와 세계를 조합한 64건 중 61건에 성공한다. 이 중 배치 28개에서는 두 세계에 각각 해법이 있으나 공통으로 쓸 첫 동작이 없다. 관측을 첫 명령 뒤로 늦추면 배치마다 한 세계씩 잃으므로 33건이 남는다. 관측 없이 두 동작을 미리 정해도 32건은 성공한다. 늦은 관측 조건에서 원래 가능했던 61건 중 33건을 달성했다는 말과, 일찍 관측해서 추가로 얻을 수 있던 29건 중 한 건만 건졌다는 말이 동시에 성립한다. 같은 방식으로 힌지 배치 32개를 조사하면 두 순서 모두 38/64였다. [Fig. 3](https://arxiv.org/pdf/2612.18240v1#page=5) · [§D.3](https://arxiv.org/pdf/2612.18240v1#page=22)

{% assign timing = page.figures[3] %}
{% include paper-figure.html figure=timing lang="ko" %}

시간이 흐르는 효과는 따로 확인했다. 본 실험의 삽입과 힌지 배치 36개에서 30초 동안 가만히 기다리게 한 뒤 재생하자 명령쌍 14,400개의 결과 중 9개가 달라졌다. 세계를 먼저 아는 조건에서 도달 가능한 배치 수는 대기 없이 28개, 대기를 넣으면 27개였다. 반면 세계를 알기 전에 명령을 내리면 대기 시간이 없어도 동점인 선택지들에 대해 평균 18.9개가 남았다. 이 비교는 해당 시뮬레이션 장면의 동역학에 한정된다. [Table 1](https://arxiv.org/pdf/2612.18240v1#page=6) · [§H.5](https://arxiv.org/pdf/2612.18240v1#page=31)

### 첫 판단에서 최종 성공까지

본 실험은 과제마다 배치 18개를 쓴다. 저자가 만든 삽입과 힌지 과제는 MuJoCo 3.17.0에서 2 ms 간격으로 계산한다. 힌지에서는 회전을 가로막는 부품이 어느 쪽에 있는지 숨긴다. robosuite 1.5.2의 두 과제에서는 마찰이 기본값인지 그 0.72배인지 숨긴다. 문은 손잡이를 누르고 당기는 순서, 너트는 집어서 내려놓는 순서로 진행한다. 네 과제 모두 시뮬레이터가 제공한 물체 상태를 쓴다. 논문의 ‘real’ 표시는 LLM을 실제로 호출해 시뮬레이터에서 실행했다는 뜻이다. 실물 로봇이나 촉각 센서를 쓴 실험은 없다. [Table A1](https://arxiv.org/pdf/2612.18240v1#page=17) · [§C.3](https://arxiv.org/pdf/2612.18240v1#page=19)

검증자는 각 배치의 전수 재생 결과로 공개 관측만 쓰는 최적 policy의 성적을 계산할 수 있다. 준비 동작 직후의 packet만 줘도 이 최적값은 두 세계를 모두 조사한 물리적 상한 126/144에 도달했다. 첫 판단에 필요한 정보가 이미 주어졌다는 근거다. 각 LLM은 배치마다 지정된 한 세계에서만 실행했다. 시작점 72개 중 63개에서 해법이 있었다. 첫 동작으로 도달 가능성을 잃을 수 있는 경우는 이 63개뿐이므로 세 모델을 합친 첫 단계 손실의 분모는 189다. 최종 성공률에는 처음부터 해법이 없던 27회까지 포함해 전체 216회를 쓴다. 직접 실행과 iKUN 실행은 첫 제안을 공유하며 iKUN이 제안을 유지하면 같은 실행 결과를 쓴다. [Fig. 2](https://arxiv.org/pdf/2612.18240v1#page=3) · [Fig. A3](https://arxiv.org/pdf/2612.18240v1#page=20) · [§G.1](https://arxiv.org/pdf/2612.18240v1#page=29)

| 시뮬레이션, 직접 실행 → iKUN | 첫 단계 손실 | 최종 성공 | 첫 명령 교체 |
| --- | --- | --- | --- |
| gpt-6.2-sol | 63회 중 22 → 7 | 72회 중 35 → 45 | 35/72 |
| gemini-4-neon-high | 63회 중 16 → 6 | 72회 중 38 → 44 | 23/72 |
| claude-opus-5-5 | 63회 중 19 → 7 | 72회 중 33 → 45 | 39/72 |
| **통합** | **189회 중 57 → 20** | **216회 중 106 → 134** | **97/216** |

[Table A2의 모델명](https://arxiv.org/pdf/2612.18240v1#page=18) · [Table A4의 과제별 결과](https://arxiv.org/pdf/2612.18240v1#page=19)

iKUN이 첫 동작을 바꿔 도달 가능성을 되살린 경우가 39회, 오히려 없앤 경우가 2회였다. 따라서 첫 동작 이후에도 성공할 기회가 남은 경우는 37회 늘었다. 되살린 39회 중 28회는 실제로 성공했고 11회는 마지막 보정에서 실패했다. 이때의 성공 28회와 전체 성공 순증 28회는 집계 방식이 다르다. 전체 실행을 짝지어 보면 실패가 성공으로 바뀐 경우가 35회, 성공이 실패로 바뀐 경우가 7회다. 첫 동작 뒤에도 성공할 여지가 있는 경우가 늘면서 마지막에 기회를 놓친 횟수는 132회 중 26회에서 169회 중 35회로 바뀌었다. [Table A6](https://arxiv.org/pdf/2612.18240v1#page=24) · [§H.2](https://arxiv.org/pdf/2612.18240v1#page=30)

잘못된 개입에 대한 이론적 상한은 평가 배치와 shadow 양쪽에 같은 채점 기준을 적용하고, 이 배치들이 통계적으로 서로 교환 가능하며 제안자가 shadow의 결과에 맞춰 제안을 바꾸지 않는다고 가정한다. 저자는 shadow가 세 개인 조건에서 교환 가능성 가설을 기각했다. 앞서 집계한 역효과 두 건은 실제 도달 가능성으로 판정한 관측값이다. [Theorem 4](https://arxiv.org/pdf/2612.18240v1#page=5) · [§B.3](https://arxiv.org/pdf/2612.18240v1#page=15)

저자는 같은 배치의 세 모델 결과를 묶어 배치 단위로 bootstrap을 수행했다. 첫 단계 손실률은 19.6%p 낮아졌다. 통합 성공률은 49.1%에서 62.0%로 올랐다. 반올림하기 전의 값으로 계산한 개선 폭은 13.0%p이고 98.33% 신뢰구간은 6.0~19.9%p였다. 처음 계획에 명시된 GPT와 Gemini만 합치면 11.1%p 올랐다. Claude는 이후 같은 규칙으로 재현한 실험이다. Gemini만 보면 여덟 번의 성공을 얻고 두 번을 잃었으며 exact test의 Holm 보정 후 p값은 0.11이었다. 평균과 흐름이 다른 조건도 있다. 난도가 높은 배치 중 처음에 도달할 수 있었던 27회에서는 첫 단계 손실이 8회에서 9회로 늘었다. [§§C.3–D.1](https://arxiv.org/pdf/2612.18240v1#page=20) · [§5, Q3](https://arxiv.org/pdf/2612.18240v1#page=6) · [Table A12](https://arxiv.org/pdf/2612.18240v1#page=29)

{% assign outcomes = page.figures[4] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

### 명령을 더 많이 바꾸거나 한 번 더 쓸 수 있다면

배치 36개에서는 같은 shadow에서 가장 좋은 두 동작의 조합을 찾고 그 첫 동작을 쓰는 lookahead planner도 비교했다. 여기서도 두 번째 명령은 LLM이 고른다. 108회 중 직접 실행은 54회, iKUN은 69회, lookahead는 67회 성공했다. iKUN과 lookahead의 성공 두 건 차이만으로 우열을 가리기는 어렵다(exact p = 0.50). 두 방식의 차이가 뚜렷한 지점은 첫 제안을 바꾼 횟수로 각각 54회와 90회다. 전체 평가에서 조기 종료를 반영한 모델 호출당 성공 횟수는 직접 실행의 106/429에서 iKUN의 134/431로 약 26% 늘었다. CPU에서 재생해 측정한 iKUN의 개입 결정 시간은 중앙값 2.8 ms였다. [Table A13](https://arxiv.org/pdf/2612.18240v1#page=30) · [Fig. 5d](https://arxiv.org/pdf/2612.18240v1#page=7) · [Table A9](https://arxiv.org/pdf/2612.18240v1#page=27)

ins11에서 Claude가 I20 뒤에 I19를 실행했을 때는 실패했다. I20 뒤에 동작을 두 번 더 허용하고 전수 탐색하자 I01과 I13을 차례로 실행하는 해법이 나왔다. 삽입과 힌지에서 첫 단계에 실패한 배치와 명령의 고유 조합 25건 중 22건은 이렇게 두 동작을 더 써서 복구할 수 있었다. 남은 세 건도 후보를 40개로 늘려 두 번 움직이거나 기존 후보 20개로 세 번 움직이면 복구할 수 있었다. LLM을 세 번 호출한 실험은 없었다. 삽입과 힌지 배치 36개만 놓고 보면 총 두 번의 명령을 허용한 재생에서 첫 단계 손실은 직접 실행 30/84, iKUN 15/84였다. 총 세 번을 허용하자 세 모델을 합쳐 처음부터 도달 가능한 경우가 84회에서 96회로 늘었다. 이때는 두 번에 맞춰 둔 iKUN의 첫 단계 손실이 7/96으로 직접 실행의 5/96보다 많았다. 여기서 판정한 대상은 기록된 첫 동작 뒤에 남은 선택지다. [Fig. A12d와 Table A11d](https://arxiv.org/pdf/2612.18240v1#page=28) · [Table A8](https://arxiv.org/pdf/2612.18240v1#page=27)

## 추가 분석

마지막 보정이 실패했을 때 필자가 먼저 보고 싶은 기록은 같은 checkpoint에서 성공할 수 있었던 보정 명령의 목록이다. 그 목록으로 첫 동작부터 잘못 골랐는지, 마지막에 남은 기회를 놓쳤는지 나눠 볼 수 있다.

**한계(저자).** 각 단계에서 후속 동작을 16개씩만 표본으로 뽑으면 원래 도달 가능했던 실패 사례의 37~44%에서 결정적인 실패 시점을 잘못 짚었다. [§B.7](https://arxiv.org/pdf/2612.18240v1#page=17)

**후속 실험.** 이 소개 글은 v1을 다룬다. 이후 [v2 부록 J.1](https://arxiv.org/pdf/2612.18240v2#page=30)에 추가된 네 레인 실험 중 두 배치를 재현하고 물리 조건을 바꿔 봤다. C-F1에서 첫 명령으로 기다리면 네 세계 모두에서 실패했다. 퍽을 1.5배 무겁게 하자 기다린 뒤 어느 세계인지 알려 주는 조건에서 네 세계 모두 한 번에 끝낼 수 있었다. 새 배치에서 첫 명령을 바꿔 되찾을 수 있는 기회가 얼마나 되는지 Work Log의 [첫 동작을 바꾸면 얼마나 만회할 수 있을까](/work-log/one-more-look/)에 정리했다.

**확인 제안.** 같은 배치에서 iKUN이 쓰는 명령별 득표수를 LLM에 알려 주기만 할 때와 교체를 강제할 때의 첫 단계 손실과 최종 성공을 각각 비교해 보자. [§E.7](https://arxiv.org/pdf/2612.18240v1#page=26)
