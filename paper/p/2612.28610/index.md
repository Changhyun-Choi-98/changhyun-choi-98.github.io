---
layout: paper-brief
nav_exclude: true
section: paper
title: "Budget-Aware State Criticality via Optimal Interventions under Decaying Agency"
description: "When should CODA spend an expert action? On MiniGrid UnlockPickup, it beat Lazy-MDP at 17 allowed interventions but fell behind at 19 with the same expert."
paper_id: arxiv:2612.28610
permalink: /paper/p/2612.28610/
comment_id: paper-2612.28610
date: 2026-12-23
published_on: 2026-12-17
language: en
comments: true
authors: ["Niklas Dieckow", "Pierre-Alexandre Murena"]
affiliations: ["Hamburg University of Technology"]
venue: "arXiv preprint (under review)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.28610v1
aliases: ["CODA", "Criticality via Optimal Interventions under Decaying Agency", "Deep CODA", "Cascaded Value Iteration"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.28610v1
summary: "CODA calls a state critical when improving the current action is worth giving up some control over future actions. With one shared expert on MiniGrid UnlockPickup, CODA led Lazy-MDP in normalized return at a cap of 17 interventions, but Lazy-MDP led at 19."
summary_ko: "CODA는 이후의 개입 기회를 일부 잃더라도 지금 행동을 바꿀 가치가 있는 상태를 critical state로 본다. MiniGrid UnlockPickup에서 같은 expert를 쓸 때 개입 한도가 17회면 CODA의 normalized return이 Lazy-MDP보다 높았고 19회면 순서가 뒤집혔다."
paper_format: theory
paper_tags: [domain.machine-learning, domain.control-theory, contribution.theory, contribution.method, artifact.theorem, artifact.policy, goal.interpretability]
featured_tags: [domain.control-theory, contribution.theory, learning.online-rl, metric.intervention-rate, evalenv.simulation]
conditions:
  - label: "Finite discounted MDP · optimal stopping, existence, value error and reward scaling"
    source: "§§3–4.5, Theorem 1, Propositions 1–5, Appendices A–B"
    tags: [methodrole.proposed-method, protocol.theoretical-proof]
  - label: "Cascaded value iteration · tabular CliffMaze and fully observed MiniGrid UnlockPickup · fallback and decay sweeps"
    source: "Algorithms 1–2, §5, Figs. 2 and 7, Tables 1–2"
    tags: [methodrole.proposed-method, learning.model-based-rl, evalenv.simulation, probe.controlled-ablation, repro.environment-spec, repro.hyperparameters]
  - label: "UnlockPickup · CODA-exp with the same stage-zero set throughout an episode and a shared expert · 200 episodes"
    source: "§5.1, Fig. 8, Table 4, Appendix D.5.1"
    tags: [methodrole.proposed-method, evalenv.simulation, scenario.multi-stage, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, probe.matched-baseline, metric.task-score, metric.intervention-rate, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
  - label: "Tabular CliffMaze · CODA-exp with the shared expert · 100 episodes"
    source: "Fig. 9 and Table 5"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score, metric.intervention-rate, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
  - label: "CliffMaze and UnlockPickup · shared expert with Lazy-MDP, State Importance or random selection"
    source: "§5.1 and Tables 4–5"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, metric.task-score, metric.intervention-rate, statistics.paired-trials, statistics.confidence-interval]
  - label: "UnlockPickup · expected fallback advantage of the same expert"
    source: "Appendix E.1, Eq. 11 and Table 8"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, statistics.confidence-interval]
  - label: "Relaxed evaluation · CODA-exp uses every stage and its own actions in both grid worlds"
    source: "Appendix E.2, Tables 9–10"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score, statistics.paired-trials, statistics.confidence-interval]
  - label: "Relaxed evaluation · Lazy-MDP uses its own actions in both grid worlds"
    source: "Appendix E.2, Tables 9–10"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, statistics.paired-trials, statistics.confidence-interval]
  - label: "Deep CODA · off-policy updates during simulation with fresh policy rollouts and fallback trajectories"
    source: "§4.1.3, Appendix C, Appendix D.5.2, Table 7"
    tags: [methodrole.proposed-method, learning.online-rl, role.critic, backbone.mlp, mechanism.regression, collectionmethod.policy-rollouts, dataunit.trajectory, datasource.simulation-data, metric.training-time, repro.hyperparameters]
  - label: "Continuous CliffMaze · classification against a discretized reference"
    source: "§5 and Table 3"
    tags: [methodrole.proposed-method, evalenv.simulation, taskgen.classification, probe.error-analysis, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "LunarLander · Deep CODA · 100-intervention cap and 500 evaluation episodes"
    source: "§5.1, Fig. 5, Table 6"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score, metric.intervention-rate, statistics.multiple-seeds, statistics.standard-error]
  - label: "LunarLander · discrete-action Lazy-MDP, State Importance, random and fallback alone"
    source: "§5.1 and Table 6"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, metric.intervention-rate, statistics.standard-error]
  - label: "MuJoCo Hopper · Deep CODA · uncapped intervention count and 100 evaluation episodes"
    source: "§5.1, Fig. 4 and Appendix D.5.2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, task.locomotion, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score, metric.intervention-rate, statistics.multiple-seeds]
  - label: "MuJoCo Hopper · State Importance and random interventions at comparable counts"
    source: "§5.1 and Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.locomotion, protocol.closed-loop-rollout, metric.task-score, metric.intervention-rate, probe.matched-baseline]
