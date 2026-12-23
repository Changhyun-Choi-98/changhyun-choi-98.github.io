---
layout: paper-brief
nav_exclude: true
section: paper
title: "PlanSpan: Learning Adaptive Execution Horizons for Vision-Language-Action Models"
description: "PlanSpan learns when to query a frozen VLA. Across 50 MetaWorld tasks, π₀.₅ success rose from 67.75% to 73.11% while calls per episode fell from 26.91 to 7.71."
paper_id: "arxiv:2612.36206"
permalink: /paper/p/2612.36206/
comment_id: paper-2612.36206
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Aleksandar Krnjaic", "Guodong Long", "Dinh Dang Khoa Le", "Dikai Liu"]
affiliations: ["Faculty of Engineering and Information Technology, University of Technology Sydney"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36206v1
aliases: ["PlanSpan", "Horizon Wager", "Adaptive Execution Horizons", "SmolVLA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36206v1
  - label: Project
    url: https://alek5k.github.io/plan_span/
summary: "PlanSpan learns how many of a frozen VLA’s 50 proposed actions to execute before asking again. With only terminal rewards, it gained 5.36 percentage points on π₀.₅ and 6.98 on SmolVLA in MetaWorld, using over 70% fewer calls than each backbone’s most successful baseline."
summary_ko: "PlanSpan은 고정한 VLA가 제안한 action 50개 중 몇 개를 실행한 뒤 다시 물을지 학습한다. 과제의 최종 결과만 보상으로 썼는데도 MetaWorld에서 각 backbone의 가장 강한 비교군보다 success rate가 π₀.₅에서 5.36%p, SmolVLA에서 6.98%p 올랐고 호출 수는 모두 70% 넘게 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.theory, artifact.policy, goal.success-improvement, goal.compute-efficiency]
featured_tags: [family.vla, execution.action-chunking, learning.online-rl, bench.meta-world, metric.simulation-success-rate]
conditions:
  - label: "Horizon Wager · optimal choice between one and two adviser readings"
    source: "§IV-A, Fig. 2, Eqs. 4–6 and Table I, PDF pp. 3–4"
    tags: [artifact.theorem, protocol.theoretical-proof, metric.success-rate]
  - label: "Horizon Wager · tabular PPO with two observed reversal probabilities and three training seeds"
    source: "§IV-B and Table I, PDF p. 4"
    tags: [methodrole.proposed-method, evalenv.simulation, learning.online-rl, inference.deterministic, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, repro.seeds, repro.hyperparameters]
  - label: "Horizon Wager · Fixed-5 and Fixed-10 on the same 200,000 flights"
    source: "§IV-B and Table I, PDF p. 4"
    tags: [methodrole.baseline, evalenv.simulation, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
  - label: "PlanSpan training · one PPO actor and critic for each task and backbone, 15,000 target episodes per pair"
    source: "§III-B–D, §V-A, Fig. 1, Eq. 3 and Table IV, PDF pp. 2–4, 7"
    tags: [methodrole.proposed-method, family.vla, modelscope.specialist-model, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, traincoverage.single-task-training, fusion.concatenation, role.critic, inference.sampling, modality.proprioception, modality.language, evalenv.simulation, bench.meta-world, datasource.simulation-data, dataunit.episode, collectionmethod.policy-rollouts, annotation.success-label, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
  - label: "PlanSpan with frozen π₀.₅ · 50 tasks including lever pulling and door locking, 200 starts each"
    source: "Fig. 1, §§III, V–VI and Tables II–V, PDF pp. 2–5, 7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, fusion.concatenation, modality.language, modality.proprioception, execution.action-chunking, execution.receding-horizon, execution.closed-loop, agent.replanning, evalenv.simulation, bench.meta-world, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate, object.articulated-object]
  - label: "PlanSpan with frozen SmolVLA · 50 tasks, 200 starts each, including the five Very Hard tasks"
    source: "Fig. 1, §§III, V–VI and Tables II–V, PDF pp. 2–5, 7"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, fusion.concatenation, modality.language, modality.proprioception, execution.action-chunking, execution.receding-horizon, execution.closed-loop, agent.replanning, evalenv.simulation, bench.meta-world, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
  - label: "SmolVLA · Push the mug, three calls in the authors’ illustrated rollout"
    source: "Project page, Examples, Push the mug and Fig. 1, PDF p. 2"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, evalenv.simulation, bench.meta-world, armcount.single-arm, morphology.two-finger, scenario.tabletop, execution.action-chunking, execution.receding-horizon, protocol.qualitative-demo, release.demo-video]
  - label: "Frozen π₀.₅ · fixed prefixes of 5, 10, 25 and 50 actions"
    source: "§V-A and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, adapt.frozen-backbone, execution.action-chunking, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
  - label: "Frozen SmolVLA · fixed prefixes of 5, 10, 25 and 50 actions"
    source: "§V-A and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, adapt.frozen-backbone, execution.action-chunking, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
  - label: "Frozen π₀.₅ · PACE and PACE (Δ-action) with predicted XYZ displacements"
    source: "§§V–VI and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, adapt.frozen-backbone, action.cartesian-delta, execution.action-chunking, execution.receding-horizon, agent.replanning, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
  - label: "Frozen SmolVLA · PACE and PACE (Δ-action) with predicted XYZ displacements"
    source: "§§V–VI and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, adapt.frozen-backbone, action.cartesian-delta, execution.action-chunking, execution.receding-horizon, agent.replanning, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
  - label: "Frozen π₀.₅ · VLA-Corrector with a ten-step prediction window and 10 or 50 action caps"
    source: "§§V–VI and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, adapt.frozen-backbone, execution.action-chunking, execution.event-triggered-control, agent.replanning, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
  - label: "Frozen SmolVLA · VLA-Corrector with a ten-step prediction window and 10 or 50 action caps"
    source: "§§V–VI and Tables II, III, V, PDF pp. 4–5, 7"
    tags: [methodrole.baseline, family.vla, adapt.frozen-backbone, execution.action-chunking, execution.event-triggered-control, agent.replanning, execution.closed-loop, evalenv.simulation, bench.meta-world, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, probe.matched-baseline, metric.success-rate]
figures:
  - image: /paper/p/2612.36206/images/planspan.png
    alt:
      en: "The frozen VLA sends its visual features and proposed actions to PlanSpan, which also reads robot state and remaining time."
      ko: "고정한 VLA의 visual feature와 action chunk, 로봇 상태와 남은 시간을 PlanSpan이 함께 읽는 구조."
    caption:
      en: "Follow the orange arrow. It moves the boundary between the blue actions the robot will execute and the gray actions it will discard. The VLA has already generated both parts."
      ko: "주황색 화살표가 가리키는 경계 왼쪽의 파란 부분만 실행한다. 회색으로 표시한 뒷부분도 VLA가 이미 생성했지만 로봇은 쓰지 않는다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.36206v1#page=2
  - image: /paper/p/2612.36206/images/horizon-wager.png
    alt:
      en: "A drone has to pass two gates. The wind may reverse at the first gate, and each new direction reading is 90% accurate."
      ko: "두 관문을 통과해야 하는 드론. 첫 관문에서 바람이 뒤집힐 수 있고 방향을 새로 물을 때마다 정답률은 90%다."
    caption:
      en: "Both schedules start with the same instruction. The last column shows which one risks a new error at Gate 1. Compare that risk with the 5% or 20% chance of a wind reversal."
      ko: "두 경로 모두 처음에는 오른쪽으로 기운다. 마지막 열에서 어느 경로가 첫 관문에서 새 판단의 오류를 감수하는지 보고 바람이 뒤집힐 확률 5% 또는 20%와 비교하면 된다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.36206v1#page=3
---

## At a Glance

- **Problem.** A robot can correct a bad move by asking its policy for a fresh prediction. The same request can interrupt a sequence that was going to work.
- **Contribution.** PlanSpan decides how many commands to keep each time a frozen vision-language-action model (VLA) proposes 50.
- **Novelty.** The scheduler learns from success or failure at the end of each attempt. It receives no bonus for skipping a call.
- **Evidence.** On 50 simulated MetaWorld tasks, SmolVLA succeeded in 73.40% of attempts with PlanSpan and 66.42% with five commands per call. Mean calls fell from 30.58 to 7.91.
- **Limitation.** Each task and backbone needs its own online training. Calls per attempt leave the elapsed time on a physical robot unresolved.

{% assign controller = page.figures[0] %}{% include paper-figure.html figure=controller lang="en" %}

## Mechanism

### Why a mug takes three predictions

A red arm reaches toward a white mug beside a coffee machine. The fingers are still above the mug when the model makes its second prediction. Six actions later the controller requests a third. This time it commits to as many as 48 actions, enough to bring the fingers around the mug and move it toward the machine. Watch the three segments of [Push the mug in the authors’ MetaWorld examples](https://alek5k.github.io/plan_span/#rollouts). Each number in the player answers a question the robot has to settle before it starts that segment. How far should it follow this prediction before looking again?

The **prediction horizon** stays at 50 actions for both SmolVLA, used here, and π₀.₅. The **execution horizon** is the number PlanSpan selects from the front of that sequence. Even a six-action decision costs a full VLA prediction. At the next call the model sees the result of those six commands and generates a new sequence from that state. There is no queue of old commands to finish first. [Fig. 1 and §III-A–B](https://arxiv.org/pdf/2612.36206v1#page=2)

| Component | Information available at the start of a segment | Output |
| --- | --- | --- |
| Frozen VLA | Language instruction, camera image and the robot’s sensed state, or proprioception | A 50-row action chunk and the projected image tokens |
| PlanSpan input layers | Mean of those tokens, all 50 rows and current proprioception | Three learned projections concatenated with the fraction of the episode’s step budget left |
| Actor | The combined features | One score for each integer from 5 through 50 |
| Critic during training | The same features, including the proposed motion | Estimated return from this decision onward |

The instruction influences the proposed motion through the VLA. The scheduler gets no separate command text or privileged object coordinates. If a single action has width d, the scheduler sees a 50 × d array. The paper leaves the full action layout, coordinate frame and camera placement unspecified. Its definition of remaining time is precise. After 23 steps of a budget T, the fraction is (T − 23) / T. [§III-C, Eq. 2](https://arxiv.org/pdf/2612.36206v1#page=3)

At evaluation the actor picks the length with the highest score. The controller executes the first 17 commands, drops 33 rows and calls SmolVLA again. The second call supplies a fresh chunk, of which the robot executes six actions and discards 44. The third call comes after 23 actions, and the simulator declares success after 28 more. That is **51 commands executed** for lengths that add up to 71. The last 20 commands inside the selected prefix go unused. I reconstructed the count from the [clip](https://alek5k.github.io/plan_span/assets/rollouts/coffee-push.mp4), [call timings](https://alek5k.github.io/plan_span/assets/rollouts/coffee-push.vtt) and [authors’ player](https://alek5k.github.io/plan_span/rollouts.js). At 20 video frames per second, the last segment runs from 1.15 to 2.55 seconds. This converts playback time to actions, without assuming a physical control frequency.

### How the first 17 actions get credit

MetaWorld checks for termination after every command. During a prefix the scheduler has no opportunity to change its mind. Once the prefix runs out, a continuing episode triggers another prediction. Success, failure or a timeout ends the episode immediately. This separates the choice of when to ask again from [the decision to stop the entire task in Knowing When to Stop](/paper/p/2612.19947/), which tests whether the goal would survive a 30-step hold.

There are two clocks. The robot took 51 steps to push the mug, while the scheduler made just three decisions. A semi-Markov decision process lets each decision occupy a different number of steps. Applied to this example, the training rule assigns the three transitions rewards of 0, 0 and +1. A timeout on the last segment would change the final reward to −1. With no discount, the return at the first decision is still +1 on success. The expected return is twice the probability of success minus one, regardless of how many calls it took. [§III-B–D, Eq. 3](https://arxiv.org/pdf/2612.36206v1#page=3)

During training, the actor samples a length from its 46 choices, initially equally likely. Proximal policy optimization (PPO) compares the outcome with the critic’s estimate. Better outcomes than expected favor the sampled choices, while worse ones push their probabilities down. The discount γ and the generalized advantage estimation parameter λ are both one, so the final outcome enters even the earliest decision’s advantage estimate at full weight. The PPO clipping range is 0.2. Each network has two hidden layers with 128 and 64 units. The VLA weights stay fixed. [§V-A](https://arxiv.org/pdf/2612.36206v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.36206v1#page=7)

[DEHP also learns a prefix length with PPO (in Korean)](/paper/briefs/dehp/). Its critic sees the state alone and its continuation value carries a duration-dependent discount. [Elastic Queries RL (in Korean)](/paper/briefs/eqrl/) jointly changes a latent input, the number of denoising steps and the prefix length. PlanSpan restricts the learned choice to that last variable after the proposal is available. [§II-B](https://arxiv.org/pdf/2612.36206v1#page=2)

### When can a free second opinion hurt?

{% assign wager = page.figures[1] %}{% include paper-figure.html figure=wager lang="en" %}

In the paper’s Horizon Wager a drone has to lean the right way for both halves of a ten-second flight. It gets a direction reading at takeoff. The wind can reverse only after five seconds, and the player knows the reversal probability q before choosing a schedule. Each reading is 90% accurate. Given q, the errors are independent of each other and of the wind reversal. An incorrect first reading already costs the flight. [Fig. 2 and Eqs. 4–5](https://arxiv.org/pdf/2612.36206v1#page=3)

Ask again at the midpoint and both readings must be right, giving 0.9 × 0.9 = 81% success. Hold the first correction throughout and it must be right initially and stay right, giving 0.9 × (1 − q). At 5% reversal risk, holding wins with 85.5%. At 20%, holding falls to 72%, so the second reading is worth taking. The threshold is the 10% chance of a fresh error.

Each forecast occurs half the time. Choosing the better schedule for each yields 83.25% success and 1.5 calls per flight, compared with 81% and two calls for always asking again. With a single learned score per forecast, PPO recovered the rule in all three training seeds. On 200,000 matched flights it reached 83.30% with 1.499 calls. This proof relies on an observed risk and independent errors. A camera image of a mug supplies no such probability, and the example alone cannot tell us why the actor picked six. [§IV-A–B, Table I](https://arxiv.org/pdf/2612.36206v1#page=4)

## Evidence

### Which baseline sets the comparison?

The authors held one public checkpoint per backbone fixed across all 50 MetaWorld manipulation tasks. They trained a separate scheduler for every task and backbone combination, targeting 15,000 online episodes apiece. Eight parallel environments supplied 512 horizon decisions each per rollout, or 4,096 decisions. The actor and critic updated together in minibatches of 64 for up to four passes. Table IV lists one MetaWorld training seed, 42. The three seeds above belong to the flight game. [§V](https://arxiv.org/pdf/2612.36206v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.36206v1#page=7)

All nine methods faced the same 200 starts per task. Each cell below gives **success rate and mean VLA calls per episode** over 10,000 attempts for that method and backbone. Every task gets equal weight. The count includes the first prediction and failed attempts. [Table II](https://arxiv.org/pdf/2612.36206v1#page=5)

| MetaWorld simulation | π₀.₅ | SmolVLA |
| --- | ---: | ---: |
| Fixed-5 | 67.64% · 30.12 | 66.42% · 30.58 |
| Fixed-10 | 64.48% · 15.94 | 65.22% · 15.66 |
| Fixed-25 | 61.22% · 6.80 | 59.14% · 6.96 |
| Fixed-50 | 56.56% · 3.70 | 50.96% · 3.95 |
| VLA-Corrector, cap 10 | 64.42% · 18.41 | 66.10% · 17.80 |
| VLA-Corrector, cap 50 | 58.51% · 6.88 | 53.72% · 7.36 |
| PACE | 60.40% · 6.85 | 55.80% · 7.01 |
| PACE (Δ-action) | 67.75% · 26.91 | 66.30% · 28.82 |
| **PlanSpan** | **73.11% · 7.71** | **73.40% · 7.91** |

[PACE looks for a dip in predicted speed (in Korean)](/paper/briefs/pace/). If it finds none, it runs all 50 commands. The Δ-action variant looks for a dip in the magnitude of the difference between consecutive XYZ displacement commands. An arm moving steadily at high speed can have very similar consecutive displacements. The two rules can therefore give different answers on the same path. VLA-Corrector interrupts execution when observed visual features diverge from its predictions. It uses a ten-step prediction window under both caps. [§V-A](https://arxiv.org/pdf/2612.36206v1#page=4) · [§VI](https://arxiv.org/pdf/2612.36206v1#page=5)

The most successful alternative for π₀.₅ is PACE (Δ-action). PlanSpan gains 5.36 percentage points and cuts calls by 71.4%. For SmolVLA the reference is Fixed-5, giving a gain of 6.98 points and a 74.1% reduction. The paper’s 7.9% and 10.5% express relative increases in success. For a different tradeoff, Fixed-50 uses fewer than four calls on average with either backbone, but loses 16.55 and 22.44 points against PlanSpan.

Could each task simply need a different constant? Even picking the best of the four fixed lengths for each π₀.₅ task after seeing the results yields 70.53%, still 2.58 points behind PlanSpan. On lever pulling alone, the comparison with Fixed-5 goes from 49.5% to 83.5% over 200 starts, with 34.13 fewer calls per episode. That result leaves open how much the policy benefits from seeing the actual chunk versus knowing how far the episode has progressed. [§VI](https://arxiv.org/pdf/2612.36206v1#page=5)

### Do the savings survive when every method succeeds?

A failed attempt can keep asking for predictions until timeout. A policy that succeeds more often could therefore save calls simply by ending more episodes early. Appendix A matches starts by task and seed separately for each backbone. If even one of the nine methods fails, that start drops out of the call comparison. The success rates in Table III still use all 10,000 starts. Only the call counts switch to the shared successes, with each retained episode weighted equally. [Appendix A, Table III](https://arxiv.org/pdf/2612.36206v1#page=7)

| Shared successes | Best baseline by overall success | PlanSpan | Fixed-50 |
| --- | ---: | ---: | ---: |
| π₀.₅ · 4,336 | PACE (Δ-action) · 11.85 | 3.73 | 1.77 |
| SmolVLA · 3,777 | Fixed-5 · 13.22 | 4.09 | 1.79 |

The gap persists even when every attempt in the comparison ends in success. Those starts can still take different numbers of robot steps to complete. The filter also removes every case where changing the schedule rescued a failure or lost a success. For a deployment budget, start with the all-attempt averages. To convert those counts into time, we would also need the cost of each VLA prediction, the added scheduler and the motion itself.

## Further Analysis

With a trained policy in hand, I would expose its proposed sequence to a separate scheduler. That keeps the motion generator fixed while letting experience change the timing of feedback.

**Limitation (authors).** The evidence covers two backbones on one simulator benchmark, and the cost of training a new scheduler recurs for each task. [§VII](https://arxiv.org/pdf/2612.36206v1#page=5)

**Proposed check.** On new seeds, draw lengths from PlanSpan’s choices in other attempts at the same task with similar time left. Comparing success, calls, steps and elapsed time against PlanSpan would test how much the current observation and proposal add to a schedule based on time alone.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 잘못 움직이기 시작했을 때는 policy를 다시 불러 경로를 고칠 수 있다. 그대로 두면 성공할 동작도 새 예측이 끼어들면서 흐트러질 수 있다.
- **기여.** 고정한 vision-language-action model(VLA)이 매번 제안하는 명령 50개 중 어디까지 실행할지를 PlanSpan이 정한다.
- **Novelty.** 마지막에 과제가 성공했는지만 보고 실행 길이를 학습한다. VLA 호출을 아껴도 추가 보상은 없다.
- **검증.** MetaWorld 시뮬레이션 50개 과제에서 SmolVLA의 success rate가 5개씩 실행할 때 66.42%에서 PlanSpan을 쓰면 73.40%로 올랐다. Episode당 평균 호출 수는 30.58회에서 7.91회로 줄었다.
- **한계.** 과제와 backbone 조합마다 별도로 online 학습을 해야 한다. 실물 로봇에서 얼마나 빨리 끝나는지는 호출 수만으로 알 수 없다.

{% assign controller = page.figures[0] %}{% include paper-figure.html figure=controller lang="ko" %}

## 작동 원리

### 머그잔을 밀기까지 왜 세 번 예측했을까

빨간 로봇 팔이 커피 머신 옆의 흰 머그잔으로 다가간다. 두 번째 예측을 받을 때만 해도 gripper의 두 손가락은 잔 위에 떠 있다. 이번에는 action을 여섯 개만 실행하고 세 번째 예측을 받는다. 여기서부터는 한 번에 최대 48개를 쓰기로 한다. 손가락이 잔 양옆으로 내려가고 잔이 커피 머신 쪽으로 움직이는 동안 한 번도 다시 묻지 않는다. [저자들이 공개한 MetaWorld 사례 중 Push the mug](https://alek5k.github.io/plan_span/#rollouts)에서 세 구간을 차례로 눌러 볼 수 있다. 플레이어가 표시한 숫자는 각 구간을 시작하기 전에 내린 결정이다. 이번 예측을 어디까지 따라간 뒤 장면을 다시 볼 것인가?

이 사례의 SmolVLA와 논문의 다른 backbone인 π₀.₅는 모두 한 번 부르면 앞으로 쓸 action을 50개씩 만든다. 이 길이가 **prediction horizon**이다. 그중 앞에서부터 몇 개를 실행할지 정한 길이를 **execution horizon**이라고 한다. 여섯 개만 쓰더라도 VLA는 50개를 모두 계산한다. 여섯 개를 실행하고 나면 그 결과를 새로 관측해 다음 50개를 예측한다. 직전 예측에 남아 있던 명령은 이때 버린다. [Fig. 1, §III-A–B](https://arxiv.org/pdf/2612.36206v1#page=2)

| 구성 요소 | 각 구간을 시작할 때 받는 입력 | 출력 |
| --- | --- | --- |
| 고정한 VLA | 언어 지시, 카메라 영상, 로봇이 감지한 자기 상태인 proprioception | 50행의 action chunk와 projection을 거친 image token |
| PlanSpan 입력단 | Image token의 평균, 50행 전체, 현재 proprioception | 세 입력을 각각 학습한 projection으로 변환하고 episode에서 남은 step의 비율까지 이어 붙인 feature |
| Actor | 결합한 feature | 5부터 50까지 정수마다 점수 하나씩 |
| 학습 중의 critic | 제안한 움직임까지 포함한 동일한 feature | 지금부터 episode가 끝날 때까지 받을 return의 추정치 |

언어 지시는 VLA를 통해 제안 동작에 반영된다. 실행 길이를 고르는 쪽에는 별도의 지시문이나 시뮬레이터만 아는 물체 좌표가 들어가지 않는다. Action 하나의 차원이 d라면 PlanSpan은 50 × d 배열을 본다. 논문에는 action의 전체 성분과 좌표계, 카메라 장착 위치가 구체적으로 나오지 않는다. 남은 시간의 정의는 명확하다. 한 episode에 허용된 T step 중 23개를 썼다면 (T − 23) / T를 넣는다. [§III-C, Eq. 2](https://arxiv.org/pdf/2612.36206v1#page=3)

평가할 때 actor는 점수가 가장 높은 길이를 택한다. 머그잔 사례에서는 먼저 17개를 골랐다. 17개를 실행하면 뒤의 33개를 버리고 SmolVLA를 다시 부른다. 두 번째로 받은 50개 중에서는 6개를 실행하고 44개를 버린다. 세 번째 호출은 23개를 실행한 시점에 이뤄지고, 그 뒤 28개를 더 실행하면 시뮬레이터가 성공으로 판정한다. 선택한 길이를 더하면 71이지만 **실제로 실행한 명령은 51개**다. 마지막에 쓰기로 한 48개 안에서도 20개가 남았다.

마지막 구간의 실행 개수는 필자가 저자들의 [원본 영상](https://alek5k.github.io/plan_span/assets/rollouts/coffee-push.mp4), [호출별 자막](https://alek5k.github.io/plan_span/assets/rollouts/coffee-push.vtt), [플레이어의 계산 규칙](https://alek5k.github.io/plan_span/rollouts.js)을 대조해 구했다. 세 번째 구간은 재생 시각 1.15초부터 2.55초까지다. 저자들이 쓰는 초당 20프레임을 곱하면 28개가 된다. 여기서 20은 영상의 재생 시간을 action 수로 환산하는 값이다. 실물 로봇의 제어 주기는 이 자료로 알 수 없다.

### 첫 17개를 선택한 판단은 어떻게 평가받을까

MetaWorld는 명령을 하나 실행할 때마다 episode가 끝났는지 확인한다. 일단 실행을 시작한 구간에서는 PlanSpan이 중간에 길이를 다시 정할 수 없다. 선택한 구간이 끝났을 때 과제가 계속되면 새 예측을 요청한다. 중간에라도 성공하거나 실패하거나 제한 시간에 이르면 즉시 끝난다. 같은 MetaWorld에서 [Knowing When to Stop이 과제 전체를 멈출 시점을 판단하는 방식](/paper/p/2612.19947/)은 정지한 뒤 30 step 동안 목표가 유지될지를 따진다. PlanSpan이 정하는 것은 다음 예측을 받을 시점이다.

머그잔을 밀 때 로봇은 51 step 움직였고 실행 길이는 세 번 정했다. 이처럼 한 번의 결정이 차지하는 step 수가 달라지는 상황을 semi-Markov decision process로 표현한다. 이 사례를 학습에 쓴다고 하면 세 번의 결정이 각각 하나의 transition으로 기록되고 각 구간이 끝날 때 받는 보상은 차례로 0, 0, +1이다. 마지막 구간에서 시간이 다 됐다면 끝의 값이 −1로 바뀐다. 미래 보상을 할인하지 않으므로 성공한 경우에는 첫 결정을 내린 시점의 return도 +1이다. 기대 return은 성공 확률의 두 배에서 1을 뺀 값이다. 몇 번 호출했는지는 이 식에 들어가지 않는다. [§III-B–D, Eq. 3](https://arxiv.org/pdf/2612.36206v1#page=3)

학습할 때 actor는 46개 길이 중 하나를 확률적으로 뽑는다. 처음에는 모두 같은 확률이다. Proximal policy optimization(PPO)은 실제 결과를 critic의 기대치와 비교한다. 기대보다 잘된 경우에는 뽑았던 길이를 더 자주 고르도록, 기대에 못 미친 경우에는 덜 고르도록 확률을 조정한다. 미래 보상의 할인율을 정하는 γ와 마지막 결과를 얼마나 멀리까지 반영할지 정하는 GAE의 λ가 모두 1이다. PPO의 clip range는 0.2다. Actor와 critic은 각각 너비가 128, 64인 두 hidden layer를 쓴다. VLA의 가중치는 그대로 둔다. [§V-A](https://arxiv.org/pdf/2612.36206v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.36206v1#page=7)

[DEHP도 PPO로 실행할 길이를 고른다](/paper/briefs/dehp/). DEHP의 critic은 상태만 보고, 다음 결정 시점의 가치는 그때까지 실행한 길이에 따라 할인한다. [Elastic Queries RL이 호출마다 조절하는 항목](/paper/briefs/eqrl/)에는 latent 입력과 denoising step 수, 실행 길이가 모두 들어간다. PlanSpan은 VLA의 제안을 다 받아 본 뒤 마지막 항목 하나만 정한다. [§II-B](https://arxiv.org/pdf/2612.36206v1#page=2)

### 다시 묻는 데 비용이 없어도 손해를 볼 수 있을까

{% assign wager = page.figures[1] %}{% include paper-figure.html figure=wager lang="ko" %}

논문이 제시한 Horizon Wager에서는 드론이 10초 동안 날아가며 전반과 후반에 모두 바람을 거스르는 방향으로 기울어야 한다. 이륙할 때 어느 쪽으로 기울지 조언을 받는다. 바람이 뒤집힐 수 있는 시점은 5초 뒤 한 번뿐이다. 플레이어는 이륙 전에 바람이 뒤집힐 확률 q를 보고 중간에 조언을 다시 받을지 결정한다. 조언은 매번 90% 정확하다. q가 주어지면 두 번의 판단 오류는 서로 독립이고 바람의 반전과도 독립이다. 첫 조언이 틀리면 이미 첫 관문을 통과할 수 없다. [Fig. 2, Eqs. 4–5](https://arxiv.org/pdf/2612.36206v1#page=3)

중간에 다시 묻는다면 두 조언이 다 맞아야 하니 성공 확률은 0.9 × 0.9 = 81%다. 처음 조언대로 끝까지 간다면 첫 조언이 맞고 바람이 그대로여야 하므로 성공 확률은 0.9 × (1 − q)다. 반전 확률이 5%일 때는 그대로 가면 85.5%로 더 유리하다. 반전 확률이 20%라면 그대로 갈 때 성공 확률이 72%까지 떨어져 다시 묻는 편이 낫다. 두 선택의 우열이 바뀌는 지점은 새 조언이 틀릴 확률 10%다.

두 예보는 절반씩 나온다. 예보에 따라 유리한 일정을 고르면 성공 확률은 83.25%, 비행당 평균 호출 수는 1.5회다. 항상 중간에 다시 묻는 경우에는 두 번 호출해 81% 성공한다. 예보마다 점수 하나로 두 길이의 선택 확률을 정하게 하고 PPO로 학습하자 세 training seed에서 모두 이 규칙을 찾아냈다. 시작 조건과 바람 변화, 두 조언을 맞춘 20만 회 평가에서 83.30% 성공했고 평균 1.499회 호출했다. 이 증명에는 미리 주어진 반전 확률과 독립적인 오류라는 가정이 있다. 머그잔 영상에는 그런 확률이 적혀 있지 않다. Actor가 하필 여섯 개를 택한 이유까지 이 게임으로 설명할 수는 없다. [§IV-A–B, Table I](https://arxiv.org/pdf/2612.36206v1#page=4)

## 검증 결과

### 무엇을 기준으로 성공률과 호출 수를 비교했을까

로봇 조작 시뮬레이션인 MetaWorld의 50개 과제에 backbone별로 공개 checkpoint 하나씩을 고정해 썼다. 길이를 정하는 policy는 과제와 backbone 조합마다 새로 학습했고 목표량은 조합당 online episode 15,000개였다. 한 rollout에서 환경 8개가 각각 실행 길이를 512번 결정해 총 4,096번의 결정이 모인다. 이를 64개씩 묶어 actor와 critic을 함께 업데이트하고 같은 자료를 최대 네 번 순회한다. Table IV에 나온 MetaWorld training seed는 42 하나다. 앞의 세 seed는 드론 게임에 해당한다. [§V](https://arxiv.org/pdf/2612.36206v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.36206v1#page=7)

아홉 방법을 모두 과제마다 동일한 200개 시작점에서 평가했다. 아래 각 칸은 방법과 backbone 조합당 10,000회 시도에서 얻은 **success rate와 episode당 평균 VLA 호출 수**다. 각 과제의 가중치는 같다. 첫 호출도 세고 실패한 episode도 포함한다. [Table II](https://arxiv.org/pdf/2612.36206v1#page=5)

| MetaWorld 시뮬레이션 | π₀.₅ | SmolVLA |
| --- | ---: | ---: |
| Fixed-5 | 67.64% · 30.12 | 66.42% · 30.58 |
| Fixed-10 | 64.48% · 15.94 | 65.22% · 15.66 |
| Fixed-25 | 61.22% · 6.80 | 59.14% · 6.96 |
| Fixed-50 | 56.56% · 3.70 | 50.96% · 3.95 |
| VLA-Corrector, 상한 10 | 64.42% · 18.41 | 66.10% · 17.80 |
| VLA-Corrector, 상한 50 | 58.51% · 6.88 | 53.72% · 7.36 |
| PACE | 60.40% · 6.85 | 55.80% · 7.01 |
| PACE (Δ-action) | 67.75% · 26.91 | 66.30% · 28.82 |
| **PlanSpan** | **73.11% · 7.71** | **73.40% · 7.91** |

[PACE가 다음 예측을 요청할 시점으로 보는 곳](/paper/briefs/pace/)은 예측 속도가 눈에 띄게 낮아지는 지점이다. 그런 지점이 없으면 50개를 모두 실행한다. Δ-action 변형은 연속한 두 XYZ 변위 명령을 뺀 벡터의 크기가 작아지는 지점을 찾는다. 예를 들어 빠른 속도로 일정하게 움직이는 구간에서는 연달아 내는 변위 명령이 거의 같을 수 있다. 두 규칙은 같은 경로에서도 다른 지점을 고를 수 있다. VLA-Corrector는 실행 중에 실제로 본 visual feature가 예상과 어긋나면 중단한다. 실행 길이의 상한을 10 또는 50으로 바꾸더라도 예측 구간은 10 step으로 유지했다. [§V-A](https://arxiv.org/pdf/2612.36206v1#page=4) · [§VI](https://arxiv.org/pdf/2612.36206v1#page=5)

π₀.₅에서 가장 자주 성공한 비교군은 PACE (Δ-action)이다. PlanSpan을 쓰면 success rate가 5.36%p 오르고 호출 수가 71.4% 줄었다. SmolVLA에서는 Fixed-5를 기준으로 6.98%p 올랐고 호출 수는 74.1% 줄었다. 논문이 제시한 7.9%와 10.5%는 성공률의 상대 증가율이다. 호출 횟수에 더 큰 비중을 두면 선택이 달라진다. Fixed-50은 두 backbone에서 모두 평균 네 번도 부르지 않지만 success rate는 PlanSpan보다 각각 16.55%p와 22.44%p 낮다.

과제별로 잘 맞는 상수 하나씩만 찾았어도 비슷했을까? π₀.₅의 평가 결과를 다 보고 네 가지 고정 길이 중 각 과제에서 가장 잘된 것만 골라도 평균 70.53%다. PlanSpan과 2.58%p 차이가 남는다. 레버 당기기만 보면 같은 200개 시작점에서 Fixed-5의 49.5%가 PlanSpan에서 83.5%로 올랐고 평균 호출 수는 34.13회 줄었다. 다만 이 실험만으로는 현재 action chunk를 보는 효과와 episode가 얼마나 진행됐는지 아는 효과를 나누기 어렵다. [§VI](https://arxiv.org/pdf/2612.36206v1#page=5)

### 모두 성공한 경우에도 호출 수가 줄어들까

실패한 시도는 제한 시간까지 계속 예측을 요청할 수 있다. 더 자주 성공하는 방법이라면 일찍 끝낸 episode가 많다는 이유만으로도 평균 호출 수가 줄 수 있다. Appendix A에서는 backbone별로 과제와 seed를 맞춰 같은 시작점끼리 묶었다. 아홉 방법 중 하나라도 실패하면 그 시작점을 호출 수 비교에서 뺐다. Table III의 성공률은 여전히 전체 10,000개 시작점을 기준으로 계산한다. 호출 수만 모두가 성공한 시도에서 다시 평균을 냈고, 남은 각 episode에 같은 가중치를 줬다. [Appendix A, Table III](https://arxiv.org/pdf/2612.36206v1#page=7)

| 모두 성공한 시작점 | 전체 성공률이 가장 높은 비교군 | PlanSpan | Fixed-50 |
| --- | ---: | ---: | ---: |
| π₀.₅ · 4,336개 | PACE (Δ-action) · 11.85 | 3.73 | 1.77 |
| SmolVLA · 3,777개 | Fixed-5 · 13.22 | 4.09 | 1.79 |

모두 성공한 시도만 남겨도 두 비교군과의 차이는 남는다. 같은 시작점에서 출발해 모두 성공하더라도 로봇이 실제로 움직인 step 수는 다를 수 있다. 이 선별 과정에서 실행 길이를 바꿔 실패를 만회하거나 반대로 성공을 놓친 사례는 모두 빠진다. 실제 운용에 필요한 호출 예산을 잡으려면 전체 시도를 포함한 수치부터 봐야 한다. 이를 시간으로 바꾸려면 VLA의 예측과 길이 선택에 드는 시간, 로봇이 움직인 시간까지 알아야 한다.

## 추가 분석

동작을 만드는 일과 다음 관측을 언제 받을지 정하는 일을 나눠 둔 설계가 유용하다. 이미 학습한 동작 생성기를 그대로 두고 과제의 성공 여부로 다시 관측할 시점만 학습할 수 있다.

**한계(저자).** 검증 범위는 시뮬레이션 benchmark 하나와 backbone 두 개이며 과제가 바뀔 때마다 실행 길이를 정하는 policy를 새로 학습하는 비용이 든다. [§VII](https://arxiv.org/pdf/2612.36206v1#page=5)

**확인 제안.** 같은 과제에서 남은 step 비율이 비슷한 다른 episode를 찾아 그때 PlanSpan이 골랐던 길이를 뽑아 쓰는 비교군을 만들자. 새 seed에서 PlanSpan과 성공률·호출 수·실행 step 수·경과 시간을 비교하면 현재 관측과 제안 동작이 시간 정보에 더해 얼마나 기여하는지 가늠할 수 있다.