figures:
  - image: /paper/p/2612.28610/images/one-intervention.png
    alt:
      en: "Three columns of five states with blue circles at positions three and four for CODA, two through four for Lazy-MDP and three for SI."
      ko: "다섯 상태 중 CODA는 셋째와 넷째, Lazy-MDP는 둘째부터 넷째까지, SI는 셋째만 파란색으로 표시했다."
    caption:
      en: "Rows two and four offer the same immediate rewards. Only CODA distinguishes them. Read each blue circle in the first column as a decision with the single intervention still available."
      ko: "둘째와 넷째 행은 즉시 받는 reward가 같다. 둘을 구분하는 열은 CODA뿐이다. 첫 열의 파란 원은 각각 개입 기회 한 번이 남아 있을 때의 판정이다."
    locator: "Fig. 1 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.28610v1#page=6
  - image: /paper/p/2612.28610/images/cliffmaze-fallbacks.png
    alt:
      en: "CliffMaze maps for four fallback policies and four decay rates, with critical cells in yellow and a passage through the central cliff."
      ko: "CliffMaze에서 fallback policy 네 종류와 decay rate 네 값에 따라 critical state를 노란색으로 표시한 지도."
    caption:
      en: "Compare columns within a row to hold decay fixed. In the top row a cautious fallback shifts much of the yellow to the left of the passage, where the agent needs help approaching it."
      ko: "같은 행에서 열을 옮기면 decay를 고정하고 fallback만 바꿀 수 있다. 맨 위 행 오른쪽의 조심스러운 policy에서는 통로로 접근하도록 도와야 하는 왼쪽에 노란 칸이 몰린다."
    locator: "Fig. 2 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.28610v1#page=7
  - image: /paper/p/2612.28610/images/unlockpickup-states.png
    alt:
      en: "Nine selected MiniGrid states from the approach to the locked door through the turn toward the box in the second room."
      ko: "잠긴 문에 접근해 옆방의 상자를 향해 돌아서기까지 MiniGrid의 경로에서 고른 아홉 상태."
    caption:
      en: "The first panel already follows key pickup and a turn. The door opens in the middle row. The panels show only states that CODA selected along an optimal path at β = 0.5."
      ko: "첫 장면에서는 이미 열쇠를 집고 방향을 틀었다. 가운데 줄에서 문이 열린다. β = 0.5일 때 최적 경로에서 CODA가 선택한 상태만 모은 그림이다."
    locator: "Fig. 7c · PDF p. 23"
    source: https://arxiv.org/pdf/2612.28610v1#page=23
  - image: /paper/p/2612.28610/images/unlockpickup-budget.png
    alt:
      en: "Normalized return on UnlockPickup against the intervention cap. The blue CODA curve leads orange Lazy-MDP at 17 and trails it at 19."
      ko: "UnlockPickup의 개입 한도별 normalized return. 파란 CODA 곡선이 17회에서는 주황색 Lazy-MDP보다 높고 19회에서는 낮다."
    caption:
      en: "Stars mark a significant lead over the runner-up. The dotted line shows a separate policy optimized for the exact cap B. The colored curves compare rules that all call the same expert."
      ko: "별표는 차점과 유의한 차이가 난 지점이다. 점선은 한도 B에 맞춰 최적화한 별도 policy다. 색이 있는 곡선은 같은 expert를 언제 호출하는지 비교한다."
    locator: "Fig. 8 · PDF p. 25"
    source: https://arxiv.org/pdf/2612.28610v1#page=25
---

## At a Glance

- **Problem.** Two decisions can offer the same immediate gain, yet only one comes just before a much better chance to use the last expert action.
- **Contribution.** CODA identifies states where every optimal policy would override a particular fallback policy.
- **Novelty.** Each request can reduce the chance that future requests take effect. The authors solve a sequence of optimal stopping problems to price the opportunity to wait.
- **Evidence.** With a shared expert and at most 17 interventions per episode in MiniGrid UnlockPickup, CODA scored 0.49 in normalized return against 0.41 for Lazy-MDP.
- **Limitation.** At 19 interventions Lazy-MDP led 0.81 to 0.72. The main comparison reused one set of critical states throughout an episode.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Result and Assumptions

### Why two blue circles can mean one intervention

Start at the top of the first column. Whichever action the agent takes, it moves down one row. The fallback policy always takes the action worth zero. Switching to the other action pays 1 in the second row, 3 in the third and 1 in the fourth. Both actions pay zero at the two ends. The agent has one override. At which row should it do so? [§4.5 and Fig. 1](https://arxiv.org/pdf/2612.28610v1#page=6) · [Reward assignment](https://arxiv.org/pdf/2612.28610v1#page=7)

Work backward. With the override still available in row four, taking 1 beats waiting for the final zero. One row earlier, 3 beats even an undiscounted 1. Now consider row two. Taking 1 leaves the fallback in charge for the rest of the episode. Waiting yields the discounted value of 3 one step later. For illustration, take a discount factor of 0.9. From row two, waiting is worth 2.7 and acting is worth 1. The agent waits, takes 3 in row three and receives zero in rows four and five.

Row four is blue because CODA asks what to do there if the intervention is still available. On the path just traced, the agent reaches row four having spent it. The figure shows the set C₀ for zero previous requests. At one previous request the set C₁ is empty in this example. [Eq. 2](https://arxiv.org/pdf/2612.28610v1#page=3) · [§4.1.1](https://arxiv.org/pdf/2612.28610v1#page=4)

State Importance (SI) measures variance across optimal action values. Since both actions lead to the same next row, the future adds the same constant to both values. Rows two and four therefore have equal variance. The SI threshold in the figure excludes both. Lazy-MDP charges 0.25 per override, so both gains of 1 clear the charge. CODA can separate them because spending the last intervention in row two costs the opportunity to collect 3. [§3](https://arxiv.org/pdf/2612.28610v1#page=2) · [Proposition 5](https://arxiv.org/pdf/2612.28610v1#page=6)

### What changes when a request fails?

CODA stands for Criticality via Optimal Interventions under Decaying Agency. The authors start with a finite Markov decision process and a discount factor below one. They pair the observed state s with k, the number of requests already made. Each count defines a stage. The fallback policy ρ is fixed. A request takes effect with probability λₖ, which starts positive, never increases and depends only on k. [§4, Eq. 1](https://arxiv.org/pdf/2612.28610v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.28610v1#page=12)

| Decision | Who supplies this action? | State at the next observation |
| --- | --- | --- |
| Defer with NOOP | The fallback draws an action | Next state, same k |
| Request accepted | The agent supplies its proposed action | Next state, k + 1 |
| Request rejected | The fallback draws an action | Next state, k + 1 |

A rejected request and a deliberate deferral can produce identical motion. Only the request consumes an opportunity. With exponential decay, λₖ = exp(−βk), so at β = 0.5 the first three acceptance probabilities are approximately 1, 0.61 and 0.37. If the second request fails, the third still faces 0.37. A step schedule instead accepts the first K requests with certainty and rejects all later ones. [§4.1](https://arxiv.org/pdf/2612.28610v1#page=3)

### What does waiting buy?

For each action, form its Q-value by adding the immediate reward to the discounted expected value of the successor state. The stage used for that successor depends on the decision above. After the cutoff K, the fallback runs alone, so its value supplies the starting point for cascaded value iteration. For exponential decay the authors cut off at K = ceil(−ln(0.01)/β). [Proposition 1](https://arxiv.org/pdf/2612.28610v1#page=4) · [Algorithms 1–2](https://arxiv.org/pdf/2612.28610v1#page=16)

1. **Price a request.** At stage k, use the already solved stage k + 1. Weight the best action value by λₖ and the fallback average by 1 − λₖ. Their sum is the stopping value. A request ends the current stage even when the episode continues.
2. **Price a deferral.** Average action values under ρ with stage k still available next time. Keep the larger of this continuation value and the fixed stopping value at each state. Repeat until the largest absolute change falls below the chosen tolerance.
3. **Record the decision.** Include a state in Cₖ only if stopping strictly wins. A tie allows an optimal policy to defer. Solve the preceding stage with these values and work back to zero.

Suppose no state warranted intervention at a stage with positive acceptance probability. Always deferring would be optimal there, giving exactly the fallback value. Later stages can offer no more control and can always defer, so the next stage has the same value. Any action improving on the fallback for just one step would then make a request worthwhile. Only an optimal fallback rules out every such improvement. By Theorem 1, a suboptimal fallback gives a nonempty critical set at every stage with positive acceptance. An optimal fallback gives none. [Lemmas 1–2](https://arxiv.org/pdf/2612.28610v1#page=13) · [Theorem 1](https://arxiv.org/pdf/2612.28610v1#page=14)

Multiplying every reward by the same positive constant scales both sides of each comparison equally. With ρ and λ fixed, the exact critical sets survive a change of reward units. A fixed Lazy-MDP penalty can change the decision under that rescaling. Approximate values still need care near ties, where a small numerical error can reverse the comparison. [Proposition 3](https://arxiv.org/pdf/2612.28610v1#page=14) · [Remark 2](https://arxiv.org/pdf/2612.28610v1#page=18)

## Implications

### A cautious policy may need help approaching a cliff

CliffMaze has a single passage across the central cliff and a goal at bottom right. With a uniform random fallback, the cells next to the cliff often warrant intervention. A fallback that minimizes return can steer toward danger from farther away, expanding the region where help pays. The careful fallback avoids the cliff so thoroughly that the challenge becomes getting it to approach the passage from the left. The map changes even with the same maze and decay rate. [§5](https://arxiv.org/pdf/2612.28610v1#page=7) · [Appendix A.2](https://arxiv.org/pdf/2612.28610v1#page=12)

{% assign maze = page.figures[1] %}
{% include paper-figure.html figure=maze lang="en" %}

In fully observed MiniGrid UnlockPickup, the authors fix the layout seed. The agent needs a key, must unlock the door between two rooms and then reach the box in the far corner to interact with it. At β = 0.5 with uniform ρ, CODA selects 759 of 17,284 states. On an optimal path it skips the state just before picking up the key. It selects the state after pickup and a turn, states around opening the door and the state immediately after dropping the key. [Appendix D.2](https://arxiv.org/pdf/2612.28610v1#page=23)

The authors suggest the fallback might pick up the key by chance, leaving more control for the door. Lowering β makes later requests more likely to succeed and brings the state before pickup into the set. The choice of decay also matters at a fixed horizon. At K = 10 with uniform ρ, exponential, linear and step schedules mark 5.94%, 16.72% and 29.54% of the states respectively. [Table 1](https://arxiv.org/pdf/2612.28610v1#page=22)

{% assign states = page.figures[2] %}
{% include paper-figure.html figure=states lang="en" %}

### Which states are worth an expert action?

In the downstream simulation, each method chooses when to call a shared pretrained expert. The simulator executes every requested action up to the cap B per episode. Otherwise a uniform random policy acts. CODA consults C₀ again at every decision, even after spending an intervention. This isolates the timing rule from the quality of the replacement action. It also leaves the stage-dependent strategy out of the main comparison. [§5.1](https://arxiv.org/pdf/2612.28610v1#page=8)

The authors sweep parameters and use cross-fitting to choose a configuration per method. The table shows normalized return. The caps count permitted calls per episode. A score of 0.49 does not imply that 49% of episodes succeeded. [Appendix D.5.1](https://arxiv.org/pdf/2612.28610v1#page=24) · [Tables 4–5](https://arxiv.org/pdf/2612.28610v1#page=25)

| Simulation and episodes | Cap B | CODA | Lazy-MDP | SI | Random |
| --- | --- | --- | --- | --- | --- |
| UnlockPickup · 200 | 13 | 0.15 | 0.11 | 0.09 | 0.07 |
| UnlockPickup · 200 | 17 | **0.49** | 0.41 | 0.38 | 0.19 |
| UnlockPickup · 200 | 18 | 0.54 | 0.58 | 0.57 | 0.22 |
| UnlockPickup · 200 | 19 | 0.72 | **0.81** | 0.72 | 0.30 |
| CliffMaze · 100 | 16 | 0.89 | **0.94** | 0.55 | −0.01 |

Bold marks a lead over the runner-up supported by a paired 95% bootstrap interval. On UnlockPickup the highest mean among the four rules belongs to CODA from 13 through 17, with a significant lead only at 17 in that range. At 19 the significant lead goes to Lazy-MDP. The separate CODA-step(B) reference optimizes for the exact cap and reaches 0.75 at 17. The reusable C₀ rule leaves a gap of 0.26 to that reference.

{% assign budget = page.figures[3] %}
{% include paper-figure.html figure=budget lang="en" %}

At B = 13, the appendix reports average discounted returns over 200 episodes. With a shared expert the scores are 0.152 for CODA and 0.114 for Lazy-MDP. In the relaxed comparison CODA rises to 0.233 and Lazy-MDP stays at 0.114. Two choices change together. Both methods supply their own actions, and CODA switches from C₀ to the set indexed by the number of past requests. The comparison cannot tell us how much of the gain came from remembering the count alone. [Tables 8–9](https://arxiv.org/pdf/2612.28610v1#page=28)

### Can a neural network recover the same decisions?

Deep CODA learns the comparison from rollout data. A value network combines state features with Fourier features of k/K. It estimates the gain A from proposing the best action over the fallback at the next stage and the value Ω of retaining the current stage. A positive λₖA − Ω triggers a request. Two critics learn action values from replay, and their estimated increments averaged over fallback actions teach the network Ω. A separate buffer of fallback trajectories supplies multi-step return targets for the fallback value. The actor maximizes the first critic, while the second evaluates its proposal for the advantage target. [§4.1.3](https://arxiv.org/pdf/2612.28610v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.28610v1#page=21)

On continuous CliffMaze the authors discretize the space into 3,025 states and 16 actions to obtain an approximate reference. After 20 iterations, three seeds give a mean classification error of 3.1% and F1 of 0.946. Agreement with this reference measures how well the network recovers the labels. The next test measures return from acting on them. [§5](https://arxiv.org/pdf/2612.28610v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.28610v1#page=24)

In LunarLander with B = 100, CODA at β = 0.5 averaged 50.9 calls and a return of 2.7 ± 4.3. Lazy-MDP at η = 3 averaged 51.7 calls and −5.7 ± 3.2. These are similar mean counts under the same cap, with three seeds per parameter and 500 evaluation episodes. The uncertainties are standard errors. On MuJoCo Hopper, with no cap and 100 evaluation episodes, CODA came within 0.02 of SI in normalized return at comparable counts. [Fig. 4](https://arxiv.org/pdf/2612.28610v1#page=9) · [Evaluation setup](https://arxiv.org/pdf/2612.28610v1#page=25) · [Table 6](https://arxiv.org/pdf/2612.28610v1#page=26)

## Further Analysis

For a system with limited expert help, I would evaluate each proposed correction against the best later use of that opportunity, as CODA does in the five-state example.

**Limitation (authors).** Continuous control required a training run per parameter, and the authors left β below 0.5 untested there. [§6](https://arxiv.org/pdf/2612.28610v1#page=9)

**Proposed check.** At B = 13, keep the expert and initial states fixed, switch only between C₀ and Cₖ, and record return and how often the agent exhausts its budget before opening the door.

### Related Papers

- [How ReSET spends one takeover at the first alarm and checks both continuations from that state](/paper/p/2612.24820/)
- [How FMSA separates a request to pause from the decision to repair a grasp](/paper/p/2612.26338/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 지금 행동을 바꿔 얻는 이득이 같아도 한쪽에서는 바로 다음 순간에 마지막 개입 기회를 훨씬 값지게 쓸 수 있다.
- **기여.** CODA는 특정 fallback policy를 기준으로 모든 최적 policy가 개입을 택하는 상태를 찾는다.
- **Novelty.** 개입을 요청할 때마다 다음 요청이 받아들여질 확률을 낮출 수 있다. 저자들은 기다릴 기회의 가치를 일련의 optimal stopping 문제로 계산한다.
- **검증.** MiniGrid UnlockPickup에서 같은 expert를 episode당 최대 17회 호출할 수 있을 때 normalized return은 CODA가 0.49, Lazy-MDP가 0.41이었다.
- **한계.** 한도가 19회면 Lazy-MDP가 0.81로 CODA의 0.72를 앞섰다. 주 비교에서는 episode 내내 같은 critical state 집합을 썼다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 결과와 가정

### 개입은 한 번인데 파란 원이 두 개인 이유

첫 열의 맨 위에서 시작하자. 어느 action을 택해도 다음 행으로 한 칸 내려간다. 에이전트가 개입하지 않을 때 행동을 정하는 기본 정책을 fallback policy라고 한다. 여기서는 이 policy가 매번 reward가 0인 행동을 고른다. 다른 행동을 택하면 둘째 행에서 1, 셋째 행에서 3, 넷째 행에서 1을 받을 수 있다. 맨 위와 맨 아래에서는 두 행동 모두 0을 준다. 에이전트가 딱 한 번 행동을 바꿀 수 있다면 어디서 바꾸는 게 좋을까? [§4.5와 Fig. 1](https://arxiv.org/pdf/2612.28610v1#page=6) · [Reward 설정](https://arxiv.org/pdf/2612.28610v1#page=7)

끝에서부터 거꾸로 계산해 보자. 넷째 행까지 기회가 남아 있다면 마지막 행의 0을 기다리기보다 지금 1을 받는 편이 낫다. 한 칸 위인 셋째 행에서는 다음 행의 1을 전혀 할인하지 않더라도 지금 받을 수 있는 3이 더 크다. 이제 둘째 행으로 가 보자. 여기서 1을 받으면 남은 구간을 전부 fallback에 맡겨야 한다. 한 번 기다리면 다음 행의 3을 지금 가치로 할인한 만큼 얻는다. 설명을 위해 discount factor를 0.9로 두면 둘째 행에서 기다릴 때의 가치는 2.7이고 지금 개입할 때의 가치는 1이다. 따라서 둘째 행은 그냥 지나가고 셋째 행에서 3을 받은 뒤 넷째와 다섯째 행에서는 0을 받는다.

넷째 행이 파란색인 이유는 개입 기회가 아직 남아 있을 때 그 자리에서 어떻게 할지를 CODA가 묻기 때문이다. 방금 따라온 경로에서는 셋째 행에서 이미 기회를 썼다. 그림의 첫 열은 이전 요청 횟수가 0일 때의 집합 C₀를 보여준다. 한 번 요청한 뒤의 집합 C₁은 이 예에서 비어 있다. 실제로 지나가는 칸이 완전히 같아도 그곳에서 할 수 있는 일은 달라진다. [Eq. 2](https://arxiv.org/pdf/2612.28610v1#page=3) · [§4.1.1](https://arxiv.org/pdf/2612.28610v1#page=4)

State Importance(SI)는 최적 policy를 따를 때 각 행동의 가치인 Q값이 얼마나 흩어져 있는지 분산으로 잰다. 어느 쪽을 택해도 같은 행에 도착하므로 미래 가치는 두 Q값에 똑같이 더해진다. 결국 둘째와 넷째 행에서 분산이 같다. 그림의 SI 기준은 두 행을 모두 제외한다. 반면 Lazy-MDP는 개입할 때마다 0.25를 차감하므로 두 행 모두 이득 1이 비용을 넘는다. CODA는 둘째 행에서 기회를 쓰면 다음 행에서 3을 받을 수 없다는 점까지 반영해 둘을 구분한다. [§3](https://arxiv.org/pdf/2612.28610v1#page=2) · [Proposition 5](https://arxiv.org/pdf/2612.28610v1#page=6)

### 요청이 거절되면 무엇이 달라지는가

CODA는 Criticality via Optimal Interventions under Decaying Agency의 약자다. 저자들은 상태와 행동의 수가 유한하고 discount factor가 1보다 작은 Markov decision process에서 출발한다. 관측한 상태 s에 지금까지 개입을 요청한 횟수 k를 붙인다. 이 횟수로 stage를 구분하고 fallback policy ρ는 고정한다. 요청을 받아들일 확률 λₖ는 처음에 양수이고 이후 커지지 않는다. 요청한 action이나 현재 위치와 관계없이 k만으로 정해진다. [§4, Eq. 1](https://arxiv.org/pdf/2612.28610v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.28610v1#page=12)

| 결정 | 이번 행동을 정하는 주체 | 다음 관측 시점의 상태 |
| --- | --- | --- |
| NOOP로 위임 | Fallback이 행동을 뽑는다 | 새 상태와 기존 k |
| 개입 요청 수락 | 에이전트가 제안한 행동을 쓴다 | 새 상태와 k + 1 |
| 개입 요청 거절 | Fallback이 행동을 뽑는다 | 새 상태와 k + 1 |

처음부터 위임해도 요청을 거절당했을 때와 같은 동작이 나올 수 있다. 기회를 소모한 쪽은 요청한 쪽뿐이다. Exponential decay에서는 λₖ = exp(−βk)다. β = 0.5를 대입하면 첫 세 요청의 수락 확률은 차례로 약 1, 0.61, 0.37이다. 두 번째 요청이 거절되더라도 세 번째 요청은 0.37의 확률로 받아들여진다. Step 방식에서는 처음 K개 요청을 모두 받아들인 뒤 나머지는 전부 거절한다. [§4.1](https://arxiv.org/pdf/2612.28610v1#page=3)

### 기다릴 기회에 얼마만큼의 가치가 있는가

어떤 행동의 Q값은 당장 받을 reward에 다음 상태의 기대 가치를 할인해 더한 값이다. 위 표에 따라 다음 상태에서 사용할 stage가 달라진다. 개입을 더 받아들이지 않는 stage K에서는 ρ만 작동하므로 ρ를 계속 따를 때의 가치부터 구한다. 여기서 한 단계씩 거꾸로 풀어 가는 방법이 cascaded value iteration이다. 저자들은 exponential decay에서 K = ceil(−ln(0.01)/β)로 잘라 그 이후 수락 확률을 0으로 둔다. [Proposition 1](https://arxiv.org/pdf/2612.28610v1#page=4) · [Algorithms 1–2](https://arxiv.org/pdf/2612.28610v1#page=16)

1. **지금 요청할 가치를 구한다.** Stage k에서 요청하면 다음에는 이미 계산해 둔 stage k + 1로 넘어간다. 그 단계의 최대 Q값에 λₖ를 곱하고 ρ가 행동을 고를 때의 평균 Q값에 1 − λₖ를 곱해 더한다. 이 합이 stopping value다. 개입으로 끝나는 건 현재 stage다. Episode는 계속될 수 있다.
2. **이번에 위임할 가치를 구한다.** 다음에도 stage k를 유지한다고 놓고 ρ에 따라 Q값을 평균한다. 이렇게 구한 continuation value와 앞에서 고정한 stopping value 중 큰 쪽을 각 상태의 새 가치로 쓴다. 갱신 전후 차이의 절댓값이 모든 상태에서 허용 오차보다 작아질 때까지 반복한다.
3. **선택을 기록한다.** Stopping value가 엄격히 큰 상태만 Cₖ에 넣는다. 동점이면 위임해도 최적인 policy가 있기 때문이다. 이 단계의 가치로 앞 단계를 풀고 같은 과정을 stage 0까지 반복한다.

수락 확률이 양수인데도 개입할 이유가 있는 상태가 하나도 없는 stage를 가정해 보자. 항상 위임해도 최적이므로 그 단계의 가치는 ρ의 가치와 같다. 다음 단계에서는 개입 기회가 더 좋아질 수 없고 언제든 위임할 수 있으므로 역시 같은 가치가 나온다. 그렇다면 딱 한 번 행동을 바꾸고 다시 ρ에 맡겨서 이득을 볼 수 있는 상태가 하나라도 있으면 거기서 요청하는 편이 유리하다. 어디서도 그런 개선이 불가능하려면 ρ가 이미 최적이어야 한다. 이 논증이 Theorem 1의 핵심이다. ρ가 최적에 못 미치면 수락 확률이 양수인 모든 stage에 critical state가 적어도 하나씩 있다. ρ가 최적이면 하나도 없다. [Lemmas 1–2](https://arxiv.org/pdf/2612.28610v1#page=13) · [Theorem 1](https://arxiv.org/pdf/2612.28610v1#page=14)

모든 reward에 같은 양의 상수를 곱하면 비교하는 두 값도 같은 배수로 커지거나 작아진다. ρ와 λ를 고정한 채 reward의 단위를 바꿔도 정확히 계산한 critical state 집합은 그대로다. Lazy-MDP에서는 차감하는 비용을 고정하고 reward만 바꾸면 판정이 달라질 수 있다. 근삿값으로 풀 때는 동점에 가까운 상태에서 작은 수치 오차가 부등호 방향을 바꿀 수 있다. [Proposition 3](https://arxiv.org/pdf/2612.28610v1#page=14) · [Remark 2](https://arxiv.org/pdf/2612.28610v1#page=18)

## 결과가 의미하는 것

### 조심스러운 policy는 절벽 쪽으로 다가가도록 도와야 한다

CliffMaze에서는 가운데 절벽을 가로지르는 통로가 한 곳뿐이고 목표는 오른쪽 아래에 있다. 균등 무작위로 행동하는 fallback을 쓰면 절벽 바로 옆 칸에서 개입할 이유가 자주 생긴다. Return을 최소화하는 policy는 더 멀리서도 위험한 쪽으로 움직이므로 일찍 개입해야 하는 영역이 넓어진다. 반대로 조심스러운 policy는 절벽을 철저히 피한다. 이때는 왼쪽에서 통로 입구로 다가가게 만드는 일이 어렵다. 같은 미로에서 decay를 고정해도 누구에게 맡기느냐에 따라 지도가 달라진다. [§5](https://arxiv.org/pdf/2612.28610v1#page=7) · [Appendix A.2](https://arxiv.org/pdf/2612.28610v1#page=12)

{% assign maze = page.figures[1] %}
{% include paper-figure.html figure=maze lang="ko" %}

MiniGrid UnlockPickup에서는 전체 상태를 관측할 수 있게 하고 배치를 정하는 seed를 고정했다. 에이전트는 열쇠를 집고 두 방 사이의 잠긴 문을 연 뒤 옆방 구석의 상자까지 가서 상자를 조작해야 한다. 균등 무작위 ρ와 β = 0.5를 쓰면 전체 17,284개 상태 중 759개가 선택된다. 최적 경로를 따라가 보면 열쇠를 집기 직전은 빠져 있다. 열쇠를 집은 뒤 몸을 돌린 상태, 문을 열기 직전과 직후, 열쇠를 내려놓은 직후는 들어 있다. [Appendix D.2](https://arxiv.org/pdf/2612.28610v1#page=23)

저자들은 우연히라도 ρ가 열쇠를 집을 때까지 기다리면 문을 열 때 쓸 기회를 아낄 수 있다고 해석한다. β를 낮춰 이후 요청이 더 잘 받아들여지게 하면 열쇠를 집기 직전도 집합에 포함된다. 마지막 stage를 같게 맞춰도 확률을 낮추는 방식이 영향을 미친다. K = 10이고 ρ가 균등 무작위일 때 전체 상태 중 선택된 비율은 exponential에서 5.94%, linear에서 16.72%, step에서 29.54%다. [Table 1](https://arxiv.org/pdf/2612.28610v1#page=22)

{% assign states = page.figures[2] %}
{% include paper-figure.html figure=states lang="ko" %}

### 어떤 상태에 expert의 행동 한 번을 쓸 것인가

선택한 상태가 실제로 유용한지 보는 시뮬레이션에서는 규칙이 바뀐다. 각 방법이 같은 사전학습 expert를 언제 부를지 정한다. Episode별 한도 B에 이르기 전까지는 요청한 행동을 반드시 실행한다. 호출하지 않거나 기회를 다 쓰면 균등 무작위 policy가 행동한다. CODA는 한 번 개입한 뒤에도 매번 C₀를 다시 조회한다. 이렇게 하면 대체 행동의 품질을 맞추고 호출 시점을 비교할 수 있다. 대신 앞에서 설명한 단계별 전략은 주 비교에서 빠진다. [§5.1](https://arxiv.org/pdf/2612.28610v1#page=8)

저자들은 여러 파라미터를 탐색한 뒤 cross-fitting으로 방법별 설정을 골랐다. 표의 값은 normalized return이고 B는 한 episode에서 허용하는 최대 호출 횟수다. 0.49를 전체 episode의 49%가 성공했다는 뜻으로 읽으면 안 된다. [Appendix D.5.1](https://arxiv.org/pdf/2612.28610v1#page=24) · [Tables 4–5](https://arxiv.org/pdf/2612.28610v1#page=25)

| 시뮬레이션과 episode 수 | 한도 B | CODA | Lazy-MDP | SI | 무작위 |
| --- | --- | --- | --- | --- | --- |
| UnlockPickup · 200 | 13 | 0.15 | 0.11 | 0.09 | 0.07 |
| UnlockPickup · 200 | 17 | **0.49** | 0.41 | 0.38 | 0.19 |
| UnlockPickup · 200 | 18 | 0.54 | 0.58 | 0.57 | 0.22 |
| UnlockPickup · 200 | 19 | 0.72 | **0.81** | 0.72 | 0.30 |
| CliffMaze · 100 | 16 | 0.89 | **0.94** | 0.55 | −0.01 |

굵은 값은 차점과의 차이가 paired bootstrap 95% 신뢰구간에서 유의한 경우다. UnlockPickup의 13회부터 17회까지는 네 방법 중 CODA의 평균이 매번 가장 높다. 이 구간에서 차점과 유의한 차이가 난 한도는 17회뿐이다. 19회에서는 반대로 Lazy-MDP가 유의하게 앞선다. 정확히 그 한도 B에 맞춰 최적화한 별도 기준인 CODA-step(B)는 17회에서 0.75에 도달한다. C₀를 반복해서 쓰는 방식과 0.26만큼 차이가 난다.

{% assign budget = page.figures[3] %}
{% include paper-figure.html figure=budget lang="ko" %}

부록에서는 B = 13일 때 200개 episode의 평균 discounted return을 비교했다. 같은 expert를 쓰면 CODA가 0.152, Lazy-MDP가 0.114다. 제약을 완화하면 CODA가 0.233으로 오르고 Lazy-MDP는 0.114에 머문다. 여기서는 조건 두 가지가 함께 바뀐다. 두 방법이 각각 자기 policy로 개입 행동을 고르고 CODA는 C₀ 대신 지금까지의 요청 횟수에 해당하는 집합을 쓴다. 따라서 요청 횟수를 기억한 효과가 전체 이득에서 얼마나 되는지는 따로 알 수 없다. [Tables 8–9](https://arxiv.org/pdf/2612.28610v1#page=28)

### 신경망도 같은 상태에서 개입할까

Deep CODA는 rollout 데이터로 두 가치를 비교하는 법을 학습한다. Value network에서 상태 특징과 k/K의 Fourier feature를 결합한다. 한 출력 A는 다음 단계의 Q값을 기준으로 최선의 행동이 ρ의 평균보다 얼마나 나은지를, 다른 출력 Ω는 현재 단계를 유지할 가치를 추정한다. λₖA − Ω가 양수면 개입을 요청한다. 두 critic은 replay buffer에서 행동 가치를 학습한다. ρ가 뽑은 행동에 대해 critic이 추정한 단계별 가치 차이를 평균해 Ω의 학습 target으로 쓴다. 별도로 모은 ρ의 trajectory에서는 여러 step의 return으로 ρ의 가치에 대한 학습 target을 만든다. Actor가 첫째 critic의 값을 높이도록 학습하고 둘째 critic은 advantage target을 만들 때 actor의 제안을 평가한다. [§4.1.3](https://arxiv.org/pdf/2612.28610v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.28610v1#page=21)

연속 공간의 CliffMaze를 3,025개 상태와 16개 행동으로 이산화하고 앞의 표 기반 방식으로 풀어 근사 기준을 만들었다. 20회 반복 학습 후 세 seed의 평균 분류 오류율은 3.1%, F1은 0.946이었다. 이 수치는 신경망의 판정이 근사 기준과 얼마나 일치하는지 보여준다. 그 판정대로 개입했을 때 받는 return은 다음 실험에서 따로 측정한다. [§5](https://arxiv.org/pdf/2612.28610v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.28610v1#page=24)

LunarLander에서 B = 100으로 두면 β = 0.5인 CODA는 평균 50.9회 개입해 return 2.7 ± 4.3을 얻었다. η = 3인 Lazy-MDP는 평균 51.7회에 −5.7 ± 3.2였다. 같은 상한 아래 평균 개입 횟수가 비슷한 두 설정이다. 파라미터별 seed는 세 개, 평가 episode는 500개이며 ±는 표준오차다. 한도 없이 100개 episode로 평가한 MuJoCo Hopper에서는 개입 횟수가 비슷한 지점끼리 비교할 때 CODA와 SI의 normalized return 차이가 0.02 이내였다. [Fig. 4](https://arxiv.org/pdf/2612.28610v1#page=9) · [평가 조건](https://arxiv.org/pdf/2612.28610v1#page=25) · [Table 6](https://arxiv.org/pdf/2612.28610v1#page=26)

## 추가 분석

필자는 expert에게 도움을 청할 횟수가 제한된 시스템이라면 다섯 상태 예시처럼 지금 행동을 고쳐 얻는 이득과 같은 기회를 나중에 가장 잘 썼을 때의 이득을 비교하겠다.

**한계(저자).** 연속 제어에서는 파라미터마다 따로 학습해야 했고 β가 0.5보다 작은 조건은 시험하지 않았다. [§6](https://arxiv.org/pdf/2612.28610v1#page=9)

**확인 제안.** B = 13에서 expert와 초기 상태를 고정하고 C₀와 Cₖ 중 무엇을 조회할지만 바꾼 뒤 return과 문을 열기 전에 기회를 다 쓴 episode 비율을 함께 비교하자.

### 관련 논문

- [ReSET이 첫 경보에서 한 번만 제어를 넘기고 같은 상태에서 두 실행 결과를 대조하는 방법](/paper/p/2612.24820/)
- [FMSA가 일시정지 요청과 파지를 다시 시도할 결정을 분리하는 방법](/paper/p/2612.26338/)
